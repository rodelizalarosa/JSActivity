//IF STATEMENT = AGE
const verifyAge = document.getElementById("verifyAge");
const ageBtn =  document.getElementById("ageBtn");
const resultAge =  document.getElementById("resultAge");

ageBtn.addEventListener("click", () => {
  let age = Number(verifyAge.value);
  if (age >= 18) {
    resultAge.textContent = "You are an adult.";
  } else {
    resultAge.textContent = "You are a minor.";
  }
});

verifyAge.addEventListener("input", () => resultAge.textContent = "");

//IF ELSE STATEMENT = EVEN OR ODD
const verifyNumber = document.getElementById("verifyNumber");
const numBtn =  document.getElementById("numBtn");
const resultNum =  document.getElementById("resultNum");

numBtn.addEventListener("click", () => {
  let num = Number(verifyNumber.value);
  if (num % 2 === 0) {
    resultNum.textContent = "The number is even.";
  } else {
    resultNum.textContent = "The number is odd.";
  }
});

verifyNumber.addEventListener("input", () => resultNum.textContent = "");

//NESTED IF ELSE = STUDENT SCORE
const verifyScore = document.getElementById("verifyScore");
const scoreBtn =  document.getElementById("scoreBtn");
const resultScore =  document.getElementById("resultScore");

scoreBtn.addEventListener("click", () => {
  let score = Number(verifyScore.value);
  if (score >= 90) {
    resultScore.textContent = "Excellent!";
  } else if (score >= 80 && score <= 89) {
    resultScore.textContent = "Good!";
  } else if (score >= 70 && score <= 79) {
    resultScore.textContent = "Fair!";
  } else {
    resultScore.textContent = "Failed!";
  }
});

verifyScore.addEventListener("input", () => resultScore.textContent = "");

