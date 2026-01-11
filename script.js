let tossWinner = "";
let currentTeam = "";
let phase = 1;
let superOverCount = 1;

let userRuns = 0;
let compRuns = 0;
let balls = 0;

function toss() {
  tossWinner = Math.random() < 0.5 ? "You" : "Computer";

  document.getElementById("tossResult").innerText =
    tossWinner + " won the toss";

  document.getElementById("tossBtn").disabled = true;

  if (tossWinner === "You") {
    document.getElementById("choice").style.display = "block";
  } else {
    // Computer random choice
    let compChoice = Math.random() < 0.5 ? "Bat" : "Bowl";
    startGame(compChoice === "Bat" ? "Computer" : "You");
  }
}

function chooseBat() {
  startGame("You");
}

function chooseBowl() {
  startGame("Computer");
}

function startGame(firstBattingTeam) {
  currentTeam = firstBattingTeam;
  document.getElementById("choice").style.display = "none";
  document.getElementById("battingTeam").innerText =
    currentTeam + " Batting";

  document.getElementById("playBtn").disabled = false;
  document.getElementById("finalResult").innerText = "";
  balls = 0;
  userRuns = 0;
  compRuns = 0;
  document.getElementById("balls").innerText = balls;
  document.getElementById("runs").innerText = 0;
}

function playBall() {
  if (balls < 6) {
    let run = Math.floor(Math.random() * 7);
    balls++;

    if (currentTeam === "You") {
      userRuns += run;
      document.getElementById("runs").innerText = userRuns;
    } else {
      compRuns += run;
      document.getElementById("runs").innerText = compRuns;
    }

    document.getElementById("balls").innerText = balls;
  }

  if (balls === 6) {
    nextInnings();
  }
}

function nextInnings() {
  balls = 0;
  document.getElementById("balls").innerText = 0;
  document.getElementById("runs").innerText = 0;

  if (phase === 1) {
    phase = 2;
    currentTeam = currentTeam === "You" ? "Computer" : "You";
    document.getElementById("battingTeam").innerText =
      currentTeam + " Batting";
  } else {
    showResult();
  }
}

function showResult() {
  let result = document.getElementById("finalResult");

  if (userRuns > compRuns) {
    result.innerText = "🎉 YOU WIN THE SUPER OVER!";
    document.getElementById("playBtn").disabled = true;
    phase = 1;
    superOverCount = 1;
  } else if (userRuns < compRuns) {
    result.innerText = "😢 COMPUTER WINS!";
    document.getElementById("playBtn").disabled = true;
    phase = 1;
    superOverCount = 1;
  } else {
    // Tie → another Super Over
    superOverCount++;
    result.innerHTML = `🤝 MATCH TIED!<br>Starting Super Over ${superOverCount}...`;
    phase = 1;

    setTimeout(() => {
      // Reset for next Super Over
      document.getElementById("tossResult").innerText = tossWinner + " won the toss";
      currentTeam = tossWinner === "You" ? "You" : "Computer";
      startGame(currentTeam);
    }, 2000);
  }
}
