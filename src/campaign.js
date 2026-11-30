import {PATH,WAVES} from './level.js';
const route=(points)=>{const out=[points[0]];for(const [x,z] of points.slice(1)){let [a,b]=out.at(-1);if(a!==x&&b!==z)throw Error('Rota diagonal');while(a!==x||b!==z){a+=Math.sign(x-a);b+=Math.sign(z-b);out.push([a,b]);}}return out;};
const group=(kind,count,n,q,sorted,speed,interval)=>({kind,count,n,q,sorted,speed,interval});
const wave=(title,hint,...groups)=>({title,hint,groups});
const light=(count=6)=>group('light',count,12,2,false,.7,1.7);
const ordered=(count=6)=>group('route',count,64,8,true,.65,2);
const cargo=(count=5)=>group('cargo',count,64,18,false,.43,3.8);
export const TRAINING={id:'training',name:'Treinamento',path:PATH,waves:WAVES,dp:22,hp:5,allowed:['linear','binary','merge']};
export const CAMPAIGN=[
 {id:'01-01',name:'Recepção',lab:'linear',path:route([[0,3],[5,3],[5,4],[11,4]]),dp:22,hp:5,allowed:['linear'],waves:[wave('Primeira entrega','Use a busca linear em vetores pequenos.',light(5)),wave('Mais entregas','Distribua as operadoras ao longo da rota.',light(9))]},
 {id:'01-02',name:'Distribuição',lab:'binary',path:route([[0,2],[3,2],[3,4],[8,4],[8,2],[11,2]]),dp:27,hp:5,allowed:['linear','binary'],waves:[wave('Cargas ordenadas','A busca binária usa menos comparações.',ordered(6)),wave('Rotas mistas','Dados ordenados e desordenados.',light(5),ordered(7))]},
 {id:'01-03',name:'Triagem',lab:'merge',path:route([[0,3],[3,3],[3,1],[7,1],[7,4],[11,4]]),dp:39,hp:5,allowed:['linear','binary','merge'],waves:[wave('Preparação','Ordene antes de pesquisar muitas vezes.',cargo(4)),wave('Triagem','Combine as três habilidades.',cargo(4),ordered(5),light(4))]},
 {id:'01-04',name:'Carga pesada',lab:null,path:PATH,dp:43,hp:5,allowed:['linear','binary','merge'],waves:[wave('Horda','Prepare a defesa para a carga pesada.',light(7),ordered(7),cargo(4)),wave('Unidade modular','Quatro cargas independentes. Várias operadoras podem atuar juntas.',{kind:'boss',count:1,speed:.18,interval:1,modules:[{n:24,q:8,sorted:false},{n:96,q:30,sorted:true},{n:48,q:24,sorted:false},{n:32,q:15,sorted:true}]})]}
];
export function mapTile(path,x,z){return x<0||x>=12||z<0||z>=7?'void':path.some(([a,b])=>a===x&&b===z)?'path':x===0||x===11||z===0||z===6?'blocked':'deploy';}
export function waveQueue(waves,index){let at=0;const list=[];for(const g of waves[index].groups)for(let i=0;i<g.count;i++){list.push({...g,at});at+=g.interval;}return list;}
