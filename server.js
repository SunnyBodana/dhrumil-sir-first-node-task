const express = require("express");
const app = express();

app.use(express.json());

let student = [
  { id: 1, name: "xyz", course: "node" },
  { id: 2, name: "pqr", course: "react" }
];

const PORT = 5000;

// health check
app.get("/", (req, res) => {
  res.send("Working");
});

// GET all students
app.get("/students", (req, res) => {
  res.json(student);
});

// INSERT student (same expectedId logic)
app.post("/students", (req, res) => {
  const expectedId = student.length + 1;

  if (req.body.id !== expectedId) {
    return res.status(400).json({
      error: `Invalid id. Expected id: ${expectedId}`
    });
  }

  student.push(req.body);
  res.status(201).json(req.body);
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  student = student.filter(s => s.id !== id);
  res.json(student);
});

// UPDATE student
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  student = student.map(s =>
    s.id === id ? { ...s, ...req.body } : s
  );

  res.json({ message: "User updated" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
