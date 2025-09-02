const display = document.getElementById("display");
const clicksound = document.getElementById("clicksound");

function playsound() {
  clicksound.currentTime = 0;
  clicksound.play();
}

function append(value) {
  playsound();
  if (display.textContent === "0") display.textContent = "";
  display.textContent += value;
}

function clearDisplay() {
  playsound();
  display.textContent = "0";
}

function deletelast() {
  playsound();
  if (display.textContent.length > 1) {
    display.textContent = display.textContent.slice(0, -1);
  } else {
    clearDisplay();
  }
}

function calculate() {
  playsound();
  try {
    display.textContent = eval(display.textContent);
  } catch {
    display.textContent = "Error";
  }
}

document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (/\d|[+\-*/%.]/.test(key)) {
    append(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deletelast();
  } else if (key.toLowerCase() === "C") {
    clearDisplay();
  }
});
