// Import the calculator module
const calculator = require('./calculator');
// Mock the logger module
const logger = require('./logger');

// Replace logger.log with a mock function
jest.mock('./logger');

describe('Calculator with mocked logger', () => {
  test('adds two numbers and logs the result', () => {
    const result = calculator.add(2, 3);

    expect(result).toBe(5); // Verify calculation
    expect(logger.log).toHaveBeenCalledWith('Adding 2 + 3 = 5'); // Verify logging
  });

  test('subtracts two numbers and logs the result', () => {
    const result = calculator.subtract(10, 4);

    expect(result).toBe(6); // Verify calculation
    expect(logger.log).toHaveBeenCalledWith('Subtracting 10 - 4 = 6'); // Verify logging
  });
});
