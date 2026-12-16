(function(){
  var d=document,calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* menu */
  var mb=d.getElementById("mb"),nav=d.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});
    nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  /* titres mot par mot */
  function coupe(el){var n=0;(function walk(node){[].slice.call(node.childNodes).forEach(function(c){
    if(c.nodeType===3){var parts=c.textContent.split(/(\s+)/),fr=d.createDocumentFragment();
      parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){fr.appendChild(d.createTextNode(p));return}
        var w=d.createElement("span");w.className="w";var s=d.createElement("span");s.textContent=p;s.style.transitionDelay=(n++*0.07)+"s";w.appendChild(s);fr.appendChild(w)});
      node.replaceChild(fr,c)}else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})})(el)}
  d.querySelectorAll("[data-split]").forEach(coupe);
  var rv=d.querySelectorAll(".rv,[data-split],.zoomin");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:0});
    rv.forEach(function(el){io.observe(el)});
    setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900);
  }else rv.forEach(function(el){el.classList.add("vu")});
  /* en-tete, parallaxe, deroule */
  var hd=d.querySelector(".hd"),par=d.querySelectorAll("[data-par]"),der=d.querySelector(".deroule"),ligne=der&&der.querySelector(".ligne"),etapes=der?der.querySelectorAll(".etape"):[],t=false;
  function tour(){t=false;var y=scrollY,ih=innerHeight;
    if(hd)hd.classList.toggle("plein",y>30);
    if(!calme&&innerWidth>900)par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>ih)return;var k=parseFloat(el.getAttribute("data-par"))||.15;el.style.transform="translate3d(0,"+((r.top+r.height/2-ih/2)*-k).toFixed(1)+"px,0) scale(1.06)"});
    if(der){var r=der.getBoundingClientRect(),p=Math.min(1,Math.max(0,(ih*.75-r.top)/(r.height+ih*.25)));if(ligne)ligne.style.setProperty("--p",(p*100).toFixed(1)+"%");
      etapes.forEach(function(e,i){e.classList.toggle("on",p>=i/(etapes.length)+.02)})}
  }
  addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(tour)}},{passive:true});addEventListener("resize",tour);tour();
  /* projecteur qui suit la souris (hero) */
  var hero=d.querySelector(".hero"),spot=d.querySelector(".spot");
  if(hero&&spot&&!calme&&matchMedia("(hover:hover)").matches){hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();spot.style.setProperty("--x",(e.clientX-r.left)+"px");spot.style.setProperty("--y",(e.clientY-r.top)+"px")})}
  /* formulaire de reservation */
  var f=d.getElementById("resa");
  if(f){var ap=d.getElementById("apercu"),sms=d.getElementById("sms"),NUM="+33678932502";
    function val(n){var c=f.querySelectorAll('[name="'+n+'"]:checked');return [].map.call(c,function(x){return x.value})}
    function maj(){var type=val("type")[0],inv=val("invites")[0],bes=val("besoin"),sty=val("styles"),date=f.date.value,lieu=f.lieu.value.trim(),nom=f.nom.value.trim(),msg=f.message.value.trim();
      var l=["Bonjour Fred,"];
      var ART={"Mariage":"un mariage","Anniversaire":"un anniversaire","Comité d'entreprise":"une soirée de comité d'entreprise","Soirée d'association":"une soirée d'association","Autre":"une soirée"};
      l.push(type?"Je prépare "+ART[type]+(date?" pour le "+new Date(date+"T12:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"")+(lieu?", à "+lieu:"")+".":"Je cherche un DJ"+(date?" pour le "+new Date(date+"T12:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"")+(lieu?", à "+lieu:"")+".");
      if(inv)l.push("Nous serons "+inv+".");
      if(bes.length)l.push("Il me faudrait : "+bes.map(function(x){return x.indexOf("DJ")===0?x:x.toLowerCase()}).join(", ")+".");
      if(sty.length)l.push("Côté musique : "+sty.join(", ")+".");
      if(msg)l.push(msg);
      l.push("Votre date est-elle libre ?");if(nom)l.push(nom);
      var txt=l.join("\n");ap.textContent=txt;sms.href="sms:"+NUM+"?&body="+encodeURIComponent(txt)}
    f.addEventListener("input",maj);f.addEventListener("change",maj);f.addEventListener("submit",function(e){e.preventDefault();location.href=sms.href});maj()}
})();
