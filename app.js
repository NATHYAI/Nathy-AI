const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];
function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===name));
  navItems.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  document.getElementById('sidebar').classList.remove('open');
}
navItems.forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
document.getElementById('menuButton').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
// NATHY AI - teste inicial do chat
console.log("NATHY AI carregada com sucesso!");

