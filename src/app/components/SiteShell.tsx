"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import "./ascenders.css";
import "./ascenders-art.css";
import "./optical-interactions.css";
import "./ascenders-monochrome.css";
import "./ascenders-white-canvas.css";

const links=[{label:"Our Story & Philosophy",href:"/about"},{label:"Ascenders Hub",href:"/hub"},{label:"Ascenders Academy",href:"/academy"},{label:"Ascenders Media",href:"/media"},{label:"Shop",href:"/shop"},{label:"Contact",href:"/contact"}];

export default function SiteShell({children}:{children:React.ReactNode}){
 const [open,setOpen]=useState(false);
 const path=usePathname();
 const reducedMotion=useReducedMotion();
 return <div className="ascSite">
  <header className="ascHeader">
   <Link className="ascBrand" href="/" onClick={()=>setOpen(false)}><Image className="ascBrandLogo" src="/logo.PNG" width={54} height={54} alt=""/>THE ASCENDERS CLUB</Link>
   <nav className="ascNav" aria-label="Primary navigation">{links.map(link=><Link key={link.href} aria-current={path===link.href?"page":undefined} href={["/hub","/academy","/media"].includes(link.href)?("https://"+link.href.slice(1)+".theascendersclub.com/"):link.href} target={["/hub","/academy","/media"].includes(link.href)?"_blank":undefined} rel={["/hub","/academy","/media"].includes(link.href)?"noopener noreferrer":undefined}>{link.label}</Link>)}</nav>
   <Link className="ascNavCta" href="https://hub.theascendersclub.com/" target="_blank" rel="noopener noreferrer">Explore Ascenders Hub <ArrowUpRight size={16} aria-hidden="true"/></Link>
   <button type="button" className="ascMenu" aria-expanded={open} aria-controls="asc-mobile-navigation" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X size={21}/>:<Menu size={21}/>}</button>
  </header>
  {open&&<nav className="ascMobileNav" id="asc-mobile-navigation" aria-label="Mobile navigation">{links.map(link=><Link href={["/hub","/academy","/media"].includes(link.href)?("https://"+link.href.slice(1)+".theascendersclub.com/"):link.href} target={["/hub","/academy","/media"].includes(link.href)?"_blank":undefined} rel={["/hub","/academy","/media"].includes(link.href)?"noopener noreferrer":undefined} key={link.href} onClick={()=>setOpen(false)}>{link.label}</Link>)}</nav>}
  <AnimatePresence mode="wait" initial={false}>
   <motion.div key={path} className="ascPageTransition"
    initial={reducedMotion?false:{opacity:0,filter:"blur(7px)",y:14,clipPath:"inset(0 0 4% 0)"}}
    animate={{opacity:1,filter:"blur(0px)",y:0,clipPath:"inset(0 0 0 0)"}}
    exit={reducedMotion?{opacity:1}:{opacity:0,filter:"blur(6px)",y:-9,clipPath:"inset(3% 0 0 0)"}}
    transition={{duration:reducedMotion?0:.42,ease:[.22,1,.36,1]}}
   >{children}</motion.div>
  </AnimatePresence>
 </div>
}