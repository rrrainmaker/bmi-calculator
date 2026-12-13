const express = require('express');
const { calculateBmi, getCategory } = require('../utils/bmi');
const renderPage = require('../views/page');

const router = express.Router();

router.get('/', (req, res) => {
  res.send(renderPage());
});

router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  const missing = [weight, height].some(
    (v) => v === undefined || String(v).trim() === ''
  );
  const w = Number(weight);
  const h = Number(height);

  if (missing || !Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
    return res.status(400).send(
      renderPage({
        weight,
        height,
        error: 'Please enter valid positive numbers for weight and height.',
      })
    );
  }

  const bmi = calculateBmi(w, h);
  const category = getCategory(bmi);

  res.send(renderPage({ weight, height, result: { bmi: bmi.toFixed(1), ...category } }));
});

module.exports = router;