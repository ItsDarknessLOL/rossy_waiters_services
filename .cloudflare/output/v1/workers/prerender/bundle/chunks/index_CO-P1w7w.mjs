globalThis.process ??= {};
globalThis.process.env ??= {};
import "./compiler_DyTF7EX4.mjs";
import { _ as addAttribute, d as renderTemplate, f as maybeRenderHead, r as renderComponent } from "./server_--vbp_3L.mjs";
import { a as createComponent, i as renderScript, o as __exportAll, t as $$SiteLayout } from "./SiteLayout_DvDhe-XB.mjs";
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const slides = [
		{
			type: "image",
			src: "/imagenes/photo_5109885131253549914_y.jpg",
			alt: "Montaje de mesas junto a la marina para una celebración"
		},
		{
			type: "video",
			src: "/videos/Rossy_waiters_services_hero.mp4",
			poster: "/imagenes/photo_5109885131253549930_y.jpg",
			alt: "Video de ambiente de restaurante y servicio"
		},
		{
			type: "image",
			src: "/imagenes/photo_5109885131253549927_y.jpg",
			alt: "Mesa de celebración con mantelería oscura y vajilla preparada"
		},
		{
			type: "image",
			src: "/imagenes/salon-evento-optimizado.jpg",
			alt: "Salón preparado para una celebración"
		}
	];
	return renderTemplate`${renderComponent($$result, "SiteLayout", $$SiteLayout, {}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="hero" id="inicio" aria-labelledby="hero-title"><div class="hero__slides" data-carousel aria-live="off">${slides.map((slide, index) => renderTemplate`<div${addAttribute(["hero__slide", { "is-active": index === 0 }], "class:list")} data-slide${addAttribute(slide.type, "data-type")}${addAttribute(slide.type === "video" ? 3e4 : 5e3, "data-duration")}${addAttribute(index !== 0 ? "true" : "false", "aria-hidden")}>${slide.type === "video" ? renderTemplate`<video class="hero__media"${addAttribute(slide.src, "src")}${addAttribute(slide.poster, "poster")} muted playsinline loop preload="none"${addAttribute(slide.alt, "aria-label")}></video>` : renderTemplate`<img class="hero__media"${addAttribute(slide.src, "src")}${addAttribute(slide.alt, "alt")}${addAttribute(index === 0 ? "high" : "auto", "fetchpriority")}${addAttribute(index === 0 ? "eager" : "lazy", "loading")}>`}</div>`)}</div><div class="hero__veil" aria-hidden="true"></div><div class="hero__content"><p class="eyebrow eyebrow--light"><span></span> Celebraciones inolvidables en Cancún</p><h1 id="hero-title">Bien atendido,<br><em>Bien servido</em></h1><p class="hero__description">Servicio de meseros con experiencia en Cancún, disponibles para eventos, fiestas, cumpleaños, quinceaños, bodas y más. ¡Cotiza ya tu evento!</p><div class="hero__actions"><a class="button button--light" href="/cotizar/">Cotiza tu evento <span aria-hidden="true">↗</span></a><a class="hero__text-link" href="/servicios/">Conoce nuestros servicios <span aria-hidden="true">→</span></a></div></div><div class="hero__signature" aria-hidden="true"><span class="hero__signature-line"></span><span>Atención con calidez</span></div><div class="carousel-controls" aria-label="Controles de galería"><span class="carousel-controls__count" data-slide-count>01 <span>/ 04</span></span><div class="carousel-controls__buttons"><button class="carousel-button" type="button" data-previous aria-label="Imagen anterior"><span aria-hidden="true">←</span></button><button class="carousel-button" type="button" data-next aria-label="Siguiente imagen"><span aria-hidden="true">→</span></button></div><span class="carousel-controls__progress" aria-hidden="true"><span data-progress></span></span></div><a class="hero__scroll" href="/servicios/"><span></span> Desliza para descubrir</a></section><div class="trust-strip" aria-label="Tipos de eventos"><span>Momentos especiales, atendidos con detalle</span><div class="trust-strip__events"><span>Bodas</span><i></i><span>Celebraciones</span><i></i><span>Eventos privados</span></div></div><section class="intro-section section-wrap"><div class="intro-section__heading"><p class="eyebrow"><span></span> El arte de servir</p><h2>Cada detalle cuenta.<br><em>Cada invitado también.</em></h2></div><div class="intro-section__copy"><p>Acompañamos celebraciones en Cancún con personal de servicio atento y experimentado. Nos coordinamos contigo para que cada invitado se sienta bienvenido.</p><a class="underlined-link" href="/servicios/">Conoce cómo funciona <span aria-hidden="true">↗</span></a></div></section><section class="home-process"><div class="section-wrap"><div class="section-heading"><div><p class="eyebrow"><span></span> Sencillo y personalizado</p><h2>Así empieza <em>tu evento.</em></h2></div><a class="underlined-link" href="/cotizar/">Cuéntanos tus planes <span aria-hidden="true">↗</span></a></div><div class="process-grid"><article class="process-card"><span>01</span><h3>Nos cuentas</h3><p>Comparte la fecha, el lugar y el tipo de celebración que estás planeando.</p></article><article class="process-card"><span>02</span><h3>Preparamos tu cotización</h3><p>Revisamos contigo el personal y los detalles necesarios para tu evento.</p></article><article class="process-card"><span>03</span><h3>Confirmamos el servicio</h3><p>Con la cotización aceptada, coordinamos los detalles para el día de tu celebración.</p></article></div></div></section><section class="home-about"><div class="home-about__image"><img src="/imagenes/photo_5109885131253549927_y.jpg" alt="Montaje cuidado de mesa y vajilla para una celebración" loading="lazy"></div><div class="home-about__content"><p class="eyebrow eyebrow--light"><span></span> Servicio con rostro humano</p><h2>Una celebración merece<br><em>sentirse especial.</em></h2><p>Rossy Waiters Services acompaña eventos con hospitalidad, coordinación y cuidado en cada detalle.</p><a class="button button--outline" href="/acerca-de/">Conoce a Rossy <span aria-hidden="true">↗</span></a></div></section><section class="home-gallery section-wrap"><div class="section-heading"><div><p class="eyebrow"><span></span> Momentos reales</p><h2>Un vistazo a <em>nuestro trabajo.</em></h2></div><a class="underlined-link" href="/galeria-de-fotos/">Ver galería <span aria-hidden="true">↗</span></a></div><div class="home-gallery__images"><img src="/imagenes/photo_5109885131253549914_y.jpg" alt="Montaje de mesas en una celebración" loading="lazy"><img src="/imagenes/photo_5109885131253549930_y.jpg" alt="Mesa de evento con vajilla y centro floral" loading="lazy"><div class="home-gallery__note"><span aria-hidden="true">“</span><p>Momentos bien vividos, recuerdos bien servidos.</p></div></div></section><section class="closing-cta"><p class="eyebrow eyebrow--light"><span></span> ¿Planeas una celebración?</p><h2>Hablemos de<br><em>tu evento.</em></h2><p>Cuéntanos lo que imaginas y preparemos una cotización a la medida.</p><a class="button button--light" href="/cotizar/">Solicitar cotización <span aria-hidden="true">↗</span></a></section>${renderScript($$result, "/src/pages/index.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "D:/Practicas_ITC/bycalvo_web_services/rossy_waiters_services/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };

//# sourceMappingURL=index_CO-P1w7w.mjs.map