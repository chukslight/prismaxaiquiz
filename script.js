const questions = [

{
  question: "What is Prismax focused on?",
  answers: [
    { text:"Decentralized AI infrastructure", correct:true },
    { text:"NFT marketplace", correct:false },
    { text:"Crypto mining", correct:false },
    { text:"Cloud gaming", correct:false }
  ]
},

{
  question: "Why is AI infrastructure important?",
  answers: [
    { text:"AI models need compute power to run", correct:true },
    { text:"AI works without hardware", correct:false },
    { text:"Only websites use infrastructure", correct:false },
    { text:"Infrastructure slows AI", correct:false }
  ]
},

{
  question: "What does decentralized infrastructure improve?",
  answers: [
    { text:"Accessibility and scalability", correct:true },
    { text:"Centralization", correct:false },
    { text:"Manual processing", correct:false },
    { text:"Internet shutdowns", correct:false }
  ]
},

{
  question: "What problem is Prismax helping solve?",
  answers: [
    { text:"Limited access to AI resources", correct:true },
    { text:"Movie production", correct:false },
    { text:"Food delivery", correct:false },
    { text:"Offline computing", correct:false }
  ]
},

{
  question: "What does distributed compute mean?",
  answers: [
    { text:"Using multiple systems together", correct:true },
    { text:"Using paper servers", correct:false },
    { text:"Deleting workloads", correct:false },
    { text:"One computer only", correct:false }
  ]
},

{
  question: "Why does scalability matter in AI?",
  answers: [
    { text:"AI demand continues to grow", correct:true },
    { text:"To reduce internet speed", correct:false },
    { text:"To stop automation", correct:false },
    { text:"Because smaller systems are slower", correct:false }
  ]
},

{
  question: "What is one goal of Prismax?",
  answers: [
    { text:"Efficient AI coordination", correct:true },
    { text:"Replacing all computers", correct:false },
    { text:"Centralizing infrastructure", correct:false },
    { text:"Removing AI accessibility", correct:false }
  ]
},

{
  question: "Why are compute resources important?",
  answers: [
    { text:"AI systems require processing power", correct:true },
    { text:"AI works without hardware", correct:false },
    { text:"Only games use compute", correct:false },
    { text:"Compute has no effect on AI", correct:false }
  ]
},

{
  question: "What does decentralized AI infrastructure reduce?",
  answers: [
    { text:"Dependence on centralized providers", correct:true },
    { text:"Internet access", correct:false },
    { text:"Data processing", correct:false },
    { text:"Technology innovation", correct:false }
  ]
},

{
  question: "What future does Prismax aim to support?",
  answers: [
    { text:"Scalable and accessible AI systems", correct:true },
    { text:"Offline-only computing", correct:false },
    { text:"Manual internet systems", correct:false },
    { text:"Centralized AI monopolies", correct:false }
  ]
}

];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const timerEl = document.getElementById("timer");

const userName = document.getElementById("user-name");
const finalScore = document.getElementById("final-score");

const reviewList = document.getElementById("review-list");

const music = document.getElementById("bg-music");

let currentQuestion = 0;
let score = 0;

let timeLeft = 10;
let timer;

let reviews = [];

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  loadQuestion();
});

function startQuiz(){

  const input =
  document.getElementById("name-input");

  if(input.value.trim() === ""){
    alert("Enter your name");
    return;
  }

  userName.innerText = input.value;

  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  music.play();

  loadQuestion();
}

function loadQuestion(){

  resetState();

  if(currentQuestion >= questions.length){
    showResults();
    return;
  }

  const q = questions[currentQuestion];

  questionEl.innerText = q.question;

  q.answers.forEach(answer => {

    const btn =
    document.createElement("button");

    btn.innerText = answer.text;

    if(answer.correct){
      btn.dataset.correct = "true";
    }

    btn.addEventListener("click", selectAnswer);

    answerButtons.appendChild(btn);

  });

  startTimer();
}

function resetState(){

  clearInterval(timer);

  nextBtn.classList.add("hidden");

  answerButtons.innerHTML = "";

  timeLeft = 10;

  timerEl.innerText = `${timeLeft}s`;
}

function startTimer(){

  timer =
  setInterval(() => {

    timeLeft--;

    timerEl.innerText =
    `${timeLeft}s`;

    if(timeLeft <= 0){

      clearInterval(timer);

      reviews.push(
      `❌ ${questions[currentQuestion].question}`
      );

      nextBtn.classList.remove("hidden");
    }

  },1000);

}

function selectAnswer(e){

  clearInterval(timer);

  const selected = e.target;

  const correct =
  selected.dataset.correct === "true";

  Array.from(answerButtons.children)
  .forEach(button => {

    if(button.dataset.correct === "true"){
      button.style.background = "#00a86b";
    }else{
      button.style.background = "#8b1e3f";
    }

    button.disabled = true;

  });

  if(correct){
    score++;

    reviews.push(
    `✅ ${questions[currentQuestion].question}`
    );
  }else{

    reviews.push(
    `❌ ${questions[currentQuestion].question}`
    );
  }

  nextBtn.classList.remove("hidden");
}

function showResults(){

  quizScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  finalScore.innerText =
  `${score}/${questions.length}`;

  reviewList.innerHTML = "";

  reviews.forEach(item => {

    const li =
    document.createElement("li");

    li.innerText = item;

    reviewList.appendChild(li);

  });

}