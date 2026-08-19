# Little Italy Ads — Estado final local

**Última actualización:** 2026-08-19

**Repositorio:** `jralmiron/littleitaly`

**Rama:** `feat/ads-landing`

**Base inspeccionada:** `7a579b29223670ee182bd043f7a24acd03e259eb`

## Completado

- Auditoría externa del primer resultado.
- Rechazo del rediseño por incumplir la fidelidad a la Home.
- Reconstrucción íntegra de `/ads` desde la Home española.
- Paridad literal de textos, imágenes y CSS comercial.
- Conversión de los cinco enlaces de entradas en enlaces directos a Zibarit sin cambios visuales.
- Pixel aislado en `/ads` con consentimiento y solo dos eventos permitidos.
- Retirada de Meta de todas las rutas generales y eliminación de `Purchase`.
- Pruebas de sintaxis, rutas, recursos, consentimiento, idempotencia y eventos.
- Limpieza de documentación y activos del rediseño descartado.

## Publicación autorizada

- Commit: `actualización_ads`.
- Push: rama `feat/ads-landing`.

## Fuera del alcance autorizado

- PR o merge.
- Despliegue en producción.
- Prueba posterior al despliegue en Meta Events Manager.

## Gates

| Gate | Estado |
| --- | --- |
| Contexto y alcance | APROBADO |
| Auditoría técnica | APROBADO |
| Fidelidad de diseño y contenido | APROBADO |
| Implementación local | APROBADO |
| QA técnico y paridad | APROBADO |
| Commit y push | AUTORIZADOS |
| PR, merge y despliegue | NO AUTORIZADOS |
