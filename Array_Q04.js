// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let cities = ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur", "Biratnagar"];

cities.shift();
show(cities.join(", "));
