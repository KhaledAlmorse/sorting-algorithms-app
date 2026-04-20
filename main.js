// Create a class SortedAlgorithm with multiple sort methods and options
class SortedAlgorithm {
  constructor(type, array, options = {}) {
    this.type = String(type).toLowerCase();
    if (!Array.isArray(array)) {
      throw new TypeError("array must be an array");
    }

  

    this.order = options.order === "desc" ? "desc" : "asc";
    this.compare =
      this.order === "asc"
        ? (a, b) => (a > b ? 1 : a < b ? -1 : 0)
        : (a, b) => (a < b ? 1 : a > b ? -1 : 0);

    this.validateArray(array);
    this.array = [...array];
  }

  validateArray(array) {
    if (!Array.isArray(array)) {
      throw new TypeError("array must be an array");
    }
    for (const [index, value] of array.entries()) {
      if (typeof value !== "number" || Number.isNaN(value)) {
        throw new TypeError(
          `array element at index ${index} must be a valid number, got ${value}`,
        );
      }
    }
  }

  setArray(array) {
    this.validateArray(array);
    this.array = [...array];
    return this;
  }

  setType(type) {
    this.type = String(type).toLowerCase();
    return this;
  }

  setOrder(order) {
    this.order = order === "desc" ? "desc" : "asc";
    this.compare =
      this.order === "asc"
        ? (a, b) => (a > b ? 1 : a < b ? -1 : 0)
        : (a, b) => (a < b ? 1 : a > b ? -1 : 0);
    return this;
  }

  sort() {
    this.validateArray(this.array);

    switch (this.type) {
      case "bubble":
        return this.bubbleSort();
      case "selection":
        return this.selectionSort();
      case "insertion":
        return this.insertionSort();
      case "quick":
        return this.quickSort();
      case "quick-recursive":
        return this.quickSortRecursive();
      case "quick-iterative":
        return this.quickSortIterative();
      case "merge":
        return this.mergeSort();
      default:
        throw new Error("Invalid sorting type");
    }
  }

  bubbleSort() {
    const arr = [...this.array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        if (this.compare(arr[j], arr[j + 1]) > 0) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
        }
      }
      if (!swapped) break;
    }

    this.array = arr;
    return this.array;
  }

  selectionSort() {
    //* Selection sort implementation
    const arr = [...this.array];
    const n = arr.length;
    //* This method iteratively selects the minimum (or maximum) element from the unsorted portion and swaps it with the first unsorted element, maintaining the class comparison rules (asc/desc).
    for (let i = 0; i < n - 1; i++) {
      let best = i;
      for (let j = i + 1; j < n; j++) {
        if (this.compare(arr[j], arr[best]) < 0) {
          best = j;
        }
      }
      if (best !== i) {
        [arr[i], arr[best]] = [arr[best], arr[i]];
      }
    }

    this.array = arr;
    return this.array;
  }

  // * Insertion sort implementation
  insertionSort() {
    const arr = [...this.array];
    const n = arr.length;

    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      //* This method iteratively inserts elements from the sorted portion into the unsorted portion, maintaining the class comparison rules (asc/desc).
      while (j >= 0 && this.compare(arr[j], key) > 0) {
        arr[j + 1] = arr[j];
        j -= 1;
      }
      arr[j + 1] = key;
    }

    this.array = arr;
    return this.array;
  }

  //* Quick sort implementation using in-place, optimized divide-and-conquer.
  //* Recursive variant (quickSortRecursive) and iterative variant (quickSortIterative) are available.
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
    return this.array;
  }

  quickSortIterative() {
    const arr = this.array;
    const stack = [{ low: 0, high: arr.length - 1 }];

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

    while (stack.length) {
      const { low, high } = stack.pop();
      if (low >= high) continue;

      const pivotIndex = partition(low, high);

      if (pivotIndex - low < high - pivotIndex) {
        if (pivotIndex < high) stack.push({ low: pivotIndex, high });
        if (low < pivotIndex - 1) stack.push({ low, high: pivotIndex - 1 });
      } else {
        if (low < pivotIndex - 1) stack.push({ low, high: pivotIndex - 1 });
        if (pivotIndex < high) stack.push({ low: pivotIndex, high });
      }
    }

    return this.array;
  }

  quickSort() {
    return this.quickSortRecursive();
  }

  mergeSort() {
    //* Merge sort implementation using divide-and-conquer
    const merge = (left, right) => {
      const result = [];
      let i = 0;
      let j = 0;
      //* Merge two sorted arrays while maintaining the class comparison rules (asc/desc)
      while (i < left.length && j < right.length) {
        if (this.compare(left[i], right[j]) <= 0) {
          result.push(left[i++]);
        } else {
          result.push(right[j++]);
        }
      }
      //* Concatenate any remaining elements from left or right
      return result.concat(left.slice(i), right.slice(j));
    };
    //* Recursive function to divide the array into halves and merge sorted halves
    const recurse = (arr) => {
      if (arr.length <= 1) return arr;
      const mid = Math.floor(arr.length / 2);
      const left = recurse(arr.slice(0, mid));
      const right = recurse(arr.slice(mid));
      return merge(left, right);
    };

    //* Copy input array before recursion to avoid in-place data race with object consumers
    this.array = recurse([...this.array]);
    return this.array;
  }

  //* Utility method to display the current state of the array
  display() {
    console.log(this.array);
  }
}

//* Example usage
const inputArray = [33, 10, 55, 71, 29, 3, 78, 24];

//* Create instances of SortedAlgorithm with different sorting types and options
const algoQuick = new SortedAlgorithm("quick", inputArray, { order: "asc" });
console.log("Original:", inputArray);
console.log("Quick sorted (asc):", algoQuick.sort());

const algoBubble = new SortedAlgorithm("bubble", inputArray, { order: "desc" });
console.log("Bubble sorted (desc):", algoBubble.sort());

const algoMerge = new SortedAlgorithm("merge", inputArray, { order: "asc" });
console.log("Merge sorted (asc):", algoMerge.sort());

const algoQuickRecursive = new SortedAlgorithm("quick-recursive", inputArray, {
  order: "asc",
});
console.log("Quick recursive sorted (asc):", algoQuickRecursive.sort());

const algoQuickIterative = new SortedAlgorithm("quick-iterative", inputArray, {
  order: "asc",
});
console.log("Quick iterative sorted (asc):", algoQuickIterative.sort());

algoQuickIterative.display();
