// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let subjects = ["Math", "English", "Science", "Computer", "Nepali"];

subjects[2] = "JavaScript";
show(subjects.join(", "));
