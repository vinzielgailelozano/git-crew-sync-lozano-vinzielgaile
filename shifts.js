function isValidShift(hours) {
  return hours > 0 && hours <= 24;
}

function calculatePay(hours, rate, isHoliday = false) {
  const regularHours = Math.min(hours, 8);
  const overtimeHours = Math.max(hours - 8, 0);
  const multiplier = isHoliday ? 2 : 1;
  return Math.round((regularHours * rate + overtimeHours * rate * 1.5) * multiplier);
}

module.exports = { isValidShift, calculatePay };