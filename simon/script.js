let gameSeq = [];
let UserSeq = [];

let btn = ["green", "red", "yellow", "blue"];
let allBtn = document.querySelectorAll(".btn");

let h1 = document.querySelector("h1");
let started = false;
let level = 0;


function flesh(btn) {
  btn.classList.add("flesh");
  setTimeout(() => {
    btn.classList.remove("flesh");
  }, 250);
}
function checkAns(idx) {
  console.log(idx);
  if (UserSeq[idx] === gameSeq[idx]) {
    if (UserSeq.length === gameSeq.length)
      setTimeout(() => {
        levelUp();
      }, 1000);
  } else {
    h1.innerHTML = `Game over your score is <b>${level}</b> <br> press any key to start!`;
    document.body.style.backgroundColor = "red";
    setTimeout(() => {
      document.body.style.backgroundColor = "#011F3F";
    }, 250);
    rest();
    playSound("wrong");
  }
}
function playSound(name) {
  console.log(name);

  let audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function btnPress() {
  console.log("press");
  let btn = this;
  let color = btn.getAttribute("id");
  console.log(color);
  UserSeq.push(color);
  console.log(UserSeq);
  flesh(btn);

  checkAns(UserSeq.length - 1);
}
function levelUp() {
  UserSeq = [];
  level++;
  h1.innerText = `level ${level}`;
  let randomNo = Math.floor(Math.random() * 3);
  let randColor = btn[randomNo];
  let randBtn = document.querySelector(`.${randColor}`);
  playSound(randColor);
  flesh(randBtn);
  gameSeq.push(randColor);
  console.log(gameSeq);
}

document.addEventListener("keypress", function (e) {
  if (e.key === "a") {
    if (started === false) {
      started = true;
      levelUp();
      for (const btn of allBtn) {
        btn.addEventListener("click", btnPress);
      }
    }
  }
});

function rest() {
  started = false;
  gameSeq = [];
  UserSeq = [];
  level = 0;
}
