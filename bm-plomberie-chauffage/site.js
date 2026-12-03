(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},700);
  /* tuyau de cuivre : se remplit avec le défilement */
  var eau=document.getElementById("eau");
  if(eau){var t=false;function maj(){t=false;var h=document.documentElement,k=h.scrollTop/Math.max(1,h.scrollHeight-innerHeight);eau.style.strokeDashoffset=(100-Math.min(1,k)*100).toFixed(1)}
    addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(maj)}},{passive:true});maj()}
  /* quel est votre souci ? */
  var R={fuite:["💧","Coupez l'eau au compteur, on arrive.","Le dépannage est assuré 7 jours sur 7. Envoyez votre adresse par SMS, une photo si vous pouvez : Mickaël vous rappelle.","Bonjour, j'ai une fuite d'eau. Mon adresse : "],
    chaude:["🚿","Ballon, chaudière ou pompe à chaleur ?","Notez la marque de l'appareil et le message affiché s'il y en a un : avec ça, le diagnostic va beaucoup plus vite.","Bonjour, je n'ai plus d'eau chaude. Mon appareil : … Mon adresse : "],
    panne:["🔥","Une panne de chauffage, ça n'attend pas.","Dites-nous l'appareil (chaudière gaz, fioul, pompe à chaleur) et le code d'erreur : on vous rappelle pour le dépannage.","Bonjour, mon chauffage est en panne. Appareil : … Code d'erreur : … Mon adresse : "],
    pac:["🌬️","Une étude avant le devis.","Surface, chauffage actuel, radiateurs ou plancher : on regarde la maison, on vous conseille la bonne pompe à chaleur et on vous aide pour les aides RGE.","Bonjour, je réfléchis à une pompe à chaleur. Surface : … m². Chauffage actuel : … Ma commune : "],
    sdb:["🛁","De la dépose au dernier joint.","Baignoire à remplacer par une douche, salle de bains complète : envoyez deux photos de la pièce et ses dimensions, on prépare la visite.","Bonjour, j'ai un projet de salle de bains. Dimensions : … Ma commune : "]};
  var bs=document.querySelectorAll(".pb button");
  bs.forEach(function(b){b.addEventListener("click",function(){bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});var r=R[b.dataset.k];
    document.getElementById("rIc").textContent=r[0];document.getElementById("rT").textContent=r[1];document.getElementById("rP").textContent=r[2];
    document.getElementById("rS").href="sms:+33625892768?&body="+encodeURIComponent(r[3])})});
  if(bs.length) document.getElementById("rS").href="sms:+33625892768?&body="+encodeURIComponent(R.fuite[3]);
  /* filtres + visionneuse */
  var fb=document.querySelectorAll(".ft button"),figs=document.querySelectorAll(".grille figure");
  fb.forEach(function(b){b.addEventListener("click",function(){fb.forEach(function(x){x.setAttribute("aria-pressed",x===b)});var f=b.dataset.f;figs.forEach(function(g){g.classList.toggle("off",f!=="tout"&&g.dataset.c!==f)})})});
  var lb=document.getElementById("lb");
  if(lb){var li=document.getElementById("lbI");figs.forEach(function(g){g.addEventListener("click",function(){var i=g.querySelector("img");li.src=i.src;li.alt=i.alt;lb.classList.add("on")})});
    function ferme(){lb.classList.remove("on")}document.getElementById("lbX").addEventListener("click",ferme);lb.addEventListener("click",function(e){if(e.target===lb)ferme()});addEventListener("keydown",function(e){if(e.key==="Escape")ferme()})}
})();
