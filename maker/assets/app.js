const $=s=>document.querySelector(s),n=Number(document.body.dataset.lesson),idx=n-1,L=lessons[idx],pad=x=>String(x).padStart(2,'0'),root=n?'../../':'',url=x=>root+'lessons/'+pad(x)+'/index.html';
const tab=(u,i,t,c='lemon')=>'<a class="tab nav" style="--c:var(--'+c+')" href="'+u+'"><b>'+i+'</b>'+t+'</a>';
const brand='<a class="brand" href="'+root+'index.html"><span class="mark"><i></i><i></i><i></i><i></i></span><span class="t"><span class="lk"><i>L</i><i>u</i><i>c</i><i>k</i><i>y</i></span> Campus</span></a>';
const nav=n?tab((n?'../../../index.html#map':'../index.html#map'),'☰','课程目录','aqua')+tab('#tools','↓','材料包')+tab('#game','★','去闯关','lime'):tab('#road','☰','课程目录','aqua')+tab(url(1),'01','开始上课','lemon');
$('header').innerHTML='<div class="topin">'+brand+'<nav class="tabs">'+nav+'</nav></div>';
function home(){
const S=lessons.map((l,i)=>[pad(i+1),l.name,l.tags.split(' ')]);
$('main').innerHTML=`<section class="home-hero"><div class="hh"><div><span class="chip">LUCKY CAMPUS　·　3D 打印创意课</span><h1 class="disp">我的第一间<br><em>3D 打印</em>造物坊</h1><p class="lead">给书包挂上自己的名字，让怪兽从书里探头。<br>每周设计一件作品，下周来拆惊喜！</p><div class="stats"><span class="stat" style="--s:var(--lemon)"><b>5</b>节课</span><span class="stat" style="--s:var(--sky)">每节 <b>120</b> 分钟</span><span class="stat" style="--s:var(--lime)"><b>5</b>件作品</span></div></div><div class="art">${hero(1)}</div></div></section>
<section id="road" class="road"><div class="sh"><span class="tag">课程地图</span><h2 class="disp">今天，想做哪一件？</h2></div><div class="cards">${S.map(([id,t,tags],i)=>`<a class="lc" style="--c:var(--${hue[i]})" href="${url(i+1)}"><span class="n">${id}</span><span class="go">→</span>${svg(icon(i),t)}<h3>${t}</h3><div class="ts">${tags.map(a=>'<span>'+a+'</span>').join('')}</div></a>`).join('')}</div></section><footer class="foot">Lucky Campus　·　3D 打印创意课 </footer>`
}
const times=[10,15,20,35,15,15],titles=['拆惊喜','做实验','画方案','动手建模','切片检查','送印闯关'];
const options=(labels,desc)=>'<div class="row">'+labels.split('|').map((t,i)=>'<button class="btn" data-v="'+i+'" aria-pressed="false">'+t+'</button>').join('')+'</div><p class="read" aria-live="polite">'+desc+'</p>';
const art=(v=1,w=1)=>svg(icon(idx,v,w),L.name);
function lesson(){
const qs=[
[L.ask,'<p>'+L.start+'</p>'+(n===1?'<p><b>安全约定</b>　手离开喷头、热床和运动部件，等老师确认冷却后再拿作品。</p>':'')+options(L.choices,'选一个，看看会发生什么。'),'先把你的猜想告诉老师。',L.why,L.key],
[L.test,'<div class="pic">'+experiment(idx,1)+'</div>'+options(L.vals,'切换三个选项，找一找变化。'),'先试两种，再说说你发现了什么。',L.rule,L.saying],
[L.design,'<div class="pic">'+art()+'</div>'+options('蜜桃粉|薄荷绿|葡萄紫','试试配色，再把自己的方案画在纸上。')+'<small>配色仅供预览，模型需在 Blender 里改。</small>',L.plan,'画出两个方案，给喜欢的那一个画颗星。检查一下，装饰有没有挡住<b>'+L.focus+'</b>？','先画两种再挑选'],
[L.build,'<div id="steps"></div>','先在 Blender 里做一步，再翻到下一步。'+('<p><a download href="../../models/'+pad(n)+'.blend">打开本课 Blender 文件 ↓</a></p>'),L.tip,'换个角度查一遍'],
[L.inspect,(idx===0?'<div class="pic">'+sliceView(0)+'</div>':'')+options(L.cases,'选一种情况，再去 Bambu Studio 验证。')+'<details><summary>切片预览怎么做？</summary>导入自己的 STL → 核对毫米尺寸 → 老师选好机型、喷嘴、板材和耗材 → 切片单盘 → 预览。拖动层滑杆看首层、细节和警告。</details>','如果换个方向放，结果会一样吗？',L.slice,'先看预览再打印'],
['作品可以交给老师了吗？','<div class="check">'+L.checks.split('|').map(t=>'<label><input type="checkbox">'+t+'</label>').join('')+'</div><div class="stamp disp">检查完成</div><p class="read" role="status">还差 3 项</p>','用 5 分钟检查作品，留 10 分钟玩下面的闯关游戏。','把源文件和切片工程交给老师。由老师操作设备，等冷却后再取件。'+L.finish,'看清再交给老师']];
const files=[['.blend','Blender 源文件'],...L.files.split(' ').map(f=>['-'+f+'.stl',({Disc:'转盘',Axle:'转轴',Test:'三槽试片',Box:'盒身',Lid:'盒盖'})[f]||'示例作品'])];
$('main').innerHTML=`<div class="view" style="--c:var(--${hue[idx]})"><div class="hero band"><div class="herogrid"><div><span class="chip">第 ${pad(n)} 课　/　共 09 课　 ·　120 分钟</span><h1 class="disp">${L.name}</h1><p class="lead">${L.lead}</p><div class="row jump"><button class="btn lem" data-go="q${n}-1">开始动手 →</button><a href="#tools">查看材料包 ↓</a></div></div><div class="art">${hero(idx)}</div></div><div class="tl"><h3>今天的 120 分钟　·　含课间 10 分钟</h3><div class="tlrow" data-tl></div></div></div>
<div class="band bodyband"><div class="qs">${qs.map(([q,lab,guess,why,key],j)=>`${j===3?'<div class="pause disp">课间 10 分钟　·　站起来，伸伸手，看看远处！</div>':''}<article class="q" id="q${n}-${j+1}"><div class="qh"><span class="no disp">${j+1}</span><h2 class="disp">${q}</h2><span class="min">${times[j]} 分钟</span></div><div class="qb"><div class="box">${lab}</div><div class="kid"><div class="guess">${guess}</div><button class="btn lem rvb" aria-expanded="false">揭晓答案</button><div class="kidrv" hidden><p>${why}</p><p class="big disp">记住：<b>${key}</b></p></div></div></div></article>`).join('')}</div></div><div class="band endband"><div class="game" id="game" style="--g:var(--sky)"></div></div>
<section id="tools" class="band"><div class="kit"><h2 class="disp">第 ${pad(n)} 课材料包</h2><p>${L.gear}</p><div class="row">${files.map(([ext,t])=>'<a class="btn" download href="../../models/'+pad(n)+ext+'">'+t+(ext.endsWith('stl')?' STL':'')+' ↓</a>').join('')}</div><details><summary>老师备课与送印说明</summary>课前试印，确认实际尺寸、稳定性及零件配合。示例已做网格检查，尚未实物验证。修改后重新导出，STL 不包含示意配色。在有通风和排放控制的区域打印，热端、热床、工具和取件由老师负责。<p>${L.finish}</p></details></div></section><nav class="foot" hidden style="display:none">${n>1?tab(url(n-1),'‹','上一课'):tab((n?'../../../index.html#map':'../index.html#map'),'‹','课程目录')}${n<5?tab(url(n+1),'›','下一课 · '+lessons[n].name,'lime'):tab((n?'../../../index.html#map':'../index.html#map'),'★','回顾五件作品','lime')}</nav></div>`;
let segs=times.map((t,i)=>[t,titles[i]]);segs.splice(3,0,0);LC.timeline($('[data-tl]'),segs,'q'+n+'-');
let v=1,w=1;
document.querySelectorAll('.box').forEach((box,j)=>{box.querySelectorAll('[data-v]').forEach(btn=>btn.onclick=()=>{
let k=+btn.dataset.v;
box.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
box.querySelector('.read').textContent=[L.results,L.tips,'给作品画上暖色装饰。|试试薄荷绿搭配黄色。|紫色和粉色放在一起会怎样？','',L.answer][j].split('|')[k];
if(j===4&&idx===0)box.querySelector('.pic').innerHTML=sliceView(k);if(j===1||j===2){if(j===1)v=k;else w=k;box.querySelector('.pic').innerHTML=j===1?experiment(idx,v):art(1,w)}
})});
let s=0;function step(){ $('#steps').innerHTML='<span class="chip">Blender　'+(s+1)+' / 4</span><p>'+L.steps[s]+'</p><div class="row"><button class="btn" id="prev" '+(!s?'disabled':'')+'>上一步</button><button class="btn mnt" id="next">'+(s===3?'从头看':'下一步')+'</button></div>';$('#prev').onclick=()=>{s--;step()};$('#next').onclick=()=>{s=(s+1)%4;step()}}step();
$('.check').onchange=()=>{const left=3-document.querySelectorAll('.check :checked').length;$('.stamp').classList.toggle('on',!left);$('.stamp + p').textContent=left?'还差 '+left+' 项':'现在请老师复核。'};
document.querySelectorAll('.rvb').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded','true'));
LC.quiz($('#game'),{title:'造物小挑战',sub:L.name+' · 8 张判断卡',ask:'这句话说得对吗？',opts:[{k:'y',t:'对',c:'var(--lime)'},{k:'n',t:'不对',c:'var(--orange)'}],badge:['再试一次，看看提示','你已经抓住了诀窍','满分！小小造物家'],cards:quizBank[idx].map(([q,why],i)=>({q,why,a:i%2?'n':'y'}))});
}
n?lesson():home();
