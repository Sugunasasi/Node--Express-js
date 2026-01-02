const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Node.js and Express.js');
});

app.get('/about', (req, res) => {
  res.send('This is About Page');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
