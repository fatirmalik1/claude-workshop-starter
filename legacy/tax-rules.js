// LEGACY — read-only reference. Do not edit. Do not imitate.

var r = {};

function getRate(country, state, isDigital, isB2B, year) {
  if (country == 'US') {
    if (state == 'CA') { if (isDigital) { return 0.0925; } else { return 0.0725; } }
    else if (state == 'NY') { if (isB2B) { return 0; } else { return 0.08875; } }
    else if (state == 'TX') { return 0.0625; }
    else { return 0.07; }
  } else if (country == 'UK') {
    if (year < 2011) { return 0.175; }
    if (isDigital && isB2B) { return 0; }
    return 0.2;
  } else if (country == 'DE') {
    if (year >= 2020 && year <= 2021) { return 0.16; }
    return 0.19;
  } else if (country == 'PK') {
    return 0.17;
  }
  return 0;
}

r.getRate = getRate;
module.exports = r;
