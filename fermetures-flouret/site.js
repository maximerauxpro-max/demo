(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* compteurs */
  var bs=document.querySelectorAll(".cpt-g b");
  if(bs.length&&"IntersectionObserver" in window){var c=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;c.unobserve(e.target);var b=e.target,n=+b.textContent,t0=null;
    function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/1200);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)})},{threshold:.6});bs.forEach(function(b){c.observe(b)})}

  /* dépannage : le mail se prépare selon la panne */
  var a=document.getElementById("dp-mail");
  document.querySelectorAll(".dp-choix button").forEach(function(b){b.addEventListener("click",function(){
    document.querySelectorAll(".dp-choix button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
    a.href="mailto:fermetures.flouret@hotmail.fr?subject="+encodeURIComponent("Dépannage : "+b.dataset.m.toLowerCase())+"&body="+encodeURIComponent("Bonjour,\n"+b.dataset.m+".\nCommune : \nMerci de me rappeler.");
    a.textContent="Envoyer : « "+b.dataset.m+" »";
  })});
})();
