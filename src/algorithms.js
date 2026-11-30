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
