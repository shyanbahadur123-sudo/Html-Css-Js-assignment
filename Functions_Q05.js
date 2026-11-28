// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function calculateArea(length, width) {
    return length * width;
}

let area = calculateArea(10, 5);
show("Area: " + area);
