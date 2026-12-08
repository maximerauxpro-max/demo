(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* compose ton cornet : parfums de la carte publiée */
  var P=[["Vanille","#f6ead0"],["Chocolat","#7a4a32"],["Fraise","#f3a3a6"],["Pistache","#b9cf8c"],["Caramel beurre salé","#d9a15b"],["Citron meringué","#f6e48e"],["Menthe-chocolat","#a9dcc4"],["Spéculoos","#c98b56"],["Violette","#b9a2d8"],["Nougat de Montélimar","#efe0c2"],["Rhum-raisins","#e8d3a8"],["Kinder","#e9cfa8"],["Framboise (sorbet)","#e35b75"],["Mangue (sorbet)","#f7b443"],["Passion (sorbet)","#f4c84a"],["Fraise basilic (sorbet)","#e97f86"]];
  var PRIX={1:"4 €",2:"5,50 €",3:"7,50 €"};
  var zone=document.getElementById("parfums"),boules=document.getElementById("boules"),recap=document.getElementById("recap"),prix=document.getElementById("prix");
  if(!zone)return initCarte();
  var n=1,choix=[0];
  P.forEach(function(p,i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed",i===0);b.innerHTML="<i style='background:"+p[1]+"'></i>"+p[0];b.addEventListener("click",function(){var k=choix.indexOf(i);if(k>-1){if(choix.length>1)choix.splice(k,1)}else{choix.push(i);if(choix.length>n)choix.shift()}maj()});zone.appendChild(b)});
  document.querySelectorAll(".nb button").forEach(function(b){b.addEventListener("click",function(){n=+b.dataset.n;document.querySelectorAll(".nb button").forEach(function(x){x.setAttribute("aria-checked",x===b)});while(choix.length>n)choix.pop();var j=0;while(choix.length<n){if(choix.indexOf(j)<0)choix.push(j);j++}maj()})});
  function maj(){
    zone.querySelectorAll("button").forEach(function(b,i){b.setAttribute("aria-pressed",choix.indexOf(i)>-1)});
    var html="";choix.forEach(function(i){html+="<span class='boule' style='background:"+P[i][1]+"'></span>"});boules.innerHTML=html;
    recap.textContent=n+(n>1?" boules : ":" boule : ")+choix.map(function(i){return P[i][0].toLowerCase()}).join(", ");
    prix.textContent=PRIX[n];
  }
  maj();
  function initCarte(){}
})();
(function(){
  var tb=document.querySelectorAll(".bascule button");
  function ouvre(id){tb.forEach(function(b){var on=b.getAttribute("aria-controls")===id;b.setAttribute("aria-selected",on);document.getElementById(b.getAttribute("aria-controls")).classList.toggle("on",on)})}
  tb.forEach(function(b){b.addEventListener("click",function(){ouvre(b.getAttribute("aria-controls"));history.replaceState(null,"","#"+b.getAttribute("aria-controls"))})});
  if(tb.length&&location.hash&&document.getElementById(location.hash.slice(1)))ouvre(location.hash.slice(1));
})();
