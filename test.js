const { add, subtract, multiply, divide, power } = require("./index");

let passed = 0;
let failed = 0;

function assert(name, actual, expected) {
  if (actual === expected) {
    console.log(`PASS: ${name}`);
    passed++;
  } else {
    console.log(`FAIL: ${name} — expected ${expected}, got ${actual}`);
    failed++;
  }
}

assert("add(2,3)", add(2, 3), 5);
assert("subtract(5,3)", subtract(5, 3), 2);
assert("multiply(4,3)", multiply(4, 3), 12);
assert("divide(10,2)", divide(10, 2), 5);

assert("power(2,3)", power(2, 3), 8);
assert("power(5,0)", power(5, 0), 1);
assert("power(10,1)", power(10, 1), 10);

function assertThrows(name, fn) {
  try {
    fn();
    console.log(`FAIL: ${name} — expected TypeError to be thrown`);
    failed++;
  } catch (e) {
    if (e instanceof TypeError) {
      console.log(`PASS: ${name}`);
      passed++;
    } else {
      console.log(`FAIL: ${name} — expected TypeError, got ${e.constructor.name}: ${e.message}`);
      failed++;
    }
  }
}

// Validation tests
assertThrows("add(string, number)", () => add("hello", 3));
assertThrows("add(NaN, number)", () => add(NaN, 3));
assertThrows("add(Infinity, number)", () => add(Infinity, 3));
assertThrows("add(undefined, number)", () => add(undefined, 3));
assertThrows("add(null, number)", () => add(null, 3));
assertThrows("add(boolean, number)", () => add(true, 3));
assertThrows("subtract(string, number)", () => subtract("x", 1));
assertThrows("multiply(number, NaN)", () => multiply(2, NaN));
assertThrows("divide(number, Infinity)", () => divide(1, Infinity));
assertThrows("power(string, number)", () => power("2", 3));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
