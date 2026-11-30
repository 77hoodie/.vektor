// Cada yield corresponde a uma comparação entre chaves. Não mede tempo de CPU.
export function* linearSearch(values, key) {
  for (let i = 0; i < values.length; i++) {
    yield { indices: [i], key };
    if (values[i] === key) return i;
  }
  return -1;
}
export function* binarySearch(values, key) {
  let lo = 0, hi = values.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    yield { indices: [mid], key };
    if (values[mid] === key) return mid;
    if (values[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
export function* mergeSort(input) {
  const values = [...input];
  const aux = new Array(values.length);
  function* sort(lo, hi) {
    if (hi - lo <= 1) return;
    const mid = Math.floor((lo + hi) / 2);
    yield* sort(lo, mid);
    yield* sort(mid, hi);
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
      yield { indices: [i, j], key: null };
      aux[k++] = values[i] <= values[j] ? values[i++] : values[j++];
    }
    while (i < mid) aux[k++] = values[i++];
    while (j < hi) aux[k++] = values[j++];
    for (k = lo; k < hi; k++) values[k] = aux[k];
  }
  yield* sort(0, values.length);
  return values;
}
export function runAlgorithm(generator) {
  let comparisons = 0, step = generator.next();
  while (!step.done) { comparisons++; step = generator.next(); }
  return { result: step.value, comparisons };
}
// Os passos de ordenação correspondem a comparações entre chaves.
export function* bubbleSort(input) {
 const a=[...input];
 for(let end=a.length-1;end>0;end--){let changed=false;for(let i=0;i<end;i++){yield {indices:[i,i+1],key:null};if(a[i]>a[i+1]){[a[i],a[i+1]]=[a[i+1],a[i]];changed=true;}}if(!changed)break;}return a;
}
export function* insertionSort(input) {
 const a=[...input];for(let i=1;i<a.length;i++){const v=a[i];let j=i-1;while(j>=0){yield {indices:[j,i],key:null};if(a[j]<=v)break;a[j+1]=a[j];j--;}a[j+1]=v;}return a;
}
export const hashIndex=(key,size)=>((key%size)+size)%size;
// Encadeamento separado. Custo modelado: alocação por bucket, hash, inserção e comparação.
export function* buildHash(values,capacity=Math.max(1,values.length*2+1)){
 const buckets=[];for(let i=0;i<capacity;i++){yield {operation:'allocate'};buckets.push([]);}
 for(let i=0;i<values.length;i++){const key=values[i];yield {operation:'hash'};const bucket=buckets[hashIndex(key,capacity)];yield {operation:'insert'};bucket.push(key);}return buckets;
}
export function* hashSearch(buckets,key){yield {operation:'hash',key};const bucket=buckets[hashIndex(key,buckets.length)];for(const v of bucket){yield {operation:'compare',key};if(v===key)return true;}return false;}
export function measureWork(gen){let steps=0,comparisons=0,s=gen.next();while(!s.done){steps++;if(!s.value.operation||s.value.operation==='compare')comparisons++;s=gen.next();}return {result:s.value,steps,comparisons};}
