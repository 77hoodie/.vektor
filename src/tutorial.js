// Tutorial por ações observáveis. As implantações são sugestões, nunca bloqueiam o início de uma onda.
export class Tutorial {
  constructor(){this.reset(false);}
  reset(enabled){this.enabled=enabled;this.stage=enabled?'deploy':'off';this.seen=new Set();this.hold=false;}
  begin(){return this.enabled?'intro':null;}
  action(kind,value,game){if(!this.enabled)return null;
    if(this.stage==='deploy'&&kind==='deploy'&&value==='linear'){this.stage='start';return 'placed';}
    if(this.stage==='start'&&kind==='start'){this.stage='spawn';}
    if(this.stage==='deploy'&&kind==='start'){this.stage='spawn';}
    if(this.stage==='inspect'&&kind==='inspect'&&value==='enemy'){this.stage='wave2';this.hold=false;return 'inspected';}
    if(this.stage==='binary'&&kind==='deploy'&&value==='binary')this.stage='wave3';
    if(this.stage==='merge'&&kind==='deploy'&&value==='merge')this.stage='wave4';
    return null;
  }
  check(game){if(!this.enabled)return null;
    if(game.phase==='running'&&game.wave===0&&this.stage==='spawn'&&game.enemies.length){this.stage='inspect';this.hold=true;return 'inspect';}
    if(game.phase==='prep'&&game.wave>0&&!this.seen.has(game.wave)){this.seen.add(game.wave);this.hold=false;this.stage=['','binary','merge','mixed'][game.wave];return ['','binary','merge','mixed'][game.wave];}
    if(['won','lost'].includes(game.phase)&&this.stage!=='end'){this.hold=false;this.stage='end';return game.phase==='won'?'win':'lose';}
    return null;
  }
  skip(){this.hold=false;this.enabled=false;this.stage='off';}
  get instruction(){return ({deploy:'Implante uma busca linear.',start:'Inicie a primeira onda.',inspect:'Clique em um vetor no tabuleiro para continuar.',binary:'Experimente implantar uma busca binária.',merge:'Experimente implantar Merge sort.'})[this.stage]||'';}
}
