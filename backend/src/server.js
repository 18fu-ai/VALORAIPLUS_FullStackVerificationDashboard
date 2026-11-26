'use strict';
const { createApp } = require('./app');
const port = Number(process.env.PORT || 8080);
createApp()
  .then(app => app.listen(port, () => console.log(`verification backend listening on :${port}`)))
  .catch(e => { console.error('startup failed:', e.message); process.exit(1); });
