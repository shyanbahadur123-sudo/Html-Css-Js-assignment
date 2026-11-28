// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function findSquare(number) {
    show("Square: " + (number * number));
}

findSquare(5);
