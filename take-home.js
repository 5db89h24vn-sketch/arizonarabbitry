/* THE TAKE-HOME RECORD (Site Idea 88; approved by William, 30 Oct 2026). What the breeder and the buyer went through together on the day a rabbit goes home, on one page the
   buyer keeps. Everything typed here stays in this browser; the PDF is made on this device and handed to its own Save and Send menu. Nothing is sent to the site.
   A thing nobody filled in says "Not recorded".
   A PDF belongs to the answers it was made from (`turn`): any change, a cleared record and another rabbit take the old one away, also while the phone's menu is still open.
   TWO TABS ARE ONE RECORD (30 Dec 2026; found by Codex): `raw` is the record as this tab last read or wrote it. When another tab changes or clears it, this one shows the newest at once and its PDF and an
   open "Tap again to clear it" are gone; and before anything is typed, written, saved, downloaded or cleared here the two are compared, so a tab left open can never bring back what was cleared, nor hand
   out an old PDF, nor clear what is newer.
   WHAT THE BROWSER WOULD NOT DO IS SAID (30 Dec 2026; Codex again): an answer it could not keep stays on the page, also after another rabbit was open, and the line under the button says so (`lost`),
   unless another tab has changed or cleared that rabbit's record since (`base`: the record each unkept answer was written on);
   "Cleared" is said only when a second look finds nothing left; when the browser will not let it look, it says that. */
(function(){
 'use strict';
 var D=document, box=D.getElementById('recData'), form=D.getElementById('rec'), pick=D.getElementById('recPick'); if(!box||!form||!pick) return;
 var ES=D.documentElement.lang==='es', W=function(e,s){ return ES?s:e; }, A={}; try{ A=JSON.parse(box.textContent); }catch(e){}
 var $=function(id){ return D.getElementById(id); }, who='', R=null, clear=$('recClear'), was=clear.textContent, FOUR=['ears','teeth','eyes','coat'], held={}, lost={}, base={}, turn=0, url='', ask=null, raw=null;
 var today=function(){ return new Date(Date.now()-7*3600*1000).toISOString().slice(0,10); };
 function read(k){ if(lost[k]&&held[k]) return held[k]; try{ return JSON.parse(localStorage.getItem('arRecord:'+k)||'null'); }catch(e){ return held[k]||null; } }
 function now(){ try{ return localStorage.getItem('arRecord:'+who)||null; }catch(e){ return raw; } }      /* a browser that keeps nothing has no other tab to agree with */
 function keep(){ if(!who) return; held[who]=R; var s=JSON.stringify(R), n='arRecord:'+who, ok=false; try{ localStorage.setItem(n,s); ok=localStorage.getItem(n)===s; }catch(e){} if(ok) raw=s; lost[who]=!ok; }
 function wipe(){ var n='arRecord:'+who, left=function(){ try{ return localStorage.getItem(n)||''; }catch(e){ return null; } }, l; try{ localStorage.removeItem(n); }catch(e){} l=left(); if(l!=='') try{ localStorage.setItem(n,''); l=left(); }catch(e){} return l===''?1:l===null?-1:0; }      /* 1: a second look finds nothing; 0: the answers are still there; -1: the browser would not let it look */
 function notes(){ return [lost[who]?W('This browser could not keep the last answer. Save the PDF before you leave this page.','Este navegador no pudo guardar la \u00faltima respuesta. Guarde el PDF antes de salir de esta p\u00e1gina.'):'',missing()].filter(Boolean).join(' '); }
 function tell(s){ var e=$('recSaid'); if(e.textContent!==s) e.textContent=s; }
 function drop(){ var g=$('recGet'); turn++; g.hidden=true; g.removeAttribute('href'); g.removeAttribute('download'); if(url) URL.revokeObjectURL(url); url=''; tell(R?notes():''); }
 function num(v){ var n=parseFloat(String(v==null?'':v).replace(',','.').replace(/[^0-9.]/g,'').replace(/^(\d*\.?)(.*)$/,function(m,a,b){ return a+b.replace(/\./g,''); })); return n>0?String(n):''; }      /* a weight is a plain number or it is blank: what the page shows is what the PDF says */
 function unask(){ if(!ask) return; clearTimeout(ask.t); ask=null; $('recClear').textContent=was; }
 function fresh(k){ var r=read(k); if(!r||typeof r!=='object') r=blank(); if(!r.note) r.note={}; if(!/^\d{4}-\d\d-\d\d$/.test(r.day||'')) r.day=today(); r.lb=num(r.lb); r.oz=num(r.oz); return r; }
 function sync(){ if(!who||now()===raw) return false; raw=now(); held[who]=null; lost[who]=false; R=fresh(who); drop(); unask(); paint(); tell(raw===null?W('Cleared in your other tab.','Se borr\u00f3 en su otra pesta\u00f1a.'):W('Updated from your other tab.','Se actualiz\u00f3 desde su otra pesta\u00f1a.')); return true; }      /* true: another tab was here, and this one shows the newest now */
 function blank(){ return {day:today(),ears:'',teeth:'',eyes:'',coat:'',note:{},lb:'',oz:'',food:'',sheet:0,talk:''}; }
 function paint(){
  FOUR.forEach(function(k){ [].forEach.call(form.querySelectorAll('[data-k="'+k+'"]'),function(b){ b.setAttribute('aria-pressed',String(R[k]===b.getAttribute('data-v'))); }); var n=$('rec-'+k); n.hidden=R[k]!=='note'; n.value=(R.note||{})[k]||''; });
  $('recLb').value=R.lb||''; $('recOz').value=R.oz||''; $('recFood').value=R.food||''; $('recTalk').value=R.talk||''; $('recSheet').checked=!!R.sheet; $('recDay').value=R.day||'';
 }
 function show(){
  var k=''; try{ k=decodeURIComponent((location.hash||'').slice(1)); }catch(e){} if(!Object.prototype.hasOwnProperty.call(A,k)) k='';
  drop(); unask(); if(who) base[who]=raw; who=k; pick.hidden=!!k; form.hidden=!k; if(!k){ R=null; return; }
  var a=A[k], n, said=''; raw=base[k]||null; n=now(); if(lost[k]&&n!==raw){ held[k]=null; lost[k]=false; said=n===null?W('Cleared in your other tab.','Se borr\u00f3 en su otra pesta\u00f1a.'):W('Updated from your other tab.','Se actualiz\u00f3 desde su otra pesta\u00f1a.'); } raw=n; R=fresh(k);      /* an answer this browser could not keep comes back only over the record it was written on: another tab's newer one, or its clearing, stands */
  $('recName').textContent=a.n; $('recFacts').textContent=a.c?a.b+' \u00b7 '+a.c:a.b; $('recBorn').textContent=a.d?a.l+' '+a.d:''; var i=$('recFace'); if(a.s){ i.src=a.s; i.hidden=false; } else i.hidden=true; paint(); tell(said||notes());
 }
 form.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-k]'); if(!b||sync()) return; var k=b.getAttribute('data-k'), v=b.getAttribute('data-v'); R[k]=R[k]===v?'':v; paint(); keep(); drop(); unask(); if(R[k]==='note') $('rec-'+k).focus();
 });
 form.addEventListener('beforeinput',function(){ sync(); });      /* the newest stands in the field before the letter goes in, so the letter joins the newest and not what another tab has changed or cleared */
 form.addEventListener('input',function(e){
  var t=e.target, id=t.id, typed=t.type==='checkbox'?t.checked:t.value;
  if(sync()){ if(t.type==='checkbox') t.checked=typed; else if(t.type==='date') t.value=typed; else { tell(W('This changed in your other tab, so the newest is shown. Please type that again.','Esto cambi\u00f3 en su otra pesta\u00f1a, as\u00ed que se muestra lo m\u00e1s reciente. Escr\u00edbalo otra vez, por favor.')); return; } }      /* a tick and a day are whole choices and stay; words typed over an old text would bring the old text back */
  if(/^rec-/.test(id)){ var nk=id.slice(4); R.note[nk]=typed; if(R[nk]!=='note'){ R[nk]='note'; paint(); } } else if(id==='recLb'||id==='recOz'){ var v=t.value.replace(',','.').replace(/[^0-9.]/g,'').replace(/^(\d*\.?)(.*)$/,function(m,a,b){ return a+b.replace(/\./g,''); }); if(v!==t.value) t.value=v; R[id==='recLb'?'lb':'oz']=v; } else if(id==='recFood') R.food=t.value; else if(id==='recTalk') R.talk=t.value; else if(id==='recSheet') R.sheet=t.checked?1:0; else if(id==='recDay') R.day=t.value;
  keep(); drop(); unask();
 });
 form.addEventListener('change',function(e){ var id=e.target.id, k=id==='recLb'?'lb':id==='recOz'?'oz':''; if(k&&!sync()&&num(R[k])!==R[k]){ R[k]=e.target.value=num(R[k]); keep(); drop(); unask(); } });
 form.addEventListener('submit',function(e){ e.preventDefault(); if(!sync()) save(); });
 window.addEventListener('storage',function(e){ if(e.key===null||e.key==='arRecord:'+who) sync(); });
 ['pageshow','focus'].forEach(function(n){ window.addEventListener(n,sync); }); D.addEventListener('visibilitychange',function(){ if(!D.hidden) sync(); });      /* a tab the phone had put to sleep looks before anybody reads it */
 $('recGet').addEventListener('click',function(e){ if(sync()||!$('recGet').getAttribute('href')) e.preventDefault(); });      /* the old PDF is never handed out: the tab looks first */
 clear.addEventListener('click',function(){      /* the second tap clears only the rabbit, and only the answers, that the first tap asked about */
  if(sync()) return;
  if(!ask||ask.who!==who||ask.turn!==turn){ unask(); ask={who:who,turn:turn,t:setTimeout(unask,4000)}; clear.textContent=W('Tap again to clear it','Toque otra vez para borrarla'); return; }
  unask(); var g=wipe(); if(g<0&&raw!==null){ tell(W('This browser would not let the page look, so the answers may still be on this device. Try again, or clear this site\u2019s data in the browser\u2019s settings.','Este navegador no dej\u00f3 que la p\u00e1gina lo comprobara, as\u00ed que las respuestas pueden seguir en este aparato. Intente otra vez, o borre los datos de este sitio en los ajustes del navegador.')); return; }
  if(!g){ tell(W('This browser would not clear it: the answers are still on this device. Try again, or clear this site\u2019s data in the browser\u2019s settings.','Este navegador no quiso borrarla: las respuestas siguen en este aparato. Intente otra vez, o borre los datos de este sitio en los ajustes del navegador.')); return; }
  held[who]=null; lost[who]=false; R=blank(); raw=g>0?now():null; drop(); paint(); tell(g>0?W('Cleared.','Borrada.'):W('Cleared on this page. This browser would not let it look for an older copy.','Borrada en esta p\u00e1gina. El navegador no dej\u00f3 buscar una copia anterior.')); });      /* g below 0 here: nothing was ever kept, so only the page had them */
 window.addEventListener('hashchange',function(){ show(); window.scrollTo(0,0); var h=$('content'); if(h) h.focus({preventScroll:true}); });

 /* ------------------------------------------------------------------ the PDF, written here: one Letter page (more when the notes are long), the two plain fonts every reader has */
 var H='278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ').map(Number),
     B='278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ').map(Number);
 var MARK={'\u2019':146,'\u2018':145,'\u201c':147,'\u201d':148,'\u2013':150,'\u2014':151,'\u2022':149,'\u2026':133,'\u20ac':128,'\u00a0':32};
 var can1=function(c){ var n=c.charCodeAt(0); return c==='\n'||(n>=32&&n<127)||(n>=161&&n<256)||!!MARK[c]; }, whole=function(s){ s=String(s==null?'':s).replace(/\r\n?/g,'\n').replace(/\t/g,' '); return s.normalize?s.normalize('NFC'):s; };      /* n and a loose tilde are one letter */
 var missing=function(){ var L=[], s=[R.food,R.talk].concat(FOUR.map(function(k){ return R[k]==='note'?(R.note||{})[k]:''; })).map(whole).join(' '); (Array.from?Array.from(s):s.split('')).forEach(function(c){ if(!can1(c)&&!/^[\u200b-\u200f\u2060\ufe00-\ufe0f\ufeff]$/.test(c)&&L.indexOf(c)<0) L.push(c); }); return L.length?W('The PDF can\u2019t write ','El PDF no puede escribir ')+L.slice(0,6).join(' ')+(L.length>6?' \u2026':'')+W(' and leaves it out.',' y lo deja fuera.'):''; };      /* said as it is typed, before anything is saved */
 var plain=function(s){ var o='', gone=0; whole(s).split('').forEach(function(c){ if(can1(c)) o+=c; else gone=1; }); return gone?o.replace(/ {2,}/g,' ').replace(/ +([.,;:!?)])/g,'$1'):o; };      /* what the two fonts can write; a little picture from the keyboard is left out */
 var wide=function(s,z,b){ var t=0, F=b?B:H; plain(s).normalize('NFD').split('').forEach(function(c){ var n=c.charCodeAt(0); if(n>=0x300&&n<0x370) return; t+=n>=32&&n<127?F[n-32]:({'\u2019':b?278:222,'\u2018':b?278:222,'\u201c':b?500:333,'\u201d':b?500:333,'\u2026':1000,'\u2014':1000,'\u2022':350,'\u00a0':278,'\u00b7':278,'\u00a1':333,'\u00bf':611})[c]||556; }); return t*z/1000; };
 var said16=function(s){ var o='<FEFF'; String(s).split('').forEach(function(c){ o+=('000'+c.charCodeAt(0).toString(16)).slice(-4); }); return o+'>'; };      /* the file's own title is read in another alphabet than its pages */
 var str=function(s){ var o='('; plain(s).split('').forEach(function(c){ var n=MARK[c]||c.charCodeAt(0); o+=c==='('||c===')'||c==='\\'?'\\'+c:n>126?'\\'+('00'+n.toString(8)).slice(-3):c; }); return o+')'; };
 var wrap=function(s,z,b,w){ var L=[]; plain(s).split('\n').forEach(function(p){ var l=''; p.split(' ').forEach(function(x){ while(wide(x,z,b)>w){ var n=x.length; while(n>1&&wide(x.slice(0,n),z,b)>w) n--; if(l){ L.push(l); l=''; } L.push(x.slice(0,n)); x=x.slice(n); } var t=l?l+' '+x:x; if(wide(t,z,b)>w){ L.push(l); l=x; } else l=t; }); L.push(l); }); return L; };
 function size(u){ for(var i=2;i<u.length-9;){ if(u[i]!==255) return null; var m=u[i+1]; if(m>=0xc0&&m<=0xcf&&m!==0xc4&&m!==0xc8&&m!==0xcc) return {h:u[i+5]*256+u[i+6],w:u[i+7]*256+u[i+8]}; i+=2+u[i+2]*256+u[i+3]; } return null; }
 function pdf(a,r,photo){
  var INK='.141 .122 .114', SOFT='.341 .314 .290', BRICK='.486 .243 .129', LINE='.780 .725 .655', X=54, RIGHT=558, pages=[], y=0, C=null, none=W('Not recorded','Sin anotar');
  function sheet(){ C={s:[],l:[]}; pages.push(C); y=738; }
  function put(x,yy,s,z,b,col){ C.s.push('BT /F'+(b?2:1)+' '+z+' Tf '+(col||INK)+' rg '+x.toFixed(1)+' '+yy.toFixed(1)+' Td '+str(s)+' Tj ET'); }
  function rule(yy){ C.s.push(LINE+' RG .7 w '+X+' '+yy.toFixed(1)+' m '+RIGHT+' '+yy.toFixed(1)+' l S'); }
  function link(x,yy,s,z,to){ put(x,yy,s,z,0,BRICK); C.l.push([x,yy-3,x+wide(s,z,0),yy+z,to]); }
  function room(h){ if(y-h<64) sheet(); }
  function row(label,val,empty){ var L=empty?[none]:wrap(val,11,0,RIGHT-X-150); room(10+15*Math.min(L.length,3)); y-=8; rule(y+4); y-=14; put(X,y,label,11,1); L.forEach(function(s,i){ if(i){ if(y<78){ sheet(); } y-=15; } put(X+150,y,s,11,0,empty?SOFT:INK); }); }
  function head(s){ room(70); y-=30; put(X,y,s,14,1); }
  sheet(); put(X,y,'Arizona Rabbits',12,1,BRICK); link(RIGHT-wide('arizonarabbits.com',10,0),y,'arizonarabbits.com',10,'https://arizonarabbits.com/'); y-=10; rule(y);
  var top=y, tw=RIGHT-X-(photo?160:0); wrap(ES?'Hoja de entrega de '+a.n:a.n+'\u2019s take-home record',24,1,tw).forEach(function(s,i){ y-=i?27:34; put(X,y,s,24,1); });
  var day=/^\d{4}-\d\d-\d\d$/.test(r.day||'')?new Date(r.day+'T12:00:00Z').toLocaleDateString(ES?'es-US':'en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}):'';
  y-=20; put(X,y,W('What we went through, together','Lo que revisamos juntos'),12,0,SOFT); if(day){ y-=17; put(X,y,day,12,1); } y-=8;
  [[W('Breed','Raza'),a.b],[W('Color','Color'),a.c],[W('Born','Naci\u00f3'),a.d],[W('Parents','Padres'),a.p]].forEach(function(f){ if(f[1]){ y-=16; put(X,y,f[0],11,0,SOFT); put(X+58,y,f[1],11); } });
  if(photo){ var ph=144*photo.h/photo.w; C.s.push('q 144 0 0 '+ph.toFixed(1)+' '+(RIGHT-144)+' '+(top-12-ph).toFixed(1)+' cm /P1 Do Q'); y=Math.min(y,top-12-ph); }
  head(W('Health check','Revisi\u00f3n de salud')); var N={ears:W('Ears','Orejas'),teeth:W('Teeth','Dientes'),eyes:W('Eyes','Ojos'),coat:W('Coat','Pelaje')}; y-=2;
  FOUR.forEach(function(k){ var n=plain((r.note||{})[k]||'').trim(); row(N[k],r[k]==='good'?W('Good','Bien'):n?n:W('A note was marked, with no words','Se marc\u00f3 una nota, sin palabras'),!r[k]); });
  var lb=parseFloat(r.lb), oz=parseFloat(r.oz), w=[lb>0?String(lb)+' lb':'',oz>0?String(oz)+' oz':''].filter(Boolean).join(' '); row(W('Weight','Peso'),w,!w);
  head(W('Going home with it','Se lleva')); y-=2; var food=plain(r.food||'').trim(), talk=plain(r.talk||'').trim(); row(W('Food','Comida'),food,!food); row(W('Care sheet','Hoja de cuidados'),W('We went through it','La repasamos'),!r.sheet); y-=16; room(20); link(X+150,y,W('The newest one is always here','La m\u00e1s reciente siempre est\u00e1 aqu\u00ed'),11,'https://arizonarabbits.com/'+W('rabbit-care','es-rabbit-care')+'#sheet');
  head(W('Questions we talked about','Preguntas que hablamos')); y-=4; (talk?wrap(talk,11,0,RIGHT-X):[none]).forEach(function(s){ if(y<78) sheet(); y-=16; put(X,y,s,11,0,talk?INK:SOFT); });
  room(96); y-=26; rule(y); y-=18; put(X,y,W('This is what we saw on the day, not a vet\u2019s exam.','Es lo que vimos ese d\u00eda, no un examen veterinario.'),10,0,SOFT); y-=16; var t=W('Questions at any age: text or call William, ','Preguntas a cualquier edad: escriba o llame a William, '); put(X,y,t,10,0,SOFT); link(X+wide(t,10,0),y,'(520) 270-2827',10,'tel:+15202702827'); y-=16; t=W('Something wrong after it\u2019s home: ','Si algo sale mal ya en casa: '); put(X,y,t,10,0,SOFT); link(X+wide(t,10,0),y,'arizonarabbits.com/'+W('rabbit-care','es-rabbit-care'),10,'https://arizonarabbits.com/'+W('rabbit-care','es-rabbit-care')+'#after');
  /* the file: plain objects, then where each one stands */
  var out=[], at=[], n=0, enc=function(s){ var u=new Uint8Array(s.length); for(var i=0;i<s.length;i++) u[i]=s.charCodeAt(i)&255; return u; }, len=0, add=function(x){ var u=typeof x==='string'?enc(x):x; out.push(u); len+=u.length; }, obj=function(id,s,bin){ at[id]=len; add(id+' 0 obj\n'+s); if(bin){ add('\nstream\n'); add(bin); add('\nendstream'); } add('\nendobj\n'); };
  add('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n'); var first=photo?7:6, ids=pages.map(function(p,i){ return first+i*2; });
  obj(1,'<< /Type /Catalog /Pages 2 0 R /Lang ('+W('en-US','es-US')+') /ViewerPreferences << /DisplayDocTitle true >> >>'); obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+ids.map(function(i){ return i+' 0 R'; }).join(' ')+'] >>');
  obj(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'); obj(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'); obj(5,'<< /Title '+said16(ES?'Hoja de entrega de '+a.n:a.n+'\u2019s take-home record')+' /Author (Arizona Rabbits) >>');
  if(photo) obj(6,'<< /Type /XObject /Subtype /Image /Width '+photo.w+' /Height '+photo.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+photo.b.length+' >>',photo.b);
  pages.forEach(function(p,i){ var s=enc(p.s.join('\n')); obj(ids[i],'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>'+(photo&&!i?' /XObject << /P1 6 0 R >>':'')+' >> /Contents '+(ids[i]+1)+' 0 R'+(p.l.length?' /Annots ['+p.l.map(function(l){ return '<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect ['+l.slice(0,4).map(function(v){ return v.toFixed(1); }).join(' ')+'] /A << /S /URI /URI ('+l[4]+') >> >>'; }).join(' ')+']':'')+' >>'); obj(ids[i]+1,'<< /Length '+s.length+' >>',s); });
  n=at.length; var xref=len; add('xref\n0 '+n+'\n0000000000 65535 f \n'+at.slice(1).map(function(o){ return ('000000000'+o).slice(-10)+' 00000 n \n'; }).join('')+'trailer\n<< /Size '+n+' /Root 1 0 R /Info 5 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  var all=new Uint8Array(len), k=0; out.forEach(function(u){ all.set(u,k); k+=u.length; }); return all;
 }
 var pics={};      /* the photo is asked for when the record opens, so the Save button has it at once (a phone opens its menu only right after a tap) */
 function photo(a){ if(!a||!a.f||!window.fetch) return; if(pics[a.f]!==undefined) return; pics[a.f]=null; fetch(a.f).then(function(r){ return r.ok?r.arrayBuffer():null; }).then(function(b){ if(!b) return; var u=new Uint8Array(b), s=size(u); if(s) pics[a.f]={b:u,w:s.w,h:s.h}; },function(){}); }
 function save(){
  var a=A[who], get=$('recGet'), mine, name=(a.n+W('-take-home-record.pdf','-hoja-de-entrega.pdf')).replace(/[^A-Za-z0-9.-]+/g,'-'), file, can=false, more; R.lb=num(R.lb); R.oz=num(R.oz); $('recLb').value=R.lb; $('recOz').value=R.oz; keep(); drop(); unask(); mine=turn; more=missing(); more=more?' '+more:'';
  try{ file=new File([pdf(a,R,pics[a.f]||null)],name,{type:'application/pdf'}); }catch(e){ tell(W('The PDF could not be made on this phone. Your answers are still here.','No se pudo hacer el PDF en este tel\u00e9fono. Sus respuestas siguen aqu\u00ed.')); return; }
  try{ can=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})&&window.matchMedia('(pointer:coarse)').matches); }catch(e){}
  var link=function(){ url=URL.createObjectURL(file); get.href=url; get.download=name; get.hidden=false; };
  if(!can){ link(); get.click(); tell(W('It\u2019s in your downloads.','Est\u00e1 en sus descargas.')+more); return; }
  var s; try{ s=Promise.resolve(navigator.share({files:[file]})); }catch(e){ s=Promise.reject(e); }
  s.then(function(){ if(turn===mine) tell(W('Done.','Listo.')+more); },function(e){ if(turn!==mine||(e&&e.name==='AbortError')) return; link(); tell(W('Use the link below to save it.','Use el enlace de abajo para guardarla.')+more); });      /* the answers may have changed while the menu was open: then this file is nobody's any more */
 }
 window.arRecordPdf=function(slug,r,pic){ return pdf(A[slug],r,pic||null); };      /* for the checks */
 show(); photo(A[who]); window.addEventListener('hashchange',function(){ photo(A[who]); });
})();
