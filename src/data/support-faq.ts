export interface SupportFaq {
	question: string;
	answer: string;
	keywords: string[];
	priority: number;
}

export const supportFaq: SupportFaq[] = [
	{
		question: '¿Qué servicios ofrecen?',
		answer:
			'Ofrecemos servicio de meseros, bartender y capitán de meseros para eventos en Cancún y sus alrededores. El equipo y el alcance se confirman en una cotización.',
		keywords: ['servicio', 'servicios', 'mesero', 'meseros', 'bartender', 'capitán', 'capitan'],
		priority: 1,
	},
	{
		question: '¿Cómo solicito una cotización?',
		answer:
			'Completa el formulario de cotización con la fecha, tipo de evento y datos de contacto. El sitio prepara un mensaje para que lo revises y decidas si deseas enviarlo por WhatsApp.',
		keywords: ['cotizar', 'cotización', 'cotizacion', 'reservar', 'contratar', 'whatsapp', 'evento'],
		priority: 3,
	},
	{
		question: '¿Cuánto cuesta el servicio?',
		answer:
			'No publicamos tarifas fijas. El costo depende de la fecha, duración, ubicación, número de personas y personal requerido; solicita una cotización para recibir el importe total y sus condiciones.',
		keywords: ['precio', 'precios', 'costo', 'cuánto', 'cuanto', 'tarifa', 'paquete'],
		priority: 4,
	},
	{
		question: '¿Cómo y cuándo se paga?',
		answer:
			'El medio preferido de pago es efectivo al concluir el evento, una vez prestado el servicio. Si se acuerda una transferencia, el medio y las condiciones deben quedar por escrito en la cotización aceptada.',
		keywords: ['pago', 'pagar', 'efectivo', 'transferencia', 'banco', 'liquidar'],
		priority: 3,
	},
	{
		question: '¿Puedo cancelar y pedir una devolución?',
		answer:
			'Fuera de los derechos que otorga la ley, la devolución comercial puede solicitarse si cancelas por escrito con al menos 48 horas de anticipación, el pago fue por transferencia y el servicio aún no ha comenzado. Consulta la política completa para conocer el proceso.',
		keywords: ['cancelar', 'cancelación', 'cancelacion', 'devolución', 'devolucion', 'reembolso', 'reembolsar'],
		priority: 5,
	},
	{
		question: '¿Qué pasa si no se paga el servicio?',
		answer:
			'El pago acordado vence al concluir el servicio. Si queda un saldo pendiente después de que se prestó, la responsable puede requerirlo y ejercer las acciones de cobro permitidas por la ley.',
		keywords: ['no pagar', 'no paga', 'no pago', 'no se paga', 'deuda', 'adeudo', 'saldo', 'impago', 'consecuencia', 'consecuencias'],
		priority: 4,
	},
	{
		question: '¿Cómo contacto al equipo?',
		answer:
			'Escribe a rossywaitersservices@gmail.com o envía una solicitud desde la página de cotización. El formulario no guarda tus datos; tú revisas el mensaje antes de continuar a WhatsApp.',
		keywords: ['contacto', 'correo', 'email', 'ayuda', 'hablar', 'whatsapp'],
		priority: 1,
	},
];
