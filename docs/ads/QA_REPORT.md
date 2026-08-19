# Little Italy Ads — Informe de QA final

**Fecha:** 2026-08-19

**Estado:** QA TÉCNICO PASS / PARIDAD COMERCIAL PASS

| Comprobación | Resultado |
| --- | --- |
| Texto Home frente a `/ads` | PASS — 354/354 fragmentos iguales |
| Imágenes Home frente a `/ads` | PASS — 35/35 iguales |
| CSS comercial | PASS — coincidencia byte a byte |
| Imagen responsive `<source>` | PASS — mismo activo |
| Recursos locales de `/ads` | PASS — 26 recursos HTTP 200 |
| Rutas `/`, `/ads/`, `/en/`, `/gracias/`, `/error-reserva/` | PASS — HTTP 200 |
| JavaScript inline de `/ads` | PASS — 2/2 scripts con sintaxis válida |
| `ads/meta-pixel.js` | PASS — sintaxis válida |
| Pixel sin consentimiento | PASS — no crea `fbq` ni carga SDK |
| Rechazo | PASS — persiste `rejected` y no emite eventos |
| Aceptación | PASS — una inicialización y un `PageView` |
| Segundo `PageView` en la misma carga | PASS — bloqueado |
| CTA consentido | PASS — `InitiateCheckout` |
| CTA de entradas | PASS — 5/5 a Zibarit con `target` y `rel` correctos |
| Meta fuera de `/ads` | PASS — sin referencias ejecutables |
| `Purchase`, CAPI y segundo Pixel ID | PASS — ausentes |
| `git diff --check` | PASS |

## Verificación visual

La equivalencia visual queda respaldada por construcción y por la igualdad del CSS, texto, estructura comercial e inventario de imágenes. No se obtuvo captura de navegador porque el entorno no incluye un ejecutable y la descarga de Chromium fue bloqueada por la red del entorno. Esta limitación no oculta una diferencia detectada; no se afirma que se haya realizado una captura real.
