'use strict';

// Nombres y vínculos aportados por Diego. Los apellidos deducidos se presentan
// por separado, con su explicación. Las imágenes de lugar ilustran el entorno.
{
  const P=archivo.personas, F=archivo.familias;
  const memoria=(id,titulo,texto)=>archivo.fuentes[id]=[titulo,'Testimonio de Diego Javier Ríos Sánchez',texto];
  memoria('mariNavas','Mari Lola y Francisco Navas','Diego identifica al marido de María Dolores Sánchez Ramos, Mari Lola, como Francisco Navas. Sus hijos son Francisco Navas Sánchez y Gustavo Navas Sánchez.');
  memoria('casaGustavo','Gustavo, Marisa y los hijos de Gustavo','Gustavo Navas Sánchez está casado con Marisa. Diego identifica a Alicia y Carlos como hijos de Gustavo.');
  memoria('rosadelias','Las dos Rosadelias y Ricardo Juan','Juan Sánchez Ramos, hermano de Ana María, está casado con Rosadelia. Sus hijos son Rosadelia y Ricardo Juan.');
  memoria('oliviaCasa','Pedro, Marina y Olivia','Diego nombra a Marina como esposa de Pedro Alfonso Sánchez Ramos y a Olivia como hija de ambos.');
  memoria('gloriaPepe','Gloria, Pepe y sus dos hijos','Gloria Sánchez Ramos se casó con José Llinás, a quien llaman Pepe. Tuvieron a Gloria y Pablo.');
  memoria('tresHijasTeresa','Las tres hijas de Teresa','Teresa Sánchez Ramos tuvo a las gemelas Yurena y Desire con su primera pareja, Pepín. Después tuvo a Raquel García Sánchez con Toni.');
  memoria('nietasTeresa','Las tres nietas de Teresa','Diego identifica a Paula y Victoria como hijas gemelas de Yurena y a Inés como hija de Desire.');
  memoria('ochoRios','Los hermanos Ríos Martín','Diego recuerda a Juan, hermano mayor de su padre José, a Piedad, a quien llaman Piede, a Carmen, a Lola, a Estela, a Saro, a Manolo y a Alicia. Alicia fue la hermana que falleció.');
  memoria('hijosEstelita','Alberto y Alicia, hijos de Estelita','Estela Marina, a quien Diego llama Estelita, es madre de Alberto y Alicia.');
  memoria('hermanasRios','Carmen y Lola, dos hermanas','Diego distingue a Piede, Carmen, Lola, Estela y Saro entre las hermanas de José. También recuerda a Alicia, fallecida.');
  memoria('inglaterraRios','El recuerdo de Inglaterra','A Diego le suena que sus tías Carmen y Lola emigraron a Inglaterra. En el relato familiar no constan la ciudad ni las fechas.');
  const nombresRios='Juan Antonio, José, Piedad, Carmen, Dolores, Estela, Saro, Manolo y Alicia';
  const fotosCasa='';
  const fotosRios='canteras bahia';
  const apuntar=(id,ref)=>{
    if(!P[id].fuentes.includes(ref))P[id].fuentes.push(ref);
  };
  function ficha(id,nombre,apellidos,sexo,nivel,detalle,ref,biografia,fotos,alias=''){
    persona(id,nombre,apellidos,sexo,nivel,detalle,'',biografia,fotos,ref,alias);
    if(!fotos){P[id].fotos=[];P[id].sinRetrato=true}
  }
  function proponer(ids,forma,motivo){
    for(const id of ids)P[id].propuesta={forma,motivo};
  }

  Object.assign(P.navas,{nombre:'Francisco',apellidos:'Navas',fecha:'Marido de Mari Lola',
    alias:'Francisco Navas · marido de Mari Lola',
    biografia:'Francisco Navas se casó con María Dolores Sánchez Ramos, Mari Lola, la mayor de los seis hermanos. Sus hijos son Francisco Navas Sánchez y Gustavo Navas Sánchez. Por Gustavo es abuelo de Alicia y Carlos.'});
  P.marilola.biografia=P.marilola.biografia.replace('Se casó con Navas.','Se casó con Francisco Navas. Sus hijos son Francisco Navas Sánchez y Gustavo Navas Sánchez.');
  ficha('franciscoNavas','Francisco','Navas Sánchez','m',5,'Hijo de Mari Lola','mariNavas',
    'Francisco Navas Sánchez lleva el nombre de su padre, Francisco Navas. Es hijo de Mari Lola y hermano de Gustavo Navas Sánchez. Alicia y Carlos son sus sobrinos.',fotosCasa,'Francisco hijo · hijo de Mari Lola');
  ficha('gustavo','Gustavo','Navas Sánchez','m',5,'Hijo de Mari Lola','mariNavas casaGustavo',
    'Gustavo Navas Sánchez y su hermano Francisco son hijos de Mari Lola y Francisco Navas. Gustavo está casado con Marisa. Es padre de Alicia y Carlos.',fotosCasa,'Gustavo Navas · hijo de Mari Lola');
  ficha('marisa','Marisa','','f',5,'Esposa de Gustavo','casaGustavo',
    'Marisa está casada con Gustavo Navas Sánchez, hijo de Mari Lola y Francisco Navas.',fotosCasa,'Marisa · esposa de Gustavo');
  ficha('aliciaNavas','Alicia','','f',6,'Hija de Gustavo','casaGustavo mariNavas',
    'Alicia y su hermano Carlos son hijos de Gustavo Navas Sánchez. Sus abuelos paternos son Mari Lola y Francisco Navas.',fotosCasa,'Alicia de Gustavo · Navas');
  ficha('carlosNavas','Carlos','','m',6,'Hijo de Gustavo','casaGustavo mariNavas',
    'Carlos es hijo de Gustavo Navas Sánchez y hermano de Alicia. Su tío Francisco y su abuelo Francisco comparten nombre.',fotosCasa,'Carlos de Gustavo · Navas');

  P.juanS.biografia+=' Se casó con Rosadelia y tuvieron dos hijos, Rosadelia y Ricardo Juan.';
  ficha('rosadelia','Rosadelia','','f',4,'Esposa de Juan','rosadelias',
    'Rosadelia se casó con Juan Sánchez Ramos, el segundo de los seis hijos de Bibiano y Faustina. Su hija también se llama Rosadelia. Su hijo es Ricardo Juan.',fotosCasa,'Rosadelia madre · mujer de Juan');
  ficha('rosadeliaHija','Rosadelia','','f',5,'Hija de Juan','rosadelias',
    'Rosadelia lleva el mismo nombre que su madre. Su padre es Juan Sánchez Ramos y su hermano es Ricardo Juan.',fotosCasa,'Rosadelia hija · hija de Rosadelia');
  ficha('ricardoJuan','Ricardo Juan','','m',5,'Hijo de Juan','rosadelias',
    'Ricardo Juan es hijo de Juan Sánchez Ramos y Rosadelia. Su hermana se llama Rosadelia, como su madre.',fotosCasa,'Ricardo Juan · hijo de Rosadelia');
  proponer(['rosadeliaHija','ricardoJuan'],'Sánchez','Sánchez es el primer apellido de su padre, Juan Sánchez Ramos. La familia ha dado los nombres de pila de los dos hijos.');

  P.pedroS.biografia+=' Se casó con Marina y tuvieron una hija, Olivia.';
  ficha('marinaPedro','Marina','','f',4,'Esposa de Pedro','oliviaCasa',
    'Marina es la esposa de Pedro Alfonso Sánchez Ramos. Son los padres de Olivia.',fotosCasa,'Marina de Pedro · madre de Olivia');
  ficha('olivia','Olivia','','f',5,'Hija de Pedro y Marina','oliviaCasa',
    'Olivia es hija de Marina y del maestro Pedro Alfonso Sánchez Ramos. Por su padre es nieta de Bibiano Sánchez Ojeda y Faustina Ramos León.',fotosCasa,'Olivia · hija de Pedro');
  proponer(['olivia'],'Sánchez','Sánchez es el primer apellido de su padre, Pedro Alfonso Sánchez Ramos. Diego recuerda a su prima por su nombre de pila.');

  P.gloriaS.biografia=P.gloriaS.biografia.replace('Era maestra.','Era maestra. Se casó con José Llinás, Pepe, y tuvieron a Gloria y Pablo.');
  ficha('pepeLlinas','José','Llinás','m',4,'Pepe · esposo de Gloria','gloriaPepe',
    'En casa lo llaman Pepe. José Llinás se casó con Gloria Sánchez Ramos. Sus hijos son Gloria y Pablo.','guanarteme paseo','Pepe Llinás · Pepe · José Llinàs');
  ficha('gloriaHija','Gloria','','f',5,'Hija de Gloria y Pepe','gloriaPepe',
    'Gloria lleva el nombre de su madre, la maestra Gloria Sánchez Ramos. Su padre es José Llinás, Pepe, y su hermano es Pablo.','guanarteme paseo','Gloria hija · hija de Pepe');
  ficha('pablo','Pablo','','m',5,'Hijo de Gloria y Pepe','gloriaPepe',
    'Pablo y Gloria son hijos de José Llinás y Gloria Sánchez Ramos. Por su madre son nietos de Bibiano y Faustina.','guanarteme paseo','Pablo · hijo de Pepe');
  proponer(['gloriaHija','pablo'],'Llinás Sánchez','Los dos apellidos se han deducido de los primeros de José Llinás y Gloria Sánchez Ramos. Falta confirmar cómo los usan sus hijos.');

  P.teresaS.biografia+=' Con Pepín, su primera pareja, tuvo a las gemelas Yurena y Desire. Más tarde, con Toni, tuvo a Raquel García Sánchez. Sus nietas son Paula, Victoria e Inés.';
  ficha('pepin','Pepín','','m',4,'Primera pareja de Teresa','tresHijasTeresa',
    'Pepín fue la primera pareja de Teresa Sánchez Ramos, Teresita. Son los padres de las gemelas Yurena y Desire.',fotosCasa,'Pepín · padre de las gemelas');
  ficha('toni','Toni','','m',4,'Pareja de Teresa','tresHijasTeresa',
    'Toni y Teresa Sánchez Ramos son los padres de Raquel García Sánchez.',fotosCasa,'Toni · padre de Raquel');
  ficha('yurena','Yurena','','f',5,'Gemela de Desire','tresHijasTeresa nietasTeresa',
    'Yurena y su hermana gemela Desire son hijas de Teresa Sánchez Ramos y Pepín. Por parte de madre tienen otra hermana, Raquel García Sánchez. Yurena también tuvo gemelas, Paula y Victoria.',fotosCasa,'Yurena · madre de Paula y Victoria');
  ficha('desire','Desire','','f',5,'Gemela de Yurena','tresHijasTeresa nietasTeresa',
    'Desire es hija de Teresa Sánchez Ramos y Pepín. Es hermana gemela de Yurena y hermana de Raquel García Sánchez por parte de madre. Su hija se llama Inés.',fotosCasa,'Desire · Desirée · madre de Inés');
  ficha('raquelGarcia','Raquel','García Sánchez','f',5,'Hija de Teresa y Toni','tresHijasTeresa',
    'Raquel García Sánchez es hija de Teresa Sánchez Ramos y Toni. Sus hermanas mayores por parte de madre son las gemelas Yurena y Desire.',fotosCasa,'Raquel de Teresa · hija de Toni');
  ficha('paula','Paula','','f',6,'Gemela de Victoria','nietasTeresa tresHijasTeresa',
    'Paula y Victoria son gemelas. Su madre, Yurena, también tiene una hermana gemela, Desire. Inés es su prima.',fotosCasa,'Paula · hija de Yurena');
  ficha('victoria','Victoria','','f',6,'Gemela de Paula','nietasTeresa tresHijasTeresa',
    'Victoria y su hermana gemela Paula son hijas de Yurena. Su abuela Teresa es la menor de los seis hermanos Sánchez Ramos.',fotosCasa,'Victoria · hija de Yurena');
  ficha('ines','Inés','','f',6,'Hija de Desire','nietasTeresa tresHijasTeresa',
    'Inés es hija de Desire, sobrina de Yurena y Raquel García Sánchez y prima de Paula y Victoria. Su abuela materna es Teresa Sánchez Ramos.',fotosCasa,'Inés · hija de Desire');

  for(const [id,nombre,sexo,detalle,bio,alias] of [
    ['juanRioHijo','Juan','m','Hermano mayor de José','Juan lleva el nombre de su padre, el maestro Juan Ríos Martín. Es el hermano mayor de José Ríos Martín y tío de Diego y Daniel.','Juan hijo · hermano mayor de José'],
    ['piede','Piedad','f','Piede · hermana de José','En casa la llaman Piede. Su madre, Piedad Martín Sosa, también se llamaba Piedad. Su sobrina Piedad Desire es hija de su hermana Estela.','Piede · tía Piedad'],
    ['carmenRios','Carmen','f','Hermana de José','Carmen es hermana de José Ríos Martín, el padre de Diego y Daniel. Su hermana Dolores es la tía Lola. Al recordar a Carmen y Lola, Diego piensa en Inglaterra. Cree que las dos emigraron allí.','Tía Carmen · Ríos'],
    ['lolaRios','Dolores','f','Lola · hermana de José','En casa la llaman Lola. Es hija de Juan Ríos Martín y Piedad Martín Sosa. Su hermano mayor era el inspector Juan Antonio. Al morir él, El Día la nombró como Lola y Canarias 7 como Dolores. Diego cree que tanto Carmen como Lola emigraron a Inglaterra.','Lola Ríos Martín · tía Lola · hermana de Carmen'],
    ['saro','Rosario','f','Saro · hermana de José','Saro es hermana de José Ríos Martín.','Saro · Ríos'],
    ['manoloRios','Manolo','m','Hermano de José','Manolo es hermano de José y Estela Ríos Martín. Por José es tío de Diego y Daniel, y por Estela, de Alberto, Paco, Estelita y Piedad Desire.','Tío Manolo · Ríos'],
    ['aliciaRios','Alicia','f','Hermana de José · fallecida','Alicia fue una de las hermanas de José Ríos Martín. Diego la recuerda como la hermana que falleció. En la generación de los bisnietos de Juan y Piedad hay otra Alicia, hija de Estelita.','Tía Alicia · hermana fallecida']
  ])ficha(id,nombre,'',sexo,4,detalle,'ochoRios padresRios',bio,fotosRios,alias);
  const riosNuevos=['juanRioHijo','piede','carmenRios','lolaRios','saro','manoloRios','aliciaRios'];
  proponer(riosNuevos.filter(id=>id!=='juanRioHijo'),'Ríos Martín','Apellidos propuestos a partir de sus hermanos Juan, José y Estela y de la pareja Juan Ríos Martín y Piedad Martín Sosa.');
  P.juanRios.biografia='Juan Ríos Martín fue maestro de escuela. Él y Piedad Martín Sosa fueron padres de '+nombresRios+'. Juan, el hermano mayor de José, llevaba el nombre de su padre. José también fue maestro. Diego recuerda que su abuelo pudo enseñar en Tasarte o en Tasartico, en La Aldea de San Nicolás.';
  P.piedadM.biografia='En esta familia hay tres generaciones con el nombre de Piedad. Piedad Martín Sosa es la abuela de Diego. A su hija Piedad la llaman Piede y una de las hijas de Estela se llama Piedad Desire. En la familia de Juan y Piedad crecieron '+nombresRios+'.';
  P.hermanoE.biografia=P.hermanoE.biografia.replace('y hermano de Estela.','y hermano de Juan, Piede, Carmen, Lola, Estela, Saro, Manolo y Alicia. Juan Antonio era mayor que José.');
  P.estela.biografia+=' Entre sus hermanos están Juan, José, Piede, Carmen, Lola, Saro, Manolo y Alicia. Su hija Estelita es madre de Alberto y Alicia.';
  P.estelita.biografia+=' Es madre de Alberto y Alicia.';
  ficha('albertoEstelita','Alberto','','m',6,'Hijo de Estelita','hijosEstelita familiaRios',
    'Alberto y su hermana Alicia son hijos de Estelita. En esta rama hay otros dos Albertos, su abuelo, el músico Alberto Ramos Barrionuevo, y su tío, hermano de Estelita.','guanarteme playa07','Alberto de Estelita · hijo de Estela Marina');
  ficha('aliciaEstelita','Alicia','','f',6,'Hija de Estelita','hijosEstelita familiaRios',
    'Alicia y su hermano Alberto son hijos de Estela Marina, Estelita. Sus abuelos maternos son Estela Ríos Martín y Alberto Ramos Barrionuevo.','guanarteme playa07','Alicia de Estelita · hija de Estela Marina');

  for(const id of ['marilola','navas'])apuntar(id,'casaGustavo');
  for(const [id,ref] of [['juanS','rosadelias'],['pedroS','oliviaCasa'],['gloriaS','gloriaPepe'],['teresaS','tresHijasTeresa'],['teresaS','nietasTeresa'],['estelita','hijosEstelita'],['alberto','hijosEstelita'],['estela','hijosEstelita']])apuntar(id,ref);
  for(const id of ['juanRios','piedadM','hermanoE','estela','diego','daniel'])apuntar(id,'ochoRios');
  for(const id of ['yurena','desire','pepin','toni','raquelGarcia','paula','victoria','ines','rosadelia','ricardoJuan','rosadeliaHija','marinaPedro','olivia','pepeLlinas','gloriaHija','pablo','franciscoNavas','gustavo'])apuntar(id,'seis');
  P.diego.biografia=P.diego.biografia.replace('La hermana de su padre, Estela,','Estela, una de las hermanas de su padre,');
  P.marilola.alias+=' · María Dolores Sánchez Ramos';
  P.piede.nombreFamiliar='Piedad (Piede)';
  P.pepeLlinas.nombreFamiliar='José (Pepe)';

  // Las uniones y las filiaciones se registran por separado cuando se cita
  // a un solo progenitor. El matrimonio de Gustavo no atribuye la maternidad.
  Object.assign(F.navas,{titulo:'Mari Lola y Francisco',hijos:['franciscoNavas','gustavo']});
  Object.assign(F.riosMartin,{hijos:['juanRioHijo','hermanoE','piede','carmenRios','lolaRios','estela','saro','manoloRios','aliciaRios'],
    porHijo:Object.fromEntries(riosNuevos.map(id=>[id,'ochoRios']))});
  Object.assign(F,{
    juanRosadelia:{titulo:'Juan y Rosadelia',padres:['juanS','rosadelia'],hijos:['rosadeliaHija','ricardoJuan'],fuente:'rosadelias'},
    pedroMarina:{titulo:'Pedro y Marina',padres:['pedroS','marinaPedro'],hijos:['olivia'],fuente:'oliviaCasa'},
    gloriaPepe:{titulo:'Gloria y Pepe',padres:['gloriaS','pepeLlinas'],hijos:['gloriaHija','pablo'],fuente:'gloriaPepe'},
    teresaPepin:{titulo:'Teresa y Pepín',padres:['pepin','teresaS'],hijos:['yurena','desire'],fuente:'tresHijasTeresa',union:'pareja',gemelas:true},
    teresaToni:{titulo:'Teresa y Toni',padres:['teresaS','toni'],hijos:['raquelGarcia'],fuente:'tresHijasTeresa',union:'pareja'},
    yurena:{titulo:'Las hijas de Yurena',padres:['yurena'],hijos:['paula','victoria'],fuente:'nietasTeresa',gemelas:true},
    desire:{titulo:'La hija de Desire',padres:['desire'],hijos:['ines'],fuente:'nietasTeresa'},
    matrimonioGustavo:{titulo:'Gustavo y Marisa',padres:['gustavo','marisa'],hijos:[],fuente:'casaGustavo'},
    hijosGustavo:{titulo:'Los hijos de Gustavo',padres:['gustavo'],hijos:['aliciaNavas','carlosNavas'],fuente:'casaGustavo'},
    hijosEstelita:{titulo:'Los hijos de Estelita',padres:['estelita'],hijos:['albertoEstelita','aliciaEstelita'],fuente:'hijosEstelita'}
  });
  for(const id of F.teresaPepin.hijos)archivo.hermandad.push([id,'raquelGarcia','tresHijasTeresa','materna']);

  memoria('primasRios','Las tres primas Ríos','Diego confirma los apellidos de sus hijas, Ana Ríos Quiñones y Julia Ríos Quiñones, y aporta el nombre de la hija de su hermano Daniel, Laura Ríos.');
  ficha('lauraRios','Laura','Ríos','f',6,'Hija de Daniel','primasRios hijosRios',
    'Laura Ríos es hija de Daniel Ríos Sánchez y sobrina de Diego Javier Ríos Sánchez. Sus primas Ana Ríos Quiñones y Julia Ríos Quiñones comparten con ella dos abuelos maestros, José Ríos Martín y Ana María Sánchez Ramos.','pueblo paseo','Laura · hija de Daniel');
  F.hijaDaniel={titulo:'Daniel y Laura',padres:['daniel'],hijos:['lauraRios'],fuente:'primasRios'};
  for(const id of F.hijasDiego.hijos){
    P[id].apellidos='Ríos Quiñones';
    P[id].biografia+=' Laura Ríos, hija de su tío Daniel, es su prima.';
  }
  P.daniel.biografia+=' Es padre de Laura Ríos y tío de Ana Ríos Quiñones y Julia Ríos Quiñones.';
  P.diego.biografia+=' Su hermano Daniel tiene una hija, Laura Ríos.';
  for(const id of ['anaHija','juliaHija','diego','daniel','raquel','anaMari','hermanoE'])apuntar(id,'primasRios');

  memoria('oficiosRios','El piano, el periodismo y la ingeniería de software',
    'Diego Javier Ríos Sánchez es ingeniero de software. Su mujer, Raquel Quiñones Pereira, es periodista. Su hermano Daniel Ríos Sánchez es pianista y profesor de piano.');
  for(const [id,profesion] of [['daniel','Pianista y profesor de piano'],['raquel','Periodista'],['diego','Ingeniero de software']]){
    Object.assign(P[id],{profesion,fecha:profesion});
    apuntar(id,'oficiosRios');
  }
  P.raquel.biografia='Raquel Quiñones Pereira es periodista. Está casada con Diego Javier Ríos Sánchez, ingeniero de software. Sus hijas son Ana Ríos Quiñones y Julia Ríos Quiñones.';
  P.daniel.biografia='Daniel Ríos Sánchez es pianista y profesor de piano. '+P.daniel.biografia;
  P.diego.biografia='Diego Javier Ríos Sánchez es ingeniero de software. '+P.diego.biografia.replace('Hijo de José','Es hijo de José');

  memoria('riosTenerife','Los Ríos en Tenerife',
    'Diego confirma que su hermano Daniel es el profesor de piano de Arona. También recuerda que en Tenerife viven Félix y otros hijos de su tío Juan Ríos, hermano mayor de José.');
  memoria('emisorasRaquel','Las emisoras de Raquel',
    'Diego confirma que su esposa, la periodista Raquel Quiñones Pereira, trabajó en Onda Cero y en Canarias Radio.');

  memoria('dosJuanRios','Juan y Juan Antonio, padre e hijo',
    'Diego identifica al inspector de enseñanza Juan Antonio Ríos Martín como su tío Juan, hijo mayor del maestro Juan Ríos Martín y de Piedad Martín Sosa. Recuerda que a su padre, José, le llevaba pocos años.');
  memoria('felixProfesor','La rama de Tenerife',
    'Diego reconoce al profesor y antiguo decano de Filología de La Laguna, Félix Juan Ríos Torres, como hijo de su tío Juan Antonio y primo suyo.');
  memoria('biocoFamilia','Bioco, hijo de Juan Antonio',
    'Diego recuerda a Bioco como hijo de su tío Juan Antonio Ríos Martín en una segunda relación.');
  ficha('felixRios','Félix Juan','Ríos Torres','m',5,'Catedrático de Literatura','riosTenerife ochoRios felixProfesor',
    'Félix Juan Ríos Torres es hijo de Juan Antonio Ríos Martín y nieto del maestro Juan Ríos Martín y de Piedad Martín Sosa. Es primo de Diego y Daniel. Bioco es su hermano por parte de padre.\n\nEn la Universidad de La Laguna, Félix ha enseñado a leer y comparar obras literarias. Fue nombrado profesor titular en 1996 y estuvo al frente del Decanato de Filología. En 2024 presentó, con Ramón Hernández Armas, un monográfico sobre la vida y la identidad en las islas. En diciembre de 2025 obtuvo la cátedra de Teoría de la Literatura y Literatura Comparada.','','Félix Ríos Torres · Félix de Juan · Filología · Universidad de La Laguna · Tenerife');
  Object.assign(P.felixRios,{lugar:'laguna',profesion:'Catedrático de Teoría de la Literatura y Literatura Comparada'});
  ficha('bioco','Bioco','','m',5,'Hijo de Juan Antonio','biocoFamilia dosJuanRios',
    'Bioco es hijo de Juan Antonio Ríos Martín, el hermano mayor de José. Nació de una segunda relación de Juan Antonio. Es hermano de Félix por parte de padre y primo de Diego y Daniel.','','Bioco · hijo de Juan Ríos');
  F.hijosJuanRios={titulo:'Juan Antonio y sus hijos',padres:['juanRioHijo'],hijos:['felixRios','bioco'],
    fuente:'riosTenerife',porHijo:{bioco:'biocoFamilia',felixRios:'felixProfesor'}};
  Object.assign(P.juanRioHijo,{nombre:'Juan Antonio',apellidos:'Ríos Martín',fecha:'1934 · Inspector',profesion:'Inspector de enseñanza',nacimiento:'3 de octubre de 1934',lugar:'tenerife',
    alias:'Tío Juan · Juan hijo · hermano mayor de José · padre de Félix y Bioco · inspección de enseñanza',
    biografia:'Juan Antonio Ríos Martín fue el primer hijo del maestro Juan Ríos Martín y de Piedad Martín Sosa. En casa le decían Juan, igual que a su padre. Era el hermano mayor de José.\n\nNació el 3 de octubre de 1934. En septiembre de 1974 lo nombraron inspector de Enseñanza Primaria. Su destino abarcaba La Gomera y El Hierro. En 1979 y 1983 presidió en Santa Cruz de Tenerife tribunales del área de Ciencias Sociales.\n\nSu hijo Félix Juan Ríos Torres fue decano de Filología en la Universidad de La Laguna. De una segunda relación nació Bioco.'});
  P.juanRios.alias+=' · Juan padre · maestro de escuela';
  P.juanRios.biografia=P.juanRios.biografia.replace('Juan, el hermano mayor de José, llevaba el nombre de su padre.','En octubre de 1934 nació su primer hijo, Juan Antonio Ríos Martín, que más tarde sería inspector de enseñanza.');
  P.piedadM.biografia+=' El mayor de sus hijos, Juan Antonio Ríos Martín, nació el 3 de octubre de 1934. En Tenerife, su nieto Félix Juan Ríos Torres fue decano de Filología.';
  for(const id of ['felixRios','juanRioHijo','piedadM','juanRios','daniel','diego'])apuntar(id,'felixProfesor');
  for(const id of ['juanRios','piedadM','juanRioHijo','hermanoE','felixRios'])apuntar(id,'dosJuanRios');
  for(const id of ['juanRioHijo','felixRios'])apuntar(id,'biocoFamilia');
  F.riosMartin.porHijo.juanRioHijo='dosJuanRios';
  P.daniel.biografia+=' Su primo Félix Juan Ríos Torres es hijo de su tío Juan Antonio Ríos Martín. Parte de la familia de ambos vive en Tenerife.';
  for(const id of ['daniel','diego','juanRioHijo','hermanoE','juanRios','piedadM'])apuntar(id,'riosTenerife');
  apuntar('raquel','emisorasRaquel');
  P.daniel.biografia=P.daniel.biografia.replace('Daniel y su hermano Diego',
    'Al terminar sus estudios de música en 2004 trabajaba en un bar de Santa Brígida. El primer ayuntamiento que respondió a su currículum fue el de Arona. En el programa de la Feria del Libro de 2013 figura al piano, junto al violinista Todor Konstantinov. Daniel y su hermano Diego');
  P.daniel.enlaces=[['arona23','Daniel en El Fraile · Entrevista'],['arona13','Feria del Libro de Arona · Programa']];
  P.raquel.biografia+=' Trabajó en Onda Cero y en Canarias Radio. Con el equipo de Onda Cero compartió dos premios en 2005 y 2006. En 2016, el Colegio de Médicos de Las Palmas reconoció su trabajo en la radio. En 2025 presentó «8BITS», una serie sobre tecnología y salud. Su reportaje «Al volante tasa cero» fue finalista del premio de seguridad vial de la Fundación Línea Directa.';
  P.raquel.enlaces=[['r8bits','8BITS · La Radio Canaria'],['raquel26','Finalistas de la Fundación Línea Directa']];
  P.diego.biografia=P.diego.biografia.replace('En Altia trabaja con datos.','En Altia trabaja como ingeniero de datos. En octubre de 2024 firmó «NiFi en acción», un artículo sobre el intercambio de datos entre aplicaciones.');
  P.diego.enlaces.push(['altia24','NiFi en acción · Altia']);

  // Para recorrer los primos y tíos de las nuevas ramas conservamos primero
  // las relaciones ya atestiguadas, en especial el parentesco doble.
  archivo.fuentes.primosFamilia=['Los primos de las dos ramas','Parentesco deducido',
    'Los hijos de dos hermanos son primos entre sí. Las fichas de sus padres recogen los testimonios de cada familia.'];
  archivo.fuentes.tiosFamilia=['Los hermanos de cada progenitor','Parentesco deducido',
    'El vínculo se obtiene de la filiación de la persona y la hermandad de su padre o de su madre.'];
  const clave=(a,b)=>[a,b].sort().join('/');
  const primos=new Set(archivo.primos.map(([a,b])=>clave(a,b)));
  const tios=new Set(archivo.tios.map(([a,b])=>clave(a,b)));
  const hijosDe=id=>Object.values(F).filter(f=>f.padres.includes(id)).flatMap(f=>f.hijos);
  for(const hermanos of [F.sanchez.hijos,F.riosMartin.hijos,F.estela.hijos,F.navas.hijos,F.rios.hijos,
    [...F.teresaPepin.hijos,...F.teresaToni.hijos]]){
    for(const padre of hermanos)for(const hijo of hijosDe(padre)){
      for(const familiar of hermanos)if(familiar!==padre){
        if(!tios.has(clave(familiar,hijo))){
          archivo.tios.push([familiar,hijo,'tiosFamilia']);
          tios.add(clave(familiar,hijo));
        }
        for(const primo of hijosDe(familiar))if(!primos.has(clave(primo,hijo))){
          archivo.primos.push([hijo,primo,'primosFamilia']);
          primos.add(clave(primo,hijo));
        }
      }
    }
  }

  P.teresaS.biografia=P.teresaS.biografia.replace(/Su padre, don Juan,.*?El Barrio\. Fue maestra\./,
    'Como su padre, Bibiano Sánchez Ojeda, se dedicó a la enseñanza. En la foto de los maestros de La Aldea de 1936 la familia reconoce a su padre junto a su abuelo materno, Francisco Ramos Díaz.');
  const piso=historiaDe('piso');
  piso.parrafos=piso.parrafos.map(t=>t.includes('de apellido Navas')?
    'En el piso de arriba, Mari Lola era todavía una de los tres estudiantes. Años después se casó con Francisco Navas. Uno de sus hijos se llama Francisco Navas Sánchez y el otro, Gustavo Navas Sánchez.':t);
  for(const id of ['navas','franciscoNavas','gustavo'])if(!piso.personas.includes(id))piso.personas.push(id);

  relato('nombresPrimos','Los nombres de los primos','Dos generaciones de los Sánchez Ramos',
    '','marilola navas franciscoNavas gustavo marisa aliciaNavas carlosNavas juanS rosadelia rosadeliaHija ricardoJuan pedroS marinaPedro olivia gloriaS pepeLlinas gloriaHija pablo anaMari teresaS',
    'seis mariNavas casaGustavo rosadelias oliviaCasa gloriaPepe',[
      'En casa de Juan Sánchez Ramos había dos Rosadelias. Una era su mujer. La otra, su hija, hermana de Ricardo Juan. Algo parecido pasaba en casa de su hermana Gloria Sánchez Ramos. La maestra y José Llinás, a quien todos llaman Pepe, tuvieron a Gloria y a Pablo.',
      'Con Mari Lola, la mayor de los seis hermanos, el nombre que se repite es Francisco. Se casó con Francisco Navas y se lo pusieron también a uno de sus hijos, Francisco Navas Sánchez. Su hermano es Gustavo Navas Sánchez, casado con Marisa. Una generación más abajo están Alicia y Carlos, los hijos de Gustavo.',
      'A Pedro Alfonso Sánchez Ramos y a su mujer, Marina, les corresponde otra rama de los primos. Su hija se llama Olivia. Pedro y sus hermanos Mari Lola, Juan, Ana María, Gloria y Teresa son los seis hijos de Bibiano Sánchez Ojeda y Faustina Ramos León.'
    ]);
  relato('ochoRios','Los hermanos Ríos Martín','La familia de Juan y Piedad','canteras bahia',
    'juanRios piedadM juanRioHijo hermanoE piede carmenRios lolaRios estela saro manoloRios aliciaRios diego daniel alberto estelita albertoH albertoEstelita aliciaEstelita anaMari raquel anaHija juliaHija lauraRios felixRios',
    'padresRios ochoRios hermanasRios inglaterraRios hijosRios familiaRios hijosEstelita familiaDiego primasRios riosTenerife',[
      'Diego recuerda a dos Juan en la familia de su padre. Uno era su abuelo, Juan Ríos Martín, maestro de escuela. El otro era su tío Juan, hermano mayor de José. También había dos Piedades. La abuela se llamaba Piedad Martín Sosa. A su hija, la tía de Diego, la llaman Piede.',
      'Cuando Diego repasa los nombres de sus tías, le salen como se decían en casa. Piede, Carmen, Lola, Estela y Saro. También recuerda a Alicia, la hermana que murió. Con Juan Antonio y José estaba Manolo.',
      'Estela se casó con el músico Alberto Ramos Barrionuevo. A su hija Estela Marina, prima de Diego y Daniel, la llaman Estelita. Ella tiene dos hijos, Alberto y Alicia. Ese Alberto comparte nombre con su abuelo y con uno de sus tíos. Alicia lo comparte con la hermana de su abuela.',
      'Por la rama de José y Ana María están las tres primas Ríos. Diego y Raquel Quiñones Pereira son los padres de Ana Ríos Quiñones y Julia Ríos Quiñones. Daniel, el hermano de Diego, es el padre de Laura Ríos. Las tres son bisnietas de Juan Ríos Martín y Piedad Martín Sosa.',
      'Dos ramas de los hermanos Ríos llevan hasta Tenerife. Una pasa por José, cuyo hijo Daniel enseña piano en Arona. La otra pasa por su hermano mayor, Juan. Entre los hijos de Juan que viven en la isla está Félix, primo de Daniel.'
    ]);
  relato('dosGemelas','Dos generaciones de gemelas','Las hijas y las nietas de Teresa','guanarteme paseo',
    'teresaS pepin toni yurena desire raquelGarcia paula victoria ines','seis tresHijasTeresa nietasTeresa',[
      'Yurena es gemela y también madre de gemelas. Su hermana gemela se llama Desire. Sus hijas son Paula y Victoria.',
      'La historia empieza con Teresa Sánchez Ramos, la pequeña de los seis hijos de Bibiano Sánchez Ojeda y Faustina Ramos León. Con Pepín, su primera pareja, tuvo a Yurena y a Desire. Más adelante, con Toni, tuvo a Raquel García Sánchez, hermana de las dos por parte de madre.',
      'Desire tuvo a Inés. Para Paula y Victoria, Inés es su prima. Para Teresa, las tres son sus nietas. Así se repite en casa de su hija Yurena lo que Teresa vivió al nacer las dos primeras.'
    ]);
  // Para estos relatos las personas son la ilustración. Cada nombre abre su ficha.
  const esquemas={
    nombresPrimos:{titulo:'Nombres que se repiten',ramas:[
      ['Madre e hija','rosadelia','rosadeliaHija'],
      ['Padre e hijo','navas','franciscoNavas'],
      ['Madre e hija','gloriaS','gloriaHija']
    ],portada:['rosadelia','juanS','gloriaS']},
    ochoRios:{titulo:'Los hijos de Juan y Piedad',ramas:[
      ['Los padres','juanRios','piedadM'],['Los hermanos',...F.riosMartin.hijos]
    ],portada:['juanRios','piedadM','hermanoE']},
    dosGemelas:{titulo:'Dos parejas de gemelas',ramas:[
      ['Hijas de Teresa y Pepín','yurena','desire'],['Hijas de Yurena','paula','victoria']
    ],portada:['teresaS','yurena','desire']}
  };
  for(const [id,esquema] of Object.entries(esquemas)){
    const h=historiaDe(id);
    h.esquema=esquema;
    h.fotos=[];
  }
  memoria('casaAbuelos','La casa de los abuelos en La Aldea',
    'Diego reconoce en la fotografía de la fachada de la Casa de las Columnas la casa de sus abuelos en La Aldea.');
  for(const id of ['bibiano','faustina'])apuntar(id,'casaAbuelos');
  const columnas=historiaDe('casaColumnas');
  columnas.fuentes.push('casaAbuelos');
  columnas.parrafos.push('Al ver la fachada terminada, Diego reconoció la casa de sus abuelos en La Aldea. Para él, la verja y las columnas pertenecen a la historia de Papá Juan y Faustina.');
  archivo.fotos['casa-columnas-fachada'].texto+=' Diego identifica esta fachada como la de la casa de sus abuelos en La Aldea.';

  const juan=historiaDe('juanRios');
  juan.parrafos[0]=juan.parrafos[0].replace('la familia de la que vienen José y Estela','una familia en la que crecieron Juan Antonio, José, Piede, Carmen, Lola, Estela, Saro, Manolo y Alicia');
  juan.fuentes.push('ochoRios');

  // La fecha que comparten las listas enlaza documentos. El testimonio
  // que identifica al inspector permite unir ese registro a la familia.
  const ocho=historiaDe('ochoRios');
  ocho.personas.push('bioco');
  ocho.fuentes.push('dosJuanRios','biocoFamilia','felixProfesor','inspector74','catedraFelix');
  ocho.parrafos[0]='En casa de los Ríos había dos Juan. El abuelo de Diego, Juan Ríos Martín, era maestro. Su hijo mayor, Juan Antonio Ríos Martín, llegó a ser inspector de enseñanza. Diego recuerda que le llevaba pocos años a José, su padre. También había dos Piedades. La abuela se llamaba Piedad Martín Sosa. A su hija, la tía de Diego, la llaman Piede.';
  ocho.parrafos[4]='Dos ramas de los hermanos Ríos llevan hasta Tenerife. Una pasa por José, cuyo hijo Daniel enseña piano en Arona. La otra pasa por su hermano mayor, Juan Antonio. Su hijo Félix Juan Ríos Torres, primo de Daniel, es catedrático en la Universidad de La Laguna.';
  ocho.parrafos.push('Entre los hijos de su tío Juan Antonio, Diego recuerda también a Bioco, nacido de una segunda relación. Félix y Bioco son primos de Diego y Daniel.');
  juan.personas.push('juanRioHijo','felixRios','bioco');
  juan.fuentes.push('dosJuanRios','ingresoJose','basesJose','edadEGB','listaEGB75','felixProfesor','biocoFamilia','inspector74','inspectorIslas');
  juan.parrafos.splice(1,0,'El hijo mayor llevaba el primer nombre y los dos apellidos de su padre. En familia también lo llamaban Juan. En la orden que lo nombró inspector de enseñanza, entre Juan y Ríos aparece un segundo nombre. Es Juan Antonio Ríos Martín, el tío de Diego, nacido el 3 de octubre de 1934.');
  juan.parrafos.splice(11,2,
    'En 1955 aparece otro aspirante en Las Palmas, en el grupo de hijos o huérfanos de maestros. La lista de marzo de 1958 lo sitúa cuarto en su provincia, con 16,50 puntos. En junio conserva los puntos, pero ahora es el número 24 de la lista general. En la última columna se lee su fecha de nacimiento, el 3 de octubre de 1934.',
    'La misma fecha se vuelve a leer en la relación de inspectores de septiembre de 1974. Esta vez aparece el nombre completo de Juan Antonio Ríos Martín. Diego reconoce al inspector que trabajó en La Gomera y El Hierro como su tío Juan.',
    'En junio de 1946 el hijo tenía once años. Aquel mes, el maestro número 986 ya llevaba seis años, nueve meses y veintitrés días de servicio interino. Es imposible que la lista se refiera al hijo. ¿Era el padre? La fecha encaja con un maestro cuyo primer hijo nació en 1934. El boletín no nombra a Piedad ni a los hijos.',
    'Cuando José ingresó en el cuerpo de EGB, en diciembre de 1974, su hermano mayor acababa de cumplir cuarenta años. Solo habían pasado tres meses desde el nombramiento de Juan Antonio como inspector. La fecha de ingreso de José no dice a qué edad empezó a enseñar.',
    'Queda otra pista en Gran Canaria. En julio de 1965, un maestro de San Mateo llamado Juan Ríos Martín consiguió plaza en una escuela aneja de Las Palmas. La convocatoria pedía una hoja de servicios. En ella podrían leerse, uno detrás de otro, los pueblos donde había enseñado.');
  juan.piezas={1:['juan-antonio-1974-inspector'],3:['tasarte-1950','tasartico-1950'],9:['juan-1946'],10:['juan-sep46','juan-oct46'],11:['juan-mar58','juan-volantes-1958'],12:['juan-antonio-1974-gomera-hierro']};
  juan.relacionados=['inspectorFilologia','ochoRios','jose','aulaTasarte'];
  const pistasVolante=['juan55','juanMar58','juanVolante','juanAscenso','juanEscalafon59'];
  for(const ref of pistasVolante){
    apuntar('juanRioHijo',ref);
    const doc=archivo.documentos.find(d=>d.ref===ref);
    if(doc)doc.personas=['juanRioHijo'];
    for(const c of archivo.recortes.filter(c=>c.ref===ref)){
      c.personas=['juanRioHijo'];
      c.pendiente=true;
    }
  }
  archivo.cotejos.unshift({
    estado:'familiar',titulo:'El abuelo y su hijo mayor',
    texto:'Diego reconoce en el inspector de 1974 a su tío Juan Antonio, hijo del maestro Juan Ríos Martín y de Piedad Martín Sosa.',
    fuentes:['dosJuanRios','ochoRios','inspector74','inspectorIslas']
  });
  const hitoVolante=archivo.hitos.find(h=>h.fuente==='juan55');
  hitoVolante.otras=['juanMar58','juanVolante','inspector74'];
  const corte55=archivo.recortes.find(c=>c.ref==='juan55');
  recorteEnAlbum(corte55,'juanRios','El grupo de hijos de maestros de Las Palmas','11 de octubre de 1955','Pág. 4 del PDF');
  hitoVolante.foto=corte55.fichero;
  juan.piezas[11]=[corte55.fichero,...juan.piezas[11]];
  const volante=archivo.cotejos.find(c=>c.titulo==='El grupo de maestros volantes');
  volante.texto='El Juan de las listas de maestros se apellida Ríos Martín y nació el 3 de octubre de 1934, igual que el inspector de 1974. Los 16,50 puntos y los compañeros permiten seguirlo de una lista a otra. La primera serie omite Antonio.';
  volante.fuentes.push('inspector74','inspectorIslas','sesionVolantes');
  archivo.cotejos.push({
    estado:'documentado',titulo:'Dos nombramientos en el mismo trimestre',
    texto:'El 11 de septiembre de 1974, cuando lo nombraron inspector, Juan Antonio tenía 39 años. Cumplió 40 el 3 de octubre. Su hermano José ingresó en el cuerpo de EGB el 23 de diciembre. Las fechas permiten comparar sus carreras, pero no calcular la edad exacta de José.',
    fuentes:['inspector74','inspectorIslas','ingresoJose','boeJose']
  });
  const rios=historiaDe('rios');
  rios.parrafos[1]=rios.parrafos[1].replace('tuvieron a José y a Estela.', 'fueron los padres de José y Estela, los dos hermanos que unen las ramas de esta historia.');
  rios.parrafos[2]=rios.parrafos[2].replace('Los seis primos','Estos seis primos');
  rios.fuentes.push('ochoRios');
  archivo.historias.splice(3,0,...archivo.historias.splice(-3));

  relato('inspectorFilologia','De las escuelas de dos islas a la Facultad de Filología','La Gomera, El Hierro y Tenerife · 1934–2025',
    'felix-ull juan-antonio-1974-gomera-hierro','juanRioHijo felixRios juanRios piedadM hermanoE bioco daniel diego','dosJuanRios felixProfesor biocoFamilia ingresoJose boeJose juanVolante',[
      'El 24 de julio de 2025, en una sala de la Universidad de La Laguna, Virginia Martín Dávila defendió su tesis sobre cómo se cuenta una isla en las novelas canarias. Junto a ella, en la fotografía de aquel día, está uno de sus directores, Félix Juan Ríos Torres. El padre de Félix fue inspector de enseñanza. Su abuelo, maestro.',
      'El abuelo de Félix era el maestro Juan Ríos Martín. Su hijo mayor, Juan Antonio Ríos Martín, nació el 3 de octubre de 1934. En casa le llamaban Juan a secas. En el boletín que lo nombró inspector de Enseñanza Primaria hay que buscar el número 45.',
      'El 16 de septiembre de 1974, junto a su nombre solo se leía Santa Cruz de Tenerife. Dos semanas después, el boletín volvió a imprimir el renglón. La corrección añadía las dos islas que Juan Antonio tendría a su cargo, La Gomera y El Hierro.',
      'Aquel diciembre su hermano José ingresó en el cuerpo de profesores de EGB. En las convocatorias de 1979 y 1983 Juan Antonio presidió tribunales de Ciencias Sociales en Santa Cruz de Tenerife.',
      'Félix Juan Ríos Torres, primo de Diego y Daniel, siguió en la enseñanza. Bioco, hermano de Félix por parte de padre, nació de una segunda relación.',
      'En agosto de 1996 la Universidad de La Laguna nombró a Félix profesor titular de Teoría de la Literatura. En 2005 ya firmaba como decano de Filología. La memoria del curso 2006–2007 lo sitúa al frente de la Facultad en el campus de Guajara.',
      'Félix volvió muchas veces a la pregunta de qué significa vivir en una isla. Con Ramón Hernández Armas presentó en 2024 un número de la revista Atlántida dedicado a las identidades insulares. En la tesis de Virginia, la pregunta se traslada a las novelas de J. J. Armas Marcelo, Luis León Barreto y Víctor Ramírez, publicadas entre 1978 y 1988.',
      'El último día de 2025 salió en el Boletín Oficial de Canarias su nombramiento como catedrático de Teoría de la Literatura y Literatura Comparada. Entre el primer nombramiento universitario que recoge este álbum y el segundo habían pasado veintinueve años.'
    ]);
  const dosIslas=historiaDe('inspectorFilologia');
  const fuentesIslas=[
    ['inspector74','juanRioHijo','11 de septiembre de 1974','El nombramiento de Juan Antonio','BOE de 16 de septiembre de 1974 · pág. 19018 · n.º 45',
      'En la relación de inspectores de Enseñanza Primaria figura Juan Antonio Ríos Martín, nacido el 3 de octubre de 1934. Diego reconoce en este nombramiento a su tío Juan.','https://www.boe.es/boe/dias/1974/09/16/pdfs/A19018-19018.pdf#page=1','juan-antonio-1974-inspector'],
    ['inspectorIslas','juanRioHijo','30 de septiembre de 1974','Las dos islas de Juan Antonio','BOE n.º 234 · pág. 19893 · corrección del n.º 45',
      'La corrección precisa el destino de Juan Antonio Ríos Martín en la zona comarcal de Gomera-Hierro. La fecha de nacimiento se repite en los dos renglones.','https://www.boe.es/boe/dias/1974/09/30/pdfs/A19893-19894.pdf#page=1','juan-antonio-1974-gomera-hierro'],
    ['jurado79','juanRioHijo','21 de junio de 1979','El tribunal de Ciencias Sociales','BOE · 21 de junio de 1979 · pág. 13896',
      'El inspector técnico de EGB Juan Antonio Ríos Martín figura como presidente del tribunal n.º 1 del turno restringido en Ciencias Sociales.','https://www.boe.es/boe/dias/1979/06/21/pdfs/A13876-13907.pdf#page=21','inspector-1979'],
    ['jurado83','juanRioHijo','13 de junio de 1983','El turno libre en Santa Cruz de Tenerife','BOE · 13 de junio de 1983 · pág. 16414',
      'El tribunal n.º 3 de Ciencias Sociales aparece presidido por Juan Antonio Ríos Martín, inspector de Educación General Básica del Estado.','https://www.boe.es/boe/dias/1983/06/13/pdfs/A16409-16431.pdf#page=6','inspector-1983-santa-cruz'],
    ['titularFelix','felixRios','1 de agosto de 1996','Profesor titular de Teoría de la Literatura','BOC n.º 120 · 20 de septiembre de 1996 · pág. 8661 · n.º 1597',
      'El encabezamiento de la resolución de la Universidad de La Laguna da el nombre completo del profesor y el área de la plaza.','https://www.gobiernodecanarias.org/boc/1996/120/boc-1996-120-009.pdf#page=1','felix-titular-1996'],
    ['decanoFelix','felixRios','6 de mayo de 2005','Félix firma como decano','BOE n.º 311 · 29 de diciembre de 2005 · pág. 12606',
      'En una resolución de la Universidad de La Laguna se lee el nombre del decano de la Facultad de Filología, Félix Ríos Torres.','https://www.boe.es/boe/dias/2005/12/29/pdfs/B12606-12606.pdf#page=1','felix-decano-2005'],
    ['guajaraFelix','felixRios','Curso 2006–2007','La Facultad de Filología de La Laguna','Universidad de La Laguna · Memoria académica 2006–2007 · pág. 50',
      'El equipo de la Facultad de Filología en el campus de Guajara, con Félix Ríos Torres como decano.','https://riull.ull.es/xmlui/bitstream/item/4362/memo_academica0607.pdf#page=50','felix-filologia-2007'],
    ['islasFelix','felixRios','Mayo de 2024','Identidades insulares, identidades singulares','Revista Atlántida · n.º 15 · págs. 9–12',
      'Félix J. Ríos y Ramón Hernández Armas presentan el monográfico dedicado a la identidad insular, nacido de las jornadas sobre semiótica de la cultura celebradas en La Laguna en 2023.','https://www.ull.es/revistas/index.php/atlantida/es/article/download/6172/4699#page=1','felix-identidades-2024'],
    ['catedraFelix','felixRios','18 de diciembre de 2025','Cátedra de Teoría de la Literatura y Literatura Comparada','BOC n.º 258 · 31 de diciembre de 2025 · pág. 55414',
      'La resolución de la Universidad de La Laguna nombra catedrático a Félix Juan Ríos Torres en el Departamento de Filología Española.','https://sede.gobiernodecanarias.org/boc/boc-a-2025-258-4452.pdf#page=1','felix-catedratico-2025']
  ];
  for(const [ref,id,fecha,titulo,origen,nota,url,archivoLocal] of fuentesIslas){
    documento(ref,dosIslas.id,id,'registro',fecha,titulo,origen,nota,url);
    recorteDeArchivo(archivoLocal,ref,dosIslas.id,id,nota);
  }
  const conVirginia='Virginia Martín Dávila y su codirector Félix Ríos Torres, a la izquierda, en la Universidad de La Laguna. La tesis aborda la identidad en la narrativa canaria entre 1978 y 1988.';
  documento('tesisFelix',dosIslas.id,'felixRios','foto','La Laguna · 24 de julio de 2025',
    'La isla se autodescribe','Universidad de La Laguna · Noticias · 26 de agosto de 2025',conVirginia,'https://www.ull.es/portal/noticias/2025/tesis-semiotica-modelo-identitario-literatura-canaria-transicion/');
  imagenPublicada('felix-ull.jpg','tesisFelix','Crónica de la defensa','inspectorFilologia','Félix Ríos con Virginia Martín Dávila','24 jul 2025','Universidad de La Laguna',conVirginia,'Álbum familiar');
  P.felixRios.fotos=['felix-ull'];
  delete P.felixRios.sinRetrato;
  archivo.fotos['felix-ull'].original='https://www.ull.es/portal/noticias/wp-content/uploads/sites/2/2026/10/Tesis-Virginia-Martin-01.jpg?x57690';
  documento('guiaCriticaFelix',dosIslas.id,'felixRios','registro','La Laguna · Filología',
    'Los estudios de crítica literaria','Universidad de La Laguna · Guía docente','La guía de la asignatura incluye a Félix Juan Ríos Torres en el equipo docente y le asigna los estudios de crítica literaria.','https://www.ull.es/apps/guias/guias/view_guide/20214/');
  documento('autorFelix',dosIslas.id,'felixRios','registro','4 de julio de 2024','La firma de Félix en Atlántida','Universidad de La Laguna · Revista Canaria de Ciencias Sociales',
    'La ficha del artículo da los dos nombres y los dos apellidos de Félix, su universidad y el enlace a su identificador de investigador.','https://www.ull.es/revistas/index.php/atlantida/en/article/view/6172');
  documento('sesionVolantes','juanRios','juanRioHijo','registro','8 de marzo de 1958','Quién repartía las escuelas de los maestros volantes','BOE n.º 58 · pág. 2157 · apartado primero',
    'La Comisión Permanente del Consejo Provincial de Educación debía asignar las escuelas provisionales el segundo sábado a partir de la publicación de la orden. El acuerdo de la comisión de Las Palmas puede contener el primer destino de cada maestro.',
    'https://www.boe.es/gazeta/dias/1958/03/08/pdfs/BOE-1958-58.pdf#page=21');
  recorteDeArchivo('volantes-1958-asignacion-escuela','sesionVolantes','juanRios','juanRioHijo','Los destinos provisionales se decidían en las comisiones provinciales.');
  const inspectorRecorte=archivo.recortes.find(c=>c.ref==='inspectorIslas');
  recorteEnAlbum(inspectorRecorte,dosIslas.id,'Las islas del inspector','30 sep 1974','Pág. 19893',['juanRioHijo']);
  const catedraRecorte=archivo.recortes.find(c=>c.ref==='catedraFelix');
  recorteEnAlbum(catedraRecorte,dosIslas.id,'La cátedra de Félix','31 dic 2025','Pág. 55414');
  dosIslas.piezas={1:['juan-antonio-1974-inspector'],3:['inspector-1979','inspector-1983-santa-cruz'],5:['felix-titular-1996','felix-decano-2005'],6:['felix-identidades-2024'],7:['felix-catedratico-2025']};
  dosIslas.juntoAlParrafo={2:'juan-antonio-1974-gomera-hierro'};
  dosIslas.acceso='inspectorIslas';
  vincularHistoria('inspectorFilologia',['ochoRios','juanRios','jose','oficiosRios']);
  for(const id of ['ochoRios','oficiosRios','jose'])vincularHistoria(id,['inspectorFilologia']);
  for(const id of ['juanRios','piedadM','hermanoE'])apuntar(id,'inspector74');
  archivo.lugares.laguna=['San Cristóbal de La Laguna',-16.315,28.486];
  for(const [anio,titulo,nota,ids,lugar,ref,imagen,otras] of [
    [1934,'El primero de los hermanos Ríos','El 3 de octubre nació Juan Antonio, el hijo mayor de Juan Ríos Martín y Piedad Martín Sosa. La fecha figura en su nombramiento como inspector.','juanRioHijo juanRios piedadM','','inspector74',inspectorRecorte.foto,['dosJuanRios','inspectorIslas']],
    [1974,'Un inspector para La Gomera y El Hierro','El 11 de septiembre nombraron inspector a Juan Antonio Ríos Martín. La corrección del 30 de septiembre precisa las dos islas a su cargo.','juanRioHijo','tenerife','inspectorIslas',inspectorRecorte.foto,['inspector74']],
    [1996,'Félix enseña Teoría de la Literatura','La Universidad de La Laguna nombró profesor titular a Félix Juan Ríos Torres el 1 de agosto.','felixRios','laguna','titularFelix','felix-ull',[]],
    [2005,'El Decanato de Filología','El 6 de mayo Félix firmó una resolución como decano de la Facultad de Filología de La Laguna.','felixRios','laguna','decanoFelix','felix-ull',['guajaraFelix']],
    [2024,'La identidad de las islas','Félix y Ramón Hernández Armas presentaron un monográfico sobre las identidades insulares en la revista Atlántida.','felixRios','laguna','islasFelix','felix-ull',['autorFelix']],
    [2025,'La cátedra de Félix Ríos Torres','El 18 de diciembre la Universidad de La Laguna nombró a Félix catedrático de Teoría de la Literatura y Literatura Comparada.','felixRios','laguna','catedraFelix',catedraRecorte.foto,['tesisFelix']]
  ]){
    hito(anio,0,titulo,nota,ids,lugar,ref,imagen,'Documento');
    Object.assign(archivo.hitos.at(-1),{historia:dosIslas.id,otras});
  }
  ordenarHitos();
  archivo.historias.splice(1,0,archivo.historias.pop());

  const registrosRios=[
    ['volantes52','2 de enero de 1952','Cómo se elegía a un maestro volante','BOE n.º 2 · pág. 12 · artículos 2, 5 y 6','Se reservan plazas para hijos o huérfanos del Magisterio. Los maestros volantes cubrían ausencias de titulares y enseñaban a leer y escribir en las campañas de alfabetización.','https://www.boe.es/gazeta/dias/1952/01/02/pdfs/BOE-1952-2.pdf#page=4'],
    ['solicitud54','10 de diciembre de 1954','Los dos documentos que acompañaban a la solicitud','BOE n.º 344 · pág. 8148 · apartado 3.º, letras b y m','La convocatoria exigía partida de nacimiento del Registro Civil y certificación de la condición de hijo o huérfano del Magisterio para acceder al turno reservado.','https://www.boe.es/gazeta/dias/1954/12/10/pdfs/BOE-1954-344.pdf#page=8'],
    ['traslado54','10 de diciembre de 1954','Adónde se enviaban los expedientes','BOE n.º 344 · pág. 8149 · apartado 15','Se diferencian las plazas de hijos o huérfanos del Magisterio. Las normas disponen el envío al Ministerio de los expedientes y ejercicios de quienes figuran en la propuesta.','https://www.boe.es/gazeta/dias/1954/12/10/pdfs/BOE-1954-344.pdf#page=9'],
    ['recibo55','10 de octubre de 1955','El Ministerio recibe los expedientes','BOE n.º 283 · pág. 6126 · orden de 30 de septiembre','La resolución que precede a la publicación de los resultados deja constancia de la remisión de los expedientes. No identifica qué carpetas se conservan hoy.','https://www.boe.es/gazeta/dias/1955/10/10/pdfs/BOE-1955-283.pdf#page=6'],
    ['alumnosULPGC','Escuela Normal · 1853–1989','Los expedientes de la Escuela Normal','Archivo de la ULPGC · ES 35017 AULPGC / EN-3-3.5','Serie de expedientes de alumnado de la Escuela Normal. La descripción de conjunto no acredita que ninguno de los dos Juan estudiara allí.','https://archivo.ulpgc.es/index.php/en-3-5'],
    ['fichasULPGC','Escuela Normal · alumnado','Las fichas de estudiantes','Archivo de la ULPGC · EN-3-3.1','Las fichas de alumnado se describen por separado de las de personal y pueden ayudar a distinguir dos generaciones.','https://archivo.ulpgc.es/index.php/en-3-1'],
    ['licencia59','5 de junio de 1959','Requisitos para estudiar con licencia','BOE n.º 134 · págs. 8053–8054','La convocatoria de licencias de clase B exigía más de un año de servicios efectivos en propiedad al frente de una escuela nacional y una hoja de servicios certificada.','https://www.boe.es/gazeta/dias/1959/06/05/pdfs/BOE-1959-134.pdf#page=5'],
    ['excombatienteRios','Las Palmas · catálogo del AHPLP','Otro expediente con el mismo nombre','Archivo Histórico Provincial de Las Palmas · 000016156/96','El catálogo describe un expediente de excombatiente bajo el nombre de Juan Ríos Martín. Sin lugar de nacimiento, parentesco ni profesión que lo identifiquen, esta entrada queda fuera de las biografías.','https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/1b8e958ec05b70000000000000001c8c']
  ];
  for(const [ref,fecha,titulo,origen,nota,url] of registrosRios){
    const ficha=ref==='excombatienteRios'?'':ref==='licencia59'?'juanRios':'juanRios juanRioHijo';
    documento(ref,'juanRios',ficha,'registro',fecha,titulo,origen,nota,url);
  }
  for(const [id,ref,pie] of [
    ['volantes-1952-articulo-2','volantes52','El artículo 2 reserva plazas de maestros volantes para hijos o huérfanos del Magisterio.'],
    ['volantes-1952-articulos-5-6','volantes52','A los volantes se les encargaban sustituciones y tareas de alfabetización.'],
    ['volantes-1954-solicitud','solicitud54','La letra b menciona la partida de nacimiento expedida por el Registro Civil.'],
    ['volantes-1954-filiacion','solicitud54','La letra m indica quién podía certificar que el aspirante era hijo del Magisterio.'],
    ['volantes-1954-traslado-expedientes','traslado54','El procedimiento previsto para los expedientes y ejercicios de los opositores.'],
    ['volantes-1955-traslado-ministerio','recibo55','La orden de 1955 confirma el envío de los expedientes al Ministerio.'],
    ['licencia-1959-clase-b','licencia59','Entre los requisitos de la clase B se exigía más de un año en propiedad al frente de una escuela nacional.'],
    ['licencia-1959-hoja-servicios','licencia59','El apartado 11 exige una hoja de servicios certificada por la Delegación Administrativa.'],
    ['licencia-1959-caleta','juanGarachico','Un Juan Ríos Martín figura en La Caleta de Garachico con licencia para cursar segundo de Filosofía y Letras. No consta su filiación.']
  ])recorteDeArchivo(id,ref,'juanRios',ref==='juanGarachico'||ref==='licencia59'?'juanRios':'juanRios juanRioHijo',pie,ref==='juanGarachico');
  juan.parrafos.splice(15,0,
    'Hay una forma de buscar al padre en los papeles del hijo. Para entrar en el turno de hijos del Magisterio había que acompañar la solicitud con una partida de nacimiento y una certificación. La oficina que la expedía debía conocer al progenitor que daba clase o había dado clase allí por última vez.',
    'En 1955 el Ministerio dejó constancia de que se habían remitido los expedientes de los opositores. Si aún se conserva el del cuarto maestro volante de Las Palmas, la partida y la certificación podrían aclarar qué escuela atendía su padre. En la lista de 1958 la plaza definitiva aún no se leía. La escuela provisional la asignaba la comisión provincial.',
    'En agosto de 1959 un maestro de La Caleta de Garachico pidió tiempo para cursar segundo de Filosofía y Letras. Se llamaba Juan Ríos Martín. Para obtener esa licencia había que acreditar más de un año al frente de una escuela en propiedad. En su expediente debía ir también una hoja de servicios.');
  Object.assign(juan.piezas,{15:['volantes-1954-solicitud','volantes-1954-filiacion'],16:['volantes-1955-traslado-ministerio'],17:['licencia-1959-caleta']});
  archivo.cotejos.splice(2,0,{
    estado:'pendiente',titulo:'La partida de nacimiento del aspirante',
    texto:'Los requisitos y el envío de expedientes están documentados. Falta localizar el expediente individual de la convocatoria de 1954 para saber si conserva la partida y la certificación. En el caso de Juan Antonio sería posible comprobar la fecha de 1934 y los nombres de sus padres.',
    fuentes:['solicitud54','traslado54','recibo55','juan55','alumnosULPGC','fichasULPGC']
  });
  const cotejoSanMateo=archivo.cotejos.find(c=>c.titulo==='Garachico y San Mateo');
  cotejoSanMateo.fuentes.unshift('licencia59');
  cotejoSanMateo.texto='La solicitud de licencia de 1959 y la convocatoria de la escuela aneja de 1964 debían incluir sendas hojas de servicios. Podrían corresponder a maestros diferentes. El inventario de personal de la Escuela Normal abarca 1965.';
  juan.acceso='solicitud54';

  documento('cursoInspeccion72',dosIslas.id,'juanRioHijo','registro','5 de octubre de 1972','Los cursos de experiencia en la escuela','BOE · 5 de octubre de 1972 · pág. 17753 · apartado II',
    'La convocatoria de Inspección exigía experiencia al frente de una escuela durante dos cursos escolares como mínimo. No especifica los centros en que trabajó Juan Antonio.','https://www.boe.es/boe/dias/1972/10/05/pdfs/A17753-17754.pdf#page=1');
  documento('pruebasInspector74',dosIslas.id,'juanRioHijo','registro','26 de junio de 1974','El número 45 de las pruebas de Inspección','BOE · 26 de junio de 1974 · págs. 13187–13188',
    'La lista de aprobados en las oposiciones a Inspección ordena los nombres por la puntuación obtenida. Juan Antonio Ríos Martín figura en el puesto 45 con 23,17 puntos.','https://www.boe.es/boe/dias/1974/06/26/pdfs/A13187-13188.pdf#page=2');
  recorteDeArchivo('inspector-1972-experiencia','cursoInspeccion72',dosIslas.id,'juanRioHijo','El apartado II de la convocatoria distingue los requisitos de admisión por titulaciones.');
  recorteDeArchivo('inspector-1974-pruebas','pruebasInspector74',dosIslas.id,'juanRioHijo','El encabezamiento de la lista de aprobados en las pruebas para acceder a la Inspección de Enseñanza Primaria.');
  recorteDeArchivo('inspector-1974-nota','pruebasInspector74',dosIslas.id,'juanRioHijo','La fila 45 de junio de 1974. El nombre y el número son los mismos que en el nombramiento y su corrección de septiembre.');
  dosIslas.parrafos[1]+=' Ya había ocupado el mismo puesto en la relación de aprobados de junio. Junto al nombre de Juan Antonio se leían los 23,17 puntos que obtuvo en las pruebas.';
  dosIslas.piezas[1].unshift('inspector-1974-nota');

  // Las dos páginas de mayo de 2004 permiten leer los nombres de casa junto a los del periódico.
  const hemerotecaULL=(id)=>'https://veda.bbtk.ull.es/details.vm?q=id:'+id+'&lang=es&view=hemeroteca';
  const prensaRios='Los periódicos se han leído a través de los fragmentos de texto del catálogo de la Universidad de La Laguna. Las páginas completas se consultan en la hemeroteca. El reconocimiento automático mezcla a veces las columnas de distintas esquelas.';
  const hijosDelInspector=[
    ['montseRios','Montse','f'],['felixRios','Félix','m'],['lydiaRios','Lydia','f'],['teresitaRios','Teresita','f'],
    ['joseJorgeRios','José Jorge','m'],['manuelHijoJuan','Manuel','m'],['jonayRios','Jonay','m'],['bioco','Bioco','m']
  ];
  const idsDeJuan=hijosDelInspector.map(([id])=>id);
  const hijosNuevos=idsDeJuan.filter(id=>!P[id]);
  for(const [id,nombre,sexo] of hijosDelInspector){
    if(P[id])continue;
    const hija=sexo==='f';
    ficha(id,nombre,'',sexo,5,hija?'Hija de Juan Antonio':'Hijo de Juan Antonio','dosJuanRios',
      nombre+' figura entre los hijos de Juan Antonio Ríos Martín en la esquela que publicó Canarias 7 el 13 de mayo de 2004. '+(id==='manuelHijoJuan'?'Su padre tenía un hermano llamado también Manuel, el tío Manolo. ':'')+
      'Por parte de su padre, sus abuelos eran el maestro Juan Ríos Martín y Piedad Martín Sosa.',
      '',nombre+' · '+(hija?'hija':'hijo')+' del inspector · rama de Juan Antonio');
  }
  proponer([...hijosNuevos,'bioco'],'Ríos','El periódico da los nombres de pila de los hijos de Juan Antonio. Ríos es una propuesta por el primer apellido del padre.');
  Object.assign(F.hijosJuanRios,{hijos:idsDeJuan,fuente:'hijosInspector',fuenteHermanos:'hijosInspector'});
  for(const id of hijosNuevos)F.hijosJuanRios.porHijo[id]='hijosInspector';
  P.lolaRios.nombreFamiliar='Dolores (Lola)';
  for(const id of ['carmenRios','lolaRios']){
    apuntar(id,'hermanasRios');
    apuntar(id,'inglaterraRios');
    F.riosMartin.porHijo[id]='hermanasRios';
  }
  for(const id of ['juanRios','piedadM','hermanoE','juanRioHijo','aliciaRios','estela','piede','saro','manoloRios'])apuntar(id,'hermanasRios');
  P.bioco.alias+=' · Bioko';
  P.bioco.nombreFamiliar='Bioco (Bioko)';
  P.bioco.biografia+=' En la esquela publicada por Canarias 7 su nombre se lee con k, Bioko. Diego lo escribe con c.';
  P.felixRios.biografia+='\n\nEn la esquela de su padre se lee el nombre de Félix entre los de Montse y Lydia.';
  Object.assign(P.juanRioHijo,{fecha:'1934–2004 · Inspector',defuncion:'Mayo de 2004'});
  P.juanRioHijo.biografia+='\n\nJuan Antonio falleció en mayo de 2004, a los 69 años. Canarias 7 nombra en su esquela a Montse, Félix, Lydia, Teresita, José Jorge, Manuel, Jonay y Bioko.';
  Object.assign(P.juanRios,{fecha:'† 2000 · Maestro',profesion:'Maestro de escuela',defuncion:'26 de diciembre de 2000'});
  P.juanRios.biografia+='\n\nMurió en Las Palmas de Gran Canaria el 26 de diciembre de 2000. Según la esquela de Canarias 7 tenía 90 años y era viudo de Piedad Martín Sosa. La edad sitúa su nacimiento entre el 27 de diciembre de 1909 y el 26 de diciembre de 1910.';
  P.piedadM.biografia+=' En la esquela del maestro, publicada en enero de 2001, Juan figura como viudo de Piedad.';
  Object.assign(P.saro,{nombre:'Rosario',genero:'f',fecha:'Saro · hermana de José',nombreFamiliar:'Rosario (Saro)',
    biografia:'En la familia de José se la conoce como Saro. En mayo de 2004, al morir su hermano Juan Antonio, El Día la nombró como en casa. Canarias 7 publicó su nombre, Rosario Ríos Martín.'});
  Object.assign(P.manoloRios,{nombre:'Manuel',nombreFamiliar:'Manuel (Manolo)',fecha:'Manolo · hermano de José'});
  P.manoloRios.biografia='Manuel Ríos Martín es el tío Manolo de Diego. '+P.manoloRios.biografia+' Comparte nombre de pila con uno de los hijos de su hermano Juan Antonio.';
  for(const id of ['saro','manoloRios','piede','lolaRios']){
    P[id].apellidos='Ríos Martín';
    delete P[id].propuesta;
  }
  relato('hijosInspector','Los ocho hijos de Juan Antonio','La familia Ríos · mayo de 2004',
    '','juanRioHijo juanRios piedadM '+idsDeJuan.join(' ')+' hermanoE piede estela saro manoloRios diego daniel',
    'dosJuanRios felixProfesor biocoFamilia ochoRios',[
      'Diego recordaba a Félix, el profesor de La Laguna, y a Bioco, el hijo pequeño de su tío Juan Antonio. En una página de Canarias 7, los dos nombres aparecen junto a los de otros seis hermanos.',
      'El 13 de mayo de 2004 el periódico publicó la esquela del inspector. Después de Montse y Félix venían Lydia y Teresita. Seguían José Jorge, Manuel y Jonay. Cerraba la lista Bioko, escrito con k.',
      'El nombre de Manuel se repite más abajo, entre los hermanos del inspector. Es el tío Manolo de Diego. El que aparece junto a Jonay y José Jorge era su sobrino.',
      'Al comparar la esquela con la que había salido el día anterior en El Día, se reconocen otros nombres de casa. Rosario es Saro. A José, el padre de Diego, lo llaman Pepe. En casa llaman Piede a Piedad Ríos Martín.',
      'La esquela del abuelo, publicada tres años antes, permite leer los dos apellidos que Juan Antonio compartía con su padre, el maestro Juan Ríos Martín, viudo de Piedad Martín Sosa.'
    ],prensaRios+' El orden de los hijos corresponde al de la esquela. El segundo apellido de Félix procede de su ficha universitaria y de la identificación de Diego.');
  const primosJuan=historiaDe('hijosInspector');
  primosJuan.fotos=[];
  primosJuan.esquema={titulo:'La familia de Juan Antonio',ramas:[
    ['Los padres de Juan Antonio','juanRios','piedadM'],['Los hijos de Juan Antonio',...idsDeJuan]
  ],portada:['juanRioHijo','felixRios','bioco']};
  const hijosJuanPadre='juanRioHijo hermanoE piede lolaRios estela saro manoloRios';
  documento('esquelaJuan00','juanRios','juanRios piedadM '+hijosJuanPadre+' anaMari alberto','registro','Las Palmas · 26 de diciembre de 2000',
    'Juan Ríos Martín, viudo de Piedad Martín Sosa','Canarias 7 · 3 de enero de 2001 · pág. 75 · Hemeroteca ULL',
    'La esquela da el 26 de diciembre de 2000, Las Palmas de Gran Canaria y una edad de 90 años. Entre los hijos se lee el nombre de José y entre los hijos políticos, los de Ana María Sánchez y Alberto Ramos. Lectura de fragmentos del índice de prensa.',hemerotecaULL('0000466491'));
  documento('inspectorElDia','hijosInspector',hijosJuanPadre,'registro','Tenerife · mayo de 2004',
    'Los nombres familiares de los hermanos','El Día · 12 de mayo de 2004 · pág. 64 · Hemeroteca ULL',
    'En el aviso del inspector de Educación se leen 69 años y el 4 de mayo. La fecha exacta se conserva como lectura del periódico, pendiente de revisar la página. Entre sus hermanos aparecen Lola, Saro, Manolo y Pepe.',hemerotecaULL('0003373977'));
  documento('hijosInspector','hijosInspector',hijosJuanPadre+' '+idsDeJuan.join(' '),'registro','Mayo de 2004 · familia Ríos',
    'Los ocho nombres de la esquela de Juan Antonio','Canarias 7 · 13 de mayo de 2004 · pág. 96 · Hemeroteca ULL',
    'El texto indexado enumera a ocho hijos y distingue expresamente a los hermanos del fallecido. Nombra además a una tía, Rosario Martín Sosa. La página completa es de consulta presencial.',hemerotecaULL('0000593115'));
  primosJuan.acceso='hijosInspector';
  primosJuan.fuentes.push('esquelaJuan00');
  F.riosMartin.fuente='esquelaJuan00';
  for(const id of ['piede','lolaRios','saro','manoloRios','hermanoE','estela'])F.riosMartin.porHijo[id]='esquelaJuan00';
  const datosJuan=archivo.cotejos.find(c=>c.titulo==='La familia de Juan y Piedad');
  datosJuan.fuentes.push('esquelaJuan00','inspectorElDia','hijosInspector');
  datosJuan.texto='El aviso de Canarias 7 identifica al viudo de Piedad Martín Sosa. Las dos esquelas de 2004 distinguen a su hijo, el inspector, y a la generación de los nietos. Falta la partida de nacimiento del maestro.';
  juan.fuentes.push('hijosInspector','inspectorElDia');
  juan.parrafos.push('El 3 de enero de 2001, Canarias 7 publicó la esquela de Juan Ríos Martín, viudo de Piedad Martín Sosa. Había muerto el 26 de diciembre en Las Palmas de Gran Canaria, a los 90 años.','Con esa edad, el maestro habría nacido entre el 27 de diciembre de 1909 y el 26 de diciembre de 1910. Cuando nació Juan Antonio, su hijo mayor, él tendría 23 o 24 años.');
  juan.nota=[juan.nota,prensaRios].filter(Boolean).join(' ');
  ocho.fuentes.push('esquelaJuan00','inspectorElDia','hijosInspector');
  dosIslas.fuentes.push('inspectorElDia','hijosInspector');
  ocho.parrafos.splice(2,0,
    'Dos de ellas, Carmen y Lola, llevan el recuerdo de Diego fuera de las islas. Le suena que las dos emigraron a Inglaterra.',
    'En mayo de 2004, al morir Juan Antonio, los hermanos se despidieron en dos periódicos. En El Día se lee el nombre de Lola, como la llaman sus sobrinos. En Canarias 7 se lee Dolores Ríos Martín. También Saro, Manolo y Pepe aparecen en las dos páginas, la segunda vez como Rosario, Manuel y José.');
  dosIslas.parrafos.push('Juan Antonio murió en mayo de 2004. Tenía 69 años. Las dos esquelas de aquellos días permiten seguir la historia por la generación de sus ocho hijos.');
  for(const id of ['juanRios','ochoRios','inspectorFilologia'])vincularHistoria(id,['hijosInspector']);
  vincularHistoria('hijosInspector',['inspectorFilologia','ochoRios','juanRios']);
  hito(2000,0,'La despedida del maestro Juan Ríos','El 26 de diciembre murió en Las Palmas de Gran Canaria Juan Ríos Martín. Según Canarias 7 tenía 90 años y era viudo de Piedad Martín Sosa.','juanRios piedadM','palmas','esquelaJuan00','canteras','Esquela de prensa');
  archivo.hitos.at(-1).historia='juanRios';
  hito(2004,0,'Los nombres de los hijos de Juan Antonio','En mayo murió el inspector de Educación. La esquela de Canarias 7 nombra a sus ocho hijos.','juanRioHijo '+idsDeJuan.join(' '),'','hijosInspector','juan-antonio-1974-gomera-hierro','Esquela de prensa');
  Object.assign(archivo.hitos.at(-1),{historia:'hijosInspector',otras:['inspectorElDia']});
  archivo.historias.splice(1,0,archivo.historias.pop());
  ordenarHitos();

  documento('emigracionBritanica','ochoRios','carmenRios lolaRios','registro','Gran Bretaña · años cincuenta a ochenta',
    'Una generación de emigrantes en el Reino Unido','Consejería de Trabajo, Migraciones y Seguridad Social · Reino Unido',
    'La Consejería distingue la corriente de emigración económica que comenzó en los años cincuenta de la del exilio y de las salidas posteriores al ingreso de España en la Comunidad Europea.','https://www.mites.gob.es/mundo/consejerias/reinoUnido/es/ciudadania-espanola/index.html');
  documento('mujeresInglaterra','ochoRios','carmenRios lolaRios','registro','Gran Bretaña · 1962 y 1968',
    'Las mujeres en la emigración española a Gran Bretaña','A. Cortés, B. Moncó y D. Betrisey · Movilidad transnacional de jóvenes españoles y latinoamericanos · págs. 4–5',
    'Las autoras recogen estimaciones de Monferrer y describen cómo llegaban a Gran Bretaña familias, estudiantes y personas que viajaban por trabajo. Las cifras se refieren al conjunto de la emigración.','https://www.fad.es/wp-content/uploads/2019/11/Resumen-Ay_Investigacin_Movilidad.pdf#page=5');
  ocho.parrafos[2]='A Diego le suena que Carmen y Lola emigraron a Inglaterra. De aquel posible viaje aún no sabe el año ni en qué ciudad habrían vivido.';
  ocho.parrafos.splice(3,0,'En los años sesenta, algunos españoles llegaban a Inglaterra con la ayuda de amigos o parientes que se habían instalado allí antes. También había agencias que contrataban en España para trabajar en Londres. Un estudio de la Universidad Complutense calcula que en 1968 vivían en Gran Bretaña unas 80.000 personas de origen español. Una de cada cuatro era mujer.');
  archivo.cotejos.push({estado:'pendiente',titulo:'Carmen y Lola en Inglaterra',texto:'Diego las recuerda como dos hermanas distintas. Las esquelas permiten reconocer a Lola como Dolores. La pista de Inglaterra procede de la familia y aún no hay fechas ni documentos de viaje.',fuentes:['hermanasRios','inglaterraRios','inspectorElDia','hijosInspector','mujeresInglaterra']});
  documento('vocalInspector80','inspectorFilologia','juanRioHijo','registro','Santa Cruz de Tenerife · junio de 1980',
    'Juan Antonio, primer vocal del tribunal','BOE · 13 de junio de 1980 · pág. 13138',
    'El tribunal único del turno restringido de Santa Cruz de Tenerife incluye como primer vocal a Juan Antonio Ríos Martín, inspector técnico de Educación General Básica.',
    'https://www.boe.es/boe/dias/1980/06/13/pdfs/A13122-13147.pdf#page=17');
  recorteDeArchivo('juan-antonio-vocal-1980','vocalInspector80','inspectorFilologia','juanRioHijo','Primer vocal del tribunal del turno restringido. Le precede la presidenta, Matilde García García.');
  dosIslas.piezas[3].splice(1,0,'juan-antonio-vocal-1980');
  documento('charlaInspector','inspectorFilologia','juanRioHijo','registro','La Gomera · mayo de 1980',
    'Una conferencia sobre Radio ECCA','Diario de Avisos · 15 de mayo de 1980 · pág. 12 · Hemeroteca ULL',
    'El anuncio del XV aniversario de Radio ECCA identifica al conferenciante como Juan Antonio Ríos Martín, inspector de zona de EGB de La Gomera y El Hierro.',hemerotecaULL('0005687137'));
  for(const [dia,id,motivo] of [[6,'0004832197','una nueva concepción de la educación'],[13,'0004832544','una educación democrática'],[21,'0004832884','Los profesores piden claridad']]){
    documento('firmaInspector'+dia,'inspectorFilologia','juanRioHijo','registro','Tenerife · agosto de 1987',
      dia===21?motivo:'Una firma en la página de opinión del día '+dia,'Diario de Avisos · '+dia+' de agosto de 1987 · pág. 3 · Hemeroteca ULL',
      'El índice reúne «'+motivo+'», la firma de Juan Antonio Ríos Martín y el cargo de inspector de Educación Básica.'+(dia===21?' En esta página la firma y la nota del cargo llevan asterisco.':''),hemerotecaULL(id));
  }
  dosIslas.parrafos[3]+=' Entre ambas convocatorias, en 1980, fue primer vocal de otro tribunal. En mayo de aquel año, el Diario de Avisos anunció una conferencia suya en La Gomera por los quince años de Radio ECCA.';
  dosIslas.nota='De los artículos de 1987 se han cotejado los fragmentos públicos del índice de la Universidad de La Laguna. Las páginas completas se consultan en la hemeroteca.';
  P.juanRioHijo.biografia+='\n\nEn 1980, Radio ECCA cumplía quince años. El Diario de Avisos anunció una conferencia de Juan Antonio en La Gomera. El periódico lo presentaba como inspector de la zona de La Gomera y El Hierro.';
  hito(1980,0,'Los quince años de Radio ECCA','El 15 de mayo, el Diario de Avisos anunció una conferencia del inspector Juan Antonio Ríos Martín en La Gomera.','juanRioHijo','','charlaInspector','juan-antonio-1974-gomera-hierro','Anuncio de prensa');
  archivo.hitos.at(-1).historia='inspectorFilologia';

  relato('escuelasRios','De El Molledo a Santidad','La Palma, Tenerife y Gran Canaria · 1935–1952',
    'canteras','juanRios juanRioHijo piedadM hermanoE','esquelaJuan00 inspector74 juan1946 juanOct46 tasarteMemoria juanSanMateo',[
      'Una línea de periódico une dos escuelas de islas distintas. Empieza en El Molledo, en Icod, y acaba en Santidad, en Arucas. Entre los dos pueblos, el periódico pone una coma. Delante, el nombre del maestro, Juan Ríos Martín.',
      'Para Diego es un nombre por partida doble. Así se llamaba su abuelo, el marido de Piedad Martín Sosa. Así llamaban también al hijo mayor de los dos, Juan Antonio Ríos Martín. ¿A cuál de ellos le correspondía aquella escuela?',
      'La primera pista está en dos diarios de Tenerife del 27 de diciembre de 1935. Una semana antes había quedado libre, por jubilación, la escuela número 1 de Los Llanos. La junta que se reunió el día 26 nombró a un Juan Ríos Martín para cubrirla como interino. Juan Antonio tenía un año. Su padre, unos veinticinco.',
      'En el verano de 1948, Escuela Azul publicó los destinos definitivos de un concurso. Justo después de la escuela de La Caleta, en Los Silos, se lee el nombre de Juan Ríos Martín. Le adjudicaban la unitaria de El Molledo. Los niños de distintas edades aprendían allí con un solo maestro.',
      'En julio de 1952, la lista de traslados une las dos escuelas. El Molledo aparece ahora como punto de partida. Para leer el destino hay que salvar una errata de imprenta. El periódico escribió «Santidod». En una relación de escuelas de Arucas publicada cuatro años antes se lee «Santidad».',
      'A finales de agosto, la misma revista anunció que los nombramientos de la provincia quedaban firmes y dio las fechas del cambio de escuela. En septiembre ya se leía otro nombre junto a El Molledo, el de Antonio Álvarez Morín.',
      'Cuando se publicó la primera lista de El Molledo, Juan Antonio tenía trece años. Tenía diecisiete en la del traslado. Diego recuerda que su abuelo pudo haber enseñado en Tasarte o en Tasartico. ¿Guardará alguna de esas escuelas un nombramiento donde figuren también los destinos anteriores?'
    ],'El periódico de 1952 permite seguir al maestro de El Molledo hasta la adjudicación de Santidad. El nombramiento de Los Llanos y el de Sobrefoz son pistas separadas. Para identificar al abuelo de Diego falta cotejar su fecha de nacimiento o su filiación con una hoja de servicios.');
  const recorridoRios=historiaDe('escuelasRios');
  const destinosRios=prensaAbierta('escuelasRios',[
    ['0004240536',3,'juan-llanos-vacante','vacanteLlanos35','juanRios','Los Llanos · 20 de diciembre de 1935','La plaza del número 1','La Prensa · 20 de diciembre de 1935 · pág. 3','La jubilación del titular deja vacante la escuela unitaria de niños número 1 de Los Llanos.'],
    ['0004791627',3,'juan-llanos-1935','interinoLlanos35','juanRios','Los Llanos · 26 de diciembre de 1935','Una interinidad en la escuela número 1','La Prensa · 27 de diciembre de 1935 · pág. 3','La junta reunida la víspera nombra para Los Llanos a un maestro que se llama Juan Ríos Martín.',true],
    ['0003991360',2,'juan-gaceta-1935','gacetaLlanos35','juanRios','Tenerife · 27 de diciembre de 1935','El mismo nombramiento en la Gaceta','Gaceta de Tenerife · 27 de diciembre de 1935 · pág. 2','Otra noticia del mismo acuerdo de la junta de autoridades. El nombre aparece al final de la relación de maestros.',true],
    ['0004464751',2,'juan-molledo-1948','molledo48','juanRios','Icod · julio de 1948','La unitaria de El Molledo','Escuela Azul · 20 de agosto de 1948 · pág. 2','La relación definitiva incluye a Juan Ríos Martín. En el encabezado figura la orden de 29 de julio.',true],
    ['0004464643',8,'santidad-plaza-1948','plazaSantidad48','juanRios','Arucas · 1948','Cómo se escribía el nombre de la escuela','Escuela Azul · 20 de abril de 1948 · pág. 8','La lista de la provincia de Las Palmas recoge «Santidad, unitaria, (Arucas)». Es una referencia al lugar.'],
    ['0004465648',5,'arucas-turno-1952','turnoSantidad52','juanRios','Tenerife · julio de 1952','Los plazos del concurso','Escuela Azul · 31 de julio de 1952 · pág. 5','La lista distingue entre consortes y turno voluntario. Las adjudicaciones admitían reclamaciones durante quince días.'],
    ['0004465648',6,'juan-arucas-1952','arucas52','juanRios','De Icod a Arucas · julio de 1952','Dos islas en un renglón','Escuela Azul · 31 de julio de 1952 · pág. 6','La relación da el nombre, la escuela de procedencia en Icod y el destino en Arucas. El topónimo de destino aparece impreso como «Santidod».',true],
    ['0004465666',6,'arucas-cese-1952','ceseSantidad52','juanRios','Tenerife · agosto de 1952','El último día en la escuela de origen','Escuela Azul · 31 de agosto de 1952 · pág. 6','Sin alteraciones en los nombramientos de la provincia. Cese el 31 de agosto y posesión entre el 1 y el 15 de septiembre, con efectos del día 1.'],
    ['0004465675',6,'molledo-relevo-1952','relevoMolledo52','juanRios','Icod · septiembre de 1952','El siguiente nombre en El Molledo','Escuela Azul · septiembre de 1952 · pág. 6','En el número 10 de esta nueva relación aparece Antonio Álvarez Morín para la unitaria de El Molledo.']
  ]);
  otroRecorte(destinosRios.molledo48,'molledo-concurso-1948','Encabezado de la relación definitiva. La orden del 29 de julio apareció en el Boletín del Ministerio el 4 de agosto.');
  for(const [pag,ref,clase,nota] of [
    [5,'concurso48','bases','En el apartado octavo se exigen tres años de servicio en propiedad para el turno voluntario, con una excepción que continúa en la hoja siguiente.'],
    [6,'excepcion48','propiedad','A 31 de diciembre de 1947 bastaba un año a quienes concursaban desde su primer destino en propiedad.']
  ]){
    documento(ref,'escuelasRios','juanRios','registro','Concurso general de 1948',pag===5?'El turno voluntario de 1948':'La excepción del primer destino','BOE · 17 de febrero de 1948 · apartado 8.º',nota,'https://www.boe.es/gazeta/dias/1948/02/17/pdfs/BOE-1948-48.pdf#page='+pag);
    recorteDeArchivo('traslado-1948-'+clase,ref,'escuelasRios','juanRios',nota);
  }
  documento('aneja94','juanRios','juanRios','registro','Las Palmas · 16 de mayo de 1994','La Aneja de Las Palmas cambia de nombre','Boletín Oficial de Canarias · 13 de junio de 1994 · n.º 72 · pág. 3820','Giner de los Ríos fue la nueva denominación de la Aneja de Prácticas de Formación del Profesorado de EGB de Las Palmas. Sirve para localizar el centro citado en la investigación de 1965.','https://www.gobiernodecanarias.org/boc/1994/072/boc-1994-072-043.pdf');
  recorteDeArchivo('aneja-cambio-1994','aneja94','juanRios','juanRios','La orden de 1994 da a la Aneja el nombre de Giner de los Ríos.');
  enPortada(recorridoRios,destinosRios.arucas52,'De una isla a otra','31 de julio de 1952','Pág. 6');
  recorteEnAlbum(destinosRios.interinoLlanos35,'escuelasRios','El interino de Los Llanos','27 de diciembre de 1935','Pág. 3');
  recorteEnAlbum(destinosRios.molledo48,'escuelasRios','La escuela de El Molledo','20 de agosto de 1948','Pág. 2');
  recorridoRios.fotos=recorridoRios.fotos.filter(f=>f!=='canteras');
  recorridoRios.piezas={2:['juan-llanos-vacante','juan-llanos-1935','juan-gaceta-1935'],3:['molledo-concurso-1948','juan-molledo-1948'],4:['arucas-turno-1952','santidad-plaza-1948'],5:['arucas-cese-1952','molledo-relevo-1952']};
  recorridoRios.acceso='arucas52';
  recorridoRios.juntoAlParrafo={};
  archivo.cotejos.push({estado:'pendiente',titulo:'De El Molledo a Santidad',texto:'El nombramiento de 1948 y el traslado de 1952 se pueden enlazar por el nombre y la escuela de origen. El hijo mayor tenía trece años en 1948. No consta la edad del maestro ni una filiación que permita asignar las plazas a su padre.',fuentes:['molledo48','arucas52','relevoMolledo52','inspector74','esquelaJuan00']});
  juan.parrafos.push('En la prensa escolar, un traslado permite seguir el nombre de Juan Ríos Martín desde El Molledo, en Tenerife, hasta Santidad, en Gran Canaria. Juan Antonio tenía trece años cuando se adjudicó la primera plaza. La edad de su padre sí encaja, aunque falta su hoja de servicios.');
  juan.fuentes.push('arucas52','molledo48','interinoLlanos35','hermanasRios','inglaterraRios','mujeresInglaterra','relevoMolledo52');
  for(const id of ['juanRios','aulaTasarte','ochoRios','inspectorFilologia'])vincularHistoria(id,['escuelasRios']);
  vincularHistoria('escuelasRios',['juanRios','aulaTasarte','inspectorFilologia','ochoRios']);
  archivo.historias.unshift(archivo.historias.pop());
  ordenarHitos();

  // La esquela separa expresamente «hermanos» de «tía». No se deduce cuál
  // de los progenitores sería hermano de Rosario ni si lo era por afinidad.
  ficha('rosarioMS','Rosario','Martín Sosa','f',3,'Tía de Juan Antonio','hijosInspector',
    'Rosario Martín Sosa aparece como tía de Juan Antonio Ríos Martín en la esquela que publicó Canarias 7 en mayo de 2004. Unas palabras antes se lee el nombre de otra Rosario, la hermana de Juan Antonio a quien en casa llaman Saro.',
    '','Tía del inspector');
  archivo.tios.push(['rosarioMS','juanRioHijo','hijosInspector']);
  archivo.documentos.find(d=>d.ref==='hijosInspector').personas.push('rosarioMS');
  primosJuan.personas.push('rosarioMS');
  primosJuan.parrafos.push('Al final de la lista de hermanos terminaba el apellido Ríos Martín. Luego venía la tía de Juan Antonio. También se llamaba Rosario, pero sus apellidos eran Martín Sosa.');
  relato('dosRosarios','La hermana y la tía','Los Ríos Martín · Las Palmas y Tenerife',
    '','juanRioHijo saro rosarioMS piedadM juanRios piede lolaRios hermanoE','hijosInspector inspectorElDia esquelaJuan00 hermanasRios',[
      'En la esquela de Juan Antonio Ríos Martín aparecen dos Rosarios. A una la conocemos por su nombre de casa, Saro. Para encontrar a la otra hay que seguir leyendo después de la lista de hermanos.',
      'El Día publicó el aviso el 12 de mayo de 2004. Entre los hermanos nombró a Saro. Al día siguiente, en Canarias 7, se lee Rosario Ríos Martín. Después de José, el último de esa lista, aparece la palabra «tía». Es Rosario Martín Sosa.',
      'La tía tenía los mismos dos apellidos que Piedad Martín Sosa, la madre del inspector. En los periódicos de Las Palmas hay otro lugar donde buscar a esa generación.',
      'En febrero de 1997, La Provincia publicó dos avisos por María Dolores Martín Sosa. Los dos mencionan a Rosario Martín Sosa y a Carmen Martín Naranjo como hermanas y a un Juan Ríos Martín como hermano político. El marido de Piedad también se llamaba así.',
      'Tres años más tarde, el nombre de Carmen Martín Naranjo aparece en Canarias 7. Esta vez a su hermana la llaman Saruca Martín Sosa.',
      'En la familia de Diego, Lola y Saro son hermanas de su padre. Para seguir el rastro de la generación anterior hay que buscar a las otras dos mujeres, María Dolores y Rosario, con los apellidos Martín Sosa.'
    ],prensaRios+' La esquela de 2004 da el parentesco de tía. Para unir a las hermanas de los avisos de 1997 y 2000 con Piedad falta una fuente de filiación.');
  const rosarios=historiaDe('dosRosarios');
  rosarios.fotos=[];
  rosarios.esquema={titulo:'Dos generaciones',ramas:[
    ['La tía y su sobrino','rosarioMS','juanRioHijo'],
    ['Los dos hermanos','juanRioHijo','saro']
  ],portada:['rosarioMS','saro','juanRioHijo']};
  rosarios.acceso='hijosInspector';
  for(const [id,ref,fecha,pag] of [['0001336337','martin22','22 de febrero de 1997',53],['0001336612','martin26','26 de febrero de 1997',61]]){
    documento(ref,'dosRosarios','piedadM juanRios rosarioMS','registro','Las Palmas · '+fecha,'Las hermanas de María Dolores Martín Sosa','La Provincia · '+fecha+' · pág. '+pag+' · Hemeroteca ULL','El fragmento reúne a Rosario Martín Sosa, Carmen Martín Naranjo y un Juan Ríos Martín. La coincidencia de nombres permite plantear un parentesco con Piedad, aún sin acreditar.',hemerotecaULL(id));
  }
  for(const [id,ref,fecha,pag] of [['0000436645','naranjo29','29 de marzo de 2000',92],['0000437407','naranjo04','4 de abril de 2000',88]]){
    documento(ref,'dosRosarios','piedadM rosarioMS','registro','Las Palmas · '+fecha,'Saruca, hermana de Carmen Martín Naranjo','Canarias 7 · '+fecha+' · pág. '+pag+' · Hemeroteca ULL','El índice de la hemeroteca dice Saruca Martín Sosa. Esa forma del nombre se conserva en esta noticia, sin convertirla en apodo de la tía del inspector.',hemerotecaULL(id));
  }
  documento('martinSosa13','dosRosarios','rosarioMS','registro','Las Palmas · abril de 2013','Otra mención de Rosario Martín Sosa','Canarias 7 · 8 de abril de 2013 · pág. 56 · Hemeroteca ULL','Dos cabeceras contiguas aparecen mezcladas en el índice. La página ofrece una coincidencia de nombre, sin una identificación familiar segura.',hemerotecaULL('0000910790'));
  documento('piede2019','ochoRios','piede lolaRios saro hermanoE','registro','Las Palmas · enero de 2019','El nombre de Piedad y tres nombres de hermanos','Canarias 7 · 24 de enero de 2019 · pág. 57 · Hemeroteca ULL','El índice devuelve en la misma página a Piedad Ríos Martín y, en un pasaje que enumera hermanos, a Dolores, Rosario y José Ríos Martín. La unión de las dos columnas necesita cotejo visual.',hemerotecaULL('0001073033'));
  rosarios.fuentes.push('piede2019');
  juan.fuentes.push('martin22','martin26','naranjo29','naranjo04');
  archivo.cotejos.push({estado:'pendiente',titulo:'La tía del inspector',texto:'La esquela de Juan Antonio distingue a su hermana Rosario Ríos Martín de su tía Rosario Martín Sosa. La posible relación de esta última con Piedad se investiga a partir de otras cuatro noticias. El árbol conserva únicamente el vínculo de tía.',fuentes:['hijosInspector','martin22','martin26','naranjo29','naranjo04']});
  P.piedadM.biografia+='\n\nLa esquela de su hijo mayor menciona a una tía de él que llevaba los mismos apellidos que Piedad. Se llamaba Rosario Martín Sosa.';
  apuntar('piedadM','hijosInspector');
  P.saro.biografia+=' Su nombre aparece unas palabras antes que el de Rosario Martín Sosa, tía del inspector.';
  for(const id of ['ochoRios','hijosInspector','juanRios'])vincularHistoria(id,['dosRosarios']);
  vincularHistoria('dosRosarios',['ochoRios','hijosInspector','juanRios']);
  archivo.historias.unshift(archivo.historias.pop());
  ordenarHitos();
  // Contexto de dos recuerdos de los Ríos. En ambas búsquedas distinguimos
  // el dato de época de los nombres que permiten reconocer a la familia.
  documento('ieeCanarias','ochoRios','carmenRios lolaRios','registro','Canarias y Reino Unido · 1962–1980',
    'La ruta de Canarias al Reino Unido','Historia del Instituto Español de Emigración · Ministerio de Trabajo e Inmigración · pág. 228 del PDF',
    'El 28,49 % corresponde a la procedencia canaria entre todas las salidas al Reino Unido asistidas por el Instituto entre 1962 y 1980. La cifra de dos mujeres de cada tres personas se refiere a España en 1962, para ese mismo destino.',
    'https://www.inclusion.gob.es/documents/1638089/2111888/Historia%2Bdel%2BIEE.pdf/ed9e0cdf-a168-5485-a66f-b6638469657e?t=1677678629419#page=228');
  ocho.parrafos[3]='En 1962, de cada tres personas que se marchaban de España al Reino Unido con ayuda del Instituto Español de Emigración, dos eran mujeres. Las agencias inglesas ofrecían contratos en España. Otros viajeros se apoyaban en amigos o parientes que ya vivían allí.';
  ocho.parrafos.splice(4,0,'Las islas tenían mucho peso en aquella ruta. Entre 1962 y 1980, de cada cien personas que viajaron al Reino Unido a través del Instituto, veintiocho procedían de Canarias. Había trabajo en los hospitales de Surrey, en los hoteles de la costa sur de Inglaterra y en las fábricas de Birmingham, Leicester y Nottingham.');
  const indInglaterra=archivo.cotejos.find(c=>c.titulo==='Carmen y Lola en Inglaterra');
  indInglaterra.fuentes.push('ieeCanarias','esquelaJuan00','piede2019');
  ocho.consulta={titulo:'¿Qué rastro dejó el viaje?',texto:'En la página de la esquela de Juan, a continuación de los hijos, se leen varios apellidos ingleses. Para saber quién viajó, cuándo y adónde, falta una carta, un contrato o un registro con el nombre de alguna de las hermanas.',enlaces:[['esquelaJuan00','La despedida de Juan en 2001'],['ieeCanarias','Las cifras del Instituto Español de Emigración'],['mujeresInglaterra','Los viajes por otros medios']]};
  juan.consulta={titulo:'El nombre de Andrés junto a los Ríos',texto:'El texto que conserva el índice de Canarias 7 pasa de los hijos y sus parejas a un hermano llamado Andrés Ríos Rubio. Su segundo apellido difiere del de Juan. Para situarlo en el árbol hay que cotejar la columna impresa y buscar los nombres de sus padres.',enlaces:[['esquelaJuan00','Canarias 7 del 3 de enero de 2001, página 75']]};
  const plazaArucas=prensaAbierta('escuelasRios',[
    ['0004465612',6,'santidad-vacante-detalle','santidadMarzo52','juanRios','Arucas · 31 de marzo de 1952','La unitaria número 2 de Santidad','Escuela Azul · 31 de marzo de 1952 · pág. 6','En la lista de escuelas vacantes se indica el número de la unitaria. El destino de julio menciona el pueblo sin indicar ese número.',true]
  ]);
  otroRecorte(plazaArucas.santidadMarzo52,'santidad-vacante-1952','En el apartado de maestros de Las Palmas, el nombre de Santidad queda entre San Francisco de Paula y Soo.');
  documento('santidadAlta51','escuelasRios','juanRios','registro','Arucas · julio de 1951','Dos escuelas en Santidad Alta','BOE · 19 de julio de 1951 · pág. 3429','La orden de 16 de julio crea una unitaria de niños y reserva la escuela mixta que ya existía para las niñas. El nombre de la localidad aparece aquí como Santidad Alta.','https://www.boe.es/gazeta/dias/1951/07/19/pdfs/BOE-1951-200.pdf#page=41');
  documento('correctoresEcca','escuelasRios','juanRios juanRioHijo','registro','Las Palmas · Radio ECCA','Los primeros maestros correctores','Radio ECCA. Centro Docente · 1976 · Cálido apoyo para el alumno · pág. 115 del PDF','La lista de los nueve primeros maestros correctores termina con don Juan Ríos. Falta el segundo apellido. Para entonces podían enseñar tanto el padre como el hijo.','https://ecca.edu.es/wp-content/uploads/2024/12/Radio-ECCA.-Centro-docente.pdf#page=115');
  for(const [ref,nombre,pag,ids] of [['santidadAlta51','santidad-alta-1951','santidad-alta-1951-orden','juanRios'],['correctoresEcca','ecca-correctores-1976','ecca-inicio-1976','juanRios juanRioHijo']]){
    Object.assign(recorteDeArchivo(nombre,ref,'escuelasRios',ids,archivo.fuentes[ref][2],true),{completa:pag,formatoPagina:'jpg'});
  }
  recorridoRios.parrafos.splice(4,0,'En julio de 1951, los niños y las niñas de Santidad Alta, en Arucas, compartían escuela. Una orden creó una clase para los niños y dejó la antigua para las niñas. En marzo del año siguiente, entre las vacantes de maestros, aparece la unitaria número 2 de Santidad. Podría ser la plaza de la noticia de julio, que omite el número.');
  recorridoRios.parrafos.push('Años después, la radio entró en las casas para dar clase. En Las Palmas, un grupo de maestros se reunía cada semana con los alumnos que seguían las lecciones por las ondas. Al cumplir once años, Radio ECCA publicó los nombres de los nueve primeros maestros correctores. El último es don Juan Ríos. Esta vez, con el hijo ya adulto y también maestro, la edad deja abiertas las dos posibilidades.');
  recorridoRios.piezas={...recorridoRios.piezas,4:['santidad-alta-1951','santidad-vacante-detalle'],5:recorridoRios.piezas[4],6:recorridoRios.piezas[5],8:['ecca-correctores-1976']};
  archivo.cotejos.find(c=>c.titulo==='De El Molledo a Santidad').fuentes.push('santidadMarzo52','santidadAlta51');
  juan.fuentes.push('santidadMarzo52','santidadAlta51','correctoresEcca','ieeCanarias','piede2019');
  documento('tinerfenos72','ochoRios','carmenRios lolaRios','registro','Gran Bretaña · mayo de 1972','Una expedición para trabajar en hostelería','Diario de Avisos de La Palma · 13 de mayo de 1972 · pág. 5 · despacho de Cifra del día 12','El despacho de Santa Cruz de Tenerife, conservado en el índice de la ULL, cifra en 302 el grupo de emigrantes tinerfeños. Contexto de la emigración isleña.','https://veda.bbtk.ull.es/details.vm?q=id:0005369036&lang=es&view=hemeroteca');
  documento('oxford66','ochoRios','carmenRios lolaRios','foto','Londres · 1966','Los autobuses de Oxford Street','wilford peloquin · London, Oxford Street 1966 · Flickr · CC BY 2.0','Fotografía de época de una calle de Londres. Se conserva como contexto de la emigración al Reino Unido.','https://www.flickr.com/photos/193055396@N08/51180052066/');
  imagenPublicada('oxford-street-1966.jpg','oxford66','Flickr · CC BY 2.0','ochoRios','Oxford Street, Londres · Imagen de época','1966','wilford peloquin','Los autobuses de dos pisos, los taxis y los peatones a la altura de Orchard Street. Londres fue uno de los destinos de la emigración española a Gran Bretaña.');
  archivo.fotos['oxford-street-1966'].licencia='CC BY 2.0';
  for(const id of ['carmenRios','lolaRios'])P[id].fotos.push('oxford-street-1966');
  ocho.fotos.push('oxford-street-1966');
  ocho.juntoAlParrafo={3:'oxford-street-1966'};
  ocho.parrafos.splice(5,0,'En mayo de 1972, el Diario de Avisos de La Palma contó cómo se organizaba una de esas salidas desde la isla vecina. Para trabajar en la hostelería de Gran Bretaña se había reunido un grupo de 302 tinerfeños. Entre ellos iban sesenta matrimonios y setenta mujeres solteras.');
  for(const [ref,id,edicion] of [['tiaRosarioEnero','0001488289','La Provincia · 4 de enero de 2002 · pág. 66'],['tiaRosarioEnero7','0000503371','Canarias 7 · 11 de enero de 2002 · pág. 65']]){
    documento(ref,'dosRosarios','rosarioMS','registro','Las Palmas · enero de 2002','Cuatro tías en el aviso de Octavio Martín Santana',edicion+' · Hemeroteca ULL','El índice de la esquela enumera a tres mujeres de apellidos Santana Rodríguez y a Rosario Martín Sosa como tías. No se nombra a Piedad en ese pasaje.',hemerotecaULL(id));
  }
  rosarios.consulta={titulo:'El nombre de Rosario en otra familia',texto:'En enero de 2002, La Provincia y Canarias 7 publicaron sendos avisos por Octavio Martín Santana. Entre sus cuatro tías nombran a Rosario Martín Sosa. Para saber si era también la tía de Juan Antonio hace falta identificar a los padres de Octavio y a los de Piedad.',enlaces:[['tiaRosarioEnero','La Provincia, 4 de enero'],['tiaRosarioEnero7','Canarias 7, 11 de enero']]};

  relato('pistasInglesas','Tres hermanas y tres bodas en Gloucestershire','Piede, Carmen y Lola · Inglaterra, 1966–1971','gloucester-st-aldate-1962 cheltenham-promenade-mayo-1977',
    'piede carmenRios lolaRios juanRios piedadM hermanoE diego','ochoRios hermanasRios inglaterraRios esquelaJuan00 hijosInspector inspectorElDia oxford66 ieeCanarias piede2019',[
    'Diego recordaba que sus tías Carmen y Lola quizá se habían marchado a Inglaterra. Al leer la esquela de su abuelo Juan Ríos Martín reconoció tres nombres seguidos. Eran los maridos de sus tías. El primero de los tres llevaba a otra hermana, Piede.',
    'Alan Jones, Toni Hoyle y Toni Clutterbuck. Así los nombra Canarias 7 el 3 de enero de 2001 entre los hijos políticos de Juan. En Inglaterra, los libros de matrimonios de Gloucestershire ponen al lado de cada nombre el de una de las hermanas.',
    'En el índice de matrimonios de Inglaterra y Gales, buscar a Piedad por su nombre no daba resultado. Había que empezar por Alan. En la página 799 del volumen 7B, junto al apellido de la novia, Martin, la transcripción de FreeBMD dice Pifdad R. Una sola letra bastaba para perder la pista.',
    'El índice del condado permite leer el nombre entero. En el libro 3, asiento 6, aparecen Alan Dalton Jones y Piedad Rios Martin. La inscripción corresponde a Cheltenham, entre enero y marzo de 1966. A la hermana de José que llevaba el nombre de su madre, en casa la llamaban Piede.',
    'Dos años después, en el primer trimestre de 1968, vuelve a aparecer Cheltenham. En la página 919 del volumen 7B se lee Maria D. C. Rios Martin. En esa misma página está Anthony R. Hoyle.',
    'En el libro 4 del condado, asiento 13, las iniciales se convierten en nombres. Allí figuran Anthony Richard Hoyle y Maria del Carmen Rios. En esta ocasión es el índice nacional el que aporta el segundo apellido, Martin.',
    'El tercer matrimonio se inscribió en Gloucester City, entre abril y junio de 1971. El índice nacional recoge a Anthony G. Clutterbuck. En el nombre de la novia se lee Maria de los D. R. y en la columna del apellido, Martin.',
    'El índice del condado devuelve dos renglones. En el primero se lee Dolores Rios. En el segundo, Maria De Los Dolores Rios. Los dos llevan el apellido Martin y el nombre de Anthony George Clutterbuck. Es un solo matrimonio. Las dos referencias llevan al libro 27B, asiento 47.',
    'El 24 de enero de 2019, el nombre de Alan Dalton Jones vuelve a aparecer completo en Canarias 7. En esa misma página se lee Piedad Ríos Martín. El buscador de la hemeroteca mezcla dos esquelas contiguas justo donde aparece la palabra «viuda». Para saber a cuál pertenece hay que ver cómo se repartían las columnas en el periódico.',
    'A los dos Anthony los llaman Toni en la esquela de Las Palmas. En los certificados ingleses de aquellos años había otras dos casillas, una para el nombre del padre de la novia y otra para su oficio. En las tres bodas cabría buscar a Juan Ríos Martín y, al lado, la palabra «teacher», maestro.',
    'Las dos ciudades de estos registros estaban unidas por el tren. El 14 de enero de 1961, Ben Brooksbank fotografió la locomotora 45260 entrando en Cheltenham Lansdown. Venía de Gloucester Eastgate en el servicio de las 13.44 y seguía hasta Birmingham. En cada ciudad se leía un diario distinto. De aquellos años se conservan en microfilme el Gloucestershire Echo de Cheltenham y el Citizen de Gloucester.'
  ],'Diego reconoció a los tres yernos. Los índices permiten identificar a cada pareja y datar su inscripción. El lugar de la ceremonia y las fechas de los viajes siguen sin conocerse.');
  const pistasGB=historiaDe('pistasInglesas');
  for(const [id,ref,archivoGB,fecha,titulo,edicion,info,url,contraste,vol] of [
    ['piede','cheltenham66','cheltenham-matrimonio-1966','Cheltenham · enero a marzo de 1966','Una letra en el nombre de Piedad','FreeBMD · matrimonio · 1966 · primer trimestre · 7B, pág. 799','La transcripción de Stan dice Pifdad R. bajo Martin, con Jones en la columna del cónyuge. La entrada remite a la imagen 1966M1-M-0757, columna derecha, entre Phyllis y Queenie.','https://www.freebmd.org.uk/cgi/information.pl?scan=1&r=234400940:5839&d=bmd_1798428945','paginaJones','https://www.freebmd.org.uk/cgi/search.pl?start=1966&end=1966&sq=1&eq=1&type=Marriages&vol=7B&pgno=799'],
    ['carmenRios','cheltenham68','cheltenham-matrimonio-1968','Cheltenham · enero a marzo de 1968','Los dos apellidos de la novia','FreeBMD · matrimonio · 1968 · primer trimestre · 7B, pág. 919','La transcripción de Poozan da los dos apellidos, Rios Martin, y el de su cónyuge, Hoyle. La C aparece abreviada.','https://www.freebmd.org.uk/cgi/information.pl?scan=1&r=239042743:7339&d=bmd_1798428945','paginaHoyle','https://www.freebmd.org.uk/cgi/search.pl?start=1968&end=1968&sq=1&eq=1&type=Marriages&vol=7B&pgno=919'],
    ['lolaRios','gloucester71','gloucester-matrimonio-1971','Gloucester C. · abril a junio de 1971','La inicial que precede a Martin','FreeBMD · matrimonio · 1971 · segundo trimestre · 7b, pág. 1140','La transcripción de NickelBandit recoge Martin y el apellido Clutterbuck. La R del nombre de la novia no se desarrolla.','https://www.freebmd.org.uk/cgi/information.pl?scan=1&r=246412562:5450&d=bmd_1798428945','paginaClutterbuck','https://www.freebmd.org.uk/cgi/search.pl?start=1971&end=1971&sq=2&eq=2&type=Marriages&vol=7b&pgno=1140']
  ]){
    documento(ref,'pistasInglesas',id,'registro',fecha,titulo,edicion,info,url);
    const c=recorteDeArchivo(archivoGB,ref,'pistasInglesas',id,info,true);
    recorteEnAlbum(c,'pistasInglesas',titulo,fecha,'Ver la entrada en FreeBMD');
    archivo.fotos[archivoGB].licencia='FreeBMD · transcripción individual';
    documento(contraste,'pistasInglesas',id,'registro',fecha,contraste==='paginaJones'?'La página común a Martin y Alan D. Jones':contraste==='paginaHoyle'?'Variantes de Rios Martin y la entrada de Anthony R. Hoyle':'Las entradas de Martin y de Anthony G. Clutterbuck',edicion,'La consulta lleva al formulario de FreeBMD con año, trimestre, tomo y página. El botón Find muestra los nombres inscritos en esa página.',vol);
    P[id].enlaces=[[ref,'La pista de '+fecha],...(P[id].enlaces||[])];
    P[id].fuentes.push(...['esquelaJuan00','certificadoGRO'].filter(r=>!P[id].fuentes.includes(r)));
    ocho.fuentes.push(ref);
    indInglaterra.fuentes.push(ref);
    juan.fuentes.push(ref);
  }
  documento('alan66','pistasInglesas','piede','registro','Cheltenham · primer trimestre de 1966',
    'La entrada por el apellido del novio','FreeBMD · registro de matrimonios · 7B, pág. 799',
    'Alan D. Jones figura con Martin como apellido de su cónyuge. Coinciden distrito, trimestre, volumen y página con la entrada de la novia.',
    'https://www.freebmd.org.uk/cgi/information.pl?scan=1&r=234380489:2570&d=bmd_1798428945');
  documento('yernosJuan','pistasInglesas','juanRios piede carmenRios lolaRios','registro','Las Palmas · 3 ene 2001',
    'Los tres apellidos consecutivos en la esquela de Juan','Canarias 7 · 3 de enero de 2001 · pág. 75 · fragmento del índice de la ULL',
    'El mismo aviso de la muerte de Juan recoge juntos a Alan Jones, Toni Hoyle y Toni Clutterbuck. El fragmento no empareja a cada uno con una hija.',
    'https://veda.bbtk.ull.es/results.vm?o=&w=%22Alan+Jones%22+%22Toni+Hoyle%22&lang=es&view=general&f=');
  const fragmentoYernos=recorteDeArchivo('ull-yernos-2001','yernosJuan','pistasInglesas','juanRios piede carmenRios lolaRios',archivo.fuentes.yernosJuan[2]);
  recorteEnAlbum(fragmentoYernos,'pistasInglesas','Jones, Hoyle y Clutterbuck','3 de enero de 2001','Índice de prensa · pág. 75');
  archivo.fotos['ull-yernos-2001'].licencia='Canarias 7 · Fragmento de búsqueda en la hemeroteca de la ULL';
  documento('piedadAlan19','pistasInglesas','piede','registro','Las Palmas · 24 ene 2019',
    'El nombre completo de Alan y el de Piedad en la misma página','Canarias 7 · 24 de enero de 2019 · pág. 57 · fragmento del índice de la ULL',
    'La secuencia del texto mezcla dos avisos. Entre Piedad Ríos Martín y la mención de la viuda de Alan Dalton Jones se intercala otro nombre. Queda por ver la distribución de las columnas.',
    'https://veda.bbtk.ull.es/results.vm?o=&w=%22Piedad+R%C3%ADos+Mart%C3%ADn%22+%22Alan+Dalton+Jones%22&lang=es&view=general&f=');
  for(const h of [juan,ocho,indInglaterra])h.fuentes.push('yernosJuan','piedadAlan19','alan66');
  documento('certificadoGRO','pistasInglesas','juanRios','registro','Inglaterra y Gales · registro civil','Qué puede decir la partida sobre el padre de la novia','General Register Office · Guide to marriage certificates','La guía explica los cuatro trimestres de inscripción y los campos de los certificados históricos, entre ellos el nombre del padre y su profesión.','https://www.gov.uk/government/publications/family-tree-guide-to-marriage-certificates/guide-to-marriage-certificates');
  documento('bmdApellidos','pistasInglesas','carmenRios lolaRios','registro','Inglaterra y Gales · desde 1912','El apellido del cónyuge en los índices ingleses','FreeBMD · Finding the spouse','Desde 1912 el índice incorpora el apellido del cónyuge. La consulta recíproca ayuda a separar a las parejas que comparten página.','https://www.freebmd.org.uk/marriage-help.html');
  for(const id of ['ochoRios','juanRios','dosRosarios'])vincularHistoria(id,['pistasInglesas']);
  vincularHistoria('pistasInglesas',['ochoRios','juanRios','dosRosarios']);
  archivo.historias.unshift(archivo.historias.pop());

  // Dos listas nominales de 2004. El Día del 5 y del 12 pertenecen a la
  // misma cabecera. Los otros nombres de hermanos los conserva la familia.
  const refInspector5='inspectorCinco';
  documento(refInspector5,'hijosInspector','juanRioHijo piede lolaRios estela saro manoloRios hermanoE '+idsDeJuan.join(' '),
    'registro','Tenerife · 5 may 2004','Los seis nombres que siguen al de Bioko',
    'El Día · 5 de mayo de 2004 · pág. 65 · Hemeroteca ULL',
    'En los fragmentos se distinguen los ocho hijos y una segunda lista de seis hermanos. En ella figuran Piedad, Lola, Estela, Saro, Manolo y Pepe. El nombre con k al final de la primera lista y los demás hijos coinciden con la edición de Canarias 7 del día 13.',
    hemerotecaULL('0003373147'));
  for(const h of [juan,ocho,rosarios,pistasGB])h.fuentes.push(refInspector5);
  primosJuan.parrafos[3]='Ocho días antes, en El Día del 5 de mayo, la relación de hijos también terminaba en Bioko. A continuación venían seis hermanos de Juan Antonio. En esa segunda lista reaparecen los nombres de casa. Rosario es Saro. A José, el padre de Diego, lo llaman Pepe. Y a Piedad Ríos Martín, Piede.';
  ocho.parrafos[6]='El 5 de mayo de 2004, en la esquela de Juan Antonio, El Día nombró a Lola, como la llaman sus sobrinos. Ocho días más tarde, Canarias 7 escribió Dolores Ríos Martín. Las dos listas empiezan de forma distinta. En la primera va delante Piedad. En la segunda, Dolores.';
  ocho.tablaDeNombres={
    posicion:6,titulo:'Una familia en dos periódicos',
    cabeceras:[['El Día · 5 de mayo','inspectorCinco'],['Canarias 7 · 13 de mayo','hijosInspector']],
    filas:[['piede','Piede','Piedad','Piedad'],['lolaRios','Lola','Lola','Dolores'],['estela','Estela','Estela','Estela'],['saro','Saro','Saro','Rosario'],['manoloRios','Manolo','Manolo','Manuel'],['hermanoE','Pepe','Pepe','José']],
    nota:'Las filas siguen el orden de El Día. Carmen y Alicia tienen su propia ficha por lo que recuerda Diego. Sus nombres no aparecen entre los seis hermanos que se leen en estos dos avisos.'
  };
  const fuentesCondado='https://www.gloucestershire.gov.uk/media/iz0czynb/gloucestershire-newspapers-ie-handlist-pe-update-2024-05-16.pdf';
  for(const [ref,id,distrito,tit,origen,nota,url] of [
    ['distritoChelt','carmenRios','Cheltenham','El distrito civil de Cheltenham','UKBMD · Cheltenham Registration District','El nombre impreso en el índice también abarca localidades cercanas. Identifica el distrito donde se inscribió el enlace.','https://www.ukbmd.org.uk/reg/districts/cheltenham.html'],
    ['distritoGlos','lolaRios','Gloucester','Gloucester C. en el índice de 1971','UKBMD · Gloucester City Registration District','Gloucester City fue un distrito civil de registro entre 1937 y 1974. La abreviatura del índice corresponde a ese distrito.','https://www.ukbmd.org.uk/reg/districts/gloucester%20city.html'],
    ['partidaGlos','carmenRios lolaRios','Gloucestershire','La profesión del padre en los certificados','Gloucestershire Archives · Civil certificates · pág. 1','Los certificados de matrimonio del periodo recogían el nombre y la profesión del padre de cada contrayente y los nombres de los testigos.','https://www.gloucestershire.gov.uk/media/0ubdo0h3/24-civil-certificates.pdf#page=1'],
    ['echoGlos','carmenRios','Cheltenham','Dónde se conserva la prensa de Cheltenham en 1968','Gloucestershire Archives · Gloucestershire Newspapers · pág. 12','El inventario incluye la colección del Gloucestershire Echo. La ficha describe la colección y su soporte. No se ha localizado un anuncio familiar.',fuentesCondado+'#page=12'],
    ['citizenGlos','lolaRios','Gloucester','La prensa de Gloucester en 1971','Gloucestershire Archives · Gloucestershire Newspapers · pág. 17','El inventario registra el Citizen en microfilme entre 1876 y 2004. El anuncio de una boda concreta sigue por localizar.',fuentesCondado+'#page=17']
  ])documento(ref,'pistasInglesas',id,'registro',distrito,tit,origen,nota,url);
  indInglaterra.fuentes.push(refInspector5,'partidaGlos');
  juan.fuentes.push('partidaGlos');
  for(const id of ['piede','lolaRios','estela','saro','manoloRios','hermanoE']){
    if(!primosJuan.personas.includes(id))primosJuan.personas.push(id);
  }
  vincularHistoria('hijosInspector',['ochoRios','dosRosarios']);

  const indiceMartin=[
    ['0000437392','carmenBatista00','4 abr 2000',73,'Carmen Martín Naranjo, viuda de Manuel Batista Socorro','Uno de los avisos de abril identifica como marido de Carmen al antiguo subdirector regional del Banco Hispano Americano.'],
    ['0000523429','mercedesSantana02','15 jul 2002',56,'Los sobrinos de Mercedes Santana Rodríguez','El aviso reúne los nombres de tres hermanas y los de José y Juan Martín Santana entre los sobrinos.'],
    ['0000523680','mercedesSantana18','18 jul 2002',64,'Las hermanas Santana Rodríguez','Dolores, Antonia y Matilde vuelven a figurar como hermanas de Mercedes en el segundo aviso.'],
    ['0001030397','antoniaSantana06','6 jul 2017',58,'La viuda de Juan Martín Sosa','El texto reúne la mención de viuda de Juan Martín Sosa con los nombres de cuatro hermanas de apellidos Santana Rodríguez.'],
    ['0001030874','antoniaSantana12','12 jul 2017',75,'El nombre y los apellidos del marido de Antonia','El segundo aviso enlaza expresamente el nombre de Antonia Santana Rodríguez con el de su marido, Juan Martín Sosa.']
  ];
  for(const [ej,ref,dia,pg,tit,pie] of indiceMartin)
    documento(ref,'dosRosarios','piedadM rosarioMS','registro','Gran Canaria · '+dia,tit,'Canarias 7 · '+dia+' · pág. '+pg+' · Hemeroteca ULL',pie,hemerotecaULL(ej));
  prensaAbierta('dosRosarios',[
    ['0005805913',8,'batista-banco-1971','batista71','piedadM rosarioMS','Las Palmas · marzo de 1971','Un nombramiento en el Banco Hispano Americano','Canarias Gráfica · marzo de 1971 · n.º 104 · pág. 8','La revista recoge la toma de posesión de Manuel Batista Socorro. El nombre y el puesto coinciden con los que acompañan al nombre de Carmen Martín Naranjo en la esquela de abril de 2000.']
  ]);
  rosarios.parrafos.splice(4,1,
    'En marzo de 2000 los periódicos llamaron a Rosario de otra manera. En el aviso por Carmen Martín Naranjo, su hermana aparece como Saruca Martín Sosa. El del 4 de abril dice que Carmen era viuda de Manuel Batista Socorro. Casi treinta años antes, Canarias Gráfica había anunciado su toma de posesión como subdirector regional del Banco Hispano Americano.',
    'En la esquela de febrero de 1997 hay otro nombre que permite seguir leyendo hacia atrás. Junto a Juan Ríos Martín, entre los cuñados de María Dolores, figura Antonia Santana Rodríguez. Veinte años después, al despedirse de Antonia, los suyos recordaron que era viuda de Juan Martín Sosa.',
    'Antonia y Rosario Martín Sosa aparecen juntas en enero de 2002 entre las tías de Octavio Martín Santana. En julio, en los avisos por Mercedes Santana Rodríguez, los hermanos de Octavio, José y Juan, vuelven a figurar como sobrinos. Y Antonia es una de las hermanas de Mercedes.');
  rosarios.piezas={4:['batista-banco-1971']};
  rosarios.consulta={titulo:'Dos sobrinos y una pregunta sobre Piedad',texto:'Una Rosario Martín Sosa era tía de Juan Antonio Ríos Martín. Otra mención de ese nombre corresponde a una tía de Octavio Martín Santana. La partida de matrimonio de Piedad o las de nacimiento de las dos mujeres permitirían comparar los nombres de sus padres.',enlaces:[['hijosInspector','Los Ríos Martín en mayo de 2004'],['tiaRosarioEnero7','Los Martín Santana en enero de 2002'],['martin26','Los cuñados de María Dolores en 1997'],['antoniaSantana12','La familia de Antonia en 2017']]};
  const cotejoRosario=archivo.cotejos.find(c=>c.titulo==='La tía del inspector');
  cotejoRosario.texto='La esquela del inspector distingue a su hermana Rosario Ríos Martín de su tía Rosario Martín Sosa. El nombre de la tía reaparece en los avisos por Octavio Martín Santana. Los nombres de los cuñados de María Dolores Martín Sosa acercan las dos familias. Falta comparar la filiación de Piedad y Rosario.';
  for(const ref of ['tiaRosarioEnero7','antoniaSantana12','mercedesSantana02']){
    if(!juan.fuentes.includes(ref))juan.fuentes.push(ref);
    cotejoRosario.fuentes.push(ref);
  }

  const normasArucas=[
    ['santidadPlan50','arucas-orden-1950','orden-escolar-1950','9 abr 1950','1533','La propuesta de arreglo escolar de Las Palmas','La orden de 22 de marzo de 1950 modifica la distribución de escuelas en la provincia. La lista de localidades continúa al dorso.','https://www.boe.es/gazeta/dias/1950/04/09/pdfs/BOE-1950-99.pdf#page=9'],
    ['santidadEscuela50','arucas-escuelas-1950','orden-escolar-1950-arucas','9 abr 1950','1534','Una nueva unitaria en Santidad Alta','En la lista de Arucas, Santidad Alta figura con Castillejos, Puerto y Visvique. Se preveía crear una unitaria de niños y transformar en aula de niñas la mixta existente.','https://www.boe.es/gazeta/dias/1950/04/09/pdfs/BOE-1950-99.pdf#page=10'],
    ['santidadUnidades75','arucas-unidades-1975','orden-escolar-1975-arucas','23 jun 1975','13649','Las ocho aulas del Colegio Nacional Santidad','Al constituirse el colegio mixto se integraron las cuatro unidades de niños y las cuatro de niñas de la localidad. En el renglón anterior al nombre del colegio se imprimió Santidán.','https://www.boe.es/boe/dias/1975/06/23/pdfs/A13648-13653.pdf#page=2']
  ];
  for(const [ref,nombre,entera,dia,pag,tit,pie,url] of normasArucas){
    documento(ref,'escuelasRios','juanRios','registro','Arucas · '+dia,tit,'BOE · '+dia+' · pág. '+pag,pie,url);
    Object.assign(recorteDeArchivo(nombre,ref,'escuelasRios','juanRios',pie),{completa:entera,formatoPagina:'jpg'});
    juan.fuentes.push(ref);
  }
  recorridoRios.parrafos[4]='En marzo de 1950, en los planes de escuelas de Arucas, figuraba la mixta de Santidad Alta. El 16 de julio de 1951 la creación de otra escuela se hizo definitiva. Los niños irían a la nueva y las niñas seguirían en la antigua. En marzo del año siguiente, entre las vacantes de maestros, aparece la unitaria número 2 de Santidad.';
  recorridoRios.parrafos[5]+=' La noticia no da el número de la escuela.';
  recorridoRios.piezas[4]=['arucas-orden-1950','arucas-escuelas-1950','santidad-alta-1951','santidad-vacante-detalle'];
  recorridoRios.parrafos.push('En 1975, Santidad ya tenía cuatro aulas de niños y cuatro de niñas. El Ministerio las reunió en un colegio mixto. En el mismo párrafo del boletín se lee Santidán al indicar la localidad y Santidad al dar el nombre del colegio.');
  recorridoRios.piezas[recorridoRios.parrafos.length-1]=['arucas-unidades-1975'];
  archivo.cotejos.find(c=>c.titulo==='De El Molledo a Santidad').fuentes.push('santidadEscuela50');

  ocho.mencionesRevisadas={6:{Piedad:'piede',Dolores:'lolaRios'}};
  primosJuan.mencionesRevisadas={
    3:{Piedad:'piede',Rosario:'saro',Pepe:'hermanoE'},
    5:{Rosario:'rosarioMS'}
  };
  rosarios.mencionesRevisadas={
    4:{Rosario:null,'Carmen Martín Naranjo':null,Carmen:null,'Manuel Batista Socorro':null},
    5:{'Juan Ríos Martín':null,'María Dolores':null,'Juan Martín Sosa':null},
    6:{'Rosario Martín Sosa':null,'José y Juan':null,'Octavio Martín Santana':null}
  };
  pistasGB.mencionesRevisadas={
    0:{Carmen:'carmenRios',Lola:'lolaRios',Piede:'piede','Juan Ríos Martín':'juanRios'},
    1:{'Alan Jones':'alanJones','Toni Hoyle':'anthonyHoyle','Toni Clutterbuck':'anthonyClutterbuck',Juan:'juanRios'},
    2:{Alan:'alanJones',Piedad:'piede'},
    3:{'Alan Dalton Jones':'alanJones','Piedad Rios Martin':'piede',José:'hermanoE',Piede:'piede'},
    4:{'Maria D. C. Rios Martin':'carmenRios','Anthony R. Hoyle':'anthonyHoyle'},
    5:{'Maria del Carmen Rios':'carmenRios','Anthony Richard Hoyle':'anthonyHoyle'},
    6:{'Anthony G. Clutterbuck':'anthonyClutterbuck','Maria de los D. R.':'lolaRios'},
    7:{'Dolores Rios':'lolaRios','Maria De Los Dolores Rios':'lolaRios','Anthony George Clutterbuck':'anthonyClutterbuck'},
    8:{'Alan Dalton Jones':null,'Piedad Ríos Martín':null},
    9:{Toni:null,'Juan Ríos Martín':'juanRios'}
  };
  historiaDe('abastosPaco').mencionesRevisadas={
    2:{'Pedro Sánchez Ojeda':null,'Juan León Martín':null},
    3:{'Francisco Ramos Barrionuevo':null,Bebito:'bebito'}
  };

  const hogarCanario=prensaAbierta('inspectorFilologia',[
    ['0005806391',20,'hogar-madrid-1972','contadorMadrid72','juanRioHijo','Madrid · enero de 1972','La contabilidad del Hogar Canario','Canarias Gráfica · n.º 114 · enero de 1972 · pág. 20','La junta presidida por Manuel Cerviá Cabrera tenía un contador llamado Juan Antonio Ríos Martín. El anuncio no da su profesión ni su procedencia.',true],
    ['0005807686',13,'hogar-madrid-1974','vocalMadrid74','juanRioHijo','Madrid · enero de 1974','La junta se renueva','Canarias Gráfica · enero de 1974 · pág. 13','Juan Antonio Ríos Martín figura como quinto vocal de la junta directiva del Hogar Canario de Madrid, con el mismo presidente de 1972.',true]
  ]);
  documento('asteriscoInspector87','inspectorFilologia','juanRioHijo','registro','Tenerife · agosto de 1987',
    'La firma y el asterisco','Diario de Avisos · 6, 13 y 21 de agosto de 1987 · pág. 3 · índice ULL',
    'La búsqueda por nombre y cargo devuelve las mismas tres páginas. La firma del 21 termina en asterisco y la mención del cargo comienza con ese signo.',
    'https://veda.bbtk.ull.es/results.vm?o=&w=%22Juan+Antonio+R%C3%ADos%22+%22Inspector+de+Educaci%C3%B3n+B%C3%A1sica%22&lang=es&view=general&f=');
  for(const [ref,id,fecha,titulo,nota] of [
    ['zonaMayo79','0005715744','2 de mayo de 1979 · pág. 10','La intervención del inspector de zona','Un Juan Antonio Ríos interviene en calidad de inspector de EGB. El fragmento no da el segundo apellido.'],
    ['visitaAgosto82','0005307646','18 de agosto de 1982 · pág. 11','Una visita a un colegio','La crónica menciona a un inspector llamado Juan Antonio Ríos. En la parte accesible del texto falta el segundo apellido.']
  ])documento(ref,'inspectorFilologia','juanRioHijo','registro','Santa Cruz de Tenerife · '+fecha.split(' · ')[0],titulo,'Diario de Avisos · '+fecha+' · índice ULL',nota,hemerotecaULL(id));
  // Conservamos los documentos junto al párrafo del que proceden.
  const madridPosible='En los años de las oposiciones aparece una pista en Madrid. En enero de 1972, Canarias Gráfica publicó la lista de quienes llevaban el Hogar Canario de la capital. El contador se llamaba Juan Antonio Ríos Martín. Dos años después, con el mismo presidente, un hombre de ese nombre era el quinto vocal. La revista no dice si era maestro.';
  const firmaOpinion='En agosto de 1987 la escuela llegó a la página de opinión del Diario de Avisos. Los días 6, 13 y 21 se lee la firma de Juan Antonio Ríos Martín en la página 3. El día 21 un asterisco al final de su nombre remite al cargo de inspector de Educación Básica. El título de esa colaboración era «Los profesores piden claridad».';
  dosIslas.parrafos.splice(4,0,firmaOpinion);
  dosIslas.parrafos.splice(2,0,madridPosible);
  dosIslas.mencionesRevisadas={2:{'Juan Antonio Ríos Martín':null}};
  dosIslas.juntoAlParrafo={3:'juan-antonio-1974-gomera-hierro'};
  dosIslas.piezas={1:dosIslas.piezas[1],2:[hogarCanario.contadorMadrid72.fichero,hogarCanario.vocalMadrid74.fichero],
    4:dosIslas.piezas[3],7:dosIslas.piezas[5],8:dosIslas.piezas[6],9:dosIslas.piezas[7]};
  P.juanRioHijo.biografia+=' Siete años después, en la página de opinión del Diario de Avisos, su firma llevaba un asterisco que remitía a su oficio de inspector.';
  hito(1987,0,'La firma de Juan Antonio en el periódico','El 21 de agosto, la firma y el cargo de inspector de Educación Básica comparten un asterisco en la página de opinión del Diario de Avisos.','juanRioHijo','tenerife','firmaInspector21','juan-antonio-1974-gomera-hierro','Índice de prensa');
  Object.assign(archivo.hitos.at(-1),{historia:'inspectorFilologia',otras:['firmaInspector6','firmaInspector13','asteriscoInspector87']});

  ordenarHitos();
  documento('churchGlos38','pistasInglesas','carmenRios lolaRios','registro','Gloucestershire · julio de 2026',
    'Hasta dónde llegan los libros parroquiales en línea','Gloucestershire Archives · Marriage indexes after 1837 · pág. 1',
    'La colección digital de libros matrimoniales de la Iglesia de Inglaterra que conserva el condado llega hasta 1938. Las tres inscripciones de Gloucestershire son posteriores.',
    'https://www.gloucestershire.gov.uk/media/elkllvby/gloucestershire-marriage-indexes-after-1837-updated-july-2026.pdf#page=1');
  documento('viajesUK60','pistasInglesas','carmenRios lolaRios','registro','Reino Unido · listas de pasajeros',
    'Los viajes que quedaron fuera de los registros','The National Archives · Passenger lists',
    'Las listas de barcos que conserva este archivo llegan a 1960. La guía señala también que no se han conservado en él listas de pasajeros de avión. Ninguna ausencia en esas series permite fechar el viaje de las hermanas.',
    'https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/passengers/');

  // El índice nacional y el local describen los mismos matrimonios. Las
  // variantes de 1971 comparten libro y asiento y se conservan como una sola pieza.
  const indiceCondado='https://ww3.gloucestershire.gov.uk/grsi/MarriageSearch.aspx';
  archivo.lugares.cheltenham=['Cheltenham',-2.08,51.90];
  archivo.lugares.gloucester=['Gloucester',-2.24,51.86];
  const fotosCondado=[
    ['gloucester62','gloucester-st-aldate-1962.jpg','lolaRios','St Aldate Street, Gloucester','14 de abril de 1962','Ben Brooksbank','Vista hacia la catedral por St Aldate Street desde Station Road. A la izquierda se alinean los autobuses y a la derecha se distingue el rótulo del cine Regal.','https://commons.wikimedia.org/wiki/File:Gloucester_50_years_ago_-_geograph.org.uk_-_1714315.jpg'],
    ['cheltenhamOct77','cheltenham-promenade-octubre-1977.jpg','carmenRios','Los castaños de The Promenade','Octubre de 1977','Philip Halling','Una fila de coches bajo los castaños de The Promenade, antes de la tala de los árboles.','https://commons.wikimedia.org/wiki/File:The_Promenade,_Cheltenham_-_geograph.org.uk_-_1021488.jpg'],
    ['cheltenhamMay77','cheltenham-promenade-mayo-1977.jpg','carmenRios','Una tarde en The Promenade, Cheltenham','27 de mayo de 1977','Philip Halling','Peatones y tiendas en The Promenade antes de que se hiciera peatonal. A la derecha, una bandera del jubileo de plata de Isabel II.','https://commons.wikimedia.org/wiki/File:The_Promenade,_Cheltenham_-_geograph.org.uk_-_954269.jpg'],
    ['gloucester73','gloucester-docks-1973.jpg','lolaRios','Los muelles de Gloucester','1973','Alan Longbottom','Embarcaciones junto al muelle de Gloucester. Tras ellas se ven los almacenes del puerto.','https://commons.wikimedia.org/wiki/File:Gloucester_Docks_-_geograph.org.uk_-_396263.jpg']
  ];
  for(const [ref,nombre,id,titulo,fecha,autor,nota,url] of fotosCondado){
    const ciudad=id==='carmenRios'?'Cheltenham':'Gloucester';
    documento(ref,'pistasInglesas',id,'foto',ciudad+' · '+fecha,titulo,autor+' · Geograph Britain and Ireland · CC BY-SA 2.0',nota,url);
    imagenPublicada(nombre,ref,'Wikimedia Commons · CC BY-SA 2.0','pistasInglesas',titulo,fecha,autor,nota);
    const k=nombre.split('.')[0];
    archivo.fotos[k].licencia='CC BY-SA 2.0';
    if(!pistasGB.fotos.includes(k))pistasGB.fotos.push(k);
    P[id].fotos.push(k);
  }
  for(const [id,fotoLocal] of [['carmenRios','cheltenham-promenade-mayo-1977'],['lolaRios','gloucester-st-aldate-1962']]){
    P[id].fotos=[fotoLocal,...P[id].fotos.filter(k=>k!==fotoLocal&&k!=='oxford-street-1966'),'oxford-street-1966'];
  }
  documento('lansdown61','pistasInglesas','piede carmenRios lolaRios','foto','Cheltenham · 14 ene 1961',
    'El tren de Gloucester en la estación de Cheltenham','Ben Brooksbank · Geograph Britain and Ireland · SO9322 · CC BY-SA 2.0',
    'La locomotora 45260 entra en Cheltenham Lansdown. El tren de las 13.44 de Gloucester Eastgate seguía hacia Birmingham New Street. La fotografía es anterior a las tres inscripciones.',
    'https://www.geograph.org.uk/photo/2723911');
  imagenPublicada('cheltenham-lansdown-1961.jpg','lansdown61','Geograph · CC BY-SA 2.0','pistasInglesas',
    'El tren de Gloucester entra en Cheltenham','14 de enero de 1961','Ben Brooksbank',archivo.fuentes.lansdown61[2]);
  archivo.fotos['cheltenham-lansdown-1961'].licencia='CC BY-SA 2.0';
  pistasGB.fotos.unshift('cheltenham-lansdown-1961');
  for(const id of ['piede','carmenRios','lolaRios'])P[id].fotos.push('cheltenham-lansdown-1961');
  pistasGB.juntoAlParrafo={4:'cheltenham-promenade-mayo-1977',6:'gloucester-docks-1973',10:'gloucester-st-aldate-1962'};
  const enlaceCondado=[
    ['grsi66','cheltenham66','piede',1966,'cheltenham','grsi-piedad-1966-libro-3','3','6',
      'Piedad Rios y Alan Dalton Jones en Cheltenham',
      'El índice del condado coloca Piedad Rios en la columna de los nombres y Martin en la del apellido. La misma línea recoge a Alan Dalton Jones.'],
    ['grsi68','cheltenham68','carmenRios',1968,'cheltenham','grsi-cheltenham-1968-libro-4','4','13',
      'Maria del Carmen en el índice de Cheltenham',
      'Anthony Richard Hoyle y Maria del Carmen Rios. El índice local desarrolla los nombres de pila. El nacional añade Martin a los apellidos de la novia.'],
    ['grsi71','gloucester71','lolaRios',1971,'gloucester','grsi-gloucester-1971-libro-27b','27B','47',
      'Dos entradas para Dolores en Gloucester',
      'Anthony George Clutterbuck figura junto a Dolores Rios y Maria De Los Dolores Rios, ambas bajo Martin. Las dos líneas remiten al mismo asiento.']
  ];
  for(const [ref,nacional,id,anio,lugar,fichero,libro,asiento,titulo,texto] of enlaceCondado){
    const ficha='Libro '+libro+' · asiento '+asiento;
    const distrito=archivo.lugares[lugar][0];
    documento(ref,'pistasInglesas',id,'registro',distrito+' · '+anio,titulo,
      'Gloucestershire Registration Service Index · Marriage Search · '+ficha,texto,indiceCondado);
    const c=recorteDeArchivo(fichero,ref,'pistasInglesas',id,texto,true);
    recorteEnAlbum(c,'pistasInglesas',titulo,String(anio),'Consultar el índice local');
    archivo.fotos[fichero].licencia='Gloucestershire Registration Service · Extracto del índice de matrimonios';
    P[id].enlaces.unshift([ref,distrito+' · '+ficha]);
    for(const h of [juan,ocho,indInglaterra])h.fuentes.push(ref);
    const cheltenham=lugar==='cheltenham';
    const imagen=anio===1966?'cheltenham-lansdown-1961':cheltenham?'cheltenham-promenade-mayo-1977':'gloucester-st-aldate-1962';
    hito(anio,0,titulo,texto+' El punto del mapa señala el distrito de inscripción.',id,lugar,ref,imagen,'Identificación probable');
    Object.assign(archivo.hitos.at(-1),{historia:'pistasInglesas',otras:[nacional,'esquelaJuan00',cheltenham?'distritoChelt':'distritoGlos',archivo.fotos[imagen].ref,...(anio===1966?['alan66','piedadAlan19']:[])]});
  }
  ordenarHitos();
  documento('usoGrsi','pistasInglesas','lolaRios carmenRios piede','registro','Gloucestershire · Registro civil',
    'Cómo se formó el índice local','Gloucestershire Registration Service · Index of Gloucestershire BMD Registers',
    'Los voluntarios de la sociedad de historia familiar indizaron los libros del registro del condado. Los números de libro y asiento corresponden a ese archivo.',
    'https://ww3.gloucestershire.gov.uk/grsi/files/about%20the%20index.pdf');
  pistasGB.acceso='grsi66';
  pistasGB.piezas={1:['ull-yernos-2001'],2:['cheltenham-matrimonio-1966'],3:[enlaceCondado[0][5]],4:['cheltenham-matrimonio-1968'],5:[enlaceCondado[1][5]],6:['gloucester-matrimonio-1971'],7:[enlaceCondado[2][5]]};
  pistasGB.tablaDeNombres={
    posicion:9,titulo:'Alan y los dos Toni de la esquela',columnaFicha:'Hermanas',cabeceras:[['En Las Palmas · 2001','yernosJuan'],['En el condado · 1966–1971','grsi66']],
    filas:[['piede','Piede','Alan Jones','Alan Dalton Jones'],['carmenRios','Carmen','Toni Hoyle','Anthony Richard Hoyle'],['lolaRios','Lola','Toni Clutterbuck','Anthony George Clutterbuck']],
    nota:'Los nombres de las parejas proceden del registro del condado. Los trimestres corresponden a las inscripciones. En cada ficha están las imágenes de los dos índices.'
  };
  pistasGB.consulta={titulo:'Cómo localizar las tres inscripciones',
    texto:'En Marriage Search busca el apellido del primer contrayente, su nombre y el año. Para 1966 usa Jones, Alan y el apellido Martin de la novia. Para 1968, Hoyle y Anthony. Para 1971, Clutterbuck y Anthony, con Maria en el campo del nombre de la segunda persona. Pulsa Additional Entries para ver las dos formas del nombre de Dolores. En FreeBMD, pulsa Find para consultar la página del trimestre.',
    enlaces:[['grsi66','Registro del condado · Marriage Search'],['paginaJones','Cheltenham · enero a marzo de 1966 · 7B, pág. 799'],['paginaHoyle','Cheltenham · enero a marzo de 1968 · 7B, pág. 919'],['paginaClutterbuck','Gloucester City · abril a junio de 1971 · 7b, pág. 1140'],['piedadAlan19','Piedad y Alan en el índice de Canarias 7'],['partidaGlos','Padres y testigos en la partida'],['certificadoGRO','Cómo leer un certificado inglés']]};
  ocho.consulta={titulo:'Tres bodas en Gloucestershire',
    texto:'Piede y Alan, Carmen y Toni Hoyle, Lola y Toni Clutterbuck. Dos inscripciones en Cheltenham y una en Gloucester.',
    enlaces:[['grsi66','El índice del condado'],['cheltenham66','Cheltenham · 1966'],['cheltenham68','Cheltenham · 1968'],['gloucester71','Gloucester · 1971']]};
  ocho.parrafos[2]='En la esquela de su abuelo Juan, Diego reconoció a los maridos de tres de sus tías. Los libros de Cheltenham guardan dos de aquellas bodas, la de Piede con Alan Jones en 1966 y la de Carmen con Toni Hoyle en 1968. En Gloucester, tres años después, se inscribió la de Lola con Toni Clutterbuck.';
  ocho.mencionesRevisadas[2]={Carmen:'carmenRios',Lola:'lolaRios',Juan:'juanRios','Alan Jones':'alanJones','Toni Hoyle':'anthonyHoyle','Toni Clutterbuck':'anthonyClutterbuck',Piede:'piede'};
  P.piede.biografia+=' Se casó con Alan Dalton Jones. Su matrimonio se inscribió en Cheltenham en el primer trimestre de 1966. La esquela de su padre nombra a su marido como Alan Jones.';
  P.piede.fuentes.push('distritoChelt','partidaGlos','echoGlos','cheltenhamMay77');
  P.piede.fotos=['cheltenham-lansdown-1961','grsi-piedad-1966-libro-3','cheltenham-matrimonio-1966','cheltenham-promenade-mayo-1977',...P.piede.fotos.filter(k=>!['cheltenham-lansdown-1961','grsi-piedad-1966-libro-3','cheltenham-matrimonio-1966'].includes(k))];
  P.carmenRios.biografia+=' Se casó con Anthony Richard Hoyle, el Toni Hoyle de la esquela de Juan Ríos Martín. En el libro 4 de Cheltenham figura como Maria del Carmen Rios. El índice nacional añade Martin y sitúa el matrimonio en el primer trimestre de 1968.';
  P.lolaRios.biografia+=' Se casó con Anthony George Clutterbuck, el Toni Clutterbuck de la esquela de su padre. En Gloucester, la inscripción del segundo trimestre de 1971 se puede encontrar con los nombres de Dolores y María de los Dolores.';
  indInglaterra.titulo='Piede, Carmen y Lola en Gloucestershire';
  indInglaterra.texto='Diego reconoció a los tres yernos de Juan. Los índices local y nacional identifican a cada pareja. Las inscripciones sitúan sus bodas entre 1966 y 1971. Faltan los certificados para leer allí los nombres de los padres y de los testigos.';

  // Los transportes vienen del horario de 1968. No son trayectos personales.
  const rumbo='carmenRios lolaRios', ruta68='salidasInglaterra';
  relato(ruta68,'Cinco barcos para Inglaterra','Las Palmas · Invierno de 1968',
    'pendennis-castle oxford-street-1966',rumbo,'inglaterraRios ieeCanarias oxford66 grsi66 grsi68 grsi71',[
      'Al hablar de sus tías Carmen y Lola, Diego recuerda Inglaterra. ¿Cómo se llegaba allí desde Las Palmas? En una página de la guía de noviembre de 1968 se podían elegir cinco salidas para tres puertos británicos.',
      'Para llegar a Southampton se podía escoger entre tres jueves seguidos. El 21 de noviembre se anunciaba el Edinburgh Castle. El 28 le tocaba al S. A. Vaal y el 5 de diciembre, al Pendennis Castle, el buque de la fotografía. Para Liverpool había una salida el miércoles 27 de noviembre en el Apapa.',
      'A quien fuera a Londres el 3 de diciembre le convenía mirar la letra pequeña. Junto al nombre del Himalaya aparecen un 1 y un 7 entre paréntesis. Al pie del cuadro, el 1 corresponde a Lisboa y el 7 a Rotterdam. Para llegar a Londres, el barco pasaba antes por Portugal y los Países Bajos.',
      'Unas páginas más atrás, la misma guía presentaba las novedades de Iberia para el invierno. Entre ellas estaba el vuelo directo de Tenerife a Londres. A finales de 1965 Iberia ya había puesto un DC-8 entre Gran Canaria y Londres. Con los aviones a reacción, el trayecto entre Londres y las islas se podía hacer de una vez en unas cuatro horas.',
      'Al seguir la pista de las hermanas aparecen dos inscripciones de matrimonio en Cheltenham y una en Gloucester, al oeste de Inglaterra. Una carta con fecha y matasellos podría decirnos cuándo llegaron las primeras noticias a casa.'
    ],'La guía anunciaba los servicios del 15 de noviembre al 15 de diciembre de 1968. Se desconoce el itinerario de las hermanas.');
  const rutas=historiaDe(ruta68);
  rutas.mencionesRevisadas={0:{Carmen:'carmenRios',Lola:'lolaRios'}};
  rutas.piezas={2:['salidas-las-palmas-1968'],3:['invierno-londres-1968']};
  rutas.juntoAlParrafo={4:'oxford-street-1966'};
  const dirGuia='https://documentos.docutren.com/Biblioteca/GuiasHorarios/1968_NOVIEMBRE.pdf#page=';
  const autoriaGuia='Guía Horario · Noviembre de 1968 · Biblioteca Ferroviaria de la Fundación de los Ferrocarriles Españoles';
  documento('pendennisFoto',ruta68,rumbo,'foto','Reino Unido · Buques de pasaje','El Pendennis Castle de la Union-Castle Line',
    'foundin_a_attic · Flickr y Wikimedia Commons · CC BY 2.0','El transatlántico atracado junto a las grúas del puerto. La fecha de la copia digital, de 2018, no permite fechar la escena.',
    'https://commons.wikimedia.org/wiki/File:Pendennis_Castle_ship.jpg');
  imagenPublicada('pendennis-castle.jpg','pendennisFoto','Wikimedia Commons · CC BY 2.0',ruta68,
    'El Pendennis Castle en el muelle','Sin fecha','foundin_a_attic','La guía anuncia el Pendennis Castle para el 5 de diciembre de 1968 en Las Palmas con destino a Southampton. La fotografía muestra el barco de la compañía Union-Castle. Se conserva la versión de Wikimedia de 1280 píxeles.');
  archivo.fotos['pendennis-castle'].licencia='CC BY 2.0';
  for(const id of rutas.personas)P[id].fotos.push('pendennis-castle');
  for(const [ref,hoja,fichero,titulo,pie] of [
    ['salidas68',14,'salidas-las-palmas-1968','De Las Palmas a Southampton, Liverpool y Londres','Las cinco salidas anunciadas desde Las Palmas a Inglaterra. Bajo el cuadro se descifran las escalas numeradas.'],
    ['vuelo68',5,'invierno-londres-1968','El vuelo directo entre Tenerife y Londres','En la primera columna del editorial, la guía recoge el vuelo directo entre las novedades de Iberia para el invierno de 1968 a 1969.']
  ]){
    documento(ref,ruta68,rumbo,'registro','Canarias · Noviembre de 1968',titulo,autoriaGuia+' · pág. '+hoja+' del PDF',pie,dirGuia+hoja);
    const rec=facsimil(fichero,ref,ruta68,rumbo,pie,fichero+'-hoja');
    recorteEnAlbum(rec,ruta68,titulo,'Noviembre de 1968','Guía Horario · pág. '+hoja+' del PDF');
  }
  documento('canariasAire65',ruta68,rumbo,'registro','Gran Canaria y Londres · 1965','El DC-8 entre Gran Canaria y Londres',
    'J. Á. Hernández Luis, M. Armengol Martín, A. González Morales y S. Sobral García · Cuadernos de Turismo 28, 2011 · págs. 84 y 87',
    'Los autores explican cómo los reactores acortaron el viaje desde Londres y datan a finales de 1965 la entrada del DC-8 de Iberia en la ruta de Gran Canaria.',
    'https://dialnet.unirioja.es/descarga/articulo/3838442.pdf#page=13');
  rutas.acceso='salidas68';
  rutas.consulta={titulo:'Tres nombres en el oeste de Inglaterra',texto:'En Cheltenham aparecen los nombres de Piedad en 1966 y Maria del Carmen en 1968. En Gloucester se leen dos formas del nombre de Dolores en un mismo asiento de 1971.',
    enlaces:[['grsi68','El índice de matrimonios del condado'],['canariasAire65','La aviación en Canarias en los años sesenta']]};
  vincularHistoria(ruta68,['pistasInglesas','ochoRios']);
  vincularHistoria('pistasInglesas',[ruta68]);
  vincularHistoria('ochoRios',['pistasInglesas',ruta68]);
  archivo.historias.splice(1,0,archivo.historias.pop());
  hito(1968,0,'Cinco barcos para Inglaterra',
    'En un mes se anunciaron cinco salidas de Las Palmas a puertos británicos. La guía también presentaba el vuelo directo de Tenerife a Londres.',
    rumbo,'palmas','salidas68','pendennis-castle','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:ruta68,mes:11,otras:['vuelo68','canariasAire65','pendennisFoto']});
  ordenarHitos();

  // Cada impreso lleva su publicación y folio. Nunca se presenta como partida de la familia.
  const margen='margenRios', tresRios='piede carmenRios lolaRios', padresRios=tresRios+' juanRios piedadM';
  relato(margen,'Una boda al margen de un nacimiento','Las Palmas y Gloucestershire · 1966–1971',
    'cheltenham-promenade-mayo-1977',padresRios,'hermanasRios inglaterraRios esquelaJuan00 certificadoGRO usoGrsi cheltenhamMay77',[
      'Una hoja de papel podía hacer el viaje de vuelta. Si una española se casaba en Inglaterra y la boda se inscribía en el consulado, la noticia llegaba al Registro Central. Otro impreso llevaba la referencia al pueblo o la ciudad donde se había inscrito el nacimiento de la novia.',
      'Piede, Carmen y Lola son tres de las tías de Diego. En los índices ingleses las tres aparecen por su nombre. Piedad en Cheltenham en 1966, Maria del Carmen en el mismo distrito en 1968 y Dolores en Gloucester en 1971.',
      'En el libro español de matrimonios hay un renglón que empieza con dos palabras, «hija de». Después vienen dos espacios. Si las bodas se inscribieron también en España, allí esperaríamos leer los nombres de Juan Ríos Martín y Piedad Martín Sosa.',
      'Un poco más abajo hay sitio para anotar el tomo y la página del nacimiento. En el otro extremo del viaje, quien recibía el aviso buscaba ese folio y escribía en el margen dónde encontrar el matrimonio. Así se podía ir de un libro al otro sin abrir el índice de los apellidos.',
      'En los consulados, el asiento que abría folio se extendía por duplicado. Un ejemplar quedaba en el registro consular y el otro se enviaba al Central. Falta saber si alguna de las tres bodas llegó a esos libros.',
      'El certificado inglés de aquellos años guarda una pista sobre el abuelo. En él se anotaban el nombre del padre de la novia y su oficio. En casa, al hablar del padre de Piede, Carmen y Lola, hay dos datos que van juntos. Se llamaba Juan Ríos Martín y era maestro.'
    ],'Los tres formularios son modelos oficiales en blanco publicados en 1959. Las inscripciones inglesas se conocen por sus índices.');
  const hm=historiaDe(margen);
  hm.mencionesRevisadas={
    1:{Piedad:null,'Maria del Carmen':null,Dolores:null,Piede:'piede',Carmen:'carmenRios',Lola:'lolaRios'},
    2:{'Juan Ríos Martín':'juanRios','Piedad Martín Sosa':'piedadM'},
    5:{Piede:'piede',Carmen:'carmenRios',Lola:'lolaRios','Juan Ríos Martín':'juanRios'}};
  const orden59='https://www.boe.es/datos/pdfs/BOE/1959/016/A00990-01015.pdf#page=';
  for(const [ref,pag,stem,titulo,explicacion] of [
    ['matrimonios59',4,'libro-matrimonios-1959','El libro de matrimonios · Modelo 2','Modelo en blanco. La línea de la novia pregunta por sus padres. Debajo de la fecha de nacimiento se reservan tres espacios para el registro, el tomo y la página.'],
    ['parte59',19,'aviso-nacimiento-1959','El aviso al registro de nacimiento · Modelo 16','El encargado enviaba los datos de la boda al lugar del nacimiento. En la mitad inferior de la hoja se imprimía el acuse de recibo.'],
    ['nacimientos59',3,'libro-nacimientos-1959','El libro de nacimientos · Modelo 1','La hoja de 1959 recoge el nombre de los padres y, bajo cada uno, los de los abuelos. El nacimiento de las hermanas pudo inscribirse con un modelo anterior.']
  ]){
    const ed='BOE · 19 de enero de 1959 · pág. '+(989+pag);
    documento(ref,margen,padresRios,'registro','España · Registro Civil',titulo,ed,explicacion,orden59+pag);
    recorteEnAlbum(facsimil(stem,ref,margen,padresRios,explicacion,stem+'-hoja'),margen,titulo,'1959','Pág. '+(989+pag));
  }
  hm.acceso='matrimonios59';
  hm.serieFotos={posicion:3,titulo:'Tres impresos para seguir la pista',fechas:['Boda','Aviso','Nacimiento'],
    fotos:['libro-matrimonios-1959','aviso-nacimiento-1959','libro-nacimientos-1959']};
  hm.piezas={4:['duplicado-consular-1957','nota-margen-1957']};
  for(const [ref,pag,stem,art,titulo,explicacion] of [
    ['consulado57',4,'duplicado-consular-1957',12,'Una copia para el Registro Central','Los cónsules extendían por duplicado los asientos que abrían folio. Uno de los dos ejemplares se remitía al Registro Central.'],
    ['referencia57',5,'nota-margen-1957',39,'Una nota en el margen del nacimiento','La ley de 1957 preveía una nota en el nacimiento que remitía al matrimonio y una referencia de vuelta.']
  ]){
    documento(ref,margen,tresRios,'registro','España · Registro Civil',titulo,'Ley de 8 de junio de 1957 · art. '+art+' · BOE, pág. '+(371+pag),explicacion,'https://www.boe.es/datos/pdfs/BOE/1957/151/A00372-00379.pdf#page='+pag);
    facsimil(stem,ref,margen,tresRios,explicacion,stem+'-hoja');
  }
  for(const [ref,pag,art,titulo,nota] of [
    ['identidad58',3,12,'Qué se anotaba para identificar a una persona','Entre los datos de identidad figuraban el nombre de los padres y el lugar de origen.'],
    ['consulado58',10,118,'El correo entre el consulado y el Central','El reglamento fijaba los diez primeros días de cada mes para remitir los duplicados del anterior.'],
    ['matrimonio58',17,253,'Los nombres de los contrayentes','La inscripción de matrimonio incluía la identidad de ambos junto a la hora, la fecha y el lugar de celebración.']
  ])documento(ref,margen,tresRios,'registro','España · Registro Civil',titulo,'Reglamento de 14 de noviembre de 1958 · art. '+art+' · BOE, pág. '+(10976+pag),nota,'https://www.boe.es/datos/pdfs/BOE/1958/296/A10977-11004.pdf#page='+pag);
  hm.consulta={titulo:'Dos nombres para cotejar',texto:'La partida inglesa permitiría contrastar el nombre y la profesión del padre. Una inscripción española de la misma boda podría dar también el nombre de la madre y el registro de nacimiento.',
    enlaces:[['certificadoGRO','Los campos del certificado inglés'],['identidad58','El nombre de los padres en el registro español'],['matrimonio58','La inscripción de matrimonio'],['consulado58','Cuándo se enviaba el duplicado']]};
  vincularHistoria(margen,['pistasInglesas','ochoRios','juanRios','salidasInglaterra']);
  for(const h of ['pistasInglesas','ochoRios','juanRios'])vincularHistoria(h,[margen]);
  archivo.historias.splice(2,0,archivo.historias.pop());
  documento('lugarGlos',pistasGB.id,tresRios,'registro','Gloucestershire · Índice matrimonial','Qué lugar da el índice del condado',
    'Gloucestershire Family History Society · 3 de marzo de 2026',
    'La sociedad que transcribió los registros explica que desde el cambio del buscador en febrero de 2026 ya no se muestra el lugar de la ceremonia. Las referencias de libro y asiento identifican el registro.',
    'https://gfhs.org.uk/2026/03/03/gloucestershire-bmd/');
  pistasGB.consulta.texto+=' Cheltenham designaba un distrito que incluía también Charlton Kings y Bishop’s Cleeve. Para saber en qué iglesia u oficina se celebró la boda hace falta otra fuente.';
  pistasGB.consulta.enlaces.push(['lugarGlos','Qué se veía antes en el índice'],['distritoChelt','Los pueblos del distrito de Cheltenham']);

  const origenCivil='https://www.boe.es/gazeta/dias/1870/06/20/pdfs/GMD-1870-171.pdf#page=';
  const paraDonPedro='bibiano donPedro doloresO antonioS';
  const aldeaRamos='ramos magdalena gonzalez diaz';
  const documentosDeFamilia=[
    ['asiento70','padresBibiano',paraDonPedro+' juanRios','padres-abuelos-1870','Los nombres de las dos parejas de abuelos',
      'Ley provisional del Registro Civil · Gaceta de Madrid, 20 de junio de 1870 · art. 48.6',
      'Entre las circunstancias del nacimiento estaban los nombres y apellidos de los padres y de los cuatro abuelos, su origen y su oficio cuando podían ser designados.',origenCivil+1],
    ['modelo70','padresBibiano',paraDonPedro+' juanRios','modelo-abuelos-1870','Un ejemplo de acta de nacimiento de 1870',
      'Dirección General de los Registros Civil y de la Propiedad y del Notariado · Gaceta de Madrid, 23 de diciembre de 1870 · pág. 3',
      'La Dirección General publicó un ejemplo para los juzgados. Tras los datos de la madre se leen por separado las dos líneas de abuelos. Los nombres de este impreso pertenecen al ejemplo.',
      'https://www.boe.es/gazeta/dias/1870/12/23/pdfs/GMD-1870-357.pdf#page=3'],
    ['fallecimiento70','antonioCharco',paraDonPedro,'padres-fallecido-1870','Qué podía contar una partida de defunción sobre los padres',
      'Ley provisional del Registro Civil · Gaceta de Madrid, 20 de junio de 1870 · art. 79.3',
      'El tercer apartado pedía indicar los nombres de los padres, sus oficios y si vivían, cuando esos datos podían hacerse constar.',origenCivil+2],
    ['bodaCanonica89','antesRamos',aldeaRamos,'padres-contrayentes-1889','Qué datos de los padres llevaba un acta de boda',
      'Instrucción de 26 de abril de 1889 · Gaceta de Madrid, 28 de abril de 1889 · art. 9.4',
      'Para las bodas canónicas a las que asistía el juez, el acta recogía los dos apellidos y el lugar de origen de los padres de los novios. El formulario C se publicó al final de la página.',
      'https://www.boe.es/gazeta/dias/1889/04/28/pdfs/GMD-1889-118.pdf#page=1']
  ];
  for(const [ref,id,personas,stem,titulo,ed,explicacion,url] of documentosDeFamilia){
    documento(ref,id,personas,'registro','España · Registro Civil',titulo,ed,explicacion,url);
    facsimil(stem,ref,id,personas,explicacion,stem+'-hoja');
  }
  const padres1909=historiaDe('padresBibiano');
  padres1909.parrafos.push('La partida de nacimiento podía ir aún más lejos. En el modelo que recibieron los juzgados en 1870, después de los padres se reservaba un párrafo para los abuelos. Si el acta de Bibiano conserva las dos líneas, por la materna podríamos saber de quién era hija María Dolores. Por la paterna se podría comprobar si Rodríguez era el segundo apellido de Pedro.');
  padres1909.piezas[padres1909.parrafos.length-1]=['padres-abuelos-1870','modelo-abuelos-1870'];
  const muerte1920=historiaDe('antonioCharco');
  muerte1920.parrafos.push('En la partida de Antonio cabía otra parte de la historia familiar. El artículo 79 de la ley de 1870 preguntaba cómo se llamaban los padres, en qué trabajaban y si vivían al morir el niño. Esos renglones permitirían comparar los apellidos de sus padres con los que se anotaron al nacer su hermano Bibiano.');
  muerte1920.piezas[muerte1920.parrafos.length-1]=['padres-fallecido-1870'];
  const antes1892=historiaDe('antesRamos');
  antes1892.parrafos[7]='En la familia se recuerda el 18 de mayo de 1892 como el día en que se casaron Francisco Ramos Díaz y María Magdalena León Llarena en La Aldea. Si el juez asistió a una boda por la Iglesia, el acta civil tenía un renglón especialmente valioso. Allí se pedían los dos apellidos y el pueblo de origen de los padres de cada novio. Sería una forma de buscar el segundo apellido de María Antonia Díaz y los nombres de los padres de Magdalena.';
  antes1892.piezas[7]=['padres-contrayentes-1889'];
  const padresJuan=historiaDe('juanRios');
  for(const clave of ['asiento70','modelo70'])if(!padresJuan.fuentes.includes(clave))padresJuan.fuentes.push(clave);
  padresJuan.parrafos.push('El abuelo y su hijo mayor compartían los apellidos Ríos Martín. Una partida de nacimiento permitiría distinguir las dos generaciones. En la del hijo, los padres que buscamos son Juan Ríos Martín y Piedad Martín Sosa. En la del maestro nacido hacia 1910, los renglones de los padres y de los abuelos podrían llevar el árbol dos generaciones más atrás.');
  padresJuan.piezas[padresJuan.parrafos.length-1]=['modelo-abuelos-1870'];
  (padresJuan.mencionesRevisadas||={})[padresJuan.parrafos.length-1]={'Juan Ríos Martín':'juanRios','Piedad Martín Sosa':'piedadM'};
  documento('oficina60',ruta68,rumbo,'registro','España · Emigración','Un registro para las solicitudes de trabajo en el extranjero',
    'Ley 93/1960 · Base sexta, apartado 3 a) · 23 de diciembre de 1960',
    'Las oficinas de colocación recogían las solicitudes de quienes buscaban trabajo fuera del país con contrato y las ofertas de empresas extranjeras.',
    'https://www.boe.es/boe/dias/1960/12/23/pdfs/A17602-17606.pdf#page=3');
  documento('oficina61',ruta68,rumbo,'registro','España · Emigración','La ficha que se abría antes de hacer el viaje',
    'Dirección General de Empleo · Resolución de 23 de diciembre de 1960 · BOE, 9 de enero de 1961, pág. 327',
    'El apartado tercero explica qué recogían las oficinas de colocación en las fichas auxiliares de trabajadores emigrantes. La inscripción correspondía a una solicitud de empleo.',
    'https://www.boe.es/boe/dias/1961/01/09/pdfs/A00326-00327.pdf#page=2');
  documento('oficina71',ruta68,rumbo,'registro','España · Emigración','Los registros de emigrantes en 1971',
    'Ley 33/1971 · Art. 12.2 · 23 de julio de 1971','La Organización Sindical continuó a cargo de estos registros en colaboración con el Instituto Español de Emigración.',
    'https://www.boe.es/boe/dias/1971/07/23/pdfs/A12083-12089.pdf#page=2');
  const fichaEmpleo=facsimil('registro-emigrantes-1961','oficina61',ruta68,rumbo,'Desde las oficinas de colocación se podía seguir la situación laboral y personal de cada inscrito. Instrucciones de 1960, publicadas en enero de 1961.','registro-emigrantes-1961-hoja');
  rutas.parrafos.splice(4,0,'Para algunas personas el primer papel del viaje era una ficha de trabajo. En las oficinas de colocación coincidían las solicitudes de quienes buscaban empleo fuera de España y las ofertas de las empresas extranjeras. Una persona podía inscribirse y quedarse en casa. Otra podía viajar por su cuenta, sin pasar por aquella oficina.');
  rutas.piezas[4]=[fichaEmpleo.fichero];
  rutas.juntoAlParrafo={5:'oxford-street-1966'};
  rutas.consulta.texto+=' La búsqueda en los registros de trabajo de Las Palmas sigue abierta. Aún se desconoce si se conservaron las fichas de aquellos años.';
  rutas.consulta.enlaces.push(['oficina61','Las fichas de trabajo en el BOE de 1961']);
  vincularHistoria(ruta68,[margen]);
  (padres1909.mencionesRevisadas||={})[padres1909.parrafos.length-1]={'María Dolores':'doloresO',Pedro:'donPedro',Bibiano:'bibiano'};
  (muerte1920.mencionesRevisadas||={})[muerte1920.parrafos.length-1]={Antonio:'antonioS',Bibiano:'bibiano'};
  (antes1892.mencionesRevisadas||={})[7]={'Francisco Ramos Díaz':'ramos','María Magdalena León Llarena':'magdalena','María Antonia Díaz':'diaz',Magdalena:'magdalena'};

  // Las fotografías de La Rama proceden de las láminas del congreso.
  const subir='subidaRama', bandaDelPueblo=historiaDe('fiestas');
  const revistaRama='https://dialnet.unirioja.es/descarga/articulo/9045907.pdf#page=';
  const creditoRama='Francisco Suárez Moreno · Actas del III Congreso Internacional de la Bajada de la Virgen · 2023 · tomo II';
  relato(subir,'Cuando cerraban los bares de La Plaza','La Aldea · La Subida de la Rama',
    'rama-banda-1959 rama-iglesia-1962 rama-subida-jerez-2005 rama-plano rama-portador-1975 rama-luci-2005 rama-reparacion-2022',
    'juan felix pepeO','primerasGalas banda marinita memoriaPlaza',[
      'Al terminar las fiestas de San Nicolás, los dueños de los bares de La Plaza por fin podían cerrar y salir a divertirse. Las papagüevas esperaban en el barranquillo Hondo a que las llevaran al Ayuntamiento. Un grupo de amigos decidió sacarlas otra vez. Tocaba subir la Rama.',
      'En 2004, Francisco Valencia del Pino atribuyó la ocurrencia a Paco Ventura. Calculaba que sería 1950 o 1951. Por la Montañeta y Los Cardones se oyeron el clarinete de Alfonso Rodríguez y los platillos de Ofito. Al oscurecer encendieron teas.',
      'Francisco estaba sentado en La Rambla con Miguel Rodríguez Quintana. En la entrevista habla de un bar que llevaban dos cuñados y nombra a Pepe Ojeda. A Panchito Suárez, que hacía de alcalde, le pidieron una figura. Les prestó la que en el pueblo llamaban «El Negro». También se unió un Félix Ojeda.',
      'Titi Marina y Titi Carmen eran hermanas de Faustina. Sus maridos, Paco Ventura y Pepe Ojeda, eran cuñados. Diego reconoce a los dos en el relato de aquella primera Subida. En casa de Lali también había un tío llamado Félix, aunque todavía no sabemos si era el que salió con ellos.',
      'La Bajada era mucho más antigua. En septiembre de 1907 la banda que había impulsado Juan León Llarena ya salía a la calle con los gigantones. Con el tiempo, el camino desde Los Llanos hasta La Plaza se alargó unos 865 metros hasta el barranquillo Hondo. Allí donde acababa la Bajada empezó la Subida.',
      'Antonio Sosa Suárez recordaba otra salida, la del año en que volvió de Brasil, hacia 1965. Esta vez sonó también su saxofón. Hubo años en que nadie organizó la vuelta. En los ochenta la Subida encontró un sitio fijo al final de las fiestas.',
      'En el taller, Aarón Martín García se inclina sobre la cara del Moro con un pincel en la mano. La foto es de 2022. En la misma página aparecen los trabajos de Juan Antonio Godoy Delgado, que empezó en 1990 con las fiestas de Tasarte.'
    ],'Francisco Valencia del Pino situó la salida hacia 1950 o 1951. Las entrevistas son del 26 de julio de 2004. La foto de la banda se tomó hacia 1959.');
  const subirH=historiaDe(subir);
  subirH.personas.push('carmen','lali','marina','ventura','faustina');
  subirH.mencionesRevisadas={
    1:{'Paco Ventura':'ventura','Francisco Valencia del Pino':null,'Alfonso Rodríguez':null,Ofito:null},
    2:{'Pepe Ojeda':'pepeO','Félix Ojeda':null,'Miguel Rodríguez Quintana':null,'Panchito Suárez':null,Francisco:null},
    3:{'Paco Ventura':'ventura','Pepe Ojeda':'pepeO',Félix:'felix','Titi Marina':'marina','Titi Carmen':'carmen',Lali:'lali',Faustina:'faustina'},
    4:{'Juan León Llarena':'juan'},5:{'Antonio Sosa Suárez':null},
    6:{'Aarón Martín García':null,'Juan Antonio Godoy Delgado':null}};
  subirH.acceso='primerasGalas';
  const origenRama=[
    [8,'ramaAvisos','El sermón de 1901 y los gigantones de 1907','El cronista reproduce los anuncios que publicó el Diario de Las Palmas el 2 de septiembre de 1901 y el 4 de septiembre de 1907.'],
    [12,'ramaAntigua','Con la banda hacia Los Llanos','Dos fotografías de La Aldea hacia 1959 y 1962. El autor propone que la segunda sea una Subida.'],
    [16,'ramaMapa','La Plaza, el barranquillo Hondo y los portadores','El plano distingue el recorrido antiguo, de unos 1.100 metros, de los 865 metros añadidos hacia 1950. Encima aparecen dos portadores y el monumento.'],
    [18,'ramaSaxo','Dos recuerdos de la Subida y una foto en Jerez','Al final del relato de Francisco Valencia del Pino sigue el de Antonio Sosa Suárez. La fotografía es de 2005.'],
    [21,'ramaCuatro','El taller municipal hacia 2015','Aarón Martín García fotografió cuatro figuras. El texto distingue las de fabricación local de la adquirida en Zaragoza.'],
    [22,'ramaPicos','El almacén de Los Picos en 2005','Una vista de la salida y dos detalles muestran las figuras de Víctor Valencia y Juan Antonio Santana.'],
    [23,'ramaArtesanos','Artesanos de La Aldea y Tasarte','En la parte superior se ve a Aarón Martín García reparando una figura en 2022. Debajo hay dos obras de Juan Antonio Godoy Delgado.'],
    [25,'ramaTasarte','Una cabeza de gomaespuma en Tasarte','El cronista sitúa en 1990 el primer trabajo de Juan Antonio Godoy Delgado para las fiestas del barrio.']
  ];
  for(const [pag,ref,tit,pie] of origenRama)
    documento(ref,subir,pag===8?'juan':'',pag===8||pag===25?'registro':'foto','La Aldea · La Rama',tit,creditoRama+' · pág. '+(578+pag),pie,revistaRama+pag);
  const albumRama=[
    [12,'rama-banda-1959','El camino hacia Los Llanos','Hacia 1959','La comitiva y la banda van a buscar la rama. Suárez Moreno identifica media docena de figuras procedentes de El Ingenio, en Barcelona.'],
    [12,'rama-iglesia-1962','Papagüevas junto a la iglesia','Hacia 1962','Los niños se acercan a la comitiva. El cronista cree que la escena podría corresponder a una Subida de la Rama.'],
    [16,'rama-portador-1975','Mateo Cabrera Castellano bajo la figura','Hacia 1975','El armazón se apoya en los hombros y deja un hueco delante de la cara del portador.'],
    [16,'rama-luci-2005','Luci Valencia Castellano','2005','Una de las portadoras de las papagüevas de La Aldea.'],
    [16,'rama-monumento','El monumento junto al almacén de la Casa Nueva','Sin fecha','Junto al almacén de la Casa Nueva, en el barranquillo Hondo, se levanta el monumento que señala el final de la Bajada.'],
    [16,'rama-plano','De Los Llanos al barranquillo Hondo','Publicado en 2023','El tramo más antiguo enlazaba Los Llanos con La Plaza. Hacia 1950 la Bajada se prolongó hasta Jerez por la calle Doctor Fleming.'],
    [18,'rama-subida-jerez-2005','La Subida a su paso por Jerez','2005','Al fondo se distingue el almacén de la Casa Nueva. En este lugar empieza la Subida y acaba la Bajada.'],
    [21,'rama-taller-2015','Cuatro figuras en el taller municipal','Hacia 2015','Tres de las piezas se hicieron en La Aldea. La cuarta, conocida en el pueblo como el Moro, llegó de un taller de Zaragoza.','Aarón Martín García'],
    [22,'rama-los-picos-2005','La Bajada junto al almacén de Los Picos','2005','La comitiva se reúne en Los Llanos. El pie de la imagen atribuye las figuras nuevas a Víctor Valencia y Juan Antonio Santana.'],
    [22,'rama-los-picos-detalle-2005','A hombros, entre las banderas','2005','Una de las fotografías de detalle de la salida que recoge el cronista en la página 600.'],
    [22,'rama-los-picos-figuras-2005','Una chistera en la Bajada','2005','Otra vista de las papagüevas que acompañaron a la comitiva en 2005.'],
    [23,'rama-reparacion-2022','Aarón Martín García retoca el rostro del Moro','2022','Con un pincel en la mano, el artesano repasa la frente de la figura. El cronista fecha la reparación en 2022.'],
    [23,'rama-tasarte-flores','Una figura de Tasarte con vestido de flores','Sin fecha','La primera de las dos papagüevas que el cronista atribuye a Juan Antonio Godoy Delgado, vecino de Tasarte.'],
    [23,'rama-tasarte-musica','Otra figura de Tasarte desfila con los músicos','Sin fecha','Una de las papagüevas de Juan Antonio Godoy Delgado, con la banda al fondo.']
  ];
  for(const [pag,k,titulo,fecha,pie,fotografo] of albumRama){
    const ref=origenRama.find(x=>x[0]===pag)[1];
    imagenPublicada(k+'.jpg',ref,'F. Suárez Moreno · pág. '+(578+pag),subir,titulo,fecha,fotografo|| (pag===16&&k==='rama-plano'?'Plano publicado por Francisco Suárez Moreno':'Fotografía sin firma en el pie'),pie);
    archivo.fotos[k].soloContexto=true;
    if(!subirH.fotos.includes(k))subirH.fotos.push(k);
  }
  subirH.juntoAlParrafo={2:'rama-iglesia-1962',4:'rama-plano',5:'rama-subida-jerez-2005'};
  subirH.serieFotos={titulo:'Quienes llevan y cuidan las figuras',posicion:6,
    fotos:['rama-portador-1975','rama-luci-2005','rama-reparacion-2022'],fechas:['Hacia 1975','2005','2022']};
  bandaDelPueblo.fuentes.push('ramaAvisos','ramaAntigua','ramaPicos');
  bandaDelPueblo.fotos.push('rama-banda-1959','rama-iglesia-1962','rama-los-picos-2005');
  bandaDelPueblo.serieFotos={titulo:'La fiesta en las calles de La Aldea',posicion:4,
    fotos:['rama-banda-1959','rama-iglesia-1962','rama-los-picos-2005'],fechas:['Hacia 1959','Hacia 1962','2005']};
  bandaDelPueblo.parrafos[4]='Cuando se acababa la fiesta quedaban aún las ganas de tocar. En una entrevista de 2004, Francisco Valencia del Pino contó cómo un grupo de amigos volvió a sacar las papagüevas. Aquel viaje en sentido contrario se conoce en La Aldea como la Subida de la Rama.';
  bandaDelPueblo.parrafos[1]+=' El programa de septiembre de aquel año anunciaba para el día 9 un recorrido de la banda a las seis de la mañana y la Bajada con los gigantones a las nueve.';
  (bandaDelPueblo.mencionesRevisadas||={})[4]={'Francisco Valencia del Pino':null};
  vincularHistoria(subir,['fiestas','academia','felix','lali','plazaMusica']);
  for(const h of ['fiestas','academia','felix','lali','plazaMusica'])vincularHistoria(h,[subir]);
  archivo.historias.splice(3,0,archivo.historias.pop());
  const hBanda07=archivo.hitos.find(e=>e.inicio===1907&&e.fuente==='banda');
  Object.assign(hBanda07,{historia:'fiestas',otras:['ramaAvisos'],foto:'juan-leon-llarena'});
  hito(1959,0,'La comitiva que iba a buscar la rama','En una foto de hacia 1959, la banda y las papagüevas avanzan por la calle principal hacia Los Llanos.','','aldea','ramaAntigua','rama-banda-1959','Contexto histórico');
  Object.assign(archivo.hitos.at(-1),{historia:subir,otras:['ramaMapa','ramaSaxo']});
  ordenarHitos();

  const viaTrujillo=historiaDe('edadCura');
  documento('calleTrujillo',viaTrujillo.id,'juan','registro','Trujillo · Villa de Moya','La calle Párroco Juan León en Trujillo',
    'Ayuntamiento de la Villa de Moya · Plan municipal de accesibilidad · Plan de accesibilidad en el urbanismo · pág. 52',
    'El sector 3 menciona Párroco Juan León en el primer tramo junto a Las Acacias y Juan XXIII. Falta el segundo apellido. Para saber a quién se dedicó la calle habría que localizar el acuerdo de rotulación.',
    'https://transparencia.villademoya.es/storage/uploads/172078892020210225_PLAN%20MUNICIPAL%20DE%20ACCESIBILIDAD%20DE%20MOYA.pdf#page=58');
  const calleMoya=facsimil('moya-calle-parroco-juan-leon','calleTrujillo',viaTrujillo.id,'juan','El plano de trabajo del Ayuntamiento nombra la calle Párroco Juan León en el barrio de Trujillo. La relación con Juan León Llarena sigue abierta.','moya-calle-parroco-juan-leon-hoja',true);
  recorteEnAlbum(calleMoya,viaTrujillo.id,'Calle Párroco Juan León en Trujillo','Villa de Moya','Plan municipal · pág. 52');
  viaTrujillo.parrafos.push('En Trujillo, un barrio de Moya, hay una calle Párroco Juan León. El Ayuntamiento la sitúa en el mismo tramo que Las Acacias y Juan XXIII. En el callejero, el nombre se detiene justo antes de Llarena. El acuerdo municipal que dio nombre a la calle podría decirnos si recuerda al hermano de Magdalena.');
  viaTrujillo.piezas[viaTrujillo.parrafos.length-1]=[calleMoya.fichero];
  (viaTrujillo.mencionesRevisadas||={})[viaTrujillo.parrafos.length-1]={'Juan León':null,'Juan XXIII':null,Magdalena:'magdalena'};

  const recienteDelPleno=historiaDe('garajeBibiano');
  archivo.historias.splice(archivo.historias.indexOf(recienteDelPleno),1);
  archivo.historias.unshift(recienteDelPleno);

  const recienteDeLaPalmilla=historiaDe('esquinaOjeda');
  vincularHistoria('subidaRama',[recienteDeLaPalmilla.id]);
  archivo.historias.splice(archivo.historias.indexOf(recienteDeLaPalmilla),1);
  archivo.historias.unshift(recienteDeLaPalmilla);

  const recienteBanda=historiaDe('bandaCalle');
  archivo.historias.splice(archivo.historias.indexOf(recienteBanda),1);
  archivo.historias.unshift(recienteBanda);

  // La pregunta se conserva al abrir la hoja completa desde el archivo.
  const preguntasDeArchivo={
    esquinaOjeda:'¿Era José el marido de Titi Carmen?',
    edadCura:'¿Recuerda esta calle al hermano de Magdalena?',
    padresBibiano:'¿Era el dueño de la finca el padre de Bibiano?',
    seis:'¿Es Ana María, la hija de Bibiano y Faustina?',
    firmaRamos:'¿Era el concejal el padre de Francisco Ramos Díaz?',
    galope:'¿Era el jinete el hermano de Faustina?',
    vocalPedro:'¿A qué Pedro Sánchez se refiere el acta?',
    inspectorFilologia:'¿Era Juan Antonio, el inspector?',
    elenaDocente:'¿Era la maestra hermana de Faustina?'
  };
  for(const c of archivo.recortes){
    if(!c.pendiente)continue;
    const pregunta=preguntasDeArchivo[c.historia];
    if(pregunta)c.pregunta=pregunta;
  }

  const escuelaDelCamino=historiaDe('escuelaEspinos');
  archivo.historias.splice(archivo.historias.indexOf(escuelaDelCamino),1);
  archivo.historias.splice(2,0,escuelaDelCamino);

  vincularHistoria('ochoRios',['quintasRios']);
  for(const id of ['callesIsleta','quintasRios']){
    const h=historiaDe(id);
    archivo.historias.splice(archivo.historias.indexOf(h),1);
    archivo.historias.unshift(h);
  }

  // La cédula de 1920 se transcribe como una rama independiente.
  // El posible enlace con Carmela no interviene en los cálculos de parentesco.
  const hijosLazareto=[
    ['sinforosaAP','Sinforosa','f',22,'En el padrón de 1910 abre la lista de los hijos. A su lado escribieron trece años. En octubre de 1928, la prensa la sitúa en la misma calle de La Isleta que el padrón de 1920. Viajaba en una guagua con su madre y dos de sus hermanas.'],
    ['carmenAP','Carmen','f',18,'La noche del 31 de diciembre de 1910 tenía siete años según el padrón. El escribiente puso «En la escuela» en la casilla de ocupación. En 1920 aparece justo debajo de Sinforosa. Una esquela de San Nicolás da el mismo nombre que el suyo a la posible madre de Carmela.'],
    ['andresAP','Andrés','m',14,'Compartía el nombre de pila con su padre. En el padrón de 1910 tenía seis años. En 1920 lo anotaron como jornalero, igual que a su padre.'],
    ['manuelAP','Manuel','m',13,'Su nombre viene después del de su hermano Andrés en los dos padrones. Al acabar 1910 constaban dos años junto a su nombre y diez años más tarde el escribiente anotó trece.'],
    ['antoniaAP','Antonia','f',11,'En la hoja del Lazareto su nombre está entre los de Manuel y Asunción. El periódico que contó el vuelco de la guagua en 1928 la identifica como hermana de Sinforosa.'],
    ['asuncionAP','Asunción','f',9,'Se llamaba igual que su madre, Asunción Padrón Roque. Las dos aparecen en el padrón de 1920 y en la noticia de la guagua que volcó en la calle Albareda en octubre de 1928.'],
    ['pedroAP','Pedro','m',7,'En la cédula de 1920 aparece entre Asunción y José. En la de 1910 había otro asiento a nombre de Pedro, de un año. Las edades de los dos asientos dejan abierta la posibilidad de que fueran dos niños distintos.'],
    ['joseAP','José','m',5,'Cuando el Ayuntamiento hizo el recuento de 1920 tenía cinco años. En la cédula aparece después de Pedro y antes de Leonarda, la más pequeña.'],
    ['leonardaAP','Leonarda','f',1,'En la última línea de la hoja de los Auyanet se lee Leonarda. Le anotaron un año de edad y, como a sus hermanos, Las Palmas como lugar de nacimiento.']
  ];
  const grupoIsleta=['andresAM','asuncionPR',...hijosLazareto.map(h=>h[0])];
  persona('andresAM','Andrés','Auyanet Medina','m',1,'Jornalero del muelle','palmas',
    'Había nacido en Gáldar. En la Nochevieja de 1910 vivía en Chozas de La Isleta con Asunción Padrón Roque y cinco hijos. En la columna del oficio se lee que trabajaba de jornalero en el muelle. Diez años después, padre e hijo llevaban el nombre de Andrés y en los dos renglones figuraba el mismo oficio.',
    'ingles10 bahia','nocheCiudad20','Muelle · La Isleta · Lazareto');
  persona('asuncionPR','Asunción','Padrón Roque','f',1,'Natural de Guía','palmas',
    'Era de Guía. En 1910 compartía casa con Andrés Auyanet Medina en Chozas de La Isleta. El padrón de 1920 la sitúa en la sección del Lazareto. En octubre de 1928 un periódico la nombra junto a tres de sus hijas, Sinforosa, Asunción y Antonia.',
    'bahia','nocheCiudad20','La Isleta · Lazareto');
  for(const [id,nombre,sexo,edad,texto] of hijosLazareto){
    persona(id,nombre,'Auyanet Padrón',sexo,2,edad+(edad===1?' año':' años')+' en 1920','palmas',
      texto,'bahia','nocheCiudad20','La Isleta · Lazareto · 1920');
  }
  F.auyanet={titulo:'Auyanet Padrón',padres:grupoIsleta.slice(0,2),hijos:grupoIsleta.slice(2),fuente:'familiaLazareto'};
  for(const id of grupoIsleta)P[id].ramaEnEstudio='isletaCarmen';
  P.andresAM.profesion='Jornalero del muelle';
  P.andresAP.profesion='Jornalero';

  relato('isletaCarmen','Las dos Asunciones y la guagua','La Isleta · 1910, 1920 y 1928',
    'auyanet-1920-nombres bahia ingles10',
    [...grupoIsleta,'carmela','padreC','marcos'].join(' '),'nocheCiudad10 nocheCiudad20 vozCarmela auyanet98 nietosGonzalez hijosGonzalez03',[
    'En el padrón de La Isleta hay dos Asunciones en una misma casa. A la primera, Asunción Padrón Roque, le anotaron «Guía» en la casilla del pueblo natal. La segunda, Asunción Auyanet Padrón, era su hija. Ocho años después las dos volverían a aparecer juntas, esta vez en la primera plana de un periódico.',
    'La historia de la casa empieza en otro libro. En la última línea de una página del padrón de 1910 está Asunción Padrón Roque. Justo encima, su marido, Andrés Auyanet Medina, natural de Gáldar y jornalero del muelle. A la izquierda, en letra pequeña, se lee el número de la cédula, 542.',
    'Al pasar la hoja aparecen cinco nombres unidos por una llave. Sinforosa, Carmen, Andrés, Manuel y Pedro. Los apellidos, Auyanet Padrón, están escritos una sola vez. Carmen tenía siete años. Donde su padre tenía anotado el trabajo del muelle, a ella le pusieron «En la escuela».',
    'El 31 de diciembre de 1920 los encontramos en la sección del Lazareto. Ahora caben todos en una página. El padre, la madre y nueve hijos. Sinforosa y Carmen encabezan de nuevo la lista. Después de Andrés y Manuel se leen Antonia, Asunción, Pedro, José y Leonarda. El mayor de los varones ya figura como jornalero.',
    'La guagua iba llena. Según La Gaceta de Tenerife, un automóvil de servicio público chocó con ella en la calle Albareda, en el Puerto de La Luz. Al volcar el vehículo resultaron heridas Sinforosa Auyanet Padrón, su madre y sus hermanas Asunción y Antonia. El periódico del 20 de octubre de 1928 da para Sinforosa las mismas señas del padrón de 1920, calle B, número 10.',
    'La pista que nos trajo hasta esta casa fue la de Carmela. Su madre podría ser la Carmen Auyanet Padrón que figura en una esquela de San Nicolás en 2002. El anuncio menciona a Antonia y a Mariano como hermanos. Cuatro años antes aparecen Carmen, Antonia y Mariano entre los hermanos de una Asunción Auyanet Padrón. En 2005, la esquela de Antonia vuelve a nombrar a Mariano.',
    'Hay edades que no encajan del todo. Si la Carmen de la esquela tenía 99 años el 12 de diciembre de 2002, pudo tener siete en 1910. Diez años después el padrón le da dieciocho. Y Mariano no figura en la hoja de 1920. Para saber si la niña de la escuela fue la madre de Carmen González Auyanet nos falta el documento que reúna a la hija, la madre y los abuelos.'
  ]);
  const casaCarmen=historiaDe('isletaCarmen');
  const docNoche='Archivo Histórico Provincial de Las Palmas · Ayuntamiento de Las Palmas de Gran Canaria · ';
  const cedulaDiez='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a25df00026a10000000000000001c03';
  const cedulaVeinte='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDocumentos/1a244fc0e7f380000000000000001bff';
  for(const [ref,nombre,anio,num,titulo,pie,ids] of [
    ['auyanetDiez','auyanet-1910-padres',1910,133,'Los padres al pie de la hoja','Cédula 542. Andrés Auyanet Medina, de Gáldar, y Asunción Padrón Roque, de Guía, ocupan las dos últimas líneas.','andresAM asuncionPR'],
    ['hermanosDiez','auyanet-1910-hijos',1910,134,'Una llave junto a los nombres','La numeración de la cédula continúa del 3 al 7. El nombre del lugar es Chozas-Isleta. En el renglón de Carmen se lee que iba a la escuela.','sinforosaAP carmenAP andresAP manuelAP'],
    ['seccionLazareto','auyanet-lazareto',1920,442,'Sección 20, Lazareto','El encabezado de la sección que contiene la cédula 55 identifica el barrio.',grupoIsleta.join(' ')],
    ['familiaLazareto','auyanet-1920',1920,453,'Los once de la cédula 55','Andrés y Asunción aparecen como matrimonio, con nueve hijos. En la columna del nombre de la calle figura la letra B. Las edades son las que declaró la casa en 1920.',grupoIsleta.join(' ')]
  ]){
    const ficha='Padrón de '+anio+' · archivo '+(anio===1910?'005':'004')+' · imagen '+num;
    documento(ref,casaCarmen.id,ids,'registro','La Isleta · '+anio,titulo,docNoche+ficha,pie,anio===1910?cedulaDiez:cedulaVeinte);
    const rec=facsimil(nombre,ref,casaCarmen.id,ids,pie);
    recorteEnAlbum(rec,casaCarmen.id,titulo,'31 dic '+anio,ficha);
  }
  const filaAP=facsimil('auyanet-1920-nombres','familiaLazareto',casaCarmen.id,grupoIsleta.join(' '),
    'En la columna de los nombres se repiten dos veces Andrés y otras dos Asunción. La lista acaba con Leonarda.');
  recorteEnAlbum(filaAP,casaCarmen.id,'Andrés, Asunción y sus nueve hijos','31 dic 1920','Padrón de 1920 · archivo 004 · imagen 453',grupoIsleta);
  const recAlbareda=facsimil('guagua-albareda-1928','vuelcoAlbareda',casaCarmen.id,'asuncionPR sinforosaAP asuncionAP antoniaAP',
    'El periódico nombra a Sinforosa, a su madre Asunción Padrón Roque y a sus hermanas Asunción y Antonia. La noticia da la dirección de Sinforosa.','ull-0003974632-p1');
  documento(recAlbareda.ref,casaCarmen.id,recAlbareda.personas.join(' '),'registro','Puerto de La Luz · octubre de 1928',
    'La guagua que volcó en Albareda','La Gaceta de Tenerife · 20 oct 1928 · pág. 1 · Hemeroteca ULL',recAlbareda.pie,
    'https://veda.bbtk.ull.es/pdf.raw?lang=es&page=1&query=id%3A0003974632&view=hemeroteca');
  recorteEnAlbum(recAlbareda,casaCarmen.id,'La noticia de la calle Albareda','20 oct 1928','La Gaceta de Tenerife · pág. 1');

  for(const [ref,titulo,edicion,nota,url] of [
    ['auyanetEdad02','San Nicolás, diciembre de 2002','Canarias 7 · 20 dic 2002 · pág. 82',
      'En el fragmento sobre el 12 de diciembre, la edad de 99 años precede a la mención de la hija Carmen González Auyanet, su marido y sus tres hijos. El índice intercala dos esquelas.','https://veda.bbtk.ull.es/results.vm?o=&w=%22Auyanet%22+%2299+a%C3%B1os%22+%22Antonia%22&lang=es&view=general&f='],
    ['auyanetFamilia98','Los hermanos de Asunción','La Provincia · 20 y 22 ene 1998 · págs. 68 y 69',
      'En los avisos figuran Carmen, Antonia y Mariano Auyanet Padrón en ese orden. Los fragmentos reúnen varias columnas y no permiten asignar todas las edades.','https://veda.bbtk.ull.es/results.vm?o=&w=%22Antonia%22+%22Mariano+Auyanet+Padr%C3%B3n%22&lang=es&view=general&f='],
    ['auyanetAntonia05','Antonia y su hermano Mariano','Canarias 7 · 7 y 10 mar 2005 · págs. 83 y 84',
      'El aviso por Antonia Auyanet Padrón menciona a Mariano Auyanet Padrón como hermano. Se ha leído el fragmento público del catálogo.','https://veda.bbtk.ull.es/results.vm?o=&w=%22Auyanet%22+%22Mariano%22+%22Darias+Ferrer%22&lang=es&view=general&f=']
  ]){
    documento(ref,casaCarmen.id,'carmela padreC','registro','Gran Canaria · '+edicion.split(' · ')[1],titulo,edicion+' · Índice de la ULL',nota,url);
  }
  casaCarmen.serieFotos={titulo:'La cédula 542, repartida en dos páginas',posicion:2,fechas:['Los padres','Los hijos'],fotos:['auyanet-1910-padres','auyanet-1910-hijos']};
  casaCarmen.piezas={3:['auyanet-lazareto','auyanet-1920'],4:['guagua-albareda-1928']};
  casaCarmen.acceso='familiaLazareto';
  casaCarmen.mencionesRevisadas={
    0:{'Asunción Padrón Roque':'asuncionPR','Asunción Auyanet Padrón':'asuncionAP'},
    1:{'Asunción Padrón Roque':'asuncionPR','Andrés Auyanet Medina':'andresAM'},
    2:{Sinforosa:'sinforosaAP',Carmen:'carmenAP',Andrés:'andresAP',Manuel:'manuelAP',Pedro:null},
    3:{Sinforosa:'sinforosaAP',Carmen:'carmenAP',Andrés:'andresAP',Manuel:'manuelAP',Antonia:'antoniaAP',Asunción:'asuncionAP',Pedro:'pedroAP',José:'joseAP',Leonarda:'leonardaAP'},
    4:{'Sinforosa Auyanet Padrón':'sinforosaAP',Asunción:'asuncionAP',Antonia:'antoniaAP'},
    5:{Carmela:'carmela','Carmen Auyanet Padrón':null,'Asunción Auyanet Padrón':null,Antonia:null,Mariano:null,Carmen:null},
    6:{Carmen:null,Mariano:null,'Carmen González Auyanet':'carmela'}
  };
  casaCarmen.consulta={titulo:'Dos generaciones en el padrón',
    texto:'El árbol de los Auyanet Padrón reproduce la cédula de 1920. En 1910 había un Pedro de un año y en 1920 figura uno de siete. El padre pasa de cuarenta años a cincuenta y siete en el mismo intervalo. Los dos recuentos se pueden comparar sin dar por buenas todas las edades.',
    enlaces:[['hermanosDiez','1910 · Archivo 005 · Imágenes 133 y 134'],['familiaLazareto','1920 · Archivo 004 · Imagen 453'],['auyanetEdad02','La esquela del 20 de diciembre'] ]};
  const pistaCarmela=historiaDe('carmela');
  pistaCarmela.consulta.titulo='La niña de Chozas de La Isleta';
  pistaCarmela.consulta.texto='El padrón de 1910 recoge a una Carmen Auyanet Padrón de siete años en La Isleta. El de 1920 la sitúa junto a dos hermanas, Antonia y Asunción. Los tres nombres reaparecen en varias esquelas. En 2002 figura una Carmen Auyanet Padrón, viuda de Juan González Pérez. La partida de nacimiento de Carmela permitiría contrastar sus padres y abuelos con los dos padrones.';
  for(const ref of ['hermanosDiez','familiaLazareto','auyanetEdad02']){
    pistaCarmela.fuentes.push(ref);
    apuntar('carmela',ref);
  }
  pistaCarmela.consulta.enlaces.unshift(['familiaLazareto','Los once nombres de 1920']);
  for(const id of ['carmela','callesIsleta','disa'])vincularHistoria(id,[casaCarmen.id]);
  vincularHistoria(casaCarmen.id,['carmela','callesIsleta','disa','pepito']);
  hito(1920,0,'Once personas en el Lazareto','El 31 de diciembre el padrón de Las Palmas recoge al matrimonio de Andrés Auyanet Medina y Asunción Padrón Roque con sus nueve hijos. El vínculo de esta familia con Carmela sigue en estudio.',grupoIsleta.join(' '),'palmas','familiaLazareto','auyanet-1920-nombres','Padrón de habitantes');
  archivo.hitos.at(-1).historia=casaCarmen.id;
  hito(1928,0,'Una guagua vuelca en Albareda','La Gaceta de Tenerife del 20 de octubre nombra a Sinforosa, a su madre Asunción Padrón Roque y a sus hermanas Antonia y Asunción entre los viajeros heridos.','sinforosaAP asuncionPR antoniaAP asuncionAP','palmas','vuelcoAlbareda','guagua-albareda-1928','Prensa de la época');
  archivo.hitos.at(-1).historia=casaCarmen.id;
  ordenarHitos();
  archivo.historias.splice(archivo.historias.indexOf(casaCarmen),1);
  archivo.historias.unshift(casaCarmen);

  // Fotografías del entorno. Las personas de las fotos de calle no se han identificado.
  const dosIsletas=historiaDe('callesIsleta');
  const artesPuerto='https://laregenta.org/xtras/2024/02/202404-vuelta-andadas-ficha-paseo_laregenta-org.pdf#page=3';
  const fuenteIsla='https://sabiosguiasinterpretes.com/las-palmas-de-gc-la-isleta/';
  for(const [rel,ref,nombre,titulo,fecha,detalle,pie] of [
    [casaCarmen,'isletaRejon','calle-juan-rejon','Las guaguas de la calle Juan Rejón','Sin fecha','Calle Juan Rejón',
      'Varios vehículos circulan junto a los raíles y los cables del tranvía. La noticia de 1928 sitúa el vuelco en una calle distinta, Albareda.'],
    [dosIsletas,'isletaObras','isleta-obras-1920','El alcantarillado de La Isleta','1920–1925','Obreros en la construcción del alcantarillado',
      'La cuadrilla posa delante de los tubos del alcantarillado. Al fondo se ve el mar. La imagen permite asomarse al barrio en los años del segundo padrón.']
  ]){
    const credito='FEDAC · Colección José A. Pérez Cruz';
    documento(ref,rel.id,'','foto','La Isleta',titulo,credito+' · Sabios Guías e Intérpretes',pie,fuenteIsla);
    imagenPublicada(nombre+'.webp',ref,detalle,rel.id,titulo,fecha,credito,pie);
    archivo.fotos[nombre].soloContexto=true;
    rel.fotos.push(nombre);
  }
  casaCarmen.juntoAlParrafo={4:'calle-juan-rejon'};
  dosIsletas.juntoAlParrafo={3:'isleta-obras-1920'};
  dosIsletas.parrafos.push(
    'Unos años antes de ese recuento, el crecimiento de Las Palmas había desbordado las calles del centro. Se construía cerca del puerto, en La Isleta y en el arenal que llegaba hasta Las Canteras. En el plano de Fernando Navarro las manzanas se abren en abanico junto al muelle.',
    'En el padrón del Lazareto, en 1920, algunas calles llevan una sola letra. En 1928 el periódico todavía daba así las señas de la casa de Sinforosa. Otras calles llevaban números. Un estudio de las familias de marineros identifica la antigua calle 6 con Tecén, la calle que la familia recuerda al hablar del padre de Carmela.',
    'En la vista aérea de 1935 se puede seguir la curva de la playa y distinguir los muelles del otro lado. Entre los dos litorales, el lugar donde Papá Juan recordaba la arena se iba llenando de casas.');
  dosIsletas.personas.push('sinforosaAP');
  dosIsletas.fuentes.push('familiaLazareto','vuelcoAlbareda');
  dosIsletas.mencionesRevisadas={5:{Sinforosa:'sinforosaAP',Carmela:'carmela'},6:{'Papá Juan':'bibiano'}};
  documento('muellesBarrios','callesIsleta','padreC carmela','registro','La Isleta · 1910–1911','Cuando la ciudad creció hacia el Puerto',
    'Ayuntamiento de Las Palmas de Gran Canaria · Aula Ambiental Fuente Morales · pág. 21',
    'El apartado sobre el crecimiento de la ciudad y la lámina 5 sitúan la expansión de aquellos años en el plano de Fernando Navarro.',
    'https://lpgcsostenible.laspalmasgc.es/wp-content/uploads/2018/01/2_AULA.pdf#page=21');
  const barriosFoto=facsimil('ayto-crecimiento-isleta','muellesBarrios','callesIsleta','padreC carmela',archivo.fuentes.muellesBarrios[2],'ayto-crecimiento-isleta-hoja');
  recorteEnAlbum(barriosFoto,'callesIsleta','El ensanche de Las Palmas','1890–1915','Aula Ambiental Fuente Morales · pág. 21');
  dosIsletas.piezas={4:['ayto-crecimiento-isleta']};
  documento('calleSeisTecen','callesIsleta','padreC carmela','registro','La Isleta','La calle 6 y la calle Tecén',
    'Genealogías Canarias · Una saga de mareantes canarios · 2022',
    'El autor identifica la calle número 6 con Tecén. En el padrón de 1920 el hogar de los Auyanet se encuentra en la calle B. Las dos señas se conservan por separado.',
    'https://geneacanaria.blogspot.com/2022/11/historia-y-genealogia-una-saga-de.html');
  documento('calleNumeroLetras','callesIsleta','padreC carmela','registro','La Isleta','Cuando las calles se leían por números y letras',
    'Orgullo Isletero · Calle 12, calle Fuego, calle Alcorac · 2022',
    'El relato recuerda las dos series que ordenaban las calles de La Isleta en sentidos distintos.','https://www.orgulloisletero.com/2022/10/calle-12-calle-fuego-calle-alcorac.html');
  const planosIsleta=[
    ['regenta-plano-1911','ensanchePuerto11','El ensanche del Puerto de La Luz','1911','Plano de Fernando Navarro. El proyecto permite comparar la trama de las calles con los nombres del padrón.'],
    ['regenta-plano-1928','ensenadaPuerto28','Las concesiones en la bahía','1928','El plano identifica los muelles y las concesiones portuarias el año en que la guagua volcó en Albareda.'],
    ['regenta-bahia-1935','fotoPuerto35','El istmo entre dos orillas','1935','En esta vista se distinguen la playa de Las Canteras y la bahía del Puerto de La Luz.']
  ];
  for(const [nombre,ref,titulo,fecha,pie] of planosIsleta){
    documento(ref,'callesIsleta','bibiano padreC carmela','registro','La Isleta · '+fecha,titulo,
      (fecha==='1911'?'Fernando Navarro · ':'')+'Centro de Arte La Regenta · Istmo moderno · pág. 3',pie,artesPuerto);
    const rec=facsimil(nombre,ref,'callesIsleta','bibiano padreC carmela',pie,'regenta-isleta-hoja');
    recorteEnAlbum(rec,'callesIsleta',titulo,fecha,'Istmo moderno · pág. 3');
  }
  dosIsletas.ilustraciones=planosIsleta.map(x=>x[0]);
  vincularHistoria('istmo',['callesIsleta']);

  // El testimonio identifica al grupo de yernos. El reparto por parejas
  // procede de cada asiento, no del orden de los nombres en el periódico.
  memoria('maridosDeLasRios','Alan Jones y los dos Toni',
    'Diego reconoce a Alan Jones, Toni Hoyle y Toni Clutterbuck como maridos de sus tías. Los índices de Gloucestershire permiten emparejar los nombres de los seis. La esquela de Juan nombra a los tres yernos sin repartirlos por parejas.');
  const maridosGB=[
    ['alanJones','Alan Dalton','Jones','Alan Jones','Piede','bodaPiede','paginaJones','cheltenham-lansdown-1961',
      'En la esquela de su suegro se lee Alan Jones. En el libro 3 de Cheltenham, el primer apellido de su esposa, Piedad Ríos Martín, quedó en la casilla de los nombres de pila. El apellido de Alan permitió localizar a Piede incluso donde la transcripción del índice nacional la llama Pifdad.'],
    ['anthonyHoyle','Anthony Richard','Hoyle','Toni Hoyle','Carmen','bodaCarmen','paginaHoyle','cheltenham-promenade-mayo-1977',
      'En la esquela de su suegro Juan Ríos Martín aparece como Toni Hoyle. En el libro 4 de Cheltenham, junto a María del Carmen Ríos, se leen sus dos nombres, Anthony Richard. En el índice nacional, la R de Richard y la página 919 permiten seguir la misma boda.'],
    ['anthonyClutterbuck','Anthony George','Clutterbuck','Toni Clutterbuck','Lola','bodaLola','paginaClutterbuck','gloucester-docks-1973',
      'Al marido de Lola lo llaman Toni Clutterbuck en la esquela de su suegro Juan Ríos Martín. El libro 27B de Gloucester recoge su nombre completo, Anthony George, junto a las dos formas del nombre de su esposa, Dolores y María de los Dolores. Ambas entradas llevan al asiento 47.']
  ];
  for(const [i,[novio,nombre,apellido,alias,apelativo,familia,contraste,foto,biografia]] of maridosGB.entries()){
    const [ref,nacional,novia,anio,lugar,fichero,libro,asiento]=enlaceCondado[i];
    const registro=archivo.lugares[lugar][0], miniatura=archivo.recortes.find(c=>c.ref===nacional).foto;
    const refs=['maridosDeLasRios',ref,nacional,contraste,'yernosJuan','esquelaJuan00','usoGrsi',archivo.fotos[foto].ref];
    if(novio==='alanJones')refs.push('alan66','piedadAlan19');
    ficha(novio,nombre,apellido,'m',4,'Esposo de '+apelativo,refs.join(' '),biografia,
      [foto,fichero,miniatura,'ull-yernos-2001'].join(' '),alias);
    P[novio].enlaces=[[ref,registro+' · Libro '+libro+' · asiento '+asiento],[nacional,'Índice nacional · '+anio],['yernosJuan','Los tres yernos en Canarias 7']];
    apuntar(novia,'maridosDeLasRios');
    F[familia]={titulo:apelativo+' y '+alias,padres:[novia,novio],hijos:[],fuente:ref};
    const h=archivo.hitos.find(e=>e.fuente===ref);
    h.ids.push(novio);
    h.otras.push('maridosDeLasRios','yernosJuan');
    h.certeza='Índices y memoria familiar';
    for(const d of [...archivo.recortes,...archivo.documentos]){
      if(![ref,nacional,contraste,'yernosJuan'].includes(d.ref))continue;
      if(!d.personas.includes(novio))d.personas.push(novio);
      if(d.fichero){d.pendiente=false;delete d.pregunta}
    }
    pistasGB.personas.push(novio);
    ocho.personas.push(novio);
  }
  for(const h of [pistasGB,ocho,historiaDe('margenRios'),juan]){
    h.fuentes.push('maridosDeLasRios');
  }
  for(const id of ['juanRios','piedadM'])apuntar(id,'maridosDeLasRios');
  Object.assign(P.carmenRios,{apellidos:'Ríos Martín',nombreFamiliar:'María del Carmen',alias:'Carmen · María del Carmen Ríos Martín · tía Carmen'});
  delete P.carmenRios.propuesta;
  P.lolaRios.alias+=' · María de los Dolores Ríos Martín';
  indInglaterra.fuentes.push('maridosDeLasRios');
  indInglaterra.estado='familiar';

  const aLasNovias=historiaDe('margenRios');
  Object.assign(aLasNovias.mencionesRevisadas[1],{Piedad:'piede','Maria del Carmen':'carmenRios',Dolores:'lolaRios'});
  const destacados=[pistasGB,subirH,ocho];
  archivo.historias.splice(0,archivo.historias.length,...destacados,...archivo.historias.filter(h=>!destacados.includes(h)));

  memoria('dosDeLaSubida','Paco Ventura y Pepe Ojeda en la Subida',
    'Diego identifica entre los participantes a los maridos de Titi Marina y Titi Carmen. El recuerdo se refiere a la fiesta. El nombre del bar y la identidad de Félix Ojeda quedan por cotejar.');
  subirH.fuentes.unshift('dosDeLaSubida');
  for(const id of ['ventura','marina','pepeO','carmen']){
    apuntar(id,'dosDeLaSubida');
    apuntar(id,'primerasGalas');
  }
  P.ventura.biografia='Paco Ventura era el marido de Titi Marina. Francisco Valencia del Pino lo recordaba como el hombre que propuso sacar otra vez las papagüevas cuando terminaban las fiestas de San Nicolás. Su cuñado Pepe Ojeda también participó en aquella Subida de la Rama.';
  P.pepeO.biografia+=' Cuando acabaron las fiestas, salió a celebrar la Subida de la Rama con su cuñado Paco Ventura. En una entrevista de 2004, Francisco Valencia del Pino recordó a Pepe como uno de los que llevaban el bar.';
  P.marina.biografia+=' Paco y su cuñado Pepe Ojeda participaron en la primera Subida de la Rama.';
  P.carmen.biografia+=' Su marido y el de su hermana Marina, Paco Ventura, salieron juntos en la primera Subida de la Rama.';
  hito(1950,1951,'La primera Subida de la Rama','Cuando los dueños de los bares pudieron cerrar, Paco Ventura propuso sacar las papagüevas otra vez. Diego reconoce entre quienes participaron a Paco y a su cuñado Pepe Ojeda. Francisco Valencia situaba aquella salida hacia 1950 o 1951.','ventura pepeO','aldea','primerasGalas','rama-plano','Fecha aproximada');
  Object.assign(archivo.hitos.at(-1),{historia:subir,otras:['dosDeLaSubida','ramaMapa']});
  ordenarHitos();

  // Dos búsquedas sobre la misma esquela comparten ejemplar y página.
  // El homónimo de Aviación queda como pieza independiente sin ID familiar.
  const andresAviso='andresRubio';
  const nombreRubio='ull-andres-rubio-2001';
  const urlRubio='https://veda.bbtk.ull.es/results.vm?o=&w=%22Clutterbuck%22+%22Rubio%22+%22ausente%22&lang=es&view=general&f=';
  relato(andresAviso,'Andrés Ríos Rubio, el nombre que sigue a los tres yernos','Las Palmas · 3 de enero de 2001',
    nombreRubio+' ull-yernos-2001','juanRios piedadM diego alanJones anthonyHoyle anthonyClutterbuck',
    'esquelaJuan00 yernosJuan maridosDeLasRios',[
      'Diego reconoció a Alan Jones, Toni Hoyle y Toni Clutterbuck en la esquela de su abuelo Juan Ríos Martín. El nombre que venía a continuación le resultaba nuevo. Era Andrés Ríos Rubio.',
      'La primera vez, el fragmento de la hemeroteca se cortaba en la palabra «hermano». Al buscar juntos Clutterbuck y Rubio apareció la continuación. En el índice de Canarias 7 se lee «Toni Clutterbuck, hermano: Andrés Ríos Rubio (ausente)».',
      'A Juan lo despedían como viudo de Piedad Martín Sosa. La esquela salió en la página 75, ocho días después de su muerte. El buscador recoge palabras sueltas de las columnas del periódico. Sus fragmentos permiten leer algunos nombres que quedaban fuera de la primera búsqueda.',
      'Aparece una pregunta nueva en la familia. ¿Por qué Juan lleva Martín de segundo apellido y Andrés, Rubio? El periódico no da los nombres de sus padres. Con los dos apellidos solos tampoco se puede saber si tuvieron un progenitor en común.',
      'El nombre completo de Andrés aparece también en un lugar inesperado. En febrero de 1948, al pasar de la primera a la segunda columna del Boletín Oficial del Estado, se lee «Andrés Ríos Rubio». Es la continuación de una lista de aspirantes sin título seleccionados para un curso de vuelo sin motor.',
      'La orden, de 26 de enero, preveía un viaje a Madrid y un reconocimiento médico. Solo después se distribuiría a los alumnos entre las escuelas. El boletín no dice de dónde era aquel aspirante ni si llegó a volar. Podía ser otra persona del mismo nombre.',
      'El Archivo Histórico del Ejército del Aire y del Espacio conserva fondos de las antiguas escuelas de vuelo sin motor. Una ficha de alumno con la fecha y el pueblo de nacimiento permitiría distinguir al aspirante de otros Andrés. Para saber quién era el Andrés de la familia, el primer documento que falta es la columna impresa de la esquela.'
    ],'La palabra «ausente» figura en el índice de la hemeroteca. No señala una residencia ni un destino de viaje.');
  const quienRubio=historiaDe(andresAviso);
  quienRubio.mencionesRevisadas={
    0:{'Juan Ríos Martín':'juanRios','Andrés Ríos Rubio':null,'Alan Jones':'alanJones','Toni Hoyle':'anthonyHoyle','Toni Clutterbuck':'anthonyClutterbuck'},
    1:{Andrés:null,'Toni Clutterbuck':'anthonyClutterbuck'},2:{Juan:'juanRios','Piedad Martín Sosa':'piedadM'},3:{Juan:'juanRios',Andrés:null},
    4:{'Andrés Ríos Rubio':null,Andrés:null},6:{Andrés:null}
  };
  documento('rubioEsc01',andresAviso,'juanRios alanJones anthonyHoyle anthonyClutterbuck','registro','Las Palmas · 3 ene 2001',
    'Después de Toni Clutterbuck, la palabra «hermano»','Canarias 7 · 3 de enero de 2001 · pág. 75 · Índice de la Biblioteca de la Universidad de La Laguna',
    'La búsqueda por Clutterbuck, Rubio y ausente reúne en un solo fragmento los tres nombres de los yernos, la palabra «hermano» y el nombre de Andrés Ríos Rubio. El ejemplar es el mismo que recoge la esquela de Juan Ríos Martín.',urlRubio);
  const recRubio=recorteDeArchivo(nombreRubio,'rubioEsc01',andresAviso,'juanRios alanJones anthonyHoyle anthonyClutterbuck',
    'Fragmento del índice de la ULL. Tras los nombres de los tres yernos se lee «hermano» y el nombre de Andrés Ríos Rubio. Falta ver la columna impresa.',true);
  recRubio.pregunta='¿Quién era Andrés Ríos Rubio?';
  recorteEnAlbum(recRubio,andresAviso,'Andrés Ríos Rubio después de los yernos de Juan','3 ene 2001','Leer el resultado en la ULL');
  archivo.fotos[nombreRubio].licencia='Fragmento del índice de la Biblioteca de la Universidad de La Laguna';
  documento('rubio48',andresAviso,'','registro','Ministerio del Aire · 5 feb 1948',
    'Un aspirante llamado Andrés Ríos Rubio','Boletín Oficial del Estado · núm. 36, 5 de febrero de 1948 · pág. 534',
    'Orden de 26 de enero. El nombre encabeza la segunda columna, que continúa la relación de aspirantes sin título de la primera. No figuran ni la edad ni el lugar de nacimiento.',
    'https://www.boe.es/gazeta/dias/1948/02/05/pdfs/BOE-1948-36.pdf#page=6');
  documento('escuelasAire',andresAviso,'','registro','Archivo Histórico del Ejército del Aire y del Espacio',
    'Fondos de las antiguas escuelas de vuelo sin motor','Ministerio de Defensa · Carta de servicios 2024–2027 · pág. 9',
    'Dentro de la agrupación de Regiones y Zonas Aéreas, la guía menciona las escuelas de vuelo sin motor. La descripción se refiere al conjunto, sin relación nominal de alumnos.',
    'https://sede.defensa.gob.es/acceda/tablon/descargarfichero?id=868#page=9');
  for(const [fichero,ref,descripcion,hoja] of [
    ['vuelo-rubio-1948','rubio48','La primera línea de la segunda columna. El nombre coincide con el de la esquela. El boletín no menciona a la familia Ríos Martín.','vuelo-rubio-1948-hoja'],
    ['curso-vuelo-1948','rubio48','El título, la fecha de la orden y las instrucciones a los aspirantes están en la primera columna de la misma página.','vuelo-rubio-1948-hoja'],
    ['archivos-vuelo-motor','escuelasAire','Las escuelas aparecen al final de la relación de fondos de las Regiones y Zonas Aéreas.','archivos-vuelo-motor-hoja']]){
    const c=facsimil(fichero,ref,andresAviso,'',descripcion,hoja,ref==='rubio48');
    if(c.pendiente)c.pregunta='¿Es el aspirante de 1948 el hombre de la esquela de Juan?';
  }
  quienRubio.piezas={4:['vuelo-rubio-1948'],5:['curso-vuelo-1948'],6:['archivos-vuelo-motor']};
  quienRubio.acceso='rubioEsc01';
  quienRubio.consulta={titulo:'Una página, tres búsquedas',
    texto:'Los tres fragmentos se solapan. Todos vienen de la página 75 de Canarias 7. El original en papel permitiría seguir el renglón y distinguirlo de los avisos vecinos.',
    enlaces:[['esquelaJuan00','Canarias 7 · Página 75'],['yernosJuan','Primera búsqueda · Los yernos'],['rubioEsc01','Segunda búsqueda · Andrés Ríos Rubio']]};
  juan.fuentes.push('rubioEsc01','rubio48','escuelasAire');
  juan.piezas[19]=[nombreRubio];
  juan.consulta={titulo:'El nombre de Andrés Ríos Rubio',texto:'El fragmento de la esquela encadena los nombres de los tres yernos con la palabra «hermano» y el nombre de Andrés Ríos Rubio. Diego reconoce a los yernos. A Andrés aún no lo tiene situado.',enlaces:quienRubio.consulta.enlaces};
  if(!juan.fuentes.includes('yernosJuan'))juan.fuentes.push('yernosJuan');
  P.juanRios.biografia+=' En el índice de la esquela, tras la lista de los yernos, la palabra «hermano» precede al nombre de Andrés Ríos Rubio.';
  P.juanRios.enlaces||=[];
  P.juanRios.enlaces.unshift(['rubioEsc01','El nombre de Andrés en la esquela']);
  archivo.cotejos.push({estado:'pendiente',titulo:'Andrés Ríos Rubio y el hermano de Juan',texto:'Los tres fragmentos del índice proceden de una sola página. El BOE de 1948 aporta un nombre igual, sin edad ni parentesco. Faltan por documentar los padres de Juan.',fuentes:['esquelaJuan00','rubioEsc01','yernosJuan','rubio48','escuelasAire']});
  vincularHistoria(andresAviso,['juanRios','pistasInglesas','dosRosarios','quintasRios']);
  for(const id of ['juanRios','pistasInglesas','dosRosarios','quintasRios'])vincularHistoria(id,[andresAviso]);
  archivo.historias.splice(1,0,archivo.historias.pop());

  documento('rubioRosario01',andresAviso,'juanRios','registro','Las Palmas · 3 ene 2001',
    'Piedad, Andrés y Rosario en el índice de una misma página','Canarias 7 · 3 de enero de 2001 · pág. 75 · Índice de la Biblioteca de la Universidad de La Laguna',
    'Al buscar juntos los apellidos Ríos Rubio y Martín Sosa, el índice devuelve separados los nombres de Piedad, Andrés y Rosario. Los cortes impiden saber si Rosario estaba en el mismo aviso.',
    'https://veda.bbtk.ull.es/results.vm?o=&w=%22R%C3%ADos+Rubio%22+%22Mart%C3%ADn+Sosa%22&lang=es&view=general&f=');
  const avisoRosario=recorteDeArchivo('ull-rosario-andres-2001','rubioRosario01',andresAviso,'juanRios',
    'Los puntos suspensivos pertenecen al índice de la hemeroteca. El fragmento no enlaza la palabra «hermana» con el nombre de Rosario.',true);
  avisoRosario.pregunta='¿En qué columna se nombraba a Rosario Martín Sosa?';
  quienRubio.piezas[2]=[avisoRosario.fichero];
  quienRubio.parrafos[2]+=' En una tercera búsqueda aparece Rosario Martín Sosa. Es el nombre de la tía de Juan Antonio. Entre la palabra «hermana» y el nombre de Rosario falta parte del texto.';
  quienRubio.mencionesRevisadas[2]['Rosario Martín Sosa']=null;
  quienRubio.mencionesRevisadas[2]['Juan Antonio']='juanRioHijo';
  quienRubio.mencionesRevisadas[2].Rosario=null;
  quienRubio.personas.push('juanRioHijo');
  quienRubio.consulta.enlaces.push(['rubioRosario01','Tercera búsqueda · Los dos apellidos de Piedad']);
  juan.fuentes.push('rubioRosario01');
  archivo.cotejos.find(c=>c.fuentes.includes('rubio48')).fuentes.push('rubioRosario01');
  const deRosario=historiaDe('dosRosarios');
  deRosario.fuentes.push('rubioRosario01');
  deRosario.parrafos[4]+=' En enero de 2001 aparece el mismo nombre en la página de la esquela de Juan Ríos Martín. El índice corta la frase justo antes del nombre de Rosario.';
  ((deRosario.mencionesRevisadas||={})[4]||={})['Juan Ríos Martín']='juanRios';

  // Las cifras corresponden a renglones de padrones. Los nombres repetidos
  // se comparan por separado antes de asignarles una identidad en el árbol.
  const familiaCastillo='calleSiete';
  const fotosCastillo='castillo-puerto-1895-1910 las-palmas-1857 castillo-fundacion';
  const cedulaMil='https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=1c240521bfc230000000000000001cd8';
  const tresAP='andresAM asuncionPR sinforosaAP';
  relato(familiaCastillo,'Cuatro nombres en la calle 7','La Isleta · Padrón de 1900',fotosCastillo,
    tresAP+' carmenAP carmela','auyanetDiez hermanosDiez familiaLazareto nocheCiudad10 nocheCiudad20',
    [
      'En el padrón de 1900, para encontrar la casa de Andrés y Asunción hay que mirar primero la de los vecinos. En la columna de la calle, el escribiente puso dos rayitas. Un poco más arriba se lee «Esplanada Castillo» y debajo «Calle 7».',
      'En la casa número 6 vivían cuatro personas. Andrés Auyanet, de 35 años, Asunción Padrón Roque, de 24, y dos niñas. Sinforosa tenía tres años. Para Carmen, que aún no había cumplido el primero, el escribiente cambió la letra de la edad. Al lado del diez puso una eme, de meses.',
      'A los dos adultos les anotaron ocho años de residencia en el municipio. Eso sitúa su llegada hacia 1892. En la columna del oficio de Andrés hay una señal que repite la anotación de arriba, «Peón muelle». En 1910 ya se lee junto a su nombre que era jornalero en el muelle.',
      'Hacía menos de veinte años que habían empezado las obras del Puerto de La Luz. Al trabajo de los pescadores se sumaba el de quienes cargaban los barcos. En la calle 4 de la misma explanada vivía otro hombre de Gáldar con el apellido Auyanet. Se llamaba Nicolás, tenía veinte años y trabajaba como peón carbonero. El padrón lo sitúa en otra casa.',
      'La familia vuelve a asomar en Chozas de La Isleta y, después, en el Lazareto. Para seguirla hay un nombre especialmente útil, el de Sinforosa. Es la primera hija de la lista en los tres recuentos.',
      'Las edades de Asunción encajan de un padrón al siguiente. El lugar de nacimiento cambia. En 1900 una señal repite Gáldar, el pueblo de Andrés. En las dos hojas posteriores se lee Guía. A Andrés le suman cinco años entre los dos primeros recuentos y diecisiete entre los dos siguientes.',
      'La Carmen de diez meses habría tenido unos diez años en 1910. La que iba a la escuela tenía siete. Puede haber un error en las edades o dos niñas a las que pusieron el mismo nombre. Una partida de bautismo o de nacimiento de cada época permitiría ver si hubo dos inscripciones.',
      'En 1927 los vecinos de la calle Séptima de La Isleta pidieron que la rellenaran. Ese mismo año, una solicitud para rehacer un muro sitúa la calle 7 cerca de la iglesia del Carmen. Otra sitúa por allí la calle 6. En el archivo municipal quedan las referencias a los tres expedientes.'
    ],'La cédula 1307 solo da un apellido de Andrés y los nombres de pila de las niñas. El árbol de los Auyanet Padrón conserva los once integrantes de la casa de 1920.');
  const vivianEnCastillo=historiaDe(familiaCastillo);
  const origenCastillo='Cesare Dallatomasina · Revista de Historia Canaria, 202 · 2020';
  for(const [archivoFoto,ref,tit,fecha,autor,fig,pg,tipo,texto] of [
    ['castillo-puerto-1895-1910','puertoCastillo','El Puerto de La Luz y su castillo','1895 y 1910','FEDAC',4,7,'De época',
      'A la izquierda, los barcos en el Puerto de La Luz en 1895. A la derecha, el castillo en 1910. El padrón de 1900 sitúa a la familia en la explanada que llevaba su nombre.'],
    ['las-palmas-1857','planoClavijo','De la ciudad al istmo','1857','Nicolás Clavijo y Plo',1,3,'De época',
      'En el plano de Las Palmas el caserío se concentra a la izquierda. El camino cruza la franja de arena hasta la zona de La Luz.'],
    ['castillo-fundacion','castilloFundacion','El castillo visto desde el parque','Publicada en 2020','Fotografía sin firma en el pie',5,8,'Del lugar',
      'Las torres desde el exterior de la Fundación de Arte y Pensamiento Martín Chirino, en el lugar donde el padrón antiguo nombra la explanada.']
  ]){
    const ficha='Pág. '+(176+pg)+' · fig. '+fig;
    documento(ref,familiaCastillo,'','foto','Las Palmas · '+fecha,tit,origenCastillo+' · '+ficha,texto,'https://riull.ull.es/xmlui/bitstream/handle/915/20703/RHC_202%20%282020%29_08.pdf?isAllowed=y&sequence=1#page='+pg);
    imagenPublicada(archivoFoto+'.png',ref,ficha,familiaCastillo,tit,fecha,autor+' · '+origenCastillo,texto,tipo);
    archivo.fotos[archivoFoto].soloContexto=true;
  }
  const hojaCastillo='Padrón de 1900 · archivo 019 · folio 670 · imagen 32';
  documento('familiaCastillo00',familiaCastillo,tresAP,'registro','La Isleta · 1900','Andrés, Asunción y dos niñas en la cédula 1307',
    docNoche+hojaCastillo,'En la calle 7 de la Esplanada del Castillo están Andrés Auyanet, Asunción Padrón Roque, Sinforosa y Carmen. En el margen superior se lee el folio 670.',cedulaMil+'#page=32');
  const fichaCastillo=facsimil('auyanet-1900','familiaCastillo00',familiaCastillo,tresAP,
    'Cédula 1307. Sinforosa tiene tres años. A Carmen, en la línea inferior, le anotaron diez meses.');
  recorteEnAlbum(fichaCastillo,familiaCastillo,'Las dos niñas de la calle 7','1900',hojaCastillo);
  for(const [archivoRecorte,titulo,pie] of [
    ['castillo-calle-siete','El encabezado de la calle 7','Al principio de la hoja se lee «Esplanada Castillo». Las comillas repiten el nombre de la calle para las casas siguientes.'],
    ['muelle-residencia-1900','Ocho años en el municipio','El ocho aparece dos veces en la columna de los años de residencia. En la columna del oficio se repite el trabajo de peón del muelle.']
  ]){
    const c=facsimil(archivoRecorte,'familiaCastillo00',familiaCastillo,'andresAM asuncionPR',pie);
    recorteEnAlbum(c,familiaCastillo,titulo,'1900',hojaCastillo);
  }
  documento('carbonero00',familiaCastillo,'','registro','La Isleta · 1900','Nicolás Auyanet en la calle 4',docNoche+'Padrón de 1900 · archivo 019 · folio 656 · imagen 4',
    'Cédula 1114. Su apellido y su municipio de nacimiento coinciden con los de Andrés. El padrón no indica parentesco entre las dos casas.',cedulaMil+'#page=4');
  const otroAuyanet=facsimil('castillo-nicolas-ay','carbonero00',familiaCastillo,'',
    'En la calle 4 se lee el nombre de Nicolás Auyanet. En la casilla de la profesión figura «Peón carbonero».','',true);
  otroAuyanet.pregunta='¿Qué relación había entre Nicolás y Andrés Auyanet?';
  for(const [ref,nombre,calle,exp,pag,tit,nota] of [
    ['rellenoSiete','relleno-calle-siete-1927',7,9,2,'Los vecinos piden el relleno de la calle Séptima','El inventario municipal describe un expediente de tres folios promovido por los vecinos. No da el resultado de la petición.'],
    ['muroSiete','calle-siete-carmen-1927',7,1228,155,'Un muro cerca de la iglesia del Carmen','El solicitante pide autorización para reconstruir el muro trasero de su casa. El resumen sitúa la calle séptima del barrio de La Isleta cerca de la iglesia.'],
    ['cuartoSeis','calle-seis-carmen-1927',6,1438,173,'La calle 6 y la iglesia del Carmen','Otra petición, esta vez para levantar un cuarto en una casa de la calle sexta, vuelve a situar la iglesia cerca.']
  ]){
    const publica=exp!==9;
    documento(ref,familiaCastillo,'','registro','La Isleta · calle '+calle+' · 1927',tit,docNoche+(publica?'Obras Públicas':'Obras Municipales')+' · inventario · exp. '+exp+' · pág. '+pag,
      nota,(publica?'https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/AYTO_Obras_publicas.pdf':'https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/AYTO_Obras_municipales.pdf')+'#page='+pag);
    facsimil(nombre,ref,familiaCastillo,'',nota,nombre+'-hoja');
  }
  vivianEnCastillo.mencionesRevisadas={
    0:{Andrés:'andresAM',Asunción:'asuncionPR'},
    1:{'Andrés Auyanet':'andresAM','Asunción Padrón Roque':'asuncionPR',Sinforosa:'sinforosaAP',Carmen:null},
    2:{Andrés:'andresAM'},3:{Nicolás:null},4:{Sinforosa:'sinforosaAP'},
    5:{Andrés:'andresAM',Asunción:'asuncionPR'},6:{Carmen:null},7:{Carmen:null}
  };
  vivianEnCastillo.acceso='familiaCastillo00';
  vivianEnCastillo.juntoAlParrafo={2:'las-palmas-1857',7:'castillo-fundacion'};
  vivianEnCastillo.piezas={1:['castillo-calle-siete','auyanet-1900'],2:['muelle-residencia-1900'],3:['castillo-nicolas-ay'],7:['relleno-calle-siete-1927','calle-siete-carmen-1927','calle-seis-carmen-1927']};
  vivianEnCastillo.cotejoListas={posicion:4,criterio:'edad',encabezado:'Nombre',nombres:['1900','1910','1920'],
    titulo:'Las edades que anotó cada padrón',ayuda:'Cada cifra abre la hoja donde se escribió. Las tres columnas permiten comparar nombres repetidos aunque la identidad de la persona siga en duda.',
    filas:[
      ['Andrés',['35','auyanet-1900'],['40','auyanet-1910-padres'],['57','auyanet-1920']],
      ['Asunción',['24','auyanet-1900'],['35','auyanet-1910-padres'],['44','auyanet-1920']],
      ['Sinforosa',['3','auyanet-1900'],['13','auyanet-1910-hijos'],['22','auyanet-1920']],
      ['Carmen',['10 meses','auyanet-1900'],['7','auyanet-1910-hijos'],['18','auyanet-1920']]
    ]};
  vivianEnCastillo.consulta={titulo:'De la calle 7 a la calle B',
    texto:'En 1900 la casa figura en la explanada del Castillo. En 1910 la sección lleva el nombre de Chozas de La Isleta. En 1920 la familia figura en la calle B del Lazareto. Los padrones no aclaran si todos esos cambios obedecen a mudanzas.',
    enlaces:[['familiaCastillo00','1900 · Cédula 1307'],['auyanetDiez','1910 · Cédula 542, primera parte'],['hermanosDiez','1910 · Cédula 542, segunda parte'],['familiaLazareto','1920 · Cédula 55']]};
  casaCarmen.fuentes.push('familiaCastillo00');
  casaCarmen.consulta.enlaces.unshift(['familiaCastillo00','1900 · Archivo 019 · Imagen 32']);
  casaCarmen.consulta.texto='El árbol reproduce la cédula de 1920. Hay una Carmen de diez meses en 1900 y otra de siete años en 1910. El nombre de Pedro reaparece con un año en 1910 y con siete en 1920. Las edades invitan a cotejar las partidas antes de reunir a los niños de cada padrón.';
  casaCarmen.parrafos[1]=casaCarmen.parrafos[1].replace('La historia de la casa empieza en otro libro.','Diez años antes, la casa se repartía entre dos hojas.');
  dosIsletas.parrafos[4]=dosIsletas.parrafos[4].replace('Unos años antes de ese recuento','A finales del siglo XIX');
  dosIsletas.fuentes.push('familiaCastillo00','muroSiete','cuartoSeis');
  P.asuncionPR.biografia=P.asuncionPR.biografia.replace('Era de Guía.','En los padrones de 1910 y 1920 figura como natural de Guía. En el de 1900, una marca de repetición parece indicar Gáldar.');
  P.asuncionPR.fecha='La Isleta · 1900–1928';
  P.andresAM.biografia+=' En la cédula de 1900 aparece como Andrés Auyanet. Llevaba ocho años en el municipio según la hoja de la calle 7.';
  P.sinforosaAP.biografia='Tenía tres años en la cédula de la calle 7, en 1900. '+P.sinforosaAP.biografia;
  for(const id of ['andresAM','asuncionPR','sinforosaAP']){
    P[id].enlaces||=[];
    P[id].enlaces.unshift(['familiaCastillo00','La calle 7 en el padrón de 1900']);
  }
  hito(1900,0,'Cuatro personas en la explanada del Castillo','La cédula 1307 de la calle 7 reúne a Andrés Auyanet, Asunción Padrón Roque y dos niñas, Sinforosa y Carmen. Las edades de Carmen no coinciden de un padrón a otro.',tresAP,'palmas','familiaCastillo00','auyanet-1900','Padrón municipal');
  Object.assign(archivo.hitos.at(-1),{historia:familiaCastillo,otras:['puertoCastillo','auyanetDiez','hermanosDiez','familiaLazareto']});
  ordenarHitos();
  vincularHistoria(familiaCastillo,['isletaCarmen','callesIsleta','carmela','istmo']);
  for(const id of ['isletaCarmen','callesIsleta','carmela','istmo'])vincularHistoria(id,[familiaCastillo]);
  archivo.historias.splice(2,0,archivo.historias.pop());

  documento('padronesInventario26',familiaCastillo,'','registro','Las Palmas · 1900–1924','Los padrones de Las Palmas hasta 1924',
    docNoche+'Inventario 208 · febrero de 2026 · pág. 2',
    'El archivo enumera los libros de 1900, la adición de 1902 y los recuentos de 1910 y 1920. A continuación figuran tres entradas de 1924, con 599, 359 y 520 hojas.','https://www.gobiernodecanarias.org/cmsgob1/export/sites/cultura/archivo_historico_lp/.content/AHPLP_galerias/FONDOS_AHPLP_pdf/Ayuntamiento_LPGC/208-Padron-General-de-habitantes_.pdf#page=2');
  facsimil('inventario-padrones-1900-1924','padronesInventario26',familiaCastillo,'',
    'El inventario da el número de hojas, no el reparto por barrios. La columna de digitalización de 1924 aparece en blanco.','inventario-padrones-1900-1924-hoja');
  vivianEnCastillo.consulta.enlaces.push(['padronesInventario26','Los tres libros de 1924 · Inventario 208']);
  vivianEnCastillo.parrafos.push('Después de 1920 quedan tres libros de 1924 en el inventario del Ayuntamiento. En casa de los Auyanet, el nombre que interesa buscar en ellos es Mariano. Décadas después, las esquelas de Asunción y Antonia Auyanet Padrón lo nombran como hermano. En la lista de los nueve hijos del Lazareto falta su nombre.');
  vivianEnCastillo.mencionesRevisadas[8]={Mariano:null,Asunción:null,'Antonia Auyanet Padrón':null};
  vivianEnCastillo.fuentes.push('auyanetFamilia98','auyanetAntonia05');
  vivianEnCastillo.piezas[8]=['inventario-padrones-1900-1924'];

  // Las fotografías inglesas sitúan la época y el distrito de inscripción.
  // El índice de las bodas no identifica el edificio de la ceremonia.
  const vistasGlos=[
    ['gloucester-arcos-1971','arcosGlos71','Los arcos de Gloucester','Abril de 1971','Tiger',5447057,'Underneath the arches','lolaRios anthonyClutterbuck',
      'En abril de 1971, el trimestre de la inscripción de Lola y Anthony, una persona se detuvo bajo la arcada de la antigua enfermería del monasterio. Está junto a la catedral de Gloucester.'],
    ['gloucester-1972','tejadosGlos72','Gloucester desde los tejados','1972','Geographer',1921603,'View across Gloucester','lolaRios anthonyClutterbuck',
      'Un año después, una fotografía en blanco y negro reúne los tejados antiguos, las oficinas de grandes ventanales y las chimeneas de Gloucester.'],
    ['cheltenham-high-1976','regentHigh76','Un cruce en High Street','4 de octubre de 1976','Philip Halling',7893960,'Cheltenham High Street in 1976','piede alanJones carmenRios anthonyHoyle',
      'A la izquierda se lee Regent Street. Los peatones cruzan entre los coches y el autobús. Philip Halling tomó la foto diez años después de la inscripción de Piede y Alan.']
  ];
  for(const [id,ref,tit,fecha,autor,numero,original,ids,nota] of vistasGlos){
    documento(ref,'pistasInglesas',ids,'foto','Gloucestershire · '+fecha,tit,
      autor+' · '+original+' · Geograph · CC BY-SA 2.0',nota,'https://www.geograph.org.uk/photo/'+numero);
    imagenPublicada(id+'.jpg',ref,'Geograph · CC BY-SA 2.0','pistasInglesas',tit,fecha,autor,nota);
    Object.assign(archivo.fotos[id],{soloContexto:true,licencia:'CC BY-SA 2.0'});
    pistasGB.fotos.push(id);
  }
  pistasGB.serieFotos={titulo:'En las calles de las dos ciudades',posicion:7,fechas:['Abril de 1971','1972','1976'],fotos:vistasGlos.map(v=>v[0])};
  // El testimonio identifica a los primos. Ninguna de sus cuatro líneas
  // ascendentes se usa como antepasado común sin una filiación.
  const dosCasas={
    id:'puenteIsa',titulo:'¿Quién de la familia de Isa era pariente de Faustina?',fecha:'La Aldea · Una pista en la generación de los abuelos',
    fotos:['javier-colegio-1959','jose-banco-bilbao'],juntoAlParrafo:{2:'javier-colegio-1959',4:'jose-banco-bilbao'},
    personas:['anaMari','javier','diego','isabel','juanS','bibiano','faustina','chari','joseLeonP','luisaSosa','magdalena','ramos','juan','alcalde','padreLeon','marina'],
    fuentes:['futbolJavier','hijosRios','ramaIsabel','seis','padresJavier','madreIsa','javierColegio','contabilidad','bancoBilbao','familia','tierras','leonFamilia','magdalenaFS','bodaCanonica89','librosAldea','archivoAPSNT'],
    esquema:{titulo:'Dos ramas de La Aldea',columnas:true,portada:['diego','isabel'],
      ramas:[['Diego e Isa','diego','isabel'],['Madre y padre','anaMari','javier'],['Abuelos maternos de Diego','bibiano','faustina'],['Abuelos paternos de Isa','joseLeonP','luisaSosa']]},
    parrafos:[
      'Diego recuerda a su abuela Faustina Ramos León al intentar situar a la familia de Isa en el árbol. Cree que los primos eran de la generación de sus abuelos. De un lado estaba Mamá Faustina. Del otro, alguien de la familia de Isa cuyo nombre aún se nos escapa.',
      'Faustina recibió el apellido León de su madre, María Magdalena León Llarena. Isa lo recibió de Javier León Sosa, su padre. De los cuatro abuelos de Isa conocemos por ahora a los padres de Javier, José León del Pino y Luisa Sosa Suárez. De los padres de Chari Ponte faltan los nombres.',
      'Javier jugaba al fútbol con Juan Sánchez Ramos, tío de Diego. A Javier podemos verlo en una foto de colegio de 1959. Volvió a reunirse con sus compañeros en 2024. Entre esas dos instantáneas pasaron sesenta y cinco años. De aquellos partidos con Juan nos queda el recuerdo de Diego.',
      'En la familia de María Magdalena hay dos primos que sí podemos nombrar. El cura Juan León Llarena era hermano de María Magdalena. El historiador Ángel García García lo identifica como primo del alcalde José León Martín. Conviene fijarse en ese último apellido. El abuelo de Isa era José León del Pino.',
      'En un libro sobre la enseñanza en La Aldea, Francisco Suárez Moreno reúne en un mismo párrafo al abuelo de Isa, que daba clases de Contabilidad, y a Marinita, que enseñaba costura. A José se le puede seguir también en las cuentas del Banco de Bilbao. En 1958 su zona de cobro abarcaba La Aldea y Mogán.',
      'A otro primo de Faustina, Miguelito León Martín, se le recuerda por la música y por los helados. Saber de quién eran hijos Miguelito y José León del Pino permitiría comparar las dos familias con los León Llarena. La coincidencia del apellido da una pista, pero por sí sola no identifica a la persona que buscamos.',
      'Una fecha da una primera pista. El árbol colaborativo sitúa la boda de María Magdalena León Llarena y Francisco Ramos Díaz el 18 de mayo de 1892. En un acta de la época podían quedar escritos los nombres, los dos apellidos y el pueblo de origen de cada padre y cada madre.',
      'En la otra rama buscamos los mismos cuatro nombres en los documentos de José León del Pino y Luisa Sosa Suárez. Si se conserva el nacimiento de Javier con sus cuatro abuelos, una sola inscripción podría devolverlos a la historia de Isa.'
    ],nota:'',relacionados:['futbolJavier','cuentas','leonLlarena','mesaCenso','antesRamos']
  };
  archivo.historias.unshift(dosCasas);
  for(const id of ['javier','futbolJavier','cuentas','leonLlarena','mesaCenso']){
    const h=archivo.historias.find(r=>r.id===id);
    h.relacionados=['puenteIsa',...(h.relacionados||[])];
  }
  dosCasas.fuentes.push('asiento70');
  dosCasas.acceso='asiento70';
  documento('abuelosBoda70',dosCasas.id,'','registro','España · 1870','Dos generaciones en el registro de un matrimonio',
    'Ley provisional de Registro Civil · Gaceta de Madrid, 20 de junio de 1870 · art. 67.2',
    'Para el matrimonio civil se preveían también los datos de los padres y de los abuelos si eran legalmente conocidos. El contenido de un acta de boda canónica podía ser distinto.',
    'https://www.boe.es/gazeta/dias/1870/06/20/pdfs/GMD-1870-171.pdf#page=2');
  facsimil('registro-boda-abuelos-1870','abuelosBoda70',dosCasas.id,'',archivo.fuentes.abuelosBoda70[2],'padres-fallecido-1870-hoja');
  dosCasas.parrafos[7]='En la otra rama, la inscripción de nacimiento de Javier podría devolver a Isa los nombres de cuatro bisabuelos. La ley de 1870 reservaba un lugar a los abuelos paternos y maternos del recién nacido, con sus apellidos, su procedencia y hasta su oficio, cuando se pudieran consignar.';
  dosCasas.parrafos.push('Otra posibilidad es el matrimonio civil. Para los dos contrayentes, la misma ley pedía datos de los padres y de los abuelos. En un acta de boda canónica podía haber menos nombres. De ahí el interés de buscar también las partidas de nacimiento de José León del Pino y de Luisa Sosa Suárez.');
  dosCasas.piezas={7:['padres-abuelos-1870'],8:['registro-boda-abuelos-1870']};
  // Hipótesis entre ramas, separada de las aristas de parentesco.
  // El recuerdo no identifica al segundo primo ni presupone que sea José.
  archivo.fuentes.ramaFaustina=[
    'Una pista en la generación de los abuelos','Testimonio de Diego Javier Ríos Sánchez',
    'Diego sitúa el vínculo por su abuela materna, Faustina Ramos León. Cree que ella y alguien de la familia de Isa, de la generación de los abuelos, pudieron ser primos. Se desconoce el nombre y el grado.'
  ];
  archivo.pistasParentesco=[{
    fuente:'ramaFaustina',historia:'puenteIsa',referencia:'faustina',
    familiaA:['faustina','magdalena','juan','anaMari','juanS','diego','daniel','marilola','pedroS','gloriaS','teresaS','anaHija','juliaHija','lauraRios'],
    familiaB:['isabel','javier','chari','joseLeonP','luisaSosa','cristinaIsa','silviaIsa','pedroCris','juliaCris','daniIsa','silviaHija']
  }];
  for(const id of ['anaMari','javier','isabel','diego','faustina','magdalena','joseLeonP','luisaSosa']){
    archivo.personas[id].fuentes.push('ramaFaustina');
  }
  for(const id of ['puenteIsa','cuentas','futbolJavier','leonLlarena','mesaCenso','javier']){
    historiaDe(id).fuentes.push('ramaFaustina');
  }
  const ff=archivo.personas;
  ff.faustina.biografia=ff.faustina.biografia.replace('Se casó con Bibiano Sánchez Ojeda.', 'Diego cree que su abuela pudo ser prima de alguien de la familia de Isa. Faustina se casó con Bibiano Sánchez Ojeda.');
  dosCasas.esquema.titulo='Las familias de Diego e Isa';
  const tituloFirma='La firma de José León Martín';
  documento('concejalFirma21','mesaCenso','alcalde','registro','La Aldea · 3 de abril de 1921',tituloFirma,
    'Archivo Municipal de La Aldea de San Nicolás · Libro 16 · pág. 396 · imagen 79',
    'En el cierre del acta aparece el nombre del concejal. El segundo apellido se distingue tanto en la designación de la página 395 como en la firma de la 396.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/downResource?id=dV000000000000000000000000035561#page=79');
  facsimil('concejal-jose-leon-1921','pinoInterino21','mesaCenso','alcalde','El Ayuntamiento designó al concejal José León Martín para llevar a Las Palmas a los mozos de aquel año. Página 395.','acta-35561-78');
  facsimil('firma-jose-leon-martin-1921','concejalFirma21','mesaCenso','alcalde','En la parte inferior izquierda del grupo de firmas se lee José León Martín. Página 396.','acta-35561-79');
  const recFirma=['concejal-jose-leon-1921','firma-jose-leon-martin-1921'];
  const mesaIsa=historiaDe('mesaCenso');
  mesaIsa.parrafos.splice(9,0,'En aquella misma sesión del 3 de abril, José León Martín recibió otro encargo. Le tocaba acompañar a los mozos de la quinta hasta Las Palmas. El secretario escribió el nombre del concejal al recoger el acuerdo. Al volver la hoja, se puede leer de nuevo en su propia firma, abajo a la izquierda.');
  mesaIsa.piezas[9]=recFirma;
  dosCasas.fuentes.push('pinoInterino21','concejalFirma21');
  dosCasas.piezas[3]=recFirma;
  dosCasas.parrafos[3]+=' En abril de 1921, cuando el Ayuntamiento eligió a un concejal para acompañar a los mozos de la quinta, el nombre de José León Martín quedó en dos páginas seguidas. En la segunda se conserva su firma.';
  mesaIsa.mencionesRevisadas[10]=mesaIsa.mencionesRevisadas[9];
  mesaIsa.mencionesRevisadas[9]={'José León Martín':'alcalde'};
  dosCasas.mencionesRevisadas={
    0:{'Mamá Faustina':'faustina'},
    1:{'María Magdalena León Llarena':'magdalena','José León del Pino':'joseLeonP'},
    2:{'Javier':'javier','Juan':'juanS'},
    3:{'José León Martín':'alcalde','José León del Pino':'joseLeonP'},
    4:{'José':'joseLeonP','Marinita':'marina'},
    5:{Miguelito:'padreLeon','José León del Pino':'joseLeonP'},
    7:{'Javier':'javier'}
  };
  // Documentos que nombran a los León de La Aldea. El titular de la
  // correspondencia y el propietario de Los Capotes siguen por identificar.
  documento('cartasMatos23','edadCura','juan','registro','Gran Canaria · hacia 1923',
    'Juan León Llarena en la correspondencia de Leopoldo Matos',
    'Archivo Histórico Provincial de Las Palmas · Fondo Leopoldo Matos Massieu · LMM-008/45 · expediente LMM/0185',
    'El catálogo nombra a Juan León Llarena como autor. La fecha es aproximada. El archivo describe temas personales y profesionales. El texto y la firma de las cartas no están visibles en la ficha.',
    'https://www3.gobiernodecanarias.org/aplicaciones/publicadoresperia/#/showDescripcion/10908f0bf13250000000000000000d8c');
  const fichaMatos=recorteDeArchivo('ficha-matos-leon-llarena-1923','cartasMatos23','edadCura','juan',
    'Descripción de la correspondencia. La signatura aparece al pie. Falta cotejar la identidad del autor con la del párroco de Moya.',true);
  fichaMatos.transcripcion='documentos/ficha-matos-leon-llarena-1923.txt';
  const vidaCura=historiaDe('edadCura');
  vidaCura.parrafos.push('Otro rastro lleva al archivo de Leopoldo Matos Massieu. Allí se guarda correspondencia de un Juan León Llarena, fechada hacia 1923. El inventario apenas dice de qué hablaban. Si al despedirse Juan firmó como párroco o escribió desde Moya, la propia carta podría ayudarnos a reconocer al hermano de María Magdalena.');
  vidaCura.piezas[9]=[fichaMatos.fichero];
  vidaCura.mencionesRevisadas[9]={'Juan León Llarena':null,'Juan':null,'María Magdalena':'magdalena'};
  const registroTierras=historiaDe('indice1919');
  documento('herederosCapotes','indice1919','juan','registro','La Aldea · Los Capotes',
    'Los herederos de Juan León Llarena en un lindero de Los Capotes',
    'Boletín Oficial de Canarias · 1 de agosto de 1990 · Decreto 100/1990 de 7 de junio · arts. 1 y 2',
    'El Ayuntamiento cedió un solar para un centro de Formación Profesional. Al naciente lindaba con tierras de Juan Ramírez García y de los herederos de Juan León Llarena. El decreto no los identifica.',
    'https://www.gobiernodecanarias.org/boc/1990/096/boc-1990-096-013.pdf#page=1');
  facsimil('herederos-llarena-capotes-1990','herederosCapotes','indice1919','juan',
    'La parcela de 9.632 m² es la del Ayuntamiento. Los herederos aparecen como vecinos por el este. El acuerdo de inscripción en Guía se refiere al terreno municipal.',
    'herederos-llarena-capotes-1990-hoja',true);
  registroTierras.parrafos.push('Mucho tiempo después, la enseñanza volvió a cruzarse con estas tierras. En 1990 el Gobierno de Canarias aceptó un solar de 9.632 metros cuadrados que el Ayuntamiento cedía para un centro de Formación Profesional. Al terreno lo llamaban La Ahulaguilla o, más a menudo, Los Capotes. Por el naciente lindaba con las tierras de los herederos de Juan León Llarena.');
  registroTierras.piezas[8]=['herederos-llarena-capotes-1990'];
  registroTierras.parrafos.push('El decreto da los nombres de los vecinos del solar, pero calla los de los herederos. Tampoco dice si aquel Juan era el sacerdote. Para distinguirlo, interesa la inscripción de la finca contigua, en el lado que mira al este.');
  registroTierras.mencionesRevisadas={...registroTierras.mencionesRevisadas,8:{'Juan León Llarena':null},9:{Juan:null}};
  const docNovios=historiaDe('antesRamos');
  documento('dispensas1892','antesRamos','ramos magdalena','registro','Diócesis de Canarias · 1892',
    'Dos libros diocesanos que abarcan el año de la boda',
    'Los archivos diocesanos de Canarias · Historia de los archivos de Canarias · pág. 625 · Secretaría de Cámara y Gobierno',
    'El inventario incluye el libro tercero de dispensas de proclamas de 1883 a 1915 y el registro de dispensas matrimoniales de 1879 a 1920. Solo servirían si hubo una dispensa.',
    'https://dialnet.unirioja.es/descarga/libro/674313.pdf#page=624');
  facsimil('registros-dispensas-1892','dispensas1892','antesRamos','ramos magdalena',
    'Los dos intervalos incluyen 1892. Este inventario describe los libros, sin enumerar a los contrayentes.','registros-dispensas-1892-hoja');
  docNovios.parrafos[7]=docNovios.parrafos[7].replace('En la familia se recuerda el 18 de mayo de 1892','El árbol colaborativo señala el 18 de mayo de 1892');
  docNovios.parrafos.push('Algunas bodas también dejaban huella fuera de la parroquia. Si una pareja pedía permiso para omitir las proclamas, podía figurar en un libro especial de la diócesis. El que abarca 1892 empieza en 1883 y termina en 1915. Un registro distinto, el de dispensas matrimoniales, va de 1879 a 1920. La primera búsqueda sigue siendo la del matrimonio en San Nicolás. Solo si hubo una petición de ese tipo habría otro rastro en estos libros.');
  docNovios.piezas[9]=['registros-dispensas-1892'];
  if(!docNovios.fuentes.includes('magdalenaFS'))docNovios.fuentes.push('magdalenaFS');
  dosCasas.fuentes.push('dispensas1892');
  dosCasas.piezas[6]=['registros-dispensas-1892'];
  dosCasas.parrafos[6]+=' Si pidieron una dispensa, el archivo diocesano conserva además dos registros de aquellos años.';
  dosCasas.relacionados.push('edadCura','indice1919');
  for(const h of [docNovios,registroTierras,vidaCura])h.relacionados.unshift('puenteIsa');
}
