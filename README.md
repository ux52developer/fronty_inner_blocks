# Entorno local para bloques de Frontify

Entorno de desarrollo con React, Vite y pnpm para previsualizar custom blocks de Frontify en el navegador con datos ficticios, y para prepararlos y subirlos a Frontify con el CLI oficial.

## Requisitos

- Node.js 26 (ver `.nvmrc`). Con nvm: `nvm install 26 && nvm use 26`.
- pnpm 9.15.4 (ver `packageManager` en `package.json`). Con corepack: `corepack enable`.

## Primeros pasos

```bash
pnpm install
pnpm dev        # sandbox en http://localhost:5173
```

## Scripts

| Comando             | Qué hace                                                        |
| ------------------- | --------------------------------------------------------------- |
| `pnpm dev`          | Sandbox local con recarga automática                            |
| `pnpm build`        | Comprueba tipos con TypeScript y genera `dist/`                 |
| `pnpm lint`         | Revisa el código con ESLint                                     |
| `pnpm check`        | Ejecuta `check:mocks`, `lint` y `build` (comprobación previa)  |
| `pnpm cli:login`    | Inicia sesión en tu instancia de Frontify (CLI oficial)         |
| `pnpm cli:serve`    | Sirve el bloque con el CLI oficial                              |
| `pnpm cli:deploy`   | Sube el bloque a Frontify con el CLI oficial                    |

## Estructura

```
blocks/
  custom-sections-block/
    src/
      index.ts           # defineBlock({ block, settings }); es la entrada del CLI
      Block.tsx          # componente del bloque, recibe appBridge
      settings.ts        # opciones de configuración del bloque
    mock.json            # datos ficticios para el sandbox local (blockSettings, blockAssets...)
sandbox/
  index.html
  main.tsx               # descubre los bloques y los renderiza con datos ficticios
scripts/
  check-mocks.mjs        # falla si un bloque importa código de pruebas
manifest.json            # identificador de la app (appId) que usa el CLI
```

## Cómo crear un bloque nuevo

1. Copia `blocks/custom-sections-block` y renómbrala en minúsculas, con guiones bajos si hace falta (por ejemplo `mi_bloque`).
2. Edita `src/settings.ts`, `src/Block.tsx` y `mock.json` con los datos ficticios que necesite.
3. Para subirlo, cambia `blocks/custom-sections-block/src/index.ts` en los scripts `cli:serve` y `cli:deploy` de `package.json` por la ruta de tu bloque.

El sandbox detecta los bloques automáticamente y no hay que tocar `sandbox/main.tsx`.

## Local vs Frontify

| Aspecto       | Entorno local                                             | Frontify                                              |
| ------------- | --------------------------------------------------------- | ----------------------------------------------------- |
| Datos         | `mock.json` vía `withAppBridgeBlockStubs` (solo sandbox)  | Datos reales de la instancia a través de `appBridge`  |
| Configuración | Valores de `mock.json`                                    | Ajustes que el usuario define en el editor de Frontify |
| Renderizado   | Sandbox de Vite                                           | Runtime de Frontify                                   |
| Autenticación | No necesaria                                              | `pnpm cli:login` o token con `--token` al hacer deploy |
| Código de pruebas | Solo en `sandbox/` y `mock.json`                      | Nunca debe incluirse en el bloque                     |

Puntos a tener en cuenta:
- El sandbox no reproduce el editor de Frontify. Hay que probar el bloque en Frontify antes de darlo por bueno.
- `@frontify/app-bridge/testing` solo se usa en `sandbox/main.tsx`. `check:mocks` lo comprueba.

## Subir un bloque a Frontify

Pasos. Marca cada uno al completarlo:

- [ ] Node 26 activo (`node -v` muestra v26).
- [ ] `pnpm install` terminado sin errores.
- [ ] `pnpm check` termina sin errores.
- [ ] Has iniciado sesión: `pnpm cli:login` y pon la URL de tu instancia (ejemplo: `weare.frontify.com`).
- [ ] Has revisado `manifest.json` y sustituido `<Your app ID>` por el identificador real de tu app.
- [ ] Has probado el bloque con `pnpm cli:serve` y lo ves bien en Frontify.
- [ ] Ejecutas `pnpm cli:deploy`.

## Checklist al terminar de trabajar en local

Antes de dar el trabajo por terminado o de subir el bloque:

- [ ] `pnpm check` pasa sin errores.
- [ ] `mock.json` no contiene datos reales ni información confidencial.
- [ ] No quedan `console.log`, `debugger` ni código de prueba en `blocks/`.
- [ ] Los valores por defecto de `settings.ts` tienen sentido para cualquier usuario.
- [ ] Ningún bloque importa `@frontify/app-bridge/testing`.
- [ ] Los tokens y credenciales no están en el código ni en el README. Si se usan, van en `.env.local`, que ya está en `.gitignore`.
- [ ] `dist/` y `node_modules/` no se suben al repositorio.
- [ ] El `appId` de `manifest.json` es el de tu app real antes de hacer deploy.

## Notas

- Las peer dependencies de `@frontify/fondue` y de Slate muestran avisos al instalar. El build funciona con las versiones fijadas en `package.json` y `pnpm-workspace.yaml`; no las cambies sin volver a ejecutar `pnpm build`.
- El comando correcto para el CLI actual (6.5.1) es `frontify-cli serve` (y `frontify-cli deploy`). Algunos ejemplos antiguos, incluido el README del repositorio del CLI, muestran `frontify-cli block serve`, que ya no existe. Usa siempre los scripts de `package.json`.
- `pnpm dev` abre el sandbox con datos ficticios en `http://localhost:5173`. `pnpm cli:serve` sirve el bloque con el CLI oficial, en `http://localhost:5600` (si el puerto está ocupado, usa el siguiente que indique la consola).
