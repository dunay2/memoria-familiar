'use strict';
// Imágenes consultables en su publicación. No se asignan retratos sin identificar.
const libroSimeon='https://mdc.ulpgc.es/files/original/8d92963298f39335719d0d15826b9426de29b23c.pdf';
const libroOrtega='https://dialnet.unirioja.es/descarga/libro/739182.pdf';
const fiestasAldea='https://laaldeasanicolas.es/wp-content/uploads/programa-2025-VERSION-FINAL-R-1.pdf';
const pgoAldea='https://www.gobiernodecanarias.org/planificacionterritorial/descargas/Vice_Politica_Territorial/SJAP_Urb_ORI/PGOS/PGOS_Aldea/01/urbanistica.pdf';
Object.assign(archivo.fuentes,{
  mariNavas:['Mari Lola y Navas','Memoria familiar','Mari Lola, hija mayor de Faustina y de don Juan, estaba casada con Navas. De su marido se ha confirmado el apellido.'],
  ventaCasa:['La venta de la Casa de las Columnas','Testimonio familiar','La familia recuerda que Mari Lola quiso comprar la vivienda. Don Juan se opuso a que ella fuera la compradora y la casa se vendió. El relato no da el nombre del comprador ni fecha la operación.'],
  estudios:['Tres hermanos estudiando en Las Palmas','Memoria familiar','La familia recuerda que Mari Lola, Juan y Pedro Sánchez Ramos se quedaban en el piso de arriba durante sus estudios. En esa etapa se llevaron a María Dolores a Las Palmas. Los años exactos y los centros de enseñanza están pendientes.'],
  etapas:['Los cambios en la empresa familiar','Memoria familiar','La familia recuerda que por entonces tuvieron que empezar a vender el negocio. Falta precisar el año y qué se vendió. El recuerdo no permite fechar la venta de la vivienda.'],
  catalogo4236:['El molino en el inventario del Cabildo','Gran Canaria · PTE-32, elemento 4236','La tabla de elementos etnográficos recoge el molino de Los Majanos con su propio número de inventario.',archivo.fuentes.patrimonio4405[3]],
  columnasVoz:['Las camisas de don Juan y la Casa de las Columnas','Testimonio familiar','Ana María recuerda la costumbre de su padre de aprovechar el vapor del baño, sus largas estancias en casa de María Dolores y la decisión de comprar la Casa de las Columnas. La familia describe una vida austera. La compraventa está pendiente de documentar.'],
  casaFoto:['La Casa de las Columnas en dos fotografías','Francisco Suárez Moreno · El maestro de obras Simeón Rodríguez · figs. 6 y 7','La fotografía de arriba muestra a Simeón en el andamio en 1929. Debajo aparece la fachada años más tarde. En el texto, la casa se identifica también con el nombre de Antonio Rosas.',libroSimeon+'#page=61'],
  casaDetalle:['Un detalle de la fachada','Francisco Suárez Moreno · lámina final','La última imagen del libro vuelve a identificar la vivienda de Antonio Rosas con la Casa de las Columnas. Se consulta en el ejemplar digital de la ULPGC.',libroSimeon+'#page=129'],
  rutaColumnas:['Las fachadas que llegaron de Cuba','Ayuntamiento de La Aldea · Ruta cultural, parada 7','La guía explica el uso de bloques de cemento con relieve y menciona la Casa de las Columnas en el Barranquillo Hondo como ejemplo de la influencia cubana.','https://laaldeasanicolas.es/wp-content/uploads/Ruta-Cultural-1.pdf#page=2'],
  molinoVoz:['La familia que vivió en el molino','Memoria familiar','La familia recuerda que el molino perteneció a Francisco Ramos Díaz, el padre de Faustina y abuelo materno de Ana María. Recuerda que Faustina vivió en el molino y que los Sánchez lo dejaron al Ayuntamiento. Falta estudiar el documento de entrega.'],
  majanos:['Francisco Ramos Díaz y el molino de Los Majanos','El Sistema Ortega · pág. 45, nota 59','El libro atribuye a Francisco Ramos Díaz su construcción en 1905. Remite a García Cabrera, pág. 63, y a Suárez Moreno, págs. 232 y 233. No da los nombres de su esposa ni de sus hijos.',libroOrtega+'#page=45'],
  torreFoto:['Una torre de La Aldea hacia 1950','Francisco Rojas, Fachico · El Sistema Ortega · pág. 46','La fotografía superior ilustra los molinos del municipio. El pie no identifica cuál es. Se conserva como comparación.',libroOrtega+'#page=46'],
  molinoLadera:['El molino de Pedro Sánchez Rodríguez','Francisco Rojas, Fachico · El Sistema Ortega · pág. 339','En La Ladera hubo otro molino. Los hijos de Pedro lo explotaron hasta mediados de los cincuenta y el edificio se derribó en los setenta. La fuente no identifica a este Pedro con el padre de don Juan.',libroOrtega+'#page=339'],
  obraMolinos:['La recuperación de tres molinos','III Jornadas de Patrimonio Industrial Activo · pág. 139','Los autores documentan la recuperación por el Ayuntamiento de Los Majanos, Los Rodríguez y el del lomo de Artejeves. La actuación municipal no acredita por sí sola el régimen de propiedad.','https://www.todopatrimonio.com/pdf/Actas_III_JornadasJVPI.pdf#page=139'],
  sitioMolino:['Los Majanos, en El Cruce','Plan General de La Aldea · apartado 1.6.3.2.5','El inventario de equipamientos culturales distingue este molino del de Los Rodríguez y del de agua de La Ladera.',pgoAldea+'#page=86'],
  fichaMajanos:['El molino y la vivienda del molinero','Turismo La Aldea · Los Majanos','La descripción municipal sitúa el molino en el kilómetro 32 de la GC-200. Identifica a Francisco Ramos Díaz, la planta circular y la vivienda adosada.','https://laaldeasanicolas.es/wp-content/themes/tempo/index.php'],
  rosaVoz:['La Rosa y el almacén','Testimonio familiar','La familia recuerda una finca de Faustina en La Rosa. También habla del almacén de los Sánchez, al que iba don Juan para ocuparse de los tomates. La identificación de las parcelas y la historia de su propiedad quedan por comprobar.'],
  acequiaRosa:['Cómo llegaba el agua a La Rosa','Memoria de información urbanística de La Aldea · acequias','La memoria del Plan General menciona la derivación hacia la acequia de Jerez que llegaba a La Rosa y Mederos. Describe el recorrido del agua, sin identificar fincas familiares.',pgoAldea+'#page=74'],
  arbolSanchez:['El árbol de los Sánchez en Los Espinos','Francisco Suárez Moreno · Artevirgo · 12 ene 2011','El cronista sitúa una alcantarilla entre el árbol de los Sánchez y la casa de Carmita Díaz. Un comentario recuerda la crecida de 1953 en Los Manantiales. Son referencias al paisaje de la época.','https://artevirgo.blogia.com/2011/011201-paisajes-en-el-recuerdo-las-alcantarillas-olvidadas.php'],
  pozo4419:['El pozo, el estanque y la cantonera','Cabildo de Gran Canaria · inventario 4419','El conjunto de los Sánchez en El Barranco es una entrada distinta de la 4405. No se ha comprobado que ambos lugares pertenecieran a la misma familia.',archivo.fuentes.patrimonio4405[3]],
  hijosRios:['José y Estela Ríos Martín','Memoria familiar','Diego confirma su nombre completo, Diego Javier Ríos Sánchez. José y Estela son hermanos. José Ríos Martín y Ana María Sánchez Ramos son los padres de Diego y Daniel. Los parentescos se recogen por testimonio directo.'],
  dobleRios:['Primos hermanos y primos segundos','Parentesco deducido','La relación se obtiene siguiendo dos recorridos. José y Estela son hermanos. Ana María y Alberto son primos hermanos porque sus padres Faustina y Paco eran hermanos. Los hijos de ambas parejas están emparentados por las dos vías.'],
  cuidados:['Una habitación para María Dolores','Testimonio familiar','Cuando se trasladó a María Dolores a Las Palmas, una de las habitaciones quedó para ella. Su nuera Faustina se ocupaba de cuidarla. Los tres hermanos mayores se alojaban en el piso de arriba para estudiar.'],
  consejos:['Lo que don Juan le propuso a Pepito','Memoria familiar','La familia recuerda el apoyo del hermano mayor tras las pérdidas en el negocio. Don Juan propuso a Pepito que montara una gasolinera. Pepito se quedó en casa de su madre en La Aldea y Vicente vivía en Las Palmas.'],
  tertulia:['Al abrigo del alisio, en la Disa','Francisco Suárez Moreno · Artevirgo · 13 mar 2006','El cronista recuerda dónde conversaba con Marcos y la ocupación que tuvo en Londres. Es una versión anterior del mismo relato que publicó en junio en BienMeSabe. No indica quién gestionaba la estación.','https://artevirgo.blogia.com/2006/031303-los-ingleses-en-canarias-otra-historia-mas.php'],
  repostaje:['Repostar junto a Los Machitos','Francisco Suárez Moreno · El maestro de obras Simeón Rodríguez · fig. 15','La camioneta de Pancho Rosales junto al molino de Los Machitos a comienzos de los años treinta. El pie atribuye el punto de repostaje a Juan María Sánchez. Su relación con los Sánchez Ojeda sigue sin determinar.',libroSimeon+'#page=83'],
  familiaRios:['Dos caminos entre los primos','Testimonio familiar','Alberto Ramos Barrionuevo, primo hermano de Ana María Sánchez Ramos, se casó con Estela Ríos Martín. Estela y José Ríos Martín son hermanos. Los cuatro hijos de Estela y Alberto se conocen en la familia como Alberto, Paco, Estelita y Piedad. El orden de nacimiento está pendiente.'],
  oliverVoz:['Alberto y el Oliver','Recuerdo familiar','La familia recuerda que Alberto Ramos Barrionuevo tenía un local llamado Oliver en Las Palmas de Gran Canaria. Quedan por precisar los años de actividad y el nombre comercial que aparecía en la licencia.'],
  cuevasFoto:['El cartel de Las Cuevas en 1965','Mi playa de Las Canteras · 8 mar 2025','El archivo identifica en primer plano el cartel de Las Cuevas en una fotografía de invierno del paseo. La escena no identifica a Vicente.','https://miplayadelascanteras.com/2025/03/08/el-paseo-de-las-canteras-en-una-tarde-de-1965/'],
  terraza52:['El expediente de la terraza de Las Cuevas','Archivo Histórico Provincial de Las Palmas · 1952, expediente 254','El inventario municipal recoge cuatro folios y un plano de una terraza temporal ante el bar Las Cuevas. El enlace abre el inventario. El expediente completo aún no se ha consultado.','https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/ayto_Varios.pdf#page=29'],
  cuevasVoz:['Las salidas de Vicente','Memoria familiar','La familia recuerda que Vicente Sánchez Ojeda frecuentaba en los años sesenta una sala de fiestas llamada Las Cuevas.'],
  salaCuevas:['Las Cuevas, en el paseo de Las Canteras','Mi playa de Las Canteras · 9 dic 2012','Una recopilación de salas de baile de los años sesenta sitúa Las Cuevas en la esquina del paseo con Pedro del Castillo Westerling. No consta una lista de asistentes.','https://miplayadelascanteras.com/2012/12/09/listado-de-discotecas-y-salas-de-fiestas-de-los-anos-60-en-la-zona-de-la-playa-de-las-canteras-y-resto-de-la-ciudad-de-las-palmas-de-gran-canaria/'],
  baile50:['Las salas de baile y los primeros turistas','Canarias Ahora · Los «pinitos» del turismo en Gran Canaria','La crónica distingue Las Cuevas de Costabella y sitúa los dos locales en el ambiente de finales de los cincuenta.','https://www.eldiario.es/canariasahora/premium-en-abierto/pinitos-turismo-gran-canaria_1_3240073.amp.html'],
  araujo:['El saxofón bajo de la Orquesta Araújo','Archivo de Toñín de la Nuez Mateo · Fiestas de La Aldea, 2025 · pág. 12','En la foto de La Sociedad, de los años cuarenta, el número 7 se identifica como Alberto Ramos. El nombre, el instrumento y el pueblo coinciden. Al pie le falta el segundo apellido.',fiestasAldea+'#page=12'],
  solfeo:['La primera maestra de Venturita','Francisco Suárez Moreno · Fiestas de La Aldea, 2025 · págs. 12 y 13','Ana María Barrionuevo enseñó solfeo a Buenaventura Araújo hacia 1928. El texto también trata de la banda del cura León y de La Estudiantina.',fiestasAldea+'#page=13']
});
enriquecer('ramos','epoca11 epoca9','molinoVoz majanos fichaMajanos obraMolinos sitioMolino torreFoto');
archivo.personas.ramos.biografia+=' La familia vincula a Francisco con el molino en el que vivió Faustina. Dos publicaciones atribuyen la construcción del de Los Majanos en 1905 a un Francisco Ramos Díaz. Falta cotejar la identidad en una escritura.';
archivo.personas.ramos.alias+=' · Los Majanos · molino';
enriquecer('faustina','epoca11 balcon','columnasVoz casaFoto casaDetalle rutaColumnas molinoVoz majanos torreFoto rosaVoz acequiaRosa');
archivo.personas.faustina.biografia+=' En su historia aparecen el molino donde vivió, la finca de La Rosa y la Casa de las Columnas.';
enriquecer('bibiano','epoca11 ingles8','columnasVoz casaFoto casaDetalle rutaColumnas rosaVoz acequiaRosa arbolSanchez pozo4419');
enriquecer('anaMari','barrio epoca11','columnasVoz casaFoto molinoVoz familiaRios');
enriquecer('donPedro','ingles8 epoca9','molinoLadera pozo4419');
enriquecer('pedroO','epoca10','rosaVoz arbolSanchez pozo4419');
enriquecer('vicente','pueblo canteras','cuevasVoz cuevasFoto terraza52 salaCuevas baile50',
 'Vicente era hermano de don Juan, de Pedro y de Pepito. La familia recuerda que en los años sesenta iba a Las Cuevas. Los testimonios publicados sobre la vida nocturna de Las Palmas sitúan una sala de ese nombre en el paseo de Las Canteras. Aún se desconoce su oficio y si era mayor o menor que Pedro.');
archivo.personas.vicente.alias='Las Cuevas · Vicente Sánchez';
enriquecer('alberto','vapor pueblo guanarteme','familiaRios oliverVoz araujo solfeo');
archivo.personas.alberto.biografia+=' Se casó con Estela Ríos Martín, hermana de José. En la familia recuerdan el Oliver, el local que tenía en Las Palmas. A su hijo Alberto lo distinguimos aquí por el nombre de sus padres.';
archivo.personas.alberto.alias+=' · Oliver';
enriquecer('ana','habana epoca11','solfeo araujo');
enriquecer('juan',archivo.personas.juan.fotos[0],'solfeo');
persona('estela','Estela','Ríos Martín','f',4,'Rama Ríos','',
  'Estela se casó con el saxofonista Alberto Ramos Barrionuevo. Tuvieron cuatro hijos. Su hermano José es el padre de Diego y Daniel. Los hijos de ambos son primos por las dos ramas.',
  'guanarteme pueblo','familiaRios oliverVoz','Estela Ríos');
persona('hermanoE','José','Ríos Martín','m',4,'Hermano de Estela','',
  'José y su hermana Estela son el punto de unión de los primos por la rama Ríos. José y Ana María Sánchez Ramos son los padres de Diego y Daniel. Su hermana se casó con Alberto Ramos Barrionuevo, primo hermano de Ana María.',
  'paseo barrio','hijosRios familiaRios dobleRios','José Ríos · hermano de Estela');
persona('diego','Diego Javier','Ríos Sánchez','m',5,'Rama Ríos','',
  'Hijo de José Ríos Martín y Ana María Sánchez Ramos. Diego, hermano de Daniel, recoge los recuerdos de su madre. Por ella es nieto de Faustina y don Juan. La hermana de su padre, Estela, es la madre de los cuatro primos que aparecen en las dos ramas.',
  'pueblo barrio','hijosRios dobleRios casaAldea','Diego · rama Ríos Sánchez');
persona('daniel','Daniel','Ríos Sánchez','m',5,'Rama Ríos','',
  'Daniel y su hermano Diego son hijos de José Ríos Martín y de Ana María Sánchez Ramos. Su tía paterna es Estela. Por parte de Ana María, sus abuelos eran don Juan y Faustina. Su bisabuela María Dolores era la abuela de la casa que olía a romero.',
  'pueblo paseo','hijosRios dobleRios casaAldea','Daniel · rama Ríos Sánchez');

const hijosEstela=['albertoH','pacoH','estelita','piedad'];
for(const [id,nombre,sexo,nota] of [
  ['albertoH','Alberto','m','Comparte nombre con su padre, el músico Alberto Ramos Barrionuevo. Sus hermanos son Paco, Estelita y Piedad.'],
  ['pacoH','Paco','m','En la familia lo llaman Paco, como a su abuelo paterno, el maestro que trabajó en La Habana. Es hermano de Alberto, Estelita y Piedad.'],
  ['estelita','Estelita','f','Estelita es el nombre que usa la familia para distinguirla de su madre, Estela. Es hermana de Alberto, Paco y Piedad.'],
  ['piedad','Piedad','f','Hermana de Alberto, Paco y Estelita. Su abuela paterna era Ana María Barrionuevo Roig, profesora de música en La Aldea.']
]){
  persona(id,nombre,'',sexo,5,sexo==='m'?'Hijo de Estela':'Hija de Estela','',nota+' Por parte de Estela y por parte de Alberto está emparentad'+(sexo==='m'?'o':'a')+' con la rama Ríos Sánchez.','pueblo guanarteme','familiaRios testimonio',nombre+' · rama Ramos Ríos');
}
archivo.familias.estela={titulo:'Alberto y Estela',padres:['alberto','estela'],hijos:hijosEstela,fuente:'familiaRios'};
archivo.familias.rios={titulo:'Ríos Sánchez',padres:['anaMari','hermanoE'],hijos:['diego','daniel'],fuente:'hijosRios'};
archivo.hermandad.push(['hermanoE','estela','hijosRios']);
// El mismo par de abuelos enlaza a todos los primos maternos.
for(const [id,nombre,sexo,bio] of [
  ['estrella','Estrella','f','Su sobrino José Antonio menciona a Estrella al empezar la relación de los nueve hermanos nacidos en La Aldea. Los tres mayores de la familia habían nacido en Cuba. El orden de la lista aún no se ha cotejado con las partidas.'],
  ['anita','Anita','f','Así la nombra su sobrino en el relato familiar de 2012. Anita es una de las hijas de Paco y Ana María nacidas en La Aldea. Se conserva el nombre familiar hasta poder documentar cómo se inscribió.'],
  ['angelica','Angélica','f','Hermana de Anita y de Lorenza. Su sobrino la incluye entre los nueve nacidos en La Aldea. Su madre, Ana María Barrionuevo Roig, enseñaba música en el pueblo. Todavía no hay datos que permitan atribuirle a Angélica un instrumento concreto.'],
  ['miguelB','Miguel Ángel','m','El relato que publicó su sobrino José Antonio en 2012 termina con Miguel Ángel al enumerar a los doce hermanos. Nació en La Aldea después del regreso familiar de La Habana. El lugar que ocupa en la enumeración no basta para asegurar que fuera el menor.']
])persona(id,nombre,'Ramos Barrionuevo',sexo,4,'Tras 1928','aldea',bio,'epoca11 valle pueblo','testimonio solfeo');
archivo.familias.barrionuevo.hijos.splice(3,0,'estrella');
archivo.familias.barrionuevo.hijos.push('anita','angelica','miguelB');
for(const a of archivo.familias.rios.hijos)for(const b of hijosEstela)archivo.primos.push([a,b,'dobleRios']);
for(const a of archivo.familias.sanchez.hijos)for(const b of archivo.familias.barrionuevo.hijos){
  archivo.primos.push([a,b,'primosRamos']);
}
archivo.fuentes.primosRamos=['Los hijos de Faustina y de Paco','Parentesco deducido','Faustina y Paco eran hermanos. Los hijos de ambos son primos hermanos. La filiación se recoge en el testimonio de los Sánchez Ramos y en el de los nietos de Paco.'];

persona('navas','Navas','','m',4,'Apellido','',
  'Marido de Mari Lola Sánchez Ramos, la hija mayor de Faustina y don Juan. Su apellido es el dato que la familia conserva por ahora para identificarlo. Quedan por cotejar el nombre y la fecha de la boda.',
  'pueblo guanarteme','mariNavas','Marido de Mari Lola');
archivo.familias.navas={titulo:'Mari Lola y Navas',padres:['marilola','navas'],hijos:[],fuente:'mariNavas'};
enriquecer('ramos','epoca11','catalogo4236');
enriquecer('marilola','epoca11 pueblo','mariNavas ventaCasa casaFoto estudios');
archivo.personas.marilola.biografia='La mayor de los seis. En Las Palmas, Mari Lola, Juan y Pedro se quedaban en el piso de arriba mientras estudiaban. Se casó con Navas. Al venderse la Casa de las Columnas quiso comprarla, según recuerdan en casa.';
for(const id of ['juanS','pedroS']){
  const p=archivo.personas[id];
  enriquecer(id,p.fotos[0]+' guanarteme','estudios');
  p.biografia+=' En su época de estudiante compartió el piso de arriba en Las Palmas con '+(id==='juanS'?'Mari Lola y Pedro.':'Mari Lola y Juan.');
}
enriquecer('doloresO','epoca11','estudios');
enriquecer('bibiano','epoca11','ventaCasa etapas');
enriquecer('faustina','epoca11','ventaCasa');
originales.paseo='https://commons.wikimedia.org/wiki/File:20150209_Strandleben_am_Paseo_des_Las_Canteras.jpg';
foto('paseo','El paseo de Las Canteras','9 feb 2015','Matthias Bethke · Wikimedia Commons','La calle junto a la playa en 2015. Para ver el cartel de Las Cuevas en los años de Vicente, se puede abrir la foto de 1965 desde su ficha.','CC BY-SA 4.0','Del lugar');
enriquecer('vicente','paseo canteras','consejos estudios');
archivo.personas.vicente.biografia+=' En la etapa que recuerda la familia, Vicente vivía en Las Palmas y Pepito se quedó en La Aldea.';
enriquecer('marcos','mercado ingles8 pueblo','consejos tertulia repostaje');
archivo.personas.marcos.biografia+=' Cuando la empresa pasó por dificultades, don Juan le propuso abrir una gasolinera. Pepito se quedó en La Aldea, en casa de su madre.';
enriquecer('anaMari','barrio epoca11','hijosRios dobleRios');
enriquecer('estela','guanarteme paseo','hijosRios dobleRios');
enriquecer('faustina','epoca11 barrio','cuidados');
archivo.personas.faustina.biografia+=' En Las Palmas, Faustina se ocupó de cuidar a su suegra María Dolores.';
enriquecer('doloresO','epoca11 barrio','cuidados consejos');
archivo.personas.doloresO.biografia+=' En Las Palmas contaba con una habitación para ella y con los cuidados de su nuera Faustina.';
enriquecer('bibiano','epoca11 ingles8','consejos tertulia');
historiaDe('regreso').personas.push('estrella','anita','angelica','miguelB');
const nuevasMemorias=archivo.historias.length;
relato('columnas','Las camisas de don Juan y la Casa de las Columnas','Barranquillo Hondo · una casa de 1929','epoca11 pueblo','faustina bibiano marilola anaMari doloresO','columnasVoz ventaCasa casaFoto casaDetalle rutaColumnas casaAldea',[
  'Don Juan tenía su manera de planchar las camisas. Las dejaba en el baño y esperaba que el vapor hiciera su trabajo. Así recuerda la familia la austeridad con la que vivían en casa.',
  'Entre las idas al almacén de tomates y el tiempo que pasaba con su madre, don Juan se quedaba a menudo en casa de María Dolores. A Faustina le pesaban esas ausencias. Según cuenta la familia, fue entonces cuando él decidió comprar la Casa de las Columnas.',
  'Mucho antes de que la casa entrara en estos recuerdos, alguien fotografió a su constructor sobre el andamio. Era 1929. Francisco Suárez Moreno reproduce esa fotografía de Simeón Rodríguez y otra de la fachada en su libro sobre el maestro de obras. La vivienda del Barranquillo Hondo se había construido para Antonio Rosas.',
  'En el relieve de los bloques hay también una historia de Cuba. La ruta cultural del Ayuntamiento explica que Simeón trajo de la isla una máquina para hacerlos. Su hijo Pancho Rosales continuó trabajando con ella.',
  'Años después, cuando la familia puso la casa en venta, Mari Lola quiso comprarla. Don Juan se opuso a que fuera ella quien la comprara. La casa se vendió. El motivo de aquella decisión no se conoce.'
], 'Las figuras 6 y 7 y la lámina final permiten reconocer la casa. El libro explica su construcción. Tanto la compra por don Juan como la venta posterior proceden del relato familiar. Se desconocen las fechas de ambas operaciones.');
relato('molino','Faustina en el molino de viento','El Cruce · La Aldea · 1905','epoca9 pueblo','ramos faustina anaMari donPedro','molinoVoz majanos catalogo4236 torreFoto molinoLadera obraMolinos sitioMolino fichaMajanos',[
  'Ana María recuerda que su madre, Faustina, vivió en el molino. La familia identifica como dueño del molino a su abuelo materno, Francisco Ramos Díaz, el padre de Faustina.',
  'En la página 45 de El Sistema Ortega aparece ese nombre con los dos apellidos. Los autores atribuyen a Francisco Ramos Díaz la construcción del molino de Los Majanos en 1905. La descripción municipal lo sitúa en El Cruce, junto a la carretera, y señala que la casa del molinero estaba adosada a la torre. En el inventario del Cabildo el molino lleva el número 4236.',
  'La memoria familiar dice que los Sánchez dejaron el molino al Ayuntamiento. Las actas de unas jornadas sobre patrimonio industrial confirman que el Ayuntamiento recuperó Los Majanos y otros dos molinos. Falta el documento que precise cómo y cuándo se hizo la entrega.',
  'Hay un segundo molino que podía llevar a confusión. Una foto de Francisco Rojas muestra el de Pedro Sánchez Rodríguez, en La Ladera. Sus hijos lo explotaron hasta mediados de los cincuenta y el molino se derribó en los setenta. No se ha identificado a ese Pedro como el padre de don Juan.'
], 'Los Majanos es la hipótesis mejor apoyada. El nombre del constructor y el lugar coinciden con el relato. Queda por documentar la filiación de Francisco y la transmisión del inmueble. Las vistas del pueblo y los cultivos son de contexto.');
relato('doble','Primos por los dos lados','Ramos, Sánchez y Ríos · cuatro generaciones','pueblo guanarteme','anaMari alberto estela hermanoE diego daniel albertoH pacoH estelita piedad faustina paco ramos magdalena','hijosRios dobleRios familiaRios familiaS seis testimonio registro',[
  'Alberto, Paco, Estelita y Piedad son los cuatro hijos de Estela Ríos Martín y Alberto Ramos Barrionuevo. Hay dos caminos para llegar desde ellos a Diego y Daniel, los hijos de Ana María Sánchez Ramos y José Ríos Martín.',
  'El primero es el más corto. Estela y José Ríos Martín son hermanos. Por ese lado, los hijos de uno y otro son primos hermanos.',
  'El segundo camino pasa por La Aldea. Faustina y Paco Ramos León eran hermanos. Sus hijos Ana María Sánchez Ramos y Alberto Ramos Barrionuevo son primos hermanos. Una generación más abajo, los hijos de ambos son primos segundos.',
  'Por eso los mismos cuatro nombres aparecen en las dos historias. La rama paterna comparte abuelos y la materna comparte bisabuelos, Francisco Ramos Díaz y María Magdalena León Llarena.'
], 'Los cuatro hijos se presentan por sus nombres familiares. El orden de las fichas no indica edad.');
relato('cuevas','Vicente y las noches de Las Cuevas','Las Palmas · años sesenta','paseo canteras','vicente bibiano marcos pedroO','cuevasVoz cuevasFoto terraza52 salaCuevas baile50 hermanosS',[
  'A Vicente, uno de los hermanos de papá Juan, la familia lo recuerda yendo a una sala de fiestas en los años sesenta. El nombre que ha quedado en casa es Las Cuevas.',
  'Una recopilación de los locales de entonces sitúa una sala llamada Las Cuevas en el paseo de Las Canteras, en la esquina con Pedro del Castillo Westerling. El recuerdo de otro autor la sitúa entre los lugares de baile de finales de los cincuenta.',
  'En 1952 ya se había tramitado un expediente para instalar una terraza temporal ante el bar Las Cuevas. Años después, una fotografía del paseo en el invierno de 1965 deja ver el rótulo del local en primer plano.',
  'A poca distancia había otros locales. Costabella, por ejemplo, estaba en el Club Victoria. La distinción ayuda a reconocer el lugar si aparece alguna fotografía familiar.'
], 'La asistencia de Vicente procede del relato familiar. La ubicación de la sala de la capital es una pista. Aún falta confirmar que fuera la que él frecuentaba.');
relato('alberto','El número siete y el saxofón bajo','La Aldea y Las Palmas · música de familia','vapor epoca11','alberto estela ana juan hector maruca','araujo solfeo mejias furel familiaRios oliverVoz',[
  'Al pie de una fotografía tomada en La Sociedad en los años cuarenta, el número siete corresponde a un músico llamado Alberto Ramos. Toca el saxofón bajo. El pie de la foto no da su segundo apellido.',
  'Hay una razón para detenerse en esa imagen de la Orquesta Araújo. Su pianista, Buenaventura Araújo, había empezado a estudiar solfeo hacia 1928 con Ana María Barrionuevo Roig, madre de Alberto Ramos Barrionuevo. Años antes, el cura León había impulsado la primera banda del pueblo.',
  'En la historia de otra orquesta, la Mejías, Juan Dávila-García sí da los dos apellidos de Alberto y lo identifica como saxofonista. En la lista de la Mejías también figuran Ventura Araújo y Antonio Sosa, otros dos nombres de la foto. Otro documento, el registro de 1958, recoge su autoría del tango Furel, fechado en Madrid en 1954.',
  'El recuerdo familiar lo sitúa también en Las Palmas, donde tenía un local al que llamaban el Oliver. Con Estela Ríos Martín tuvo cuatro hijos, Alberto, Paco, Estelita y Piedad.'
], 'La foto del número siete se consulta en el programa de 2025. Falta confirmar si es el mismo Alberto. El nombre del local procede del testimonio familiar.');
relato('rosa','La Rosa y el agua de Jerez','La Aldea · tierras y riego','epoca9 parral','faustina bibiano pedroO','rosaVoz acequiaRosa manantiales patrimonio4405 arbolSanchez pozo4419 casaAldea',[
  'Cuando en casa se habla de los tomates, salen dos nombres. Uno es el almacén de los Sánchez, al que iba don Juan. El otro es La Rosa, donde la familia recuerda que Faustina tenía una finca.',
  'La memoria urbanística de La Aldea permite seguir el recorrido del agua. Desde La Ladera, un ramal de la acequia de Jerez llevaba el agua hacia La Rosa y Mederos.',
  'En los inventarios aparecen por separado un estanque y almacén de los Sánchez en Los Manantiales y un pozo con estanque y cantonera en El Barranco. La cantonera servía para repartir el agua.',
  'En un relato sobre las lluvias, el cronista usa también el árbol de los Sánchez como referencia para orientarse en Los Espinos. Las coincidencias de apellido ayudan a buscar, pero no permiten atribuir estos lugares a una familia concreta.'
], 'La finca de La Rosa, el almacén, el pozo y el árbol son cuatro referencias distintas. No se han asignado linderos ni se ha deducido la titularidad actual de ninguna propiedad.');
relato('piso','El piso de arriba','Las Palmas · memoria de los hermanos','barrio isleta','faustina doloresO marilola juanS pedroS anaMari vicente marcos navas','cuidados estudios dosAnos seis mariNavas consejos',[
  'En la memoria de la familia, el piso de arriba era el de los estudiantes. Allí se quedaban los tres hijos mayores de don Juan y Faustina, Mari Lola, Juan y Pedro.',
  'Cuando llevaron a María Dolores a Las Palmas, una de las habitaciones quedó para ella. La cuidaba su nuera Faustina Ramos León, la madre de los tres estudiantes. Ana María, la cuarta de los hermanos, recuerda los dos años que compartió con su abuela en La Isleta.',
  'Los hermanos de don Juan vivían por entonces en lugares distintos. Vicente estaba en Las Palmas. Pepito se quedó en La Aldea, en casa de su madre.',
  'Los recuerdos de los estudios y los de la vida de casada de Mari Lola sirven para separar distintas etapas. Su marido se apellidaba Navas. Falta fechar el matrimonio y ordenar las estancias de cada uno de los hermanos.'
], 'Las fotos sitúan La Isleta, uno de los barrios de este relato. No representan la casa ni el piso de los estudiantes.');
relato('disa','El consejo de don Juan a Pepito','La Aldea · los hermanos Sánchez Ojeda','pueblo ingles8','bibiano marcos vicente doloresO','consejos tertulia pepito etapas repostaje titulo42',[
  'El mayor de los hermanos era maestro. La familia recuerda que, por haber podido estudiar una carrera, don Juan se sentía especialmente responsable de los demás. Cuando el negocio sufrió pérdidas, le propuso a Pepito, el menor, que fuera a La Aldea y montara una gasolinera.',
  'En casa distinguen los destinos de los hermanos. Vicente vivía en Las Palmas. Pepito se quedó en La Aldea, en casa de María Dolores.',
  'En marzo de 2006 Francisco Suárez Moreno contó en Artevirgo que las tertulias con Pepito tenían lugar en la Disa. En junio publicó aquel relato en BienMeSabe. El lugar de las conversaciones encaja con la memoria familiar. Aún falta una licencia o un contrato que permita saber si Pepito regentó la estación.',
  'También existe una foto de un punto de repostaje en Los Espinos, junto a Los Machitos, a principios de los años treinta. Su pie menciona a Juan María Sánchez. Es una referencia anterior y no se ha probado relación entre los dos negocios.'
], 'El cronista escribió las dos versiones de la tertulia. Constituyen un único testimonio. La iniciativa de la gasolinera se conoce por la familia.');
relato('doce','Los tres de La Habana y los nueve de La Aldea','Cuba y Gran Canaria · testimonio de 2012','luz epoca11','ana paco cronista '+archivo.familias.barrionuevo.hijos.join(' '),'testimonio solfeo',[
  'José Antonio Ramos dejó una lista que permite reunir en una misma rama a los doce hijos de Paco Ramos León y Ana María Barrionuevo Roig. La publicó en 2012 al contar la historia de su padre, Héctor Cubaldo.',
  'Bebito, José Antonio y Maruca nacieron en Cuba. En 1928 llegaron a La Aldea con sus padres. Allí nacieron Estrella, Alberto, Juan, Nicolás, Elena, Lorenza, Anita, Angélica y Miguel Ángel.',
  'Los seis hijos de Faustina, la hermana de Paco, son primos hermanos de esos doce hermanos. Por uno de ellos, Alberto, la familia volvió a emparentar con los Ríos.'
], 'El orden sigue la relación escrita por José Antonio. Los apodos y las fechas quedan sujetos a contraste con las actas de nacimiento.');
historiaDe('almacen').fuentes.push('etapas');
historiaDe('almacen').parrafos.push('La familia recuerda que, en la etapa en que algunos de los hermanos vivían ya en Las Palmas, tuvieron que empezar a vender el negocio. No se conoce aún la fecha de esas operaciones ni qué parte de la empresa comprendían.');
archivo.historias.unshift(...archivo.historias.splice(nuevasMemorias));
archivo.documentos.unshift(...[
 ['casaFoto','foto','Figuras 6 y 7 · Casa de las Columnas','Arriba se ve al maestro de obras en 1929. Debajo, la fachada años después. El libro llama al edificio casa de Antonio Rosas.','faustina bibiano anaMari marilola','columnas'],
 ['tertulia','voz','13 mar 2006 · Artevirgo','El cronista identifica a Marcos y recuerda las tertulias en la Disa. No especifica quién gestionaba la estación.','bibiano marcos','disa'],
 ['repostaje','foto','Fig. 15 · Los Espinos','Camioneta de Pancho Rosales junto a Los Machitos. Era otro punto de suministro.','marcos','disa'],
 ['majanos','registro','Pág. 45 · nota 59','El último párrafo recoge el nombre de Francisco Ramos Díaz y la construcción de Los Majanos en 1905.','ramos faustina','molino'],
 ['araujo','foto','Años cuarenta · La Sociedad','Busca al número siete, Alberto Ramos, junto al otro saxofonista. Aún no se ha cotejado el segundo apellido.','alberto ana','alberto'],
 ['cuevasFoto','foto','Invierno de 1965 · Las Canteras','El artículo identifica el rótulo de Las Cuevas en el paseo. La imagen ilustra la época que recuerda la familia.','vicente','cuevas'],
 ['terraza52','registro','1952 · expediente 254','El inventario menciona la solicitud de una terraza temporal en la playa y la existencia de un plano.','vicente','cuevas'],
 ['salaCuevas','voz','Las Canteras · años sesenta','Busca «Las Cuevas» para ubicar la sala de fiestas de Las Canteras.','vicente','cuevas'],
 ['acequiaRosa','registro','Acequia de Jerez · La Rosa y Mederos','El texto sitúa el pago en la red de riego del valle. No permite identificar las parcelas.','faustina bibiano','rosa'],
 ['torreFoto','foto','Pág. 46 · hacia 1950','Una torre de La Aldea fotografiada por Fachico. El pie no identifica el molino concreto.','ramos faustina','molino'],
 ['casaDetalle','foto','Última lámina · fachada','Detalle arquitectónico de la casa que aparece en las figuras 6 y 7.','faustina bibiano','columnas'],
 ['molinoLadera','foto','Pág. 339 · La Ladera','Foto del molino de otro emplazamiento. El estudio documenta su derribo en los setenta.','donPedro','molino'],
 ['obraMolinos','registro','Patrimonio industrial · pág. 139','La intervención del Ayuntamiento se describe en el apartado sobre molinos de viento.','ramos','molino'],
 ['catalogo4236','registro','Gran Canaria · n.º 4236','Busca el nombre Los Majanos en la tabla de elementos etnográficos de La Aldea.','ramos','molino'],
 ['sitioMolino','registro','Equipamientos culturales · El Cruce','Busca la entrada de Los Majanos en la tabla de equipamientos.','ramos','molino'],
 ['arbolSanchez','voz','Los Espinos · 12 ene 2011','El cronista sitúa el árbol en un recorrido por las alcantarillas que recogían el agua de lluvia.','bibiano pedroO','rosa'],
 ['solfeo','registro','Escuela de música · 1928','El ensayo explica de quién recibió Venturita sus primeras clases de música.','ana juan','alberto']
].map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia})));
hito(1905,0,'El molino de Los Majanos','La bibliografía atribuye su construcción a un Francisco Ramos Díaz. El parentesco con Faustina procede del relato familiar y queda por corroborar en los documentos del molino.','ramos','aldea','majanos','epoca9','Identidad por cotejar');
archivo.hitos.at(-1).otras=['molinoVoz','obraMolinos'];

Object.assign(archivo.fuentes,{
  padresRios:['Juan Ríos Martín y Piedad Martín Sosa','Memoria familiar','Diego identifica a sus abuelos paternos y a dos de sus hijos, José y Estela Ríos Martín. Juan fue maestro de escuela.'],
  hermanosOjeda:['Lali y Juan Antonio','Memoria familiar','La familia confirma que Eulalia, conocida como Lali, y su hermano menor Juan Antonio son hijos de María del Carmen Ramos León y Pepe Ojeda. Recuerda el interés de Juan Antonio por los inventos.'],
  casasFrancisco:['Del molino a la plaza','Testimonio familiar','La familia describe a Francisco Ramos Díaz como un aventurero. Vivió en el molino, al igual que su hija Faustina, hizo una casa en la carretera y después otra cerca de la plaza. El relato atribuye a esta última un uso para mayores y luego oficinas del Ayuntamiento. Su localización exacta sigue en estudio.']
});
persona('juanRios','Juan','Ríos Martín','m',3,'Maestro de escuela','',
  'Padre de José y Estela Ríos Martín. Por José es abuelo de Diego y Daniel. Por Estela es abuelo de Alberto, Paco, Estelita y Piedad. Fue maestro de escuela. Su hijo José también ejerció la enseñanza.',
  'bahia canteras','padresRios hijosRios familiaRios','Abuelo Juan Ríos');
persona('piedadM','Piedad','Martín Sosa','f',3,'Rama paterna','',
  'Madre de Estela y José Ríos Martín. Dos personas de la familia llevan el mismo nombre. Piedad Martín Sosa es la abuela y Piedad, hija de Estela y Alberto, es su nieta. Su nieto Diego recuerda sus dos apellidos.',
  'canteras bahia','padresRios hijosRios familiaRios','Abuela Piedad');
archivo.familias.riosMartin={titulo:'Ríos Martín',padres:['juanRios','piedadM'],hijos:['hermanoE','estela'],fuente:'padresRios'};
archivo.hermandad=archivo.hermandad.filter(([a,b])=>!(a==='hermanoE'&&b==='estela'));
for(const id of ['diego','daniel','hermanoE','estela',...hijosEstela]){
  archivo.personas[id].fuentes.push('padresRios');
}
archivo.personas.hermanoE.biografia='Hijo de Juan Ríos Martín y Piedad Martín Sosa. '+archivo.personas.hermanoE.biografia;
archivo.personas.estela.biografia='Hija de Juan Ríos Martín y Piedad Martín Sosa. '+archivo.personas.estela.biografia;
archivo.personas.piedad.biografia+=' Comparte nombre con su abuela materna, Piedad Martín Sosa.';
const dobleHistoria=historiaDe('doble');
dobleHistoria.personas.push('juanRios','piedadM');
dobleHistoria.fuentes.push('padresRios');
dobleHistoria.parrafos[1]='El primer camino pasa por los hermanos José y Estela Ríos Martín. Sus hijos comparten dos abuelos, Juan Ríos Martín y Piedad Martín Sosa. Por esa rama son primos hermanos.';
persona('lali','Eulalia','','f',4,'Lali','',
 'Hija de Titi Carmen y Pepe Ojeda. En la familia la llaman Lali. Es la hermana mayor de Juan Antonio. Su madre y Faustina eran hermanas, de modo que Lali es prima hermana de los seis Sánchez Ramos.',
 'pueblo epoca11','hermanosOjeda familiaS seis','Lali · rama Ojeda Ramos');
persona('juanA','Juan Antonio','','m',4,'Hermano de Lali','',
 'Hijo de Titi Carmen y Pepe Ojeda. Es el hermano menor de Lali. En la familia recuerdan su interés por los inventos. Todavía no se ha identificado un objeto, un plano o una fotografía que permita contar en qué trabajaba.',
 'pueblo esperanza','hermanosOjeda familiaS seis','inventos · rama Ojeda Ramos');
archivo.familias.ojedaR.hijos=['lali','juanA'];
archivo.familias.ojedaR.fuente='hermanosOjeda';
for(const id of ['carmen','pepeO']){
  archivo.personas[id].fuentes.push('hermanosOjeda');
  archivo.personas[id].biografia+=' Sus hijos son Eulalia, a quien llaman Lali, y Juan Antonio, el menor.';
}
archivo.fuentes.primosOjeda=['Primos por Titi Carmen','Parentesco deducido','La madre de Lali y Juan Antonio era hermana de Faustina y de Paco. Los hijos de los tres hermanos son primos hermanos.'];
for(const a of archivo.familias.ojedaR.hijos)for(const b of [...archivo.familias.sanchez.hijos,...archivo.familias.barrionuevo.hijos])archivo.primos.push([a,b,'primosOjeda']);
const molinoR=historiaDe('molino');
molinoR.fuentes.push('casasFrancisco');
molinoR.parrafos.splice(1,0,'A Francisco lo recuerdan como un aventurero. También él vivió en el molino. En la memoria de sus descendientes hay después dos casas distintas. Una se la hizo en la carretera. La otra estaba cerca de la plaza del pueblo.');
molinoR.parrafos.push('La familia recuerda que el Ayuntamiento compró la casa cercana a la plaza y que primero se destinó a las personas mayores y más tarde a oficinas municipales. La identificación del edificio y las fechas siguen pendientes. La Casa de las Columnas corresponde a otra historia, la de Faustina y don Juan.');
archivo.personas.ramos.fuentes.push('casasFrancisco');
archivo.personas.ramos.biografia+=' Sus descendientes lo describen como un aventurero y recuerdan las dos casas que se hizo, en la carretera y cerca de la plaza.';
archivo.personas.faustina.fuentes.push('casasFrancisco');
const otrasMemorias=archivo.historias.length;
relato('rios','Las dos Piedad de la familia','Ríos Martín · tres generaciones','paseo canteras','piedadM juanRios piedad hermanoE estela anaMari alberto diego daniel albertoH pacoH estelita','padresRios hijosRios familiaRios dobleRios',[
  'Piedad Martín Sosa es la abuela de la rama Ríos. En la generación de sus nietos vuelve a aparecer su nombre. Piedad es una de las hijas de Estela y de Alberto Ramos Barrionuevo.',
  'Juan Ríos Martín y Piedad Martín Sosa son los padres de José y de Estela. De José y Ana María Sánchez Ramos descienden Diego y Daniel. Por Estela llegan los otros cuatro nietos identificados hasta ahora, Alberto, Paco, Estelita y Piedad.',
  'Al abrir el dibujo del doble parentesco se puede seguir la rama de los Ríos por el centro. A ambos lados aparecen Faustina y Paco Ramos León, los dos hermanos de los que descienden los primos por la otra rama.'
], 'El testimonio familiar permite enlazar estas tres generaciones. Queda por documentar el lugar de nacimiento de ambos abuelos. Las imágenes de Las Canteras son de contexto.');
relato('lali','Titi Carmen, Lali y Juan Antonio','Rama Ojeda Ramos · recuerdos de familia','pueblo epoca11','carmen pepeO lali juanA faustina anaMari','hermanosOjeda familiaS primosOjeda seis',[
  'A la hermana de mamá Faustina la llamaban Titi Carmen. Se llamaba María del Carmen Ramos León. Ella y Pepe Ojeda fueron los padres de Eulalia y Juan Antonio.',
  'Eulalia es Lali. A Juan Antonio, el menor, le interesaban los inventos. Ese recuerdo viene de la familia y por ahora no se ha atribuido a Juan Antonio ningún invento concreto.',
  'En la generación de Ana María, Lali y Juan Antonio son primos hermanos de los seis Sánchez Ramos. Para comprobar el parentesco en el árbol se puede subir una generación y pasar de Carmen a su hermana Faustina.'
]);
archivo.historias.unshift(...archivo.historias.splice(otrasMemorias));

Object.assign(archivo.fuentes,{
  boeJose:['José Ríos Martín en el BOE','BOE n.º 8 · 9 ene 1975 · pág. 456','En Las Palmas, primer tribunal, apartado de profesores, el número 10 corresponde a José Ríos Martín. La familia confirma que es el padre de Diego y Daniel. La orden de nombramiento empieza en la página 438.','https://www.boe.es/boe/dias/1975/01/09/pdfs/A00438-00464.pdf#page=19'],
  ordenJose:['La orden de ingreso en el cuerpo de EGB','Ministerio de Educación y Ciencia · BOE-A-1975-371','La orden de 23 de diciembre de 1974 aprueba el concurso-oposición convocado el 5 de marzo y nombra profesores a quienes aparecen en la relación adjunta.','https://www.boe.es/buscar/doc.php?id=BOE-A-1975-371'],
  joseConfirmado:['El maestro de la rama Ríos','Testimonio familiar','Su hijo confirma que el José Ríos Martín de las oposiciones de EGB de 1974 es su padre. La filiación con Juan Ríos Martín y Piedad Martín Sosa procede del mismo testimonio.'],
  plazaMapa:['El centro de La Aldea a través del tiempo','Ayuntamiento de La Aldea · Memoria histórica comercial I','Plano de las calles alrededor de la plaza. Distingue el caserío antiguo, las ampliaciones de comienzos del siglo XX y el crecimiento posterior. Permite buscar referencias a la vivienda de Francisco sin asignarle una dirección.','https://laaldeasanicolas.es/wp-content/uploads/la-plaza.pdf#page=1'],
  plazaAntes:['La Plaza, El Barrio y La Palmilla','Ayuntamiento de La Aldea · Memoria histórica comercial II','El recorrido por la calle Real recoge fotografías de la época y recuerda los comercios del pueblo. Incluye la plazoleta en 1959.','https://laaldeasanicolas.es/wp-content/uploads/la-plaza2.pdf#page=1']
});
enriquecer('ramos','epoca11 plaza','plazaMapa plazaAntes');
enriquecer('faustina','epoca11 plaza','plazaMapa plazaAntes');
enriquecer('hermanoE','paseo barrio','boeJose ordenJose joseConfirmado');
archivo.personas.hermanoE.fecha='Maestro · EGB';
archivo.personas.hermanoE.alias+=' · maestro · EGB';
archivo.personas.hermanoE.biografia='Hijo de Juan Ríos Martín y Piedad Martín Sosa y hermano de Estela. José fue maestro. Tras las oposiciones de 1974, su nombramiento como profesor de EGB apareció en el BOE de enero de 1975. Su hijo ha confirmado que el número 10 del primer tribunal de Las Palmas corresponde a su padre. Con Ana María Sánchez Ramos tuvo dos hijos, Diego y Daniel.';
historiaDe('molino').fuentes.push('plazaMapa','plazaAntes');
historiaDe('rios').fuentes.push('boeJose','joseConfirmado');
const relatosDocumentales=archivo.historias.length;
relato('jose','José Ríos Martín, maestro de EGB','Las Palmas · 1974 y 1975','paseo epoca11','hermanoE anaMari juanRios piedadM diego daniel bibiano','boeJose ordenJose joseConfirmado padresRios hijosRios titulo42 espinos',[
  'Para encontrar a José Ríos Martín en el boletín hay que abrir la página 456, localizar Las Palmas, bajar al primer tribunal y leer el número 10 de la lista de profesores. La familia ha confirmado que es el padre de Diego y Daniel.',
  'La oposición se convocó el 5 de marzo de 1974. El 23 de diciembre se firmó la orden que aprobaba el expediente y nombraba profesores de Educación General Básica a los aspirantes incluidos en la relación. El boletín la publicó el 9 de enero de 1975.',
  'El padre de José, Juan Ríos Martín, también fue maestro de escuela. Su madre era Piedad Martín Sosa.',
  'Por la rama de Ana María, el abuelo de Diego y Daniel también había sido maestro. Don Juan obtuvo su título el 3 de diciembre de 1930 y años después se hizo cargo de los niños de Los Espinos. Las dos ramas familiares se encuentran así en las páginas dedicadas al magisterio.'
], 'El documento da el tribunal y el nombramiento. Para identificar la primera escuela de José hace falta su destino. El número 10 indica la posición en esta relación.');
archivo.historias.unshift(...archivo.historias.splice(relatosDocumentales));
archivo.documentos.unshift(...[
 ['boeJose','registro','9 ene 1975 · pág. 456','Busca Las Palmas, primer tribunal, profesores, número 10. La familia reconoce al maestro de la rama Ríos.','hermanoE','jose'],
 ['ordenJose','registro','Orden de 23 dic 1974','La orden de ingreso de los profesores de EGB comienza en la página 438.','hermanoE','jose'],
 ['plazaMapa','registro','Plano · casco antiguo','El mapa permite comparar la plaza, las calles y los edificios por época, sin atribuirles propietarios.','ramos faustina','molino'],
 ['plazaAntes','foto','Calle Real y La Plaza','Plano y fotografías de comercios y espacios públicos. La casa familiar está pendiente de localizar.','ramos faustina','molino']
].map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia})));
hito(1975,0,'El nombramiento de José Ríos Martín','El 9 de enero el BOE publicó la orden del 23 de diciembre anterior. José figura en la relación del primer tribunal de Las Palmas. Se desconoce el destino docente.','hermanoE','','boeJose','paseo','Boletín oficial');
archivo.hitos.at(-1).otras=['ordenJose','joseConfirmado'];


// El proyecto comunitario, las casas de la plaza y los locales de la familia.
const primerasHistorias=archivo.historias.length;
Object.assign(archivo.fuentes,{
  hijosMarcos:['Lidia, Pedrín y Loli','Testimonio familiar','Diego confirma que son hijos de Marcos Sánchez Ojeda, Pepito, y Carmela. Identifica a José Pedro como marido de Lidia y recuerda cómo ella recogía los saberes de los mayores de La Aldea.'],
  primosPepito:['Dos grupos de primos hermanos','Parentesco familiar','Marcos y Bibiano eran hermanos. Los tres hijos de Pepito y Carmela son primos hermanos de los seis hijos de don Juan y Faustina.'],
  fedacVivos:['Las casas y los oficios de los museos vivos','FEDAC · Cabildo de Gran Canaria','La ficha de la Fundación identifica a los dos directores y al voluntariado. Incluye fotografías y describe las actividades de los museos.','https://fedac.org/museosetnograficos/museos-vivos-proyecto-comunitario-de-la-aldea/'],
  relatoVivos:['El proyecto contado por sus maestros','Lidia Sánchez González y José Pedro Suárez Espino · págs. 86 y siguientes','Explican cómo los mayores enseñaban sus oficios. La comunicación da el nombre de Lidia Esther Sánchez González al mencionar el reconocimiento que recibió en 2011.','https://dialnet.unirioja.es/descarga/libro/708331.pdf#page=86'],
  entrevistaLidia:['La música de Lidia y los bailes de José Pedro','Moisés Aday Rodríguez Gutiérrez · BienMeSabe, 9 feb 2021','José Pedro nombra a su esposa, explica qué hacía cada uno y recuerda sus comienzos con escolares y familias de barrios alejados.','https://www.bienmesabe.org/noticia/2021/Febrero/entrevista-a-jose-pedro-suarez'],
  inicioVivos:['Desde 1980 en La Aldea','Gobierno de Canarias · Educación','La Consejería fecha el comienzo del proyecto en 1980 y da acceso a materiales sobre juguetes, canciones y tradiciones del municipio.','https://www.gobiernodecanarias.org/educacion/web/programas-redes-educativas/programas-educativos/ensenas/proyectos-y-programas/proyecto-cultural-de-desarrollo-comunitario-de-la-aldea/index.html'],
  premioVivos:['Premio Canarias de Cultura Popular','BOC n.º 73 · 15 abr 2003, anuncio 630','El galardón se concedió al Proyecto Cultural de Desarrollo Comunitario de La Aldea de San Nicolás.','https://www.gobiernodecanarias.org/boc/2003/073/pda/007.html'],
  pregonVivos:['Los dos maestros en el pregón','Redacción BienMeSabe y J. Araujo, Infonorte Digital · 4 sep 2005','En la plaza nueva se escucharon las voces de los vecinos y se proyectaron antiguas imágenes de las fiestas de El Charco. La crónica incluye una foto de los pregoneros.','https://www.bienmesabe.org/noticia/2005/septiembre/los-directores-del-proyecto-de-desarrollo-comunitario-de-la-aldea-leyeron-anoche-el-pregon-de-las-fiestas'],
  jornadasVivos:['La zapatería y el almacén de Los Velázquez','BienMeSabe · 22 nov 2005','La convocatoria de las XIV Jornadas anuncia la apertura de la zapatería Naso y del almacén de empaquetado Los Velázquez como espacios del proyecto.','https://www.bienmesabe.org/noticia/2005/noviembre/xiv-jornadas-educativas-de-cultura-popular-la-aldea-de-san-nicolas'],
  fotosGanania:['Los mayores y los niños en La Gañanía','BienMeSabe · 20 ago 2026','Dos imágenes del museo. La segunda identifica, de izquierda a derecha, a Carmelo, José Pedro y Antonio.','https://www.bienmesabe.org/noticia/2026/08/la-ganania-se-queda-en-la-aldea']
});
const fotosProyecto=[
 ['pregon2','José Pedro y Lidia, pregoneros','2005','Redacción BienMeSabe · J. Araujo, Infonorte Digital','Fotografía de los dos maestros publicada al día siguiente del pregón de las fiestas de La Aldea.','pregonVivos','https://www.bienmesabe.org/revista_uploads/Image/Imagenes%20Varias/directores%20proyecto%20comunitario.jpg','Retrato'],
 ['oficios','Una clase en La Gañanía','Publicada en 2026','Redacción BienMeSabe','Los niños se sientan en el patio con los mayores. El museo es una de las casas del proyecto que impulsaron Lidia y José Pedro.','fotosGanania','https://www.bienmesabe.org/revista_uploads/museo-ganania-aldea-mayores-ninos-6a86e41c26eb3.jpg','Del lugar'],
 ['vivos','José Pedro toma la palabra','Publicada en 2021','BienMeSabe · entrevista de Moisés Aday Rodríguez Gutiérrez','La entrevista presenta a José Pedro Suárez y recoge su testimonio sobre las primeras clases en la residencia escolar.','entrevistaLidia','https://www.bienmesabe.org/revista_uploads/af1728d23b4167c855ca1c319a41f15441920e5e.jpg','Retrato'],
 ['ganania','Carmelo, José Pedro y Antonio','Publicada en 2026','Redacción BienMeSabe','De izquierda a derecha, los tres protagonistas identificados en el pie de la fotografía de La Gañanía.','fotosGanania','https://www.bienmesabe.org/revista_uploads/ganania-aldea-carmelo-jose-pedro-antonio-rubio-6a86e48f7258b.jpg','Retrato'],
 ['jor6','Un homenaje en las jornadas de cultura popular','Publicada en 2005','Redacción BienMeSabe','Imagen de la convocatoria de las jornadas educativas de La Aldea. No se asignan identidades a los participantes.','jornadasVivos','https://www.bienmesabe.org/revista_uploads/Image/Imagenes%20Varias/homenajeisidroaldea.jpg','De época']
];
for(const [id,titulo,fecha,autor,desc,ref,url,tipo] of fotosProyecto){
  originales[id]=url;
  foto(id,titulo,fecha,autor,desc,'CC BY-NC 4.0',tipo);
  Object.assign(archivo.fotos[id],{src:'photos/'+id+(['oficios','ganania'].includes(id)?'.jpg':'.png'),publicacion:archivo.fuentes[ref][3]});
}
const docVivos='hijosMarcos entrevistaLidia pregonVivos fedacVivos relatoVivos inicioVivos premioVivos fotosGanania jornadasVivos';
persona('lidia','Lidia','Sánchez González','f',4,'Maestra de música','aldea',
 'Hija de Pepito y Carmela, hermana de Pedrín y Loli y prima hermana de Ana María. En la residencia escolar, Lidia abrió las clases a las canciones que sabían las familias. Con su marido, José Pedro Suárez Espino, llevó ese trabajo a los museos vivos de La Aldea. Él recuerda que Lidia se ocupaba de la música y él de los bailes.',
 'pregon2 oficios ganania jor6 vivos epoca10',docVivos+' primosPepito','Lidia Esther Sánchez González · museos vivos · música');
persona('josePedro','José Pedro','Suárez Espino','m',4,'Maestro de baile tradicional','aldea',
 'Maestro en la residencia escolar de La Aldea y marido de Lidia Sánchez González. Enseñaba los bailes que aprendía de quienes los habían vivido. Con Lidia dirigió el proyecto comunitario y en 2005 los dos dieron el pregón de las fiestas del pueblo.',
 'vivos pregon2 ganania oficios jor6',docVivos,'José Pedro Suárez · museos vivos · bailes');
persona('pedrin','Pedrín','','m',4,'Hijo de Pepito y Carmela','',
 'En casa lo llaman Pedrín. Es hermano de Lidia y Loli. Su padre Marcos era el menor de los hermanos Sánchez Ojeda. Por esa rama, Pedrín es primo hermano de los seis Sánchez Ramos.',
 'epoca11 pueblo','hijosMarcos primosPepito','Pedrín Sánchez');
persona('loli','Loli','','f',4,'Hija de Pepito y Carmela','',
 'Loli es hermana de Lidia y Pedrín. Su madre, Carmela, era de La Isleta y su padre, Pepito, se quedó en La Aldea. En la otra rama, la de su tío don Juan, están sus primos Sánchez Ramos.',
 'pueblo isleta','hijosMarcos primosPepito vozCarmela consejos','Loli Sánchez');
archivo.personas.josePedro.retrato='vivos';
const hermanosLidia=['lidia','pedrin','loli'];
Object.assign(archivo.familias.carmela,{hijos:hermanosLidia,porHijo:Object.fromEntries(hermanosLidia.map(id=>[id,'hijosMarcos']))});
archivo.familias.vivos={titulo:'Lidia y José Pedro',padres:['lidia','josePedro'],hijos:[],fuente:'entrevistaLidia'};
for(const a of hermanosLidia)for(const b of archivo.familias.sanchez.hijos)archivo.primos.push([a,b,'primosPepito']);
for(const a of ['marcos','carmela']){
  enriquecer(a,archivo.personas[a].fotos[0]+' pregon2','hijosMarcos pregonVivos');
  archivo.personas[a].biografia+=' Sus hijos son Lidia, Pedrín y Loli.';
}
enriquecer('anaMari',archivo.personas.anaMari.fotos[0],'primosPepito');
relato('vivos','Los mayores tomaron la palabra','La Aldea · desde 1980','pregon2 oficios vivos ganania jor6','lidia josePedro marcos carmela pedrin loli anaMari',docVivos+' primosPepito',[
 'El 3 de septiembre de 2005, Lidia Sánchez González y José Pedro Suárez Espino dieron el pregón de La Aldea. En el anfiteatro se oyeron también las voces de vecinos que ya habían muerto. En la pantalla aparecieron imágenes de las fiestas de El Charco.',
 'La historia había empezado en la residencia escolar. A las clases llegaban niños de Tasarte, Tasartico y otros lugares alejados del casco. Los dos maestros quisieron que sus familias entraran también en la escuela. Lidia se ocupaba de la música. José Pedro, su marido, de los bailes.',
 'En los museos vivos, el capataz jubilado volvía al almacén de tomates para enseñar cómo se trabajaba. La maestra jubilada recibía a los niños en una escuela de otra época. En otras casas se podía amasar, hacer queso o aprender en qué consistía el trabajo de un zapatero.',
 'En 2003 el proyecto recibió el Premio Canarias de Cultura Popular. Dos años después, las jornadas educativas anunciaron la incorporación de la zapatería Naso y el almacén de Los Velázquez.',
 'Para los Sánchez Ramos, la maestra que dirigía la música era su prima Lidia, hija de Pepito y Carmela. Su padre y don Juan eran hermanos.'
],'El almacén del museo y los almacenes que recuerda la familia tienen historias distintas. La documentación consultada no permite identificarlos como un mismo edificio.');
hito(1980,0,'Las familias entran en la escuela','El proyecto comunitario comienza en La Aldea. Lidia y José Pedro trabajan con las familias del alumnado para recuperar canciones, bailes y oficios.','lidia josePedro','aldea','inicioVivos','oficios','Educación · Canarias');
archivo.hitos.at(-1).otras=['entrevistaLidia','fedacVivos'];
hito(2003,0,'El Premio Canarias de Cultura Popular','El proyecto comunitario de La Aldea recibe el galardón por la labor educativa y etnográfica de sus participantes.','lidia josePedro','aldea','premioVivos','jor6','Boletín oficial');
hito(2005,0,'Las voces del pregón','El 3 de septiembre, Lidia y José Pedro dan el pregón acompañados por las voces grabadas de los vecinos.','lidia josePedro','aldea','pregonVivos','pregon2','Crónica local');


Object.assign(archivo.fuentes,{
  oliverCosta:['Por la playa de Las Canteras','Memoria familiar','Diego sitúa el Oliver de Alberto Ramos Barrionuevo en la zona de la playa de Las Canteras. Falta precisar la calle, el número y la época.'],
  oliverBC:['Oliver Pub · el posavasos de Las Palmas','Biblioteca de Catalunya · SEPIC-Reserva, Àlbum Fol 48/16 · pág. 12','En el inventario de posavasos y servilletas, la entrada Oliver Pub menciona la ciudad, un dibujo y datos de contacto. Pilar Estrada donó la pieza. El inventario no la reproduce ni transcribe la dirección. El año figura como [19--?].','https://www.bnc.cat/eng/content/download/133210/1964885/file/Posagots%20i%20tovallons%20d%E2%80%99establiments%20d%E2%80%99hoteleria.pdf#page=12'],
  licenciasOliver:['Dónde buscar la licencia de apertura','Archivo Histórico Provincial de Las Palmas · Ayuntamiento, inventario 93','La guía indica una serie de licencias entre 1965 y 1967 y libros de decretos y resoluciones entre 1952 y 1999. No contiene la licencia del Oliver. Las fechas son las de la serie documental.','https://sedeelectronica.laspalmasgc.es/textos/2/doc/Inventario_Admon_Local_AHPLP.pdf#page=1'],
  fotoPuntilla:['La Puntilla y los quioscos de Ferreras, 1973','Mi Playa de Las Canteras · 26 sep 2023','Las casetas, los quioscos y los bajos del Real Club Victoria en una foto de Josip Ciganovio.','https://miplayadelascanteras.com/2023/09/26/la-puntilla-en-1973/'],
  fotoPelayo:['La esquina del paseo con Pelayo','Mi Playa de Las Canteras · 24 ago 2023','A principios de los setenta la residencia y restaurante Veramar ocupaba una de las esquinas de esta calle.','https://miplayadelascanteras.com/2023/08/24/paseo-de-las-canteras-con-la-calle-pelayo-a-principios-de-la-decada-de-los-anos-setenta/'],
  fotoReina:['El paseo junto al Reina Isabel, 1976','Mi Playa de Las Canteras · 17 ago 2024','La imagen permite reconocer las antiguas jardineras, la ropa y el ambiente del paseo.','https://miplayadelascanteras.com/2024/08/17/1976-en-el-paseo-de-las-canteras/'],
  memoriaPlaza:['La casa, el almacén y la academia','Memoria familiar','La familia reconoce a Marinita Ramos León, la mujer de Paco Ventura, en la historia de la academia. Recuerda una casa cerca de la plaza y un gran almacén de los Ramos junto a la iglesia. Falta identificar los inmuebles en el plano.'],
  guiaAcademia:['La academia y el cafetín en el plano de La Plaza','Francisco Suárez Moreno · Ayuntamiento de La Aldea, lámina 1','La guía menciona a Marinita León en la academia de costura y mecanografía. En Alfonso XIII, 8, sitúa desde 1945 el cafetín de Félix Ojeda. El local de Eduvigis figura en otra entrada.','https://laaldeasanicolas.es/wp-content/uploads/la-plaza.pdf#page=1'],
  guiaMarinita:['Marinita Ramos y las casas de costura','Francisco Suárez Moreno · La Plaza, lámina 2','En el texto de la calle Juan del Río Ayala se lee Marinita Ramos y el año 1925. La lámina incluye la plaza en 1928, una escena de fiesta de 1962 y la calle Real en 1971.','https://laaldeasanicolas.es/wp-content/uploads/la-plaza.pdf#page=2'],
  tioFelix:['El tío Félix, de los Ojeda','Testimonio familiar','Diego identifica al dueño del bar como tío de Lali y lo sitúa en la rama Ojeda de su abuelo don Juan. Quedan por precisar los enlaces con Pepe Ojeda y los Sánchez Ojeda.'],
  guiaFelix:['El Bar Churrería Félix','Ayuntamiento de La Aldea · Establecimientos de restauración','El directorio municipal vuelve a situar el bar en Alfonso XIII, 8.','https://laaldeasanicolas.es/wp-content/uploads/Restauracion.pdf#page=1'],
  juanFelix:['Juanito el de Félix en el campo de fútbol','Infonorte Digital · 23 jul 2022','Las fotografías identifican a Juan Ojeda Valencia en los años cincuenta y en el equipo de 1966. La semblanza nombra a su padre, a su mujer y a sus dos hijos y cuenta cómo ayudó en el bar al volver de la Península.','https://infonortedigital.com/archive/158890/juan-ojeda-valencia-in-memoriam']
});
originales.playa04='https://commons.wikimedia.org/wiki/File:Playa_las_canteras_paseo_palmas_de_gran_canaria.jpg';
originales.playa07='https://commons.wikimedia.org/wiki/File:Las_Canteras_Beach_Avenue-Las_Palmas_Gran_Canaria.jpg';
foto('playa04','Los bajos del paseo de Las Canteras','20 abr 2004','Pepelopex · Wikimedia Commons','Vista de las fachadas y del paseo. La familia sitúa el Oliver por Las Canteras. Queda por localizar la puerta del local.','CC BY-SA 3.0','Del lugar');
foto('playa07','Un paseo por Las Canteras','10 jun 2007','Pepelopex · Wikimedia Commons','El paseo y los edificios en 2007. Las fotos de los setenta están en la historia del Oliver.','CC BY-SA 3.0','Del lugar');
const docsOliver='oliverVoz oliverCosta oliverBC licenciasOliver fotoPuntilla fotoPelayo fotoReina';
enriquecer('alberto','playa04 playa07 paseo canteras',docsOliver);
archivo.personas.alberto.alias+=' · Oliver Pub · Las Canteras';
archivo.personas.alberto.biografia+=' La familia sitúa el local por Las Canteras. Un inventario de la Biblioteca de Catalunya recoge un posavasos de un Oliver Pub en esta ciudad.';
enriquecer('estela','playa07','oliverCosta');
relato('oliver','La pista del Oliver','Las Canteras · Archivo de Alberto','playa04 playa07 paseo','alberto estela',docsOliver,[
 'La familia recuerda el Oliver, el local que tenía Alberto Ramos Barrionuevo por la playa de Las Canteras. La pista más concreta de su nombre ha aparecido lejos del paseo, en un álbum de la Biblioteca de Catalunya.',
 'Pilar Estrada donó un posavasos de un establecimiento de Las Palmas de Gran Canaria. Está catalogado como Oliver Pub, en el álbum Fol 48/16. La ficha dice que incluye un dibujo y datos de contacto. Para encontrarla, busca «Oliver Pub» en la página 12 del inventario.',
 'El catálogo no muestra el posavasos. Ver su anverso y su reverso permitiría comprobar si figura una dirección o un teléfono comercial con el que buscar el anuncio del local en una guía de época.',
 'Abajo hay tres fotos históricas para recorrer la playa de norte a sur. Empieza en los quioscos de La Puntilla, pasa por el Reina Isabel y termina en la esquina de Pelayo. ¿Alguno de esos tramos les resulta familiar?'
],'El nombre y la ciudad coinciden. El vínculo con Alberto y la zona de la playa proceden del relato familiar. En las fotos del paseo todavía no se ha identificado la fachada del Oliver.');
for(const a of ['ramos','faustina','marina','magdalena'])enriquecer(a,a==='marina'?'epoca11 plaza iglesia':archivo.personas[a].fotos[0],'memoriaPlaza guiaAcademia guiaMarinita');
archivo.personas.marina.biografia+=' La familia la identifica con la profesora de costura y mecanografía a la que el cronista llama Marinita Ramos en una lámina y Marinita León en otra.';
archivo.personas.marina.alias+=' · academia · mecanografía';
relato('academia','Las dos formas de nombrar a Marinita','La plaza de La Aldea · desde 1925','epoca11 iglesia plaza','marina ventura magdalena ramos faustina','memoriaPlaza guiaAcademia guiaMarinita marinita casasFrancisco oficios',[
 'El cronista Francisco Suárez Moreno dejó dos pistas en una misma guía de La Aldea. En el plano de los comercios anotó una academia de costura y mecanografía a nombre de Marinita León. Al describir las casas de costura la llamó Marinita Ramos.',
 'La familia reconoce en ambos nombres a Marina Ramos León, Titi Marina, la mujer de Paco Ventura. La guía sitúa el inicio de la academia en 1925 y expresa dudas sobre el año de cierre. Su madre, María Magdalena, también trabajaba con la aguja. Era sastre.',
 'Cerca de la plaza, la familia recuerda la casa de Francisco Ramos Díaz. Junto a la iglesia había además un almacén grande de los Ramos. Queda por averiguar en qué edificios estaban la vivienda, la academia y el almacén.'
],'La tienda de juegos de Eduvigis aparece por separado en el plano. El parecido del nombre no basta para atribuirla a Marinita.');
persona('felix','Félix','Ojeda','m',3,'El cafetín de Félix','aldea',
 'La familia lo recuerda como tío de Lali, por la rama Ojeda. En la calle Alfonso XIII abrió sus puertas el cafetín que llevó su nombre. Su hijo Juan volvió a La Aldea para ayudar en el negocio. Falta precisar el parentesco exacto de Félix con don Juan Sánchez Ojeda.',
 'epoca11 iglesia plaza','tioFelix guiaAcademia guiaMarinita guiaFelix juanFelix','Bar de Félix · cafetín · churrería');
persona('juanFelix','Juan','Ojeda Valencia','m',4,'Falleció en 2022','aldea',
 'A Juanito el de Félix también lo llamaban Juan el de la Caja. Jugó en el Imperio y en la Unión Deportiva San Nicolás. Al volver de la Península hacia 1964 ayudó a su padre en el bar. Dirigió la sucursal de la Caja Insular de Ahorros. Estaba casado con la maestra Mari Lola León.',
 'plaza epoca11 pueblo','juanFelix guiaAcademia guiaFelix','Juanito el de Félix · Juan el de la Caja · fútbol');
persona('lolaLeon','Mari Lola','León','f',4,'Maestra de El Hoyo','aldea',
 'Dio clase durante años en El Hoyo y participó en el Colectivo de Escuelas Unitarias de La Aldea. Con Juan Ojeda Valencia tuvo a Roberto y María Eugenia.',
 'pueblo plaza','juanFelix','Maestra de El Hoyo');
persona('robertoO','Roberto','','m',5,'Nieto de Félix','',
 'Hijo de Juan Ojeda Valencia y Mari Lola León. Hermano de María Eugenia y nieto de Félix por parte de padre.','plaza epoca11','juanFelix');
persona('eugeniaO','María Eugenia','','f',5,'Nieta de Félix','',
 'Hija de Mari Lola León y Juan Ojeda Valencia. Hermana de Roberto. Su abuelo paterno daba nombre al cafetín de la calle Alfonso XIII.','epoca11 plaza','juanFelix');
archivo.familias.felix={titulo:'El cafetín de Félix',padres:['juanFelix','lolaLeon'],hijos:['robertoO','eugeniaO'],fuente:'juanFelix'};
archivo.filiaciones.push(['felix','juanFelix','juanFelix']);
archivo.tios=[['felix','lali','tioFelix']];
enriquecer('lali',archivo.personas.lali.fotos[0]+' iglesia','tioFelix');
archivo.personas.lali.biografia+=' Uno de sus tíos era Félix Ojeda, el del cafetín.';
enriquecer('bibiano',archivo.personas.bibiano.fotos[0],'tioFelix');
relato('felix','Juanito el de Félix','El cafetín de la calle Alfonso XIII','epoca11 plaza iglesia','felix juanFelix lolaLeon robertoO eugeniaO lali','guiaAcademia guiaMarinita guiaFelix juanFelix tioFelix',[
 'En el número 8 de Alfonso XIII hubo una tienda de tejidos y después un cafetín. La memoria comercial de La Aldea sitúa allí a Félix Ojeda desde 1945. A su lado, en el 6, estuvo la imprenta Valpon.',
 'A su hijo Juan Ojeda Valencia lo conocían en el pueblo por dos nombres. Para unos era Juanito el de Félix, por el bar de su padre. Para otros, Juan el de la Caja, por la sucursal que dirigió en La Aldea.',
 'En las fotos que publicó Infonorte se puede seguir otra parte de su vida. En una posa junto a un portero en los años cincuenta. En la de la Unión Deportiva San Nicolás, hacia 1966, aparece agachado en el centro con el balón. Había regresado de la Península para ayudar en el bar y jugar en el equipo del pueblo.',
 'Su mujer, Mari Lola León, era maestra de El Hoyo. Sus hijos son Roberto y María Eugenia. En la familia también se recuerda a Félix como tío de Lali.'
],'La línea de puntos une al tío con su sobrina. Falta saber por qué familiar se establece exactamente ese parentesco.');
hito(1945,0,'El cafetín de Félix Ojeda','El inventario comercial sitúa desde este año el cafetín en el número 8 de Alfonso XIII.','felix','aldea','guiaAcademia','epoca11','Inventario municipal');
hito(1966,0,'Juanito el de Félix con el balón','Hacia 1966 se hizo una foto de la Unión Deportiva San Nicolás. El pie identifica a Juan Ojeda Valencia en el centro de los jugadores agachados.','juanFelix','aldea','juanFelix','plaza','Fecha aproximada');


archivo.documentos.unshift(...[
 ['oliverBC','registro','Biblioteca de Catalunya · pág. 12','Busca «Oliver Pub» en el álbum Fol 48/16. El catálogo describe el posavasos sin mostrarlo.','alberto','oliver'],
 ['pregonVivos','foto','La Aldea · septiembre de 2005','Los dos pregoneros y las voces de los vecinos en las fiestas.','lidia josePedro','vivos'],
 ['juanFelix','foto','Campo de fútbol · años 50 y 60','Juan con el portero y en el centro del equipo, con el balón.','felix juanFelix lolaLeon','felix'],
 ['guiaMarinita','foto','La Plaza · 1928, 1962 y 1971','La casa de costura aparece en la primera columna. A la derecha, dos vistas antiguas de la plaza.','marina ramos faustina','academia'],
 ['guiaAcademia','registro','La Plaza · plano comercial','La academia, el cafetín de Félix y los locales cercanos a la iglesia.','marina felix juanFelix','academia'],
 ['guiaFelix','registro','Alfonso XIII, 8','La dirección comercial del Bar Churrería Félix.','felix juanFelix','felix'],
 ['fotoPuntilla','foto','Las Canteras · 1973','Quioscos y locales de La Puntilla.','alberto','oliver'],
 ['fotoReina','foto','Las Canteras · 1976','Las antiguas jardineras frente al hotel Reina Isabel.','alberto','oliver'],
 ['fotoPelayo','foto','Las Canteras · años 70','La desembocadura de la calle Pelayo vista desde el paseo.','alberto','oliver'],
 ['licenciasOliver','registro','Archivo Histórico Provincial · inventario 93','Series documentales donde rastrear la licencia.','alberto','oliver'],
 ['fotosGanania','foto','La Gañanía · 2026','Dos escenas en el museo, una de ellas con José Pedro.','lidia josePedro','vivos'],
 ['entrevistaLidia','voz','Entrevista · 2021','José Pedro cuenta cómo se repartían el trabajo.','lidia josePedro','vivos'],
 ['relatoVivos','voz','La Aldea · comunicación','Los maestros describen los oficios que recuperaron los vecinos.','lidia josePedro','vivos'],
 ['fedacVivos','foto','FEDAC · museos vivos','Las casas del proyecto y sus voluntarios.','lidia josePedro','vivos'],
 ['premioVivos','registro','BOC · 15 de abril de 2003','Premio Canarias de Cultura Popular al proyecto comunitario.','lidia josePedro','vivos']
].map(([ref,tipo,lugar,nota,ids,historia])=>({ref,tipo,lugar,nota,personas:ids.split(' '),historia})));
archivo.historias.unshift(...archivo.historias.splice(primerasHistorias));
archivo.historias.unshift(archivo.historias.splice(1,1)[0]);


archivo.fuentes.ramaIsabel=['Las hijas de Javier y sus cuatro nietos','Testimonio de Diego Javier Ríos Sánchez','Diego identifica a Cristina (Cris), Isabel León (Isa) y Silvia como hijas de Javier León Sosa. Cris tiene dos hijos, Pedro y Julia. Los de Isa son Silvia de Castro León y Dani.'];
archivo.fuentes.padresJavier=['José León del Pino y Luisa Sosa Suárez','Testimonio de Diego Javier Ríos Sánchez','Diego identifica a José y Luisa como padres de Javier León Sosa. Las tres hijas de Javier son nietas de José y Luisa por parte de padre. Confirma los dos oficios de José, profesor de Contabilidad y corresponsal del Banco de Bilbao para La Aldea y Mogán.'];
persona('joseLeonP','José','León del Pino','m',7,'Contabilidad','aldea',
 'José León del Pino y Luisa Sosa Suárez son los padres de Javier León Sosa y los abuelos paternos de Cristina, Isabel León y Silvia. En los años cuarenta, José daba clases de Contabilidad en el casco de La Aldea. Muchos de sus alumnos pasaron a llevar las cuentas de los negocios del pueblo. El cronista que habla de sus clases recuerda en el mismo párrafo las de costura de Marinita. En 1958, José figura como corresponsal del Banco de Bilbao para La Aldea y Mogán.',
 'epoca11 plaza','padresJavier','Profesor de Contabilidad · corresponsal del Banco de Bilbao · Mogán · abuelo paterno de Isa');
persona('luisaSosa','Luisa','Sosa Suárez','f',7,'Abuela de Isa','',
 'Luisa Sosa Suárez y José León del Pino son los padres de Javier León Sosa. Por él, Luisa es abuela de Cristina, Isabel León y Silvia. Entre sus bisnietos están Pedro y Julia, hijos de Cris, y Silvia de Castro León y Dani, hijos de Isa. En la foto del reencuentro de 2024, su hijo Javier aparece segundo por la derecha. La familia ha conservado el nombre completo de Luisa. Su fecha y lugar de nacimiento siguen por documentar.',
 'plaza pueblo','padresJavier','Madre de Javier · abuela paterna de Isa');
persona('javier','Javier','León Sosa','m',7,'Padre de Cris, Isa y Silvia','',
 'Javier León Sosa es hijo de José León del Pino y Luisa Sosa Suárez. Javier está casado con Chari Ponte. Tienen tres hijas, Cristina, Isabel y Silvia. Pedro y Julia son sus nietos por parte de Cris. Silvia de Castro León y Dani lo son por parte de Isa. Fue alumno de la primera promoción del colegio Sagrado Corazón de Jesús de La Aldea. En 2024 volvió a reunirse con sus compañeros, setenta años después de la apertura del colegio.',
 'laaldea pueblo','ramaIsabel padresJavier','Padre de Isa · Sagrado Corazón de Jesús');
archivo.fuentes.madreIsa=['El matrimonio de Javier y Chari','Testimonio de Diego Javier Ríos Sánchez','Diego confirma que Chari Ponte y Javier León Sosa están casados y son los padres de Cristina, Isabel y Silvia.'];
persona('chari','Chari','Ponte','f',7,'Madre de Isa, Cris y Silvia','',
 'Chari Ponte está casada con Javier León Sosa. Tienen tres hijas, Cristina, Isabel y Silvia. Sus nietos Pedro y Julia son hijos de Cris. Silvia de Castro León y Dani son hijos de Isa.',
 'laaldea pueblo','madreIsa ramaIsabel','Madre de Isa · madre de Cris');
persona('isabel','Isabel','León','f',7,'Hija de Javier y Chari','',
 'En casa la llaman Isa. Sus padres son Javier León Sosa y Chari Ponte. Sus abuelos paternos son José León del Pino y Luisa Sosa Suárez. Sus hermanas son Cristina y Silvia. Isa tiene dos hijos, Silvia de Castro León y Dani. Sus sobrinos Pedro y Julia son hijos de Cris.',
 'laaldea pueblo','ramaIsabel padresJavier madreIsa','Isa · Yarena');
archivo.filiaciones.push(['joseLeonP','javier','padresJavier'],['luisaSosa','javier','padresJavier']);
for(const id of ['joseLeonP','luisaSosa','javier','isabel','chari']){
  archivo.personas[id].contexto='Vistas de La Aldea como contexto de la investigación. Se desconoce el lugar de nacimiento.';
}

archivo.fuentes.fechasCasa=['Recuerdos y fechas de la familia','Memoria familiar','La familia recuerda los años de nacimiento de los seis hermanos, los lugares donde vivieron y las historias de sus tíos. Los años de fallecimiento son aproximados y quedan pendientes de cotejo.'];
const nacimientosCasa=[1939,1942,1944,1949,1954,1959];
archivo.familias.sanchez.hijos.forEach((id,i)=>{
  const p=archivo.personas[id];
  p.fecha=String(nacimientosCasa[i]);
  p.fuentes.push('fechasCasa');
  p.biografia='Nació en '+p.fecha+'. '+p.biografia;
});
const recuerdosCasa={
  bibiano:'La familia sitúa su fallecimiento en Las Palmas hacia 1992. Recuerda su compromiso socialista y republicano, la detención y la intervención de su madre. Tras la represión tuvo que pasar a un segundo plano en la exportación de tomates. Como hermano mayor, ayudaba a los más jóvenes. En casa recuerdan que le propuso a Pepito abrir una gasolinera en La Aldea.',
  faustina:'La familia sitúa su fallecimiento hacia 1988. Además de la finca de La Rosa, Mamá Faustina tenía terrenos en Las Tabladas y Los Cascajos. Era prima de otra Faustina León.',
  marilola:'La familia recuerda 1984 como posible año de su fallecimiento.',
  gloriaS:'En casa se recuerdan dos posibles años de fallecimiento, 1991 y 2001. Queda por comprobar cuál corresponde.',
  marina:'En casa recuerdan también el nombre Eduvige. El año 1994 se ha propuesto como posible fecha de su fallecimiento.',
  alfonsoR:'La familia cree que pudo ser el hermano que murió joven durante la Guerra Civil. Su identificación sigue pendiente.',
  pedroO:'La familia recuerda que murió joven.',
  lali:'La familia recuerda su nombre completo como Eulalia Ojeda Ramos. La grafía queda pendiente de cotejo.',
  loli:'Según la familia, se casó con un hombre del sureste de Gran Canaria y tenían animales.',
  padreC:'La familia sitúa su casa en la calle Tecén, en La Isleta.',
  ramos:'La familia recuerda que tuvo dificultades con la inspección educativa. Vivió en el molino y construyó una casa junto a la carretera. Más tarde hizo otra cerca de la casa de La Aldea.'
};
for(const [id,recuerdo] of Object.entries(recuerdosCasa)){
  archivo.personas[id].biografia+=' '+recuerdo;
  if(!archivo.personas[id].fuentes.includes('fechasCasa'))archivo.personas[id].fuentes.push('fechasCasa');
}
archivo.personas.lali.alias+=' · Eulalia Ojeda Ramos';
archivo.personas.marina.alias+=' · Eduvige';

archivo.fuentes.caminoCartero=['El cartero y Papá Juan','Memoria familiar','El recuerdo del camino a Agaete procede de la familia. Quedan por identificar al cartero y la fotografía del burro.'];
archivo.fuentes.tierrasCasa=['Las tierras y las casas de la familia','Memoria familiar','Recuerdos sobre las fincas, las viviendas y el reparto de los terrenos. Faltan las escrituras y los planos de las parcelas.'];
archivo.personas.bibiano.fuentes.push('caminoCartero','tierrasCasa');
archivo.personas.faustina.fuentes.push('tierrasCasa');
archivo.personas.anaMari.fuentes.push('tierrasCasa');
archivo.historias.find(h=>h.id==='anden').parrafos.push('En la familia de Bibiano Sánchez Ojeda quedó el recuerdo de otro camino, el que Papá Juan hacía a pie con el cartero hasta Agaete. Diego recuerda también la imagen de un hombre con un burro en la montaña. La fotografía atribuida al Andén Verde en 1922 ofrece una pista para reconocer la escena.');
archivo.historias.find(h=>h.id==='anden').fuentes.push('caminoCartero');
relato('tierras','Las Tabladas, Los Cascajos y La Rosa','La Aldea · memoria de los Sánchez Ramos','parral epoca10','faustina bibiano anaMari lidia josePedro marcos','tierrasCasa rosaVoz acequiaRosa',[
  'Cuando Ana María habla de las tierras de su madre, recuerda tres nombres. Mamá Faustina tenía terrenos en Las Tabladas y Los Cascajos, además de la finca de La Rosa.',
  'En la familia se recuerda que algunos bienes se dejaban a dos hermanos para evitar que uno pudiera venderlos por su cuenta. Así ocurría con una casa cerca de la plaza. Junto a la iglesia estaba el gran almacén de los Ramos. El de los Sánchez era el que visitaba don Juan para ocuparse de los tomates.',
  'Tras la quiebra de la empresa, la familia recuerda que quedaron terrenos en manos de las familias de los hermanos de Papá Juan. José Pedro, marido de Lidia, habló con Ana María sobre un terreno de su padre. Ella quiso que pudieran quedarse allí.'
], 'Las imágenes muestran el paisaje agrícola de La Aldea. Falta identificar las parcelas concretas.');
relato('portugal','Los tres pisos de la calle Portugal','Las Palmas · años sesenta, según la familia','guanarteme barrio','anaMari faustina doloresO marilola juanS pedroS vicente','tierrasCasa estudios cuidados',[
  'La empresa familiar compró tres pisos en la calle Portugal. Dos plantas se comunicaron para formar una sola vivienda. La familia recuerda a Vicente en aquella casa.',
  'Arriba se quedaban Mari Lola, Pedro y Juan mientras estudiaban. En una de las habitaciones cuidaban a María Dolores Ojeda, la madre de Papá Juan, después de que sufriera un ictus.',
  'Faustina cuidaba a su suegra. En casa recuerdan que por entonces estaba embarazada. Ana María también recuerda dos años de convivencia con su abuela en La Isleta.'
], 'La fecha es aproximada. Las vistas de Las Palmas ilustran el entorno de la historia.');
archivo.fuentes.cascajosPlan=['El acceso a Los Cascajos','Gesplan · Plan General de La Aldea · pág. 5','La fotografía de 2009 muestra el acceso al sector. El texto sitúa el campo de fútbol y el camino hacia Coaldea.','https://www.idecanarias.es/resources/PLA_ENP_URB/URB_PLA/GC/LAld/PGOS/TNP/pgo-las-LosCascajos-dop-nu.pdf#page=9'];
archivo.fuentes.tabladasLugar=['Las Tabladas en La Aldea','Mi Gran Canaria · septiembre de 2012','La historia del topónimo recoge el cultivo de las tierras y los conflictos por su propiedad.','https://toponimograncanaria.blogspot.com/2012/09/tabladas-las-aldea-de-san-nicolas.html'];
archivo.personas.faustina.fuentes.push('cascajosPlan','tabladasLugar');
archivo.historias.find(h=>h.id==='tierras').fuentes.push('cascajosPlan','tabladasLugar');
archivo.documentos.push(
  {ref:'cascajosPlan',tipo:'foto',lugar:'Los Cascajos · 2009',nota:'Vista del acceso al sector en el trabajo de campo de Gesplan.',personas:['faustina'],historia:'tierras'},
  {ref:'tabladasLugar',tipo:'voz',lugar:'Las Tabladas · La Aldea',nota:'Historia del lugar y de la propiedad de las tierras.',personas:['faustina'],historia:'tierras'}
);
archivo.historias.find(h=>h.id==='seis').parrafos[0]='Mari Lola nació en 1939, Juan en 1942, Pedro en 1944, Ana María en 1949, Gloria en 1954 y Teresa en 1959. Así recuerda la familia los nacimientos de los seis hijos de Faustina Ramos León y Bibiano Sánchez Ojeda.';
archivo.historias.find(h=>h.id==='seis').fuentes.push('fechasCasa');
archivo.fuentes.diegoPerfil=['Diego Ríos Sánchez en Altia','LinkedIn · perfil confirmado por Diego','El perfil recoge estudios en la Universitat Oberta de Catalunya en 2023 y 2024. Incluye certificaciones de gestión de proyectos informáticos y análisis de experiencia de usuario del CPETIG en 2021, y formación de Clúster TIC Galicia en Snowflake y redes neuronales con TensorFlow 2 en 2024.','https://es.linkedin.com/in/diego-r%C3%ADos-s%C3%A1nchez-0a217542'];
archivo.fuentes.diegoCodigo=['Cómo añadir una extensión a VS Code','Diego Ríos Sánchez · LinkedIn · 25 ago 2024','Guía práctica de Diego sobre extensiones para Visual Studio Code.','https://www.linkedin.com/pulse/have-you-ever-wondered-how-add-extension-vs-code-its-r%C3%ADos-s%C3%A1nchez-k0naf'];
archivo.fuentes.diegoLabyrinth=['Labyrinth en la Game Jam Talentum','Créditos de Paula Chicote Barrios · oct 2017','La ficha del proyecto atribuye la programación a Diego Javier Ríos Sánchez y Ezequiel Abraham Alemán Quintana.','https://es.linkedin.com/in/paula-chicote-barrios-a3325381/es'];
archivo.personas.diego.fuentes.push('diegoPerfil','diegoCodigo','diegoLabyrinth');
archivo.personas.diego.biografia+=' En octubre de 2017 participó en la programación de Labyrinth, un juego cooperativo de la Game Jam Talentum. En Altia trabaja con datos. Su perfil recoge estudios en la Universitat Oberta de Catalunya y formación en gestión de proyectos, experiencia de usuario, Snowflake y redes neuronales. En 2024 publicó artículos sobre el uso de Apache Spark para extraer datos de tráfico de dispositivos conectados y sobre las extensiones de Visual Studio Code.';
archivo.personas.diego.enlaces=[['diegoPerfil','Perfil profesional · LinkedIn']];
archivo.fuentes.hijosRios[2]+=' Diego identifica a sus hijas, Ana y Julia.';
archivo.fuentes.familiaDiego=['Diego y Raquel','Testimonio de Diego','Diego Javier Ríos Sánchez identifica a Raquel Quiñones Pereira como su esposa y madre de sus hijas, Ana y Julia.'];
persona('raquel','Raquel','Quiñones Pereira','f',5,'Madre de Ana y Julia','',
 'Raquel Quiñones Pereira está casada con Diego Javier Ríos Sánchez. Son los padres de Ana y Julia.','pueblo barrio','familiaDiego');
archivo.familias.hijasDiego={titulo:'Raquel y Diego',padres:['raquel','diego'],hijos:['anaHija','juliaHija'],fuente:'familiaDiego'};
archivo.personas.diego.fuentes.push('familiaDiego');
archivo.personas.diego.biografia+=' Está casado con Raquel Quiñones Pereira. Son los padres de Ana y Julia.';
persona('anaHija','Ana','','f',6,'Hija de Diego y Raquel','',
 'Ana es hija de Diego Javier Ríos Sánchez y Raquel Quiñones Pereira. Su hermana es Julia. Sus abuelos paternos son José Ríos Martín y Ana María Sánchez Ramos.',
 'pueblo barrio','hijosRios familiaDiego','Ana · hija de Diego y Raquel');
persona('juliaHija','Julia','','f',6,'Hija de Diego y Raquel','',
 'Julia es hija de Diego Javier Ríos Sánchez y Raquel Quiñones Pereira. Su hermana es Ana. Su tío paterno es Daniel Ríos Sánchez.',
 'pueblo barrio','hijosRios familiaDiego','Julia · hija de Diego y Raquel');
persona('cristinaIsa','Cristina','','f',7,'Cris · hija de Javier y Chari','',
 'A Cristina la llaman Cris. Es hija de Javier León Sosa y Chari Ponte y hermana de Isabel León y Silvia. Sus hijos son Pedro y Julia. Por parte de su padre, sus abuelos son José León del Pino y Luisa Sosa Suárez. Los hijos de Isa, Silvia de Castro León y Dani, son sus sobrinos.',
 'laaldea pueblo','ramaIsabel padresJavier madreIsa','Cris · hermana de Isabel · hija de Javier');
persona('pedroCris','Pedro','','m',7,'Hijo de Cris','',
 'Pedro y su hermana Julia son hijos de Cristina, a quien llaman Cris. Sus abuelos maternos son Javier León Sosa y Chari Ponte. Sus tías son Isabel León y Silvia. Los hijos de Isa, Silvia de Castro León y Dani, son sus primos.',
 'laaldea pueblo','ramaIsabel','Hijo de Cris · Cristina');
persona('juliaCris','Julia','','f',7,'Hija de Cris','',
 'Julia y su hermano Pedro son hijos de Cristina, a quien llaman Cris. Sus abuelos maternos son Javier León Sosa y Chari Ponte. Sus tías son Isabel León y Silvia. Los hijos de Isa, Silvia de Castro León y Dani, son sus primos.',
 'laaldea pueblo','ramaIsabel','Hija de Cris · Cristina');
persona('silviaIsa','Silvia','','f',7,'Hija de Javier y Chari','',
 'Silvia es hija de Javier León Sosa y Chari Ponte y hermana de Isabel León y Cristina. Sus abuelos paternos son José León del Pino y Luisa Sosa Suárez. Su sobrina Silvia de Castro León lleva su mismo nombre. También es tía de Dani, Pedro y Julia.',
 'laaldea pueblo','ramaIsabel madreIsa','Silvia · hermana de Isabel');
persona('silviaHija','Silvia','de Castro León','f',7,'Hija de Isa','',
 'Silvia de Castro León es hija de Isabel León y hermana de Dani. Sus abuelos maternos son Javier León Sosa y Chari Ponte. Sus tías son Cristina y Silvia. Pedro y Julia son sus primos.',
 'laaldea pueblo','ramaIsabel','Silvia · hija de Isabel');
persona('daniIsa','Dani','','m',7,'Hijo de Isa','',
 'Dani es hijo de Isabel León y hermano de Silvia de Castro León. Sus abuelos maternos son Javier León Sosa y Chari Ponte. Su tía Cristina es madre de sus primos Pedro y Julia.',
 'laaldea pueblo','ramaIsabel','Dani · hijo de Isabel');
const hijosCris=['pedroCris','juliaCris'], hijosIsa=['silviaHija','daniIsa'];
// Los apellidos deducidos no forman parte del nombre acreditado.
function sugerirApellidos(ids,forma,motivo){
  for(const id of ids)archivo.personas[id].propuesta={forma,motivo};
}
sugerirApellidos(['isabel'],'Ponte','León está confirmado. Ponte se deduce del apellido de su madre, Chari Ponte.');
sugerirApellidos(['cristinaIsa','silviaIsa'],'León Ponte','Se proponen León por su padre, Javier León Sosa, y Ponte por su madre, Chari Ponte.');
sugerirApellidos(hijosCris,'… León','León sería el apellido materno por Cris y su padre, Javier León Sosa. Los puntos indican que falta el primer apellido.');
sugerirApellidos(['daniIsa'],'de Castro León','Se proponen los apellidos de su hermana Silvia de Castro León. Falta confirmar que Dani usa los mismos.');
sugerirApellidos(hijosEstela,'Ramos Ríos','Se han tomado los primeros apellidos de Alberto Ramos Barrionuevo y Estela Ríos Martín. Falta confirmar el nombre completo.');
for(const id of ['raquel','anaHija','juliaHija','cristinaIsa','silviaIsa',...hijosIsa,...hijosCris]){
  archivo.personas[id].contexto='Imágenes de contexto familiar.';
}
archivo.familias.yarena={titulo:'Javier y Chari',padres:['javier','chari'],hijos:['cristinaIsa','isabel','silviaIsa'],fuente:'madreIsa'};
archivo.personas.javier.fuentes.push('madreIsa');
for(const hija of archivo.familias.yarena.hijos){
  archivo.filiaciones.push(['javier',hija,'ramaIsabel'],['chari',hija,'madreIsa']);
}
for(const [madre,hijos,otraTia] of [['isabel',hijosIsa,'cristinaIsa'],['cristinaIsa',hijosCris,'isabel']]){
  archivo.hermandad.push([...hijos,'ramaIsabel']);
  for(const hijo of hijos){
    archivo.filiaciones.push([madre,hijo,'ramaIsabel']);
    for(const tia of [otraTia,'silviaIsa'])archivo.tios.push([tia,hijo,'ramaIsabel']);
  }
}
for(const a of hijosIsa)for(const b of hijosCris)archivo.primos.push([a,b,'ramaIsabel']);
for(const hija of archivo.familias.hijasDiego.hijos)archivo.tios.push(['daniel',hija,'hijosRios']);
archivo.fuentes.horchateria=['Los helados de Miguelito y sus hijos','La Aldea de Juan Antonio · enero de 2009','El vecino recuerda la horchatería de Miguelito, la formación de Néstor y sus hijos Rayko e Ithaysa.','https://premioseideas.blogspot.com/2009/01/'];
archivo.fuentes.familiaMusical=['Miguel, Néstor y Rayko','BienMeSabe · abril de 2010','La reseña de Eternamente identifica a Néstor José León y Rayko León como hijo y nieto de Miguel León Martín.','https://www.bienmesabe.org/noticia/2010/abril/eternamente-nuevo-trabajo-discografico-del-cantante-ivan-montesdeoca-en-colaboracion-con-el-pianista-rayko-leon'];
archivo.fuentes.entrevistaRayko=['Rayko recuerda a su abuelo','Enrique Mateu · Canarias Cultura · febrero de 2013','Rayko habla del compositor Miguel León Martín y de la etapa de su padre como pianista en Barcelona.','https://canariascultura.com/2013/02/08/rayko-leon-falta-equilibrio-a-la-hora-de-destinar-las-ayudas/'];
archivo.fuentes.leonFamilia=['Los hermanos León y la heladería','Testimonio de Diego','Néstor, Lucía y Carmen eran hermanos. Su padre, Miguelito León, era primo de Faustina. La familia recuerda la heladora junto a la iglesia y al almacén de los Ramos, una posible mudanza a Schamann, las actuaciones nocturnas de Néstor en el sur y el trabajo de Carmen con Gloria en el colegio León.'];
archivo.fuentes.leonHijos=['Los hijos de Néstor','Testimonio de Diego','La familia recuerda a Rayko, al que llama Raico, y a su hermana, que estudió con Daniel.'];
archivo.fuentes.pianoNestor=['Néstor León al piano','Infonortedigital · La Aldea','La crónica de La Trastienda recoge la intervención de Néstor al piano y el homenaje a su trayectoria musical.','https://infonortedigital.com/archive/97459/exito-rotundo-de-la-trastienda-en-la-aldea'];
archivo.fuentes.raykoBio=['Rayko León y su padre Néstor','Solar Latin Club · Salseros de La Aldea','La biografía identifica a Néstor como padre de Rayko y sitúa la creación de Canaribe en 1998.','https://www.solarlatinclub.com/rayko-leon-salseros-de-la-aldea/'];
archivo.fuentes.raykoBanda=['Trayectoria y discografía de Rayko León','Perinké Big Band','El perfil del pianista incluye su trabajo en La Golosina, Gran Canaria Big Band y Canaribe, además del disco Canciones de La Aldea de Néstor José León y Óscar Valencia.','https://www.perinkebigband.com/prnkbb/rayko-leon/'];
archivo.fuentes.colegioLeon=['El colegio León de El Lasso','Canarias Ahora · Las Palmas de Gran Canaria','La crónica sitúa el centro en el barrio de El Lasso. Falta cotejar la etapa en que trabajaron juntas Gloria y Carmen.','https://www.eldiario.es/canariasahora/politica/vox-miente-alimentar-discurso-xenofobo-colegio-leon-no-cerro-alojar-migrantes_1_7339335.html'];
persona('padreLeon','Miguel','León Martín','m',3,'Compositor','aldea',
 'Miguelito era primo de Faustina Ramos León y padre de Néstor, Lucía y Carmen. Componía música canaria. Su nieto Rayko recuerda que le enseñó a apreciar distintos géneros musicales. Tenía una horchatería donde hacía helados artesanales. La familia sitúa la heladora cerca de la iglesia y del almacén de los Ramos, a la salida del casco de La Aldea. Al parecer, la familia se mudó después a Schamann, en Las Palmas.',
 'iglesia plaza pueblo','leonFamilia horchateria familiaMusical entrevistaRayko','Miguelito León · heladora · horchatería');
persona('nestor','Néstor','León','m',4,'Maestro y pianista','aldea',
 'Hermano de Lucía y Carmen. En casa recuerdan que por la noche tocaba en el sur de Gran Canaria. Rayko cuenta que en los años setenta su padre tocó en Barcelona con un conjunto que acompañaba a Celia Cruz. Fue padre de Rayko y de una hija que estudió con Daniel.',
 'charca manchas pueblo','leonFamilia alumno pianoNestor raykoBio leonHijos horchateria familiaMusical entrevistaRayko','Don Néstor · maestro y músico');
persona('luciaLeon','Lucía','León','f',4,'Hermana de Néstor','',
 'Hermana de Néstor y Carmen. Su padre era primo de Faustina Ramos León. La familia recuerda que tenían una heladería.',
 'pueblo plaza','leonFamilia');
persona('carmenLeon','Carmen','León','f',4,'Colegio León','palmas',
 'Hermana de Néstor y Lucía. Diego recuerda que trabajó con su tía Gloria Sánchez Ramos en el colegio León de Las Palmas de Gran Canaria. La prensa sitúa el colegio de ese nombre en El Lasso.',
 'barrio paseo','leonFamilia colegioLeon','Carmen · compañera de Gloria');
persona('rayko','Rayko','León','m',5,'Pianista y arreglista','palmas',
 'Hijo de Néstor León y nieto de Miguel León Martín. Nació en Las Palmas de Gran Canaria y se formó en el Conservatorio Superior de Música de Canarias. En 1998 fundó Canaribe, donde reunió jazz, ritmos afrocubanos y música canaria. También trabajó con la orquesta de salsa La Golosina y como pianista y arreglista de la Gran Canaria Big Band.',
 'paseo catalina','leonHijos raykoBio raykoBanda familiaMusical entrevistaRayko','Raico · Canaribe · La Golosina');
persona('hermanaRayko','Ithaysa','León','f',5,'Hija de Néstor','',
 'Hija de Néstor León y hermana de Rayko. Estudió con Daniel Ríos Sánchez, hermano de Diego. Juan Antonio, vecino de la familia, la recuerda como docente en el Conservatorio de Las Palmas.',
 'barrio paseo','leonHijos horchateria','Compañera de Daniel');
archivo.primos.push(['faustina','padreLeon','leonFamilia']);
for(const id of ['nestor','luciaLeon','carmenLeon'])archivo.filiaciones.push(['padreLeon',id,id==='nestor'?'familiaMusical':'leonFamilia']);
archivo.hermandad.push(['nestor','luciaLeon','leonFamilia'],['nestor','carmenLeon','leonFamilia'],['luciaLeon','carmenLeon','leonFamilia'],['rayko','hermanaRayko','leonHijos']);
archivo.filiaciones.push(['nestor','rayko','raykoBio'],['nestor','hermanaRayko','leonHijos']);
archivo.personas.faustina.fuentes.push('leonFamilia');
archivo.personas.gloriaS.biografia+=' Trabajó con Carmen León en el colegio León de Las Palmas, según recuerda la familia.';
archivo.personas.gloriaS.fuentes.push('leonFamilia','colegioLeon');
archivo.personas.daniel.biografia+=' Su compañera de estudios Ithaysa era hija de Néstor León y hermana del pianista Rayko.';
archivo.personas.daniel.fuentes.push('leonHijos');


relato('pianos','Tres generaciones de músicos y una horchatería','La Aldea y Las Palmas · tres generaciones','charca iglesia','nestor rayko bibiano faustina padreLeon luciaLeon carmenLeon gloriaS hermanaRayko daniel','leonFamilia leonHijos alumno pianoNestor raykoBio raykoBanda colegioLeon horchateria familiaMusical entrevistaRayko',[
  'Francisco Suárez Moreno recordaba una excursión al Charco en 1958 con un maestro llamado Néstor León, sustituto de Papá Juan. La historia de la banda de La Aldea sitúa el nacimiento de Néstor José León Ojeda en 1946. Habría tenido unos doce años en 1958. Falta aclarar si se trata de otro maestro o si la fecha de la excursión es distinta.',
  'En casa recuerdan a Néstor como maestro de día y músico de noche en el sur. Una crónica de La Trastienda lo sitúa al piano en La Aldea. Sus hermanos eran Lucía y Carmen. El padre de los tres era Miguel León Martín, Miguelito, primo de Mamá Faustina. Juan Antonio recuerda los helados que hacía en su horchatería. Diego sitúa la heladora cerca de la iglesia y del almacén de los Ramos, a la salida del casco de La Aldea.',
  'Carmen trabajó con Gloria Sánchez Ramos en el colegio León de Las Palmas. En la generación siguiente, Ithaysa, hija de Néstor, estudió con Daniel. Su hermano Rayko, al que en casa llaman Raico, también se dedicó al piano.',
  'Rayko fundó Canaribe en 1998. Su discografía recoge la participación en Canciones de La Aldea, de Néstor José León y Óscar Valencia, en 2009. También tocó en La Golosina y en la Gran Canaria Big Band.'
], 'La familia recuerda una posible mudanza a Schamann. Las fotos muestran El Charco y la iglesia de La Aldea. Queda por precisar el local de la horchatería.');
archivo.documentos.push(
  {ref:'horchateria',tipo:'voz',lugar:'La Aldea · enero de 2009',nota:'El recuerdo de un cliente de la horchatería y vecino de Néstor.',personas:['padreLeon','nestor','hermanaRayko'],historia:'pianos'},
  {ref:'familiaMusical',tipo:'voz',lugar:'Eternamente · 2010',nota:'Tres generaciones de compositores.',personas:['padreLeon','nestor','rayko'],historia:'pianos'},
  {ref:'entrevistaRayko',tipo:'voz',lugar:'Entrevista · 2013',nota:'El pianista recuerda a su padre y a su abuelo.',personas:['padreLeon','rayko'],historia:'pianos'},
  {ref:'pianoNestor',tipo:'voz',lugar:'La Aldea · La Trastienda',nota:'La crónica del concierto recuerda a Néstor al piano.',personas:['nestor'],historia:'pianos'},
  {ref:'raykoBio',tipo:'voz',lugar:'Salseros de La Aldea',nota:'La biografía del pianista identifica a su padre.',personas:['rayko','nestor'],historia:'pianos'},
  {ref:'raykoBanda',tipo:'voz',lugar:'Perinké Big Band',nota:'Biografía y discografía del pianista.',personas:['rayko'],historia:'pianos'},
  {ref:'colegioLeon',tipo:'registro',lugar:'Las Palmas · El Lasso',nota:'Localización del centro. La relación laboral procede del testimonio familiar.',personas:['carmenLeon','gloriaS'],historia:'pianos'}
);
hito(1998,0,'Rayko funda Canaribe','El pianista crea un grupo que une el jazz con la música afrocubana y canaria.','rayko','','raykoBio','paseo','Trayectoria musical');
archivo.fuentes.casaPaco=['La casa de Paco y el almacén de los Ramos','Recuerdo de Ana María Sánchez Ramos transmitido por Diego','La familia recuerda la venta de una casa de Paco Ramos León en La Aldea a un comprador al que describían como árabe. Ana María cree que su primo Alberto vivió en el almacén. Quedan por identificar la vivienda y la fecha de la venta.'];
archivo.personas.paco.biografia+=' Según el recuerdo familiar, vendió una casa en La Aldea a un comprador al que en casa describían como árabe. Falta identificar la vivienda y fechar la venta.';
archivo.personas.alberto.biografia+=' Su prima Ana María Sánchez Ramos recuerda que, al parecer, Alberto vivió una temporada en el almacén de los Ramos, cerca de la iglesia de La Aldea.';
for(const id of ['paco','alberto','anaMari'])archivo.personas[id].fuentes.push('casaPaco');
for(const id of ['doce','rios']){
  const historia=archivo.historias.find(h=>h.id===id);
  historia.fuentes.push('casaPaco');
  historia.parrafos.push('Ana María recuerda que su primo Alberto, el padre de Estelita y Piedad, pudo vivir en el almacén de los Ramos, junto a la iglesia. En casa también recuerdan que Paco Ramos León, padre de Alberto, vendió una casa en La Aldea. Falta saber si la vivienda y el almacén formaban parte de la misma finca.');
}
archivo.fuentes.maestrosCasa=['Cinco hermanos en la enseñanza','Testimonio de Diego','Mari Lola, Pedro, Ana María, Gloria y Teresa Sánchez Ramos fueron maestros. José Ríos Martín y Ana María Sánchez Ramos son los padres de Diego y Daniel.'];
archivo.fuentes.boeAnaPedro=['Profesores de EGB · Las Palmas','BOE · 9 de febrero de 1979 · pág. 3485','En el tribunal 3, Ana María Sánchez Ramos figura con el número 17 de Matemáticas y Ciencias Naturales. En Ciencias Sociales aparece Pedro Alfonso Sánchez Ramos, número 4.','https://www.boe.es/boe/dias/1979/02/09/pdfs/A03476-03490.pdf#page=10'];
archivo.fuentes.boeGloria=['Profesores de EGB · Área de Filológicas','BOE · 9 de febrero de 1979 · pág. 3484','En el tribunal 3 de Las Palmas figura Gloria Esther Sánchez Ramos, número 14. Falta confirmar si es Gloria, la hermana de Ana María.','https://www.boe.es/boe/dias/1979/02/09/pdfs/A03476-03490.pdf#page=9'];
for(const id of ['marilola','pedroS','anaMari','gloriaS','teresaS']){
  const p=archivo.personas[id];
  const oficio=id==='pedroS'?'maestro':'maestra';
  p.fecha+=' · '+oficio;
  p.alias+=' · '+oficio;
  p.biografia+=' Fue '+oficio+'.';
  p.fuentes.push('maestrosCasa');
}
archivo.personas.teresaS.alias+=' · Teresita';
archivo.personas.anaMari.biografia+=' Con José Ríos Martín, también maestro, tuvo a Diego Javier y Daniel. En el BOE de 1979 figura en el área de Matemáticas y Ciencias Naturales del tribunal 3 de Las Palmas.';
archivo.personas.anaMari.fuentes.push('boeAnaPedro');
archivo.personas.pedroS.fuentes.push('boeAnaPedro');
archivo.personas.gloriaS.fuentes.push('boeGloria');
archivo.personas.hermanoE.fuentes.push('maestrosCasa');
archivo.personas.hermanoE.biografia+=' Ana María, su pareja, también fue maestra.';
archivo.personas.ana.biografia+=' La familia atribuye a Ana María la formación musical de sus doce hijos. El estudio de Sagrario Martínez Berriel identifica a siete que hicieron de la música su profesión.';
archivo.personas.ana.fuentes.push('sagas');
archivo.fuentes.musicaCasa=['La música en casa de los Ramos Barrionuevo','Testimonio de Diego','La familia recuerda a Ana María Barrionuevo Roig, madre de Alberto, como la persona que hizo músicos a sus hijos.'];
for(const id of ['ana','alberto'])archivo.personas[id].fuentes.push('musicaCasa');
archivo.personas.alberto.biografia+=' En casa atribuyen a su madre, Ana María Barrionuevo Roig, la formación musical de los doce hermanos.';
for(const id of ['piano','doce']){
  const historia=archivo.historias.find(h=>h.id===id);
  historia.fuentes.push('musicaCasa','sagas');
  historia.parrafos.push('En la familia recuerdan que fue Ana María Barrionuevo Roig quien hizo músicos a sus doce hijos. Sagrario Martínez Berriel documenta que siete de los hermanos se dedicaron profesionalmente a la música.');
}
const historiaMaestros=archivo.historias.find(h=>h.id==='seis');
historiaMaestros.fuentes.push('maestrosCasa','boeAnaPedro','boeGloria');
historiaMaestros.personas.push('hermanoE');
historiaMaestros.parrafos.push('Cinco de los seis hermanos siguieron la profesión de Papá Juan. Mari Lola, Pedro, Ana María, Gloria y Teresa, a quien llaman Teresita, fueron maestros. José Ríos Martín, pareja de Ana María y padre de Diego y Daniel, también enseñó en EGB.');
historiaMaestros.parrafos.push('En febrero de 1979 el BOE publicó los resultados del concurso-oposición de EGB. En el tribunal 3 de Las Palmas aparecen Ana María Sánchez Ramos en Matemáticas y Ciencias Naturales y su hermano Pedro Alfonso Sánchez Ramos en Ciencias Sociales. En la misma relación figura Gloria Esther Sánchez Ramos. Falta confirmar si era su hermana Gloria.');
archivo.documentos.push(
  {ref:'boeAnaPedro',tipo:'registro',lugar:'Las Palmas · 1979 · pág. 3485',nota:'Ana María, número 17 de Matemáticas y Ciencias Naturales, y Pedro Alfonso, número 4 de Ciencias Sociales.',personas:['anaMari','pedroS'],historia:'seis'},
  {ref:'boeGloria',tipo:'registro',lugar:'Las Palmas · 1979 · pág. 3484',nota:'Gloria Esther Sánchez Ramos, número 14 del área de Filológicas. Identificación pendiente.',personas:['gloriaS'],historia:'seis'}
);
archivo.fuentes.nombresCasa=['Los nombres de los cuatro mayores','Testimonio de Diego Javier Ríos Sánchez','La familia recuerda cómo Faustina y Papá Juan eligieron los nombres de Mari Lola, Juan, Pedro Alfonso y Ana María. El segundo nombre de Pedro coincide con el que figura en el BOE de 1979.'];
const nombresHermanos={
  marilola:'A la primera hija iban a llamarla Ana en recuerdo de la hermana fallecida de Faustina. Papá Juan le puso María Dolores, el nombre de su madre, María Dolores Ojeda. En casa la llamaban Mari Lola.',
  juanS:'Papá Juan le dio a su primer hijo varón el nombre por el que todos lo conocían en casa y en La Aldea.',
  pedroS:'Pedro lleva el nombre de su abuelo paterno, Pedro Sánchez, y de su tío Pedro Sánchez Ojeda, hermano de Papá Juan. Alfonso recuerda al hermano de Faustina que murió en la guerra, según la memoria familiar.',
  anaMari:'El nombre de Ana, que la familia había pensado para Mari Lola, llegó a la cuarta hija. Ana María llevaba así el nombre de su tía materna Ana Ramos León.'
};
for(const [id,recuerdo] of Object.entries(nombresHermanos)){
  const persona=archivo.personas[id];
  persona.biografia+=' '+recuerdo;
  persona.fuentes.push('nombresCasa');
}
archivo.personas.marilola.nombre='María Dolores';
archivo.personas.marilola.nombreFamiliar='Mari Lola';
archivo.personas.pedroS.nombre='Pedro Alfonso';
archivo.personas.pedroS.nombreFamiliar='Pedro';
archivo.personas.pedroS.alias+=' · Pedro Sánchez Ramos';
for(const id of ['bibiano','faustina','doloresO','donPedro','pedroO','anaR','alfonsoR']){
  archivo.personas[id].fuentes.push('nombresCasa');
}
archivo.personas.doloresO.biografia+=' Su hijo Bibiano, a quien llamaban don Juan, eligió el nombre de María Dolores para su primera hija, Mari Lola.';
archivo.personas.anaR.biografia+=' La familia pensó en darle su nombre a Mari Lola y lo recuperó al nacer Ana María.';
archivo.personas.alfonsoR.biografia+=' En casa recuerdan que su sobrino Pedro Alfonso recibió el segundo nombre en su memoria.';
historiaMaestros.fuentes.push('nombresCasa');
historiaMaestros.personas.push('doloresO','donPedro','pedroO','anaR','alfonsoR');
historiaMaestros.parrafos.splice(1,1,
  nombresHermanos.marilola,
  'Juan, el segundo, recibió el nombre por el que todos conocían a su padre, Bibiano Sánchez Ojeda. '+nombresHermanos.pedroS,
  nombresHermanos.anaMari
);
const hijosDeAlberto='Alberto, Paco, Estela Marina y Piedad Desire eran todavía muy pequeños cuando su padre tenía el Oliver en Las Palmas. Más adelante, los cuatro trabajaron con sus padres. Diego también los recuerda trabajando en el sur de Gran Canaria.';
archivo.fuentes.albertoCasa=['Alberto al piano y el trabajo de sus hijos con sus padres','Recuerdo de Diego Javier Ríos Sánchez','Diego recuerda a su tío Alberto tocando varios instrumentos, entre ellos el piano. Cree que también tocaba el violín. '+hijosDeAlberto];
const albertoMusico=archivo.personas.alberto;
albertoMusico.fecha='Músico y compositor';
albertoMusico.alias+=' · piano · compositor';
albertoMusico.fuentes.push('albertoCasa');
albertoMusico.biografia+=' Diego recuerda haber visto a su tío tocar varios instrumentos cuando era niño. Recuerda especialmente el piano y cree que también tocaba el violín.';
archivo.personas.estelita.nombre='Estela Marina';
archivo.personas.estelita.nombreFamiliar='Estelita';
archivo.personas.estelita.alias+=' · Estela Marina';
archivo.personas.piedad.nombre='Piedad Desire';
archivo.personas.piedad.nombreFamiliar='Piedad';
archivo.personas.piedad.alias+=' · Piedad Desiré';
albertoMusico.biografia+=' Sus hijos eran todavía muy pequeños en la época del Oliver. Años después, los cuatro trabajaron con él y con Estela.';
for(const id of hijosEstela){
  archivo.personas[id].fuentes.push('albertoCasa');
  archivo.personas[id].biografia+=' En la época del Oliver, los cuatro hermanos eran todavía muy pequeños. Más adelante trabajó con sus padres. Diego recuerda también el trabajo de sus primos en el sur de Gran Canaria.';
}
archivo.personas.estela.fuentes.push('albertoCasa');
archivo.personas.estela.biografia+=' '+hijosDeAlberto;
const relatoOliver=historiaDe('oliver');
relatoOliver.personas.push(...hijosEstela);
relatoOliver.fuentes.push('albertoCasa');
relatoOliver.parrafos.splice(1,0,'En la época del Oliver, Alberto, Paco, Estela Marina y Piedad Desire eran todavía muy pequeños. Fue años después cuando los cuatro trabajaron con sus padres, Alberto Ramos Barrionuevo y Estela Ríos Martín.');
const relatoAlberto=historiaDe('alberto');
relatoAlberto.titulo='Alberto Ramos Barrionuevo, músico y compositor';
relatoAlberto.fuentes.push('albertoCasa');
relatoAlberto.personas.push(...hijosEstela);
relatoAlberto.parrafos.unshift('De niño, Diego veía a su tío tocar distintos instrumentos. Recuerda el piano y cree que también tocaba el violín. La crónica de la Orquesta Mejías lo identifica como saxofonista y el registro de Furel documenta su faceta de compositor.');
historiaDe('rios').fuentes.push('albertoCasa');
historiaDe('rios').parrafos.push(hijosDeAlberto);
archivo.fuentes.juanSanMateo=['Un maestro llamado Juan Ríos Martín en San Mateo','BOE · 23 de julio de 1965 · pág. 10421','El tribunal de Las Palmas recoge en segundo lugar a Juan Ríos Martín, maestro de San Mateo, entre los nombrados para las escuelas graduadas anejas a las Escuelas del Magisterio. Falta confirmar si era el abuelo de Diego.','https://www.boe.es/boe/dias/1965/07/23/pdfs/A10420-10421.pdf#page=2'];
archivo.fuentes.juanVolante=['Otro registro de Juan Ríos Martín','BOE · 17 de junio de 1958 · lista provisional de maestros volantes','El número 24 de la lista de maestros aprobados en Las Palmas figura con fecha de nacimiento de 3 de octubre de 1934. La fecha permite distinguir esta candidatura de un maestro del mismo nombre que ya figuraba en las oposiciones de 1946.','https://www.boe.es/diario_gazeta/comun/pdf.php?do=1&p=1958%2F06%2F17%2Fpdfs%2FBOE-1958-144.pdf#page=14'];
archivo.fuentes.juan1946=['Un Juan Ríos Martín en las oposiciones de 1946','BOE · 26 de junio de 1946 · número 986','En la relación de maestros aparece Juan Ríos Martín, del tribunal de Las Palmas, con seis años, nueve meses y veintitrés días de servicios interinos.','https://www.boe.es/gazeta/dias/1946/06/26/pdfs/BOE-1946-177.pdf#page=7'];
archivo.personas.juanRios.fuentes.push('juanSanMateo','juanVolante','juan1946');
archivo.personas.juanRios.biografia+=' Los boletines de Las Palmas recogen al menos dos maestros con este nombre. En 1965 aparece uno destinado en San Mateo. Falta comprobar cuál era el abuelo de Diego.';
historiaDe('jose').fuentes.push('juanSanMateo','juanVolante','juan1946');
historiaDe('jose').parrafos.push('En Las Palmas hubo al menos dos maestros llamados Juan Ríos Martín. Uno acumulaba más de seis años de servicios interinos en 1946. Otro, nacido en 1934, aparece en la lista de maestros volantes de 1958. El nombramiento de 1965 menciona a un maestro de San Mateo. El año de nacimiento o una escuela del abuelo ayudarían a identificarlo.');
archivo.fuentes.javierColegio=['Javier León Sosa en la primera promoción del colegio de La Aldea','Infonortedigital · 23 de noviembre de 2024','La crónica reúne dos fotografías. El pie de 1959 nombra a Javier León y el de 2024 a Javier León Sosa. La relación con Isa está confirmada por Diego.','https://infonortedigital.com/art/178444/encuentro-setenta-anos-despues-lo-que-va-de-ayer-a-hoy'];
archivo.fuentes.javierPromocion=['La fotografía de la primera promoción','Francisco Suárez Moreno · El Colegio Libre Adoptado · 2004 · pág. 66','El libro reproduce la foto de agosto de 1959. Sitúa a Javier León entre Ricardo León y Román Segura en la fila de atrás.',colegioAldea+'#page=63'];
archivo.fuentes.javierMagisterio=['Clases en el nuevo edificio de La Palmilla','Francisco Suárez Moreno · El Colegio Libre Adoptado · 2004 · pág. 75','El cronista menciona a un Javier León entre los alumnos de Magisterio que dieron clases puntuales. Solo figura el primer apellido.',colegioAldea+'#page=72'];
archivo.personas.javier.fuentes.push('javierColegio','javierPromocion','javierMagisterio');
archivo.fuentes.galasLeon=['Los hermanos Miguel y Juan León Martín','Néstor José León · Artevirgo · 26 de marzo de 2011','Néstor recuerda a su tío Juan León Martín, hermano de Miguelito. Miguel dirigía la rondalla Alas del Nublo y Juan preparaba las coreografías de los bailes canarios.','https://artevirgo.blogia.com/2011/032601-las-primeras-galas-del-charco-yo-estaba-alli-.php'];
archivo.fuentes.plazaHelados=['La horchatería de Miguelito en la plaza','Francisco Suárez Moreno · Memoria Digital de Canarias · pág. 32','El estudio sobre el comercio en Gran Canaria entre 1890 y 1970 sitúa la horchatería de Miguelito León en La Plaza de La Aldea.','https://mdc.ulpgc.es/files/original/fedf39ef9cd2320b09c3cb09a41ba41faf7f8ff1.pdf#page=32'];
persona('juanLeonM','Juan','León Martín','m',3,'Bailes canarios','aldea',
 'Hermano de Miguel León Martín y tío de Néstor. En las primeras galas del Charco preparaba las coreografías del grupo de bailes canarios. Su sobrino Néstor lo recuerda entre los organizadores de aquellas fiestas.',
 'charco pueblo','galasLeon','Tío de Néstor');
archivo.hermandad.push(['padreLeon','juanLeonM','galasLeon']);
for(const id of ['nestor','luciaLeon','carmenLeon'])archivo.tios.push(['juanLeonM',id,'galasLeon']);
archivo.personas.padreLeon.fuentes.push('galasLeon','plazaHelados');
archivo.personas.padreLeon.biografia+=' Dirigía la rondalla Alas del Nublo. Su hermano Juan preparaba las coreografías de las galas del Charco. El estudio de Francisco Suárez Moreno sitúa la horchatería en La Plaza.';
archivo.personas.nestor.fuentes.push('galasLeon');
historiaDe('pianos').personas.push('juanLeonM');
historiaDe('pianos').fuentes.push('galasLeon','plazaHelados');
historiaDe('pianos').parrafos.push('En las galas del Charco, Miguelito dirigía la rondalla Alas del Nublo y su hermano Juan León Martín preparaba los bailes. Néstor recordó a su tío Juan en una crónica de 2011. La historia comercial de La Aldea sitúa la horchatería en La Plaza.');
archivo.documentos.push(
  {ref:'juan1946',tipo:'registro',lugar:'Las Palmas · 1946',nota:'Maestro con más de seis años de servicios interinos. Identidad por confirmar.',personas:['juanRios'],historia:'jose'},
  {ref:'juanVolante',tipo:'registro',lugar:'Las Palmas · 1958',nota:'Maestro volante nacido en 1934. Identidad por confirmar.',personas:['juanRios'],historia:'jose'},
  {ref:'juanSanMateo',tipo:'registro',lugar:'San Mateo · 1965',nota:'El BOE da el destino del maestro. Falta cotejarlo con la familia.',personas:['juanRios'],historia:'jose'},
  {ref:'galasLeon',tipo:'voz',lugar:'La Aldea · galas del Charco',nota:'Néstor identifica a su tío Juan, hermano de Miguel.',personas:['juanLeonM','padreLeon','nestor'],historia:'pianos'},
  {ref:'plazaHelados',tipo:'registro',lugar:'La Plaza · La Aldea',nota:'La horchatería figura en la historia del comercio insular.',personas:['padreLeon'],historia:'pianos'}
);
archivo.fuentes.juan1964=['Candidatos a las escuelas anejas','BOE · 21 de abril de 1964 · pág. 5027','La relación de admitidos para las escuelas anejas de Las Palmas incluye a Juan Ríos Martín. El nombramiento de 1965 menciona a un maestro de San Mateo con ese nombre.','https://www.boe.es/boe/dias/1964/04/21/pdfs/A05023-05028.pdf#page=5'];
archivo.personas.juanRios.fuentes.push('juan1964');
historiaDe('jose').fuentes.push('juan1964');
archivo.documentos.push({ref:'juan1964',tipo:'registro',lugar:'Las Palmas · 1964',nota:'Lista de aspirantes a las escuelas anejas. Identificación pendiente.',personas:['juanRios'],historia:'jose'});
archivo.personas.luisaSosa.fuentes.push('javierColegio');
archivo.personas.luisaSosa.enlaces=[['javierColegio','Su hijo Javier en 1959 y 2024']];
archivo.personas.javier.enlaces=[['javierColegio','Ver a Javier en las fotos de 1959 y 2024']];
archivo.fuentes.bandaNestor=['Néstor José León Ojeda, director de la banda','Banda de Música Aires de La Aldea · 2001–2021 · pág. 37','La historia de la banda sitúa su nacimiento en La Aldea en 1946 y su etapa como director entre 2005 y 2008.','https://mdc.ulpgc.es/files/original/323f1b9c3781df69f6c1536c915ddedd3d88d72c.pdf#page=36'];
archivo.fuentes.nestorDocente=['Néstor José León Ojeda','Udemy · perfil de docente','El profesor describe su formación en Magisterio, Música y Didáctica, así como su docencia en la Universidad de Las Palmas de Gran Canaria.','https://www.udemy.com/user/nestor13/'];
archivo.fuentes.raykoJazz=['Rayko León Sexteto','Teatro Guiniguada · Gobierno de Canarias','La ficha del concierto sitúa el nacimiento del músico en 1976 y presenta su sexteto y su trayectoria como pianista, arreglista y compositor.','https://www3.gobiernodecanarias.org/cultura/ocio/teatroguiniguada/eventos/rayko-leon-sexteto-dia-internacional-del-jazz/'];
archivo.fuentes.raykoPerfil=['Rayko León · perfil profesional','LinkedIn · Conservatorio Superior de Música de Las Palmas','El pianista enlaza sus espacios musicales en Instagram y YouTube desde su perfil profesional.','https://es.linkedin.com/in/rayko-le%C3%B3n-72004a293'];
archivo.fuentes.raykoInstagram=['Rayko León en Instagram','Enlace del perfil profesional de Rayko','Cuenta musical enlazada desde el perfil profesional de Rayko.','https://www.instagram.com/raykoleonmusic/'];
archivo.fuentes.raykoVideo=['Rayko León en YouTube','Enlace del perfil profesional de Rayko','Canal musical que figura en su perfil profesional.','https://www.youtube.com/@raykoleonmusic9055'];
archivo.personas.nestor.apellidos='León Ojeda';
archivo.personas.nestor.fecha='1946 · maestro y pianista';
archivo.personas.nestor.biografia+=' Dirigió la Banda Aires de La Aldea entre 2005 y 2008. En su perfil docente recuerda su formación en Música y Magisterio y sus clases en la Universidad de Las Palmas de Gran Canaria.';
archivo.personas.nestor.fuentes=archivo.personas.nestor.fuentes.filter(k=>k!=='alumno');
archivo.personas.nestor.fuentes.push('bandaNestor','nestorDocente');
archivo.personas.nestor.enlaces=[['nestorDocente','Retrato y perfil docente'],['bandaNestor','Historia de la banda · pág. 37']];
archivo.personas.rayko.fecha='1976 · pianista y arreglista';
archivo.personas.rayko.biografia+=' El Teatro Guiniguada documenta su trabajo como compositor al frente del Rayko León Sexteto.';
archivo.personas.rayko.fuentes.push('raykoJazz','raykoPerfil','raykoInstagram','raykoVideo');
archivo.personas.rayko.enlaces=[['raykoBanda','Retrato y discografía'],['raykoPerfil','LinkedIn'],['raykoInstagram','Instagram'],['raykoVideo','YouTube']];
archivo.personas.ana.biografia+=' En 1936 fundó con los hermanos León Martín la Agrupación Musical de San Nicolás, conocida como La Estudiantina.';
archivo.personas.ana.enlaces=[['solfeo','La Estudiantina · pág. 13']];
archivo.personas.padreLeon.enlaces=[['galasLeon','Las primeras galas del Charco']];
historiaDe('piano').fuentes.push('solfeo');
historiaDe('pianos').fuentes.push('bandaNestor','nestorDocente','raykoJazz');
historiaDe('pianos').parrafos.push('Néstor José León Ojeda dirigió la Banda Aires de La Aldea de 2005 a 2008. Su hijo Rayko, nacido en 1976, presentó sus composiciones con su sexteto en el Teatro Guiniguada.');
historiaDe('excursion').fuentes.push('bandaNestor');
historiaDe('excursion').nota='El nombre del sustituto procede del recuerdo de un alumno. La biografía de Néstor José León Ojeda sitúa su nacimiento en 1946. Queda por resolver la diferencia de fechas.';
archivo.documentos.push(
  {ref:'bandaNestor',tipo:'registro',lugar:'La Aldea · 2005–2008',nota:'Biografía del director y fecha de nacimiento.',personas:['nestor'],historia:'pianos'},
  {ref:'nestorDocente',tipo:'foto',lugar:'Perfil docente · Udemy',nota:'Retrato del profesor y reseña de su trayectoria.',personas:['nestor'],historia:'pianos'},
  {ref:'raykoJazz',tipo:'registro',lugar:'Teatro Guiniguada · Las Palmas',nota:'Programa del sexteto y biografía del pianista.',personas:['rayko'],historia:'pianos'}
);

archivo.fuentes.raykoRtve=['Rayko en Tenderete','RTVE · 26 de febrero de 2023','El programa presenta al pianista junto al grupo Bejeque y al cantante Sergio Cabrera.','https://www.rtve.es/play/videos/tenderete/tenderete-26-02-2023-grupo-bejeque-rayko-leon/6820674/'];
archivo.fuentes.bandaFoto=['La banda en el Museo de la Música','Aires de La Aldea · 29 de noviembre de 2008 · pág. 42','La fotografía de la inauguración identifica a Néstor José León como director de la banda.','https://mdc.ulpgc.es/files/original/323f1b9c3781df69f6c1536c915ddedd3d88d72c.pdf#page=41'];
archivo.personas.nestor.fuentes.push('bandaFoto');
archivo.personas.nestor.enlaces.push(['bandaFoto','Foto de la banda · 2008']);
archivo.personas.rayko.fuentes.push('raykoRtve');
archivo.personas.rayko.enlaces.push(['raykoRtve','Tenderete · RTVE']);
historiaDe('pianos').fuentes.push('bandaFoto','raykoRtve');
archivo.documentos.push(
  {ref:'bandaFoto',tipo:'foto',lugar:'La Aldea · noviembre de 2008',nota:'La banda en la inauguración del Museo de la Música.',personas:['nestor'],historia:'pianos'},
  {ref:'raykoRtve',tipo:'voz',lugar:'RTVE · 2023',nota:'Rayko León en el programa Tenderete.',personas:['rayko'],historia:'pianos'}
);
archivo.fuentes.juanAscenso=['El número 24 de los maestros volantes','BOE · 24 de junio de 1958','La relación de ascensos identifica a Juan Ríos Martín de Las Palmas con el número 24 de los volantes de 1954. Es una pista para cotejar la lista del 17 de junio.','https://www.boe.es/diario_gazeta/comun/pdf.php?do=1&p=1958%2F06%2F24%2Fpdfs%2FBOE-1958-150.pdf#page=15'];
archivo.fuentes.juanGarachico=['Un maestro en La Caleta de Garachico','BOE · 26 de agosto de 1959','El número 17 de Santa Cruz de Tenerife es Juan Ríos Martín. Recibió licencia para cursar segundo de Filosofía y Letras. No consta si era alguno de los maestros de Las Palmas.','https://www.boe.es/gazeta/dias/1959/08/26/pdfs/BOE-1959-204.pdf#page=9'];
archivo.fuentes.anejaFotos=['La Escuela Aneja de Las Palmas','Universidad de La Laguna · págs. 286 y 287','Fotografías de actividades de matemáticas en 1972 y 1976. Ilustran el entorno escolar. Los pies de foto no identifican a Juan Ríos Martín.','https://wp.ull.es/fpiem/wp-content/uploads/sites/158/2023/07/11_11-hernandez-morales-hernandez-semblanza.pdf#page=34'];
archivo.personas.juanRios.fuentes.push('juanAscenso','juanGarachico','anejaFotos');
historiaDe('jose').fuentes.push('juanAscenso','juanGarachico','anejaFotos');
archivo.documentos.push(
  {ref:'juanAscenso',tipo:'registro',lugar:'Las Palmas · junio de 1958',nota:'Ascenso del maestro volante número 24.',personas:['juanRios'],historia:'jose'},
  {ref:'juanGarachico',tipo:'registro',lugar:'Tenerife · 1959',nota:'Licencia de estudios de un maestro del mismo nombre. Identidad pendiente.',personas:['juanRios'],historia:'jose'},
  {ref:'anejaFotos',tipo:'foto',lugar:'Las Palmas · 1972 y 1976',nota:'Fotografías de contexto de la Escuela Aneja. Juan no aparece identificado.',personas:['juanRios'],historia:'jose'}
);
const despedida=historiaDe('despedida');
despedida.fuentes.push('nombresCasa');
despedida.personas.push('anaMari','marilola');
archivo.personas.faustina.fotos.push('ramos-leon-1936');
archivo.personas.faustina.fuentes.push('hermanos36');
archivo.personas.faustina.biografia+=' Sus hermanos Ana y Antonio fallecieron el 12 de enero de 1936. La banda de La Aldea acompañó su entierro al día siguiente.';
relato('javier','Javier León Sosa y la primera promoción de La Aldea','Colegio Sagrado Corazón de Jesús · 1954–2024','pueblo plaza','javier isabel joseLeonP luisaSosa cristinaIsa silviaIsa pedroCris juliaCris silviaHija daniIsa','javierColegio javierPromocion javierMagisterio ramaIsabel padresJavier',[
  'El 22 de noviembre de 2024, Javier León Sosa posó con sus antiguos compañeros ante el Ayuntamiento de La Aldea. En la fachada, una placa recuerda que allí abrió en julio de 1954 el colegio Sagrado Corazón de Jesús. Habían pasado setenta años.',
  'En la foto del reencuentro, Javier es el segundo por la derecha. Hay otra imagen de la misma promoción, tomada el 15 de agosto de 1959. Acababan de terminar el Bachillerato. En esa foto, Javier está de pie, segundo por la izquierda, entre Ricardo León y Román Segura.',
  'Cuando el colegio se trasladó a La Palmilla hizo falta ampliar el profesorado. El cronista Francisco Suárez Moreno menciona a un Javier León entre los estudiantes de Magisterio que dieron algunas clases. Falta el segundo apellido para atribuirle esa experiencia con seguridad.',
  'Javier León Sosa es hijo de José León del Pino y Luisa Sosa Suárez. Sus hijas Cristina e Isabel León son las que en casa llaman Cris e Isa. Pedro y Julia son hijos de Cris y primos de Silvia de Castro León y Dani, los hijos de Isa. Silvia, hermana de Cris e Isa, es tía de los cuatro.'
], 'La crónica de Infonortedigital reproduce las dos fotografías. Si el PDF de la biblioteca no se abre, la foto de 1959 también está en la página impresa 66 del libro El Colegio Libre Adoptado de San Nicolás de Tolentino, de Francisco Suárez Moreno (2004). Las vistas de La Aldea ilustran el lugar.');
archivo.documentos.push(
  {ref:'javierColegio',tipo:'foto',lugar:'La Aldea · 1959 y 2024',nota:'Javier aparece segundo por la izquierda en la fila de atrás de 1959 y segundo por la derecha en el reencuentro de 2024.',personas:['javier'],historia:'javier'},
  {ref:'javierPromocion',tipo:'foto',lugar:'La Aldea · 1959',nota:'Foto de la primera promoción, con nombres y apellidos al pie. Página impresa 66.',personas:['javier'],historia:'javier'},
  {ref:'javierMagisterio',tipo:'registro',lugar:'La Palmilla · pág. 75',nota:'Se menciona a un Javier León como docente ocasional. Identidad pendiente de cotejo.',personas:['javier'],historia:'javier'}
);
hito(1959,0,'La foto de la primera promoción','El 15 de agosto, Javier León posa con sus compañeros del colegio Sagrado Corazón de Jesús tras terminar el Bachillerato.','javier','aldea','javierPromocion','pueblo','Fotografía');
hito(2024,0,'Javier vuelve al colegio','El 22 de noviembre, el Ayuntamiento recibe a los antiguos alumnos de la primera promoción en el edificio donde estudiaron.','javier','aldea','javierColegio','plaza','Crónica local');

