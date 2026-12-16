globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { _ as addAttribute, d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
import { t as $$PageHero } from "./PageHero_BizMxwml.mjs";
// src/pages/galeria-de-fotos.astro
var galeria_de_fotos_exports = /* @__PURE__ */ __exportAll({
	default: () => $$GaleriaDeFotos,
	file: () => $$file,
	url: () => $$url
});
var $$GaleriaDeFotos = createComponent(($$result, $$props, $$slots) => {
	const photos = [
		{
			src: "/imagenes/photo_5109885131253549914_y.jpg",
			alt: "Montaje de mesas junto a la marina para una celebración",
			caption: "Una mesa lista para recibir"
		},
		{
			src: "/imagenes/photo_5109885131253549927_y.jpg",
			alt: "Mesa preparada con mantelería oscura, vajilla y copas",
			caption: "Detalles que se disfrutan"
		},
		{
			src: "/imagenes/photo_5109885131253549930_y.jpg",
			alt: "Mesa de evento con vajilla blanca y centro floral",
			caption: "Celebraciones con encanto"
		},
		{
			src: "/imagenes/salon-evento-optimizado.jpg",
			alt: "Salón decorado y listo para una celebración",
			caption: "Un espacio listo para recibir"
		}
	];
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Galería de fotos | Rossy Waiters Services",
		"description": "Conoce algunos montajes y momentos de Rossy Waiters Services en Cancún."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", $$PageHero, {
		"eyebrow": "Momentos reales",
		"title": "Una mirada a",
		"accent": "cada detalle.",
		"description": "Una pequeña muestra de celebraciones y montajes de eventos.",
		"image": "/imagenes/photo_5109885131253549914_y.jpg",
		"imageAlt": "Montaje de mesa para una celebración en Cancún"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a class="button button--light" href="/cotizar/">Planea tu evento <span aria-hidden="true">↗</span></a>` })}<section class="gallery-page section-wrap"><div class="gallery-page__intro"><p class="eyebrow"><span></span> Nuestro trabajo</p><h2>La atención está<br><em>en los detalles.</em></h2><p>Imágenes de montajes compartidas para mostrar el cuidado en los detalles de cada celebración.</p></div><div class="photo-wall">${photos.map((photo, index) => renderTemplate`<figure${addAttribute(["photo-wall__item", { "photo-wall__item--tall": index === 0 || index === 3 }], "class:list")}><img${addAttribute(photo.src, "src")}${addAttribute(photo.alt, "alt")} loading="lazy"><figcaption>${photo.caption}</figcaption></figure>`)}</div><p class="photo-permission-note">Las fotografías de personas identificables solo deben publicarse con la autorización correspondiente. Consulta los <a href="/legal/terminos-de-uso-de-imagenes/">términos de uso de imágenes</a>.</p></section><section class="closing-cta"><p class="eyebrow eyebrow--light"><span></span> Tu celebración será única</p><h2>Imaginemos juntos<br><em>cómo se verá.</em></h2><a class="button button--light" href="/cotizar/">Solicitar cotización <span aria-hidden="true">↗</span></a></section>` })}`;
}, "/src/pages/galeria-de-fotos.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/galeria-de-fotos.astro";
var $$url = "/galeria-de-fotos";
// \0virtual:astro:page:src/pages/galeria-de-fotos@_@astro
var page = () => galeria_de_fotos_exports;
export { page };

//# sourceMappingURL=galeria-de-fotos_vY9wBZfp.mjs.map