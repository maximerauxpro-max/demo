(function(){
  var reduit=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd=document.getElementById('hd'),mb=document.getElementById('mb'),nav=document.getElementById('nav');
  function sc(){hd.classList.toggle('sc',scrollY>20)} sc(); addEventListener('scroll',sc,{passive:true});
  mb&&mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);hd.classList.toggle('menu',o)});
  nav&&nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);hd.classList.remove('menu')}});
  requestAnimationFrame(function(){document.body.classList.add('pret')});

  // apparitions
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});rv.forEach(function(el){io.observe(el)});}
  else rv.forEach(function(el){el.classList.add('vu')});
  var lg=document.querySelector('.ligne');
  if(lg&&'IntersectionObserver' in window){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){lg.classList.add('trace');o.disconnect()}})},{threshold:.25}).observe(lg)}

  // caméra thermique : avant / après
  var cam=document.getElementById('cam');
  if(cam){
    var pg=document.getElementById('poignee'),et=document.getElementById('etat'),bs=document.querySelectorAll('.bascule button'),x=100,drag=false;
    function set(v,anim){
      x=Math.max(0,Math.min(100,v));
      cam.classList.toggle('anim',!!anim);
      cam.style.setProperty('--x',x+'%');
      pg.setAttribute('aria-valuenow',Math.round(x));
      pg.setAttribute('aria-valuetext',x>50?'avant travaux':'après travaux');
      et.textContent=x>=99?'avant travaux':x<=1?'après DRTI':'avant | après';
      bs.forEach(function(b){b.classList.toggle('on',(+b.dataset.v>50)===(x>50))});
    }
    function pos(e){var r=cam.getBoundingClientRect();return (e.clientX-r.left)/r.width*100}
    cam.addEventListener('pointerdown',function(e){if(e.button)return;drag=true;cam.classList.add('drag');set(pos(e),false);try{cam.setPointerCapture(e.pointerId)}catch(_){}});
    cam.addEventListener('pointermove',function(e){if(drag)set(pos(e),false)});
    ['pointerup','pointercancel'].forEach(function(t){cam.addEventListener(t,function(){drag=false;cam.classList.remove('drag')})});
    pg.addEventListener('keydown',function(e){var k=e.key,d=e.shiftKey?20:5;if(k==='ArrowLeft'||k==='ArrowDown'){set(x-d,true);e.preventDefault()}if(k==='ArrowRight'||k==='ArrowUp'){set(x+d,true);e.preventDefault()}if(k==='Home'){set(0,true);e.preventDefault()}if(k==='End'){set(100,true);e.preventDefault()}});
    bs.forEach(function(b){b.addEventListener('click',function(){set(+b.dataset.v,true)})});
    set(100,false);
    if(!reduit)setTimeout(function(){if(!drag)set(52,true)},1300);else set(52,false);
  }

  // zones de la maison
  var Z={
    toit:['Toit et combles',"La première fuite, c'est le haut.","La chaleur monte : un toit mal isolé laisse partir une bonne part de ce que vous payez. DRTI isole les combles perdus ou aménagés, la toiture et les rampants.",'toit','Isoler mon toit','combles.jpg',"Rouleaux de laine minérale posés entre les chevrons d'un grenier"],
    murs:['Les murs',"Par l'intérieur ou par l'extérieur.","On choisit selon la maison, la façade et la place que vous voulez garder. L'isolation par l'extérieur traite toute la façade d'un coup, sans toucher aux pièces.",'murs','Isoler mes murs','murs.jpg',"Isolation par l'extérieur en cours sur une maison en brique"],
    fenetres:['Fenêtres et portes',"Pas de pont thermique oublié.","Des menuiseries performantes, posées par la même équipe que l'isolation : le raccord entre le mur et la fenêtre est pensé une seule fois, au bon endroit.",'fenetres','Changer mes fenêtres','fenetres.jpg',"Un poseur règle au niveau une fenêtre double vitrage neuve dans un mur de brique"],
    chauffage:['Le chauffage',"Une pompe à chaleur à la bonne taille.","Pompe à chaleur air-eau, air-air ou géothermique, chauffe-eau thermodynamique : un système dimensionné pour votre logement, posé et mis en route par DRTI.",'chauffage','Passer à la pompe à chaleur','pompe-a-chaleur.jpg',"Unité extérieure de pompe à chaleur contre un mur de brique"],
    ete:["Et l'été ?","Frais l'été, chaud l'hiver.","La climatisation réversible chauffe quand il fait froid et rafraîchit les chambres sous le toit quand il fait chaud. Pose, réglage et dépannage.",'ete','Installer une clim réversible','clim.jpg',"Salon lumineux avec une climatisation murale"]
  };
  var mais=document.getElementById('maison');
  if(mais){
    var pins=mais.querySelectorAll('.pin'),tabs=document.querySelectorAll('.onglets [role=tab]'),fi=document.getElementById('fiche'),
        fImg=document.getElementById('ficheImg'),fN=document.getElementById('ficheN'),fH=document.getElementById('ficheH'),fP=document.getElementById('ficheP'),fA=document.getElementById('ficheA'),actif='toit',survol=false;
    for(var k in Z){var im=new Image();im.src='img/'+Z[k][5]}
    function vers(px,py){mais.style.setProperty('--mx',px+'%');mais.style.setProperty('--my',py+'%')}
    function pinXY(p){var r=mais.getBoundingClientRect(),q=p.getBoundingClientRect();return [(q.left+q.width/2-r.left)/r.width*100,(q.top+q.height/2-r.top)/r.height*100]}
    function show(k,focus){var d=Z[k];if(!d)return;actif=k;
      pins.forEach(function(p){var on=p.dataset.z===k;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on);if(on&&!survol){var c=pinXY(p);vers(c[0],c[1])}});
      tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.z===k)});
      fi.classList.remove('swap');void fi.offsetWidth;fi.classList.add('swap');
      fImg.src='img/'+d[5];fImg.alt=d[6];fN.textContent=d[0];fH.textContent=d[1];fP.textContent=d[2];fA.href='projet.html?z='+d[3];fA.firstChild.nodeValue=d[4]+' ';
    }
    pins.forEach(function(p){p.addEventListener('click',function(){show(p.dataset.z)})});
    tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.z)})});
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      mais.addEventListener('pointermove',function(e){var r=mais.getBoundingClientRect();survol=true;mais.classList.add('libre');vers((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)});
      mais.addEventListener('pointerleave',function(){survol=false;mais.classList.remove('libre');show(actif)});
    }
    show('toit');
    addEventListener('resize',function(){if(survol)return;pins.forEach(function(p){if(p.dataset.z===actif){var c=pinXY(p);vers(c[0],c[1])}})});
  }

  // formulaire projet
  var f=document.getElementById('f');
  if(f){
    var msg=document.getElementById('msg'),ml=document.getElementById('mail'),sm=document.getElementById('sms');
    function txt(){
      var t=[].map.call(f.querySelectorAll('input[name=t]:checked'),function(i){return i.value});
      var l=(f.querySelector('input[name=l]:checked')||{}).value||'',a=(f.querySelector('input[name=a]:checked')||{}).value||'';
      var v=document.getElementById('ville').value.trim(),n=document.getElementById('nom').value.trim();
      var liste=t.length>1?t.slice(0,-1).join(', ')+' et '+t[t.length-1]:t[0];
      var s='Bonjour,\n\n'+(t.length?"J'aimerais "+liste+'.':"J'ai un projet de rénovation énergétique.")+'\nLe logement : '+l+' '+a+(v?', à '+v:'')+'.\n\nPouvez-vous me rappeler pour en parler ?\n\n'+(n||'');
      msg.textContent=s;
      ml.href='mailto:drticontact@gmail.com?subject='+encodeURIComponent('Mon projet'+(v?' à '+v:''))+'&body='+encodeURIComponent(s);
      sm.href='sms:+33669261584?&body='+encodeURIComponent(s);
    }
    f.addEventListener('input',txt);f.addEventListener('change',txt);
    var q=location.search.match(/z=(\w+)/);
    if(q){var m={pac:0,chauffage:0,clim:1,ete:1,isolation:2,toit:2,murs:2,fenetres:3,globale:4,ce:5}[q[1]];if(m!=null)f.querySelectorAll('input[name=t]')[m].checked=true}
    txt();
  }
})();
