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
  ctx.strokeRect(1, 1, c.width)
}
