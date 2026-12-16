import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const allowedEventTypes = [
	'Boda',
	'Quinceaños',
	'Cumpleaños',
	'Fiesta o celebración',
	'Evento empresarial',
	'Otro',
] as const;

const serviceNames: Record<string, string> = {
	meseros: 'Meseros',
	bartenders: 'Bartenders',
	capitan: 'Capitán de meseros',
	multiple: 'Más de un servicio',
};

interface QuoteRequest {
	nombre: string;
	telefono: string;
	correo: string;
	tipoEvento: string;
	fecha: string;
	hora: string;
	invitados: string;
	lugar: string;
	servicio: string;
	detalles: string;
	website: string;
}

function jsonResponse(body: { message: string }, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store',
		},
	});
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getText(
	body: Record<string, unknown>,
	key: keyof QuoteRequest,
	maxLength: number,
	required = false,
): string | null {
	const value = body[key];
	if (typeof value !== 'string') return value === undefined && !required ? '' : null;

	const normalized = value.trim();
	if (normalized.length > maxLength || (required && !normalized)) return null;
	return normalized;
}

function isValidDate(value: string): boolean {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const timestamp = Date.parse(`${value}T00:00:00Z`);
	return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}

function isValidEmail(value: string): boolean {
	return value === '' || (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !/[\r\n]/.test(value));
}

async function readBoundedBody(request: Request, maxBytes: number): Promise<string | null> {
	const reader = request.body?.getReader();
	if (!reader) return '';

	const chunks: Uint8Array[] = [];
	let byteLength = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		byteLength += value.byteLength;
		if (byteLength > maxBytes) {
			await reader.cancel();
			return null;
		}
		chunks.push(value);
	}

	const body = new Uint8Array(byteLength);
	let offset = 0;
	for (const chunk of chunks) {
		body.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return new TextDecoder().decode(body);
}

function isAllowedEventType(value: string): value is (typeof allowedEventTypes)[number] {
	return allowedEventTypes.some((eventType) => eventType === value);
}

function parseQuote(body: unknown): QuoteRequest | null {
	if (!isRecord(body) || body.consentimiento !== true) return null;

	const nombre = getText(body, 'nombre', 100, true);
	const telefono = getText(body, 'telefono', 30, true);
	const correo = getText(body, 'correo', 160);
	const tipoEvento = getText(body, 'tipoEvento', 40, true);
	const fecha = getText(body, 'fecha', 10, true);
	const hora = getText(body, 'hora', 5);
	const invitados = getText(body, 'invitados', 5);
	const lugar = getText(body, 'lugar', 160, true);
	const servicio = getText(body, 'servicio', 20);
	const detalles = getText(body, 'detalles', 1000);
	const website = getText(body, 'website', 200);

	if (
		nombre === null ||
		telefono === null ||
		correo === null ||
		tipoEvento === null ||
		fecha === null ||
		hora === null ||
		invitados === null ||
		lugar === null ||
		servicio === null ||
		detalles === null ||
		website === null
	) {
		return null;
	}

	const quote: QuoteRequest = {
		nombre,
		telefono,
		correo,
		tipoEvento,
		fecha,
		hora,
		invitados,
		lugar,
		servicio,
		detalles,
		website,
	};

	if (
		!quote.nombre ||
		/[\r\n\u0000-\u001f\u007f]/.test(quote.nombre) ||
		!quote.telefono ||
		!/^[+\d().\-\s]{7,30}$/.test(quote.telefono) ||
		(quote.telefono.match(/\d/g)?.length ?? 0) < 7 ||
		!isValidEmail(quote.correo) ||
		!isAllowedEventType(quote.tipoEvento) ||
		!isValidDate(quote.fecha) ||
		(quote.hora !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(quote.hora)) ||
		(quote.invitados !== '' &&
			(!/^\d{1,5}$/.test(quote.invitados) ||
				Number(quote.invitados) < 1 ||
				Number(quote.invitados) > 10000)) ||
		!quote.lugar ||
		(quote.servicio !== '' && !Object.hasOwn(serviceNames, quote.servicio)) ||
		quote.website !== ''
	) {
		return null;
	}

	return quote;
}

function formatEmail(quote: QuoteRequest): string {
	return [
		'Nueva solicitud de cotización desde el sitio web.',
		'',
		`Nombre: ${quote.nombre}`,
		`Teléfono: ${quote.telefono}`,
		`Correo: ${quote.correo || 'No proporcionado'}`,
		`Tipo de evento: ${quote.tipoEvento}`,
		`Fecha: ${quote.fecha}`,
		`Horario aproximado: ${quote.hora || 'No proporcionado'}`,
		`Invitados aproximados: ${quote.invitados || 'No proporcionado'}`,
		`Lugar o zona: ${quote.lugar}`,
		`Servicio: ${quote.servicio ? serviceNames[quote.servicio] : 'Recomendación'}`,
		`Detalles: ${quote.detalles || 'No proporcionados'}`,
	].join('\n');
}

export const POST: APIRoute = async ({ request }) => {
	if (request.method !== 'POST') {
		return jsonResponse({ message: 'Método no permitido.' }, 405);
	}

	const requestUrl = new URL(request.url);
	const origin = request.headers.get('origin');
	if (!origin || origin !== requestUrl.origin) {
		return jsonResponse({ message: 'Solicitud no permitida.' }, 403);
	}

	const contentType = request.headers.get('content-type') ?? '';
	if (!contentType.toLowerCase().includes('application/json')) {
		return jsonResponse({ message: 'Formato de solicitud no válido.' }, 415);
	}

	const contentLength = Number(request.headers.get('content-length') ?? 0);
	if (contentLength > 8000) {
		return jsonResponse({ message: 'La solicitud excede el tamaño permitido.' }, 413);
	}

	const rawBody = await readBoundedBody(request, 8000);
	if (rawBody === null) {
		return jsonResponse({ message: 'La solicitud excede el tamaño permitido.' }, 413);
	}

	let body: unknown;
	try {
		body = JSON.parse(rawBody);
	} catch {
		return jsonResponse({ message: 'La solicitud no contiene JSON válido.' }, 400);
	}

	const quote = parseQuote(body);
	if (!quote) {
		return jsonResponse({ message: 'Revisa los datos del formulario e intenta de nuevo.' }, 400);
	}

	const apiKey = env.RESEND_API_KEY;
	if (!apiKey) {
		console.error('El secreto RESEND_API_KEY no está configurado en Cloudflare.');
		return jsonResponse({ message: 'El envío por correo no está disponible por el momento.' }, 503);
	}

	try {
		const resendResponse = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${apiKey}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				from: 'Rossy Waiters Services <rossy-services@bycalvo.live>',
				to: ['rossywaitersservices@gmail.com'],
				reply_to: quote.correo || undefined,
				subject: 'Nueva solicitud de cotización web',
				text: formatEmail(quote),
			}),
		});

		if (!resendResponse.ok) {
			console.error('Resend rechazó el envío de una solicitud de cotización.', {
				status: resendResponse.status,
			});
			const message =
				resendResponse.status === 401
					? 'Resend rechazó la clave API configurada. Revisa la clave del Worker.'
					: resendResponse.status === 403
						? 'Resend no autorizó el remitente. Verifica que bycalvo.live esté validado en Resend.'
						: resendResponse.status === 429
							? 'Resend limitó temporalmente los envíos. Intenta de nuevo más tarde.'
							: resendResponse.status === 400 || resendResponse.status === 422
								? 'Resend rechazó la solicitud. Verifica el remitente y que bycalvo.live esté validado.'
								: 'El servicio de correo no pudo procesar la solicitud. Intenta de nuevo más tarde.';
			return jsonResponse({ message }, 502);
		}
	} catch {
		console.error('No se pudo conectar con Resend para enviar una cotización.');
		return jsonResponse(
			{ message: 'No se pudo conectar con Resend. Intenta de nuevo más tarde.' },
			502,
		);
	}

	return jsonResponse({ message: 'La solicitud se envió al proveedor de correo.' }, 200);
};
