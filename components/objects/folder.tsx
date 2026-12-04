"use client";
import {motion} from "motion/react";
import {Editable} from "@/components/controls/editable";
import {hingeTransition,spring} from "@/lib/motion/presets";
const docs=[["01 / FIELD NOTES","A few good ideas","Collect what inspires you.\nKeep the useful things close.\n\n• Explore the concept\n• Find the simplest approach\n• Make it tangible"],["02 / REFERENCE","Material study","Paper, light and texture.\n\nA small collection of references for the next experiment."]] as const;
export function Folder({open,selected,edits,onToggle,onSelect,onEdit,active=true}:{open:boolean;selected:number;edits:Record<string,string>;onToggle:()=>void;onSelect:(i:number)=>void;onEdit:(k:string,v:string)=>void;active?:boolean}){
 const shown=active&&open;return <div className="folder-art"><div className="folder-back paper"/><div className="folder-tab paper">PROJECT NOTES</div>
 {[1,0].map(i=><motion.article key={i} className="folder-document paper" animate={{y:shown&&selected===i?-116:i===1?-7:0,x:i===1?8:0,rotate:shown&&selected===i?0:i===1?2:-2,zIndex:shown&&selected===i?9:i===1?2:3}} transition={spring()}><small>{docs[i][0]}</small><h3>{docs[i][1]}</h3><Editable label={"Document "+(i+1)} value={edits["doc"+i]??docs[i][2]} onChange={v=>onEdit("doc"+i,v)}/></motion.article>)}
 <motion.button className="folder-cover paper" aria-label={shown?"Close folder":"Open folder"} aria-expanded={shown} animate={{rotateX:shown?-128:0,zIndex:shown?1:5}} transition={hingeTransition} onClick={onToggle}><span>IDEAS &amp; NOTES<small>THE CREATIVE COLLECTION</small></span></motion.button>
 {shown&&<div className="object-actions folder-actions"><button onClick={()=>onSelect(selected===0?-1:0)}>{selected===0?"Return notes":"Field notes"}</button><button onClick={()=>onSelect(selected===1?-1:1)}>{selected===1?"Return reference":"Reference"}</button><button onClick={onToggle}>Close</button></div>}
 </div>
}
