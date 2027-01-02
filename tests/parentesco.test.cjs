const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const scripts=['data','historias','cuaderno','aldea','sanchez','memorias','archivo-historico','relatos','ramas-familiares','modelo','parentesco'];
const codigo=scripts.map(nombre=>fs.readFileSync(path.join(__dirname,'..',nombre+'.js'),'utf8'));
const {a,g,comparar}=vm.runInNewContext([...codigo,`
  const modelo=genealogia(archivo);
  ({a:archivo,g:modelo,comparar:crearParentesco(archivo,modelo)})
`].join('\n'));

comprobar('juanRioHijo','rosarioMS','Tía','juanRioHijo/rosarioMS');
comprobar('rosarioMS','juanRioHijo','Sobrino','rosarioMS/juanRioHijo');
assert.equal(comparar('piedadM','rosarioMS').resumen,'Parentesco indirecto');

function comprobar(origen,destino,resumen,ids) {
  const resultado=comparar(origen,destino);
  assert.equal(resultado.resumen,resumen);
  assert.equal(resultado.caminos.length,1);
  assert.equal(resultado.caminos[0].ids.join('/'),ids);
}

// Las tres Alicias y las dos generaciones de gemelas se comparan por sus
// líneas familiares. El matrimonio de Gustavo no presupone maternidad.
for(const fila of [
  ['diego','lolaRios','Tía','diego/hermanoE/lolaRios'],
  ['lolaRios','carmenRios','Hermana','lolaRios/carmenRios'],
  ['montseRios','juanRios','Abuelo paterno','montseRios/juanRioHijo/juanRios'],
  ['manuelHijoJuan','manoloRios','Tío','manuelHijoJuan/juanRioHijo/manoloRios'],
  ['jonayRios','diego','Primo hermano','jonayRios/juanRioHijo/hermanoE/diego'],
  ['bioco','juanRioHijo','Padre','bioco/juanRioHijo'],
  ['bioco','juanRios','Abuelo paterno','bioco/juanRioHijo/juanRios'],
  ['bioco','felixRios','Hermano','bioco/felixRios'],
  ['bioco','diego','Primo hermano','bioco/juanRioHijo/hermanoE/diego'],
  ['daniel','felixRios','Primo hermano','daniel/hermanoE/juanRioHijo/felixRios'],
  ['felixRios','juanRios','Abuelo paterno','felixRios/juanRioHijo/juanRios'],
  ['lauraRios','juliaHija','Prima hermana','lauraRios/daniel/diego/juliaHija'],
  ['anaHija','lauraRios','Prima hermana','anaHija/diego/daniel/lauraRios'],
  ['lauraRios','diego','Tío','lauraRios/daniel/diego'],
  ['lauraRios','anaMari','Abuela paterna','lauraRios/daniel/anaMari'],
  ['yurena','desire','Hermana gemela','yurena/desire'],
  ['paula','victoria','Hermana gemela','paula/victoria'],
  ['yurena','raquelGarcia','Hermana por parte de madre','yurena/raquelGarcia'],
  ['raquelGarcia','desire','Hermana por parte de madre','raquelGarcia/desire'],
  ['paula','ines','Prima hermana','paula/yurena/desire/ines'],
  ['paula','teresaS','Abuela materna','paula/yurena/teresaS'],
  ['paula','raquelGarcia','Tía','paula/yurena/raquelGarcia'],
  ['aliciaNavas','marisa','Conexión por pareja','aliciaNavas/gustavo/marisa'],
  ['aliciaEstelita','aliciaRios','Tía abuela','aliciaEstelita/estelita/estela/aliciaRios'],
  ['diego','gustavo','Primo hermano','diego/anaMari/marilola/gustavo'],
  ['diego','olivia','Prima hermana','diego/anaMari/pedroS/olivia'],
  ['diego','aliciaRios','Tía','diego/hermanoE/aliciaRios'],
  ['juanRioHijo','hermanoE','Hermano','juanRioHijo/hermanoE'],
  ['gloriaHija','gloriaS','Madre','gloriaHija/gloriaS'],
  ['rosadeliaHija','rosadelia','Madre','rosadeliaHija/rosadelia'],
  ['gustavo','marisa','Esposa','gustavo/marisa'],
  ['ricardoJuan','rosadeliaHija','Hermana','ricardoJuan/rosadeliaHija']
])comprobar(...fila);

for(const id of ['albertoH','pacoH','estelita','piedad']) {
  const resultado=comparar('diego',id);
  const primo=a.personas[id].genero==='m'?'Primo hermano y segundo':'Prima hermana y segunda';
  assert.equal(resultado.resumen,primo);
  assert.equal(resultado.caminos.length,2);
  assert.match(resultado.caminos[0].titulo,/Ríos Martín/);
  assert.match(resultado.caminos[1].titulo,/Ramos León/);
  assert.equal(resultado.caminos[0].ids.join('/'),'diego/hermanoE/estela/'+id);
  assert.equal(resultado.caminos[1].ids.join('/'),'diego/anaMari/faustina/paco/alberto/'+id);
  assert.equal(comparar(id,'diego').resumen,'Primo hermano y segundo');
}
comprobar('diego','daniel','Hermano','diego/daniel');
comprobar('diego','raquel','Esposa','diego/raquel');
comprobar('raquel','diego','Esposo','raquel/diego');
assert.equal(g.ramaDe('raquel'),'hijasDiego');
for(const id of ['anaHija','juliaHija']){
  comprobar(id,'raquel','Madre',id+'/raquel');
  comprobar('raquel',id,'Hija','raquel/'+id);
  assert.equal(g.relaciones(id).filter(r=>r.tipo==='padre').map(r=>r.id).join(','),'raquel,diego');
}
comprobar('diego','anaMari','Madre','diego/anaMari');
comprobar('diego','piedadM','Abuela paterna','diego/hermanoE/piedadM');
comprobar('anaMari','diego','Hijo','anaMari/diego');
comprobar('anaHija','daniel','Tío','anaHija/diego/daniel');
comprobar('daniel','anaHija','Sobrina','daniel/diego/anaHija');
comprobar('diego','paco','Tío abuelo','diego/anaMari/faustina/paco');
comprobar('anaMari','alberto','Primo hermano','anaMari/faustina/paco/alberto');
const tio=comparar('diego','alberto');
assert.equal(tio.resumen,'Primo hermano de su madre y tío político por parte de padre');
assert.equal(tio.caminos.length,2);
assert.equal(tio.caminos[0].ids.join('/'),'diego/anaMari/faustina/paco/alberto');
assert.equal(tio.caminos[1].titulo,'Tío político por parte de padre');
assert.equal(tio.caminos[1].ids.join('/'),'diego/hermanoE/estela/alberto');
assert.equal(comparar('alberto','diego').caminos[1].titulo,'Sobrino político');
assert.equal(comparar('diego','navas').resumen,'Tío político por parte de madre');
comprobar('anaMari','hermanoE','Pareja','anaMari/hermanoE');
comprobar('diego','navas','Tío político por parte de madre','diego/anaMari/marilola/navas');
comprobar('diego','ventura','Conexión por pareja','diego/anaMari/faustina/marina/ventura');
comprobar('lali','felix','Tío','lali/felix');
comprobar('lali','juanFelix','Parentesco indirecto','lali/felix/juanFelix');
comprobar('isabel','pedroCris','Sobrino','isabel/cristinaIsa/pedroCris');
comprobar('silviaHija','pedroCris','Primo hermano','silviaHija/isabel/cristinaIsa/pedroCris');
comprobar('javier','daniIsa','Nieto','javier/isabel/daniIsa');
comprobar('isabel','luisaSosa','Abuela paterna','isabel/javier/luisaSosa');
comprobar('joseLeonP','silviaHija','Bisnieta','joseLeonP/javier/isabel/silviaHija');
comprobar('pedroCris','luisaSosa','Bisabuela','pedroCris/cristinaIsa/javier/luisaSosa');
comprobar('joseLeonP','luisaSosa','Tienen un hijo en común','joseLeonP/javier/luisaSosa');
comprobar('javier','chari','Esposa','javier/chari');
comprobar('chari','javier','Esposo','chari/javier');
for(const id of ['cristinaIsa','isabel','silviaIsa']){
  comprobar('javier',id,'Hija','javier/'+id);
  comprobar(id,'chari','Madre',id+'/chari');
}
comprobar('daniIsa','chari','Abuela materna','daniIsa/isabel/chari');
for(const origen of ['faustina','anaMari','diego','daniel','juanS'])for(const destino of g.miembros('yarena')){
  for(const [x,y] of [[origen,destino],[destino,origen]]){
    const resultado=comparar(x,y);
    assert.equal(resultado.caminos.length,0);
    assert.equal(resultado.resumen,'Parentesco en estudio');
    assert.equal(resultado.pista.fuente,'ramaFaustina');
    assert.equal(resultado.pista.referencia,'faustina');
    assert.ok(!g.relaciones(x).some(r=>r.id===y));
  }
}
comprobar('joseLL','pedroLL','Hermano','joseLL/pedroLL');
for(const a of ['pedroLL','joseLL'])for(const b of ['juan','magdalena','javier','joseLeonP']){
  assert.equal(comparar(a,b).caminos.length,0);
}
assert.equal(comparar('isabel','isabel').caminos.length,0);
assert.equal(comparar('desconocido','isabel').caminos.length,0);

// Las comparaciones no deben alterar los caminos de ascendencia compartidos.
const ids=Object.keys(a.personas);
const relaciones=new Map(ids.map(id=>[id,new Map(g.relaciones(id).map(r=>[r.id,r]))]));
const muestra=JSON.stringify(comparar('diego','piedad'));
for(const origen of ids)for(const destino of ids) {
  const {resumen,caminos}=comparar(origen,destino);
  assert.ok(resumen);
  for(const {titulo,ids,pasos} of caminos) {
    assert.ok(titulo);
    assert.equal(ids[0],origen);
    assert.equal(ids[ids.length-1],destino);
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(pasos.length,ids.length-1);
    pasos.forEach(({rol,fuente},i)=>{
      const vinculo=relaciones.get(ids[i]).get(ids[i+1]);
      assert.ok(vinculo&&a.fuentes[fuente]);
      assert.ok(!['abuelo','nieto'].includes(vinculo.tipo));
      assert.equal(rol,vinculo.rol);
      assert.equal(fuente,vinculo.fuente);
    });
  }
}
assert.equal(JSON.stringify(comparar('diego','piedad')),muestra);
console.log('OK · '+ids.length**2+' comparaciones de parentesco');
