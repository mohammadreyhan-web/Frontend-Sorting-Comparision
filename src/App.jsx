import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const bubbleSort = (arr) => {
    const a = [...arr];
    const start = performance.now();

    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
        }
      }
    }

    const end = performance.now();

    return {
      sorted: a,
      executionTime: (end - start).toFixed(4),
      complexity: "Best: O(n), Average: O(n²), Worst: O(n²)",
    };
  };

  const mergeSort = (arr) => {
    const merge = (left, right) => {
      const result = [];
      let i = 0;
      let j = 0;

      while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
          result.push(left[i++]);
        } else {
          result.push(right[j++]);
        }
      }

      return [
        ...result,
        ...left.slice(i),
        ...right.slice(j),
      ];
    };

    const sort = (array) => {
      if (array.length <= 1) return array;

      const mid = Math.floor(array.length / 2);

      return merge(
        sort(array.slice(0, mid)),
        sort(array.slice(mid))
      );
    };

    const start = performance.now();
    const sorted = sort(arr);
    const end = performance.now();

    return {
      sorted,
      executionTime: (end - start).toFixed(4),
      complexity: "Best/Average/Worst: O(n log n)",
    };
  };

  const compareAlgorithms = () => {
    const numbers = input
      .split(",")
      .map((num) => Number(num.trim()))
      .filter((num) => !isNaN(num));

    if (!numbers.length) return;

    setResult({
      bubble: bubbleSort(numbers),
      merge: mergeSort(numbers),
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Bubble Sort vs Merge Sort</h2>

      <input
        type="text"
        placeholder="Enter numbers e.g. 5,2,8,1,9"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button onClick={compareAlgorithms}>
        Compute
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <div
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>Bubble Sort</h3>
            <p>
              <strong>Sorted Output:</strong>{" "}
              {result.bubble.sorted.join(", ")}
            </p>
            <p>
              <strong>Time Complexity:</strong>{" "}
              {result.bubble.complexity}
            </p>
            <p>
              <strong>Execution Time:</strong>{" "}
              {result.bubble.executionTime} ms
            </p>
          </div>

          <div
            style={{
              border: "1px solid #ccc",
              padding: "15px",
            }}
          >
            <h3>Merge Sort</h3>
            <p>
              <strong>Sorted Output:</strong>{" "}
              {result.merge.sorted.join(", ")}
            </p>
            <p>
              <strong>Time Complexity:</strong>{" "}
              {result.merge.complexity}
            </p>
            <p>
              <strong>Execution Time:</strong>{" "}
              {result.merge.executionTime} ms
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;