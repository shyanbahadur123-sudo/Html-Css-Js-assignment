// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let students = ["Ram", "Hari", "Sita", "Gita", "John"];

for (let i = 0; i < students.length; i++) {
    show(students[i]);
}
