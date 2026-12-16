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
			'Completa el formulario con tus datos de contacto y la información del evento. Al enviarlo, recibimos la solicitud por correo y se abre un mensaje de WhatsApp para que lo revises; tú decides si también lo envías desde esa aplicación.',
		keywords: ['cotizar', 'cotización', 'cotizacion', 'reservar', 'contratar', 'whatsapp', 'evento'],
		priority: 3,
	},
	{
		question: '¿En qué zonas trabajan?',
		answer:
			'Atendemos eventos en Cancún y sus alrededores. Comparte la ubicación o zona en el formulario para confirmar si podemos cubrir tu evento.',
		keywords: ['zona', 'zonas', 'ubicación', 'ubicacion', 'cobertura', 'fuera', 'alrededores', 'lugar'],
		priority: 3,
	},
	{
		question: '¿Qué información debo incluir?',
		answer:
			'Indica el tipo y fecha del evento, horario aproximado, número de invitados, lugar y servicio que necesitas. No incluyas datos bancarios, información sensible ni datos personales de tus invitados.',
		keywords: ['información', 'informacion', 'datos', 'formulario', 'incluir', 'invitados', 'detalles'],
		priority: 3,
	},
	{
		question: '¿Enviar el formulario confirma una reservación?',
		answer:
			'No. Enviar una solicitud no confirma disponibilidad ni reserva personal. La contratación se confirma por escrito mediante una cotización aceptada con el alcance, fecha, personal, precio final y condiciones.',
		keywords: ['reservación', 'reservacion', 'reserva', 'confirmar', 'contrato', 'contratación', 'contratacion', 'disponibilidad'],
		priority: 4,
	},
	{
		question: '¿El sitio envía mi solicitud por correo?',
		answer:
			'Sí. Al enviar el formulario, tus datos se transmiten por correo a Rossy Waiters Services mediante Resend para atender la solicitud. También se abre WhatsApp con un mensaje para que lo revises; solo se transmite a WhatsApp si decides enviarlo.',
		keywords: ['correo', 'email', 'resend', 'datos', 'privacidad', 'envía', 'envia', 'mensaje'],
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
			'Escribe a rossywaitersservices@gmail.com o envía una solicitud desde la página de cotización. El formulario transmite la solicitud por correo y prepara un mensaje de WhatsApp que puedes revisar antes de decidir si también lo envías.',
		keywords: ['contacto', 'correo', 'email', 'ayuda', 'hablar', 'whatsapp'],
		priority: 1,
	},
];
