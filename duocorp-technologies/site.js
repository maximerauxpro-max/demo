(function(){
  var d=document,b=d.body,calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* chargement : les deux encres se mettent en place */
  function pret(){requestAnimationFrame(function(){b.classList.add("charge")})}
  if(d.fonts&&d.fonts.ready){var fait=false;d.fonts.ready.then(function(){if(!fait){fait=true;pret()}});setTimeout(function(){if(!fait){fait=true;pret()}},1200)}else pret();

  /* menu mobile */
  var mb=d.getElementById("mb"),nav=d.getElementById("nav"),hd=d.querySelector(".hd");
  if(mb&&nav){
    mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o);hd.classList.toggle("menu",o);b.style.overflow=o?"hidden":""});
    nav.addEventListener("click",function(e){if(e.target.closest("a")){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false");hd.classList.remove("menu");b.style.overflow=""}});
    d.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("ouvert"))mb.click()});
  }

  /* apparitions */
  var rv=d.querySelectorAll(".rv,.venn,.etapes li");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;
      var i=el.parentNode?[].indexOf.call(el.parentNode.children,el):0;
      if(el.tagName==="LI")el.style.transitionDelay=(i*0.12)+"s";
      el.classList.add("vu");io.unobserve(el)}})},{rootMargin:"0px 0px -10% 0px"});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add("vu")});

  /* en-tête au défilement */
  var t=false;function tour(){t=false;if(hd)hd.classList.toggle("plein",scrollY>12)}
  addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(tour)}},{passive:true});tour();

  /* héros : le calque corail suit la souris (léger décalage de repérage, comme un tirage en deux passages) */
  var duo=d.querySelector(".duo");
  if(duo&&!calme&&matchMedia("(hover:hover) and (min-width:901px)").matches){
    setTimeout(function(){duo.classList.add("libre")},1800);
    var hero=d.querySelector(".hero");
    hero.addEventListener("mousemove",function(e){var r=hero.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      duo.style.setProperty("--dx",(26+x*-40).toFixed(1)+"px");duo.style.setProperty("--dy",(14+y*-22).toFixed(1)+"px")});
    hero.addEventListener("mouseleave",function(){duo.style.setProperty("--dx","26px");duo.style.setProperty("--dy","14px")});
  }

  /* formulaire de contact (maquette : rien n'est envoyé) */
  var f=d.getElementById("form");
  if(f){
    f.addEventListener("submit",function(e){e.preventDefault();var ok=true,premier=null;
      f.querySelectorAll("[data-req]").forEach(function(c){var i=c.querySelector("input,textarea"),v=i.value.trim(),bon=v.length>0;
        if(bon&&i.type==="email")bon=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        c.classList.toggle("ko",!bon);if(!bon){ok=false;if(!premier)premier=i}});
      var r=d.getElementById("retour");
      if(!ok){r.classList.remove("on");premier.focus();return}
      r.classList.add("on");r.focus();
    });
    f.addEventListener("input",function(e){var c=e.target.closest(".champ");if(c)c.classList.remove("ko")});
  }
})();
