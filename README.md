# Eventos y Asistencia Bautista

Prototipo frontend del portal institucional del Colegio Bautista para revisar actividades, inscripciones, pases QR, asistencia y privacidad. Las pantallas y acciones interactivas están disponibles para validar el diseño y los flujos antes de conectar el backend.

## Stack

- Next.js 16.5.0 App Router, React 19.3.1 y TypeScript estricto.
- Tailwind CSS 4.3.3.
- QR: `qrcode` para generar imágenes y `html5-qrcode` para lectura desde cámara.
- Iconos: `lucide-react`.
- Gestor de paquetes: npm (`package-lock.json`).

## Importante: prototipo

El aviso de prototipo aparece en las vistas. Los datos iniciales son ficticios y los cambios viven solo en memoria durante la sesión; al recargar la página se restablece la muestra. No ingresar información personal real ni usar los comprobantes QR como pases válidos.

El proyecto aún no incluye API, base de datos, autenticación/autorización, persistencia institucional, proceso de retención/eliminación ni tramitación real de solicitudes de privacidad. El formulario de inscripción, el registro de asistencia y el formulario de derechos permiten revisar la interacción, pero no confirman operaciones institucionales.

## Rutas disponibles

- `/`: actividades, resumen del evento, QR de difusión, inscritos, filtros y exportación de la muestra.
- `/evento/[slug]`: formulario de demostración y pase QR de muestra.
- `/escaner`: vista de portería, cámara, búsqueda y simulación de escaneo.
- `/privacidad`: borrador de privacidad y formulario de demostración ARCO.

## Desarrollo

Requiere una versión de Node.js compatible con Next.js 16.

```bash
npm ci
npm run dev
```

Abrir <http://localhost:3000>.

## Verificación

```bash
npm run lint
npx tsc --noEmit
npm run build
```

No hay script de pruebas automatizadas configurado.

## Próxima etapa: backend

Antes de conectar datos reales, acordar el proveedor institucional de base de datos e identidad. El brief pide no aprovisionar un servicio arbitrariamente y no se encontraron credenciales ni configuración existente. Implementar después API de servidor, roles, validación y controles de abuso; transacciones para cupos y asistencia idempotente; pases opacos; solicitudes de privacidad con folio y acceso restringido; y una tarea backend verificable para retención y eliminación. No afirmar eliminación programada hasta que ese proceso exista.

La política de privacidad sigue siendo un borrador y requiere validación institucional y jurídica. No se ha desplegado desde esta sesión.
