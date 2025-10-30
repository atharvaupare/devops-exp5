const express = require('express');
const app = express();
const axios = require('axios');

app.use(express.json());

app.post('/submit', async (req, res) => {
  try {
    const response = await axios.post('http://backend:5000/submit', req.body);
    res.send(response.data);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get('/', (req, res) => {
  res.send("Node.js Frontend running!");
});

app.listen(3000, () => console.log("Frontend on port 3000"));
