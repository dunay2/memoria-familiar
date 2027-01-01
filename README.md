# Memoria familiar

[Explorar el árbol](https://dunay2.github.io/memoria-familiar/) · [Faustina](https://dunay2.github.io/memoria-familiar/#arbol/faustina) · [El cura León](https://dunay2.github.io/memoria-familiar/#arbol/juan) · [Atlas de 1920](https://dunay2.github.io/memoria-familiar/#atlas/paco/general/arbol/1920)

La vista general resume cuatro generaciones. Se pueden desplegar los grupos de hermanos, buscar por nombres y apodos o elegir una rama. La lista incluye todas las fichas públicas. El botón de enlace copia la selección para compartirla.

## Método y publicación

El archivo es una investigación en curso. Las fichas citan sus fuentes, incluidas las discrepancias. Las fechas provisionales llevan un signo de interrogación. El relato de un nieto menciona doce hijos. Solo se incluyen seis fichas públicas de esa generación. Los datos privados de familiares vivos y los contactos quedan fuera de este repositorio.

Las imágenes de lugar y época contextualizan las fichas. Ninguna identifica a la persona retratada. El visor enlaza cada original y su licencia en Wikimedia Commons. Las copias locales son vistas reducidas. Las imágenes de Jarek Prokop y hh oldman se distribuyen bajo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Las de Rvr, Gerda Arendt y Santo Kaos mantienen [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Las demás constan como de dominio público en sus fichas. Las referencias a retratos de terceros llevan a la publicación original.

El atlas sitúa los hechos y periodos recogidos en las fuentes. Entre dos acontecimientos puede haber lagunas. La proyección es equirectangular. El contorno de [Natural Earth](https://www.naturalearthdata.com/) procede de [land 110m](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson) y [GeoJSON Regions 10m](https://github.com/AshKyd/geojson-regions/tree/main/static/countries/10m) para las islas Canarias y Cuba, con coordenadas redondeadas. El mapa es orientativo.

## Desarrollo

Web estática sin compilación. Se puede abrir index.html o servir la carpeta con `python3 -m http.server 8000`. GitHub Pages publica desde la raíz de la rama main. Las imágenes, la tipografía [DM Sans](fonts/OFL.txt) y la cartografía se sirven desde el propio proyecto.

- `data.js` contiene las personas, familias, imágenes, hitos y fuentes públicas.
- `modelo.js` calcula los parentescos, la búsqueda y la distribución de los nodos. La vista general se ha compuesto para esta familia. Las ramas se dibujan a partir de sus integrantes.
- `app.js` conecta el árbol, el atlas, la cronología y el archivo.
- `node tests/modelo.test.cjs` comprueba la integridad del archivo, la reciprocidad de las relaciones, las búsquedas y la geometría del árbol.
- [Pruebas de tamaño](tests/vistas.html) permite comparar las vistas de móvil y tableta.

## Referencias de diseño

- [Ben Shneiderman, The Eyes Have It](https://doi.org/10.1109/VL.1996.545307) orienta el paso desde la vista general al detalle.
- [Lineage](https://hidivelab.org/news/2017-04-19-genealogies-and-clinical-data/) inspira la agrupación de ramas.
- [FamilySearch](https://www.familysearch.org/en/blog/updates-to-portrait-view-in-family-tree) ofrece una referencia para las líneas colaterales.
- [TimeNets](https://idl.uw.edu/papers/timenets) ilustra el valor de incorporar el tiempo a la lectura genealógica.

