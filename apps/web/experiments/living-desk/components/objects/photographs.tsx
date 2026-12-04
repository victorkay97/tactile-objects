"use client";
import {motion} from "motion/react";
import {useRef} from "react";
import {spring} from "../../lib/motion/presets";
const photos=[{title:"Instant camera",sub:"001 / OBJECT STUDY",src:"/assets/living-desk/camera.webp"},{title:"Meridian",sub:"007 / PRECISION STUDY",src:"/assets/living-desk/watch.webp"},{title:"In bloom",sub:"008 / NATURE STUDY",src:"/assets/living-desk/spring-tree.webp"}];
export function Photographs({index,lifted,onSelect,onLift,active=true}:{index:number;lifted:boolean;onSelect:(i:number)=>void;onLift:(v:boolean)=>void;active?:boolean}){
 const moved=useRef(false);const shown=active&&lifted;
 return <div className="photos-art">{photos.map((photo,i)=>{const depth=(i-index+3)%3,top=depth===0;return <motion.button key={photo.title} className="print paper" aria-label={(top&&shown?"Return ":"View ")+photo.title} style={{zIndex:3-depth}} animate={{x:shown&&top?132:depth===1?-20:depth===2?22:0,y:shown&&top?-38:depth===1?12:depth===2?-8:0,rotate:shown&&top?0:depth===1?-9:depth===2?10:-2,scale:shown&&top?1.16:1}} transition={spring()} drag={active&&top&&!shown} dragSnapToOrigin dragMomentum={false} onPointerDown={()=>{moved.current=false}} onDragStart={()=>{moved.current=true}} onDragEnd={(_,info)=>{if(Math.hypot(info.offset.x,info.offset.y)>40){onSelect((index+1)%3);onLift(false)}}} onClick={()=>{if(moved.current)return;if(!top){onSelect(i);onLift(true)}else onLift(!lifted)}}><img src={photo.src} alt={photo.title} draggable={false}/><strong>{photo.title}</strong><small>{photo.sub}</small></motion.button>})}
 {active&&<div className="object-actions photo-actions"><button onClick={()=>onSelect((index+2)%3)}>← Previous</button><button onClick={()=>onLift(!lifted)}>{lifted?"Return":"Lift print"}</button><button onClick={()=>onSelect((index+1)%3)}>Next →</button></div>}</div>
}
