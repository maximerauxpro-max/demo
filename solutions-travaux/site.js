(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},700);
  /* avant / après */
  var red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll(".aa").forEach(function(a){
    var r=a.querySelector("input"),touche=false;
    function set(v){a.style.setProperty("--p",v+"%")}
    r.addEventListener("input",function(){touche=true;set(r.value)});
    /* petit balayage pour montrer que ça glisse, une fois visible */
    if(!red&&"IntersectionObserver" in window){var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();
      var t0=null;function f(t){if(touche)return;if(!t0)t0=t;var k=(t-t0)/2200;if(k>1){set(50);r.value=50;return}var v=50+Math.sin(k*Math.PI*2)*30;set(v.toFixed(1));r.value=v;requestAnimationFrame(f)}
      setTimeout(function(){requestAnimationFrame(f)},500)},{threshold:.5});o.observe(a)}
  });
  /* nuancier */
  var mur=document.getElementById("mur"),bs=document.querySelectorAll(".tons button"),nm=document.getElementById("tonN");
  bs.forEach(function(b){b.addEventListener("click",function(){bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});mur.setAttribute("fill",b.dataset.c);nm.textContent=b.dataset.n})});
})();
