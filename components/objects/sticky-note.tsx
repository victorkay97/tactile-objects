"use client";
import {motion,useMotionValue,useTransform,animate,useReducedMotion} from "motion/react";
import {useRef} from "react";
import {Editable} from "@/components/controls/editable";
import {clamp,spring} from "@/lib/motion/presets";
export function StickyNote({detached,title,text,onDetach,onTitle,onEdit,active=true}:{detached:boolean;title:string;text:string;onDetach:(v:boolean)=>void;onTitle:(v:string)=>void;onEdit:(v:string)=>void;active?:boolean}){
 const peel=useMotionValue(0);const reduce=useReducedMotion();const moved=useRef(false);
 const rotate=useTransform(peel,[0,1],[0,-70]);const skew=useTransform(peel,[0,1],[0,-8]);const curl=useTransform(peel,[0,1],[38,126]);const shown=active&&detached;
 return <div className="sticky-art"><div className="sticky-base yellow-paper"/>
 <motion.div className="note-position" animate={{x:shown?128:0,y:shown?-58:0,rotate:shown?7:0}} transition={spring()}>
 <motion.div className="note-sheet yellow-paper" style={{rotateX:reduce?0:rotate,skewY:reduce?0:skew,clipPath:shown?"none":undefined}}>
  <div className="note-content"><small>TODAY</small><Editable label="Sticky note title" value={title} onChange={onTitle} className="note-title"/><Editable label="Sticky note message" value={text} onChange={onEdit}/></div>
  {!shown&&<motion.div className="paper-curl" style={{width:curl,height:curl}}/>}
 </motion.div>
 {!shown&&<motion.button className="peel-handle" aria-label="Peel sticky note" onPointerDown={()=>{moved.current=false}} onPan={(_,info)=>{moved.current=true;peel.set(clamp(Math.hypot(info.offset.x,info.offset.y)/145,0,1))}} onPanEnd={()=>{if(peel.get()>.32)onDetach(true);void animate(peel,0,spring())}} onClick={e=>{if(e.detail===0||!moved.current)onDetach(true)}}/>}
 </motion.div>
 {shown&&<div className="object-actions sticky-actions"><button onClick={()=>onDetach(false)}>Return note</button></div>}
 </div>
}
