// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let student = {
    name: "Ram",
    age: 20,
    section: "A",
    address: "Kathmandu"
};

student.address = prompt("Enter new address:");

show("Name: " + student.name);
show("Age: " + student.age);
show("Section: " + student.section);
show("New Address: " + student.address);
