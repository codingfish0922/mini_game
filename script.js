function loadGame(game) {
  const container = document.getElementById("game-container");
  container.innerHTML = "";

  if (game === "rps") {
    container.innerHTML = \`
      <h2>가위바위보</h2>
      <button onclick="playRPS('가위')">가위</button>
      <button onclick="playRPS('바위')">바위</button>
      <button onclick="playRPS('보')">보</button>
      <p id="rps-result"></p>
    \`;
  } else if (game === "guess") {
    const target = Math.floor(Math.random() * 100) + 1;
    window.targetNumber = target;
    container.innerHTML = \`
      <h2>숫자 맞추기 (1~100)</h2>
      <input id="guess-input" type="number" min="1" max="100"/>
      <button onclick="checkGuess()">확인</button>
      <p id="guess-result"></p>
    \`;
  } else if (game === "reaction") {
    container.innerHTML = \`
      <h2>반응속도 테스트</h2>
      <button id="start-btn" onclick="startReaction()">시작</button>
      <p id="reaction-result"></p>
    \`;
  }
}

function playRPS(user) {
  const choices = ["가위", "바위", "보"];
  const ai = choices[Math.floor(Math.random() * 3)];
  let result = "";

  if (user === ai) result = "비겼어!";
  else if (
    (user === "가위" && ai === "보") ||
    (user === "바위" && ai === "가위") ||
    (user === "보" && ai === "바위")
  )
    result = "이겼어!";
  else result = "졌어!";

  document.getElementById("rps-result").innerText = \`너: \${user} / 컴퓨터: \${ai} → \${result}\`;
}

function checkGuess() {
  const guess = parseInt(document.getElementById("guess-input").value);
  const resultEl = document.getElementById("guess-result");

  if (guess > window.targetNumber) resultEl.innerText = "너무 커!";
  else if (guess < window.targetNumber) resultEl.innerText = "너무 작아!";
  else resultEl.innerText = "정답이야! 🎉";
}

function startReaction() {
  const btn = document.getElementById("start-btn");
  const result = document.getElementById("reaction-result");

  btn.disabled = true;
  result.innerText = "초록색 되면 클릭!";

  const delay = Math.random() * 2000 + 1000;
  setTimeout(() => {
    btn.style.backgroundColor = "green";
    result.startTime = new Date().getTime();

    btn.onclick = () => {
      const endTime = new Date().getTime();
      const reactionTime = endTime - result.startTime;
      result.innerText = \`반응속도: \${reactionTime}ms\`;
      btn.style.backgroundColor = "";
      btn.disabled = false;
      btn.innerText = "다시 시작";
      btn.onclick = startReaction;
    };
  }, delay);
}
