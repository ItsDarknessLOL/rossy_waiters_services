globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, n as supportFaq, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
// src/pages/ayuda.astro
var ayuda_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Ayuda,
	file: () => $$file,
	url: () => $$url
});
var $$Ayuda = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Ayuda al cliente | Rossy Waiters Services",
		"description": "Respuestas a preguntas frecuentes sobre servicios, cotizaciones, pagos y cancelaciones."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="legal-hero help-hero"><div class="legal-hero__inner"><p class="eyebrow"><span></span> Atención al cliente</p><h1>¿Cómo podemos ayudarte?</h1><p>Encuentra información rápida sobre nuestros servicios y el proceso de cotización.</p></div></header><section class="help-page section-wrap" aria-label="Preguntas frecuentes"><div class="help-page__questions">${supportFaq.map((faq) => renderTemplate`<details class="help-page__item"><summary>${faq.question}</summary><p>${faq.answer}</p></details>`)}</div><aside class="help-page__contact"><h2>¿Necesitas atención personalizada?</h2><p>Escríbenos o comparte los detalles de tu evento en el formulario de cotización.</p><a class="button button--nav" href="/cotizar/">Solicitar cotización <span aria-hidden="true">↗</span></a><a href="mailto:rossywaitersservices@gmail.com">rossywaitersservices@gmail.com</a></aside><p class="help-page__privacy">El chat de este sitio utiliza respuestas frecuentes incluidas localmente en la página. No es una persona, no sustituye la cotización escrita y no almacena ni envía tus preguntas.</p></section>` })}`;
}, "/src/pages/ayuda.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/ayuda.astro";
var $$url = "/ayuda";
// \0virtual:astro:page:src/pages/ayuda@_@astro
var page = () => ayuda_exports;
export { page };

//# sourceMappingURL=ayuda_BQ7IBteS.mjs.map