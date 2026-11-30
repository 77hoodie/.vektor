export const COLS = 12, ROWS = 7;
export const PATH = [[0,3],[1,3],[2,3],[3,3],[4,3],[4,2],[4,1],[5,1],[6,1],[7,1],[8,1],[8,2],[8,3],[8,4],[9,4],[10,4],[11,4]];
const pathKeys = new Set(PATH.map(([x,z])=>`${x},${z}`));
export const tileType = (x,z) => x<0||x>=COLS||z<0||z>=ROWS ? 'void' : pathKeys.has(`${x},${z}`) ? 'path' : (x===0||x===COLS-1||z===0||z===ROWS-1) ? 'blocked' : 'deploy';
export const OPERATORS = {
  linear: {person:'Lina',name:'Busca linear', short:'BL', cost:7, rate:42, range:2.4, color:'#e0ad69', complexity:'O(n)', note:'Aceita qualquer vetor. Boa para poucas consultas.'},
  binary: {person:'Zerone',name:'Busca binária', short:'BB', cost:10, rate:42, range:2.4, color:'#78b9f3', complexity:'O(log n)', note:'Só atende vetores ordenados.'},
  merge: {person:'Maji',name:'Merge sort', short:'MS', cost:11, rate:110, range:2.65, color:'#79c6a1', complexity:'O(n log n)', note:'Ordena o vetor uma vez. Não resolve consultas.'},
  bubble:{person:'Awa',name:'Bubble sort',short:'BS',cost:5,rate:65,range:2.4,color:'#ce8fa9',complexity:'O(n²)',note:'Ordenação barata por trocas adjacentes. Melhor caso O(n).'},
  insertion:{person:'Komi',name:'Insertion sort',short:'IS',cost:8,rate:85,range:2.4,color:'#c18c64',complexity:'O(n²)',note:'Eficiente em vetores pequenos ou quase ordenados. Melhor caso O(n).'},
  hash:{person:'Hyo',name:'Tabela hash',short:'HT',cost:18,rate:100,range:2.2,color:'#a49acb',complexity:'O(n) por consulta no pior caso',note:'Constrói um índice auxiliar; consultas O(1) esperado. Usa memória adicional.'}
};
// Velocidade em células/s. Cada item da onda gera um inimigo.
export const WAVES = [
  {title:'Primeiras consultas', hint:'Vetores pequenos, sem ordem. Uma busca linear basta.', groups:[{count:5,n:12,q:2,sorted:false,speed:.68,interval:1.7}]},
  {title:'Dados ordenados', hint:'A busca binária precisa de menos comparações nestes vetores.', groups:[{count:6,n:64,q:8,sorted:true,speed:.72,interval:1.8}]},
  {title:'Reutilização', hint:'Muitas consultas no mesmo vetor. Ordenar uma vez pode compensar.', groups:[{count:5,n:64,q:24,sorted:false,speed:.54,interval:3.0}]},
  {title:'Carga mista', hint:'Observe a ordem e a quantidade de consultas. Nem todo vetor precisa ser ordenado.', groups:[{count:3,n:32,q:1,sorted:false,speed:.85,interval:1.4},{count:3,n:128,q:12,sorted:true,speed:.67,interval:2},{count:3,n:64,q:24,sorted:false,speed:.52,interval:3}]}
];
export function makeWave(index) {
  let at=0; const list=[];
  for (const g of WAVES[index].groups) for(let i=0;i<g.count;i++){list.push({...g,at});at+=g.interval;}
  return list;
}

export const isSorter=type=>['merge','bubble','insertion'].includes(type);
