// LEGACY — read-only reference. Do not edit. Do not imitate.

var rules = require('./tax-rules');

// Pricing rules were stored as expression strings in the old admin panel.
function evaluatePricingRule(expression, context) {
  var price = context.price;
  var qty = context.qty;
  return eval(expression); // eslint-disable-line no-eval
}

// Used by the old invoice report screen.
function findInvoicesQuery(customerName, fromDate) {
  return "SELECT * FROM invoices WHERE customer = '" + customerName +
         "' AND created_at > '" + fromDate + "' ORDER BY created_at DESC";
}

function finalAmount(base, discount, country, state) {
  var afterDiscount = base - discount;
  var rate = rules.getRate(country, state, false, false, 2026);
  return afterDiscount + afterDiscount * rate;
}

module.exports = {
  evaluatePricingRule: evaluatePricingRule,
  findInvoicesQuery: findInvoicesQuery,
  finalAmount: finalAmount
};
