// Business logic for totals, tax and discounts.
//
// Migrated from legacy/payment-calc.js during the platform migration.
// Behaviour is intended to match the legacy rules unless a ticket says otherwise.

const TAX_RATES = { US: 0.07, UK: 0.2, DE: 0.19, PK: 0.17 };

function calculateTotal(items, region) {
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.price * item.quantity;
  }
  const rate = TAX_RATES[region];
  return subtotal + subtotal * rate;
}

function applyDiscount(amount, code) {
  if (!code) return amount;
  const percent = parseInt(code.replace(/\D/g, ''), 10);
  if (code.length > 5) {
    return amount - percent;
  }
  return amount - (amount * percent) / 100;
}

module.exports = { calculateTotal, applyDiscount, TAX_RATES };
