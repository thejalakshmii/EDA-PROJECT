/* Game engine: needs levels.js loaded first */
var stage=document.getElementById("stage"),notes=document.getElementById("notes"),xpEl=document.getElementById("xp"),mapEl=document.getElementById("map");
var xp=0,cur=0,max=0;
try{xp=+localStorage.getItem("edaXP")||0;max=+localStorage.getItem("edaMax")||0}catch(e){}
function save(){try{localStorage.setItem("edaXP",xp);localStorage.setItem("edaMax",max)}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e}
function addXP(n){xp=Math.max(0,xp+n);xpEl.textContent=xp;save()}
function drawMap(){mapEl.innerHTML="";L.forEach(function(l,i){var b=el("button",i<max?"done":"",i+1);b.title=l.t;if(i===cur)b.className="cur";if(i>max)b.disabled=true;b.onclick=function(){play(i)};mapEl.appendChild(b)})}
function play(i){cur=i;notes.innerHTML="";drawMap();explore()}
function explore(){
 var d=L[cur],n=0;stage.innerHTML="";
 stage.appendChild(el("p","phase","Level "+(cur+1)+" of "+L.length+" · "+d.k));
 stage.appendChild(el("h2","",d.t));stage.appendChild(el("div","story",d.s));
 stage.appendChild(el("p","","<b>Click every object</b> to collect clues."));
 var desk=el("div","desk"),box=el("div","clue","Your clue will appear here."),go=el("button","btn hidden","All clues found. Start the riddles");
 d.sp.forEach(function(s){var b=el("button","spot new",'<span class="em">'+s[0]+'</span><small>'+s[1]+'</small>'),f=0;
  b.onclick=function(){box.innerHTML=s[2];if(!f){f=1;n++;addXP(5);notes.appendChild(el("li","",s[3]));b.className="spot found"}if(n===d.sp.length)go.classList.remove("hidden")};desk.appendChild(b)});
 go.onclick=function(){quiz(d.r,0,toolkit,"Riddle")};
 stage.appendChild(desk);stage.appendChild(box);stage.appendChild(go)}
function quiz(list,i,after,label){
 var r=list[i],w=0,h=0,done=0,btns=[];stage.innerHTML="";
 stage.appendChild(el("p","phase","Level "+(cur+1)+" · "+label+" "+(i+1)+" of "+list.length));
 stage.appendChild(el("h2","",r[0]));
 var opts=el("div","opts"),msg=el("div","msg"),hint=el("button","btn alt","Hint (−5 XP)");
 function fin(){hint.disabled=true;var nb=el("button","btn",i<list.length-1?"Next":"Continue");nb.onclick=function(){i<list.length-1?quiz(list,i+1,after,label):after()};stage.appendChild(nb)}
 r[1].forEach(function(t,k){var b=el("button","opt");b.textContent=t;btns.push(b);
  b.onclick=function(){if(done)return;
   if(k===r[2]){done=1;b.classList.add("right");var g=(!w&&!h)?20:10;addXP(g);msg.className="msg ok";msg.textContent="Correct! +"+g+" XP. "+(r[4]||"");fin()}
   else{w++;b.classList.add("wrong");b.disabled=true;
    if(w>=2){done=1;btns[r[2]].classList.add("right");msg.className="msg bad";msg.textContent="The answer is: "+r[1][r[2]]+". "+(r[4]||"");fin()}
    else{msg.className="msg bad";msg.textContent="Not quite. Check your notebook and try again."}}};opts.appendChild(b)});
 hint.onclick=function(){if(h||done)return;h=1;addXP(-5);hint.disabled=true;msg.className="msg";msg.textContent="Hint: "+r[3]};
 stage.appendChild(opts);stage.appendChild(msg);stage.appendChild(hint)}
function toolkit(){
 var d=L[cur];stage.innerHTML="";
 stage.appendChild(el("p","phase","Level "+(cur+1)+" · Detective toolkit"));
 stage.appendChild(el("h2","","Toolkit unlocked 🔍"));
 stage.appendChild(el("p","","These are the things you just solved, written in Python. <b>Click a line</b> to learn it, then run."));
 var code=el("div","code"),ex=el("div","explain","Click a line of code.");
 d.c.forEach(function(l){var b=el("button","cl");b.textContent=l[0];b.onclick=function(){ex.textContent=l[1]};code.appendChild(b)});
 var run=el("button","btn","Run the code"),out=el("div","out hidden"),nx=el("button","btn hidden","Final task");
 run.onclick=function(){out.classList.remove("hidden");run.disabled=true;var k=0,t=setInterval(function(){k+=8;out.textContent=d.o.slice(0,k);if(k>=d.o.length){clearInterval(t);addXP(10);nx.classList.remove("hidden")}},20)};
 nx.onclick=function(){quiz([d.y],0,win,"Final task")};
 [code,ex,run,out,nx].forEach(function(e){stage.appendChild(e)})}
function win(){
 var d=L[cur];if(cur>=max&&cur<L.length-1){max=cur+1}if(cur===L.length-1)max=L.length;save();drawMap();
 stage.innerHTML="";stage.appendChild(el("div","badge",'<div class="big">'+(cur===L.length-1?"🏆":"🕵️")+'</div><h2>Badge: '+d.b+'</h2><p>Total XP: <b>'+xp+"</b></p>"));
 stage.appendChild(el("div","clue","<b>Remember:</b> "+d.k+" is step "+(cur+1)+" of the EDA workflow."));
 stage.appendChild(el("div","torn",d.n));stage.appendChild(el("br"));
 if(cur<L.length-1){var b=el("button","btn","Go to Level "+(cur+2));b.onclick=function(){play(cur+1)};stage.appendChild(b)}
 else{var r=el("button","btn alt","Play again");r.onclick=function(){play(0)};stage.appendChild(r)}}
xpEl.textContent=xp;cur=Math.min(max,L.length-1);play(cur);
