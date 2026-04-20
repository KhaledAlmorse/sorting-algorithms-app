function bubbleSort(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

function insertionSort(inputArray) {
  const arr = [...inputArray];
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j -= 1;
    }
    arr[j + 1] = key;
  }
  return arr;
}

function quickSort(inputArray) {
  const arr = [...inputArray];
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const less = [];
  const equal = [];
  const greater = [];

  for (const item of arr) {
    if (item < pivot) less.push(item);
    else if (item > pivot) greater.push(item);
    else equal.push(item);
  }

  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

module.exports = { bubbleSort, insertionSort, quickSort };
