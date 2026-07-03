console.log(game);
const WIDTH = 800;
const HEIGHT = 800;

const BACKGROUND = "#505050"
const FOREGROUND = "#50FF50"

const ctx = game.getContext("2d");

game.width = WIDTH;
game.height = HEIGHT;

function clear() {
  ctx.fillStyle = BACKGROUND
  ctx.fillRect(0, 0, game.width, game.height);
}


function screen(p) {
  // -1,1 -> 0,2 -> 0,1 -> 0,800
  return {
    x: (p.x + 1)/2 * game.width,
    y: (1 - (p.y + 1)/2) * game.height,
  }
}

function project({x, y, z}) {
  return {
    x: x/z,
    y: y/z,
  }
}

function point({x, y}) {
  const s = 10;

  ctx.fillStyle = FOREGROUND
  ctx.fillRect(x - (s/2), y - (s/2), s, s);
}

function line(p1, p2) {
  ctx.beginPath();
  ctx.strokeStyle = FOREGROUND;
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineWidth = 3;
  ctx.stroke();
}

const FPS = 60;

function rotateXZ({x, y, z}, t) {
  const c = Math.cos(t);
  const s = Math.sin(t);
  return {
    x: x * c + z * s,
    y: y,
    z: -x * s + z * c,
  }
}

function translateZ({x, y, z}, dz) {
  return {
    x: x,
    y: y,
    z: z + dz,
  }
}

function translateY({x, y, z}, dy) {
  return {
    x: x,
    y: y + dy,
    z: z,
  }
}

function translateX({x, y, z}, dx) {
  return {
    x: x + dx,
    y: y,
    z: z,
  }
}

angle = 0;
showVerts = false;
function displayPoints() {
  showVerts = !showVerts;
}

vs = vsCube;
fs = fsCube;
TRANSLATE_Z = 1
TRANSLATE_Y = 0
TRANSLATE_X = 0

function showCube() {
  vs = vsCube;
  fs = fsCube;
  TRANSLATE_Z = 1
  TRANSLATE_Y = 0
  TRANSLATE_X = 0
}

function showPenger() {
  vs = vsPenger;
  fs = fsPenger;
  TRANSLATE_Z = 1
  TRANSLATE_Y = 0
  TRANSLATE_X = 0
}

function showChicken() {
  vs = vsChicken;
  fs = fsChicken;
  TRANSLATE_Z = 250
  TRANSLATE_Y = -150
  TRANSLATE_X = 0
}


function render() {
  const dt = 1/FPS;
  clear();
  angle += Math.PI * dt;
  if (showVerts) {
    for (v of vs) {
      point(screen(project(translateY(translateZ(rotateXZ(v, angle), TRANSLATE_Z), TRANSLATE_Y))))
    }
  }

  for (f of fs) {
    for (let i = 0; i < f.length; i++)
    {
      line(
        screen(project(translateY(translateZ(rotateXZ(vs[f[i]], angle), TRANSLATE_Z), TRANSLATE_Y))),
        screen(project(translateY(translateZ(rotateXZ(vs[f[(i+1)%f.length]], angle), TRANSLATE_Z), TRANSLATE_Y)))
      )
    }
  }

  setTimeout(render, 1000/FPS);
}

render();
