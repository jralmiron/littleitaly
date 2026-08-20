# Little Italy Ads — Auditoría de Meta Pixel

**Fecha:** 2026-08-18

**Commit auditado:** `7a579b29223670ee182bd043f7a24acd03e259eb`

**Resultado:** auditoría completada; GATE 1 aprobado el 2026-08-18

> **Nota de estado:** este documento describe la situación previa localizada en el commit base y la propuesta de corrección. La implementación posterior ya está corregida; el estado vigente y sus pruebas se documentan en `QA_REPORT.md`, `IMPLEMENTATION_REPORT.md` y `EXTERNAL_AUDIT_REPORT.md`.

## 1. Resumen ejecutivo

La implementación actual no cumple el aislamiento requerido. `meta-pixel.js` se incluye en las cuatro páginas HTML versionadas y genera `PageView` en cualquiera de ellas cuando existe consentimiento guardado. `gracias/index.html` solicita además `Purchase`, evento expresamente prohibido. La función `InitiateCheckout` existe, pero ningún CTA la invoca.

La solución mínima compatible con la arquitectura estática es retirar las cuatro inclusiones globales, eliminar la invocación de `Purchase` y alojar el script de Meta exclusivamente bajo `/ads`. La navegación a ticketera debe seguir funcionando aunque Meta esté bloqueado o no exista consentimiento.

## 2. Arquitectura y alcance inspeccionados

- Sitio estático con HTML, CSS y JavaScript embebido.
- Sin `package.json`, framework, bundler o pipeline de build localizado.
- Páginas: `index.html`, `en/index.html`, `gracias/index.html`, `error-reserva/index.html`.
- Script compartido de Meta: `meta-pixel.js`.
- Servidor local documentado: `python -m http.server 8090`.
- No existe `AGENTS.md`.
- No se ha localizado configuración versionada de hosting o rutas limpias.

## 3. Inicialización actual

`meta-pixel.js:4` declara el ID `2317179009109054`.

`meta-pixel.js:25-53`:

- exige que `localStorage.littleItalyMetaMarketingConsent` sea `accepted`;
- crea `window.fbq` y su cola si no existen;
- inserta `https://connect.facebook.net/en_US/fbevents.js` una sola vez mediante `script[data-meta-pixel]`;
- ejecuta `fbq('init', '2317179009109054')` una sola vez por documento mediante `window.__littleItalyMetaPixelInitialized`.

`meta-pixel.js:104` genera automáticamente `PageView` al cargar la página en el contexto superior cuando ya existe consentimiento.

## 4. Rutas en las que se carga

| Ruta pública esperada | Inclusión | Comportamiento con consentimiento guardado |
| --- | --- | --- |
| `/` | `index.html:17` | Inicialización + `PageView` |
| `/en/` | `en/index.html:17` | Inicialización + `PageView` |
| `/gracias/` | `gracias/index.html:13` | Inicialización + `PageView` + solicitud de `Purchase` |
| `/error-reserva/` | `error-reserva/index.html:13` | Inicialización + `PageView` |

El comportamiento exacto de variantes sin barra final depende del hosting y no puede confirmarse porque no hay configuración de rutas versionada.

## 5. Eventos y parámetros

| Evento | Ubicación | Parámetros | Estado |
| --- | --- | --- | --- |
| `PageView` | `meta-pixel.js:63-67`, autoejecución en `:104` | Ninguno | Activo en cuatro rutas con consentimiento |
| `InitiateCheckout` | `meta-pixel.js:75-77` | Ninguno | Definido, pero no utilizado por ningún CTA |
| `Purchase` | `meta-pixel.js:79-93`; invocado por `gracias/index.html:62` | Ninguno | Activo con consentimiento; prohibido por alcance |

No se envían importes, moneda, número de entradas o identificadores de producto.

## 6. Idempotencia y duplicidades

- La carga del SDK se protege mediante `script[data-meta-pixel]`.
- La inicialización se protege mediante `window.__littleItalyMetaPixelInitialized`.
- `PageView` se protege por documento mediante `window.__littleItalyMetaPageViewTracked`.
- `Purchase` se protege por sesión con `sessionStorage.littleItalyMetaPurchaseConfirmation`, con fallback en memoria.
- No se ha localizado una segunda inicialización, otro archivo de Meta ni otro Pixel ID.
- No se ha localizado etiqueta `noscript` de Meta.

La idempotencia interna no corrige el problema principal: el script se carga en rutas no autorizadas.

## 7. Consentimiento actual

### Persistencia

- Clave: `littleItalyMetaMarketingConsent`.
- Valor aceptado: `accepted`.
- Almacenamiento: `localStorage`, sin caducidad implementada.
- Si el almacenamiento falla o no existe aceptación, el script no carga Meta.

### Interfaz

- Home y `/en/` muestran un aviso 650 ms después de cada carga, incluso si ya hay consentimiento.
- El único botón es `Entendido`.
- Al pulsarlo, `acceptMarketing()` guarda `accepted` y genera `PageView` en esa misma página.
- No existe botón de rechazo.
- No existe función visible de revocación.
- `/gracias/` y `/error-reserva/` no muestran el aviso; dependen del consentimiento previamente guardado.

### Inconsistencias

- La política indica que el consentimiento puede cambiarse o retirarse, pero no se localiza una interfaz que lo permita.
- La política menciona Cookiebot y una cookie `CookieConsent`, pero no existe script o integración ejecutable de Cookiebot en el repositorio.
- La política menciona Google Analytics, pero no se localiza implementación ejecutable de GA o GTM.

Estas inconsistencias se documentan; no se propone modificar textos legales sin aprobación.

## 8. CTA actuales

- Estado histórico auditado antes de la actualización del 2026-08-20: `index.html:654` y `en/index.html:654` enlazaban a `https://zibarit.com/s/l8Nl9V` en una pestaña nueva.
- Estado histórico auditado antes de la actualización del 2026-08-20: los CTA del hero y navegación solo desplazaban a `#entradas`.
- Nota 2026-08-20: el estado vigente se documenta en `LANDING_SPEC.md` y `PROJECT_STATE.md`; los CTA de entradas/tickets preparados en local apuntan a `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320`.
- Ningún enlace llama a `LittleItalyMeta.trackInitiateCheckout()`.
- El único comportamiento JavaScript asociado al CTA externo es una vibración/animación visual.

## 9. GTM, CMP, otros Pixels y server-side

Las búsquedas globales no localizaron:

- `GTM-`, Google Tag Manager o `dataLayer`;
- Cookiebot ejecutable o CMP de terceros;
- Consent Mode;
- otros Pixel IDs;
- CAPI, Conversions API o llamadas a Graph API;
- endpoints o backend de tracking server-side.

Las menciones de Cookiebot, Meta y Google Analytics en los textos legales no son implementaciones ejecutables.

## 10. Flujo actual

1. Cualquiera de las cuatro páginas incluye `meta-pixel.js`.
2. Si `localStorage` contiene `accepted`, se inicializa Meta y se encola `PageView`.
3. En Home o `/en/`, pulsar `Entendido` crea la aceptación y encola `PageView`.
4. En `/gracias/`, si hay aceptación, se solicita también `Purchase`.
5. Los clics actuales hacia Zibarit no generan `InitiateCheckout`.

## 11. Propuesta mínima de aislamiento

Después de aprobar GATE 1 y GATE 2:

1. Crear `ads/index.html` con la landing aprobada.
2. Mover o recrear el código de Meta en `ads/meta-pixel.js`, sin `Purchase` ni claves asociadas a compra.
3. Retirar la inclusión de `meta-pixel.js` de las cuatro páginas actuales.
4. Eliminar la llamada a `trackPurchase()` de `gracias/index.html`.
5. Eliminar de Home y `/en/` el aviso específico que activa Meta, junto con sus estilos y handlers exclusivos, sin tocar las políticas legales no aprobadas.
6. Incluir en `/ads` la interfaz de consentimiento aprobada y reutilizar la clave `littleItalyMetaMarketingConsent` para respetar aceptaciones previas válidas.
7. Centralizar el tracking de todos los CTA de `/ads` en una función que:
   - compruebe consentimiento;
   - llame como máximo una vez a `InitiateCheckout` por interacción;
   - nunca cancele la navegación si Meta está bloqueado o ausente;
   - no añada parámetros económicos ni UTM a la ticketera.
8. Mantener enlaces `<a>` reales y accesibles hacia la URL oficial confirmada.

## 12. Decisión de consentimiento

El usuario aprueba eliminar el aviso de Home y `/en/`, reutilizar aceptaciones previas, añadir aceptación y rechazo persistentes en `/ads` y ofrecer un control visible para cambiar la decisión. Esta decisión técnica no sustituye una revisión legal independiente.

## 13. Archivos previstos para implementación

| Archivo | Cambio previsto |
| --- | --- |
| `index.html` | Retirar script, aviso y handlers exclusivos de Meta |
| `en/index.html` | Retirar script, aviso y handlers exclusivos de Meta |
| `gracias/index.html` | Retirar script y llamada a `Purchase` |
| `error-reserva/index.html` | Retirar script |
| `meta-pixel.js` | Eliminar o dejar de versionar tras trasladar la lógica aislada |
| `ads/index.html` | Crear landing, consentimiento y CTA aprobados |
| `ads/meta-pixel.js` | Crear lógica aislada con `PageView` e `InitiateCheckout` |

La lista puede reducirse si la implementación demuestra una alternativa más pequeña que mantenga el aislamiento completo.

## 14. Plan de pruebas

### Positivas

- `/ads` con consentimiento previo: una inicialización y un `PageView`.
- Aceptar en `/ads`: una inicialización y un `PageView`.
- Cada CTA consentido: un `InitiateCheckout` y navegación correcta.
- Recargar `/ads`: un nuevo `PageView` correspondiente a la nueva carga.

### Negativas

- `/`, `/en/`, `/gracias/` y `/error-reserva/`, con o sin consentimiento: sin SDK, inicialización o eventos del Pixel.
- `/ads` sin consentimiento o con rechazo: sin SDK ni eventos; CTA operativo.
- Clic repetido o handlers duplicados: un evento por interacción.
- Búsqueda global: sin `Purchase`, CAPI, Graph API ni segundo Pixel ID.
- UTM en `/ads`: se conservan en la URL y no se reenvían a Zibarit automáticamente.

Las pruebas deben realizarse mediante servidor HTTP y observación de DOM, consola y red.

## 15. Recomendación de GATE 1

**APROBADO.** La auditoría técnica está completa y el usuario ha aprobado el tratamiento de aceptación, rechazo y revocación, además de la retirada del aviso específico de Meta en Home y `/en/`.
