'use strict';

// Cada fotografía conduce a un relato que la contiene. Los pies breves
// identifican la escena, incluso si es distinta de la fecha de la historia.
const portadas=[
  ['casa-columnas-fachada','casaColumnas','La Casa de las Columnas','40%'],
  ['epoca11','callePaco','La calle de don Paco','46%'],
  ['orilla-aldea','antonioCharco','El Charco de La Aldea','54%'],
  ['istmo','istmo','Guanarteme, 1880','46%'],
  ['quiosco-1935','plazaMusica','La Alameda, 1935','40%'],
  ['inagua-ojeda','linagua','El pinar de Ojeda','44%'],
  ['puerto-habana-1921','cuarentena','La Habana, 1921','50%'],
  ['epoca10','almacen','Las cajas de tomates','46%'],
  ['jinete-anden-1922','cartero','El jinete del Andén Verde','54%'],
  ['reina','reina','El colegio de Paco','46%'],
  ['universidad-habana-1930','receptor','La Habana, 1930','46%'],
  ['magisterio-aldea','maestros','Maestros de La Aldea','42%'],
  ['valle-tasarte','juanRios','El valle de Tasarte','60%'],
  ['playa04','oliver','Las Canteras y el Oliver','51%'],
  ['charca','pianos','Los músicos de La Aldea','54%'],
  ['ingles8','muelle','El antiguo muelle','46%'],
  ['javier-colegio-1959','javier','La primera promoción, 1959','34%']
];

function crearPortada(){
  const clave='memoria-familiar.pausa';
  const movimiento=matchMedia('(prefers-reduced-motion: reduce)');
  let pausada=movimiento.matches, posicion=0, temporizador, anterior, fotoActual;
  try{pausada ||= sessionStorage.getItem(clave)==='1'}catch{}
  const contenedor=document.createElement('section');
  contenedor.className='portada';
  contenedor.setAttribute('aria-label','Historias en fotografías');
  contenedor.setAttribute('aria-roledescription','carrusel');
  contenedor.innerHTML=`
    <div class="portada-fotos" aria-hidden="true"></div>
    <div class="portada-opciones">
      <button type="button" class="previa" aria-label="Fotografía anterior" title="Fotografía anterior">${icon('left',16)}</button>
      <a class="portada-enlace">${icon('book',15)}<span></span>${icon('right',13)}</a>
      <button type="button" class="siguiente" aria-label="Fotografía siguiente" title="Fotografía siguiente">${icon('right',16)}</button>
      <button type="button" class="pausa"></button>
    </div>
    <span class="sr" aria-live="polite"></span>`;
  const enlace=contenedor.querySelector('a');
  const imagenes=contenedor.querySelector('.portada-fotos');
  const pausa=contenedor.querySelector('.pausa');
  const indicador=contenedor.querySelector('.sr');
  function programar(){
    clearTimeout(temporizador);
    if(!contenedor.isConnected||pausada||document.hidden||document.querySelector('dialog[open]')||
       contenedor.matches(':has(:focus-visible)')||contenedor.matches(':hover')&&matchMedia('(hover:hover)').matches)return;
    temporizador=setTimeout(()=>mostrar(1),9000);
  }
  function mostrar(paso=0,manual=false){
    clearTimeout(temporizador);
    posicion=(posicion+paso+portadas.length)%portadas.length;
    const [foto,relato,pie,encuadre]=portadas[posicion];
    const titulo=stories.find(r=>r.id===relato).titulo;
    const nueva=new Image();
    fotoActual=nueva;
    nueva.alt='';
    nueva.style.objectPosition='50% '+encuadre;
    nueva.onload=()=>{
      if(fotoActual!==nueva)return;
      imagenes.append(nueva);
      if(anterior){
        const salida=anterior;
        salida.classList.add('saliendo');
        setTimeout(()=>salida.remove(),650);
      }
      anterior=nueva;
      enlace.href='#historias/'+relato;
      enlace.dataset.story=relato;
      enlace.querySelector('span').textContent=pie;
      enlace.setAttribute('aria-label',pie+' · Leer '+titulo);
      enlace.title=titulo;
      if(manual)indicador.textContent=(posicion+1)+' de '+portadas.length+' · '+pie;
      programar();
    };
    nueva.onerror=()=>{if(fotoActual===nueva)programar()};
    nueva.src=photos[foto].src;
  }
  function estadoPausa(){
    pausa.title=pausada?'Reanudar fotografías':'Pausar fotografías';
    pausa.setAttribute('aria-label',pausa.title);
    pausa.innerHTML=icon(pausada?'play':'pause',15);
  }
  contenedor.querySelector('.previa').onclick=()=>mostrar(-1,true);
  contenedor.querySelector('.siguiente').onclick=()=>mostrar(1,true);
  pausa.onclick=()=>{
    pausada=!pausada;
    try{sessionStorage.setItem(clave,pausada?'1':'0')}catch{}
    estadoPausa();
    if(!pausada)mostrar(1,true);
    programar();
  };
  contenedor.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){
      e.preventDefault();mostrar(e.key==='ArrowRight'?1:-1,true);
    }
  };
  contenedor.onpointerenter=programar;
  contenedor.onpointerleave=programar;
  contenedor.onfocusin=programar;
  contenedor.onfocusout=()=>requestAnimationFrame(programar);
  document.addEventListener('visibilitychange',programar);
  movimiento.addEventListener('change',()=>{if(movimiento.matches){pausada=true;estadoPausa();programar()}});
  const dialogo=document.querySelector('dialog');
  new MutationObserver(programar).observe(dialogo,{attributes:true,attributeFilter:['open']});
  estadoPausa();
  return function disponer(activa){
    if(!activa){contenedor.remove();clearTimeout(temporizador);return}
    if(!contenedor.isConnected)document.getElementById('actions').before(contenedor);
    if(!fotoActual)mostrar();else programar();
  };
}
