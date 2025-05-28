// creating test suite - using describe method

describe("Title of the test, can be anything", function() {
    // callback function

    // creating test case - using it()
    it("Check login", function() {
        console.log("Check login Passed.");
    });

    it("Check home page", function() {
        console.log("Home page passed");
    });

    it("Navigate to home page", function() {
        console.log("Navigate to home page passed");
    })
})
/*
npx mocha test.js


  Title of the test, can be anything
Check login Passed.
    ✔ Check login
Home page passed
    ✔ Check home page
Navigate to home page passed
    ✔ Navigate to home page


  3 passing (3ms)
 */

  describe("Title of the test, can be anything", function() {
    // callback function

    // creating test case - using it()
    it("Check login", function() {
        console.log("Check login Passed.");
    });

    it("Check home page", function() {
        console.log("Home page passed");
    });

    it("Navigate to home page", function() {
        console.log("Navigate to home page passed");
        throw Error("Test case failed.")
    });
});

/*
npx mocha test.js

  Title of the test, can be anything
Check login Passed.
    ✔ Check login
Home page passed
    ✔ Check home page
Navigate to home page passed
    ✔ Navigate to home page

  Title of the test, can be anything
Check login Passed.
    ✔ Check login
Home page passed
    ✔ Check home page
Navigate to home page passed
    1) Navigate to home page


  5 passing (4ms)
  1 failing

  1) Title of the test, can be anything
       Navigate to home page:
     Error: Test case failed.
      at Context.<anonymous> (test.js:49:15)
      at process.processImmediate (node:internal/timers:476:21)
 */

const assert = require('assert'); // assert is a built-in Node.js module used for writing test assertions. It 
// lets you compare actual results with expected outcomes and throws an error if the comparison fails.

// Hooks in Mocha allow you to run setup and teardown code before or after your tests. 
// It has before(), after(), beforEach() and afterEach()

describe('Hook Example', () =>{
    before(() => {console.log('This is before method, will setup before all tests.')});

    after(() => { console.log('This is after method, cleanup after all tests.')});

    beforeEach(() => {console.log("This is before each and runs before each test.")});

    afterEach(() => console.log("This is afterEach method, will run after each test."));

    it("This is test 1", () => {
        console.log('Running test 1');
        assert.strictEqual(1+1, 2);
    });

    it("This is test 2", () => {
        console.log('Running test 2');
        assert.strictEqual(2+2, 1); // Fails and throws an AssertionError
    });
})

/*
Hook Example 
This is before method, will setup before all tests.
This is before each and runs before each test.
Running test 1
    ✔ This is test 1
This is afterEach method, will run after each test.
This is before each and runs before each test.
Running test 2
    2) This is test 2
This is afterEach method, will run after each test.
This is after method, cleanup after all tests.


  6 passing (7ms)
  2 failing

  1) Title of the test, can be anything
       Navigate to home page:
     Error: Test case failed.
      at Context.<anonymous> (test.js:49:15)
      at process.processImmediate (node:internal/timers:476:21)

  2) Hook Example
       This is test 2:

      AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

4 !== 1

      + expected - actual

      -4
      +1
      
      at Context.<anonymous> (test.js:103:16)
      at process.processImmediate (node:internal/timers:476:21)
*/