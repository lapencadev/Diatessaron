# Coro Diatessaron

Sitio web oficial del **Coro Diatessaron**, grupo coral con sede en Molina de Segura, Murcia.

Dirigido por **Tomeu Quetgles-Roca**, el coro lleva años ofreciendo programas corales de repertorio variado — desde polifonía clásica hasta música contemporánea — en conciertos, ceremonias y eventos culturales de la región.

**[Coro Diatessaron](https://corodiatessaron.es)**

---

## Qué encontrarás en la web

- Información sobre el coro
- Programa de conciertos actuales con fechas, lugares y entradas
- Historial de programas desde los inicios
- Galería de fotos y vídeos de actuaciones
- Formulario de contacto para contrataciones, consultas o para unirte al coro
- Dossier de presentación del coro (página `/dossier` + PDF descargable) para organizadores de conciertos y prensa

---

## El proyecto

La web está construida como un sitio estático (una página principal más el dossier), rápido y sin necesidad de servidor. El diseño usa una paleta oscura con dorado que refleja la identidad del coro.

Construido con [Astro 7](https://astro.build) · [Tailwind CSS 3](https://tailwindcss.com) · [EmailJS](https://www.emailjs.com) · Desplegado en [Netlify](https://netlify.com). El PDF del dossier se genera en local con [Playwright](https://playwright.dev) (`playwright-core` + Google Chrome).

Para los detalles técnicos, configuración local y guía de actualización de contenidos, consulta la [documentación del proyecto](web/README.md).
