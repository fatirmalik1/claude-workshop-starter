// User routes.
const express = require('express');
const { registerUser, listUsers } = require('../services/user-service');

const router = express.Router();

router.post('/register', (req, res) => {
  const { email, name } = req.body;
  const user = registerUser({ email, name });
  res.status(201).json(user);
});

router.get('/list', (req, res) => {
  res.json({ users: listUsers() });
});

module.exports = router;
