// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let user = {
    username: "admin",
    email: "admin@gmail.com",
    password: "12345"
};

if ("email" in user) {
    show("Email property exists");
} else {
    show("Email property does not exist");
}
