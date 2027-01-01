const helloButton = document.getElementById("helloButton");
const helloMessage = document.getElementById("helloMessage");
const greeting = document.querySelector("h2");
helloButton.addEventListener("click", () => {
    helloMessage.textContent = "josh,brody !";
greeting.style.color = "red";
});