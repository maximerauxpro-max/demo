(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},800);
  /* repères sur la photo */
  var D=[["01","Plâtrerie et isolation","Plafond rampant, pignon et cloisons : l'isolant d'abord, les plaques ensuite."],["02","Chauffage","Le radiateur sous la fenêtre, raccordé avant la pose des finitions."],["03","Électricité","Prises, interrupteurs et éclairage, câblés dans les cloisons."]];
  var pts=document.querySelectorAll(".pt"),cur=0,tm;
  function show(i){cur=i;pts.forEach(function(p,j){p.classList.toggle("on",j===i)});document.getElementById("legn").textContent=D[i][0];document.getElementById("legt").textContent=D[i][1];document.getElementById("legd").textContent=D[i][2]}
  if(pts.length){pts.forEach(function(p){p.addEventListener("click",function(){clearInterval(tm);show(+p.dataset.i)})});show(0);tm=setInterval(function(){show((cur+1)%3)},3800)}
  /* coupe de mur qui se monte au défilement */
  var wall=document.getElementById("wall");
  if(wall){var ly=wall.querySelectorAll(".ly"),st=wall.querySelectorAll(".steps li"),mx=0;
    function step(){var r=wall.getBoundingClientRect(),p=(innerHeight*0.9-r.top)/(r.height*0.9+innerHeight*0.25);p=Math.max(0,Math.min(1,p));var n=Math.max(mx,Math.ceil(p*ly.length));mx=n;
      ly.forEach(function(l,i){l.classList.toggle("in",i<n)});st.forEach(function(l,i){l.classList.toggle("in",i<n)})}
    addEventListener("scroll",step,{passive:true});step();}
  /* filtres chantiers */
  var flt=document.querySelectorAll(".flt button");
  flt.forEach(function(b){b.addEventListener("click",function(){flt.forEach(function(x){x.classList.toggle("on",x===b)});var f=b.dataset.f;document.querySelectorAll("#gal figure").forEach(function(g){g.classList.toggle("off",f!=="tout"&&g.dataset.c!==f)})})});
})();
