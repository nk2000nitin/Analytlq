/* Four separate 20-question tests. Pick one, answer, get a score out of 100, level, and review of missed questions. */
const BANDS=[[30,"Beginner"],[50,"Developing"],[70,"Intermediate"],[85,"Analytics Ready"],[100,"Advanced"]];
const pick=document.getElementById("pick"),form=document.getElementById("quiz"),out=document.getElementById("results"),bar=document.getElementById("bar");
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const level=s=>BANDS.find(b=>s<=b[0])[1];
let key,items;
function home(){
 const saved=store.get("tests",{});
 form.hidden=out.hidden=bar.hidden=true;pick.hidden=false;
 const done=Object.values(saved).map(r=>r.score);
 document.getElementById("overall").textContent=done.length?`Average across ${done.length} completed test${done.length>1?"s":""}: ${Math.round(done.reduce((a,b)=>a+b,0)/done.length)} / 100 (${level(Math.round(done.reduce((a,b)=>a+b,0)/done.length))})`:"No tests completed on this device yet.";
 document.getElementById("tests").innerHTML=Object.entries(TESTS).map(([k,t])=>`<button class="card test-card" data-k="${k}"><strong>${t.name}</strong><span class="muted">${t.desc}</span><br><span class="badge">${saved[k]?`Last score ${saved[k].score}/100, ${level(saved[k].score)}`:`${t.q.length} questions, not taken`}</span></button>`).join("");
 document.querySelectorAll(".test-card").forEach(b=>b.onclick=()=>start(b.dataset.k));
}
function start(k){
 key=k;const t=TESTS[k];
 items=shuffle(t.q).map(r=>({q:r[0],a:r[1],o:shuffle(r.slice(1))}));
 pick.hidden=out.hidden=true;form.hidden=bar.hidden=false;
 document.getElementById("tname").textContent=t.name+" test";
 form.innerHTML=items.map((q,n)=>`<div class="q" role="group" aria-labelledby="t${n}"><p class="qt" id="t${n}">${n+1}. ${q.q}</p>${q.o.map((o,i)=>`<label class="opt"><input type="radio" name="q${n}" value="${i}"> ${o}</label>`).join("")}</div>`).join("")+`<p class="err" id="qerr" role="alert"></p><button class="btn" type="submit">See my score</button>`;
 count();scrollTo(0,0);
}
const count=()=>{document.getElementById("count").textContent=`${items.filter((_,n)=>form.elements["q"+n].value!=="").length} of ${items.length} answered`};
form.addEventListener("change",count);
form.addEventListener("submit",e=>{e.preventDefault();
 const miss=items.findIndex((_,n)=>form.elements["q"+n].value==="");
 if(miss>-1){document.getElementById("qerr").textContent=`Answer question ${miss+1} before submitting.`;form.elements["q"+miss][0].focus();return}
 const wrong=items.filter((q,n)=>q.o[+form.elements["q"+n].value]!==q.a);
 const score=Math.round(100*(items.length-wrong.length)/items.length);
 const saved=store.get("tests",{});saved[key]={score,date:new Date().toISOString()};store.set("tests",saved);track("assessment_complete_"+key);
 const t=TESTS[key];form.hidden=bar.hidden=true;out.hidden=false;
 out.innerHTML=`<h2>${t.name}: your score</h2><div class="score">${score} / 100</div><p><strong>Level: ${level(score)}</strong> (${items.length-wrong.length} of ${items.length} correct)</p>
 <div class="track" role="img" aria-label="Score ${score} percent"><div class="fill" style="width:${score}%;background:var(--blue)"></div></div>
 <p>${score>=71?"You are ready for this skill. Apply it in a portfolio project.":"Next step: "+t.tip}</p>
 ${wrong.length?`<h3>Questions to review</h3>${wrong.map(q=>`<div class="review"><strong>${q.q}</strong><br>Correct answer: ${q.a}</div>`).join("")}`:"<p>No mistakes. Well done.</p>"}
 <p><button class="btn" id="again">Retake ${t.name}</button> <button class="btn alt" id="back">Choose another test</button></p>`;
 document.getElementById("again").onclick=()=>start(key);document.getElementById("back").onclick=home;out.scrollIntoView();
});
document.getElementById("leave").onclick=home;
home();
