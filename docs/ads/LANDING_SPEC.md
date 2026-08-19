# Little Italy Ads — Especificación final de fidelidad

**Fecha:** 2026-08-18

**Estado:** APROBADA TRAS AUDITORÍA EXTERNA

## Regla principal

`/ads` debe reproducir la Home española sin rediseñar, resumir, reordenar ni sustituir contenido. Los textos comerciales, imágenes, estilos, estructura visual, responsive, formularios, navegación, bloques legales y animaciones deben conservarse.

## Únicas diferencias autorizadas

1. Rutas relativas necesarias por encontrarse el documento dentro de `ads/`.
2. `canonical` de `https://www.littleitalygastrofest.es/ads`.
3. `robots: noindex, follow`.
4. Los enlaces denominados «Entradas», «Comprar entradas» o «Consigue tus entradas» abren la ticketera oficial `https://zibarit.com/s/l8Nl9V` en una pestaña nueva.
5. `data-ticket-cta` en esos enlaces para medir la interacción.
6. Carga de `ads/meta-pixel.js` exclusivamente desde `/ads`.
7. Aviso de consentimiento con aceptación y rechazo, basado en el diseño que ya utilizaba la web.

## Analítica

- Pixel: `2317179009109054`.
- Eventos permitidos: `PageView` e `InitiateCheckout`.
- Consentimiento obligatorio antes de cargar el SDK o emitir eventos.
- Eventos prohibidos: `Purchase` y cualquier evento o parámetro económico no autorizado.
- Prohibidos CAPI, tracking server-side, otros Pixel ID y reenvío automático de UTM.
- Home, `/en/`, `/gracias/` y `/error-reserva/` no deben cargar ni ejecutar Meta.

## Criterios de aceptación

- Igualdad literal del texto comercial.
- Mismo inventario de imágenes y mismos atributos visuales.
- CSS comercial idéntico.
- Misma respuesta responsive al compartir el CSS original.
- Todos los CTA de entradas deben abrir Zibarit y solicitar un único `InitiateCheckout` por clic si existe consentimiento.
- Todos los recursos locales deben responder correctamente por HTTP.
- Ningún cambio en Home salvo la retirada previamente aprobada del Pixel y su aviso específico.
