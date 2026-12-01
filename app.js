let currentMode = "ЖИ чат";

function selectMode(mode) {
  currentMode = mode;

  document.getElementById("mode").innerText =
    "✨ " + mode;

  document.getElementById("question").focus();
}

function sendMessage() {
  const question = document
    .getElementById("question")
    .value.trim();

  const result = document.getElementById("result");

  if (!question) {
    result.innerText = "Сұрағыңды жаз!";
    return;
  }

  result.innerText =
    "⏳ ALEM AI сұрауыңды қабылдады...\n\n" +
    "Бөлім: " + currentMode +
    "\nСұрақ: " + question +
    "\n\n⚙️ ЖИ сервері қосылғаннан кейін толық жауап беріледі.";

  document.getElementById("question").value = "";
}

const fileInput = document.getElementById("file");

if (fileInput) {
  fileInput.addEventListener("change", function() {
    const file = this.files[0];

    if (file) {
      document.getElementById("result").innerText =
        "📎 Таңдалған файл: " + file.name +
        "\nФайл қабылданды.";
    }
  });
}
