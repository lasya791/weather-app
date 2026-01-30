

let input = document.getElementById("location");
let button = document.getElementById("search");

let place = document.querySelector(".place h2");

button.addEventListener("click", function () {

    let locationName = input.value;
    place.textContent = locationName;
});


