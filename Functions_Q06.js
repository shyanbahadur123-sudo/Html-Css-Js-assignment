// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function checkEvenOdd(number) {
    if (number % 2 == 0) {
        show("Even Number");
    } else {
        show("Odd Number");
    }
}

checkEvenOdd(7);
