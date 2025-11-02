const express = require('express');
const path = require('path');
const app = express();
const port = 8080;

app.use(express.static(__dirname));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Quantum Dashboard listening at http://localhost:${port}`);
});
