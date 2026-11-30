// Tutorial guiado: uma implantação em célula específica por etapa.
export class Tutorial {
  constructor(){this.reset(false);}
  reset(enabled){this.enabled=enabled;this.stage=enabled?'deploy':'off';this.seen=new Set();this.hold=false;}
  get placement(){return this.enabled?({deploy:{type:'linear',x:2,z:2},binary:{type:'binary',x:6,z:2},merge:{type:'merge',x:2,z:4},mixed:{type:'binary',x:9,z:3}})[this.stage]||null:null;}
  canSelect(type){return !this.enabled||this.placement?.type===type;}
  canDeploy(type,x,z){return !this.enabled||!!this.placement&&this.placement.type===type&&this.placement.x===x&&this.placement.z===z;}
  canStart(){return !this.enabled||['start','wave3','wave4','final'].includes(this.stage);}
  canRemove(){return !this.enabled;}
  begin(){return this.enabled?'intro':null;}
  action(kind,value,game){if(!this.enabled)return null;
    if(this.stage==='deploy'&&kind==='deploy'&&value==='linear'){this.stage='start';return 'placed';}
    if(this.stage==='start'&&kind==='start'){this.stage='spawn';}
    
    if(this.stage==='inspect'&&kind==='inspect'&&value==='enemy'){this.stage='wave2';this.hold=false;return 'inspected';}
    if(this.stage==='binary'&&kind==='deploy'&&value==='binary')this.stage='wave3';
    if(this.stage==='merge'&&kind==='deploy'&&value==='merge')this.stage='wave4';
    if(this.stage==='mixed'&&kind==='deploy'&&value==='binary')this.stage='final';
    return null;
  }
  check(game){if(!this.enabled)return null;
    if(game.phase==='running'&&game.wave===0&&this.stage==='spawn'&&game.enemies.length){this.stage='inspect';this.hold=true;return 'inspect';}
    if(game.phase==='prep'&&game.wave>0&&!this.seen.has(game.wave)){this.seen.add(game.wave);this.hold=false;this.stage=['','binary','merge','mixed'][game.wave];return ['','binary','merge','mixed'][game.wave];}
    if(['won','lost'].includes(game.phase)&&this.stage!=='end'){this.hold=false;this.stage='end';return game.phase==='won'?'win':'lose';}
    return null;
  }
  skip(){this.hold=false;this.enabled=false;this.stage='off';}
  get instruction(){return ({deploy:'Selecione Busca linear e use a célula iluminada.',start:'Inicie a primeira onda.',inspect:'Clique em um vetor no tabuleiro para continuar.',binary:'Implante uma Busca binária na célula iluminada.',merge:'Implante Merge sort na célula iluminada.',mixed:'Implante mais uma Busca binária na célula iluminada.',wave3:'Inicie a segunda onda.',wave4:'Inicie a terceira onda.',final:'Inicie a última onda.'})[this.stage]||'';}
}
