// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

function calculateSum(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }
    return sum;
}

let result = calculateSum([10, 20, 30, 40, 50]);
show("Total Sum: " + result);
