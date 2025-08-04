const questions = [
  {
    question: "Which one is JavaScript?",
    choices: ["🍕 PizzaScript", "JavaScript", "Photoshop"]
  },
  {
    question: "How do you declare a variable?",
    choices: ["var life = good;", "give me variable", "string var!"]
  },
  {
    question: "What's the letter after H?",
    choices: ["G", "I", "Z"]
  }
];

let current = 0;
let isRepeat = false;

function startQuiz() {
  document.getElementById('disclaimer').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  document.getElementById('final').style.display = 'none';
  showQuestion();
}

function showQuestion() {
  const q = questions[current];
  document.getElementById('question').innerText = q.question;
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.innerText = choice;

    if (current === 2) {
      btn.onclick = () => {
        if (choice === "I") {
          followUpQuestion();
        } else {
          alert("Wrong! Try again.");
          showQuestion(); // reload same question
        }
      };
    } else {
      btn.onclick = () => nextQuestion();
    }

    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function followUpQuestion() {
  document.getElementById('question').innerText = "Are you I?";
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = "";

  const yesBtn = document.createElement('button');
  yesBtn.innerText = "Yes I!!";
  yesBtn.onclick = () => {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('final').style.display = 'block';

    const finalText = isRepeat ? "I LOVE YOU :>" : "I MISS YOU :>";
    typeMessage("message", finalText, 100);

    setTimeout(() => {
      const repeatBtn = document.getElementById('repeatBtn');
      repeatBtn.style.display = 'inline-block';
      repeatBtn.style.opacity = 1;
    }, 5000);
  };

  optionsDiv.appendChild(yesBtn);
}

function resetAll() {
  current = 0;
  isRepeat = true;
  document.getElementById('final').style.display = 'none';
  document.getElementById('repeatBtn').style.display = 'none';
  document.getElementById('repeatBtn').style.opacity = 0;
  document.getElementById('message').innerHTML = "";
  document.getElementById('credits').style.opacity = 0;
  startQuiz();
}

function typeMessage(id, text, speed) {
  let i = 0;
  const el = document.getElementById(id);
  el.innerHTML = "";
  el.style.opacity = 0;
  setTimeout(() => {
    el.style.animation = "fadeIn 2s forwards";
    function typing() {
      if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, speed);
      }
    }
    typing();
  }, 200);
}
