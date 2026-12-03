(function(){
  var d=document,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var mb=d.getElementById("mb"),nav=d.getElementById("nav"),hd=d.getElementById("hd");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});

  /* apparitions */
  var rv=d.querySelectorAll(".rv,.rangs");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
  d.querySelectorAll(".rangs i").forEach(function(t,i){t.style.transitionDelay=(i*40)+"ms"});

  /* défilement : en-tête + parallaxe de la grande photo */
  var vue=d.getElementById("vue"),vi=vue&&vue.querySelector("img"),tick=false;
  function maj(){tick=false;if(hd)hd.classList.toggle("sc",scrollY>30);
    if(vi&&!red){var r=vue.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){var q=(r.top+r.height/2-innerHeight/2)/innerHeight;vi.style.setProperty("--py",(-8-q*8).toFixed(2)+"%")}}}
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(maj)}},{passive:true});maj();

  /* tuile / ardoise / zinc : la couverture se pose rang par rang, depuis la gouttière */
  var T={tuile:"La tuile terre cuite : chaude, classique, la couverture des maisons de la côte d'Opale.",ardoise:"L'ardoise : fine, sombre, élégante, celle des villas et des maisons de caractère.",zinc:"Le zinc à joints debout : léger, durable, pour les toits plats, les extensions et les lucarnes."};
  var bs=d.querySelectorAll(".mats button"),cs=d.querySelectorAll(".couv"),hs=d.querySelectorAll(".mots span[data-m]"),mt=d.getElementById("matT"),auto=null,cur="tuile";
  function pose(m){if(m===cur)return;cur=m;
    bs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===m)});hs.forEach(function(h){h.classList.toggle("on",h.dataset.m===m)});if(mt)mt.textContent=T[m];
    cs.forEach(function(c){var on=c.dataset.m===m,rg=c.querySelectorAll(".rang"),n=rg.length;
      rg.forEach(function(r,i){r.style.transitionDelay=on?((n-1-i)*85)+"ms":(n*85+200)+"ms"});
      if(on){c.parentNode.appendChild(c);void c.getBoundingClientRect()}
      c.classList.toggle("on",on)})}
  bs.forEach(function(b){b.addEventListener("click",function(){clearInterval(auto);pose(b.dataset.m)})});
  /* au chargement : la tuile se pose, puis une démonstration des trois couvertures */
  var first=d.querySelector(".couv.on");
  if(first){var rg=first.querySelectorAll(".rang"),n=rg.length;first.classList.remove("on");rg.forEach(function(r,i){r.style.transitionDelay=(300+(n-1-i)*90)+"ms"});
    requestAnimationFrame(function(){requestAnimationFrame(function(){first.classList.add("on")})})}
  if(bs.length&&!red){var ordre=["tuile","ardoise","zinc"],k=0;setTimeout(function(){auto=setInterval(function(){k=(k+1)%3;pose(ordre[k]);if(k===0)clearInterval(auto)},2800)},1600)}

  /* devis */
  var f=d.getElementById("f");
  if(f){var s=d.getElementById("surf"),so=d.getElementById("surfO"),tx=d.getElementById("txt"),ml=d.getElementById("mail"),sm=d.getElementById("sms");
    function majD(){var D=new FormData(f),tr=D.getAll("trav");so.textContent=s.value+" m²";
      var m="Bonjour Monsieur Cauchin,\n\nJe souhaite un devis pour : "+(tr.length?tr.join(", "):"à préciser")+".\nCouverture actuelle : "+D.get("mat")+".\nSurface au sol de la maison : environ "+s.value+" m².\nCommune : "+((D.get("ville")||"").trim()||"…")+".\n\n"+((D.get("nom")||"").trim()||"");
      tx.textContent=m;ml.href="mailto:antoinecauchin@orange.fr?subject="+encodeURIComponent("Demande de devis toiture")+"&body="+encodeURIComponent(m);sm.href="sms:+33687845539?&body="+encodeURIComponent(m)}
    f.addEventListener("input",majD);f.addEventListener("change",majD);majD()}
})();
