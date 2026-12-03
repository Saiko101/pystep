(()=>{
const $=id=>document.getElementById(id), KEY="pysteps-v2";
let state={done:{},code:{}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.done&&s.code)state=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
let cur=0,playground=false,running=false,runId=0,escaped=false;
const ta=$("code");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const RE=/(#[^\n]*)|((?:\b[fF])?(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|None|not|or|pass|raise|return|True|try|while|with)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
function color(src){let r="",i=0;for(const m of src.matchAll(RE)){const k=m[1]?"c":m[2]?"s":m[3]?"k":m[4]?"n":"f";r+=esc(src.slice(i,m.index))+`<span class="tok-${k}">${esc(m[0])}</span>`;i=m.index+m[0].length}return r+esc(src.slice(i))}
const paint=()=>{$("hl").innerHTML=color(ta.value)+"\n ";$("hl").scrollTop=ta.scrollTop;$("hl").scrollLeft=ta.scrollLeft};
const slot=()=>playground?"playground":LESSONS[cur].id;
const edited=()=>{state.code[slot()]=ta.value;save();paint()};
ta.addEventListener("input",edited);
ta.addEventListener("scroll",()=>{$("hl").scrollTop=ta.scrollTop;$("hl").scrollLeft=ta.scrollLeft});
ta.addEventListener("keydown",e=>{
 if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();run();return}
 if(e.key==="Escape"){escaped=true;return}
 const s=ta.selectionStart;
 if(e.key==="Tab"&&!e.shiftKey&&!escaped){e.preventDefault();ta.setRangeText("    ",s,ta.selectionEnd,"end");edited()}
 else if(e.key==="Enter"&&!e.isComposing){e.preventDefault();const line=ta.value.slice(0,s).split("\n").pop();const ind=line.match(/^ */)[0]+(/:\s*$/.test(line)?"    ":"");ta.setRangeText("\n"+ind,s,ta.selectionEnd,"end");edited()}
 if(e.key!=="Shift")escaped=false;
});
const doneCount=()=>LESSONS.filter(l=>state.done[l.id]).length;
const IDLE='<span class="dim">Output appears here after you run your code.</span>';
const PLAY_START='# Try anything here\nfor i in range(3):\n    print("Hello", i)\n';

function sidebar(){
 const query=$("search").value.trim().toLowerCase();
 let html="",last="";
 LESSONS.forEach((l,i)=>{
  if(query&&!(l.title+" "+l.section+" "+l.text).toLowerCase().includes(query))return;
  if(l.section!==last){last=l.section;html+=`<li class="group">${l.section}</li>`}
  const here=!playground&&i===cur?'aria-current="page"':"";
  html+=`<li><a href="#lesson-${i+1}" ${here}><span class="n">${state.done[l.id]?"✓":i+1}</span>${l.title}</a></li>`;
 });
 $("list").innerHTML=html||'<li class="group">No lessons match</li>';
 $("play").toggleAttribute("data-here",playground);
 const n=doneCount();$("prog").value=n;$("prog").max=LESSONS.length;$("progText").textContent=`${n} of ${LESSONS.length} done`;
}

function status(msg,cls){$("status").textContent=msg;$("status").className="status "+(cls||"")}

function quiz(l){
 const q=l.quiz;
 $("quizQ").innerHTML=q.q;$("quizWhy").textContent="";
 $("quizOptions").replaceChildren(...q.options.map((option,i)=>{
  const b=document.createElement("button");b.className="btn";b.textContent=option;
  b.onclick=()=>{
   [...$("quizOptions").children].forEach(c=>c.classList.remove("right","wrong"));
   b.classList.add(i===q.answer?"right":"wrong");
   $("quizWhy").textContent=i===q.answer?"Correct. "+q.why:"Not quite. Try another answer.";
  };
  return b;
 }));
}

function show(){
 playground=location.hash==="#playground";
 const m=location.hash.match(/^#lesson-(\d+)$/);
 cur=m?Math.min(Math.max(+m[1],1),LESSONS.length)-1:0;
 runId++;
 const l=LESSONS[cur];
 document.querySelectorAll("[data-lesson]").forEach(el=>el.hidden=playground);
 $("out").innerHTML=IDLE;
 if(playground){
  $("kicker").textContent="Free practice";$("title").textContent="Playground";
  ta.value=state.code.playground??PLAY_START;paint();status("");sidebar();return;
 }
 $("kicker").textContent=l.section;$("title").textContent=`${cur+1}. ${l.title}`;
 $("text").innerHTML=l.text;$("example").innerHTML=color(l.example);
 $("points").innerHTML=l.points.map(p=>`<li>${p}</li>`).join("");
 $("mistakes").innerHTML=l.mistakes.map(p=>`<li>${p}</li>`).join("");
 $("tasks").innerHTML=l.tasks.map(t=>`<li><span>${t[0]}</span></li>`).join("");
 ta.value=state.code[l.id]??l.starter;paint();quiz(l);
 const done=state.done[l.id];
 status(done?"You've completed this lesson.":"",done?"good":"");
 $("solution").hidden=true;$("solve").textContent="Show solution";$("solText").innerHTML=color(l.solution);
 $("prev").style.visibility=cur?"visible":"hidden";$("prev").href=`#lesson-${cur}`;
 $("next").style.visibility=cur<LESSONS.length-1?"visible":"hidden";$("next").href=`#lesson-${cur+2}`;
 $("next").classList.toggle("primary",!!done);sidebar();
}

function execute(code){
 let buf="";
 Sk.configure({output:t=>{if(buf.length<20000)buf+=t},__future__:Sk.python3,execLimit:3000,killableWhile:true,killableFor:true,
  inputfun:()=>{throw new Sk.builtin.RuntimeError("input() isn't available in this course")},inputfunTakesPrompt:true,
  read:f=>{if(!Sk.builtinFiles||Sk.builtinFiles.files[f]===undefined)throw "File not found: '"+f+"'";return Sk.builtinFiles.files[f]}});
 Sk.execStart=Date.now();
 return Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody("<stdin>",false,code,true)).then(mod=>({mod,buf}),err=>({err,buf}));
}
function context(code,mod,buf){
 const str=s=>new Sk.builtin.str(s);
 const attrOf=(o,n)=>o.tp$getattr(str(n));
 const invoke=(f,args)=>{Sk.execStart=Date.now();return Sk.misceval.callsimArray(f,args.map(a=>Sk.ffi.remapToPy(a)))};
 const js=v=>v===undefined?undefined:Sk.ffi.remapToJs(v);
 return{code:code.replace(/#[^\n"']*$/gm,""),out:buf.replace(/\n$/,"").split("\n"),
  get:n=>js(attrOf(mod,n)),
  call:(n,...a)=>js(invoke(attrOf(mod,n),a)),
  attr:(v,n)=>js(attrOf(attrOf(mod,v),n)),
  method:(c,a,calls,n)=>{const o=invoke(attrOf(mod,c),a);calls.forEach(([m,...args])=>invoke(attrOf(o,m),args));return js(attrOf(o,n))}};
}

async function run(){
 if(running||!window.Sk)return;running=true;$("run").disabled=true;
 const id=++runId,lesson=playground?null:LESSONS[cur],code=ta.value;
 status("Running…");
 await new Promise(r=>setTimeout(r,30));
 try{
  const{mod,buf,err}=await execute(code);
  if(id!==runId)return;
  const out=$("out");out.textContent=buf;
  let ctx=null;
  if(err){const s=document.createElement("span");s.className="err";let m=String(err);if(/TimeLimit/.test(m))m="Stopped after 3 seconds. Check that your loop can end.";s.textContent=(buf?"\n":"")+m;out.appendChild(s)}
  else{if(!buf)out.innerHTML='<span class="dim">Your code ran and printed nothing.</span>';ctx=context(code,mod,buf)}
  if(err){status("Python found an error. Read the message above, fix it and run again.","bad")}
  if(!lesson){if(!err)status("");return}
  let passed=0;const items=$("tasks").children;
  lesson.tasks.forEach((t,k)=>{let ok=false;if(ctx){try{ok=!!t[1](ctx)}catch(e){}}items[k].classList.toggle("done",ok);items[k].setAttribute("aria-label",(ok?"Done: ":"Not done: ")+items[k].textContent);if(ok)passed++});
  if(err)return;
  const total=lesson.tasks.length;
  if(passed===total){state.done[lesson.id]=1;save();sidebar();$("next").classList.add("primary");status(doneCount()===LESSONS.length?"All lessons complete. You finished the course!":"All tasks complete. On to the next lesson.","good")}
  else status(`${passed} of ${total} tasks done.`);
 }catch(e){status("The code couldn't be checked: "+e,"bad")}
 finally{running=false;$("run").disabled=false}
}
$("run").onclick=run;
$("reset").onclick=()=>{delete state.code[slot()];save();show()};
$("load").onclick=()=>{ta.value=LESSONS[cur].example;edited();ta.focus()};
$("solve").onclick=()=>{const s=$("solution");s.hidden=!s.hidden;$("solve").textContent=s.hidden?"Show solution":"Hide solution"};
let armed=false;
$("wipe").onclick=()=>{if(!armed){armed=true;$("wipe").textContent="Click again to confirm reset";setTimeout(()=>{armed=false;$("wipe").textContent="Reset all progress"},4000);return}armed=false;$("wipe").textContent="Reset all progress";state={done:{},code:{}};save();show()};
if(matchMedia("(max-width:760px)").matches)$("menu").open=false;
$("search").addEventListener("input",sidebar);
addEventListener("hashchange",()=>{show();scrollTo(0,0);if(matchMedia("(max-width:760px)").matches)$("menu").open=false});
show();
if(window.Sk)$("run").disabled=false;else status("The Python engine didn't load. Check your connection and reload the page.","bad");
})();
