# Portfolio de Eeris

Portfolio personal estático creado con HTML, CSS y JavaScript, sin dependencias de instalación. Incluye la página de inicio, un carrusel de obras, cuatro fichas de proyecto y una galería general. Las ilustraciones actuales son estudios gráficos de muestra creados con CSS; puedes reemplazarlos por tus obras.

## Ver el sitio en local

Abre `index.html` en un navegador o inicia un servidor local desde esta carpeta:

```powershell
python -m http.server 5173
```

Después abre `http://localhost:5173`.

## Publicarlo con GitHub Pages

1. Crea un repositorio nuevo en GitHub. Para una dirección como `https://tu-usuario.github.io`, llámalo `tu-usuario.github.io`; para una dirección con nombre de proyecto, puedes elegir cualquier nombre.
2. Sube al repositorio `index.html`, `galeria.html`, las cuatro páginas `obra-*.html`, `styles.css`, `project.css`, los tres archivos JavaScript y este `README.md`. No hace falta subir `sources/`.
3. En el repositorio, abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y la carpeta `/ (root)`, y guarda.
5. Espera a que termine la publicación. GitHub mostrará el enlace público en **Settings → Pages**.

El sitio usa enlaces relativos entre archivos, por lo que funciona tanto en la raíz de un dominio como en un repositorio de proyecto. Las tipografías de Google Fonts requieren conexión a internet; si no están disponibles, se usarán fuentes alternativas.

## Archivos principales

- `index.html`: portada y carruseles.
- `galeria.html`: galería completa de las cuatro obras.
- `obra-umbral.html`, `obra-entre-lineas.html`, `obra-raiz-y-viento.html` y `obra-luz-en-transito.html`: páginas individuales de cada proyecto.
- `styles.css` y `project.css`: estilos del portfolio y de las fichas.
- `carousel.js`, `archive-carousel.js` y `hero-network.js`: interacción de los carruseles y el fondo animado.

Para mostrar una obra real, guarda sus imágenes en una carpeta del sitio, por ejemplo `imagenes/`, y actualiza las páginas HTML para apuntar a esos archivos.
