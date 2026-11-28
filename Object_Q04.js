// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let mobile = {
    brand: "Samsung",
    model: "Galaxy A15",
    price: 25000,
    color: "Black"
};

mobile.price = 30000;
mobile.color = "Blue";

show("Brand: " + mobile.brand);
show("Model: " + mobile.model);
show("Price: " + mobile.price);
show("Color: " + mobile.color);
