var ADMIN_WA="6280000000000"; // GANTI dengan nomor WA admin (62...)
var ADMIN_MAIL="hagizh295@gmail.com";
var $=function(i){return document.getElementById(i)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var _tt;function toast(t){var e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(_tt);_tt=setTimeout(function(){e.classList.remove("show")},1800)}
function copy(t){function fb(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");toast("Tersalin!")}catch(e){toast("Gagal salin")}a.remove()}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast("Tersalin!")},fb);else fb()}
function esc(s){return s.replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function tick(){$("clk").textContent=new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}).replace(".",":")}tick();setInterval(tick,20000);
$("th").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme")==="dark"||(r.getAttribute("data-theme")!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches);r.classList.add("tt");r.setAttribute("data-theme",d?"light":"dark");setTimeout(function(){r.classList.remove("tt")},450)};
$$(".dock button").forEach(function(b){b.onclick=function(){$$(".dock button,.page").forEach(function(x){x.classList.remove("on")});b.classList.add("on");$(b.dataset.p).classList.add("on");scrollTo({top:0,behavior:"smooth"})}});
$$("[data-go]").forEach(function(b){b.onclick=function(){var d=document.querySelector('.dock button[data-p="'+b.dataset.go+'"]');if(d)d.click()}});
// categories
var C=[["🎮","Game Mod","Request game mod versi terbaru. Tulis nama game + versi.","var(--y)"],["🕹️","PPSPP","Game PPSPP + file ISO / setting lancar di HP kentang.","var(--c)"],["🎯","Cheat FF","Info &amp; edukasi setting FF. Admin cek kelayakan dulu.","var(--p)"],["💎","Aplikasi Premium","Request aplikasi premium. Sebutkan namanya.","var(--l)"],["🔌","Port / Porting","Port game/aplikasi ke device kamu. Tulis tipe HP + RAM.","var(--o)"],["📦","Request Lainnya","Selain di atas? Tulis aja, admin bantu sebisanya.","var(--y)"]];
$("cats").innerHTML=C.map(function(c,i){return '<div class="cat bd" style="--i:'+i+'"><div class="ic" style="background:'+c[3]+'">'+c[0]+'</div><b>'+c[1]+'</b><small>'+c[2]+'</small><button class="btn" data-i="'+i+'">Request</button></div>'}).join("");
$$("#cats .btn").forEach(function(b){b.onclick=function(){$("rc").selectedIndex=+b.dataset.i;$("form").scrollIntoView({behavior:"smooth"});setTimeout(function(){$("rn").focus()},500)}});
function msg(){var n=$("rn").value.trim(),w=$("rw").value.trim(),d=$("rd").value.trim();if(!n||!w||!d){toast("Lengkapi semua kolom ya!");return null}return "REQUEST APRIAN\nNama: "+n+"\nWA: "+w+"\nJenis: "+$("rc").value+"\nDetail: "+d}
$("send").onclick=function(){var m=msg();if(m&&ADMIN_WA==="6280000000000"){toast("Nomor WA admin belum diisi");return}if(m)window.open("https://wa.me/"+ADMIN_WA+"?text="+encodeURIComponent(m),"_blank")};
$("sendm").onclick=function(){var m=msg();if(m)location.href="mailto:"+ADMIN_MAIL+"?subject="+encodeURIComponent("Request APRIAN")+"&body="+encodeURIComponent(m)};
// tool chips
var TT_API="https://api.nexadev.my.id/api/snaptik/?url=";
function ttParse(j,src){
var R={vid:[],aud:[],img:[],cover:"",avatar:"",user:"",nick:"",cap:""},seen={};
function sc(k){return /no_?wm|nowm|no_?water|nowater/.test(k)?0:/water|(^|[._])wm/.test(k)?2:1}
(function w(x,p){
var k=p.join(".").toLowerCase(),l=(p[p.length-1]||"").toLowerCase(),mus=/music|audio|sound/.test(k);
if(typeof x==="string"){
if(/^https?:\/\//i.test(x)){
if(seen[x]||x===src||/^https?:\/\/([\w-]+\.)?tiktok\.com\//i.test(x)||/nexadev/i.test(x))return;
seen[x]=1;
if(/avatar/.test(k)){if(!R.avatar)R.avatar=x;return}
if(/cover|thumb|poster/.test(k)){if(!mus&&!R.cover)R.cover=x;return}
if(/image|photo|slide|pic|img/.test(k)||/\.(jpe?g|webp|png|heic)(\?|$)/i.test(x)){if(!mus)R.img.push(x);return}
if(mus||/mp3|\.m4a/i.test(x)){R.aud.push(x);return}
if(/video|play|nowm|mp4|hd|down|wm|url|link|src|dl/.test(k)||/mp4|video|tiktokcdn|byteoversea|akamai/i.test(x))R.vid.push({u:x,s:sc(k)})
}else if(!mus){
if(/^(unique_?id|user_?name|username)$/.test(l)){if(!R.user)R.user=x}
else if(/^(nickname|nick|author|name)$/.test(l)){if(!R.nick&&x.length<50)R.nick=x}
else if(/^(title|desc|description|caption|text)$/.test(l)){if(x.length>R.cap.length)R.cap=x}
}
}else if(Array.isArray(x))x.forEach(function(v){w(v,p)});
else if(x&&typeof x==="object")Object.keys(x).forEach(function(q){w(x[q],p.concat(q))})
})(j,[]);
R.vid=R.vid.sort(function(a,b){return a.s-b.s}).map(function(v){return v.u});
return R}
function ttA(c,t,h,n){var a=document.createElement("a");a.className="btn "+c;a.href=h;a.target="_blank";a.rel="noopener";if(n)a.download=n;a.textContent=t;return a}
function ttShow(R,o){
o.className="out res";o.textContent="";
var c=document.createElement("div");c.className="ttc";
if(R.vid.length){var v=document.createElement("video");v.className="ttv";v.controls=true;v.playsInline=true;v.preload="metadata";if(R.cover)v.poster=R.cover;v.src=R.vid[0];v.onerror=function(){v.style.display="none"};c.appendChild(v)}
else if(R.img.length){var g=document.createElement("div");g.className="ttg";R.img.slice(0,20).forEach(function(x,i){var m=document.createElement("img");m.src=x;m.alt="Foto "+(i+1);m.referrerPolicy="no-referrer";m.loading="lazy";m.onerror=function(){m.style.display="none"};g.appendChild(m)});c.appendChild(g)}
var un=(R.user||"").replace(/^@/,""),nm=un?"@"+un:R.nick;
if(nm||R.cap||R.avatar){var w=document.createElement("div");w.className="ttw";
if(R.avatar){var av=document.createElement("img");av.className="tta";av.src=R.avatar;av.alt="";av.referrerPolicy="no-referrer";av.onerror=function(){av.style.display="none"};w.appendChild(av)}
var tx=document.createElement("div");
if(nm){var bb=document.createElement("b");bb.textContent=nm;tx.appendChild(bb)}
if(R.cap){var sm=document.createElement("small");sm.textContent=R.cap;tx.appendChild(sm)}
w.appendChild(tx);c.appendChild(w)}
if(R.vid[0])c.appendChild(ttA("g","⬇️ Download Video",R.vid[0],"aprian-tiktok.mp4"));
if(R.vid[1])c.appendChild(ttA("w","⬇️ Video (alternatif)",R.vid[1],"aprian-tiktok-2.mp4"));
if(R.aud[0])c.appendChild(ttA("p","🎧 Download Audio",R.aud[0],"aprian-audio.mp3"));
if(!R.vid.length)R.img.slice(0,20).forEach(function(x,i){c.appendChild(ttA(i?"w":"g","📷 Download Foto "+(i+1),x,"aprian-foto-"+(i+1)+".jpg"))});
o.appendChild(c);ico(c)}
function ttGo(){
var u=$("ttu").value.trim(),o=$("tto"),b=$("ttb");o.className="out";
if(!/tiktok\.com/i.test(u)){o.textContent="Link TikTok-nya belum bener.";return}
var api=TT_API+encodeURIComponent(u);
o.innerHTML='<div class="sk" style="height:220px"></div><div class="sk" style="height:16px;width:60%;margin-top:12px"></div>';b.disabled=true;
fetch(api).then(function(r){return r.json()}).then(function(j){
var R=ttParse(j,u);if(!R.vid.length&&!R.img.length&&!R.aud.length)throw 0;ttShow(R,o)})
.catch(function(){o.className="out";o.innerHTML="";var t=document.createElement("div");t.textContent="Tidak bisa diproses langsung di halaman ini. Buka lewat tombol di bawah:";o.append(t,ttA("g","Buka hasil NexaDev ↗",api))})
.then(function(){b.disabled=false})}
$("ttu").onkeydown=function(e){if(e.key==="Enter")ttGo()};
$("qi").onkeydown=function(e){if(e.key==="Enter")$("qb").click()};
var T=[["qr","🔗 Link QR"],["wa","💬 Chat WA"],["ftl","🖼️ Foto→Link ↗"],["stk","😎 Stiker"],["fnt","✍️ Font"],["vid","🎬 MP4/MP3 ↗"],["tt","🎵 TikTok ↗"],["cmp","📉 Kompres"],["pw","🔐 Password"],["txt","🔤 Teks"]];
$("tchips").innerHTML=T.map(function(t,i){return '<button class="tc'+(i?'':' on')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join("");
$$(".tc").forEach(function(b){b.onclick=function(){$$(".tc").forEach(function(x){x.classList.remove("on")});b.classList.add("on");$$(".tool").forEach(function(x){x.classList.toggle("on",x.dataset.t===b.dataset.t)})}});
// QR
$("qb").onclick=function(){var v=$("qi").value.trim();if(!v){toast("Isi link dulu");return}try{var q=qrcode(0,"M");q.addData(v);q.make();$("qo").innerHTML=q.createImgTag(6,12);$("qo").firstChild.style.cssText="border:3px solid var(--bdr);border-radius:12px;max-width:100%;background:#fff"}catch(e){toast("Teks terlalu panjang")}};
// WA
var wl="";$("wb").onclick=function(){var n=$("wn").value.replace(/\D/g,"");if(!n){toast("Isi nomor WA");return}if(n[0]==="0")n="62"+n.slice(1);wl="https://wa.me/"+n+($("wm").value?"?text="+encodeURIComponent($("wm").value):"");$("wo").textContent=wl};
$("wc").onclick=function(){wl?copy(wl):toast("Buat link dulu")};
// sticker
var sc=$("sc"),cx=sc.getContext("2d"),hs=false;
$("sf").onchange=function(e){var f=e.target.files[0];if(!f)return;var im=new Image();im.onload=function(){cx.clearRect(0,0,512,512);var r=Math.min(512/im.width,512/im.height);cx.drawImage(im,(512-im.width*r)/2,(512-im.height*r)/2,im.width*r,im.height*r);sc.style.display="block";hs=true;URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};
function dl(url,name){var a=document.createElement("a");a.download=name;a.href=url;a.click()}
$("sd").onclick=function(){hs?dl(sc.toDataURL("image/png"),"stiker-aprian.png"):toast("Pilih foto dulu")};
// fonts
function mk(u,l){return function(s){return Array.from(s).map(function(c){var k=c.charCodeAt(0);if(k>=65&&k<=90)return String.fromCodePoint(u+k-65);if(k>=97&&k<=122)return String.fromCodePoint(l+k-97);return c}).join("")}}
var F=[["Bold",mk(0x1D400,0x1D41A)],["Italic",mk(0x1D434,0x1D44E)],["Bold Italic",mk(0x1D468,0x1D482)],["Mono",mk(0x1D670,0x1D68A)],["Sans Bold",mk(0x1D5D4,0x1D5EE)],["Sans Italic",mk(0x1D608,0x1D622)],["Script",mk(0x1D4D0,0x1D4EA)],["Fraktur",mk(0x1D56C,0x1D586)],["Bubble",mk(0x24B6,0x24D0)],["Wide",function(s){return Array.from(s).map(function(c){var k=c.charCodeAt(0);return k>32&&k<127?String.fromCharCode(k+0xFEE0):c==" "?"　":c}).join("")}]];
function rf(){var t=$("ft").value||"APRIAN";$("fl").innerHTML=F.map(function(f,i){return '<div class="fr"><span>'+esc(f[1](t))+'</span><button data-i="'+i+'">SALIN</button></div>'}).join("");$$("#fl button").forEach(function(b){b.onclick=function(){copy(F[b.dataset.i][1]($("ft").value||"APRIAN"))}})}
$("ft").oninput=rf;rf();
// compress
var cimg=null,cname="foto";
function cdo(){if(!cimg)return;var mx=+$("cm").value,r=mx?Math.min(1,mx/Math.max(cimg.width,cimg.height)):1,c=document.createElement("canvas");c.width=Math.round(cimg.width*r);c.height=Math.round(cimg.height*r);c.getContext("2d").drawImage(cimg,0,0,c.width,c.height);c.toBlob(function(b){if(!b)return;window._cb=b;$("co").textContent=c.width+"×"+c.height+" • "+Math.round(cimg._size/1024)+" KB → "+Math.round(b.size/1024)+" KB"},"image/jpeg",$("cq").value/100)}
$("cf").onchange=function(e){var f=e.target.files[0];if(!f)return;cname=f.name.replace(/\.[^.]+$/,"");var im=new Image();im.onload=function(){im._size=f.size;cimg=im;cdo()};im.src=URL.createObjectURL(f)};
$("cq").oninput=function(){$("cqv").textContent=this.value;cdo()};$("cm").onchange=cdo;
$("cd").onclick=function(){if(!window._cb){toast("Pilih foto dulu");return}var u=URL.createObjectURL(window._cb);dl(u,cname+"-kompres.jpg")};
// password
function gp(){var s="abcdefghijkmnopqrstuvwxyz";if($("pu").checked)s+="ABCDEFGHJKLMNPQRSTUVWXYZ";if($("pn").checked)s+="23456789";if($("ps").checked)s+="!@#$%^&*?-_";var n=+$("pl").value,a=new Uint32Array(n);crypto.getRandomValues(a);$("po").textContent=Array.from(a).map(function(x){return s[x%s.length]}).join("")}
$("pl").oninput=function(){$("plv").textContent=this.value;gp()};$("pg").onclick=gp;$("pc").onclick=function(){copy($("po").textContent)};["pu","pn","ps"].forEach(function(i){$(i).onchange=gp});gp();
// text
function tcount(){var v=$("tx").value;$("tn").textContent=(v.trim()?v.trim().split(/\s+/).length:0)+" kata • "+v.length+" karakter"}
$("tx").oninput=tcount;
$("t1").onclick=function(){$("tx").value=$("tx").value.toUpperCase()};$("t2").onclick=function(){$("tx").value=$("tx").value.toLowerCase()};
$("t3").onclick=function(){$("tx").value=$("tx").value.toLowerCase().replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase()})};
$("t4").onclick=function(){copy($("tx").value)};
["t1","t2","t3"].forEach(function(i){var f=$(i).onclick;$(i).onclick=function(){f();tcount()}});
(function(){if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1,rootMargin:"0px 0px -5% 0px"});
$$(".cat,.plan,.why,.box:not(.tool),.link,h2").forEach(function(x){x.classList.add("rv");io.observe(x)})})();

(function(){var P=["Request • Tools • Premium Ori","Game Mod • PPSSPP • Cheat","Harga Pelajar • Admin Fast Respon"],t=$("typ"),i=0,j=0,d=0;function f(){var s=P[i];if(!d){t.textContent=s.slice(0,++j);if(j==s.length){d=1;return setTimeout(f,1600)}}else{t.textContent=s.slice(0,--j);if(!j){d=0;i=(i+1)%P.length}}setTimeout(f,d?28:60)}f()})();
(function(){var h=document.querySelector(".hero");for(var k=0;k<12;k++){var e=document.createElement("i");e.className="sp";e.textContent="✦";e.style.cssText="--x:"+(Math.random()*92)+"%;--t:"+(Math.random()*65)+"%;--s:"+(10+Math.random()*14)+"px;--d:"+(3+Math.random()*3)+"s;--dl:"+(Math.random()*4)+"s";h.appendChild(e)}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)addEventListener("scroll",function(){h.style.setProperty("--py",Math.min(scrollY,450)*.07+"px")},{passive:true})})();
function mv(){var b=document.querySelector(".dock button.on"),n=document.querySelector(".dock .ind");if(b){n.style.width=b.offsetWidth+"px";n.style.transform="translateX("+b.offsetLeft+"px)"}}
$$(".dock button").forEach(function(b){b.addEventListener("click",mv)});mv();addEventListener("load",mv);addEventListener("resize",mv);
(function(){var x,y,B=$$(".dock button");document.addEventListener("touchstart",function(e){x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",function(e){if(x==null||e.target.closest&&e.target.closest(".row,.tchips,input,textarea,select,video,canvas"))return;var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;x=null;if(Math.abs(dx)<80||Math.abs(dy)>50)return;var c=B.findIndex(function(b){return b.classList.contains("on")}),n=c+(dx<0?1:-1);if(B[n])B[n].click()},{passive:true})})();
document.addEventListener("pointerdown",function(e){var r=document.createElement("i");r.className="rip";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.appendChild(r);setTimeout(function(){r.remove()},650)});

var IC={"🔥": "<path d=\"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z\"/>", "⭐": "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "📩": "<path d=\"M3 6h18v12H3zM3 7l9 7 9-7\"/>", "✉": "<path d=\"M3 6h18v12H3zM3 7l9 7 9-7\"/>", "🎮": "<path d=\"M6 9h12a3 3 0 0 1 3 3v3a2 2 0 0 1-3.5 1.3L16 15H8l-1.5 1.3A2 2 0 0 1 3 15v-3a3 3 0 0 1 3-3zM8 11v2M7 12h2M16 12h.01M18 12h.01\"/>", "🕹": "<circle cx=\"12\" cy=\"7\" r=\"3\"/><path d=\"M12 10v5M5 19h14v2H5zM7 15h10v4H7z\"/>", "🎯": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "💎": "<path d=\"M6 3h12l4 6-10 12L2 9zM2 9h20M9 3l-2 6 5 12M15 3l2 6-5 12\"/>", "🔌": "<path d=\"M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3\"/>", "📦": "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10\"/>", "⚡": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", "🛠": "<path d=\"M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z\"/>", "🔗": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", "💬": "<path d=\"M4 5h16v11H9l-5 4z\"/>", "🖼": "<path d=\"M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M8.5 9h.01\"/>", "😎": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14a4 4 0 0 0 8 0M9 9.5h.01M15 9.5h.01\"/>", "✍": "<path d=\"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3\"/>", "🎬": "<path d=\"M3 5h18v14H3zM7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4\"/>", "🎵": "<path d=\"M9 18V5l11-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"17\" cy=\"16\" r=\"3\"/>", "📉": "<path d=\"M3 7l6 6 4-4 8 8M21 11v6h-6\"/>", "🔐": "<path d=\"M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2\"/>", "🔒": "<path d=\"M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3\"/>", "🔤": "<path d=\"M3 19L8 6l5 13M5 14h6M15 13a3 3 0 0 1 6 0v6M21 16h-4\"/>", "ℹ": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7.5v.5\"/>", "🛒": "<path d=\"M3 4h3l2 12h11l2-8H7M9 20h.01M18 20h.01\"/>", "▶": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M10 8l6 4-6 4z\"/>", "📜": "<path d=\"M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7\"/>", "👥": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20a7 7 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 7M18 14a7 7 0 0 1 4 6\"/>", "📍": "<path d=\"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "⬇": "<path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\"/>", "🎧": "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H4zM17 15h3v5h-3z\"/>", "📷": "<path d=\"M3 7h4l2-3h6l2 3h4v13H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>", "❤": "<path d=\"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z\"/>", "✔": "<path d=\"M4 12l5 5 11-11\"/>"};
var RE=new RegExp("("+Object.keys(IC).join("|")+")\\uFE0F?","g"),RE1=new RegExp("("+Object.keys(IC).join("|")+")");
function ico(r){var T=[],w=document.createTreeWalker(r,4),n;while(n=w.nextNode()){if(!/^(SCRIPT|STYLE|OPTION|TEXTAREA|TITLE)$/.test(n.parentNode.nodeName)&&RE1.test(n.nodeValue))T.push(n)}
T.forEach(function(n){var f=document.createDocumentFragment(),s=n.nodeValue,l=0,m,t;RE.lastIndex=0;while(m=RE.exec(s)){f.appendChild(document.createTextNode(s.slice(l,m.index)));t=document.createElement("template");t.innerHTML='<svg class="i2" viewBox="0 0 24 24" aria-hidden="true">'+IC[m[1]]+'</svg>';f.appendChild(t.content);l=RE.lastIndex}
f.appendChild(document.createTextNode(s.slice(l)));n.parentNode.replaceChild(f,n)})}
ico(document.body);
