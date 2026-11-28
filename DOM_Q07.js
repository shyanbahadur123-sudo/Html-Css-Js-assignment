function addItem() {
    let value = document.getElementById("item").value;

    if (value.trim() !== "") {
        let listItem = document.createElement("li");
        listItem.textContent = value;

        document.getElementById("list").appendChild(listItem);
        document.getElementById("item").value = "";
    }
}
