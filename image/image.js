
const mainimage = document.querySelector("#mainimage");

function change(filename) {

    if (mainimage.src.includes("habesha.jpg")) {
        mainimage.src = filename;
    } else {
        mainimage.src = "habesha.jpg";
    }

}