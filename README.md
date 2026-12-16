# Rossy Waiters Services

Sitio web Astro para presentar servicios de meseros, bartenders y capitanes de meseros en Cancún, mostrar fotografías y recibir solicitudes de cotización.

## Desarrollo

```sh
npm install
npm run dev
npm run build
npm run preview
```

La aplicación se genera como sitio estático y utiliza el adaptador de Cloudflare configurado en `astro.config.mjs`.

## Páginas

- `/`: presentación general y carrusel del hero.
- `/servicios/`: servicios y enlaces para solicitar información y cotización.
- `/galeria-de-fotos/`: fotografías del equipo y de montajes.
- `/precios/`: información de paquetes, en preparación.
- `/acerca-de/`: información de Rossy y del equipo.
- `/cotizar/`: formulario que prepara un mensaje para WhatsApp.
- `/ayuda/`: preguntas frecuentes y opciones para atención al cliente.
- `/legal/<slug>/`: avisos y condiciones; las páginas se definen en `src/data/legal-pages.ts`.

Las imágenes locales optimizadas se guardan en `public/imagenes/` y los videos locales del hero en `public/videos/`. El video `public/videos/Rossy_waiters_services_hero.mp4` es un recurso de stock de Pexels guardado localmente. Los originales de alta resolución o imágenes pendientes de autorización se conservan en `src/assets/imagenes-originales/`, que no se publica automáticamente. El carrusel del inicio usa medios locales.

## Cotización y avisos legales

El formulario no envía ni guarda datos en un servidor propio: prepara un enlace de WhatsApp para que la persona revise y confirme el mensaje. El número de destino no aparece como texto visible, pero un enlace directo de WhatsApp permite recuperarlo desde el código o las herramientas del navegador; no debe considerarse información secreta.

El correo de contacto y privacidad es `rossywaitersservices@gmail.com`. El domicilio para recibir notificaciones está incluido en los avisos legales. La política de cancelación y reembolso contempla una solicitud con al menos 48 horas de anticipación, pago por transferencia y servicio aún no iniciado, sin limitar derechos legales. El medio preferido de pago es efectivo al concluir el evento. El chat responde preguntas desde un catálogo estático local; no es un servicio de IA, no envía ni guarda mensajes y la página `/ayuda/` contiene las respuestas. Las cláusulas legales y comerciales deben corresponder a las prácticas reales y revisarse profesionalmente antes de aceptar contrataciones.
