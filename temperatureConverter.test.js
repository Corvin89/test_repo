"use strict";

/**
 * Lightweight, dependency-free test suite for the temperatureConverter module.
 *
 * Run with: `node temperatureConverter.test.js`
 * Exits with a non-zero status code if any assertion fails, so it can be
 * wired into CI without a test runner.
 */

const assert = require("assert");
const {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
} = require("./temperatureConverter");

let passed = 0;

/**
 * Runs a single named test case and reports the result.
 * @param {string} name - Human-readable test description.
 * @param {() => void} fn - The test body; should throw on failure.
 */
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ✓ ${name}`);
}

const EPSILON = 1e-9;

test("celsiusToFahrenheit converts boiling point", () => {
  assert.ok(Math.abs(celsiusToFahrenheit(100) - 212) < EPSILON);
});

test("fahrenheitToCelsius converts freezing point", () => {
  assert.ok(Math.abs(fahrenheitToCelsius(32) - 0) < EPSILON);
});

test("celsiusToKelvin converts freezing point", () => {
  assert.ok(Math.abs(celsiusToKelvin(0) - 273.15) < EPSILON);
});

test("kelvinToCelsius round-trips with celsiusToKelvin", () => {
  assert.ok(Math.abs(kelvinToCelsius(celsiusToKelvin(25)) - 25) < EPSILON);
});

test("rejects non-numeric input with TypeError", () => {
  assert.throws(() => celsiusToFahrenheit("hot"), TypeError);
});

test("rejects temperatures below absolute zero with RangeError", () => {
  assert.throws(() => celsiusToKelvin(-300), RangeError);
});

console.log(`\n${passed} tests passed.`);
