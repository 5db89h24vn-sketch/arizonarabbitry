/* vote.js: the family vote (Site Idea 209, approved by William 19 Nov 2026; built 30 Dec 2026). The pages /vote and /es-vote.
   With no vote in the address the page makes one: tick two to four rabbits, and it gives a link. With ?v=<id> it is the page the
   family opens: each phone picks one, and sees the count after its own pick, so that nobody's pick follows the others'.
   Names, breeds and photos stand in the page (the site's last pass writes them); the price and the state come from rabbits.js by the
   listing's own rules (now.js). Nothing is typed and nobody is named. The counts are kept by /api/vote for seven days. */
(function(){
  'use strict';
  var D=document, J=D.getElementById('fvData'); if(!J) return;
  var ES=(D.documentElement.getAttribute('lang')||'').slice(0,2)==='es', NB='\u00a0', P={}; try{ P=JSON.parse(J.textContent)||{}; }catch(e){ return; }
  var AR=window.ARNow, R={}; if(typeof RABBITS!=='undefined'&&Array.isArray(RABBITS)&&AR) RABBITS.forEach(function(r){ if(r&&r.name) R[AR.slug(r)]=r; });
  var T=ES?{pick:'Este',mine:'Elegido',held:'Reservado',gone:'Ya se fue a'+NB+'casa',two:'Elija de dos a'+NB+'cuatro.',more:'Elija uno'+NB+'más.',four:'Cuatro es el'+NB+'máximo.',fail:'No se pudo. Inténtelo de'+NB+'nuevo.',busy:'Un momento…',copied:'Copiado.',share:'¿Cuál conejo elegiría?',full:'Esta votación ya está'+NB+'llena.',
        n:function(n){ return n?(n===1?'Ya eligió 1 persona. ':'Ya eligieron '+n+' personas. ')+'Verá los votos después del'+NB+'suyo.':'Aún no elige nadie. Verá los votos después del'+NB+'suyo.'; },open:function(a){ return 'Ver el anuncio de'+NB+a; },tie:function(a){ return 'Van empatados '+a+'.'; },votes:function(a,n){ return a+': '+n+(n===1?' voto':' votos'); },and:' y '}
      :{pick:'This one',mine:'Your pick',held:'Reserved',gone:'Went'+NB+'home',two:'Pick two to'+NB+'four.',more:'Pick one'+NB+'more.',four:'Four is the'+NB+'most.',fail:'That didn’t go through. Try'+NB+'again.',busy:'One moment…',copied:'Copied.',share:'Which rabbit would you pick?',full:'This vote is full'+NB+'already.',
        n:function(n){ return n?(n===1?'1 person has picked. ':n+' people have picked. ')+'You’ll see the votes after'+NB+'yours.':'Nobody has picked yet. You’ll see the votes after'+NB+'yours.'; },open:function(a){ return 'Open '+a+'’s'+NB+'listing'; },tie:function(a){ return 'It’s a tie between '+a+'.'; },votes:function(a,n){ return a+': '+n+(n===1?' vote':' votes'); },and:' and '};
  /* What this phone keeps: its random number, and which vote it made. A browser that keeps nothing (its storage is full, or closed to pages) leaves both to the tab itself, where they stand through a reload:
     the one who made the link still gets its Share and Copy, and a phone still counts once. */
  function tab(){ try{ var o=JSON.parse((/^arfv:(.*)$/.exec(window.name||'')||[])[1]||'null'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
  function get(k){ var s=['localStorage','sessionStorage']; for(var i=0;i<2;i++) try{ var v=window[s[i]].getItem(k); if(v!=null) return v; }catch(e){} return typeof tab()[k]==='string'?tab()[k]:null; }
  function set(k,v){ var s=['localStorage','sessionStorage']; for(var i=0;i<2;i++) try{ window[s[i]].setItem(k,v); if(window[s[i]].getItem(k)===v) return; }catch(e){} var o=tab(); o[k]=v; try{ window.name='arfv:'+JSON.stringify(o); }catch(e){} }
  /* Which votes this phone made: a mark of its own for every link, for eight days (the vote itself lives seven). A new link never rests on the mark of an older one: when the browser takes no more writes, the old mark stands and the new one is in the tab. */
  var MADE='arVoteMade:'; function made(id){ set(MADE+id,String(Date.now()+8*864e5)); } function isMade(id){ return +get(MADE+id)>Date.now(); }
  ['localStorage','sessionStorage'].forEach(function(s){ try{ for(var S=window[s],i=S.length-1;i>=0;i--){ var k=S.key(i)||''; if(k==='arVoteMade'||(k.indexOf(MADE)===0&&!(+S.getItem(k)>Date.now()))) S.removeItem(k); } }catch(e){} });
  function el(tag,cls,text){ var x=D.createElement(tag); if(cls) x.className=cls; if(text!=null) x.textContent=text; return x; } function by(id){ return D.getElementById(id); }
  var token=get('arVoteToken'); if(!/^[0-9a-f]{32}$/.test(token||'')){ var a=new Uint8Array(16); (window.crypto||{getRandomValues:function(b){ for(var i=0;i<b.length;i++) b[i]=Math.random()*256; }}).getRandomValues(a); token=[].map.call(a,function(b){ return ('0'+b.toString(16)).slice(-2); }).join(''); set('arVoteToken',token); }
  function ask(body){ return fetch('/api/vote',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(body)}).then(function(r){ return r.json(); }); }
  var MON=ES?['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], LONG=ES?['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']:['January','February','March','April','May','June','July','August','September','October','November','December'];
  function az(ms){ var d=new Date(ms-7*36e5); return {d:d.getUTCDate(),m:d.getUTCMonth(),h:d.getUTCHours(),i:d.getUTCMinutes()}; }      /* Arizona keeps one offset all year */
  function sale(r){ return !!r&&r.status==='available'&&+r.price>0; }
  function opens(r){ var t=Date.parse(r&&r.opensAt||''); if(!(t>Date.now())) return ''; var x=az(t); if(!x.m&&x.d===1&&!x.h&&!x.i) return ES?'A la venta en Año'+NB+'Nuevo':'On sale at midnight, New'+NB+'Year’s'+NB+'Eve';
    var hr=((x.h%12)||12)+(x.i?':'+('0'+x.i).slice(-2):'')+NB+(ES?(x.h<12?'a.':'p.')+NB+'m.':(x.h<12?'AM':'PM')); return ES?'A la venta el'+NB+x.d+NB+MON[x.m]+', '+hr:'On sale'+NB+x.d+NB+MON[x.m]+', '+hr; }
  function face(s){ var p=P[s], im=el('img'); im.src=p.s; im.alt=''; im.width=640; im.height=480; im.decoding='async'; return im; }
  /* the words under a photo: the price, and the hour while it is ahead. They are written again when an hour comes, and when the page is looked at again (a phone asleep over midnight) */
  var boxes=[], hour=0; function facts(box,s){ var f=el('span','fv-f1'); box.appendChild(f); boxes.push([f,s]); words(f,s); }
  function words(box,s){ var p=P[s], r=R[s]; box.textContent=''; box.appendChild(el('b',p.n.length>10?'l':'',p.n)); box.appendChild(el('small','',p.b)); if(sale(r)){ var m=el('span','fv-p'); if(AR.hasDeal(r)){ m.appendChild(el('s','','$'+(+r.wasPrice))); m.appendChild(D.createTextNode(' ')); } m.appendChild(D.createTextNode('$'+AR.priceOf(r))); box.appendChild(m); var o=opens(r); if(o) box.appendChild(el('small','fv-o',o)); } }
  function hours(){ boxes=boxes.filter(function(x){ return x[0].isConnected; }); boxes.forEach(function(x){ words(x[0],x[1]); }); clearTimeout(hour); var t=boxes.map(function(x){ return Date.parse((R[x[1]]||{}).opensAt||''); }).filter(function(x){ return x>Date.now(); }).sort(function(a,b){ return a-b; })[0]; if(t&&t-Date.now()<2e9) hour=setTimeout(hours,t-Date.now()+300); }
  D.addEventListener('visibilitychange',function(){ if(!D.hidden) hours(); }); window.addEventListener('pageshow',hours); window.addEventListener('focus',hours);

  /* ---- making one ---- */
  function maker(){
    var list=by('fvPick'), go=by('fvGo'), hint=by('fvHint'), on=[], all=(typeof RABBITS!=='undefined'?RABBITS:[]).map(function(r){ return AR?AR.slug(r):''; }).filter(function(s){ return P[s]&&sale(R[s]); }), first=(/^#([a-z][a-z0-9-]{1,60})$/.exec(location.hash||'')||[])[1];
    if(first&&all.indexOf(first)>=0){ on=[first]; all=[first].concat(all.filter(function(s){ return s!==first; })); }
    if(all.length<2){ by('fvNone').hidden=false; go.parentNode.hidden=true; list.hidden=true; return; }
    list.textContent=''; all.forEach(function(s){ var li=el('li'), b=el('button','fv-c'); b.type='button'; b.setAttribute('data-s',s); var ph=el('span','fv-ph'); ph.appendChild(face(s)); ph.appendChild(el('i','fv-t')); b.appendChild(ph); facts(b,s); li.appendChild(b); list.appendChild(li);
      b.addEventListener('click',function(){ var i=on.indexOf(s); if(i>=0) on.splice(i,1); else if(on.length<4) on.push(s); else { hint.textContent=T.four; return; } paint(); }); });
    function paint(){ [].forEach.call(list.querySelectorAll('.fv-c'),function(b){ var y=on.indexOf(b.getAttribute('data-s'))>=0; b.setAttribute('aria-pressed',String(y)); }); go.disabled=on.length<2; hint.textContent=on.length===0?T.two:on.length===1?T.more:on.length===4?T.four:''; }
    go.addEventListener('click',function(){ if(on.length<2||go.getAttribute('aria-busy')==='true') return; go.setAttribute('aria-busy','true'); hint.textContent=T.busy;
      ask({make:on}).then(function(x){ if(!x||!x.ok) throw x; made(x.id); location.href=location.pathname+'?v='+x.id; }).catch(function(x){ go.removeAttribute('aria-busy'); hint.textContent=T.fail; }); });
    window.addEventListener('pageshow',function(){ go.removeAttribute('aria-busy'); paint(); });      /* back from the vote: the ticks stand, and the button works again */
    paint(); hours();
  }

  /* ---- the family's page ---- */
  function family(id){
    var list=by('fvList'), said=by('fvSaid'), sum=by('fvSum'), now=null, busy=false, link=location.origin+(ES?'/es-vote':'/vote')+'?v='+id;
    [].forEach.call(D.querySelectorAll('.topline .lang-link,.site-foot a[data-lang-switch]'),function(a){ a.setAttribute('href',(ES?'/vote':'/es-vote')+'?v='+id); });
    if(isMade(id)){ var sd=by('fvSend'), ok=by('fvCopied'); sd.hidden=false; by('fvAsk').hidden=true; var sh=by('fvShare');
      function copy(){ var done=function(){ ok.textContent=T.copied; }; if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done,show); else show(); } function show(){ ok.textContent=link; }
      if(navigator.share) sh.addEventListener('click',function(){ navigator.share({title:T.share,text:T.share,url:link}).catch(function(e){ if(!e||e.name!=='AbortError') copy(); }); }); else sh.hidden=true;
      by('fvCopy').addEventListener('click',copy); }
    function over(){ D.documentElement.setAttribute('data-fv','over'); }
    function draw(x){ now=x; var known=x.rabbits.filter(function(s){ return P[s]; }); if(known.length<2){ over(); return; }
      if(list.getAttribute('data-id')!==id){ list.textContent=''; list.setAttribute('data-id',id); list.setAttribute('data-n',known.length); list.setAttribute('aria-busy','false'); known.forEach(function(s){ var li=el('li','fv-c'), ph=el('a','fv-ph'); ph.href=(ES?'/conejos/':'/rabbits/')+s; ph.setAttribute('aria-label',T.open(P[s].n)); ph.appendChild(face(s)); li.appendChild(ph); facts(li,s);
          var b=el('button','fv-b'); b.type='button'; b.setAttribute('data-s',s); b.addEventListener('click',function(){ pick(s); }); li.appendChild(b); list.appendChild(li); }); hours(); }
      [].forEach.call(list.querySelectorAll('.fv-b'),function(b){ var s=b.getAttribute('data-s'), r=R[s], y=x.mine===s, off=!!r&&r.status!=='available'; b.className='fv-b'+(y?' on':''); b.setAttribute('aria-pressed',String(y)); b.disabled=off&&!y; b.textContent=y?T.mine:off?(r.status==='reserved'?T.held:T.gone):T.pick; b.setAttribute('aria-label',b.textContent+', '+P[s].n); });
      if(!x.mine||!x.votes){ said.textContent=T.n(x.n); sum.hidden=true; return; }
      said.textContent=''; var most=Math.max.apply(null,known.map(function(s){ return x.votes[s]||0; })), top=known.filter(function(s){ return (x.votes[s]||0)===most; }), rows=by('fvRows'); rows.textContent='';
      known.slice().sort(function(a,b){ return (x.votes[b]||0)-(x.votes[a]||0)||known.indexOf(a)-known.indexOf(b); }).forEach(function(s){ var n=x.votes[s]||0, li=el('li',n===most?'top':''), im=face(s), bar=el('i','fv-bar'), f=el('i'); im.className='fv-f'; f.style.width=(most?Math.round(n/most*100):0)+'%'; bar.appendChild(f); li.appendChild(im); li.appendChild(el('b','',P[s].n)); li.appendChild(bar); li.appendChild(el('span','',String(n))); li.setAttribute('aria-label',T.votes(P[s].n,n)); rows.appendChild(li); });
      var lead=by('fvLead'); lead.textContent=''; if(top.length>1) lead.appendChild(el('p','fv-tie',T.tie(top.length>2?top.slice(0,-1).map(function(s){ return P[s].n; }).join(', ')+T.and+P[top[top.length-1]].n:P[top[0]].n+T.and+P[top[1]].n)));
      top.slice(0,2).forEach(function(s){ var a=el('a','fv-go',T.open(P[s].n)); a.href=(ES?'/es':'/')+'#r-'+s; a.appendChild(el('i','chev')); lead.appendChild(a); }); sum.hidden=false; }
    function pick(s){ if(busy||(now&&now.mine===s)) return; busy=true; var was=now; draw({rabbits:was.rabbits,n:was.n,mine:s,votes:null}); said.textContent=T.busy;
      ask({pick:s,id:id,token:token}).then(function(x){ busy=false; if(x&&x.why==='over'){ over(); return; } if(!x||!x.ok) throw x; draw(x); seen(); }).catch(function(x){ busy=false; draw(was); said.textContent=x&&x.why==='full'?T.full:T.fail; }); }
    function look(first){ if(busy) return; ask({look:id,token:token}).then(function(x){ if(x&&x.why==='over'){ over(); return; } if(!x||!x.ok) throw x; if(!busy){ draw(x); if(first){ var u=by('fvUntil'), z=az(x.until); u.textContent=u.textContent.replace('{day}',ES?z.d+' de '+LONG[z.m]:z.d+NB+LONG[z.m]); by('fvNote').hidden=false; seen(); } } }).catch(function(){ if(!first) return; list.textContent=''; said.textContent=T.fail; var b=by('fvAgain'); b.hidden=false; b.onclick=function(){ b.hidden=true; said.textContent=T.busy; look(true); }; }); }
    /* the count goes on by itself for ten minutes after the last tap, while the page is on the screen */
    var end=0, tick=0; function seen(){ end=Date.now()+6e5; if(!tick) tick=setInterval(function(){ if(Date.now()>end){ clearInterval(tick); tick=0; return; } if(!D.hidden) look(false); },3e4); }
    D.addEventListener('visibilitychange',function(){ if(!D.hidden&&now){ look(false); seen(); } }); look(true);
  }
  var v=(/[?&]v=([A-HJ-NP-Z2-9]{8})(?:&|$)/.exec(location.search||'')||[])[1];
  if(D.documentElement.getAttribute('data-fv')==='make') maker(); else if(v) family(v); else D.documentElement.setAttribute('data-fv','over');
})();
