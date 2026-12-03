(function(){
  var d=document,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var mb=d.getElementById("mb"),nav=d.getElementById("nav"),hd=d.getElementById("hd");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  requestAnimationFrame(function(){setTimeout(function(){d.body.classList.add("ready")},60)});

  /* apparitions */
  var rv=d.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);compte(e.target)}})},{rootMargin:"0px 0px -10% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});

  /* compteurs */
  function compte(el){el.querySelectorAll("[data-n]").forEach(function(b){var n=+b.dataset.n,t0=null;if(red)return;
    (function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);b.textContent=Math.round(n*e);if(k<1)requestAnimationFrame(f)})(performance.now())})}

  /* défilement : l'eau monte dans le tuyau, en-tête, parallaxe, bouton d'appel */
  var eau=d.getElementById("eau"),hero=d.querySelector(".hero,.rh"),px=d.getElementById("parallax"),ap=d.getElementById("appel"),tick=false;
  function maj(){tick=false;var h=d.documentElement,k=h.scrollTop/Math.max(1,h.scrollHeight-innerHeight);
    if(eau)eau.style.setProperty("--p",Math.min(1,k).toFixed(4));
    if(hd&&hero)hd.classList.toggle("sc",hero.getBoundingClientRect().bottom<70);
    if(ap&&d.querySelector(".hero"))ap.classList.toggle("on",scrollY>innerHeight*.9);
    if(px&&!red){var r=px.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){var q=(r.top+r.height/2-innerHeight/2)/innerHeight;px.style.setProperty("--py",(-7-q*7).toFixed(2)+"%")}}}
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(maj)}},{passive:true});addEventListener("resize",maj);maj();

  /* quel est votre souci ? */
  var SMS={fuite:"Bonjour, j'ai une fuite d'eau. Mon adresse : ",chaude:"Bonjour, je n'ai plus d'eau chaude. Mon appareil : … Mon adresse : ",panne:"Bonjour, mon chauffage est en panne. Appareil : … Code d'erreur : … Mon adresse : ",pac:"Bonjour, je réfléchis à une pompe à chaleur. Surface : … m². Chauffage actuel : … Ma commune : ",sdb:"Bonjour, j'ai un projet de salle de bains. Dimensions : … Ma commune : "};
  var bs=d.querySelectorAll(".sc-b");
  bs.forEach(function(b){var p=b.nextElementSibling,s=p&&p.querySelector("[data-sms]");if(s)s.href="sms:+33625892768?&body="+encodeURIComponent(SMS[b.dataset.k]);
    b.addEventListener("click",function(){var o=b.getAttribute("aria-expanded")!=="true";bs.forEach(function(x){x.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",o)})});

  /* filtres + visionneuse */
  var fb=d.querySelectorAll(".ft button"),figs=[].slice.call(d.querySelectorAll(".grille figure")),nb=d.getElementById("nb");
  fb.forEach(function(b){b.addEventListener("click",function(){fb.forEach(function(x){x.setAttribute("aria-pressed",x===b)});var f=b.dataset.f,n=0;
    figs.forEach(function(g){var on=f==="tout"||g.dataset.c===f;g.classList.toggle("off",!on);if(on){n++;g.classList.remove("in");void g.offsetWidth;g.classList.add("in")}});if(nb)nb.textContent=n})});
  var lb=d.getElementById("lb");
  if(lb){var li=d.getElementById("lbI"),lc=d.getElementById("lbC"),ln=d.getElementById("lbN"),cur=0,x0=null;
    function vis(){return figs.filter(function(g){return !g.classList.contains("off")})}
    function ouvre(i){var v=vis();cur=(i+v.length)%v.length;var im=v[cur].querySelector("img");li.src=im.src;li.alt=im.alt;lc.textContent=v[cur].querySelector("figcaption").textContent;ln.textContent=(cur+1)+" / "+v.length;lb.classList.add("on")}
    figs.forEach(function(g){g.addEventListener("click",function(){ouvre(vis().indexOf(g))})});
    function ferme(){lb.classList.remove("on")}
    d.getElementById("lbX").addEventListener("click",ferme);d.getElementById("lbP").addEventListener("click",function(){ouvre(cur-1)});d.getElementById("lbS").addEventListener("click",function(){ouvre(cur+1)});
    addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")ferme();if(e.key==="ArrowLeft")ouvre(cur-1);if(e.key==="ArrowRight")ouvre(cur+1)});
    lb.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});
    lb.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)ouvre(cur+(dx<0?1:-1));x0=null},{passive:true})}
})();
