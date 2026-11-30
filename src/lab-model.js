import {linearSearch,binarySearch,mergeSort,runAlgorithm} from './algorithms.js';
export const LABS=[
 {id:'fundamentals',type:'instructor',title:'Fundamentos',desc:'O que são algoritmos, vetores e comparações.'},
 {id:'linear',type:'linear',title:'Busca linear',desc:'Percorrer os dados, um elemento de cada vez.'},
 {id:'binary',type:'binary',title:'Busca binária',desc:'Descartar metade do intervalo a cada passo.'},
 {id:'merge',type:'merge',title:'Merge sort',desc:'Dividir e intercalar listas ordenadas.'}
];
export function readLabProgress(storage){try{const a=JSON.parse(storage?.getItem('vektor-labs-v1')||'[]');return Array.isArray(a)?LABS.map(l=>l.id).filter(id=>a.includes(id)):[];}catch{return [];}}
export function saveLabProgress(storage,ids){try{storage?.setItem('vektor-labs-v1',JSON.stringify(ids));}catch{}}
export function makeSearch(kind,values,key){return {kind,values:[...values],key,lo:0,hi:values.length-1,next:0,count:0,visited:[],done:!values.length,found:-1};}
export function expectedIndex(s){if(s.done)return -1;return s.kind==='linear'?s.next:Math.floor((s.lo+s.hi)/2);}
export function searchStep(s,index){if(s.done||index!==expectedIndex(s))return {ok:false,reason:s.done?'A busca já terminou.':s.kind==='linear'?'Compare o próximo elemento da esquerda para a direita.':'Compare o elemento central do intervalo ativo.'};const v=s.values[index];s.count++;s.visited.push(index);if(v===s.key){s.done=true;s.found=index;}else if(s.kind==='linear'){s.next++;if(s.next>=s.values.length)s.done=true;}else{if(v<s.key)s.lo=index+1;else s.hi=index-1;if(s.lo>s.hi)s.done=true;}return {ok:true,value:v};}
export function makeMerge(values){return {values:[...values],groups:[values.slice(0,Math.floor(values.length/2)),values.slice(Math.floor(values.length/2))],stage:'split',left:[],right:[],output:[],count:0,round:0,done:false};}
export function splitMerge(s){if(s.stage!=='split')return false;s.stage='merge';s.left=[s.groups[0][0]];s.right=[s.groups[0][1]];return true;}
export function mergePick(s,side){if(s.stage!=='merge'||s.done||!['left','right'].includes(side))return {ok:false};const other=side==='left'?'right':'left';if(!s[side].length||s[other].length&&s[side][0]>s[other][0])return {ok:false};if(s.left.length&&s.right.length)s.count++;s.output.push(s[side].shift());if(!s.left.length&&!s.right.length){if(s.round===0){s.first=s.output;s.round=1;s.left=[s.groups[1][0]];s.right=[s.groups[1][1]];s.output=[];}else if(s.round===1){s.round=2;s.left=s.first;s.right=s.output;s.output=[];}else{s.done=true;}}return {ok:true};}
export function compareCosts(values,keys){const sorted=runAlgorithm(mergeSort(values));return {linear:keys.reduce((n,k)=>n+runAlgorithm(linearSearch(values,k)).comparisons,0),sort:sorted.comparisons,binary:keys.reduce((n,k)=>n+runAlgorithm(binarySearch(sorted.result,k)).comparisons,0)};}
