const log = document.querySelector("#log");
const clock = document.querySelector("#clock");
const input = document.querySelector("#commandInput");
const runButton = document.querySelector("#runButton");
const canvas = document.querySelector("#networkCanvas");
const visualStage = document.querySelector(".visual-stage");
const localVideo = document.querySelector("#localVideo");
const screamer = document.querySelector("#screamer");
const missionTimer = document.querySelector("#missionTimer");
const ctx = canvas.getContext("2d");
let screamerTimer;
let missionSeconds = 10 * 60;

const entries = [
  "access warning: visitor signature captured",
  "silent trace armed in simulation layer",
  "mirror trap returned your last input",
  "safe mode rejected: user continued anyway",
  "red flag raised on forbidden command",
  "directory pulse found 4 sealed warnings",
  "no real endpoint attached, fear module active",
  "local simulation integrity unstable",
  "packet noise spiked above normal",
  "dead inbox reopened by unknown trigger"
];

const nodes = Array.from({ length: 34 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 2 + Math.random() * 3,
  speed: 0.002 + Math.random() * 0.006,
  drift: Math.random() * Math.PI * 2
}));

function addLine(text) {
  const line = document.createElement("p");
  const stamp = new Date().toLocaleTimeString("es-CO", { hour12: false });
  line.textContent = `[${stamp}] ${text}`;
  log.prepend(line);

  while (log.children.length > 14) {
    log.lastElementChild.remove();
  }
}

function tickClock() {
  clock.textContent = new Date().toLocaleTimeString("es-CO", { hour12: false });
}

function tickMissionTimer() {
  const minutes = String(Math.floor(missionSeconds / 60)).padStart(2, "0");
  const seconds = String(missionSeconds % 60).padStart(2, "0");
  missionTimer.textContent = `${minutes}:${seconds}`;

  if (missionSeconds > 0) {
    missionSeconds -= 1;
  } else {
    addLine("mission timer expired: protocol locked");
  }
}

function drawNetwork() {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#010302";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(76, 255, 125, 0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const ax = a.x * w;
      const ay = a.y * h;
      const bx = b.x * w;
      const by = b.y * h;
      const distance = Math.hypot(ax - bx, ay - by);

      if (distance < 115) {
        ctx.globalAlpha = 1 - distance / 115;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
    }
  }

  ctx.globalAlpha = 1;
  for (const node of nodes) {
    node.drift += node.speed;
    const x = node.x * w + Math.cos(node.drift) * 8;
    const y = node.y * h + Math.sin(node.drift * 1.3) * 8;
    ctx.fillStyle = Math.random() > 0.75 ? "#ff315f" : "#d9b84d";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, node.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(255, 216, 223, 0.78)";
  ctx.font = "14px Consolas, monospace";
  ctx.fillText("LOCKED TRACE MAP", 18, 28);
  requestAnimationFrame(drawNetwork);
}

function runCommand() {
  const command = input.value.trim() || "scan nodes --safe";
  addLine(`$ ${command}`);
  addLine("warning ignored: the screen is watching now");
  clearTimeout(screamerTimer);
  localVideo.pause();
  localVideo.currentTime = 0;
  visualStage.classList.remove("video-active");
  screamer.classList.add("is-active");
  screamer.setAttribute("aria-hidden", "false");

  screamerTimer = setTimeout(() => {
    screamer.classList.remove("is-active");
    screamer.setAttribute("aria-hidden", "true");
    visualStage.classList.add("video-active");
    localVideo.muted = true;
    localVideo.play().catch(() => {
      addLine("autoplay blocked: press play on the video panel");
    });
  }, 1200);
}

runButton.addEventListener("click", runCommand);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runCommand();
  }
});

for (let i = 0; i < 9; i++) {
  addLine(entries[i]);
}

tickClock();
tickMissionTimer();
setInterval(tickClock, 1000);
setInterval(tickMissionTimer, 1000);
setInterval(() => addLine(entries[Math.floor(Math.random() * entries.length)]), 750);
drawNetwork();
