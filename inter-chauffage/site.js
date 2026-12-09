(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900)}else rv.forEach(function(el){el.classList.add("vu")});

  /* guide « quelle énergie ? » : pistes à étudier, jamais de chiffres promis */
  var f=document.getElementById("g");if(!f)return;
  var rep=document.getElementById("rep"),envoi=document.getElementById("envoi");
  var S={
    pac:{img:"pac.jpg",n:"Piste A.01",t:"Pompe à chaleur air-eau",p:"Elle remplace la chaudière et se raccorde à vos radiateurs ou à votre plancher chauffant. On vérifie d'abord vos radiateurs et l'isolation."},
    geo:{img:"cuivre.jpg",n:"Piste A.02",t:"Pompe à chaleur géothermique",p:"Si votre terrain le permet : la chaleur du sol est stable toute l'année. Une étude sur place est indispensable."},
    bois:{img:"insert.jpg",n:"Piste B",t:"Insert, poêle ou chaudière à bois",p:"En appoint dans la pièce de vie, ou comme chauffage principal avec une chaudière à bois."},
    cet:{img:"raccord.jpg",n:"Piste C.02",t:"Chauffe-eau thermodynamique",p:"L'eau chaude produite par une petite pompe à chaleur, en remplacement d'un ballon électrique classique."},
    chaud:{img:"vannes.jpg",n:"Piste C.01",t:"Chaudière gaz récente",p:"Si vous gardez le gaz : une chaudière à condensation récente, bien réglée, et un entretien suivi."}
  };
  function val(n){var x=f.querySelector('input[name="'+n+'"]:checked');return x?x.value:""}
  function maj(){
    var log=val("log"),act=val("act"),but=val("but"),l=[];
    if(but==="l'eau chaude"){l=["cet","pac"]}
    else if(but==="le plaisir du feu de bois"){l=["bois","pac"]}
    else{
      if(log==="appartement")l=act==="gaz"?["chaud","cet"]:["cet","pac"];
      else if(act==="bois")l=["bois","pac"];
      else if(act==="gaz")l=["pac","chaud"];
      else l=log==="maison récente ou rénovée"?["pac","geo"]:["pac","bois"];
    }
    rep.innerHTML=l.map(function(k){var s=S[k];return '<article class="sol"><img src="img/'+s.img+'" alt=""><div><span class="mono">'+s.n+'</span><h3>'+s.t+'</h3><p>'+s.p+'</p></div></article>'}).join("")+'<p class="note">Ce guide donne des pistes, pas un devis : chaque maison est différente, on confirme tout lors d\'une visite.</p>';
    var qui=document.getElementById("qui").value.trim();
    var s="Bonjour,\n\nJ'ai fait le guide sur votre site :\n- logement : "+log+"\n- chauffage actuel : "+act+"\n- ce qui compte : "+but+"\n- pistes proposées : "+l.map(function(k){return S[k].t}).join(", ")+"\n\nPouvez-vous me recontacter pour en parler ?"+(qui?"\n"+qui:"");
    envoi.href="mailto:interchauffage@wanadoo.fr?subject="+encodeURIComponent("Projet de chauffage - "+log)+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
