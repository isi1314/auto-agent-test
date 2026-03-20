// Simple utility library for testing the auto-agent

function validate(...args) {
  for (const arg of args) {
    if (typeof arg !== "number" || !isFinite(arg)) {
      throw new TypeError(`Expected a finite number, got ${typeof arg === "number" ? arg : JSON.stringify(arg)}`);
    }
  }
}

function add(a, b) {
  validate(a, b);
  return a + b;
}

function subtract(a, b) {
  validate(a, b);
  return a - b;
}

function multiply(a, b) {
  validate(a, b);
  return a * b;
}

function divide(a, b) {
  validate(a, b);
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

function power(base, exponent) {
  validate(base, exponent);
  return Math.pow(base, exponent);
}

module.exports = { add, subtract, multiply, divide, power };
