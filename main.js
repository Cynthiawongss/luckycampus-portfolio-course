(()=>{
const all=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s);
const checks=all('.course input'),key='lucky-portfolio-9-v1';let saved=true;
try{let a=JSON.parse(localStorage.getItem(key)||'[]');checks.forEach((c,i)=>c.checked=!!a[i])}catch{saved=false}
const update=()=>{
 const n=checks.filter(c=>c.checked).length,idx=checks.findIndex(c=>!c.checked);
 one('.meter strong').textContent='已完成 '+n+' / 9 课';one('progress').value=n;
 one('.launch').href=idx===-1?'show/lessons/01/index.html#exhibit':all('.course>a')[idx].getAttribute('href');
 one('.launch').textContent=idx===-1?'布置毕业展 →':(n?'继续第 '+(idx+1)+' 课 →':'开始第 1 课 →');
 one('.meter span').textContent=saved?'勾选进度保存在本机浏览器。作品请在课堂页另行下载。':'浏览器未能保存进度，关闭前请下载作品。';
};
checks.forEach(c=>c.onchange=()=>{try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)))}catch{saved=false}update()});update();
function filter(k){all('.filters button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));all('.course').forEach((c,i)=>c.hidden=k!==0&&k!==(i<5?1:i<7?2:3))}
all('.filters button').forEach((b,j)=>b.onclick=()=>filter(j));
const focus=()=>{if(location.hash.startsWith('#lesson')){filter(0);document.getElementById(location.hash.slice(1))?.scrollIntoView()}};
window.addEventListener('hashchange',focus);focus();
})();
