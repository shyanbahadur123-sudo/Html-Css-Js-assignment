// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let marks = [75, 45, 90, 32, 60];

show("Student Marks:");
for (let i = 0; i < marks.length; i++) {
    show(marks[i]);
}

marks.push(Number(prompt("Enter new student's mark:")));
marks.pop();

let total = 0;
let highest = marks[0];
let lowest = marks[0];
let passed = 0;

for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }
    if (marks[i] < lowest) {
        lowest = marks[i];
    }
    if (marks[i] >= 40) {
        passed++;
    }
}

show("Total Marks: " + total);
show("Average Marks: " + (total / marks.length));
show("Highest Mark: " + highest);
show("Lowest Mark: " + lowest);
show("Passed Students: " + passed);
show("Passed Marks:");

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
        show(marks[i]);
    }
}
show("Updated Array: " + marks.join(", "));
