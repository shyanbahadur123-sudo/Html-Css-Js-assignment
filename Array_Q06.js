// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let students = ["Ram", "Hari", "Sita", "Gita", "John", "Rita", "Sam", "Anita"];
let searchName = prompt("Enter a student name:");

if (students.includes(searchName)) {
    show("Student Found");
} else {
    show("Student Not Found");
}
