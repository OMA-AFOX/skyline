// Integer coordinates and 60 ticks per second keep every replay identical.
export function tower(seed){
 let state=seed>>>0
 const rand=()=>state=(Math.imul(state,1664525)+1013904223)>>>0
 const s={left:140,width:200,level:0,perfect:0,at:0,over:false}
 function next(){
  s.speed=3+Math.min(7,Math.floor(s.level/6))+rand()%2
  s.reverse=!!(rand()&256)
 }
 next()
 s.position=t=>{
  const extent=480-s.width
  const x=extent-Math.abs(extent-((t-s.at)*s.speed)%(2*extent))
  return s.reverse?extent-x:x
 }
 s.drop=t=>{
  if(s.over||!Number.isSafeInteger(t)||t<s.at+6||t>90000)return false
  const x=s.position(t),delta=x-s.left
  s.at=t
  if(Math.abs(delta)>=s.width){s.over=true;return true}
  s.exact=Math.abs(delta)<=5
  if(s.exact)s.perfect++
  else{s.perfect=0;s.left=Math.max(x,s.left);s.width-=Math.abs(delta)}
  s.level++
  if(s.level===250)s.over=true
  next()
  return true
 }
 return s
}
