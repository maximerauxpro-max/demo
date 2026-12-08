(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* à toute heure */
  var M=[
    ["Petit-déjeuner","Salé, à l'anglaise, ou sucré, à la française : pour bien commencer la journée au Touquet.",285],
    ["Déjeuner","Sur le pouce (croque-monsieur, salade) ou pour prendre son temps : moules marinières, plats de brasserie, menu Bistrot le midi en semaine.",360],
    ["Goûter","Crêpes, glaces, chocolat chaud ou café viennois, en salle ou en terrasse.",480],
    ["Dîner","Une pièce de viande ou de poisson au four à braise, ou l'un des menus. Jusqu'à 22 h en semaine, minuit le week-end.",600]];
  var bs=document.querySelectorAll(".onglets button"),t=document.getElementById("mtxt"),ai=document.getElementById("aiguille");
  bs.forEach(function(b){b.addEventListener("click",function(){var m=M[+b.dataset.m];bs.forEach(function(x){x.setAttribute("aria-selected","false")});b.setAttribute("aria-selected","true");
    t.innerHTML="<h3>"+m[0]+"</h3><p>"+m[1]+"</p>";t.classList.remove("change");void t.offsetWidth;t.classList.add("change");ai.style.transform="rotate("+m[2]+"deg)"})});

  /* carte : rubrique active */
  var fl=document.querySelectorAll("#filtres a"),rub=document.querySelectorAll(".rub");
  if(fl.length&&"IntersectionObserver" in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fl.forEach(function(a){var on=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("on",on);if(on&&a.scrollIntoView&&window.innerWidth<760)a.parentNode.scrollTo({left:a.offsetLeft-20,behavior:"smooth"})})}})},{rootMargin:"-40% 0px -55% 0px"});rub.forEach(function(r){io2.observe(r)})}
})();
