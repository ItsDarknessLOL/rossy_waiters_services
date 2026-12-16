globalThis.process ??= {};
globalThis.process.env ??= {};
import { B as InvalidComponentArgs, D as AstroError, _ as addAttribute, c as renderSlot, d as renderTemplate, f as maybeRenderHead, m as createRenderInstruction, p as renderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { t as createAstro } from "./compiler_DyTF7EX4.mjs";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/data/legal-pages.ts
var privacyContactEmail = "rossywaitersservices@gmail.com";
var businessAddress = "SM 202, casa 11, lote 9, manzana 20, Av. Quinta Las Gaviotas, C.P. 77539, Cancún, Quintana Roo, México";
var privacySources = [{
	label: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares",
	url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf"
}];
var consumerSources = [{
	label: "Ley Federal de Protección al Consumidor",
	url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPC.pdf"
}];
var legalPages = [
	{
		slug: "aviso-legal-identificacion",
		title: "Aviso legal e identificación",
		shortTitle: "Aviso legal e identificación",
		intro: "Esta página identifica a quien ofrece los servicios y explica las condiciones básicas para navegar este sitio.",
		sections: [
			{
				heading: "Identidad de quien presta el servicio",
				paragraphs: ["Rossy Waiters Services es el nombre comercial del servicio de atención para eventos operado por Sara Calvo Méndez, conocida como Rossy, en Cancún, Quintana Roo, México.", `La responsable se identifica como persona física. Domicilio para recibir notificaciones: ${businessAddress}. Correo de contacto y privacidad: ${privacyContactEmail}.`]
			},
			{
				heading: "Uso del sitio",
				paragraphs: ["El contenido se ofrece con fines informativos y de contacto. La disponibilidad, el alcance, el precio final y las condiciones de cada evento se confirman por escrito en la cotización aceptada por ambas partes.", "Los derechos de las personas consumidoras no se limitan por este aviso. Si una disposición de estos textos contradice una norma obligatoria aplicable en México, prevalecerá la norma."]
			},
			{
				heading: "Propiedad y contenidos",
				paragraphs: ["Los nombres, textos, fotografías y demás materiales del sitio pertenecen a sus titulares o se utilizan con autorización. No se autoriza su reproducción o uso comercial sin permiso escrito, salvo los usos permitidos por la legislación aplicable."]
			}
		],
		sources: consumerSources
	},
	{
		slug: "aviso-legal",
		title: "Aviso legal",
		shortTitle: "Aviso legal",
		intro: "Las condiciones de este aviso aplican a la navegación y uso informativo de Rossy Waiters Services.",
		sections: [
			{
				heading: "Responsable del sitio",
				paragraphs: ["El sitio presenta los servicios de Rossy Waiters Services, operado por Sara Calvo Méndez, conocida como Rossy, en Cancún, Quintana Roo, México.", `Domicilio para recibir notificaciones: ${businessAddress}. Correo de contacto: ${privacyContactEmail}.`]
			},
			{
				heading: "Información y contratación",
				paragraphs: ["La información, imágenes y rangos de precio tienen carácter orientativo. Una contratación solo se confirma mediante una cotización o acuerdo escrito que detalle los servicios, fecha, duración, lugar, personal, precio final, impuestos y condiciones acordadas.", "El sitio no procesa pagos ni garantiza la disponibilidad de personal antes de que la cotización haya sido confirmada."]
			},
			{
				heading: "Responsabilidad y derechos",
				paragraphs: ["Se procura mantener la información clara y actualizada, pero puede modificarse. Este aviso no excluye responsabilidades ni derechos irrenunciables previstos por la legislación mexicana."]
			}
		],
		sources: consumerSources
	},
	{
		slug: "politica-de-privacidad",
		title: "Política de privacidad",
		shortTitle: "Política de privacidad",
		intro: "Explicamos en lenguaje sencillo qué información puede tratarse al solicitar una cotización y cómo se protege.",
		sections: [
			{
				heading: "Información que se utiliza",
				paragraphs: [
					"El formulario de cotización puede incluir nombre, teléfono, correo opcional, tipo y fecha del evento, número aproximado de invitados, ubicación y el mensaje que la persona decida compartir. No solicitamos datos personales sensibles.",
					"Al enviar el formulario, los datos se transmiten desde el sitio a Resend, proveedor de correo electrónico, para entregar la solicitud a Rossy Waiters Services en rossywaitersservices@gmail.com. El sitio no conserva las respuestas en una base de datos propia. Además, se prepara un mensaje de WhatsApp para que la persona lo revise y decida si lo envía.",
					"El chat de ayuda compara temporalmente las preguntas con respuestas frecuentes incluidas localmente en la página. No envía ni almacena el texto de las preguntas en una base de datos; evita incluir información personal o financiera."
				]
			},
			{
				heading: "Finalidades y terceros",
				paragraphs: ["La información se utiliza para responder solicitudes, preparar cotizaciones, coordinar servicios contratados, atender consultas y cumplir obligaciones legales. No se usa para enviar publicidad no solicitada.", `Para entregar la cotización solicitada, los datos del formulario se transmiten mediante Resend al correo de Rossy Waiters Services. Si la persona decide enviar el mensaje preparado, sus datos también se transmiten a Meta/WhatsApp, sujeto a los términos y avisos de esos proveedores. Para privacidad y solicitudes ARCO: ${privacyContactEmail}.`]
			},
			{
				heading: "Derechos y contacto",
				paragraphs: ["La persona titular puede solicitar acceso, rectificación, cancelación u oposición (derechos ARCO), así como revocar el consentimiento cuando proceda. El aviso integral describe el procedimiento y los plazos previstos por la ley.", `Correo para solicitudes de privacidad y derechos ARCO: ${privacyContactEmail}. Domicilio para recibir notificaciones: ${businessAddress}.`]
			}
		],
		sources: privacySources
	},
	{
		slug: "aviso-de-privacidad-integral",
		title: "Aviso de privacidad integral",
		shortTitle: "Aviso de privacidad integral",
		intro: "Este aviso integral describe el tratamiento de los datos personales que se proporcionen para solicitar y coordinar servicios.",
		sections: [
			{
				heading: "I. Responsable y datos de contacto",
				paragraphs: ["La responsable del tratamiento es Sara Calvo Méndez, persona física que opera el servicio identificado comercialmente como Rossy Waiters Services, en Cancún, Quintana Roo, México.", `Domicilio para recibir notificaciones: ${businessAddress}. Correo de privacidad y solicitudes ARCO: ${privacyContactEmail}.`]
			},
			{
				heading: "II. Datos personales tratados",
				paragraphs: ["Para responder una cotización se pueden tratar datos de identificación y contacto (nombre, teléfono y correo opcional), así como datos relativos al evento (tipo, fecha, número aproximado de asistentes, ubicación y detalles que la persona proporcione).", "No se solicitan datos personales sensibles. Se recomienda no incluir información médica, financiera, documentos de identidad ni datos de menores en el formulario o mensaje."]
			},
			{
				heading: "III. Finalidades",
				paragraphs: ["Los datos se tratarán para las siguientes finalidades primarias:"],
				bullets: [
					"Atender solicitudes de información y cotización.",
					"Preparar, confirmar y prestar el servicio contratado, y coordinar logística del evento.",
					"Atender aclaraciones, cambios, cancelaciones y obligaciones legales relacionadas con el servicio."
				]
			},
			{
				heading: "Finalidades secundarias y opciones para limitar el uso",
				paragraphs: ["Actualmente no se utilizan los datos para publicidad, perfiles comerciales ni finalidades secundarias. Si esto cambia, se actualizará el aviso y se habilitará un medio para oponerse antes de usar los datos para esa finalidad.", `Para solicitar que se limite el uso o divulgación de datos ya proporcionados, escribe a ${privacyContactEmail}. También puedes retirar o eliminar el mensaje desde tu cuenta de WhatsApp, sujeto a las funciones y políticas de ese servicio.`]
			},
			{
				heading: "IV. Tratamiento del formulario y transferencias",
				paragraphs: [
					"Al enviar el formulario y otorgar el consentimiento correspondiente, los datos proporcionados se transmiten desde el sitio a Resend, proveedor de envío de correo, para entregar la solicitud a Rossy Waiters Services en rossywaitersservices@gmail.com y atenderla. El sitio no almacena las respuestas en una base de datos propia.",
					"El formulario también prepara un mensaje con esos datos para WhatsApp. La persona puede revisarlo y cancelar; solo si decide enviarlo, el contenido se transmite al servicio de WhatsApp operado por Meta Platforms, Inc. o sus afiliadas. El mensaje de WhatsApp no se envía automáticamente.",
					"El enlace de WhatsApp contiene el texto del mensaje como parámetro de la URL; por ello puede quedar temporalmente en el historial o registros del navegador y ser tratado por WhatsApp conforme a sus políticas. El número de destino también forma parte del enlace aunque no se muestre como texto visible en la página.",
					"El chat de ayuda compara temporalmente las preguntas con respuestas frecuentes almacenadas en el código de esta página. El sitio no envía ni guarda las preguntas del chat; no incluyas datos personales, financieros o sensibles.",
					"Resend y los proveedores de alojamiento pueden tratar datos técnicos conforme a sus propios avisos y condiciones. No se realizan envíos para publicidad. Si para una contratación se requiere compartir información con un recinto u otro proveedor, se informará previamente y se limitará a lo necesario, conforme a la ley."
				]
			},
			{
				heading: "V. Conservación y seguridad",
				paragraphs: ["El sitio no guarda los datos del formulario en una base de datos propia. La solicitud se transmite a Resend y al correo de contacto para su entrega y atención; las comunicaciones recibidas podrán conservarse durante el tiempo necesario para dar seguimiento al servicio y cumplir obligaciones legales, fiscales o para atender controversias. Resend puede tratar registros técnicos conforme a sus propias políticas y condiciones.", "Se aplican medidas razonables de protección y acceso limitado. Ningún medio de transmisión por Internet o servicio de mensajería puede garantizar seguridad absoluta."]
			},
			{
				heading: "VI. Derechos ARCO y revocación",
				paragraphs: [`Para ejercer acceso, rectificación, cancelación u oposición, o revocar el consentimiento cuando legalmente proceda, envía una solicitud a ${privacyContactEmail}. La solicitud debe incluir nombre de la persona titular, medio para comunicar la respuesta, identificación o acreditación de representación, derecho que desea ejercer y una descripción clara de los datos relacionados.`, "Conforme a la ley vigente, la responsable comunicará la determinación dentro del plazo legal de veinte días y, si la solicitud resulta procedente, la hará efectiva dentro de los quince días siguientes a la comunicación de la respuesta, sujeto a las excepciones y reglas legales aplicables."]
			},
			{
				heading: "VII. Cambios al aviso",
				paragraphs: ["Las modificaciones se publicarán en esta página indicando su fecha de actualización. Si un cambio requiere una nueva forma de consentimiento, se solicitará antes de tratar los datos para la finalidad correspondiente."]
			}
		],
		sources: privacySources
	},
	{
		slug: "aviso-de-privacidad-simplificado",
		title: "Aviso de privacidad simplificado",
		shortTitle: "Aviso de privacidad simplificado",
		intro: "Antes de usar el formulario, consulta este resumen. El aviso integral contiene los detalles del tratamiento.",
		sections: [
			{
				heading: "Responsable",
				paragraphs: [`La responsable es Sara Calvo Méndez, persona física que opera Rossy Waiters Services en Cancún, Quintana Roo, México. Domicilio para recibir notificaciones: ${businessAddress}. Correo de privacidad: ${privacyContactEmail}.`]
			},
			{
				heading: "Finalidades y datos",
				paragraphs: ["Se tratarán nombre, teléfono, correo opcional y datos del evento que proporciones para responder y preparar una cotización, coordinar el servicio y atender obligaciones relacionadas. No pedimos datos sensibles."]
			},
			{
				heading: "Uso de los datos",
				paragraphs: [`No utilizamos los datos para publicidad. Para limitar el uso o solicitar el ejercicio de derechos, escribe a ${privacyContactEmail}. Domicilio para recibir notificaciones: ${businessAddress}.`, "El chat de ayuda procesa temporalmente las preguntas en el navegador contra respuestas frecuentes locales; el sitio no las envía ni las almacena en una base de datos."]
			},
			{
				heading: "Correo, WhatsApp y consentimiento",
				paragraphs: ["Al enviar el formulario, los datos se transmiten por correo mediante Resend a Rossy Waiters Services para atender la solicitud; el sitio no los conserva en una base de datos propia. También se prepara un mensaje de WhatsApp para que lo revises. Solo si decides enviarlo, el contenido se transmite a WhatsApp/Meta y puede aparecer en la URL o el historial del navegador.", "El consentimiento del formulario autoriza el envío de la solicitud por correo y la preparación del mensaje de WhatsApp. Puedes cerrar o no enviar el mensaje de WhatsApp; esto no cancela el envío por correo iniciado al enviar el formulario. Consulta el aviso integral para conocer proveedores, conservación, derechos ARCO y el procedimiento para ejercerlos."]
			},
			{
				heading: "Texto completo",
				paragraphs: [`Lee el Aviso de privacidad integral antes de enviar datos. Puedes presentar solicitudes de privacidad en ${privacyContactEmail}. Domicilio para recibir notificaciones: ${businessAddress}.`]
			}
		],
		sources: privacySources
	},
	{
		slug: "terminos-y-condiciones",
		title: "Términos y condiciones de uso",
		shortTitle: "Términos y condiciones de uso",
		intro: "Reglas básicas para consultar y utilizar este sitio web.",
		sections: [
			{
				heading: "Información del sitio",
				paragraphs: ["Este sitio es informativo y permite preparar una solicitud de cotización. Navegarlo no crea por sí mismo una relación de prestación de servicios ni reserva una fecha.", "Los servicios y sus precios no se publican en este sitio; la oferta, disponibilidad, duración, funciones, ubicación, precio e impuestos aplicables se informan en la cotización escrita."]
			},
			{
				heading: "Uso responsable",
				paragraphs: ["La persona usuaria se compromete a proporcionar datos veraces en el formulario, no intentar interferir con el funcionamiento del sitio y no reproducir contenido protegido sin autorización.", "El sitio puede enlazar a servicios de terceros, como WhatsApp, para completar una solicitud. El uso de dichos servicios se rige también por las condiciones y políticas de sus respectivos proveedores."]
			},
			{
				heading: "Cambios y legislación",
				paragraphs: ["El contenido puede cambiar para mantenerlo actualizado. Estos términos no renuncian a derechos irrenunciables ni limitan la responsabilidad que establezca la legislación mexicana aplicable."]
			}
		],
		sources: consumerSources
	},
	{
		slug: "terminos-de-contratacion",
		title: "Términos y condiciones de contratación",
		shortTitle: "Condiciones de contratación",
		intro: "La cotización aceptada por escrito será el documento que precise los detalles de cada servicio.",
		sections: [
			{
				heading: "Cotización y aceptación",
				paragraphs: ["La solicitud enviada desde el sitio no constituye aceptación de una reserva. La contratación se formaliza cuando ambas partes confirman por escrito una cotización con fecha, sede, horario y duración, número y tipo de personal, actividades incluidas, importe total con impuestos, forma y calendario de pago, vigencia de la oferta y condiciones aplicables.", "La disponibilidad se confirma al momento de preparar la cotización y no queda reservada por completar el formulario."]
			},
			{
				heading: "Obligaciones de las partes",
				paragraphs: ["La responsable prestará el servicio descrito en la cotización aceptada. El cliente deberá proporcionar información logística correcta, facilitar acceso y condiciones de trabajo seguras, y cumplir los pagos y horarios que se hayan pactado por escrito.", "Cualquier cambio de fecha, horario, sede, cantidad de personal o alcance deberá confirmarse por escrito y puede modificar el precio o depender de disponibilidad."]
			},
			{
				heading: "Pago e impuestos",
				paragraphs: ["El importe total, impuestos y condiciones de pago se detallarán en la cotización aceptada. El medio preferido es efectivo al concluir el evento, una vez prestado el servicio. Si las partes acuerdan por escrito una transferencia u otro medio, se indicará también en la cotización. El sitio no procesa pagos en línea ni solicita datos de tarjetas.", "El cliente se obliga a cubrir el importe acordado al concluir el servicio. Si el servicio se presta y el pago queda pendiente, la responsable podrá requerir el pago y ejercer las acciones de cobro que correspondan conforme a la legislación aplicable. No se aplicarán cargos, intereses o penalizaciones que no hayan sido acordados válidamente y permitidos por ley."]
			},
			{
				heading: "Cancelación y derechos",
				paragraphs: ["Las cancelaciones y reprogramaciones deben comunicarse por escrito tan pronto como sea posible. Los derechos de revocación y demás derechos irrenunciables que reconozca la legislación de protección al consumidor prevalecen sobre estas condiciones."]
			}
		],
		sources: consumerSources
	},
	{
		slug: "politica-de-reembolso",
		title: "Política de reembolso y cancelación",
		shortTitle: "Reembolsos y cancelaciones",
		intro: "Esta política se aplica cuando exista un pago ligado a una cotización aceptada. No se realizan cobros desde este sitio.",
		sections: [
			{
				heading: "Derechos legales",
				paragraphs: ["La política no limita derechos que otorgue la Ley Federal de Protección al Consumidor. Cuando la contratación se encuentre dentro del supuesto del artículo 56, la persona consumidora puede revocar su consentimiento sin responsabilidad durante los cinco días hábiles previstos en ese artículo y solicitar el reintegro del precio pagado. Para servicios, ese derecho no aplica cuando la fecha de prestación se encuentre a diez días hábiles o menos de la fecha de la orden de compra.", "La aplicación de una regla depende de la forma y fecha de contratación y de las circunstancias del caso; este texto no reduce derechos establecidos por ley."]
			},
			{
				heading: "Cancelaciones y devoluciones comerciales",
				paragraphs: ["Fuera de los derechos que otorgue la ley, podrá solicitarse una devolución comercial únicamente si se cumplen todas estas condiciones: la cancelación se comunica por escrito con al menos 48 horas de anticipación al inicio del evento; el pago se realizó mediante transferencia bancaria; y el servicio todavía no ha comenzado ni se ha prestado. La solicitud debe incluir la cotización o confirmación del evento y el comprobante de transferencia. La devolución se realizará por transferencia a la cuenta de origen, una vez verificados los datos y conforme a los plazos legales aplicables.", "No se ofrecen devoluciones comerciales por servicios ya iniciados o prestados ni por pagos en efectivo, salvo que la ley disponga otra cosa o exista un acuerdo escrito más favorable para la persona consumidora. La cotización aceptada debe precisar cualquier condición particular, sin reducir derechos legales."]
			},
			{
				heading: "Cómo solicitar revisión",
				paragraphs: [`Envía la solicitud a ${privacyContactEmail} o responde al canal escrito en el que se confirmó la contratación. Incluye nombre, fecha del evento, folio o cotización y comprobante de pago, si lo tienes. No compartas datos de tarjetas ni credenciales.`, `Para consultas relacionadas con una solicitud de servicio, escribe a ${privacyContactEmail}. El medio preferido de pago es efectivo al concluir el evento; cualquier transferencia deberá acordarse y quedar documentada por escrito.`]
			}
		],
		sources: consumerSources
	},
	{
		slug: "confidencialidad",
		title: "Compromiso de confidencialidad",
		shortTitle: "Confidencialidad",
		intro: "La información compartida para cotizar y coordinar un evento se utilizará con discreción y solo para fines relacionados.",
		sections: [
			{
				heading: "Información protegida",
				paragraphs: ["Se tratarán como confidenciales los datos de contacto, detalles privados del evento, presupuestos, instrucciones logísticas y cualquier información que razonablemente deba mantenerse reservada."]
			},
			{
				heading: "Uso y acceso",
				paragraphs: ["La información se limitará a atender la solicitud, organizar el servicio y cumplir obligaciones legales. Solo se compartirá con personal o proveedores que necesiten conocerla para ese propósito, con deber de reserva, o cuando exista autorización o una obligación legal.", "La información que la persona haga pública, que ya sea legítimamente conocida o cuya divulgación exija la ley no se considera confidencial en la medida permitida por la legislación."]
			},
			{
				heading: "Canales externos",
				paragraphs: ["Si la persona continúa una cotización por WhatsApp, esa comunicación queda además sujeta a las prácticas de seguridad y privacidad de WhatsApp. No envíes por ese canal contraseñas, datos bancarios, información médica ni documentos de identidad."]
			}
		],
		sources: privacySources
	},
	{
		slug: "terminos-de-uso-de-imagenes",
		title: "Términos de uso de imágenes",
		shortTitle: "Uso de imágenes",
		intro: "Las fotografías de eventos, del equipo y de asistentes requieren autorización antes de utilizarse con fines de difusión.",
		sections: [
			{
				heading: "Titularidad y permisos",
				paragraphs: ["Las fotografías que se publiquen deben contar con autorización del titular o con una licencia que permita su uso. Compartir o entregar una imagen a Rossy Waiters Services no autoriza por sí solo su publicación comercial ni la de todas las personas que aparezcan."]
			},
			{
				heading: "Personas identificables",
				paragraphs: ["No se utilizarán imágenes promocionales donde una persona sea identificable sin contar previamente con autorización documentada de quien tenga los derechos y, cuando corresponda, consentimiento de las personas retratadas. Para menores de edad se requerirá autorización de madre, padre o tutor legal.", "La autorización deberá indicar el uso permitido (por ejemplo, galería web o redes sociales), el periodo y el medio de contacto para solicitar su retiro. No se presume autorización por asistir a un evento, contratar el servicio o aparecer en una fotografía."]
			},
			{
				heading: "Retiro y solicitudes",
				paragraphs: [`Para reportar una imagen o solicitar su retiro, escribe a ${privacyContactEmail} e identifica la página o fotografía. No se incorporarán nombres de integrantes del equipo ni testimonios sin autorización.`]
			}
		],
		sources: privacySources
	},
	{
		slug: "politica-de-cookies",
		title: "Política de cookies",
		shortTitle: "Política de cookies",
		intro: "Esta política describe el uso de cookies y tecnologías similares en el sitio tal como está configurado actualmente.",
		sections: [
			{
				heading: "Cookies del sitio",
				paragraphs: ["Actualmente el sitio no utiliza cookies propias de analítica ni de publicidad, y no guarda preferencias de seguimiento. El proveedor de alojamiento puede utilizar almacenamiento técnico necesario para proteger o entregar el sitio.", "El formulario de cotización no guarda respuestas en cookies ni en una base de datos propia. Al enviarlo, la solicitud se transmite por correo mediante Resend y también se prepara un enlace de WhatsApp para que la persona revise el mensaje."]
			},
			{
				heading: "Contenido de terceros",
				paragraphs: ["El video del carrusel se aloja en este mismo sitio y no incorpora un reproductor de video de terceros. El formulario utiliza Resend para entregar solicitudes por correo; si la persona abre y envía el mensaje de WhatsApp, su navegador se comunica con Meta/WhatsApp. Cada proveedor opera según sus propios términos y avisos.", "El navegador y el proveedor de alojamiento pueden usar almacenamiento técnico necesario para entregar y proteger el sitio. Configurar el navegador para bloquear almacenamiento puede afectar algunas funciones."]
			},
			{
				heading: "Cambios",
				paragraphs: ["Si se incorporan herramientas de analítica, publicidad, mapas, reproductores u otros servicios que utilicen tecnologías adicionales, esta política se actualizará antes de activar esas herramientas."]
			}
		]
	}
];
// src/data/support-faq.ts
var supportFaq = [
	{
		question: "¿Qué servicios ofrecen?",
		answer: "Ofrecemos servicio de meseros, bartender y capitán de meseros para eventos en Cancún y sus alrededores. El equipo y el alcance se confirman en una cotización.",
		keywords: [
			"servicio",
			"servicios",
			"mesero",
			"meseros",
			"bartender",
			"capitán",
			"capitan"
		],
		priority: 1
	},
	{
		question: "¿Cómo solicito una cotización?",
		answer: "Completa el formulario con tus datos de contacto y la información del evento. Al enviarlo, recibimos la solicitud por correo y se abre un mensaje de WhatsApp para que lo revises; tú decides si también lo envías desde esa aplicación.",
		keywords: [
			"cotizar",
			"cotización",
			"cotizacion",
			"reservar",
			"contratar",
			"whatsapp",
			"evento"
		],
		priority: 3
	},
	{
		question: "¿En qué zonas trabajan?",
		answer: "Atendemos eventos en Cancún y sus alrededores. Comparte la ubicación o zona en el formulario para confirmar si podemos cubrir tu evento.",
		keywords: [
			"zona",
			"zonas",
			"ubicación",
			"ubicacion",
			"cobertura",
			"fuera",
			"alrededores",
			"lugar"
		],
		priority: 3
	},
	{
		question: "¿Qué información debo incluir?",
		answer: "Indica el tipo y fecha del evento, horario aproximado, número de invitados, lugar y servicio que necesitas. No incluyas datos bancarios, información sensible ni datos personales de tus invitados.",
		keywords: [
			"información",
			"informacion",
			"datos",
			"formulario",
			"incluir",
			"invitados",
			"detalles"
		],
		priority: 3
	},
	{
		question: "¿Enviar el formulario confirma una reservación?",
		answer: "No. Enviar una solicitud no confirma disponibilidad ni reserva personal. La contratación se confirma por escrito mediante una cotización aceptada con el alcance, fecha, personal, precio final y condiciones.",
		keywords: [
			"reservación",
			"reservacion",
			"reserva",
			"confirmar",
			"contrato",
			"contratación",
			"contratacion",
			"disponibilidad"
		],
		priority: 4
	},
	{
		question: "¿El sitio envía mi solicitud por correo?",
		answer: "Sí. Al enviar el formulario, tus datos se transmiten por correo a Rossy Waiters Services mediante Resend para atender la solicitud. También se abre WhatsApp con un mensaje para que lo revises; solo se transmite a WhatsApp si decides enviarlo.",
		keywords: [
			"correo",
			"email",
			"resend",
			"datos",
			"privacidad",
			"envía",
			"envia",
			"mensaje"
		],
		priority: 3
	},
	{
		question: "¿Cuánto cuesta el servicio?",
		answer: "No publicamos tarifas fijas. El costo depende de la fecha, duración, ubicación, número de personas y personal requerido; solicita una cotización para recibir el importe total y sus condiciones.",
		keywords: [
			"precio",
			"precios",
			"costo",
			"cuánto",
			"cuanto",
			"tarifa",
			"paquete"
		],
		priority: 4
	},
	{
		question: "¿Cómo y cuándo se paga?",
		answer: "El medio preferido de pago es efectivo al concluir el evento, una vez prestado el servicio. Si se acuerda una transferencia, el medio y las condiciones deben quedar por escrito en la cotización aceptada.",
		keywords: [
			"pago",
			"pagar",
			"efectivo",
			"transferencia",
			"banco",
			"liquidar"
		],
		priority: 3
	},
	{
		question: "¿Puedo cancelar y pedir una devolución?",
		answer: "Fuera de los derechos que otorga la ley, la devolución comercial puede solicitarse si cancelas por escrito con al menos 48 horas de anticipación, el pago fue por transferencia y el servicio aún no ha comenzado. Consulta la política completa para conocer el proceso.",
		keywords: [
			"cancelar",
			"cancelación",
			"cancelacion",
			"devolución",
			"devolucion",
			"reembolso",
			"reembolsar"
		],
		priority: 5
	},
	{
		question: "¿Qué pasa si no se paga el servicio?",
		answer: "El pago acordado vence al concluir el servicio. Si queda un saldo pendiente después de que se prestó, la responsable puede requerirlo y ejercer las acciones de cobro permitidas por la ley.",
		keywords: [
			"no pagar",
			"no paga",
			"no pago",
			"no se paga",
			"deuda",
			"adeudo",
			"saldo",
			"impago",
			"consecuencia",
			"consecuencias"
		],
		priority: 4
	},
	{
		question: "¿Cómo contacto al equipo?",
		answer: "Escribe a rossywaitersservices@gmail.com o envía una solicitud desde la página de cotización. El formulario transmite la solicitud por correo y prepara un mensaje de WhatsApp que puedes revisar antes de decidir si también lo envías.",
		keywords: [
			"contacto",
			"correo",
			"email",
			"ayuda",
			"hablar",
			"whatsapp"
		],
		priority: 1
	}
];
// src/components/SupportWidgets.astro
var $$SupportWidgets = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="support-widgets"><section class="chatbot" aria-label="Chat de ayuda al cliente"><div class="chatbot__panel" id="chatbot-panel" hidden><div class="chatbot__header"><div><h2>Ayuda al cliente</h2><p>Respuestas locales; no se envían ni guardan tus preguntas.</p></div><button class="widget-icon-button" type="button" data-chat-close aria-label="Cerrar chat">×</button></div><div class="chatbot__body"><p class="chatbot__welcome">Hola. Puedo responder dudas frecuentes sobre servicios, cobertura, cotizaciones, pagos y cancelaciones. Para ver toda la información, visita <a href="/ayuda/">Ayuda al cliente</a>.</p><div class="chatbot__quick-questions" aria-label="Preguntas frecuentes">${supportFaq.slice(0, 4).map((faq) => renderTemplate`<button type="button"${addAttribute(faq.question, "data-chat-question")}>${faq.question}</button>`)}</div><form class="chatbot__form" data-chat-form><label for="chatbot-question">Escribe una pregunta</label><div class="chatbot__input-row"><input id="chatbot-question" name="question" type="text" autocomplete="off" maxlength="240" placeholder="¿Cómo solicito una cotización?"><button class="chatbot__send" type="submit" aria-label="Enviar pregunta">Enviar</button></div></form><p class="chatbot__answer" data-chat-answer aria-live="polite">No incluyas información personal o financiera en el chat.</p></div></div><button class="floating-control chatbot__toggle" type="button" data-chat-toggle aria-expanded="false" aria-controls="chatbot-panel" aria-label="Abrir ayuda al cliente"><span aria-hidden="true">?</span><span>Ayuda</span></button></section><section class="accessibility" aria-label="Opciones de accesibilidad"><div class="accessibility__panel" id="accessibility-panel" hidden><div class="accessibility__header"><h2>Accesibilidad</h2><button class="widget-icon-button" type="button" data-accessibility-close aria-label="Cerrar opciones">×</button></div><div class="accessibility__options"><button type="button" data-text-size="increase">Aumentar texto</button><button type="button" data-text-size="decrease">Reducir texto</button><button type="button" data-accessibility-toggle="highContrast" aria-pressed="false">Alto contraste</button><button type="button" data-accessibility-toggle="underlinedLinks" aria-pressed="false">Subrayar enlaces</button><button type="button" data-accessibility-toggle="reducedMotion" aria-pressed="false">Reducir movimiento</button><button type="button" data-accessibility-reset>Restablecer opciones</button></div></div><button class="floating-control accessibility__toggle" type="button" data-accessibility-toggle-panel aria-expanded="false" aria-controls="accessibility-panel" aria-label="Abrir opciones de accesibilidad"><span aria-hidden="true">◉</span><span>Accesibilidad</span></button></section><button class="floating-control back-to-top" type="button" data-back-to-top aria-label="Volver arriba" hidden><span aria-hidden="true">↑</span></button></div>${renderScript($$result, "/src/components/SupportWidgets.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/SupportWidgets.astro", void 0);
// src/layouts/SiteLayout.astro
createAstro("https://astro.build");
var $$SiteLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteLayout;
	const { title = "Rossy Waiters Services | Bien atendido, Bien servido", description = "Servicio de meseros, bartenders y capitanes para eventos en Cancún." } = Astro.props;
	const navigation = [
		{
			label: "Inicio",
			href: "/"
		},
		{
			label: "Servicios",
			href: "/servicios/"
		},
		{
			label: "Galería de fotos",
			href: "/galeria-de-fotos/"
		},
		{
			label: "Acerca de",
			href: "/acerca-de/"
		}
	];
	const menuPages = [...navigation, {
		label: "Ayuda al cliente",
		href: "/ayuda/"
	}];
	return renderTemplate`<html lang="es-MX"><head><meta charset="UTF-8"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="viewport" content="width=device-width"><meta name="theme-color" content="#fbfaf8"><meta name="description"${addAttribute(description, "content")}><meta name="generator"${addAttribute(Astro.generator, "content")}><title>${title}</title>${renderHead($$result)}</head><body><a class="skip-link" href="#contenido">Saltar al contenido</a><header class="site-header"><a class="brand" href="/" aria-label="Rossy Waiters Services, inicio"><span class="brand__monogram" aria-hidden="true">R<span>W</span></span><span class="brand__name">ROSSY <span>WAITERS SERVICES</span></span></a><button class="menu-toggle" type="button" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="site-menu"><span></span><span></span></button><nav class="site-nav" id="site-navigation" aria-label="Navegación principal">${navigation.map((item) => renderTemplate`<a class="site-nav__link"${addAttribute(item.href, "href")}${addAttribute(Astro.url.pathname === item.href ? "page" : void 0, "aria-current")}>${item.label}</a>`)}<a class="button button--nav" href="/cotizar/">Cotizar <span aria-hidden="true">↗</span></a></nav></header><div class="nav-quick-actions" data-nav-quick-actions inert aria-label="Accesos rápidos de navegación"><button class="nav-quick-actions__menu" type="button" data-floating-menu-toggle aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="site-menu"><span class="nav-quick-actions__hamburger" aria-hidden="true"><span></span><span></span></span></button><a class="button button--nav nav-quick-actions__quote" href="/cotizar/">Cotizar <span aria-hidden="true">↗</span></a></div><dialog class="site-menu" id="site-menu" data-site-menu aria-labelledby="site-menu-title"><div class="site-menu__panel"><header class="site-menu__header"><div><p class="eyebrow"><span></span> Rossy Waiters Services</p><h2 id="site-menu-title">Explora el sitio</h2></div><button class="site-menu__close" type="button" data-menu-close aria-label="Cerrar menú"><span aria-hidden="true">×</span></button></header><nav class="site-menu__section" aria-label="Páginas del sitio"><h3>Páginas</h3><div class="site-menu__links">${menuPages.map((item) => renderTemplate`<a${addAttribute(item.href, "href")}${addAttribute(Astro.url.pathname === item.href ? "page" : void 0, "aria-current")}>${item.label}<span aria-hidden="true">↗</span></a>`)}<a href="/cotizar/">Cotizar<span aria-hidden="true">↗</span></a></div></nav><nav class="site-menu__section" aria-label="Servicios"><h3>Servicios</h3><div class="site-menu__links site-menu__links--services">${[
		{
			label: "Meseros",
			href: "/cotizar/?servicio=meseros"
		},
		{
			label: "Bartenders",
			href: "/cotizar/?servicio=bartenders"
		},
		{
			label: "Capitán de meseros",
			href: "/cotizar/?servicio=capitan"
		}
	].map((item) => renderTemplate`<a${addAttribute(item.href, "href")}>${item.label}<span aria-hidden="true">↗</span></a>`)}</div></nav><nav class="site-menu__section" aria-label="Información legal"><h3>Información legal</h3><div class="site-menu__links site-menu__links--legal">${legalPages.map((page) => renderTemplate`<a${addAttribute(`/legal/${page.slug}/`, "href")}>${page.shortTitle}<span aria-hidden="true">↗</span></a>`)}</div></nav><a class="button button--nav site-menu__quote" href="/cotizar/">Solicitar cotización <span aria-hidden="true">↗</span></a></div></dialog><main id="contenido">${renderSlot($$result, $$slots["default"])}</main><footer class="site-footer"><details class="site-footer__disclosure"><summary><span>Mostrar enlaces e información</span><span>© ${(/* @__PURE__ */ new Date()).getFullYear()} Rossy Waiters Services by bycalvo</span></summary><div class="site-footer__disclosure-content"><div class="site-footer__main"><div class="site-footer__brand"><a class="brand brand--footer" href="/" aria-label="Rossy Waiters Services, inicio"><span class="brand__monogram" aria-hidden="true">R<span>W</span></span><span class="brand__name">ROSSY <span>WAITERS SERVICES</span></span></a><p>Momentos especiales, atendidos con detalle.</p><p>Cancún, Quintana Roo, México.</p></div><div class="site-footer__column"><h2>Explora</h2><a href="/">Inicio</a><a href="/servicios/">Servicios</a><a href="/galeria-de-fotos/">Galería de fotos</a><a href="/precios/">Precios y paquetes</a><a href="/acerca-de/">Acerca de</a><a href="/cotizar/">Cotizar</a><a href="/ayuda/">Ayuda al cliente</a></div><div class="site-footer__column"><h2>Contacto</h2><a href="mailto:rossywaitersservices@gmail.com">rossywaitersservices@gmail.com</a></div><div class="site-footer__column"><h2>Información legal</h2>${legalPages.slice(0, 5).map((page) => renderTemplate`<a${addAttribute(`/legal/${page.slug}/`, "href")}>${page.shortTitle}</a>`)}</div><div class="site-footer__column"><h2>Más avisos</h2>${legalPages.slice(5).map((page) => renderTemplate`<a${addAttribute(`/legal/${page.slug}/`, "href")}>${page.shortTitle}</a>`)}</div></div><p class="site-footer__disclaimer">Domicilio para recibir notificaciones: ${businessAddress}.</p></div></details></footer>${renderComponent($$result, "SupportWidgets", $$SupportWidgets, {})}${renderScript($$result, "/src/layouts/SiteLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/src/layouts/SiteLayout.astro", void 0);
export { createComponent as a, renderScript as i, supportFaq as n, __exportAll as o, legalPages as r, $$SiteLayout as t };

//# sourceMappingURL=SiteLayout_DvDhe-XB.mjs.map