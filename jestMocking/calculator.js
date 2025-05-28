const logger = require('./logger');

function add(a, b) {
  const result = a + b;
  logger.log(`Adding ${a} + ${b} = ${result}`);
  return result;
}

function subtract(a, b) {
  const result = a - b;
  logger.log(`Subtracting ${a} - ${b} = ${result}`);
  return result;
}

module.exports = { add, subtract };
