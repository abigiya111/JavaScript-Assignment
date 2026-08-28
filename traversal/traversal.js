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

showNextItem(items[0]);
showNextItem(items[1]);
showNextItem(items[2]);
showNextItem(items[3]);