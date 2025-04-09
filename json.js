/*
JSON stands for JavaScript Object Notation.
It is a lightweight data-interchange format, plain text written in JavaScript object 
notation, used to send data between computers and is language independent.
*/

// Simulating loading the JSON data (as a string)
const jsonData = `{
    "person": {
        "name": "Sam",
        "age": 22,
        "car": null
    },
    "company": {
        "employees": [
            { "firstName": "Pretty", "lastName": "Choudhary" },
            { "firstName": "Chirakshi", "lastName": "Ghaghre" },
            { "firstName": "Peter", "lastName": "Parker" }
        ]
    }
}`;

// Parsing the JSON data into a JavaScript object
let data = JSON.parse(jsonData);

// Accessing values using dot notation
console.log("Original name:", data.person.name);  // Output: Sam
console.log("Original age:", data.person.age);    // Output: 22

// Modifying a value in the 'person' object
data.person.name = "Samikshaa";  // Changing the person's name
data.person.age = 23;            // Updating age

// Adding a new property to the 'person' object
data.person.country = "India";  // Adding country information

console.log("\nUpdated person details:");
console.log("Name:", data.person.name);  // Output: Samikshaa
console.log("Age:", data.person.age);    // Output: 23
console.log("Country:", data.person.country);  // Output: India

// Accessing and modifying an array (company employees)
console.log("\nOriginal employee names:");
data.company.employees.forEach(employee => {
    console.log(employee.firstName + " " + employee.lastName);
});

// Changing an employee's name (e.g., Chirakshi)
data.company.employees[1].firstName = "Chirakshi Updated"; // Changing first name

// Adding a new employee to the array
data.company.employees.push({ "firstName": "Tony", "lastName": "Stark" });

// Logging updated employees lista
console.log("\nUpdated employee names:");
data.company.employees.forEach(employee => {
    console.log(employee.firstName + " " + employee.lastName);
});

// --- Converting the JavaScript object back to JSON string ---

// Using JSON.stringify() to convert the updated JavaScript object back to a JSON string
let updatedJsonString = JSON.stringify(data, null, 2);  // 'null' for no replacer, '2' for pretty print

// Logging the updated JSON string
console.log("\nUpdated JSON data (as string):");
console.log(updatedJsonString);
