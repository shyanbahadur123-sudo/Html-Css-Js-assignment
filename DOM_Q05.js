let count = 0;

function updateCount() {
    document.getElementById("count").textContent = count;
}

function increment() {
    count++;
    updateCount();
}

function decrement() {
    count--;
    updateCount();
}

function resetCount() {
    count = 0;
    updateCount();
}
