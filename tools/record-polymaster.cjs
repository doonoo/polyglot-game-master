const fs=require('node:fs'),{chromium}=require('playwright'),{pathToFileURL}=require('node:url')
const courses=[['French','fr','jazz'],['Portuguese','pt','bossa'],['Arabic','ar','funk']]
fs.mkdirSync('takes',{recursive:true})
async function capture([target,code,song]){
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling']})
 try{
 const ctx=await b.newContext({viewport:{width:432,height:864},deviceScaleFactor:2,isMobile:true,hasTouch:true,recordVideo:{dir:'takes',size:{width:864,height:1728}}})
 const page=await ctx.newPage(),video=page.video(),wait=ms=>page.waitForTimeout(ms)
 page.on('pageerror',e=>console.log(target,e.message.slice(0,160)))
 await page.addInitScript(track=>{
  window.__PGM_TEST=true;window.__TALE_FORCE=true;window.__WD_FORCE=true
  localStorage.setItem('pgm-track',track)
  const connect=AudioNode.prototype.connect
  window.recordings=[]
  AudioNode.prototype.connect=function(to,...more){
   const value=connect.call(this,to,...more)
   if(to===this.context.destination){
    const out=this.context.createMediaStreamDestination()
    connect.call(this,out)
    const recorder=new MediaRecorder(out.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:192000})
    const parts=[]
    recorder.ondataavailable=e=>parts.push(e.data)
    const result=new Promise(resolve=>recorder.onstop=()=>{const f=new FileReader();f.onload=()=>resolve(f.result.split(',')[1]);f.readAsDataURL(new Blob(parts))})
    recordings.push({recorder,result});recorder.start()
   }
   return value
  }
 },song)
 await page.goto(pathToFileURL(process.cwd()+'/www/index.html').href)
 await page.waitForFunction(()=>window.__story&&window.__study,null,{timeout:9000})
 await page.selectOption('#targetSel',target,{timeout:5000})
 await wait(450)
 await page.evaluate(({target,code})=>{
   __mc.setMC(true)
   __story.syStart({key:__story.syStages(code,'A1')[0].key,lv:'A1',target,native:'English'})
 },{target,code})
 await wait(300)
 await page.evaluate(song=>{const player=__chip.Chip;player.setVol(.8);player.preview(song)},song)
 const start=Date.now()
 const log=[]
 for(let i=0;i<19&&Date.now()-start<43000;i++){
  await wait(500)
  const s=await page.evaluate(()=>{
   const ev=window.__study.ev, $=q=>Array.from(document.querySelectorAll(q)).find(x=>x.getClientRects().length&&!x.disabled)
   const P=window.__tale.P,st=P?.steps?.[P.i],ch=ev('S?.current?.challenge')
   let button
   if($('[data-tl]')&&st?.tiles){
    const key=ev('tlWord(TLP.steps[TLP.i].l[TL_COL[TLP.ctx.code]])')
    button=$('[data-tl="'+st.tiles.findIndex(t=>t.w===key)+'"]')
   }else button=$('.tl-next')||$('#tlGate button')||$('[data-wdgo]')
   if(!button&&$('#tiles .tile')){
    button=Array.from(document.querySelectorAll('#tiles .tile')).find(v=>v.getClientRects().length&&ev('gradeLocal(S,S.current.challenge,'+JSON.stringify(v.textContent)+',false).correct'))
   }
   const r=button?.getBoundingClientRect()
   return {line:document.body.innerText.slice(0,320),tap:r?[r.x+r.width/2,r.y+r.height/2]:null,kind:button?.className,game:ch?.game,track:__chip.Chip.current(),points:ev('S?.stats.correct')}
  })
  log.push([Date.now()-start,s]);console.log(code,Date.now()-start,s.kind,s.game,s.points,s.track,s.line.slice(0,65))
  if(!s.tap){console.log('Paused',code,s.line);await wait(2500);break}
  await wait(s.kind.includes('next')?1020:1490)
  await page.touchscreen.tap(...s.tap)
 }
 await wait(700)
 fs.writeFileSync('takes/'+code+'.json',JSON.stringify(log))
 if(!log.some(([,s])=>s.points>=1)) throw Error('No completed round: '+target)
 const sound=await page.evaluate(async()=>{for(const v of recordings)v.recorder.stop();return Promise.all(recordings.map(v=>v.result))})
 if(!sound.length) throw Error('Missing music: '+target)
 sound.forEach((v,i)=>fs.writeFileSync('takes/'+code+i+'.opus.webm',Buffer.from(v,'base64')))
 await ctx.close()
 fs.renameSync(await video.path(),'takes/'+code+'.webm')
 }finally{await b.close()}
}
;(async()=>{await Promise.all(courses.map(capture))})().catch(e=>{console.error(e);process.exitCode=1})
