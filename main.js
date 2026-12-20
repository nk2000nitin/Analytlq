/* Shared nav, footer, theme. To add a page, add one line to PAGES. */
const PAGES=[["index.html","Home"],["assessment.html","Assessment"],["roadmap.html","Roadmap"],["learn.html","Learn"],["calculators.html","Tools"],["sql.html","SQL Practice"],["cases.html","Cases"],["career.html","Career"],["resources.html","Resources"],["about.html","About"],["feedback.html","Feedback"]];
// Next pages to add here: sql, statistics, cases, interview, visualization.
const store={get(k,d){try{return JSON.parse(localStorage.getItem("aiq_"+k))??d}catch(e){return d}},
set(k,v){try{localStorage.setItem("aiq_"+k,JSON.stringify(v))}catch(e){}},
reset(){try{Object.keys(localStorage).filter(k=>k.startsWith("aiq_")&&k!=="aiq_theme").forEach(k=>localStorage.removeItem(k))}catch(e){}}};
(function(){
const root=document.documentElement;
root.dataset.theme=store.get("theme",matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
document.addEventListener("DOMContentLoaded",()=>{
const here=location.pathname.split("/").pop()||"index.html";
const links=PAGES.map(([h,t])=>`<li><a href="${h}"${h===here?' aria-current="page"':""}>${t}</a></li>`).join("");
document.body.insertAdjacentHTML("afterbegin",`<a class="skip" href="#main">Skip to content</a><header class="nav"><div class="wrap"><a class="logo" href="index.html">Analyt<span>IQ</span></a><nav aria-label="Main"><ul id="menu">${links}</ul></nav><button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode"></button><button class="icon-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu">Menu</button></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap">AnalytIQ, an MBA individual project. <a href="interview.html">Interview prep</a> | <a href="impact.html">Impact</a>. Progress is stored only in your browser. <button class="icon-btn" id="resetBtn">Reset my progress</button></div></footer>`);
const tb=document.getElementById("themeBtn"),paint=()=>tb.textContent=root.dataset.theme==="dark"?"Light mode":"Dark mode";paint();
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";store.set("theme",root.dataset.theme);paint()};
const mb=document.getElementById("menuBtn"),m=document.getElementById("menu");
mb.onclick=()=>{const o=m.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
const rec=store.get("recent",[]).filter(x=>x!==here);if(here!=="index.html"){rec.unshift(here);store.set("recent",rec.slice(0,5))}
const rv=document.getElementById("recent");if(rv){const names=Object.fromEntries(PAGES);const list=store.get("recent",[]).filter(x=>x!=="learn.html"&&names[x]);rv.innerHTML=list.length?list.map(x=>`<a class="badge" href="${x}">${names[x]}</a>`).join(" "):"<span class='muted'>Nothing yet.</span>"}
const mods=new Set(store.get("modules",[]));document.querySelectorAll("input[data-mod]").forEach(b=>{b.checked=mods.has(b.dataset.mod);b.onchange=()=>{b.checked?mods.add(b.dataset.mod):mods.delete(b.dataset.mod);store.set("modules",[...mods])}});
document.getElementById("resetBtn").onclick=()=>{if(confirm("Clear saved assessment results and progress on this device?")){store.reset();location.reload()}};
});})();

/* Event tracking: sends to GA/Clarity only if you configured an ID in config.js. */
function track(name){try{if(window.gtag)gtag("event",name);if(window.clarity)clarity("event",name)}catch(e){}}
if(typeof CONFIG!=="undefined"){const a=CONFIG.analytics||{};
 if(a.gaId){const g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(a.gaId);document.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",a.gaId)}
 if(a.clarityId){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",a.clarityId)}}
