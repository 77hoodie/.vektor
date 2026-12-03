import {PATH,WAVES} from './level.js';
const route=(points)=>{const out=[points[0]];for(const [x,z] of points.slice(1)){let [a,b]=out.at(-1);if(a!==x&&b!==z)throw Error('Rota diagonal');while(a!==x||b!==z){a+=Math.sign(x-a);b+=Math.sign(z-b);out.push([a,b]);}}return out;};
const group=(kind,count,n,q,sorted,speed,interval)=>({kind,count,n,q,sorted,speed,interval});
const wave=(title,hint,...groups)=>({title,hint,groups});
const light=(count=6)=>group('light',count,12,2,false,.7,1.7);
const reinforcedLight=(count,tier)=>{const [n,q,speed,interval]=[[12,3,.75,1.55],[16,4,.78,1.5],[24,5,.80,1.4]][tier];return group('light',count,n,q,false,speed,interval);};
const ordered=(count=6)=>group('route',count,64,8,true,.65,2);
const cargo=(count=5)=>group('cargo',count,64,18,false,.43,3.8);
export const deploymentLimit=level=>level.maxUnits??6;
export const formationLimit=level=>Math.min(level.allowed.length,level.maxTypes??4);
export const TRAINING={id:'training',name:'Treinamento',path:PATH,waves:WAVES,dp:22,hp:5,allowed:['linear','binary','merge']};
export const CAMPAIGN=[
 {id:'01-01',maxUnits:6,maxTypes:1,theme:'receiving',name:'Recepção',lab:'linear',path:route([[0,3],[5,3],[5,4],[11,4]]),dp:22,hp:5,allowed:['linear'],waves:[wave('Primeira entrega','Use a busca linear em vetores pequenos.',reinforcedLight(5,0)),wave('Mais entregas','Distribua as operadoras ao longo da rota.',reinforcedLight(9,0))]},
 {id:'01-02',maxUnits:6,maxTypes:2,theme:'receiving',name:'Distribuição',lab:'binary',path:route([[0,2],[3,2],[3,4],[8,4],[8,2],[11,2]]),dp:27,hp:5,allowed:['linear','binary'],waves:[wave('Cargas ordenadas','A busca binária usa menos comparações.',ordered(6)),wave('Rotas mistas','Dados ordenados e desordenados.',reinforcedLight(5,1),ordered(7))]},
 {id:'01-03',maxUnits:7,maxTypes:3,theme:'sorting',name:'Triagem',lab:'merge',path:route([[0,3],[3,3],[3,1],[7,1],[7,4],[11,4]]),dp:39,hp:5,allowed:['linear','binary','merge'],waves:[wave('Preparação','Ordene antes de pesquisar muitas vezes.',cargo(4)),wave('Triagem','Combine as três habilidades.',cargo(5),ordered(6),reinforcedLight(5,1))]},
 {id:'01-04',maxUnits:6,maxTypes:3,theme:'sorting',name:'Carga pesada',lab:null,path:PATH,dp:43,hp:5,allowed:['linear','binary','merge'],waves:[wave('Horda','Prepare a defesa para a carga pesada.',light(9),ordered(8),cargo(5)),wave('Unidade modular','Quatro cargas independentes. Várias operadoras podem atuar juntas.',{kind:'boss',count:1,speed:.45,interval:1,modules:[{n:32,q:12,sorted:false},{n:128,q:45,sorted:true},{n:64,q:32,sorted:false},{n:64,q:24,sorted:true}]})]},
 {id:'02-01',maxUnits:7,maxTypes:4,theme:'workshop',name:'Manutenção',lab:'bubble',path:route([[0,2],[4,2],[4,4],[8,4],[8,2],[11,2]]),dp:26,hp:5,allowed:['linear','binary','merge','bubble'],waves:[wave('Cargas pequenas','Poucos PE. Compare o custo das ordenadoras.',group('cargo',6,16,14,false,.58,2.4)),wave('Fila de manutenção','Escolha onde ordenar e onde consultar.',group('cargo',8,24,12,false,.58,2.4),reinforcedLight(5,1))]},
 {id:'02-02',maxUnits:7,maxTypes:5,theme:'workshop',name:'Reclassificação',lab:'insertion',path:route([[0,3],[3,3],[3,1],[8,1],[8,4],[11,4]]),dp:37,hp:5,allowed:['linear','binary','merge','bubble','insertion'],waves:[wave('Carga quase ordenada','Poucas inversões; Insertion Sort pode compensar.',{...group('cargo',6,96,22,false,.55,3),nearly:true}),wave('Cargas alternadas','Compare a ordem inicial antes de implantar.',{...group('cargo',7,128,24,false,.56,2.7),nearly:true},cargo(4),ordered(5))]},
 {id:'02-03',maxUnits:8,maxTypes:6,theme:'processing',name:'Indexação',lab:'hash',path:route([[0,2],[3,2],[3,4],[7,4],[7,2],[11,2]]),dp:46,hp:5,allowed:['linear','binary','merge','bubble','insertion','hash'],waves:[wave('Consultas repetidas','O índice tem custo inicial e é reutilizado.',group('cargo',5,96,75,false,.42,4.5)),wave('Pressão de memória','Nem todo vetor precisa de uma tabela.',group('cargo',6,80,90,false,.45,4),ordered(6),reinforcedLight(6,2))]},
 {id:'02-04',maxUnits:6,maxTypes:4,theme:'processing',name:'Sobrecarga',lab:null,path:PATH,dp:46,hp:5,allowed:['linear','binary','merge','bubble','insertion','hash'],waves:[wave('Horda','Cargas mistas em intervalos menores.',group('light',10,16,3,false,.82,1.35),group('route',9,96,12,true,.75,1.7),group('cargo',6,80,24,false,.50,3)),wave('Unidade modular II','A carga muda durante o encontro. Reforços chegam no meio da batalha.',{kind:'boss',count:1,speed:.50,interval:1,modules:[{n:32,q:12,sorted:false},{n:192,q:48,sorted:true},{n:128,q:40,sorted:false},{n:96,q:28,sorted:false,nearly:true}],extra:24,reinforcement:Array.from({length:6},(_,i)=>({...group(i%2?'route':'light',1,i%2?64:16,i%2?8:3,!!(i%2),.85,1),at:i*1.2}))})]}
];
export function mapTile(path,x,z){return x<0||x>=12||z<0||z>=7?'void':path.some(([a,b])=>a===x&&b===z)?'path':x===0||x===11||z===0||z===6?'blocked':'deploy';}
export function waveQueue(waves,index){let at=0;const list=[];for(const g of waves[index].groups)for(let i=0;i<g.count;i++){list.push({...g,at});at+=g.interval;}return list;}
// Missões independentes: não alteram estrelas, desbloqueios ou tutorial.
export const PRACTICE={
 linear:{dp:14,allowed:['linear'],groups:[light(5)],hint:'Implante Lina perto do caminho e observe as consultas.'},
 binary:{dp:20,allowed:['binary'],groups:[ordered(5)],hint:'Todos os vetores estão ordenados: Zerone pode pesquisar diretamente.'},
 merge:{dp:28,allowed:['merge','binary'],groups:[group('cargo',4,48,20,false,.38,4)],hint:'Posicione Maji antes de Zerone para ordenar as cargas.'},
 bubble:{dp:15,allowed:['bubble','binary'],groups:[group('cargo',4,12,12,false,.42,4)],hint:'Use Awa para ordenar cargas pequenas com poucos PE.'},
 insertion:{dp:18,allowed:['insertion','binary'],groups:[{...group('cargo',4,48,20,false,.42,4),nearly:true}],hint:'Komi aproveita as poucas inversões; Zerone resolve as consultas.'},
 hash:{dp:18,allowed:['hash'],groups:[group('cargo',4,16,24,false,.37,4)],hint:'Hyo constrói um índice e o reutiliza para as consultas.'}
};
export function practiceLevel(id){const p=PRACTICE[id];if(!p)return TRAINING;return {id:'practice-'+id,name:'Prática · '+id,path:PATH,dp:p.dp,hp:3,allowed:[...p.allowed],waves:[wave('Experimento',p.hint,...p.groups)]};}
