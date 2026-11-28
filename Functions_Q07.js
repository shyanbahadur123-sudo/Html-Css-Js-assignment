// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function findLargest(a, b) {
    if (a > b) {
        show("Largest Number: " + a);
    } else if (b > a) {
        show("Largest Number: " + b);
    } else {
        show("Both numbers are equal.");
    }
}

findLargest(25, 40);
