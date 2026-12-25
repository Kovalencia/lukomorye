const $=id=>document.getElementById(id)
const canvas=$('card'), ctx=canvas.getContext('2d')
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
let state='home', result, frame, atlas=false
// Optional local artwork. Embed the export layer for file:// compatibility.
function asset(name,done){
 const img=new Image()
 img.onload=()=>done(img)
 img.src=''+name+'.webp'
}
asset('forest',img=>{
 $('home').classList.add('forest')
 $('oak').hidden=document.querySelector('.path').hidden=true
 document.querySelector('.land').style.backgroundImage='url('+img.src+')'
})
asset('vessels',img=>{atlas=img;vessels()})
if(window.frameData){
 const img=new Image()
 img.onload=()=>{frame=img;if(state==='choose')paint()}
 img.src=window.frameData
}
for(let a=-76;a<=82;a+=22){
 const arm=document.createElement('i')
 arm.style.transform='rotate('+a+'deg)'
 $('oak').append(arm)
}
startPortal()
const chemicalLabel=g=>'Химический образ — '+g.phenomenon.toLowerCase()
const signature=book.project+' · '+book.year
const postcard=document.createElement('canvas')
postcard.width=1000
postcard.height=1500
const printCtx=postcard.getContext('2d')
function paint(g,p,ctx=canvas.getContext('2d')){
 const bg=ctx.createRadialGradient(500,730,180,500,730,900)
 ;['#fffefa','#ebfaff','#b5ddf3','#5794bc'].forEach((c,i)=>bg.addColorStop([0,.66,.88,1][i],c))
 ctx.clearRect(0,0,1000,1500)
 ctx.fillStyle=bg
 if(frame){
  // Extend the glass slightly below the bevel, leaving the silver lace open.
  ctx.fill(new Path2D('M340 236 H660 A204 104 0 0 1 864 340 V1260 A84 84 0 0 1 780 1344 H220 A84 84 0 0 1 136 1260 V340 A204 104 0 0 1 340 236 Z'))
 }else ctx.fillRect(0,0,1000,1500)
 ctx.textAlign='center'
 if(frame)ctx.drawImage(frame,0,0,1000,1500)
 else{
 for(const d of [16,36,49,66]){
 ctx.beginPath();ctx.roundRect(d,d,1000-2*d,1500-2*d,235-d)
 ctx.strokeStyle=d===49?'#b98a41':'white';ctx.lineWidth=d===36?10:3;ctx.stroke()
 }
 ctx.fillStyle='white';ctx.font='52px Georgia'
 for(let i=0;i<11;i++)for(const x of [49,951])ctx.fillText(i%2?'✧':'❄',x,269+i*100)
 }
 // The mirror and the export share the same frame and line breaks.
 function wrap(text,size,width=680){
  ctx.font=size+'px Georgia, serif'
  const rows=['']
  for(const word of text.split(' ')){
   const next=(rows.at(-1)+' '+word).trim()
   if(ctx.measureText(next).width>width)rows.push(word)
   else rows[rows.length-1]=next
  }
  return rows
 }
 function line(text,y,size,color,italic=false){
  ctx.font=(italic?'italic ':'')+size+'px Georgia, serif'
  ctx.fillStyle=color
  ctx.fillText(text,500,y)
 }
 if(!p)return
 const title=wrap(p.title,64,650),body=wrap(p.text,51)
 const label=chemicalLabel(g)
 ctx.font='italic 36px Georgia, serif'
 const caption=ctx.measureText(label).width<=670?[label]:['Химический образ —',g.phenomenon.toLowerCase()]
 // Distribute spare height between blocks without shrinking the body type.
 const printing=ctx===printCtx
 const step=printing?61:Math.min(75,68+(10-body.length)*2)
 const spare=(printing?1116:1280)-330-72*(title.length-1)-step*(body.length-1)-43*(caption.length-1)-84-69-50
 const gap=Math.min(printing?38:85,Math.max(0,spare/4))
 let y=330+(spare-2.6*gap)/2
 title.forEach((s,i)=>line(s,y+i*72,64,'#124871'))
 y+=72*(title.length-1)+84+gap
 body.forEach((s,i)=>line(s,y+i*step,51,'#123e60'))
 y+=step*(body.length-1)+69+gap
 caption.forEach((s,i)=>line(s,y+i*43,36,'#266481',true))
 line(signature,y+43*(caption.length-1)+50+.6*gap,36,'#234e70')
 if(printing){
  ctx.fillStyle='white';ctx.fillRect(190,1150,160,160)
  ctx.fillStyle='#102f46'
  qrRows.forEach((row,j)=>[...row].forEach((bit,i)=>{
   if(bit==='1')ctx.fillRect(212+i*4,1172+j*4,4,4)
  }))
  ctx.font='38px Georgia, serif'
  ctx.fillText('kovalencia.github.io',595,1220)
  ctx.fillText('/lukomorye/',595,1267)
 }
}

function vessels(){
 const shapes=['50%','15% 15% 45% 45%','45% 45% 12% 12%','50% 50% 28% 28%','16%','70% 20% 60% 30%','45% 45% 50% 50%','8% 8% 50% 50%','40%']
 book.groups.forEach((g,i)=>{
 let btn=$('grid').children[i]
 if(!btn){
 btn=document.createElement('button')
 btn.setAttribute('aria-label','Сосуд '+g.vessel)
 btn.onclick=()=>choose(g,btn)
 $('grid').append(btn)
 }
 const glass=document.createElement('span')
 glass.className=atlas?'atlas':'glass'
 if(atlas){
  const tile=document.createElement('canvas')
  tile.width=tile.height=512
  tile.getContext('2d').drawImage(atlas,i%3*512,Math.floor(i/3)*512,512,512,0,0,512,512)
  glass.append(tile)
  glass.style.setProperty('--tile',(i%3*50)+'% '+(Math.floor(i/3)*50)+'%')
 }else glass.style.cssText='--w:'+ [57,30,45,38,48,53,60,24,44][i]+'%;--h:'+ [52,64,55,64,44,55,42,66,59][i]+'%;--r:'+shapes[i]+';--c:#'+['1ba9bd','dc664a','9760cd','29ab83','f7aa18','3476df','d84b86','12848d','b75436'][i]
 btn.replaceChildren(glass)
 })
}
function reset(){
 state='choose';result=null;document.getElementById('author').hidden=true
 $('home').hidden=$('actions').hidden=true
 $('choice').hidden=$('world').hidden=false
 $('notice').textContent='';$('reading').textContent=''
 document.querySelector('details').open=false
 canvas.setAttribute('aria-label','Зеркало в инее')
 paint()
 for(const b of $('grid').children)b.className=''
 $('grid').firstChild.focus({preventScroll:true});scrollTo(0,0)
}
$('enter').onclick=()=>{
 if(state!=='home')return
 state='entering';$('gate').classList.add('open')
 setTimeout(reset,reduced()?0:2000)
}
function enchant(g,b,p){
 const layer=document.createElement('canvas')
 layer.className='magic';layer.width=1000;layer.height=1500
 layer.setAttribute('aria-hidden','true')
 canvas.parentElement.append(layer)
 const brush=layer.getContext('2d')
 const rect=b.getBoundingClientRect(),box=canvas.getBoundingClientRect()
 const x=(rect.left+rect.width/2-box.left)*1000/box.width
 const y=(rect.top+rect.height*.42-box.top)*1500/box.height
 const tint=['#00b9cf','#ff6942','#ad55ff','#15bd80','#ffb022','#427bff','#ff528f','#26ccc9','#ff8534'][g.vessel-1]
 const clamp=n=>Math.min(1,Math.max(0,n))
 const start=performance.now()
 let revealed=false
 function glow(x,y,r,color,strength){
  const grad=brush.createRadialGradient(x,y,0,x,y,r)
  grad.addColorStop(0,'#fff');grad.addColorStop(.4,color);grad.addColorStop(1,color+'00')
  brush.fillStyle=grad;brush.globalAlpha=strength;brush.fillRect(x-r,y-r,2*r,2*r)
 }
 function tick(now){
  const t=reduced()?4000:now-start
  if(t>=4000){layer.remove();$('choice').style.opacity='';finish(g,p);return}
  brush.clearRect(0,0,1000,1500)
  brush.save()
  brush.clip(new Path2D('M340 240 H660 A200 100 0 0 1 860 340 V1260 A80 80 0 0 1 780 1340 H220 A80 80 0 0 1 140 1260 V340 A200 100 0 0 1 340 240 Z'))
  $('choice').style.opacity=1-clamp((t-540)/920)
  glow(x,y,180,tint,.58*Math.sin(Math.PI*clamp(t/1450)))
  if(t>=1630&&!revealed){paint(g,p);revealed=true}
  const veil=clamp((t-880)/730)*(1-clamp((t-3630)/370))
  if(veil){
   const edge=100+clamp((t-1720)/2270)*1630
   const mist=brush.createLinearGradient(0,edge-380,0,edge+320)
   mist.addColorStop(0,'#ffffff00');mist.addColorStop(.62,'#eefbff');mist.addColorStop(1,'#f8fdff')
   brush.globalAlpha=veil;brush.fillStyle=mist;brush.fillRect(0,0,1000,1500)
   for(let j=0;j<7;j++)glow(175+j*110,edge+50*Math.cos(j+t*.006),205,j%2?tint:'#ffe9aa',.28*veil)
  }
  for(let i=0;i<200;i++){
   const k=clamp((t-60-(i*71%1040))/1300)
   if(k===0||k===1)continue
   const angle=k*Math.PI*5.5+.0018*t+.22*Math.sin(i*17)
   const radius=(95+22*Math.cos(i*13))*Math.sin(Math.PI*k)**.72
   const px=x+(500-x)*k+radius*Math.cos(angle)
   const py=y+(325-y)*k+radius*.34*Math.sin(angle)+9*Math.sin(i*4)
   const col=i%3?tint:'#ffc453'
   glow(px,py,5+i%9,col,.78*Math.sin(Math.PI*k))
   brush.fillStyle='#fff';brush.fillRect(px-1.6,py-1.6,3.2,3.2)
  }
  glow(500,325,245,tint,.82*Math.sin(Math.PI*clamp((t-1200)/1100)))
  for(let i=0;i<90;i++){
   const k=clamp((t-1720-i%13*45)/1660)
   const px=500+Math.sin(i*3.73)*k*360,py=308+k*(510+i%9*70)
   const r=(5+i%11)*Math.sin(k*Math.PI)
   brush.globalAlpha=Math.sin(k*Math.PI);brush.fillStyle=i%2?'#e6ad3a':tint
   brush.beginPath()
   for(let n=0;n<8;n++){const d=n%2?r*.25:r;brush.lineTo(px+d*Math.cos(n*Math.PI/4),py+d*Math.sin(n*Math.PI/4))}
   brush.fill()
  }
  brush.restore()
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
// One independent draw pile per vessel, retained across reloads in this tab.
const draws=new Map()
function nextPrediction(g){
 const pool=g.predictions
 const key='lukomorye.2027.draw.'+g.vessel
 let draw=draws.get(key)
 if(!draw){
  try{draw=JSON.parse(sessionStorage.getItem(key))}catch{}
  if(!Array.isArray(draw?.remaining))draw={remaining:[]}
 }
 const ids=pool.map(p=>p.id)
 if(!draw.remaining.length)draw.remaining=ids.slice()
 const choices=draw.remaining.filter(id=>id!==draw.last)
 const id=choices[Math.floor(Math.random()*choices.length)]
 draw.remaining=draw.remaining.filter(item=>item!==id)
 draw.last=id
 draws.set(key,draw)
 try{sessionStorage.setItem(key,JSON.stringify(draw))}catch{}
 return pool.find(p=>p.id===id)
}
function choose(g,b){
 if(state!=='choose')return
 state='revealing'
 const p=nextPrediction(g)
 b.className='lit'
 if(reduced())finish(g,p)
 else enchant(g,b,p)
}
function finish(g,p){
 paint(g,p);paint(g,p,printCtx);result=p;state='result'
 $('choice').hidden=true;$('actions').hidden=$('author').hidden=false
 $('reading').textContent=[p.title,p.text,chemicalLabel(g),signature].join('\n\n')
 canvas.setAttribute('aria-label',$('reading').textContent)
 $('save').focus({preventScroll:true});scrollTo(0,0)
}

function download(){
 const link=document.createElement('a')
 link.href=postcard.toDataURL();link.download='lukomorye-'+result.id+'.png';link.click()
}
$('save').onclick=download
$('again').onclick=reset
$('share').onclick=async()=>{
 const current=result
 try{
 const blob=await new Promise(resolve=>postcard.toBlob(resolve))
 if(current!==result)return
 const files=[new File([blob],'lukomorye.png',{type:'image/png'})]
 if(navigator.canShare?.({files})){
 await navigator.share({files,title:book.project,text:book.subtitle+' '+gameURL});return
 }
 }catch(e){if(e.name==='AbortError')return}
 if(current===result){
 download()
 $('notice').textContent='Прикрепите скачанную открытку к сообщению. '
 const link=document.createElement('a')
 link.href=gameURL;link.textContent=gameURL
 link.style.overflowWrap='anywhere'
 const copy=document.createElement('button')
 copy.textContent='Скопировать ссылку'
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(gameURL);copy.textContent='Ссылка скопирована'}
  catch{window.getSelection().selectAllChildren(link);copy.textContent='Скопируйте выделенную ссылку'}
 }
 $('notice').append(link,copy)
 }
}
vessels()







const gameURL='https://kovalencia.github.io/lukomorye/'
const qrRows=['11111110110000000010001111111', '10000010000010000000001000001', '10111010101101001111001011101', '10111010011111101110101011101', '10111010010101100100001011101', '10000010101100101010101000001', '11111110101010101010101111111', '00000000001100111010000000000', '10100011010110101000100100101', '11001000110101011001101100011', '11100011010000010011000011101', '10010001100100101001100001000', '01110110101001101011101100001', '11101100110111011101101100011', '00010010110100010001101100001', '10111101110111011001110100000', '10001011110101001000101000001', '01001100011100011101001100111', '11100011010011110111000001001', '00100100111000110010001110000', '11101111001001101001111111010', '00000000100101111100100011101', '11111110110000010000101010001', '10000010011111001011100010011', '10111010011001010011111111001', '10111010011101011101010011101', '10111010110100111001010010011', '10000010001011101010100111000', '11111110111001101000100101001']
