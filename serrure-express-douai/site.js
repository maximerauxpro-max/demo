(function(){
  var d=document,calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* menu */
  var mb=d.getElementById("mb"),nav=d.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});
    nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  /* titres mot par mot */
  function coupe(el){var n=0;(function walk(node){[].slice.call(node.childNodes).forEach(function(c){
    if(c.nodeType===3){var parts=c.textContent.split(/([ \t\n\r]+)/),fr=d.createDocumentFragment();
      parts.forEach(function(p){if(!p)return;if(/^[ \t\n\r]+$/.test(p)){fr.appendChild(d.createTextNode(p));return}
        var w=d.createElement("span");w.className="w";var s=d.createElement("span");s.textContent=p;s.style.transitionDelay=(n++*0.06)+"s";w.appendChild(s);fr.appendChild(w)});
      node.replaceChild(fr,c)}else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})})(el)}
  d.querySelectorAll("[data-split]").forEach(coupe);
  /* apparitions */
  var rv=d.querySelectorAll(".rv,[data-split],.p-img,.carte");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:0});
    rv.forEach(function(el){io.observe(el)});
    setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900);
  }else rv.forEach(function(el){el.classList.add("vu")});
  /* en-tête, parallaxe, clé taillée */
  var hd=d.querySelector(".hd"),par=d.querySelectorAll("[data-par]"),der=d.querySelector(".der"),cle=d.querySelector(".cle-svg"),
      crans=cle?cle.querySelectorAll(".cran"):[],etapes=der?der.querySelectorAll(".etape"):[],brille=false,t=false;
  function tour(){t=false;var ih=innerHeight;
    if(hd)hd.classList.toggle("plein",scrollY>30);
    if(!calme&&innerWidth>860)par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>ih)return;var k=parseFloat(el.getAttribute("data-par"))||.1;el.style.transform="translate3d(0,"+((r.top+r.height/2-ih/2)*-k).toFixed(1)+"px,0)"});
    if(der&&cle){var r=der.getBoundingClientRect(),p=Math.min(1,Math.max(0,(ih*.8-r.top)/(r.height*.75)));
      var n=Math.floor(p*(crans.length+.6));
      crans.forEach(function(c,i){if(i<n)c.classList.add("on")});
      etapes.forEach(function(e,i){if(i<Math.max(1,n))e.classList.add("on")});
      if(n>=crans.length&&!brille){brille=true;cle.classList.add("brille")}}
  }
  addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(tour)}},{passive:true});addEventListener("resize",tour);tour();
  /* image qui suit le curseur sur la liste des situations (ordinateur) */
  var ap=d.querySelector(".apercu-img");
  if(ap&&matchMedia("(hover:hover) and (min-width:861px)").matches){var im=ap.querySelector("img"),x=0,y=0,cx=0,cy=0,actif=false;
    d.querySelectorAll(".sit").forEach(function(s){
      s.addEventListener("mouseenter",function(){im.src=s.getAttribute("data-img");ap.classList.add("on");actif=true});
      s.addEventListener("mouseleave",function(){ap.classList.remove("on");actif=false})});
    addEventListener("mousemove",function(e){x=e.clientX;y=e.clientY});
    (function anim(){cx+=(x-cx)*.14;cy+=(y-cy)*.14;ap.style.left=cx+"px";ap.style.top=cy+"px";requestAnimationFrame(anim)})()}
  /* formulaire d'urgence : message SMS composé */
  var f=d.getElementById("urg");
  if(f){var bul=d.getElementById("bulle"),sms=d.getElementById("sms"),NUM="+33666061388",pos="",le=d.getElementById("loc-etat");
    function v(n){var c=f.querySelector('[name="'+n+'"]:checked');return c?c.value:""}
    function maj(){var sit=v("situation"),lieu=v("lieu"),assu=v("assurance"),com=f.commune.value.trim(),adr=f.adresse.value.trim(),nom=f.nom.value.trim(),msg=f.message.value.trim();
      var l=["Bonjour,"];
      l.push(sit?sit+(lieu?" ("+lieu.toLowerCase()+")":"")+".":"J'ai besoin d'un serrurier"+(lieu?" ("+lieu.toLowerCase()+")":"")+".");
      if(com||adr)l.push("Adresse : "+[adr,com].filter(Boolean).join(", ")+".");
      if(pos)l.push("Ma position : "+pos);
      if(assu)l.push("Assurance habitation : "+assu.toLowerCase()+".");
      if(msg)l.push(msg);
      l.push("Pouvez-vous me rappeler ?");if(nom)l.push(nom);
      var txt=l.join("\n");bul.textContent=txt;sms.href="sms:"+NUM+"?&body="+encodeURIComponent(txt)}
    var bl=d.getElementById("loc");
    if(bl)bl.addEventListener("click",function(){if(!navigator.geolocation){le.textContent="Localisation indisponible sur cet appareil.";return}
      le.textContent="Recherche de votre position…";
      navigator.geolocation.getCurrentPosition(function(p){pos="https://maps.google.com/?q="+p.coords.latitude.toFixed(5)+","+p.coords.longitude.toFixed(5);le.textContent="Position ajoutée au message.";maj()},
        function(){le.textContent="Position non obtenue : indiquez l'adresse.";},{enableHighAccuracy:true,timeout:9000})});
    f.addEventListener("input",maj);f.addEventListener("change",maj);f.addEventListener("submit",function(e){e.preventDefault();location.href=sms.href});maj()}
})();
