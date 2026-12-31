/* now.js: what is true right now, on the pages that are written when the site is built (27 Nov 2026).

   A rabbit's own page (/rabbits/<name>, /conejos/<name>) and Which rabbit are written when the site is built.
   The front page reads rabbits.js as it opens, and rabbits.js is where a price changes by the clock (a launch
   hour, a holiday price) and where a reservation lands first. So the two could disagree: on 27 Nov 2026 six
   rabbits were $30 less on their listing than on their own page, and two reserved rabbits were still "for sale"
   on Which rabbit (the owner's list, row 315). He approved "One price everywhere" that morning (Site Ideas 219):
   "Every page reads the price and the status through the same rule the listing uses, timed prices included."

   This script is that rule for the built pages. It runs after /rabbits.js (both with defer), so it reads each
   record as the listing reads it, the clock already applied, and corrects what the page says:
     on a rabbit's own page   the state (Available, Reserved, Went home), the price, the struck price, the reason,
                              the main link, and the price and availability in the data search engines read;
     on Which rabbit          who is for sale in each kind, each price, the counts and the price ranges: in the
                              lists, in the table and in the answer under the three questions.
   The page as written stays the fallback: with no records, or for a rabbit this file does not know, nothing
   changes. A rabbit listed since the page was built is not added to Which rabbit here; that takes a build.
   Words are English or Spanish by the page's own language. */
(function(){
  'use strict';
  var D=document, R=(typeof RABBITS!=='undefined'&&Array.isArray(RABBITS))?RABBITS:null;
  if(!R) return;
  var ES=(D.documentElement.getAttribute('lang')||'').slice(0,2)==='es', NB=' ';
  function slug(r){ return (r&&r.addr)||String(r&&r.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }
  var BY={}; R.forEach(function(r){ if(r&&r.name) BY[slug(r)]=r; });

  /* the listing's own rules (index.html: todayISO, dealOver, priceOf, hasDeal), kept as they are there */
  function todayISO(){
    try{ var t=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Phoenix',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); if(/^\d{4}-\d{2}-\d{2}$/.test(t)) return t; }catch(e){}
    return new Date(Date.now()-7*3600000).toISOString().slice(0,10);   /* Arizona keeps one offset all year */
  }
  function dealOver(r){ var u=String(r.dealEnds||'').trim(); return !!u && todayISO()>=u; }
  function priceOf(r){ var back=+r.dealBack||+r.wasPrice||0, now=+r.price||0; return (dealOver(r)&&back>now)?back:now; }
  function hasDeal(r){ var was=+r.wasPrice||0, now=+r.price||0; return was>now && r.status==='available' && !dealOver(r); }
  /* Shared read-only rules for record-derived breed hubs (Site Idea 226). */
  window.ARNow=Object.freeze({priceOf:priceOf,hasDeal:hasDeal,slug:slug});

  var MON=ES?['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function day(iso){ var p=String(iso||'').split('-'); return p.length===3?((+p[2])+NB+MON[+p[1]-1]+NB+p[0]):''; }
  function span(cls,text){ var s=D.createElement('span'); s.className=cls; s.textContent=text; return s; }
  /* (2 Dec 2026) words only a screen reader or a reader without styles meets, around the struck price: "$360 (was $385)".
     Same visually hidden inline style as rabbitpages.py writes at build time, so the line looks exactly as before. */
  function hid(text){ var s=D.createElement('span'); s.setAttribute('style','position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'); s.textContent=text; return s; }
  /* (27 Nov 2026, Site Ideas 220) A dated sale with a name says here what it says under the price on its listing:
     the name and the last day, the day before dealEnds ("Thanksgiving price, through Sunday 29 Nov"). The last
     three words of any reason stay together, so no word hangs alone on a second line. */
  var DAYN=ES?['domingo','lunes','martes','miércoles','jueves','viernes','sábado']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function saleWords(r){
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(r.dealEnds||'').trim()), nm=String(ES?(r.dealNameEs||''):(r.dealName||'')).trim();
    if(!m||!nm||r.dealStays||!hasDeal(r)) return '';
    var d=new Date(+m[1],+m[2]-1,+m[3]-1,12);
    return ES?(nm+', hasta el '+DAYN[d.getDay()]+' '+d.getDate()+' de '+MESL[d.getMonth()]):(nm+', through '+DAYN[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]);
  }
  function tie3(s){ return String(s).replace(/ (\S+) (\S+)$/,NB+'$1'+NB+'$2'); }

  /* ---- a rabbit's own page ---- */
  function mainLink(){ return [].filter.call(D.querySelectorAll('main a.go'),function(x){ return !x.closest('.go2'); })[0]||null; }   /* (379) the page's one main link, not the pair Reserve and Buy */
  function rabbitPage(){
    var m=/^\/(rabbits|conejos)\/([a-z0-9-]+?)(?:\.html)?\/?$/.exec(location.pathname); if(!m) return;
    var r=BY[m[2]]; if(!r) return;
    var st=D.querySelector('main p.state'), badge=st&&st.querySelector('.badge'); if(!st||!badge) return;
    var s=String(r.status||''), want=(s==='available')?'open':(s==='reserved')?'hold':(s==='adopted'||s==='kept')?'gone':'';
    if(!want) return;
    var had=/\bopen\b/.test(badge.className)?'open':/\bhold\b/.test(badge.className)?'hold':'gone';
    var go=mainLink(), sub=D.querySelector('main p.go-sub'), chev='<i class="chev" aria-hidden="true"></i>';
    function esc(t){ return String(t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    if(want==='open'){
      var oldDeal=st.querySelector('.deal'), keepEs=(ES&&oldDeal&&had==='open')?oldDeal.textContent:'';
      var note=String(ES?(r.dealNoteEs||''):(r.dealNote||'')).trim().replace(/[.!]+$/,'');
      if(ES&&!note&&!r.dealNoteEs) note=keepEs;        /* a reason written at build time stays; one set by the clock brings its own Spanish */
      var sale=saleWords(r); if(sale) note=sale;
      st.textContent='';
      st.appendChild(span('badge open',ES?'Disponible':'Available'));
      st.appendChild(span('price','$'+priceOf(r)));
      if(hasDeal(r)){ st.appendChild(hid(ES?' (antes ':' (was ')); st.appendChild(span('was','$'+(+r.wasPrice))); st.appendChild(hid(') ')); if(note){ var dn=span('deal',tie3(note)); try{ dn.style.textWrap='balance'; }catch(e){} st.appendChild(dn); } }
      if(had!=='open'&&go){
        go.setAttribute('href',(ES?'/es':'/')+'#r-'+m[2]);
        go.innerHTML=esc(ES?'Ver su anuncio para reservar':'See '+r.name+'’s listing to reserve or buy')+chev;
        if(sub) sub.textContent=Date.parse(r.noSpecialsUntil||'')>Date.now()?(ES?'Fotos, video y entrega gratis en'+NB+'Arizona.':'Photos, video and free delivery in'+NB+'Arizona.'):ES?'Fotos y video, el pago en partes y la entrega gratis en'+NB+'Arizona.':'Photos and video, payment plans and free delivery in'+NB+'Arizona.';
      }
      /* (29 Dec 2026) up before its hour: the tag and the line under the button say it, in the words of the card and the listing; at the hour the page reads as any other */
      var at=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(r.opensAt||''));
      if(at&&Date.parse(r.opensAt)>Date.now()){
        var on=todayISO()===at[1]+'-'+at[2]+'-'+at[3], h=+at[4], dd=(+at[3])+NB+MON[+at[2]-1], hr=((h%12)||12)+(at[5]==='00'?'':':'+at[5])+NB+(ES?((h<12?'a.':'p.')+NB+'m.'):(h<12?'AM':'PM'));
        var ny=/^\d{4}-01-01T00:00/.test(r.opensAt); st.querySelector('.badge').textContent=ny?(ES?'Año'+NB+'Nuevo':'New'+NB+'Year’s'+NB+'Eve'):(on?(ES?'Hoy':'Today'):dd)+NB+hr;
        if(sub){ if(!sub.hasAttribute('data-was')) sub.setAttribute('data-was',sub.textContent);
          sub.textContent=ny?(ES?'Reservar y Comprar se abren a la medianoche de Año'+NB+'Nuevo.':'Reserve and Buy open at midnight on New Year’s'+NB+'Eve.'):ES?('Reservar y Comprar se abren '+(on?'hoy':'el'+NB+dd)+' a '+(h%12===1?'la':'las')+NB+hr):('Reserve and Buy open '+(on?'today':'on'+NB+dd)+' at'+NB+hr+'.'); }
      } else if(sub&&sub.hasAttribute('data-was')){ sub.textContent=sub.getAttribute('data-was'); sub.removeAttribute('data-was'); }
    } else if(want!==had||want==='hold'){
      var text=(want==='hold')?(ES?'Reservado':'Reserved')
              :(s==='kept')?(ES?'Se queda aquí':'Stays here')
              :(r.wentHome?(ES?'Se fue a casa el ':'Went home ')+day(r.wentHome):'');
      if(!text) return;
      st.textContent=''; st.appendChild(span('badge '+want,text));
      if(had==='open'&&go){
        go.setAttribute('href',(ES?'/es':'/')+'#available');
        go.innerHTML=esc(ES?'Ver los conejos disponibles':'See the rabbits available now')+chev;
        if(sub) sub.textContent=ES?'Su anuncio sigue en el sitio como'+NB+'registro.':r.name+'’s listing stays on the site as a'+NB+'record.';
      }
    }
    /* the same in the data search engines read */
    [].forEach.call(D.querySelectorAll('script[type="application/ld+json"]'),function(el){
      try{ var j=JSON.parse(el.textContent); if(!j||j['@type']!=='Product'||!j.offers) return;
        if(want==='open') j.offers.price=String(priceOf(r));
        j.offers.availability='https://schema.org/'+(want==='open'?'InStock':'SoldOut');
        el.textContent=JSON.stringify(j);
      }catch(e){}
    });
  }

  /* ---- Which rabbit ---- */
  function which(){
    var ready=D.getElementById('ready'), fit=D.getElementById('fit'); if(!ready||!fit) return;
    var K={}, soon=0;
    [].forEach.call(ready.querySelectorAll('section.kind'),function(sec){
      var kind=String(sec.id||'').replace(/^ready-/,''), prices=[], known=false;
      [].slice.call(sec.querySelectorAll('ul.rbs')).forEach(function(ul){
        [].slice.call(ul.querySelectorAll('a.rb')).forEach(function(a){
          var mm=/\/(?:rabbits|conejos)\/([a-z0-9-]+)/.exec(a.getAttribute('href')||''), r=mm&&BY[mm[1]];
          if(!r){ var t=/\$(\d+)/.exec(a.textContent||''); if(t) prices.push(+t[1]); return; }     /* not in the records: counted as written */
          known=true;
          if(r.status!=='available'){ var li=a.closest('li'); if(li&&li.parentNode) li.parentNode.removeChild(li); return; }
          var at=Date.parse(r.opensAt||''), row=a.closest('li'); if(row) row.hidden=at>Date.now(); if(at>Date.now()){ soon=Math.min(soon||at,at); return; }   /* (29 Dec 2026) its hour has not come: its row waits, hidden, and it is in no count */
          var sm=a.querySelector('small'); if(sm) sm.textContent='$'+priceOf(r);
          prices.push(priceOf(r));
        });
        if(!ul.querySelector('li')){ var h=ul.previousElementSibling; if(h&&h.tagName==='H4'&&h.parentNode) h.parentNode.removeChild(h); if(ul.parentNode) ul.parentNode.removeChild(ul); }
      });
      if(known) K[kind]={n:prices.length, lo:prices.length?Math.min.apply(null,prices):0, hi:prices.length?Math.max.apply(null,prices):0};
    });
    function words(k){
      var v=K[k]; if(!v) return null;
      if(!v.n) return {count:'0', range:k==='x'?(ES?'Ninguno':'None'):(ES?'Ninguno puro':'No purebreds'), both:ES?'Ninguno a la venta por ahora':'None for sale right now', none:true};
      var rng=(v.lo===v.hi)?('$'+v.lo):('$'+v.lo+(ES?' a':' to')+NB+'$'+v.hi);
      return {count:String(v.n), range:rng, both:v.n+(ES?' a la venta ahora, ':' for sale now, ')+rng};
    }
    function fill(root){
      [].forEach.call(root.querySelectorAll('[data-now]'),function(el){
        var w=words(el.getAttribute('data-kind')); if(!w) return;
        var what=el.getAttribute('data-now');
        el.textContent=(what==='count')?w.count:(what==='range')?w.range:w.both;
        if(what==='count'&&w.none){ var b=el.closest('a.btn'); if(b) b.hidden=true; }
        if(what==='count-range'){ var k=el.closest('a.kbl'); if(k&&w.none){ k.removeAttribute('href'); k.classList.add('none'); } else if(k&&!k.hasAttribute('href')){ k.setAttribute('href','#ready-'+el.getAttribute('data-kind')); k.classList.remove('none'); } }   /* (24 Dec 2026, Site Ideas 303) a kind with none left is not a link; it is one again when its first opens */
      });
    }
    fill(D);
    var out=D.getElementById('fitAns');
    if(out){ if(!fit.__now) fit.addEventListener('change',function(){ fit.__now(out); }); fit.__now=fill; }   /* the page redraws its answer on a change; this runs after it */
    clearTimeout(ready.__t); if(soon&&soon-Date.now()<2e9) ready.__t=setTimeout(function(){ try{ which(); }catch(e){} },soon-Date.now()+400);
    if(!ready.__wake){ ready.__wake=function(){ if(!D.hidden) try{ which(); }catch(e){} }; D.addEventListener('visibilitychange',ready.__wake); window.addEventListener('pageshow',ready.__wake); window.addEventListener('focus',ready.__wake); }   /* (30 Dec 2026) a phone that slept over the hour */
    try{ D.dispatchEvent(new Event('az:guide')); }catch(e){}
  }


  /* ---- (27 Nov 2026, Site Ideas 228 and 227, approved that morning) a rabbit's own page: its photos, the two buttons, and,
     for a rabbit that went home, who is still here. Written from the record when the page opens, like the state above. */
  var CSS='.thumbs-bar{display:flex;align-items:center;gap:12px;margin:10px 0 0}.thumbs-bar .thumbs{flex:1 1 auto;min-width:0;margin:0}.thumb-n{flex:none;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}'+
    '.thumbs{display:flex;gap:8px;margin:10px 0 0;overflow-x:auto;scrollbar-width:none}.thumbs::-webkit-scrollbar{display:none}'+
    '.thumb{position:relative;flex:none;width:64px;height:64px;padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;background:var(--paper-2);cursor:pointer}'+
    '.thumb img{display:block;width:100%;height:100%;object-fit:cover}.thumb.on{border-color:var(--brick)}'+
    '.thumb.clip i{position:absolute;inset:0;margin:auto;width:24px;height:24px;border-radius:50%;background:rgba(24,20,18,.72)}'+
    '.thumb.clip i::after{content:"";position:absolute;left:9px;top:6px;border-left:9px solid #fff;border-top:6px solid transparent;border-bottom:6px solid transparent}'+
    '.thumb:focus-visible{outline:2px solid var(--brick-dk);outline-offset:2px}'+
    '.photo video{display:block;width:100%;height:100%;object-fit:cover;background:#000}'+
    '.go2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:22px 0 0}.go2 .go{margin:0;font-size:16.5px;white-space:nowrap}.go2 .go.buy{background:var(--brick-tint);color:var(--brick-dk);box-shadow:none}'+
    '.go2.one{grid-template-columns:1fr}'+
    '.still{margin:22px 0 0}.still h2{text-wrap:balance;margin:0 0 10px;font-family:var(--serif);font-weight:500;font-size:22px;line-height:1.2}'+
    '.still ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}'+
    '.still a{display:flex;align-items:center;gap:10px;min-height:56px;padding:6px 10px 6px 6px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);text-decoration:none}'+
    '.still img{flex:none;width:44px;height:44px;border-radius:50%;object-fit:cover;background:var(--paper-2)}.still b{display:block;font-size:15px;font-weight:600}.still small{display:block;font-size:13.5px;color:var(--ink-soft)}';
  function css(){ if(D.getElementById('nowCss')) return; var st=D.createElement('style'); st.id='nowCss'; st.textContent=CSS; D.head.appendChild(st); }
  function real(p){ return !!p&&!/coming-soon/.test(String(p)); }
  function abs(p){ return '/'+String(p).replace(/^\//,''); }
  function escA(t){ return String(t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* 406. Generated from the listing. Require apply_406.py --check on subsequent builds. */
  function sharedStamp(fig,row,bar,shots){
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function daysFromToday(s){
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||''); if(!m) return null;
    var d=new Date(+m[1], +m[2]-1, +m[3]);
    var now=new Date(); now=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    return Math.round((d-now)/86400000);
  }
  function niceDate(s){
    if(!s) return '';
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if(!m) return s;
    return parseInt(m[3],10)+' '+MON[parseInt(m[2],10)-1]+' '+m[1];
  }
  function niceDateEs(s){
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');
    return m?parseInt(m[3],10)+' '+['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][parseInt(m[2],10)-1]+' '+m[1]:String(s||'');
  }
  function agoSay(iso,es){
    var d=daysFromToday(iso); if(d===null||d>0) return '';
    d=-d;
    if(d===0) return es?'hoy':'today';
    if(d===1) return es?'ayer':'yesterday';
    if(d<14)  return es?('hace '+d+' d\u00edas'):(d+' days ago');
    if(d<60){ var w=Math.floor(d/7); return es?('hace '+w+' semanas'):(w+' weeks ago'); }
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso), n=new Date(), mo=(n.getFullYear()-(+m[1]))*12+(n.getMonth()+1-(+m[2]))-(n.getDate()<(+m[3])?1:0);
    if(mo<2) mo=2;
    if(mo<12) return es?('hace '+mo+' meses'):(mo+' months ago');
    var y=Math.floor(mo/12);
    return y===1?(es?'hace m\u00e1s de un a\u00f1o':'over a year ago'):(es?('hace m\u00e1s de '+y+' a\u00f1os'):('over '+y+' years ago'));
  }
  function msToTucsonMidnight(){ var now=Date.now(), day=86400000, tz=7*3600000; return (Math.floor((now-tz)/day)+1)*day+tz-now+2000; }
  var INSTA_RE=/^https:\/\/www\.instagram\.com\/(reel|p)\/[A-Za-z0-9_-]+\/?(\?[^#]*)?$/;
  function instaLink(u){ u=String(u||''); return INSTA_RE.test(u)?u:''; }
    function words(s){
      var vBornText={},vBornWhat={},born='';
      var esV=document.documentElement.lang==='es', ago=s.date?agoSay(s.date,esV):'';
      vBornText.textContent=s.date
        ? ((ago?ago+' \u00b7 ':'')+(esV?niceDateEs(s.date):niceDate(s.date)))
        : (born?('Born '+niceDate(born)):'');
      vBornWhat.textContent=s.date?(esV?(s.reel?'Publicado ':s.video?'Grabado ':'Foto tomada '):(s.reel?'Posted ':s.video?'Filmed ':'Photo taken ')):'';
      return {head:vBornWhat.textContent,full:vBornWhat.textContent+vBornText.textContent,
              date:esV?niceDateEs(s.date):niceDate(s.date)};
    }
    var strip=D.querySelector('main .clip-line[data-own] .shared-stamp'), cam=strip&&strip.querySelector('svg'), tick, last='';   /* (30 Dec 2026, Site Ideas 379 and 382) the page has the line from its first moment, on the photo's own card */
    if(!strip){
      strip=D.createElement('div');
      strip.className='shared-stamp'; strip.hidden=true; strip.setAttribute('aria-live','polite');
      strip.setAttribute('aria-atomic','true');
      strip.style.cssText='margin:7px 0 0;font-size:14px;line-height:1.35;color:var(--ink-soft);overflow-wrap:anywhere';
      var line=D.createElement('div'); line.className='clip-line'; bar.after(line); line.appendChild(strip);   /* the day at the left, the clip's HD button at the right */
    }
    /* the page's own first photo is still on its way: its day stays */
    function onItsWay(i){ var im=cam&&fig.querySelector('picture img'); return !!im&&!im.complete; }
    function showing(p){
      var media=fig.querySelector(p.video?'video':'img');
      if(!media) return false;
      var src=(p.video&&media.getAttribute('data-clip')||media.currentSrc||media.src||'').split('?')[0];
      if(p.video) return src.endsWith(abs(p.video));
      if(!media.complete||!media.naturalWidth) return false;
      var name=abs(p.src);
      return src.endsWith(name)||src.replace(/\.\d+\.[0-9a-f]{8}\.(?:avif|jpg)$/,'.jpg').endsWith(name);
    }
    function draw(){
      var i=[].indexOf.call(row.children,row.querySelector('.thumb.on')), p=shots[i], d=p&&p.date;
      if(!p||typeof d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d)||!isFinite(Date.parse(d))||
          new Date(d).toISOString().slice(0,10)!==d||d>todayISO()||!(showing(p)||onItsWay(i))){
        if(!strip.hidden){ strip.hidden=true; strip.replaceChildren(); last=''; }
        return;
      }
      var text=words({date:d,video:p.video,reel:!p.video&&/\/reel\//.test(instaLink(p.insta))});
      var pl=typeof p.place==='string'?p.place.trim():'';
      var key=JSON.stringify([i,text.full,pl,bar.clientWidth,D.fonts&&D.fonts.status]);
      if(last===key) return;
      last=key;
      var tm=D.createElement('time'); tm.dateTime=d; tm.textContent=text.full;
      tm.style.whiteSpace='nowrap'; tm.setAttribute('aria-label',text.full);
      strip.hidden=false; if(cam) strip.replaceChildren(cam,tm); else strip.replaceChildren(tm);
      if(pl){
        var where=D.createElement('span'); where.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10.4" r="2.3"/></svg>';
        where.firstChild.style.cssText='width:14px;height:14px;vertical-align:-2px;fill:none;stroke:currentColor;stroke-width:1.8';
        where.appendChild(hid(ES?', en ':', at ')); where.appendChild(D.createTextNode(NB+pl));
        strip.append(' ',where);
      }
      strip.style.whiteSpace='nowrap';
      if(strip.scrollWidth>strip.clientWidth){
        tm.textContent=p.video?text.head+text.date:text.date;
        if(strip.scrollWidth>strip.clientWidth) tm.textContent=text.date;
      }
      strip.style.whiteSpace='normal';
      if(strip.scrollWidth>strip.clientWidth) tm.style.whiteSpace='normal';
    }
    function refresh(){last=''; draw();}
    function reset(){
      clearTimeout(tick); draw();
      var next=new Date(); next.setHours(24,0,1,0);
      tick=setTimeout(reset,Math.max(1000,Math.min(next.getTime()-Date.now(),msToTucsonMidnight())));
    }
    row.addEventListener('click',draw);
    fig.addEventListener('load',draw,true); fig.addEventListener('error',draw,true);
    new MutationObserver(draw).observe(fig,{childList:true});
    if(window.ResizeObserver) new ResizeObserver(draw).observe(bar);
    if(D.fonts) D.fonts.ready.then(refresh);
    window.addEventListener('resize',draw); window.addEventListener('pageshow',reset);
    D.addEventListener('visibilitychange',function(){if(!D.hidden) reset();});
    reset();
  }
  /* end 406 */
  /* (379, 382) two words of the page follow the calendar: the day it can go home (the listing's own rule: with no day in the record, from four weeks old), and the 20% for two, held for a week from an opening */
  function readyWords(r){
    var m=/^(\d{1,2})\s+([A-Za-z]{3})/.exec(String(r.ready||'').trim()), b=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(r.dob||'')), t=todayISO(); if(!b) return '';
    var now=ES?('Puede irse a'+NB+'casa'+NB+'ya'):('Ready to go'+NB+'home'+NB+'now');
    if(!m) return !String(r.ready||'').trim()&&(Date.parse(t)-Date.parse(b[0]))/864e5>=28?now:'';
    var mo='janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[2].toLowerCase())/3; if(mo<0||mo%1) return '';
    var d=(+b[1]+(mo<+b[2]-1?1:0))+'-'+('0'+(mo+1)).slice(-2)+'-'+('0'+m[1]).slice(-2);
    return d<=t?now:(ES?('Puede irse a'+NB+'casa el'+NB):('Ready to go'+NB+'home '))+(+m[1])+NB+MON[mo];
  }
  function byClock(r){
    if(r.noSpecialsUntil){ var nd=Date.parse(r.noSpecialsUntil)>Date.now(), pl=D.querySelector('main .ow-more a[href$="~plans"]'), ml=D.querySelectorAll('main .ow-terms .vt-row')[2], fw=D.querySelector('main .ow-first'), dp=D.querySelector('main .ow-terms b');   /* (30 Dec 2026) no specials the first week: the lines come back by the clock */
      if(pl) pl.hidden=nd; if(ml) ml.hidden=nd; if(fw) fw.hidden=!nd; if(dp&&!hasDeal(r)) dp.textContent=nd?(ES?'Depósito $50 · Quedan $'+(priceOf(r)-50)+' al'+NB+'recogerlo.':'$50 deposit · $'+(priceOf(r)-50)+' left at'+NB+'pickup.'):(ES?'Depósito $50 · Quedan $'+(priceOf(r)-50)+' sin'+NB+'descuentos.':'$50 deposit · $'+(priceOf(r)-50)+' left before'+NB+'discounts.'); }
    var now=Date.now(), line=D.querySelector('main .ow-ready'), say=readyWords(r), two=D.querySelectorAll('main .ow-terms .vt-row')[3];
    if(line&&say&&line.textContent!==say) line.textContent=say;
    if(two) two.hidden=r.onePer===true||Date.parse(r.onePerUntil||'')>now||(r.pairOffFrom?Date.parse(r.pairOffFrom):r.opensAt?Date.parse(r.opensAt)+7*864e5:0)>now||
      !R.some(function(x){ return x&&x!==r&&x.status==='available'&&!(x.opensAt&&Date.parse(x.opensAt)>now); });
  }
  function parentRecord(k){ var p=typeof PARENTS!=='undefined'&&PARENTS[k]; if(!p) return null; var ph=(p.photos||[]).map(function(x){ return typeof x==='string'?{src:x}:x; });
    return {name:p.name,status:'parent',photos:ph,photo:ph[0]&&ph[0].src}; }
  function parentFaces(main){
    var big=main.querySelector('.par-big'), par=main.querySelector('.par');
    if(big&&par) big.addEventListener('click',function(){ var on=par.classList.toggle('big'); big.setAttribute('aria-pressed',on?'true':'false'); var im=par.querySelector('.photo source'), sz='(min-width:700px) 300px, '+(on?'92vw':'42vw'); if(im) im.sizes=sz; im=par.querySelector('.photo img'); if(im) im.sizes=sz; });
    if(big&&par) main.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('.thumb.clip')&&!par.classList.contains('big')&&getComputedStyle(big).display!=='none') big.click(); });   /* a clip plays large */
    function sale(x){ return !!x&&x.status==='available'&&!(x.opensAt&&Date.parse(x.opensAt)>Date.now())&&priceOf(x)>0; }
    function hour(x){ var at=x.status==='available'&&/^\d{4}-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(x.opensAt||'')), h=at?+at[3]:0; if(!at||!(Date.parse(x.opensAt)>Date.now())) return '';   /* its hour has not come: the day and hour its own page says */
      next=Math.min(next||Infinity,Date.parse(x.opensAt)); if(/^\d{4}-01-01T00:00/.test(x.opensAt)) return ES?'Año'+NB+'Nuevo':'New'+NB+'Year’s'+NB+'Eve'; return (+at[2])+NB+MON[+at[1]-1]+NB+((h%12)||12)+(at[4]==='00'?'':':'+at[4])+NB+(ES?((h<12?'a.':'p.')+NB+'m.'):(h<12?'AM':'PM')); }
    var next=0;
    (function faces(){ next=0;
    [].forEach.call(main.querySelectorAll('[data-kid]'),function(a){
      var x=BY[a.getAttribute('data-kid')], li=a.parentNode, sm=a.querySelector('small'); if(!x) return;
      if(a.closest('.still')){ if(!sale(x)){ var box=a.closest('.still'); li.remove(); if(!box.querySelector('li')) box.remove(); } else if(sm&&sm.textContent!=='$'+priceOf(x)) sm.textContent='$'+priceOf(x); return; }
      var o=hour(x), c=sale(x)?'open':x.status==='reserved'?'hold':o?'soon':'', w=c==='open'?(ES?'Disponible':'Available'):c==='hold'?(ES?'Reservado':'Reserved'):o;
      if((sm?sm.textContent:'')===w) return; a.className=c; if(!w){ sm.remove(); return; } if(!sm){ sm=D.createElement('small'); a.appendChild(sm); } sm.textContent=w;
    });
    clearTimeout(main.__t); if(next&&next-Date.now()<864e5) main.__t=setTimeout(faces,next-Date.now()+500);
    if(!main.__wake){ main.__wake=function(){ if(!D.hidden) faces(); }; D.addEventListener('visibilitychange',main.__wake); window.addEventListener('pageshow',main.__wake); window.addEventListener('focus',main.__wake); } })();   /* an open page turns by itself at the hour */
  }
  function pageExtras(){
    var m=/^\/(rabbits|conejos)\/([a-z0-9-]+?)(?:\.html)?\/?$/.exec(location.pathname); if(!m) return;
    var main=D.querySelector('main'); if(!main) return; var pk=main.getAttribute('data-parent');   /* (30 Dec 2026, Site Idea 336) the page of one of our parents: its photos work as a rabbit's do, and its faces follow the records */
    var r=pk?parentRecord(pk):BY[m[2]]; if(!r) return; if(!main.querySelector('.ow')) css();
    var HOME=ES?'/es':'/', a=slug(r);
    /* 228: the photos as small squares */
    var fig=main.querySelector('figure.photo'), shots=(r.photos||[]).filter(function(p){ return p&&(p.video?real(p.poster):real(p.src)); });
    for(var ci=0;ci<shots.length&&!shots[ci].video;ci++); if(ci>1&&ci<shots.length) shots.splice(1,0,shots.splice(ci,1)[0]);   /* (30 Dec 2026, Site Idea 350) the clip stands second, where a phone shows it whole */
    var ready=main.querySelector('.thumbs-bar[data-own] .thumbs');   /* (379) the small photos stand in the page; other photos in the record since: written again in their place */
    var same=!!ready&&ready.children.length===shots.length&&shots.every(function(p,i){ var im=ready.children[i].querySelector('img'), k=abs(p.video?p.poster:p.src).split('/').pop().replace(/\.jpg$/,''); return !!im&&String(im.getAttribute('src')).split('/').pop().split('.')[0]===k; });
    if(ready&&!same) ready.textContent='';
    var cover=0; shots.forEach(function(p,i){ if(!p.video&&p.src===r.photo) cover=i; });
    if(fig&&shots.length>1&&(ready||!main.querySelector('.thumbs'))){
      var orig=fig.innerHTML, row=ready||D.createElement('div'); row.className='thumbs'; row.setAttribute('role','group'); row.setAttribute('aria-label',ES?'Fotos y video':'Photos and video');
  var byThumb={"biscuit-car":["aa478299",1600],"biscuit-ear-2":["eeca07ba",966],"biscuit-ear":["6ea14cff",966],"biscuit":["716ba3f5",1600],"blueberry-2":["d672b2ef",1600],"blueberry-3":["b90c521d",1600],"blueberry-4":["3c574909",1600],"blueberry-5":["3be2fa84",1371],"blueberry-video":["8005ed24",1280],"blueberry":["98a71866",1600],"boba-2":["d26e9a51",1600],"boba-3":["36e589ae",1600],"boba-video":["7a84a452",1280],"boba":["b3132e5b",1426],"butterscotch-bumble":["8b815efa",1186],"butterscotch":["4855dad5",1000],"caramel-2":["e5f02398",1600],"caramel-3":["faab3612",1600],"caramel-4":["469dac76",1600],"caramel-5":["f73f5d16",1600],"caramel-6":["b63bae6b",1600],"caramel-7":["65b7334b",1600],"caramel-video":["4b672378",1280],"caramel":["2dd6a48b",1600],"chai-2":["a674f524",1250],"chai-3":["f3ccd513",1371],"chai-video":["179a0b33",1280],"chai":["d4a6928d",1411],"churro-2":["6975e601",1600],"churro-video":["9eda2921",1280],"churro":["8ce047e9",1600],"cinnabun-2":["935c1150",1600],"cinnabun-video":["332cb160",1280],"cinnabun":["30897747",1600],"cloud":["936bda0a",1000],"cocoa-2":["eb88dfaa",1600],"cocoa-video":["eb463c04",1280],"cocoa":["4bafae24",1596],"coconut-2":["199008b6",1600],"coconut-3":["3fcfdaa3",1600],"coconut-video":["a36cc76d",1080],"coconut":["e871a8f2",1600],"cookie-2":["1dcb3bed",1600],"cookie-video":["b1f9b833",1280],"cookie":["be2c579d",1600],"crumb-2":["a5a576a8",1600],"crumb-3":["6cfa0901",1600],"crumb-4":["b27d2f8d",1600],"crumb-video":["781cc6ac",1280],"crumb":["f4f0af7b",1528],"dollop-2":["3cb46624",1600],"dollop-video":["b1502e4b",1280],"dollop":["44b986c9",1600],"dumpling-2":["a40cc9da",1600],"dumpling-3":["111ec798",1600],"dumpling-4":["e166a277",1600],"dumpling-5":["0c8ee051",1600],"dumpling-video":["c6e4d4ed",1280],"dumpling":["bb59dd2c",1600],"espresso-2":["c50dfeef",1600],"espresso-3":["2909b99b",1600],"espresso-video":["b73d8c74",1280],"espresso":["8b2d8b23",1600],"father-2":["607c5d09",1448],"father-copper-2":["9d4e90c8",1600],"father-copper":["a5833be2",1600],"father-frederick-face":["cb3d8b50",679],"father-hotpants-2":["1d5c9c76",1509],"father-hotpants-3":["40aa979b",1338],"father-hotpants-portrait":["018e6065",773],"father-hotpants":["9d7f4491",1375],"father-maximo-portrait":["6aaf3c06",907],"father-odyssey-2":["fed87071",1200],"father-odyssey-portrait":["5490ba47",1200],"father-rootbeer-face":["a62ccbc5",800],"father-rootbeer-portrait":["8fec5bf1",1200],"father-video":["539b3407",960],"fig-2":["2db70405",1600],"fig-3":["28cbd1dd",1600],"fig-4":["72262781",1600],"fig-video":["0ac65c73",1280],"fig":["7f9af99c",1600],"ginger-2":["2c3fba75",1593],"ginger-3":["7b3b92e5",1536],"ginger-video":["429625a2",1280],"ginger":["61feeb7f",1099],"hazelnut-2":["d17b68cc",1600],"hazelnut-3":["39c9d62f",1600],"hazelnut-4":["449147a2",1600],"hazelnut-video":["f2785a98",1280],"hazelnut":["d678b67a",1600],"honey":["5409c37f",1600],"juniper-2":["94347b44",1452],"juniper-3":["2e4f5d6c",1452],"juniper-video":["cd0fe4fd",1280],"juniper":["1fe5bace",1572],"latte-2":["84d89dd7",1512],"latte-3":["14a39ab2",1512],"latte-4":["440ace86",1512],"latte":["15e7573c",1323],"lavender-2":["c59ae147",1492],"lavender-3":["e6b5f7f3",1385],"lavender-video":["ffd1ddb0",1280],"lavender":["fc898567",1556],"licorice-2":["ba9057c8",1546],"licorice-video":["73415644",1280],"licorice":["61c7ce2a",1600],"litter-2026-12-26":["63a45af0",1600],"macaron-2":["6fb38b1e",1600],"macaron-3":["5dc168ab",1600],"macaron-4":["1191ac3c",1600],"macaron-video":["7e1bdae7",1280],"macaron":["3c2e0341",1600],"malbec-2":["fe77dcd9",1195],"malbec-video":["6bdedaca",1280],"malbec":["90d22d1c",1330],"maple":["b184b69f",1600],"marigold-2":["d45d6c4f",1512],"marigold-3":["16b58e8c",1512],"marigold-video":["6c70de5e",1280],"marigold":["ad80258f",1512],"marmalade-2":["8dd2c108",1600],"marmalade-video":["dd9e1197",1280],"marmalade":["ff65f9b0",1600],"marshmallow-2":["854f9ce4",1600],"marshmallow-2026-10-30":["bbf41f83",1149],"marshmallow-patch-1":["4be3254b",1236],"marshmallow-patch-2":["dde3b389",1196],"marshmallow-patch-3":["11910728",1512],"marshmallow":["6a1cdc34",1600],"meringue-2":["51b0d918",1600],"meringue-3":["ea673d88",1600],"meringue-4":["e058ef43",1600],"meringue-video":["0c6ec132",1280],"meringue":["29a57bde",1600],"mimosa-2":["9917b134",1452],"mimosa-3":["26188fe7",1411],"mimosa-4":["4085d9fc",1411],"mimosa-5":["dbaa2753",1512],"mimosa-video":["cf74b4ee",1280],"mimosa":["7e8f41c7",1411],"mocha-2":["ed17eb7e",1512],"mocha-3":["93dfcb9e",1512],"mocha":["cacae45e",1512],"mochi-2":["ac61f825",1600],"mochi-3":["3bd7a813",1487],"mochi-b-video":["0cd32999",1280],"mochi":["395eb798",1512],"mother-2":["55c3d426",1600],"mother-bakalaki-2":["8c248db3",1600],"mother-bakalaki-face":["a84a9b42",873],"mother-bakalaki":["0bd739b5",1449],"mother-butterscotch-portrait":["31897e98",600],"mother-catalina":["294b7fcc",1186],"mother-cinnamony-face":["8087302c",745],"mother-clementine-face":["d5cee692",681],"mother-clementine":["8ee7860e",1600],"mother-fox-portrait":["bebbcb93",800],"mother-fox":["fcf7906d",1200],"mother-orange":["39c627f5",1600],"mother-regret-portrait":["f3d0265e",1200],"mother-saffron-face":["c8405544",888],"mother-smorri-portrait":["1c7b6d3e",1200],"mother-tajima-portrait":["489b7717",1200],"mother-tango-face":["170c1698",916],"mother-tesla-face":["23c57735",928],"mother-tiramisu-face":["80602e91",1018],"mother-tiramisu-portrait":["f96ade7b",1200],"mother":["82c16a60",1600],"nutmeg-2":["2de495c1",1512],"nutmeg-3":["81d7352f",1512],"nutmeg":["62465cae",1512],"oatmeal-2":["feb88826",1600],"oatmeal-3":["691ec6ed",1600],"oatmeal-video":["de897cd5",1280],"oatmeal":["48d17f0e",1600],"oolong-2":["b132faac",1600],"oolong-3":["984b7735",1600],"oolong-video":["1c8c87a0",1280],"oolong":["329788dc",1600],"pancake-2":["7f6b19d1",1600],"pancake-3":["ef673169",1600],"pancake-video":["ec3daa13",1280],"pancake":["32e00106",1600],"pecan-patch-1":["9c4c5861",1512],"pecan-patch-2":["a1b82b9e",1600],"pecan":["75283f4b",1600],"pepper-2":["84bddfaa",1562],"pepper-video":["568eeb1d",1280],"pepper":["14347263",1537],"plum-2":["59b735d1",1600],"plum-3":["5f2f4df5",1600],"plum-video":["00b4dcbc",1280],"plum":["2cbe0efc",1600],"poppyseed-2":["f460280c",1371],"poppyseed-video":["463b790a",1280],"poppyseed":["53184850",1306],"sage-2":["af02bc3d",1599],"sage-3":["d1671e3a",1492],"sage-video":["87a3a149",1280],"sage":["98af85a7",1600],"sesame-2":["50b66006",1600],"sesame-video":["3e78c1a8",1280],"sesame":["14cec3f7",1600],"snickerdoodle-2":["bdc044dd",1512],"snickerdoodle-video":["1b1f742b",1280],"snickerdoodle":["0baa5437",1588],"snowcone-2":["38d4a557",1600],"snowcone-3":["c7ec15ec",1600],"snowcone-video":["df450b0d",1280],"snowcone":["6ea51347",1600],"sprinkles-2":["42354489",1600],"sprinkles-3":["4d3ed35f",1562],"sprinkles-video":["ec2819b4",1280],"sprinkles":["90c73bca",1600],"sundae":["9a03d75c",1000],"sunflower-2":["a0b35321",1180],"sunflower-3":["6e0d7cfd",1204],"sunflower-4":["93b22f46",1250],"sunflower-5":["3839f649",1238],"sunflower-6":["6c8ccd97",1331],"sunflower-video":["e43b5b2b",1280],"sunflower":["c97b2268",1176],"taro-2":["53887366",1600],"taro-3":["4dc77423",1600],"taro-4":["b1fd9052",1600],"taro-video":["d717bd64",1280],"taro":["887985e0",1600],"teddy":["9068ff3a",1000],"toast-2":["5fa4aab2",1391],"toast-3":["3ae3cbb2",1600],"toast-4":["b3606e36",1411],"toast-5":["b9637969",1600],"toast-video":["60e04ba5",1280],"toast":["6cd9d5aa",1452],"toffee":["f08e1a76",1600],"truffle-video":["01be568d",1280],"truffle":["8a2d8f1d",1400]};

  var delayedMini=null, order=0, original=fig.firstElementChild, warm, warmTimer;
  function image(url,low) {
    var img=new Image();
    img.alt=r.name; img.decoding='async'; if(low) img.fetchPriority='low';
    img.src=url; return img;
  }
  function setFor(k){
    return /^photos\/[a-z0-9-]+\.jpg$/.test(k)?byThumb[k.slice(7,-4)]:null;
  }
  function sized(k,w,fmt,z){return abs(k.slice(0,-4)+'.'+w+'.'+z[0]+'.'+fmt)}
  function format(){return /\.avif$/.test(initialPic.currentSrc)?'avif':'jpg'}
  function stage(s,low){
    var k=s.src, z=setFor(k);
    if(!z)return image(abs(k),low);
    var fmt=format(),widths=[320,640,960],img=new Image();
    if(z[1]>1280)widths.push(1280);
    if(fmt==='avif')widths.push(z[1]);
    img.alt=r.name;img.decoding='async';if(low)img.fetchPriority='low';
    img.sizes=initialPic.sizes||'(min-width:720px) 680px, 100vw';
    img.srcset=widths.map(function(w){return sized(k,w,fmt,z)+' '+w+'w'}).join(', ');
    img.src=sized(k,960,fmt,z);
    return img;
  }
  function later(i) {
    clearTimeout(warmTimer);
    var c=navigator.connection,s=shots[i+1],then=order;
    if (!s||s.video||!c||c.saveData||c.effectiveType!=='4g'||!(c.downlink>=5)) return;
    warmTimer=setTimeout(function(){
      if(then!==order || document.hidden || c.saveData || c.effectiveType!=='4g' || !(c.downlink>=5) || warm && !warm.img.complete)return;
      warm={src:s.src,img:stage(s,true)};
    },540);
  }
  var initialPic=fig.querySelector('img'); if(!initialPic||!initialPic.decode) return;
  initialPic.decode().then(function(){ if(!order)later(cover); },function(){});
  function clipFailure(v,btn){
      if(!v.error||!fig.contains(v)||!btn.classList.contains('on')||v.error.code===1) return;
      var es=ES;
         let block=document.createElement('div');block.className='on-failure'
         block.style.cssText='display:grid;height:100%;grid-template-rows:minmax(0,1fr) auto;background:var(--paper-2);'
         const poster=new Image();poster.alt='';poster.onerror=function(){poster.style.visibility='hidden'};poster.src=v.poster;poster.style.cssText='display:block;object-fit:contain;background:#1a1613;min-height:0'
         const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 8px 5px 12px;font-size:14px;line-height:1.28;font-weight:500'
         const msg=document.createElement('span');msg.setAttribute('role','status');msg.textContent=es?'No se cargó el video.':'The video didn’t load.'
         const retry=document.createElement('button');retry.type='button';retry.textContent=es?'Reintentar':'Try again';retry.style.cssText='flex:none;min-height:44px;border:0;border-radius:999px;padding:0 14px;font:600 14px var(--sans);color:#fff;background:#9d502c'
         row.append(msg,retry);block.append(poster,row);v.style.display='none';fig.appendChild(block);

      retry.addEventListener('click',function(){
        if(!block.isConnected||!btn.classList.contains('on')) return;
        btn.click();
        var next=fig.querySelector('video');
        if(next)next.focus({preventScroll:true});
      });
    }
  function choose(b,p,i,mini){
    var n=++order; delayedMini=null; said.textContent='';
    clearTimeout(warmTimer); if(window.azClipOff)window.azClipOff(D.querySelector('.clip-line'));
    if(i===cover){fig.replaceChildren(original); later(cover);return}
    if(p.video){
      var v=D.createElement('video'); v.controls=true; v.muted=true;
      v.playsInline=true; v.autoplay=true; if(mini&&mini.naturalWidth)v.poster=mini.currentSrc||mini.src;
      var posterSet=setFor(p.poster);
      var poster=image(posterSet?sized(p.poster,960,format(),posterSet):abs(p.poster));
      poster.decode().then(function(){if(n===order&&v.isConnected&&v.readyState<2)v.poster=poster.currentSrc||poster.src},function(){});
      v.addEventListener('error',function(){clipFailure(v,b);},{once:true});
      var hd=D.querySelector('.clip-line'); if(window.azClip)window.azClip(v,abs(p.video),hd);else v.src=abs(p.video); fig.replaceChildren(v);return
    }
    if(mini&&mini.naturalWidth)fig.replaceChildren(mini);
    else delayedMini={button:b,order:n};
    var full=warm&&warm.src===p.src&&(!warm.img.complete||warm.img.naturalWidth)?warm.img:stage(p,false);
    if(warm&&full===warm.img){warm=null;full.fetchPriority='high'}
    full.decode().then(function(){
      if(order!==n)return;
      delayedMini=null;fig.replaceChildren(full);
      later(i);
    },function(){
      if(order!==n)return;
      said.textContent=ES?'La foto no cargó en alta resolución. Toque de nuevo para reintentar.':'The full photo didn’t load. Tap again to retry.';
    });
  }
      var k=0; shots.forEach(function(p,i){ var b=same?row.children[i]:D.createElement('button'); b.type='button'; b.className='thumb'+(p.video?' clip':'')+(i===cover?' on':'');
        if(!p.video) k++; b.setAttribute('aria-label',p.video?(ES?'Video':'Clip'):((ES?'Foto ':'Photo ')+k)); b.setAttribute('aria-pressed',i===cover?'true':'false');
        var thumb=abs(p.video?p.poster:p.src),key=thumb.split("/").pop().replace(/\.jpg$/,""),fp=/^\/photos\/[a-z0-9-]+\.jpg$/.test(thumb)?byThumb[key]&&byThumb[key][0]:null,shortSrc=fp?"/photos/"+key+".160."+fp+".jpg":thumb,wideSrc="/photos/"+key+".320."+fp;
if(!same) b.innerHTML=(fp?'<picture style="display:contents"><source type="image/avif" media="(min-resolution:2.01dppx)" srcset="'+escA(wideSrc)+'.avif">':'')+'<img src="'+escA(shortSrc)+'"'+(fp?' srcset="'+escA(shortSrc)+' 160w, '+escA(wideSrc)+'.jpg 320w" sizes="80px"':'')+' alt="" loading="lazy" decoding="async" width="64" height="64">'+(fp?'</picture>':'')+(p.video?'<i aria-hidden="true"></i>':'');
  var mini,small=b.querySelector('img');
  function storeMini(){
    var preview=image(small.currentSrc||small.src);
    if(preview.complete&&preview.naturalWidth)mini=preview;
    preview.decode().then(function(){
      mini=preview;
      if(delayedMini&&delayedMini.button===b&&order===delayedMini.order){
        delayedMini=null;
        fig.replaceChildren(mini);
      }
    },function(){});
  }
  small.addEventListener('load',storeMini);
  small.addEventListener('error',function(){
    if (small.dataset.retried)return;
    small.dataset.retried='yes';
    var next=new Image(64,64); next.alt='';next.decoding='async';
    b.replaceChild(next,small.closest('picture')||small);
    small=next; small.addEventListener('load',storeMini); small.src=fp?wideSrc+".jpg":thumb;
  });
  if(small.complete&&small.naturalWidth)storeMini();

        b.addEventListener('click',function(){ [].forEach.call(row.children,function(x){ x.classList.toggle('on',x===b); x.setAttribute('aria-pressed',x===b?'true':'false'); });
          choose(b,p,i,mini); });
        if(!same) row.appendChild(b); });
      /* (24 Dec 2026, Site Ideas 308, After A) where you are: "1 / 4" beside the small photos, and the chosen one kept in view */
      var bar=ready?ready.parentNode:D.createElement('div'), num=ready?bar.querySelector('.thumb-n'):D.createElement('span'), said=hid(''); bar.className='thumbs-bar'; num.className='thumb-n'; num.setAttribute('aria-hidden','true'); said.setAttribute('role','status');
      function where(i,say){ num.textContent=(i+1)+' / '+shots.length; if(say) said.textContent=(ES?'Elemento ':'Item ')+(i+1)+(ES?' de ':' of ')+shots.length; }
      [].forEach.call(row.children,function(x,i){ x.addEventListener('click',function(){ where(i,true);
        var l=x.offsetLeft-row.offsetLeft, r2=l+x.offsetWidth; if(l<row.scrollLeft) row.scrollLeft=Math.max(0,l-8); else if(r2>row.scrollLeft+row.clientWidth) row.scrollLeft=r2-row.clientWidth+8; }); });
      where(cover,false); if(!ready){ bar.appendChild(row); bar.appendChild(num); } bar.appendChild(said);
      if(!ready) fig.insertAdjacentElement('afterend',bar);
      sharedStamp(fig,row,bar,shots);
    }
    if(pk){ parentFaces(main); return; }
    /* 228: the two buttons, and a row to the full listing */
    var buttons=function(){
    var opens=r.opensAt&&Date.parse(r.opensAt)>Date.now();
    var held=main.querySelector('.go2[data-own]');   /* (379) the pair stands in the page: its price follows the record, and it goes with a rabbit that is no longer for sale */
    if(held&&(r.status!=='available'||opens)){ [].forEach.call(main.querySelectorAll('.go2[data-own],.ow-more,.ow-ready,.ow-terms,li[data-own]'),function(x){ x.remove(); }); held=null; }
    if(held){ var at=priceOf(r), pay=held.querySelector('.buy'), dep=main.querySelector('.ow-terms b'), says=(ES?'Comprar':'Buy')+' · $'+at;
      if(pay&&pay.textContent!==says){ pay.textContent=says;
        if(dep) dep.textContent=hasDeal(r)?(ES?'El depósito de $50 se resta de los'+NB+'$'+at+'.':'The $50 deposit counts toward the $'+at+'.'):(ES?'Depósito $50 · Quedan $'+(at-50)+' sin'+NB+'descuentos.':'$50 deposit · $'+(at-50)+' left before'+NB+'discounts.'); } }
    if(held) byClock(r);
    var go=mainLink();
    if(r.status==='available'&&!opens&&go&&!main.querySelector('.go2')){
      var p=priceOf(r), box=D.createElement('div'), chev='<i class="chev" aria-hidden="true"></i>';
      box.className='go2'+(p<=50?' one':'');
      box.innerHTML=(p>50?'<a class="go" href="'+HOME+'#r-'+escA(a)+'~reserve">'+(ES?'Reservar':'Reserve')+' · $50</a>':'')+
                    '<a class="go buy" href="'+HOME+'#r-'+escA(a)+'~buy">'+(ES?'Comprar':'Buy')+' · $'+p+'</a>';
      go.parentNode.replaceChild(box,go);
      var rows=main.querySelector('ul.rows');
      if(rows){ var li=D.createElement('li'); li.innerHTML='<a href="'+HOME+'#r-'+escA(a)+'"><span><b>'+(ES?'El anuncio completo':'The full listing')+'</b><small>'+(Date.parse(r.noSpecialsUntil||'')>Date.now()?(ES?'Todas las fotos y el video, y cómo se compra':'Every photo and the clip, and how buying works'):ES?'Todas las fotos y el video, el historial de precios, los pagos':'Every photo and the clip, the price history, payment plans')+'</small></span>'+chev+'</a>'; rows.insertBefore(li,rows.firstChild); }
    }
    };
    buttons();
    /* (29 and 30 Dec 2026) an hour of this rabbit comes while the page is open, awake or asleep: its opening, the end of "one per customer", the day the 20% for a second one starts. The timer and every way back to the page ask how many have passed; the page is written again only when that number has changed */
    var hours=r.status!=='available'?[]:[Date.parse(r.opensAt||''),Date.parse(r.onePerUntil||''),Date.parse(r.noSpecialsUntil||''),r.pairOffFrom?Date.parse(r.pairOffFrom):r.opensAt?Date.parse(r.opensAt)+7*864e5:NaN].filter(function(x){ return x>0; }), alarm=0, passed=-1;
    function turn(){ clearTimeout(alarm); var now=Date.now(), next=0, k=0; hours.forEach(function(x){ if(x<=now) k++; else if(!next||x<next) next=x; });
      if(next) alarm=setTimeout(turn,Math.min(next-now+400,36e5)); if(passed>=0&&k!==passed) try{ rabbitPage(); buttons(); }catch(e){} passed=k; }
    if(hours.length){ turn(); window.addEventListener('pageshow',turn); window.addEventListener('focus',turn); D.addEventListener('visibilitychange',function(){ if(!D.hidden) turn(); }); }
    /* (379) the request sheet is on the front page: the tap is answered at once, and Back finds the button as it was */
    var opening=0;
    function asWas(){ clearTimeout(opening); [].forEach.call(main.querySelectorAll('.go2 a[data-says]'),function(x){ x.textContent=x.getAttribute('data-says'); x.removeAttribute('data-says'); }); }
    main.addEventListener('click',function(e){ var x=e.target.closest&&e.target.closest('.go2 a'); if(!x||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
      asWas(); x.setAttribute('data-says',x.textContent); x.textContent=ES?'Abriendo…':'Opening…'; opening=setTimeout(asWas,9000); });
    window.addEventListener('pageshow',asWas);
    /* 227: who is still here. (Site Idea 426, 29 Dec 2026) Littermates also on the page of a rabbit that is reserved, staying, or sold and still here; the row of others of its
       kind stays with the rabbits that went home. */
    var kept=main.querySelector('.still[data-own]');   /* (379) written in the page: written again only when it no longer says what is true */
    if(kept&&r.status==='available'){ kept.remove(); kept=null; }
    if(r.status!=='available'&&(kept||!main.querySelector('.still'))){
      var avail=R.filter(function(x){ return x&&x.status==='available'&&!x.reservedOn&&!x.wentHome&&!x.keptOn&&priceOf(x)>0&&x!==r&&!(x.opensAt&&Date.parse(x.opensAt)>Date.now()); });
      var mates=avail.filter(function(x){ return x.dob&&x.dob===r.dob&&x.mother===r.mother; }), head;
      if(mates.length) head=ES?('Siguen aquí, de la camada de '+r.name):('Still here from '+r.name+'’s litter');
      else if(r.status==='adopted'){ var fam=/^Holland Lop/i.test(String(r.breed||''))?/^Holland Lop/i:/^Netherland Dwarf/i; mates=avail.filter(function(x){ return fam.test(String(x.breed||'')); }).slice(0,6); head=ES?('A la venta, como '+r.name):('For sale now, like '+r.name); }
      if(kept){ var now=mates.map(function(x){ return slug(x)+' $'+priceOf(x); }).join('|'), was=[].map.call(kept.querySelectorAll('a'),function(x){ return x.getAttribute('href').split('/').pop()+' '+x.querySelector('small').textContent; }).join('|'); if(now===was) return; kept.remove(); }
      if(mates.length){ var sec=D.createElement('section'); sec.className='still';
        sec.innerHTML='<h2>'+escA(tie3(head))+'</h2><ul>'+mates.map(function(x){ var ph=real(x.photo)?'<img src="'+escA(abs(x.photo))+'" alt="" loading="lazy" width="44" height="44">':'';
          return '<li><a href="/'+(ES?'conejos':'rabbits')+'/'+escA(slug(x))+'">'+ph+'<span><b>'+escA(x.name)+'</b><small>$'+priceOf(x)+'</small></span></a></li>'; }).join('')+'</ul>';
        var st=main.querySelector('p.state'); if(st) st.insertAdjacentElement('afterend',sec); }
    }
  }
  function ageAt(dob,when){
    if(!dob||!when) return '';
    var a=Date.parse(dob+'T00:00:00Z'), b=Date.parse(when+'T00:00:00Z');   /* (6 Dec 2026) whole days in UTC: a local midnight is an hour short across a clock change */
    if(isNaN(a)||isNaN(b)||b<a) return '';
    var d=Math.round((b-a)/86400000);
    if(d===0) return 'the day it was born';
    if(d<14)  return d+(d===1?' day old':' days old');
    if(d<56){
      var w=Math.floor(d/7), rem=d%7;
      return w+' week'+(w===1?'':'s')+
             (rem?(', '+rem+' day'+(rem===1?'':'s')):'')+' old';
    }
    var A=new Date(a), B=new Date(b);
    var mo=(B.getUTCFullYear()-A.getUTCFullYear())*12+(B.getUTCMonth()-A.getUTCMonth())-(B.getUTCDate()<A.getUTCDate()?1:0);
    if(mo<12){
      var h=Math.round(d/30.44*2)/2; if(h>11.5) h=11.5;
      var whole=Math.floor(h);
      return (h>whole?whole+'\u00BD':String(whole))+' months old';
    }
    var y=Math.floor(mo/12), rm=mo%12;
    return y+' year'+(y===1?'':'s')+(rm?(', '+rm+' month'+(rm===1?'':'s')):'')+' old';
  }

  function sharedAge(){
    var m=/^\/(rabbits|conejos)\/([a-z0-9-]+?)(?:\.html)?\/?$/.exec(location.pathname);
    if(!m || (m[1]==='conejos')!==ES) return;
    var r=BY[m[2]], facts=D.querySelectorAll('main p.facts'), title=D.querySelector('main h1');
    if(!r || R.filter(function(x){return x && x.name && slug(x)===m[2];}).length!==1 ||
       facts.length!==1 || !title || title.textContent.trim()!==r.name) return;
    var box=facts[0], dob=r.dob, t, line=box.querySelector('[data-today-age]');   /* (382) the page writes it as it opens; from here it is kept true at midnight */
    if(!/^\d{4}-\d{2}-\d{2}$/.test(dob||'')) return;
    var birth=Date.parse(dob+'T00:00:00Z');
    if(!isFinite(birth) || new Date(birth).toISOString().slice(0,10)!==dob) return;
    function agrees(){
      var state=r.status==='available'?'open':r.status==='reserved'?'hold':'';
      if(!state || r.wentHome || r.dob!==dob || !D.querySelector('main p.state .badge.'+state)) return false;
      var copy=box.cloneNode(true), old=copy.querySelector('[data-today-age]');
      if(old) old.remove();
      var time=copy.querySelector('time'), links=D.querySelectorAll('main a[href*="#L"]');
      if(time && (copy.querySelectorAll('time').length!==1 || time.getAttribute('datetime')!==dob)) return false;
      if(links.length!==1 || links[0].getAttribute('href')!==(ES?'/es-litters#L':'/litters#L')+dob) return false;
      var phrase=copy.textContent.split('·').pop().trim().replace(/\s+/g,' '), date=day(dob).replace(/\s+/g,' ');
      return ES?(phrase==='Nacido el '+date||phrase==='Nacida el '+date):phrase==='Born '+date;
    }
    function words(age){
      if(age==='the day it was born') return ES?'Nació hoy':'Born today';
      if(!ES) return age;
      var units={day:'día',days:'días',week:'semana',weeks:'semanas',month:'mes',months:'meses',year:'año',years:'años'};
      var parts=age.replace(/ old$/,'').split(', '), out=[];
      for(var i=0;i<parts.length;i++){
        var p=parts[i].split(' ');
        if(!units[p[1]]) return '';
        out.push(p[0]+NB+units[p[1]]);
      }
      return out.join(' y ');
    }
    function refresh(){
      clearTimeout(t);
      try{
        var today=todayISO(), text=agrees()?words(ageAt(dob,today)):'';
        if(text){
          var next=Date.parse(today+'T07:00:00Z')+86400000-Date.now();
          if(isFinite(next) && next>=0 && next<=86400000){
            t=setTimeout(refresh,next+250);
            if(!line){
              line=D.createElement('span'); line.setAttribute('data-today-age','');
              line.style.display='block';
            }
            if(line.textContent!==' '+text) line.textContent=' '+text;
            if(!line.parentNode) box.appendChild(line);
            return;
          }
        }
      }catch(e){}
      if(line) line.remove();
    }
    D.addEventListener('visibilitychange',function(){if(!D.hidden) refresh();});
    window.addEventListener('pageshow',refresh);
    refresh();
  }
  try{ sharedAge(); }catch(e){}
  try{ rabbitPage(); }catch(e){}
  try{ pageExtras(); }catch(e){}
  /* 407. Only IDs from the two published litterIndex records, cross-checked
     against both sets of child-page litter links. No names or statuses cached. */
  function otherKits(){
    var path=/^\/(rabbits|conejos)\/([a-z0-9-]+?)(?:\.html)?\/?$/.exec(location.pathname);
    if(!path||path[1]!== (ES?'conejos':'rabbits')) return;
    var idsByLitter={"2026-12-07":["mimosa","toast"],"2026-11-26":["almond","caramel","fig","hazelnut","taro"],"2026-11-20":["dumpling","macaron"],"2026-11-19":["boba","meringue","plum","sesame"],"2026-11-05":["ginger","marigold","sunflower"],"2026-10-28":["cinnabun","cocoa","cookie","crumb","mochi","pepper","snickerdoodle","sprinkles"],"2026-10-21":["espresso","lavender","licorice","malbec","poppyseed","sage","truffle"],"2026-10-19":["blueberry","chai","juniper"],"2026-09-27":["churro","coconut","dollop","marmalade","oatmeal","pancake","snowcone"],"2026-09-18":["latte","mocha","nutmeg"],"2026-08-27":["biscuit","honey","maple","marshmallow","pecan","toffee"],"2026-07-28":["butterscotch","cloud","sundae","teddy"]};
    var prefix=ES?'/es-litters#L':'/litters#L';
    var links=D.querySelectorAll('main ul.rows li > a[href^="'+prefix+'"]');
    if(links.length!==1) return;
    var link=links[0], born=link.getAttribute('href').slice(prefix.length);
    var ids=Object.prototype.hasOwnProperty.call(idsByLitter,born)&&idsByLitter[born];
    if(!ids||ids.indexOf(path[2])<0||!link.querySelector('.chev')) return;
    var host=link.parentNode, head, toggle, list, last='';
    function eligible(){
      var unique=Object.create(null), now=Date.now();
      R.forEach(function(item){
        if(!item||!item.name) return;
        var key=slug(item);
        unique[key]=unique[key]===undefined?item:null;
      });
      var me=unique[path[2]];
      // 227 and 426 show them with their faces and prices on every page whose rabbit is not for sale.
      if(!me||me.dob!==born||me.status!=='available'||!me.mother) return [];
      return ids.filter(function(id){
        var x=unique[id];
        return x&&x!==me&&x.status==='available'&&x.dob===born&&x.mother===me.mother&&
          (!x.opensAt||Date.parse(x.opensAt)<=now);
      }).map(function(id){return [id,unique[id].name];});
    }
    var alarm=0;
    function refresh(){
      clearTimeout(alarm); var now=Date.now(), soon=0; R.forEach(function(x){ if(!x||x.status!=='available'||ids.indexOf(slug(x))<0) return; var at=Date.parse(x.opensAt||''); if(at>now&&(!soon||at<soon)) soon=at; });
      if(soon) alarm=setTimeout(refresh,Math.min(soon-now+400,36e5));   /* (30 Dec 2026) the next opening in this litter, for a page that stays open */
      var rows=eligible(), sig=JSON.stringify(rows);
      if(sig===last) return;
      last=sig;
      if(!rows.length){
        if(head){host.insertBefore(link,head); head.remove(); list.remove(); head=null;}
        return;
      }
      if(!head){
        if(!D.getElementById('mateStyle')){
          var st=D.createElement('style'); st.id='mateStyle';
          st.textContent='.rows .mateHead{display:grid;grid-template-columns:minmax(0,1fr) auto 18px;align-items:center;position:relative;column-gap:3px}.rows .mateHead>a{padding-right:0}'+
          '.rows .mateHead .chev{position:absolute;right:2px}.rows .mateHead .chev:after{content:"";position:absolute;inset:-5px}'+
          '#mateToggle{min-height:44px;min-width:44px;padding:2px 4px;background:var(--paper-2);border:1px solid var(--line);border-radius:10px;color:var(--brick-dk);font:600 14px/1.15 var(--sans);white-space:pre-line;cursor:pointer}'+
          '#mateToggle:before{content:attr(data-count);display:block;visibility:hidden;overflow:hidden;height:0}#mateToggle:focus-visible,#mateLinks a:focus-visible{outline:2px solid currentColor;outline-offset:-2px}'+
          '#mateLinks:not([hidden]){display:flex;flex-wrap:wrap;gap:8px;padding:0 0 10px}'+
          '#mateLinks a{flex:1 1 112px;min-width:0;min-height:44px;padding:7px 5px;justify-content:center;text-align:center;overflow-wrap:anywhere;background:var(--paper-2);border-radius:10px}';
          D.head.appendChild(st);
        }
        head=D.createElement('div'); head.className='mateHead';
        toggle=D.createElement('button'); toggle.type='button'; toggle.id='mateToggle';
        list=D.createElement('div'); list.id='mateLinks'; list.hidden=true;
        toggle.setAttribute('aria-controls',list.id); toggle.setAttribute('aria-expanded','false');
        host.insertBefore(head,link); head.appendChild(link); head.appendChild(toggle); host.appendChild(list);
        toggle.addEventListener('click',function(){
          refresh(); if(!head){link.focus();return;}
          list.hidden=!list.hidden; toggle.setAttribute('aria-expanded',String(!list.hidden)); label();
        });
        list.addEventListener('click',function(evt){
          if(JSON.stringify(eligible())!==last){evt.preventDefault(); refresh(); (head?toggle:link).focus();}
        });
      }
      list.textContent='';
      rows.forEach(function(row){
        var a=D.createElement('a'); a.href='/'+path[1]+'/'+row[0]; a.textContent=row[1]; list.appendChild(a);
      });
      label();
    }
    function label(){
      var n=list.childElementCount;
      var short=ES?n+' más\n'+(n===1?'disponible':'disponibles'):n+' more\navailable';
      var show=ES?(n===1?'Ver 1 más disponible en esta camada':'Ver '+n+' más disponibles en esta camada'):'See '+n+' more available from this litter';
      toggle.setAttribute('data-count',short);
      toggle.textContent=list.hidden?short:(ES?'Ocultar':'Hide');
      toggle.setAttribute('aria-label',list.hidden?show:(ES?'Ocultar los otros conejos':'Hide the other rabbits'));
    }
    refresh();
    host.addEventListener('keydown',function(evt){
      if(evt.key==='Escape'&&head&&!list.hidden){
        list.hidden=true;toggle.setAttribute('aria-expanded','false');label();toggle.focus();
      }
    });
    window.addEventListener('pageshow',refresh);
    window.addEventListener('focus',refresh);
    D.addEventListener('visibilitychange',function(){if(!D.hidden)refresh();});
  }
  try{otherKits();}catch(e){}
  try{ which(); }catch(e){}
})();
