const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");
const confettiContainer = document.getElementById("confetti-container");

const icons = ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝", "🍍", "🍉"];
let cards = [];
let flippedCards = [];
let lockBoard = false;

/* === SHUFFLE FUNCTION === */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/* === CREATE BOARD === */
function createBoard() {
  gameBoard.innerHTML = "";
  flippedCards = [];
  lockBoard = false;
  cards = shuffle([...icons, ...icons]);
  confettiContainer.innerHTML = "";

  cards.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="front"></div>
      <div class="back">${icon}</div>
    `;
    card.addEventListener("click", () => flipCard(card, icon));
    gameBoard.appendChild(card);
  });
}

/* === FLIP CARD FUNCTION === */
function flipCard(card, icon) {
  if (lockBoard || card.classList.contains("flip")) return;

  card.classList.add("flip");
  flippedCards.push({ card, icon });

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

/* === CHECK MATCH FUNCTION === */
function checkMatch() {
  const [first, second] = flippedCards;
  lockBoard = true;

  if (first.icon === second.icon) {
    flippedCards = [];
    lockBoard = false;
    checkWin();
  } else {
    setTimeout(() => {
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      flippedCards = [];
      lockBoard = false;
    }, 800);
  }
}

/* === WINNING FUNCTION WITH CONFETTI === */
function checkWin() {
  const allFlipped = [...document.querySelectorAll(".card")].every(card =>
    card.classList.contains("flip")
  );

 if (allFlipped) {
    spawnConfetti(150); // spawn 150 confetti pieces
    setTimeout(() => alert("🎉 Congratulations! You matched all pairs!"), 500);
}
}

/* === CONFETTI SPAWN === */
function spawnConfetti(num) {
  const colors = ["#fce18a","#ff8177","#9ee3f8","#f78da7","#f6b26b"];
  for (let i = 0; i < num; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    confetti.style.width = 5 + Math.random()*10 + "px";
    confetti.style.height = confetti.style.width;
    confettiContainer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000); // remove after 5s
  }
}

/* === RESTART GAME === */
restartBtn.addEventListener("click", createBoard);

/* === INITIALIZE GAME === */
createBoard();
