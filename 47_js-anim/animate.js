const c = document.getElementById("playground");
const dotButton = document.getElementById("circle");
const stopButton = document.getElementById("stop");

const ctx = c.getContext("2d");
ctx.fillStyle = "#ff0000";

let requestID;
let radius = 0;
let growing = true;

const drawBorder = () => {
  ctx.save();
  ctx.strokeStyle =  "#000000";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, c.width - 2, c.height - 2);
  ctx.restore();
};

const drawDot = () => {
  ctx.clearRect(0, 0, c.width, c.height);
  drawBorder();
  radius += growing ? 1 : -1;
  if (radius >= c.width / 2) {
    growing = false;
  }
  else if (radius <= 0) {
    growing = true;
  }

  ctx.beginPath();
  ctx.arc(c.width / 2, c.height / 2, radisu, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fill();

  requestID = window.requestAnimationFrame(drawDot);
};

const stpiIt = () => {
  window.cancelAnimationFrame(requestID);
};

dotButton.addEventListener("click", drawDot);
stopButton.addEventListener("click", stopIt);
