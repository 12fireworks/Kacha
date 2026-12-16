const effects=(()=>{
  const toggle=document.querySelector('#sound')
  const clips={}
  const active=new Set()
  let audio,master,enabled=true,last=-Infinity
  function init(){
    if(audio||!window.AudioContext)return
    try{audio=new AudioContext({latencyHint:'interactive'})}catch{return}
    master=audio.createGain()
    master.connect(audio.destination)
    master.gain.value=enabled?1:0
    // Bake the envelopes once. Each sound has a short attack and a silent tail.
    const rate=24000
    let seed=14
    function bake(name,duration,sample){
      const clip=audio.createBuffer(1,Math.ceil(rate*duration),rate)
      const a=clip.getChannelData(0)
      let low=0
      for(let i=0;i<a.length;i++){
        const t=i/rate
        seed=seed*16807%2147483647
        const n=2*seed/2147483647-1
        low+=.22*(n-low)
        a[i]=sample(t,low,n-low)*Math.min(1,t/.001,(duration-t)/.006)
      }
      clips[name]=clip
    }
    const wave=x=>Math.sin(2*Math.PI*x)
    const knock=(t,n,f)=>t<0?0:Math.min(1,t*1800)*Math.exp(-t*104)*(.32*wave(f*t)+.25*wave(f*2.19*t)+n*.48)
    bake('key',.085,(t,l,n)=>.38*knock(t,n,670))
    bake('switch',.125,(t,l,n)=>.45*knock(t,n,420)+.29*knock(t-.042,n,795))
    bake('paper',.22,(t,l,n)=>wave(2.27*t)**2*(.18*l+.032*n)*(.74+.26*wave(12*t)))
    bake('pop',.115,t=>.105*wave(430*t+1270*t*t)*Math.exp(-t*28)*Math.min(1,t*220))
    bake('snap',.235,(t,l,n)=>.83*knock(t,n,375)+.41*knock(t-.017,n,1280)+.7*knock(t-.076,n,245)+.36*knock(t-.089,n,690))
    bake('motor',1.65,(t,l,n)=>{
      const fade=Math.min(1,t/.12,(1.65-t)/.14)
      const phase=117*t+3*Math.exp(-t*17)+.09*wave(4*t)-4*Math.exp((t-1.65)*14)
      const rollers=.016*wave(phase)+.009*wave(phase*2)+.005*wave(phase*5)
      const rustle=(.097*l+.018*n)*(.68+.21*wave(2.3*t)+.12*wave(19*t))
      return fade*(rollers+rustle)+.23*knock(t-.08,n,350)+.15*knock(t-1.57,n,280)
    })
    bake('stop',.11,(t,l,n)=>.42*knock(t,n,281)+.18*knock(t-.018,n,450))
  }
  function play(name,delay=0,speed=1){
    if(!enabled||!audio||audio.state!=='running')return
    if(['key','paper','switch','pop'].includes(name)){
      if(audio.currentTime-last<.078)return
      last=audio.currentTime
    }
    const source=audio.createBufferSource()
    source.buffer=clips[name]
    source.playbackRate.value=speed
    source.connect(master)
    active.add(source)
    source.onended=()=>{source.disconnect();active.delete(source)}
    source.start(audio.currentTime+delay)
  }
  function shoot(index,speed){
    const pitch=[1,1.24,.8,1.18,.68,1.05,1.36,.72,.89,1.13,.97,.82,1.2,1.08,.94][index]
    play('snap',0,pitch)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      play('motor',.32,1/speed)
      play('stop',.32+1.65*speed,pitch)
    }
  }
  function unlock(){
    init()
    if(enabled&&audio?.state==='suspended')audio.resume().catch(()=>{})
  }
  document.addEventListener('pointerdown',unlock,true)
  document.addEventListener('keydown',unlock,true)
  document.addEventListener('click',e=>{
    if(e.target.closest('button.dial,.pages button,#picker button,#prev,#next,#help,#ok,#save,#upload'))play('key')
  },true)
  toggle.onclick=()=>{
    enabled=!enabled
    toggle.setAttribute('aria-pressed',enabled)
    if(!audio)return
    master.gain.setTargetAtTime(enabled?1:0,audio.currentTime,.004)
    if(!enabled)for(const source of active)source.stop(audio.currentTime+.022)
    else{unlock();play('key')}
  }
  // Avoid paying device startup cost on the shutter frame.
  window.addEventListener('load',()=>setTimeout(init,0))
  return {play,shoot}
})()
