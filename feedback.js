/* Posts to CONFIG.formAction (Formspree-style JSON endpoint). If empty, nothing is sent and the page says so. */
const f=document.getElementById("fb"),err=document.getElementById("ferr"),msg=document.getElementById("fmsg");
document.getElementById("stars").innerHTML=[1,2,3,4,5].map(n=>`<label class="opt" style="display:inline-flex;margin:0 18px 0 0"><input type="radio" name="rating" value="${n}"> ${n}</label>`).join("");
f.addEventListener("submit",async e=>{e.preventDefault();err.textContent="";msg.hidden=true;
 const need=[["rating","an overall rating"],["usefulness","how useful it was"],["most_useful","the most useful feature"],["use_again","whether you would use it again"],["recommend","whether you would recommend it"],["user_category","your category"]];
 for(const[n,l]of need){if(!f.elements[n].value){err.textContent=`Please choose ${l}.`;return}}
 msg.hidden=false;
 if(!CONFIG.formAction){msg.textContent="The feedback form is not connected yet. The site owner needs to add a form URL in config.js.";return}
 try{const r=await fetch(CONFIG.formAction,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
  if(r.ok){f.reset();msg.textContent="Thank you. Your feedback was sent.";track("feedback_submit")}else msg.textContent="Sending failed. Please try again later."}
 catch(x){msg.textContent="Network problem. Please try again."}});
