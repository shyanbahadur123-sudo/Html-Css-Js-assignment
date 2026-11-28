// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function displayName(name) {
    show("Hello, " + name + "! Welcome to the class.");
}

displayName("Ram");
