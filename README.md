# API demo

API HTTP mínima en Node.js que responde `200` y JSON (`{"status":"ok"}`) en cualquier ruta.

## Ejecutar localmente

Requiere Node.js y npm. Desde la raíz del repositorio:

```sh
npm ci
npm start
```

El servidor escucha en el puerto `3000`. En otra terminal, ejecutar los tests:

```sh
npm test
```

La prueba usa el runner incorporado `node:test`, inicia el servidor en un puerto efímero, comprueba el estado HTTP, el tipo y contenido JSON, y cierra el listener.

## Imagen Docker

El `Dockerfile` separa la etapa `build` de la etapa `runtime`, ambas basadas en `node:20-alpine`. La etapa de runtime reinstala solo dependencias de producción, copia el código desde la etapa de build, ejecuta como el usuario `node` y expone el puerto `3000`.

Para construir y ejecutar localmente cuando Docker tenga un daemon accesible:

```sh
docker build -t api-demo:local .
docker run --rm -p 3000:3000 api-demo:local
```

## Flujo CI

`.github/workflows/ci.yml` es el caller: ante un push a `main`, delega al workflow reusable `ci-central/.github/workflows/docker-ci.yml`, pasando `image-name: api-demo` y permisos de lectura del contenido y escritura de paquetes. El reusable ejecuta `npm ci` y `npm test --if-present` en la matriz de Node y runners, construye la imagen localmente, bloquea la publicación si Trivy encuentra vulnerabilidades `CRITICAL` y, en eventos distintos de `pull_request`, la publica en GHCR con tags de SHA completo y `latest` en la rama predeterminada.

El job `despliegue-simulado` solo imprime un mensaje y declara `environment: produccion`. Eso no demuestra que el entorno esté protegido: `Required reviewers` y cualquier otra regla deben configurarse explícitamente en GitHub.

## Estado de verificación y pendientes

Verificado localmente: las pruebas se ejecutan con `npm ci && npm test`; los tres YAML relevantes se validan con el parser PyYAML. Parsear YAML no valida la semántica de GitHub Actions ni demuestra que un workflow se haya ejecutado. Docker build/run tampoco se considera verificado mientras no haya un daemon accesible.

Hay tres referencias `TU_USUARIO` por confirmar: una en `.github/workflows/ci.yml` para el reusable workflow y dos en `ci-central/.github/workflows/docker-ci.yml` para la composite action. Deben reemplazarse por el owner literal confirmado antes de usar esas referencias `uses`. No se debe deducir el owner desde `ejemplo/`, que es solo referencia y no se modifica.

Siguen pendientes la confirmación del owner, la configuración y publicación autorizada de remotos/repositorios, una ejecución visible de Actions y la evidencia de Gatekeeper, y la configuración de `Required reviewers` para `produccion`. Este trabajo no configura GitHub, no publica imágenes y no realiza push ni despliegue.
# api-demo

CI Verificada con Trivy