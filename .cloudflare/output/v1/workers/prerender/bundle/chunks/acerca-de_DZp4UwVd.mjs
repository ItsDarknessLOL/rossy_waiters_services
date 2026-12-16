globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
import { t as $$PageHero } from "./PageHero_BizMxwml.mjs";
// src/pages/acerca-de.astro
var acerca_de_exports = /* @__PURE__ */ __exportAll({
	default: () => $$AcercaDe,
	file: () => $$file,
	url: () => $$url
});
var $$AcercaDe = createComponent(($$result, $$props, $$slots) => {
	const contributorRoles = [
		"Meseros",
		"Bartenders",
		"Capitanes de meseros"
	];
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {
		"title": "Acerca de Rossy Waiters Services",
		"description": "Conoce a Sara Calvo Méndez, Rossy, y el propósito de Rossy Waiters Services en Cancún."
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PageHero", $$PageHero, {
		"eyebrow": "Hospitalidad hecha con intención",
		"title": "El servicio también",
		"accent": "crea recuerdos.",
		"description": "Conoce a la persona y al equipo detrás de Rossy Waiters Services.",
		"image": "/imagenes/photo_5109885131253549914_y.jpg",
		"imageAlt": "Montaje de mesas junto a la marina"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a class="button button--light" href="/cotizar/">Hablemos de tu evento <span aria-hidden="true">↗</span></a>` })}<section class="founder-section section-wrap"><div class="founder-section__photo"><img src="/imagenes/photo_5109885131253549927_y.jpg" alt="Montaje de mesa preparado para una celebración" loading="lazy"><span>Detalles de una celebración · Cancún</span></div><div class="founder-section__copy"><p class="eyebrow"><span></span> Nuestra anfitriona</p><h2>Sara Calvo Méndez,<br><em>“Rossy”.</em></h2><p>Sara Calvo Méndez, conocida como Rossy, está al frente de Rossy Waiters Services. Desde Cancún, acompaña a quienes buscan un equipo atento para sus celebraciones.</p><p>Su forma de entender el servicio pone en el centro la amabilidad, la coordinación y el respeto por cada ocasión y cada persona invitada.</p></div></section><section class="mission-section"><div class="section-wrap mission-grid"><article><p class="eyebrow"><span></span> Misión</p><h2>Servir con<br><em>cuidado.</em></h2><p>Acompañar eventos con atención cálida y organizada, ayudando a que anfitriones e invitados disfruten de una experiencia amable.</p></article><article><p class="eyebrow"><span></span> Visión</p><h2>Crecer con<br><em>cada encuentro.</em></h2><p>Construir un equipo confiable y cercano en Cancún, reconocido por su disposición, respeto y atención a los detalles.</p></article></div><p class="mission-section__note">Misión y visión editoriales para el sitio, pendientes de validación por Sara.</p></section><section class="contributors-section section-wrap"><div><p class="eyebrow"><span></span> Las personas hacen el servicio</p><h2>Un equipo que<br><em>acompaña.</em></h2></div><div class="contributors-section__copy"><p>Cada celebración se apoya en el trabajo de meseros, bartenders y capitanes de servicio. En esta sección podremos presentar a quienes colaboran con nosotros, con sus nombres y fotografías solo cuando contemos con su autorización.</p></div><div class="contributor-cards">${contributorRoles.map((role) => renderTemplate`<article class="contributor-card"><div class="contributor-card__photo" aria-hidden="true"><span>+</span></div><div><h3>${role}</h3><p>Espacio para perfil y fotografía autorizada.</p></div></article>`)}</div></section><section class="closing-cta"><p class="eyebrow eyebrow--light"><span></span> Nos encantará conocerte</p><h2>Hagamos de tu evento<br><em>un buen recuerdo.</em></h2><a class="button button--light" href="/cotizar/">Cotiza tu evento <span aria-hidden="true">↗</span></a></section>` })}`;
}, "/src/pages/acerca-de.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/acerca-de.astro";
var $$url = "/acerca-de";
// \0virtual:astro:page:src/pages/acerca-de@_@astro
var page = () => acerca_de_exports;
export { page };

//# sourceMappingURL=acerca-de_DZp4UwVd.mjs.map