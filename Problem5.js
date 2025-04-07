// Write a JavaScript program which compute, the average marks of the following students Then, this average is used to determine the corresponding grade

let studentName = [ // array studentName containing student name and marks.
	{name : "Arya", marks : 50 },
	{name : "Shivi", marks : 75 },
	{name : "Rudra", marks : 65 },
	{name : "Nick", marks : 95 },
	{name : "Mish", marks : 80 }
];

let totalMarks = studentName.reduce((sum, student) => sum + student.marks, 0); //finding total marks

let averageMarks = totalMarks/studentName.length; // finding average as total marks divided by total number of students

let grade = ""; // empty string

if(averageMarks >= 90) {
    grade = "A";
} else if (averageMarks >= 80) {
    grade = "B";
} else if (averageMarks >= 70) {
    grade = "C";
} else if (averageMarks >= 60) {
    grade = "D";
} else {
    grade = "E";
}

console.log(`Average Marks : ${averageMarks}`); // Average marks calculated
console.log(`Grade : ${grade}`); // Generated grade.