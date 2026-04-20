const express = require("express");
const bodyParser = require("body-parser");
const { bubbleSort, insertionSort, quickSort } = require("./sortUtils");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

function validateArrayInput(req, res, next) {
  const { array } = req.body;

  if (!array || !Array.isArray(array)) {
    return res
      .status(400)
      .json({
        error: 'Request body must include an "array" field containing numbers.',
      });
  }

  if (!array.every((v) => typeof v === "number" && !Number.isNaN(v))) {
    return res
      .status(400)
      .json({ error: "All array elements must be valid numbers." });
  }

  next();
}

app.post("/sort/quick", validateArrayInput, (req, res) => {
  const { array } = req.body;
  const result = quickSort(array);
  res.json({ sorted: result });
});

app.post("/sort/bubble", validateArrayInput, (req, res) => {
  const { array } = req.body;
  const result = bubbleSort(array);
  res.json({ sorted: result });
});

app.post("/sort/insertion", validateArrayInput, (req, res) => {
  const { array } = req.body;
  const result = insertionSort(array);
  res.json({ sorted: result });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Sorting API server is running on http://localhost:${PORT}`);
});
