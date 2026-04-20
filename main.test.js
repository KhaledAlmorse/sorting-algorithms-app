const { SortedAlgorithm } = require("./main");

describe("SortedAlgorithm - sorting behavior", () => {
  test("Empty array", () => {
    const algo = new SortedAlgorithm("quick", []);
    expect(algo.sort()).toEqual([]);
  });

  test("Single element array", () => {
    const algo = new SortedAlgorithm("quick", [42]);
    expect(algo.sort()).toEqual([42]);
  });

  test("Already sorted array", () => {
    const input = [1, 2, 3, 4, 5];
    const algo = new SortedAlgorithm("quick", input);
    expect(algo.sort()).toEqual([1, 2, 3, 4, 5]);
  });

  test("Reverse sorted array", () => {
    const input = [5, 4, 3, 2, 1];
    const algo = new SortedAlgorithm("quick", input);
    expect(algo.sort()).toEqual([1, 2, 3, 4, 5]);
  });

  test("Array with duplicate values", () => {
    const input = [5, 1, 3, 3, 2, 5, 1];
    const expected = [1, 1, 2, 3, 3, 5, 5];
    const algo = new SortedAlgorithm("quick", input);
    expect(algo.sort()).toEqual(expected);
  });

  test("Array with negative numbers", () => {
    const input = [-9, 0, 4, -1, 5, -3];
    const expected = [-9, -3, -1, 0, 4, 5];
    const algo = new SortedAlgorithm("quick", input);
    expect(algo.sort()).toEqual(expected);
  });

  test("Large dataset", () => {
    const size = 1000;
    const input = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 2000) - 1000,
    );
    const expected = [...input].sort((a, b) => a - b);

    const algo = new SortedAlgorithm("quick", input);
    expect(algo.sort()).toEqual(expected);
  });

  test("All supported sort types", () => {
    const input = [4, 2, 5, 1, 3];
    const expected = [1, 2, 3, 4, 5];

    const bubble = new SortedAlgorithm("bubble", input);
    expect(bubble.sort()).toEqual(expected);

    const selection = new SortedAlgorithm("selection", input);
    expect(selection.sort()).toEqual(expected);

    const insertion = new SortedAlgorithm("insertion", input);
    expect(insertion.sort()).toEqual(expected);

    const quick = new SortedAlgorithm("quick", input);
    expect(quick.sort()).toEqual(expected);

    const quickRec = new SortedAlgorithm("quick-recursive", input);
    expect(quickRec.sort()).toEqual(expected);

    const quickIter = new SortedAlgorithm("quick-iterative", input);
    expect(quickIter.sort()).toEqual(expected);

    const merge = new SortedAlgorithm("merge", input);
    expect(merge.sort()).toEqual(expected);
  });

  test("Invalid type throws", () => {
    expect(() => new SortedAlgorithm("invalid", [1, 2, 3]).sort()).toThrow(
      "Invalid sorting type",
    );
  });

  test("Non-numeric value throws", () => {
    expect(() => new SortedAlgorithm("quick", [1, "a", 3]).sort()).toThrow(
      "array element at index 1 must be a valid number",
    );
  });

  test("NaN value throws", () => {
    expect(() => new SortedAlgorithm("quick", [1, NaN, 3]).sort()).toThrow(
      "array element at index 1 must be a valid number",
    );
  });
});
