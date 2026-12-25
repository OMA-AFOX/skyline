import {tower} from './rules.js'
import {foxes} from './fox.js'
import {pausing} from './pause.js'
import {arcade} from './scores.js'
import * as sound from './sound.js'
const board=arcade('skyline'),$=id=>document.getElementById(id),canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),button=$('play')
g.scale(2,2)
const fox=foxes(g)
let best=0
try{best=Number(localStorage.skylineBest)||0}catch{}
$('best').textContent='Best '+best
let sim=tower(123),mode='intro',epoch=performance.now(),moves=[],floors=[],fragment,pan=0,flash=0,shock=0
let stopped=0
const now=()=>stopped||performance.now() // the time, which stands still while the game is paused
function clock(){return Math.floor((now()-epoch)*.06)}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function poly(a,col){g.fillStyle=col;g.beginPath();a.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
function floor(x,y,w,k,active=false,lived=false){
 const hue=active?40:(345+k*10)%360
 const color=(l)=>'hsl('+hue+' 77% '+l+'%)'
 rect(x,y,w,23,color(active?65:51));rect(x,y+19,w,4,'#110f3038')
 poly([[x,y],[x+11,y-8],[x+w+11,y-8],[x+w,y]],color(active?86:75))
 poly([[x+w,y],[x+w+11,y-8],[x+w+11,y+14],[x+w,y+23]],color(35))
 const spots=Math.floor((w-9)/14),home=lived&&spots>0&&k%3!==1?(k*5+2)%spots:-1
 for(let j=5;j<w-9;j+=14)rect(x+j,y+5,8,10,(j+3*k)%5?'#352744bb':'#fff2bc')
 if(home>=0)fox.tenant(x+9+home*14,y+4,k,now()/1000)
}
const sky=document.createElement('canvas');sky.width=960;sky.height=840
function sunset(){
 let grad=g.createLinearGradient(0,0,0,420)
 for(let [y,c] of [[0,'#312557'],[.35,'#a65485'],[.66,'#f99377'],[1,'#ffd279']])grad.addColorStop(y,c)
 rect(0,0,480,420,grad)
 for(let i=0;i<64;i++)circle(i*179%480,i*i*71%126,i%3*.35+.28,'#ffffff90')
 circle(363,163,54,'#ffe091')
 for(let i=0;i<12;i++)rect((i*167)%460,105+i*14,30+i*5,2,'#fff1cf4d')
 for(let layer=0;layer<3;layer++){
  let c=['#ad5374','#693a67','#302548'][layer]
  for(let i=0;i<21;i++){
   let x=i*25-7,y=220+layer*58+Math.sin(i*9+layer*6)*45
   rect(x,y,27,420-y,c);rect(x+4,y-6,15,8,c);if(i%4===0)rect(x+12,y-29,1,30,c)
   for(let j=0;j<3;j++)for(let k=0;k<18;k++)if((i+j*2+k*3)%7<2)rect(x+4+j*7,y+6+k*10,3,4,'#ffe3a977')
  }
 }
 fox.sign(97,176)
 sky.getContext('2d').drawImage(canvas,0,0)
}
sunset()
function draw(){
 requestAnimationFrame(draw)
 const tick=clock()
 g.drawImage(sky,0,0,480,420)
 const demo=mode==='intro'
 const stack=demo?[[140,200],[150,190],[150,171],[166,155],[166,148],[173,141],[180,134],[180,128],[189,119]]:floors
 pan+=((demo?0:Math.max(0,stack.length-9)*23)-pan)*.24
 const y=396+pan-stack.length*23
 for(let i=Math.max(0,stack.length-14);i<stack.length;i++)floor(stack[i][0],396+pan-i*23,stack[i][1],i,false,true)
 if(mode!=='end'){
  let x=demo?179+Math.sin(tick/29)*100:sim.position(tick),w=demo?119:sim.width
  const aim=stack[stack.length-1],off=(x+w/2)-(aim[0]+aim[1]/2)
  fox.crane(x,y-41,w,now()<flash?'happy':now()<shock?'shocked':'calm',now()/1000,Math.max(-1.6,Math.min(1.6,-off/45)))
  floor(x,y-36,w,stack.length,true)
  if(!demo){rect(sim.left,y-23,sim.width,1,'#fff9')}
 }
 if(fragment){
  const age=(now()-fragment.when)/1000
  if(fragment.w>9)fox.jumper(fragment.x+fragment.w/2,fragment.y-14,age,stack.length,fragment.dir)
  if(age>5)fragment=null
  else if(age<.8){g.save();g.translate(fragment.x,fragment.y+640*age*age);g.rotate(age*fragment.dir*1.9);floor(0,0,fragment.w,stack.length);g.restore()}
 }
 if(now()<flash){g.fillStyle='#fff';g.font='bold 17px system-ui';g.textAlign='center';g.fillText('Perfect × '+sim.perfect,240,104)}
 if(mode==='end'){const last=stack[stack.length-1];rect(0,0,480,420,'#15133266');fox.roof(last[0]+Math.max(10,last[1]/2),y+15,now()/1000,true);g.fillStyle='#fff';g.font='bold 35px system-ui';g.textAlign='center';g.fillText(sim.level===250?'Sky reached!':heightLabel(),240,110);g.font='16px system-ui';g.fillText('Tap to build again',240,140)}
 if(mode==='play'&&tick>90000)finish(false)
}
function heightLabel(){return sim.level+(sim.level===1?' floor':' floors')}
function finish(rank=true){
 mode='end';button.textContent='Play again'
 if(sim.level>best){best=sim.level;try{localStorage.skylineBest=best}catch{}}
 $('best').textContent='Best '+best
 $('msg').textContent=rank?'Your tower reached '+heightLabel()+'.':'Time limit reached. This run is unranked.'
 if(rank)board.end(sim.level,moves);else board.show()
}
async function tap(){
 sound.wake()
 if(mode==='loading'||pause.on)return
 if(mode!=='play'){
  mode='loading';button.disabled=true;button.textContent='Starting…'
  sim=tower(await board.begin());moves=[];floors=[[140,200]];pan=flash=shock=0;fragment=null;epoch=performance.now()
  $('score').textContent='0 floors';$('msg').textContent='Tap to drop the moving floor.'
  button.disabled=false;button.textContent='Drop floor';mode='play';return
 }
 const t=clock(),x=sim.position(t),w=sim.width,prev=sim.left
 if(!sim.drop(t))return
 moves.push(t)
 if(sim.level>floors.length-1){
  if(sim.exact){flash=performance.now()+450;sound.perfect(sim.perfect)}
  else{sound.slice();shock=performance.now()+420;fragment={x:x<prev?x:prev+w,y:396+pan-floors.length*23,w:w-sim.width,dir:Math.sign(x-prev),when:performance.now()};flash=0}
  floors.push([sim.left,sim.width]);$('score').textContent=heightLabel()
 }
 if(sim.over){if(sim.level<250)sound.miss();finish()}
}
const pause=pausing({can:()=>mode==='play',go:'play',change:on=>{
 if(on)stopped=performance.now()
 else{const gone=performance.now()-stopped;stopped=0;epoch+=gone;if(flash)flash+=gone;if(fragment)fragment.when+=gone}
}})
canvas.onclick=button.onclick=tap
const label=()=>{$('sound').textContent=sound.isMuted()?'Sound off':'Sound on'}
label();$('sound').onclick=e=>{sound.mute(!sound.isMuted());label();e.currentTarget.blur()}
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!e.target.closest?.('header')&&!e.composedPath().some(n=>n.tagName==='DIALOG')){e.preventDefault();tap()}})
draw()
