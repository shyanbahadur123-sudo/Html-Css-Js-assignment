// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022,
    color: "White"
};

delete car.color;

show("Brand: " + car.brand);
show("Model: " + car.model);
show("Year: " + car.year);
