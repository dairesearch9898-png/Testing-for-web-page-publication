const types = {
  cooperator: {
    name: "協力者タイプ",
    description: "人と協力しながら物事を進めるのが得意なタイプです。"
  },
  explorer: {
    name: "探索者タイプ",
    description: "新しいことを試しながら進むのが得意なタイプです。"
  },
  strategist: {
    name: "戦略家タイプ",
    description: "計画や効率を重視して行動するタイプです。"
  },
  observer: {
    name: "観察者タイプ",
    description: "状況をよく見てから慎重に判断するタイプです。"
  }
};

const questions = [
  {
    text: "新しい課題に取り組むとき、あなたは？",
    options: [
      { text: "誰かと相談する", type: "cooperator" },
      { text: "とりあえず試してみる", type: "explorer" },
      { text: "計画を立てる", type: "strategist" },
      { text: "まず様子を見る", type: "observer" }
    ]
  },
  {
    text: "グループで作業するとき、あなたは？",
    options: [
      { text: "周囲の意見をまとめる", type: "cooperator" },
      { text: "新しい案を出す", type: "explorer" },
      { text: "役割分担を考える", type: "strategist" },
      { text: "全体の流れを観察する", type: "observer" }
    ]
  }
];

let currentQuestionIndex = 0;

let scores = {
  cooperator: 0,
  explorer: 0,
  strategist: 0,
  observer: 0
};

const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const progress = document.getElementById("progress");
const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");

const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");

startBtn.addEventListener("click", startDiagnosis);
restartBtn.addEventListener("click", restartDiagnosis);

function startDiagnosis() {
  startScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestionIndex];

  progress.textContent = `質問 ${currentQuestionIndex + 1} / ${questions.length}`;
  questionText.textContent = question.text;

  optionsDiv.innerHTML = "";

  question.options.forEach(function(option) {
    const button = document.createElement("button");
    button.textContent = option.text;

    button.addEventListener("click", function() {
      selectOption(option.type);
    });

    optionsDiv.appendChild(button);
  });
}

function selectOption(type) {
  scores[type]++;

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  let maxType = "cooperator";

  for (const type in scores) {
    if (scores[type] > scores[maxType]) {
      maxType = type;
    }
  }

  resultTitle.textContent = `あなたは「${types[maxType].name}」です`;
  resultDescription.textContent = types[maxType].description;
}

function restartDiagnosis() {
  currentQuestionIndex = 0;

  scores = {
    cooperator: 0,
    explorer: 0,
    strategist: 0,
    observer: 0
  };

  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}