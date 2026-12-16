const { sin, cos, PI, exp } = Math,
  fullCircle = 2 * PI;
const getDrawingContext = (id) => document.getElementById(id).getContext("2d");

function drawProcessor() {
  const chip = getDrawingContext("spiral");
  // Isometric circuit board
  chip.translate(600, 528);
  chip.transform(1, 0.54, -1, 0.54, 0, 0);
  function drawPad(x, y, r, color) {
    chip.fillStyle = color;
    chip.beginPath();
    chip.arc(x, y, r, 0, fullCircle);
    chip.fill();
  }
  function drawLayer(size, z, r, color) {
    chip.fillStyle = color;
    chip.beginPath();
    chip.roundRect(-size - z, -size - z, size * 2, size * 2, r);
    chip.fill();
  }
  for (let j = -12; j <= 0; j++) drawLayer(275, j, 21, "#746d64");
  drawLayer(275, 0, 21, "#f1eade");
  for (let side = 0; side < 4; side++) {
    chip.rotate(PI / 2);
    for (let i = -9; i <= 9; i++) {
      const y = i * 17,
        bend = 212 + Math.abs(i) * 7,
        end = 365 + 55 * Math.cos(i * 4 + side) - Math.abs(i) * 4;
      const offset = i * 12;
      chip.strokeStyle = i % 3 === 0 ? "#e95a22" : "#504e49";
      chip.lineWidth = i % 3 === 0 ? 5 : 3;
      chip.beginPath();
      chip.moveTo(145, y);
      chip.lineTo(bend, y);
      chip.lineTo(bend + Math.abs(offset), y + offset);
      chip.lineTo(Math.max(end, bend + Math.abs(offset) + 22), y + offset);
      chip.stroke();
      const ex = Math.max(end, bend + Math.abs(offset) + 22);
      drawPad(ex, y + offset, 8, chip.strokeStyle);
      drawPad(ex, y + offset, 3, "#faf9f5");
    }
    drawPad(242, 242, 14, "#343333");
    drawPad(242, 242, 7, "#f3b078");
  }
  for (let j = 1; j <= 37; j++) drawLayer(160, j, 12, "#292929");
  drawLayer(160, 38, 12, "#494842");
  chip.translate(-38, -38);
  for (let side = 0; side < 4; side++) {
    chip.rotate(PI / 2);
    for (let i = -9; i <= 9; i++) {
      const x = i * 15;
      chip.fillStyle = "#ffad63";
      chip.fillRect(x - 4, 143, 8, 38);
      chip.fillStyle = "#b85522";
      chip.fillRect(x - 4, 176, 8, 5);
    }
  }
  for (let j = 1; j <= 42; j++) drawLayer(140, j, 13, "#151619");
  drawLayer(140, 43, 13, "#343437");
  drawLayer(130, 44, 10, "#171819");
  chip.translate(-44, -44);
  for (let side = 0; side < 4; side++) {
    chip.rotate(PI / 2);
    for (let i = -8; i <= 8; i++) {
      chip.strokeStyle = "#a95932";
      chip.lineWidth = 2;
      chip.beginPath();
      chip.moveTo(i * 13, 120);
      chip.lineTo(i * 13, 104);
      chip.lineTo(i * 10, 84);
      chip.stroke();
      drawPad(i * 13, 120, 3, "#ffa260");
    }
  }
  drawLayer(86, 0, 6, "#e86125");
  drawLayer(80, 0, 5, "#272323");
  chip.fillStyle = "#ffb779";
  chip.font = "bold 48px Consolas, monospace";
  chip.fillText("AI", -27, -17);
  drawFibonacciSpiral(chip);
}

// Draw quarter circles with decreasing Fibonacci radii on the chip.
function drawFibonacciSpiral(chip) {
  chip.translate(-56, 8);
  chip.scale(3.3, 3.3);
  let x = 0,
    y = 0,
    w = 34,
    h = 21;
  const arcs = [];
  for (const [i, r] of [21, 13, 8, 5, 3, 2, 1, 1].entries()) {
    const direction = i % 4,
      left = x + (direction === 2 ? w - r : 0),
      top = y + (direction === 3 ? h - r : 0);

    arcs.push([
      left + (direction === 0 || direction === 3 ? r : 0),
      top + (direction < 2 ? r : 0),
      r,
      PI + (i * PI) / 2,
      PI + ((i + 1) * PI) / 2,
    ]);
    if (direction === 0) x += r;
    if (direction === 1) y += r;
    if (direction % 2) h -= r;
    else w -= r;
  }
  chip.strokeStyle = "#ee5019";
  chip.lineWidth = 0.86;
  chip.beginPath();
  for (const arc of arcs) chip.arc(...arc);
  chip.stroke();
}

// Layer sine waves to illustrate speech.
function drawWaveform() {
  const wave = getDrawingContext("voice");
  for (let j = 0; j < 52; j++) {
    wave.beginPath();
    for (let x = 0; x <= 1000; x += 2) {
      const t = x / 1000,
        amplitude = exp(-19 * (t - 0.5) ** 2);
      wave.lineTo(
        x,
        250 +
          amplitude * (150 * sin(t * 16 + j * 0.049) + 53 * cos(t * 24 - j * 0.04)) +
          (j - 26) * 0.75,
      );
    }
    wave.strokeStyle = j < 27 ? "#ff632baa" : "#ffdaa6aa";
    wave.lineWidth = 2;
    wave.stroke();
  }
}

// Paint the background first, then add rows of crops and wheat.
function drawField() {
  const field = getDrawingContext("field");
  function paint(color, path) {
    field.fillStyle = color;
    field.fill(new Path2D(path));
  }
  paint("#ffdf9c", "M0 0H1000V500H0Z");
  paint("#fff5cd", "M810 160a88 88 0 1 1-176 0a88 88 0 1 1 176 0");
  paint("#93a568", "M0 180Q240 40 600 227Q900 110 1000 170V500H0Z");
  paint("#496d48", "M0 170Q310 280 540 221T1000 220V500H0Z");
  paint("#b5c760", "M0 305Q570 190 1000 271V500H0Z");
  for (let i = -6; i < 6; i++) {
    const a = 570 + i * 42,
      b = 600 + i * 155;
    paint(
      i % 2 ? "#4a803f" : "#709e43",
      `M${a} 251 Q${a - 50} 305 ${b} 500 h115 Q${a - 34} 305 ${a + 15} 251Z`,
    );
  }
  paint("#244936", "M0 300Q340 338 534 500H0Z");
  for (const [a, b, t] of [
    [100, 191, -0.42],
    [185, 103, -0.15],
    [306, 150, 0.31],
    [394, 233, 0.52],
  ]) {
    field.save();
    field.translate(a, b);
    field.rotate(t);
    field.fillStyle = "#f7b338";
    field.fillRect(-4, 0, 8, 500);
    for (const side of [-1, 1]) {
      field.save();
      field.scale(side, 1);
      paint("#749541", "M0 320Q12 182 124 141Q49 213 0 320");
      for (let j = 0; j < 6; j++) {
        paint(side === 1 ? "#ffcf55" : "#e89a27", "M0 24Q-4 -9 35 -25Q34 10 0 24");
        field.translate(0, 24);
      }
      field.restore();
    }
    paint("#ffe075", "M0 6Q-30 -25 0 -68Q30 -25 0 6");
    field.restore();
  }
}

drawProcessor();
drawWaveform();
drawField();
