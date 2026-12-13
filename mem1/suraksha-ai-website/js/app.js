/* Suraksha AI frontend demo.
   Replace API_BASE and endpoint paths with your Java backend routes.
   Demo data is stored in localStorage only; this is not production authentication. */
const API_BASE = ""; // Example: "http://localhost:8080/api"
const USE_DEMO_STORAGE = true;

const pages = ["home","register","login","complaint","track","profile"];
function showPage(name){
  if(!pages.includes(name)) name="home";
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(`page-${name}`).classList.add("active");
  document.querySelectorAll("[data-page]").forEach(a=>a.classList.toggle("active",a.dataset.page===name && a.classList.contains("nav-link")));
  document.querySelector(".navbar-collapse")?.classList.remove("show");
  window.scrollTo({top:0,behavior:"smooth"});
  if(name==="profile") renderProfile();
}
document.addEventListener("click",e=>{
  const link=e.target.closest("[data-page]");
  if(link){e.preventDefault();const page=link.dataset.page;history.pushState({page},"",`#${page}`);showPage(page);}
});
window.addEventListener("popstate",()=>showPage(location.hash.slice(1)||"home"));
showPage(location.hash.slice(1)||"home");

function getData(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function setData(key,value){localStorage.setItem(key,JSON.stringify(value))}
function message(id,text,type="success"){const el=document.getElementById(id);el.textContent=text;el.className=`form-message ${type}`}
function toast(text){document.getElementById("toastBody").textContent=text;bootstrap.Toast.getOrCreateInstance(document.getElementById("appToast")).show()}
function refId(){return `SAI-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`}

async function apiRequest(path,options={}){
  const response=await fetch(`${API_BASE}${path}`,{headers:{"Content-Type":"application/json",...(options.headers||{})},...options});
  if(!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.status===204?null:response.json();
}

document.getElementById("registerForm").addEventListener("submit",async e=>{
  e.preventDefault();const form=e.currentTarget;
  if(!form.checkValidity()){form.classList.add("was-validated");return}
  const d=Object.fromEntries(new FormData(form).entries());
  if(d.password!==d.confirmPassword){message("registerMessage","Passwords do not match.","error");return}
  delete d.confirmPassword;
  try{
    if(USE_DEMO_STORAGE){const users=getData("sai_users",[]);if(users.some(u=>u.email===d.email)){message("registerMessage","An account with this email already exists in this browser.","error");return}users.push(d);setData("sai_users",users);}
    else await apiRequest("/citizens/register",{method:"POST",body:JSON.stringify(d)});
    message("registerMessage","Registration complete. You can now sign in.");form.reset();form.classList.remove("was-validated");
  }catch(err){message("registerMessage",err.message,"error")}
});

document.getElementById("loginForm").addEventListener("submit",async e=>{
  e.preventDefault();const form=e.currentTarget;if(!form.checkValidity()){form.classList.add("was-validated");return}
  const d=Object.fromEntries(new FormData(form).entries());
  try{
    if(USE_DEMO_STORAGE){const user=getData("sai_users",[]).find(u=>(u.email===d.identity||u.phone===d.identity)&&u.password===d.password);if(!user){message("loginMessage","No matching demo account. Register first, or connect the Java API.","error");return}setData("sai_current_user",{fullName:user.fullName,email:user.email,phone:user.phone,address:user.address});}
    else {const result=await apiRequest("/auth/login",{method:"POST",body:JSON.stringify(d)});setData("sai_current_user",result.citizen||result.user);if(result.token)setData("sai_token",result.token);}
    message("loginMessage","Signed in successfully. Opening your profile.");setTimeout(()=>{history.pushState({page:"profile"},"","#profile");showPage("profile")},650);
  }catch(err){message("loginMessage",err.message,"error")}
});
document.getElementById("forgotLink").addEventListener("click",e=>{e.preventDefault();toast("Password recovery should be connected to your Java backend.")});

document.getElementById("complaintForm").addEventListener("submit",async e=>{
  e.preventDefault();const form=e.currentTarget;if(!form.checkValidity()){form.classList.add("was-validated");return}
  const d=Object.fromEntries(new FormData(form).entries());d.reference=refId();d.status="Submitted";d.createdAt=new Date().toISOString();
  try{
    if(USE_DEMO_STORAGE){const list=getData("sai_complaints",[]);list.unshift(d);setData("sai_complaints",list);}
    else {const result=await apiRequest("/complaints",{method:"POST",body:JSON.stringify(d)});d.reference=result.reference||result.complaintId;}
    message("complaintMessage",`Complaint submitted. Your reference number is ${d.reference}. Save it to track progress.`);form.reset();form.classList.remove("was-validated");toast("Complaint submitted successfully.");
  }catch(err){message("complaintMessage",err.message,"error")}
});

document.getElementById("trackForm").addEventListener("submit",async e=>{
  e.preventDefault();const ref=document.getElementById("reference").value.trim();const box=document.getElementById("trackingResult");
  try{
    let item;
    if(USE_DEMO_STORAGE)item=getData("sai_complaints",[]).find(c=>c.reference.toLowerCase()===ref.toLowerCase());
    else item=await apiRequest(`/complaints/${encodeURIComponent(ref)}`);
    if(!item){box.innerHTML='<div class="content-card text-danger"><i class="bi bi-exclamation-circle me-2"></i>No complaint found for that reference. Check the number and try again.</div>';return}
    box.innerHTML=`<div class="tracking-card"><div class="tracking-head"><div><div class="eyebrow dark">COMPLAINT REFERENCE</div><div class="tracking-id mt-2">${escapeHtml(item.reference)}</div><p class="muted mt-2 mb-0">${escapeHtml(item.category||"Incident report")} · ${escapeHtml(item.incidentDate||"Date not provided")}</p></div><span class="status-badge">${escapeHtml(item.status||"Submitted")}</span></div><div class="timeline"><div class="timeline-item done"><strong>Complaint submitted</strong><small>${new Date(item.createdAt||Date.now()).toLocaleString()}</small></div><div class="timeline-item"><strong>Under review</strong><small>Updates will appear here when available from the responsible department.</small></div><div class="timeline-item"><strong>Resolved / Closed</strong><small>Final status will be displayed here.</small></div></div></div>`;
  }catch(err){box.innerHTML=`<div class="content-card text-danger">${escapeHtml(err.message)}</div>`}
});

function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProfile(){
  const user=getData("sai_current_user",null);const complaints=getData("sai_complaints",[]);
  document.getElementById("profileName").textContent=user?.fullName||"Guest citizen";
  document.getElementById("profileEmail").textContent=user?.email||"Sign in to view your details";
  document.getElementById("complaintCount").textContent=`${complaints.length} report${complaints.length===1?"":"s"}`;
  const target=document.getElementById("profileComplaints");
  if(!complaints.length){target.className="empty-state";target.innerHTML='<i class="bi bi-folder2-open"></i><strong>No complaints yet</strong><span>Your submitted reports will appear here.</span><a href="#complaint" data-page="complaint">Submit your first complaint</a>';return}
  target.className="";
  target.innerHTML=complaints.map(c=>`<div class="complaint-row"><div><strong>${escapeHtml(c.category)}</strong><small>${escapeHtml(c.reference)} · ${escapeHtml(c.incidentDate||"Date not provided")}</small></div><span class="status-badge">${escapeHtml(c.status)}</span></div>`).join("");
}
