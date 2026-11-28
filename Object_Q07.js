// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let product = {
    name: "Laptop",
    brand: "Dell",
    price: 80000,
    quantity: 5
};

for (let key in product) {
    show(key + ": " + product[key]);
}
