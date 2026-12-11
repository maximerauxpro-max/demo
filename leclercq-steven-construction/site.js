(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900)}else rv.forEach(function(el){el.classList.add("vu")});
  /* formulaire : le message se prepare tout seul */
  var f=document.querySelector("form[data-mail]");
  if(f){
    var out=document.getElementById("apercu"),mail=document.getElementById("envoi-mail"),sms=document.getElementById("envoi-sms");
    var maj=function(){
      var l=[];
      f.querySelectorAll("[data-q]").forEach(function(g){var v=[];g.querySelectorAll("input:checked").forEach(function(i){v.push(i.value)});g.querySelectorAll("input[type=text],input[type=tel],textarea").forEach(function(i){if(i.value.trim())v.push(i.value.trim())});if(v.length)l.push(g.getAttribute("data-q")+" : "+v.join(", "))});
      var s=f.getAttribute("data-intro")+"\n\n"+(l.length?l.join("\n"):"(choisissez ci-dessus)")+"\n\nPouvez-vous me recontacter ?\nMerci.";
      out.textContent=s;
      mail.href="mailto:"+f.getAttribute("data-mail")+"?subject="+encodeURIComponent(f.getAttribute("data-sujet"))+"&body="+encodeURIComponent(s);
      if(sms)sms.href="sms:"+f.getAttribute("data-sms")+"?&body="+encodeURIComponent(s);
    };
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
  }
  /* filtres et visionneuse des realisations */
  var fl=document.querySelectorAll("[data-filtre]"),items=document.querySelectorAll(".gal figure");
  fl.forEach(function(b){b.addEventListener("click",function(){var c=b.getAttribute("data-filtre");fl.forEach(function(x){x.setAttribute("aria-pressed",x===b)});items.forEach(function(it){it.hidden=!(c==="tout"||it.getAttribute("data-cat")===c)})})});
  var lb=document.getElementById("lb");
  if(lb){var li=lb.querySelector("img"),lc=lb.querySelector("p");
    items.forEach(function(it){it.addEventListener("click",function(){var im=it.querySelector("img");li.src=im.src;li.alt=im.alt;lc.textContent=it.querySelector("figcaption").textContent;lb.hidden=false;document.body.style.overflow="hidden"})});
    lb.addEventListener("click",function(){lb.hidden=true;document.body.style.overflow=""});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden){lb.hidden=true;document.body.style.overflow=""}});
  }
  /* interrupteur du heros */
  var sw=document.getElementById("inter"),h=document.querySelector(".hero");
  if(sw&&h){var on=function(v){h.classList.toggle("allume",v);sw.setAttribute("aria-pressed",v)};sw.addEventListener("click",function(){on(!h.classList.contains("allume"))});setTimeout(function(){on(true)},650)}
})();
