'use strict';
const {$,$$,timeline,quiz}=LC;
timeline($('[data-tl]'),[[10,'五秒侦探'],[15,'逛作品展'],[20,'拆解官网'],[15,'挑选布局'],0,[25,'搭建网页'],[15,'同学试逛'],[10,'闯关复盘']],'q01-');
$('.brk').innerHTML='<b>10′</b>休息';
$('.seg:last-child').dataset.go='game';
$$('.rvb').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded','true'));
const icon=(id='ring',label='蝴蝶兰戒指')=>`<svg role="img" aria-label="${label}" viewBox="0 0 180 180"><use href="#${id}"/></svg>`;
const back=`<svg viewBox="0 0 180 180" role="img" aria-label="花朵背面，戒圈插入花托"><g stroke="#1f1640" stroke-width="5" stroke-linejoin="round"><path d="M62 40Q90 -17 120 40C180 13 192 100 131 99Q141 147 94 119Q45 155 50 99C-10 91 12 11 62 40Z" fill="white"/><circle cx="91" cy="74" r="29" fill="var(--pink)"/><rect x="76" y="62" width="30" height="40" rx="7" fill="var(--lemon)"/><ellipse cx="91" cy="122" rx="40" ry="46" fill="var(--orange)"/><ellipse cx="91" cy="122" rx="27" ry="32" fill="white"/></g></svg>`;
const btn=(t,a='',c='')=>`<button class="btn small ${c}" ${a}>${t}</button>`;
const windowBox=(title,html)=>`<div class="screen"><div class="bar"><i></i><i></i><i></i>${title}</div>${html}</div>`;
const row=(list,idx,key)=>'<div class="row">'+list.map((t,i)=>btn(t,`data-${key}="${i}" aria-pressed="${i===idx}"`)).join('')+'</div>';
const scene=(name,action,art=icon())=>`<div class="scene">${art}<div><strong>${name}</strong><span class="fake">${action}</span></div></div>`;
const select=(wrap,attr,fn)=>wrap.addEventListener('click',e=>{const t=e.target.closest('[data-'+attr+']');if(t)fn(+t.dataset[attr],t)});
const board=$('#detect');
let type=0,clock;
const examples=[['我的花朵作品展','看全部作品'],['爱心马克杯','挑一种颜色',icon('cup','爱心杯')],['周六创意市集','我要报名',icon('bAgent','市集小助手')]];
function detect(stage=0){
 clearInterval(clock);
 board.innerHTML='<div class="work">'+row(['网站 A','网站 B','网站 C'],type,'kind')+windowBox('五秒观察室',stage===1?scene(...examples[type]):`<div class="cover">${icon('bChat','小聊')}<strong>${stage===2?'你记住了什么？':'准备好你的侦探眼睛！'}</strong></div>`)+
 '<div class="row">'+(stage===1?'<b id="sec" role="timer">还剩 5 秒</b>'+btn('提前遮住','id="hide"'):btn(stage===2?'再看五秒':'开始计时','id="go"','hot')+(stage===2?btn('慢慢看','id="show"'):''))+'</div></div>';
 if(stage===1){let n=5;clock=setInterval(()=>{if(--n===0)detect(2);else $('#sec').textContent='还剩 '+n+' 秒'},1000);$('#hide').onclick=()=>detect(2)}
 else {$('#go').onclick=()=>detect(1);if(stage===2)$('#show').onclick=()=>{$('.cover',board).outerHTML=scene(...examples[type]);$('#show').outerHTML='<b>'+['作品集官网','产品官网','活动官网'][type]+'</b>'}}
}
select(board,'kind',i=>{type=i;detect()});detect();
let filter=0,focusItem='',reverse=false;
const visit=$('#visit');
function tour(){
 const cup=focusItem==='杯子';
 let html=focusItem?btn('← 全部作品','data-action="return"')+scene(cup?'爱心杯':'蝴蝶兰戒指',cup?'器物':reverse?'背面 · 花托':'正面 · 花瓣',cup?icon('cup','爱心杯'):reverse?back:icon())+(cup?'':btn(reverse?'看正面':'看背面','data-action="flip"','lem')):
 row(['全部','首饰','器物'],filter,'filter')+'<div class="shelf">'+(filter===2?'':`<button class="tile" data-action="戒指">${icon()}蝴蝶兰戒指 →</button>`)+(filter===1?'':`<button class="tile" data-action="杯子">${icon('cup','杯子')}爱心杯 →</button>`)+'</div>';
 visit.innerHTML=windowBox('模拟作品展 / '+(focusItem?'详情页':'首页'),'<div class="pad work">'+html+'</div>')+'<p class="note">课堂示意图 · 杯子是练习用的第二件作品。</p>';
}
select(visit,'filter',i=>{filter=i;tour()});
visit.onclick=e=>{let a=e.target.closest('[data-action]')?.dataset.action;if(!a)return;if(a==='flip')reverse=!reverse;else{focusItem=a==='return'?'':a;filter=0;reverse=false}tour()};tour();
const parts=[
 ['花朵工坊','页眉 Header','顶部横栏放站名和标志，让访客知道来到了哪里。'],
 ['作品　关于我　问答','导航 Navigation','这些入口能跳到不同页面，也能带你到本页的某个区域。'],
 ['会开花的戒指','主视觉 Hero','把最想让人记住的一件作品放大，在旁边配一句短标题。'],
 ['看制作过程 →','行动引导 CTA','用动词告诉大家点完能做什么。按钮也能放在大图旁边。'],
 ['戒指　·　爱心杯','作品区 Gallery','这里可以放多张作品卡。卡片用图和名字帮人挑选。'],
 ['我喜欢观察花瓣','关于我 About','用昵称和一两句话讲创作灵感，保护学校和住址等私人信息。'],
 ['常见问题','常见问题 FAQ','把很多人都想知道的问题放在一起。点问题就能展开答案。'],
 ['花朵工坊　©','页脚 Footer','页面底部收好站名、版权和常用链接。']
];
const faq='<details><summary>戒指由几部分组成？</summary>花头和戒圈，一共两件。</details><details><summary>每一版都打印过吗？</summary>项目记录里，V2 已经打印过，V4 还没用实物验证。</details>';
$('#anatomy').innerHTML='<div class="work">'+windowBox('找一找 · 点板块看名字','<div class="pad stacked">'+parts.map(([name],i)=>`<button class="part" aria-pressed="false" data-part="${i}">${i===2?icon():''}${name}<small>${i===6?'＋':'？'}</small></button>${i===6?'<div id="faq" hidden>'+faq+'</div>':''}`).join('')+'</div>')+'<div id="explain" class="hint" role="status">点任意一块，看看它有什么用。</div></div>';
select($('#anatomy'),'part',(i,t)=>{$$('[data-part]').forEach(b=>b.setAttribute('aria-pressed',b===t));$('#explain').innerHTML='<b>'+parts[i][1]+'</b>'+parts[i][2];$('#faq').hidden=i!==6;t.querySelector('small').textContent=parts[i][1].split(' ')[1]});
const shapes=[
 ['大图','Hero · 把一件作品放到舞台中央。',[[8,8,324,186,0],[30,45,142,22,1],[30,79,103,9,3],[30,126,85,31,2],[186,25,138,150,'ring']]],
 ['左右分栏','Split · 一边放作品，一边放创作故事。',[[8,8,157,186,0],[10,25,152,152,'ring'],[181,41,148,22,1],[181,79,130,9,3],[181,98,148,9,3],[181,117,103,9,3],[181,150,73,26,2]]],
 ['卡片网格','Grid · 六件作品排整齐，方便来回比较。',Array.from({length:6},(_,i)=>[8+i%3*110,8+Math.floor(i/3)*98,103,89,i%2?0:2])],
 ['不等大网格','Bento · 大格突出主角，小格放细节。',[[8,8,192,186,0],[20,18,165,165,'ring'],[207,8,125,89,1],[207,104,59,90,2],[273,104,59,90,0]]],
 ['时间线','Timeline · 从第一版到第四版，按顺序讲故事。',[[31,22,6,160,1],...[0,1,2,3].flatMap(i=>[[23,17+i*48,22,22,2],[60,12+i*48,268-i*19,34,0]])]],
 ['折叠问答','Accordion · 点开你想知道的问题。',[]]
];
function layout(i){
 let [title,tip,rects]=shapes[i];
 $('#layouts').innerHTML='<div class="work">'+row(shapes.map(s=>s[0]),i,'layout')+windowBox(title,i===5?'<div class="pad">'+faq+'</div>':`<svg class="map" viewBox="0 0 340 202" role="img" aria-label="${tip}">${rects.map(([x,y,w,h,c],j)=>typeof c==='string'?`<use href="#${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`:`<rect rx="7" x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${['aqua','violet','lemon','ink'][c]})"/>`+(i===2?`<text x="${x+51}" y="${y+52}" text-anchor="middle" font-weight="800">作品 ${j+1}</text>`:i===4&&j&&j%2===0?`<text x="69" y="${y+23}" font-weight="800">V${j/2}　${['初稿','试印','调整支撑','修改花心'][j/2-1]}</text>`:'' )).join('')}</svg>`)+'<div class="hint">'+tip+'</div></div>';
}
select($('#layouts'),'layout',layout);layout(0);
const names={header:'页眉',hero:'主视觉',gallery:'作品入口',about:'关于我',faq:'常见问题',footer:'页脚',back:'返回入口',model:'模型预览',spec:'尺寸卡',story:'创作过程'};
const allowed=[['header','hero','gallery','about','faq','footer'],['back','model','spec','story','faq','footer']];
const work={title:'我的花朵工坊',bio:'我喜欢观察花瓣，也喜欢把它们变成戒指。',pages:[['header','about','gallery','footer'],['model','story','spec']]};
let page=0,trialPage=0,flipped=false;
const saveKey='lc-formbook-01-v1';
let saved=false;
try{
 const data=JSON.parse(localStorage.getItem(saveKey));
 if(data && typeof data.title==='string' && typeof data.bio==='string' && data.pages.length===2 && data.pages.every((items,i)=>Array.isArray(items)&&items.every(k=>allowed[i].includes(k)))){
  work.pages=data.pages;work.title=data.title;work.bio=data.bio;$('#notes').value=data.notes||'';saved=true;
 }
}catch{}
function saveDraft(){
 try{localStorage.setItem(saveKey,JSON.stringify({...work,notes:$('#notes').value}));saved=true}catch{saved=false}
 $('#draft').textContent=saved?'草稿已保存在这个浏览器中。换设备前，请到第 6 题打印或另存为 PDF。':'当前浏览器无法保存草稿。请在关闭前到第 6 题打印或另存为 PDF。';
}
$('#notes').oninput=saveDraft;

const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const title=()=>esc(work.title.trim()||'我的作品展');
function preview(p,mode){
 const testing=mode==='trial',print=mode==='print';
 const action=(text,key)=>testing?btn(text,`data-move="${key}"`,'lem'):'<b>'+text+'</b>';
 const blocks={
 header:'<div class="title disp">'+title()+'</div>',
 hero:scene('花朵也能戴在手上','蝴蝶兰戒指'),
 gallery:testing?`<button class="tile" data-move="open">${icon()}打开蝴蝶兰戒指 →</button>`:`<div class="tile">${icon()}蝴蝶兰戒指 →</div>`,
 about:'<div><b>关于我</b><br>'+esc(work.bio||'我的创作故事')+'</div>',
 faq:print?'<div>常见问题 · 戒指由哪两部分组成？</div>':'<div>'+faq+'</div>',
 footer:'<div class="mini">© '+title()+'　·　我的设计作品</div>',
 back:'<div>'+action('← 返回全部作品','back')+'</div>',
 model:'<div class="scene">'+(testing&&flipped?back:icon())+'<div><b>蝴蝶兰戒指</b><br>'+action(testing&&flipped?'看正面':'看背面','turn')+'</div></div>',
 spec:'<div><b>42 毫米</b> 花头宽度　 ·　<b>2 件</b> 零件</div>',
 story:'<div><b>我的修改故事</b><br>第二版打印后，花瓣背面的支撑很难拆。第三版我就调整了间隙。</div>'
 };
 const html='<div class="preview">'+(work.pages[p].map(k=>blocks[k]).join('')||'这一页还是空的，回到设计区添加板块吧。')+'</div>';
 return print?html:windowBox((p?'作品详情':'首页')+(testing?' · 试逛':' · 设计预览'),html);
}
function showTrial(){
 $('#trial').innerHTML='<div class="work">'+preview(trialPage,'trial')+'<div class="row">'+btn('重新试逛','data-move="reset"')+btn('回设计区','data-go="q01-5"')+'</div></div>';
}
$('#trial').onclick=e=>{
 const m=e.target.closest('[data-move]')?.dataset.move;if(!m)return;
 if(m==='turn')flipped=!flipped;
 else {trialPage=m==='open'?1:0;flipped=false}
 showTrial();
};
function paint(){
 const missing=[['gallery',0,'首页还没有作品入口'],['model',1,'详情页还没有模型预览'],['back',1,'详情页还没有回去的路']].filter(([k,p])=>!work.pages[p].includes(k));
 $('#live').innerHTML='<div class="work">'+preview(page,'live')+'<div class="hint text" role="status">'+(missing.length?missing.map(x=>x[2]).join('，')+'。试着补一块。':'两页已经连上了！请同学试逛，看看她会先点哪里。')+'</div>'+btn('让同学试逛 →','data-go="q01-6"','mnt')+'</div>';
 trialPage=0;flipped=false;showTrial();saveDraft();
}
function editor(){
 const seq=work.pages[page],extras=allowed[page].filter(k=>!seq.includes(k));
 $('#edit').innerHTML=row(['首页','详情页'],page,'page')+(page?'':`<label>我的站名<input type="text" id="title" maxlength="20" value="${esc(work.title)}"></label>`+(seq.includes('about')?`<label>一句话介绍自己<textarea rows="2" maxlength="70" id="bio">${esc(work.bio)}</textarea></label>`:''))+
 '<div class="stacked">'+seq.map((k,i)=>`<div class="piece"><span>${i+1}　${names[k]}</span>${['↑','↓','×'].map((str,a)=>`<button aria-label="${['上移','下移','移除'][a]+names[k]}" data-op="${a}" data-idx="${i}" ${(a===0&&!i)||(a===1&&i===seq.length-1)?'disabled':''}>${str}</button>`).join('')}</div>`).join('')+'</div>'+
 (extras.length?'<b>可添加的板块</b><div class="row">'+extras.map(k=>btn('＋ '+names[k],`data-add="${k}"`)).join('')+'</div>':'<p>所有可选板块都用上了。哪一块可以省掉？</p>')+
 '<p id="draft" class="note"></p>';
 paint();
}
$('#edit').oninput=e=>{work[e.target.id]=e.target.value;paint()};
$('#edit').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const {page:p,op,idx,add}=b.dataset,seq=work.pages[page];
 if(p!=null)page=+p;
 else if(add)seq.splice(add==='back'||add==='header'?0:seq[seq.length-1]==='footer'?seq.length-1:seq.length,0,add);
 else if(op!=null){const i=+idx;if(op==='2')seq.splice(i,1);else{let j=i+(op==='0'?-1:1);[seq[i],seq[j]]=[seq[j],seq[i]]}}
 editor();
};
editor();
$('.check').onchange=()=>$('.stamp').classList.toggle('on',$$('.check input').every(c=>c.checked));
function preparePrint(){
 $('#printout').innerHTML=[0,1].map(p=>`<article><p>Lucky Campus　/　我的第一个作品官网　·　0${p+1}</p><h1 class="disp">${title()} · ${p?'作品详情页':'首页'}</h1>${preview(p,'print')}${p?'<p>我的修改记录　'+esc($('#notes').value)+'</p>':''}</article>`).join('');
}
addEventListener('beforeprint',preparePrint);$('#print').onclick=()=>window.print();
quiz($('#game'),{
 title:'最后一关 · 内容送到哪儿？',sub:'10 分钟　·　先答 8 题，再用一分钟讲讲你的修改。',ask:'选一个最方便访客找到它的地方。',
 opts:[{k:'h',t:'首页',c:'var(--lemon)'},{k:'d',t:'作品详情页',c:'var(--aqua)'},{k:'f',t:'全站常见问题',c:'var(--pink)'}],
 badge:['展厅小侦探 · 再试一次吧！','网页小设计师 · 已经很会带路啦！','金牌小设计师 · 访客不会迷路啦！'],
 cards:[
 ['第一次来的同学想一眼看到所有作品。','h','首页的作品网格能帮助大家挑选。'],
 ['她想知道这枚戒指的花头有多宽。','d','尺寸卡紧挨着这件作品，最容易对上号。'],
 ['很多人都想知道整个网站的作品能不能转载。','f','这是全站通用的规则，适合集中解答。'],
 ['她只想从所有作品里挑出首饰。','h','把筛选放在首页作品列表上方。'],
 ['她想知道蝴蝶兰戒指的第三版改了什么。','d','单件作品的修改过程适合放在作品介绍旁边。'],
 ['同学们总问全站的模型会多久更新一次。','f','重复出现的全站问题放在一起，方便查找。'],
 ['她找不到怎么翻转这枚戒指。操作提示应该放在哪页？','d','提示要贴着可以操作的模型。'],
 ['想让第一次来的访客立刻知道这是一个 3D 作品展。','h','站名和一句简短介绍可以放在首页顶部。']
 ].map(([q,a,why])=>({q,a,why}))
});
