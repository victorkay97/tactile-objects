"use client";
import {motion,useDragControls,useMotionValue} from "motion/react";
import {useEffect,useRef,type ReactNode,type RefObject} from "react";
import type {ObjectId,Point} from "@/lib/persistence/desk-store";
import {spring} from "@/lib/motion/presets";
export type Layout={left:string;top:string;scale:number;rotation:number};
export function DraggableObject({id,label,caption,active,focused,layout,position,onMove,onSelect,children,constraints,width,height}:{id:ObjectId;label:string;caption:string;active:boolean;focused:boolean;layout:Layout;position:Point;onMove:(p:Point)=>void;onSelect:()=>void;children:ReactNode;constraints:RefObject<HTMLDivElement|null>;width:number;height:number}){
 const controls=useDragControls(),x=useMotionValue(0),y=useMotionValue(0);const dragged=useRef(false);
 useEffect(()=>{x.set(focused?0:position.x);y.set(focused?0:position.y)},[focused,position.x,position.y,x,y]);
 return <motion.div className={"desk-object "+(active?"active":"")} data-object={id} style={{width,height,marginLeft:-width/2,marginTop:-height/2,x,y,zIndex:active?20:5}} animate={{left:layout.left,top:layout.top,scale:layout.scale,rotate:layout.rotation}} transition={spring()} drag={!focused} dragControls={controls} dragListener={false} dragConstraints={constraints} dragElastic={.08} dragMomentum={false} onDragStart={()=>{dragged.current=true}} onDragEnd={()=>onMove({x:x.get(),y:y.get()})} whileHover={active?undefined:{filter:"brightness(1.045)",y:(focused?0:position.y)-6}} whileDrag={{zIndex:30,cursor:"grabbing",filter:"drop-shadow(0 14px 12px #71512b33)"}}>
   <div className="object-art" inert={!active}>{children}</div>
   {!active&&<><button className="object-hit" aria-label={"Explore "+label} onPointerDown={e=>{dragged.current=false;if(!focused&&e.button===0)controls.start(e)}} onClick={e=>{if(e.detail===0||!dragged.current)onSelect()}}/><span className="object-caption">{caption}</span></>}
 </motion.div>
}
