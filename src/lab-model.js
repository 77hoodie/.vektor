import {linearSearch,binarySearch,mergeSort,runAlgorithm} from './algorithms.js';
export const LABS=[
 {id:'fundamentals',type:'instructor',title:'Fundamentos',desc:'O que são algoritmos, vetores e comparações.'},
 {id:'linear',type:'linear',title:'Busca linear',desc:'Percorrer os dados, um elemento de cada vez.'},
 {id:'binary',type:'binary',title:'Busca binária',desc:'Descartar metade do intervalo a cada passo.'},
 {id:'merge',type:'merge',title:'Merge sort',desc:'Dividir e intercalar listas ordenadas.'},
 {id:'bubble',type:'bubble',title:'Bubble sort',desc:'Comparar vizinhos e trocar posições.'},
 {id:'insertion',type:'insertion',title:'Insertion sort',desc:'Inserir elementos em uma parte ordenada.'},
 {id:'hash',type:'hash',title:'Tabela hash',desc:'Calcular índices, tratar colisões e consultar.'}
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
export function makeSortLab(kind,values){return {kind,values:[...values],i:0,end:values.length-1,changed:false,j:0,outer:1,key:values[1],count:0,done:values.length<2};}
export function sortPair(s){return s.kind==='bubble'?[s.i,s.i+1]:[s.j,s.j+1];}
export function sortDecision(s,swap){if(s.done)return false;const [a,b]=sortPair(s),v=s.kind==='insertion'?s.key:s.values[b];if(swap!==(s.values[a]>v))return false;s.count++;if(s.kind==='bubble'){if(swap){[s.values[a],s.values[b]]=[s.values[b],s.values[a]];s.changed=true;}if(++s.i===s.end){if(!s.changed||--s.end<=0)s.done=true;else{s.i=0;s.changed=false;}}}else{if(swap){s.values[b]=s.values[a];s.values[a]=s.key;s.j--;}if(!swap||s.j<0){s.outer++;if(s.outer>=s.values.length)s.done=true;else{s.key=s.values[s.outer];s.j=s.outer-1;}}}return true;}
export function makeHashLab(){return {values:[7,12,9,16,21],buckets:Array.from({length:5},()=>[]),index:0,query:12,stage:'build',cursor:0,comparisons:0,done:false};}
export function hashPlace(s,i){if(s.stage!=='build'||s.values[s.index]%5!==i)return false;s.buckets[i].push(s.values[s.index++]);if(s.index===s.values.length)s.stage='bucket';return true;}
export function hashChoose(s,i){if(s.stage!=='bucket'||i!==s.query%5)return false;s.stage='probe';return true;}
export function hashProbe(s,i){if(s.stage!=='probe'||i!==s.cursor)return false;const b=s.buckets[s.query%5];s.comparisons++;if(b[i]===s.query){s.done=true;s.stage='done';}else s.cursor++;return true;}
