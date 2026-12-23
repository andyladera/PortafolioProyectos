const menu=document.querySelector('#menu'),nav=document.querySelector('nav')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
  const current=location.hash||'#inicio'
  for(const a of nav.children)a.classList.toggle('active',a.hash===current)
}
window.addEventListener('hashchange',highlight)
highlight()
const modal=document.querySelector('dialog')
for(const btn of document.querySelectorAll('[data-project]')){
  btn.onclick=()=>{
    for(const panel of modal.querySelectorAll('div')){
      panel.hidden=panel.id!==btn.dataset.project
      const title=panel.querySelector('h2')
      if(panel.hidden)title.removeAttribute('id')
      else title.id='title'
    }
    modal.showModal()
  }
}
modal.onclick=e=>{if(e.target===modal)modal.close()}
