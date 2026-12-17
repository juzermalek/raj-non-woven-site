(function(){
var WA="918401518084";function wl(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
var y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();

/* menu */
var d=document.querySelector(".dd"),b=document.querySelector(".ddb"),mb=document.querySelector(".mb"),mm=document.querySelector(".mm");
if(d&&b&&mb&&mm){
function cd(){d.classList.remove("open");b.setAttribute("aria-expanded","false")}function cm(){mm.hidden=true;mb.setAttribute("aria-expanded","false")}
var hov=function(){return matchMedia("(hover:hover)").matches};
b.addEventListener("click",function(e){e.stopPropagation();var o=hov()?(d.classList.add("open"),true):d.classList.toggle("open");b.setAttribute("aria-expanded",o)});
d.addEventListener("mouseenter",function(){if(hov()){d.classList.add("open");b.setAttribute("aria-expanded","true")}});d.addEventListener("mouseleave",cd);
mb.addEventListener("click",function(e){e.stopPropagation();var o=mm.hidden;mm.hidden=!o;mb.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!d.contains(e.target))cd();if(!mm.contains(e.target)&&e.target!==mb)cm();if(e.target.closest(".ddm a,.mm a")){cd();cm()}});
document.addEventListener("keydown",function(e){if(e.key=="Escape"){cd();cm()}});}

/* lightbox: shows the 800px version */
var lb=document.getElementById("lb"),lbBack=null;
function openLb(i){if(!lb)return;var im=lb.querySelector("img");im.src=i.getAttribute("data-full")||i.currentSrc||i.src;im.alt=i.alt;lbBack=document.activeElement;lb.hidden=false;lb.querySelector(".lbx").focus()}
function closeLb(){if(!lb||lb.hidden)return;lb.hidden=true;if(lbBack&&lbBack.focus)lbBack.focus()}
if(lb){lb.addEventListener("click",closeLb);document.addEventListener("keydown",function(e){if(e.key=="Escape")closeLb();if(e.key=="Tab"&&!lb.hidden){e.preventDefault();lb.querySelector(".lbx").focus()}})}
["gal","gal2"].forEach(function(id){var g=document.getElementById(id);if(!g)return;
g.addEventListener("click",function(e){var f=e.target.closest("figure");if(f)openLb(f.querySelector("img"))});
g.addEventListener("keydown",function(e){var f=e.target.closest("figure");if(f&&(e.key=="Enter"||e.key==" ")){e.preventDefault();openLb(f.querySelector("img"))}})});

/* samples carousel with tabs */
var gal=document.getElementById("gal");
if(gal){
var orig=Array.prototype.slice.call(gal.children),cur="All",W0=0,pos=0,hold=false,vis=true,holdT,NC=6,
calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,tabs=document.getElementById("tabs"),stop=false,pb=document.getElementById("cpause");
if(pb){if(calm)pb.hidden=true;pb.addEventListener("click",function(){stop=!stop;pos=gal.scrollLeft;pb.textContent=stop?"Play":"Pause";pb.setAttribute("aria-pressed",stop)})}
function pf(){var L=orig.filter(function(f){return cur=="All"||f.getAttribute("data-t")==cur}),cl=L.length>=10&&!calm,fr=document.createDocumentFragment();
L.forEach(function(f){fr.appendChild(f)});
if(cl)L.slice(0,NC).forEach(function(f){var c=f.cloneNode(true);c.setAttribute("aria-hidden","true");c.setAttribute("tabindex","-1");c.querySelector("img").removeAttribute("loading");fr.appendChild(c)});
gal.textContent="";gal.appendChild(fr);gal.scrollLeft=0;pos=0;W0=0;
if(cl){var f=gal.children;W0=f[L.length].offsetLeft-f[0].offsetLeft}
Array.prototype.forEach.call(tabs.querySelectorAll("[data-t]"),function(t){t.classList.toggle("on",t.getAttribute("data-t")==cur)})}
function pause(ms){hold=true;clearTimeout(holdT);if(ms)holdT=setTimeout(function(){pos=gal.scrollLeft;hold=false},ms)}
var wrap=gal.parentNode;
wrap.addEventListener("mouseenter",function(){pause(0)});wrap.addEventListener("mouseleave",function(){pos=gal.scrollLeft;hold=false});
["touchstart","wheel","pointerdown","focusin"].forEach(function(ev){gal.addEventListener(ev,function(){pause(3500)},{passive:true})});
gal.addEventListener("scroll",function(){if(W0&&gal.scrollLeft>=W0){gal.scrollLeft-=W0;pos=gal.scrollLeft}});
document.getElementById("cprev").addEventListener("click",function(){pause(3500);gal.scrollBy({left:-520,behavior:"smooth"})});
document.getElementById("cnext").addEventListener("click",function(){pause(3500);gal.scrollBy({left:520,behavior:"smooth"})});
if("IntersectionObserver"in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(wrap);
var lt=0;function tick(t){var dt=Math.min(t-lt,50);lt=t;if(W0&&!hold&&!stop&&vis&&!document.hidden){pos+=0.045*dt;if(pos>=W0)pos-=W0;gal.scrollLeft=pos}requestAnimationFrame(tick)}
tabs.addEventListener("click",function(e){var t=e.target.closest("[data-t]");if(t){cur=t.getAttribute("data-t");pf()}});
pf();requestAnimationFrame(tick);}

/* quote form -> WhatsApp */
var qf=document.getElementById("qf");
if(qf)qf.addEventListener("submit",function(e){e.preventDefault();var f=e.target;var t="Hi RAJ NON WOVEN, I want a quote.\nName: "+f.n.value+"\nShop: "+f.c.value+"\nBag type: "+f.t.value+"\nPlain or printed: "+f.p.value+"\nSize: "+f.s.value+"\nGSM: "+f.g.value+"\nQuantity: "+f.q.value+"\nMessage: "+f.m.value;window.open(wl(t),"_blank")});
})();
