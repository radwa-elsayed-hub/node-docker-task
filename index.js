import express from "express";

const app = express();
const port = 3000;

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Radwa" },
    { id: 2, name: "Omar" },
  ]);
});

app.get("/tasks", (req, res) => {
  res.json([
    { id: 1, task: "Learn Docker" },
    { id: 2, task: "Build Node API" },
  ]);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
