# Portfolio · Francisco Javier Martínez Fernández

Web personal pensada para publicarse con GitHub Pages en <https://javiermartinez13.github.io>.

HTML, CSS y JavaScript sin frameworks ni compilación: GitHub Pages sirve los archivos tal cual desde la rama `main`.

## Estructura

```
index.html         Inicio: presentación, sobre mí y habilidades
formacion.html     Formación
proyectos.html     Proyectos
contacto.html      Formulario y enlaces
css/styles.css     Estilos, paleta y temas claro/oscuro
js/data.js         CONTENIDO: configuración, habilidades, formación y proyectos
js/main.js         Lógica: idioma, tema, animaciones, filtros y formulario
assets/            favicon.svg, og-image.png, cv.pdf y certificados/
```

## Qué tocar para cambiar el contenido

Casi todo se edita en `js/data.js`:

| Bloque | Qué contiene |
|---|---|
| `CONFIG.formspreeId` | ID del formulario de Formspree (lo que va tras `/f/` en su URL). |
| `CONFIG.cvUrl` | Ruta del CV en PDF. Vacío = no se muestra el botón «Descargar CV». |
| `SKILLS` | Habilidades de la página de inicio. |
| `EDUCATION` | Entradas de `formacion.html`. |
| `PROJECTS` | Tarjetas de `proyectos.html`. |

- **CV:** guarda el PDF como `assets/cv.pdf` y pon `cvUrl: 'assets/cv.pdf'` en `js/data.js`.
- **Textos fijos** (hero, sobre mí, títulos): el español está en cada `.html`; el inglés, en el objeto `EN` de `js/main.js`, con la misma clave que el atributo `data-i18n`.
- **Cabecera y pie:** están repetidos en los cuatro `.html`; si cambias el menú, cámbialo en todos.

## Verla en local

Abre `index.html` con doble clic en el navegador.
