// Display output on the webpage.
function show(value) {
    document.getElementById("output").textContent += value + "\n";
}

let book = {
    title: "JavaScript Basics",
    author: "David",
    price: 500
};

book.publisher = "ABC Publication";
book.pages = 250;

show("Title: " + book.title);
show("Author: " + book.author);
show("Price: " + book.price);
show("Publisher: " + book.publisher);
show("Pages: " + book.pages);
