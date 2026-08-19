# Little Italy Ads — Informe de implementación final

**Fecha:** 2026-08-19

**Rama local:** `feat/ads-landing`

**Estado:** IMPLEMENTACIÓN CORREGIDA

## Resultado

- `ads/index.html` se reconstruyó directamente desde la Home española actual.
- Se conservaron los 173 nodos de texto comercial detectados y las 35 imágenes de la Home.
- El CSS comercial coincide byte a byte una vez excluido el bloque técnico del aviso de consentimiento.
- Se eliminaron el copy, la composición, las tarjetas y los recursos del rediseño descartado.
- Los cinco enlaces de entradas de `/ads` conservan texto y aspecto, pero abren directamente la ticketera oficial.

## Diferencias técnicas de `/ads`

- Rutas de imágenes, PDF y favicon ajustadas con `../`.
- `canonical` propio y `noindex, follow`.
- Atributos `target`, `rel` y `data-ticket-cta` en los cinco enlaces de entradas.
- Aviso de medición integrado con la estética existente.
- `ads/meta-pixel.js` mantiene únicamente `PageView` e `InitiateCheckout` y exige consentimiento.

## Aislamiento

- `index.html`, `en/index.html`, `gracias/index.html` y `error-reserva/index.html` no incluyen Meta.
- El antiguo `meta-pixel.js` global se elimina.
- La llamada prohibida a `Purchase` se elimina de `/gracias/`.
- No existen otros Pixel ID, CAPI ni tracking server-side en el código ejecutable versionado.

## Git y publicación

El usuario autorizó el commit `actualización_ads` y el push de `feat/ads-landing` el 2026-08-19. No se autorizaron PR, merge ni despliegue.
