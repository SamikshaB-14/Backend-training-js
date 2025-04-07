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

function gradeOfStudents(marks) {
    if(marks >= 90) {
        return "A";
    } else if (marks >= 80) {
        return "B";
    } else if (marks >= 70) {
        return "C";
    } else if (marks >= 60) {
        return "D";
    } else {
        return "E";
    }
}

// Grade for each students.
for(let i = 0; i < studentName.length; i++) {
    let grade = gradeOfStudents(studentName[i].marks);
    console.log(`Grade : ${grade}`); // Generated grade.
}


console.log(`Average Marks : ${averageMarks}`); // Average marks calculated
