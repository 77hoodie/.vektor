import {linearSearch,binarySearch,mergeSort,bubbleSort,insertionSort,buildHash,hashSearch,measureWork,runAlgorithm} from './algorithms.js';
import {OPERATORS,isSorter} from './level.js';
import {TRAINING,mapTile,waveQueue,deploymentLimit} from './campaign.js';
import {enemyKind} from './enemies.js';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};}
export class Game {
  constructor(level=TRAINING){this.level=level;this.reset();}
  configure(level){this.level=level;this.reset();}
  tileType(x,z){return mapTile(this.level.path,x,z);}
  targets(){return this.enemies.flatMap(e=>e.modules?e.modules.filter(m=>m.keys.length):[e]);}
  target(id){return this.enemies.flatMap(e=>e.modules||[e]).find(e=>e.id===id);}
  reset(){this.generation=(this.generation||0)+1;this.neutralized=[];this.dp=this.level.dp;this.hp=this.level.hp;this.wave=0;this.phase='prep';this.operators=[];this.enemies=[];this.nextId=1;this.queue=[];this.elapsed=0;this.income=0;this.stats={spawned:0,resolved:0,escaped:0,queries:0,comparisons:0,sorts:0,baseline:0,byType:Object.fromEntries(Object.keys(OPERATORS).map(k=>[k,0])),work:0,hashBuilds:0,peakMemory:0,aborted:0};this.events=[];this.assignment=0;this.effects=[];this.clock=0;this.log('Escolha um operador e uma célula de implantação.');}
  log(message){this.events.unshift(message);this.events=this.events.slice(0,7);}
  deploy(type,x,z){const config=OPERATORS[type];if(!config||!this.level.allowed.includes(type)||!['prep','running'].includes(this.phase)||this.tileType(x,z)!=='deploy'||this.operators.some(o=>o.x===x&&o.z===z)||this.dp<config.cost||this.operators.length>=deploymentLimit(this.level))return false;this.dp-=config.cost;this.operators.push({id:this.nextId++,type,x,z,job:null,credit:0,comparisons:0,completed:0,assigned:0});this.log(`${config.person} implantada em ${x+1}, ${z+1}.`);return true;}
  remove(id){if(!['prep','running'].includes(this.phase))return false;const o=this.operators.find(o=>o.id===id);if(!o)return false;this.release(o,true);this.dp+=Math.floor(OPERATORS[o.type].cost/2);this.operators=this.operators.filter(a=>a!==o);this.log('Operadora retirada.');return true;}
  start(){if(this.phase!=='prep')return false;this.queue=waveQueue(this.level.waves,this.wave);this.elapsed=0;this.phase='running';this.log(`Onda ${this.wave+1} iniciada.`);return true;}
  makeData(spec,id){const random=rng(id*541+this.wave*917);const values=Array.from({length:spec.n},(_,i)=>10+i*3);if(spec.nearly){const slots=Array.from({length:Math.floor(values.length/2)},(_,i)=>2*i);for(let i=0;i<Math.max(1,Math.floor(spec.n/16))&&slots.length;i++){const j=slots.splice(Math.floor(random()*slots.length),1)[0];[values[j],values[j+1]]=[values[j+1],values[j]];}}else if(!spec.sorted)for(let i=values.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}const keys=Array.from({length:spec.q},()=>random()<.15?-1:values[Math.floor(random()*values.length)]);const baseline=keys.map(key=>runAlgorithm(linearSearch(values,key)).comparisons);return {id,values,keys,total:keys.length,sorted:values.every((v,i)=>i===0||values[i-1]<=v),nearly:!!spec.nearly,hash:null,lock:null,baseline,comparisons:0,last:null};}
  spawn(spec){const id=this.nextId++,path=this.level.path,base={id,x:path[0][0],z:path[0][1],distance:0,speed:spec.speed,kind:enemyKind(spec),reinforcement:spec.reinforcement,extra:spec.extra,reinforced:false};if(spec.modules){base.modules=spec.modules.map((m,i)=>({...this.makeData(m,this.nextId++),parentId:id,label:String.fromCharCode(65+i),x:base.x,z:base.z,distance:0}));this.enemies.push(base);}else this.enemies.push({...base,...this.makeData(spec,id)});this.stats.spawned++;}
  release(op,aborted=false){if(!op.job)return;const e=this.target(op.job.enemyId);if(e&&e.lock===op.id)e.lock=null;if(aborted){this.stats.aborted++;if(e)e.last=null;}op.job=null;op.credit=0;}
  compatible(op,e){return e.keys.length>0 && (isSorter(op.type)?!e.sorted:op.type==='binary'?e.sorted:true);}
  inRange(op,e){return dist(op,e)<=OPERATORS[op.type].range;}
  eligible(op,e){return !e.lock && this.inRange(op,e) && this.compatible(op,e);}
  status(op){
    if(op.job)return isSorter(op.type)?'sorting':op.job.kind==='index'?'indexing':'processing';
    const near=this.targets().filter(e=>this.inRange(op,e));
    if(!near.length)return 'waiting';
    const compatible=near.filter(e=>this.compatible(op,e));
    if(!compatible.length)return 'incompatible';
    if(compatible.every(e=>e.lock!==null))return 'occupied';
    return 'ready';
  }
  acquire(op){const targets=this.targets().filter(e=>this.eligible(op,e)).sort((a,b)=>b.distance-a.distance);const e=targets[0];if(!e)return;const kind=op.type,jobKind=isSorter(kind)?'sort':kind==='hash'&&!e.hash?'index':'search';const factory=()=>jobKind==='sort'?({merge:mergeSort,bubble:bubbleSort,insertion:insertionSort}[kind])(e.values):jobKind==='index'?buildHash(e.values):kind==='hash'?hashSearch(e.hash,e.keys[0]):kind==='linear'?linearSearch(e.values,e.keys[0]):binarySearch(e.values,e.keys[0]);const gen=factory();op.job={kind:jobKind,enemyId:e.id,gen,step:gen.next(),comparisons:0,work:0,total:measureWork(factory()).steps};op.assigned=++this.assignment;e.lock=op.id;}
  process(op,dt){let e=this.target(op.job?.enemyId);if(op.job&&(!e||dist(op,e)>OPERATORS[op.type].range)){this.release(op,!!e);e=null;}if(!op.job){op.credit=0;return;}op.credit+=OPERATORS[op.type].rate*dt;
    // Orçamento de comparações, independente da taxa de quadros.
    while(op.job&&op.credit>=1){const job=op.job;e=this.target(job.enemyId);if(!e){this.release(op);break;}if(!job.step.done){op.credit--;job.work++;this.stats.work++;if(!job.step.value.operation||job.step.value.operation==='compare'){job.comparisons++;op.comparisons++;e.comparisons++;this.stats.comparisons++;this.stats.byType[op.type]++;}e.last=job.step.value;job.step=job.gen.next();}if(job.step.done){if(job.kind==='index'){e.hash=job.step.value;this.stats.hashBuilds++;this.stats.peakMemory=Math.max(this.stats.peakMemory,this.targets().reduce((n,t)=>n+(t.hash?t.hash.length+t.hash.reduce((a,b)=>a+b.length,0):0),0));this.log(`Índice do vetor #${e.id} pronto.`);}else if(job.kind==='sort'){e.values=job.step.value;e.sorted=true;e.nearly=false;this.stats.sorts++;this.log(`Vetor #${e.id} ordenado (${job.comparisons} comparações).`);}else{e.keys.shift();this.stats.queries++;this.stats.baseline+=e.baseline.shift();if(!e.keys.length){const parent=e.parentId?this.enemies.find(a=>a.id===e.parentId):e;if(parent&&(!parent.modules||parent.modules.every(m=>!m.keys.length))){this.stats.resolved++;this.dp+=parent.modules?8:2;this.log(parent.modules?'Unidade modular neutralizada (+8 PE).':`Vetor #${e.id} resolvido (+2 PE).`);this.neutralized.push({id:parent.id,kind:parent.kind,x:parent.x,z:parent.z,distance:parent.distance,sorted:parent.sorted,modules:!!parent.modules});if(this.neutralized.length>32)this.neutralized.shift();this.enemies=this.enemies.filter(a=>a!==parent);}else this.log(`Módulo ${e.label} concluído.`);}}op.completed++;this.effects.push({x:e.x,z:e.z,type:op.type,kind:job.kind==='sort'?'sorted':job.kind==='index'?'indexed':this.enemies.some(a=>a===e||a.id===e.parentId)?'hit':'resolved',until:this.clock+.45});const credit=op.credit;this.release(op);op.credit=Math.min(credit,1);}}
  }
  tick(dt){if(this.phase!=='running')return;this.clock+=dt;this.effects=this.effects.filter(e=>e.until>this.clock);this.elapsed+=dt;this.income+=dt;while(this.income>=2.5){this.income-=2.5;this.dp++;}while(this.queue.length&&this.queue[0].at<=this.elapsed)this.spawn(this.queue.shift());
    const PATH=this.level.path;for(const e of [...this.enemies]){e.distance+=e.speed*dt;if(e.distance>=PATH.length-1){for(const m of e.modules||[e]){const op=this.operators.find(o=>o.id===m.lock);if(op)this.release(op,true);}this.enemies=this.enemies.filter(a=>a!==e);this.hp=e.modules?0:this.hp-1;this.stats.escaped++;this.log(`Vetor #${e.id} passou. Integridade: ${Math.max(0,this.hp)}.`);if(this.hp<=0){this.hp=0;this.phase='lost';for(const o of this.operators)this.release(o);this.effects=[];return;}continue;}const i=Math.floor(e.distance),t=e.distance-i;const a=PATH[i],b=PATH[i+1];e.x=a[0]+(b[0]-a[0])*t;e.z=a[1]+(b[1]-a[1])*t;for(const m of e.modules||[]){m.x=e.x;m.z=e.z;m.distance=e.distance;}}
    for(const boss of this.enemies.filter(e=>e.modules&&e.reinforcement&&!e.reinforced)){const left=boss.modules.reduce((n,m)=>n+m.keys.length,0),total=boss.modules.reduce((n,m)=>n+m.total,0);if(left<=total*.5){boss.reinforced=true;const m=boss.modules.find(m=>m.keys.length);if(m&&boss.extra){const keys=Array.from({length:boss.extra},(_,i)=>m.values[i%m.values.length]);m.keys.push(...keys);m.baseline.push(...keys.map(k=>runAlgorithm(linearSearch(m.values,k)).comparisons));m.total+=keys.length;}for(const spec of boss.reinforcement)this.queue.push({...spec,at:this.elapsed+spec.at});this.queue.sort((a,b)=>a.at-b.at);this.log('Reforços em trânsito. Nova carga de consultas recebida.');}}
    // Libera tarefas fora do alcance antes da distribuição. Ordenadores têm
    // prioridade; binárias precedem lineares em dados compatíveis. Dentro de
    // cada classe, quem está há mais tempo sem receber um alvo vem primeiro.
    for(const op of this.operators){const e=this.target(op.job?.enemyId);if(op.job&&(!e||!this.inRange(op,e)))this.release(op,!!e);}
    const priority={merge:0,bubble:0,insertion:0,hash:1,binary:2,linear:3};
    for(const op of [...this.operators].sort((a,b)=>priority[a.type]-priority[b.type]||a.assigned-b.assigned||a.id-b.id))if(!op.job)this.acquire(op);
    // Não readquire no mesmo tick: outras torres terão chance na próxima distribuição.
    for(const op of this.operators)this.process(op,dt);
    if(!this.queue.length&&!this.enemies.length){this.effects=[];if(this.wave===this.level.waves.length-1){this.phase='won';this.log('Fase concluída.');}else{this.wave++;this.phase='prep';this.dp+=6;this.log('Onda concluída. +6 PE.');}}
  }
}
