const shifts = require('./shifts');

let failures = 0;
function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    console.error(`FAIL: ${label} - expected ${expected}, got ${actual}`);
    failures++;
  } else {
    console.log(`PASS: ${label}`);
  }
}

assertEqual(shifts.isValidShift(8), true, 'a normal shift is valid');
assertEqual(shifts.isValidShift(0), false, 'a zero-hour shift is invalid');
assertEqual(shifts.isValidShift(30), false, 'a shift over 24 hours is invalid');

const pay = shifts.calculatePay(6, 20.33);
assertEqual(pay, 122, 'pay for a 6-hour shift at $20.33/hr rounds to 122');
assertEqual(shifts.calculatePay(10, 20), 220, 'overtime: 10-hour shift at $20/hr');
assertEqual(shifts.calculatePay(9, 20.33), 193, 'overtime + rounding: 9-hour shift at $20.33/hr');
assertEqual(shifts.calculatePay(8, 20, true), 320, 'holiday: 8-hour shift at $20/hr pays double');

process.exitCode = failures > 0 ? 1 : 0;