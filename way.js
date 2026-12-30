/* The corner of the front page, on every inside page longer than four screens (Site Idea 289, picture B, approved 22 Dec 2026): a button back to the top, and a pill that names the part being read, shows how far the page is, and lists the
   page's own headings. The front page has its own; this file is for the others. Nothing is stored and nothing is sent. */
(function(){
  var D=document, root=D.documentElement, days=!!D.querySelector('main .rel time[datetime]'), deep=false, es=root.lang==='es', foot=D.querySelector('footer'), box, pill, lab, fill, list, up, H=[], cur=0, openY=0, went=null, C=56.549;
  if(D.getElementById('corner')) return;
  function seen(e){ return e.getClientRects().length>0; }
  function words(h){ var c=h.cloneNode(true); [].forEach.call(c.querySelectorAll('small,.sr-only,.lsec-n,button,svg,[hidden]'),function(x){ x.parentNode.removeChild(x); }); return (c.textContent||'').replace(/\s+/g,' ').trim(); }
  /* (30 Dec 2026) the button's short names: a heading too long for it is called by a word or two of its own, as on the front page; the list shows the heading itself. A heading without a name here is shown whole. */
  var NAMES=es?{"En qué se va el dinero, y más":"El dinero","Cómo funciona una entrega":"Cómo funciona","Cómo funciona una entrega al Valle":"Cómo funciona","Próximas camadas":"Lo que viene","Conozca a los padres":"Los padres","Conozca a los conejos":"Los conejos","¿Por qué cuestan lo que cuestan?":"Lo que cuestan","¿Hay depósito? ¿Y qué pasa con él?":"El depósito","¿Hace entregas a domicilio?":"Entregas","¿Cuándo me puedo llevar uno a casa?":"Cuándo va a casa","¿Un conejo es para mí?":"¿Es para mí?","¿Quiere regalar uno?":"Para regalar","¿Qué tan grande se va a poner?":"¿Qué tan grande?","¿Tiene alergia, o no está seguro?":"Alergias","Tengo gatos o perros. ¿Se lleva bien un conejo con ellos?":"Gatos o perros","¿Me puedo llevar solo uno?":"¿Solo uno?","¿Me puedo llevar dos?":"¿Dos?","¿Empieza un proyecto de conejos de 4-H?":"Proyecto 4-H","Ya tengo un conejo. ¿Puede conocer a los suyos?":"Ya tengo uno","Todas las camadas":"Las camadas","Camadas en las que ninguno sobrevivió":"Ninguno vivió","Todos los conejos de estas camadas":"Los conejos","¿Qué debo tener listo antes de que llegue a casa?":"Qué tener listo","¿Adentro o afuera?":"Adentro o afuera","¿Usará una caja de arena?":"Caja de arena","¿Cuánto hay que cepillarlos?":"El cepillado","¿Sus conejos están vacunados?":"Vacunas","¿Y si algo sale mal después de llevármelo?":"Si algo sale mal","¿A qué veterinario lo llevo?":"Qué veterinario","¿Me puede cuidar a mi conejo mientras viajo?":"Mientras viajo","Comprar un conejo":"La compra","Registro de disponibilidad":"El registro","¿Dónde viven los conejos aquí?":"Dónde viven","¿Vienen con pedigrí?":"Pedigrí","¿Qué tan actual es lo que estoy viendo?":"¿Qué tan actual?","Empiece por lo que le importa":"Lo que importa","En venta y próximas camadas":"En venta"}:{"Where the money goes, and more":"Where money goes","How a delivery works":"How it works","How a Valley delivery works":"How it works","How does this work?":"How it works","Why do they cost what they cost?":"What they cost","Is there a deposit, and what happens to it?":"The deposit","When can I take one home?":"Going home","Is a rabbit right for me?":"Right for me?","Giving one as a gift?":"As a gift?","How big will it get?":"How big?","Allergic, or not sure?":"Allergies","I have cats or dogs. Can a rabbit work?":"Cats or dogs","Can I take just one?":"Just one?","Starting a 4-H rabbit project?":"4-H project","I already have a rabbit. Can mine meet yours?":"Can they meet?","Litters where none lived":"Where none lived","Every rabbit from these litters":"Every rabbit","What should I have ready before it comes home?":"What to have","Indoors or outdoors?":"Indoors or out?","Will it use a litter box?":"Litter box","How much grooming do they need?":"Grooming","How long do they live?":"How long they live","Are your rabbits vaccinated?":"Vaccines","What if something goes wrong after pickup?":"After pickup","Which vet should I use?":"Which vet?","Can you look after my rabbit while I'm away?":"While I'm away","Where do the rabbits live here?":"Where they live","Do they come with a pedigree?":"Pedigrees","How current is what I'm seeing?":"How current?","Start with what matters to you":"What matters","For sale and upcoming litters":"For sale"};
  var LIKE=es?[["^Próximamente: ","Lo que viene"],["^Lo que preguntan sobre ","Lo que preguntan"],["^Semana del (\\d+) de (.{3}).*$","Semana del $1 $2"],["^(\\d+) de (.{3})\\S* de (20\\d\\d)$","$1 $2 $3"],["^(\\S+) de (20\\d\\d)$","$1 $2"]]:[["^\\d+ litters? coming soon$","Coming soon"],["^People ask about ","People ask"],["^Week of (\\w{3})\\w* (\\d+)$","Week of $1 $2"],["^(\\d+) (\\w{3})\\w* (20\\d\\d)$","$1 $2 $3"]];
  function name(h){ var t=words(h), k=t.replace(/\u2019/g,"'"); if(NAMES.hasOwnProperty(k)) return NAMES[k]; for(var i=0;i<LIKE.length;i++){ var r=new RegExp(LIKE[i][0]); if(r.test(k)) return r.source.slice(-1)==='$'?k.replace(r,LIKE[i][1]):LIKE[i][1]; } return t; }
  function heads(){
    if(days){ var had={}; return [].filter.call(D.querySelectorAll('main .rel time[datetime]'),function(x){ var d=x.getAttribute('datetime'); if(had[d]||!seen(x)) return false; had[d]=1; return true; }); }   /* Site changes: one row a day, its newest release */
    var all=[].filter.call(D.querySelectorAll('main h2,main h3'),function(h){ return seen(h)&&words(h); }), big=all.filter(function(h){ return h.tagName==='H2'; });
    deep=big.length<5&&all.length-big.length>4; return deep?all:big; }   /* few large headings over many small ones (the months on Litters, the questions on Rabbit care): both are listed */
  function cards(h){ var s=h&&h.closest('section'); return !!s&&!!s.querySelector('a[href*="~reserve"],a[href*="~buy"]'); }   /* the rabbits for sale have buttons of their own: only the ring stands there, as on the front page */
  function long(){ return root.scrollHeight>=innerHeight*4; }
  var CSS='.way{position:fixed;z-index:40;right:max(12px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));display:none;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none;font-family:inherit}.way.on{display:flex}'+
   '.way-pill,.way-up,.way-sheet{pointer-events:auto;color:var(--ink);background:var(--paper);border:1px solid var(--line);box-shadow:0 0 0 .5px rgba(36,31,29,.12),0 2px 6px rgba(36,31,29,.14),0 1px 2px rgba(36,31,29,.1)}'+
   '.way-pill{position:relative;display:inline-flex;flex-direction:row-reverse;align-items:center;gap:0;height:44px;margin:0 -4px 0 0;padding:0 5px;border-radius:22px;font:inherit;font-size:.9375rem;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
   '.way-ring{width:32px;height:32px;flex:none}.way-ring circle{fill:none;stroke-width:2;stroke:var(--line)}.way-ring .wf{stroke:var(--brick);stroke-linecap:round}'+
   '.way-label{position:relative;flex:none;align-self:stretch;width:0;overflow:hidden}.way-label span{position:absolute;left:0;top:0;bottom:0;display:block;box-sizing:border-box;width:max-content;max-width:min(216px,calc(62vw - 44px));padding:0 7px 0 12px;overflow:hidden;text-overflow:ellipsis;line-height:42px;opacity:0}'+
   '.way-pill::after{content:"";position:absolute;right:14px;top:50%;width:14px;height:10px;margin:-5px 0 0;background:linear-gradient(currentColor,currentColor) 0 0/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 0 50%/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 0 100%/14px 2px no-repeat}.way-pill[aria-expanded="true"]::after{right:17px;width:8px;height:8px;margin:-6px 0 0;background:none;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg)}'+
   '.way-up{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:44px;min-width:44px;margin-right:-4px;padding:0 13px;border-radius:22px;font-size:.875rem;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;opacity:var(--g,0);visibility:hidden;transform:translateY(calc((1 - var(--g,0))*54px)) scale(calc(.55 + .45*var(--g,0)));transform-origin:calc(100% - 22px) 50%;-webkit-tap-highlight-color:transparent}'+
   '.way.grown .way-up{visibility:visible}.way.open .way-up{opacity:0;visibility:hidden}.way-up svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.way-up span{display:none}'+
   '.way-sheet{position:absolute;right:0;bottom:54px;width:min(300px,calc(100vw - 24px));border-radius:22px;opacity:0;visibility:hidden;transform:scale(.2);transform-origin:calc(100% - 18px) calc(100% + 32px);transition:transform .18s cubic-bezier(.3,0,.8,.15),opacity .1s linear .08s,visibility 0s linear .18s;box-shadow:0 0 0 .5px rgba(36,31,29,.1),0 8px 22px rgba(36,31,29,.15),0 1px 3px rgba(36,31,29,.1)}'+
   '.way.open .way-sheet{opacity:1;visibility:inherit;transform:none;transition:transform .26s cubic-bezier(.2,0,0,1),opacity .1s,visibility 0s}.way-list{display:flex;flex-direction:column;padding:6px;margin:0;max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);overflow:auto;overscroll-behavior:contain}'+
   '.way-list a{display:flex;align-items:center;min-height:44px;padding:4px 14px;border-radius:16px;color:var(--ink);text-decoration:none;font-size:1rem;font-weight:500;line-height:1.3;-webkit-tap-highlight-color:transparent}.way-list a.sub{padding-left:28px;font-weight:400;color:var(--ink-soft)}.way-list a[aria-current]{background:var(--brick-tint);color:var(--brick-dk);font-weight:600}'+
   '@media(hover:hover){.way-pill:hover,.way-up:hover{border-color:var(--ink-soft)}.way-list a:hover{background:var(--brick-tint)}}@media(min-width:1000px){.way{right:24px;bottom:20px}.way-up span{display:inline}}'+
   '@media(prefers-reduced-motion:reduce){.way-sheet,.way.open .way-sheet{transform:none;transition:none}}@media(pointer:coarse){html[data-sz="smaller"] .way-pill{padding:0 7px}html[data-sz="smaller"] .way-pill::after{right:15px}html[data-sz="smaller"] .way-pill[aria-expanded="true"]::after{right:18px}}@media print{.way{display:none}}';
  (function(){ var s=D.createElement('style'); s.textContent=CSS; D.head.appendChild(s); })();   /* at once, not at the first scroll: Safari works the Litters grid out anew when a style comes, and the page grew under a finger (Codex, 30 Dec) */
  /* THE CORNER GROWS (30 Dec 2026, owner: "It still disappears ... just grow and conform to the new menu ... if somebody is swiping faster in a transition, will happen faster, so it's not a lagged transition"). One button, always on the
     screen. Its shape is the page's own position: between two parts lies a short stretch of page, and the button is as far from the one look to the other as the page is along that stretch. No clock, no swap, nothing leaves and comes
     back; a page that comes to rest halfway finishes the step. o: box, lab; parts() the parts in order {name, wide, top, line, d}; hold() the part a tapped row asked for, or -1; on(part) when the part changes; rest() at rest */
  function azGrow(o){
    var A=document.createElement('span'), B=document.createElement('span'), P=[], f=0, s=-1, gap=0, last=0, still=-9999, was=0, hand=false, loop=0, now=-1, wa=0, wb=0, w=0, g=0, tw=0, tg=0, rested=false;
    o.lab.textContent=''; o.lab.setAttribute('aria-hidden','true'); o.lab.appendChild(A); o.lab.appendChild(B);
    function pos(){ return o.pos?o.pos():(window.pageYOffset||0); }
    function calm(){ return !!window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches; }
    function lim(x){ return x<0?0:x>1?1:x; }
    function read(){ P=o.parts(); var h=o.hold?o.hold():-1; f=0; if(h>=0) f=h; else for(var i=1;i<P.length;i++) f+=lim((P[i].line+P[i].d/2-P[i].top)/P[i].d); }
    function look(){      /* the look at s: the words of the two parts it lies between, and the width and the growth they ask for */
      var n=P.length-1, i=Math.min(n,Math.max(0,Math.floor(s+.0005))), t=lim(s-i), a=P[i], b=P[Math.min(n,i+1)], x=a.wide?a.name:'', y=b.wide?b.name:'', e=t*t*(3-2*t), k=Math.round(s);
      if(A.textContent!==x || B.textContent!==y || (x && !wa) || (y && !wb)){ A.textContent=x; B.textContent=y; wa=x?A.offsetWidth:0; wb=y?B.offsetWidth:0; }
      tw=wa+(wb-wa)*e; tg=(a.wide?1:0)+((b.wide?1:0)-(a.wide?1:0))*e;
      A.style.opacity=x?(y?lim(1-2*t):lim(1-1.6*t)).toFixed(3):0; B.style.opacity=y?(x?lim(2*t-1):lim(1.6*t-.6)).toFixed(3):0;
      if(k!==now && P[k]){ now=k; o.lab.setAttribute('data-now',P[k].wide?P[k].name:''); o.on(P[k],k); }
    }
    function put(dt){      /* drawn within two or three frames, so that a jump of the page is a quick stretch and not a cut */
      var c=dt?1-Math.exp(-dt/20):1; w+=(tw-w)*c; g+=(tg-g)*c; if(Math.abs(tw-w)<.3) w=tw; if(Math.abs(tg-g)<.004) g=tg;
      o.lab.style.width=w.toFixed(1)+'px'; o.box.style.setProperty('--g',g.toFixed(3)); o.box.classList.toggle('grown',g>.02);
    }
    function tick(ms){
      loop=0; var dt=Math.max(1,Math.min(50,ms-was)), y, dy, r; was=ms; read(); y=pos(); dy=Math.abs(y-last); last=y;
      if(dy>.5){ still=ms; rested=false; gap-=(gap>0?1:-1)*Math.min(Math.abs(gap),dy/120); }
      r=!hand && ms-still>110;      /* at rest, with no finger on the page */
      if(calm()){ s=Math.round(f); gap=s-f; look(); put(0); }
      else { if(dy>.5 || !r) s=f+gap; else { var to=Math.round(Math.abs(s-f)<=.501?s:f); s+=(to-s)*(1-Math.exp(-dt/45)); if(Math.abs(to-s)<.004) s=to; gap=s-f; } look(); put(dt); }
      if(ms-still<400 || w!==tw || g!==tg || (r && s!==Math.round(s))) kick(); else if(r && !rested){ rested=true; if(o.rest) o.rest(); }
    }
    function kick(){ if(!loop) loop=requestAnimationFrame(tick); }
    [['touchstart',true],['touchend',false],['touchcancel',false]].forEach(function(e){ window.addEventListener(e[0],function(ev){ hand=e[1] || !!(ev.touches && ev.touches.length); kick(); },{passive:true,capture:true}); });
    ['scroll','resize','load','hashchange'].forEach(function(e){ window.addEventListener(e,kick,{passive:true}); });
    function anew(){ wa=wb=0; A.textContent=B.textContent=''; read(); look(); put(0); kick(); }
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(anew);
    if(window.MutationObserver) new MutationObserver(anew).observe(document.documentElement,{attributes:true,attributeFilter:['data-sz']});
    last=pos(); read(); s=Math.round(f); gap=s-f; look(); put(0); kick();
    return {again:kick, anew:anew};
  }
  function build(){
    box=D.createElement('div'); box.className='way'; box.id='way';
    box.innerHTML='<a class="way-up" href="#"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span aria-hidden="true"></span></a><button class="way-pill" type="button" aria-expanded="false" aria-controls="waySheet"><svg class="way-ring" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><circle class="wf" cx="12" cy="12" r="9" transform="rotate(-90 12 12)"/></svg><span class="way-label"></span></button><nav class="way-sheet" id="waySheet"><div class="way-list"></div></nav>';
    up=box.children[0]; pill=box.children[1]; list=box.querySelector('.way-list'); lab=box.querySelector('.way-label'); fill=box.querySelector('.wf'); var top=es?'Volver arriba':'Back to top', on=es?'En esta página':'On this page';
    up.setAttribute('aria-label',top); up.lastChild.textContent=top; list.parentNode.setAttribute('aria-label',on); D.body.appendChild(box);
    up.addEventListener('click',function(e){ e.preventDefault(); shut(); window.scrollTo({top:0,behavior:calm()}); var h=D.querySelector('main h1,h1'); if(h){ h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); } });
    pill.addEventListener('click',function(){ if(open()) shut(); else { rows(); box.classList.add('open'); pill.setAttribute('aria-expanded','true'); openY=scrollY; stirred=false; } });
    list.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a'); if(!a) return; e.preventDefault(); shut(); var h=H[+a.getAttribute('data-n')]; if(h){ go(h); grow.again(); } else { went=null; window.scrollTo({top:0,behavior:calm()}); var h1=D.querySelector('main h1,h1'); if(h1){ h1.setAttribute('tabindex','-1'); h1.focus({preventScroll:true}); } } });
    D.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open()){ shut(); pill.focus(); } });
    D.addEventListener('pointerdown',function(e){ if(open()&&!box.contains(e.target)) shut(); },true);
    D.addEventListener('focusin',function(e){ var t=e.target; if(!t||t===D.body||box.contains(t)||!t.getBoundingClientRect) return; try{ if(!t.matches(':focus-visible')) return; }catch(x){ return; } requestAnimationFrame(function(){ var r=t.getBoundingClientRect(); if([pill,up].some(function(c){ var b=c.getBoundingClientRect(); return getComputedStyle(c).visibility!=='hidden'&&b.width&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top; })&&r.height<innerHeight-180) t.scrollIntoView({block:'center',inline:'nearest'}); }); });
  }
  function calm(){ return window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'; }
  function at(h){ return days?(h.closest('.rel')||h):h; }
  function go(h){ went=h; h=at(h); var y=h.getBoundingClientRect().top+scrollY-16; window.scrollTo({top:y,behavior:calm()}); h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); }
  function open(){ return !!box&&box.classList.contains('open'); }
  function shut(){ if(!open()) return; box.classList.remove('open'); pill.setAttribute('aria-expanded','false'); }
  var TOP=es?'El principio de la página':'Top of the page';      /* the first row on every page, so that a page with one heading has a list too */
  function rows(){ list.innerHTML=''; var t0=D.createElement('a'); t0.href='#'; t0.setAttribute('data-n','-1'); t0.textContent=TOP; if(cur<0) t0.setAttribute('aria-current','location'); list.appendChild(t0); H.forEach(function(h,i){ var a=D.createElement('a'); a.href='#'+(h.id||''); a.setAttribute('data-n',i); a.textContent=words(h); if(deep&&h.tagName==='H3'&&H[0].tagName==='H2') a.className='sub'; if(i===cur) a.setAttribute('aria-current','location'); list.appendChild(a); }); }
  /* the headings are looked for anew only when the page has changed its height or a second has passed: this runs with every frame of a moving page */
  var tall=0, looked=0, grow=null, stirred=false;
  ['wheel','touchmove','keydown'].forEach(function(e){ addEventListener(e,function(ev){ if(open()&&!list.parentNode.contains(ev.target)) stirred=true; },{passive:true,capture:true}); });   /* an open list shuts when the reader moves the page, not when a glide that was under way runs out */
  function fresh(){ var n=Date.now(), h=root.scrollHeight; if(h===tall&&n-looked<1000&&H.length) return; tall=h; looked=n; H=heads(); H.forEach(function(x){ x.__way=name(x); x.__plain=cards(x); }); }
  /* the parts of the page in their order: first the round button alone, then every heading by its name (over rabbits for sale the round button again). A heading that stands in the upper half of the first screen is named as soon as the
     page has moved a little; of several there only the last can be the part being read */
  function parts(){
    fresh(); var h=innerHeight, y=scrollY, line=Math.min(h*.5,420), out=[{name:'',wide:false,top:0,line:0,d:1}], T, first=0;
    T=H.map(function(x){ return at(x).getBoundingClientRect().top; }); T.forEach(function(t,i){ if(t+y<=line+130) first=i; });
    H.forEach(function(x,i){ if(i<first) return; var d=Math.max(16,Math.min(i===first?140:110,i>first?T[i]-T[i-1]:140,i<H.length-1?T[i+1]-T[i]:140)); out.push({h:i,name:x.__way,wide:!x.__plain,top:i===first?Math.max(T[i],line+d/2+60-y):T[i],line:line,d:d}); });
    if(foot&&H.length) out.push({h:H.length-1,name:'',wide:false,top:foot.getBoundingClientRect().top,line:h-60,d:120});      /* the end of the page is no part of the last heading: the round button alone */
    return out; }
  function paint(){
    if(!box&&!long()) return;      /* once there it stays: the height of the window changes with the bar of Safari */
    if(!box){ build(); box.classList.add('on'); grow=azGrow({box:box,lab:lab,parts:parts,pos:function(){ return scrollY; },
      hold:function(){ if(!went) return -1; var i=H.indexOf(went), P=parts(), k; for(k=1;k<P.length;k++) if(P[k].h===i) return k; return -1; },
      on:function(p){ cur=p.h===undefined?-1:p.h; if(open()) rows(); pill.setAttribute('aria-label',(es?'En esta página: ':'On this page: ')+(H[cur]?H[cur].__way:TOP)); }}); }
    box.classList.add('on'); var y=scrollY, span=root.scrollHeight-innerHeight; if(open()){ if(!stirred) openY=y; else if(Math.abs(y-openY)>60) shut(); }
    fill.setAttribute('stroke-dasharray',((span>0?Math.min(1,Math.max(0,y/span)):0)*C).toFixed(2)+' '+C);
  }
  ['wheel','touchmove','keydown','pointerdown'].forEach(function(e){ addEventListener(e,function(ev){ if(e!=='pointerdown'||!list||!list.contains(ev.target)) went=null; },{passive:true,capture:true}); });   /* a heading picked from the list is the one named until the reader moves the page; short parts and the last ones too */
  var due=0; function soon(){ if(!due) due=requestAnimationFrame(function(){ due=0; paint(); }); }
  addEventListener('scroll',soon,{passive:true}); addEventListener('resize',soon); addEventListener('hashchange',function(){ setTimeout(soon,60); }); addEventListener('load',soon); soon();
})();
