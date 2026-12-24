"use strict";

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return { error: "Cannot divide by zero." };
  }
  return a / b;
}

const OPERATIONS = { add, subtract, multiply, divide };

function parseOperand(raw) {
  const trimmed = String(raw).trim();
  return trimmed === "" ? NaN : Number(trimmed);
}

function computeOperation(op, rawA, rawB) {
  const a = parseOperand(rawA);
  const b = parseOperand(rawB);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { error: "Please enter valid numbers." };
  }
  const fn = OPERATIONS[op];
  return fn ? fn(a, b) : { error: "Unknown operation." };
}

if (typeof document !== "undefined") {
  const num1Input = document.getElementById("num1");
  const num2Input = document.getElementById("num2");
  const resultEl = document.getElementById("result");

  document.querySelectorAll("button[data-op]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const outcome = computeOperation(
        btn.getAttribute("data-op"),
        num1Input.value,
        num2Input.value
      );
      if (typeof outcome === "object" && outcome !== null && outcome.error) {
        resultEl.textContent = outcome.error;
        resultEl.classList.add("error");
      } else {
        resultEl.textContent = String(outcome);
        resultEl.classList.remove("error");
      }
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { add, subtract, multiply, divide, computeOperation };
}
