Juego de la wena vida
=====================

Conversational game created in the university by my friend David Ventura.

Play (versión original de consola)
---

```Ruby
ruby game.rb
```

Versión web
---

La carpeta `docs/` contiene una versión web estática (HTML + CSS + JS, sin dependencias ni build) con ilustraciones propias estilo dibujo animado cutre de los 90.

- `docs/index.html` → el juego: landing de bienvenida personalizada, 4 etapas, muertes absurdas y, al ganar, un botón para recoger el premio.
- `docs/crear.html` → generador de enlaces personalizados (nombre, mensaje y enlace del premio).

Los datos van en el propio enlace: `index.html?d=<base64url(JSON {n, m, u})>`
(`n` = nombre, `m` = mensaje opcional, `u` = enlace del premio). Es ofuscación, no cifrado.

Probar en local:

```bash
cd docs && python3 -m http.server 8000
```

Desplegar: activa GitHub Pages (Settings → Pages → rama `main`, carpeta `/docs`), o arrastra la carpeta `docs/` a Netlify Drop / Vercel.
