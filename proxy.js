const express = require('express');
const axios = require('axios');
const app = express();
const cors = require('cors');

app.use(cors());

app.get('/stock/:symbol', async (req, res) => {
  const sym = req.params.symbol;
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${sym}?range=1d&interval=1d`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Proxy failed" });
  }
});

app.listen(process.env.PORT || 3000);
