"use client";
import {motion,AnimatePresence,useReducedMotion} from "motion/react";
import {useState} from "react";
import {Editable} from "@/components/controls/editable";
import {hingeTransition} from "@/lib/motion/presets";
export const journalEntries=[["MONDAY / 01","Small things","A slow morning.\n\nCoffee, sunlight, and a moment to think."],["TUESDAY / 02","Make it count","Today, make room for something meaningful.\n\nIdeas to return to…"],["WEDNESDAY / 03","Keep going","One thing at a time.\n\nProgress is still progress."],["THURSDAY / 04","Begin again","Every page is another chance to begin.\n\nLeave space for surprise."]] as const;
function Page({index,edits,onEdit,side}:{index:number;edits:Record<string,string>;onEdit:(k:string,v:string)=>void;side:string}){const e=journalEntries[index];return <article className={"journal-page paper "+side}><small>{e[0]}</small><h3>{e[1]}</h3><Editable label={"Journal page "+(index+1)} value={edits["page"+index]??e[2]} onChange={v=>onEdit("page"+index,v)} className="ruled"/><span className="page-number">0{index+1}</span></article>}
export function Journal({open,spread,edits,onToggle,onSpread,onEdit,active=true}:{open:boolean;spread:number;edits:Record<string,string>;onToggle:()=>void;onSpread:(n:number)=>void;onEdit:(k:string,v:string)=>void;active?:boolean}){
 const [turn,setTurn]=useState<{from:number;direction:number}|null>(null);const reduce=useReducedMotion();const shown=active&&open;
 function go(n:number){if(n===spread||n<0||n>1||turn)return;if(reduce){onSpread(n);return}setTurn({from:spread,direction:n>spread?1:-1});onSpread(n)}
 return <div className={"journal-art "+(shown?"is-open":"")}>
  <div className="journal-back leather left-back"/><div className="journal-back leather right-back"/><div className="page-block"/><div className="ribbon"/>
  {shown&&<Page index={spread*2} edits={edits} onEdit={onEdit} side="page-left"/>}
  <Page index={spread*2+1} edits={edits} onEdit={onEdit} side="page-right"/>
  <motion.button className="journal-cover" aria-label={shown?"Close journal":"Open journal"} aria-expanded={shown} onClick={()=>{setTurn(null);onToggle()}} animate={{rotateY:shown?-180:0,zIndex:shown?0:8}} transition={hingeTransition}><span className="cover-front leather"><strong>J O U R N A L</strong><small>THE EVERYDAY EDITION</small><i/></span><span className="cover-reverse leather"/></motion.button>
  <AnimatePresence>{shown&&turn&&<motion.div key={turn.from} className={"turning-sheet "+(turn.direction===1?"turn-right":"turn-left")} initial={{rotateY:0}} animate={{rotateY:turn.direction===1?-180:180}} transition={{duration:.66,ease:[.25,.7,.2,1]}} onAnimationComplete={()=>setTurn(null)}><div className="turn-face paper"><span>{journalEntries[turn.from*2+(turn.direction===1?1:0)][1]}</span></div><div className="turn-reverse paper"/></motion.div>}</AnimatePresence>
  {shown&&<div className="object-actions journal-actions"><button disabled={spread===0||!!turn} onClick={()=>go(spread-1)}>← Previous</button><button onClick={()=>{setTurn(null);onToggle()}}>Close</button><button disabled={spread===1||!!turn} onClick={()=>go(spread+1)}>Next →</button></div>}
 </div>
}
