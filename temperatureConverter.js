"use strict";

/**
 * @module temperatureConverter
 *
 * Utilities for converting temperatures between Celsius, Fahrenheit and Kelvin.
 *
 * All functions validate their inputs and throw descriptive errors for
 * invalid arguments. Temperatures below absolute zero are rejected, since
 * they are not physically meaningful.
 */

/**
 * The lowest possible temperature on each supported scale.
 * Values colder than these are physically impossible and are rejected.
 *
 * @readonly
 * @enum {number}
 */
const ABSOLUTE_ZERO = Object.freeze({
  celsius: -273.15,
  fahrenheit: -459.67,
  kelvin: 0,
});

/**
 * Asserts that a value is a finite number.
 *
 * @param {number} value - The value to validate.
 * @param {string} name - The parameter name, used in the error message.
 * @returns {void}
 * @throws {TypeError} If `value` is not a finite number.
 */
function assertFiniteNumber(value, name) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new TypeError(`${name} must be a number, received: ${typeof value}`);
  }
  if (!Number.isFinite(value)) {
    throw new RangeError(`${name} must be finite, received: ${value}`);
  }
}

/**
 * Asserts that a temperature is not below absolute zero for its scale.
 *
 * @param {number} value - The temperature value.
 * @param {keyof ABSOLUTE_ZERO} scale - The temperature scale.
 * @returns {void}
 * @throws {RangeError} If `value` is below absolute zero for the scale.
 */
function assertAboveAbsoluteZero(value, scale) {
  const minimum = ABSOLUTE_ZERO[scale];
  if (value < minimum) {
    throw new RangeError(
      `${scale} temperature ${value} is below absolute zero (${minimum})`
    );
  }
}

/**
 * Converts a temperature from Celsius to Fahrenheit.
 *
 * @param {number} celsius - Temperature in degrees Celsius.
 * @returns {number} Temperature in degrees Fahrenheit.
 * @throws {TypeError} If `celsius` is not a number.
 * @throws {RangeError} If `celsius` is below absolute zero.
 *
 * @example
 * celsiusToFahrenheit(100); // => 212
 */
function celsiusToFahrenheit(celsius) {
  assertFiniteNumber(celsius, "celsius");
  assertAboveAbsoluteZero(celsius, "celsius");
  return (celsius * 9) / 5 + 32;
}

/**
 * Converts a temperature from Fahrenheit to Celsius.
 *
 * @param {number} fahrenheit - Temperature in degrees Fahrenheit.
 * @returns {number} Temperature in degrees Celsius.
 * @throws {TypeError} If `fahrenheit` is not a number.
 * @throws {RangeError} If `fahrenheit` is below absolute zero.
 *
 * @example
 * fahrenheitToCelsius(32); // => 0
 */
function fahrenheitToCelsius(fahrenheit) {
  assertFiniteNumber(fahrenheit, "fahrenheit");
  assertAboveAbsoluteZero(fahrenheit, "fahrenheit");
  return ((fahrenheit - 32) * 5) / 9;
}

/**
 * Converts a temperature from Celsius to Kelvin.
 *
 * @param {number} celsius - Temperature in degrees Celsius.
 * @returns {number} Temperature in Kelvin.
 * @throws {TypeError} If `celsius` is not a number.
 * @throws {RangeError} If `celsius` is below absolute zero.
 *
 * @example
 * celsiusToKelvin(0); // => 273.15
 */
function celsiusToKelvin(celsius) {
  assertFiniteNumber(celsius, "celsius");
  assertAboveAbsoluteZero(celsius, "celsius");
  return celsius - ABSOLUTE_ZERO.celsius;
}

/**
 * Converts a temperature from Kelvin to Celsius.
 *
 * @param {number} kelvin - Temperature in Kelvin.
 * @returns {number} Temperature in degrees Celsius.
 * @throws {TypeError} If `kelvin` is not a number.
 * @throws {RangeError} If `kelvin` is below absolute zero.
 *
 * @example
 * kelvinToCelsius(273.15); // => 0
 */
function kelvinToCelsius(kelvin) {
  assertFiniteNumber(kelvin, "kelvin");
  assertAboveAbsoluteZero(kelvin, "kelvin");
  return kelvin + ABSOLUTE_ZERO.celsius;
}

module.exports = {
  ABSOLUTE_ZERO,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
};
