(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb&&nav){mb.addEventListener("click",function(){var o=nav.classList.toggle("ouvert");mb.setAttribute("aria-expanded",o)});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("ouvert");mb.setAttribute("aria-expanded","false")}})}
  var rv=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add("vu")});

  /* nuancier */
  var ech=document.getElementById("ech"),nom=document.getElementById("nom");
  document.querySelectorAll(".pastilles button").forEach(function(b){b.addEventListener("click",function(){
    document.querySelectorAll(".pastilles button").forEach(function(x){x.setAttribute("aria-checked","false")});
    b.setAttribute("aria-checked","true");ech.style.setProperty("--t",b.dataset.c);nom.textContent=b.dataset.n;
  })});

  /* formulaire */
  var f=document.getElementById("fq");if(!f)return;
  var txt=document.getElementById("txt"),sms=document.getElementById("sms"),mail=document.getElementById("mail");
  function vals(n){return [].slice.call(f.querySelectorAll('input[name="'+n+'"]:checked')).map(function(i){return i.value})}
  function maj(){
    var t=vals("t"),m=vals("m")[0],e=vals("e"),v=f.v.value.trim(),n=f.n.value.trim();
    var s="Bonjour Monsieur Quenehen,\n"+(t.length?"Je souhaite un devis pour : "+t.join(", ")+".":"Je souhaite un devis pour ma façade.")
      +(m?"\nMaison "+m+".":"")+(e.length?"\nJ'ai remarqué : "+e.join(", ")+".":"")+(v?"\nCommune : "+v+".":"")
      +"\nPouvez-vous me rappeler ?"+(n?"\n"+n:"");
    txt.textContent=s;
    sms.href="sms:+33618101045?&body="+encodeURIComponent(s);
    mail.href="mailto:quenehen.j@hotmail.com?subject="+encodeURIComponent("Demande de devis façade"+(v?" ("+v+")":""))+"&body="+encodeURIComponent(s);
  }
  f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
})();
