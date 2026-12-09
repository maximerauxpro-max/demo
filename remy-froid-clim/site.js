(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900)}else rv.forEach(function(el){el.classList.add("vu")});

  /* été / hiver */
  var bs=document.querySelectorAll(".saison button");
  if(bs.length){
    var T={ete:{deg:"24°",mode:"mode<br>rafraîchissement",sous:"Climatisation réversible et pompes à chaleur : un seul appareil qui rafraîchit la maison quand il fait lourd et la chauffe dès que le vent de mer se lève."},
           hiver:{deg:"20°",mode:"mode<br>chauffage",sous:"Pompe à chaleur air-eau, chaudière à condensation ou clim réversible en mode chauffage : la maison reste à bonne température tout l'hiver."}};
    var auto=true;
    function mets(s){
      document.body.classList.toggle("hiver",s==="hiver");
      bs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.s===s)});
      document.getElementById("v-ete").classList.toggle("off",s==="hiver");
      document.getElementById("v-hiver").classList.toggle("off",s!=="hiver");
      document.getElementById("deg").textContent=T[s].deg;
      document.getElementById("mode").innerHTML=T[s].mode;
      document.getElementById("sous").textContent=T[s].sous;
    }
    bs.forEach(function(b){b.addEventListener("click",function(){auto=false;mets(b.dataset.s)})});
    var cur="ete";setInterval(function(){if(!auto)return;cur=cur==="ete"?"hiver":"ete";mets(cur)},6000);
  }

  /* projet */
  var f=document.getElementById("pj");if(!f)return;
  var r=document.getElementById("recap"),a=document.getElementById("envoi");
  function val(n){var x=f.querySelector('input[name="'+n+'"]:checked');return x?x.value:""}
  function maj(){
    var qui=document.getElementById("qui").value.trim();
    var s="Bonjour,\n\nJe voudrais "+val("but")+" : "+val("pc")+", dans "+val("lg")+".\nPouvez-vous me rappeler pour passer voir ?"+(qui?"\n\n"+qui:"");
    r.textContent=s;
    a.href="mailto:remy.froidclim@orange.fr?subject="+encodeURIComponent("Projet : "+val("but")+" - "+val("pc"))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
