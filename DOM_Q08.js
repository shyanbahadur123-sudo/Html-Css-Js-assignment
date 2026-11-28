function removeLast() {
    let list = document.getElementById("students");

    if (list.lastElementChild) {
        list.lastElementChild.remove();
    } else {
        alert("List is empty");
    }
}
