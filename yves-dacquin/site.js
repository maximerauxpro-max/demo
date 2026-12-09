(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:0});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("vu")})},900)}else rv.forEach(function(el){el.classList.add("vu")});

  /* demande d'entretien ou de dépannage */
  var f=document.getElementById("ent");if(!f)return;
  var t=document.getElementById("txt"),sms=document.getElementById("sms"),mail=document.getElementById("mail");
  function val(n){var x=f.querySelector('input[name="'+n+'"]:checked');return x?x.value:""}
  function v(id){return document.getElementById(id).value.trim()}
  function maj(){
    var s="Bonjour Monsieur Dacquin,\n\nJ'aurais besoin "+val("besoin")+" pour ma "+val("app")+(v("ville")?", à "+v("ville"):"")+".\nPouvez-vous me rappeler pour fixer un passage ?\n\nMerci"+(v("nom")?",\n"+v("nom"):".");
    t.textContent=s;
    sms.href="sms:+33607066546?&body="+encodeURIComponent(s);
    mail.href="mailto:yves.dacquin@orange.fr?subject="+encodeURIComponent((val("besoin")==="d'un entretien"?"Entretien":"Dépannage")+" - "+val("app"))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
