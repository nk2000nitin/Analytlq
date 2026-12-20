/* Shared nav, footer, theme. To add a page, add one line to PAGES. */
const PAGES=[["index.html","Home"],["assessment.html","Assessment"],["calculators.html","Tools"]];
// Phase 2 pages to add here: roadmap, sql, statistics, cases, career, resources, about, feedback.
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
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap">AnalytIQ, an MBA individual project. Progress is stored only in your browser. <button class="icon-btn" id="resetBtn">Reset my progress</button></div></footer>`);
const tb=document.getElementById("themeBtn"),paint=()=>tb.textContent=root.dataset.theme==="dark"?"Light mode":"Dark mode";paint();
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";store.set("theme",root.dataset.theme);paint()};
const mb=document.getElementById("menuBtn"),m=document.getElementById("menu");
mb.onclick=()=>{const o=m.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
document.getElementById("resetBtn").onclick=()=>{if(confirm("Clear saved assessment results and progress on this device?")){store.reset();location.reload()}};
});})();
