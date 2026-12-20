/* Renders quiz, scores overall and per category, builds a learning path. Correct option is shuffled per question. */
const BANDS=[[30,"Beginner"],[50,"Developing"],[70,"Intermediate"],[85,"Analytics Ready"],[100,"Advanced"]];
const LEARN={Excel:"Excel Essentials",SQL:"SQL Fundamentals, Joins & Aggregations",Statistics:"Statistics for Business",Visualization:"Power BI & Data Visualization",Python:"Python for Analytics","Business Thinking":"Business Problem Solving & Cases"};
const form=document.getElementById("quiz"),out=document.getElementById("results");
const order=QUESTIONS.map(q=>{const idx=q.o.map((_,i)=>i).sort(()=>Math.random()-.5);return{...q,idx}});
function render(){form.innerHTML=order.map((q,n)=>`<fieldset><legend>${n+1}. ${q.q} <span class="muted">(${q.c})</span></legend>${q.idx.map(i=>`<label class="opt"><input type="radio" name="q${n}" value="${i}"> ${q.o[i]}</label>`).join("")}</fieldset>`).join("")+`<p class="err" id="qerr" role="alert"></p><button class="btn" type="submit">See my score</button>`;out.hidden=true}
form.addEventListener("submit",e=>{e.preventDefault();
const miss=order.findIndex((_,n)=>!form.elements["q"+n].value);
if(miss>-1){document.getElementById("qerr").textContent=`Answer question ${miss+1} before submitting.`;form.elements["q"+miss][0].focus();return}
const cat={};order.forEach((q,n)=>{cat[q.c]??={r:0,t:0};cat[q.c].t++;if(+form.elements["q"+n].value===q.a)cat[q.c].r++});
const pct=Object.fromEntries(Object.entries(cat).map(([k,v])=>[k,Math.round(100*v.r/v.t)]));
const total=Math.round(Object.values(cat).reduce((s,v)=>s+v.r,0)*100/order.length);
store.set("assessment",{total,pct,date:new Date().toISOString()});show(total,pct)});
function show(total,pct){
const level=BANDS.find(b=>total<=b[0])[1],sorted=Object.entries(pct).sort((a,b)=>a[1]-b[1]);
const weak=sorted.filter(s=>s[1]<60).slice(0,3),strong=sorted[sorted.length-1];
const msg=weak.length?`Your strongest area is ${strong[0]} (${strong[1]}%). Focus next on ${weak.map(w=>w[0]).join(", ")}.`:`Strong across the board. Move to portfolio projects and interview practice.`;
out.hidden=false;form.hidden=true;
out.innerHTML=`<h2>Analytics Readiness Score</h2><div class="score">${total} / 100</div><p><strong>Level: ${level}</strong></p><p>${msg}</p>
<h3>Category scores</h3>${sorted.map(([k,v])=>`<div class="row"><span>${k}</span><div class="track" role="img" aria-label="${k} ${v} percent"><div class="fill" style="width:${v}%"></div></div><span>${v}%</span></div>`).join("")}
<h3>Recommended learning path</h3><ol class="path">${(weak.length?weak:sorted.slice(0,2)).map(w=>`<li>${LEARN[w[0]]} <span class="muted">(priority ${weak.indexOf(w)+1}, currently ${w[1]}%)</span></li>`).join("")}<li>Portfolio project and interview preparation</li></ol>
<button class="btn alt" id="retake">Retake assessment</button>`;
document.getElementById("retake").onclick=()=>{form.hidden=false;render();scrollTo(0,0)};out.scrollIntoView()}
render();
const saved=store.get("assessment");if(saved){document.getElementById("prev").textContent=`Last result on this device: ${saved.total}/100.`}
