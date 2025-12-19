let button = document.querySelector("button");
let img = document.querySelectorAll(".img1");
const h1 = document.querySelector("h1");
button.addEventListener("click", () => {
  playGame();
});

function playGame() {
  let randomNumber = Math.floor(Math.random() * 6) + 1;
  let randomNumber2 = Math.floor(Math.random() * 6) + 1;
  img[0].src = `images/dice${randomNumber}.png`;
  img[1].src = `images/dice${randomNumber2}.png`;
  if (randomNumber > randomNumber2) {
    h1.innerHTML = "🚩 Play 1 Wins!";
  } else if (randomNumber2 > randomNumber) {
    h1.innerHTML = "Player 2 Wins! 🚩";
  } else {
    h1.innerHTML = "Draw!";
  }
}
