# Pase · Gestión de eventos y control de asistencia

Adaptación educativa de código abierto con interfaz web, API de Node.js y base de datos PostgreSQL de Supabase. Se conserva la licencia [MIT](LICENSE) del [proyecto original KrisOsoM/qr-local](https://github.com/KrisOsoM/qr-local/tree/ddec435ae6b9df6e442a7579186bb651984e9406). Los componentes integrados se detallan en [los avisos de terceros](THIRD_PARTY_NOTICES.md).


## Aplicación

La versión de partida para el examen está en la rama examen. La aplicación incluye un formulario web, una API de Node.js 24 y el script de base de datos de la carpeta supabase/migrations. Usa un proyecto de Supabase propio y vacío. Las tablas están en el esquema pase.

La configuración del servidor requiere `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`, definidos en `.env.local` para la ejecución local. Usa la clave publicable y conserva las claves fuera de Git. Con pnpm, ejecuta `pnpm install`, `pnpm test`, `pnpm build` y `pnpm start`. El puerto predeterminado es el 3000.

## Datos

GET y PUT en /api/workspace consultan y guardan datos a través de la API de Supabase. El servidor valida las reglas de cada aplicación y envía una clave de espacio derivada de una cookie aleatoria. PostgreSQL aplica el control de acceso por filas, verifica las relaciones entre tablas y usa una revisión para evitar sobrescrituras. Cada navegador conserva su propio espacio. Prueba el guardado y la lectura desde el mismo navegador y dirección.

Usa únicamente datos ficticios. La separación de las sesiones de demostración no sustituye la autenticación de usuarios de un servicio real.

## Docker local

Docker Compose construye y ejecuta la aplicación en `http://localhost:3000`:

```powershell
docker compose up --build -d
docker compose ps
docker compose restart pase
```

El contenedor lee `.env.local` y se conecta al mismo proyecto PostgreSQL de Supabase que la versión local. Los registros viven en Supabase, por lo que permanecen al recrear o reiniciar el contenedor; no se guardan en su sistema de archivos efímero. Para detenerlo usa `docker compose down`.

## CI y despliegue

`.github/workflows/ci-cd.yml` ejecuta `pnpm test` y `pnpm build` en cada push o pull request dirigido a `examen`. El trabajo de despliegue depende de que esas comprobaciones terminen bien y solo corre para pushes a `examen`.

Para habilitar el despliegue desde GitHub Actions, crea un proyecto Vercel para este repositorio y configura estos *Actions secrets* en **Settings → Secrets and variables → Actions**: `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID`. Después, añade la variable de repositorio `VERCEL_DEPLOY_ENABLED` con valor `true`. El workflow publica a producción mediante Vercel CLI únicamente tras pasar las pruebas y la compilación. Desactiva el despliegue automático de Git en Vercel para evitar que Git publique en paralelo sin esperar el resultado de CI. El workflow usa la rama `examen`; no requiere cambios en `main`.

La mejora visible para el examen es el botón **Exportar CSV** de la lista de participantes. Exporta alias, código y estado de ingreso del evento seleccionado. Los campos se escapan y se neutralizan para que una hoja de cálculo no interprete valores como fórmulas.
