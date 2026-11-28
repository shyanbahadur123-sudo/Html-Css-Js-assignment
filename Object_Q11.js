// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let student = {
    name: "Ram",
    rollNumber: 101,
    section: "A",
    age: 20,
    marks: 75,
    address: "Kathmandu"
};

show("Student Details:");
show("Name: " + student.name);
show("Roll Number: " + student.rollNumber);
show("Section: " + student.section);
show("Age: " + student.age);
show("Marks: " + student.marks);
show("Address: " + student.address);

student.phone = prompt("Enter phone number:");
student.address = prompt("Enter new address:");
student.marks = Number(prompt("Enter updated marks:"));

if (student.marks >= 40) {
    show("Student Passed");
} else {
    show("Student Failed");
}

student.college = "PCPS College";
delete student.age;

if ("rollNumber" in student) {
    show("Roll number exists");
}

show("Final Student Details:");
for (let key in student) {
    show(key + ": " + student[key]);
}
