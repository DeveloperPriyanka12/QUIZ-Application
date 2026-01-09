document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["A) Earth", "B) Venus", "C) Mars", "D) Jupiter"],
      answer: "C) Mars",
    },
    {
      question: "What do we call animals that eat only plants?",
      choices: ["A) Carnivores", "B) Omnivores", "C) Herbivores", "D) Insectivores"],
      answer: "C) Herbivores",
    },
    {
      question: "Which bird is the symbol of peace?",
      choices: ["A) Eagle", "B) Dove", "C) Peacock", "D) Parrot"],
      answer: "B) Dove",
    },
    {
      question: "Which is the longest river in the world?",
      choices: ["A) Amazon", "B) Nile", "C) Mississippi", "D) Yangtze"],
      answer: "B) Nile",
    },
    {
      question: "Which instrument is used to see very small objects?",
      choices: ["A) Telescope", "B) Microscope", "C) Binoculars", "D) Periscope"],
      answer: "B) Microscope",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;
  let hasAnsweredCurrentQuestion = false;

  startBtn.addEventListener("click", startQuiz);

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    startQuiz();
  });

  function startQuiz() {
    startBtn.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();
  }

  function showQuestion() {
    hasAnsweredCurrentQuestion = false;
    nextBtn.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ""; //clear previous choices
    questions[currentQuestionIndex].choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(choice));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice) {
    if (hasAnsweredCurrentQuestion) return;

    hasAnsweredCurrentQuestion = true;
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (choice === correctAnswer) {
      score++;
    }
    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
  }
});

