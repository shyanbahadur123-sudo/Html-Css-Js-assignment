// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let employee = {
    name: "John",
    age: 25,
    salary: 30000,
    department: "IT"
};

show("Name: " + employee.name);
show("Salary: " + employee.salary);
