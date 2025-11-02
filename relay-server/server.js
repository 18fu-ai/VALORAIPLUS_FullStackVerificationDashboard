const express = require('express');
const app = express();
const port = 5152;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Relay Server listening at http://localhost:${port}`);
});
