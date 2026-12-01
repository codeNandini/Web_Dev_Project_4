// Quiz questions and answers
const quizQuestions = [
  {
    question: "Which keyword is used to declare a block-scoped variable in JavaScript?",
    answer: "let"
  },
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which CSS property is used to change text color?",
    answer: "color"
  },
  {
    question: "What is 15 + 25?",
    answer: "40"
  },
  {
    question: "Which method removes whitespace from both ends of a string in JS?",
    answer: "trim()"
  },
  {
    question: "Which HTML tag is used for an ordered list?",
    answer: "ol"
  }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let reply = prompt(quizQuestions[i].question);

    if (reply === null) {
      alert("Skipped! Correct answer: " + quizQuestions[i].answer);
      continue;
    }

    let cleanedReply = reply.toLowerCase().trim();
    let expectedAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedReply === expectedAnswer) {
      score++;
      alert("Correct! Score: " + score);
    } else {
      alert("Wrong! Correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz finished! Your score: " + score + " / " + quizQuestions.length);
}

runQuiz();