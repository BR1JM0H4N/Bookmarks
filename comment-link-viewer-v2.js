(function(){
if(window.__clv){window.__clv();}
var KEY='clv:'+location.origin+location.pathname;
var S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(x){S={};}
S.visited=S.visited||{};
S.i=S.i||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(x){}}
var urls=[],i=0,tid=0,tipId=0,full=false,saved=null,cur=0,frames=[],showFn=null,labels=[],closeQ=null;
function mk(tag,cls,parent,txt){
var e=document.createElement(tag);
if(cls)e.className=cls;
if(txt!=null)e.textContent=txt;
if(parent)parent.appendChild(e);
return e;
}
var st=document.createElement('style');
st.textContent=[
'.clv{--bg:#171a21;--bar:#222732;--tx:#e8eaf0;--mut:#9aa3b5;--a1:#5b8cff;--a2:#4fd1b5;--ok:#4fd1b5}',
'.clv *{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif}',
'.clv-start{position:fixed;inset:0;margin:auto;width:fit-content;height:fit-content;z-index:2147483647;display:flex;flex-direction:column;gap:10px}',
'.clv-big{padding:15px 34px;font-size:18px;box-shadow:0 8px 24px rgba(0,0,0,.45)}',
'.clv-b{border:0;border-radius:999px;padding:10px 16px;font-size:15px;font-weight:600;color:#fff;cursor:pointer;background:var(--a1)}',
'.clv-g{background:rgba(255,255,255,.1)}',
'.clv-b:hover{filter:brightness(1.12)}',
'.clv-b:disabled{opacity:.4;cursor:default;filter:none}',
'.clv-b:focus-visible{outline:2px solid var(--ok);outline-offset:2px}',
'.clv-ic{width:38px;height:38px;padding:0;font-size:16px;flex:none}',
'.clv-w{position:fixed;z-index:2147483647;background:var(--bg);color:var(--tx);border:1px solid rgba(255,255,255,.1);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden;resize:both;min-width:280px;min-height:240px}',
'.clv-h{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--bar);cursor:move;touch-action:none;user-select:none;flex:none}',
'.clv-n{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:16px;color:var(--tx)}',
'.clv-pill{font-size:12px;font-weight:700;color:#0b2a25;background:var(--ok);border-radius:999px;padding:3px 9px}',
'.clv-p{height:4px;flex:none;background:var(--a1);transform-origin:left;transform:scaleX(0);transition:transform .35s}',
'.clv-f{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);background:#fff}',
'.clv-i{grid-area:1/1;align-self:stretch;justify-self:stretch;min-width:0;min-height:0;border:0;visibility:hidden}',
'.clv-i.on{visibility:visible}',
'.clv-l{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:rgba(23,26,33,.85);backdrop-filter:blur(6px);color:var(--tx);z-index:2}',
'.clv-l.on{display:flex}',
'.clv-s{width:52px;height:52px;border-radius:999px;border:5px solid rgba(255,255,255,.15);border-top-color:var(--a1);animation:clvs .8s linear infinite}',
'.clv-dt span{display:inline-block;width:9px;height:9px;margin:0 4px;border-radius:999px;background:var(--a1);animation:clvb .5s ease-in-out infinite alternate}',
'.clv-dt span:nth-child(2){background:var(--a1);animation-delay:.15s}',
'.clv-dt span:nth-child(3){background:var(--ok);animation-delay:.3s}',
'.clv-t{font-size:14px;min-height:18px;text-align:center;padding:0 14px;color:var(--mut)}',
'.clv-ft{display:flex;gap:8px;padding:10px;background:var(--bar);flex:none}',
'.clv-ft .clv-b{flex:1}',
'.clv-ft .clv-ic{flex:none}',
'.clv-q{position:absolute;inset:0;z-index:3;display:none;flex-direction:column;background:var(--bg);color:var(--tx)}',
'.clv-q.on{display:flex}',
'.clv-qh{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:var(--bar);font-weight:700;font-size:15px;flex:none}',
'.clv-ql{flex:1;min-height:0;overflow-y:auto;padding:6px;display:flex;flex-direction:column}',
'.clv-qi{display:flex;align-items:center;gap:10px;flex:none;border:0;border-radius:10px;padding:10px 12px;margin:0 0 4px;background:transparent;color:var(--tx);font-size:14px;text-align:left;cursor:pointer}',
'.clv-qi:hover{background:rgba(255,255,255,.07)}',
'.clv-qi.cur{background:var(--a1);color:#fff}',
'.clv-qn{flex:none;min-width:30px;color:var(--mut);font-weight:700}',
'.clv-qi.cur .clv-qn{color:#fff}',
'.clv-qt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.clv-qv{flex:none;color:var(--ok);font-weight:700}',
'.clv-qi.cur .clv-qv{color:#fff}',
'@keyframes clvs{to{transform:rotate(360deg)}}',
'@keyframes clvb{from{transform:translateY(0);opacity:.5}to{transform:translateY(-8px);opacity:1}}',
'@media (prefers-reduced-motion:reduce){.clv-s,.clv-dt span{animation-duration:2s}}'
].join('');
document.head.appendChild(st);
var root=mk('div','clv',document.body);
var kh=null;
function destroy(){
clearTimeout(tid);
clearInterval(tipId);
document.removeEventListener('keydown',kh,true);
root.remove();
st.remove();
delete window.__clv;
}
window.__clv=destroy;
kh=function(e){
var t=e.target&&e.target.tagName;
if(t==='INPUT'||t==='TEXTAREA')return;
if(e.key==='Escape'){if(closeQ&&closeQ())return;destroy();return;}
if(!showFn)return;
if(e.key==='ArrowRight'){e.preventDefault();showFn(i+1);}
else if(e.key==='ArrowLeft'){e.preventDefault();showFn(i-1);}
};
document.addEventListener('keydown',kh,true);
function collect(){
var kws=['#comment','mentioned'];
var seen={},out=[];
labels=[];
document.querySelectorAll('a[href]').forEach(function(a){
var h=a.href,hl=h.toLowerCase(),t=(a.textContent||'').toLowerCase();
var ok=kws.some(function(k){return hl.indexOf(k)>-1||t.indexOf(k)>-1;});
if(!ok||seen[h])return;
seen[h]=1;
out.push(h);
var tx=(a.textContent||'').replace(/\s+/g,' ').trim();
labels.push((tx||h.split('/').slice(3).join('/')).slice(0,90));
});
return out;
}
var sb=mk('div','clv-start',root);
function run(fresh){
urls=collect();
if(!urls.length){alert('No relevant links found!');return;}
if(fresh){S.visited={};S.i=0;save();}
sb.remove();
viewer(Math.min(S.i,urls.length-1));
}
if(S.i>0){
mk('button','clv-b clv-big',sb,'▶ Resume at link '+(S.i+1)).onclick=function(){run(false);};
mk('button','clv-b clv-g clv-big',sb,'↺ Start over').onclick=function(){run(true);};
}else{
mk('button','clv-b clv-big',sb,'▶ Start').onclick=function(){run(false);};
}
function viewer(start){
var w=Math.min(innerWidth*0.96,1100),h=Math.min(innerHeight*0.8,900);
var box=mk('div','clv-w',root);
box.style.width=w+'px';
box.style.height=h+'px';
box.style.left=((innerWidth-w)/2)+'px';
box.style.top=((innerHeight-h)/2)+'px';
var hd=mk('div','clv-h',box);
var mx=mk('button','clv-b clv-g clv-ic',hd,'⤢');
var cn=mk('div','clv-n',hd);
var ct=mk('span','',cn);
var vp=mk('span','clv-pill',cn);
var x=mk('button','clv-b clv-g clv-ic',hd,'✕');
mx.title='Fullscreen';
x.title='Close';
var pg=mk('div','clv-p',box);
var fr=mk('div','clv-f',box);
function mkf(){return {el:mk('iframe','clv-i',fr),url:'',ok:false};}
frames=[mkf(),mkf()];
var ld=mk('div','clv-l',fr);
mk('div','clv-s',ld);
var dt=mk('div','clv-dt',ld);
mk('span','',dt);mk('span','',dt);mk('span','',dt);
var tp=mk('div','clv-t',ld);
var ft=mk('div','clv-ft',box);
var pv=mk('button','clv-b clv-g',ft,'◀ Prev');
var qb=mk('button','clv-b clv-g clv-ic',ft,'☰');
var nx=mk('button','clv-b',ft,'Next ▶');
var op=mk('button','clv-b clv-g clv-ic',ft,'↗');
var rs=mk('button','clv-b clv-g clv-ic',ft,'⟲');
qb.title='Show queue';
op.title='Open in new tab';
rs.title='Restart from first link';
var tips=['Fetching the comment…','Scrolling to the good part…','Almost there…','Untangling the web…','Warming up the pixels…'];
function startTips(){
var n=0;
tp.textContent=tips[0];
clearInterval(tipId);
tipId=setInterval(function(){n=n+1<tips.length?n+1:0;tp.textContent=tips[n];},1300);
}
function load(f,u){
var same=f.ok&&f.url.split('#')[0]===u.split('#')[0];
f.url=u;
f.ok=same;
f.el.src=u;
}
function prefetch(){
var nu=urls[i+1];
if(!nu)return;
var b=frames[1-cur];
if(b.url!==nu)load(b,nu);
}
function done(){
clearTimeout(tid);
clearInterval(tipId);
ld.classList.remove('on');
prefetch();
}
frames.forEach(function(f,idx){
f.el.onload=function(){
if(!f.url)return;
f.ok=true;
if(idx===cur)done();
};
});
function show(n){
if(n<0||n>=urls.length)return;
i=n;
S.i=n;
S.visited[urls[n]]=1;
save();
var u=urls[n];
ct.textContent=(n+1)+' / '+urls.length;
vp.textContent='✓ '+Object.keys(S.visited).length;
pg.style.transform='scaleX('+((n+1)/urls.length)+')';
pv.disabled=n===0;
nx.disabled=n===urls.length-1;
clearTimeout(tid);
var other=1-cur;
if(frames[other].url===u){cur=other;}
else if(frames[cur].url!==u){load(frames[cur],u);}
frames.forEach(function(f,idx){f.el.classList.toggle('on',idx===cur);});
if(frames[cur].ok){done();}
else{
ld.classList.add('on');
startTips();
tid=setTimeout(done,6000);
}
}
showFn=show;
var qp=mk('div','clv-q',fr);
var qh=mk('div','clv-qh',qp);
var qt=mk('span','',qh);
var qx=mk('button','clv-b clv-g clv-ic',qh,'✕');
var ql=mk('div','clv-ql',qp);
function openQ(){
qt.textContent='Queue · '+urls.length+' links';
ql.textContent='';
var curEl=null;
urls.forEach(function(u,n){
var it=mk('button','clv-qi'+(n===i?' cur':''),ql);
mk('span','clv-qn',it,String(n+1));
mk('span','clv-qt',it,labels[n]||u);
if(S.visited[u])mk('span','clv-qv',it,'✓');
it.onclick=function(){qp.classList.remove('on');show(n);};
if(n===i)curEl=it;
});
qp.classList.add('on');
if(curEl)curEl.scrollIntoView({block:'center'});
}
closeQ=function(){
if(!qp.classList.contains('on'))return false;
qp.classList.remove('on');
return true;
};
qb.onclick=function(){if(!closeQ())openQ();};
qx.onclick=closeQ;
pv.onclick=function(){show(i-1);};
nx.onclick=function(){show(i+1);};
op.onclick=function(){window.open(urls[i],'_blank');};
rs.onclick=function(){S.visited={};save();show(0);};
x.onclick=destroy;
mx.onclick=function(){
if(!full){
saved=[box.style.left,box.style.top,box.style.width,box.style.height,box.style.borderRadius];
box.style.left='0px';
box.style.top='0px';
box.style.width='100vw';
box.style.height='100vh';
box.style.borderRadius='0px';
}else{
box.style.left=saved[0];
box.style.top=saved[1];
box.style.width=saved[2];
box.style.height=saved[3];
box.style.borderRadius=saved[4];
}
full=!full;
};
hd.onpointerdown=function(e){
if(e.target.tagName==='BUTTON'||full)return;
var r=box.getBoundingClientRect();
var dx=e.clientX-r.left,dy=e.clientY-r.top;
hd.setPointerCapture(e.pointerId);
hd.onpointermove=function(m){
box.style.left=Math.max(0,m.clientX-dx)+'px';
box.style.top=Math.max(0,m.clientY-dy)+'px';
};
hd.onpointerup=function(){hd.onpointermove=null;};
};
show(start);
}
})();
