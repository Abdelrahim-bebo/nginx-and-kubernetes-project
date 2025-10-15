const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from Node App 1!');
});

app.listen(port, () => {
  console.log(`App1 running on port ${port}`);
});

