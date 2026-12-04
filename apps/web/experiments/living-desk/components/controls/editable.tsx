"use client";
export function Editable({label,value,onChange,className=""}:{label:string;value:string;onChange:(v:string)=>void;className?:string}){
 return <textarea aria-label={label} className={"editable "+className} value={value} onChange={e=>onChange(e.target.value)} onPointerDown={e=>e.stopPropagation()} spellCheck={false}/>;
}
