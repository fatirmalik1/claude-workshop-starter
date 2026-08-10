// Arithmetic routes.
const express = require('express');
const { add, subtract, multiply, divide } = require('../services/math-utils');

const router = express.Router();

router.post('/add', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: add(a, b) });
});

router.post('/subtract', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: subtract(a, b) });
});

router.post('/multiply', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: multiply(a, b) });
});

router.post('/divide', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: divide(a, b) });
});

module.exports = router;
