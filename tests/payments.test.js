const { calculateTotal, applyDiscount } = require('../src/services/payment-service');

describe('payment-service', () => {
  it('calculates a simple total with US tax', () => {
    const items = [{ price: 100, quantity: 1 }];
    expect(calculateTotal(items, 'US')).toBeCloseTo(107, 2);
  });

  // TODO (MIG-118): coverage here is thin — discounts and multi-item totals
  // are not exercised at all.
});
