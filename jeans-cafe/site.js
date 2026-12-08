(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav"),hd=document.getElementById("hd");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  if(hd&&!hd.classList.contains("plein")){var f=function(){hd.classList.toggle("scrolled",window.scrollY>60)};f();window.addEventListener("scroll",f,{passive:true})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* diaporama du hero */
  var hi=document.querySelectorAll(".hero-bg img"),k=0;
  if(hi.length>1&&!matchMedia("(prefers-reduced-motion:reduce)").matches){setInterval(function(){hi[k].classList.remove("on");k=(k+1)%hi.length;hi[k].classList.add("on")},6000)}

  /* onglets de la carte */
  var tb=document.querySelectorAll(".tabs button");
  function ouvre(id){tb.forEach(function(b){var on=b.getAttribute("aria-controls")===id;b.setAttribute("aria-selected",on);document.getElementById(b.getAttribute("aria-controls")).classList.toggle("on",on)})}
  tb.forEach(function(b){b.addEventListener("click",function(){ouvre(b.getAttribute("aria-controls"));history.replaceState(null,"","#"+b.getAttribute("aria-controls"))})});
  if(tb.length&&location.hash&&document.getElementById(location.hash.slice(1)))ouvre(location.hash.slice(1));
})();
