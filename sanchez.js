'use strict';
// Cada vínculo de esta rama tiene una procedencia familiar y otra, si existe,
// documental. Una foto de contexto nunca se utiliza como identificación.
const cronicaLondres='https://www.bienmesabe.org/noticia/2006/junio/los-ingleses-en-canarias-otra-historia-mas';
Object.assign(originales,{
  "ingles5": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/mueelelaaldeaantigua.JPG",
  "ingles8": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/muellelaaldeaantigua.JPG",
  "ingles6": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/1muellesantacatalina19251930.jpg",
  "ingles9": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/comerciograncanaria1910.jpg",
  "ingles10": "https://www.bienmesabe.org/revista_uploads/Image/Paisajes%20y%20Municipios/muellesantacatalina192530.jpg",
  "mercado": "https://commons.wikimedia.org/wiki/File:Cabbages_and_Prima_Donnas-_Life_in_Wartime_Covent_Garden,_London,_England,_1940_D573.jpg",
  "londres": "https://commons.wikimedia.org/wiki/File:Cabbages_and_Prima_Donnas-_Life_in_Wartime_Covent_Garden,_London,_England,_1940_D571.jpg"
});
for (const [k,t,f,nota] of [
  ['ingles8','Los embarques en el muelle de La Aldea','Sin fecha','Barcos, cajas y camiones en la plataforma de carga. El artículo ilustra la historia que el cronista oyó contar a Marcos Sánchez Ojeda.'],
  ['ingles5','Al costado del barco en La Aldea','Sin fecha','La faena vista desde el embarcadero. Los nombres de los trabajadores y el de la empresa no figuran en la publicación.'],
  ['ingles6','Mercancías en Santa Catalina','Hacia 1925–1930','Cajas junto a un vapor en el muelle de Santa Catalina de Las Palmas. La fecha aproximada procede de la referencia del archivo de imagen.'],
  ['ingles9','El transporte de las cajas','Hacia 1910','Camiones cargados en Gran Canaria. La revista ilustra con esta foto el transporte comercial en la isla. No identifica qué empresa llevaba la fruta.'],
  ['ingles10','La carga en el Puerto de La Luz','Hacia 1925–1930','La postal muestra el muelle y las cajas apiladas en Las Palmas. La imagen acompaña la crónica del comercio con Inglaterra.']
]){
  foto(k,t,f,'Francisco Suárez Moreno · BienMeSabe, n.º 108 · fotógrafo sin identificar',nota,'CC BY-NC 4.0');
  Object.assign(archivo.fotos[k],{src:'photos/'+k+'.png',publicacion:cronicaLondres});
}
foto('mercado','Entre las cajas de Covent Garden','1940','Ministry of Information, Photo Division · Imperial War Museums, D 573','Una vendedora y varios compradores entre cajas de frutas y hortalizas. Marcos Sánchez Ojeda recordaba este mercado londinense. La imagen ilustra la actividad de la época. No se ha identificado a Marcos entre los presentes.');
foto('londres','Descarga en el mercado de Londres','1940','Ministry of Information, Photo Division · Imperial War Museums, D 571','Descarga de camiones en el mercado mayorista de Covent Garden. La fecha corresponde a la fotografía. Se desconoce en qué años residió Pepito en Londres.');

Object.assign(archivo.fuentes,{
  seis:['Los seis hermanos Sánchez Ramos','Testimonio familiar','La familia enumera, de mayor a menor, a Mari Lola, Juan, Pedro, Ana María, Gloria y Teresa. Son hijos de Faustina Ramos León y Bibiano Sánchez Ojeda. Los nombres de uso familiar se mantienen tal como se recuerdan.'],
  hermanosS:['Los cuatro hermanos Sánchez Ojeda','Testimonio familiar','La familia identifica a Pedro Sánchez y María Dolores Ojeda como padres de Bibiano. A su hijo mayor lo llamaban don Juan. Marcos, conocido como Pepito, era el menor. La familia también identifica a Pedro y a Vicente. Se desconoce el orden de nacimiento de estos dos hermanos. Queda por cotejar la filiación en las partidas.'],
  pepito:['Pepito Sánchez y los tomates de Londres','Francisco Suárez Moreno · BienMeSabe, n.º 108 · 9 jun 2006','En «Los ingleses en Canarias, otra historia más», el cronista identifica a Marcos Sánchez Ojeda, cuenta dónde charlaban y recuerda su trabajo en Londres para la empresa familiar del tomate.',cronicaLondres],
  westIndia:['El origen de Canary Wharf','London Museum · West India Docks','El apartado sobre el siglo XX explica que en 1936 se construyó un almacén para las frutas y hortalizas de Canarias. Las fotografías del puerto son de contexto.','https://www.londonmuseum.org.uk/collections/london-stories/west-india-docks/'],
  mercadoIWM:['El mercado mayorista de Covent Garden','Imperial War Museums · D 573, 1940','Compradores y una vendedora junto a las cajas. Es una de las imágenes de la serie sobre el mercado londinense en 1940.',originales.mercado],
  camionesIWM:['Descarga en Covent Garden','Imperial War Museums · D 571, 1940','La segunda escena del mismo fondo muestra los camiones y los puestos de carga en el interior del mercado.',originales.londres],
  muelle34:['El puerto de La Aldea hacia 1934–1935','Francisco Suárez Moreno · La Costa Noroeste de Gran Canaria, 2016 · pág. 43','La imagen del embarque permite distinguir los barcos y las camionetas. Otra vista del puerto, procedente de la colección de Francisco Hernández, aparece en la cubierta.','https://bienmesabe.org/uploads/publicaciones/Libro_La_Costa_Noroeste/libro.pdf#page=43'],
  zafra34:['La zafra tomatera de 1934–1935','Gobierno de Canarias · Plan General de La Aldea','Fotografía del puerto durante la campaña de exportación. La página lleva el pie sobre la zafra tomatera. Se desconoce a qué casas comerciales pertenecían las cajas.','https://www.gobiernodecanarias.org/planificacionterritorial/descargas/Vice_Politica_Territorial/SJAP_Urb_ORI/PGOS/00Transparencia/PGOS_Aldea/3_ISA/ISA_PGOS_LaAldea.pdf#page=214'],
  manantiales:['El estanque y el almacén de Los Manantiales','Gobierno de Canarias · Memoria de información ambiental de La Aldea','El inventario local recoge un estanque y almacén de los Sánchez en Los Manantiales. El documento no da nombres ni identifica la actividad de la familia.','https://www.gobiernodecanarias.org/planificacionterritorial/descargas/Vice_Politica_Territorial/SJAP_Urb_ORI/PGOS/PGOS_Aldea/01/ambiental.pdf#page=183'],
  patrimonio4405:['El número 4405 del inventario','Cabildo de Gran Canaria · PTE-32, 2014','La tabla de elementos etnográficos incluye en La Aldea el conjunto denominado «Estanque y almacén de los Sánchez». El número permite buscar la ficha original. La coincidencia del apellido no identifica al propietario.','https://planesterritoriales.idegrancanaria.es/PlanesCabGC/PTE-32_2014-05-15_%282014-05-13_RSIP-0316%29_TR2014_SUB-APPROV_IND/PDF/DOCUMENTO_TECNICO/01_MEM_INFOR/01_MEM_INFO_PTE-32_TR2014.pdf#page=272'],
  aulaMixta:['La escuela mixta de Los Espinos','Francisco Suárez Moreno · Memoria Digital de Canarias · pág. 35','En la imagen de hacia 1930 aparece la clase de Concha Romero, anterior al desdoblamiento que llevó a Bibiano a la unitaria de niños.',colegioAldea+'#page=32'],
  melita:['Los Espinos y la maestra Melita','Francisco Suárez Moreno · Memoria Digital de Canarias · pp. 49 y 51','El historiador nombra juntos a los maestros Bibiano Sánchez Ojeda y María del Carmen Castillo Jiménez. En la página 51 se reproduce una fotografía de la escuela de niñas hacia 1959–1960.',colegioAldea+'#page=48'],
  colegas:['Don Juan y sus compañeros de magisterio','José Miguel Perera · BienMeSabe, n.º 434 · 7 sep 2012','En la presentación de una biografía de Cecilio Segura, el autor identifica por nombre y apodo a su compañero Bibiano Sánchez Ojeda y también cita a Josefa Sosa.','https://www.bienmesabe.org/noticia/2012/septiembre/el-rescate-de-cecilio-segura-alcalde-y-maestro-represaliado-en-la-guerra-civil-por-francisco-suarez-moreno'],
  marciega:['El Muelle y el camino de los carros','Francisco Suárez Moreno y Amanhuy Suárez Pérez · 2024 · pp. 44–46','La guía de La Marciega explica cómo se comunicaba el pueblo con el embarcadero y fecha en 1909 el ensanche del camino para carros.','https://www.bienmesabe.org/uploads/publicaciones/GUIA-PATRIMONIO-LA-MARCIEGA-A-LA-MAR-20-6754a8cfe865a.pdf#page=46'],
  alambique:['El Alambique de El Charco','Guía del patrimonio de La Aldea · 2024 · pág. 42','El edificio y la historia de la fábrica de caña que aparece en el recuerdo del alumno de Los Espinos. La industria estuvo activa entre 1936 y 1960.','https://www.bienmesabe.org/uploads/publicaciones/GUIA-PATRIMONIO-LA-MARCIEGA-A-LA-MAR-20-6754a8cfe865a.pdf#page=42']
});
archivo.lugares.londres=['Londres',-.1276,51.5072];
const familiaJuan=archivo.familias.ojeda;
familiaJuan.hijos.push('vicente','marcos');
familiaJuan.fuente='hermanosS';
persona('marcos','Marcos','Sánchez Ojeda','m',3,'Pepito Sánchez','londres',
  'En La Aldea lo conocían como Pepito Sánchez. Vivió en Londres para atender el negocio de tomates de su familia. Ya de vuelta en las tertulias de la Disa, le contó al cronista Francisco Suárez Moreno cómo se movía la fruta canaria entre los muelles y el mercado de Covent Garden. Era el menor de los hermanos de don Juan y se casó con Carmela, de La Isleta.',
  'mercado ingles8 londres ingles6 ingles5 ingles10 epoca10','pepito hermanosS westIndia mercadoIWM camionesIWM muelle34 marciega','Pepito Sánchez · Londres · Covent Garden · tomate');
enriquecer('donPedro','ingles8 epoca9 ingles9','hermanosS pepito manantiales patrimonio4405 muelle34',
  'Pedro Sánchez se casó con María Dolores Ojeda. La familia los recuerda como padres de Bibiano, Vicente, Pedro y Marcos. Uno de sus nietos, Pedro Alfonso Sánchez Ramos, lleva el nombre de su abuelo y de su tío. En el registro de exportadores de 1938 se lee Pedro Sánchez Ojeda, el nombre del hijo. El cronista también menciona un almacén de Pedro Sánchez en los años treinta. Con un solo apellido es difícil saber si era del padre o del hijo. En la historia de El Charco aparece otro nombre, Pedro Sánchez Rodríguez. El cronista lo menciona al contar la muerte de Antonio, hermano de Bibiano, sin precisar quién era su padre.');
enriquecer('doloresO','epoca11 ingles5','hermanosS pepito marciega',
  'Madre de Bibiano, Pedro, Vicente y Marcos. Cuando detuvieron a su hijo mayor, fue a interceder por él, según recuerda la familia. Su nieta Ana María conserva un recuerdo de la casa de La Aldea. María Dolores era muy limpia y las sábanas olían a romero. Abuela y nieta también vivieron juntas dos años en La Isleta.');
enriquecer('pedroO','epoca10 ingles8 ingles5 ingles9','hermanosS pepito muelle34 zafra34 manantiales patrimonio4405 marciega',
  'Hermano de Bibiano, Vicente y Marcos. La familia lo sitúa en los comienzos de la exportación familiar de tomates. Su padre también se llamaba Pedro Sánchez. El cronista menciona un almacén con ese nombre y, en otro relato, recoge el trabajo de Marcos en Londres. El titular del almacén sigue por identificar.');
enriquecer('bibiano','epoca11 ingles8','hermanosS seis pepito aulaMixta melita colegas alambique muelle34 marciega manantiales patrimonio4405',
  'Papá Juan en casa y don Juan en La Aldea. Bibiano nació el 1 de diciembre de 1909. Era el mayor de los hijos de Pedro Sánchez y María Dolores Ojeda. Fue el primer maestro titular de la unitaria de niños de Los Espinos y regresó al aula tras la suspensión de empleo y sueldo. Su hija Ana María recuerda que iba al almacén a gestionar los tomates y que pasaba muchos días en casa de su madre. Con Faustina Ramos León tuvo seis hijos.');
enriquecer('faustina','balcon','seis',
  'Mamá Faustina, como la recuerdan en casa, nació en La Aldea. Era hija de María Magdalena, sastre, y de Francisco, maestro. Se casó con Bibiano Sánchez Ojeda. Sus seis hijos fueron Mari Lola, Juan, Pedro, Ana María, Gloria y Teresa. El año 1912 figura en el árbol colaborativo y falta cotejarlo con su partida.');
archivo.personas.faustina.alias='Mamá Faustina';
archivo.personas.bibiano.alias+=' · Papá Juan';
const seisHermanos=[
  ['marilola','Mari Lola','f','La mayor de los seis. En casa la recuerdan como Mari Lola. Después de ella nacieron Juan y Pedro. Por parte de su madre era nieta de María Magdalena León Llarena, la sastre de la familia, y de Francisco Ramos Díaz, maestro.','epoca11 ingles8 pueblo','Mari Lola · Marilola'],
  ['juanS','Juan','m','El segundo de los seis hermanos y el mayor de los dos varones. En esta familia hay dos Juan muy cercanos. Juan Sánchez Ramos es el hijo. Su padre, a quien todos llamaban don Juan, figura en los documentos del magisterio como Bibiano Sánchez Ojeda.','pueblo epoca11 plaza','Juan Sánchez hijo'],
  ['pedroS','Pedro','m','Era el tercero de los seis hermanos, entre Juan y Ana María. La familia recuerda que su tío Pedro Sánchez Ojeda se dedicó a la exportación de tomates.','ingles8 epoca10 epoca9','Pedro Sánchez hijo'],
  ['anaMari','Ana María','f','En casa la llaman Ana Mari. Es la cuarta de los seis hermanos. De su abuela paterna, María Dolores, recuerda el olor a romero de las sábanas en la casa de La Aldea. Vivieron juntas dos años en La Isleta. También recuerda las cosas que traía de Londres su tía Carmela, la mujer de Pepito.','barrio epoca11 balcon isleta','Ana Mari · Ana Mari Sánchez · Anamari'],
  ['gloriaS','Gloria','f','Gloria ocupa el quinto lugar entre los seis hermanos, entre Ana María y Teresa. Entre sus tíos paternos estaban Pedro y Marcos. A este último lo conocían por Pepito Sánchez y se ocupó en Londres de la venta de tomates de la familia.','charca pueblo mercado','Gloria Sánchez'],
  ['teresaS','Teresa','f','La menor de los seis. Sus hermanas mayores son Mari Lola, Ana María y Gloria. Juan y Pedro son sus dos hermanos. Su padre, don Juan, y su tío materno Paco Ramos, los dos maestros de la familia que aparecen juntos en la foto del magisterio, enseñaron en Los Espinos y El Barrio.','banquillos epoca11 charca','Teresa Sánchez']
];
archivo.familias.sanchez.hijos=seisHermanos.map(a=>a[0]);
archivo.familias.sanchez.fuente='seis';
seisHermanos.forEach(([id,nombre,genero,bio,fotos,alias],i)=>{
  const claves=['oficios','alumno','empaquetado','marinita','pepito','doc49'];
  persona(id,nombre,'Sánchez Ramos',genero,4,(i+1)+(genero==='m'?'.º':'.ª')+' de seis','',bio,fotos,'seis familiaS hermanosS '+claves[i],alias);
  archivo.personas[id].contexto='Las imágenes muestran lugares y escenas relacionados con su familia.';
});


originales.isleta='https://commons.wikimedia.org/wiki/File:Mirando_hacia_La_Isleta_-_panoramio.jpg';
originales.barrio='https://commons.wikimedia.org/wiki/File:Residential_by_Calle_del_Coronel_Rocha_in_La_Isleta,_Las_Palmas_de_Gran_Canaria,_Gran_Canaria,_2023_May.jpg';
foto('isleta','Mirando hacia La Isleta','Publicada en 2012','Toni Teror · Panoramio','Vista a distancia hacia la península de La Isleta. El barrio une los recuerdos de Ana María, de su abuela María Dolores y de Carmela.','CC BY 3.0','Del lugar');
foto('barrio','Una esquina de La Isleta','8 may 2023','Simo Räsänen · Wikimedia Commons','Viviendas junto a la calle Coronel Rocha, en el barrio de Carmela. Es una vista actual del barrio. La casa de la familia no aparece en esta imagen.','CC BY-SA 4.0','Del lugar');
Object.assign(archivo.fuentes,{
  vozJuan:['Cuando detuvieron a don Juan','Testimonio familiar','La familia relata la detención, lo ocurrido en Gáldar, la intervención de María Dolores y las consecuencias de la represión para el trabajo de Bibiano en la exportación. Estos recuerdos no están fechados.'],
  casaAldea:['Una casa que olía a romero','Recuerdo de Ana María Sánchez Ramos','Ana María sitúa en La Aldea la casa de su abuela María Dolores, las estancias de su padre cuando iba al almacén de tomates y el olor de la ropa de cama.'],
  vozCarmela:['Carmela y la familia de La Isleta','Memoria familiar','Carmela, esposa de Pepito, era de La Isleta. Su padre se dedicaba al cambullón. La familia recuerda la casa que se hizo en el barrio y los artículos que traía Carmela de Londres.'],
  dosAnos:['Dos años con su abuela','Recuerdo de Ana María Sánchez Ramos','En La Isleta, Ana María vivió dos años con su abuela paterna, María Dolores Ojeda. Pasó también una temporada en la casa del padre de Carmela. Se desconoce la duración de esa estancia.'],
  cambu:['Cambulloneros en el Puerto de La Luz','Caridad Rodríguez Pérez-Galdós · FEDAC · BienMeSabe, n.º 314 · 22 may 2010','Una fotografía histórica y una explicación del intercambio de mercancías con los barcos que llegaban al puerto. Sirve para conocer el oficio. Se desconoce quiénes aparecen en la imagen.','https://www.bienmesabe.org/noticia/2010/mayo/aclaraciones-a-la-palabra-cambullon-y-la-pesca-en-el-cloquido']
});
archivo.fuentes.familiaS[2]=archivo.fuentes.familiaS[2].replace('al hermano de don Juan','a los hermanos de don Juan');
persona('vicente','Vicente','Sánchez Ojeda','m',3,'Hermano de Juan','',
  'La familia recuerda a Vicente entre los hijos de Pedro Sánchez y María Dolores Ojeda. Era menor que don Juan y mayor que Pepito. Aún falta averiguar si nació antes o después de Pedro. De su vida en particular queda por documentar su oficio.',
  'epoca11 pueblo plaza','hermanosS');
persona('carmela','Carmela','','f',3,'De La Isleta','palmas',
  'Carmela era de La Isleta y estaba casada con Marcos Sánchez Ojeda, Pepito. Su padre era cambullonero. Ana María la recuerda como una mujer muy lista y aún sabe enumerar lo que traía de Londres. Entre sus cosas venían sábanas, ropa y vajilla. Falta documentar sus apellidos.',
  'barrio mercado ingles10 isleta londres','vozCarmela dosAnos pepito cambu mercadoIWM','La Isleta · Londres');
persona('padreC','Padre de','Carmela','m',2,'Cambullonero','palmas',
  'Del padre de Carmela conocemos el oficio y el barrio. Se dedicaba al cambullón y se hizo una casa en La Isleta. Allí vivió Ana María Sánchez Ramos una temporada. Aún falta recuperar su nombre.',
  'ingles10 barrio ingles6 isleta','vozCarmela dosAnos cambu','Cambullón · cambuyonero · La Isleta');
archivo.filiaciones.push(['padreC','carmela','vozCarmela']);
archivo.familias.carmela={titulo:'Pepito y Carmela',padres:['marcos','carmela'],hijos:[],fuente:'vozCarmela'};
enriquecer('marcos','mercado ingles8 barrio','vozCarmela');
enriquecer('bibiano','epoca11 ingles8','vozJuan casaAldea');
enriquecer('doloresO','epoca11 barrio isleta','vozJuan casaAldea dosAnos');
enriquecer('anaMari','barrio epoca11','vozCarmela casaAldea dosAnos');
enriquecer('faustina','balcon','casaAldea');
enriquecer('pedroO','epoca10','vozJuan');
const inicioS=archivo.historias.length;
relato('romero','Las sábanas olían a romero','La Aldea · memoria de Ana María','epoca11 epoca10','anaMari doloresO bibiano faustina','casaAldea dosAnos columnasVoz seis hermanosS empaquetado',[
  'Si le preguntan a Ana María por la casa de su abuela en La Aldea, recuerda lo limpia que era María Dolores. Hay un detalle que le ha quedado grabado. Las sábanas olían a romero.',
  'Cuando Ana María estaba en La Aldea, su madre, Faustina, vivía en casa de la abuela. Su padre, don Juan, iba al almacén a gestionar los tomates y pasaba muchos días en casa de su madre, María Dolores Ojeda.',
  'A don Juan le gustaba la tranquilidad de aquella casa. En casa de Faustina quedó el recuerdo de otra costumbre suya. Dejaba las camisas en el baño para que el vapor les quitara las arrugas.',
  'Abuela y nieta compartieron también dos años en La Isleta, en Las Palmas de Gran Canaria. Ana María distingue bien los dos lugares. El recuerdo de las sábanas es de la casa de La Aldea.'
], 'Las fotografías muestran la plaza de La Aldea y un almacén de empaquetado. Quedan por identificar en fotografías la casa de María Dolores y el almacén al que iba don Juan.');
relato('pepito','Pepito y los tomates de Londres','La Aldea y Londres · relato publicado en 2006','mercado ingles8','marcos carmela bibiano pedroO vicente','pepito hermanosS vozCarmela westIndia mercadoIWM camionesIWM muelle34 marciega',[
  'En las tertulias de la Disa, a resguardo del alisio, Pepito Sánchez le contaba a Francisco Suárez Moreno cómo era la vida en Londres. Había vivido allí para atender los mercados del tomate de su familia.',
  'El cronista dejó escrito su nombre completo, Marcos Sánchez Ojeda. En la familia lo sitúan como el menor de los hermanos de papá Juan. Su mujer, Carmela, era de La Isleta.',
  'Pepito recordaba el movimiento de los tomates canarios al llegar al Támesis y el viaje de buena parte de la mercancía hasta Covent Garden. En una fotografía de 1940, una vendedora y varios compradores aparecen entre las cajas de aquel mercado.',
  'En la otra punta del recorrido queda un nombre en el mapa de Londres. El London Museum explica que en 1936 se levantó en los West India Docks un almacén para las frutas y hortalizas de Canarias. De ahí viene el nombre de Canary Wharf.'
], '1936 corresponde al almacén londinense y 1940 a las fotografías. La crónica se publicó el 9 de junio de 2006. La estancia de Marcos sigue sin fecha.');
relato('carmela','Lo que Carmela traía de Londres','La Isleta · recuerdos de familia','barrio ingles10','carmela marcos padreC anaMari doloresO','vozCarmela dosAnos cambu pepito mercadoIWM',[
  'Sábanas, ropa y vajilla. Son las tres cosas que Ana María recuerda que traía de Londres la mujer de su tío Pepito. De Carmela cuenta además que era de La Isleta y que era muy lista.',
  'El padre de Carmela era cambullonero. En el Puerto de La Luz el trabajo consistía en comprar, vender y a menudo trocar mercancías con los barcos que hacían escala. Una fotografía de la colección de la FEDAC muestra el encuentro de las barcas con un buque.',
  'El padre de Carmela se hizo una casa en La Isleta. Ana María pasó allí una temporada. En el mismo barrio vivió dos años con su abuela María Dolores, la madre de don Juan.'
], 'La fotografía de la calle es una vista del barrio en 2023. La familia distingue el oficio del padre de las cosas que traía su hija. Se desconoce por qué vía las consiguió Carmela.');
relato('dolores','María Dolores intercede por su hijo','La Aldea y Gáldar · memoria familiar y documentos','epoca11 galdar','doloresO bibiano pedroO marcos','vozJuan casaAldea expediente40 espinos depura hermanosS pepito',[
  'Cuando detuvieron a Bibiano, el mayor de sus hijos, María Dolores Ojeda fue a interceder por él. Así se recuerda en la familia el papel de la madre de don Juan.',
  'Según ese mismo testimonio, don Juan sufrió torturas en Gáldar. La familia explica que las represalias lo obligaron a quedar en segundo plano en el negocio de exportación. Su hija aún lo recuerda yendo al almacén a gestionar los tomates.',
  'El 20 de agosto de 1940 el BOE publicó un anuncio del Juzgado de Responsabilidades Políticas de Las Palmas con el nombre de Bibiano Sánchez Ojeda. La historia de la escuela de Los Espinos recoge además su suspensión de empleo y sueldo y su regreso a la enseñanza.',
  'Los hermanos ocupan lugares distintos en los recuerdos. A Pedro se le vincula con los primeros pasos de la exportación. De Marcos, el menor, se conserva el testimonio que recogió el cronista sobre el trabajo en Londres.'
], 'El anuncio judicial acredita la apertura de un expediente. Ni ese anuncio ni el estudio escolar permiten fechar la detención, documentar lo ocurrido en Gáldar o precisar la intervención de María Dolores.');
relato('seis','Los seis hijos de Faustina y don Juan','La Aldea · dos generaciones','pueblo barrio','marilola juanS pedroS anaMari gloriaS teresaS faustina bibiano','seis hermanosS casaAldea dosAnos oficios',[
  'Mari Lola era la mayor. Después nacieron Juan, Pedro, Ana María, Gloria y Teresa. Así ordena la familia a los seis hijos de Faustina Ramos León y Bibiano Sánchez Ojeda.',
  'En la casa se repetían los nombres. Juan tenía un padre al que todos llamaban don Juan, aunque en los documentos de la escuela figure como Bibiano. Pedro compartía nombre con su abuelo y con uno de sus tíos.',
  'Por la rama de Faustina, María Magdalena era sastre y Francisco Ramos Díaz, maestro. Por la de don Juan, sus abuelos eran Pedro Sánchez y María Dolores Ojeda.'
], 'Los nombres familiares y el orden de nacimiento proceden del testimonio de la familia.');
relato('muelle','Del camino de carros al muelle','La Aldea · campaña de 1934 a 1935','ingles8 ingles5','pedroO marcos bibiano donPedro','marciega muelle34 zafra34 pepito hermanosS',[
  'Para que las cajas de tomates llegaran a los barcos había que llevarlas desde el pueblo hasta el muelle. En 1909 se ensanchó el camino de La Aldea para que pudieran pasar los carros.',
  'En una fotografía de la campaña de 1934 a 1935 se distinguen en el puerto dos camionetas y un automóvil. En el agua se ven tres vapores y dos veleros. En tierra esperan las cajas.',
  'La familia sitúa a Pedro Sánchez Ojeda en los comienzos de la exportación y a su hermano Marcos en el mercado londinense. Las imágenes del embarcadero ayudan a entender el trabajo que quedaba entre el almacén y el barco.'
], 'La imagen fechada se consulta en la página 43 de La Costa Noroeste de Gran Canaria. Las dos imágenes reproducidas aquí pertenecen a la crónica de 2006 y carecen de fecha y de nombres de empresas.');
archivo.historias.unshift(...archivo.historias.splice(inicioS));
const historiaDe=id=>archivo.historias.find(r=>r.id===id);
historiaDe('almacen').fuentes.push('manantiales','patrimonio4405','pepito');
historiaDe('almacen').parrafos.push('En Los Manantiales hay otra pista. Un inventario recoge un «Estanque y almacén de los Sánchez». En el plan territorial del Cabildo figura con el número 4405. Falta una escritura o una ficha con los nombres de sus titulares para saber si perteneció a esta familia, o si alguna vez se empaquetaron tomates allí.');
historiaDe('maestros').fuentes.push('aulaMixta','melita','colegas');
historiaDe('maestros').parrafos.push('En Los Espinos, Suárez Moreno recuerda junto a Bibiano a María del Carmen Castillo Jiménez, Melita, la maestra de niñas. En la página 51 reproduce una foto de aquella escuela hacia 1959 o 1960, cuando don Juan ya había cambiado de destino.');
historiaDe('excursion').fuentes.push('alambique');
archivo.documentos.unshift(...[
 ['pepito','voz','9 jun 2006 · tertulias en la Disa','Busca «Marcos Sánchez Ojeda». Suárez Moreno cuenta lo que le explicaba el propio Pepito sobre Londres y Covent Garden.','marcos','pepito'],
 ['cambu','foto','Puerto de La Luz · archivo FEDAC','En la imagen de Caridad Rodríguez Pérez-Galdós se aprecia cómo trabajaban los cambulloneros al costado de un barco.','padreC carmela','carmela'],
 ['muelle34','foto','Pág. 43 · campaña de 1934–1935','Cuenta los barcos y las camionetas en la foto del muelle de La Aldea.','pedroO bibiano marcos','muelle'],
 ['aulaMixta','foto','Pág. 35 · antes de la unitaria','La clase de Concha Romero hacia 1930, antes de que don Juan se hiciera cargo de los niños.','bibiano','maestros'],
 ['melita','foto','Págs. 49 y 51 · Los Espinos','En la página 49 figuran los dos maestros. Dos páginas después aparece la escuela de niñas hacia 1959–1960.','bibiano','maestros'],
 ['colegas','voz','2012 · Cecilio Segura','José Miguel Perera recoge el nombre familiar de don Juan en un texto dedicado a otro maestro.','bibiano','maestros'],
 ['mercadoIWM','foto','Londres · D 573','El mercado que recordaba Marcos en una imagen de 1940.','marcos','pepito'],
 ['camionesIWM','foto','Londres · D 571','Descarga de mercancías en Covent Garden, 1940.','marcos','pepito'],
 ['westIndia','registro','West India Docks · Londres','El London Museum explica el origen de Canary Wharf en el comercio de frutas y hortalizas de Canarias.','marcos','pepito'],
 ['marciega','registro','Págs. 44 a 46 · La Marciega','El camino desde el pueblo y la historia del embarcadero de La Aldea.','pedroO bibiano','muelle'],
 ['alambique','foto','Pág. 42 · El Charco','La fábrica de caña que aparece en el recuerdo del antiguo alumno de don Juan.','bibiano','excursion'],
 ['zafra34','foto','Zafra de 1934–1935','Vista del puerto en plena campaña tomatera.','pedroO','muelle'],
 ['manantiales','registro','Los Manantiales · inventario','Busca «almacén de los Sánchez». La ubicación es una pista. El inventario no demuestra la propiedad familiar.','donPedro pedroO','almacen'],
 ['patrimonio4405','registro','Elemento 4405 · plan del Cabildo','El número del estanque y almacén permite localizar la ficha patrimonial.','donPedro pedroO','almacen']
].map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia})));
hito(2006,0,'El cronista recuerda a Pepito','El 9 de junio se publicaron las conversaciones de Francisco Suárez Moreno con Marcos Sánchez Ojeda. Se desconoce cuándo vivió Marcos en Londres.','marcos','','pepito','mercado','Testimonio publicado');


