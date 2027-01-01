(()=>{
 const controls=document.querySelector('#controls'), input=controls.querySelector('input'), buttons=[...controls.querySelectorAll('button')], cards=[...document.querySelectorAll('.entry')],more=document.querySelector('#more')
 let category='all',limit=12
 function show(){
  let n=0,q=input.value.trim().toLowerCase().split(/\s+/)
  for(const card of cards){
   const match=(category==='all'||card.dataset.cat.includes(category))&&q.every(word=>card.textContent.toLowerCase().includes(word))
   card.hidden=!match||++n>limit
  }
  for(const btn of buttons)btn.setAttribute('aria-pressed',String(btn.dataset.filter===category))
  controls.querySelector('p').textContent=n?'시공일지 '+n+'건':'일치하는 시공일지가 없습니다.'
  more.hidden=n<=limit
  more.textContent='더 보기 ('+Math.min(n,limit)+' / '+n+')'
 }
 for(const btn of buttons)btn.onclick=()=>{category=btn.dataset.filter;limit=12;show()}
 input.oninput=()=>{limit=12;show()}
 more.onclick=()=>{limit+=12;show()}
 show();controls.hidden=false
})()
