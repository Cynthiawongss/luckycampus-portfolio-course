/* Lucky Campus 公共脚本：角色贴图、路由、时间轴、问答游戏引擎
   用法：页面最后 <script src="../../assets/lc.js"></script>，再写本页脚本，用 LC.xxx 调用 */
(function(){
const SPRITE=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="bChat" viewBox="0 0 120 140"><line x1="60" y1="22" x2="60" y2="6" stroke="#1f1640" stroke-width="4"/><circle cx="60" cy="8" r="7" fill="#ffd93b" stroke="#1f1640" stroke-width="3"/><rect x="34" y="102" width="52" height="34" rx="14" fill="#ff4fa3" stroke="#1f1640" stroke-width="4"/><rect x="12" y="22" width="96" height="84" rx="34" fill="#ff7cbd" stroke="#1f1640" stroke-width="4"/><path d="M20 60 Q20 30 50 28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><rect x="26" y="40" width="68" height="50" rx="22" fill="#fff" stroke="#1f1640" stroke-width="3"/><ellipse cx="46" cy="62" rx="6" ry="8" fill="#1f1640"/><ellipse cx="74" cy="62" rx="6" ry="8" fill="#1f1640"/><circle cx="48" cy="59" r="2" fill="#fff"/><circle cx="76" cy="59" r="2" fill="#fff"/><path d="M50 76 Q60 84 70 76" stroke="#1f1640" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="34" cy="76" r="5" fill="#ff9fcd"/><circle cx="86" cy="76" r="5" fill="#ff9fcd"/></symbol>
<symbol id="bCode" viewBox="0 0 120 140"><rect x="54" y="4" width="12" height="18" rx="3" fill="#35e0a1" stroke="#1f1640" stroke-width="3"/><rect x="32" y="102" width="56" height="34" rx="8" fill="#2c47e6" stroke="#1f1640" stroke-width="4"/><rect x="10" y="22" width="100" height="82" rx="18" fill="#5c76ff" stroke="#1f1640" stroke-width="4"/><path d="M18 50 V36 Q18 30 26 30 H44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><rect x="22" y="40" width="76" height="44" rx="12" fill="#1f1640"/><rect x="34" y="52" width="14" height="10" rx="3" fill="#35e0a1"/><rect x="72" y="52" width="14" height="10" rx="3" fill="#35e0a1"/><path d="M50 74 L56 70 L50 66 M70 66 L64 70 L70 74" stroke="#ffd93b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="2" y="56" width="10" height="24" rx="4" fill="#ffd93b" stroke="#1f1640" stroke-width="3"/><rect x="108" y="56" width="10" height="24" rx="4" fill="#ffd93b" stroke="#1f1640" stroke-width="3"/></symbol>
<symbol id="bAgent" viewBox="0 0 140 150"><rect x="8" y="40" width="34" height="60" rx="10" fill="#ff8a3d" stroke="#1f1640" stroke-width="4"/><rect x="14" y="58" width="22" height="14" rx="4" fill="#ffd93b" stroke="#1f1640" stroke-width="3"/><path d="M70 20 L74 8 L78 20 L90 22 L80 28 L84 40 L74 32 L64 40 L68 28 L58 22 Z" fill="#ffd93b" stroke="#1f1640" stroke-width="3" stroke-linejoin="round" transform="translate(0,-6)"/><rect x="48" y="110" width="56" height="34" rx="14" fill="#35e0a1" stroke="#1f1640" stroke-width="4"/><circle cx="76" cy="72" r="46" fill="#ffd93b" stroke="#1f1640" stroke-width="4"/><path d="M40 60 Q44 40 64 34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><rect x="46" y="54" width="60" height="40" rx="18" fill="#fff" stroke="#1f1640" stroke-width="3"/><circle cx="64" cy="72" r="6" fill="#1f1640"/><circle cx="88" cy="72" r="6" fill="#1f1640"/><path d="M68 84 Q76 90 84 84" stroke="#1f1640" stroke-width="4" fill="none" stroke-linecap="round"/></symbol>
</defs></svg>`;
document.body.insertAdjacentHTML('afterbegin',SPRITE);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)$$('animateMotion').forEach(a=>a.remove());

/* 多个 .view 时按 #hash 切换；只有一个 view 时不做事 */
function router(def){const views=$$('.view'),tabs=$$('.tab[href^="#"]');if(views.length<2)return;
function show(){let k=location.hash.slice(1);if(!views.some(v=>v.dataset.key===k))k=def||views[0].dataset.key;views.forEach(v=>v.hidden=v.dataset.key!==k);tabs.forEach(t=>t.getAttribute('href')==='#'+k?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'))}
addEventListener('hashchange',()=>{show();scrollTo(0,0)});show()}

/* 时间轴：segs 例 [[10,'进教室'],[15,'材料'],0,[10,'指令']]，0 = 课间；按钮 data-go 指向 prefix+序号 */
function timeline(el,segs,prefix){let i=0;el.innerHTML=segs.map(s=>s?`<button class="seg" style="--m:${s[0]}" data-go="${prefix}${++i}"><span>${s[0]}′</span>${s[1]}</button>`:'<span class="brk">课间</span>').join('')}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){const t=document.getElementById(g.dataset.go);if(t)t.scrollIntoView({behavior:calm?'auto':'smooth'})}});

/* 通用问答游戏
   quiz(el,{title,sub,ask,opts:[{k,t,c,icon?}],badge:[1星,2星,3星],cards:[{q,a,why}]}) */
function quiz(el,cfg){let deck,i,score,log;
function start(){deck=rnd(cfg.cards);i=0;score=0;log=[];draw()}
function head(){return `<div class="gh"><div><h2 class="disp">${cfg.title}</h2><p>${cfg.sub}</p></div><div class="score"><span>第 ${Math.min(i+1,deck.length)} / ${deck.length} 张</span><span>得分 ${score}</span></div></div>`}
function prog(){return `<div class="prog">${deck.map((c,k)=>`<i class="${k<log.length?(log[k]?'y':'n'):k===i?'c':''}"></i>`).join('')}</div>`}
function draw(){if(i>=deck.length)return end();const c=deck[i];
el.innerHTML=head()+`<div class="gb">${prog()}<div class="card"><p class="sub">${cfg.ask}</p><p class="tx">${c.q}</p></div><div class="opts">${cfg.opts.map(o=>`<button class="opt" style="--o:${o.c}" data-k="${o.k}">${o.icon||''}${o.t}</button>`).join('')}</div><div class="fb" role="status"></div><div class="row"><button class="btn hot" data-nx hidden>下一张</button></div></div>`;
$$('.opt',el).forEach(b=>b.onclick=()=>pick(b,c))}
function pick(b,c){const ok=b.dataset.k===c.a;if(ok)score++;log.push(ok);$$('.opt',el).forEach(x=>{x.disabled=true;if(x.dataset.k===c.a)x.classList.add('right')});
const f=$('.fb',el);f.className='fb on '+(ok?'fy':'fn');f.textContent=(ok?'答对啦！':'差一点！正确答案是「'+cfg.opts.find(o=>o.k===c.a).t+'」。')+c.why;
$('.score',el).innerHTML=`<span>第 ${i+1} / ${deck.length} 张</span><span>得分 ${score}</span>`;$('.prog',el).outerHTML=prog();i++;const n=$('[data-nx]',el);n.hidden=false;n.textContent=i>=deck.length?'看成绩':'下一张';n.focus();n.onclick=draw}
function end(){const r=score/deck.length,st=r>=.9?3:r>=.6?2:1;
el.innerHTML=head()+`<div class="gb"><div class="end card"><div class="stars" aria-label="${st} 颗星">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><p class="tx">${cfg.badge[st-1]}</p><p class="sub">答对 ${score} / ${deck.length} 张</p><button class="btn hot" data-again>再玩一次</button></div></div>`;
$('[data-again]',el).onclick=start}
start()}

const B=id=>`<svg viewBox="0 0 120 140"><use href="#${id}"/></svg>`;
/* 右侧解释默认藏起来：先猜一猜，点「揭晓答案」再出现（已自带按钮的卡片不动） */
document.querySelectorAll('.kid').forEach(k=>{if(k.querySelector('.rvb'))return;const rv=document.createElement('div');rv.className='kidrv';rv.hidden=true;while(k.firstChild)rv.appendChild(k.firstChild);k.insertAdjacentHTML('afterbegin','<p class="guess">先自己想一想、说一说，再点开看答案。</p><button class="btn lem rvb">揭晓答案</button>');k.appendChild(rv)});
document.addEventListener('click',e=>{const b=e.target.closest('.rvb');if(b&&b.nextElementSibling){const panel=b.nextElementSibling;panel.hidden=!panel.hidden;b.setAttribute('aria-expanded',!panel.hidden);b.textContent=panel.hidden?'揭晓答案':'收起答案'}});
document.querySelectorAll('.rvb').forEach(b=>b.setAttribute('aria-expanded','false'));
window.LC={$,$$,rnd,calm,router,timeline,quiz,B};
})();
