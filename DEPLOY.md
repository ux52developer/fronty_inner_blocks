# Instrucciones para subir un bloque a Frontify

Estas instrucciones son para subir el bloque de `blocks/inner-blocks` (o el que indiques) a tu instancia de Frontify con el CLI oficial.

## Requisitos previos

- [ ] Node >= 22.12.0 activo (`node -v`; el repo usa v26 con `.nvmrc`).
- [ ] npm 11 instalado (`npm -v`).
- [ ] Acceso a tu instancia de Frontify (URL, por ejemplo `weare.frontify.com`) con permisos para crear o publicar apps.
- [ ] El ID de tu app de Frontify. Debe tener exactamente 25 caracteres. Dónde aparece en la interfaz no está confirmado; búscalo en la sección de bloques o de apps de tu instancia.

## Paso 1: instalar dependencias

```bash
npm install
```

## Paso 2: configurar el ID de la app

Edita `manifest.json` y sustituye `<Your app ID>` por el ID real de tu app (25 caracteres):

```json
{
    "appId": "TU_APP_ID"
}
```

El CLI valida que el ID tenga 25 caracteres. Si no los tiene, el deploy fallará.

## Paso 3: iniciar sesión en Frontify

```bash
npm run login
```

Introduce la URL de tu instancia cuando el CLI la pida (por ejemplo `weare.frontify.com`).

## Paso 4: probar el bloque con el servidor oficial

```bash
npm run serve
```

El servidor queda en `http://localhost:5600`. Esa URL solo responde `OK`: Frontify la carga desde su editor, no se abre en el navegador. Usa el editor de Frontify para comprobar que el bloque se ve y funciona.

El sandbox local con datos ficticios sigue disponible con `npm run preview` en `http://localhost:5173`.

## Paso 5: comprobación previa

```bash
npm run typecheck
```

Debe terminar sin errores de tipos. Recuerda que ningún bloque debe importar `@frontify/app-bridge/testing`.

## Paso 6: revisar antes de subir

- [ ] `mock.json` no contiene datos reales ni información confidencial.
- [ ] No quedan `console.log`, `debugger` ni código de prueba en `blocks/`.
- [ ] Los valores por defecto de `settings.ts` tienen sentido para cualquier usuario.
- [ ] `manifest.json` tiene el ID real de tu app (25 caracteres).

## Paso 7: subir el bloque

```bash
npm run deploy
```

Si el login no funciona, el CLI acepta un token con `--token`. No lo pegues en el código ni en el README; si lo usas, guárdalo en `.env.local` (ya ignorado por Git).

## Problemas frecuentes

- **Pide login o falla la autenticación:** repite `npm run login` con la URL correcta de tu instancia.
- **Error de `appId`:** revisa que `manifest.json` tenga el ID de tu app (25 caracteres) y no el texto de ejemplo.
- **El bloque no aparece en Frontify:** revisa que el deploy haya terminado sin errores y que estés en la instancia correcta.
- **`npm run typecheck` falla:** corrige los errores que muestra antes de subir.
