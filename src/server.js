// Express HTTP server — entry point for the workshop starter API.
const express = require('express');

const mathRoutes = require('./routes/math');
const paymentRoutes = require('./routes/payments');
const userRoutes = require('./routes/users');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/', mathRoutes);
app.use('/', paymentRoutes);
app.use('/', userRoutes);

// Fallback error handler.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`claude-workshop-starter listening on :${PORT}`));
}

module.exports = app;
