(function(){
  var hd=document.getElementById('hd'),mb=document.getElementById('mb'),nav=document.getElementById('nav');
  var cp=document.querySelector('.copeau'),ar=document.querySelector('.arche img');
  function sc(){
    hd.classList.toggle('sc',scrollY>40);
    if(cp){cp.style.setProperty('--k',Math.min(1,.25+scrollY/(innerHeight*.7)))}
    if(ar){var r=ar.getBoundingClientRect(),p=1-(r.top+r.height)/(innerHeight+r.height);ar.style.setProperty('--z',(1.12-Math.max(0,Math.min(1,p))*.12).toFixed(3))}
  }
  sc(); addEventListener('scroll',sc,{passive:true});
  mb&&mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);hd.classList.toggle('menu',o)});
  nav&&nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);hd.classList.remove('menu')}});
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}
  else rv.forEach(function(el){el.classList.add('vu')});

  var f=document.getElementById('f');
  if(f){
    var msg=document.getElementById('msg'),ml=document.getElementById('mail'),sm=document.getElementById('sms');
    function txt(){
      var t=[].map.call(f.querySelectorAll('input[name=t]:checked'),function(i){return i.value});
      var m=(f.querySelector('input[name=m]:checked')||{}).value;
      var w=document.getElementById('mots').value.trim(),v=document.getElementById('ville').value.trim(),n=document.getElementById('nom').value.trim();
      var s='Bonjour Monsieur Coquet,\n\n'+(t.length?"J'ai un projet : "+t.join(', ')+', en '+m+'.':"J'ai un projet de menuiserie, en "+m+'.')+(w?'\n'+w:'')+(v?'\nC\'est à '+v+'.':'')+'\n\nPouvez-vous me rappeler ?\n'+(n||'');
      s=s.replace('en à voir ensemble','matière à voir ensemble');
      msg.textContent=s;
      ml.href='mailto:coquetmaxime@orange.fr?subject='+encodeURIComponent('Projet de menuiserie'+(v?' à '+v:''))+'&body='+encodeURIComponent(s);
      sm.href='sms:+33684511905?&body='+encodeURIComponent(s);
    }
    f.addEventListener('input',txt);f.addEventListener('change',txt);txt();
  }
})();
