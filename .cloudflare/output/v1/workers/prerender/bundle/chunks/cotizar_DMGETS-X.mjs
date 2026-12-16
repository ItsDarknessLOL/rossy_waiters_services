globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { _ as addAttribute, d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, i as renderScript, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
import { t as $$PageHero } from "./PageHero_BizMxwml.mjs";
// src/pages/cotizar.astro
var cotizar_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Cotizar,
	file: () => $$file,
	url: () => $$url
});
var $$Cotizar = createComponent(($$result, $$props, $$slots) => {
	const whatsappNumber = [
		"52",
		"998",
		"232",
		"2202"
	].join("");
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Cotiza tu evento | Rossy Waiters Services",
		"description": "Cuéntanos sobre tu evento en Cancún: recibimos tu solicitud por correo y podrás revisarla también en WhatsApp."
	}, { "default": async ($$result) => renderTemplate`${renderComponent($$result, "PageHero", $$PageHero, {
		"eyebrow": "Cuéntanos tus planes",
		"title": "Tu celebración",
		"accent": "empieza aquí.",
		"description": "Completa los datos para enviarnos tu solicitud por correo y revisa el mensaje antes de continuar a WhatsApp.",
		"image": "/imagenes/photo_5109885131253549914_y.jpg",
		"imageAlt": "Mesa de celebración junto a la marina"
	})}${maybeRenderHead($$result)}<section class="quote-page section-wrap"><div class="quote-page__intro"><p class="eyebrow"><span></span> Solicitud de cotización</p><h2>Hablemos de<br><em>tu evento.</em></h2><p>Comparte lo esencial para preparar una propuesta. La solicitud se enviará a nuestro correo y podrás revisar el mensaje antes de decidir si lo envías también por WhatsApp.</p><div class="quote-page__privacy"><span aria-hidden="true">✦</span><p>Tus respuestas no se guardan en una base de datos de este sitio. Al enviar el formulario, los datos se transmitirán por correo a Rossy Waiters Services mediante Resend y se abrirá un mensaje de WhatsApp para que lo revises. Consulta el<a href="/legal/aviso-de-privacidad-simplificado/">aviso de privacidad simplificado</a>.</p></div></div><form class="quote-form" data-quote-form${addAttribute(whatsappNumber, "data-whatsapp-number")}><div class="quote-form__grid"><label><span>Nombre *</span><input name="nombre" autocomplete="name" required maxlength="100"></label><label><span>Tu teléfono *</span><input name="telefono" type="tel" autocomplete="tel" required maxlength="30"></label><label><span>Correo electrónico <small>(opcional)</small></span><input name="correo" type="email" autocomplete="email" maxlength="160"></label><label><span>Tipo de evento *</span><select name="tipoEvento" required><option value="" selected disabled>Selecciona una opción</option><option>Boda</option><option>Quinceaños</option><option>Cumpleaños</option><option>Fiesta o celebración</option><option>Evento empresarial</option><option>Otro</option></select></label><label><span>Fecha del evento *</span><input name="fecha" type="date" required></label><label><span>Horario aproximado <small>(opcional)</small></span><input name="hora" type="time"></label><label><span>Número aproximado de invitados</span><input name="invitados" type="number" min="1" max="10000" inputmode="numeric"></label><label class="quote-form__full"><span>Lugar o zona del evento *</span><input name="lugar" autocomplete="off" required maxlength="160" placeholder="Cancún, hotel, salón..."></label><label class="quote-form__full"><span>¿Qué servicio necesitas?</span><select name="servicio"><option value="" selected>Me gustaría recibir una recomendación</option><option value="meseros">Meseros</option><option value="bartenders">Bartenders</option><option value="capitan">Capitán de meseros</option><option value="multiple">Más de un servicio</option></select></label><label class="quote-form__full"><span>Cuéntanos algún detalle adicional <small>(opcional)</small></span><textarea name="detalles" rows="4" maxlength="1000" placeholder="Horario aproximado, tipo de servicio u otra información útil"></textarea></label></div><div class="quote-form__honeypot" aria-hidden="true"><label for="quote-website">Deja este campo vacío</label><input id="quote-website" name="website" type="text" tabindex="-1" autocomplete="off"></div><label class="quote-form__consent"><input name="privacidad" type="checkbox" required><span>He leído el <a href="/legal/aviso-de-privacidad-simplificado/">aviso de privacidad</a> y acepto que mis datos se envíen por correo a Rossy Waiters Services mediante Resend para atender mi solicitud. También autorizo que se prepare un mensaje de WhatsApp para revisarlo; solo se transmitirá a WhatsApp si decido enviarlo desde esa aplicación.</span></label><p class="quote-form__hint">No incluyas datos sensibles, bancarios ni información personal de tus invitados. La solicitud se envía por correo al enviar este formulario; el número de WhatsApp no se muestra como texto, pero el enlace de destino puede consultarse en el navegador.</p><button class="button button--dark" type="submit" data-quote-submit>Enviar solicitud y abrir WhatsApp <span aria-hidden="true">↗</span></button><p class="quote-form__status" data-quote-status role="status" aria-live="polite"></p><a class="quote-form__fallback" data-quote-fallback target="_blank" rel="noopener noreferrer" hidden>Abrir WhatsApp con tu solicitud</a></form></section>${renderScript($$result, "/src/pages/cotizar.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/src/pages/cotizar.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/cotizar.astro";
var $$url = "/cotizar";
// \0virtual:astro:page:src/pages/cotizar@_@astro
var page = () => cotizar_exports;
export { page };

//# sourceMappingURL=cotizar_DMGETS-X.mjs.map