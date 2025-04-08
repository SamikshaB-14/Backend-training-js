// Write a JavaScript program which compute, the average marks of the following students Then, this average is used to determine the corresponding grade

let studentName = [ // array studentName containing student name and marks.
	{name : "Arya", marks : 101 },
	{name : "Shivi", marks : 75 },
	{name : "Rudra", marks : 65 },
	{name : "Nick", marks : 95 },
	{name : "Mishti", marks : "Hi" }
];

function gradeOfStudents(marks) { // function to generate grade for student based on marks
    
    if(marks > 100 || marks < 0) { // if marks is greater than 100 or less than 0
        return "Invalid marks";
    } else if(marks >= 90 && marks <= 100) {
        return "A";
    } else if (marks >= 80) {
        return "B";
    } else if (marks >= 70) {
        return "C";
    } else if (marks >= 60) {
        return "D";
    } else if (marks >= 0){
        return "E";
    } else { // if marks isn't number
        return "Invalid marks";
    }
}

let totalMarks = 0; // total valid marks to be stored
let countOfStudent = 0; // count of student with valid marks

// Grade for each students.
for(let i = 0; i < studentName.length; i++) {
    let grade = gradeOfStudents(studentName[i].marks); // grade will store the grade of student
    
    if(grade === "Invalid marks") {
        console.log(`Invalid input for : ${studentName[i].name}`) // if marks isn't in given range or is invalid
        continue;
    } else {
        console.log(`${studentName[i].name} has scored, Grade : ${grade}`); // Print grade.
        totalMarks = totalMarks + studentName[i].marks; // total marks of the student with valid marks
        countOfStudent++; // numbers of students with valid marks.
    }
}


let averageMarks = totalMarks/countOfStudent; // calculating average as total marks divided by total number of students

console.log(`Average Marks : ${averageMarks.toFixed(2)}`); // Printing Average marks calculated, toFixed(n) is used to round off.
