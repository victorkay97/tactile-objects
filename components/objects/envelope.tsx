"use client";
import {motion} from "motion/react";
import {hingeTransition,spring} from "@/lib/motion/presets";
import {Editable} from "@/components/controls/editable";
export function Envelope({open,lifted,text,onToggle,onLift,onEdit,active=true}:{open:boolean;lifted:boolean;text:string;onToggle:()=>void;onLift:()=>void;onEdit:(v:string)=>void;active?:boolean}){
 const shownOpen=active&&open,shownLifted=shownOpen&&lifted;
 return <div className="envelope-art">
  <div className="envelope-back paper"/>
  <motion.article className="letter paper" animate={{y:shownLifted?-132:shownOpen?-30:16,zIndex:shownLifted?7:2}} transition={spring()}>
   <h3>A little note for you.</h3><Editable label="Letter message" value={text} onChange={onEdit}/><small>With care, FORM</small>
  </motion.article>
  <div className="envelope-pocket paper"><svg viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220 143 119Q150 113 157 119L300 220" fill="#fff4db" fillOpacity=".18" stroke="#ad9677" strokeOpacity=".55"/><path d="M2 217 143 117Q150 111 157 117L298 217" fill="none" stroke="#fff8e6" strokeOpacity=".8"/></svg></div>
  <motion.button className="envelope-flap" aria-label={shownOpen?"Close envelope":"Open envelope"} aria-expanded={shownOpen} onClick={onToggle} animate={{rotateX:shownOpen?180:0,zIndex:shownOpen?1:5}} transition={hingeTransition}><span className="paper"/></motion.button>
  {shownOpen&&<div className="object-actions envelope-actions"><button onClick={onLift}>{shownLifted?"Return letter":"Extract letter"}</button><button onClick={onToggle}>Close</button></div>}
 </div>
}
