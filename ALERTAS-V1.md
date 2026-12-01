# ÖSS Kaffe — Alertas V1.0 — Control de horas mensuales

## Uso administrativo

1. En **RRHH → Fichas**, abrí **Control de horas mensuales** en la ficha del empleado.
2. Elegí el mes desde el que rige el límite. Activá el control e ingresá horas por contrato y excedencia. El total se actualiza al escribir. Guardá con **Guardar límite**.
3. Abrí la grilla de Madrid o Barcelona y elegí el mes. Si alguna persona supera su límite, se muestra una advertencia agrupada. Con **OK** se cierra y el icono rojo sigue disponible en la leyenda.
4. Un exceso nuevo o mayor vuelve a abrir la advertencia. Cerrar sesión reinicia los reconocimientos. Volver a seleccionar un período con el mismo exceso reconocido no lo vuelve a notificar durante esa sesión.

Los límites se heredan hacia meses posteriores hasta la siguiente entrada, incluida una desactivación. Los meses anteriores conservan su configuración. Los empleados sin configuración empiezan con el control desactivado. La advertencia usa las horas programadas y aprobadas que ya totaliza la grilla.

## Implementación

- `app-alerts.js` registra la regla 001 (Personal, advertencia) y gestiona el reconocimiento por tipo, sucursal, mes y empleado en memoria. La resolución se calcula al desaparecer el exceso.
- `app.js` reutiliza los totales mensuales de la leyenda, muestra el aviso y guarda desde la ficha. El detalle se actualiza con el mismo ciclo de renderizado de la grilla.
- `monthlyHoursLimits[employeeId][YYYY-MM]` contiene `enabled`, `contract` y `extra`. Los contratos de nómina tienen su propio esquema.
- `PUT /api/monthly-hours-limit` exige rol administrador, valida los datos, actualiza una entrada con el mecanismo de revisiones y ETag de Blobs y devuelve el registro confirmado. Las escrituras globales normales conservan el historial autoritativo. Las vistas para visita y empleado omiten esos datos.
- La sincronización entre sesiones usa la lectura de estado existente. El reconocimiento permanece en la sesión abierta en ese navegador y se reinicia al volver a entrar.

## Preparación para Netlify

El ZIP contiene el código fuente, las pruebas, la configuración y las Functions. Usá Node.js 20 o superior, instalá las dependencias con `npm ci` y ejecutá `npm run check` y `npm run build:netlify`. Netlify publica `dist` y empaqueta las Functions desde `netlify/functions`.

En la copia ZIP, los accesos se configuran con `ADMIN_PIN`, `SESSION_SECRET` y `VISITOR_PASSWORD` en Netlify. El ZIP no lleva credenciales ni datos de Blobs. Usá una vista previa con Blobs de prueba para verificar la persistencia y la sincronización entre dos sesiones antes de publicar.

## Archivos de esta actualización

| Área | Archivos |
| --- | --- |
| Interfaz y regla | `app-alerts.js`, `app.js`, `index.html`, `styles.css` |
| Persistencia | `netlify/functions/monthly-hours-limit.mjs`, `netlify/functions/_shared.mjs`, `_redirects` |
| Build y sintaxis | `scripts/build-netlify.mjs`, `package.json` |
| Prueba nueva | `scripts/test-monthly-hours-alerts.mjs` |
| Pruebas existentes | `test-change-ranges`, `test-finance-audit-consistency`, `test-grid-exports`, `test-grid-shift-editor`, `test-store-hours-editor` y `test-team-persistence`, en `scripts/` |
| Documentación | `ALERTAS-V1.md`, `CHANGELOG.md` |

## Resultados de verificación

- 24 pruebas locales aprobadas (23 existentes y 1 nueva), incluidos grilla, nómina, revisiones y sincronización.
- 31 comprobaciones de sintaxis aprobadas. Build local de Netlify correcto tanto en la carpeta de trabajo como en la edición del ZIP.
- La prueba nueva cubre umbral exacto, excedentes decimales, varios empleados, reconocimiento y reactivación, cambios de mes y tienda, historial, serialización, filtrado de datos y permisos con solicitudes de prueba.
- La prueba visual automatizada no devolvió un resultado verificable. Quedan pendientes la revisión visual en navegador, la persistencia en Blobs reales y la sincronización entre dispositivos en un entorno Netlify de prueba.
