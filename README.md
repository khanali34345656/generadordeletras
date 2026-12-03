# ✨ Generador de Nombres con Estilo

[![License: MIT](https://img.shields.io/badge/License-MIT-6366f1.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](css/styles.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)](js/app.js)
[![Web Oficial](https://img.shields.io/badge/Web%20Oficial-generadordeletras.online-ec4899.svg)](https://generadordeletras.online)

Herramienta web gratuita, rápida y optimizada para SEO en español que transforma cualquier texto o nombre en **más de 40 estilos de letras bonitas Unicode**, nicks *aesthetic* y nombres *gamer* listos para copiar y pegar en Instagram, TikTok, WhatsApp, Discord y Free Fire.

👉 **Versión web completa y colección ampliada de fuentes:** [Generador de Letras Online](https://generadordeletras.online)

---

## 🚀 Características principales

- **Más de 40 estilos Unicode auténticos:** Cursiva, gótica, doble trazo, versalitas, vaporwave, burbujas, cuadrados, estilo Free Fire, *aesthetic* y texto invertido.
- **Soporte nativo para español:** Manejo inteligente de la letra **Ñ/ñ**, tildes (`á, é, í, ó, ú`) y diéresis (`ü`) sin romper caracteres.
- **Decorador personalizable:** Combina cualquier estilo con 10 marcos decorativos (coronas, alas `꧁༒ ༒꧂`, estrellas, corazones, espadas y etiquetas de clan).
- **Copiado en un clic:** Botón de copia rápida con confirmación visual y notificación *toast*.
- **Sistema de favoritos local:** Guarda tus combinaciones favoritas en `localStorage` sin necesidad de registro.
- **Generador aleatorio:** Crea combinaciones instantáneas de nombres y marcos decorativos.
- **Modo oscuro y claro:** Interfaz moderna, responsiva y accesible con persistencia de preferencia.
- **SEO técnico listo para producción:** Metadatos Open Graph, Twitter Cards, datos estructurados JSON-LD (`WebApplication` y `FAQPage`), `sitemap.xml`, `robots.txt` y `manifest.json`.
- **Cero dependencias:** 100% HTML, CSS y JavaScript puro — carga instantánea y despliegue inmediato en GitHub Pages, Netlify o Vercel.

---

## 🌐 Demo y recursos en línea

Si deseas probar más estilos tipográficos, símbolos especiales y generadores de texto en español directamente desde el navegador, visita **[generadordeletras.online](https://generadordeletras.online)**.

---

## 📁 Estructura del proyecto

```text
generador-nombres-con-estilo/
├── .github/
│   └── workflows/
│       └── pages.yml       # Despliegue automático en GitHub Pages
├── css/
│   └── styles.css          # Estilos responsivos y sistema de temas
├── js/
│   ├── fonts.js            # Motor de conversión Unicode y decoradores
│   └── app.js              # Controlador de interfaz, filtros y favoritos
├── index.html              # Página principal optimizada para SEO
├── manifest.json           # Manifiesto PWA
├── robots.txt              # Directivas para motores de búsqueda
├── sitemap.xml             # Mapa del sitio para indexación
├── LICENSE                 # Licencia MIT
└── README.md               # Documentación del repositorio
```

---

## 🛠️ Instalación y uso local

No requiere Node.js ni pasos de compilación.

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/generador-nombres-con-estilo.git
   cd generador-nombres-con-estilo
   ```
2. Abre `index.html` directamente en tu navegador o levanta un servidor local:
   ```bash
   python3 -m http.server 8080
   ```
3. Visita `http://localhost:8080`.

---

## ☁️ Despliegue en GitHub Pages

Este repositorio incluye un flujo de GitHub Actions listo para usar (`.github/workflows/pages.yml`):

1. Sube los archivos a tu repositorio en GitHub (rama `main`).
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Reemplaza las URLs de ejemplo (`https://tu-usuario.github.io/generador-nombres-con-estilo/`) en `index.html`, `sitemap.xml` y `robots.txt` por tu URL final.

Cada `git push` a `main` publicará automáticamente la aplicación.

---

## 🎨 Personalización

- **Agregar nuevos estilos:** Edita el arreglo `FONT_STYLES` en `js/fonts.js`.
- **Agregar nuevos marcos decorativos:** Edita el arreglo `DECORATORS` en `js/fonts.js`.
- **Cambiar colores de marca:** Modifica las variables CSS (`--primary`, `--accent`, `--bg`) en `css/styles.css`.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas:

1. Haz un *fork* del proyecto.
2. Crea una rama nueva (`git checkout -b feature/nuevo-estilo`).
3. Realiza tus cambios y haz *commit* (`git commit -m "Agrega nuevos estilos aesthetic"`).
4. Sube tu rama (`git push origin feature/nuevo-estilo`) y abre un *Pull Request*.

---

## 📄 Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más información. Desarrollado como proyecto abierto complementario a [generadordeletras.online](https://generadordeletras.online).
