const navLinks=document.querySelectorAll('.nav-link');
const sections=document.querySelectorAll('section');

function showSection(id){
  sections.forEach(s=>s.classList.remove('active'));
  navLinks.forEach(l=>l.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelector(`[data-section="${id}"]`).classList.add('active');
}

navLinks.forEach(link=>{
  link.addEventListener('click',e=>{
    e.preventDefault();
    showSection(link.dataset.section);
  });
});

/* FIXED COUNTERS */
function startCounters(){
  const stat1=document.getElementById("stat1");
  const stat2=document.getElementById("stat2");
  const stat3=document.getElementById("stat3");

  let a=0,b=0,c=0;
  const counter=setInterval(()=>{
    if(a<1200) stat1.innerText=++a;
    if(b<340) stat2.innerText=++b;
    if(c<86) stat3.innerText=++c;
    if(a>=1200 && b>=340 && c>=86) clearInterval(counter);
  },5);
}

function loginUser(){
  if(!loginName.value || !loginEmail.value || !loginTerms.checked){
    alert("Fill details & accept terms");
    return;
  }
  loginPage.style.display="none";
  appWrapper.style.display="block";
  startCounters();
}

function saveFeedback(){
  const checked = document.querySelectorAll('.fb:checked');

  if(checked.length === 0){
    alert("Please select at least one feedback option.");
  } else {
    alert("Feedback saved successfully!");
  }
}
function loginUser(){
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();
  const terms = document.getElementById("loginTerms").checked;

  if(name === "" || email === ""){
    alert("Please enter name and email");
    return;
  }
  if(!terms){
    alert("Please accept terms & conditions");
    return;
  }

  // Move to welcome page
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("welcomePage").style.display = "flex";
}
function goToApp(){
  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("appWrapper").style.display = "block";
  startCounters(); // keeps your counter fix working
}
function validateLogin(){
  const name = loginName.value.trim();
  const email = loginEmail.value.trim();
  const terms = loginTerms.checked;
  const btn = document.getElementById("loginBtn");

  if(name && email && terms){
    btn.disabled = false;
    btn.classList.add("enabled");
  }else{
    btn.disabled = true;
    btn.classList.remove("enabled");
  }
}

function loginUser(){
  document.getElementById("loginPage").style.display="none";
  document.getElementById("welcomePage").style.display="flex";
}