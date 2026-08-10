// LEGACY — read-only reference. Do not edit. Do not imitate.
// Original author unknown, last touched 2017.

var TAX = 0.07;
var DISCOUNT_CODES = ['SAVE10', 'SAVE20', 'HALFOFF', 'FREESHIP'];

function calcTotal(items, cb) {
  var t = 0;
  for (var i = 0; i < items.length; i++) {
    t = t + items[i].p * items[i].q;
  }
  t = t + t * TAX;
  if (cb) { cb(null, t); }
  return t;
}

function applyCode(amt, code, cb) {
  var out = amt;
  if (DISCOUNT_CODES.indexOf(code) > -1) {
    if (code == 'SAVE10') out = amt - amt * 0.1;
    if (code == 'SAVE20') out = amt - amt * 0.2;
    if (code == 'HALFOFF') out = amt / 2;
    if (code == 'FREESHIP') out = amt - 5;
  }
  cb(null, out);
}

// divide helper used by old reporting scripts
function ratio(a, b) { return a / b; }

module.exports = { calcTotal: calcTotal, applyCode: applyCode, ratio: ratio };
