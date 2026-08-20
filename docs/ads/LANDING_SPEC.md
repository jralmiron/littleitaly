# Little Italy Ads — Especificación vigente

**Fecha:** 2026-08-20

**Estado:** ACTUALIZADA PARA LANDING MINIMALISTA DE META

## Regla principal

`/ads` es una landing específica para campañas de Meta, enfocada a venta rápida de entradas. Ya no reproduce la Home completa: usa una imagen estática aprobada, dos botones y consentimiento de medición.

## Contenido autorizado

1. Imagen estática: `imgs/landing-meta.jpeg`.
2. Botón principal: `Comprar entradas` hacia la ticketera oficial `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320`.
3. Botón secundario: `Ver toda la información` hacia la Home.
4. Mensajes breves orientados a conversión, sin precio ni datos no confirmados.
5. `canonical` de `https://www.littleitalygastrofest.es/ads`.
6. `robots: noindex, follow`.
7. `data-ticket-cta` en el cartel clicable y en el botón de compra para medir la interacción.
8. Carga de `ads/meta-pixel.js` exclusivamente desde `/ads`.
9. Aviso de consentimiento con aceptación y rechazo.

## Analítica

- Pixel: `2317179009109054`.
- Eventos permitidos: `PageView` e `InitiateCheckout`.
- Consentimiento obligatorio antes de cargar el SDK o emitir eventos.
- Eventos prohibidos: `Purchase` y cualquier evento o parámetro económico no autorizado.
- Prohibidos CAPI, tracking server-side, otros Pixel ID y reenvío automático de UTM.
- Home, `/en/`, `/gracias/` y `/error-reserva/` no deben cargar ni ejecutar Meta.

## Criterios de aceptación

- `/ads` carga rápido y ofrece un flujo directo Meta Ads → `/ads` → Zibarit; el cartel y el botón de compra abren entradas.
- El botón de compra funciona aunque se rechace la medición.
- El Pixel solo se inicializa si existe consentimiento aceptado.
- El clic en compra solicita `InitiateCheckout` solo si existe consentimiento.
- La Home no se rediseña por esta modificación.
