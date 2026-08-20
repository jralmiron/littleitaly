# Little Italy Ads — Registro de decisiones

## DEC-ADS-001 — Alcance y flujo único

- Fecha: 2026-08-18
- Estado: aprobada
- Decisión: crear una landing estática en `/ads` dentro del sitio existente, con el flujo `Meta Ads → /ads → Comprar entradas → ticketera`.
- Motivo: separar la función corporativa de la función de conversión publicitaria.
- Afecta a: dirección, UX, implementación, QA y release.
- Evidencia o referencia: especificación maestra, secciones 2 y 3.

## DEC-ADS-002 — Aislamiento y eventos de Meta

- Fecha: 2026-08-18
- Estado: aprobada
- Decisión: el Pixel `2317179009109054` solo podrá ejecutarse en `/ads` con consentimiento válido. Solo se permiten `PageView` e `InitiateCheckout`. Se prohíben `Purchase`, CAPI, tracking server-side y parámetros económicos.
- Motivo: limitar la medición al flujo autorizado y evitar atribuciones no verificables.
- Afecta a: `index.html`, `en/index.html`, `gracias/index.html`, `error-reserva/index.html`, `meta-pixel.js` y la futura ruta `/ads`.
- Evidencia o referencia: especificación maestra, secciones 3, 8 y 9.

## DEC-ADS-003 — Protección de Git y producción

- Fecha: 2026-08-18
- Estado: aprobada
- Decisión: no hacer commit, push, PR, merge ni despliegue sin autorización expresa. La implementación se preparará en `feat/ads-landing` únicamente después de aprobar GATE 1 y GATE 2.
- Motivo: preservar `main` y separar aprobación, implementación y publicación.
- Afecta a: todo el flujo de trabajo.
- Evidencia o referencia: especificación maestra y orden expresa del usuario del 2026-08-18.

## DEC-ADS-004 — Tratamiento del consentimiento

- Fecha: 2026-08-18
- Estado: aprobada
- Decisión: retirar de Home y `/en/` tanto la carga del Pixel como el aviso específico que lo activa. `/ads` reutilizará aceptaciones previas y ofrecerá aceptación, rechazo persistente y cambio posterior de preferencias.
- Motivo: el aviso actual activa Meta desde páginas en las que el Pixel debe quedar prohibido y no ofrece rechazo ni revocación.
- Afecta a: `index.html`, `en/index.html`, la futura ruta `/ads` y el script de Meta aislado.
- Evidencia o referencia: `PIXEL_AUDIT.md`.

## DEC-ADS-005 — Indexación de la landing

- Fecha: 2026-08-18
- Estado: aprobada
- Decisión: aplicar `noindex, follow` a `/ads` y no incluirla en sitemap, sin alterar el SEO de la Home.
- Motivo: la landing publicitaria no debe competir con la web corporativa.
- Afecta a: metadatos de `/ads` y GATE 2.
- Evidencia o referencia: especificación maestra, sección 12.

## DEC-ADS-006 — Contenido y activos vigentes

- Fecha: 2026-08-18
- Estado: SUPERADA PARCIALMENTE
- Decisión histórica: usar los datos y activos entonces versionados: 27 y 28 de agosto de 2026; 19:00 h hasta cierre; Plaza de Toros de Torremolinos; ticketera `https://zibarit.com/s/l8Nl9V`; oferta gastronómica, música, shows y sorteo de un viaje a Roma para dos personas. No se mostraba precio porque no figuraba en la fuente confirmada.
- Estado vigente desde 2026-08-20: la URL de ticketera autorizada es `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320`.
- Motivo: el usuario confirma expresamente que ningún dato ha cambiado.
- Afecta a: copy, imágenes, CTA, metadatos y QA de `/ads`.
- Evidencia o referencia: confirmación expresa del usuario del 2026-08-18 y contenido actual de `index.html`.

## DEC-ADS-007 — CTA sticky móvil

- Fecha: 2026-08-18
- Estado: SUPERADA
- Decisión: incluir un CTA inferior fijo en móvil, ocultándolo cuando otro CTA de compra esté visible para evitar solapamientos.
- Motivo: mantener la compra accesible durante la navegación sin duplicar estímulos visibles.
- Afecta a: UX, responsive, accesibilidad y tracking de `/ads`.
- Evidencia o referencia: confirmación expresa del usuario del 2026-08-18.

La auditoría posterior sustituyó esta decisión: añadir un sticky que no existe en la Home incumpliría la exigencia final de fidelidad exacta.

## DEC-ADS-008 — Fidelidad estricta a la Home

- Fecha: 2026-08-18
- Estado: APROBADA Y APLICADA
- Decisión: reconstruir `/ads` desde la Home actual y prohibir cualquier cambio de texto comercial, imagen, estilo o composición. Solo se admiten diferencias técnicas de ruta, SEO, consentimiento, destino de CTA y analítica aislada.
- Motivo: la primera implementación fue rechazada por ser un rediseño y no una reproducción exacta.
- Afecta a: `ads/index.html`, documentación, activos y QA.
- Evidencia o referencia: auditoría externa y orden expresa del usuario del 2026-08-18.

## DEC-ADS-009 — Landing minimalista para campañas Meta

- Fecha: 2026-08-20
- Estado: APROBADA PARA IMPLEMENTACIÓN LOCAL
- Decisión: sustituir la copia completa de la Home en `/ads` por una landing muy directa con imagen estática, botón de compra, botón a la web completa y consentimiento de medición.
- Motivo: reducir fricción desde campañas de Meta y facilitar la venta de entradas y la medición del píxel.
- Afecta a: `ads/index.html`, `imgs/landing-meta.jpeg`, documentación y QA.
- Evidencia o referencia: orden expresa del usuario del 2026-08-20.

## DEC-ADS-010 — Nueva URL oficial de ticketera

- Fecha: 2026-08-20
- Estado: APROBADA PARA IMPLEMENTACIÓN LOCAL
- Decisión: los botones de entradas/tickets deben abrir `https://app.zibarit.com/event/e67FOE?from=share&zsl=2320`, sin coma final.
- Motivo: el usuario confirma que es la ticketera vigente.
- Afecta a: `index.html`, `en/index.html` y `ads/index.html`.
- Evidencia o referencia: orden expresa del usuario del 2026-08-20.
