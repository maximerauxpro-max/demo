(function(){
  var mb=document.getElementById("mb"),nav=document.getElementById("nav");
  if(mb) mb.addEventListener("click",function(){var o=nav.classList.toggle("on");mb.setAttribute("aria-expanded",o)});
  if(nav) nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("on");mb&&mb.setAttribute("aria-expanded","false")}});
  var rv=document.querySelectorAll(".rv,.grain");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -10% 0px"});rv.forEach(function(el){io.observe(el)})}
  setTimeout(function(){rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add("in")})},800);
  /* le mètre se déroule au chargement puis suit le défilement */
  var tk=document.getElementById("ticks"),cpt=document.getElementById("cpt");
  if(tk){var base=0,t0=performance.now();
    function draw(k){tk.style.setProperty("--k",k.toFixed(3));cpt.textContent=Math.round(k*300)+" cm"}
    (function intro(now){var p=Math.min(1,(now-t0)/1400);base=.8*(1-Math.pow(1-p,3));draw(base);if(p<1)requestAnimationFrame(intro)})(t0);
    addEventListener("scroll",function(){var d=document.documentElement,s=d.scrollTop/(d.scrollHeight-innerHeight||1);draw(Math.min(1,.8+s*.6))},{passive:true});}
  /* dressing */
  var f=document.getElementById("f");
  if(f){
    var sv=document.getElementById("sv"),NS="http://www.w3.org/2000/svg",leg=document.getElementById("leg2"),sms=document.getElementById("sms");
    function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);sv.appendChild(e);return e}
    function maj(){
      var d=new FormData(f),l=+d.get("l"),h=+d.get("h"),p=d.get("p"),fi=d.get("fi"),v=(d.get("v")||"").toString().trim();
      document.getElementById("ol").textContent=l+" cm";document.getElementById("oh").textContent=h+" cm";
      sv.innerHTML="";var s=1.1,W=l*s,H=h*s,x0=(520-W)/2+10,y0=372-H,n=Math.max(2,Math.round(l/60)),cw=W/n;
      var oak="#D9B48A",wh="#FBFAF7",ln="#2A2420";
      el("rect",{x:x0-6,y:y0-6,width:W+12,height:H+6,fill:"none",stroke:"#c9bba8","stroke-dasharray":"4 4"});
      el("rect",{x:x0,y:y0,width:W,height:H,fill:fi==="blanc"?wh:oak,stroke:ln,"stroke-width":2});
      for(var i=0;i<n;i++){var x=x0+i*cw,face=fi==="chêne"?oak:(fi==="blanc"?wh:(i%2?oak:wh));
        if(p==="ouvert"){el("rect",{x:x+4,y:y0+4,width:cw-8,height:H-8,fill:"#efe6d8",stroke:ln,"stroke-width":1});
          if(i%2===0){el("line",{x1:x+8,y1:y0+28,x2:x+cw-8,y2:y0+28,stroke:ln,"stroke-width":3});for(var c=0;c<3;c++)el("path",{d:"M"+(x+14+c*(cw-28)/3)+" "+(y0+30)+"l6 8v"+(H*.38)+"h"+((cw-28)/3-14)+"v-"+(H*.38)+"l6-8",fill:"none",stroke:"#b29576","stroke-width":1.2});}
          for(var r=1;r<5;r++){var yy=y0+(i%2===0?H*.6:0)+r*(i%2===0?H*.4:H)/5;el("line",{x1:x+4,y1:yy,x2:x+cw-4,y2:yy,stroke:ln,"stroke-width":1.5})}}
        else if(p==="battantes"){el("rect",{x:x+3,y:y0+3,width:cw-6,height:H-6,fill:face,stroke:ln,"stroke-width":1.4});el("line",{x1:x+cw-14,y1:y0+H*.45,x2:x+cw-14,y2:y0+H*.58,stroke:ln,"stroke-width":3,"stroke-linecap":"round"});el("path",{d:"M"+(x+3)+" "+(y0+3)+"L"+(x+cw-3)+" "+(y0+H/2)+"L"+(x+3)+" "+(y0+H-3),fill:"none",stroke:"#9b8a77","stroke-width":.8,"stroke-dasharray":"5 4"})}
      }
      if(p==="coulissantes"){var k=Math.max(2,Math.round(l/110)),pw=W/k;for(var j=0;j<k;j++){var px=x0+j*pw,face2=fi==="chêne"?oak:(fi==="blanc"?wh:(j%2?oak:wh));el("rect",{x:px+(j%2?-4:2),y:y0+3,width:pw+2,height:H-6,fill:face2,stroke:ln,"stroke-width":1.4});el("line",{x1:px+(j%2?8:pw-8),y1:y0+H*.4,x2:px+(j%2?8:pw-8),y2:y0+H*.6,stroke:ln,"stroke-width":3,"stroke-linecap":"round"})}el("line",{x1:x0,y1:y0+3,x2:x0+W,y2:y0+3,stroke:ln,"stroke-width":3})}
      /* cotes */
      var yc=y0+H+24;el("line",{x1:x0,y1:yc,x2:x0+W,y2:yc,stroke:"#8A5E38","stroke-width":1.4});[x0,x0+W].forEach(function(xx){el("line",{x1:xx,y1:yc-7,x2:xx,y2:yc+7,stroke:"#8A5E38","stroke-width":1.4})});
      var t=el("text",{x:x0+W/2,y:yc+20,"text-anchor":"middle",fill:"#8A5E38","font-family":"Fraunces,serif","font-style":"italic","font-size":17});t.textContent=l+" cm";
      var xh=x0-22;el("line",{x1:xh,y1:y0,x2:xh,y2:y0+H,stroke:"#8A5E38","stroke-width":1.4});[y0,y0+H].forEach(function(yy){el("line",{x1:xh-7,y1:yy,x2:xh+7,y2:yy,stroke:"#8A5E38","stroke-width":1.4})});
      var t2=el("text",{x:xh-8,y:y0+H/2,"text-anchor":"middle",fill:"#8A5E38","font-family":"Fraunces,serif","font-style":"italic","font-size":17,transform:"rotate(-90 "+(xh-8)+" "+(y0+H/2)+")"});t2.textContent=h+" cm";
      var mod=p==="coulissantes"?Math.max(2,Math.round(l/110))+" portes coulissantes":(p==="ouvert"?n+" modules ouverts":n+" portes battantes");
      var phrase="Bonjour MCV, je voudrais un dressing de "+l+" cm de large sur "+h+" cm de haut, "+mod+", finition "+fi+(v?", à "+v:"")+". Pouvez-vous me rappeler pour la prise de cotes ?";
      leg.textContent="Dressing de "+l+" × "+h+" cm, "+mod+", finition "+fi+".";
      sms.href="sms:+33620409419?&body="+encodeURIComponent(phrase);
    }
    f.addEventListener("input",maj);f.addEventListener("change",maj);maj();
  }
})();
