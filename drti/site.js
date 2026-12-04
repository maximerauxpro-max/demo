(function(){
  var hd=document.getElementById('hd'),mb=document.getElementById('mb'),nav=document.getElementById('nav');
  function sc(){hd.classList.toggle('sc',scrollY>20)} sc(); addEventListener('scroll',sc,{passive:true});
  mb&&mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);hd.classList.toggle('menu',o)});
  nav&&nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);hd.classList.remove('menu')}});

  // apparitions
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)});}
  else rv.forEach(function(el){el.classList.add('vu')});
  var lg=document.querySelector('.ligne');
  if(lg&&'IntersectionObserver' in window){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){lg.style.setProperty('--p',1);o.disconnect()}})},{threshold:.3}).observe(lg)}

  // caméra thermique : avant / après
  var cam=document.getElementById('cam');
  if(cam){
    var bs=cam.querySelectorAll('.bascule button'),et=document.getElementById('etat'),auto=true;
    function set(v){cam.style.setProperty('--c',v);bs.forEach(function(b){b.classList.toggle('on',b.dataset.v==v)});et.textContent=v==1?'après travaux':'avant travaux'}
    bs.forEach(function(b){b.addEventListener('click',function(){auto=false;set(+b.dataset.v)})});
    var t=setInterval(function(){if(!auto){clearInterval(t);return}set(cam.style.getPropertyValue('--c')=='1'?0:1)},3200);
  }

  // zones de la maison
  var Z={
    toit:['01','Toit et combles',"La chaleur monte : un toit mal isolé, c'est la première fuite. DRTI isole les combles perdus ou aménagés, la toiture et les rampants.",'projet.html','Isoler mon toit'],
    murs:['02','Les murs',"Isolation par l'intérieur ou par l'extérieur : on choisit selon la maison, la façade et la place que vous voulez garder.",'projet.html','Isoler mes murs'],
    fenetres:['03','Fenêtres et portes',"Des menuiseries performantes, posées par la même équipe que l'isolation : pas de pont thermique oublié entre deux artisans.",'projet.html','Changer mes fenêtres'],
    chauffage:['04','Le chauffage',"Pompe à chaleur air-eau, air-air ou géothermique, chauffe-eau thermodynamique : un système dimensionné pour votre logement.",'projet.html','Passer à la pompe à chaleur'],
    ete:['05',"Et l'été ?","La climatisation réversible chauffe l'hiver et rafraîchit l'été. Pose, réglage et dépannage.",'projet.html','Installer une clim réversible']
  };
  var fi=document.getElementById('fiche'),pins=document.querySelectorAll('.pin'),zs=document.querySelectorAll('.z');
  function show(k){var d=Z[k];if(!d||!fi)return;
    fi.classList.remove('swap');void fi.offsetWidth;fi.classList.add('swap');
    fi.innerHTML='<p class="num">'+d[0]+'</p><h3>'+d[1]+'</h3><p>'+d[2]+'</p><a href="'+d[3]+'">'+d[4]+'</a>';
    pins.forEach(function(p){p.classList.toggle('on',p.dataset.z===k)});
    zs.forEach(function(z){if(z.dataset.z===k)z.classList.add('ok')});
  }
  pins.forEach(function(p){p.addEventListener('click',function(){show(p.dataset.z)})});
  zs.forEach(function(z){z.addEventListener('click',function(){show(z.dataset.z)})});

  // formulaire projet
  var f=document.getElementById('f');
  if(f){
    var msg=document.getElementById('msg'),ml=document.getElementById('mail'),sm=document.getElementById('sms');
    function txt(){
      var t=[].map.call(f.querySelectorAll('input[name=t]:checked'),function(i){return i.value});
      var l=(f.querySelector('input[name=l]:checked')||{}).value||'',a=(f.querySelector('input[name=a]:checked')||{}).value||'';
      var v=document.getElementById('ville').value.trim(),n=document.getElementById('nom').value.trim();
      var s='Bonjour,\n\n'+(t.length?"J'aimerais "+t.join(', ')+'.':"J'ai un projet de rénovation énergétique.")+'\nLe logement : '+l+' '+a+(v?', à '+v:'')+'.\n\nPouvez-vous me rappeler pour en parler ?\n\n'+(n||'');
      msg.textContent=s;
      ml.href='mailto:drticontact@gmail.com?subject='+encodeURIComponent('Mon projet'+(v?' à '+v:''))+'&body='+encodeURIComponent(s);
      sm.href='sms:+33669261584?&body='+encodeURIComponent(s);
    }
    f.addEventListener('input',txt);f.addEventListener('change',txt);
    var q=location.search.match(/z=(\w+)/);if(q){var m={isolation:2}[q[1]];if(m!=null)f.querySelectorAll('input[name=t]')[m].checked=true}
    txt();
  }
})();
