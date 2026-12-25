function startPortal(){
 const gate=$('gate'),sky=document.createElement('canvas'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 sky.width=sky.height=720
 gate.append(sky)
 const c=sky.getContext('2d'),tau=2*Math.PI
 c.translate(360,360);c.scale(.88,1)
 let seed=812,raf
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const particles=Array.from({length:2350},(_,i)=>{
  const band=i%5,loose=i%6===0
  return {start:rand(),speed:.10+rand()*.16,band,phase:band*tau/5+(loose?rand()*tau:(rand()+rand()-1)*.52),size:1+rand()**3*5,trail:loose?.002:.002+rand()**3*.035,spin:rand()*tau,loose}
 })
 function halo(stops){
  const g=c.createRadialGradient(0,0,0,0,0,353)
  for(const [r,col] of stops)g.addColorStop(r,col)
  return g
 }
 const depth=halo([[0,'#fff5c9'],[.12,'#f9dfff'],[.25,'#8a49d1de'],[.44,'#7432b8a6'],[.68,'#b673fa45'],[1,'#dfafff00']])
 const light=halo([[0,'#fff'],[.05,'#fffef7'],[.095,'#ffecaaef'],[.15,'#fff8dd9a'],[.29,'#ffeaff00']])
 const powder=Array.from({length:5200},(_,i)=>({
  start:rand(),speed:.11+rand()*.16,band:i%5,phase:i%5*tau/5+(rand()-rand())*.83,
  spin:rand()*tau,size:1.6+rand()**2*4.6
 }))
 particles.splice(2205,0,...powder)
 function draw(ms){
  if($('home').hidden)return
  const t=motion.matches?0:ms/1000
  c.clearRect(-420,-360,840,720)
  c.fillStyle=depth;c.fillRect(-360,-360,720,720)

  const wind=t*1.04+.17*Math.sin(1.7*t)
  for(let i=0;i<particles.length;i++){
   const p=particles[i],u=1-(p.start+t*p.speed)%1
   const r=19+326*u**1.25, gust=Math.sin(p.band*4+t*1.8+u*5)
   const a=p.phase+wind-2.85*Math.log(.12+r/345)+.16*gust+.065*Math.sin(p.spin+t*3+u*7)
   const x=r*Math.cos(a),y=r*Math.sin(a)
   // Moving highlights vary in brightness, never in diameter.
   const fade=Math.min(1,u*7,(1-u)*6)
   const flash=Math.max(0,Math.sin(p.spin+t*(4.1+i%9*.64)))**10
   const sweep=(.5+.5*Math.cos(3*a+u*8-t*5))**4
   const gold=i%9===0||i>=particles.length-145
   const d=Math.min(3.35,1.35+.32*p.size+(gold?.3:0))
   c.globalAlpha=fade*Math.min(1,.32+.43*sweep+.68*flash+(gold?.21:0))
   c.fillStyle=gold?(flash>.5?'#fffbd9':'#ffce57'):sweep>.55?'#fff7dd':i%3?'#fff':'#e5e0ff'
   c.fillRect(x-d/2,y-d/2,d,d)
   if(flash>.55||sweep>.8){
    c.globalCompositeOperation='lighter'
    c.globalAlpha=fade*(flash*.68+sweep*.21)
    c.fillRect(x-d/2,y-d/2,d,d)
    c.globalCompositeOperation='source-over'
   }
  }
  c.globalAlpha=1
  c.fillStyle=light;c.fillRect(-360,-360,720,720)
  if(!motion.matches)raf=requestAnimationFrame(draw)
 }
 motion.onchange=()=>{cancelAnimationFrame(raf);draw(performance.now())}
 draw(0)
}


