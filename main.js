/*const theirName = (prompt("What is your name?"));

const h1 = document.querySelector("h1");


if (theirName === null) {
    h1.textContent = "Hello, Nobody!";
}

else if (theirName.tr === '') {

h1.textContent = "Hello John Doe";

}

else {
    h1.textContent = `Hello, ${theirName}!`;
}*/

document.addEventListener("DOMContentLoaded", (event) => {

console.log("DOM fully loaded and parsed", event);

const button = document.querySelector("button.tf");



button.addEventListener("click", function() {

    const body = document.querySelector("body");

    body.classList.toggle("dark");

    body.classList.toggle("light");

    });

}); 