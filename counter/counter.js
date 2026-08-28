let count = 0;

const display = document.querySelector("#display");
const plusButton = document.querySelector("#plus");
const minusButton = document.querySelector("#minus");

plusButton.addEventListener("click", function() {

    count++;

    display.textContent = count;

});

minusButton.addEventListener("click", function() {

    if (count > 0) {
        count--;
    }

    display.textContent = count;

});