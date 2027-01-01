# Memoria familiar

[Explorar el árbol](https://dunay2.github.io/memoria-familiar/) · [Faustina](https://dunay2.github.io/memoria-familiar/#arbol/faustina) · [El cura León](https://dunay2.github.io/memoria-familiar/#arbol/juan) · [Atlas de 1920](https://dunay2.github.io/memoria-familiar/#atlas/paco/general/arbol/1920)

[Historias de familia](https://dunay2.github.io/memoria-familiar/#historias/mary) · [Cuatro generaciones por la rama de Ana María](https://dunay2.github.io/memoria-familiar/#arbol/ana/legado) · [Estrenos de 1959](https://dunay2.github.io/memoria-familiar/#atlas/hector/barrionuevo/arbol/1959)


[Los tres hermanos de la Orquesta Mejías](https://dunay2.github.io/memoria-familiar/#historias/mejias) · [La letra de Lorenza y la música de Juan](https://dunay2.github.io/memoria-familiar/#historias/gloria)

[Primos de La Aldea](https://dunay2.github.io/memoria-familiar/#arbol/alcalde) · [El grupo de Santiago y José](https://dunay2.github.io/memoria-familiar/#historias/flintstones) · [Ibiza en 1971](https://dunay2.github.io/memoria-familiar/#atlas/santiago/legado/arbol/1971) · [Documentos](https://dunay2.github.io/memoria-familiar/#documentos)

El archivo reúne 26 fichas en cinco generaciones, 20 relatos ilustrados, 45 acontecimientos, 39 imágenes y 52 referencias. La sección de documentos permite filtrar 16 piezas por tipo y llegar a sus protagonistas. La vista general agrupa a los descendientes de Paco y Ana María. La vista «Abuelos y nietos» recorre solo las dos líneas con descendientes citados en fuentes públicas. Se pueden desplegar los grupos de hermanos, buscar por nombres y apodos o elegir una rama. La lista incluye todas las fichas públicas. El botón de enlace copia la selección para compartirla.

## Método y publicación

El archivo es una investigación en curso. Las fichas citan sus fuentes, incluidas las discrepancias. Las fechas provisionales llevan un signo de interrogación. El relato de un nieto menciona doce hijos. Ocho de ellos tienen ficha pública. En la generación siguiente, un acta del pleno de Gáldar documenta la relación entre Lorenza y Carlos. José Antonio aparece con la firma que usó para publicar su testimonio sobre su padre. La referencia al padre de Ana María se limita al apellido y al relato. Los datos privados y los contactos quedan fuera del repositorio.

El hermano de Santiago que tocaba el órgano y el autor del comentario de 2012 se han unificado por confirmación oral familiar. Se conservan las fuentes por separado. El parentesco entre el alcalde José León Martín y el cura León procede del estudio de Ángel García García. El edicto de enero de 1910 confirma el cargo municipal. La línea de puntos representa el primazgo descrito en el estudio y deja pendiente la ascendencia común.

## Fotografías y permisos

La tarjeta de [Mary Cubaldo](https://www.bienmesabe.org/revista_uploads/MaryCubaldo.jpg) procede del [artículo de Juan Eugenio García del Pino, BienMeSabe, n.º 258, 20/04/2009](https://www.bienmesabe.org/noticia/2009/Abril/juan-cristobal-pepe-y-camilo-herreros-vi-la-musica). Se conserva sin modificar en esta web familiar de uso no comercial. El [aviso de la revista](https://www.bienmesabe.org/aviso-legal) publica sus contenidos bajo [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es). Antes de reutilizar la web con fines comerciales hay que excluir la tarjeta o conseguir el permiso correspondiente. La foto que acompaña al recuerdo de Lorenza, el retrato del cura León y la imagen de la coral dirigida por Juan Ramos Barrionuevo se consultan en sus respectivas publicaciones.

La [fotografía y el cartel de The Flintstones](https://www.los80pasanfactura.com/uploads/5/2/0/8/5208357/grandes_exitos_seleccion.pdf#page=16) se consultan en la página impresa 28. Las otras 38 imágenes locales son vistas de época o de lugares. El visor enlaza cada original y su licencia en Wikimedia Commons. Las copias locales son vistas reducidas.

- [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) para Jarek Prokop, hh oldman, Felix König, paciana, Mr R Robinson y Dennis Hobbs.
- [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) para Rvr, Gerda Arendt, Santo Kaos, Ycubher, Carlos Teixidor Cadenas, Esther Pérez Verdú, Ivanrguez1, LBM1948 y Uviein.
- [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) para las dos fotos del Teatro Consistorial de Gáldar de Juan Ramón Rodríguez Sosa y la playa de Torremolinos del fondo de la Dirección General de Turismo, Universidad de Zaragoza.
- [CC BY-SA 3.0 ES](https://creativecommons.org/licenses/by-sa/3.0/es/) para el Gabinete Literario de Dailos Peña Medina.
- [CC0](https://creativecommons.org/publicdomain/zero/1.0/) para la fotografía barcelonesa de Harry Pot / Anefo. Las restantes constan como de dominio público en sus fichas.

El atlas sitúa los hechos y periodos recogidos en las fuentes. Entre dos acontecimientos puede haber lagunas. La proyección es equirectangular. El contorno de [Natural Earth](https://www.naturalearthdata.com/) procede de [land 110m](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson) y [GeoJSON Regions 10m](https://github.com/AshKyd/geojson-regions/tree/main/static/countries/10m) para las islas Canarias y Cuba, con coordenadas redondeadas. El mapa es orientativo.

## Desarrollo

Web estática sin compilación. Se puede abrir index.html o servir la carpeta con `python3 -m http.server 8000`. GitHub Pages publica desde la raíz de la rama main. Las imágenes, la tipografía [DM Sans](fonts/OFL.txt) y la cartografía se sirven desde el propio proyecto.

- `data.js` contiene las personas, familias, imágenes, hitos y fuentes públicas.
- `historias.js` añade las fichas y los enlaces entre generaciones, los relatos, sus fuentes y el material gráfico.
- `cuaderno.js` amplía las ramas, reúne las piezas de consulta y prepara el orden cronológico antes de cargar el modelo.
- `modelo.js` calcula los parentescos, la búsqueda y la distribución de los nodos. La vista general se ha compuesto para esta familia. Las ramas se dibujan a partir de sus integrantes.
- `app.js` conecta el árbol, el atlas, la cronología y el archivo.
- `node tests/modelo.test.cjs` comprueba la integridad del archivo, la reciprocidad de las relaciones, las búsquedas y la geometría del árbol.
- [Pruebas de tamaño](tests/vistas.html) permite comparar las vistas de móvil y tableta.

## Referencias de diseño

- [Ben Shneiderman, The Eyes Have It](https://doi.org/10.1109/VL.1996.545307) orienta el paso desde la vista general al detalle.
- [Lineage](https://hidivelab.org/news/2017-04-19-genealogies-and-clinical-data/) inspira la agrupación de ramas.
- [FamilySearch](https://www.familysearch.org/en/blog/updates-to-portrait-view-in-family-tree) ofrece una referencia para las líneas colaterales.
- [TimeNets](https://idl.uw.edu/papers/timenets) ilustra el valor de incorporar el tiempo a la lectura genealógica.

