# Archivo Abierto — Exposición web de El Venezolano (1845)

Sitio moderno en español para exhibir un documento histórico escaneado: imagen y texto corregido lado a lado, búsqueda, contexto, cita al archivo y una sección "Historia viva" fácil de editar. Los datos (imágenes, OCR, metadatos) se cargan desde un repositorio de GitHub que se configura después.

## Dirección visual
Estilo editorial-archivo moderno y cálido: fondos blanco hueso y crema, textos en verde bosque profundo, superficies en verde salvia suave y acentos en verde oliva/musgo (sin tinta negra); titulares en serif clásica (Playfair Display), cuerpo en serif legible (Source Serif) y detalles en mono para metadatos. Texturas sutiles de papel, líneas finas tipo imprenta.

## Páginas
1. **Inicio** — portada del documento, qué es el proyecto, accesos a Exposición, Búsqueda, Historia viva, Proceso y Descargas.
2. **Exposición (visor)** — por página: imagen escaneada con zoom a la izquierda, texto a la derecha con pestañas "OCR original / Texto revisado / Diferencias". Insignia "Revisada por personas" con nombre del revisor y fecha (dos páginas marcadas). Navegación entre las 4 páginas.
3. **Búsqueda** — buscar en todo el texto (revisado y OCR), resultados con fragmento resaltado y enlace a la página y línea.
4. **Contexto histórico** — Venezuela en 1845, la prensa de la época, Antonio Leocadio Guzmán y El Venezolano; texto inicial editable.
5. **Historia viva** — sección propia a tu criterio. Se entrega con una plantilla de bloques (texto, cita del documento, imagen, hito de línea de tiempo, lugar en mapa simple) armada desde un único archivo de contenido fácil de editar.
6. **Proceso** — cómo se hizo: OCR en GitHub Actions, revisión humana, decisiones de archivistas/docentes/diseñadores, con enlace al repositorio.
7. **Descargas y cita** — paquete descargable (.zip) con textos OCR y revisados, metadatos JSON y descripción del proceso; cita sugerida al archivo original (Red de Historia de Venezuela, CC0) y enlace al PDF de Commons.

## Datos y repositorio
- Un archivo de configuración con la URL del repositorio de GitHub (usuario/repo/rama). Mientras esté vacío se usan datos de ejemplo incluidos en el proyecto.
- Estructura esperada en el repo (documentada en la página Proceso y en el README):
```text
metadata.json            título, fecha, fuente, licencia, cita
pages/01.jpg ... 04.jpg  imágenes
ocr/01.txt ...           texto OCR crudo
reviewed/01.txt ...      texto revisado (opcional por página)
reviewed/01.json         revisor, fecha, notas
```
- El sitio lee esos archivos directamente desde GitHub; no hace falta base de datos.

## Detalles técnicos
- TanStack Start, rutas: `/`, `/exposicion/$pagina`, `/buscar` (consulta en la URL), `/contexto`, `/historia-viva`, `/proceso`, `/descargas`, cada una con su head() SEO.
- `src/config/archivo.ts`: `githubRepo`, `branch`, número de páginas. Carga con fetch a raw.githubusercontent.com vía React Query; fallback a `src/data/sample/`.
- `src/content/historia-viva.ts`: arreglo tipado de bloques; componentes de render en `src/components/historia/`.
- Búsqueda en cliente (índice simple normalizando acentos y ortografía antigua básica, p. ej. ç/z opcional).
- Diff palabra a palabra OCR vs revisado (paquete `diff`).
- ZIP generado en el navegador con JSZip (textos + metadata + PROCESO.md), descarga por blob.
- Incluir ejemplo de workflow `.github/workflows/ocr.yml` (Tesseract `spa`) en el paquete descargable y mostrado en Proceso.
- Imágenes de ejemplo: marcador hasta conectar el repo (se piden las reales).

## Ideas opcionales
- Línea de tiempo interactiva y mapa de lugares mencionados.
- Modo clase con preguntas para docentes.
