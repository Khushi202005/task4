const quiz = [
  {
    question: "What is the output of 2 + '2' in JavaScript?",
    options: ["4", "22", "NaN", "Error"],
    correct: 1
  },
  {
    question: "Which method is used to fetch an API?",
    options: ["ajax()", "fetch()", "getData()", "connect()"],
    correct: 1
  },
  {
    question: "What does '===' mean in JavaScript?",
    options: ["Assignment", "Loose Equality", "Strict Equality", "Error"],
    correct: 2
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

function loadQuestion() {
  const q = quiz[current];
  questionEl.textContent = q.question;
  answersEl.innerHTML = '';
  feedbackEl.textContent = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    answersEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = quiz[current].correct;
  feedbackEl.textContent = selected === correct ? '✅ Correct!' : '❌ Wrong!';
  if (selected === correct) score++;
}

function nextQuestion() {
  current++;
  if (current < quiz.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "🎉 Quiz Completed!";
    answersEl.innerHTML = '';
    feedbackEl.textContent = `Score: ${score}/${quiz.length}`;
  }
}

loadQuestion();
