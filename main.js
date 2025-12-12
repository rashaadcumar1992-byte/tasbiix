const counter = document.querySelector("#counter");
const btnIncr = document.querySelector("#btnIncr");
const btnDecr = document.querySelector("#btnDecr");
const btnReset = document.querySelector("#btnReset");
const icon = document.querySelector("#icon");

let currentCount = 0;

const icons = {
  10: "⭐",
  20: "🎉",
  30: "🔥",
  40: "🏆",
  50: "🚀",
  60: "💎",
  70: "⚡",
  80: "🏅",
  90: "🎯",
  100: "👑"
};

const colors = {
  10: "red",
  20: "blue",
  30: "green",
  40: "orange",
  50: "purple",
  60: "gold",
  70: "teal",
  80: "pink",
  90: "brown",
  100: "black"
};

function updateUI() {
  counter.textContent = currentCount;
  icon.textContent = icons[currentCount] || "";
  counter.style.color = colors[currentCount] || "#ffffff";
}

btnIncr.addEventListener("click", () => {
  currentCount++;
  updateUI();
});

btnDecr.addEventListener("click", () => {
  if (currentCount > 0) currentCount--;
  updateUI();
});

btnReset.addEventListener("click", () => {
  currentCount = 0;
  updateUI();
});
