/* THE PHOTO ON THE PAGE OF A RABBIT OR A PARENT: a finger to the next one, and a larger view (30 Dec 2026).
   The small photos under it stay the one control: a swipe, the arrows and the arrow keys press them, and now.js shows the photo, its date and its number. The photo's own box becomes the larger view, so a clip goes on
   playing. The cross, the corners, Escape and the phone's Back close it, and the page behind stands where it stood. The same look as the larger view of a listing on the front page. */
(function(){
  var D=document, W=window, H=D.documentElement, ES=H.lang==='es', T=function(a,b){ return ES?b:a; }, main=D.querySelector('main'), box=main&&main.querySelector('.ow-l'), fig=box&&box.querySelector('figure.photo'), b=box&&box.querySelector('.ow-big');
  if(!fig||!b) return;
  var card=box.querySelector('.ow-card'), line=box.querySelector('.clip-line'), calm=matchMedia('(prefers-reduced-motion: reduce)'), flat=matchMedia('(orientation:landscape) and (max-height:540px)'), name=(D.getElementById('content')||{}).textContent||'';
  function list(){ return [].slice.call(main.querySelectorAll('.thumbs .thumb')); }
  function at(l){ for(var i=0;i<l.length;i++) if(l[i].classList.contains('on')) return i; return 0; }
  function go(d){ var l=list(), i=at(l)+d; if(i<0||i>=l.length) return false; l[i].click();
    if(!calm.matches&&fig.animate) fig.animate([{transform:'translate3d('+(d*28)+'px,0,0)',opacity:.55},{transform:'none',opacity:1}],{duration:190,easing:'cubic-bezier(.2,.7,.3,1)'});
    sync(); return true; }

  /* a finger across the photo; up and down stays the page's, two fingers stay the browser's, and a clip keeps its own controls */
  var sx=0, sy=0, ax=0, dx=0, on=false, pic=null;
  function rest(p,soft){ if(!p) return; p.style.transition=soft?'transform .18s ease':''; p.style.transform=''; if(soft) setTimeout(function(){ p.style.transition=''; },200); }
  fig.addEventListener('touchstart',function(e){ on=false; rest(pic); pic=null; var v=W.visualViewport, f=e.touches[0], c; if(e.touches.length!==1||v&&v.scale>1.02||list().length<2) return;
    c=fig.querySelector('video'); if(c&&f.clientY>c.getBoundingClientRect().bottom-76) return; on=true; ax=0; dx=0; sx=f.clientX; sy=f.clientY; },{passive:true});
  fig.addEventListener('touchmove',function(e){ if(!on) return; if(e.touches.length!==1){ on=false; rest(pic); pic=null; return; } var x=e.touches[0].clientX-sx, y=e.touches[0].clientY-sy, l, i;
    if(!ax){ if(Math.abs(x)<8&&Math.abs(y)<8) return; ax=Math.abs(x)>1.2*Math.abs(y)?1:2; if(ax===1) pic=fig.querySelector('img,video'); } if(ax!==1) return;
    dx=x; l=list(); i=at(l); if(pic) pic.style.transform='translate3d('+(x*((x>0?i===0:i===l.length-1)?.14:.6)).toFixed(1)+'px,0,0)'; },{passive:true});
  function up(){ if(!on) return; on=false; var p=pic; pic=null; if(ax===1&&Math.abs(dx)>40&&go(dx<0?1:-1)) rest(p); else rest(p,true); }
  fig.addEventListener('touchend',up,{passive:true}); fig.addEventListener('touchcancel',function(){ dx=0; up(); },{passive:true});

  /* the larger view */
  var big=false, hold=null, back=null, still=[], head=D.createElement('div'), nav=D.createElement('div'), glow=D.createElement('i');
  var IC=function(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'; };
  head.className='ow-bh'; head.innerHTML='<span></span><button type="button" aria-label="'+T('Close the photo','Cerrar la foto')+'">'+IC('M6 6l12 12M18 6L6 18')+'</button>'; head.firstChild.textContent=name;
  nav.className='ow-bn'; nav.setAttribute('role','group'); nav.setAttribute('aria-label',T('Photos','Fotos'));
  nav.innerHTML='<button type="button" aria-label="'+T('Previous photo','Foto anterior')+'">'+IC('M15 18l-6-6 6-6')+'</button><span></span><button type="button" aria-label="'+T('Next photo','Foto siguiente')+'">'+IC('M9 18l6-6-6-6')+'</button>';
  glow.className='ow-ba'; glow.setAttribute('aria-hidden','true');
  function wide(){ [].forEach.call(fig.querySelectorAll('source,img'),function(x){ if(!x.sizes&&!x.srcset) return; if(big){ if(!x.hasAttribute('data-sz')) x.setAttribute('data-sz',x.sizes); x.sizes='(min-width:720px) min(100vw,133vh), 100vw'; } else if(x.hasAttribute('data-sz')){ x.sizes=x.getAttribute('data-sz'); x.removeAttribute('data-sz'); } }); }
  function sync(){ if(!big) return; var l=list(), i=at(l), m=l[i]&&l[i].querySelector('img'), p=fig.querySelector('img'), u=(m&&(m.currentSrc||m.src))||(p&&(p.currentSrc||p.src))||''; nav.hidden=l.length<2; nav.children[0].disabled=i===0; nav.children[2].disabled=i>=l.length-1; nav.children[1].textContent=(i+1)+T(' of ',' de ')+l.length;
    if(u) glow.style.backgroundImage='url("'+u.replace(/["\\\n\r]/g,'')+'")'; wide(); }
  function quiet(q){ box.classList.toggle('quiet',!!q&&big&&flat.matches); }
  function open(){ if(big) return; big=true; back=D.activeElement; hold=D.createElement('div'); hold.className=box.className; hold.style.height=box.offsetHeight+'px'; hold.style.visibility='hidden'; box.parentNode.insertBefore(hold,box);
    box.insertBefore(glow,box.firstChild); box.insertBefore(head,card); if(line) card.insertBefore(nav,line); else card.appendChild(nav); box.classList.add('big'); H.classList.add('ow-on');
    box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label',T('Photos of ','Fotos de ')+name);
    for(var e=box;e&&e!==D.body;e=e.parentNode) [].forEach.call(e.parentNode.children,function(s){ if(s!==e&&!s.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(s.tagName)){ s.inert=true; still.push(s); } });
    b.setAttribute('aria-pressed','true'); b.setAttribute('aria-label',T('Back to the page','Volver a la página')); b.title=b.getAttribute('aria-label'); b.querySelector('path').setAttribute('d','M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5');
    try{ history.pushState({owBig:1},''); }catch(x){} sync(); head.lastChild.focus({preventScroll:true}); }
  function done(){ if(!big) return; big=false; quiet(false); wide(); still.forEach(function(s){ s.inert=false; }); still=[]; box.classList.remove('big'); H.classList.remove('ow-on'); ['role','aria-modal','aria-label'].forEach(function(a){ box.removeAttribute(a); });
    [head,nav,glow,hold].forEach(function(x){ x.remove(); }); b.setAttribute('aria-pressed','false'); b.setAttribute('aria-label',T('Enlarge the photo','Agrandar la foto')); b.title=b.getAttribute('aria-label'); b.querySelector('path').setAttribute('d','M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
    (back&&back!==D.body&&back.isConnected?back:b).focus({preventScroll:true}); }
  function close(){ if(!big) return; if(history.state&&history.state.owBig) history.back(); else done(); }
  W.addEventListener('popstate',function(){ if(big&&!(history.state&&history.state.owBig)) done(); });
  if(history.state&&history.state.owBig) try{ history.replaceState(null,''); }catch(x){}   /* loaded again while it was open */
  b.addEventListener('click',function(){ if(big) close(); else open(); });
  head.lastChild.addEventListener('click',close);
  nav.addEventListener('click',function(e){ var t=e.target.closest('button'); if(t) go(t===nav.children[0]?-1:1); });
  main.addEventListener('click',function(e){ if(main.hasAttribute('data-parent')&&W.innerWidth<700&&!big&&e.target.closest('.thumb.clip')&&fig.querySelector('video')) open(); });   /* beside a parent's name the photo is small on a phone: a clip plays large */
  fig.addEventListener('click',function(e){ if(big&&flat.matches&&!e.target.closest('video')) quiet(!box.classList.contains('quiet')); });   /* a phone on its side: a tap leaves the photo alone on the screen */
  D.addEventListener('keydown',function(e){ if(!big) return; quiet(false); if(e.key==='Escape'){ e.preventDefault(); e.stopImmediatePropagation(); close(); } else if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!(e.target.closest&&e.target.closest('video'))){ e.preventDefault(); go(e.key==='ArrowRight'?1:-1); } },true);
  if(W.MutationObserver) new MutationObserver(function(){ if(big) wide(); }).observe(fig,{childList:true,subtree:true});
})();
