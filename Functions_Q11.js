// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function getStudentName() {
    return prompt("Enter student name:");
}

function getMarks() {
    let mark1 = Number(prompt("Enter subject 1 marks:"));
    let mark2 = Number(prompt("Enter subject 2 marks:"));
    let mark3 = Number(prompt("Enter subject 3 marks:"));
    return [mark1, mark2, mark3];
}

function calculateTotal(mark1, mark2, mark3) {
    return mark1 + mark2 + mark3;
}

function calculatePercentage(total) {
    return (total / 300) * 100;
}

function calculateGrade(percentage) {
    if (percentage >= 90) return "A+";
    else if (percentage >= 80) return "A";
    else if (percentage >= 70) return "B";
    else if (percentage >= 60) return "C";
    else if (percentage >= 50) return "D";
    else return "F";
}

function checkResult(mark1, mark2, mark3) {
    if (mark1 >= 40 && mark2 >= 40 && mark3 >= 40) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

function displayResult(name, marks) {
    let total = calculateTotal(marks[0], marks[1], marks[2]);
    let percentage = calculatePercentage(total);

    show("Student Name: " + name);
    show("Subject 1: " + marks[0]);
    show("Subject 2: " + marks[1]);
    show("Subject 3: " + marks[2]);
    show("Total Marks: " + total);
    show("Percentage: " + percentage.toFixed(2) + "%");
    show("Grade: " + calculateGrade(percentage));
    show("Result: " + checkResult(marks[0], marks[1], marks[2]));
}

let studentName = getStudentName();
let studentMarks = getMarks();
displayResult(studentName, studentMarks);
