
const quotes=[
'Small steps become graceful journeys.',
'Rest is also part of growth.',
'One intention at a time.',
'Bloom gently, bloom steadily.'
];

let tasks=JSON.parse(localStorage.getItem('padmaTasks'))||[];

function saveProfile(){
const profile={
name:name.value,
dob:dob.value,
gender:gender.value
};
localStorage.setItem('padmaProfile',JSON.stringify(profile));
init();
}

function init(){
const p=JSON.parse(localStorage.getItem('padmaProfile'));
if(!p)return;

onboarding.style.display='none';
app.style.display='block';

const hr=new Date().getHours();
let greet=hr<12?'Good Morning 🌞':hr<18?'Good Afternoon ☀️':'Good Evening 🌙';
greeting.textContent=`${greet}, ${p.name}`;

quote.textContent=quotes[Math.floor(Math.random()*quotes.length)];

const today=new Date().toISOString().slice(5,10);
if(p.dob && p.dob.slice(5,10)===today){
quote.textContent='🎂 Happy Birthday! May your day bloom beautifully 🌸';
}

render();
}

function addTask(){
if(!task.value.trim())return;
tasks.push({
id:Date.now(),
text:task.value,
due:due.value,
category:category.value,
done:false
});
localStorage.setItem('padmaTasks',JSON.stringify(tasks));
task.value='';
render();
}

function render(){
const list=document.getElementById('list');
list.innerHTML='';

if(tasks.length>0){
layout.className='split-layout';
document.querySelector('.garden').style.display='block';
}

const q=(search?.value||'').toLowerCase();

tasks.filter(t=>t.text.toLowerCase().includes(q)).forEach(t=>{
const div=document.createElement('div');
div.className='task';
div.innerHTML=`
<div>
<div class="${t.done?'done':''}">${t.text}</div>
<small>${t.category} • ${t.due||'No date'}</small>
</div>
<div>
<button onclick="toggle(${t.id})">🪷</button>
<button onclick="removeTask(${t.id})">🗑️</button>
</div>`;
list.appendChild(div);
});

const done=tasks.filter(t=>t.done).length;
const pct=tasks.length?done/tasks.length:0;
lotus.style.left=`calc(${pct*100}% - 12px)`;
progressText.textContent=`${done} of ${tasks.length} intentions bloomed`;
}

function toggle(id){
tasks=tasks.map(t=>t.id===id?{...t,done:!t.done}:t);
localStorage.setItem('padmaTasks',JSON.stringify(tasks));
render();
}

function removeTask(id){
tasks=tasks.filter(t=>t.id!==id);
localStorage.setItem('padmaTasks',JSON.stringify(tasks));
render();
}

themeBtn.onclick=()=>{
document.body.classList.toggle('dark');
localStorage.setItem('padmaTheme',document.body.classList.contains('dark'));
themeBtn.textContent=document.body.classList.contains('dark')?'🌞':'🌙';
};

if(localStorage.getItem('padmaTheme')==='true'){
document.body.classList.add('dark');
themeBtn.textContent='🌞';
}

search?.addEventListener('input',render);

if(localStorage.getItem('padmaProfile')) init();
