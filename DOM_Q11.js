function addStudent() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let section = document.getElementById("section").value.trim();
    let ageInput = document.getElementById("age").value;
    let age = Number(ageInput);
    let address = document.getElementById("address").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message");

    if (name === "" || roll === "" || section === "" || ageInput === "" || address === "" || phone === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (age <= 0) {
        message.textContent = "Age must be greater than 0.";
        return;
    }

    let row = document.createElement("tr");
    let values = [roll, name, section, age, address, phone];

    for (let i = 0; i < values.length; i++) {
        let cell = document.createElement("td");
        cell.textContent = values[i];
        row.appendChild(cell);
    }

    let actionCell = document.createElement("td");
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.onclick = function () {
        row.remove();
    };

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);
    document.getElementById("records").appendChild(row);

    message.textContent = "Student added successfully!";
    clearForm();
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("section").value = "";
    document.getElementById("age").value = "";
    document.getElementById("address").value = "";
    document.getElementById("phone").value = "";
}
