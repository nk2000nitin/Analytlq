/* Each calculator: inputs [id,label], formula text, fn(values) -> string or throws Error(message). Add new ones here. */
const f=n=>n.toLocaleString("en-IN",{maximumFractionDigits:2});
const need=(c,m)=>{if(!c)throw new Error(m)};
const CALCS=[
{t:"Profit margin",x:"Profit = Revenue - Cost. Margin % = Profit / Revenue x 100.",i:[["rev","Revenue"],["cost","Cost"]],
 fn:v=>{need(v.rev>0,"Revenue must be above 0.");const p=v.rev-v.cost;return`Profit ${f(p)}; margin ${f(p/v.rev*100)}%`}},
{t:"Break-even",x:"Units = Fixed cost / (Price - Variable cost per unit).",i:[["fc","Fixed cost"],["sp","Selling price per unit"],["vc","Variable cost per unit"]],
 fn:v=>{need(v.sp>v.vc,"Price must exceed variable cost, or you never break even.");return`Break-even: ${f(Math.ceil(v.fc/(v.sp-v.vc)))} units`}},
{t:"ROI",x:"ROI % = (Return - Investment) / Investment x 100.",i:[["inv","Investment"],["ret","Total return"]],
 fn:v=>{need(v.inv>0,"Investment must be above 0.");return`ROI ${f((v.ret-v.inv)/v.inv*100)}%`}},
{t:"CAGR",x:"CAGR % = ((Ending / Beginning)^(1 / Years) - 1) x 100.",i:[["b","Beginning value"],["e","Ending value"],["y","Years"]],
 fn:v=>{need(v.b>0&&v.e>0&&v.y>0,"All three values must be above 0.");return`CAGR ${f((Math.pow(v.e/v.b,1/v.y)-1)*100)}% per year`}},
{t:"Contribution margin",x:"Contribution = Price - Variable cost. CM % = Contribution / Price x 100.",i:[["sp","Selling price"],["vc","Variable cost"]],
 fn:v=>{need(v.sp>0,"Selling price must be above 0.");const c=v.sp-v.vc;return`Contribution ${f(c)} per unit; CM ${f(c/v.sp*100)}%`}},
{t:"Percentage change",x:"Change % = (New - Old) / Old x 100.",i:[["o","Old value"],["n","New value"]],
 fn:v=>{need(v.o!==0,"Old value cannot be 0.");const c=(v.n-v.o)/Math.abs(v.o)*100;return`${c>=0?"Increase":"Decrease"} of ${f(Math.abs(c))}%`}},
{t:"Customer acquisition cost",x:"CAC = Marketing and sales spend / New customers acquired.",i:[["s","Marketing and sales spend"],["c","New customers"]],
 fn:v=>{need(v.c>0,"New customers must be above 0.");return`CAC ${f(v.s/v.c)} per customer`}},
{t:"Customer lifetime value",x:"Simple model: CLV = Average order value x Orders per year x Gross margin % x Years retained. Assumes constant behaviour and ignores discounting.",
 i:[["a","Average order value"],["n","Orders per year"],["g","Gross margin %"],["y","Years retained"]],
 fn:v=>{need(v.g>=0&&v.g<=100,"Gross margin must be between 0 and 100.");return`CLV ${f(v.a*v.n*v.g/100*v.y)}`}}];
const host=document.getElementById("calcs");
CALCS.forEach((c,k)=>{const s=document.createElement("section");s.className="card";
s.innerHTML=`<h2 style="font-size:1.2rem">${c.t}</h2><p class="muted">${c.x}</p><form novalidate>${c.i.map(([id,l])=>`<label for="c${k}${id}">${l}</label><input id="c${k}${id}" type="number" step="any" inputmode="decimal">`).join("")}<p class="err" role="alert"></p><button class="btn" style="margin-top:12px">Calculate</button></form><div class="result" aria-live="polite"></div>`;
s.querySelector("form").onsubmit=e=>{e.preventDefault();const v={},err=s.querySelector(".err"),r=s.querySelector(".result");err.textContent="";r.textContent="";
for(const[id,l]of c.i){const raw=document.getElementById(`c${k}${id}`).value;if(raw===""||isNaN(+raw)){err.textContent=`Enter a number for "${l}".`;return}v[id]=+raw}
try{r.textContent=c.fn(v);track("calculator_use")}catch(x){err.textContent=x.message}};
host.appendChild(s)});
