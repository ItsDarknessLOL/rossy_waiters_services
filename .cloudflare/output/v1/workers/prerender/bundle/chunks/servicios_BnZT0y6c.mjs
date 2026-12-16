globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { _ as addAttribute, d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
import { t as $$PageHero } from "./PageHero_BizMxwml.mjs";
// src/pages/servicios.astro
var servicios_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Servicios,
	file: () => $$file,
	url: () => $$url
});
var $$Servicios = createComponent(($$result, $$props, $$slots) => {
	const services = [
		{
			number: "01",
			title: "Meseros",
			description: "Atención a invitados y apoyo en el servicio de alimentos y bebidas, de acuerdo con las necesidades de tu celebración.",
			image: "/imagenes/photo_5109885131253549914_y.jpg",
			alt: "Mesas preparadas para el servicio de invitados",
			service: "meseros"
		},
		{
			number: "02",
			title: "Bartenders",
			description: "Personal para acompañar la barra y el servicio de bebidas durante tu evento. El menú y el equipo se confirman en la cotización.",
			image: "/imagenes/photo_5109885131253549927_y.jpg",
			alt: "Montaje de mesa elegante para una celebración",
			service: "bartenders"
		},
		{
			number: "03",
			title: "Capitán de meseros",
			description: "Coordinación del personal de servicio y enlace contigo o con la persona organizadora durante el evento.",
			image: "/imagenes/photo_5109885131253549930_y.jpg",
			alt: "Montaje de mesa para un evento",
			service: "capitan"
		}
	];
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Servicios para eventos | Rossy Waiters Services",
		"description": "Meseros, bartenders y capitanes de meseros para eventos en Cancún. Solicita información y una cotización."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", $$PageHero, {
		"eyebrow": "Servicio para tus momentos importantes",
		"title": "Un equipo atento,",
		"accent": "a tu lado.",
		"description": "Personal de servicio para bodas, cumpleaños, quinceaños, fiestas y celebraciones privadas en Cancún.",
		"image": "/imagenes/photo_5109885131253549930_y.jpg",
		"imageAlt": "Preparación de una mesa para una celebración"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a class="button button--light" href="/cotizar/">Chatea con nosotros o solicita cotización <span aria-hidden="true">↗</span></a>` })}<section class="content-section section-wrap"><div class="section-heading"><div><p class="eyebrow"><span></span> Lo que podemos ofrecer</p><h2>Servicio que se<br><em>adapta a tu evento.</em></h2></div><p class="section-heading__copy">El equipo y el alcance se ajustan a la fecha, lugar, duración y formato de cada celebración.</p></div><div class="service-grid">${services.map((service) => renderTemplate`<article class="service-card"><div class="service-card__image"><img${addAttribute(service.image, "src")}${addAttribute(service.alt, "alt")} loading="lazy"><span>${service.number}</span></div><div class="service-card__body"><h3>${service.title}</h3><p>${service.description}</p><a class="button button--dark"${addAttribute(`/cotizar/?servicio=${service.service}`, "href")}>Solicitar información y cotización <span aria-hidden="true">↗</span></a></div></article>`)}</div></section><section class="service-details"><div class="section-wrap service-details__grid"><div><p class="eyebrow"><span></span> Antes de tu evento</p><h2>¿Cómo funciona<br><em>el servicio?</em></h2></div><div class="service-details__steps"><article><span>01</span><div><h3>Comparte los detalles</h3><p>Fecha, sede, horario, tipo de evento y una idea del número de invitados.</p></div></article><article><span>02</span><div><h3>Revisamos el equipo</h3><p>Definimos contigo el personal que necesitas y el alcance de sus funciones.</p></div></article><article><span>03</span><div><h3>Confirmamos por escrito</h3><p>La cotización detalla disponibilidad, servicio, precio total, impuestos y condiciones acordadas.</p></div></article></div></div></section><section class="closing-cta"><p class="eyebrow eyebrow--light"><span></span> Cada evento es distinto</p><h2>Cuéntanos qué<br><em>estás celebrando.</em></h2><a class="button button--light" href="/cotizar/">Cotizar servicio <span aria-hidden="true">↗</span></a></section>` })}`;
}, "/src/pages/servicios.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/servicios.astro";
var $$url = "/servicios";
// \0virtual:astro:page:src/pages/servicios@_@astro
var page = () => servicios_exports;
export { page };

//# sourceMappingURL=servicios_BnZT0y6c.mjs.map