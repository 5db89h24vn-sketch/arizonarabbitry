/* Site Idea 226. The breed hubs read the current records, never a second catalog.
   Prices use now.js's same helper as the individual rabbit pages. Only changed
   lists are rebuilt; a clock tick does not replace the visitor's focused link. */
(function(){
  'use strict';
  var D=document, src=D.getElementById('breedData'), rules=window.ARNow;
  if(!src||!rules||typeof RABBITS==='undefined') return;
  var data; try{data=JSON.parse(src.textContent);}catch(e){return;}
  var es=(D.documentElement.lang||'').slice(0,2)==='es', words=data.words, previous='', catalog=data.catalog===true;
  function available(r){return r.status==='available'&&!r.reservedOn&&!r.wentHome&&!r.keptOn&&rules.priceOf(r)>0;}
  function locked(r){var t=Date.parse(r.opensAt||'');return Number.isFinite(t)&&t>Date.now();}
  function elem(tag,cls,text){var e=D.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
  function opening(r){
    if(/^\d{4}-01-01T00:00/.test(r.opensAt||'')) return es?'Abre a la medianoche de Año\u00a0Nuevo':'Opens at midnight on New\u00a0Year’s\u00a0Eve';   /* (30 Dec 2026) the stroke of New Year is said in words: "12:00 AM" is read by many a day late */
    return words.opens.replace('%s',new Intl.DateTimeFormat(es?'es-US':'en-US',{timeZone:'America/Phoenix',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(r.opensAt)));
  }
  function kindText(r){
    // The generator reads these from the approved EN/ES litter text; no inference
    // from genetic percentages and no separately maintained list of rabbits.
    return (data.lineLabels&&r.breed===data.breed&&data.lineLabels[r.dob])||(es&&/ cross$/.test(r.breed)?'Cruza de '+r.breed.slice(0,-6):r.breed);
  }
  /* (Site Idea 429, 30 Dec 2026) THE SAME CARD ON EVERY PAGE: a rabbit that can be reserved now has the home page's card, from the same record and by the same rules: its state, New and Sale,
     the count of photos and clips, the price with the first price struck, its litter's own line, its coat, and Reserve as a link of its own. One that waits for its hour keeps the short card.
     everywhere.py (hub_card) writes the same into the page itself. */
  var full=!!words.st;
  function was(r){return rules.hasDeal(r)?+r.wasPrice:0;}
  function onSale(r){return !!was(r)&&!r.dealStays&&String(r.dealKind||'')!=='health';}
  function isNew(r){if(!r.listedOn)return false;var d=new Date(r.listedOn+'T00:00:00');if(isNaN(d.getTime()))return false;var n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-d)/864e5);return k>=0&&k<3;}
  function rec(k){return (k&&((typeof PARENTS!=='undefined'&&PARENTS&&PARENTS[k])||(typeof ANCESTORS!=='undefined'&&ANCESTORS&&ANCESTORS[k])))||null;}
  function tree(p){return !!(p&&(rec(p.sire)||rec(p.dam)));}
  function papers(r){var P=typeof PARENTS!=='undefined'&&PARENTS||{},m=P[r.mother],f=P[r.father];return !!(m&&f&&r.breed&&m.breed===r.breed&&f.breed===r.breed&&tree(m)&&tree(f));}
  function frames(r){
    var out=[],real=function(s){return !!s&&String(s).indexOf('coming-soon')<0;},reel=/^https:\/\/www\.instagram\.com\/reel\/[A-Za-z0-9_-]+\/?(\?[^#]*)?$/;
    (Array.isArray(r.photos)?r.photos:[]).forEach(function(p){
      if(!p)return;
      if(typeof p==='string'){if(real(p))out.push([p,0]);}
      else if(p.video&&p.poster)out.push([p.poster,1]);
      else if(p.src&&real(p.src))out.push([p.src,reel.test(String(p.insta||''))?1:0]);
    });
    if(r.photo&&!out.some(function(x){return x[0]===r.photo;}))out.unshift([r.photo,0]);
    return {n:out.length,moves:out.some(function(x){return x[1];})};
  }
  function lines(r){
    var cross=/ cross$/.test(r.breed),base=cross?r.breed.slice(0,-6):r.breed,c=String(r.colour||'').trim(),two=cross?[words.cross1]:[];
    if(c&&es)c=(data.coats&&data.coats[c])||'';   /* a coat with no Spanish on file stays off a Spanish page */
    if(c)two.push(words.coat.replace('%s',c).replace(/ (?=[^ ]*$)/,'\u00a0'));
    return [cross||catalog?base:(data.lineLabels&&data.lineLabels[r.dob])||base,two];
  }
  function dress(li,a,pic,copy,r,addr){
    var box=elem('div','hc'),top=elem('span','hc-p'),marks=elem('span','hc-m'),f=frames(r),l=lines(r),w=was(r),p='$'+rules.priceOf(r),price=copy.querySelector('.breed-price'),go=elem('a','hc-r',words.go);
    top.appendChild(pic);marks.appendChild(elem('span','hc-a',words.st));
    if(isNew(r))marks.appendChild(elem('span','hc-w',words['new']));
    if(onSale(r))marks.appendChild(elem('span','hc-s',words.sale));
    top.appendChild(marks);
    if(papers(r))top.appendChild(elem('span','hc-g',words.ped));
    if(f.n>1){var n=elem('span','hc-n');n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2"/><path d="M21 7v12a2 2 0 0 1-2 2H7"/></svg>'+f.n+(f.moves?'<i></i>':'');top.appendChild(n);}
    if(w){price.textContent='';price.appendChild(elem('s','','$'+w));price.appendChild(D.createTextNode(' '+p));}
    copy.querySelector('.breed-kind').textContent=l[0];
    if(l[1].length){var co=elem('small','breed-coat');l[1].forEach(function(t,i){if(i)co.appendChild(D.createTextNode(' '));co.appendChild(elem('span','',(i?'\u00b7 ':'')+t));});copy.appendChild(co);}
    a.setAttribute('aria-label',r.name+', '+p+(w?', '+words.was.replace('%s','$'+w):'')+', '+words.st.toLowerCase()+'. '+l[0]+'.'+(l[1].length?' '+l[1].join(' \u00b7 ')+'.':''));
    go.href=(es?'/es':'/')+'#r-'+addr+'~reserve';go.setAttribute('aria-label',words.go+', '+r.name);
    a.appendChild(top);a.appendChild(copy);box.appendChild(a);box.appendChild(go);li.appendChild(box);return li;
  }
  function card(r,future){
    var addr=rules.slug(r),ph=data.photos[addr],li=elem('li'),a=elem('a','rb'),pic=elem('picture'),copy=elem('span','breed-card-copy');
    li.setAttribute('data-breed-rabbit',addr);a.href='/'+(es?'conejos':'rabbits')+'/'+addr;
    var sizes='(min-width:700px) 220px, (max-width:350px) 140px, 46vw';
    if(ph.avif&&ph.avif.length){var source=elem('source');source.type='image/avif';source.srcset=ph.avif.join(', ');source.sizes=sizes;pic.appendChild(source);}
    var img=elem('img');img.src=ph.src;if(ph.jpg&&ph.jpg.length)img.srcset=ph.jpg.join(', ');img.sizes=sizes;img.width=1280;img.height=960;img.alt='';img.loading='lazy';img.decoding='async';pic.appendChild(img);
    copy.appendChild(elem('b','',r.name));copy.appendChild(elem('small','breed-price','$'+rules.priceOf(r)));
    copy.appendChild(elem('small','breed-kind',kindText(r)));
    if(future)copy.appendChild(elem('span','breed-opening',opening(r)));
    else if(full)return dress(li,a,pic,copy,r,addr);
    a.appendChild(pic);a.appendChild(copy);li.appendChild(a);return li;
  }
  /* (Site Idea 340, 30 Dec 2026) None of the breed for sale: its next litter stands right there, the row from Coming litters. It goes when one is for sale or has its hour. */
  function next(sec,on){
    var old=sec.querySelector('.breed-next');if(old)old.remove();
    var rows=on?[].slice.call(D.querySelectorAll('#coming .rows a[href*="litters#L"]')):[];if(!rows.length)return;
    rows.sort(function(a,b){return a.hash<b.hash?-1:1;});
    var ul=elem('ul','rows breed-next'),li=elem('li'),say=sec.querySelector('[data-breed-summary]');
    li.appendChild(rows[0].cloneNode(true));ul.appendChild(li);say.textContent=words.none+' '+(es?'La pr\u00f3xima\u00a0camada:':'The next\u00a0litter:');say.after(ul);
  }
  function paint(){
    var records=RABBITS.filter(function(r){return r&&(catalog||r.breed===data.breed||r.breed===data.breed+' cross')&&available(r)&&data.photos[rules.slug(r)];});
    var sig=JSON.stringify(records.map(function(r){return [rules.slug(r),r.name,r.breed,kindText(r),rules.priceOf(r),locked(r),r.opensAt].concat(full?[was(r),onSale(r),isNew(r),r.colour,frames(r).n]:[]);}));
    if(sig===previous)return;previous=sig;
    var focused=D.activeElement&&D.activeElement.closest('[data-breed-rabbit]'),focusedAddress=focused&&focused.getAttribute('data-breed-rabbit'),onReserve=!!focused&&D.activeElement.className==='hc-r';
    [].forEach.call(D.querySelectorAll('[data-breed-kind]'),function(sec){
      var breed=sec.getAttribute('data-breed-kind'),rs=records.filter(function(r){return catalog||r.breed===breed;}),ready=rs.filter(function(r){return !locked(r);}),future=rs.filter(locked);
      sec.hidden=!catalog&&breed!==data.breed&&!rs.length;
      var prices=ready.map(rules.priceOf),summary=words.none;
      if(prices.length){var lo=Math.min.apply(null,prices),hi=Math.max.apply(null,prices);summary=(ready.length===1&&words.count1?words.count1:words.count.replace('%d',ready.length))+' · $'+lo+(lo!==hi?words.to+'$'+hi:'');}
      sec.querySelector('[data-breed-summary]').textContent=summary;
      next(sec,!catalog&&breed===data.breed&&!prices.length&&!future.length);
      [[sec.querySelector('[data-breed-ready]'),ready,false],[sec.querySelector('[data-breed-future]'),future,true]].forEach(function(row){
        row[0].replaceChildren.apply(row[0],row[1].map(function(r){return card(r,row[2]);}));
      });
      sec.querySelector('[data-breed-upcoming]').hidden=!future.length;
    });
    if(focusedAddress){
      var target=(onReserve&&D.querySelector('[data-breed-rabbit="'+focusedAddress+'"] .hc-r'))||D.querySelector('[data-breed-rabbit="'+focusedAddress+'"] a')||D.getElementById('available-h');
      if(target){if(target.tagName!=='A')target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
    }
  }
  paint();
  // Opening times and generic dated discounts update while the page stays open.
  // rabbits.js retains its own canonical launch/holiday boundary reloads.
  setInterval(paint,1000);window.addEventListener('pageshow',paint);
  D.addEventListener('visibilitychange',function(){if(!D.hidden)paint();});
})();
