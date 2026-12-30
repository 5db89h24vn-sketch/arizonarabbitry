/* The corner of the front page, on every inside page longer than four screens (Site Idea 289, picture B, approved 22 Dec 2026): a button back to the top, and a pill that names the part being read, shows how far the page is, and lists the
   page's own headings. The front page has its own; this file is for the others. Nothing is stored and nothing is sent. */
(function(){
  var D=document, root=D.documentElement, days=!!D.querySelector('main .rel time[datetime]'), deep=false, es=root.lang==='es', foot=D.querySelector('footer'), box, pill, lab, fill, list, up, H=[], cur=-1, openY=0, went=null, C=56.549, want=false, word='', rest=0, hand=false;
  if(D.getElementById('corner')) return;
  function seen(e){ return e.getClientRects().length>0; }
  function words(h){ var c=h.cloneNode(true); [].forEach.call(c.querySelectorAll('small,.sr-only,.lsec-n,button,svg,[hidden]'),function(x){ x.parentNode.removeChild(x); }); return (c.textContent||'').replace(/\s+/g,' ').trim(); }
  function heads(){
    if(days){ var had={}; return [].filter.call(D.querySelectorAll('main .rel time[datetime]'),function(x){ var d=x.getAttribute('datetime'); if(had[d]||!seen(x)) return false; had[d]=1; return true; }); }   /* Site changes: one row a day, its newest release */
    var all=[].filter.call(D.querySelectorAll('main h2,main h3'),function(h){ return seen(h)&&words(h); }), big=all.filter(function(h){ return h.tagName==='H2'; });
    deep=big.length<5&&all.length-big.length>4; return deep?all:big; }   /* few large headings over many small ones (the months on Litters, the questions on Rabbit care): both are listed */
  function cards(h){ var s=h&&h.closest('section'); return !!s&&!!s.querySelector('a[href*="~reserve"],a[href*="~buy"]'); }   /* the rabbits for sale have buttons of their own: only the ring stands there, as on the front page */
  function long(){ return root.scrollHeight>=innerHeight*4; }
  var CSS='.way{position:fixed;z-index:40;right:max(12px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none;font-family:inherit;opacity:0;visibility:hidden;transition:opacity .18s,visibility 0s linear .18s}'+
   '.way.on:not(.away){opacity:1;visibility:visible;transition:opacity .18s,visibility 0s}'+
   '.way-pill,.way-up,.way-sheet{pointer-events:auto;color:var(--ink);background:var(--paper);border:1px solid var(--line);box-shadow:0 0 0 .5px rgba(36,31,29,.12),0 2px 6px rgba(36,31,29,.14),0 1px 2px rgba(36,31,29,.1)}'+
   '.way-pill{position:relative;display:inline-flex;flex-direction:row-reverse;align-items:center;gap:0;max-width:min(260px,62vw);height:44px;margin:0 -4px 0 0;padding:0 5px;border-radius:22px;font:inherit;font-size:.9375rem;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:width .3s cubic-bezier(.2,0,0,1);-webkit-tap-highlight-color:transparent}'+
   '.way-ring{width:32px;height:32px;flex:none}.way-ring circle{fill:none;stroke-width:2;stroke:var(--line)}.way-ring .wf{stroke:var(--brick);stroke-linecap:round}'+
   '.way-label{flex:0 1 auto;min-width:0;max-width:260px;box-sizing:border-box;padding:0 7px 0 12px;overflow:hidden;text-overflow:ellipsis;line-height:1.3;transition:max-width .3s cubic-bezier(.2,0,0,1),padding .3s cubic-bezier(.2,0,0,1),opacity .2s}'+
   '.way-pill::after{content:"";position:absolute;right:14px;top:50%;width:14px;height:10px;margin:-5px 0 0;background:linear-gradient(currentColor,currentColor) 0 0/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 0 50%/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 0 100%/14px 2px no-repeat}.way-pill[aria-expanded="true"]::after{right:17px;width:8px;height:8px;margin:-6px 0 0;background:none;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg)}'+
   '.way.mini .way-label{max-width:0;padding:0;opacity:0}.way.mini .way-up{opacity:0!important;visibility:hidden!important}.way.snap .way-label,.way.snap .way-pill,.way.snap .way-up{transition:none!important}'+
   '.way-up{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:44px;min-width:44px;margin-right:-4px;padding:0 13px;border-radius:22px;font-size:.875rem;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;opacity:0;visibility:hidden;transition:opacity .2s,visibility 0s linear .2s;-webkit-tap-highlight-color:transparent}'+
   '.way.past .way-up{opacity:1;visibility:inherit;transition:opacity .2s,visibility 0s}.way.open .way-up{opacity:0;visibility:hidden}.way-up svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.way-up span{display:none}'+
   '.way-sheet{position:absolute;right:0;bottom:54px;width:min(300px,calc(100vw - 24px));border-radius:22px;opacity:0;visibility:hidden;transition:opacity .14s,visibility 0s linear .14s;box-shadow:0 0 0 .5px rgba(36,31,29,.1),0 8px 22px rgba(36,31,29,.15),0 1px 3px rgba(36,31,29,.1)}'+
   '.way.open .way-sheet{opacity:1;visibility:inherit;transition:opacity .18s,visibility 0s}.way-list{display:flex;flex-direction:column;padding:6px;margin:0;max-height:calc(100vh - 150px);max-height:calc(100dvh - 150px);overflow:auto;overscroll-behavior:contain}'+
   '.way-list a{display:flex;align-items:center;min-height:44px;padding:4px 14px;border-radius:16px;color:var(--ink);text-decoration:none;font-size:1rem;font-weight:500;line-height:1.3;-webkit-tap-highlight-color:transparent}.way-list a.sub{padding-left:28px;font-weight:400;color:var(--ink-soft)}.way-list a[aria-current]{background:var(--brick-tint);color:var(--brick-dk);font-weight:600}'+
   '@media(hover:hover){.way-pill:hover,.way-up:hover{border-color:var(--ink-soft)}.way-list a:hover{background:var(--brick-tint)}}@media(min-width:1000px){.way{right:24px;bottom:20px}.way-up span{display:inline}}'+
   '@media(prefers-reduced-motion:reduce){.way,.way-up,.way-sheet,.way-label,.way-pill{transition:none!important}}@media(pointer:coarse){html[data-sz="smaller"] .way-pill{padding:0 7px}html[data-sz="smaller"] .way-pill::after{right:15px}html[data-sz="smaller"] .way-pill[aria-expanded="true"]::after{right:18px}}@media print{.way{display:none}}';
  (function(){ var s=D.createElement('style'); s.textContent=CSS; D.head.appendChild(s); })();   /* at once, not at the first scroll: Safari works the Litters grid out anew when a style comes, and the page grew under a finger (Codex, 30 Dec) */
  function build(){
    box=D.createElement('div'); box.className='way'; box.id='way';
    box.innerHTML='<a class="way-up" href="#"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span aria-hidden="true"></span></a><button class="way-pill" type="button" aria-expanded="false" aria-controls="waySheet"><svg class="way-ring" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><circle class="wf" cx="12" cy="12" r="9" transform="rotate(-90 12 12)"/></svg><span class="way-label"></span></button><nav class="way-sheet" id="waySheet"><div class="way-list"></div></nav>';
    up=box.children[0]; pill=box.children[1]; list=box.querySelector('.way-list'); lab=box.querySelector('.way-label'); fill=box.querySelector('.wf'); var top=es?'Volver arriba':'Back to top', on=es?'En esta página':'On this page';
    up.setAttribute('aria-label',top); up.lastChild.textContent=top; list.parentNode.setAttribute('aria-label',on); D.body.appendChild(box);
    up.addEventListener('click',function(e){ e.preventDefault(); shut(); window.scrollTo({top:0,behavior:calm()}); var h=D.querySelector('main h1,h1'); if(h){ h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); } });
    pill.addEventListener('click',function(){ if(open()) shut(); else { rows(); box.classList.add('open'); pill.setAttribute('aria-expanded','true'); openY=scrollY; } });
    list.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a'); if(!a) return; e.preventDefault(); shut(); var h=H[+a.getAttribute('data-n')]; if(h) go(h); });
    D.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open()){ shut(); pill.focus(); } });
    D.addEventListener('pointerdown',function(e){ if(open()&&!box.contains(e.target)) shut(); },true);
    D.addEventListener('focusin',function(e){ var t=e.target; if(!t||t===D.body||box.contains(t)||!t.getBoundingClientRect) return; try{ if(!t.matches(':focus-visible')) return; }catch(x){ return; } requestAnimationFrame(function(){ var r=t.getBoundingClientRect(); if([pill,up].some(function(c){ var b=c.getBoundingClientRect(); return getComputedStyle(c).visibility!=='hidden'&&b.width&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top; })&&r.height<innerHeight-180) t.scrollIntoView({block:'center',inline:'nearest'}); }); });
    pill.addEventListener('transitionend',function(e){ if(e.target===pill&&e.propertyName==='width') pill.style.width=''; });
    if(foot&&'IntersectionObserver' in window) new IntersectionObserver(function(x){ var on=x[x.length-1].isIntersecting; box.classList.toggle('away',on); if(on) shut(); }).observe(foot);
  }
  function calm(){ return window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'; }
  function at(h){ return days?(h.closest('.rel')||h):h; }
  function go(h){ went=h; h=at(h); var y=h.getBoundingClientRect().top+scrollY-16; window.scrollTo({top:y,behavior:calm()}); h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); }
  function open(){ return !!box&&box.classList.contains('open'); }
  function shut(){ if(!open()) return; box.classList.remove('open'); pill.setAttribute('aria-expanded','false'); }
  function rows(){ list.innerHTML=''; H.forEach(function(h,i){ var a=D.createElement('a'); a.href='#'+(h.id||''); a.setAttribute('data-n',i); a.textContent=words(h); if(deep&&h.tagName==='H3'&&H[0].tagName==='H2') a.className='sub'; if(i===cur) a.setAttribute('aria-current','location'); list.appendChild(a); }); }
  function paint(){
    if(!box&&(scrollY<=72||!long())) return; if(!box) build(); var y=scrollY, span=root.scrollHeight-innerHeight, n=-1, line=Math.min(innerHeight*.35,260); H=heads(); if(open()&&Math.abs(y-openY)>60) shut();
    H.forEach(function(h,i){ if(at(h).getBoundingClientRect().top<=line) n=i; }); if(n<0&&H.length) n=0; if(went&&H.indexOf(went)>=0) n=H.indexOf(went); if(n!==cur){ cur=n; if(open()) rows(); }
    word=H[cur]?words(H[cur]):''; pill.setAttribute('aria-label',(es?'En esta página: ':'On this page: ')+word); pill.hidden=H.length<2; pill.style.display=H.length<2?'none':'';
    fill.setAttribute('stroke-dasharray',((span>0?Math.min(1,Math.max(0,y/span)):0)*C).toFixed(2)+' '+C); box.classList.toggle('on',long()&&y>(box.classList.contains('on')?40:72)); box.classList.toggle('past',y>innerHeight*.9); want=H.length>1&&cards(H[cur]); if(due2()&&(!lab.textContent||getComputedStyle(box).visibility==='hidden')) take(true); else settle();
  }
  /* (30 Dec 2026, owner on the front page's corner: "glitching out and fighting between the other UI") one button that keeps still: the word beside the ring comes, goes or changes once the page has rested with no finger on it, or unseen */
  function due2(){ return box.classList.contains('mini')!==want||lab.textContent!==word; }
  function say(){ var from=pill.offsetWidth, to; pill.style.width=''; lab.textContent=word; to=pill.offsetWidth; if(!from||!to||from===to||calm()==='auto') return; pill.style.width=from+'px'; void pill.offsetWidth; pill.style.width=to+'px'; }
  function take(snap){ clearTimeout(rest); rest=0; if(!due2()) return; if(open()&&!snap){ rest=setTimeout(take,400); return; } if(snap) box.classList.add('snap');
    if(snap||!lab.offsetWidth){ pill.style.width=''; lab.textContent=word; } else if(box.classList.contains('mini')===want) say();
    if(box.classList.contains('mini')!==want){ pill.style.width=''; box.classList.toggle('mini',want); } if(snap){ void lab.offsetWidth; box.classList.remove('snap'); } settle(); }
  function settle(){ clearTimeout(rest); rest=0; if(box&&!hand&&due2()) rest=setTimeout(take,250); }
  [['touchstart',true],['touchend',false],['touchcancel',false]].forEach(function(e){ addEventListener(e[0],function(ev){ hand=e[1]||!!(ev.touches&&ev.touches.length); settle(); },{passive:true,capture:true}); });
  ['wheel','touchmove','keydown','pointerdown'].forEach(function(e){ addEventListener(e,function(){ went=null; },{passive:true,capture:true}); });   /* a heading picked from the list is the one named until the reader moves the page; short parts and the last ones too */
  var due=0; function soon(){ if(!due) due=requestAnimationFrame(function(){ due=0; paint(); }); }
  addEventListener('scroll',soon,{passive:true}); addEventListener('resize',soon); addEventListener('hashchange',function(){ setTimeout(soon,60); }); addEventListener('load',soon); soon();
})();
