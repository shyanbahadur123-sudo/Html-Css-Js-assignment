// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let student = {
    name: "Hari",
    age: 21,
    section: "B",
    marks: 85
};

if (student.marks >= 40) {
    show("Student Passed");
} else {
    show("Student Failed");
}
