(function(){
var items=[].slice.call(document.querySelectorAll('.faq-directory__item'));
function set(i,open){var t=i.querySelector('.faq-directory__trigger'),p=i.querySelector('.faq-directory__panel');t.setAttribute('aria-expanded',open);p.hidden=!open;if(!open)[].forEach.call(p.querySelectorAll('video'),function(v){v.pause()})}
items.forEach(function(i){i.querySelector('.faq-directory__trigger').addEventListener('click',function(){set(i,this.getAttribute('aria-expanded')!=='true')})});
/* category filter */
var box=document.querySelector('.faq-directory__filters'),cats=['All'],cur='All';
items.forEach(function(i){var c=i.dataset.cat;if(cats.indexOf(c)<0)cats.push(c)});
cats.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='faq-chip';b.textContent=c;b.setAttribute('aria-pressed',c==='All');
b.onclick=function(){cur=c;[].forEach.call(box.children,function(x){x.setAttribute('aria-pressed',x===b)});items.forEach(function(i){i.hidden=!(c==='All'||i.dataset.cat===c)})};box.appendChild(b)});
/* deep link: faq.html#faq-item-4 */
var h=location.hash.match(/^#faq-item-\d+$/);var tgt=h&&document.querySelector(h[0]);if(tgt)set(tgt,true);
/* review layer toggle (prototype only) */
var bt=document.getElementById('rv-toggle');if(bt)bt.onclick=function(){var c=document.body.classList.toggle('clean');bt.textContent=c?'Show review notes':'Hide review notes (client view)'};
})();
