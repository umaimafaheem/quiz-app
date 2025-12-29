const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "JavaScript", "CSS", "Python"],
    correct: 2
  },
  {
    question: "Which language is used to add logic to websites?",
    options: ["HTML", "CSS", "JavaScript", "PHP"],
    correct: 2
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["<!-- -->", "//", "##", "**"],
    correct: 1
  },
  {
    question: "How do you print something in the console?",
    options: ["print()", "alert()", "console.log()", "write()"],
    correct: 2
  },
  {
    question: "Which keyword is used to create variables?",
    options: ["var", "let", "const", "All of these"],
    correct: 3
  },
  {
    question: "Which tag is used to link JavaScript file?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheet",
      "Colorful Style Sheet",
      "Computer Style Sheet",
      "Cascading Style Sheets"
    ],
    correct: 3
  },
  {
    question: "Which event runs when button is clicked?",
    options: ["onhover", "onchange", "onclick", "onpress"],
    correct: 2
  },
  {
    question: "Which method selects element by id?",
    options: [
      "getElementByClass",
      "getElementById",
      "querySelectorAll",
      "getId"
    ],
    correct: 1
  },
  {
    question: "Which value means false?",
    options: ["0", "null", "false", "All of these"],
    correct: 3
  },
  {
    question: "Which function shows popup message?",
    options: ["prompt()", "alert()", "console.log()", "confirm()"],
    correct: 1
  },
  {
    question: "Where is JavaScript written?",
    options: [
      "Inside <js> tag",
      "Inside <script> tag",
      "Inside <style> tag",
      "Inside <link> tag"
    ],
    correct: 1
  },
  {
    question: "Which tag is used for largest heading?",
    options: ["<h6>", "<h4>", "<h1>", "<heading>"],
    correct: 2
  },
  {
    question: "Which operator is used to compare values?",
    options: ["=", "==", "!=", "All of these"],
    correct: 3
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementsByClassName("option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
  let q = questions[currentQuestion];
  questionEl.innerText = q.question;

  for (let i = 0; i < optionsEl.length; i++) {
    optionsEl[i].innerText = q.options[i];
    optionsEl[i].style.background = "#f2f2f2";
    optionsEl[i].disabled = false;
  }

  nextBtn.style.display = "none";
}

function checkAnswer(index) {
  let correct = questions[currentQuestion].correct;

  if (index === correct) {
    optionsEl[index].style.background = "lightgreen";
    score++;
  } else {
    optionsEl[index].style.background = "salmon";
    optionsEl[correct].style.background = "lightgreen";
  }

  for (let i = 0; i < optionsEl.length; i++) {
    optionsEl[i].disabled = true;
  }

  nextBtn.style.display = "block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  questionEl.innerText = "Quiz Completed 🎉";
  document.querySelector(".options").style.display = "none";
  nextBtn.style.display = "none";
  scoreEl.innerText = "Your Score: " + score + " / " + questions.length;
}
