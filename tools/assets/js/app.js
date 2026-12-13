const $=s=>document.querySelector(s);let cat='All',q='';
const ico=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const card=t=>`<article class="card"><div class="row">${ico(t.icon)}<span class="tag">${t.cat}</span></div><h3>${t.name}</h3><p>${t.desc}</p><div class="row"><a class="btn" href="tools/${t.slug}/">Open Tool</a><button class="btn ghost" data-dl="${t.slug}">Download HTML</button></div></article>`;
function render(){const s=q.toLowerCase().trim();const r=TOOLS.filter(t=>(cat==='All'||t.cat===cat)&&(!s||[t.name,t.desc,t.cat,t.kw].join(' ').toLowerCase().includes(s)));
$('#grid').innerHTML=r.map(card).join('');$('#empty').hidden=r.length>0;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.c===cat))}
const used=CATS.filter(c=>TOOLS.some(t=>t.cat===c));
$('#chips').innerHTML=['All',...used].map(c=>`<button class="chip" data-c="${c}">${c==='All'?'All Tools':c}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.c;render()}};
$('#q').oninput=e=>{q=e.target.value;render()};
$('#count').textContent=TOOLS.length+(TOOLS.length===1?' tool':' tools');
$('#fgrid').innerHTML=TOOLS.filter(t=>t.featured).map(card).join('');render();
document.addEventListener('click',async e=>{const b=e.target.closest('[data-dl]');if(!b)return;const s=b.dataset.dl,n=$('#note');n.textContent='';
try{const r=await fetch('tools/'+s+'/index.html');if(!r.ok)throw 0;const u=URL.createObjectURL(new Blob([await r.text()],{type:'text/html'}));const a=document.createElement('a');a.href=u;a.download='abang-tools-'+s+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
catch(x){n.textContent='Download failed. Open the site over http(s) rather than from a local file, then try again.'}});
