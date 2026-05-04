const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

// simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// sample data
let items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" }
];

// GET endpoint
app.get('/api/items', (req, res) => {
  res.json(items);
});

// POST endpoint
app.post('/api/items', (req, res) => {
  const newItem = req.body;
  items.push(newItem);
  res.json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});