"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {MotionConfig,motion} from "motion/react";
import {useDesk,objectIds,type ObjectId} from "../../lib/persistence/desk-store";
import {paperSound} from "../../lib/audio/paper";
import {Envelope,Journal,StickyNote,Folder,Photographs} from "../objects";
import {DraggableObject,type Layout} from "./draggable-object";
const meta:Record<ObjectId,{label:string;caption:string;width:number;height:number;layout:Layout;hint:string}>={
 folder:{label:"file folder",caption:"Ideas & notes",width:365,height:252,layout:{left:"20%",top:"27%",scale:1,rotation:-4},hint:"Open the cover and lift a document."},
 envelope:{label:"envelope",caption:"A letter",width:310,height:230,layout:{left:"19%",top:"73%",scale:.94,rotation:-5},hint:"Open the flap to read the letter."},
 journal:{label:"journal",caption:"Journal",width:310,height:405,layout:{left:"50%",top:"50%",scale:.98,rotation:2},hint:"Open the journal and turn its pages."},
 sticky:{label:"sticky notes",caption:"A small thought",width:254,height:248,layout:{left:"83%",top:"74%",scale:.94,rotation:5},hint:"Pull the lower-right corner to peel a note."},
 photos:{label:"photographs",caption:"The archive",width:290,height:300,layout:{left:"82%",top:"29%",scale:.9,rotation:4},hint:"Lift a photograph or drag it to shuffle."}};
const side=[["12%","24%"],["12%","73%"],["88%","24%"],["88%","73%"]];
export function LivingDesk(){
 const s=useDesk(),[focus,setFocus]=useState<ObjectId|null>(null),[ready,setReady]=useState(false),desk=useRef<HTMLDivElement>(null);
 useEffect(()=>{void Promise.resolve(useDesk.persist.rehydrate()).finally(()=>setReady(true))},[]);
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==="Escape"&&!(e.target instanceof HTMLTextAreaElement))setFocus(null)};window.addEventListener("keydown",listener);return()=>window.removeEventListener("keydown",listener)},[]);
 const sound=(kind:"tap"|"paper"="paper")=>paperSound(s.sound,kind);
 const change=(p:Parameters<typeof s.update>[0])=>{s.update(p);sound()};
 function artwork(id:ObjectId,active:boolean){switch(id){
 case "envelope":return <Envelope active={active} open={s.envelopeOpen} lifted={s.letterLifted} text={s.edits.letter??"Some things are worth slowing down for.\n\nMake time for the small things."} onToggle={()=>change({envelopeOpen:!s.envelopeOpen,letterLifted:false})} onLift={()=>change({letterLifted:!s.letterLifted})} onEdit={v=>s.edit("letter",v)}/>;
 case "journal":return <Journal active={active} open={s.journalOpen} spread={s.spread} edits={s.edits} onToggle={()=>change({journalOpen:!s.journalOpen})} onSpread={spread=>change({spread})} onEdit={s.edit}/>;
 case "sticky":return <StickyNote active={active} detached={s.noteDetached} title={s.edits.noteTitle??"Make a little\nroom for joy."} text={s.edits.noteBody??"One thing at a time."} onDetach={noteDetached=>change({noteDetached})} onTitle={v=>s.edit("noteTitle",v)} onEdit={v=>s.edit("noteBody",v)}/>;
 case "folder":return <Folder active={active} open={s.folderOpen} selected={s.document} edits={s.edits} onToggle={()=>change({folderOpen:!s.folderOpen,document:-1})} onSelect={document=>change({document})} onEdit={s.edit}/>;
 case "photos":return <Photographs active={active} index={s.photo} lifted={s.photoLifted} onSelect={photo=>change({photo})} onLift={photoLifted=>change({photoLifted})}/>;
 }}
 return <MotionConfig reducedMotion="user"><main className="workspace"><header className="desk-header"><div><Link href="/experiences" className="eyebrow">← FORM / 011C</Link><h1>The living desk.</h1><p>Pick something up. Explore it. Make it yours.</p></div><div className="desk-tools"><button className="pill" aria-pressed={s.sound} onClick={()=>{s.update({sound:!s.sound});paperSound(!s.sound,"tap")}}>Sound {s.sound?"on":"off"}</button><button className="pill" onClick={()=>{s.reset();setFocus(null)}}>Reset desk</button></div></header><div className="desk-scroll"><div className="desk-mat" ref={desk} aria-label="Interactive stationery desk" data-ready={ready}>
 <div className="mat-seam"/><span className="desk-pencil" aria-hidden="true"/><span className="desk-clip" aria-hidden="true"/>
 {ready&&objectIds.map(id=>{const m=meta[id],active=focus===id;let layout=m.layout;if(focus){if(active)layout={left:"50%",top:id==="envelope"?"58%":"48%",scale:id==="journal"?1.08:1.32,rotation:0};else{const i=objectIds.filter(o=>o!==focus).indexOf(id);layout={left:side[i][0],top:side[i][1],scale:id==="journal"?.42:.47,rotation:0}}}
 return <DraggableObject key={id} id={id} label={m.label} caption={m.caption} width={m.width} height={m.height} active={active} focused={!!focus} layout={layout} position={s.positions[id]??{x:0,y:0}} onMove={p=>s.move(id,p)} onSelect={()=>{setFocus(id);sound("tap")}} constraints={desk}>{artwork(id,active)}</DraggableObject>})}
 {focus&&<motion.div className="desk-focusbar" style={{x:"-50%"}} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><span>{meta[focus].hint}</span><button className="pill dark" onClick={()=>{setFocus(null);sound("tap")}}>Put back</button></motion.div>}
 </div></div><footer className="desk-footer"><span>FIVE OBJECTS / ONE SPACE</span><span>DRAG TO REARRANGE · CLICK TO EXPLORE · ESC TO PUT BACK</span></footer></main></MotionConfig>
}
