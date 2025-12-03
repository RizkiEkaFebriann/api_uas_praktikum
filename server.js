const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/status', (req, res) => {
  res.json({ message: 'JS API siap!' });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
