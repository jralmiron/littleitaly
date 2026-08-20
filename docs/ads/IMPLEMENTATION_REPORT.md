# Little Italy Ads — Informe de implementación local

**Fecha:** 2026-08-20

**Rama local:** `main`

**Estado:** IMPLEMENTACIÓN LOCAL PREPARADA / SIN PUBLICAR

## Resultado

- `ads/index.html` se sustituye por una landing minimalista para campañas Meta.
- La landing usa la imagen estática `imgs/landing-meta.jpeg` entregada por el usuario.
- `/ads` mantiene dos acciones principales: el cartel y `Comprar entradas` abren la ticketera; `Ver toda la información` abre la Home.
- El cartel y el botón de compra abren `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320`, sin coma final.
- Se conserva el consentimiento de medición con aceptar/rechazar.
- `ads/meta-pixel.js` mantiene únicamente `PageView` e `InitiateCheckout` y exige consentimiento.
- `index.html` y `en/index.html` actualizan sus cinco CTA de entradas/tickets a la nueva URL oficial.
- `index.html` actualiza el texto de la sección `El Festival` y `en/index.html` actualiza `The Festival` con el copy entregado por el usuario traducido al inglés.

## Aislamiento

- `index.html`, `en/index.html`, `gracias/index.html` y `error-reserva/index.html` no incluyen el Pixel ID ejecutable.
- El Pixel se carga exclusivamente desde `/ads` mediante `ads/meta-pixel.js`.
- No se añade `Purchase`, CAPI ni tracking server-side.

## Git y publicación

No se ha hecho commit, push, merge ni despliegue para esta nueva modificación. Requiere autorización expresa posterior.
