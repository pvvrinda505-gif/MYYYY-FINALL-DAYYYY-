// ------------------ GLOBAL VARIABLES ------------------
let score = 0;
let currentQuestion = 0;
let selectedCategory = localStorage.getItem("category");

// ------------------ LOGIN ------------------
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    localStorage.setItem("user", user);
    window.location.href = "category.html";
  } else {
    alert("Please enter both name and password!");
  }
}

function signup() {
  alert("Sign Up functionality can be added here.");
}

// ------------------ CATEGORY ------------------
function startQuiz(category) {
  localStorage.setItem("category", category);
  window.location.href = "quiz.html";
}

// ------------------ QUIZ ------------------
let questions = {
   
  "HTML": [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "None"], correct: 0 },
    { question: "Which tag is used for links?", options: ["<link>", "<a>", "<href>", "<url>"], correct: 1 },
    { question: "Which tag is used to insert an image?", options: ["<img>", "<src>", "<picture>", "<image>"], correct: 0 },
    { question: "Which tag is used for the largest heading?", options: ["<h6>", "<h1>", "<head>", "<heading>"], correct: 1 },
    { question: "Which attribute specifies alternate text for an image?", options: ["alt", "title", "src", "href"], correct: 0 },
    { question: "Which tag is used to create a table?", options: ["<table>", "<tab>", "<tr>", "<td>"], correct: 0 },
    { question: "Which tag is used for a line break?", options: ["<br>", "<lb>", "<break>", "<newline>"], correct: 0 },
    { question: "Which tag is used to define a list item?", options: ["<li>", "<ul>", "<ol>", "<list>"], correct: 0 },
    { question: "Which tag is used for a form?", options: ["<form>", "<input>", "<submit>", "<button>"], correct: 0 },
    { question: "Which tag is used for metadata?", options: ["<meta>", "<head>", "<title>", "<info>"], correct: 0 }
  ],
  "CSS": [
    { question: "Which property controls text size?", options: ["font-style", "text-size", "font-size", "text-weight"], correct: 2 },
    { question: "Which property sets background color?", options: ["color", "background-color", "bgcolor", "background"], correct: 1 },
    { question: "Which property changes text color?", options: ["font-color", "text-color", "color", "background"], correct: 2 },
    { question: "Which property makes text bold?", options: ["font-weight", "bold", "text-style", "font-bold"], correct: 0 },
    { question: "Which property sets spacing between letters?", options: ["letter-spacing", "word-spacing", "line-height", "text-spacing"], correct: 0 },
    { question: "Which property sets spacing between words?", options: ["letter-spacing", "word-spacing", "line-height", "text-spacing"], correct: 1 },
    { question: "Which property sets spacing between lines?", options: ["letter-spacing", "word-spacing", "line-height", "text-spacing"], correct: 2 },
    { question: "Which property sets the font style?", options: ["font-style", "font-weight", "font-family", "font-size"], correct: 0 },
    { question: "Which property sets the font family?", options: ["font-style", "font-weight", "font-family", "font-size"], correct: 2 },
    { question: "Which property sets the text alignment?", options: ["text-align", "align", "alignment", "justify"], correct: 0 }
  ],
  "JavaScript": [
    { question: "Which keyword declares a variable?", options: ["var", "int", "declare", "let"], correct: 0 },
    { question: "Which symbol is used for comments?", options: ["//", "/* */", "#", "<!-- -->"], correct: 0 },
    { question: "Which method prints to console?", options: ["print()", "console.log()", "log()", "echo()"], correct: 1 },
    { question: "Which operator is used for strict equality?", options: ["==", "===", "!=", "!=="], correct: 1 },
    { question: "Which function parses integers?", options: ["parseInt()", "int()", "Number()", "parseFloat()"], correct: 0 },
    { question: "Which function parses floating numbers?", options: ["parseInt()", "int()", "Number()", "parseFloat()"], correct: 3 },
    { question: "Which keyword declares a constant?", options: ["var", "let", "const", "constant"], correct: 2 },
    { question: "Which loop runs at least once?", options: ["for", "while", "do...while", "foreach"], correct: 2 },
    { question: "Which operator is used for concatenation?", options: ["+", "&", "concat", "."], correct: 0 },
    { question: "Which method converts JSON to object?", options: ["JSON.parse()", "JSON.stringify()", "parseJSON()", "toObject()"], correct: 0 }
  ],
  "GK": [
    { question: "Which is the largest planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correct: 2 },
    { question: "Who wrote the national anthem of India?", options: ["Rabindranath Tagore", "Bankim Chandra", "Mahatma Gandhi", "Jawaharlal Nehru"], correct: 0 },
    { question: "Which is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correct: 2 },
    { question: "Which is the fastest land animal?", options: ["Cheetah", "Lion", "Horse", "Tiger"], correct: 0 },
    { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
    { question: "Which is the smallest continent?", options: ["Asia", "Australia", "Europe", "Antarctica"], correct: 1 },
    { question: "Which country is called the Land of Rising Sun?", options: ["China", "Japan", "Korea", "Thailand"], correct: 1 },
    { question: "Which is the longest river in the world?", options: ["Nile", "Amazon", "Yangtze", "Ganga"], correct: 0 },
    { question: "Which is the tallest mountain?", options: ["K2", "Everest", "Kangchenjunga", "Makalu"], correct: 1 },
    { question: "Which is the national bird of India?", options: ["Peacock", "Parrot", "Eagle", "Sparrow"], correct: 0 }
  ]
};

// ------------------ QUIZ LOGIC ------------------
function loadQuestion() {
  let category = localStorage.getItem("category");
  let q = questions[category][currentQuestion];

  document.getElementById("question").innerText = q.question;
  let optionButtons = document.getElementsByClassName("option");

  for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].innerText = q.options[i];
    optionButtons[i].onclick = function() { checkAnswer(i); };
  }
}

function checkAnswer(selected) {
  let category = localStorage.getItem("category");
  let q = questions[category][currentQuestion];

  if (selected === q.correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions[category].length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}

// ------------------ RESULT PAGE ------------------
if (window.location.pathname.includes("result.html")) {
  window.onload = function() {
    document.getElementById("score").innerText =
      localStorage.getItem("user") + " scored " + localStorage.getItem("score");
  };
}

function goToDashboard() {
  window.location.href = "dashboard.html";
}


// Run only on quiz.html
if (window.location.pathname.includes("quiz.html")) {
  window.onload = loadQuestion;
}
// ------------------ DASHBOARD PAGE ------------------
function loadDashboard() {
  document.getElementById("user").innerText = localStorage.getItem("user");
  document.getElementById("lastScore").innerText = localStorage.getItem("score");
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}


  
  
