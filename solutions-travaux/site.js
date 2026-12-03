(function(){
  var d=document,root=d.documentElement,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var mb=d.getElementById("mb"),nav=d.getElementById("nav"),hd=d.getElementById("hd");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  requestAnimationFrame(function(){setTimeout(function(){d.body.classList.add("ready")},60)});

  /* teinte gardée d'une page à l'autre */
  try{var t0=sessionStorage.getItem("st_teinte");if(t0)root.style.setProperty("--teinte",t0)}catch(e){}

  /* apparitions */
  var rv=d.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});

  /* curseurs avant / après (avec un petit mouvement de démonstration à l'arrivée) */
  d.querySelectorAll(".aa").forEach(function(a){
    var r=a.querySelector("input"),touche=false;
    function set(v){a.style.setProperty("--p",v+"%")}
    r.addEventListener("input",function(){touche=true;set(r.value)});
    r.addEventListener("pointerdown",function(){touche=true});
    if(!red&&"IntersectionObserver" in window){var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();
      var t0=null;function f(t){if(touche)return;if(!t0)t0=t;var k=(t-t0)/2600;if(k>1){set(50);r.value=50;return}var v=50+Math.sin(k*Math.PI*2)*(1-k*.3)*32;set(v.toFixed(1));r.value=v;requestAnimationFrame(f)}
      setTimeout(function(){requestAnimationFrame(f)},700)},{threshold:.5});o.observe(a)}
  });

  /* défilement : en-tête + chantier pendant / après */
  var ch=d.getElementById("chant"),chT=d.getElementById("chT"),etat=0,tick=false;
  function maj(){tick=false;if(hd)hd.classList.toggle("sc",scrollY>30);
    if(ch&&!red){var r=ch.getBoundingClientRect(),k=Math.min(1,Math.max(0,(-r.top-innerHeight*.15)/(r.height-innerHeight*1.3)));ch.style.setProperty("--k",k.toFixed(3));
      var e=k>.5?1:0;if(e!==etat&&chT){etat=e;chT.style.opacity=0;setTimeout(function(){chT.textContent=e?"Façade et soubassement refaits.":"L'échafaudage est monté.";chT.style.opacity=1},250)}}}
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(maj)}},{passive:true});maj();

  /* nuancier : la maison et la page changent de teinte */
  var bs=d.querySelectorAll(".tons button"),nm=d.getElementById("tonN");
  bs.forEach(function(b){b.addEventListener("click",function(){bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});root.style.setProperty("--teinte",b.dataset.c);if(nm)nm.textContent=b.dataset.n;try{sessionStorage.setItem("st_teinte",b.dataset.c)}catch(e){}})});
  try{var tc=sessionStorage.getItem("st_teinte");if(tc)bs.forEach(function(b){if(b.dataset.c===tc){b.setAttribute("aria-pressed","true");if(nm)nm.textContent=b.dataset.n}else b.setAttribute("aria-pressed","false")})}catch(e){}
})();
