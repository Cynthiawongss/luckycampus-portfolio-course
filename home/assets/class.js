(()=>{
const {$,$$,timeline,quiz,B}=LC;
timeline($('[data-tl]'),[[10,'五秒挑战'],[15,'网站寻宝'],[20,'认栏目'],[15,'排顺序'],0,[30,'搭首页'],[12,'请人试'],[8,'闯关']],'q01-');
$('.brk').textContent='课间 10′';$('.seg:last-child').dataset.go='game';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const names=['蓝山','橘子海','花园'];
function pic(i){
return `<svg viewBox="0 0 240 144" role="img" aria-label="${names[i]}"><rect width="240" height="144" fill="var(--${['sky','pink','lemon'][i]})"/><g stroke="#1f1640" stroke-linejoin="round" stroke-width="3">${[
'<circle cx="172" cy="43" r="26" fill="var(--lemon)"/><path d="M-5 120L72 24 178 150H-5Z" fill="var(--blue)"/><path d="M45 58L72 24 108 67 76 55 63 64Z" fill="white"/><path d="M-4 125Q60 89 116 112T245 85V148H-4Z" fill="var(--lime)"/><path d="M91 148Q122 125 181 110L173 148" fill="var(--aqua)"/>',
'<circle cx="117" cy="76" r="54" fill="var(--orange)"/><path d="M-4 81Q45 71 100 83T245 76V149H-4Z" fill="var(--aqua)"/><path d="M-4 112Q60 98 125 116T246 104V148H-4Z" fill="var(--blue)"/><path d="M165 93h44l-8 10h-29zM184 88V45l-22 43Z" fill="white"/>',
'<path d="M-5 125Q60 50 145 95T245 74V149H-5Z" fill="var(--lime)"/>'+[48,122,194].map((x,j)=>`<g transform="translate(${x} ${j===1?48:77})"><path d="M0 0v90M0 50Q-27 51-30 26Q-5 28 0 50" fill="var(--aqua)"/><path d="M0-19C-21-48-44-14-21 0C-51 19-14 46 0 19C18 46 49 15 21 0C44-18 15-47 0-19Z" fill="var(--${j===1?'pink':'violet'})"/><circle r="11" fill="white"/></g>`).join('')
][i]}</g></svg>`}
const btn=(t,attr='')=>`<button class="btn" ${attr}>${t}</button>`;
const paintings=()=>names.map((n,i)=>`<div>${pic(i)}<strong>${n}</strong></div>`).join('');
const poster=`<div class="poster"><div><strong>周末小画展</strong><p>周六 · 社区馆一楼</p><span>查看路线 →</span></div>${pic(1)}</div>`;
let timer;
function cover(done){$('#flash').innerHTML=`<div class="cover">${B('bChat')}<strong>${done?'你记住了什么？想点哪里？':'准备好了吗？看五秒，再说说你记住了什么。'}</strong></div>`}
cover(false);
$('#start').onclick=()=>{clearTimeout(timer);$('#flash').innerHTML=poster;$('#start').textContent='重新计时';timer=setTimeout(()=>cover(true),5000)};
$('#again').onclick=()=>{clearTimeout(timer);$('#flash').innerHTML=poster};
const branch=[['画展首页','选一个入口，看看会去哪。'],['作品集','三幅画里，哪幅叫《蓝山》？'],['参观指南','周六 10:00–16:00，社区馆一楼。这里有路线，回首页再找找画吧。']];
function map(i){
 $('#map').innerHTML=`<div class="paper"><b>${i?'首页 › ':''}${i>2?'作品集 › ':''}${i>2?names[i-3]:branch[i][0]}</b><p>${i>2?['找到了！放学那天，山尖的雪像一顶小白帽。','这是海上的落日。回作品集看看别的画。','花朵开满了小路。再找找有山的画。'][i-3]:branch[i][1]}</p>${i>2?pic(i-3):''}<div class="row">${i===1?names.map((n,j)=>btn(pic(j)+n,'data-map="'+(j+3)+'"')).join(''):i===0?btn('作品集','data-map="1"')+btn('参观指南','data-map="2"'):''}${i>2?btn('返回作品集','data-map="1"'):''}${i?btn('回首页','data-map="0"'):''}</div></div>`;
}
$('#map').onclick=e=>{const b=e.target.closest('[data-map]');if(b)map(+b.dataset.map)};map(0);
const faq='<details><summary>要买票吗？</summary>免费入场，不用预约。</details><details><summary>能带速写本吗？</summary>可以，现场还备有铅笔。</details>';
const parts=[
['页眉','Header / Navigation','顶部放站名和通往其他地方的导航。','<div class="split"><b>青芽画社</b>作品　参观　关于</div>'],
['主视觉','Hero','大标题配封面图，告诉你这是什么。',poster],
['作品','Gallery','中间用网格排图，每一张都有画名。','<div class="paint">'+paintings()+'</div>'],
['关于','About','创作者介绍可放在作品旁，也能单独做一页。','<div class="cover">'+B('bChat')+'我们是青芽画社，喜欢画放学路上的风景。</div>'],
['常见问题','FAQ','经常被问到的事情。试着点一下问题。',faq],
['行动按钮','CTA','主视觉或末尾都能放。点一下，检查它带你去哪。','<button class="btn lem" id="routeBtn">查看路线 →</button><p hidden>从社区馆南门进，穿过大厅向左走。</p>'],
['页脚','Footer','页面最下方放主办方和常用链接。','<div class="split"><b>青芽画社</b><a href="#q01-3">回到本题 ↑</a></div>'],
['更多栏目','再认识八种内容','按需要选择，不用全塞进首页。','<div class="terms">'+['公告栏 Announcement｜顶部细条提醒时间变更','信任展示 Social proof｜真实奖项或合作标志','特色 Features｜用小卡片讲三个亮点','详细介绍 Details｜一图一段讲清细节','流程 How it works｜用编号说明参加步骤','评价 Testimonials｜摘录真实观众的感受','价格 Pricing｜用表格比较不同票种','联系 Contact｜地图和主办方公开联系方式'].map(x=>'<p>'+x+'</p>').join('')+'</div>']];
function choices(id,items,act,fn){const el=$(id);el.innerHTML=items.map((v,i)=>btn(v,`aria-pressed="${i===act}"`)).join('');[...el.children].forEach((b,i)=>b.onclick=()=>{[...el.children].forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)})}
function showPart(i){let [cn,en,tip,example]=parts[i];$('#sample').innerHTML=`<div class="paper"><b>${cn} · ${en}</b><p>${tip}</p>${example}</div>`;if($('#routeBtn'))$('#routeBtn').onclick=()=>$('#routeBtn').nextElementSibling.hidden=false}
choices('#parts',parts.map(a=>a[0]),4,showPart);showPart(4);
const labels=['参观信息','作品精选','关于我们','常见问题'],goals=['查路线，看看周六几点开门。','看看《蓝山》，找一幅最喜欢的画。'];
let state={who:0,orders:[[2,1,3,0],[3,0,2,1]],title:'周末小画展',cover:0,action:'查看路线',target:0,question:'要买票吗？',answer:'免费入场，不用预约。',reason:'',about:'我们是青芽画社，喜欢画放学路上的风景。',time:'本周六 10:00–16:00 · 社区馆一楼'};
try{Object.assign(state,JSON.parse(localStorage.getItem('lc.exhibition.v1')||'{}'))}catch{}
function persist(){try{localStorage.setItem('lc.exhibition.v1',JSON.stringify(state))}catch{}}
const order=()=>state.orders[state.who];
function sort(){
 $('#need').textContent=['家长想','同学想'][state.who]+goals[state.who];$('#task').textContent='请老师试着'+goals[state.who];
 $('#order').innerHTML='<strong>页眉　→　主视觉</strong>'+order().map((v,i)=>`<div class="split"><b>${labels[v]}</b><div class="row">${[-1,1].map(d=>btn(d<0?'↑':'↓',`data-i="${i}" data-d="${d}" aria-label="${d<0?'上移':'下移'}${labels[v]}" ${order()[i+d]===undefined?'disabled':''}`)).join('')}</div></div>`).join('')+'<strong>页脚</strong>';
 $('#response').textContent='';persist()
}
$('#order').onclick=e=>{let b=e.target.closest('[data-i]');if(!b||b.disabled)return;let i=+b.dataset.i,j=i+(+b.dataset.d),a=order();[a[i],a[j]]=[a[j],a[i]];sort();refresh();$('#order [data-i="'+j+'"]:not(:disabled)').focus({preventScroll:true})};
$('#audit').onclick=()=>$('#response').textContent=order()[0]===state.who?'我一眼就找到了！换个访客再排一次。':'我还要往下翻。试着把「'+labels[state.who]+'」往上移。';
choices('#people',['家长来参观','同学在线看'],state.who,i=>{if(i===state.who)return;state.who=i;state.target=i;state.action=i?'看作品':'查看路线';sort();editor()});
sort();
const css=`:root{--ink:#1d1235;--aqua:#14d3c0;--pink:#ff3ea5;--lemon:#ffd21f;--lime:#9be22d;--sky:#38bdff;--blue:#2f6bff;--orange:#ff7a1a;--violet:#a46bff}*{box-sizing:border-box;min-width:0}body{margin:auto;max-width:1060px;font:16px/1.6 system-ui;color:var(--ink);overflow-wrap:anywhere}header,footer,section{padding:18px 5%}header,footer,nav{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}a{color:inherit;font-weight:bold}h1,h2,p{margin:0 0 10px}h1{line-height:1.1;font-size:clamp(30px,5vw,60px)}.hero{background:var(--lemon);display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:20px;padding-block:6%}.action{padding:10px 20px;border-radius:36px;background:var(--ink);color:white;display:inline-block;text-decoration:none}svg{width:100%;display:block;border-radius:16px}.paint{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;text-align:center}.paint strong{display:block;padding:7px}summary{cursor:pointer;font-weight:bold;padding:12px 0}details{border-bottom:1px solid var(--ink);padding:5px 0}footer{background:var(--ink);color:white}section:target{outline:4px solid var(--pink);outline-offset:-4px}section:target h2{text-decoration:underline}section{scroll-margin-top:8px}@media(max-width:470px){.hero,.paint{grid-template-columns:1fr}.hero svg{max-height:180px}header{font-size:14px}}`;
function website(){
const title=esc(state.title.trim()||'周末小画展'),content=['<p>'+esc(state.time)+'</p>从社区馆南门进，穿过大厅向左走。','<div class="paint">'+paintings()+'</div>',esc(state.about),'<details><summary>'+esc(state.question||'要买票吗？')+'</summary>'+esc(state.answer||'免费入场。')+'</details>'];
return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}</style><header id="top"><b>青芽画社</b><nav><a href="#s1">作品</a><a href="#s0">参观</a><a href="#s3">问答</a></nav></header><section class="hero"><div><h1>${title}</h1><p>青芽画社 · 周末开放</p><a class="action" href="#s${state.target}">${esc(state.action.trim()||'了解更多')} →</a></div>${pic(state.cover)}</section>${order().map(v=>`<section id="s${v}"><h2>${labels[v]}</h2>${content[v]}</section>`).join('')}<footer>青芽画社 · 课堂模拟展览<a href="#top">回到顶部 ↑</a></footer></html>`
}
function renderFrame(frame){
 frame.srcdoc=website().replace('section:target{','section.highlight{').replace('section:target h2','section.highlight h2').replace('</html>',`<script>
 document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.document.querySelector('dialog[open]')?.close()});document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 e.preventDefault();const t=document.querySelector(a.getAttribute('href'));
 document.querySelectorAll('.highlight').forEach(n=>n.classList.remove('highlight'));
 if(t){t.classList.add('highlight');t.scrollIntoView()}
 });
 </script></html>`)
}
function refresh(){const frame=$('#live');if(frame)renderFrame(frame);persist();$('#saved').textContent=''}
let phone=false;
function editor(){
const field=(k,l)=>`<label class="field">${l}<input maxlength="${k==='title'?24:70}" data-key="${k}" value="${esc(state[k])}"></label>`;
$('#editor').innerHTML=field('title','展览标题')+'<b>封面画</b><div class="row" id="covers"></div>'+field('action','按钮上写什么？')+'<b>按钮带你去哪？</b><div class="row" id="dest"></div><details><summary>编辑时间、介绍和问答</summary>'+field('time','时间和地点')+field('about','关于我们')+field('question','访客会问什么？')+field('answer','你的回答')+'</details><div class="row" id="sizes"></div><div class="screen"><iframe id="live" title="实时预览"></iframe></div><small>可以在预览里向下滚动，点按钮和问答试试看。</small>';
const side=$('#q01-5 .kid');side.querySelector('.monitor')?.remove();
const monitor=document.createElement('div');monitor.className='monitor';
monitor.append($('#sizes'),$('.screen'),$('#editor small'));side.prepend(monitor);
choices('#covers',names,state.cover,i=>{state.cover=i;refresh()});choices('#dest',['参观信息','作品精选'],state.target,i=>{state.target=i;refresh()});
choices('#sizes',['电脑','手机'],+phone,i=>{phone=!!i;scale()});
$('#editor').oninput=e=>{if(e.target.dataset.key){state[e.target.dataset.key]=e.target.value;refresh()}};refresh();scale()
}
function scale(){let w=phone?360:960,el=$('.screen'),f=$('#live'),ratio=Math.min(1,el.clientWidth/w);f.style.width=w+'px';f.style.height=(phone?570:640)+'px';f.style.transform='scale('+ratio+')';el.style.height=Math.ceil((phone?570:640)*ratio)+'px'}
editor();addEventListener('resize',scale);
$('#reason').value=state.reason;$('#reason').oninput=e=>{state.reason=e.target.value;persist()};
$('#preview').onclick=$('#test').onclick=()=>{renderFrame($('dialog iframe'));$('dialog').showModal()};
$('#check').onchange=()=>$('.stamp').classList.toggle('on',$$('#check input').every(e=>e.checked));
function download(final){
let link=document.createElement('a');link.download=final?'我的画展-最终版.html':'我的画展-初稿.html';let url=URL.createObjectURL(new Blob([website()],{type:'text/html;charset=utf-8'}));link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
$(final?'#final':'#save').textContent='再次下载'+(final?'最终版':'初稿');if(!final)$('#saved').textContent='下载的 HTML 可以独立打开，修改后记得重新下载。'
}
$('#save').onclick=()=>download(false);$('#final').onclick=()=>download(true);
$('#reset').onclick=()=>{if(confirm('这会清空这台设备上本课的草稿和试用记录。请先下载要保留的作品。确定重新开始吗？')){try{localStorage.removeItem('lc.exhibition.v1')}catch{}location.replace(location.pathname);location.reload()}};
$('#record').onclick=()=>{
const notes=[state.title,'我的访客是'+(state.who?'来看画的同学':'准备来参观的家长'),'首页顺序　页眉 → 主视觉 → '+order().map(i=>labels[i]).join(' → ')+' → 页脚','封面　'+names[state.cover],'按钮　'+state.action+' → '+labels[state.target],...$$('#check input').map(c=>(c.checked?'已完成　':'待体验　')+c.parentNode.textContent),'我的修改　'+(state.reason||'还没有写下修改理由')];
const link=document.createElement('a');link.download='我的设计说明.txt';link.href=URL.createObjectURL(new Blob([notes.join('\n')],{type:'text/plain;charset=utf-8'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
};
quiz($('#game'),{title:'首页小考官 · 8 分钟',sub:'每张卡都是一个设计决定。你会保留它，还是改一改？',ask:'你来当设计师',opts:[{k:'y',t:'保留',c:'var(--lime)',icon:B('bChat')},{k:'n',t:'改一改',c:'var(--lemon)',icon:B('bCode')}],badge:['再找访客试一次吧！','你已经能帮访客找到重点了！','三星设计师！说说你最喜欢的一个改动。'],cards:[
['打开首页，只看到「欢迎光临」，往下滑才知道是画展。','n','让大标题先说清是什么活动。'],
['家长准备来参观，我把时间和地址放在主视觉下面。','y','这样可以很快安排出行。'],
['「查看路线」按钮带我去了画家的自我介绍。','n','按钮写什么，就应该带人去哪里。'],
['只有一个问题，我直接写「免费入场，不用预约」。','y','重要答案可以直接看到。'],
['电脑上三幅画并排，手机上改成一列。','y','小屏幕上也能看清画面。'],
['为了让大家看到重点，我把所有字都放到一样大。','n','标题大一些，说明小一些，先后顺序更清楚。'],
['还没人参观，我编了三条好评填满页面。','n','可以先展示真实的创作过程。'],
['我想试试同学能不能找到画，先把每一步都说给他听。','n','只告诉他目标，观察他怎么找。'],
['首页上方和最后都放了通向同一处的「看作品」。','y','访客读到最后也能直接去看作品。'],
['我把主办方和回到顶部的链接收在页脚。','y','访客看到底部还可以找到下一步。']
].map(([q,a,why])=>({q,a,why}))});
})();
