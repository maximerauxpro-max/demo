(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},800);
  /* la maison qui s'ouvre */
  var els=document.querySelectorAll("#maison .el"),tout=document.getElementById("tout"),scene=document.querySelector(".scene");
  if(els.length){
    function etat(){var n=document.querySelectorAll("#maison .el.on").length;tout.textContent=n===els.length?"Tout fermer":"Tout ouvrir"}
    els.forEach(function(e){e.addEventListener("click",function(){e.classList.toggle("on");etat()})});
    tout.addEventListener("click",function(){var all=document.querySelectorAll("#maison .el.on").length===els.length;els.forEach(function(e,i){setTimeout(function(){e.classList.toggle("on",!all)},i*160)});setTimeout(etat,900)});
    /* démonstration au chargement : tout s'ouvre, un à un */
    scene.classList.add("hint");setTimeout(function(){els.forEach(function(e,i){setTimeout(function(){e.classList.add("on");if(i===els.length-1)etat()},600+i*420)})},700);
    setTimeout(function(){scene.classList.remove("hint")},4200);
  }
  /* liste de devis */
  var f=document.getElementById("f");
  if(f){
    var txt=document.getElementById("txt"),sms=document.getElementById("sms"),mail=document.getElementById("mail");
    f.querySelectorAll(".it").forEach(function(it){var o=it.querySelector("output");it.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){var v=Math.max(0,Math.min(20,+o.value+ +b.dataset.d));o.value=v;o.textContent=v;it.classList.toggle("on",v>0);maj()})})});
    function maj(){var l=[];f.querySelectorAll(".it").forEach(function(it){var v=+it.querySelector("output").textContent,n=it.dataset.n.split("|");if(v>0)l.push(v+" "+(v>1?n[1]:n[0]))});
      var d=new FormData(f),m=d.get("m"),v=(d.get("v")||"").toString().trim();
      var s=l.length?"Bonjour, je souhaiterais un devis pour "+(l.length>1?l.slice(0,-1).join(", ")+" et "+l[l.length-1]:l[0])+(m==="à conseiller"?", matière à me conseiller":", en "+m)+(v?", à "+v:"")+". Pouvez-vous me rappeler ?":"Ajoutez ce qu'il vous faut avec les boutons +.";
      txt.textContent=s;sms.href="sms:+33688072486?&body="+encodeURIComponent(s);mail.href="mailto:jean-luc.doualle@orange.fr?subject="+encodeURIComponent("Demande de devis")+"&body="+encodeURIComponent(s)}
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
  }
})();
