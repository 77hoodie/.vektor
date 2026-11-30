// Controlador sem dependências do DOM ou da engine.
export class Dialogue {
  constructor(scenes){this.scenes=scenes;this.history=[];this.active=null;this.index=0;this.visible=0;}
  open(id){if(this.active||!this.scenes[id]?.lines.length)return false;this.active=this.scenes[id];this.index=0;this.visible=0;this.record();return true;}
  get line(){return this.active?.lines[this.index];}
  get text(){return this.line?.text.slice(0,Math.floor(this.visible))||'';}
  get complete(){return !!this.line&&this.visible>=this.line.text.length;}
  get blocking(){return !!this.active?.pauseBattle;}
  record(){this.history.push({...this.line});}
  tick(dt,rate){if(this.line)this.visible=Math.min(this.line.text.length,this.visible+dt*rate);}
  advance(){if(!this.line)return;if(!this.complete){this.visible=this.line.text.length;return;}if(++this.index>=this.active.lines.length)this.close();else{this.visible=0;this.record();}}
  close(){this.active=null;this.index=0;this.visible=0;}
  reset(){this.close();this.history=[];}
}
