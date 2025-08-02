"use strict"; // 코드의 오류를 엄격하게 검사하는 'Strict Mode'를 활성화합니다.

// --- 1. HTML 요소 선택 ---
// 게임에 필요한 HTML 요소들을 미리 찾아와 변수에 저장합니다.
// 이렇게 하면 코드가 실행될 때마다 요소를 새로 찾을 필요가 없어 성능에 좋습니다.

// 각 플레이어의 전체 영역을 선택합니다.
const player0El = document.querySelector(".player-0");
const player1El = document.querySelector(".player-1");
// 각 플레이어의 총 점수를 표시하는 요소를 선택합니다.
const score0El = document.getElementById("score-0");
const score1El = document.getElementById("score-1");
// 각 플레이어의 현재 턴 점수를 표시하는 요소를 선택합니다.
const current0El = document.getElementById("current-0");
const current1El = document.getElementById("current-1");

// 주사위 이미지와 버튼 요소들을 선택합니다.
const diceEl = document.querySelector(".dice");
const btnNew = document.querySelector(".btn-new");
const btnRoll = document.querySelector(".btn-roll");
const btnHold = document.querySelector(".btn-hold");

// --- 2. 게임 상태 변수 선언 ---
// 게임의 상태를 저장할 변수들을 선언합니다.
// appStart 함수 안에서 초기화될 것입니다.
let scores, currentScore, activePlayer, playing;

// --- 3. 게임 초기화 함수 ---
// 게임을 처음 시작하거나 'New Game' 버튼을 눌렀을 때 호출되는 함수입니다.
const appStart = () => {
  // 각 플레이어의 총 점수를 배열로 관리합니다. (player 0, player 1)
  scores = [0, 0];
  // 현재 턴에서 쌓고 있는 점수를 0으로 초기화합니다.
  currentScore = 0;
  // 현재 활성 플레이어를 0번 플레이어로 설정합니다. (0: player 1, 1: player 2)
  activePlayer = 0;
  // 게임이 진행 중인 상태인지 여부를 나타내는 변수입니다. true이면 게임 중, false이면 게임 종료.
  playing = true;

  // 화면에 표시되는 모든 점수를 0으로 설정합니다.
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  // 주사위 이미지를 숨깁니다.
  diceEl.classList.add("hidden");
  // 승리자 스타일을 제거합니다.
  player0El.classList.remove("player-winner");
  player1El.classList.remove("player-winner");
  // 0번 플레이어를 활성 상태로 만들고, 1번 플레이어의 활성 상태는 제거합니다.
  player0El.classList.add("player-active");
  player1El.classList.remove("player-active");
};

// 스크립트가 로드되면 즉시 게임을 시작합니다.
appStart();

// --- 4. 플레이어 전환 함수 ---
// 주사위 결과가 1 또는 2가 나오거나, 'Hold' 버튼을 눌렀을 때 호출됩니다.
const switchPlayer = () => {
  // 현재 플레이어의 'Current' 점수를 0으로 리셋합니다.
  document.getElementById(`current-${activePlayer}`).textContent = 0;
  currentScore = 0;
  // 활성 플레이어를 변경합니다. (0이면 1로, 1이면 0으로)
  activePlayer = activePlayer === 0 ? 1 : 0;
  // CSS 클래스를 토글(toggle)하여 활성 플레이어의 배경색을 변경합니다.
  player0El.classList.toggle("player-active");
  player1El.classList.toggle("player-active");
};

// --- 5. '주사위 굴리기' 버튼 이벤트 리스너 ---
btnRoll.addEventListener("click", function () {
  // 게임이 진행 중일 때만 버튼이 동작하도록 합니다.
  if (playing) {
    // 1부터 6까지의 랜덤한 정수를 생성합니다.
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 숨겨져 있던 주사위 이미지를 보이게 합니다.
    diceEl.classList.remove("hidden");
    // 랜덤 숫자에 맞는 주사위 이미지 파일로 변경합니다. (예: dice-3.png)
    diceEl.src = `dice-${dice}.png`;

    // 주사위 숫자가 2 이하가 아닐 경우 (3, 4, 5, 6)
    if (dice > 2) {
      // 현재 점수에 주사위 숫자를 더합니다.
      currentScore += dice;
      // 활성 플레이어의 'Current' 점수판에 업데이트된 점수를 표시합니다.
      document.getElementById(`current-${activePlayer}`).textContent =
        currentScore;
    } else {
      // 주사위 숫자가 2 이하일 경우, 턴을 상대방에게 넘깁니다.
      switchPlayer();
    }
  }
});

// --- 6. '점수 저장' 버튼 이벤트 리스너 ---
btnHold.addEventListener("click", function () {
  // 게임이 진행 중일 때만 버튼이 동작하도록 합니다.
  if (playing) {
    // 현재 턴에서 쌓은 점수(currentScore)를 활성 플레이어의 총 점수(scores)에 더합니다.
    scores[activePlayer] += currentScore;
    // 업데이트된 총 점수를 화면에 표시합니다.
    document.getElementById(`score-${activePlayer}`).textContent =
      scores[activePlayer];

    // 활성 플레이어의 총 점수가 50점 이상인지 확인합니다.
    if (scores[activePlayer] >= 50) {
      // 게임을 종료 상태로 변경합니다.
      playing = false;
      // 주사위 이미지를 다시 숨깁니다.
      diceEl.classList.add("hidden");
      // 승리한 플레이어에게 'player-winner' 스타일을 적용합니다.
      document
        .querySelector(`.player-${activePlayer}`)
        .classList.add("player-winner");
      // 승리한 플레이어의 활성 상태 스타일은 제거합니다.
      document
        .querySelector(`.player-${activePlayer}`)
        .classList.remove("player-active");
    } else {
      // 아직 승리하지 않았다면, 턴을 상대방에게 넘깁니다.
      switchPlayer();
    }
  }
});

// --- 7. '새 게임' 버튼 이벤트 리스너 ---
// 'New Game' 버튼을 클릭하면 게임 초기화 함수(appStart)를 호출합니다.
btnNew.addEventListener("click", appStart);
