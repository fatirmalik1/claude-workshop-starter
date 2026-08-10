// Payment routes.
const express = require('express');
const { calculateTotal, applyDiscount } = require('../services/payment-service');

const router = express.Router();

router.post('/calculate-total', (req, res) => {
  const { items, region } = req.body;
  res.json({ total: calculateTotal(items, region) });
});

router.post('/apply-discount', (req, res) => {
  const { amount, code } = req.body;
  res.json({ amount: applyDiscount(amount, code) });
});

module.exports = router;
