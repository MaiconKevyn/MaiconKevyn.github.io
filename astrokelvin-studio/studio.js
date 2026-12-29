const $ = s => document.querySelector(s);
const english = {
  gallery:'Simulations', model:'Physics', credits:'Credits', eyebrow:'Astrophysics lab',
  intro:'A Codex plugin that turns physical models and astronomical data into animations.',
  watch:'Watch simulation',how:'How it works',limit:'What the model leaves out',file:'Open MP4',
  proof:'What do the data confirm?',
  stats:'We compared predicted brightness with the final stretch of each supernova light curve. Our baseline simply repeats the last magnitude available at calibration.',
  result:'12 out of 24 scenarios',
  compare:'The model achieved a lower mean absolute error in half the scenarios. The baseline did better for both events shown here. This test evaluates brightness alone. It cannot verify the detailed shape of the explosion.',
  access:'This public preview includes five films. The 11-skill plugin and the bundled datasets remain private.',
  original:'Simulations by Kevyn em Kelvin. The institutions credited here supplied data and do not endorse this project.',
  textures:'Earth clouds, Saturn and its rings adapted from',
  changes:'. We changed projection, lighting, colour, opacity and motion.',
  sources:'Sources and licences by scene', back:'Back to top ↑'
};
const scenes = [
  {id:'kerr',seconds:5,
   pt:['Disco de acreção','Por que vemos o outro lado do disco?','Kerr · spin 0,62',
    'A gravidade desvia os raios de luz. Parte da luz que sai do lado mais distante do disco chega à câmera por cima e por baixo da sombra. Observe como esses arcos mudam quando a câmera sobe.',
    'O modelo usa um único buraco negro, turbulência magnetohidrodinâmica local e uma estrutura global prescrita. As cores são ilustrativas.'],
   en:['Accretion disk','Why can we see the far side of the disk?','Kerr · spin 0.62',
    'Gravity bends light. Some rays from the far side of the disk reach the camera above and below the shadow. Watch the arcs change as the camera rises.',
    'The model uses one black hole, local magnetohydrodynamic turbulence and a prescribed global disk structure. The colours are illustrative.']},
  {id:'merger',seconds:15,
   pt:['Encontro de galáxias','O que estica os braços das galáxias?','Galaxy Merger V8 · razão de massas 0,86',
    'Em uma passagem próxima, as estrelas de cada galáxia sentem atrações diferentes conforme a distância à outra. As forças de maré alongam os discos e formam caudas. A poeira também muda a luz que chega à câmera.',
    'A dinâmica usa unidades adimensionais. As luminosidades e cores são ilustrativas. A cena representa um par hipotético.'],
   en:['Galaxy encounter','What stretches the spiral arms?','Galaxy Merger V8 · mass ratio 0.86',
    'During a close pass, stars in each galaxy feel a different pull depending on their distance from the other galaxy. Tidal forces stretch the disks into long tails. Dust also changes the light reaching the camera.',
    'Dynamics use dimensionless units. Colours and luminosities are illustrative. The pair is hypothetical.']},
  {id:'sn',seconds:6,
   pt:['Supernovas Ia e II-P','Duas explosões, dois relógios','SN 2011fe · Ia  /  SN 1999em · II-P',
    'À esquerda, o modelo termonuclear avança até o dia 90. À direita, o modelo de colapso do núcleo chega ao dia 165. A sequência acelera o tempo e mostra como o material ejetado se expande.',
    'Um modelo de uma zona estima a evolução global. Os filamentos são ilustrativos. As câmeras usam escalas diferentes, então o tamanho na tela não compara os raios físicos.'],
   en:['Ia and II-P supernovae','Two explosions, two clocks','SN 2011fe · Ia  /  SN 1999em · II-P',
    'On the left, the thermonuclear model runs to day 90. On the right, the core-collapse model reaches day 165. Time speeds up as the ejected material expands.',
    'A one-zone model estimates global evolution. Filaments are illustrative. The cameras use different scales, so the apparent sizes cannot be used to compare physical radii.']},
  {id:'earth',seconds:8,
   pt:['Terra','Como a atmosfera desenha o limbo?','Terra V2 · 5,8 horas simuladas',
    'Na borda do planeta, a luz atravessa um caminho maior na atmosfera. A cena combina espalhamento, camadas de nuvens e reflexos do oceano com a geometria solar de 1º de junho de 2017.',
    'Os ventos são prescritos. Os mapas reúnem observações de épocas distintas. A cena não reconstrói a meteorologia desse dia.'],
   en:['Earth','What lights up Earth’s limb?','Earth V2 · 5.8 simulated hours',
    'At the edge of the planet, light travels farther through the atmosphere. The scene combines scattering, layered clouds and ocean reflections with solar geometry for 1 June 2017.',
    'Winds are prescribed. The maps combine observations from different dates, so this is not a reconstruction of the weather that day.']},
  {id:'rings',seconds:8,
   pt:['Anéis de Saturno','Por que um trecho dos anéis escurece?','Saturno · 2,7 horas simuladas',
    'A luz solar deixa de alcançar uma parte dos anéis quando o planeta se coloca no caminho. Observe também as faixas de sombra que os próprios anéis projetam sobre Saturno.',
    'O modelo aproxima a profundidade óptica por faixa. Não acompanha as partículas individuais nem os anéis mais difusos.'],
   en:['Saturn’s rings','Why does part of the ring system go dark?','Saturn · 2.7 simulated hours',
    'Part of the ring system falls into shadow where Saturn blocks the sunlight. Look for the narrow shadows the rings themselves cast onto the planet.',
    'The model approximates optical depth by band. It omits individual particles and the faintest rings.']}
];
const url = new URL(location.href);
const preferred = url.searchParams.get('lang');
let lang = ['pt','en'].includes(preferred) ? preferred : navigator.language.startsWith('pt') ? 'pt' : 'en';
let index = Math.max(0, scenes.findIndex(s => s.id === url.searchParams.get('scene')));
const labels = [...document.querySelectorAll('[data-t]')].map(el => [el, el.textContent]);
const player = $('#hero'), film = $('#film'), dialog = $('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !reduced.matches, visible = true;
const buttons = scenes.map(({id,seconds}, i) => {
  const b = document.createElement('button');
  b.className = 'film';
  b.innerHTML = '<span class="pic"><img alt="" src="media/'+id+'.jpg"><small>0:'+String(seconds).padStart(2,'0')+'</small></span><b></b>';
  b.onclick = () => select(i);
  $('.strip').append(b);
  return b;
});
function toggleLabel(){
  const paused = player.paused;
  $('#toggle use').setAttribute('href',paused ? '#play':'#pause');
  $('#toggle').setAttribute('aria-label',lang==='pt' ? (paused?'Reproduzir prévia':'Pausar prévia') : (paused?'Play preview':'Pause preview'));
}
function show(){
  const scene = scenes[index], info = scene[lang];
  document.documentElement.lang = lang==='pt'?'pt-BR':'en';
  labels.forEach(([el,pt]) => el.textContent = lang==='pt'? pt : english[el.dataset.t]);
  ['pt','en'].forEach(id=>$('#'+id).setAttribute('aria-pressed', lang===id));
  buttons.forEach((b,i)=>{
    b.querySelector('b').textContent = scenes[i][lang][0];
    b.setAttribute('aria-pressed',i===index);
  });
  $('.hero').dataset.scene = scene.id;
  ['caption','question','metric','explain','limits'].forEach((id,i)=>$('#'+id).textContent=info[i]);
  $('#clipNo').textContent = '0'+(index+1)+' / 05';
  $('#direct').href = 'media/'+scene.id+'.mp4';
  $('#prev').setAttribute('aria-label',lang==='pt'?'Cena anterior':'Previous scene');
  $('#next').setAttribute('aria-label',lang==='pt'?'Próxima cena':'Next scene');
  $('#exit').setAttribute('aria-label',lang==='pt'?'Fechar':'Close');
  toggleLabel();
}
function updateURL(){
  url.searchParams.set('lang',lang);
  url.searchParams.set('scene',scenes[index].id);
  url.hash = location.hash;
  history.replaceState(null,'',url);
}
function preview(){
  if(playing && visible && !document.hidden && !dialog.open) player.play().catch(toggleLabel);
  else player.pause();
}
function select(i,initial=false){
  index=(i+scenes.length)%scenes.length;
  const id=scenes[index].id;
  if(player.getAttribute('src')!=='media/'+id+'.mp4'){
    player.poster='media/'+id+'.jpg';
    player.src='media/'+id+'.mp4';
    player.load();
  }
  show();
  const strip=$('.strip'), b=buttons[index];
  strip.scrollLeft=b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2;
  if(!initial) updateURL();
  preview();
}
$('#next').onclick = ()=>select(index+1);
$('#prev').onclick = ()=>select(index-1);
for(const id of ['pt','en']) $('#'+id).onclick=()=>{lang=id;show();updateURL()};
$('#toggle').onclick=()=>{playing=player.paused;preview()};
player.onpause=player.onplay=toggleLabel;
player.ontimeupdate=()=>$('#progress').style.transform='scaleX('+(player.currentTime/player.duration||0)+')';
document.addEventListener('visibilitychange',preview);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;preview()}).observe(player);
reduced.addEventListener('change',()=>{playing=!reduced.matches;preview()});
$('#watch').onclick=()=>{
  const info=scenes[index][lang];
  player.pause();
  $('#modalTitle').textContent=info[0]+' · '+info[2];
  $('#desc').textContent=info[3]+' '+info[4];
  film.poster=player.poster;
  film.src=player.src;
  dialog.showModal();
  film.play().catch(()=>{});
};
$('#exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{film.pause();film.removeAttribute('src');film.load();preview()};
for(let i=0;i<24;i++) $('.scale').append(document.createElement('i'));
const sky=$('canvas'), ctx=sky.getContext('2d');
sky.width=1800;sky.height=1050;
let seed=91;
function random(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<960;i++){
  const r=random()**6;
  ctx.fillStyle='rgba(212,210,255,'+(.08+r*.6)+')';
  ctx.beginPath();ctx.arc(random()*1800,random()*1050,.42+r*1.05,0,Math.PI*2);ctx.fill();
}
select(index,true);
