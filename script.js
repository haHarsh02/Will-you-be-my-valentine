const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const toastContainer = document.getElementById("toastContainer");
const celebration = document.getElementById("celebration");
const buttons = document.getElementById("buttons");
const mainText = document.getElementById("mainText");
const noSound = document.getElementById("noSound");
const yesSound = document.getElementById("yesSound");
const confettiContainer = document.getElementById("confetti");

const toastMessages = [
  "Arre arre 😜 thoda aur try karo!",
  "No is just decoration 😂",
  "इतनी जल्दी हार मान ली? 😏",
  "Nice attempt… but YES hi hoga 💕",
  "System says: Click YES 😎",
  "Game glitch! NO not allowed 🚫😂"
];

const gifs = [
  "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif",
  "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
  "https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif",
  "https://media.giphy.com/media/xTiTnqUxyWbsAXq7Ju/giphy.gif",
  "https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"
];

noBtn.addEventListener("click", () => {
  noSound.currentTime = 0;
  noSound.play();

  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  showToast();
});

function showToast() {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = toastMessages[Math.floor(Math.random() * toastMessages.length)];
  toastContainer.appendChild(toast);

  setTimeout(() => toast.remove(), 4000);
}

yesBtn.addEventListener("click", () => {
  yesSound.currentTime = 0;
  yesSound.play();

  mainText.innerHTML = "I knew it 😌 You won’t say no anyway!";
  buttons.classList.add("hidden");
  celebration.classList.remove("hidden");

  const gifCount = Math.floor(Math.random() * 2) + 2;
  for (let i = 0; i < gifCount; i++) {
    const img = document.createElement("img");
    img.src = gifs[Math.floor(Math.random() * gifs.length)];
    celebration.appendChild(img);
  }

  launchConfetti();
});

function launchConfetti() {
  for (let i = 0; i < 140; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 65%)`;
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    confettiContainer.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}
