(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* règle de menuisier : progression de lecture */
  var r=document.getElementById("regle"),tic=false;
  function maj(){var h=document.documentElement;r.style.transform="scaleX("+Math.min(1,h.scrollTop/(h.scrollHeight-innerHeight||1))+")";tic=false}
  addEventListener("scroll",function(){if(!tic){tic=true;requestAnimationFrame(maj)}},{passive:true});maj();

  /* savoir-faire : la photo suit la ligne choisie */
  var lis=document.querySelectorAll("#sfl li"),img=document.getElementById("sfimg");
  lis.forEach(function(li){function go(){if(li.classList.contains("on"))return;lis.forEach(function(x){x.classList.remove("on")});li.classList.add("on");if(img){img.classList.add("change");setTimeout(function(){img.onload=function(){img.classList.remove("change")};img.src=li.dataset.img;if(img.complete)img.classList.remove("change")},250)}}
    li.addEventListener("mouseenter",go);li.addEventListener("click",go)});

  /* devis */
  var f=document.getElementById("devis");if(!f)return;
  var a=document.getElementById("envoi");
  function m(){var t=[].slice.call(f.querySelectorAll('.puces input:checked')).map(function(i){return i.value});
    var v=document.getElementById("ville").value.trim(),mat=document.getElementById("mat").value;
    var s="Bonjour,\nJe souhaite un devis pour : "+(t.length?t.join(", "):"un projet")+" ("+mat.toLowerCase()+")."+(v?"\nCommune : "+v+".":"")+"\nMerci de me recontacter.";
    a.href="mailto:artibois62@orange.fr?subject="+encodeURIComponent("Demande de devis"+(v?" - "+v:""))+"&body="+encodeURIComponent(s)}
  f.addEventListener("input",m);f.addEventListener("change",m);m();
})();
