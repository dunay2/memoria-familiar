/* Solo se incluyen las fichas públicas. Cada relación apunta a su fuente. */
const archivo = {
  lugares: {
    aldea: ['La Aldea de San Nicolás', -15.781, 27.983],
    habana: ['La Habana', -82.37, 23.134],
    moya: ['Moya', -15.582, 28.111],
    palmas: ['Las Palmas de Gran Canaria', -15.43, 28.106],
    galdar: ['Gáldar', -15.654, 28.143]
  },
  fuentes: {
    familia: ['Memoria oral de la familia', 'Testimonio familiar', 'El lugar de nacimiento de Faustina y el parentesco entre Magdalena y Juan proceden de la familia.'],
    registro: ['Familia de Francisco Ramos Díaz', 'FamilySearch · GPZL-BZX', 'Árbol colaborativo. Las filiaciones y las fechas están pendientes de cotejo con las partidas. Puede requerir cuenta.', 'https://www.familysearch.org/tree/person/details/GPZL-BZX'],
    testimonio: ['Los doce hijos de Paco y Ana María', 'BienMeSabe · 2011 y 2012', 'Comentarios de Cubaldo1952 y José Antonio Ramos al pie del artículo sobre la música en Guía. Son recuerdos familiares.', 'https://www.bienmesabe.org/noticia/2009/Abril/juan-cristobal-pepe-y-camilo-herreros-vi-la-musica'],
    colegio: ['El colegio Santo Tomás de La Habana', 'ULPGC · 2000 · p. 145', 'La investigación sobre José Miguel Pérez identifica al director del centro y sitúa su nacimiento en 1893.', 'https://accedacris.ulpgc.es/bitstream/10553/59353/1/2000.pdf#page=145'],
    escuela: ['La enseñanza musical en La Aldea', 'Memoria Digital de Canarias · p. 34', 'Francisco Suárez Moreno describe la actividad docente de Ana María y el vínculo del matrimonio con Cuba.', 'https://mdc.ulpgc.es/files/original/93ab10e57acb40e53ec9c63d7a4bea1f44e43537.pdf#page=34'],
    retrato: ['Retrato de Juan León Llarena en su juventud', 'Francisco Suárez Moreno · 2023 · p. 584', 'La página 6 del PDF incluye la fotografía y cuenta sus primeros años como sacerdote. El pie de foto y el texto difieren en el año de nacimiento.', 'https://dialnet.unirioja.es/descarga/articulo/9045907.pdf#page=6'],
    carta: ['La carta del cura de Moya', 'Infonorte Digital · 25 may 2024', 'Felipe E. Martín Santiago transcribe la petición del 19 de agosto de 1920. En el artículo aparece la variante «Llanera».', 'https://infonortedigital.com/archive/174322/de-cuando-el-cura-de-moya-pidio-permiso-para-tomar-banos-de-mar-y-ver-a-su-familia-en-la-aldea-la-fiesta-del-charco-de-1920'],
    banda: ['La primera banda de música de La Aldea', 'BienMeSabe · p. 14', 'La historia de la banda sitúa el origen de la agrupación en el Círculo Católico de Obreros en 1907.', 'https://www.bienmesabe.org/uploads/publicaciones/libro_banda_musica/libro.pdf#page=14'],
    pleno: ['Lorenza y la Escuela de Música de Gáldar', 'Ayuntamiento de Gáldar · 24 feb 2022 · p. 16', 'El pleno recuerda su trayectoria como profesora de piano desde los primeros años de la escuela.', 'https://transparencia.galdar.es/storage/uploads/164983762720220406_Acta_ACTA%20DEL%20PLENO%202022-0002%20%5BACTA%20PLENO%2024_02_22%5D.pdf#page=16'],
    inmemoriam: ['Un recuerdo para Lorenza Ramos', 'Radio Faro del Noroeste · 2022', 'La noticia recoge la trayectoria de la profesora de piano y lenguaje musical en la Escuela Pedro Espinosa.', 'https://www.radiofarodelnoroeste.es/secciones/otras-noticias/item/3612-fallece-lorenza-ramos-una-de-las-primeras-profesoras-de-la-escuela-de-musica-de-galdar'],
    mdc: ['Memoria Digital de Canarias', 'Catálogo · ULPGC', 'Libros, revistas y patrimonio documental de Canarias.', 'https://mdc.ulpgc.es/'],
    pares: ['Portal de Archivos Españoles', 'Catálogo · Ministerio de Cultura', 'Fondos de los archivos estatales españoles.', 'https://pares.cultura.gob.es/'],
    prensa: ['Hemeroteca Digital', 'Catálogo · Biblioteca Nacional de España', 'Prensa histórica para contrastar fechas y noticias.', 'https://hemerotecadigital.bne.es/']
  },
  fotos: {},
  personas: {},
  // Progenitores, descendencia con ficha, fuente del vínculo, hijos citados.
  familias: {
    diaz:    {titulo:'Ramos Díaz', padres:['gonzalez','diaz'], hijos:['dolores','ramos','carmenDiaz'], fuente:'registro'},
    leon:    {titulo:'Ramos León', padres:['ramos','magdalena'], hijos:['paco','elena','marina','carmen','faustina'], fuente:'registro'},
    barrionuevo: {titulo:'Ramos Barrionuevo', padres:['paco','ana'], hijos:['bebito','hector','maruca','alberto','juanB','nicolas','elenaB','lorenza'], fuente:'testimonio', total:12}
  },
  hermandad: [['magdalena','juan','familia']],
  hitos: []
};

const originales = {
  "laaldea": "https://commons.wikimedia.org/wiki/File:La_Aldea_de_San_Nicolas_seen_from_GC200_-_GC204_junction_near_Tasartico_-_panoramio.jpg",
  "valle": "https://commons.wikimedia.org/wiki/File:La_Aldea_de_San_Nicolas_de_Tolentino%2C_Las_Palmas%2C_Spain_-_panoramio.jpg",
  "costa": "https://commons.wikimedia.org/wiki/File:G%C3%BCig%C3%BC%C3%AD_from_La_Aldea_-_Gran_Canaria_01.jpg",
  "istmo": "https://commons.wikimedia.org/wiki/File:Istmo_guanarteme_panorama_luis_ojeda_perez_1880_las_palmas_gran_canaria.jpg",
  "cairasco": "https://commons.wikimedia.org/wiki/File:Teatro_%26_plaza_cairasco_1890_las_palmas_gran_canaria.jpg",
  "bahia": "https://commons.wikimedia.org/wiki/File:Bahia_puerto_luz_las_palmas_1920.jpg",
  "habana": "https://commons.wikimedia.org/wiki/File:Havana_-_Havana_Street.jpg",
  "prado": "https://commons.wikimedia.org/wiki/File:Havana_-_Paseo_del_Prado.jpg",
  "muelle": "https://commons.wikimedia.org/wiki/File:Havana_-_Wharf_scene.jpg",
  "hotel": "https://commons.wikimedia.org/wiki/File:Habana_-_Prado%2C_Neptuno_y_Hotel_Plaza.jpg",
  "villa": "https://commons.wikimedia.org/wiki/File:Moya%2C_Gran_Canaria.jpg",
  "galdar": "https://commons.wikimedia.org/wiki/File:Plaza_de_Santiago_G%C3%A1ldar_Gran_Canaria.jpg"
};
function foto(id, titulo, fecha, autor, texto, licencia='Dominio público', tipo='De época') {
  const extension = ['istmo','bahia'].includes(id) ? '.png' : '.jpg';
  archivo.fotos[id] = {id, titulo, fecha, autor, texto, licencia, tipo, url: originales[id], src:'photos/'+id+extension};
}
foto('hotel','Prado y Neptuno, La Habana','hacia 1915','Carlos Jordi · editor','Un tranvía cruza junto al Hotel Plaza en esta postal de la época de la llegada de Francisco a Cuba.');
foto('bahia','Puerto de La Luz','1920','Autor desconocido','Barcos fondeados en la bahía de Las Palmas de Gran Canaria en los años de la emigración a Cuba.');
foto('cairasco','Plaza de Cairasco','1890','Luis Ojeda Pérez','El teatro y la plaza en Las Palmas de Gran Canaria, dos años antes del matrimonio que une a las familias Ramos Díaz y León Llarena.');
foto('prado','Paseo del Prado, La Habana','hacia 1915','Edición Viena','Árboles, carruajes y peatones en el paseo de la capital cubana.');
foto('istmo','Istmo de Guanarteme','1880','Luis Ojeda Pérez','Panorámica de Las Palmas entre las bahías del Confital y de La Luz.');
foto('habana','Calle Habana y avenida de las Palmas','hacia 1915','Carlos Jordi · editor','La capital cubana en los años en que empezó la etapa docente de Paco Ramos en la isla.');
foto('muelle','El muelle de La Habana','hacia 1910','Harris Brothers · editores','Una escena del puerto habanero anterior a la llegada de Francisco.');
foto('laaldea','Valle de La Aldea','2012','Jarek Prokop','El valle de La Aldea de San Nicolás visto desde el cruce de Tasartico.','CC BY 3.0','Del lugar');
foto('valle','La Aldea de San Nicolás','2012','hh oldman','El casco de La Aldea con las montañas al fondo.','CC BY 3.0','Del lugar');
foto('costa','Playa de La Aldea','2025','Rvr','Roque Colorado y las montañas de Güigüí vistos desde la playa.','CC BY-SA 4.0','Del lugar');
foto('villa','Moya, Gran Canaria','2022','Gerda Arendt','Vista contemporánea de la localidad donde Juan fechó su carta en 1920.','CC BY-SA 4.0','Del lugar');
foto('galdar','Plaza de Santiago, Gáldar','2018','Santo Kaos','Una vista de la ciudad donde Lorenza enseñó piano y lenguaje musical.','CC BY-SA 4.0','Del lugar');

function persona(id, nombre, apellidos, genero, generacion, fecha, lugar, biografia, fotos, fuentes, alias='') {
  archivo.personas[id] = {id, nombre, apellidos, genero, generacion, fecha, lugar, biografia,
    fotos:fotos.split(' '), fuentes:fuentes.split(' '), alias};
}
persona('gonzalez','Francisco','Ramos González','m',1,'1838 (?)','',
  'Es el primer Francisco de tres generaciones que comparten nombre. El árbol de FamilySearch lo recoge como padre de Francisco Ramos Díaz. La fecha de nacimiento sigue pendiente de comprobar.',
  'istmo cairasco laaldea','registro');
persona('diaz','María Antonia','Díaz','f',1,'1842 (?)','',
  'La ficha de su hijo Francisco la sitúa junto a Francisco Ramos González en la primera generación de este árbol. Falta localizar su partida de bautismo para completar sus apellidos.',
  'cairasco istmo laaldea','registro');
persona('dolores','María de los Dolores','Ramos Díaz','f',2,'1864 – 1931','',
  'La genealogía consultada la identifica como hermana de Francisco y María del Carmen. Las dos eran, por tanto, tías de Faustina por parte de padre.',
  'cairasco istmo bahia','registro');
persona('ramos','Francisco','Ramos Díaz','m',2,'Boda en 1892','aldea',
  'La ficha familiar sitúa su boda con María Magdalena en La Aldea el 18 de mayo de 1892. En ella figuran un hijo y cuatro hijas, entre ellas Faustina.',
  'cairasco laaldea istmo','registro');
persona('carmenDiaz','María del Carmen','Ramos Díaz','f',2,'Sin fecha','',
  'Figura en la rama Ramos Díaz como hermana de Francisco. Su sobrina María del Carmen Ramos León, hija de Francisco y Magdalena, comparte su nombre de pila.',
  'istmo cairasco','registro');
persona('magdalena','María Magdalena','León Llarena','f',2,'Boda en 1892','aldea',
  'Se casó con Francisco Ramos Díaz en La Aldea según el árbol consultado. La familia recuerda que su hermano Juan, conocido como el cura León, fue párroco del pueblo.',
  'laaldea cairasco valle','registro familia');
persona('juan','Juan','León Llarena','m',2,'1877 o 1887 – 1961','moya',
  'El cura León impulsó la primera banda de música de La Aldea. En 1920 escribió al obispo desde Moya para pedir unos días con su familia junto al mar. El pie de su retrato indica 1877 y el texto, 1887.',
  'villa costa bahia','retrato carta banda familia','Cura León');
persona('faustina','Faustina','Ramos León','f',3,'1912 (?)','aldea',
  'La familia recuerda que Faustina nació en La Aldea de San Nicolás y que Paco, el maestro que se marchó a Cuba, era su hermano. El año 1912 procede del árbol de FamilySearch y falta cotejarlo con su partida.',
  'laaldea bahia costa valle','familia registro');
persona('elena','Elena','Ramos León','f',3,'1896 (?)','',
  'La ficha de Francisco Ramos Díaz la incluye entre sus hijas. Es hermana de Marina, María del Carmen, Francisco y Faustina. Queda por contrastar el año de nacimiento.',
  'cairasco laaldea bahia','registro');
persona('marina','Marina Edubigis','Ramos León','f',3,'1899 (?)','',
  'Figura con el nombre de Marina Edubigis en la reconstrucción familiar. La partida de nacimiento permitiría comprobar tanto la fecha como la grafía de su segundo nombre.',
  'laaldea cairasco bahia','registro','Marina Eduvigis');
persona('carmen','María del Carmen','Ramos León','f',3,'1904 (?)','',
  'Hija de Francisco Ramos Díaz y María Magdalena según la ficha genealógica. Su tía paterna también se llamaba María del Carmen, con los apellidos Ramos Díaz.',
  'bahia valle laaldea','registro');
persona('paco','Francisco','Ramos León','m',3,'1891 o 1893 – 1966','aldea',
  'Conocido en La Aldea como Paco Ramos, dirigió el colegio Santo Tomás de La Habana. Regresó en 1928 con Ana María y sus tres primeros hijos. Años después fue alcalde de su pueblo.',
  'hotel prado muelle laaldea','colegio testimonio escuela registro','Paco Ramos');
persona('ana','Ana María','Barrionuevo Roig','f',3,'Boda en 1918','habana',
  'En Cuba, Ana María y Francisco tuvieron a sus tres primeros hijos. Tras el regreso de 1928, enseñó piano y canto en La Aldea. La música pasó de su academia a las orquestas y las aulas de la siguiente generación.',
  'habana hotel prado valle','escuela testimonio','Ana María Barrionuevo y Roig');
persona('bebito','Francisco','Ramos Barrionuevo','m',4,'Antes de 1928','',
  'La familia lo llamaba Bebito. Según el relato de su sobrino, nació en Cuba. En 1928 viajó a La Aldea con sus padres, Francisco Ramos León y Ana María Barrionuevo Roig, y sus hermanos José Antonio y Maruca.',
  'muelle hotel laaldea','testimonio','Bebito');
persona('hector','José Antonio','Ramos Barrionuevo','m',4,'Antes de 1928','',
  'Nacido en Cuba, utilizó el nombre artístico de Héctor Cubaldo. Su hijo recuerda a Maruca, hermana de José Antonio, como vocalista en la orquesta que él dirigía.',
  'prado muelle habana','testimonio','Héctor Cubaldo');
persona('maruca','María','Ramos Barrionuevo','f',4,'Antes de 1928','',
  'Maruca nació en Cuba. Su familia identifica a la cantante Mary Cubaldo como la hermana de Héctor. En BienMeSabe se conserva la conversación sobre los nombres que usó en el escenario.',
  'habana prado bahia','testimonio','Maruca · Mary Cubaldo · Rosmary');
persona('nicolas','Nicolás','Ramos Barrionuevo','m',4,'Desde 1928','aldea',
  'Su sobrino lo incluye entre los nueve hijos que nacieron después de instalarse la familia en La Aldea. Aún no se ha documentado la fecha exacta.',
  'valle laaldea costa','testimonio');
persona('elenaB','Elena','Ramos Barrionuevo','f',4,'Desde 1928','aldea',
  'El relato de la familia sitúa su nacimiento en la etapa canaria. Comparte nombre con Elena Ramos León, hermana de su padre.',
  'costa valle laaldea','testimonio');
persona('lorenza','Lorenza','Ramos Barrionuevo','f',4,'Falleció en 2022','galdar',
  'Durante tres décadas enseñó piano y lenguaje musical en la Escuela Pedro Espinosa de Gáldar. Fue una de las primeras profesoras de la escuela. En febrero de 2022 el pleno municipal recordó su labor.',
  'galdar valle laaldea','pleno inmemoriam testimonio');

// Fecha puntual o periodo. Un lugar vacío no se traslada al mapa.
function hito(inicio, fin, titulo, texto, ids, lugar, fuente, foto, certeza='Publicación') {
  archivo.hitos.push({inicio,fin:fin || inicio,titulo,texto,ids:ids.split(' ').filter(Boolean),lugar,fuente,foto,certeza});
}
hito(1838,0,'El primer Francisco','El año que se atribuye a Francisco Ramos González abre la cronología. Aún falta su partida.','gonzalez','','registro','istmo','Por verificar');
hito(1842,0,'María Antonia Díaz','La fecha procede de una genealogía colaborativa. No consta aquí el municipio de nacimiento.','diaz','','registro','cairasco','Por verificar');
hito(1892,0,'Una boda en La Aldea','La ficha de Francisco y María Magdalena sitúa su boda el 18 de mayo.','ramos magdalena','aldea','registro','cairasco','Por verificar');
hito(1893,0,'Dos fechas para Paco','Una investigación de la ULPGC recoge 1893. El nieto de Paco recuerda 1891. La partida permitiría resolver la diferencia.','paco','aldea','colegio','laaldea','Fecha en duda');
hito(1901,0,'La primera misa de Juan','Tras su ordenación, Juan celebró su primera misa en La Aldea ese verano.','juan','aldea','retrato','valle');
hito(1907,0,'La banda del pueblo','El cura León impulsó la formación de una banda vinculada al Círculo Católico de Obreros.','juan','aldea','banda','laaldea');
hito(1912,0,'El nacimiento de Faustina','La familia confirma La Aldea como lugar de nacimiento. El año figura en la ficha genealógica.','faustina','aldea','registro','laaldea','Por verificar');
hito(1915,1928,'Paco en La Habana','Según su nieto, Francisco se marchó a Cuba tras terminar Magisterio en 1915. La familia sitúa el regreso en 1928.','paco','habana','testimonio','muelle','Testimonio');
hito(1918,0,'Francisco y Ana María','El relato familiar sitúa la boda durante la etapa cubana. No se conoce el municipio exacto del enlace.','paco ana','','testimonio','habana','Testimonio');
hito(1920,0,'Una carta desde Moya','El 19 de agosto Juan pidió permiso para visitar a su familia en La Aldea. La carta acredita la solicitud, pero queda por comprobar si hizo el viaje.','juan','moya','carta','villa','Carta transcrita');
hito(1921,0,'El colegio Santo Tomás','El estudio sobre José Miguel Pérez identifica a Paco como director y propietario del colegio de Reina, 78.','paco','habana','colegio','prado');
hito(1928,0,'El regreso a Gran Canaria','Ana María y Francisco regresaron a La Aldea con Bebito, José Antonio y Maruca. Según la familia, allí nacieron otros nueve hijos.','paco ana bebito hector maruca','aldea','testimonio','laaldea','Testimonio');
hito(1941,1955,'Paco en la alcaldía','Su nieto sitúa en estos años la etapa de Francisco al frente del Ayuntamiento de La Aldea.','paco','aldea','testimonio','valle','Testimonio');
hito(1961,0,'Fallecimiento de Juan León','Francisco Suárez Moreno sitúa su fallecimiento en Las Palmas de Gran Canaria.','juan','palmas','retrato','istmo');
hito(1966,0,'Fallecimiento de Francisco Ramos','La investigación publicada por la ULPGC sitúa el final de su vida en Las Palmas de Gran Canaria.','paco','palmas','colegio','istmo');
hito(2022,0,'Gáldar recuerda a Lorenza','El acta municipal del 24 de febrero recoge las condolencias y recuerda su trayectoria en la escuela de música.','lorenza','galdar','pleno','galdar','Acta municipal');

