# Changelog

## Cobertura horaria de reportes

- Se recupera la hora explícita desde los datos del ticket y se conserva al resincronizar.
- Ventas sin hora quedan separadas del cálculo horario, con su cobertura visible también en la exportación.


## Fichas y contratos PDF

- Guardado administrativo confirmado por el servidor, separado de la nómina.
- Lectura de PDF con texto seleccionable y revisión de campos antes de incorporar los datos. El nombre en Grilla se edita a mano.
- Los PDF escaneados requieren una copia con texto seleccionable. El archivo se procesa en el navegador y no se guarda.


## ÖSS Kaffe — Alertas V1.0 — Control de horas mensuales · 2026-12-01

- Límites decimales por empleado con vigencia mensual e historial independiente de nómina.
- Advertencia administrativa agrupada por tienda y mes, reconocimiento por sesión e indicador de detalle en la grilla.
- Endpoint de escritura puntual, historial protegido frente a guardados globales y datos omitidos en vistas de visita y empleado.
- Recursos actualizados a `app.js?v=91`, `styles.css?v=53` y `app-alerts.js?v=1`.
