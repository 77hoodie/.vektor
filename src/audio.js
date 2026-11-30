// Música e efeitos usam HTMLAudioElement nos dois renderizadores. Arquivos ausentes são opcionais.
export class AudioManager {
  constructor(base='./assets/audio/'){this.base=base;this.music=null;this.track=null;this.unlocked=false;this.musicVolume=.45;this.sfxVolume=.65;this.missing=new Set();this.transition=0;this.effects=new Set();}
  unlock(){this.unlocked=true;if(this.music)this.music.play().catch(()=>{});}
  make(path){if(this.missing.has(path))return null;const audio=new Audio(this.base+path);audio.preload='none';audio.addEventListener('error',()=>this.missing.add(path),{once:true});return audio;}
  setVolumes(music,sfx){this.musicVolume=music;this.sfxVolume=sfx;if(this.music)this.music.volume=music;for(const a of this.effects)a.volume=sfx;}
  playMusic(track){if(track===this.track)return;this.track=track;const old=this.music;const seq=++this.transition;this.music=null;
    if(old){const start=old.volume;const time=performance.now();const fade=()=>{const f=Math.min(1,(performance.now()-time)/300);old.volume=start*(1-f);if(f<1)requestAnimationFrame(fade);else{old.pause();old.removeAttribute('src');old.load();}};fade();}
    if(!track)return;const a=this.make(`music/${track}.ogg`);if(!a)return;this.music=a;a.loop=true;a.volume=0;if(this.unlocked)a.play().catch(()=>{});const time=performance.now();const fade=()=>{if(seq!==this.transition)return;const f=Math.min(1,(performance.now()-time)/400);a.volume=this.musicVolume*f;if(f<1)requestAnimationFrame(fade);};fade();
  }
  play(name){if(!this.unlocked||this.sfxVolume===0||this.effects.size>=8)return;const a=this.make(`sfx/${name}.wav`);if(!a)return;this.effects.add(a);a.volume=this.sfxVolume;const done=()=>this.effects.delete(a);a.addEventListener('ended',done,{once:true});a.addEventListener('error',done,{once:true});a.play().catch(done);}
}
