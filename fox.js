// The foxes of Skyline. They only decorate: the rules are in rules.js.
const FUR='#f4792b',DARK='#c9531a',CREAM='#ffeeda',INK='#2a1523',HAT='#ffd23f'
export function foxes(g){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const poly=(a,c)=>{g.fillStyle=c;g.beginPath();a.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 /** A face about 20 wide, centred on 0,0. mood: calm, happy or shocked */
 function face(x,y,s,mood='calm',look=0,hat=false,blink=false){
  g.save();g.translate(x,y);g.scale(s,s)
  poly([[-10,-3],[-9,-15],[-1,-7]],FUR);poly([[10,-3],[9,-15],[1,-7]],FUR)
  poly([[-8.4,-6],[-8,-12],[-3.6,-7.5]],INK);poly([[8.4,-6],[8,-12],[3.6,-7.5]],INK)
  poly([[-10.5,-3],[-5,-8],[5,-8],[10.5,-3],[7,4],[1.5,9.5],[-1.500,9.5],[-7,4]],FUR)
  poly([[-10.5,-3],[-5.500,-.5],[-1.6,4],[-1.500,9.5],[-7,4]],CREAM);poly([[10.5,-3],[5.500,-.5],[1.6,4],[1.500,9.5],[7,4]],CREAM)
  dot(0,8.4,1.9,INK)
  g.strokeStyle=INK;g.lineWidth=1.5;g.lineCap='round'
  for(const k of [-1,1]){
   if(mood==='happy'||blink){g.beginPath();g.arc(k*4.3+look,mood==='happy'?1:-1,1.9,mood==='happy'?Math.PI:0,mood==='happy'?0:Math.PI);g.stroke()}
   else{if(mood==='shocked')dot(k*4.3,-.5,3,'#fff');dot(k*4.3+look,-.5,mood==='shocked'?1.3:1.7,INK)}
  }
  if(hat){poly([[-9.500,-6.500],[-8,-12],[-3,-15],[3,-15],[8,-12],[9.500,-6.500]],HAT);rect(-11.5,-7.4,23,2.4,'#e8a91c');rect(-1.6,-15.6,3.2,8.6,'#fff0a8')}
  g.restore()
 }
 return{
  face,
  /** Somebody who has moved in. t is in seconds */
  tenant(x,y,k,t){
   rect(x-7,y-1,14,14,'#fff2bc');rect(x-7,y-1,14,3,['#7fd1c7','#ff9fb2','#a8b8ff'][k%3])
   g.save();g.beginPath();g.rect(x-7,y-1,14,14);g.clip()
   const up=Math.min(1,Math.max(0,Math.sin(t*.7+k*2.4)*3+1.9))
   face(x,y+9+(1-up)*13,.55,'calm',Math.sin(t*.9+k)*1.6,false,(t*.6+k*.37)%1>.95);g.restore()
   rect(x-8,y+12.5,16,2,'#ffffffb0')
  },
  /** The crane: a beam across the top, and a cab that carries the floor along it */
  crane(x,y,w,mood,t,look){
   const top=36,mid=x+w/2
   for(let i=-1;i<21;i++){g.strokeStyle='#ffb63d';g.lineWidth=1.6;g.beginPath();g.moveTo(i*24,top);g.lineTo(i*24+12,top-9);g.lineTo(i*24+24,top);g.stroke()}
   rect(0,top-1,480,3.4,'#ffc954');rect(0,top-11,480,2.6,'#ffc954');rect(0,top+2.4,480,1.2,'#8f4a2a80')
   rect(mid-19,top-4,38,7,'#7a3b52');for(const k of [-13,13])dot(mid+k,top-3,3.6,'#2c1a3a')
   g.strokeStyle='#2b1b40';g.lineWidth=1.3;for(const k of [.2,.8]){g.beginPath();g.moveTo(mid+(k<.5?-15:15),top+34);g.lineTo(x+w*k,y);g.stroke()}
   poly([[mid-22,top+3],[mid+22,top+3],[mid+19,top+36],[mid-19,top+36]],'#e2483d');poly([[mid-18,top+7],[mid+18,top+7],[mid+16,top+27],[mid-16,top+27]],'#bfe9ff')
   g.save();g.beginPath();g.moveTo(mid-18,top+7);g.lineTo(mid+18,top+7);g.lineTo(mid+16,top+27);g.lineTo(mid-16,top+27);g.clip()
   const hop=mood==='happy'?Math.abs(Math.sin(t*13))*3:0
   poly([[mid-9,top+30],[mid-7,top+22],[mid+7,top+22],[mid+9,top+30]],DARK);face(mid,top+20-hop,.86,mood,look,true,(t*.31)%1>.965)
   g.restore();poly([[mid+8,top+7],[mid+13,top+7],[mid+3,top+27],[mid-1,top+27]],'#ffffff3a');rect(mid-19.5,top+28,39,3,'#b32f33')
   rect(mid-3,top+31.5,6,2.6,HAT)
  },
  /** Bailing out of a sliced-off piece, under an umbrella */
  jumper(x,y,t,k,way){
   g.save();g.translate(x+way*t*22+Math.sin(t*2.3+k)*11,y+t*46);g.rotate(Math.sin(t*2.3+k+1.2)*.16)
   for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff3e0':['#ff5d73','#49c5b6','#ffd23f'][k%3];g.beginPath();g.moveTo(0,-20);g.arc(0,-20,17,Math.PI+i*Math.PI/4,Math.PI+(i+1)*Math.PI/4);g.fill()}
   g.strokeStyle='#3a2038';g.lineWidth=1.4;g.beginPath();g.moveTo(0,-20);g.lineTo(0,0);g.stroke()
   g.save();g.translate(-3,13);g.rotate(.7+Math.sin(t*7)*.3);poly([[0,-3],[-15,-5],[-19,0],[-13,4],[0,3]],FUR);poly([[-13,-4.7],[-19,0],[-13,4]],CREAM);g.restore()
   poly([[-5,4],[5,4],[6,17],[-6,17]],FUR);poly([[-3,6],[3,6],[2.500,15],[-2.500,15]],CREAM);rect(-5.500,16,4,4,INK);rect(1.500,16,4,4,INK)
   face(0,-1,.72,'happy');g.restore()
  },
  /** Standing on the roof at the end, with a flag */
  roof(x,y,t,proud){
   g.save();g.translate(x,y);g.strokeStyle='#fff3e0';g.lineWidth=1.8;g.beginPath();g.moveTo(13,0);g.lineTo(13,-47);g.stroke()
   g.fillStyle='#ff5d73';g.beginPath();g.moveTo(13,-47);for(let i=0;i<=8;i++)g.lineTo(13+i*3.4,-47+Math.sin(t*5-i*.7)*i*.32);for(let i=8;i>=0;i--)g.lineTo(13+i*3.4,-33+Math.sin(t*5-i*.7)*i*.32);g.fill()
   g.save();g.translate(-5,-8);g.rotate(.5+Math.sin(t*3)*.2);poly([[0,-3],[-14,-7],[-20,-3],[-14,3],[0,3]],FUR);poly([[-14,-7],[-20,-3],[-14,3]],CREAM);g.restore()
   poly([[-6,-19],[6,-19],[7.500,0],[-7.500,0]],FUR);poly([[-3.500,-17],[3.500,-17],[3,-3],[-3,-3]],CREAM);rect(-7,-3,5,3,INK);rect(2,-3,5,3,INK)
   poly([[4,-17],[13,-22],[14,-19],[6,-12]],FUR);face(0,-27-(proud?Math.abs(Math.sin(t*6))*2:0),.95,proud?'happy':'calm',0,true,(t*.4)%1>.95);g.restore()
  },
  /** A neon sign on the city behind */
  sign(x,y){rect(x-1,y+14,2,12,'#302548');rect(x-16,y-17,32,32,'#24183a');g.save();g.shadowColor='#ff9a4d';g.shadowBlur=9;g.strokeStyle='#ffab66';g.lineWidth=2;g.lineJoin='round';g.beginPath();[[-10,-3],[-9,-12],[-3,-7],[3,-7],[9,-12],[10,-3],[6,5],[0,11],[-6,5],[-10,-3]].forEach(([a,b])=>g.lineTo(x+a,y+b));g.stroke();g.beginPath();g.moveTo(x-10,y-3);g.lineTo(x-1.500,y+3);g.lineTo(x,y+11);g.lineTo(x+1.500,y+3);g.lineTo(x+10,y-3);g.stroke();g.restore()},
 }
}
