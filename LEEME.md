# Ruso con Katia — página web

Sitio estático (no necesita servidor ni base de datos). Archivos:

- `index.html` — la página (inicio, curso, lección con video + cuestionarios + vocabulario, privacidad).
- `config.js` — **lo único que necesitas editar**: enlace del canal, IDs de los videos de YouTube, AdSense y donaciones.
- `data.js` — cuestionarios (609 preguntas) y vocabulario, generados de los guiones.
- `logo.png`, `logo_horizontal.png`, `favicon.png`, `katia.jpg` — imágenes.

## 1. Publicarla gratis con GitHub Pages
1. Crea una cuenta en https://github.com.
2. Crea un repositorio nuevo llamado **`tuusuario.github.io`** (cambia «tuusuario» por tu nombre de usuario). Es importante que tenga ese nombre exacto, para que el sitio quede en la raíz.
3. Pulsa «Add file → Upload files» y sube todos los archivos de esta carpeta.
4. Ve a Settings → Pages → «Deploy from a branch» → rama `main` → carpeta `/ (root)` → Save.
5. En 1–2 minutos tu sitio estará en `https://tuusuario.github.io`.

## 2. Añadir los videos
Cuando subas cada video a YouTube, copia su ID (lo que va después de `watch?v=`) y pégalo en `config.js`, en la línea del video correspondiente (por ejemplo `"03-1": "AbCdEf12345"`). Sube el `config.js` actualizado.

## 3. Anuncios (Google AdSense)
- AdSense verifica que eres dueño del dominio. Con un subdominio gratuito como `github.io` muchas veces lo rechazan. Lo recomendable es comprar un dominio propio (≈ USD 10–15/año, por ejemplo en Namecheap, Porkbun o Cloudflare) y conectarlo en Settings → Pages → Custom domain.
- Solicita AdSense en https://adsense.google.com con tu dominio. Te pedirán:
  - un fragmento de verificación (puedes pegarlo en el `<head>` de `index.html`), y
  - un archivo `ads.txt` en la raíz con una línea como: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
- Cuando te aprueben, crea un bloque de anuncios y copia `adsenseClient` (ca-pub-…) y `adsenseSlot` en `config.js`. Los anuncios aparecerán automáticamente en el inicio, el índice del curso y cada lección.
- La página ya incluye la política de privacidad que exige AdSense. Nunca hagas clic en tus propios anuncios.

## 4. Donaciones
Pon tu enlace de Ko-fi, Patreon u otro en `donateUrl` de `config.js` y aparecerá el botón en el inicio.
