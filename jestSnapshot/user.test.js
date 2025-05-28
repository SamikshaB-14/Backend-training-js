// Snapshot testing is a software testing technique that involves capturing and comparing snapshots of the 
// expected output of a system or component.

// Snapshot testing is primarily focused on validating the structure and content of the output, ensuring 
// that it remains consistent over time. It is useful for detecting unintentional changes and regressions in 
// the UI, such as layout shifts, content updates, or styling modifications.

const { getUser } = require('./user');

test('getUser matches the snapshot', () => {
    const user = getUser();
    expect(user).toMatchSnapshot(); // jest creates and compares the snapshot
});