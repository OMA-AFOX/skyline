// The effects are made here on the spot. The tune is tune.mp3, in F major, so the effects are too.
import { playTune, quiet } from './music.js';
let ctx=null,out=null,muted=quiet('skyline')
export function wake(){
 if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=muted?0:1;out.connect(ctx.destination);playTune(ctx,out,{length:70.2439,volume:.36})}
 ctx.resume()
}
export function mute(on){muted=on;quiet('skyline',on);if(out)out.gain.setTargetAtTime(on?0:1,ctx.currentTime,.03)}
export const isMuted=()=>muted
function tone(from,to,length,volume,wait=0,type='triangle'){
 if(!ctx)return
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+wait
 o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+length)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(g).connect(out);o.start(t);o.stop(t+length+.02)
}
const F=n=>349.23*2**(n/12),UP=[0,2,4,7,9,12,14,16,19,21,24]
export const land=()=>tone(150,58,.16,.4)
export const slice=()=>{land();tone(420,120,.35,.06,.05)}
/** Each perfect floor in a row plays the next note up */
export const perfect=n=>{land();const k=UP[Math.min(n-1,UP.length-1)];tone(F(k),F(k),.4,.09,.03);tone(F(k+12),F(k+12),.5,.03,.09,'sine')}
export const miss=()=>{tone(300,50,.9,.14);for(const [i,n] of [7,4,0,-5].entries())tone(F(n-12),F(n-12),i===3?.8:.3,.1,.3+i*.17)}
