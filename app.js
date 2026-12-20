const $ = selector => document.querySelector(selector)
const models = [
  ['ivory','S-600','经典暖白','复古暖调 · 柔和颗粒'],
  ['pink','M-8','樱花粉','明亮自然 · 清透肤色'],
  ['black','N-90','午夜黑','银盐黑白 · 层次分明'],
  ['mint','M-11','薄荷绿','薄荷冷调 · 清新青绿'],
  ['fold','F-70','焦糖棕','琥珀棕调'],
  ['extra','N+','珊瑚红','浓郁鲜彩'],['extra','GO','柠檬黄','暖阳柔光'],
  ['extra','I-2','石墨黑','电影冷调'],['extra','M-99','栗棕','紫调漏光'],
  ['extra','EVO','银棕','数码复古'],['extra','SQ-1','陶土橙','清新日光'],
  ['extra','W-400','橄榄绿','旅行风光'],['extra','L-I','湖蓝','浓彩暗角'],
  ['extra','L-A','深海蓝','梦幻柔焦'],['extra','SF-2','瓷白','低饱和']
]
// Creative color profiles for the 15 camera designs.
const films=[
  {grain:22,vignette:.09,exposure:1,contrast:.91,saturation:.86,tint:[13,4,-9]},
  {grain:10,vignette:.036,exposure:1.055,contrast:1.015,saturation:1.08,tint:[2,0,2]},
  {grain:17,vignette:.058,exposure:1,contrast:1.12,saturation:0,tint:[0,0,0]},
  {grain:14,vignette:.07,exposure:1.04,contrast:.96,saturation:.93,tint:[-9,8,10]},
  {grain:28,vignette:.13,exposure:.99,contrast:1.08,saturation:.48,tint:[22,5,-18]},
  {grain:17,vignette:.07,exposure:1,contrast:1.06,saturation:1.26,tint:[6,-2,-4]},
  {grain:26,vignette:.1,exposure:1.08,contrast:.85,saturation:.91,tint:[14,5,-3],blur:1.2},
  {grain:12,vignette:.06,exposure:.97,contrast:1.13,saturation:.83,tint:[-7,1,10]},
  {grain:25,vignette:.12,exposure:.98,contrast:1.08,saturation:1.09,tint:[10,-7,14]},
  {grain:15,vignette:.04,exposure:.99,contrast:1.15,saturation:.94,tint:[8,2,-6]},
  {grain:10,vignette:.03,exposure:1.075,contrast:.98,saturation:1.01,tint:[1,5,5]},
  {grain:13,vignette:.05,exposure:1.02,contrast:1.1,saturation:1.17,tint:[-5,2,8]},
  {grain:31,vignette:.21,exposure:1.03,contrast:1.18,saturation:1.41,tint:[7,-2,7]},
  {grain:19,vignette:.11,exposure:1.05,contrast:.84,saturation:1.1,tint:[12,-5,12],blur:2.1},
  {grain:9,vignette:.045,exposure:1,contrast:.98,saturation:.7,tint:[4,2,0]}
]
const machine = $('#machine'), nav = $('nav'), file = $('#file')
const upload = $('#upload'), shutter = $('#shutter'), save = $('#save'), again = $('#again')
const paper=document.createElement('div'), canvas=document.createElement('canvas')
const ctx = canvas.getContext('2d',{willReadFrequently:true})
paper.id = 'paper'
paper.append(canvas)
let index = 0, photo, state='empty'
const ratio=$('#ratio')
let stock=0,partner=0,preparedPose=-1
const names=['ChatGPT','Claude','Gemini','DeepSeek','Grok','豆包','Kimi','千问','元宝','文心一言','GLM','MiniMax']
const family=names.length
const poseHistory=names.map(()=>[])
let chosen=-1,previousPartner=-1,version=0
const loaded=new Map()
async function getSheet(id){
  if(!loaded.has(id)){
    const src=await loadPose(id)
    const sheet=new Image()
    sheet.src=src
    loaded.set(id,sheet)
    if(loaded.size>4)loaded.delete(loaded.keys().next().value)
  }
  const sheet=loaded.get(id)
  await sheet.decode()
  return renderer ? createImageBitmap(sheet) : sheet
}
function reveal(b){
  const box=b.getBoundingClientRect(),parent=b.parentElement.getBoundingClientRect()
  if(box.left>=parent.left-1&&box.right<=parent.right+1)return
  b.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduced.matches?'auto':'smooth'})
}
function options(id,choose){
  const buttons=Array.from($(id).children)
  buttons.forEach((button,i)=>button.onclick=()=>{
    if(button.getAttribute('aria-pressed')==='true')return
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    choose(i)
    if(photo)prepare()
  })
}
const stocks=[
  ['经典白',0,'#fffefa'],['蜜桃汽水',1,'#fba584','#ffddd3','#fec9d5','#b49bff'],
  ['电影卷',2,'#242321'],['樱花信',0,'#fff1e8','#ffd7dd'],['星夜',3,'#101f48','#33437c','#7461a7'],
  ['奶油',1,'#f6dfbc'],['彩屑',0,'#fffbf4'],['薄荷格',4,'#b5e4d7'],
  ['黑框',2,'#24242a'],['极光',5,'#8bddfb','#eee6ff','#e89cdd','#ffeac2'],
  ['海岸邮局',0,'#fff7df'],['柠檬园',3,'#fff9dc'],
  ['牛皮纸',0,'#d6b17b'],['银灰',4,'#a9b2bb','#eff2ee','#9cabb5'],['磨砂白',3,'#f4f3ee'],
  ['樱花粉',0,'#ffbed1'],['薄荷绿',4,'#b2ecd3'],['香芋紫',3,'#c4aff4'],['奶油黄',0,'#ffdf84'],['天空蓝',5,'#99d5fa'],
  ['胶卷齿孔',4,'#3c2420'],['接触印样',0,'#151b20'],['胶片编号',2,'#fff8df'],['复古日期',3,'#232227'],['暗房冲印',0,'#2c1619','#982113'],
  ['心跳',3,'#f9c8ce'],['红玫瑰',0,'#8b1427'],['蝴蝶结',1,'#fbe5ed'],['蕾丝',0,'#dcc2eb'],['情书',3,'#fff3db'],
  ['撕纸',3,'#d7bc94'],['胶带',0,'#f9f0cf'],['旧报纸',4,'#e8e3d5'],['涂鸦',5,'#fffcf0'],
  ['向日葵',0,'#fff3bf'],['郁金香',1,'#efefda'],['雏菊',0,'#8bb8e2'],['四叶草',3,'#d9ecc9'],['薰衣草',4,'#efdfed'],
  ['彩虹',0,'#f78d8c','#ffde80','#91d9be','#7dc7fa','#ae9df5'],['镭射',4,'#c3a2f5','#b1ffff','#f8bfeb','#dbfdaa','#a6c3fc','#f5cdea'],
  ['珍珠贝壳',3,'#ffeddb','#ffcfda','#ffeeeb'],['云朵',0,'#80bff3','#d4edff'],
  ['春日',3,'#cfe9a1'],['夏日海岸',4,'#98e4eb'],['秋日枫叶',0,'#fdd7a7'],['冬日雪景',5,'#6a95bb'],['圣诞夜',0,'#194f43']
]
const groups={
  '经典':[0,5,8,12,13,14],'马卡龙':[1,15,16,17,18,19],'胶片':[2,20,21,22,23,24],
  '浪漫':[3,25,26,27,28,29],'手账':[7,10,30,31,32,33],'自然':[11,34,35,36,37,38],
  '梦幻':[4,9,39,40,41,42],'四季':[43,44,45,46,47,6]
}
const series=$('#series')
Object.keys(groups).forEach(name=>series.add(new Option(name,name)))
series.onchange=()=>{
  const ids=groups[series.value]
  const strip=$('#stocks')
  Array.from(strip.children).forEach((b,i)=>b.hidden=!!ids&&!ids.includes(i))
  if(ids&&!ids.includes(stock))strip.children[ids[0]].click()
  else if(stock)reveal(strip.children[stock])
  if(ids)strip.scrollLeft=0
}
function drawFrame(c,id,height){
  const [, , ...colors]=stocks[id]
  c.save()
  if(colors.length>1){
    const g=c.createLinearGradient(0,0,1200,height)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    c.fillStyle=g
  }else c.fillStyle=colors[0]
  c.fillRect(0,0,1200,height)
  const y=height-120
  if(id===10){
    for(let i=0;i<1200;i+=66){
      c.fillStyle=i%132?'#de6247':'#285385'
      for(const edge of [0,height-23]){
        c.beginPath()
        c.moveTo(i,edge)
        c.lineTo(i+39,edge)
        c.lineTo(i+21,edge+23)
        c.lineTo(i-18,edge+23)
        c.fill()
      }
    }
    c.fillStyle=c.strokeStyle='#315782'
    c.font='italic 78px Georgia,serif'
    c.fillText('Carte Postale',66,y+18)
    c.lineWidth=4
    c.beginPath()
    c.arc(1010,y,81,0,Math.PI*2)
    c.moveTo(1079,y)
    c.arc(1010,y,69,0,Math.PI*2)
    for(let k=-1;k<=1;k++){
      c.moveTo(663,y+k*25)
      c.bezierCurveTo(769,y-69+k*25,848,y+66+k*25,947,y+k*25)
    }
    c.stroke()
    c.font='bold 38px monospace'
    c.fillText('AIR',976,y+12)
  }
  if(id===11){
    for(let i=0;i<7;i++){
      c.save()
      c.translate(86+i*172,y+(i%2?21:-17))
      c.rotate(i%2 ? .42 : -.48)
      c.fillStyle='#407451'
      c.beginPath()
      c.ellipse(39,-45,42,17,.24,0,Math.PI*2)
      c.fill()
      c.fillStyle='#f3b727'
      c.beginPath()
      c.ellipse(0,10,41,58,.55,0,Math.PI*2)
      c.fill()
      c.fillStyle='#ffe28a'
      c.beginPath()
      c.ellipse(-16,-4,7,19,.48,0,Math.PI*2)
      c.fill()
      c.restore()
    }
  }
  if(id===2){
    c.fillStyle='#ffbf61'
    c.font='bold 42px monospace'
    c.fillText('▶  08    400 ISO',62,height-105)
    for(let i=0;i<16;i++)c.fillRect(22+i*75,height-49,42,29)
    for(let i=0;i<12;i++)c.fillRect(868+i*23,height-151,5+i%3*4,68)
  }
  if(id===7){
    c.fillStyle='#ffffff66'
    for(let i=0;i<height;i+=80)c.fillRect(0,i,1200,9)
    for(let i=0;i<1200;i+=80)c.fillRect(i,0,9,height)
  }
  if([3,4,6].includes(id)){
    let seed=437
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    for(let i=0;i<(id===3?100:320);i++){
      c.save()
      c.translate(rand()*1200,rand()*height)
      c.rotate(rand()*Math.PI)
      if(id===3){
        c.fillStyle=i%2?'#fff9fc':'#f599ad'
        for(let j=0;j<5;j++){
          c.rotate(Math.PI*2/5)
          c.beginPath()
          c.ellipse(0,21,15,23,0,0,Math.PI*2)
          c.fill()
        }
      }else if(id===4){
        c.fillStyle='#fff6d9'
        const r=rand()**4*24+3
        c.fillRect(-r,-3,2*r,6)
        c.fillRect(-3,-r,6,2*r)
      }else{
        c.fillStyle=['#f57b82','#ffbd41','#53c8bb','#9282ef'][i%4]
        c.fillRect(0,0,18,39)
      }
      c.restore()
    }
  }
  if(id===3){
    c.fillStyle='#a84463'
    c.font='italic 86px Georgia,serif'
    c.textAlign='center'
    c.fillText('Spring in bloom',600,y+26)
  }
  if(id===4){
    c.fillStyle='#fff1b5'
    c.beginPath()
    c.arc(153,y,72,.58,Math.PI*1.62)
    c.arc(189,y-25,64,Math.PI*1.45,.15,true)
    c.fill()
  }
  if(id>=12)decorate(c,id,height)
  // Fine paper tooth and an inset lip around the exposure.
  c.fillStyle=colors[0]
  c.shadowColor='#231b1688'
  c.shadowBlur=9
  c.shadowOffsetY=4
  c.fillRect(60,60,1080,height-300)
  c.shadowColor='transparent'
  c.strokeStyle='#45342525'
  c.lineWidth=3
  c.strokeRect(1,1,1198,height-2)
  if(c.canvas.width===1200){
    c.globalAlpha=id===12||id===14 ? .19:.095
    c.fillStyle=c.createPattern(texture,'repeat')
    c.fillRect(0,0,1200,height)
  }
  c.restore()
}
const texture=document.createElement('canvas')
texture.width=texture.height=160
const grainContext=texture.getContext('2d')
const noise=grainContext.createImageData(160,160)
for(let i=0;i<noise.data.length;i+=4){
  noise.data[i]=noise.data[i+1]=noise.data[i+2]=Math.random()*255
  noise.data[i+3]=255
}
grainContext.putImageData(noise,0,0)
function decorate(c,id,h){
  c.save()
  const y=h-115
  const text=(t,x,yy,size,ink,font='Georgia')=>{
    c.fillStyle=ink
    c.font='bold '+size+'px '+font
    c.textAlign='center'
    c.fillText(t,x,yy)
  }
  const oval=(x,yy,w,r,ink,angle=0)=>{
    c.fillStyle=ink
    c.beginPath()
    c.ellipse(x,yy,w,r,angle,0,Math.PI*2)
    c.fill()
  }
  if(id===12||id===14){
    c.strokeStyle=id===12?'#a87a42':'#dad9d1'
    c.lineWidth=3
    c.setLineDash([17,10])
    c.strokeRect(25,25,1150,h-50)
  }
  if(id>=20&&id<=24){
    const ink=id===22?'#9b552d':'#ffb75d'
    if(id===20||id===21){
      c.fillStyle=ink
      for(let x=20;x<1200;x+=66){
        c.fillRect(x,14,37,27)
        c.fillRect(x,h-40,37,27)
      }
    }
    const date=new Date()
    const stamp=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(n=>String(n).slice(-2).padStart(2,'0')).join('  ')
    const legend=['35 MM     ◀     01     •     02     •     03     ▶','KACHA    /    CONTACT    01','▲  400      24 EXP.      08A',stamp,'DARKROOM     /     No. 05'][id-20]
    text(legend,id===23?890:600,y+19,id===23?70:48,ink,'monospace')
  }
  if(id===25||id===29){
    for(let x=45;x<1200;x+=92)text('♥',x,46,42,'#c8324e')
    if(id===25)for(let x=80;x<1200;x+=130)text('♥',x,y+29,x%3*18+45,'#d43d60')
    else{
      c.strokeStyle='#b98564'
      c.lineWidth=5
      c.beginPath();c.moveTo(0,h-225);c.lineTo(600,h-70);c.lineTo(1200,h-225);c.stroke()
      oval(600,y,65,65,'#a7232c')
      text('♥',600,y+24,66,'#f8c584')
    }
  }
  if(id===27){
    c.fillStyle='#a9274a'
    c.fillRect(0,y-14,1200,28)
    for(const side of [-1,1]){
      oval(600+side*70,y-10,86,54,'#be385d',-side*.32)
      oval(600+side*78,y-5,54,27,'#751d37',-side*.32)
      oval(600+side*40,y+42,23,74,'#a9274a',-side*.62)
    }
    oval(600,y,38,39,'#db5076')
  }
  if(id===28||id===41){
    for(let x=0;x<=1200;x+=id===28?64:48){
      for(const yy of [21,h-21]){
        oval(x,yy,22,22,'#fff')
        oval(x-3,yy+3,15,15,id===28?'#ccb1e2':'#ebced6')
        oval(x-6,yy-5,6,6,'#fff')
      }
    }
    text(id===28?'❦     ❦     ❦':'✧    ✦    ✧',600,y+27,78,'#fff')
  }
  if(id===30){
    c.fillStyle='#fffff3'
    c.beginPath()
    for(let x=0;x<=1200;x+=10)c.lineTo(x,y-35+25*Math.sin(x*.24)+18*Math.cos(x*.04))
    c.lineTo(1200,h);c.lineTo(0,h);c.fill()
  }
  if(id===31){
    for(let i=0;i<4;i++){
      c.save();c.translate(150+300*i,y);c.rotate(i%2 ? .14:-.14)
      c.fillStyle=['#ff978e','#f7c543','#94cdb5','#88b4ed'][i]
      c.fillRect(-135,-52,270,104)
      for(let x=-115;x<135;x+=35)for(let j=-32;j<52;j+=32)oval(x,j,6,6,'#fff8')
      c.restore()
    }
  }
  if(id===32){
    for(let i=0;i<5;i++)text('The Sunday Journal     •     City life     •     Arts & Culture     •     Music',600,y-58+36*i,31,'#46423b')
  }
  if(id===33)text('✿    ☺    ✧    ♫    ☼    ✎',600,y+33,86,'#245db0','sans-serif')
  if(id===26||id>=34&&id<=38||id===43){
    const [petals,ink,core]=({26:[8,'#ec5667','#921825'],34:[14,'#fbb30f','#7b4613'],35:[3,'#f16d85','#e35278'],36:[10,'#fff','#ffc13a'],37:[4,'#439653','#f2eabb'],38:[6,'#9874ce','#705baf'],43:[5,'#fff4e3','#e99e5e']})[id]
    for(let i=0;i<9;i++){
      c.save();c.translate(65+i*134,y+10*Math.sin(i*8))
      c.rotate(.18*Math.cos(i))
      c.fillStyle='#4e8555';c.fillRect(-4,0,8,125)
      oval(21,76,28,12,'#498e54',-.63)
      if(id===35){
        for(let j=-1;j<=1;j++)oval(j*23,-23,21,52,ink,-j*.28)
      }else if(id===38){
        for(let j=0;j<5;j++)for(const side of [-1,1])oval(side*14,j*25-79,12,22,j%2?ink:core,-side*.5)
      }else{
        for(let j=0;j<petals;j++){
          c.rotate(Math.PI*2/petals)
          oval(0,31,petals<9?22:11,29,ink)
        }
        oval(0,0,id===34?28:15,id===34?28:15,core)
      }
      c.restore()
    }
  }
  if(id===42||id===44){
    for(let i=0;i<8;i++){
      const x=i*182
      if(id===42){
        oval(x,h-27,118,66,'white')
        oval(x+51,h-59,60,69,'white')
      }else{
        oval(x,h-79,103,79,'#fffcda')
        oval(x,h-50,110,81,'#1ba2b8')
      }
    }
  }
  if(id>=45){
    for(let i=0;i<10;i++){
      c.save();c.translate(60+i*120,y+22*Math.sin(i*4));c.rotate(.32*Math.sin(i*3))
      if(id===47){
        for(let k=0;k<3;k++){
          c.fillStyle=i%2?'#e8f0c6':'#79b37b'
          c.beginPath();c.moveTo(0,-80+40*k);c.lineTo(-48,40*k);c.lineTo(48,40*k);c.fill()
        }
        text('★',0,-63,35,'#ffbc47')
      }else if(id===45){
        for(let k=-2;k<=2;k++)oval(29*Math.sin(k*.66),-29*Math.cos(k*.66),14,47,i%2?'#da5829':'#d28d18',k*.66)
        c.fillStyle='#893c1a';c.fillRect(-3,0,6,63)
      }else text('❄',0,24,86,'#fff','sans-serif')
      c.restore()
    }
  }
  c.restore()
}
function sceneId(id){
  // Pair the motifs with their landscapes (rose, tulip, snow and so on).
  return id<24?id:[31,24,25,26,27,28,29,30,32,42,33,34,35,36,37,38,39,40,41,47,43,44,45,46][id-24]
}
function preview(button,id,r,divisor=5){
  const sample=button.querySelector('canvas')
  const h=Math.round(1080*r)
  sample.width=1200/divisor
  sample.height=Math.round((h+300)/divisor)
  const c=sample.getContext('2d')
  c.scale(1/divisor,1/divisor)
  drawFrame(c,id,h+300)
  c.translate(60,60)
  const tileId=sceneId(id)
  const sheet=scenery[Math.floor(tileId/12)]
  if(!sheet.naturalWidth)return
  const tile=tileId%12
  const row=Math.floor(tile/4)
  // The second contact sheet has five photographs across its last strip.
  const edges=id>=20&&id<=23?[0,.187,.374,.582,.782,1]:[0,.25,.5,.75,1]
  const col=id===23?4:tile%4
  const width=(edges[col+1]-edges[col])*sheet.naturalWidth
  const height=sheet.naturalHeight/3
  const scale=Math.max(1080/(width-14),h/(height-14))
  const sw=1080/scale,sh=h/scale
  c.drawImage(sheet,edges[col]*sheet.naturalWidth+(width-sw)/2,row*height+(height-sh)/2,sw,sh,0,0,1080,h)
}
// Only fetch previews when a strip brings them into view.
function loadVisible(strip,load){
  const buttons=Array.from(strip.children)
  if(!window.IntersectionObserver)return buttons.forEach(load)
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      observer.unobserve(target)
      load(target,buttons.indexOf(target))
    }
  },{root:strip,rootMargin:'0px -4px'})
  buttons.forEach(button=>observer.observe(button))
}
const scenery=Array.from({length:4},(_,i)=>{
  const sheet=new Image()
  sheet.onload=()=>{
    for(let id=0;id<stocks.length;id++){
      if(Math.floor(sceneId(id)/12)!==i)continue
      const r=id===stock?ratio.value:ratio.options[stocks[id][1]].value
      preview($('#stocks').children[id],id,Number(r))
    }
  }
  return sheet
})
stocks.forEach(([name,r],i)=>{
  const b=document.createElement('button')
  b.append(document.createElement('canvas'))
  b.title=name
  b.setAttribute('aria-label',name)
  b.setAttribute('aria-pressed',i===stock)
  preview(b,i,Number(ratio.options[r].value))
  $('#stocks').append(b)
})
loadVisible($('#stocks'),(button,id)=>{
  const i=Math.floor(sceneId(id)/12)
  if(!scenery[i].src)scenery[i].src='assets/scenery'+i+'.webp'
})
options('#stocks',i=>{
  preview($("#stocks").children[stock],stock,Number(ratio.options[stocks[stock][1]].value))
  stock=i
  ratio.selectedIndex=stocks[i][1]
  syncDials()
  preview($('#stocks').children[i],i,Number(ratio.value))
  reveal($('#stocks').children[i])
})
const partners=$('#partners')
;['不合影','盲盒',...names].forEach((name,i)=>{
  const b=document.createElement('button')
  const icon=document.createElement(i===0?'em':'i')
  if(i===1){
    icon.className='dice'
    icon.textContent='⚄'
  }else if(i>=2){
    if(i<6){
      icon.style.backgroundImage='url(assets/portraits.webp)'
      icon.style.backgroundPosition=((i-2)%2*100)+'% '+Math.floor((i-2)/2)*100+'%'
      icon.style.backgroundSize='200% 200%'
    }else{
      icon.style.backgroundSize='400% 200%'
      icon.style.backgroundPosition=((i-6)%4*100/3)+'% '+Math.floor((i-6)/4)*100+'%'
    }
  }
  b.title=name
  b.setAttribute('aria-pressed',i===0)
  b.append(icon,name)
  partners.append(b)
})
loadVisible(partners,(button,i)=>{
  if(i<6)return
  const icon=button.firstElementChild
  if(button.title==='豆包')icon.style.background='url(assets/doubao.png) center top / 158% auto no-repeat'
  else icon.style.backgroundImage='url(assets/partners.webp)'
})
options('#partners',i=>{
  partner=i
  reveal(partners.children[i])
})
ratio.onchange=()=>{
  preview($('#stocks').children[stock],stock,Number(ratio.value))
  if(photo)prepare()
}
function camera(model){
  const el=document.createElement('div')
  el.className='camera '+model[0]
  const k=models.indexOf(model)-5
  if(k>=0)el.style.setProperty('--cell',k%3*50+'% '+Math.floor(k/3)*100/3+'%')
  return el
}
models.forEach((m,i)=>{
  const button=document.createElement('button')
  button.title=m.slice(1).join(' · ')
  button.setAttribute('aria-label',button.title)
  button.append(camera(m),m[3].split(' · ')[0])
  button.onclick=()=>select(i)
  nav.append(button)
})
function select(i){
  if(['printing','done'].includes(state)) return
  const previous=index
  index=(i+models.length)%models.length
  const m=models[index]
  machine.replaceChildren(camera(m))
  Array.from(nav.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===index))
  if(previous!==index){
    reveal(nav.children[index])
    if(photo)prepare()
  }
}
function pageStocks(direction){
  const el=$('#stocks')
  el.scrollBy({left:direction*el.clientWidth*.95,behavior:reduced.matches?'auto':'smooth'})
}
$('#prev').onclick=()=>pageStocks(-1)
$('#next').onclick=()=>pageStocks(1)
for(const strip of [nav,partners]){
  const dots=document.createElement('div')
  dots.className='pages'
  const starts=strip===nav?[0,5,10]:[0,6,10]
  for(const [i,start] of starts.entries()){
    const dot=document.createElement('button')
    dot.setAttribute('aria-label',(strip===nav?'相机':'角色')+'第'+(i+1)+'页')
    dot.onclick=()=>strip.scrollTo({left:strip.children[start].offsetLeft-strip.children[0].offsetLeft,behavior:reduced.matches?'auto':'smooth'})
    dots.append(dot)
  }
  strip.after(dots)
  strip.onscroll=()=>{
    const page=Math.round(strip.scrollLeft*2/Math.max(1,strip.scrollWidth-strip.clientWidth))
    Array.from(dots.children).forEach((dot,i)=>dot.setAttribute('aria-current',page===i))
  }
  strip.onscroll()
}
const picker=$('#picker')
function syncDials(){
  for(const field of [series,ratio]){
    const key=$('#'+field.id+'Key')
    key.textContent=field.selectedOptions[0].text
    key.setAttribute('aria-label',field.getAttribute('aria-label')+' '+key.textContent)
  }
}
syncDials()
function dismiss(dialog){
  if(reduced.matches){dialog.close();return}
  dialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(8px) scale(.98)'}],{duration:130,easing:'ease-out'}).finished.then(()=>dialog.close())
}
for(const field of [series,ratio]){
  const key=$('#'+field.id+'Key')
  key.onclick=()=>{
    $('#pickerTitle').textContent=field.getAttribute('aria-label')
    const list=$('#picker div')
    list.replaceChildren()
    Array.from(field.options).forEach((opt,i)=>{
      const b=document.createElement('button')
      b.setAttribute('aria-pressed',opt.selected)
      if(field===ratio){
        const outline=document.createElement('span')
        const r=Number(opt.value)
        outline.style.width=Math.min(23,23/r)+'px'
        outline.style.height=Math.min(23,23*r)+'px'
        b.append(outline)
      }else{
        const id=groups[opt.text]?.[0]??1
        const swatch=document.createElement('i')
        const colors=stocks[id].slice(2)
        swatch.style.background=colors.length===1?colors[0]:'linear-gradient(140deg,'+colors.join(',')+')'
        b.append(swatch)
      }
      b.append(opt.text)
      b.onclick=()=>{
        if(field.selectedIndex!==i){
          field.selectedIndex=i
          field.onchange()
          syncDials()
        }
        dismiss(picker)
      }
      list.append(b)
    })
    picker.showModal()
    list.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
}
$('#picker header button').onclick=()=>dismiss(picker)
for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss(dialog)})
  dialog.onclick=event=>{
    if(event.target!==dialog)return
    const box=dialog.getBoundingClientRect()
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dismiss(dialog)
  }
}
const zoom=$('#zoom')
$('#zoom button').onclick=()=>dismiss(zoom)
function enlarge(button){
  const item=button.firstElementChild
  const copy=item.cloneNode(true)
  if(item.tagName==='CANVAS'){
    const id=Array.from(button.parentElement.children).indexOf(button)
    const box=document.createElement('div')
    box.append(copy)
    preview(box,id,(item.height*5-300)/1080,2)
  }
  $('#zoom div').replaceChildren(copy)
  $('#zoom h3').textContent=button.title
  zoom.showModal()
}
for(const strip of [nav,$('#stocks'),partners]){
  let timer,start,held=false
  strip.addEventListener('pointerdown',e=>{
    const b=e.target.closest('button')
    held=false
    if(!b)return
    start=e.clientX
    timer=setTimeout(()=>{held=true;enlarge(b)},520)
  })
  strip.onpointermove=e=>{if(Math.abs(e.clientX-start)>7)clearTimeout(timer)}
  strip.onpointercancel=strip.onpointerup=strip.onpointerleave=()=>clearTimeout(timer)
  strip.oncontextmenu=e=>e.preventDefault()
  strip.addEventListener('click',e=>{
    if(held){e.stopPropagation();held=false;return}
    const b=e.target.closest('button')
    if(!b)return
    effects.play(strip===nav?'switch':strip===partners?'pop':'paper')
    if(reduced.matches)return
    if(strip===partners)return
    const frames=strip===nav?['rotate(-4deg)','rotate(2deg)','none']:['translateY(3px)','translateY(-3px)','none']
    b.animate(frames.map(transform=>({transform})),{duration:290,easing:'ease-out'})
  },true)
  strip.addEventListener('wheel',e=>{
    if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
      e.preventDefault()
      strip.scrollLeft+=e.deltaY
    }
  },{passive:false})
}
$('#help').onclick=()=>$('dialog').showModal()
$('#ok').onclick=()=>dismiss($('dialog'))
function mode(next,message){
  state=next
  document.body.className=photo?'loaded '+state:''
  upload.hidden=state!=='empty'&&state!=='ready'
  $('#upload span').textContent=photo?'更换照片':'选择照片'
  $('#tip').hidden=state==='ready'
  again.hidden=save.hidden=state!=='done'
  shutter.disabled=state!=='done'
  shutter.title=state==='done'?'再拍一张':'拍照'
  shutter.setAttribute('aria-label',shutter.title)
  $('#tip').textContent=message
}
upload.onclick=()=>file.click()
file.onchange=async()=>{
  const f=file.files[0]
  if(!f)return
  file.value=''
  const url=URL.createObjectURL(f)
  const img=new Image()
  upload.disabled=shutter.disabled=true
  try{
    img.src=url
    await img.decode()
    photo=img
    if(renderer)renderer.postMessage({file:f})
    mode('ready','')
    prepare()
  }catch{
    if(photo)prepare()
    $('#tip').hidden=false
    $('#tip').textContent='无法读取这张图片，请换一张试试'
  }finally{
    URL.revokeObjectURL(url)
    upload.disabled=false

  }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let pending
async function prepare(){
  const job=++version
  $('#tip').hidden=state!=='retaking'
  cancelAnimationFrame(pending)
  paper.remove()
  shutter.disabled=true
  let image
  if(partner){
    const pool=names.map((_,i)=>i).filter(i=>i!==previousPartner)
    chosen=partner===1?(Math.random()<.1?family:pool[Math.floor(Math.random()*pool.length)]):partner-2
    if(chosen===family)preparedPose=Math.floor(Math.random()*3)
    else{
      const rare=Math.random()<.12&&![9,10,11].every(i=>poseHistory[chosen].includes(i))
      const options=Array.from({length:12},(_,i)=>i).filter(i=>(i>=9)===rare&&!poseHistory[chosen].includes(i))
      preparedPose=options[Math.floor(Math.random()*options.length)]
    }
    const sheet=chosen===family?6+family+preparedPose:chosen<4&&preparedPose<6?preparedPose:6+chosen
    const tip=$('#tip')
    const notice=setTimeout(()=>{
      if(job===version){
        tip.textContent='正在准备合影…'
        tip.hidden=false
      }
    },450)
    try{
      image=await getSheet(sheet)
      if(job===version)tip.hidden=true
    }catch{
      if(job!==version)return
      mode('ready','')
      tip.hidden=false
      tip.textContent='角色加载失败，请重新选择搭子'
      loaded.delete(sheet)
      return
    }finally{
      clearTimeout(notice)
    }
    if(job!==version){image.close?.();return}
  }
  if(renderer){
    renderer.postMessage({job,index,stock,chosen,preparedPose,image,aspect:Number(ratio.value)},image?[image]:[])
    return
  }
  pending=requestAnimationFrame(()=>{
    expose(photo,image,Number(ratio.value))
  })
}
const random=(low,high)=>low+Math.random()*(high-low)
function compositePartner(w,h,image){
  if(chosen===family){
    if(preparedPose===0){
      const height=w*image.height/image.width
      ctx.drawImage(image,0,h-height,w,height)
      return
    }
    // Split only through transparent gutters, keeping each group at its native aspect.
    const size=Math.min(w,h)
    const rows=preparedPose===2?2:1
    const sw=image.width/2,sh=image.height/rows
    for(let col=0;col<2;col++){
      for(let row=0;row<rows;row++){
        const x=col?w-size/2:0
        const y=rows===1?h-size:row*(h-size/2)
        ctx.drawImage(image,col*sw,row*sh,sw,sh,x,y,size/2,size/rows)
      }
    }
    return
  }
  const original=chosen<4&&preparedPose<6
  const columns=original?2:3
  const rows=chosen<4?2:4
  const cellW=image.width/columns,cellH=image.height/rows
  const n=original?chosen:chosen<4?preparedPose-6:preparedPose
  // Weight each side by local contrast without fixing the subject to one corner.
  function detail(x){
    const pixels=ctx.getImageData(x,Math.floor(h*.33),360,Math.floor(h*.62)).data
    let score=1
    for(let i=32;i<pixels.length;i+=68)score+=Math.abs(pixels[i+1]-pixels[i-31])
    return score
  }
  const left=detail(0),right=detail(w-360)
  const onRight=Math.random()<.16+.68*left/(left+right)
  const fullBody=preparedPose>=3
  const size=Math.min(w*random(fullBody ? .34 : .39,.61),h*random(.52,.68))
  const offset=random(fullBody ? .02 : -.045,Math.min(.19,.67-size/w))*w
  const jumping=preparedPose===5
  const bottom=fullBody ? h*(jumping?random(.74,.92):random(.94,.985)) : h+random(.08,.18)*size
  ctx.save()
  ctx.translate(onRight?w:0,0)
  if(onRight)ctx.scale(-1,1)
  ctx.translate(offset+size/2,bottom)
  if(chosen===5&&onRight)ctx.scale(-1,1)
  ctx.rotate(random(-.05,fullBody ? .065 : .13))
  if(fullBody&&!jumping){
    const shadow=ctx.createRadialGradient(0,0,0,0,0,size*.36)
    shadow.addColorStop(0,'#24193355')
    shadow.addColorStop(1,'#24193300')
    ctx.save()
    ctx.scale(1,.14)
    ctx.fillStyle=shadow
    ctx.fillRect(-size/2,-size/2,size,size)
    ctx.restore()
  }
  const row=Math.floor(n/columns),col=n%columns
  // Several hand-drawn sheets have slightly offset gutters.
  const dy=!original && chosen===0?-5:0
  const x0=col*cellW, y0=row?row*cellH+dy:0
  const x1=(col+1)*cellW
  const y1=row===rows-1?image.height:(row+1)*cellH+dy
  // Match illumination against a patch of the unfiltered scene under the character.
  const side=Math.round(size*.76)
  const cx=onRight?w-offset-size/2:offset+size/2
  const px=Math.max(0,Math.min(w-side,Math.round(cx-side/2)))
  const py=Math.max(0,Math.min(h-side,Math.round(bottom-size*.87)))
  const scene=ctx.getImageData(px,py,side,side).data
  const ambient=[0,0,0]
  let count=0
  for(let i=0;i<scene.length;i+=124){
    for(let j=0;j<3;j++)ambient[j]+=scene[i+j]
    count++
  }
  const light=ambient.map(v=>v/count)
  const luminance=.299*light[0]+.587*light[1]+.114*light[2]
  const gain=Math.max(.63,Math.min(1.08,.95+(luminance-134)*.0029))
  const width=Math.round(size)
  const layer=typeof OffscreenCanvas==='function'?new OffscreenCanvas(width,width):document.createElement('canvas')
  layer.width=layer.height=width
  const brush=layer.getContext('2d',{willReadFrequently:true})
  brush.drawImage(image,x0,y0,x1-x0,y1-y0,0,0,width,width)
  const pixels=brush.getImageData(0,0,width,width)
  const a=pixels.data
  for(let i=0;i<a.length;i+=4){
    // Doubao's generated poses have a translucent matte. The original bear pose is clean.
    if(chosen===5&&preparedPose!==3){
      const edge=Math.max(0,Math.min(1,(a[i+3]-190)/56))
      a[i+3]=255*edge*edge*(3-2*edge)
    }
    if(!a[i+3])continue
    const gray=.299*a[i]+.587*a[i+1]+.114*a[i+2]
    for(let j=0;j<3;j++){
      a[i+j]=(.84*a[i+j]+.16*gray)*gain+.07*luminance+.14*(light[j]-luminance)
    }
  }
  brush.putImageData(pixels,0,0)
  ctx.drawImage(layer,-size/2,-size,size,size)
  ctx.restore()
}
function lightEffects(w,h){
  ctx.save()
  ctx.translate(60,60)
  ctx.beginPath()
  ctx.rect(0,0,w,h)
  ctx.clip()
  ctx.globalCompositeOperation='screen'
  const palette=[
    ['#ff5222','#ffb644','#ffe59b'],
    ['#ff7396','#ffbc88','#fff2e2'],
    ['#bdbdbd','#dedede','#ffffff'],
    ['#6cd6da','#81eed1','#f6ffe9'],
    ['#cf5217','#fc983a','#ffefb8'],
    ['#ff4522','#fc943b','#ffe6af'],['#ffac38','#ffd37b','#fff5c0'],
    ['#5299bf','#73baba','#f6eac8'],['#d760fb','#ff849e','#ffe9cb'],
    ['#fa883c','#eee897','#dfeeff'],['#ffbecf','#ffefbb','#fffaf8'],
    ['#ff863a','#ffb657','#faf6b1'],['#f72758','#ffa750','#94cfff'],
    ['#ab7dfb','#ffa4f2','#fff4ff'],['#ecd2ae','#f4d88a','#fffaef']
  ][index]
  function glow(cx,cy,rx,ry,angle,color,strength,ring=false){
    ctx.save()
    ctx.translate(cx,cy)
    ctx.rotate(angle)
    ctx.scale(rx,ry)
    const g=ctx.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,ring?color+'18':color)
    g.addColorStop(ring ? .84 : .45,ring?color+'ac':color+'75')
    g.addColorStop(1,color+'00')
    ctx.globalAlpha=strength*leak
    ctx.fillStyle=g
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  // Edge leaks, lens flare or a combination of both.
  const leak=[.86,.57,.69,.64,.94,.88,.71,.48,1,.61,.45,.62,1,.95,.38][index]
  const kind=Math.random()
  if(kind<.39+.51*leak){
    const side=Math.random()<.5?0:w,top=random(0,h)
    const angle=random(-.35,.35),width=random(.18,.54)*w
    glow(side,top,width,h*random(.42,1.2),angle,palette[0],random(.55,.98))
    glow(side,top+h*random(-.22,.22),width*random(.18,.62),h*.63,angle,palette[1],random(.48,.94))
    if(Math.random()<.5)glow(side,top,width*.09,h*.48,angle,palette[2],.85)
  }
  if(kind>.64-.42*leak){
    const cx=random(.05,.95)*w,cy=random(-.06,.21)*h
    const radius=random(.25,.58)*w
    glow(cx,cy,radius,radius,0,palette[1],random(.48,.84))
    glow(cx,cy,radius*.36,radius*.36,0,palette[2],.94)
    glow(cx,cy,w*.52,h*.024,random(-.2,.2),palette[2],.42)
    const count=Math.floor(random(2,6))
    for(let n=0;n<count;n++){
      const k=random(.3,1.86),r=random(.018,.112)*w
      glow(cx+(w/2-cx)*k,cy+(h/2-cy)*k,r,r,0,palette[n%3],random(.12,.34),n%2===0)
    }
  }
  ctx.restore()
}
function finish(){
  const w=canvas.width,h=canvas.height
  const pixels=ctx.getImageData(0,0,w,h)
  const a=pixels.data
  const film=films[index]
  const grain=film.grain*random(.75,1.35)
  const vignette=film.vignette*random(.6,1.5)
  const exposure=film.exposure*random(.94,1.07)
  const contrast=film.contrast*random(.96,1.04)
  const saturation=film.saturation*random(.94,1.06)
  const tint=film.tint
  const warmth=random(.55,1.55)
  let i=0
  function processRows(){
    const end=typeof document==="undefined"?a.length:Math.min(i+4*w*86,a.length)
    for(;i<end;i+=4){
      const u=(i/4%w)*2/w-1,v=i/a.length*2-1
      const noise=(Math.random()-.5)*grain
      const gain=exposure*(1-(u*u+v*v)*vignette)
      const gray=.299*a[i]+.587*a[i+1]+.114*a[i+2]
      for(let j=0;j<3;j++){
        const channel=gray+(a[i+j]-gray)*saturation
        a[i+j]=((channel-128)*contrast+128+tint[j]*warmth)*gain+noise
      }
    }
    if(i<a.length){
      pending=requestAnimationFrame(processRows)
      return
    }
    canvas.width=w+120
    canvas.height=h+300
    drawFrame(ctx,stock,canvas.height)
    ctx.putImageData(pixels,60,60)
    lightEffects(w,h)
    complete()
  }
  processRows()
}
function expose(photo,image,aspect){
    const w=1080,h=Math.round(w*aspect)
    canvas.width=w
    canvas.height=h
    const scale=Math.max(w/photo.width,h/photo.height)
    ctx.fillStyle='#fff'
    ctx.fillRect(0,0,w,h)
    ctx.drawImage(photo,(w-photo.width*scale)/2,(h-photo.height*scale)/2,photo.width*scale,photo.height*scale)
    if(image)compositePartner(w,h,image)
    const blur=films[index].blur
    if(blur){
      ctx.save()
      ctx.filter='blur('+blur+'px)'
      ctx.drawImage(canvas,0,0)
      ctx.restore()
    }
    finish()
}
function complete(){
  if(state==='retaking')return printShot(true)
  shutter.disabled=false
}
// Reuse the same drawing routines in browsers that cannot run an offscreen canvas.
function filmThread(){
  self.canvas=new OffscreenCanvas(1,1)
  self.ctx=canvas.getContext('2d',{willReadFrequently:true})
  self.texture=new OffscreenCanvas(160,160)
  let job,source
  self.complete=()=>{
    const frame=canvas.transferToImageBitmap()
    postMessage({job,frame},[frame])
  }
  self.onunhandledrejection=()=>postMessage({failed:true})
  self.onmessage=async({data})=>{
    if(data.texture){
      texture.getContext('2d').drawImage(data.texture,0,0)
      data.texture.close()
      return
    }
    if(data.file){
      source?.then(old=>old.close())
      source=createImageBitmap(data.file)
      return
    }
    const photo=await source
    job=data.job
    self.index=data.index
    self.stock=data.stock
    self.chosen=data.chosen
    self.preparedPose=data.preparedPose
    expose(photo,data.image,data.aspect)
    data.image?.close()
  }
}
function startRenderer(){
  if(!window.Worker||!window.OffscreenCanvas||!window.createImageBitmap)return
  const parts=['const family='+family+',films='+JSON.stringify(films)+',stocks='+JSON.stringify(stocks)+',random='+random.toString(),
    drawFrame,decorate,expose,compositePartner,lightEffects,finish,filmThread,'filmThread()']
  const url=URL.createObjectURL(new Blob([parts.join(';\n')],{type:'text/javascript'}))
  try{
    const worker=new Worker(url)
    createImageBitmap(texture).then(bitmap=>worker.postMessage({texture:bitmap},[bitmap]))
    worker.onmessage=({data})=>{
      if(data.failed){worker.onerror();return}
      if(data.job===version){
        canvas.width=data.frame.width
        canvas.height=data.frame.height
        ctx.drawImage(data.frame,0,0)
        complete()
      }
      data.frame.close()
    }
    worker.onerror=()=>{
      worker.terminate()
      renderer=null
      if(state==='ready'||state==='retaking')prepare()
    }
    return worker
  }catch{return null}
  finally{URL.revokeObjectURL(url)}
}
let renderer=startRenderer()
// Left edge, right edge and centerline of each slot on a 200-unit camera.
const printSlots=[
  [43,167,173],[47,148,174],[31,159,173],[54,155,176],[48,151,176],
  [40,175,169],[37,160,173],[27,167,170],[52,161,174],[42,159,176],
  [36,158,178],[44,168,160],[46,159,159],[32,160,160],[42,161,168]
]
function positionPrint(){
  const [left,right,y]=printSlots[index]
  const sheetWidth=(right-left-6)/200
  paper.style.left=(left+3)/2+'%'
  paper.style.top=y/2+'%'
  paper.style.width=sheetWidth*100+'%'
  paper.style.setProperty('--zoom',.76/sheetWidth)
  const stage=$('#stage').getBoundingClientRect()
  const actions=$('#actions').getBoundingClientRect()
  const width=machine.offsetWidth
  const height=width*(.95+.78*canvas.height/canvas.width)
  const room=actions.top-stage.top-25
  const scale=Math.min(1,room/height)
  machine.style.setProperty('--lift',Math.max(0,(room-height*scale)/2)+'px')
  machine.style.setProperty('--scale',scale)
}
window.addEventListener('resize',()=>{
  if(state==='printing'||state==='done')positionPrint()
})
shutter.onclick=()=>{
  if(shutter.disabled)return
  if(state==='done')return leavePrint(true)
  if(state==='ready')printShot(false)
}
function printShot(repeat){
  machine.getAnimations().forEach(a=>a.cancel())
  if(partner&&chosen!==family){
    previousPartner=chosen
    const recent=poseHistory[chosen]
    recent.unshift(preparedPose)
    recent.length=Math.min(recent.length,3)
  }
  machine.append(paper)
  const from=$('nav [aria-pressed=true] .camera').getBoundingClientRect()
  const to=machine.getBoundingClientRect()
  positionPrint()
  const speed=[1,.91,1.04,.94,1.22,.98,.85,1.08,1.13,.9,.96,1.09,1.06,1.14,.93][index]
  paper.style.setProperty('--motor',1.65*speed+'s')
  paper.style.setProperty('--develop',2.12*speed+'s')
  mode('printing','正在显影…')
  if(!repeat&&!reduced.matches){
    const dx=Math.max(-to.width/2,Math.min(to.width/2,from.left+from.width/2-to.left-to.width/2))
    machine.animate([
      {transform:'translate('+dx+'px,'+(from.top-to.top)+'px) scale('+from.width/to.width+')'},
      {transform:'translateY(var(--lift)) scale(var(--scale))'}
    ],{duration:400,easing:'cubic-bezier(.19,.8,.22,1)'})
  }
  const animations=paper.getAnimations({subtree:true})
  Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
    mode('done',partner===1?'抽到了 '+(chosen===family?'隐藏款全家福':names[chosen])+'！':'')
  })
  effects.shoot(index,speed)
}
again.onclick=()=>leavePrint(false)
async function leavePrint(repeat){
  if(state!=='done'||again.disabled)return
  shutter.disabled=again.disabled=save.disabled=true
  effects.play('paper')
  if(!reduced.matches){
    await paper.animate([{transform:getComputedStyle(paper).transform},{opacity:0,transform:'translateY(22%) rotate(-7deg) scale(1.15)'}],{duration:240,easing:'ease-in'}).finished
  }
  again.disabled=save.disabled=false
  if(repeat)mode('retaking','准备重拍…')
  else mode('ready','')
  prepare()
}
save.onclick=async()=>{
  const filePath=canvas.toDataURL('image/jpeg',.95)
  const bridge=window.xhs?.miniTool
  if(bridge?.saveImageToPhotosAlbum){
    save.disabled=true
    try{
      await bridge.saveImageToPhotosAlbum({filePath})
      $('#tip').textContent='已保存到相册'
    }catch{
      $('#tip').textContent='保存失败，请检查相册权限后重试'
    }finally{save.disabled=false}
  }else{
    const link=document.createElement('a')
    link.href=filePath
    link.download='咔嚓-'+Date.now()+'.jpg'
    link.click()
    $('#tip').textContent='请在浏览器下载记录中查看'
  }
}
select(0)

