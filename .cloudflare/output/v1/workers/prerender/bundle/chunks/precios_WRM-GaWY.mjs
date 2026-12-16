globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
import { t as $$PageHero } from "./PageHero_BizMxwml.mjs";
// src/pages/precios.astro
var precios_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Precios,
	file: () => $$file,
	url: () => $$url
});
var $$Precios = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Precios y paquetes | Rossy Waiters Services",
		"description": "Consulta paquetes y solicita una cotización para tu evento en Cancún."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", $$PageHero, {
		"eyebrow": "Cotizaciones para cada celebración",
		"title": "Tu evento merece",
		"accent": "un buen plan.",
		"description": "Estamos preparando opciones de paquetes. Cuéntanos los detalles de tu celebración para solicitar información y una cotización.",
		"image": "/imagenes/photo_5109885131253549930_y.jpg",
		"imageAlt": "Montaje de mesa y centro floral para una celebración"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a class="button button--light" href="/cotizar/">Solicitar información y cotización <span aria-hidden="true">↗</span></a>` })}<section class="packages-section section-wrap"><div class="packages-section__heading"><p class="eyebrow"><span></span> Próximamente</p><h2>Paquetes pensados<br><em>para celebrar.</em></h2><p>Estamos organizando opciones para distintos tipos de evento. Por ahora, cuéntanos qué personal y servicio necesitas para preparar una cotización a la medida.</p><a class="underlined-link" href="/servicios/">Conocer nuestros servicios <span aria-hidden="true">↗</span></a></div><div class="package-preview"><span class="package-preview__ornament" aria-hidden="true">RW</span><p>Una propuesta<br><em>a la medida.</em></p><span>MESEROS · BARTENDERS · CAPITANES</span></div></section><section class="closing-cta"><p class="eyebrow eyebrow--light"><span></span> Tu fecha y tus necesidades</p><h2>Conversemos sobre<br><em>tu cotización.</em></h2><a class="button button--light" href="/cotizar/">Cotizar mi evento <span aria-hidden="true">↗</span></a></section>` })}`;
}, "/src/pages/precios.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/precios.astro";
var $$url = "/precios";
// \0virtual:astro:page:src/pages/precios@_@astro
var page = () => precios_exports;
export { page };

//# sourceMappingURL=precios_WRM-GaWY.mjs.map