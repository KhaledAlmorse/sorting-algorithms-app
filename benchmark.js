class SortedAlgorithm {
  constructor(type, array, options = {}) {
    this.type = String(type).toLowerCase();
    if (!Array.isArray(array)) throw new TypeError("array must be an array");
    this.order = options.order === "desc" ? "desc" : "asc";
    this.compare =
      this.order === "asc"
        ? (a, b) => (a > b ? 1 : a < b ? -1 : 0)
        : (a, b) => (a < b ? 1 : a > b ? -1 : 0);
    this.validateArray(array);
    this.array = [...array];
  }

  validateArray(array) {
    if (!Array.isArray(array)) throw new TypeError("array must be an array");
    for (const [i, v] of array.entries()) {
      if (typeof v !== "number" || Number.isNaN(v)) {
        throw new TypeError(
          `array element at index ${i} must be a valid number, got ${v}`,
        );
      }
    }
  }

  sort() {
    return this.quickSortRecursive();
  }

  quickSortRecursive() {
    const arr = this.array;

    const partition = (low, high) => {
      const pivot = arr[Math.floor((low + high) / 2)];
      let i = low;
      let j = high;

      while (i <= j) {
        while (i <= j && this.compare(arr[i], pivot) < 0) i++;
        while (i <= j && this.compare(arr[j], pivot) > 0) j--;
        if (i <= j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          i++;
          j--;
        }
      }
      return i;
    };

    const quickSortRec = (low, high) => {
      while (low < high) {
        const pivotIndex = partition(low, high);
        if (pivotIndex - low < high - pivotIndex) {
          quickSortRec(low, pivotIndex - 1);
          low = pivotIndex;
        } else {
          quickSortRec(pivotIndex, high);
          high = pivotIndex - 1;
        }
      }
    };

    quickSortRec(0, arr.length - 1);
    return arr;
  }
}

function randomArray(size) {
  return Array.from({ length: size }, () => Math.random() * 2000000 - 1000000);
}

const sizes = [10, 1000, 100000];
const runs = 5;

console.log("Benchmark starting...");
for (const size of sizes) {
  let ourTotal = 0;
  let builtinTotal = 0;

  for (let r = 0; r < runs; r++) {
    const arr = randomArray(size);

    const algo = new SortedAlgorithm("quick", arr);
    let start = performance.now();
    algo.sort();
    ourTotal += performance.now() - start;

    const arr2 = [...arr];
    start = performance.now();
    arr2.sort((a, b) => a - b);
    builtinTotal += performance.now() - start;
  }

  console.log(
    `size ${size}: our ${(ourTotal / runs).toFixed(3)} ms, builtin ${(builtinTotal / runs).toFixed(3)} ms`,
  );
}
