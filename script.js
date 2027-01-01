const button = document.getElementById("helloButton");
const greeting = document.getElementById("greeting");

button.addEventListener("click", function () {
  greeting.textContent = "Hello, thanks for visiting!";
  greeting.style.color = "aqua";
});
