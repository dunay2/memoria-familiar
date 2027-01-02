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
  memoria('ochoRios','Los ocho hermanos de la familia Ríos','Diego recuerda a Juan, hermano mayor de su padre José, a Piedad, a quien llaman Piede, a Carmen, a Estela, a Saro, a Manolo y a Alicia. Alicia fue la hermana que falleció.');
  memoria('hijosEstelita','Alberto y Alicia, hijos de Estelita','Estela Marina, a quien Diego llama Estelita, es madre de Alberto y Alicia.');
  const nombresRios='Juan, José, Piedad, Carmen, Estela, Saro, Manolo y Alicia';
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
    ['carmenRios','Carmen','f','Hermana de José','Carmen es hermana de José Ríos Martín, el padre de Diego y Daniel. Comparte generación con sus hermanas Piede, Estela y Alicia.','Tía Carmen · Ríos'],
    ['saro','Saro','x','Familia de José','Saro pertenece a la generación de los ocho hermanos Ríos. Diego recuerda a Saro junto a sus tíos Juan, Piede, Carmen, Estela, Manolo y Alicia.','Saro · Ríos'],
    ['manoloRios','Manolo','m','Hermano de José','Manolo es hermano de José y Estela Ríos Martín. Por José es tío de Diego y Daniel, y por Estela, de Alberto, Paco, Estelita y Piedad Desire.','Tío Manolo · Ríos'],
    ['aliciaRios','Alicia','f','Hermana de José · fallecida','Alicia fue una de las hermanas de José Ríos Martín. Diego la recuerda como la hermana que falleció. En la generación de los bisnietos de Juan y Piedad hay otra Alicia, hija de Estelita.','Tía Alicia · hermana fallecida']
  ])ficha(id,nombre,'',sexo,4,detalle,'ochoRios padresRios',bio,fotosRios,alias);
  const riosNuevos=['juanRioHijo','piede','carmenRios','saro','manoloRios','aliciaRios'];
  proponer(riosNuevos.filter(id=>id!=='juanRioHijo'),'Ríos Martín','Apellidos propuestos a partir de sus hermanos Juan, José y Estela y de la pareja Juan Ríos Martín y Piedad Martín Sosa.');
  P.juanRios.biografia='Juan Ríos Martín fue maestro de escuela. Con Piedad Martín Sosa formó la familia de los ocho hermanos que recuerda Diego. Sus nombres son '+nombresRios+'. Juan, el hermano mayor de José, llevaba el nombre de su padre. José también fue maestro. Diego recuerda que su abuelo pudo enseñar en Tasarte o en Tasartico, en La Aldea de San Nicolás.';
  P.piedadM.biografia='En esta familia hay tres generaciones con el nombre de Piedad. Piedad Martín Sosa es la abuela de Diego. A su hija Piedad la llaman Piede y una de las hijas de Estela se llama Piedad Desire. Los ocho hermanos son '+nombresRios+'.';
  P.hermanoE.biografia=P.hermanoE.biografia.replace('y hermano de Estela.','y hermano de Juan, Piede, Carmen, Estela, Saro, Manolo y Alicia. Juan era mayor que José.');
  P.estela.biografia+=' Entre sus hermanos están Juan, José, Piede, Carmen, Saro, Manolo y Alicia. Su hija Estelita es madre de Alberto y Alicia.';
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
  Object.assign(F.riosMartin,{hijos:['juanRioHijo','hermanoE','piede','carmenRios','estela','saro','manoloRios','aliciaRios'],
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
  ficha('felixRios','Félix','','m',5,'Hijo de Juan Ríos','riosTenerife ochoRios',
    'Félix es hijo de Juan Ríos, el hermano mayor de José. Es primo de Diego y Daniel y nieto de Juan Ríos Martín y Piedad Martín Sosa. En Tenerife coincide una parte de las dos familias.','canteras bahia','Félix de Juan · Ríos · Tenerife');
  proponer(['felixRios'],'Ríos','El apellido se propone a partir de su padre, Juan Ríos. Diego ha dado su nombre de pila.');
  memoria('dosJuanRios','Dos generaciones con el mismo nombre',
    'Diego confirma que Juan Ríos Martín, el primer hijo del maestro Juan Ríos Martín y de Piedad Martín Sosa, era el hermano mayor de José. Los dos hermanos se llevaban pocos años, según su recuerdo.');
  memoria('biocoFamilia','Bioco, hijo de Juan',
    'Diego recuerda a Bioco como hijo de su tío Juan Ríos Martín en una segunda relación.');
  ficha('bioco','Bioco','','m',5,'Hijo de Juan Ríos','biocoFamilia dosJuanRios',
    'Bioco es hijo de Juan Ríos Martín, el hermano mayor de José. Nació de una segunda relación de Juan. Es hermano de Félix por parte de padre y primo de Diego y Daniel.','','Bioco · hijo de Juan Ríos');
  F.hijosJuanRios={titulo:'Juan y sus hijos',padres:['juanRioHijo'],hijos:['felixRios','bioco'],
    fuente:'riosTenerife',porHijo:{bioco:'biocoFamilia'}};
  Object.assign(P.juanRioHijo,{apellidos:'Ríos Martín',fecha:'Hijo mayor de Juan y Piedad',
    alias:'Juan hijo · tío Juan · hermano mayor de José · padre de Félix y Bioco',
    biografia:'Juan Ríos Martín fue el primer hijo del maestro Juan Ríos Martín y de Piedad Martín Sosa. A su hermano José le llevaba pocos años, según recuerda Diego. Parte de su familia vive en Tenerife, entre ellos su hijo Félix. En una segunda relación tuvo a Bioco.'});
  P.juanRios.alias+=' · Juan padre · maestro de escuela';
  P.juanRios.biografia=P.juanRios.biografia.replace('Juan, el hermano mayor de José, llevaba el nombre de su padre.','Su primer hijo también se llamaba Juan Ríos Martín.');
  P.felixRios.biografia+=' Bioco es su hermano por parte de padre.';
  for(const id of ['juanRios','piedadM','juanRioHijo','hermanoE','felixRios'])apuntar(id,'dosJuanRios');
  for(const id of ['juanRioHijo','felixRios'])apuntar(id,'biocoFamilia');
  F.riosMartin.porHijo.juanRioHijo='dosJuanRios';
  P.daniel.biografia+=' Su primo Félix es hijo de su tío Juan Ríos. Parte de la familia de ambos vive en Tenerife.';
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
  relato('ochoRios','Los ocho hermanos Ríos','La familia de Juan y Piedad','canteras bahia',
    'juanRios piedadM juanRioHijo hermanoE piede carmenRios estela saro manoloRios aliciaRios diego daniel alberto estelita albertoH albertoEstelita aliciaEstelita anaMari raquel anaHija juliaHija lauraRios felixRios',
    'padresRios ochoRios hijosRios familiaRios hijosEstelita familiaDiego primasRios riosTenerife',[
      'Diego recuerda a dos Juan en la familia de su padre. Uno era su abuelo, Juan Ríos Martín, maestro de escuela. El otro era su tío Juan, hermano mayor de José. También había dos Piedades. La abuela se llamaba Piedad Martín Sosa. A su hija, la tía de Diego, la llaman Piede.',
      'La lista de los ocho hermanos se completa con Carmen, Estela, Saro, Manolo y Alicia. Diego recuerda a Alicia como la hermana que falleció.',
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
      ['Los padres','juanRios','piedadM'],['Los ocho hermanos',...F.riosMartin.hijos]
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
  juan.parrafos[0]=juan.parrafos[0].replace('la familia de la que vienen José y Estela','una familia de ocho hermanos, entre ellos Juan, José y Estela');
  juan.fuentes.push('ochoRios');
  // El abuelo y su primogénito se llaman igual. Los dos expedientes son
  // hipótesis de trabajo, separadas de las fechas y profesiones de las fichas.
  const ocho=historiaDe('ochoRios');
  ocho.personas.push('bioco');
  ocho.fuentes.push('dosJuanRios','biocoFamilia');
  ocho.parrafos[0]='En casa de los Ríos hasta los dos apellidos se repetían. El abuelo de Diego, Juan Ríos Martín, era maestro. Su hijo mayor se llamaba también Juan Ríos Martín y le llevaba pocos años a José, el padre de Diego. También había dos Piedades. La abuela se llamaba Piedad Martín Sosa. A su hija, la tía de Diego, la llaman Piede.';
  ocho.parrafos.push('Entre los hijos de su tío Juan, Diego recuerda también a Bioco, nacido de una segunda relación. Félix y Bioco son primos de Diego y Daniel.');
  juan.personas.push('juanRioHijo');
  juan.fuentes.push('dosJuanRios','ingresoJose','basesJose','edadEGB','listaEGB75');
  juan.parrafos.splice(1,0,'El hijo mayor del maestro heredó algo más que el nombre. Su padre le dio el apellido Ríos y su madre, Piedad Martín Sosa, el apellido Martín. De modo que el tío Juan de Diego también se llamaba Juan Ríos Martín. José, su hermano, era algo menor.');
  juan.parrafos.push('La clave está en una cuenta sencilla. En junio de 1946 el Juan nacido en octubre de 1934 tenía once años. El del número 986 ya llevaba seis años, nueve meses y veintitrés días de servicio interino. En dos registros del magisterio aparecen, por tanto, dos hombres distintos.',
    'Hay un detalle que acerca al más joven a la historia de la familia. En 1955 un Juan Ríos Martín figura en Las Palmas en el grupo de hijos o huérfanos de maestros. El nombre reaparece junto a los mismos compañeros en 1958. Cuando José ingresó en el cuerpo de EGB, en diciembre de 1974, el maestro nacido en 1934 tenía cuarenta años. ¿Eran el padre y su hijo los dos maestros de los boletines? La respuesta depende de encontrar los nombres de los padres de aquel joven.');
  juan.relacionados=[...new Set(['ochoRios','jose',...(juan.relacionados||[])])];
  const pistasVolante=['juan55','juanMar58','juanVolante','juanAscenso','juanEscalafon59'];
  for(const ref of pistasVolante){
    apuntar('juanRioHijo',ref);
    const doc=archivo.documentos.find(d=>d.ref===ref);
    if(doc&&!doc.personas.includes('juanRioHijo'))doc.personas.push('juanRioHijo');
    for(const c of archivo.recortes.filter(c=>c.ref===ref)){
      if(!c.personas.includes('juanRioHijo'))c.personas.push('juanRioHijo');
      c.pendiente=true;
    }
  }
  archivo.cotejos.unshift({
    estado:'familiar',titulo:'El abuelo y su hijo mayor',
    texto:'Los dos se llamaban Juan Ríos Martín. La familia confirma que el padre fue maestro de escuela. Del hijo sabemos que era el mayor de los ocho hermanos. Su oficio sigue abierto.',
    fuentes:['dosJuanRios','ochoRios']
  });
  archivo.cotejos.push({
    estado:'pendiente',titulo:'Las edades de Juan y José',
    texto:'El aspirante de 1944 necesitaba 19 años si concurría como maestro titulado. Por esa vía habría nacido en 1925 o antes, si los ejercicios empezaron cuando estaba previsto. Al maestro nacido en 1934 le faltaban semanas para cumplir diez años en septiembre de 1944. Para José, el mínimo general de 18 años en las pruebas de 1974 solo da un tope orientativo de 1956. Una oposición no establece la edad de los hermanos.',
    fuentes:['base44','juan1946','juanVolante','edadEGB','basesJose','ingresoJose','boeJose']
  });
  const rios=historiaDe('rios');
  rios.parrafos[1]=rios.parrafos[1].replace('tuvieron a José y a Estela.', 'tuvieron ocho hijos. Dos de ellos, José y Estela, unen las dos ramas de esta historia.');
  rios.parrafos[2]=rios.parrafos[2].replace('Los seis primos','Estos seis primos');
  rios.fuentes.push('ochoRios');
  archivo.historias.splice(3,0,...archivo.historias.splice(-3));
}
