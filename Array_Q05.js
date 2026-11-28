// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let languages = ["Python", "Java", "C", "C++"];

languages.unshift("JavaScript");
show(languages.join(", "));
