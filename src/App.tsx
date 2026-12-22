import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, Heart, Music2, Pause, Play, RotateCcw, Sparkles, Star, Volume2, VolumeX } from 'lucide-react';
import { CONFIG } from './config';

type Scene = 'welcome'|'year'|'letter'|'message'|'interactive'|'game'|'surprises'|'final';
const letter = [
  'حبيبتي وروحي وعيوني، يا جميلتي، قبل لا تنتهي 2026 وندخل 2027، أريدج تعرفين إنج أحلى شي صار بحياتي، وأحلى صدفة جمعتني بيج، ومهما تمر السنين وتتغير الأيام، تبقين إنتِ أجمل أقداري وأغلى إنسانة بقلبي.',
  'راح تخلص سنة وتبدي سنة جديدة، بس حبي إلج ما يتغير، بالعكس كل يوم يمر أحبج أكثر من اللي قبله، ويا بعد روحي أتمنى 2027 تكون سنة فرح إلج، تتحقق بيها كل أمنياتج، وما أشوف بعيونج غير السعادة.',
  'أتمنى أبدي وياج هالسنة، وأكمل وياج كل السنين الجاية، ونكون سوه بكل ليلة رأس سنة، ونضحك سوه بكل عيد، وكل يوم أگدر أگولج بيه أحبج أكثر من البارحة.',
  'يا حلوة عيوني، يا جميلتي، إذا عندي أمنية وحدة قبل دخول 2027، فهي إنج تبقين إلي، وما يجي يوم أشوف بيه الدنيا بدونج، وكل عام وإنتِ حبيبتي، وفرحتي، وأجمل شي بعمري، أحبج هالسنة، وبالسنة الجاية، وبكل سنة تجي يا بعد كلبي إنتِ ❤️.'
];
const scenes: Scene[] = ['welcome','year','letter','message','interactive','game','surprises','final'];
const labels = ['البداية','2027','الظرف','رسالتي','نجومنا','قلوب','مفاجآت','النهاية'];

function App() {
  const [scene,setScene] = useState<Scene>('welcome');
  const [musicStarted,setMusicStarted] = useState(false);
  const [musicError,setMusicError] = useState(false);
  const [letterOpen,setLetterOpen] = useState(false);
  const [typed,setTyped] = useState(false);
  const [expanded,setExpanded] = useState(false);
  const [collected,setCollected] = useState<number[]>([]);
  const [revealed,setRevealed] = useState<number[]>([]);
  const [toast,setToast] = useState('');
  const [showPlayer,setShowPlayer] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const sceneIndex = scenes.indexOf(scene);
  const progress = Math.max(0,sceneIndex)/(scenes.length-1)*100;

  useEffect(()=>{
    if(scene !== 'message' || typed) return;
    const timer = window.setTimeout(()=>setTyped(true), 26000);
    return ()=>window.clearTimeout(timer);
  },[scene,typed]);
  useEffect(()=>{
    if(!toast) return;
    const t=window.setTimeout(()=>setToast(''),2200); return ()=>window.clearTimeout(t);
  },[toast]);

  const start = () => { setMusicStarted(true); setMusicError(false); setShowPlayer(true); setScene('year'); };
  const next = () => setScene(scenes[Math.min(sceneIndex+1,scenes.length-1)]);
  const restart = () => { setScene('welcome'); setLetterOpen(false); setTyped(false); setExpanded(false); setCollected([]); setRevealed([]); setToast(''); };
  const currentYearReached = useMemo(()=>Date.now() >= new Date('2027-01-01T00:00:00').getTime(),[]);
  const floating = useMemo(()=>Array.from({length:22},(_,i)=>({id:i,left:`${(i*37)%100}%`,delay:(i%7)*-.8,duration:14+(i%9),size:10+(i%4)*4,heart:i%3===0})),[]);

  const revealToast = () => setToast(CONFIG.floatingWords[Math.floor(Math.random()*CONFIG.floatingWords.length)]);
  const startMusicAgain = () => { setMusicStarted(true); setShowPlayer(true); setMusicError(false); };

  return <main className="app-shell">
    <div className="ambient-glow glow-one"/><div className="ambient-glow glow-two"/>
    <div className="sky" aria-hidden="true">{floating.map(f=><motion.button key={f.id} className={`floaty ${f.heart?'float-heart':'float-star'}`} style={{left:f.left,fontSize:f.size}} initial={{y:'110vh',opacity:0}} animate={{y:'-15vh',opacity:[0,.7,.45,0],rotate:[0,12,-10,0]}} transition={{duration:f.duration,repeat:Infinity,delay:f.delay,ease:'linear'}} onClick={revealToast} aria-label="اكتشفي رسالة صغيرة">{f.heart?'♥':'✦'}</motion.button>)}</div>
    <header className="topbar"><div className="brand"><span className="brand-mark">♥</span><span>JAMEELA <i>2027</i></span></div><div className="top-actions">{musicStarted&&<button className="music-pill" onClick={()=>setShowPlayer(v=>!v)}><Music2 size={15}/> الأغنية</button>}<span className="tiny-label">MADE WITH LOVE</span></div></header>
    {scene!=='welcome'&&<div className="progress-wrap"><div className="progress-track"><motion.div className="progress-fill" animate={{width:`${progress}%`}}/></div><span>{labels[sceneIndex]}</span></div>}
    <AnimatePresence mode="wait">
      {scene==='welcome'&&<Screen key="welcome"><div className="eyebrow"><Sparkles size={15}/> حكاية صغيرة لبداية سنة جديدة</div><motion.div className="hero-heart" initial={{scale:.6,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.1,type:'spring'}}><span>♥</span><i/></motion.div><motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.35}}>جميلة</motion.h1><motion.p className="hero-line" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>قبل أن تبدأ سنة جديدة...<br/>عندي إلج شيء من قلبي.</motion.p><motion.button className="primary-btn" onClick={start} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:1.2}}>افتحي مفاجأتچ <Heart size={17} fill="currentColor"/></motion.button><p className="hint">لحظة صغيرة... بس معمولة بكل الحب</p></Screen>}
      {scene==='year'&&<Screen key="year"><div className="eyebrow">ولأن كل بداية حلوة تستاهل احتفال</div><motion.div className="year-number" initial={{opacity:0,scale:.5,filter:'blur(12px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} transition={{duration:1.1}}>2027</motion.div><h2 className="gold-heading">سنة جديدة، وأمنية واحدة</h2><p className="lead">أتمنى تبقين وياي بكل السنين.</p><div className="sparkle-row">✦　✧　♥　✧　✦</div><p className="subtle">{currentYearReached?'يا هلا بسنة 2027، ويا هلا بأحلى اسم بيها.':'خلّي هاللحظة تكون بداية أمنيات حلوة.'}</p><button className="primary-btn" onClick={next}>كمّلي المفاجأة <ArrowLeft size={17}/></button></Screen>}
      {scene==='letter'&&<Screen key="letter"><div className="eyebrow">رسالة وصلت من القلب</div><h2>إلچ رسالة، جميلتي</h2><p className="lead">مو كل الكلام ينحچي... بعضه ينكتب.</p><motion.button className={`envelope ${letterOpen?'opened':''}`} onClick={()=>{setLetterOpen(true);setTimeout(()=>setScene('message'),850)}} whileTap={{scale:.97}} aria-label="افتحي الظرف"><div className="env-back"/><div className="env-paper"><Heart size={28} fill="currentColor"/><span>إلى جميلة</span></div><div className="env-flap"/><div className="env-front"/><div className="seal">♥</div></motion.button><p className="hint">اضغطي على الظرف حتى تفتحين رسالتچ</p></Screen>}
      {scene==='message'&&<Screen key="message" wide><div className="eyebrow">من كلبي إلى كلبي</div><h2 className="message-title">حبيبتي... يا جميلتي <span>♥</span></h2><article className="letter-card"><div className="letter-ornament">✦　♥　✦</div>{letter.map((paragraph,i)=><motion.p key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:typed?0:i*2.2,duration:1}}>{typed||expanded?paragraph:<Typewriter text={paragraph} startDelay={i*5200}/>}</motion.p>)}<div className="signature">إلچ وحدچ، بكل حب <b>♥</b></div></article><div className="message-actions"><button className="text-btn" onClick={()=>{setTyped(true);setExpanded(true)}}>عرض الرسالة كاملة</button><button className="primary-btn" onClick={next}>كمّلي رحلتچ <ArrowLeft size={17}/></button></div></Screen>}
      {scene==='interactive'&&<Screen key="interactive"><div className="eyebrow">كل نجمة تخبّي كلمة</div><h2>اختاري نجمة يا جميلة</h2><p className="lead">كل لمسة إلها كلمة حلوة من القلب.</p><div className="star-field">{Array.from({length:12},(_,i)=><motion.button key={i} className="tap-star" style={{left:`${10+(i*29)%80}%`,top:`${8+(i*47)%78}%`}} whileHover={{scale:1.3}} whileTap={{scale:.8,rotate:30}} onClick={()=>setToast(CONFIG.floatingWords[i%CONFIG.floatingWords.length])}><span>{i%4===0?'♥':'✦'}</span></motion.button>)}</div>{toast&&<motion.div className="toast" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>{toast}</motion.div>}<button className="primary-btn" onClick={next}>عندي لعبة صغيرة إلچ <ArrowLeft size={17}/></button></Screen>}
      {scene==='game'&&<Screen key="game"><div className="eyebrow">لعبة صغيرة... بدون استعجال</div><h2>اجمعي قلوبچ</h2><p className="lead">اضغطي على القلوب حتى تكتشفين الرسائل.</p><div className="score"><Heart size={17} fill="currentColor"/> {collected.length} <span>/ 5</span></div><div className="heart-game">{Array.from({length:5},(_,i)=><motion.button key={i} className={`game-heart ${collected.includes(i)?'caught':''}`} style={{'--delay':`${i*.35}s`} as React.CSSProperties} whileTap={{scale:.7}} onClick={()=>{if(!collected.includes(i)){setCollected(v=>[...v,i]);setToast(CONFIG.heartNotes[i]);}}}>{collected.includes(i)?'♥':'♡'}</motion.button>)}</div>{collected.length===5?<motion.div className="game-prize" initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}}>🎁 أحسنتِ! المفاجأة إلچ: تستاهلين كل الحلو بالدنيا.</motion.div>:<p className="hint">كل قلب بيه أمنية حلوة إلچ</p>}<div className="button-row"><button className="ghost-btn" onClick={next}>تجاوزي اللعبة</button><button className="primary-btn" onClick={next}>كمّلي <ArrowLeft size={17}/></button></div></Screen>}
      {scene==='surprises'&&<Screen key="surprises" wide><div className="eyebrow">وبعد عندي إلچ مفاجأة...</div><h2>ثلاث أشياء من كلبي</h2><p className="lead">افتحي كل بطاقة على راحتچ.</p><div className="surprise-grid">{CONFIG.messages.map((m,i)=><motion.button key={m.title} className={`surprise-card card-${i} ${revealed.includes(i)?'revealed':''}`} onClick={()=>setRevealed(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])} whileHover={{y:-5}}><span className="card-icon">{i===0?'✧':i===1?'♡':'∞'}</span><strong>{m.title}</strong><span className="card-copy">{revealed.includes(i)?m.text:'اضغطي حتى تكتشفين'}</span><small>{revealed.includes(i)?'اضغطي للإغلاق':'افتحي البطاقة'}</small></motion.button>)}</div><div className="gift-row"><div className="gift-heading">وهاي أظرف صغيرة مخبّيتها إلچ</div>{CONFIG.hiddenNotes.map((note,i)=><button key={i} className={`mini-gift ${revealed.includes(i+3)?'gift-open':''}`} onClick={()=>{setRevealed(v=>v.includes(i+3)?v.filter(x=>x!==i+3):[...v,i+3]);setToast(note)}}><span>{revealed.includes(i+3)?'💌':'🎁'}</span><small>{revealed.includes(i+3)?'انفتح':'هدية مخفية'}</small></button>)}</div><button className="primary-btn" onClick={next}>لآخر لحظة... <ArrowLeft size={17}/></button></Screen>}
      {scene==='final'&&<Screen key="final"><div className="final-stars">✦　✧　♥　✧　✦</div><div className="eyebrow">وهاي مو النهاية... هاي أمنية</div><motion.div className="final-heart" animate={{scale:[1,1.08,1]}} transition={{duration:2,repeat:Infinity}}>♥</motion.div><h2 className="final-title">كل سنة وإنتِ<br/><em>أجمل أقداري.</em></h2><div className="final-name">جميلتي.. جميلة <span>❤️</span></div><p className="lead">وكل سنة تجي، أتمنى أكون وياج.</p><button className="primary-btn" onClick={restart}><RotateCcw size={17}/> إعادة التجربة</button><p className="hint">انتهت المفاجأة... وبقى الحب</p></Screen>}
    </AnimatePresence>
    {showPlayer&&<div className="player-dock"><div className="player-icon"><Music2 size={16}/></div><div className="player-text"><b>أغنيتچ المختارة</b><span>تستمر وياچ خلال الرحلة</span></div><button onClick={()=>setShowPlayer(false)} aria-label="إخفاء المشغل"><ChevronDown size={18}/></button><iframe ref={playerRef} title="الأغنية المختارة" src={`https://www.youtube-nocookie.com/embed/${CONFIG.songId}?autoplay=1&playsinline=1&enablejsapi=1`} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" onError={()=>setMusicError(true)}/></div>}
    {musicError&&<div className="music-warning"><span>تعذّر تشغيل الأغنية تلقائياً.</span><button onClick={startMusicAgain}><Play size={14}/> حاولي تشغيلها</button><a href={CONFIG.songUrl} target="_blank" rel="noreferrer">فتح YouTube</a></div>}
    {toast&&scene!=='interactive'&&<motion.div className="floating-toast" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>{toast}</motion.div>}
    <footer className="footer"><span>JAMEELA 2027</span><span>صُنعت بكل الحب <Heart size={11} fill="currentColor"/></span></footer>
  </main>;
}
function Screen({children,wide=false}: {children:React.ReactNode;wide?:boolean}) { return <motion.section className={`screen ${wide?'screen-wide':''}`} initial={{opacity:0,y:18,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-12}} transition={{duration:.55,ease:'easeOut'}}>{children}</motion.section>; }
function Typewriter({text,startDelay=0}:{text:string;startDelay?:number}) { const [shown,setShown]=useState(''); useEffect(()=>{let i=0;let timer=window.setTimeout(()=>{const id=window.setInterval(()=>{i++;setShown(text.slice(0,i));if(i>=text.length)window.clearInterval(id);},27);},startDelay);return()=>window.clearTimeout(timer);},[text,startDelay]);return <>{shown}<span className="typing-caret">▍</span></>; }

export default App;
