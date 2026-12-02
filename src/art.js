// One manifest for the HTML UI, the PlayCanvas planes and the offline preview.
export const CHARACTER_ROOT='./assets/characters/';
export function art(path){return typeof EMBEDDED_ART!=='undefined'&&EMBEDDED_ART[path] ? EMBEDDED_ART[path] : (typeof document!=='undefined'?new URL(CHARACTER_ROOT+path,document.baseURI).href:CHARACTER_ROOT+path);}
export const SPRITE_SIZE=1.65;
export const FOOT_Y=480/512;
export function spritePose(op,clock){
  // Animation is visual only and follows simulation time (including pause/speed).
  const cycle=(clock+op.id*.067)% .34;
  return op.job&&(['merge','hash'].includes(op.type)||cycle<.12)?'attack':'idle';
}
export function spriteFacing(previous,targetX,originX){return Math.abs(targetX-originX)>.04?(targetX>originX?1:-1):previous;}
export function portrait(expression){return art('instructor/expressions/'+(['neutral','explaining','confident','serious','concerned','pleased'].includes(expression)?expression:'neutral')+'.png');}
export function characterPortrait(type,expression='neutral'){return type==='instructor'?portrait(expression):art(type+'/expressions/'+(['neutral','explaining','confident','serious','concerned','pleased'].includes(expression)?expression:'neutral')+'.png');}
