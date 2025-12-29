let count = 0;

// selecting elements
const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// increase
increaseBtn.addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});

// decrease
decreaseBtn.addEventListener("click", () => {
    count--;
    countDisplay.textContent = count;
});

// reset
resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
});
