const symbols = ["🍒", "7️⃣", "🔔", "💎", "🍋"];
const slots = Array.from({ length: 15 }, (_, i) => document.getElementById(`slot${i+1}`));
const playButton = document.getElementById("playBtn");
const message = document.getElementById("message");
const budgetDisplay = document.getElementById("budget");
const startBtn = document.getElementById("startBtn");

let spinning = false;
let budget = 100;

const getRandomSymbol = () => symbols[Math.floor(Math.random() * symbols.length)];
const updateBudgetDisplay = () => budgetDisplay.textContent = budget;

// Spin one slot
function spinOneSlot(slot, duration, cb) {
  let interval = setInterval(() => slot.textContent = getRandomSymbol(), 100);
  setTimeout(() => {
    clearInterval(interval);
    let finalSymbol = getRandomSymbol();
    slot.textContent = finalSymbol;
    cb(finalSymbol);
  }, duration);
}

// Check winnings
function checkResult(results) {
  const lines = [results.slice(0, 5), results.slice(5, 10), results.slice(10, 15)];
  let winMessages = [], jackpot = false, smallWin = false;

  lines.forEach((line, i) => {
    const [a, b, c, d, e] = line;
    if (a === b && b === c && c === d && d === e) {
      jackpot = true; winMessages.push(`Line ${i+1}: Mega Jackpot! 🤑`);
    } else if ((a===b && b===c && c===d) || (b===c && c===d && d===e)) {
      jackpot = true; winMessages.push(`Line ${i+1}: Jackpot! 🎉`);
    } else if ((a===b && b===c) || (b===c && c===d) || (c===d && d===e)) {
      smallWin = true; winMessages.push(`Line ${i+1}: Small Win! 🙂`);
    }
  });

  if (jackpot) { budget += 70; }
  else if (smallWin) { budget += 20; }
  else { budget -= 20; winMessages.push("Try Again! 😞"); }

  if (budget <= 0) {
    budget = 0; updateBudgetDisplay();
    setTimeout(() => {
      alert("Game over! Budget reset to $100.");
      budget = 100; updateBudgetDisplay();
    }, 100);
  }

  updateBudgetDisplay();
  return winMessages.join(" ");
}

// Spin all slots
function spinAllSlots() {
  if (spinning) return;
  spinning = true; message.textContent = "";

  let results = [], stopped = 0;

  slots.forEach((slot, i) => {
    spinOneSlot(slot, 2000 + i * 150, symbol => {
      results[i] = symbol;
      if (++stopped === slots.length) {
        message.textContent = checkResult(results);
        spinning = false;
      }
    });
  });
}

playButton.addEventListener("click", spinAllSlots);
startBtn.addEventListener("click", () => document.getElementById("popUp").style.display = "none");

updateBudgetDisplay();
