globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as createComponent } from "./SiteLayout_DvDhe-XB.mjs";
import { _ as addAttribute, c as renderSlot, d as renderTemplate, f as maybeRenderHead } from "./server_--vbp_3L.mjs";
import { t as createAstro } from "./compiler_DyTF7EX4.mjs";
// src/components/PageHero.astro
createAstro("https://astro.build");
var $$PageHero = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PageHero;
	const { eyebrow, title, accent, description, image, imageAlt } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section class="page-hero"${addAttribute(`--page-hero-image: url("${image}")`, "style")}${addAttribute(eyebrow, "aria-label")}><div class="page-hero__overlay" aria-hidden="true"></div><div class="page-hero__content"><p class="eyebrow eyebrow--light"><span></span>${eyebrow}</p><h1>${title} ${accent && renderTemplate`<em>${accent}</em>`}</h1><p>${description}</p>${renderSlot($$result, $$slots["default"])}</div><span class="page-hero__caption">${imageAlt}</span></section>`;
}, "/src/components/PageHero.astro", void 0);
export { $$PageHero as t };

//# sourceMappingURL=PageHero_BizMxwml.mjs.map