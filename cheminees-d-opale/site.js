(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav"),hd=document.getElementById("hd");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  addEventListener("scroll",function(){if(hd&&!/choisir/.test(location.pathname))hd.classList.toggle("sc",scrollY>40)},{passive:true});
  /* apparition au défilement */
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("in")});
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},700);
  var root=document.documentElement;
  /* braises qui montent */
  var cv=document.getElementById("braises"),red=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var teinte=[232,115,58];
  if(cv&&!red){
    var cx=cv.getContext("2d"),W,H,P=[],dpr=Math.min(2,devicePixelRatio||1);
    function rs(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
    rs();addEventListener("resize",rs);
    function nv(){return{x:Math.random()*W,y:H+10,r:Math.random()*2.2+.6,v:Math.random()*.7+.35,d:Math.random()*Math.PI*2,a:Math.random()*.6+.4}}
    for(var i=0;i<60;i++){var p=nv();p.y=Math.random()*H;P.push(p)}
    var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
    (function f(){requestAnimationFrame(f);if(!vis)return;cx.clearRect(0,0,W,H);
      for(var i=0;i<P.length;i++){var p=P[i];p.y-=p.v;p.d+=.02;p.x+=Math.sin(p.d)*.4;var k=p.y/H;
        if(p.y<-10){P[i]=nv();continue}
        cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fillStyle="rgba("+teinte.join(",")+","+(p.a*Math.max(0,k)).toFixed(3)+")";cx.fill()}})();
  }
  /* bois / granulés */
  var T={bois:["La flamme haute, le crépitement, l'odeur du bûcher : le feu à l'ancienne, avec le rendement d'un appareil d'aujourd'hui.",[232,115,58]],
    granules:["Un réservoir, un thermostat, une programmation : le poêle à granulés s'allume avant votre retour et règle la chaleur tout seul.",[241,170,80]],
    deux:["Certains appareils acceptent les deux : bûches le week-end, granulés en semaine. Le showroom vous montre lesquels.",[236,138,66]]};
  var bs=document.querySelectorAll(".choix button"),ct=document.getElementById("choixT");
  bs.forEach(function(b){b.addEventListener("click",function(){bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});var t=T[b.dataset.c];ct.textContent=t[0];teinte=t[1];root.style.setProperty("--flamme",t[1].join(","))})});
  /* page trouver mon feu */
  var f=document.getElementById("f");
  if(f){
    var rT=document.getElementById("rT"),rP=document.getElementById("rP"),rI=document.getElementById("rImg"),rM=document.getElementById("rMail");
    function maj(){var d=new FormData(f),v=function(k){return (d.get(k)||"").toString()};
      var ex=v("existant"),env=v("envie"),co=v("comb"),t,p,img;
      if(ex==="une cheminée ouverte"){t=co==="granulés"?"L'insert à granulés":"L'insert";p="Il se glisse dans votre cheminée ouverte : vous gardez l'âtre, mais la chaleur reste enfin dans la maison.";img="insert-ardoise"}
      else if(env==="programmer et oublier"||co==="granulés"){t="Le poêle à granulés";p="Réservoir, thermostat et programmation : la maison est chaude quand vous rentrez, sans allumer de feu.";img="granules"}
      else if(env==="un objet design"){t="Le poêle suspendu";p="Accroché au mur ou au plafond, il libère le sol et devient la pièce maîtresse du séjour.";img="suspendu"}
      else {t="Le poêle à bois";p="Une grande vitre, de belles flammes et la chaleur douce du bois, pour "+v("surface")+".";img="salle-mer"}
      if(rT.textContent!==t){rI.style.opacity=0;setTimeout(function(){rI.src="img/"+img+".jpg";rI.style.opacity=1},250)}
      rT.textContent=t;rP.textContent=p;
      var msg="Bonjour, je cherche un feu pour une pièce de "+v("surface")+". Chez moi il y a "+ex+", je voudrais surtout "+env+", combustible : "+co+". Votre piste : "+t.toLowerCase()+". Quand puis-je passer au showroom ?";
      rM.href="mailto:chemopa@orange.fr?subject="+encodeURIComponent("Rendez-vous au showroom")+"&body="+encodeURIComponent(msg)}
    f.addEventListener("change",maj);maj();
  }
})();
