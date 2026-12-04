"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Globe2, BookOpen, Clapperboard, Sprout, Wheat, Network, ShoppingBag, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import PerceptionSequence from "./components/PerceptionSequence";
import PlatformArt from "./components/PlatformArt";

const platforms=[
 {number:"01",name:"Ascenders Hub",label:"THE NETWORK",description:"A curated global constellation of people, organizations, projects and shared opportunities.",href:"/hub",Icon:Globe2},
 {number:"02",name:"Ascenders Academy",label:"THE KNOWLEDGE",description:"Structured learning, practical education and knowledge exchange across disciplines.",href:"/academy",Icon:BookOpen},
 {number:"03",name:"Ascenders Media",label:"THE STORIES",description:"Films, interviews, poetry, music and stories from farms, kitchens, studios and communities worldwide. Discover established and emerging voices across disciplines.",href:"/media",Icon:Clapperboard}
];

function SacredGeometry(){
 return <div className="ascGeometry" aria-hidden="true"><svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="ascCore"><stop offset="0" stopColor="#f9d48a" stopOpacity=".14"/><stop offset="1" stopColor="#f9d48a" stopOpacity="0"/></radialGradient><linearGradient id="ascLine" x1="0" y1="0" x2="800" y2="800"><stop stopColor="#f1c66b" stopOpacity=".12"/><stop offset=".5" stopColor="#eac476" stopOpacity=".77"/><stop offset="1" stopColor="#f1c66b" stopOpacity=".13"/></linearGradient></defs>
 <circle cx="400" cy="400" r="390" fill="url(#ascCore)"/>
 <g stroke="url(#ascLine)" strokeWidth="1">
 <circle cx="400" cy="400" r="348"/><circle cx="400" cy="400" r="308"/><circle cx="400" cy="400" r="230"/><circle cx="400" cy="400" r="154"/>
 <g className="ascOrbitA"><circle cx="400" cy="246" r="154"/><circle cx="533.368" cy="323" r="154"/><circle cx="533.368" cy="477" r="154"/><circle cx="400" cy="554" r="154"/><circle cx="266.632" cy="477" r="154"/><circle cx="266.632" cy="323" r="154"/></g>
 <g className="ascOrbitB" strokeOpacity=".75"><path d="M400 85 672.8 557.5H127.2Z"/><path d="M400 715 127.2 242.5H672.8Z"/><path d="M400 85 400 715M127.2 242.5 672.8 557.5M672.8 242.5 127.2 557.5"/></g>
 <g className="ascOrbitC" strokeOpacity=".45"><circle cx="400" cy="400" r="365" strokeDasharray="4 18"/><circle cx="400" cy="400" r="280" strokeDasharray="2 12"/></g>
 </g>
 <circle cx="400" cy="400" r="10" stroke="#f1d692" strokeWidth="1.5"/><circle cx="400" cy="400" r="3" fill="#f1d692" className="ascPulse"/>
 </svg></div>
}
const heroSlides=[
 {label:"THE ASCENDERS CLUB / A GLOBAL COLLECTIVE",lead:"WE RISE",accent:"together.",copy:"A global movement cultivating a regenerative civilization. Restore the land, nourish communities and connect humanity beyond borders."},
 {label:"01 / CLIMATE",lead:"RESTORE",accent:"the land.",copy:"Regenerative agriculture, healthy soils and biodiversity can help restore living ecosystems.",Icon:Sprout},
 {label:"02 / HUNGER",lead:"NOURISH",accent:"communities.",copy:"Help communities grow their own food, share practical knowledge and build resilient local economies.",Icon:Wheat},
 {label:"03 / ISOLATION",lead:"CONNECT",accent:"beyond borders.",copy:"Bring changemakers together across geographical and collaborative barriers. Share ideas, resources and initiatives.",Icon:Network},
 {label:"NO MAN LEFT BEHIND",lead:"ONE MOVEMENT",accent:"two dimensions.",copy:"Digital platforms connect people and knowledge. Our physical vision brings collaboration into regenerative farms, community food systems and educational spaces."},
 {label:"ASCENDERS APPAREL / SHOP",lead:"DARE TO",accent:"change the world.",copy:"People. Place. Planet. Discover the Ascenders Apparel collection and support the movement.",Icon:ShoppingBag,shop:true}
];
export default function Home(){
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const [motionOverride,setMotionOverride]=useState(false);
 const [hovered,setHovered]=useState(false);
 const [visible,setVisible]=useState(true);
 const slide=heroSlides[active];
 const go=(step:number)=>{setPaused(true);setActive(i=>(i+step+heroSlides.length)%heroSlides.length);};
 const reduceMotion=useReducedMotion();
 useEffect(()=>{const sync=()=>setVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return()=>document.removeEventListener("visibilitychange",sync);},[]);
 useEffect(()=>{if(paused||hovered||!visible||(reduceMotion&&!motionOverride))return;const timer=window.setInterval(()=>setActive(i=>(i+1)%heroSlides.length),8000);return()=>window.clearInterval(timer);},[paused,hovered,visible,reduceMotion,motionOverride]);
 const transition=(delay:number)=>({duration:reduceMotion?0:.85,delay:reduceMotion?0:delay});
 return <main className="ascEditorialPage ascEditorialHome">
  <section className="ascHero">
   <div className="ascDottedField" aria-hidden="true"/>
   <SacredGeometry/>
   <div className="ascHeroContent">
    <div role="region" aria-roledescription="carousel" aria-label="The Ascenders mission" id="what-is-ascenders" onPointerEnter={e=>{if(e.pointerType==="mouse")setHovered(true);}} onPointerLeave={()=>setHovered(false)} onFocusCapture={e=>{if(e.target.matches(":focus-visible")&&!e.currentTarget.contains(e.relatedTarget as Node))setPaused(true);}} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(e.key==="ArrowRight"?1:-1);}}}>
     <AnimatePresence mode="wait" initial={false}>
      <motion.div key={active} initial={{opacity:0,x:reduceMotion?0:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduceMotion?0:-20}} transition={{duration:reduceMotion?0:.28}} drag="x" dragConstraints={{left:0,right:0}} dragElastic={.12} onDragEnd={(_,info)=>{if(Math.abs(info.offset.x)>45)go(info.offset.x<0?1:-1);}} style={{touchAction:"pan-y",minHeight:"clamp(260px,32vw,390px)",display:"flex",flexDirection:"column",justifyContent:"center"}} aria-live={paused?"polite":"off"} role="group" aria-roledescription="slide" aria-label={`${active+1} of ${heroSlides.length}`}>
       <div style={{display:"flex",alignItems:"center",gap:14}}>{slide.Icon?<slide.Icon size={42} strokeWidth={1.3} aria-hidden="true"/>:<Image src="/logo.PNG" alt="" width={58} height={58} style={{objectFit:"contain",filter:"drop-shadow(0 0 14px #e2b95e70)"}}/>}<p className="ascKicker">{slide.label}</p></div>
       <h1 style={active===0?undefined:{fontSize:"clamp(2.5rem,6.5vw,6rem)",overflowWrap:"anywhere"}}>{slide.lead}<br/><em>{slide.accent}</em></h1>
       <p className="ascHeroIntro">{slide.copy}</p>
      </motion.div>
     </AnimatePresence>
     <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap",margin:"12px 0 20px"}}>
      <button type="button" aria-label="Previous slide" onClick={()=>go(-1)} style={{border:"1px solid currentColor",borderRadius:"50%",width:38,height:38,background:"transparent",color:"inherit",cursor:"pointer",display:"inline-grid",placeItems:"center"}}><ChevronLeft size={19} strokeWidth={1.5} aria-hidden="true"/></button>
      {heroSlides.map((item,i)=><button key={item.label} type="button" aria-label={`Go to slide ${i+1}: ${item.lead}`} aria-current={i===active?"true":undefined} onClick={()=>{setPaused(true);setActive(i);}} style={{padding:8,background:"transparent",border:0,color:"inherit",cursor:"pointer"}}><span style={{display:"block",width:i===active?24:8,height:3,borderRadius:3,background:"currentColor",opacity:i===active?1:.4}}/></button>)}
      <button type="button" aria-label="Next slide" onClick={()=>go(1)} style={{border:"1px solid currentColor",borderRadius:"50%",width:38,height:38,background:"transparent",color:"inherit",cursor:"pointer",display:"inline-grid",placeItems:"center"}}><ChevronRight size={19} strokeWidth={1.5} aria-hidden="true"/></button>
      <button type="button" aria-label={paused||(reduceMotion&&!motionOverride)?"Play slideshow":"Pause slideshow"} onClick={()=>{if(paused||(reduceMotion&&!motionOverride)){setMotionOverride(true);setPaused(false);}else setPaused(true);}} style={{border:"1px solid currentColor",borderRadius:"50%",width:38,height:38,background:"transparent",color:"inherit",cursor:"pointer",flexShrink:0,display:"inline-grid",placeItems:"center"}}>{paused||(reduceMotion&&!motionOverride)?<Play size={16} strokeWidth={1.5} aria-hidden="true"/>:<Pause size={16} strokeWidth={1.5} aria-hidden="true"/>}</button><span style={{fontSize:12,opacity:.65,marginLeft:4}}>{String(active+1).padStart(2,"0")} / {String(heroSlides.length).padStart(2,"0")}</span>
     </div>
    </div>
    <motion.div className="ascActions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={transition(.45)}>
     {"shop" in slide && slide.shop?<Link className="ascButton" href="https://shop.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Shop the collection <ArrowUpRight aria-hidden="true"/></Link>:<Link className="ascButton" href="https://hub.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Explore Ascenders Hub <ArrowUpRight aria-hidden="true"/></Link>}
     <Link className="ascButton ascButtonOutline" href="/about#our-philosophy">Discover our philosophy <ArrowRight aria-hidden="true"/></Link>
    </motion.div>
   </div>
   <div className="ascHeroFooter"><span>THE ASCENDERS CLUB</span><span>CONNECT / COLLABORATE / CULTIVATE</span><span>ONE WORLD · MANY PATHS</span></div>
  </section>
  <section className="ascAlt ascSection" id="platforms" style={{paddingBlock:"clamp(32px,5vw,64px)"}}>
   <div className="ascWrap"><div className="ascHeading"><div><p className="ascOverline">ONE COMMUNITY / THREE EXPERIENCES</p><h2>A universe of <em>possibility.</em></h2></div><p>Three interconnected experiences bring people, knowledge and stories together. Discover one interest and encounter a world beyond it.</p></div>
    <div className="ascPlatformPanels">{platforms.map(({number,name,label,description,href,Icon},i)=><article className={"ascPlatformPanel ascPlatformPanel"+i} key={name}><Link className="ascPlatformInside" href={["/hub","/academy","/media"].includes(href)?("https://"+href.slice(1)+".theascendersclub.com/"):href} target="_blank" rel="noopener noreferrer"><div className="ascPlatformCopy"><span className="ascPlatformIndex">{number} / 03 <Icon size={16} strokeWidth={1.4}/></span><span className="ascOverline">{label}</span><h3>{name}</h3><p>{description}</p><span className="ascPlatformAction">Explore platform <ArrowUpRight size={17}/></span></div><PlatformArt kind={i}/></Link></article>)}</div>
   </div>
  </section>
  <PerceptionSequence/>
  <section className="ascWrap ascSection ascSplit ascEditorialSplit" style={{paddingBlock:"clamp(28px,4vw,48px)",rowGap:16,height:"auto",minHeight:0,gridTemplateRows:"auto",alignContent:"start",overflow:"visible"}}><div><p className="ascOverline">BEYOND DISCIPLINES / BEYOND BORDERS</p><h2>For those who <em>create change.</em></h2></div><div><p>Community builders, artists, scientists, educators, entrepreneurs, and stewards of nature. This is a place for individuals and organizations united not by prestige, but by purpose.</p><Link className="ascButton" href="/contact">Collaborate with us <ArrowUpRight aria-hidden="true"/></Link></div></section>
  <section className="ascClosing"><div className="ascWrap"><p className="ascOverline">THE FUTURE IS COLLECTIVE</p><h2>Become part of<br/><em>what comes next.</em></h2><p>Bring your knowledge, your creativity or your initiative. There is a place for you in what we are building.</p><Link className="ascButton" href="https://hub.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Discover Ascenders Hub <ArrowUpRight aria-hidden="true"/></Link></div></section>
 </main>;
}