
const S = {
  coins: 0, totalCoins: 0, totalGames: 0, totalCorrect: 0,
  achievements: [], leaderboard: [], muted: false,
  
  questions: [], idx: 0, answers: [],
  lives: 3, score: 0, combo: 1.0,
  coinsRound: 0, lifelineUsed: { hint:false, fifty:false },
  timerInt: null, timeLeft: 0, totalTime: 0,
  topic: 'All', diff: 'Any',
};


let actx = null;
function getACtx(){ if(!actx) actx = new (window.AudioContext||window.webkitAudioContext)(); return actx; }
function tone(freq, type='sine', dur=.12, vol=.28){
  if(S.muted) return;
  try{
    const c=getACtx(), o=c.createOscillator(), g=c.createGain();
    o.connect(g); g.connect(c.destination);
    o.frequency.value=freq; o.type=type;
    g.gain.setValueAtTime(vol,c.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);
    o.start(c.currentTime); o.stop(c.currentTime+dur);
  }catch(e){}
}
const sfx={
  tap:    ()=>tone(600,'sine',.08,.18),
  ok:     ()=>{tone(523,'sine',.1);setTimeout(()=>tone(659,'sine',.12),100);setTimeout(()=>tone(784,'sine',.16),220)},
  wrong:  ()=>tone(180,'sawtooth',.3,.22),
  coin:   ()=>{tone(880,'sine',.07);setTimeout(()=>tone(1047,'sine',.1),85)},
  ll:     ()=>tone(440,'triangle',.18,.2),
  over:   ()=>{tone(220,'sawtooth',.4,.28);setTimeout(()=>tone(180,'sawtooth',.5,.28),330)},
  win:    ()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,'sine',.2,.28),i*120)),
};


const $=id=>document.getElementById(id);
const screens={welcome:'welcome-screen',mode:'mode-screen',game:'game-screen',roundend:'roundend-screen',results:'results-screen'};

function show(name){
  Object.values(screens).forEach(id=>$( id).classList.remove('active'));
  $(screens[name]).classList.add('active');
}


function save(){
  localStorage.setItem('qgame',JSON.stringify({
    coins:S.coins,totalCoins:S.totalCoins,totalGames:S.totalGames,
    totalCorrect:S.totalCorrect,achievements:S.achievements,
    leaderboard:S.leaderboard,muted:S.muted,
  }));
}
function load(){
  try{ const d=JSON.parse(localStorage.getItem('qgame'));if(d) Object.assign(S,d); }catch(e){}
}


let toastT=null;
function toast(icon,msg){
  const el=$('toast'); el.innerHTML=`${icon} ${msg}`; el.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('show'),2600);
}


function confetti(){
  const cv=$('confetti-canvas'), cx=cv.getContext('2d');
  cv.width=window.innerWidth; cv.height=window.innerHeight;
  const ps=Array.from({length:100},()=>({
    x:Math.random()*cv.width,y:-20,
    w:Math.random()*10+6,h:Math.random()*5+4,
    c:['#7C3AED','#A855F7','#C084FC','#10B981','#F59E0B','#EC4899'][~~(Math.random()*6)],
    vx:(Math.random()-.5)*4,vy:Math.random()*4+3,
    rot:Math.random()*360,rv:(Math.random()-.5)*8,
  }));
  let fr=0;
  (function draw(){
    cx.clearRect(0,0,cv.width,cv.height);
    ps.forEach(p=>{
      cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot*Math.PI/180);
      cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();
      p.x+=p.vx;p.y+=p.vy;p.rot+=p.rv;p.vy+=.08;
    });
    if(++fr<200) requestAnimationFrame(draw);
    else cx.clearRect(0,0,cv.width,cv.height);
  })();
}


const ACH={
  first_blood: {i:'🩸',n:'First Blood',   d:'First correct answer!'},
  combo_master:{i:'🔥',n:'Combo Master',  d:'Reached 3× combo!'},
  scholar:     {i:'🎓',n:'Scholar',        d:'All 7 correct!'},
  big_spender: {i:'💸',n:'Big Spender',   d:'Used all lifelines in one round!'},
  speedster:   {i:'⚡',n:'Speedster',      d:'Answered within first 3 seconds!'},
};
function unlock(key){
  if(S.achievements.includes(key)) return;
  S.achievements.push(key); const a=ACH[key];
  toast(a.i,`Achievement: ${a.n}`); save();
}


function initWelcome(){
  $('wcoins').textContent=S.coins;
  renderLB($('lb-list'),3);
}
function renderLB(el,limit=10){
  const sorted=[...S.leaderboard].sort((a,b)=>b.score-a.score).slice(0,limit);
  if(!sorted.length){ el.innerHTML='<div class="lb-empty">No scores yet — play to set one!</div>'; return; }
  const medals=['🥇','🥈','🥉'];
  el.innerHTML=sorted.map((e,i)=>`
    <div class="lb-item">
      <div class="lb-rank">${medals[i]||i+1}</div>
      <div class="lb-name">${esc(e.name)}</div>
      <div class="lb-score">${e.score}</div>
    </div>`).join('');
}


function initMode(){
  document.querySelectorAll('#topic-chips .chip').forEach(c=>{
    c.classList.toggle('selected',c.dataset.v===S.topic);
    c.onclick=()=>{ S.topic=c.dataset.v; document.querySelectorAll('#topic-chips .chip').forEach(x=>x.classList.remove('selected')); c.classList.add('selected'); updateInfo(); sfx.tap(); };
  });
  document.querySelectorAll('#diff-chips .chip').forEach(c=>{
    c.classList.toggle('selected',c.dataset.v===S.diff);
    c.onclick=()=>{ S.diff=c.dataset.v; document.querySelectorAll('#diff-chips .chip').forEach(x=>x.classList.remove('selected')); c.classList.add('selected'); updateInfo(); sfx.tap(); };
  });
  updateInfo();
}
function pool(){
  return questionBank.filter(q=>{
    const tOk=S.topic==='All'||q.topic===S.topic;
    const dOk=S.diff==='Any'||q.difficulty===S.diff;
    return tOk&&dOk;
  });
}
function updateInfo(){
  const n=pool().length;
  $('mode-info-text').textContent=`${n} question${n!==1?'s':''} available`;
}


function startRound(){
  sfx.tap();
  const p=pool();
  if(!p.length){ toast('⚠️','No questions match — try different filters!'); return; }
  // Fresh shuffle every round
  const shuffled=[...p].sort(()=>Math.random()-.5);
  S.questions=shuffled.slice(0,Math.min(7,shuffled.length));
  S.idx=0; S.answers=[]; S.lives=3; S.score=0;
  S.combo=1.0; S.coinsRound=0;
  S.lifelineUsed={hint:false,fifty:false};
  show('game'); loadQ();
}


function loadQ(){
  if(S.idx>=S.questions.length){ endRound(); return; }
  const q=S.questions[S.idx];
  const dt={easy:20,medium:15,hard:10};
  S.totalTime=dt[q.difficulty]||15; S.timeLeft=S.totalTime;

  updateHeader();
  $('g-qcount').textContent=`Q ${S.idx+1}/${S.questions.length}`;
  $('g-qtopic').textContent=q.topic;
  updateTimer(1);
  $('q-text').textContent=q.text;

  const labels=['A','B','C','D'];
  $('opts').innerHTML=q.options.map((o,i)=>`
    <button class="opt-btn" data-i="${i}" onclick="selectAns(${i})">
      <span class="opt-key">${labels[i]}</span>${esc(o)}
    </button>`).join('');

  updateLLBtns();
  clearInterval(S.timerInt);
  S.timerInt=setInterval(tick,1000);
}

function updateHeader(){
  $('g-lives').innerHTML=Array.from({length:3},(_,i)=>i<S.lives?'❤️':'🖤').join('');
  $('g-score').textContent='Score: '+S.score;
  $('g-coins').textContent='🪙 '+S.coins;
  $('g-combo').textContent=S.combo.toFixed(1)+'×';
}

function updateTimer(frac){
  const b=$('timer-fill'); b.style.width=(frac*100)+'%';
  b.className='timer-fill';
  if(frac<=.25) b.classList.add('danger');
  else if(frac<=.5) b.classList.add('warn');
}

function tick(){
  S.timeLeft--;
  updateTimer(S.timeLeft/S.totalTime);
  if(S.timeLeft<=0){ clearInterval(S.timerInt); timeout(); }
}

function timeout(){
  sfx.wrong(); animChar('wobble');
  pushAns(-1,false,0);
  S.lives--; S.combo=1.0;
  if(S.lives<=0){ setTimeout(endRound,600); return; }
  updateHeader(); setTimeout(()=>{ S.idx++; loadQ(); },700);
}

function selectAns(i){
  clearInterval(S.timerInt); sfx.tap();
  const q=S.questions[S.idx];
  const ok=i===q.correct;
  document.querySelectorAll('.opt-btn').forEach(b=>b.disabled=true);
  document.querySelector(`.opt-btn[data-i="${i}"]`).classList.add('selected');

  if(ok){
    sfx.ok(); animChar('bounce');
    const dm={easy:1,medium:2,hard:3}[q.difficulty]||1;
    const base=100*dm;
    const tb=(S.timeLeft/S.totalTime)>.5?Math.floor(base*.2*(S.timeLeft/S.totalTime)):0;
    S.score+=Math.floor((base+tb)*S.combo);
    const ce=10*Math.floor(S.combo); S.coins+=ce; S.coinsRound+=ce; S.totalCorrect++;
    sfx.coin();
    S.combo=Math.min(3.0,S.combo+.5);
    const gc=$('g-combo'); gc.classList.remove('pulse'); void gc.offsetWidth; gc.classList.add('pulse');
    pushAns(i,true,S.timeLeft);
    // achievements
    if(S.answers.filter(a=>a.ok).length===0&&S.totalCorrect===1) unlock('first_blood');
    if(S.combo>=3.0) unlock('combo_master');
    if(S.timeLeft>=S.totalTime-3) unlock('speedster');
  } else {
    sfx.wrong(); animChar('wobble');
    S.lives--; S.combo=1.0; pushAns(i,false,S.timeLeft);
  }
  updateHeader();
  if(S.lives<=0){ setTimeout(endRound,700); return; }
  setTimeout(()=>{ S.idx++; loadQ(); },700);
}

function pushAns(sel,ok,t){
  const q=S.questions[S.idx];
  S.answers.push({question:q.text,options:q.options,selected:sel,correct:q.correct,ok,t,skipped:sel===-2});
}

function animChar(type){
  const c=$('g-char');
  const m={bounce:'😊',wobble:'😢',excited:'🤩'};
  c.textContent=m[type]||'😐';
  c.classList.remove('bounce','wobble','excited');
  void c.offsetWidth; c.classList.add(type);
}


function updateLLBtns(){
  $('ll-hint').disabled =S.coins<2||S.lifelineUsed.hint;
  $('ll-fifty').disabled=S.coins<3||S.lifelineUsed.fifty;
  $('ll-skip').disabled =S.coins<4;
  if(S.lifelineUsed.hint)  $('ll-hint').classList.add('used');
  if(S.lifelineUsed.fifty) $('ll-fifty').classList.add('used');
}
function useHint(){
  if(S.lifelineUsed.hint||S.coins<2) return;
  sfx.ll(); S.coins-=2; S.lifelineUsed.hint=true;
  const q=S.questions[S.idx];
  const wrongs=q.options.map((_,i)=>i).filter(i=>i!==q.correct).sort(()=>Math.random()-.5).slice(0,2);
  wrongs.forEach(i=>{ const b=document.querySelector(`.opt-btn[data-i="${i}"]`); if(b){b.disabled=true;b.classList.add('eliminated');} });
  checkAllLL(); updateHeader(); updateLLBtns();
}
function useFifty(){
  if(S.lifelineUsed.fifty||S.coins<3) return;
  sfx.ll(); S.coins-=3; S.lifelineUsed.fifty=true;
  const q=S.questions[S.idx];
  const wrongs=q.options.map((_,i)=>i).filter(i=>i!==q.correct).sort(()=>Math.random()-.5).slice(0,2);
  wrongs.forEach(i=>{ const b=document.querySelector(`.opt-btn[data-i="${i}"]`); if(b){b.disabled=true;b.classList.add('eliminated');} });
  checkAllLL(); updateHeader(); updateLLBtns();
}
function useSkip(){
  if(S.coins<4) return;
  sfx.ll(); clearInterval(S.timerInt);
  S.coins-=4; S.combo=1.0;
  pushAns(-2,false,S.timeLeft);
  S.answers[S.answers.length-1].skipped=true;
  checkAllLL(); updateHeader();
  S.idx++; loadQ();
}
function checkAllLL(){
  if(S.lifelineUsed.hint&&S.lifelineUsed.fifty) unlock('big_spender');
}

function endRound(){
  clearInterval(S.timerInt); sfx.tap();
  S.totalGames++;
  const correct=S.answers.filter(a=>a.ok).length;
  const won=S.lives>0;
  if(correct===7&&won){ sfx.win(); confetti(); }
  else if(!won) sfx.over();
  if(correct===7) unlock('scholar');

  $('re-char').textContent=won?(correct===7?'🦄':'😊'):'😢';
  $('re-title').textContent=won?'YOU WIN!':'YOU LOST!';
  $('re-sub').textContent=won?'GREAT!':'Oh no!';
  $('re-correct').textContent=`${correct}/${S.answers.length}`;
  $('re-lives').textContent='❤️'.repeat(S.lives)||'💔';
  $('re-score').textContent=S.score;
  $('re-coins').textContent=`+${S.coinsRound} 🪙`;
  save(); show('roundend');
}


function showResults(){
  sfx.tap();
  const correct=S.answers.filter(a=>a.ok).length;
  $('res-correct').textContent=correct;
  $('res-wrong').textContent=S.answers.length-correct;
  $('res-score').textContent=S.score;

  $('res-list').innerHTML=S.answers.map((a,i)=>{
    const icon=a.skipped?'⏭️':a.ok?'✅':'❌';
    const selTxt=a.selected===-1?'Timed out':a.selected===-2?'Skipped':a.options[a.selected];
    const corTxt=a.options[a.correct];
    return `<div class="ri">
      <div class="ri-hdr"><span class="ri-mark">${icon}</span><span class="ri-q">Q${i+1}: ${esc(a.question)}</span></div>
      <div class="ri-ans">
        <div class="ri-ans-row ${a.ok?'ca':'wa'}"><span>Your answer: </span>${esc(selTxt)}</div>
        ${!a.ok?`<div class="ri-ans-row ca"><span>Correct: </span>${esc(corTxt)}</div>`:''}
      </div></div>`;
  }).join('');

  $('save-card').style.display='flex';
  $('save-msg').style.display='none';
  show('results');
}

function saveScore(){
  const name=$('pname').value.trim()||'Anonymous';
  S.leaderboard.push({name,score:S.score,date:new Date().toLocaleDateString()});
  S.leaderboard.sort((a,b)=>b.score-a.score);
  S.leaderboard=S.leaderboard.slice(0,10);
  save(); $('save-card').style.display='none'; $('save-msg').style.display='block';
  toast('🏆','Score saved to leaderboard!');
}

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function resetGame(){ localStorage.removeItem('qgame'); location.reload(); }
function toggleMute(){ S.muted=!S.muted; $('mute-btn').textContent=S.muted?'🔇':'🔊'; save(); }


document.addEventListener('DOMContentLoaded',()=>{
  load();
  $('mute-btn').textContent=S.muted?'🔇':'🔊';

  
  $('btn-start').onclick=()=>{ sfx.tap(); initMode(); show('mode'); };

  
  $('btn-back').onclick =()=>{ sfx.tap(); initWelcome(); show('welcome'); };
  $('btn-begin').onclick=startRound;

  
  $('ll-hint').onclick =useHint;
  $('ll-fifty').onclick=useFifty;
  $('ll-skip').onclick =useSkip;

  
  $('btn-results').onclick  =showResults;
  $('btn-mainmenu').onclick  =()=>{ sfx.tap(); initWelcome(); show('welcome'); };

  
  $('btn-savescore').onclick=saveScore;
  $('btn-playagain').onclick=()=>{ sfx.tap(); initMode(); show('mode'); };
  $('btn-lboard').onclick   =()=>{ sfx.tap(); renderLB($('lb-list'),3); initWelcome(); show('welcome'); };

  
  $('mute-btn').onclick=toggleMute;

  initWelcome(); show('welcome');
});
