"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Globe2, BookOpen, Clapperboard } from "lucide-react";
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
export default function Home(){
 const reduceMotion=useReducedMotion();
 const transition=(delay:number)=>({duration:reduceMotion?0:.85,delay:reduceMotion?0:delay});
 return <main className="ascEditorialPage ascEditorialHome">
  <section className="ascHero">
   <div className="ascDottedField" aria-hidden="true"/>
   <SacredGeometry/>
   <div className="ascHeroContent">
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={transition(0)} style={{display:"flex",alignItems:"center",gap:14}}>
     <Image src="/logo.PNG" alt="" width={58} height={58} style={{objectFit:"contain",filter:"drop-shadow(0 0 14px #e2b95e70)"}}/>
     <p className="ascKicker">THE ASCENDERS CLUB <span style={{opacity:.48}}> / </span> A GLOBAL COLLECTIVE</p>
    </motion.div>
    <motion.h1 initial={{opacity:0,y:34}} animate={{opacity:1,y:0}} transition={transition(.12)}>WE RISE<br/><em>together.</em></motion.h1>
    <motion.p className="ascHeroIntro" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={transition(.3)}>An international collective connecting changemakers, knowledge and initiatives to cultivate a more connected, flourishing future.</motion.p>
    <motion.div className="ascActions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={transition(.45)}>
     <Link className="ascButton" href="https://hub.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Explore Ascenders Hub <ArrowUpRight aria-hidden="true"/></Link>
     <Link className="ascButton ascButtonOutline" href="/about#our-philosophy">Discover our philosophy <ArrowRight aria-hidden="true"/></Link>
    </motion.div>
   </div>
   <div className="ascHeroFooter"><span>THE ASCENDERS CLUB</span><span>CONNECT / COLLABORATE / CULTIVATE</span><span>ONE WORLD · MANY PATHS</span></div>
  </section>
  <section className="ascWrap ascSection ascSplit ascEditorialSplit" id="what-is-ascenders">
   <div><p className="ascOverline">WHAT IS ASCENDERS?</p><h2>Cultivating a <em>regenerative civilization.</em></h2></div>
   <div><p>The Ascenders Club is a global movement dedicated to cultivating a regenerative civilization through connectivity, oneness and regeneration. We bring people, knowledge and disciplines together to address the interconnected challenges of climate, hunger and isolation.</p><p>We believe human advancement should be measured not only by technological and economic progress, but by our ability to coexist, collaborate and flourish in accordance with nature.</p></div>
  </section>
  <section className="ascAlt ascSection" aria-labelledby="global-challenges">
   <div className="ascWrap"><div className="ascHeading"><div><p className="ascOverline">NO MAN LEFT BEHIND</p><h2 id="global-challenges">Three global challenges. <em>One interconnected solution.</em></h2></div></div>
    <div className="ascPlatformPanels">
     <article className="ascPlatformPanel ascPlatformPanel0"><div className="ascPlatformInside"><div className="ascPlatformCopy"><span className="ascPlatformIndex">01 / 03</span><h3>Climate</h3><p>Restore ecosystems through regenerative agriculture, biodiversity and responsible land management.</p></div><PlatformArt kind={0}/></div></article>
     <article className="ascPlatformPanel ascPlatformPanel1"><div className="ascPlatformInside"><div className="ascPlatformCopy"><span className="ascPlatformIndex">02 / 03</span><h3>Hunger</h3><p>Support communities in building self-reliant food systems, sharing practical knowledge and developing resilient local economies.</p></div><PlatformArt kind={1}/></div></article>
     <article className="ascPlatformPanel ascPlatformPanel2"><div className="ascPlatformInside"><div className="ascPlatformCopy"><span className="ascPlatformIndex">03 / 03</span><h3>Isolation</h3><p>Break down geographical and collaborative barriers so people, organizations and changemakers can work together across borders.</p></div><PlatformArt kind={2}/></div></article>
    </div>
   </div>
  </section>
  <section className="ascWrap ascSection ascSplit ascEditorialSplit">
   <div><p className="ascOverline">ONE MOVEMENT / TWO DIMENSIONS</p><h2>Beyond borders. <em>Rooted in nature.</em></h2></div>
   <div><p><strong>Digital presence.</strong> Our Hub, Academy and Media platforms connect people, education, creativity and international collaboration.</p><p><strong>Physical presence.</strong> Our vision is to translate collective knowledge into regenerative farms, educational spaces, community initiatives and ecosystem restoration projects. Commercial activities, including our Shop, are intended to help sustain this wider mission.</p><p>Connectivity. Oneness. Regeneration. We are Ascenders.</p></div>
  </section>
  <section className="ascWrap ascSection ascSplit ascEditorialSplit">
   <div><p className="ascOverline">THE UNDERLYING PRINCIPLE</p><h2>Everything is<br/><em>connected.</em></h2></div>
   <div><p>Growth is not an isolated act. It emerges through relationships between people, ideas, communities and the living world.</p><p>We bring together changemakers across disciplines and borders, from emerging local initiatives to established organizations. Different paths, shared possibility.</p><Link className="ascTextLink" href="/about#our-philosophy">Our philosophy <ArrowUpRight size={16} style={{verticalAlign:"middle",marginLeft:8}}/></Link></div>
  </section>
  <section className="ascAlt ascSection">
   <div className="ascWrap"><div className="ascHeading"><div><p className="ascOverline">ONE COMMUNITY / THREE EXPERIENCES</p><h2>A universe of <em>possibility.</em></h2></div><p>Three interconnected experiences bring people, knowledge and stories together. Discover one interest and encounter a world beyond it.</p></div>
    <div className="ascPlatformPanels">{platforms.map(({number,name,label,description,href,Icon},i)=><article className={"ascPlatformPanel ascPlatformPanel"+i} key={name}><Link className="ascPlatformInside" href={["/hub","/academy","/media"].includes(href)?("https://"+href.slice(1)+".theascendersclub.com/"):href} target="_blank" rel="noopener noreferrer"><div className="ascPlatformCopy"><span className="ascPlatformIndex">{number} / 03 <Icon size={16} strokeWidth={1.4}/></span><span className="ascOverline">{label}</span><h3>{name}</h3><p>{description}</p><span className="ascPlatformAction">Explore platform <ArrowUpRight size={17}/></span></div><PlatformArt kind={i}/></Link></article>)}</div>
   </div>
  </section>
  <PerceptionSequence/>
  <section className="ascWrap ascSection ascSplit ascEditorialSplit"><div><p className="ascOverline">BEYOND DISCIPLINES / BEYOND BORDERS</p><h2>For those who <em>create change.</em></h2></div><div><p>Community builders, artists, scientists, educators, entrepreneurs, and stewards of nature. This is a place for individuals and organizations united not by prestige, but by purpose.</p><Link className="ascButton" href="/contact">Collaborate with us <ArrowUpRight aria-hidden="true"/></Link></div></section>
  <section className="ascClosing"><div className="ascWrap"><p className="ascOverline">THE FUTURE IS COLLECTIVE</p><h2>Become part of<br/><em>what comes next.</em></h2><p>Discover what becomes possible when we move together.</p><Link className="ascButton" href="https://hub.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Discover Ascenders Hub <ArrowUpRight aria-hidden="true"/></Link></div></section>
 </main>;
}