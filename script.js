let E = "🚀",
  N = "Player",
  S = 0,
  L = 3,
  G = "setup",
  MODE = "",
  W,
  H,
  P = 28,
  px,
  py,
  vx = 0,
  vy = 0,
  gx = 0,
  gy = 0,
  bB = 0,
  bG = 0,
  cal = 0,
  I = [],
  PT = [],
  ST = [],
  TX = [],
  sT = 0,
  T = 0,
  now = 0,
  mU = 0,
  dS = 0,
  dT = "",
  hP = { x: 0, y: 0 },
  A,
  loopId = 0,
  sh = 0,
  shT = 0,
  frz = 0,
  fxA = 0,
  fxC = "rgba(0,0,0,1)",
  cb = 0,
  cbM = 0,
  slU = 0,
  nmC = 0,
  mgC = 0,
  lbH = 0,
  bsT = 30,
  nbT = 0,
  nbX = 0,
  nbY = 0,
  vY = 0,
  vObs = [],
  vCns = [],
  scX = 0,
  mic,
  micS,
  micA,
  micN,
  vol = 0,
  base = 0,
  calT = 0,
  shields = [],
  enemies = [],
  sCoins = [],
  maxShields = 6,
  curShield = null,
  coinSpawnT = 0,
  combo = 0,
  comboT = 0,
  gC = 0,
  sC = 0,
  vC = 0,
  newU = "";

const c = document.getElementById("g"),
  cx = c.getContext("2d"),
  s = document.getElementById("s"),
  pnI = document.getElementById("pn"),
  seD = document.getElementById("se"),
  stB = document.getElementById("st"),
  h = document.getElementById("h"),
  scE = document.getElementById("sc"),
  lvE = document.getElementById("lv"),
  mbB = document.getElementById("mb"),
  mfB = document.getElementById("mf"),
  go = document.getElementById("go"),
  fsE = document.getElementById("fs"),
  rB = document.getElementById("r"),
  cgB = document.getElementById("cg"),
  csB = document.getElementById("cs"),
  mp = document.getElementById("mp2"),
  emB = document.getElementById("em"),
  sel = document.getElementById("sel"),
  bgrB = document.getElementById("bgr"),
  bvcB = document.getElementById("bvc"),
  bsaB = document.getElementById("bsa"),
  bkB = document.getElementById("bk"),
  mcp = document.getElementById("mcp"),
  emcB = document.getElementById("emc"),
  htE = document.getElementById("ht"),
  muteBtn = document.getElementById("muteBtn");

function ml() {
  return cb < 2 ? 1 : cb < 5 ? 2 : cb < 10 ? 3 : 5;
}
function hit(a, col, f) {
  sh = Math.max(sh, a);
  shT = Date.now();
  frz = Math.max(frz, f || 0);
  fxA = Math.max(fxA, 0.9);
  fxC = col;
}
function fT(x, y, t, col) {
  if (TX.length < 20) TX.push({ x, y, t, c: col || "#fff", a: 1, vy: -1.5 });
}

function dP(v, f) {
  let c = v.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, 50, 50);
  f(c);
}
window.onload = () => {
  dP(document.getElementById("cp"), (c) => {
    c.fillStyle = "#fd0";
    c.beginPath();
    c.arc(25, 25, 15, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#feb";
    c.beginPath();
    c.arc(20, 20, 6, 0, Math.PI * 2);
    c.fill();
  });
  dP(document.getElementById("bp"), (c) => {
    c.fillStyle = "#222";
    c.beginPath();
    c.arc(25, 28, 13, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#444";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(25, 15);
    c.lineTo(25, 8);
    c.stroke();
    c.fillStyle = "#f44";
    c.beginPath();
    c.arc(25, 8, 3, 0, Math.PI * 2);
    c.fill();
  });
  dP(document.getElementById("mp"), (c) => {
    c.fillStyle = "#e33";
    c.beginPath();
    c.arc(16, 23, 5, Math.PI, 0, 1);
    c.lineTo(21, 38);
    c.lineTo(11, 38);
    c.closePath();
    c.fill();
    c.fillStyle = "#4af";
    c.beginPath();
    c.arc(34, 23, 5, Math.PI, 0, 1);
    c.lineTo(39, 38);
    c.lineTo(29, 38);
    c.closePath();
    c.fill();
    c.fillStyle = "#aaa";
    c.fillRect(16, 36, 18, 4);
  });
  dP(document.getElementById("hp"), (c) => {
    c.strokeStyle = "#a0f";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(25, 25, 12, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#60c";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(25, 25, 8, 0, Math.PI * 2);
    c.stroke();
  });
};

document.querySelectorAll(".eb").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".eb").forEach((x) => x.classList.remove("sel"));
    b.classList.add("sel");
    E = b.dataset.emoji;
    seD.textContent = E;
  };
});
document.querySelector(".eb").classList.add("sel");

ldP();
stB.onclick = () => {
  N = pnI.value.trim() || "Player";
  s.style.display = "none";
  sel.style.display = "flex";
  updSel();
  rC();
  window.addEventListener("resize", rC);
  if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
  if (A.state === "suspended") A.resume();
  startMusic();
};

bgrB.onclick = () => {
  MODE = "gyro";
  sel.style.display = "none";
  c.style.display = "block";
  h.style.display = "flex";
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    mp.style.display = "flex";
  } else {
    iM();
    iG();
  }
};

bvcB.onclick = () => {
  if (!isU("voice")) {
    let t = document.getElementById("tst");
    t.textContent = "LOCKED";
    t.style.display = "block";
    pS(300, 0.1);
    setTimeout(() => (t.style.display = "none"), 800);
    return;
  }
  if (newU === "voice") newU = "";
  MODE = "voice";
  sel.style.display = "none";
  c.style.display = "block";
  h.style.display = "flex";
  mcp.style.display = "flex";
};

bsaB.onclick = () => {
  if (!isU("shield")) {
    let t = document.getElementById("tst");
    t.textContent = "LOCKED";
    t.style.display = "block";
    pS(300, 0.1);
    setTimeout(() => (t.style.display = "none"), 800);
    return;
  }
  if (newU === "shield") newU = "";
  MODE = "shield";
  sel.style.display = "none";
  c.style.display = "block";
  h.style.display = "flex";
  iS();
};

emcB.onclick = () => {
  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then((stream) => {
      mcp.style.display = "none";
      iMic(stream);
      iV();
    })
    .catch(() => {
      alert("Mic denied");
      mcp.style.display = "none";
      sel.style.display = "flex";
    });
};

emB.onclick = () => {
  DeviceOrientationEvent.requestPermission()
    .then((r) => {
      if (r === "granted") {
        mp.style.display = "none";
        iM();
        iG();
      } else {
        alert("Motion denied. Touch.");
        mp.style.display = "none";
        iG();
      }
    })
    .catch((e) => {
      mp.style.display = "none";
      iG();
    });
};

function iM() {
  window.addEventListener("deviceorientation", (e) => {
    if (!cal && e.beta !== null && e.gamma !== null) {
      bB = e.beta;
      bG = e.gamma;
      cal = 1;
    }
    if (cal && G === "play") {
      let b = (e.beta || 0) - bB,
        g = (e.gamma || 0) - bG,
        se = Math.min(0.12 + T * 0.0038, 0.35);
      gy = Math.max(-1, Math.min(1, b / 45)) * se * 45;
      gx = Math.max(-1, Math.min(1, g / 45)) * se * 45;
    }
  });
}

function rC() {
  W = c.width = window.innerWidth;
  H = c.height = window.innerHeight;
}

function iG() {
  if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
  if (A.state === "suspended") A.resume();
  S = 0;
  L = 3;
  G = "play";
  I = [];
  PT = [];
  TX = [];
  sT = 0;
  T = 0;
  mU = 0;
  px = W / 2;
  py = H / 2;
  vx = vy = gx = gy = 0;
  cal = 0;
  sh = 0;
  frz = 0;
  fxA = 0;
  cb = 0;
  cbM = 0;
  slU = 0;
  nmC = 0;
  mgC = 0;
  lbH = now;
  bsT = 30;
  nbT = 0;
  nbX = W * 0.2;
  nbY = H * 0.3;
  gS();
  uU();
  loopId++;
  let myId = loopId;
  function run() {
    if (myId !== loopId) return;
    now = Date.now();
    if (frz > 0) {
      frz--;
      dr();
    } else if (G === "play") pL();
    else if (G === "dying") dL();
    requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
}

function gS() {
  ST = [];
  let ct = Math.floor(120 + Math.random() * 80);
  for (let i = 0; i < ct; i++)
    ST.push({
      x: (Math.random() - 0.5) * W * 2,
      y: (Math.random() - 0.5) * H * 2,
      z: Math.random() * 1000 + 100,
      r: 0.5 + Math.random(),
      a: 0.3 + Math.random() * 0.5,
    });
}

function pL() {
  let dt = 0.016;
  if (now < slU) dt *= 0.45;
  T += dt;

  // Nebula animation
  nbT += dt * 0.5;
  nbX = W * 0.2 + Math.sin(nbT) * 0.08 * W;
  nbY = H * 0.3 + Math.cos(nbT * 0.7) * 0.06 * H;

  // Movement
  if (mU <= now) {
    let sc = Math.min(1 + T * 0.01, 2.5);
    vx += gx * sc;
    vy += gy * sc;
    vx *= 0.85;
    vy *= 0.85;
    px += vx;
    py += vy;
    if (px < P) {
      px = P;
      vx *= -0.5;
    }
    if (px > W - P) {
      px = W - P;
      vx *= -0.5;
    }
    if (py < P) {
      py = P;
      vy *= -0.5;
    }
    if (py > H - P) {
      py = H - P;
      vy *= -0.5;
    }
  } else {
    vx *= 0.8;
    vy *= 0.8;
  }

  // Boss spawn
  if (T > bsT) {
    bsT = T + 28;
    let bx = Math.random() * W,
      by = Math.random() * H;
    let d = Math.sqrt((bx - px) ** 2 + (by - py) ** 2);
    if (d < 200) {
      bx = (bx + W * 0.5) % W;
      by = (by + H * 0.5) % H;
    }
    I.push({
      type: "boss",
      x: bx,
      y: by,
      r: 35,
      born: now,
      ttl: 5000,
      spin: 0,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
    });
  }

  // Spawn items
  sT += dt;
  let spR = Math.max(0.15, 0.8 - T * 0.025),
    mI = Math.min(25 + Math.floor(T * 0.3), 45);
  if (sT > spR && I.length < mI) {
    sT = 0;
    let rn = Math.random(),
      tp = "coin";
    if (rn < 0.26) tp = "bomb";
    else if (rn < 0.4) tp = "hole";
    else if (rn < 0.5) tp = "magnet";
    let sx = Math.random() * W,
      sy = Math.random() * H;
    if (tp === "hole") {
      let d = Math.sqrt((sx - px) ** 2 + (sy - py) ** 2);
      if (d < 150) {
        sx = (sx + W * 0.7) % W;
        sy = (sy + H * 0.7) % H;
      }
    }
    I.push({
      type: tp,
      x: sx,
      y: sy,
      r: tp === "hole" ? 20 : 14,
      born: now,
      ttl:
        tp === "coin"
          ? 4500
          : tp === "bomb"
            ? 5500
            : tp === "magnet"
              ? 6000
              : 5000,
      spin: Math.random() * Math.PI * 2,
    });
  }

  // Update items + collisions
  for (let i = I.length - 1; i >= 0; i--) {
    let it = I[i],
      ag = now - it.born;
    if (ag > it.ttl) {
      if (it.type === "boss") {
        S += 100;
        fT(it.x, it.y, "CLEAR", "#0f0");
        pS(600, 0.2);
        hit(6, "rgba(0,255,100,1)", 2);
      }
      I.splice(i, 1);
      continue;
    }
    if (it.type === "boss") {
      it.x += it.dx;
      it.y += it.dy;
    }
    if (it.type === "coin" && mU > now) {
      let dx = px - it.x,
        dy = py - it.y,
        di = Math.sqrt(dx * dx + dy * dy);
      if (di > 0) {
        it.x += (dx / di) * 3.5;
        it.y += (dy / di) * 3.5;
      }
    }

    let dx = it.x - px,
      dy = it.y - py,
      di = Math.sqrt(dx * dx + dy * dy);

    if (di < P + it.r) {
      if (it.type === "coin") {
        let oldM = ml();
        cb++;
        let m = ml(),
          pts = 10 * m;
        S += pts;
        fT(it.x, it.y, "+" + pts, "#ff0");
        if (mU > now) {
          mgC++;
          hit(3, "rgba(255,255,255,0.4)", 0);
        }
        if (m > oldM) {
          fT(px, py - 30, "x" + m + "!", "#0f0");
          slU = now + 200;
        }
        if (cb > cbM) cbM = cb;
        pS(800 + cb * 20, 0.1);
        bst(it.x, it.y, "#fd0");
      } else if (it.type === "bomb") {
        L--;
        cb = 0;
        lbH = now;
        pS(200, 0.2);
        hit(10, "rgba(255,60,60,1)", 3);
        bst(it.x, it.y, "#f44");
        if (L === 1) slU = now + 300;
        if (L <= 0) sD("bomb");
      } else if (it.type === "magnet") {
        mU = now + 3000;
        mgC = 0;
        pS(1000, 0.15);
        hit(6, "rgba(0,200,255,1)", 2);
        bst(it.x, it.y, "#0cf");
        slU = now + 250;
      } else if (it.type === "hole" || it.type === "boss") {
        pS(150, 0.3);
        hit(14, "rgba(170,80,255,1)", 6);
        hP = { x: it.x, y: it.y };
        sD("hole");
      }
      I.splice(i, 1);
      uU();
    } else if (it.type === "bomb" && !it.nm && di < P + it.r + 30) {
      it.nm = 1;
      S += 5;
      nmC++;
      fT(it.x, it.y - 15, "NEAR", "#f80");
      pS(500, 0.05);
    }
  }

  for (let i = PT.length - 1; i >= 0; i--) {
    let p = PT[i];
    p.x += p.vx;
    p.y += p.vy;
    p.a -= 0.02;
    if (p.a <= 0) PT.splice(i, 1);
  }
  for (let i = TX.length - 1; i >= 0; i--) {
    let t = TX[i];
    t.y += t.vy;
    t.a -= 0.02;
    if (t.a <= 0) TX.splice(i, 1);
  }

  uU();
  dr();
}

function dL() {
  let el = Date.now() - dS;
  if (el > 1000) {
    G = "gameover";
    aC("gyro", S);
    fsE.textContent = N + " - " + S + (cbM > 1 ? " (best x" + cbM + ")" : "");
    go.style.display = "flex";
    return;
  }
  let t = el / 1000,
    rt = t * Math.PI * 4,
    sc = 1 - t * 0.5,
    vA = t * 0.8;
  dr();
  cx.save();
  cx.globalAlpha = vA;
  let gr = cx.createRadialGradient(
    W / 2,
    H / 2,
    0,
    W / 2,
    H / 2,
    Math.max(W, H) / 2,
  );
  gr.addColorStop(0, "rgba(0,0,0,0)");
  gr.addColorStop(1, "rgba(0,0,0,1)");
  cx.fillStyle = gr;
  cx.fillRect(0, 0, W, H);
  cx.restore();
  if (dT === "hole") {
    for (let i = 0; i < 5; i++) {
      let an = t * Math.PI * 3 + i * Math.PI * 0.4,
        r = 50 + t * 150,
        sx = hP.x + Math.cos(an) * r,
        sy = hP.y + Math.sin(an) * r;
      cx.strokeStyle = "rgba(160,100,255," + (1 - t) * 0.8 + ")";
      cx.lineWidth = 3;
      cx.beginPath();
      cx.moveTo(sx, sy);
      cx.lineTo(hP.x, hP.y);
      cx.stroke();
    }
  }
  cx.save();
  cx.translate(px, py);
  cx.rotate(rt);
  cx.scale(sc, sc);
  cx.font = "42px sans-serif";
  cx.textAlign = "center";
  cx.textBaseline = "middle";
  cx.fillText(E, 0, 0);
  cx.restore();
}

function sD(t) {
  if (MODE === "voice") {
    G = "dying";
    dS = Date.now();
    pS(150, 0.3);
    hit(18, "rgba(255,60,60,1)", 8);
  } else {
    G = "dying";
    dS = Date.now();
    dT = t;
    pS(150, 0.3);
    hit(18, "rgba(180,80,255,1)", 8);
  }
  playGameOverMusic();
}
function bst(x, y, co) {
  for (let i = 0; i < 8; i++) {
    let an = Math.random() * Math.PI * 2,
      sp = 2 + Math.random() * 3;
    PT.push({
      x,
      y,
      vx: Math.cos(an) * sp,
      vy: Math.sin(an) * sp,
      a: 1,
      c: co,
    });
  }
}

function dr() {
  let ox = 0,
    oy = 0;
  if (sh > 0) {
    ox = (Math.random() - 0.5) * sh;
    oy = (Math.random() - 0.5) * sh;
    sh *= 0.85;
    if (Date.now() - shT > 160) sh = 0;
  }

  // Camera parallax
  let pxOff = -gx * 0.3,
    pyOff = -gy * 0.3;

  cx.save();
  cx.translate(ox, oy);
  cx.fillStyle = "#000";
  cx.fillRect(0, 0, W, H);

  // Procedural nebula clouds
  let g1 = cx.createRadialGradient(
    nbX + pxOff,
    nbY + pyOff,
    0,
    nbX + pxOff,
    nbY + pyOff,
    W * 0.4,
  );
  g1.addColorStop(0, "rgba(100,50,150,.08)");
  g1.addColorStop(1, "rgba(100,50,150,0)");
  cx.fillStyle = g1;
  cx.fillRect(0, 0, W, H);

  let nbX2 = W * 0.8 + Math.cos(nbT * 0.8) * 0.1 * W,
    nbY2 = H * 0.7 + Math.sin(nbT * 0.6) * 0.08 * H;
  let g2 = cx.createRadialGradient(
    nbX2 + pxOff,
    nbY2 + pyOff,
    0,
    nbX2 + pxOff,
    nbY2 + pyOff,
    W * 0.35,
  );
  g2.addColorStop(0, "rgba(50,80,180,.06)");
  g2.addColorStop(1, "rgba(50,80,180,0)");
  cx.fillStyle = g2;
  cx.fillRect(0, 0, W, H);

  // 3D star tunnel
  let speed = Math.sqrt(vx * vx + vy * vy) * 4 + 2;
  ST.forEach((st) => {
    st.z -= speed;
    if (st.z < 1) {
      st.z += 1000;
      st.x = (Math.random() - 0.5) * W * 2;
      st.y = (Math.random() - 0.5) * H * 2;
    }

    let scale = 400 / st.z;
    let sx = W / 2 + (st.x + pxOff * st.z * 0.003) * scale;
    let sy = H / 2 + (st.y + pyOff * st.z * 0.003) * scale;
    let size = st.r * scale;

    if (sx > -50 && sx < W + 50 && sy > -50 && sy < H + 50 && size > 0.2) {
      let alpha = st.a * Math.min(1, scale);
      cx.fillStyle = "rgba(255,255,255," + alpha + ")";
      cx.beginPath();
      cx.arc(sx, sy, size, 0, Math.PI * 2);
      cx.fill();

      // Warp trail
      if (speed > 5 && size > 1) {
        cx.strokeStyle = "rgba(255,255,255," + alpha * 0.3 + ")";
        cx.lineWidth = size * 0.5;
        cx.beginPath();
        cx.moveTo(sx, sy);
        cx.lineTo(
          sx + (st.x + pxOff * st.z * 0.003) * scale * 0.95,
          sy + (st.y + pyOff * st.z * 0.003) * scale * 0.95,
        );
        cx.stroke();
      }
    }
  });

  // Items
  I.forEach((it) => {
    let ag = now - it.born,
      fS = it.ttl * 0.7,
      al = 1;
    if (ag > fS) al = 1 - (ag - fS) / (it.ttl * 0.3);
    cx.save();
    cx.globalAlpha = al;
    if (it.type === "coin") dC(it.x, it.y);
    else if (it.type === "bomb") dB(it.x, it.y);
    else if (it.type === "magnet") dM(it.x, it.y);
    else if (it.type === "hole") dH(it.x, it.y, it.spin + T);
    else if (it.type === "boss") dBs(it.x, it.y, it.spin + T);
    cx.restore();
  });

  PT.forEach((p) => {
    cx.fillStyle = p.c.replace(")", "," + p.a + ")").replace("rgb", "rgba");
    cx.beginPath();
    cx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    cx.fill();
  });

  TX.forEach((t) => {
    cx.save();
    cx.globalAlpha = t.a;
    cx.font = "bold 14px sans-serif";
    cx.textAlign = "center";
    cx.fillStyle = t.c;
    cx.fillText(t.t, t.x, t.y);
    cx.restore();
  });

  if (G === "play") {
    if (mU > now) {
      let mT = (3000 - (mU - now)) / 3000,
        sA = mT * Math.PI * 12,
        gs = 1 + Math.sin(T * 10) * 0.15,
        pc = (mU - now) / 3000;
      I.forEach((it) => {
        if (it.type === "coin" && Math.random() < 0.3) {
          cx.strokeStyle = "rgba(100,200,255," + Math.random() * 0.6 + ")";
          cx.lineWidth = 2;
          cx.beginPath();
          cx.moveTo(px, py);
          cx.quadraticCurveTo(
            (px + it.x) / 2 + Math.random() * 40 - 20,
            (py + it.y) / 2 + Math.random() * 40 - 20,
            it.x,
            it.y,
          );
          cx.stroke();
        }
      });
      for (let i = 0; i < 3; i++) {
        let pu = Math.sin(T * 8 + i) * 0.4 + 0.6;
        cx.strokeStyle = "rgba(0,200,255," + (0.3 - i * 0.1) * pu + ")";
        cx.lineWidth = 3;
        cx.beginPath();
        cx.arc(px, py, P * gs + 20 + i * 15 + pu * 10, 0, Math.PI * 2);
        cx.stroke();
      }
      cx.save();
      cx.translate(px, py);
      cx.rotate(sA);
      cx.scale(gs, gs);
      cx.font = "48px sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(E, 0, 0);
      cx.restore();
      mbB.style.display = "block";
      mfB.style.width = pc * 100 + "%";
    } else {
      cx.font = "42px sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(E, px, py);
      mbB.style.display = "none";
    }
    if (now < slU) {
      cx.strokeStyle = "rgba(255,255,255,.15)";
      cx.lineWidth = 4;
      cx.beginPath();
      cx.arc(px, py, P + 35, 0, Math.PI * 2);
      cx.stroke();
    }
  }

  if (G === "play" && cb > 1) {
    cx.font = "bold 14px sans-serif";
    cx.textAlign = "left";
    cx.fillStyle = "#ff0";
    cx.fillText("x" + ml(), 60, 30);
  }

  cx.restore();

  if (fxA > 0) {
    cx.fillStyle = fxC.replace("1)", fxA + ")");
    cx.fillRect(0, 0, W, H);
    fxA *= 0.75;
    if (fxA < 0.02) fxA = 0;
  }
}

function dC(x, y) {
  let float = Math.sin(T * 3 + x * 0.1) * 3;
  let rot = (T * 2 + x * 0.1) % (Math.PI * 2);
  let scaleX = Math.cos(rot) * 0.8;
  cx.save();
  cx.translate(x, y + float);
  cx.scale(scaleX < 0 ? -scaleX : scaleX, 1);
  cx.fillStyle = "#fd0";
  cx.shadowBlur = 8;
  cx.shadowColor = "#fd0";
  cx.beginPath();
  cx.ellipse(0, 0, 12, 12, 0, 0, Math.PI * 2);
  cx.fill();
  cx.shadowBlur = 0;
  cx.fillStyle = "#feb";
  cx.beginPath();
  cx.ellipse(-3, -3, 5, 5, 0, 0, Math.PI * 2);
  cx.fill();
  cx.restore();
}
function dB(x, y) {
  let float = Math.sin(T * 2.5 + x * 0.1) * 2;
  cx.save();
  cx.translate(x, y + float);
  cx.fillStyle = "#222";
  cx.shadowBlur = 6;
  cx.shadowColor = "#f44";
  cx.beginPath();
  cx.arc(0, 0, 11, 0, Math.PI * 2);
  cx.fill();
  cx.shadowBlur = 0;
  cx.strokeStyle = "#444";
  cx.lineWidth = 2;
  cx.beginPath();
  cx.moveTo(0, -11);
  cx.lineTo(0, -18);
  cx.stroke();
  cx.fillStyle = "#f44";
  cx.beginPath();
  cx.arc(0, -18, 3, 0, Math.PI * 2);
  cx.fill();
  cx.restore();
}
function dM(x, y) {
  cx.fillStyle = "#e33";
  cx.beginPath();
  cx.arc(x - 6, y - 5, 4, Math.PI, 0, 1);
  cx.lineTo(x - 2, y + 8);
  cx.lineTo(x - 10, y + 8);
  cx.closePath();
  cx.fill();
  cx.fillStyle = "#4af";
  cx.beginPath();
  cx.arc(x + 6, y - 5, 4, Math.PI, 0, 1);
  cx.lineTo(x + 10, y + 8);
  cx.lineTo(x + 2, y + 8);
  cx.closePath();
  cx.fill();
  cx.fillStyle = "#aaa";
  cx.fillRect(x - 6, y + 7, 12, 3);
  cx.strokeStyle = "#666";
  cx.lineWidth = 1;
  cx.strokeRect(x - 6, y + 7, 12, 3);
}
function dH(x, y, sp) {
  cx.save();
  cx.translate(x, y);
  let pu = Math.sin(T * 6) * 0.3 + 0.7;
  for (let i = 0; i < 4; i++) {
    cx.strokeStyle = "rgba(160,0,255," + (0.15 - i * 0.03) * pu + ")";
    cx.lineWidth = 2;
    cx.beginPath();
    cx.arc(0, 0, 18 + i * 6 + pu * 4, 0, Math.PI * 2);
    cx.stroke();
  }
  cx.rotate(sp);
  for (let s = 0; s < 2; s++) {
    cx.beginPath();
    for (let i = 0; i < 30; i++) {
      let an = i * Math.PI * 0.2 + s * Math.PI,
        r = 14 - i * 0.45;
      if (i === 0) cx.moveTo(Math.cos(an) * r, Math.sin(an) * r);
      else cx.lineTo(Math.cos(an) * r, Math.sin(an) * r);
    }
    cx.strokeStyle = "rgba(160,100,255,.8)";
    cx.lineWidth = 2;
    cx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    cx.strokeStyle = i === 0 ? "#a0f" : i === 1 ? "#80d" : "#60c";
    cx.lineWidth = 2;
    cx.beginPath();
    cx.arc(0, 0, 12 - i * 3, 0, Math.PI * 2);
    cx.stroke();
  }
  cx.fillStyle = "#000";
  cx.beginPath();
  cx.arc(0, 0, 5, 0, Math.PI * 2);
  cx.fill();
  cx.restore();
}

function dBs(x, y, sp) {
  cx.save();
  cx.translate(x, y);
  let pu = Math.sin(T * 4) * 0.3 + 0.7;
  for (let i = 0; i < 5; i++) {
    cx.strokeStyle = "rgba(255,60,0," + (0.12 - i * 0.02) * pu + ")";
    cx.lineWidth = 2;
    cx.beginPath();
    cx.arc(0, 0, 30 + i * 8 + pu * 5, 0, Math.PI * 2);
    cx.stroke();
  }
  cx.rotate(sp * 2);
  for (let s = 0; s < 2; s++) {
    cx.beginPath();
    for (let i = 0; i < 30; i++) {
      let an = i * Math.PI * 0.2 + s * Math.PI,
        r = 22 - i * 0.7;
      if (i === 0) cx.moveTo(Math.cos(an) * r, Math.sin(an) * r);
      else cx.lineTo(Math.cos(an) * r, Math.sin(an) * r);
    }
    cx.strokeStyle = "rgba(255,100,0,.8)";
    cx.lineWidth = 2;
    cx.stroke();
  }
  cx.strokeStyle = "#f60";
  cx.lineWidth = 3;
  cx.beginPath();
  cx.arc(0, 0, 16, 0, Math.PI * 2);
  cx.stroke();
  cx.fillStyle = "#200";
  cx.beginPath();
  cx.arc(0, 0, 8, 0, Math.PI * 2);
  cx.fill();
  cx.restore();
}

function uU() {
  scE.textContent = S;
  if (MODE === "voice") {
    lvE.textContent = "Pillars: " + S;
  } else {
    lvE.textContent = "♥".repeat(Math.max(0, L));
  }
}
function pS(f, d) {
  if (!A || isMuted) return;
  let o = A.createOscillator(),
    g = A.createGain();
  o.connect(g);
  g.connect(A.destination);
  o.frequency.value = f;
  g.gain.setValueAtTime(0.3, A.currentTime);
  g.gain.exponentialRampToValueAtTime(0.01, A.currentTime + d);
  o.start(A.currentTime);
  o.stop(A.currentTime + d);
}
function ldP() {
  try {
    let d = localStorage.getItem("jx");
    if (d) {
      let p = d.split(",");
      gC = parseInt(p[0]) || 0;
      sC = parseInt(p[1]) || 0;
      vC = parseInt(p[2]) || 0;
    }
  } catch (e) {}
}
function svP() {
  try {
    localStorage.setItem("jx", gC + "," + sC + "," + vC);
  } catch (e) {}
}
function isU(m) {
  if (m === "gyro") return true;
  if (m === "shield") return gC >= 250;
  if (m === "voice") return sC >= 150;
  return false;
}
function aC(m, n = 1) {
  let wasU = { shield: isU("shield"), voice: isU("voice") };
  if (m === "gyro") gC += n;
  else if (m === "shield") sC += n;
  else if (m === "voice") vC += n;
  svP();
  if (!wasU.shield && isU("shield")) unlk("shield");
  if (!wasU.voice && isU("voice")) unlk("voice");
}
function unlk(m) {
  newU = m;
  fT(W / 2, H / 2 - 100, "Congratulations!", "#0ff");
  fT(W / 2, H / 2 - 60, "New Game Unlocked!", "#0f0");
  let nm = m === "shield" ? "Shield Arena" : "Voice Jetpack";
  fT(W / 2, H / 2 - 20, nm, "#ff0");
  hit(12, "rgba(100,255,100,0.7)", 3);
  pS(660, 0.2);
  setTimeout(() => pS(880, 0.2), 120);
  setTimeout(() => pS(1100, 0.2), 240);
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      let x = W / 2 + (Math.random() - 0.5) * W * 0.6,
        y = H / 2 + (Math.random() - 0.5) * H * 0.4,
        c = ["#ff0", "#0f0", "#0ff", "#f0f"][Math.floor(Math.random() * 4)];
      bst(x, y, c);
    }, i * 40);
  }
  updSel();
}
function updSel() {
  bsaB.disabled = !isU("shield");
  bsaB.style.opacity = isU("shield") ? "1" : "0.4";
  bsaB.style.animation = newU === "shield" ? "pulse 1.5s infinite" : "";
  bsaB.style.boxShadow =
    newU === "shield" ? "0 0 20px rgba(100,255,100,0.8)" : "";
  bvcB.disabled = !isU("voice");
  bvcB.style.opacity = isU("voice") ? "1" : "0.4";
  bvcB.style.animation = newU === "voice" ? "pulse 1.5s infinite" : "";
  bvcB.style.boxShadow = newU === "voice" ? "0 0 20px rgba(100,255,100,0.8)" : "";
  let spd = document.getElementById("spd");
  if (spd) spd.style.display = isU("shield") ? "none" : "block";
  let sp = document.getElementById("sp");
  if (sp) sp.textContent = gC + "/250";
  let spb = document.getElementById("spb");
  if (spb) spb.style.width = Math.min(100, (gC / 250) * 100) + "%";
  let vpd = document.getElementById("vpd");
  if (vpd) vpd.style.display = isU("voice") ? "none" : "block";
  let vp = document.getElementById("vp");
  if (vp) vp.textContent = sC + "/150";
  let vpb = document.getElementById("vpb");
  if (vpb) vpb.style.width = Math.min(100, (sC / 150) * 100) + "%";
}

let bgM = null,
  bgG = null,
  musicType = "",
  isMuted = false;

muteBtn.onclick = () => {
  isMuted = !isMuted;
  muteBtn.textContent = isMuted ? "🔇" : "🔊";
  if (isMuted) {
    stopBgMusic();
  } else if (G === "setup" || G === "play") {
    startMusic();
  }
};

function startMusic() {
  if (bgM || !A || isMuted) return;
  let notes = [220, 247, 277, 330, 370, 277, 247];
  let idx = 0;
  bgG = A.createGain();
  bgG.gain.value = 0;
  bgG.connect(A.destination);
  bgG.gain.linearRampToValueAtTime(0.08, A.currentTime + 0.5);
  function playNote() {
    if (!bgM) return;
    let o = A.createOscillator();
    o.type = "sine";
    o.frequency.value = notes[idx];
    o.connect(bgG);
    o.start(A.currentTime);
    o.stop(A.currentTime + 0.35);
    idx = (idx + 1) % notes.length;
    setTimeout(playNote, 500);
  }
  bgM = true;
  playNote();
}
function playGameOverMusic() {
  stopBgMusic();
  if (!A || isMuted) return;
  let notes = [330, 294, 262, 220, 196, 175];
  let idx = 0;
  let g = A.createGain();
  g.gain.value = 0.12;
  g.connect(A.destination);
  function playNote() {
    if (idx >= notes.length) {
      g.gain.linearRampToValueAtTime(0, A.currentTime + 0.8);
      return;
    }
    let o = A.createOscillator();
    o.type = "triangle";
    o.frequency.value = notes[idx];
    o.connect(g);
    o.start(A.currentTime);
    o.stop(A.currentTime + 0.5);
    idx++;
    setTimeout(playNote, 350);
  }
  playNote();
}
function stopBgMusic() {
  bgM = null;
  musicType = "";
  if (bgG) {
    bgG.gain.linearRampToValueAtTime(0, A.currentTime + 0.3);
    setTimeout(() => {
      if (bgG) bgG.disconnect();
      bgG = null;
    }, 350);
  }
}

rB.onclick = () => {
  go.style.display = "none";
  startMusic();
  MODE === "gyro" ? iG() : MODE === "voice" ? iV() : iS();
};
cgB.onclick = () => {
  go.style.display = "none";
  c.style.display = "none";
  h.style.display = "none";
  if (MODE === "voice") stopMic();
  if (MODE === "shield") curShield = null;
  sel.style.display = "flex";
  updSel();
  G = "setup";
  startMusic();
};
csB.onclick = () => {
  go.style.display = "none";
  c.style.display = "none";
  h.style.display = "none";
  if (MODE === "voice") stopMic();
  if (MODE === "shield") curShield = null;
  s.style.display = "block";
  G = "setup";
  startMusic();
};
bkB.onclick = () => {
  sel.style.display = "none";
  s.style.display = "block";
};

let tX = 0,
  tY = 0;
c.addEventListener("touchstart", (e) => {
  tX = e.touches[0].clientX;
  tY = e.touches[0].clientY;
});
c.addEventListener("touchmove", (e) => {
  if (G !== "play" || MODE !== "gyro") return;
  e.preventDefault();
  let dx = e.touches[0].clientX - tX,
    dy = e.touches[0].clientY - tY,
    ts = Math.min(0.025 + T * 0.0006, 0.06);
  gx = dx * ts;
  gy = dy * ts;
});
c.addEventListener("touchend", () => {
  if (MODE === "gyro") {
    gx *= 0.5;
    gy *= 0.5;
  }
});

c.addEventListener("pointerdown", (e) => {
  if (MODE !== "shield" || G !== "play") return;
  let rect = c.getBoundingClientRect();
  curShield = {
    x1: e.clientX - rect.left,
    y1: e.clientY - rect.top,
    x2: e.clientX - rect.left,
    y2: e.clientY - rect.top,
  };
});

c.addEventListener("pointermove", (e) => {
  if (MODE !== "shield" || !curShield) return;
  e.preventDefault();
  let rect = c.getBoundingClientRect();
  let x = e.clientX - rect.left,
    y = e.clientY - rect.top;
  let dx = x - curShield.x1,
    dy = y - curShield.y1,
    len = Math.sqrt(dx * dx + dy * dy);
  if (len > 120) {
    curShield.x2 = curShield.x1 + (dx / len) * 120;
    curShield.y2 = curShield.y1 + (dy / len) * 120;
  } else {
    curShield.x2 = x;
    curShield.y2 = y;
  }
});

c.addEventListener("pointerup", () => {
  if (MODE !== "shield" || !curShield) return;
  let dx = curShield.x2 - curShield.x1,
    dy = curShield.y2 - curShield.y1,
    len = Math.sqrt(dx * dx + dy * dy);
  if (len > 15 && shields.length < maxShields) {
    let nx = dx / len,
      ny = dy / len;
    shields.push({
      x1: curShield.x1,
      y1: curShield.y1,
      x2: curShield.x2,
      y2: curShield.y2,
      nx,
      ny,
      len,
      w: 8,
      born: Date.now(),
      ttl: 800 + Math.random() * 400,
    });
    pS(700, 0.05);
  }
  curShield = null;
});

function iMic(stream) {
  mic = stream;
  if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
  micS = A.createMediaStreamSource(stream);
  micA = A.createAnalyser();
  micA.fftSize = 256;
  micS.connect(micA);
  micN = new Uint8Array(micA.frequencyBinCount);
  calT = Date.now() + 800;
  base = 0;
}

function stopMic() {
  if (mic) {
    mic.getTracks().forEach((t) => t.stop());
    mic = null;
  }
  if (micS) {
    micS.disconnect();
    micS = null;
  }
  if (micA) micA = null;
}

function iV() {
  if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
  if (A.state === "suspended") A.resume();
  S = 0;
  G = "play";
  vObs = [];
  PT = [];
  TX = [];
  T = 0;
  py = H * 0.35;
  vY = 0;
  scX = 0;
  sT = 1.5;
  vol = 0;
  sh = 0;
  frz = 0;
  fxA = 0;
  nbT = 0;
  nbX = W * 0.2;
  nbY = H * 0.3;
  gS();
  htE.textContent = "Make noise to fly!";
  htE.style.display = "block";
  setTimeout(() => (htE.style.display = "none"), 1500);
  lvE.textContent = "Pillars: 0";
  mbB.style.display = "block";
  loopId++;
  let myId = loopId;
  function run() {
    if (myId !== loopId) return;
    now = Date.now();
    if (frz > 0) {
      frz--;
      drV();
    } else if (G === "play") vL();
    else if (G === "dying") {
      if (Date.now() - dS > 800) {
        G = "gameover";
        aC("voice", S);
        fsE.textContent = N + " - " + S + " pillars";
        go.style.display = "flex";
      } else drV();
    }
    requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
}

function vL() {
  let dt = 0.016;
  T += dt;

  // Nebula animation
  nbT += dt * 0.5;
  nbX = W * 0.2 + Math.sin(nbT) * 0.08 * W;
  nbY = H * 0.3 + Math.cos(nbT * 0.7) * 0.06 * H;

  // Scroll speed
  let speed = 150 + T * 6;
  scX += speed * dt;

  // Mic volume - calibrated for noisy environments
  if (micA) {
    micA.getByteTimeDomainData(micN);
    let sum = 0;
    for (let i = 0; i < micN.length; i++) sum += Math.abs(micN[i] - 128);
    let raw = sum / micN.length / 128;
    if (now < calT) base = Math.max(base, raw * 0.24);
    let eff = Math.max(0, (raw - base) * 4.2);
    vol = vol * 0.55 + eff * 0.45;
  }

  // Physics - balanced thrust for auditorium setting
  let gravity = 650;
  let thrust = vol * 6200;
  vY += (gravity - thrust) * dt;
  if (vol > 0.08) vY *= 0.94;
  vY = Math.max(-550, Math.min(550, vY));
  py += vY * dt;

  // Spawn obstacles - Flappy Bird style spacing
  let gap = 180;
  sT += dt;
  let spR = Math.max(1.3, 2.0 - T * 0.025);
  if (sT > spR) {
    sT = 0;
    let gapY = 140 + Math.random() * (H - 320);
    vObs.push({ x: scX + W + 100, top: gapY - gap / 2, bot: gapY + gap / 2 });
  }

  px = 120;

  // Update & collision
  for (let i = vObs.length - 1; i >= 0; i--) {
    let ob = vObs[i];
    let screenX = ob.x - scX;

    if (screenX < -100) {
      vObs.splice(i, 1);
    } else if (screenX < px + P && screenX + 50 > px - P) {
      // Player hits pipe
      if (py - P < ob.top || py + P > ob.bot) {
        hit(12, "rgba(255,60,60,1)", 4);
        sD("crash");
        return;
      } else if (!ob.p && screenX + 25 < px) {
        ob.p = 1;
        S += 1;
        pS(700, 0.08);
      }
    }
  }

  for (let i = PT.length - 1; i >= 0; i--) {
    let p = PT[i];
    p.x += p.vx;
    p.y += p.vy;
    p.a -= 0.02;
    if (p.a <= 0) PT.splice(i, 1);
  }

  // Bounds
  if (py < P) {
    py = P;
    vY = Math.max(vY, 0);
  }
  if (py > H - P - 10) {
    hit(15, "rgba(255,60,60,1)", 5);
    sD("crash");
    return;
  }

  uU();
  drV();
}

function drV() {
  let ox = 0,
    oy = 0;
  if (sh > 0) {
    ox = (Math.random() - 0.5) * sh;
    oy = (Math.random() - 0.5) * sh;
    sh *= 0.85;
    if (Date.now() - shT > 160) sh = 0;
  }

  cx.save();
  cx.translate(ox, oy);
  cx.fillStyle = "#000";
  cx.fillRect(0, 0, W, H);

  // Procedural nebula clouds
  let g1 = cx.createRadialGradient(nbX, nbY, 0, nbX, nbY, W * 0.4);
  g1.addColorStop(0, "rgba(100,50,150,.08)");
  g1.addColorStop(1, "rgba(100,50,150,0)");
  cx.fillStyle = g1;
  cx.fillRect(0, 0, W, H);

  let nbX2 = W * 0.8 + Math.cos(nbT * 0.8) * 0.1 * W,
    nbY2 = H * 0.7 + Math.sin(nbT * 0.6) * 0.08 * H;
  let g2 = cx.createRadialGradient(nbX2, nbY2, 0, nbX2, nbY2, W * 0.35);
  g2.addColorStop(0, "rgba(50,80,180,.06)");
  g2.addColorStop(1, "rgba(50,80,180,0)");
  cx.fillStyle = g2;
  cx.fillRect(0, 0, W, H);

  // 3D star tunnel
  let speed = Math.abs(vY) * 0.5 + 2;
  ST.forEach((st) => {
    st.z -= speed;
    if (st.z < 1) {
      st.z += 1000;
      st.x = (Math.random() - 0.5) * W * 2;
      st.y = (Math.random() - 0.5) * H * 2;
    }

    let scale = 400 / st.z;
    let sx = W / 2 + st.x * scale;
    let sy = H / 2 + st.y * scale;
    let size = st.r * scale;

    if (sx > -50 && sx < W + 50 && sy > -50 && sy < H + 50 && size > 0.2) {
      let alpha = st.a * Math.min(1, scale);
      cx.fillStyle = "rgba(255,255,255," + alpha + ")";
      cx.beginPath();
      cx.arc(sx, sy, size, 0, Math.PI * 2);
      cx.fill();

      // Warp trail
      if (speed > 5 && size > 1) {
        cx.strokeStyle = "rgba(255,255,255," + alpha * 0.3 + ")";
        cx.lineWidth = size * 0.5;
        cx.beginPath();
        cx.moveTo(sx, sy);
        cx.lineTo(sx + st.x * scale * 0.95, sy + st.y * scale * 0.95);
        cx.stroke();
      }
    }
  });

  // Obstacles
  vObs.forEach((ob) => {
    let x = ob.x - scX;
    cx.fillStyle = "#444";
    cx.fillRect(x, 0, 50, ob.top);
    cx.fillRect(x, ob.bot, 50, H - ob.bot);
    cx.strokeStyle = "#666";
    cx.lineWidth = 3;
    cx.strokeRect(x, 0, 50, ob.top);
    cx.strokeRect(x, ob.bot, 50, H - ob.bot);
  });

  PT.forEach((p) => {
    cx.fillStyle = p.c.replace(")", "," + p.a + ")").replace("rgb", "rgba");
    cx.beginPath();
    cx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    cx.fill();
  });

  // Player
  if (G === "play") {
    cx.save();
    cx.translate(px, py);
    cx.rotate(vY * 0.002);
    cx.font = "42px sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(E, 0, 0);
    cx.restore();
  }

  // Mic meter
  mfB.style.width = Math.min(vol * 100, 100) + "%";

  cx.restore();

  if (fxA > 0) {
    cx.fillStyle = fxC.replace("1)", fxA + ")");
    cx.fillRect(0, 0, W, H);
    fxA *= 0.75;
    if (fxA < 0.02) fxA = 0;
  }
}

function iS() {
  if (!A) A = new (window.AudioContext || window.webkitAudioContext)();
  if (A.state === "suspended") A.resume();
  S = 0;
  L = 3;
  G = "play";
  shields = [];
  enemies = [];
  sCoins = [];
  PT = [];
  TX = [];
  T = 0;
  sT = 0;
  coinSpawnT = 0;
  combo = 0;
  comboT = 0;
  sh = 0;
  frz = 0;
  fxA = 0;
  nbT = 0;
  nbX = W * 0.2;
  nbY = H * 0.3;
  curShield = null;
  gS();
  htE.textContent = "DRAW TO BLOCK";
  htE.style.display = "block";
  setTimeout(() => (htE.style.display = "none"), 2000);
  uU();
  loopId++;
  let myId = loopId;
  function run() {
    if (myId !== loopId) return;
    now = Date.now();
    if (frz > 0) {
      frz--;
      drSA();
    } else if (G === "play") sL();
    else if (G === "dying") {
      if (Date.now() - dS > 1000) {
        G = "gameover";
        aC("shield", S);
        fsE.textContent = N + " - " + S;
        go.style.display = "flex";
      } else drSA();
    }
    requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
}

function sL() {
  let dt = 0.016;
  T += dt;

  // Nebula animation
  nbT += dt * 0.5;
  nbX = W * 0.2 + Math.sin(nbT) * 0.08 * W;
  nbY = H * 0.3 + Math.cos(nbT * 0.7) * 0.06 * H;

  // Combo timeout
  if (combo > 0 && now > comboT) combo = 0;

  // Remove expired shields
  for (let i = shields.length - 1; i >= 0; i--) {
    if (now - shields[i].born > shields[i].ttl) shields.splice(i, 1);
  }

  // Spawn enemies from edges - VERY FAST!
  sT += dt;
  let spR = Math.max(0.25, 0.65 - T * 0.025);
  if (sT > spR) {
    sT = 0;
    let side = Math.floor(Math.random() * 4),
      ex,
      ey,
      speed = 150 + T * 6;
    if (side === 0) {
      ex = -30;
      ey = Math.random() * H;
    } else if (side === 1) {
      ex = W + 30;
      ey = Math.random() * H;
    } else if (side === 2) {
      ex = Math.random() * W;
      ey = -30;
    } else {
      ex = Math.random() * W;
      ey = H + 30;
    }
    let dx = W / 2 - ex,
      dy = H / 2 - ey,
      dist = Math.sqrt(dx * dx + dy * dy);
    enemies.push({
      x: ex,
      y: ey,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed,
      r: 12,
    });
  }

  // Spawn coins from edges - FREQUENT spawning!
  coinSpawnT += dt;
  let coinSpR = Math.max(0.4, 0.8 - T * 0.02);
  if (coinSpawnT > coinSpR) {
    coinSpawnT = 0;
    let side = Math.floor(Math.random() * 4),
      cx,
      cy,
      coinSpeed = 130 + T * 5;
    if (side === 0) {
      cx = -30;
      cy = Math.random() * H;
    } else if (side === 1) {
      cx = W + 30;
      cy = Math.random() * H;
    } else if (side === 2) {
      cx = Math.random() * W;
      cy = -30;
    } else {
      cx = Math.random() * W;
      cy = H + 30;
    }
    let dx = W / 2 - cx,
      dy = H / 2 - cy,
      dist = Math.sqrt(dx * dx + dy * dy);
    sCoins.push({
      x: cx,
      y: cy,
      vx: (dx / dist) * coinSpeed,
      vy: (dy / dist) * coinSpeed,
      r: 12,
    });
  }

  // Update enemies
  for (let i = enemies.length - 1; i >= 0; i--) {
    let e = enemies[i];
    e.x += e.vx * dt;
    e.y += e.vy * dt;

    // Check collision with shields
    let blocked = false;
    for (let j = 0; j < shields.length; j++) {
      let sh = shields[j];
      let vx = e.x - sh.x1,
        vy = e.y - sh.y1,
        proj = vx * sh.nx + vy * sh.ny;
      proj = Math.max(0, Math.min(sh.len, proj));
      let closestX = sh.x1 + sh.nx * proj,
        closestY = sh.y1 + sh.ny * proj,
        dist = Math.sqrt((e.x - closestX) ** 2 + (e.y - closestY) ** 2);
      if (dist < e.r + sh.w) {
        blocked = true;
        S += 5;
        pS(650, 0.08);
        hit(3, "rgba(100,200,255,1)", 1);
        bst(closestX, closestY, "#4af");
        enemies.splice(i, 1);
        break;
      }
    }

    if (!blocked) {
      // Check collision with rocket
      let dx = e.x - W / 2,
        dy = e.y - H / 2,
        dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < e.r + P) {
        L--;
        combo = 0;
        pS(200, 0.2);
        hit(10, "rgba(255,60,60,1)", 3);
        bst(e.x, e.y, "#f44");
        enemies.splice(i, 1);
        if (L <= 0) sD("enemy");
        uU();
      } else if (e.x < -50 || e.x > W + 50 || e.y < -50 || e.y > H + 50) {
        enemies.splice(i, 1);
      }
    }
  }

  // Update coins - they fly toward rocket!
  for (let i = sCoins.length - 1; i >= 0; i--) {
    let c = sCoins[i];
    c.x += c.vx * dt;
    c.y += c.vy * dt;

    // Check collision with shields
    let blocked = false;
    for (let j = 0; j < shields.length; j++) {
      let sh = shields[j];
      let vx = c.x - sh.x1,
        vy = c.y - sh.y1,
        proj = vx * sh.nx + vy * sh.ny;
      proj = Math.max(0, Math.min(sh.len, proj));
      let closestX = sh.x1 + sh.nx * proj,
        closestY = sh.y1 + sh.ny * proj,
        dist = Math.sqrt((c.x - closestX) ** 2 + (c.y - closestY) ** 2);
      if (dist < c.r + sh.w) {
        blocked = true;
        pS(750, 0.06);
        bst(closestX, closestY, "#fd0");
        sCoins.splice(i, 1);
        break;
      }
    }

    if (!blocked) {
      // Check if coin hits rocket (collect it!)
      let dx = c.x - W / 2,
        dy = c.y - H / 2,
        dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < c.r + P) {
        combo++;
        comboT = now + 2000;
        let pts = 15 + combo * 2;
        S += pts;
        fT(c.x, c.y, "+" + pts, "#ff0");
        if (combo > 1) fT(W / 2, H / 2 - 50, "x" + combo, "#0f0");
        pS(800 + combo * 30, 0.1);
        hit(3, "rgba(255,255,255,0.4)", 0);
        bst(c.x, c.y, "#fd0");
        sCoins.splice(i, 1);
        uU();
      } else if (c.x < -50 || c.x > W + 50 || c.y < -50 || c.y > H + 50) {
        sCoins.splice(i, 1);
      }
    }
  }

  for (let i = PT.length - 1; i >= 0; i--) {
    let p = PT[i];
    p.x += p.vx;
    p.y += p.vy;
    p.a -= 0.02;
    if (p.a <= 0) PT.splice(i, 1);
  }

  uU();
  drSA();
}

function drSA() {
  let ox = 0,
    oy = 0;
  if (sh > 0) {
    ox = (Math.random() - 0.5) * sh;
    oy = (Math.random() - 0.5) * sh;
    sh *= 0.85;
    if (Date.now() - shT > 160) sh = 0;
  }

  cx.save();
  cx.translate(ox, oy);
  cx.fillStyle = "#000";
  cx.fillRect(0, 0, W, H);

  // Procedural nebula clouds
  let g1 = cx.createRadialGradient(nbX, nbY, 0, nbX, nbY, W * 0.4);
  g1.addColorStop(0, "rgba(100,50,150,.08)");
  g1.addColorStop(1, "rgba(100,50,150,0)");
  cx.fillStyle = g1;
  cx.fillRect(0, 0, W, H);

  let nbX2 = W * 0.8 + Math.cos(nbT * 0.8) * 0.1 * W,
    nbY2 = H * 0.7 + Math.sin(nbT * 0.6) * 0.08 * H;
  let g2 = cx.createRadialGradient(nbX2, nbY2, 0, nbX2, nbY2, W * 0.35);
  g2.addColorStop(0, "rgba(50,80,180,.06)");
  g2.addColorStop(1, "rgba(50,80,180,0)");
  cx.fillStyle = g2;
  cx.fillRect(0, 0, W, H);

  // 3D star tunnel
  let speed = 3;
  ST.forEach((st) => {
    st.z -= speed;
    if (st.z < 1) {
      st.z += 1000;
      st.x = (Math.random() - 0.5) * W * 2;
      st.y = (Math.random() - 0.5) * H * 2;
    }

    let scale = 400 / st.z;
    let sx = W / 2 + st.x * scale;
    let sy = H / 2 + st.y * scale;
    let size = st.r * scale;

    if (sx > -50 && sx < W + 50 && sy > -50 && sy < H + 50 && size > 0.2) {
      let alpha = st.a * Math.min(1, scale);
      cx.fillStyle = "rgba(255,255,255," + alpha + ")";
      cx.beginPath();
      cx.arc(sx, sy, size, 0, Math.PI * 2);
      cx.fill();
    }
  });

  // Shields
  shields.forEach((sh) => {
    let ag = now - sh.born,
      fadeStart = sh.ttl * 0.6,
      al = ag > fadeStart ? 1 - (ag - fadeStart) / (sh.ttl * 0.4) : 1;
    cx.globalAlpha = al;
    cx.strokeStyle = "#4af";
    cx.lineWidth = sh.w;
    cx.lineCap = "round";
    cx.shadowBlur = 10;
    cx.shadowColor = "#4af";
    cx.beginPath();
    cx.moveTo(sh.x1, sh.y1);
    cx.lineTo(sh.x2, sh.y2);
    cx.stroke();
    cx.shadowBlur = 0;
    cx.globalAlpha = 1;
  });

  // Current drawing shield
  if (curShield) {
    cx.globalAlpha = 0.6;
    cx.strokeStyle = "#8cf";
    cx.lineWidth = 8;
    cx.lineCap = "round";
    cx.shadowBlur = 12;
    cx.shadowColor = "#8cf";
    cx.beginPath();
    cx.moveTo(curShield.x1, curShield.y1);
    cx.lineTo(curShield.x2, curShield.y2);
    cx.stroke();
    cx.shadowBlur = 0;
    cx.globalAlpha = 1;
  }

  // Enemies
  enemies.forEach((e) => {
    cx.fillStyle = "#f44";
    cx.beginPath();
    cx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    cx.fill();
    cx.strokeStyle = "#f88";
    cx.lineWidth = 2;
    cx.stroke();
  });

  // Coins
  sCoins.forEach((c) => {
    dC(c.x, c.y);
  });

  PT.forEach((p) => {
    cx.fillStyle = p.c.replace(")", "," + p.a + ")").replace("rgb", "rgba");
    cx.beginPath();
    cx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    cx.fill();
  });

  // Rocket at center
  if (G === "play") {
    cx.font = "42px sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(E, W / 2, H / 2);
  }

  cx.restore();

  if (fxA > 0) {
    cx.fillStyle = fxC.replace("1)", fxA + ")");
    cx.fillRect(0, 0, W, H);
    fxA *= 0.75;
    if (fxA < 0.02) fxA = 0;
  }
}
