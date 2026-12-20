/* One renderer for sql, cases, interview, stats, excel, viz and resources pages. Content is trusted static data. */
const $=id=>document.getElementById(id),app=$("app"),P=app.dataset.page;
const det=(s,b,t)=>`<details${t?` data-t="${t}"`:""}><summary>${s}</summary><div class="dbody">${b}</div></details>`;
document.addEventListener("toggle",e=>{const t=e.target.dataset&&e.target.dataset.t;if(t&&e.target.open)track(t)},true);
function lister(items,fields,render,cat){
 const cats=[...new Set(items.map(i=>i[cat]))];
 app.innerHTML=`<label for="q">Search</label><input id="q" type="search"><label for="c">Category</label><select id="c"><option value="">All</option>${cats.map(c=>`<option>${c}</option>`).join("")}</select><p class="muted" id="n" aria-live="polite"></p><div id="out"></div>`;
 const draw=()=>{const q=$("q").value.toLowerCase(),c=$("c").value;
  const r=items.filter(i=>(!c||i[cat]===c)&&(!q||fields.some(f=>String(i[f]).toLowerCase().includes(q))));
  $("n").textContent=`${r.length} shown`;$("out").innerHTML=r.map(render).join("")||"<p>No matches.</p>"};
 $("q").oninput=$("c").onchange=draw;draw();}
const card=(t,b,x)=>`<section class="card stage"><h3>${t} <span class="badge">${x}</span></h3>${b}</section>`;
const R={
sql(){app.innerHTML=`<pre class="schema">${SCHEMA}</pre><label for="lv">Level</label><select id="lv"><option value="">All (${SQL.length})</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><div id="out"></div>`;
 const draw=()=>{const v=$("lv").value;$("out").innerHTML=SQL.filter(c=>!v||c[0]===v).map((c,i)=>card(c[2],`<label for="a${i}">Your query</label><textarea id="a${i}" spellcheck="false"></textarea>${det("Show hint",c[3])}${det("Show solution and explanation",`<pre>${c[4]}</pre><p>${c[5]}</p>`,"sql_attempt")}`,`${c[0]}, ${c[1]}`)).join("")};
 $("lv").onchange=draw;draw()},
interview(){lister(INTERVIEW,[1,2,3,4],i=>card(i[1],det("Show answer",`<p><strong>${i[2]}</strong></p><p>${i[3]}</p><p class="muted">Tip: ${i[4]}</p>`,"interview_reveal"),i[0]),0)},
cases(){lister(CASES,[0,1,2,3,4,5],i=>card(i[1],`<p>What metrics, hypotheses, analysis and recommendation would you propose?</p>${det("Show suggested approach",`<p><strong>Metrics:</strong> ${i[2]}</p><p><strong>Hypotheses:</strong> ${i[3]}</p><p><strong>Analysis:</strong> ${i[4]}</p><p><strong>Recommendation:</strong> ${i[5]}</p>`,"case_reveal")}`,i[0]),0)},
stats(){lister(STATS,[1,2,4,5],i=>card(i[1],`<p>${i[2]}</p><p><strong>Formula:</strong> ${i[3]}</p>${det("Meaning, business use, example, mistake",`<p><strong>Plain meaning:</strong> ${i[4]}</p><p><strong>Business use:</strong> ${i[5]}</p><p><strong>Example:</strong> ${i[6]}</p><p><strong>Common mistake:</strong> ${i[7]}</p>`)}`,i[0]),0);
 app.insertAdjacentHTML("afterbegin",`<section class="card"><h2 style="font-size:1.2rem">Data lab</h2><label for="nums">Enter numbers separated by commas</label><input id="nums" placeholder="e.g. 12, 15, 14, 100, 13"><div class="result" id="lab" aria-live="polite"></div></section>`);
 $("nums").oninput=()=>{const v=$("nums").value.split(",").map(s=>s.trim()).filter(Boolean).map(Number);
  if(v.length<2||v.some(isNaN)){$("lab").textContent="Enter at least two valid numbers.";return}
  const s=[...v].sort((a,b)=>a-b),n=v.length,m=v.reduce((a,b)=>a+b)/n,md=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(n-1));
  const q=p=>{const x=(n-1)*p,l=Math.floor(x);return s[l]+(s[Math.min(l+1,n-1)]-s[l])*(x-l)},q1=q(.25),q3=q(.75),lo=q1-1.5*(q3-q1),hi=q3+1.5*(q3-q1),o=v.filter(x=>x<lo||x>hi);
  $("lab").textContent=`n ${n}; mean ${m.toFixed(2)}; median ${md}; sample SD ${sd.toFixed(2)}; outliers: ${o.length?o.join(", "):"none"}`}},
excel(){lister(EXCEL,[1,2,3,4,5],i=>card(i[1],`<p>${i[3]}</p><p><strong>Syntax:</strong> <code>${i[2]}</code></p><p><strong>Example:</strong> <code>${i[4]}</code></p><p class="muted">Business use: ${i[5]}</p>`,i[0]),0)},
viz(){app.innerHTML=`<label for="obj">What do you want to show?</label><select id="obj"><option value="">Choose</option>${Object.keys(VIZ).map(k=>`<option>${k}</option>`).join("")}</select><div class="result" id="rec" aria-live="polite">Choose an objective.</div>`;
 $("obj").onchange=()=>{const v=VIZ[$("obj").value];if(!v)return;track("chart_chooser_use");$("rec").innerHTML=`<p><strong>Use:</strong> ${v[0]}</p><p><strong>Avoid:</strong> ${v[1]}</p><p><strong>Common mistake:</strong> ${v[2]}</p>`}},
resources(){const g={},fav=new Set(store.get("favs",[]));RESOURCES.forEach(r=>(g[r[0]]??=[]).push(r));
 const li=r=>`<li><button class="icon-btn" data-f="${r[1]}" aria-pressed="${fav.has(r[1])}" aria-label="Favourite ${r[1]}">${fav.has(r[1])?"Saved":"Save"}</button> ${r[2]?`<a href="${r[2]}" rel="noopener" target="_blank">${r[1]}</a>`:`<span class="muted">${r[1]}</span>`}</li>`;
 const draw=()=>{app.innerHTML=(fav.size?card("My favourites",`<ul>${RESOURCES.filter(r=>fav.has(r[1])).map(li).join("")}</ul>`,`${fav.size}`):"")+Object.entries(g).map(([c,l])=>card(c,`<ul>${l.map(li).join("")}</ul>`,`${l.length}`)).join("")};
 app.onclick=e=>{const k=e.target.dataset&&e.target.dataset.f;if(!k)return;fav.has(k)?fav.delete(k):fav.add(k);store.set("favs",[...fav]);draw()};draw()}};
R[P]();
