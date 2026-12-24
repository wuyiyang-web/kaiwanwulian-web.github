(()=>{
const $=s=>document.querySelector(s);
const menu=$('.menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}};
const modal=$('dialog');
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img');$('dialog img').src=img.src;$('dialog img').alt=img.alt;modal.showModal();
});
modal.onclick=e=>{if(e.target!==$('dialog img'))modal.close()};
const f=$('form');
if(!f)return;
const box=$('.result'),out=$('.result textarea'),status=$('[role="status"]');
f.oninput=()=>{box.hidden=true;f.elements.need.setCustomValidity('')};
f.onsubmit=e=>{
 e.preventDefault();
 const info=new FormData(f);
 if(!info.get('need').trim()){f.elements.need.setCustomValidity('请填写具体需求');f.reportValidity();return}
 out.value=['凯万物联 · 业务咨询单','','关注方向　'+info.get('topic'),'船队与航线　'+(info.get('sizeRoute').trim()||'待沟通'),'业务需求　'+info.get('need').trim()].join('\n');
 box.hidden=false;status.textContent='已在本机生成，请自行发送给业务对接人。';box.scrollIntoView({block:'nearest'});
};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(out.value);status.textContent='已复制，可粘贴到微信或邮件中。'}
 catch{out.focus();out.select();status.textContent='已选中全文，请使用系统复制功能。'}
};
$('#download').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',out.value],{type:'text/plain;charset=utf-8'}));link.download='凯万物联-业务咨询单.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
};
})();

// Links stay usable without JavaScript. Enhance each group into an accessible tab list.
document.querySelectorAll('[data-switch]').forEach(group=>{
  const bar=group.querySelector('.switch');
  const tabs=Array.from(bar.querySelectorAll('a'));
  const panels=tabs.map(tab=>document.getElementById(tab.hash.slice(1)));
  bar.setAttribute('role','tablist');
  bar.setAttribute('aria-label',group.closest('section').classList.contains('services')?'服务对象':'产品能力');
  function show(i){
    tabs.forEach((t,j)=>{
      t.setAttribute('aria-selected',String(i===j));
      t.tabIndex=i===j ? 0 : -1;
      panels[j].hidden=i!==j;
    })
  }
  tabs.forEach((tab,i)=>{
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',panels[i].id);
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i)});
    tab.addEventListener('keydown',e=>{
      const n=tabs.length;
      const idx={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1,' ':i}[e.key];
      if(idx===undefined)return;
      e.preventDefault();show(idx);tabs[idx].focus()
    })
  });
  const selectHash=()=>show(Math.max(0,tabs.findIndex(t=>t.hash===location.hash)));
  selectHash();
  window.addEventListener('hashchange',selectHash);
});
