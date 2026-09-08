function showNextItem(item) {
const nextItem = item.nextElementSibling;

    if (nextItem) {
     console.log(nextItem.textContent);

       } 
    else {
        console.log("No more items");

        }
}
const items = document.querySelectorAll("li");

items.forEach(function(item) {

    item.addEventListener("click", function() {

        showNextItem(item);

    });

});