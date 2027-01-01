(()=>{
 const controls=document.querySelector('#controls'), input=controls.querySelector('input'),  cards=[...document.querySelectorAll('.entry')],more=document.querySelector('#more')
 let limit=12
 function show(){
  let n=0,q=input.value.trim().toLowerCase().split(/\s+/)
  for(const card of cards){
   const match=q.every(word=>card.textContent.toLowerCase().includes(word))
   card.hidden=!match||++n>limit
  }
   controls.querySelector('p').textContent=n?'시공일지 '+n+'건':'일치하는 시공일지가 없습니다.'
  more.hidden=n<=limit
  more.textContent='더 보기 ('+Math.min(n,limit)+' / '+n+')'
 }
 input.oninput=()=>{limit=12;show()}
 more.onclick=()=>{limit+=12;show()}
 show();controls.hidden=false
})()
