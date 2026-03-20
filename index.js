const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

const problems = [
  { id: 1, title: "Two Sum", difficulty: "Easy" },
  { id: 2, title: "Reverse Linked List", difficulty: "Medium" },
  { id: 3, title: "LRU Cache", difficulty: "Hard" }
];

app.get("/", (req, res) => {
  res.send("API is running . . . ");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});