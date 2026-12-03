const N=5;
const names=["P1","P2","P3","P4","P5"];
const states=Array(N).fill("Thinking");
const forks=Array(N).fill(null);
let running=false, timer=null, tick=0, mode="deadlock";

const table=document.getElementById("table");
const list=document.getElementById("philosophers");
const logBox=document.getElementById("log");

function log(msg){const d=document.createElement("div");d.textContent=`[${new Date().toLocaleTimeString()}] ${msg}`;logBox.prepend(d);}

function setup(){
 table.innerHTML="";
 for(let i=0;i<N;i++){
   const a=(i*72-90)*Math.PI/180;
   const x=50+39*Math.cos(a), y=50+39*Math.sin(a);
   const p=document.createElement("div");
   p.className="philosopher";p.id=`p${i}`;p.style.left=x+"%";p.style.top=y+"%";
   p.innerHTML=`<strong>${names[i]}</strong><div class="state" id="s${i}">Thinking</div>`;
   table.appendChild(p);
 }
 for(let i=0;i<N;i++){
   const a=((i*72-54)*Math.PI/180);
   const f=document.createElement("div");
   f.className="fork free";f.id=`f${i}`;f.style.left=(50+31*Math.cos(a)-5)+"%";f.style.top=(50+31*Math.sin(a))+"%";
   f.style.transform=`rotate(${i*72-54+90}deg)`;table.appendChild(f);
 }
 render();
}
function render(){
 states.forEach((s,i)=>{document.getElementById(`s${i}`).textContent=s;document.getElementById(`p${i}`).className="philosopher "+s.toLowerCase()});
 forks.forEach((owner,i)=>document.getElementById(`f${i}`).className="fork "+(owner===null?"free":"held"));
 list.innerHTML="";
 states.forEach((s,i)=>{const d=document.createElement("div");d.className="card";d.innerHTML=`<span>${names[i]}</span><span class="badge">${s}</span>`;list.appendChild(d)});
}
function release(i){const l=i,r=(i+1)%N;if(forks[l]===i)forks[l]=null;if(forks[r]===i)forks[r]=null}
function reset(){running=false;clearTimeout(timer);tick=0;states.fill("Thinking");forks.fill(null);logBox.innerHTML="";log("Simulation reset.");render()}
function deadlockStep(){
 if(tick<5){const i=tick;states[i]="Hungry";forks[i]=i;log(`${names[i]} picked up left fork ${i+1} and is waiting for right fork ${(i+1)%N+1}.`);states[i]="Waiting";tick++;render();if(tick===5)log("DEADLOCK: all philosophers hold one fork and wait for another.");return}
}
function safeStep(){
 const i=tick%N;
 if(states[i]==="Thinking"){
   if(forks.filter(x=>x!==null).length<4){states[i]="Hungry";forks[i]=i;log(`${names[i]} acquired left fork ${i+1}.`);const r=(i+1)%N;if(forks[r]===null){forks[r]=i;states[i]="Eating";log(`${names[i]} acquired right fork ${r+1} and is eating.`)}else states[i]="Waiting"}
 }else if(states[i]==="Eating"){
   release(i);states[i]="Thinking";log(`${names[i]} finished eating and released forks.`)
 }else if(states[i]==="Waiting"){
   const r=(i+1)%N;if(forks[r]===null){forks[r]=i;states[i]="Eating";log(`${names[i]} acquired right fork ${r+1} and is eating.`)}
 }else states[i]="Thinking";
 tick++;render();
}
function step(){if(!running)return;if(mode==="deadlock")deadlockStep();else safeStep();timer=setTimeout(step,Number(document.getElementById("speed").value))}
document.getElementById("start").onclick=()=>{if(!running){running=true;log("Simulation started.");step()}};
document.getElementById("pause").onclick=()=>{running=false;clearTimeout(timer);log("Simulation paused.")};
document.getElementById("reset").onclick=reset;
document.getElementById("mode").onchange=e=>{mode=e.target.value;reset();log(mode==="deadlock"?"Deadlock demonstration selected.":"Deadlock prevention selected.")};
setup();log("Choose a mode and press Start.");
