const questions = [
  {
    topic: "science",
    question: "What is the chemical symbol for water?",
    possibleAnswer: ["H2O", "CO2", "NaCl", "O2"],
    correctAnswer: "H2O",
  },
  {
    topic: "geography",
    question: "What is the capital of France?",
    possibleAnswer: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    topic: "history",
    question: "Who was the first president of the United States?",
    possibleAnswer: [
      "George Washington",
      "John Adams",
      "Thomas Jefferson",
      "James Madison",
    ],
    correctAnswer: "George Washington",
  },
  {
    topic: "literature",
    question: "Who wrote 'Romeo and Juliet'?",
    possibleAnswer: [
      "William Shakespeare",
      "Charles Dickens",
      "Mark Twain",
      "Jane Austen",
    ],
    correctAnswer: "William Shakespeare",
  },
  {
    topic: "math",
    question: "What is the value of Pi (π) rounded to two decimal places?",
    possibleAnswer: ["3.12", "3.14", "3.16", "3.18"],
    correctAnswer: "3.14",
  },
];

const quizProgress = document.getElementById("quizProgress");
const questionContainer = document.getElementById("questionContainer");
const answerContainer = document.getElementById("answerContainer");

let currentQuestionIndex = 0;

function handleQuestion(index) {
  // handle quizProgress section
    quizProgress.innerHTML = "";
  questions.forEach((question) => {
    quizProgress.innerHTML += "<span></span>";
  });

  let span = document.querySelectorAll("span");
  for (let i = 0; i <= index; i++) {
    span[i].classList.add("seen");
  }
  //   handle questuon container topic / question
  questionContainer.innerHTML = `<P>${questions[index].topic}</P>
 <p>${questions[index].question}</p>`;

  // handle answer container/answers
  answerContainer.innerHTML = "";
  questions[index].possibleAnswer.forEach((answer) => {
    answerContainer.innerHTML += `<button>${answer}</button>`;
  });

  let answers = document.querySelectorAll("button");
  answers.forEach((answer) => {
    answer.addEventListener("click", (e) => {
      if (e.target.textContent === questions[index].correctAnswer) {
        console.log("correct answer");
      } else {
        console.log("wrong answer");
      }
      if (currentQuestionIndex === questions.length - 1) {
        currentQuestionIndex = 0;
      } else {
        currentQuestionIndex++;
      }
      handleQuestion(currentQuestionIndex);
    });
  });
}

handleQuestion(currentQuestionIndex);
