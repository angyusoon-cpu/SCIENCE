let currentQuestionIndex = 0;
let score = 0;

const questions = [
  { question: "다음 중 빛의 성질로 옳지 않은 것은?", choices: ["파동성과 입자성을 모두 가진다.","진공에서 속도가 변한다.","반사와 굴절이 일어난다.","스펙트럼으로 분해될 수 있다."], answer: 1 },
  { question: "물체가 지구 중심으로 떨어지는 힘은?", choices: ["중력","마찰력","탄성력","전기력"], answer: 0 },
  { question: "물의 끓는점은?", choices: ["90℃","100℃","110℃","120℃"], answer: 1 }
];

const nicknameInput = document.getElementById("nickname");
const createBtn = document.getElementById("createRoom");
const joinBtn = document.getElementById("joinRoom");
const joinCodeInput = document.getElementById("joinCode");

const lobby = document.getElementById("lobby");
const room = document.getElementById("room");
const roomCodeSpan = document.getElementById("roomCode");
const questionText = document.getElementById("questionText");
const choicesDiv = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextQuestion");
const playerList = document.getElementById("playerList");

const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");

let roomCode = "";
let playerName = "";

createBtn.onclick = () => {
  playerName = nicknameInput.value || "Player";
  roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  lobby.classList.add("hidden");
  room.classList.remove("hidden");
  roomCodeSpan.textContent = roomCode;
  updatePlayerList();
  showQuestion();
};

joinBtn.onclick = () => {
  playerName = nicknameInput.value || "Player";
  const code = joinCodeInput.value.toUpperCase();
  if (!code) return alert("방 코드를 입력하세요");
  roomCode = code;
  lobby.classList.add("hidden");
  room.classList.remove("hidden");
  roomCodeSpan.textContent = roomCode;
  updatePlayerList();
  showQuestion();
};

function showQuestion() {
  feedback.textContent = "";
  nextBtn.classList.add("hidden");
  const q = questions[currentQuestionIndex];
  questionText.textContent = q.question;
  choicesDiv.innerHTML = "";
  q.choices.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.textContent = c;
    btn.onclick = () => checkAnswer(i);
    choicesDiv.appendChild(btn);
  });
}

function checkAnswer(index) {
  const q = questions[currentQuestionIndex];
  if(index === q.answer){
    feedback.textContent = "정답! +3점";
    score += 3;
  } else {
    feedback.textContent = "오답";
  }
  updatePlayerList();
  nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
  currentQuestionIndex++;
  if(currentQuestionIndex >= questions.length){
    alert(`게임 종료! 최종 점수: ${score}`);
    location.reload();
  } else {
    showQuestion();
  }
}

function updatePlayerList(){
  playerList.innerHTML = `<li>${playerName}: ${score}점</li>`;
}

sendChat.onclick = () => {
  const msg = chatInput.value.trim();
  if(!msg) return;
  const div = document.createElement("div");
  div.textContent = `${playerName}: ${msg}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  chatInput.value = "";
};