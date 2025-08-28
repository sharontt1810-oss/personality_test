const quizData = [
  {
    question: "What's your favorite time of day?",
    options: [
      { text: "Morning ☀️", type: "leader" },
      { text: "Afternoon 🌤️", type: "creator" },
      { text: "Evening 🌙", type: "thinker" },
      { text: "Late Night 🌌", type: "adventurer" },
      { text: "Anytime, I just go with the flow 💫", type: "dreamer" }
    ]
  },
  {
    question: "Pick a vacation spot:",
    options: [
      { text: "Mountains 🏔️", type: "thinker" },
      { text: "Beach 🏖️", type: "adventurer" },
      { text: "City 🏙️", type: "leader" },
      { text: "Countryside 🌻", type: "creator" },
      { text: "Fantasy world 🌌", type: "dreamer" }
    ]
  },
  {
    question: "Choose a hobby:",
    options: [
      { text: "Reading 📚", type: "thinker" },
      { text: "Sports ⚽", type: "adventurer" },
      { text: "Art 🎨", type: "creator" },
      { text: "Organizing 📊", type: "leader" },
      { text: "Daydreaming 🌙", type: "dreamer" }
    ]
  },
  {
    question: "Which pet would you adopt?",
    options: [
      { text: "Dog 🐶", type: "leader" },
      { text: "Cat 🐱", type: "thinker" },
      { text: "Bird 🐦", type: "creator" },
      { text: "Snake 🐍", type: "adventurer" },
      { text: "Fish 🐠", type: "dreamer" }
    ]
  },
  {
    question: "Pick a superpower:",
    options: [
      { text: "Invisibility 👻", type: "thinker" },
      { text: "Flying 🕊️", type: "adventurer" },
      { text: "Mind Reading 🧠", type: "leader" },
      { text: "Time Travel ⏳", type: "creator" },
      { text: "Control Dreams 🌙", type: "dreamer" }
    ]
  },
  {
    question: "What kind of movies do you love?",
    options: [
      { text: "Action 💥", type: "adventurer" },
      { text: "Romance ❤️", type: "creator" },
      { text: "Drama 🎭", type: "thinker" },
      { text: "Thriller 🔪", type: "leader" },
      { text: "Fantasy ✨", type: "dreamer" }
    ]
  },
  {
    question: "How do you handle problems?",
    options: [
      { text: "Take charge and fix it 💪", type: "leader" },
      { text: "Think it through calmly 🧘", type: "thinker" },
      { text: "Find a creative workaround 🎨", type: "creator" },
      { text: "Jump in and try something ⚡", type: "adventurer" },
      { text: "Hope for the best 🌠", type: "dreamer" }
    ]
  },
  {
    question: "What’s your dream home?",
    options: [
      { text: "Penthouse in the city 🏢", type: "leader" },
      { text: "Cabin in the woods 🌲", type: "thinker" },
      { text: "Artsy cottage 🌼", type: "creator" },
      { text: "Beachfront villa 🏝️", type: "adventurer" },
      { text: "Castle in the clouds ☁️", type: "dreamer" }
    ]
  }
];

const results = {
  leader: "💼 You're a natural leader! Confident, decisive, and goal-driven.",
  creator: "🎨 You're a creative soul! Imaginative, expressive, and full of ideas.",
  thinker: "🧠 You're a deep thinker! Analytical, wise, and introspective.",
  adventurer: "🌍 You're an adventurer! Bold, energetic, and always curious.",
  dreamer: "🌙 You're a dreamer! Hopeful, imaginative, and always chasing possibilities."
};

let currentQuestion = 0;
let scores = { leader: 0, creator: 0, thinker: 0, adventurer: 0, dreamer: 0 };

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = quizData[currentQuestion];
  quizEl.innerHTML = `<h2>${q.question}</h2>`;
  const optionsDiv = document.createElement("div");
  optionsDiv.classList.add("options");

  q.options.forEach(opt => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = opt.text;
    btn.addEventListener("click", () => handleAnswer(opt.type));
    optionsDiv.appendChild(btn);
  });

  quizEl.appendChild(optionsDiv);
}

function handleAnswer(type) {
  scores[type]++;

  // Move to next question or show result
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizEl.classList.add("hidden");

  let topType = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  resultEl.textContent = results[topType];
  resultEl.classList.remove("hidden");
}

// Start quiz
loadQuestion();
