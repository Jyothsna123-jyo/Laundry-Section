// Greet user
document.getElementById("greetBtn").addEventListener("click", function () {
  const name = document.getElementById("nameInput").value;
  const greeting = document.getElementById("greeting");
  greeting.textContent = name ? `Hello, ${name}` : "Hello";
});

// Change box color on click
const colors = ["red", "blue", "green", "yellow"];
colors.forEach(color => {
  document.getElementById(color).addEventListener("click", function () {
    this.style.backgroundColor = color;
    this.style.color = "white";
  });
});