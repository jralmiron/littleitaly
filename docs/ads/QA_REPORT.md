# Little Italy Ads — Informe de QA local

**Fecha:** 2026-08-20

**Estado:** QA TÉCNICO LOCAL PASS

| Comprobación | Resultado |
| --- | --- |
| Repo sincronizado con `origin/main` antes de modificar | PASS — base `572cf6a2424c49b00549e3fa5ee4c2538edcf31c` |
| CTA de entradas en Home española | PASS — 5/5 apuntan a `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320` |
| CTA de tickets en Home inglesa | PASS — 5/5 apuntan a `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320` |
| URL con coma final | PASS — ausente |
| URL antigua `https://zibarit.com/s/l8Nl9V` en HTML ejecutable | PASS — ausente |
| `/` y `/ads` minimalistas | PASS — imagen estática clicable, botón de compra y botón `Accede a nuestra web` |
| Imagen `/ads` | PASS — `../imgs/landing-meta.jpeg` existe |
| CTA de compra `/` y `/ads` | PASS — cartel y botón de compra con `data-ticket-cta` |
| Consentimiento `/ads` | PASS — botones de aceptar/rechazar presentes |
| `ads/meta-pixel.js` | PASS — sintaxis válida |
| JavaScript inline de `/ads` | PASS — sintaxis válida |
| `Purchase` en `/ads` | PASS — ausente |
| Pixel ID ejecutable fuera de `/ads` | PASS — ausente |
| Recursos HTTP locales | PASS — `/`, `/en/`, `/ads/`, `/ads/meta-pixel.js`, `/imgs/landing-meta.jpeg` devuelven 200 |
| `git diff --check` | PASS |

## Nota visual

No se ha hecho captura comparativa de navegador. La revisión actual es técnica/local y queda pendiente la revisión visual final del usuario antes de commit, push o despliegue.
