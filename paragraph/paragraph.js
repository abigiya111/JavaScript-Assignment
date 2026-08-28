const change = document.querySelector("#change");

const helloButton = document.querySelector("#Hello");

const colorButton = document.querySelector("#Color");

  helloButton.addEventListener("click", function () {
    if(change.textContent == "WELCOME"){
       change.textContent="HELLO";}

    else{
        change.textContent="WELCOME";}
});

  colorButton.addEventListener("click", function () {
    if(change.style.color == "black"){
    change.style.color = "red";}
    else{
        change.style.color = "black"
    }
});
