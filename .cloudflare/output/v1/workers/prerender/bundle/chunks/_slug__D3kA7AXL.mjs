globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as createAstro } from "./compiler_DyTF7EX4.mjs";
import { _ as addAttribute, d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, o as __exportAll, r as legalPages, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
// src/pages/legal/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
function getStaticPaths() {
	return legalPages.map((page) => ({
		params: { slug: page.slug },
		props: { page }
	}));
}
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { page } = Astro.props;
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": `${page.title} | Rossy Waiters Services`,
		"description": page.intro
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="legal-hero"><div class="legal-hero__inner"><p class="eyebrow"><span></span> Información legal</p><h1>${page.title}</h1><p>${page.intro}</p><span class="legal-hero__date">Última actualización: 16 de diciembre de 2026</span></div></header><article class="legal-document section-wrap"><aside class="legal-alert" aria-label="Alcance del documento"><strong>Documento informativo: revisa las condiciones aplicables a tu contratación.</strong><span>Estos textos no limitan los derechos reconocidos por la legislación mexicana. Las condiciones específicas del evento deberán quedar en la cotización aceptada; ante dudas, solicita aclaración antes de contratar.</span></aside><div class="legal-document__content">${page.sections.map((section) => renderTemplate`<section><h2>${section.heading}</h2>${section.paragraphs.map((paragraph) => renderTemplate`<p>${paragraph}</p>`)}${section.bullets && renderTemplate`<ul>${section.bullets.map((bullet) => renderTemplate`<li>${bullet}</li>`)}</ul>`}</section>`)}</div>${page.sources && renderTemplate`<aside class="legal-sources"><h2>Fuentes oficiales de referencia</h2><ul>${page.sources.map((source) => renderTemplate`<li><a${addAttribute(source.url, "href")} target="_blank" rel="noopener noreferrer">${source.label}</a></li>`)}</ul><p>Este material informativo no sustituye la orientación jurídica profesional. Las condiciones deben corresponder a las prácticas reales y a la cotización aceptada para cada evento.</p></aside>`}<a class="legal-document__back" href="/cotizar/">Volver a cotizar <span aria-hidden="true">↗</span></a></article>` })}`;
}, "/src/pages/legal/[slug].astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/legal/[slug].astro";
var $$url = "/legal/[slug]";
// \0virtual:astro:page:src/pages/legal/[slug]@_@astro
var page = () => _slug__exports;
export { page };

//# sourceMappingURL=_slug__D3kA7AXL.mjs.map