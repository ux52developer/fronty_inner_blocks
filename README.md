# Entorno local para bloques de Frontify

Entorno de desarrollo con React, Vite y npm para previsualizar custom blocks de Frontify en el navegador con datos ficticios, y para prepararlos y subirlos a Frontify con el CLI oficial.

## Requisitos

- Node.js >= 22.12.0 (el repo fija Node 26 en `.nvmrc`). Con nvm: `nvm install 26 && nvm use 26`.
- npm 11 (incluido con Node 26; comprueba con `npm -v`).

## Primeros pasos

```bash
npm install
npm run preview    # sandbox en http://localhost:5173
```

`npm run preview` arranca el servidor de desarrollo de Vite con `preview/vite.config.ts`, que sirve `sandbox/` en http://localhost:5173 con recarga automática.

## Scripts

| Comando                  | Qué hace                                                        |
| ------------------------ | --------------------------------------------------------------- |
| `npm run login`             | Inicia sesión en tu instancia de Frontify (CLI oficial)         |
| `npm run serve`             | Sirve el bloque con el CLI oficial                              |
| `npm run preview`           | Sandbox local con datos ficticios en http://localhost:5173     |
| `npm run verify-manifest`   | Verifica `manifest.json` contra la instancia de Frontify        |
| `npm run deploy`            | Sube el bloque a Frontify con el CLI oficial                    |
| `npm run publish`           | Publica la app en el marketplace (disponibilidad `PRIVATE`)     |
| `npm run typecheck`         | Comprueba tipos con TypeScript sin generar build                |

Para comprobar el build de producción manualmente:

```bash
npx vite build --config preview/vite.config.ts
```

## Estructura

```
blocks/
  inner-blocks/
    src/
      index.ts           # defineBlock({ block, settings }); es la entrada del CLI
      Block.tsx          # componente del bloque, recibe appBridge
      settings.ts        # opciones de configuración del bloque
    mock.json            # datos ficticios para el sandbox local (blockSettings, blockAssets...)
preview/
  vite.config.ts         # configuración de Vite para la vista previa y el build del sandbox
sandbox/
  index.html
  main.tsx               # descubre los bloques y los renderiza con datos ficticios
manifest.json            # identificador de la app (appId) que usa el CLI
```

## Cómo crear un bloque nuevo

1. Copia `blocks/inner-blocks` y renómbrala en minúsculas, con guiones bajos si hace falta (por ejemplo `mi_bloque`).
2. Edita `src/settings.ts`, `src/Block.tsx` y `mock.json` con los datos ficticios que necesite.
3. Para subirlo, cambia `blocks/inner-blocks/src/index.ts` en los scripts `serve` y `deploy` de `package.json` por la ruta de tu bloque.

El sandbox detecta los bloques automáticamente y no hay que tocar `sandbox/main.tsx`.

## Local vs Frontify

| Aspecto       | Entorno local                                             | Frontify                                              |
| ------------- | --------------------------------------------------------- | ----------------------------------------------------- |
| Datos         | `mock.json` vía `withAppBridgeBlockStubs` (solo sandbox)  | Datos reales de la instancia a través de `appBridge`  |
| Configuración | Valores de `mock.json`                                    | Ajustes que el usuario define en el editor de Frontify |
| Renderizado   | Sandbox de Vite                                           | Runtime de Frontify                                   |
| Autenticación | No necesaria                                              | `npm run login` o token con `--token` al hacer deploy    |
| Código de pruebas | Solo en `sandbox/` y `mock.json`                      | Nunca debe incluirse en el bloque                     |

Puntos a tener en cuenta:
- El sandbox no reproduce el editor de Frontify. Hay que probar el bloque en Frontify antes de darlo por bueno.
- `@frontify/app-bridge/testing` solo se usa en `sandbox/main.tsx`; no debe importarse dentro de `blocks/`.

## Subir un bloque a Frontify

Pasos. Marca cada uno al completarlo:

- [ ] Node >= 22.12.0 activo (`node -v`; el repo usa v26 con `.nvmrc`).
- [ ] `npm install` terminado sin errores.
- [ ] `npm run typecheck` termina sin errores.
- [ ] Has iniciado sesión: `npm run login` y pon la URL de tu instancia (ejemplo: `weare.frontify.com`).
- [ ] Has revisado `manifest.json` y sustituido `<Your app ID>` por el identificador real de tu app.
- [ ] Has probado el bloque con `npm run serve` y lo ves bien en Frontify.
- [ ] Ejecutas `npm run deploy`.

## Checklist al terminar de trabajar en local

Antes de dar el trabajo por terminado o de subir el bloque:

- [ ] `npm run typecheck` pasa sin errores.
- [ ] La vista previa (`npm run preview`) carga sin errores en consola.
- [ ] `mock.json` no contiene datos reales ni información confidencial.
- [ ] No quedan `console.log`, `debugger` ni código de prueba en `blocks/`.
- [ ] Los valores por defecto de `settings.ts` tienen sentido para cualquier usuario.
- [ ] Ningún bloque importa `@frontify/app-bridge/testing`.
- [ ] Los tokens y credenciales no están en el código ni en el README. Si se usan, van en `.env.local`, que ya está en `.gitignore`.
- [ ] `dist/` y `node_modules/` no se suben al repositorio.
- [ ] El `appId` de `manifest.json` es el de tu app real antes de hacer deploy.

## Notas

- `package.json` sigue el `package.json` v1 corregido: nombre `inner-block`, `version` `1.0.0`, `description` vacía, `engines.node >=22.12.0`, React `18.3.1`, TypeScript `^5.4.0`, Vite `^5.4.10`, `@frontify/frontify-cli` `6.2.6`, `@frontify/app-bridge` `^3.12.10`, `@frontify/guideline-blocks-settings` `2.1.11` y `sinon` `^21` (peer de app-bridge 3). Los overrides (`@udecode/plate-common`, `zustand`, `slate`) se aplican desde `overrides` (npm); el archivo conserva también `pnpm.overrides` y `resolutions` por compatibilidad, aunque npm los ignora.
- Se corrigieron las erratas del v1 y se adaptaron rutas: `typescript` es `^5.4.0`, los scripts apuntan a `blocks/inner-blocks/src/index.ts`, y `preview` usa `preview/vite.config.ts` para servir `sandbox/`. No se incluyen ESLint, Prettier ni `@vitejs/plugin-react`; no existen los scripts `dev`, `build`, `lint` ni `check`.
- **Avisos conocidos de `npm audit`**: las versiones del v1 arrastran vulnerabilidades en herramientas de desarrollo/construcción (Vite 5.4.21, `frontify-cli` 6.2.6 y dependencias transitivas de `guideline-blocks-settings` 2.1.11). Se asumen de forma consciente para mantener la compatibilidad con el v1. No expongas el servidor de `npm run preview` fuera de `localhost` (`server.host` no está abierto en `preview/vite.config.ts`) y no lo publiques en redes no confiables. El bloque compilado no usa Vite ni el CLI en tiempo de ejecución.
- El comando correcto para el CLI actual (6.2.6) es `frontify-cli serve` (y `frontify-cli deploy`). Algunos ejemplos antiguos muestran `frontify-cli block serve`, que ya no existe. Usa siempre los scripts de `package.json`.
- `npm run preview` abre el sandbox con datos ficticios en `http://localhost:5173`. `npm run serve` sirve el bloque con el CLI oficial, en `http://localhost:5600` (si el puerto está ocupado, usa el siguiente que indique la consola).
- En `blocks/inner-blocks/src/Editors.tsx`, al elegir un activo de Frontify se usa `asset.previewUrl` como URL y `asset.title` como texto alternativo: `Asset.alternativeText` no existe en `@frontify/app-bridge` 3.x.
