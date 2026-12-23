(()=>{
const {$,$$,quiz,timeline,calm}=LC, page=+document.body.dataset.page;
if(!page){
 const S=[['01','界面大侦探',['认识组件','手势实验','奶茶点单'],'aqua','bChat'],['02','设计我的宠物屋',['信息分类','三屏原型','用户测试'],'pink','bAgent']];
 $('#road').innerHTML=S.map(([id,name,tags,c,bot])=>`<a class="lesson" style="--c:var(--${c})" href="lessons/${id}/index.html"><svg viewBox="0 0 140 160" aria-hidden="true"><use href="#${bot}" width="140" height="160"/></svg><div><strong>LESSON ${id}</strong>　<small>120 分钟</small><h3 class="disp">${name}</h3><div class="tags">${tags.map(t=>'<span>'+t+'</span>').join('')}</div></div></a>`).join('');return
}
const segs=$$('.q').map((q,i)=>[i%3?15:10,q.dataset.tag]);segs.splice(3,0,0);timeline($('[data-tl]'),segs,'q0'+page+'-');
const el=id=>document.getElementById(id), mount=(n,h)=>el('ex'+n).innerHTML=h, on=(id,fn)=>el(id).onclick=fn,
btn=(id,t,c='')=>`<button class="btn ${c}" id="${id}">${t}</button>`,row=(...a)=>'<div class="row">'+a.join('')+'</div>',status=(id,t='')=>`<div class="result" role="status" id="${id}">${t}</div>`,set=(id,t)=>el(id).textContent=t,
field=(id,t)=>`<label>${t}<input id="${id}" maxlength="70" type="text"></label>`,
check=(id,t)=>`<label><input type="checkbox" id="${id}">${t}</label>`,
pet=(k=0,w=100)=>`<span class="pet" style="width:${w}px">${cat.replace('var(--orange)', ['var(--orange)','var(--lemon)','var(--aqua)'][k]).replace('小猫豆包',['小猫豆包','小猫布丁','小猫薄荷'][k])}</span>`,
choices=(id,items)=>`<div class="row" id="${id}">${items.map((t,i)=>btn(id+i,t)).join('')}</div>`,
bind=(id,fn,init=0)=>{let bs=$$('button',el(id));bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});bs[init].click()};
let work;
if(page===1){
mount(1,choices('mode',['亮灯和文字','没有提示'])+'<div class="sheet">'+row(...[1,2,3,4,5].map(n=>btn('floor'+n,n+' 楼')))+status('light')+'</div>'+btn('inspect','看电梯收到了什么','mnt')+status('log','选一个楼层，再检查电梯。'));
let visible,history=[];bind('mode',i=>{visible=!i;history=[];set('light','等待选择');set('log','选一个楼层，再检查电梯。');for(let n=1;n<=5;n++)el('floor'+n).removeAttribute('aria-pressed')});
for(let n=1;n<=5;n++)on('floor'+n,()=>{history.push(n);if(visible){el('floor'+n).setAttribute('aria-pressed',true);set('light','已选 '+[...new Set(history)].join('、')+' 楼')}})
on('inspect',()=>set('log',history.length?'共按了 '+history.length+' 次，收到的楼层为 '+history.join('、')+'。':'还没收到楼层。'));
mount(2,choices('priority',['突出保存','突出删除'])+'<div class="sheet" id="artwork">'+pet()+row(btn('keep','保存作品'),btn('edit','继续编辑','weak'),btn('like','♡ 收藏'),btn('del','删除'))+'</div>'+status('artmsg','试试收藏，或者删除后再撤销。')+btn('undo','撤销删除','mnt'));
el('undo').hidden=true;bind('priority',i=>{el('keep').classList.toggle('hot',!i);el('del').classList.toggle('hot',!!i)});
on('keep',()=>set('artmsg','已保存到画册。'));on('edit',()=>set('artmsg','已回到编辑状态。你还可以继续修改作品。'));
on('like',()=>{let b=el('like'),v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=v?'♥ 已收藏':'♡ 收藏';set('artmsg',v?'已加入收藏。':'已取消收藏。')});
function deleted(v){el('artwork').hidden=v;el('undo').hidden=!v;set('artmsg',v?'画作已移入回收站。':'画作回来了。')}on('del',()=>deleted(true));on('undo',()=>deleted(false));
mount(3,'<div id="order" class="sheet">'+row('<b>杯型</b>',...['中杯','大杯'].map(t=>`<label><input name="cup" type="radio" value="${t}">${t}</label>`))+row('<b>配料</b>',check('pearl','珍珠'),check('jelly','椰果'),check('pudding','布丁'))+row('杯数',btn('minus','−'),'<b id="qty">1</b>',btn('plus','＋'))+'<label><input type="checkbox" role="switch" id="notify">取餐提醒</label>'+field('memo','备注')+'</div>'+status('preview')+btn('submit','检查模拟订单','hot')+status('orderMsg','按题目任务试一试，不会真实下单。'));
let count=1;
function order(){const cup=$('[name=cup]:checked')?.value,extras=$$('#order input[type=checkbox]:checked:not([role])').map(b=>b.parentNode.textContent);set('qty',count);el('minus').disabled=count===1;el('plus').disabled=count===9;set('preview',count+' 杯 · '+(cup||'未选杯型')+' · '+(extras.join('、')||'不加配料')+' · 提醒'+(el('notify').checked?'开':'关')+' · '+(el('memo').value||'无备注'));set('orderMsg','读一读预览，和客人说的一样吗？');return [cup==='中杯',extras.join('')==='珍珠椰果',count===2,el('notify').checked,/分开|分裝|分装|单独|分两/.test(el('memo').value)]}
el('order').oninput=order;on('minus',()=>{count--;order()});on('plus',()=>{count++;order()});order();on('submit',()=>{const miss=order().findIndex(v=>!v);set('orderMsg',miss<0?'点单成功！两杯的要求都满足了。':['选中杯。','只加珍珠和椰果。','需要两杯。','记得打开提醒。','备注里写上“分开装”。'][miss])});
mount(4,'<div id="touch" tabindex="0" role="group" aria-label="猫咪相册，支持双击和左右滑动"></div>'+row(btn('prev','上一张'),btn('zoom','放大'),btn('next','下一张'),btn('more','更多'))+'<label>缩放滑块 <input id="scale" type="range" min="70" max="210" value="110"></label>'+status('touchmsg','试试双击、按住或轻扫，再用滑块微调。'));
let pos=0,start,timer,last=0;function show(n,w=110){pos=(n+3)%3;el('touch').innerHTML=pet(pos,w);el('scale').value=w;set('zoom',w>130?'缩小':'放大');set('touchmsg',['豆包','布丁','薄荷'][pos]+' · 第 '+(pos+1)+' 张 · 宽度 '+w)}
on('prev',()=>show(pos-1));on('next',()=>show(pos+1));on('zoom',()=>show(pos,+el('scale').value>130?110:192));on('more',()=>set('touchmsg','更多操作可以放在这里，例如收藏、分享、查看资料。'));el('scale').oninput=e=>show(pos,+e.target.value);show(0);
let touch=el('touch');touch.onpointerdown=e=>{start=[e.clientX,Date.now()];touch.setPointerCapture(e.pointerId);timer=setTimeout(()=>el('more').click(),550)};touch.onpointercancel=()=>{clearTimeout(timer);start=null};touch.onpointerup=e=>{clearTimeout(timer);if(!start)return;let dx=e.clientX-start[0];if(Math.abs(dx)>35)show(pos-Math.sign(dx));else if(Date.now()-start[1]<550){if(Date.now()-last<370){el('zoom').click();last=0}else{last=Date.now();set('touchmsg','已选中这张照片。再快速点两下试试。')}}start=null};
mount(5,choices('layout',['列表','宫格','资料卡'])+field('search','按名字搜索')+'<div id="pets"></div>'+status('detail','点一只猫，查看资料。')+field('note','拆解笔记 · 我会选哪种排法？为什么？'));
let layout;const names=['薄荷','豆包','布丁'],bio=['喜欢追蝴蝶','爱晒太阳','喜欢纸箱'];
function list(){let p=el('pets');p.className='pets '+['list','grid','info'][layout];p.innerHTML=names.map((n,i)=>n.includes(el('search').value.trim())?`<button data-pet="${i}">${pet((i+2)%3,layout===0?50:87)}${n} ${layout===2?' · '+bio[i]:''}</button>`:'').join('')||'没找到，试试删掉几个字。';$$('button',p).forEach(b=>b.onclick=()=>{let k=+b.dataset.pet;set('detail',names[k]+' · '+(k+1)+' 岁 · '+bio[k])})}
bind('layout',i=>{layout=i;list()});el('search').oninput=list;
const patterns=[
 ['列表','按名字找同学，逐行读最方便。',[[5,5,190,24],[5,38,190,24],[5,71,190,24]]],
 ['宫格','同时看很多张头像，方便比较。',Array.from({length:6},(_,i)=>[5+i%3*65,5+Math.floor(i/3)*48,59,42])],
 ['卡片','把照片、名字、年龄放在一起。',[[5,4,92,92],[103,4,92,92]]],
 ['瀑布流','图片高矮不一样，保留各自比例。',[[5,4,91,32],[5,42,91,54],[103,4,91,56],[103,66,91,30]]],
 ['沉浸式','读故事时专心看一页，收起多余菜单。',[[5,4,190,92]]],
 ['表单','填写宠物资料，逐项告诉你填什么。',[[6,5,42,23],[56,5,137,23],[6,37,42,23],[56,37,137,23],[60,71,80,24]]],
 ['分栏','左边挑分类，右边看对应的商品。',[[5,4,58,92],[69,4,126,92]]],
 ['自由画布','像贴纸一样，想摆哪里就摆哪里。',[[5,47,40,38],[75,8,50,28],[136,55,55,36]]]
];
el('ex5').insertAdjacentHTML('beforeend','<details open><summary>八种排法，点一点看轮廓</summary><div class="sheet">'+choices('pattern',patterns.map(p=>p[0]))+'<div id="patternView" role="status"></div></div></details><details><summary>拆开一个页面，看看每块叫什么</summary><div class="sheet">'+btn('titlePart','宠物屋')+btn('findPart','搜索宠物…','weak')+row(btn('allPart','全部'),btn('minePart','已收藏'))+btn('bodyPart','豆包 · 2 岁 · 爱晒太阳','lem')+row(btn('homePart','首页'),btn('bagPart','背包'),btn('myPart','我的'))+status('partmsg','点一块，看看它有什么用。')+'</div></details>');
bind('pattern',i=>{const [n,t,r]=patterns[i];el('patternView').innerHTML='<svg style="display:block;width:100%;max-width:320px;margin:auto" viewBox="0 0 200 100" role="img" aria-label="'+n+'轮廓">'+r.map(([x,y,w,h],j)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" stroke="var(--ink)" stroke-width="1.5" fill="var(--'+['aqua','lemon','pink','sky'][j%4]+')"/>').join('')+(i===2?'<path d="M16 68H85M16 81H62M114 68H183M114 81H160" stroke="white" stroke-width="6"/>':i===4?'<path d="M92 32L120 50L92 68Z" fill="white"/>':'')+'</svg><b>'+n+'</b> · '+t});
['title','find','all','mine','body','home','bag','my'].forEach((id,i)=>on(id+'Part',()=>set('partmsg',['顶部标题 · 告诉你在哪里。','搜索区 · 输入名字直达目标。','分类标签 · 显示全部宠物。','分类标签 · 只看收藏。','内容区 · 点卡片可以进入详情。','底部导航 · 回到首页。','底部导航 · 进入背包。','底部导航 · 管理自己的资料。'][i])));
mount(6,choices('wifi',['断网','已联网'])+row(btn('silent','A　保存'),btn('loud','B　保存','hot'))+status('send','草稿还在。')+btn('records','查看提交次数')+status('counts','分别点几次 A 和 B。'));
let net,a=0,b=0;bind('wifi',i=>{net=i;el('loud').disabled=false;set('loud','B　保存');set('send',i?'网络已恢复，可以保存。':'当前断网，试试保存。')});on('silent',()=>a++);on('loud',()=>{b++;const online=net;el('loud').disabled=true;set('send','正在保存…');el('wifi').querySelectorAll('button').forEach(x=>x.disabled=true);setTimeout(()=>{el('wifi').querySelectorAll('button').forEach(x=>x.disabled=false);set('send',online?'已保存到画册。':'网络断开，草稿还在。请切换到已联网再试。');set('loud',online?'B　已保存':'B　重试');el('loud').disabled=!!online},calm?100:800)});on('records',()=>set('counts',`A 收到 ${a} 次提交，B 收到 ${b} 次提交。提交不一定成功。`));
work=()=>['我的奶茶店',el('preview').textContent,el('note').value];
}else{
mount(1,choices('person',['上学前只剩 1 分钟','周末整理成长记录'])+choices('first',['首页先放喂食','首页先放记录'])+'<div class="board" id="homeview"></div>'+status('user'));
let person=0,first=0;
function task(){el('homeview').innerHTML=pet()+'<b>豆包 · 饱食度 2 / 5</b>'+btn('mainact',first?'看成长记录':'立即喂食','hot')+btn('otheract',first?'立即喂食':'看成长记录','weak');set('user','选一项操作，看看有没有帮到这位主人。');[0,1].forEach(k=>on(k?'otheract':'mainact',()=>set('user',(first^k)===person?(k?'找到了，但它藏在次要位置。':'第一眼就看到了需要的操作！'):'这次要做的是'+(person?'看成长记录。':'赶快喂食。'))))}
bind('person',i=>{person=i;task()});bind('first',i=>{first=i;task()});
const jobs=['喂食','买小鱼干','找已有的玩具','陪猫玩','买新玩具','找已有的食物'],groups=['照顾','商店','背包'];
mount(2,'<div class="sheet" id="sorting">'+jobs.map((j,i)=>`<label>${j}<select id="job${i}"><option value="">选一个位置</option>${groups.map(x=>'<option>'+x+'</option>').join('')}</select></label>`).join('')+'</div>'+status('sortmsg')+btn('sortcheck','看一看分组','mnt'));
function sort(){let v=jobs.map((_,i)=>el('job'+i).value);set('sortmsg',groups.map(g=>g+'　'+(jobs.filter((_,i)=>v[i]===g).join('、')||'暂时空着')).join('\n'));return v}
el('sorting').onchange=sort;sort();on('sortcheck',()=>{let v=sort(),i=v.findIndex((x,k)=>x!==groups[k%3]);el('sortmsg').textContent+='\n'+(v.includes('')?'还有卡片没放好。':i<0?'每组都有一个清楚的用途！':'请同伴找一找「'+jobs[i]+'」，他会去哪里？试着交换两张卡。')});
mount(3,choices('stock',['有食物','空背包'])+'<div class="board" id="flow"></div>'+status('path')+btn('reset','从头再试'));
let empty=0,qty,stage,trace;
function route(s){stage=s;let title=['豆包饿了','背包里有 '+qty+' 条小鱼干','背包空了','领到了 1 条小鱼干','喂食成功，饱食度 3 / 5','豆包正在打盹'][s];trace.push(['首页','选食物','空背包','领取','喂食成功','回到首页'][s]);el('flow').innerHTML=pet()+'<b>'+title+'</b>'+(s===5?'饱食度 3 / 5 · 还剩 '+qty+' 条小鱼干':btn('advance',['喂食','喂 1 条','免费领 1 条','回背包','回首页'][s],'hot'))+([1,2,3].includes(s)?btn('back','返回首页','weak'):'');set('path',trace.join(' → '));if(s<5)on('advance',()=>{if(s===1)qty--;if(s===2)qty++;route([qty?1:2,4,3,1,5][s])});if(el('back'))on('back',()=>route(0))}
function reset(){qty=empty?0:2;trace=[];route(0)}bind('stock',i=>{empty=i;reset()});on('reset',reset);
mount(4,'<div id="design">'+check('contrast','加强文字对比')+'<br>'+check('spaces','拉开按钮间距')+'<br>'+check('clear','用具体的动作命名')+'</div><div class="board" id="sample"></div>'+status('samplemsg','试着保存这张画。'));
function sample(){let c=el('clear').checked;el('sample').innerHTML=pet(1)+'<b style="color:'+(el('contrast').checked?'var(--ink)':'color-mix(in srgb,var(--ink) 22%,white)')+'">布丁的午后 · 未保存</b><div class="row" style="gap:'+(el('spaces').checked?'24':'2')+'px">'+btn('throw',c?'移到回收站':'确定',c?'weak':'hot')+btn('savepic',c?'保存到画册':'确认','hot')+'</div>';on('throw',()=>set('samplemsg','刚才点到了删除。这是模拟，原画保留。'));on('savepic',()=>set('samplemsg','保存成功！你是怎么认出这个按钮的？'))}el('design').onchange=sample;sample();
mount(5,field('nickname','宠物昵称')+choices('paint',['橘色','黄色','薄荷色'])+choices('copy',['确定','给它喂食','打开背包'])+choices('feedback',['只说成功','说明数量变化'])+'<div class="board" id="prototype"></div>'+btn('restart','重新试用'));
let color=0,copy=1,fb=1;let labels=['确定','给它喂食','打开背包'];el('nickname').value='豆包';el('nickname').maxLength=10;
const name=()=>el('nickname').value.trim()||'小猫';
function proto(s=0){el('prototype').innerHTML='<small>0'+(s+1)+' / 03　'+['首页','背包','结果'][s]+'</small>'+pet(color)+'<h3 id="nicknameView"></h3><p id="message"></p>'+(s===3?btn('again','重新试用','mnt'):btn('progo',[labels[copy],'确认喂 1 条','回到首页'][s],'hot'))+(s===1?btn('cancel','取消','weak'):'');if(s===3)$('#prototype small').textContent='01 / 03　首页';set('nicknameView',name());set('message',['饱食度 2 / 5','小鱼干 × 2',fb?'饱食度 3 / 5，小鱼干还剩 1 条。':'成功！','饱食度 3 / 5 · 小鱼干 × 1'][s]);if(s===3)on('again',()=>proto());else on('progo',()=>proto(s+1));if(s===1)on('cancel',()=>proto())}
bind('paint',i=>{color=i;proto()});bind('copy',i=>{copy=i;proto()},1);bind('feedback',i=>{fb=i;proto()},1);el('nickname').oninput=()=>proto();on('restart',()=>proto());
mount(6,field('saw','同伴先点了哪里？')+field('fix','我改了什么？')+field('retry','再试一次，发生了什么？')+'<div class="check">'+check('c1','我只说任务，没有指路')+check('c2','我记录了实际动作')+check('c3','我改了一处，请同伴再试')+'<span class="stamp disp">测试完成</span></div>');
$('.check').onchange=()=>$('.stamp').classList.toggle('on',$$('.check input:checked').length===3);
work=()=>[name()+'的宠物屋',labels[copy],fb?'饱食度 3 / 5，小鱼干还剩 1 条。':'成功！',pet(color),el('sortmsg').textContent,...['saw','fix','retry'].map(id=>el(id).value)];
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
on('savework',()=>{
let w=work(),v=w.map(esc),h=page===1?`<h2>我的点单页</h2><section>${v[1].split(' · ').map((t,i)=>'<p>'+['杯数','杯型','配料','提醒','备注'][i%5]+'　'+t+'</p>').join('')}<b>确认点单</b></section><h2>我的布局选择</h2><p>${v[2]||'还没有填写拆解笔记。'}</p>`:`<div class="screens">${['首页','背包','结果'].map((t,k)=>'<section><h2>'+t+'</h2>'+w[3]+'<p>'+['饱食度 2 / 5','小鱼干 × 2',v[2]][k]+'</p><b>'+[v[1],'确认喂 1 条','回到首页'][k]+'</b></section>').join('')}</div><h2>我的功能分组</h2><p>${v[4]}</p><h2>测试记录</h2>${['看到的动作','我的修改','复测结果'].map((t,i)=>'<p>'+t+'　'+(v[i+5]||'待填写')+'</p>').join('')}`;
let file='<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+v[0]+'</title><style>body{--pink:#ff3ea5;--orange:#ff7a1a;--lemon:#ffd21f;--aqua:#14d3c0;color:#1d1235;font:18px/1.7 sans-serif;margin:5% auto;padding:20px;max-width:960px;overflow-wrap:anywhere}.screens{display:flex;flex-wrap:wrap;gap:16px}section{flex:1;min-width:170px;border:3px solid;border-radius:24px;padding:20px;text-align:center;background:#f7f5ff}p{white-space:pre-line}b{display:inline-block;padding:8px 20px;background:#ffd21f;border-radius:28px}.pet{display:block;margin:auto}svg{width:100%}</style><body>Lucky Campus · 我的设计作品<h1>'+v[0]+'</h1>'+h+'</body></html>';
if(page===2){
 file=file.replace('</body>',`<style>.screens b{cursor:pointer}.screens .picked{outline:5px solid var(--aqua)}@media print{#playback{display:none}}</style><div id="playback"><strong>试用原型</strong><p id="step" role="status">点首页的按钮开始试用。</p><button id="resetDemo">重新试用</button></div><script>
 const cards=[...document.querySelectorAll('.screens section')],tip=document.getElementById('step');let step=0;
 function draw(){cards.forEach((node,i)=>node.classList.toggle('picked',i===step%3));cards[0].querySelector('p').textContent=step===3?'饱食度 3 / 5 · 小鱼干还剩 1 条':'饱食度 2 / 5';tip.textContent=['先点首页的按钮。','进入了背包，选一条鱼。','喂食成功！回到首页看看。','回到了首页，饱食度增加了。'][step]}
 cards.forEach((node,i)=>{const key=node.querySelector('b');key.tabIndex=0;key.setAttribute('role','button');key.onclick=()=>{if(i===step){step++;draw();cards[step%3].scrollIntoView({block:'nearest'})}else tip.textContent=step===3?'点击重新试用。':'请先点亮框里的按钮。'};key.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();key.click()}}});document.getElementById('resetDemo').onclick=()=>{step=0;draw()};draw();
 </script></body>`);
}
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/html;charset=utf-8'}));a.download=page===1?'我的奶茶店.html':'我的宠物屋.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);set('saved','已生成离线作品页。打开下载的 HTML 文件即可查看或打印。')
});
const questions=page===1?[
['杯型只有大杯和中杯，每杯只能选一种。','单选框','两个杯型不能同时生效。'],['要同时加椰果和珍珠。','复选框','每种配料都可以独立勾选。'],['调整音量，拖到听起来合适就好。','滑块','适合在一段范围里连续调整。'],['把购买数量从两杯改到三杯。','步进器','按一下只增加一杯。'],['选择唯一的取餐地点。','单选框','同一笔订单只能去一处取。'],['勾选今天完成的几项任务。','复选框','可以完成多件事。'],['慢慢调亮屏幕。','滑块','可以连续预览变化。'],['给画册多加一页或少一页。','步进器','页数按整数变化。']
]:[
['找不到已买的食物，该放在哪一组？','信息分类','同类物品放在同一个容易找到的位置。'],['背包空了，接下来该去哪里？','操作流程','要为没有食物的情况设计下一步。'],['喂完猫，饱食度有没有变化？','操作反馈','数值变化告诉用户刚才发生了什么。'],['我想知道同伴第一次会点哪里。','用户测试','给任务，观察真实的点击。'],['商店和背包各有什么功能？','信息分类','购买和查看已有物品可以分开。'],['领完食物要回到哪个页面？','操作流程','连接领取和喂食两步。'],['保存失败，要显示什么说明？','操作反馈','告诉用户原因和补救办法。'],['换了按钮名字，请同伴重新试一次。','用户测试','再观察一次才能知道改动是否有用。']
];
let options=[...new Set(questions.map(q=>q[1]))];
quiz(el('game'),{title:page===1?'点单小能手':'宠物屋体验官',sub:'10 分钟 · 8 张情境卡',ask:page===1?'哪个组件更合适？':'这次主要在考虑什么？',opts:options.map((t,i)=>({k:t,t,c:'var(--'+['lemon','sky','pink','lime'][i]+')'})),badge:['再试一次，留意每张卡的提示','已经能解释不少设计选择了！','你能用设计解决问题了！'],cards:questions.map(([q,a,why])=>({q,a,why}))})
})();
