/* AC Auto · maquette TEMPO : en-tête, apparitions, tracé, plaque et SMS (rien n'est envoyé sans l'appli SMS du visiteur) */
(function(){
  var nav=document.getElementById('nav');
  function n(){nav.classList.toggle('solid',scrollY>40)} n(); addEventListener('scroll',n,{passive:true});

  var els=[].slice.call(document.querySelectorAll('.rv')), plan=document.getElementById('plan');
  function voir(e){e.classList.add('in'); if(e===plan) e.classList.add('trace');}
  if(!('IntersectionObserver' in window)){els.forEach(voir);}
  else{
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){voir(e.target);io.unobserve(e.target);}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
  }

  // légende ↔ repères du tracé
  document.querySelectorAll('.legende a').forEach(function(a){
    var p=document.querySelector('.point[data-k="'+a.dataset.k+'"]'); if(!p) return;
    function on(){p.classList.add('actif');a.classList.add('actif')} function off(){p.classList.remove('actif');a.classList.remove('actif')}
    a.addEventListener('mouseenter',on);a.addEventListener('mouseleave',off);a.addEventListener('focus',on);a.addEventListener('blur',off);
  });

  // plaque : format AB-123-CD
  var immat=document.getElementById('immat');
  if(immat) immat.addEventListener('input',function(){
    var v=immat.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,7), o='';
    if(/^[A-Z]{1,2}/.test(v)&&v.length>2&&/^[A-Z]{2}\d/.test(v)){o=v.slice(0,2)+'-'+v.slice(2,5)+(v.length>5?'-'+v.slice(5):'');}
    else o=v;
    immat.value=o; maj();
  });

  // lien SMS prérempli
  var envoi=document.getElementById('envoi'), form=document.getElementById('rdv-form')||document.getElementById('rdv');
  function val(id){var e=document.getElementById(id);return e&&e.value.trim()}
  function maj(){
    if(!envoi||!form) return;
    var p=form.querySelector('input[name="presta"]:checked'), t='Bonjour, je souhaite un rendez-vous pour '+(p?p.value:'mon véhicule')+'.';
    if(val('immat')) t+=' Immatriculation : '+val('immat')+'.';
    if(val('dispo')) t+=' Disponibilités : '+val('dispo')+'.';
    if(val('nom')) t+=' '+val('nom')+'.';
    envoi.href='sms:+33668499806?&body='+encodeURIComponent(t);
  }
  if(form){form.addEventListener('change',maj);form.addEventListener('input',maj);maj();}
})();
