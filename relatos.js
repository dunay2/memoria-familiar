// Cada cambio se aplica solo al párrafo que empieza con las palabras indicadas.
// Así se conservan los pasajes que se incorporen después a cada relato.
(() => {
  function revisar(id, inicio, texto) {
    const parrafos = historiaDe(id).parrafos;
    const indice = parrafos.findIndex(parrafo => parrafo.startsWith(inicio));
    if (indice !== -1) parrafos[indice] = texto;
  }

  revisar('cartero', 'El camino a pie,',
    'Durante años, la valija siguió pasando por la montaña mientras los obreros abrían la carretera junto al mar. Con la nueva vía, los agricultores pudieron sacar los tomates en camión y el cartero hacer parte del trayecto en un vehículo.');

  revisar('cuentas', 'En el plano comercial del pueblo',
    'El plano comercial sitúa la Ferretería León Sosa en el número 24 de la calle Real entre 1961 y 1965. Ese último año aparece allí el supermercado de Juan Delgado. El nombre de la ferretería coincide con los dos apellidos de Javier, aunque la guía guarda silencio sobre quién la llevaba.');

  revisar('javier', 'En el plano de La Aldea',
    'Entre el Ayuntamiento y el colegio de La Palmilla, frente al Cinema X, había unos carrillos de dulces. Allí también se podían conseguir cuentos y novelas. En el plano de La Aldea, el número 6 señala la primera sede del colegio y el 17, la segunda.');
  revisar('javier', 'Javier León Sosa es hijo',
    'Los padres de Javier eran José León del Pino y Luisa Sosa Suárez. Javier y Chari Ponte tienen tres hijas, Cristina, Isabel y Silvia. A las dos primeras en casa las llaman Cris e Isa. Pedro y Julia son hijos de Cris. Silvia de Castro León y Dani son hijos de Isa. Los cuatro primos tienen una tía que también se llama Silvia.');

  revisar('oliver', 'Pilar Estrada donó',
    'Entre los posavasos que donó Pilar Estrada hay uno catalogado como Oliver Pub, de Las Palmas de Gran Canaria. En la página 12 del inventario del álbum Fol 48/16 se menciona un dibujo y se indica que el posavasos lleva datos del establecimiento.');
  revisar('oliver', 'El catálogo no muestra',
    'El inventario describe el posavasos sin reproducirlo. Una dirección impresa en cualquiera de las dos caras permitiría buscar el local en las guías de la época.');
  revisar('oliver', 'Abajo hay tres fotos',
    'En las fotos de los años setenta se puede recorrer el paseo de norte a sur, desde los quioscos de La Puntilla hasta la esquina de Pelayo, pasando por el Reina Isabel.');
  revisar('oliver', 'En la vista de La Puntilla',
    'En 1885, cuando Luis Ojeda Pérez fotografió La Puntilla, el paseo aún tardaría años en llenarse de locales. Entre los que se abrieron junto a la playa, la familia recuerda el Oliver de Alberto.');

  revisar('vivos', 'Para los Sánchez Ramos,',
    'Para los seis hijos de don Juan y Faustina, la maestra que se ocupaba de la música era su prima Lidia. Su padre, Pepito Sánchez, era hermano de don Juan. Su madre, Carmela, era de La Isleta.');

  revisar('academia', 'Al escribir la historia del colegio,',
    'En su historia de la enseñanza en La Aldea, Francisco Suárez Moreno recuerda a Marinita por las clases de costura que daba en la posguerra. Allí la llama Marina León. Unas líneas antes, entre quienes enseñaban a llevar las cuentas de los negocios del pueblo, aparece José León del Pino.');

  revisar('rios', 'Juan Ríos Martín y Piedad Martín Sosa',
    'Juan Ríos Martín y Piedad Martín Sosa tuvieron a José y a Estela. José y Ana María Sánchez Ramos son los padres de Diego y Daniel. Los hijos de Estela y Alberto son Alberto, Paco, Estelita y Piedad.');
  revisar('rios', 'Al abrir el dibujo',
    'Los seis primos comparten los mismos abuelos, Juan y Piedad. Por la rama materna de Diego y Daniel vuelven a encontrarse con sus primos. La madre de Ana María, Faustina, y el padre de Alberto, Paco, eran hermanos.');

  revisar('lali', 'En la generación de Ana María,',
    'Cuando Ana María habla de Titi Carmen, habla de la hermana de su madre. Los hijos de Carmen y Pepe, Lali y Juan Antonio, son primos hermanos de los seis Sánchez Ramos.');
  revisar('columnas', 'Años después, cuando la familia',
    'Cuando la familia decidió vender la Casa de las Columnas, Mari Lola quiso quedarse con ella. Según recuerdan en casa, don Juan se opuso a que la comprara su hija. La casa se vendió y el motivo de aquella decisión quedó en el aire.');
  revisar('molino', 'La familia recuerda que el Ayuntamiento compró',
    'De la casa cercana a la plaza, la familia recuerda dos usos después de que la comprara el Ayuntamiento. Primero acogió a las personas mayores y más tarde albergó oficinas municipales. Queda por identificar el edificio. La Casa de las Columnas, la de Faustina y don Juan, estaba en el Barranquillo Hondo.');
  revisar('doble', 'Por eso los mismos cuatro nombres',
    'Por parte de los Ríos, los seis primos comparten abuelos. Por parte de los Ramos, comparten bisabuelos. Eran Francisco Ramos Díaz, el maestro, y María Magdalena León Llarena, que trabajaba de sastre.');
  revisar('cuevas', 'A poca distancia había otros locales.',
    'Por el mismo paseo, en el Club Victoria, estaba Costabella. En la foto del invierno de 1965, el rótulo que se lee en primer plano es el de Las Cuevas, el nombre que quedó en casa al recordar las salidas de Vicente.');
  revisar('rosa', 'En un relato sobre las lluvias,',
    'Para contar cómo había llovido en Los Espinos, Francisco Suárez Moreno se orientaba por un árbol. En el pueblo lo conocían como el árbol de los Sánchez. El apellido se repite en los inventarios del agua, aunque queda por averiguar a qué familia se refería en cada caso.');
  revisar('piso', 'Los recuerdos de los estudios',
    'En el piso de arriba, Mari Lola era todavía una de los tres estudiantes. Años después, ya casada, aparece en los recuerdos familiares junto a su marido, de apellido Navas. Queda por fechar la boda y precisar cuándo vivió allí cada hermano.');
  revisar('disa', 'También existe una foto',
    'Mucho antes de aquellas tertulias, a principios de los años treinta, alguien fotografió un surtidor en Los Espinos, junto a Los Machitos. Al pie se lee Juan María Sánchez. Por ahora, los recuerdos de Pepito en la Disa y la foto del surtidor cuentan dos historias distintas.');
  revisar('doce', 'En la familia recuerdan que fue Ana María',
    'En casa siempre se ha dicho que fue su madre, Ana María Barrionuevo Roig, quien hizo músicos a los doce hermanos. En el estudio de Sagrario Martínez Berriel, siete de ellos llegaron a vivir de la música.');
  revisar('piano', 'En la familia recuerdan que fue Ana María',
    'En casa, los doce hijos de Ana María también aprendieron música con ella. Así lo recuerda la familia. Siete hicieron de la música su oficio, como recoge Sagrario Martínez Berriel.');
  revisar('romero', 'Abuela y nieta compartieron',
    'Ana María vivió también dos años con su abuela en La Isleta. Cuando habla de las sábanas que olían a romero, se acuerda de la casa de María Dolores en La Aldea.');
  revisar('dolores', 'Los hermanos ocupan lugares distintos',
    'En los recuerdos de la familia, Pedro estuvo entre los primeros en ocuparse de la exportación. Marcos, el menor, llegó a conocer el mercado de Londres. Años después, en las tertulias de la Disa, le contaba al cronista cómo se vendían allí los tomates de La Aldea.');
  revisar('muelle', 'La familia sitúa a Pedro Sánchez Ojeda',
    'La familia recuerda a Pedro Sánchez Ojeda en los comienzos de la exportación. Su hermano Marcos, Pepito, conoció el otro extremo del viaje. En Londres veía cómo los tomates canarios desembarcaban a orillas del Támesis y seguían camino hacia Covent Garden.');
  revisar('oficios', 'En la página 744 del número',
    'El 10 de febrero de 1926, al final de la primera columna de la página 744 de la Gaceta, figura Francisco Ramos Díaz. Estaba en excedencia de Huertas del Palmar y recibió un nombramiento provisional para Hoyo de Tocodomán, en San Nicolás. En noviembre reaparece su número de escalafón, el 4.504, entre los maestros que reingresan.');
  revisar('oficios', 'Dos de las hijas del matrimonio',
    'En casa, las hijas de Francisco y María Magdalena tenían nombres más cortos. A Marina, la mujer de Paco Ventura, los sobrinos le decían Marinita o Titi Marina. A María del Carmen, la mujer de Pepe Ojeda, la llamaban Titi Carmen.');
  revisar('anden', 'En la familia de Bibiano Sánchez Ojeda',
    'Antes de que hubiera carretera, el camino del cartero se apartaba del mar. Diego recuerda que su abuelo, Papá Juan, lo recorría a pie con él hasta Agaete. También recuerda una imagen de un hombre con un burro por la montaña. La foto de 1922 atribuida al Andén Verde se parece a esa escena. ¿Será la misma?');
  revisar('flintstones', 'El nombre de José aparece',
    'Según cuenta la familia, el organista de aquel grupo era José Antonio Ramos. Años después, al escribir sobre su padre, Héctor Cubaldo, dejó una lista con los nombres de los doce hijos de Paco y Ana María.');
  revisar('beneficencia', 'En 1925 Francisco figuraba',
    'En 1925, cuando la Beneficencia publicó la memoria de sus actividades entre 1918 y 1924, Paco era vicetesorero. En la transcripción del apéndice se puede leer su nombre junto al de sus compañeros.');
  revisar('mirador', 'Del mismo año se conserva',
    'Aquel mismo año, en Madrid, el hermano de Héctor dejó firmado un tango de dos hojas. La inscripción de 1958 en el BOE conserva el título, Furel, y el nombre del compositor, Alberto Ramos Barrionuevo, saxofonista de la Orquesta Mejías.');
  revisar('gloria', 'El programa de noviembre de 2019',
    'El 13 de noviembre de 2019, a las ocho de la tarde, seis coros estaban anunciados en la iglesia del Santísimo Cristo, en Guanarteme. En la página 14 del programa aparece la foto de la Coral Alcaraván – Sagrada Familia. Sobre el grupo, el nombre de su director, Juan Ramos Barrionuevo.');
  revisar('reina', 'El colegio también fue',
    'Para el maestro palmero José Miguel Pérez, el colegio de Paco fue su primer lugar de trabajo en Cuba. Al contar su trayectoria, sus biógrafos recordaron la dirección de la escuela, el nombre de su director y la preferencia de los emigrantes canarios por aquel colegio de la calle Reina.');
  revisar('carta', 'Solo unos meses antes,',
    'Unos meses antes de aquella carta, el 30 de enero, Paco había asumido la secretaría del Partido Nacionalista Canario en La Habana. En 1925 figura también como vicetesorero de la Beneficencia Canaria.');
  revisar('faustina', 'Para cotejar la boda',
    'Los libros parroquiales de San Nicolás de Tolentino que consultó Francisco Suárez Moreno abarcan de 1780 a 1900. En ese periodo caen la boda que el árbol familiar sitúa en 1892 y los dos años que se han propuesto para el nacimiento de Paco, 1891 y 1893. Quedan por localizar las partidas.');
  revisar('faustina', 'Diego recuerda que el barco',
    'De la infancia de Faustina, su nieto Diego conserva un recuerdo del viaje a Cuba. El barco tuvo que regresar y los pasajeros quedaron en cuarentena. En enero de 1920 el Roger de Lluria volvió a Tenerife con gripe a bordo. ¿Iba Faustina entre sus pasajeros?');
  revisar('galdar', 'En febrero de 2022,',
    'En febrero de 2022, el pleno de Gáldar recordó a Lorenza y dio el pésame a su hijo, Carlos Martínez Ramos. Madre e hijo compartieron oficio y escuela. Ella enseñaba piano y él, según la crónica local, guitarra.');
})();
