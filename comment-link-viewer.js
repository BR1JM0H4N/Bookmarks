(function(){
if(window.__clv){window.__clv();}
var KEY='clv:'+location.origin+location.pathname;
var S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(x){S={};}
S.visited=S.visited||{};
S.kw=S.kw||'#comment, mentioned';
S.user=S.user||'';
S.dark=S.dark!==false;
S.i=S.i||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(x){}}
var urls=[],i=0,tid=0,tipId=0,lastBase='',full=false,saved=null,kh=null;
function mk(tag,cls,parent,txt){
var e=document.createElement(tag);
if(cls)e.className=cls;
if(txt!=null)e.textContent=txt;
if(parent)parent.appendChild(e);
return e;
}
var st=document.createElement('style');
st.textContent=[
'.clv{--bg:#ffffff;--bar:#eef1f5;--tx:#1a1d21;--ac:#2f6df6;--bd:#cfd6df}',
'.clv-d{--bg:#14161a;--bar:#1e2229;--tx:#e8eaed;--ac:#5b8cff;--bd:#2f3640}',
'.clv *{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif}',
'.clv-m{position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}',
'.clv-c{background:var(--bg);color:var(--tx);border-radius:14px;padding:20px;width:min(92vw,380px);box-shadow:0 10px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:10px}',
'.clv-c h3{margin:0 0 4px;font-size:18px;color:var(--tx)}',
'.clv-c label{font-size:12px;opacity:.7;color:var(--tx)}',
'.clv-c input{padding:10px;border-radius:8px;border:1px solid var(--bd);background:var(--bar);color:var(--tx);font-size:16px}',
'.clv-b{border:0;border-radius:8px;padding:10px 14px;font-size:15px;font-weight:600;cursor:pointer;background:var(--ac);color:#fff}',
'.clv-g{background:var(--bar);color:var(--tx)}',
'.clv-b:disabled{opacity:.35;cursor:default}',
'.clv-b:focus-visible,.clv-c input:focus-visible{outline:2px solid var(--ac);outline-offset:2px}',
'.clv-w{position:fixed;z-index:2147483647;background:var(--bg);color:var(--tx);border:1px solid var(--bd);border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden;resize:both;min-width:280px;min-height:240px}',
'.clv-h{display:flex;align-items:center;gap:6px;padding:8px;background:var(--bar);cursor:move;touch-action:none;user-select:none}',
'.clv-n{flex:1;font-weight:700;font-size:15px;text-align:center;color:var(--tx)}',
'.clv-p{height:3px;flex:none;background:var(--ac);transform-origin:left;transform:scaleX(0);transition:transform .3s}',
'.clv-f{position:relative;flex:1;min-height:0;display:flex;background:#fff}',
'.clv-f iframe{flex:1;min-width:0;border:0}',
'.clv-l{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(10,12,16,.84);color:#fff;z-index:2}',
'.clv-l.on{display:flex}',
'.clv-s{width:46px;height:46px;border-radius:999px;border:5px solid rgba(255,255,255,.2);border-top-color:var(--ac);animation:clvs .8s linear infinite}',
'.clv-dt span{display:inline-block;width:8px;height:8px;margin:0 3px;border-radius:999px;background:#fff;animation:clvb .5s ease-in-out infinite alternate}',
'.clv-dt span:nth-child(2){animation-delay:.15s}',
'.clv-dt span:nth-child(3){animation-delay:.3s}',
'.clv-t{font-size:14px;min-height:18px;text-align:center;padding:0 12px}',
'.clv-ft{display:flex;gap:6px;padding:8px;background:var(--bar);flex-wrap:wrap;justify-content:center;flex:none}',
'@keyframes clvs{to{transform:rotate(360deg)}}',
'@keyframes clvb{from{transform:translateY(0);opacity:.4}to{transform:translateY(-8px);opacity:1}}',
'@media (prefers-reduced-motion:reduce){.clv-s,.clv-dt span{animation-duration:2s}}'
].join('');
document.head.appendChild(st);
var root=mk('div','clv'+(S.dark?' clv-d':''),document.body);
function destroy(){
clearTimeout(tid);
clearInterval(tipId);
if(kh)document.removeEventListener('keydown',kh,true);
root.remove();
st.remove();
delete window.__clv;
}
window.__clv=destroy;
function collect(){
var kws=S.kw.split(',').map(function(s){return s.trim().toLowerCase();}).filter(Boolean);
var u=S.user.trim().toLowerCase();
var seen={},out=[];
document.querySelectorAll('a[href]').forEach(function(a){
var h=a.href,hl=h.toLowerCase(),t=(a.textContent||'').toLowerCase();
var ok=kws.some(function(k){return hl.indexOf(k)>-1||t.indexOf(k)>-1;});
if(!ok||seen[h])return;
if(u){
var el=a,hit=false;
for(var d=0;d<6&&el;d++){
el=el.parentElement;
if(el&&el.textContent.length<3000&&el.textContent.toLowerCase().indexOf(u)>-1){hit=true;break;}
}
if(!hit)return;
}
seen[h]=1;
out.push(h);
});
return out;
}
function setup(){
var m=mk('div','clv-m',root),c=mk('div','clv-c',m);
mk('h3','',c,'Comment link viewer');
mk('label','',c,'Keywords (comma separated, matched in link or text)');
var k=mk('input','',c);
k.value=S.kw;
mk('label','',c,'Only from user (optional)');
var u=mk('input','',c);
u.value=S.user;
u.placeholder='username';
var info=mk('div','',c);
info.style.fontSize='12px';
info.style.opacity='.7';
var vc=Object.keys(S.visited).length;
info.textContent=vc?('Saved: '+vc+' visited, resume at link '+(S.i+1)):'No saved progress yet';
var b1=mk('button','clv-b',c,vc?'Resume':'Start');
var b2=vc?mk('button','clv-b clv-g',c,'Start over'):null;
var b3=mk('button','clv-b clv-g',c,'Cancel');
function run(fresh){
S.kw=k.value;
S.user=u.value;
if(fresh){S.visited={};S.i=0;}
save();
urls=collect();
if(!urls.length){alert('No matching links found. Try different keywords or clear the user filter.');return;}
m.remove();
viewer(Math.min(S.i,urls.length-1));
}
b1.onclick=function(){run(false);};
if(b2)b2.onclick=function(){run(true);};
b3.onclick=destroy;
}
function viewer(start){
var w=Math.min(innerWidth*0.96,1100),h=Math.min(innerHeight*0.8,900);
var box=mk('div','clv-w',root);
box.style.width=w+'px';
box.style.height=h+'px';
box.style.left=((innerWidth-w)/2)+'px';
box.style.top=((innerHeight-h)/2)+'px';
var hd=mk('div','clv-h',box);
var mx=mk('button','clv-b clv-g',hd,'⤢');
var cn=mk('div','clv-n',hd);
var x=mk('button','clv-b clv-g',hd,'✖');
var pg=mk('div','clv-p',box);
var fr=mk('div','clv-f',box);
var ifr=mk('iframe','',fr);
var ld=mk('div','clv-l',fr);
mk('div','clv-s',ld);
var dt=mk('div','clv-dt',ld);
mk('span','',dt);mk('span','',dt);mk('span','',dt);
var tp=mk('div','clv-t',ld);
var ft=mk('div','clv-ft',box);
var pv=mk('button','clv-b',ft,'◀ Prev');
var nx=mk('button','clv-b',ft,'Next ▶');
var op=mk('button','clv-b clv-g',ft,'↗ Open');
var th=mk('button','clv-b clv-g',ft,S.dark?'☀':'☾');
var tips=['Fetching the comment…','Scrolling to the good part…','Almost there…','Untangling the web…','Warming up the pixels…'];
function startTips(){
var n=0;
tp.textContent=tips[0];
clearInterval(tipId);
tipId=setInterval(function(){n=n+1<tips.length?n+1:0;tp.textContent=tips[n];},1300);
}
function done(){
clearTimeout(tid);
clearInterval(tipId);
ld.classList.remove('on');
}
function show(n){
if(n<0||n>=urls.length)return;
i=n;
S.i=n;
S.visited[urls[n]]=1;
save();
var u=urls[n],base=u.split('#')[0];
cn.textContent=(n+1)+' / '+urls.length+' · ✓'+Object.keys(S.visited).length;
pg.style.transform='scaleX('+((n+1)/urls.length)+')';
pv.disabled=n===0;
nx.disabled=n===urls.length-1;
ld.classList.add('on');
startTips();
clearTimeout(tid);
var same=base===lastBase;
lastBase=base;
ifr.src=u;
tid=setTimeout(done,same?500:6000);
}
ifr.onload=done;
pv.onclick=function(){show(i-1);};
nx.onclick=function(){show(i+1);};
op.onclick=function(){window.open(urls[i],'_blank');};
th.onclick=function(){
S.dark=!S.dark;
root.classList.toggle('clv-d',S.dark);
th.textContent=S.dark?'☀':'☾';
save();
};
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
kh=function(e){
var t=e.target&&e.target.tagName;
if(t==='INPUT'||t==='TEXTAREA')return;
if(e.key==='ArrowRight'){e.preventDefault();show(i+1);}
else if(e.key==='ArrowLeft'){e.preventDefault();show(i-1);}
else if(e.key==='Escape'){destroy();}
};
document.addEventListener('keydown',kh,true);
show(start);
}
setup();
})();
