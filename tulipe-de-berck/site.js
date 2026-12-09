(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900)}else rv.forEach(function(el){el.classList.add("vu")});

  /* commande de fleurs */
  var f=document.getElementById("cmd");if(!f)return;
  var t=document.getElementById("ticket"),a=document.getElementById("envoi");
  function val(n){var x=f.querySelector('input[name="'+n+'"]:checked');return x?x.value:""}
  function v(id){return document.getElementById(id).value.trim()}
  function maj(){
    var d=v("date"),jour="";
    if(d){var p=d.split("-");jour=p[2]+"/"+p[1]+"/"+p[0]}
    var s="Bonjour,\n\nJe souhaite commander des fleurs :\n- occasion : "+val("occ")+"\n- "+val("liv");
    if(jour)s+="\n- pour le : "+jour;
    if(v("msg"))s+="\n- mes envies : "+v("msg");
    s+="\n\nMerci de me rappeler."+(v("nom")?"\n"+v("nom"):"");
    t.textContent=s;
    a.href="mailto:contact@tulipe.fr?subject="+encodeURIComponent("Commande de fleurs - "+val("occ")+(jour?" - "+jour:""))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
