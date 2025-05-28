const { add, subtract } = require('./math');

test('add 2 + 3 to equal 5', () => {
    expect(add(2,3)).toBe(5);
});

test('subtract 10 - 3 to equal 7', () => {
    expect(subtract(10,3)).toBe(7);
});