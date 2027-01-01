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
  familiaRios:['Dos caminos entre los primos','Testimonio familiar','Alberto Ramos Barrionuevo, primo hermano de Ana María Sánchez Ramos, se casó con Estela Ríos Martín. Estela es hermana del padre de la rama Ríos Sánchez. Los cuatro hijos de Estela y Alberto se conocen en la familia como Alberto, Paco, Estelita y Piedad. El orden de nacimiento está pendiente.'],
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
archivo.personas.alberto.biografia+=' Se casó con Estela Ríos Martín, hermana del padre de los primos de la rama Ríos Sánchez. En la familia recuerdan el Oliver, el local que tenía en Las Palmas. A su hijo Alberto lo distinguimos aquí por el nombre de sus padres.';
archivo.personas.alberto.alias+=' · Oliver';
enriquecer('ana','habana epoca11','solfeo araujo');
archivo.personas.ana.biografia+=' En La Aldea fue la primera maestra de solfeo de Venturita Araújo. El cronista sitúa sus primeras clases de solfeo hacia 1928.';
enriquecer('juan',archivo.personas.juan.fotos[0],'solfeo');
persona('estela','Estela','Ríos Martín','f',4,'Rama Ríos','',
  'Estela se casó con el saxofonista Alberto Ramos Barrionuevo. Tuvieron cuatro hijos. Estela y su hermano unen por la rama paterna a dos familias que también están emparentadas a través de Faustina y de Paco Ramos León.',
  'guanarteme pueblo','familiaRios oliverVoz','Estela Ríos');
persona('hermanoE','Hermano','de Estela','m',4,'Rama Ríos','',
  'El hermano de Estela y Ana María Sánchez Ramos son los padres de la otra rama de primos. Su parentesco con Estela explica por qué sus hijos y los de ella son primos hermanos.',
  'guanarteme barrio','familiaRios');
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
archivo.familias.rios={titulo:'Ríos Sánchez',padres:['anaMari','hermanoE'],hijos:[],fuente:'familiaRios'};
archivo.hermandad.push(['hermanoE','estela','familiaRios']);
// El mismo par de abuelos enlaza a todos los primos maternos.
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
relato('doble','Primos por los dos lados','Ramos, Sánchez y Ríos · cuatro generaciones','pueblo guanarteme','anaMari alberto estela hermanoE albertoH pacoH estelita piedad faustina paco ramos magdalena','familiaRios familiaS seis testimonio registro',[
  'Alberto, Paco, Estelita y Piedad son los cuatro hijos de Estela Ríos Martín y Alberto Ramos Barrionuevo. Hay dos caminos para llegar desde ellos a los hijos de Ana María Sánchez Ramos.',
  'El primero es el más corto. Estela y el padre de los Ríos Sánchez son hermanos. Por ese lado, los hijos de uno y otro son primos hermanos.',
  'El segundo camino pasa por La Aldea. Faustina y Paco Ramos León eran hermanos. Sus hijos Ana María Sánchez Ramos y Alberto Ramos Barrionuevo son primos hermanos. Una generación más abajo, los hijos de ambos son primos segundos.',
  'Por eso los mismos cuatro nombres aparecen en las dos historias. La rama paterna comparte abuelos y la materna comparte bisabuelos, Francisco Ramos Díaz y María Magdalena León Llarena.'
], 'Los cuatro hijos se presentan por sus nombres familiares. El orden de las fichas no indica edad.');
relato('cuevas','Vicente y las noches de Las Cuevas','Las Palmas · años sesenta','canteras guanarteme','vicente bibiano marcos pedroO','cuevasVoz cuevasFoto terraza52 salaCuevas baile50 hermanosS',[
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
relato('piso','El piso de arriba','Las Palmas · memoria de los hermanos','barrio isleta','marilola juanS pedroS doloresO anaMari vicente navas','estudios dosAnos seis mariNavas',[
  'En la memoria de la familia, el piso de arriba era el de los estudiantes. Allí se quedaban los tres hijos mayores de don Juan y Faustina, Mari Lola, Juan y Pedro.',
  'Por aquellos años llevaron a la abuela María Dolores a Las Palmas. Su nieta Ana María recuerda los dos años que compartió con ella en La Isleta.',
  'Los recuerdos de los estudios y los de la vida de casada de Mari Lola sirven para separar distintas etapas. Su marido se apellidaba Navas. Falta fechar el matrimonio y ordenar las estancias de cada uno de los hermanos.'
], 'Las fotos sitúan La Isleta, uno de los barrios de este relato. No representan la casa ni el piso de los estudiantes.');
historiaDe('almacen').fuentes.push('etapas');
historiaDe('almacen').parrafos.push('La familia recuerda que, en la etapa en que algunos de los hermanos vivían ya en Las Palmas, tuvieron que empezar a vender el negocio. No se conoce aún la fecha de esas operaciones ni qué parte de la empresa comprendían.');
archivo.historias.unshift(...archivo.historias.splice(nuevasMemorias));
archivo.documentos.unshift(...[
 ['casaFoto','foto','Figuras 6 y 7 · Casa de las Columnas','Arriba se ve al maestro de obras en 1929. Debajo, la fachada años después. El libro llama al edificio casa de Antonio Rosas.','faustina bibiano anaMari marilola','columnas'],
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

archivo.hitos.sort((a,b)=>a.inicio-b.inicio);
archivo.hitos.forEach(h=>h.clave=h.titulo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'));

