// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let shoppingCart = {
    laptop: 80000,
    mouse: 1500,
    keyboard: 2500,
    headphones: 3000
};

let total = 0;
for (let key in shoppingCart) {
    total = total + shoppingCart[key];
}

show("Total Price: " + total);
