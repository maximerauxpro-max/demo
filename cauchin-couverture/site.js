(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv,.rangs");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},700);
  /* les tuiles tombent une à une */
  document.querySelectorAll(".rangs i").forEach(function(t,i){t.style.transitionDelay=(i*45)+"ms"});
  /* tuile / ardoise / zinc */
  var T={tuile:"La tuile terre cuite : chaude, classique, la couverture des maisons de la côte d'Opale.",ardoise:"L'ardoise : fine, sombre, élégante, celle des villas et des maisons de caractère.",zinc:"Le zinc à joints debout : léger, durable, pour les toits plats, les extensions et les lucarnes."};
  var bs=document.querySelectorAll(".mats button"),cs=document.querySelectorAll(".couv"),hs=document.querySelectorAll("h1 span[data-m]"),mt=document.getElementById("matT"),auto=null;
  function pose(m){bs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===m)});cs.forEach(function(c){c.classList.toggle("off",c.dataset.m!==m)});hs.forEach(function(h){h.classList.toggle("on",h.dataset.m===m)});mt.textContent=T[m]}
  bs.forEach(function(b){b.addEventListener("click",function(){clearInterval(auto);pose(b.dataset.m)})});
  if(bs.length&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var ordre=["tuile","ardoise","zinc"],k=0;auto=setInterval(function(){k=(k+1)%3;pose(ordre[k]);if(k===0)clearInterval(auto)},2600)}
  /* devis */
  var f=document.getElementById("f");
  if(f){var s=document.getElementById("surf"),so=document.getElementById("surfO"),tx=document.getElementById("txt"),ml=document.getElementById("mail"),sm=document.getElementById("sms");
    function maj(){var d=new FormData(f),tr=d.getAll("trav");so.textContent=s.value+" m²";
      var m="Bonjour Monsieur Cauchin,\n\nJe souhaite un devis pour : "+(tr.length?tr.join(", "):"à préciser")+".\nCouverture actuelle : "+d.get("mat")+".\nSurface au sol de la maison : environ "+s.value+" m².\nCommune : "+((d.get("ville")||"").trim()||"…")+".\n\n"+((d.get("nom")||"").trim()||"");
      tx.textContent=m;ml.href="mailto:antoinecauchin@orange.fr?subject="+encodeURIComponent("Demande de devis toiture")+"&body="+encodeURIComponent(m);sm.href="sms:+33687845539?&body="+encodeURIComponent(m)}
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj()}
})();
