const CalculateOperation = require('../src/calculator');

describe("Calculate Operation Testcases", () => {
    test("Add 2 numbers", () => {
        // Calling function Add 
        let sum = CalculateOperation.Add(1,2)

        //Assertions
        expect(sum).toBe(3);
    });

    test("subtract 2 numbers", () => {
        // Calling function subtract 
        let subtract = CalculateOperation.subtract(10,2)

        //Assertions
        expect(subtract).toBe(8);
    });

    test("multiply 2 numbers", () => {
        // Calling function multiply 
        let multiple = CalculateOperation.multiply(2,8)

        //Assertions
        expect(multiple).toBe(16);
    });

    test("divide 2 numbers", () => {
        // Calling function divide 
        let divide = CalculateOperation.divide(10,2)

        //Assertions
        expect(divide).toBe(5);
    });
})