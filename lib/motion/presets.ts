import type { Transition } from "motion/react";
export type SpringSettings={stiffness:number;damping:number;mass:number};
export const tactileSpring:SpringSettings={stiffness:210,damping:24,mass:0.9};
export const spring=(settings:SpringSettings=tactileSpring):Transition=>({type:"spring",...settings});
export const hingeTransition:Transition={type:"spring",stiffness:150,damping:22,mass:1};
export const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
