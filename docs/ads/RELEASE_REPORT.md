# Little Italy Ads — Informe de release

**Fecha:** 2026-08-19

**Estado:** COMMIT Y PUSH AUTORIZADOS / DESPLIEGUE NO AUTORIZADO

## Estado preparado

- Rama: `feat/ads-landing`.
- Commit autorizado: `actualización_ads`.
- Push autorizado: `origin/feat/ads-landing`.
- Pull request: no autorizada.
- Merge: no autorizado.
- Producción: no modificada.

## URL final prevista

`https://www.littleitalygastrofest.es/ads`

URL de campaña pendiente de nombre aprobado:

`https://www.littleitalygastrofest.es/ads?utm_source=meta&utm_medium=paid_social&utm_campaign=NOMBRE_APROBADO`

## Prueba final pendiente en Meta Events Manager

1. Abrir la web principal: ningún evento del Pixel.
2. Abrir `/ads` sin consentimiento: ningún evento.
3. Aceptar medición en `/ads`: un `PageView`.
4. Pulsar `Comprar entradas`: un `InitiateCheckout`.
5. Confirmar ausencia total del evento prohibido.

## Estado de publicación

GATE 4 está aprobado. El usuario autorizó commit y push el 2026-08-19. PR, merge y despliegue requieren una autorización posterior independiente.
