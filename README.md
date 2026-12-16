# Rossy Waiters Services

Sitio web Astro para presentar servicios de meseros, bartenders y capitanes de meseros en Cancún, mostrar fotografías y recibir solicitudes de cotización.

## Desarrollo

```sh
npm install
npm run dev
npm run build
npm run preview
npm run deploy
```

Las páginas se prerenderizan cuando es posible y las rutas de servidor se ejecutan en un Worker de Cloudflare. `npm run deploy` usa `cf deploy` para construir y desplegar la aplicación completa definida en `cloudflare.config.ts`; no despliegues solamente una carpeta de assets estáticos, porque eso omite las rutas de servidor y no admite el secreto de correo.

## Páginas

- `/`: presentación general y carrusel del hero.
- `/servicios/`: servicios y enlaces para solicitar información y cotización.
- `/galeria-de-fotos/`: fotografías del equipo y de montajes.
- `/precios/`: información de paquetes, en preparación.
- `/acerca-de/`: información de Rossy y del equipo.
- `/cotizar/`: formulario que envía la solicitud por correo y prepara un mensaje revisable para WhatsApp.
- `/ayuda/`: preguntas frecuentes y opciones para atención al cliente.
- `/legal/<slug>/`: avisos y condiciones; las páginas se definen en `src/data/legal-pages.ts`.

Las imágenes locales optimizadas se guardan en `public/imagenes/` y los videos locales del hero en `public/videos/`. El video `public/videos/Rossy_waiters_services_hero.mp4` es un recurso de stock de Pexels guardado localmente. Los originales de alta resolución o imágenes pendientes de autorización se conservan en `src/assets/imagenes-originales/`, que no se publica automáticamente. El carrusel del inicio usa medios locales.

## Cotización y avisos legales

El formulario envía los datos de cotización a `rossywaitersservices@gmail.com` mediante el endpoint `/api/cotizacion` y Resend, y abre un enlace de WhatsApp para que la persona revise el mensaje y decida si lo envía. El endpoint valida los campos, exige solicitudes del mismo origen, limita el tamaño del cuerpo y usa un campo trampa básico contra bots. El número de destino no aparece como texto visible, pero un enlace directo de WhatsApp permite recuperarlo desde el código o las herramientas del navegador; no debe considerarse información secreta.

Para el primer despliegue, `RESEND_API_KEY` es temporalmente opcional en `cloudflare.config.ts`, así Cloudflare puede crear el Worker antes de que exista el secreto. Sin la clave, `/api/cotizacion` responde que el correo no está disponible; WhatsApp sigue funcionando. Después del primer despliegue, agrega el secret `RESEND_API_KEY` en Workers & Pages → `rossy-waiters-services` → Settings → Variables and Secrets → Add → Secret. Luego vuelve a declarar `RESEND_API_KEY: bindings.secret()` en `cloudflare.config.ts` y despliega otra vez para que futuras publicaciones validen el secret requerido. También puedes gestionarlo con `cf workers secrets update`.

El remitente configurado es `rossy-services@bycalvo.live`; el dominio debe estar verificado en Resend para entregar mensajes. No expongas la clave al navegador ni la incluyas en el repositorio. Para reducir abuso de un endpoint público, configura además una regla de rate limiting de Cloudflare para `POST /api/cotizacion`.

El correo de contacto y privacidad es `rossywaitersservices@gmail.com`. El domicilio para recibir notificaciones está incluido en los avisos legales. La política de cancelación y reembolso contempla una solicitud con al menos 48 horas de anticipación, pago por transferencia y servicio aún no iniciado, sin limitar derechos legales. El medio preferido de pago es efectivo al concluir el evento. El chat responde preguntas desde un catálogo estático local; no es un servicio de IA, no envía ni guarda mensajes y la página `/ayuda/` contiene las respuestas. Las cláusulas legales y comerciales deben corresponder a las prácticas reales y revisarse profesionalmente antes de aceptar contrataciones.
