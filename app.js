/* Happy New Year — countdown that opens a letter at midnight.
   All words, photos and the song live in content.json. */

(function () {
  "use strict";

  var DEFAULTS = {
    meta: {
      recipient: "دودو",
      newYear: "2027-01-01T00:00:00+02:00",
      siteTitle: "Happy New Year"
    },
    gate: {
      title: "قبل ما تدخلي",
      sub: "اكتبي الباسورد",
      button: "افتحي",
      password: "",
      wrong: "مش ده 🤍 جرّبي تاني"
    },
    questions: {
      list: [
        { text: "مبسوطة على الوقت اللي عدّى واحنا مع بعض؟" },
        { text: "لو العمر اتعاد تاني، هتقبلي إني أكون الشخص اللي في حياتك؟" }
      ],
      yes: "آه",
      no: "لا",
      retry: "مش هينفع كده 😅 جرّبي تاني",
      refused: "طب مفيش هدية"
    },
    allowRetry: false,
    tree: {
      line1: "سنة جديدة",
      line2: "ونورك معايا",
      hint: "دوسي على الشجرة تنوّر",
      continue: "كمّلي"
    },
    memories: [],
    memoryNote: "صورتك هنا",
    countdown: {
      label: "باقي على السنة الجديدة",
      note: "الساعة ١٢ بالليل الرسالة هتفتح لوحدها",
      units: { days: "يوم", hours: "ساعة", minutes: "دقيقة", seconds: "ثانية" }
    },
    reveal: {
      script: "Happy New Year",
      title: "[العنوان — اكتبه انت]",
      body: "[هنا تكتب رسالة راس السنة بكلامك انت]",
      after: ""
    },
    photos: [],
    photoNote: "صورتك هنا",
    song: { title: "", artist: "", youtubeId: "", src: "" }
  };

  var el = {
    tree: document.getElementById("tree"),
    gate: document.getElementById("gate"),
    gateScript1: document.getElementById("gate-script1"),
    gateScript2: document.getElementById("gate-script2"),
    gateDots: document.getElementById("gate-dots"),
    gateBtn: document.getElementById("gate-btn"),
    gateHint: document.getElementById("gate-hint"),
    gateWrong: document.getElementById("gate-wrong"),
    keypad: document.getElementById("keypad"),
    ask: document.getElementById("ask"),
    askTitle: document.getElementById("ask-title"),
    askList: document.getElementById("ask-list"),
    askNext: document.getElementById("ask-next"),
    askNote: document.getElementById("ask-note"),
    refused: document.getElementById("refused"),
    refusedText: document.getElementById("refused-text"),
    treeLine1: document.getElementById("tree-line1"),
    treeLine2: document.getElementById("tree-line2"),
    treeHint: document.getElementById("tree-hint"),
    treeStage: document.getElementById("tree-stage"),
    treeSvg: document.getElementById("tree-svg"),
    memories: document.getElementById("memories"),
    toCountdown: document.getElementById("to-countdown"),
    memView: document.getElementById("mem-view"),
    memBigImg: document.getElementById("mem-big-img"),
    memBigCap: document.getElementById("mem-big-cap"),
    countdown: document.getElementById("countdown"),
    cdLabel: document.getElementById("cd-label"),
    cdNote: document.getElementById("cd-note"),
    cdGrid: document.getElementById("cd-grid"),
    d: document.getElementById("cd-d"),
    h: document.getElementById("cd-h"),
    m: document.getElementById("cd-m"),
    s: document.getElementById("cd-s"),
    reveal: document.getElementById("reveal"),
    revealScript: document.getElementById("reveal-script"),
    draft: document.getElementById("draft"),
    title: document.getElementById("letter-title"),
    body: document.getElementById("letter-body"),
    after: document.getElementById("letter-after"),
    photos: document.getElementById("photos"),
    music: document.getElementById("music"),
    musicText: document.getElementById("music-text"),
    yt: document.getElementById("yt"),
    scene: document.getElementById("scene"),
    who: document.getElementById("who")
  };

  var cfg = DEFAULTS;
  var endAt = 0;
  var timer = null;
  var revealed = false;
  var started = false;
  var preview = "";
  var audio = null;
  var ytPlayer = null;
  var ytReady = false;
  var musicWanted = false;

  function deepMerge(base, extra) {
    var out = {};
    var key;
    for (key in base) if (Object.prototype.hasOwnProperty.call(base, key)) out[key] = base[key];
    for (key in extra) {
      if (!Object.prototype.hasOwnProperty.call(extra, key)) continue;
      var a = out[key];
      var b = extra[key];
      if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
        out[key] = deepMerge(a, b);
      } else if (b !== null && b !== undefined) {
        out[key] = b;
      }
    }
    return out;
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function isPlaceholder(text) {
    return /\[[^\]]+\]/.test(String(text || ""));
  }

  function toParagraphs(text) {
    return String(text || "")
      .split(/\n{1,}/)
      .map(function (line) { return line.trim(); })
      .filter(function (line) { return line.length > 0; });
  }

  /* ---------------- build ---------------- */

  function applyContent() {
    document.title = cfg.meta.siteTitle || "Happy New Year";

    el.treeLine1.textContent = cfg.tree.line1 || "";
    el.treeLine2.textContent = cfg.tree.line2 || "";
    el.treeHint.textContent = cfg.tree.hint || "";
    el.toCountdown.textContent = cfg.tree.continue || "كمّلي";

    el.gateScript1.textContent = cfg.gate.script1 || "";
    el.gateScript2.textContent = cfg.gate.script2 || "";
    el.gateBtn.textContent = cfg.gate.open || "Open";
    el.gateHint.textContent = cfg.gate.hint || "";
    el.gateHint.hidden = !cfg.gate.hint;
    el.askTitle.textContent = cfg.questions.title || "";
    el.askNext.textContent = cfg.questions.next || "يلا بينا";
    el.refusedText.textContent = cfg.questions.refused || "";

    el.cdLabel.textContent = cfg.countdown.label || "";
    el.cdNote.textContent = cfg.countdown.note || "";
    document.getElementById("u-d").textContent = cfg.countdown.units.days;
    document.getElementById("u-h").textContent = cfg.countdown.units.hours;
    document.getElementById("u-m").textContent = cfg.countdown.units.minutes;
    document.getElementById("u-s").textContent = cfg.countdown.units.seconds;

    el.revealScript.textContent = cfg.reveal.script || "";
    el.title.textContent = cfg.reveal.title || "";

    el.body.innerHTML = "";
    toParagraphs(cfg.reveal.body).forEach(function (line) {
      var p = document.createElement("p");
      p.textContent = line;
      el.body.appendChild(p);
    });

    el.after.textContent = cfg.reveal.after || "";

    var drafty = isPlaceholder(cfg.reveal.body) || isPlaceholder(cfg.reveal.title);
    el.draft.hidden = !drafty || preview === "";

    buildTree();
    renderMemories();
    renderPhotos();
    renderWho();
    renderClosing();
    setupMusic();
  }

  function renderClosing() {
    var closing = cfg.closing || {};
    var box = document.getElementById("closing");
    if (!box) return;
    if (!closing.src || !String(closing.src).trim()) {
      box.hidden = true;
      return;
    }
    document.getElementById("closing-img").src = closing.src;
    document.getElementById("closing-cap").textContent = closing.caption || "";
    box.hidden = false;
  }

  function renderWho() {
    var avatar = cfg.avatar || {};
    var note = document.getElementById("who-note");
    el.who.innerHTML = "";

    if (avatar.src && String(avatar.src).trim()) {
      var img = document.createElement("img");
      img.src = avatar.src;
      img.alt = avatar.alt || "";
      img.decoding = "async";
      el.who.appendChild(img);
      if (note) note.hidden = true;
      return;
    }

    var wrap = document.createElement("div");
    wrap.style.cssText = "width:100%;height:100%";
    wrap.innerHTML =
      '<svg viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M50 90c21 0 33 16 33 40v30H17v-30c0-24 12-40 33-40Z" fill="#4a2a1c"/>' +
      '<ellipse cx="50" cy="36" rx="27" ry="31" fill="#33190f"/>' +
      '<rect x="43" y="74" width="14" height="20" rx="7" fill="#43261a"/>' +
      '<ellipse cx="50" cy="50" rx="18" ry="21" fill="#43261a"/>' +
      '<path d="M32 46c0-14 8-22 18-22s18 8 18 22c0 4-1 8-2 11 2-14-4-20-16-20s-18 6-16 20c-1-3-2-7-2-11Z" fill="#33190f"/>' +
      '<path d="M30 48c-2 16 0 26 4 34 2-12 2-22 1-32-1-2-3-3-5-2Z" fill="#33190f"/>' +
      '<path d="M70 48c2 16 0 26-4 34-2-12-2-22-1-32 1-2 3-3 5-2Z" fill="#33190f"/>' +
      '</svg>';
    el.who.appendChild(wrap);
    if (note) {
      note.textContent = cfg.avatarNote || "صورتها هنا";
      note.hidden = false;
    }
  }

  function renderPhotos() {
    var list = (cfg.photos || []).filter(function (p) { return p && p.src; });
    el.photos.innerHTML = "";

    if (!list.length) {
      for (var i = 0; i < 3; i++) {
        var fig = document.createElement("figure");
        fig.className = "ph ph-empty";
        var art = document.createElement("div");
        art.className = "ph-art";
        var star = document.createElement("span");
        star.textContent = "\u2726";
        art.appendChild(star);
        var cap = document.createElement("figcaption");
        cap.textContent = cfg.photoNote || "";
        fig.appendChild(art);
        fig.appendChild(cap);
        el.photos.appendChild(fig);
      }
      return;
    }

    list.forEach(function (photo) {
      var fig = document.createElement("figure");
      fig.className = "ph";
      var img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || "";
      img.loading = "lazy";
      img.decoding = "async";
      fig.appendChild(img);
      if (photo.caption) {
        var cap = document.createElement("figcaption");
        cap.textContent = photo.caption;
        fig.appendChild(cap);
      }
      el.photos.appendChild(fig);
    });
  }

  /* ---------------- the tree ---------------- */

  var NS = "http://www.w3.org/2000/svg";

  function svgNode(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    }
    return n;
  }

  var TIERS = [
    { y: 44, w: 40, h: 92 },
    { y: 110, w: 70, h: 88 },
    { y: 172, w: 100, h: 84 },
    { y: 230, w: 128, h: 82 },
    { y: 284, w: 144, h: 74 }
  ];

  function buildTree() {
    var svg = el.treeSvg;
    if (!svg) return;
    svg.innerHTML = "";

    var defs = svgNode("defs", {});
    var leaf = svgNode("linearGradient", { id: "leafG", x1: "0", y1: "0", x2: "0.3", y2: "1" });
    leaf.appendChild(svgNode("stop", { offset: "0", "stop-color": "#2c5a3b" }));
    leaf.appendChild(svgNode("stop", { offset: "0.6", "stop-color": "#1b3f29" }));
    leaf.appendChild(svgNode("stop", { offset: "1", "stop-color": "#0f2a1c" }));
    defs.appendChild(leaf);

    var halo = svgNode("radialGradient", { id: "haloG" });
    halo.appendChild(svgNode("stop", { offset: "0", "stop-color": "#fff6d0", "stop-opacity": "0.95" }));
    halo.appendChild(svgNode("stop", { offset: "0.45", "stop-color": "#f7d78f", "stop-opacity": "0.5" }));
    halo.appendChild(svgNode("stop", { offset: "1", "stop-color": "#e0a94a", "stop-opacity": "0" }));
    defs.appendChild(halo);

    var red = svgNode("radialGradient", { id: "redG", cx: "0.35", cy: "0.3", r: "0.85" });
    red.appendChild(svgNode("stop", { offset: "0", "stop-color": "#d0463f" }));
    red.appendChild(svgNode("stop", { offset: "0.5", "stop-color": "#8d1723" }));
    red.appendChild(svgNode("stop", { offset: "1", "stop-color": "#4d0a13" }));
    defs.appendChild(red);

    var goldG = svgNode("radialGradient", { id: "goldG", cx: "0.35", cy: "0.3", r: "0.85" });
    goldG.appendChild(svgNode("stop", { offset: "0", "stop-color": "#fff0c6" }));
    goldG.appendChild(svgNode("stop", { offset: "0.5", "stop-color": "#dcb56c" }));
    goldG.appendChild(svgNode("stop", { offset: "1", "stop-color": "#9a7434" }));
    defs.appendChild(goldG);

    svg.appendChild(defs);

    svg.appendChild(svgNode("rect", { x: 137, y: 330, width: 26, height: 56, rx: 7, fill: "#3b2418" }));

    TIERS.forEach(function (t, idx) {
      var baseY = t.y + t.h;
      var spikes = 7 + idx * 2;
      var d = "M150 " + t.y + " L" + (150 + t.w) + " " + (baseY - 8);
      for (var i = spikes; i >= 0; i--) {
        var x = 150 - t.w + (2 * t.w) * (i / spikes);
        var y = (i % 2 === 0) ? baseY : baseY - t.h * 0.26;
        d += " L" + x.toFixed(1) + " " + y.toFixed(1);
      }
      d += " Z";
      svg.appendChild(svgNode("path", {
        d: d,
        fill: "url(#leafG)",
        stroke: "#0b2116",
        "stroke-width": "1.1",
        "stroke-linejoin": "round",
        opacity: idx % 2 ? "0.97" : "1"
      }));
    });

    /* little lights, in rows that follow each tier */
    TIERS.forEach(function (t, idx) {
      var n = 5 + idx * 3;
      for (var i = 0; i < n; i++) {
        var f = (i + 0.5) / n;
        var x = 150 - t.w * 0.82 + 2 * t.w * 0.82 * f;
        var y = t.y + t.h * (0.52 + 0.34 * Math.sin(f * Math.PI)) + (i % 2 ? 5 : -3);
        var delay = ((i * 0.37 + idx * 0.9) % 3.4).toFixed(2);
        var g = svgNode("g", { "class": "lamp" });
        var ring = svgNode("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 7.5, fill: "url(#haloG)", "class": "halo" });
        ring.setAttribute("style", "animation-delay:" + delay + "s");
        var dot = svgNode("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.3, "class": "bulb" });
        dot.setAttribute("style", "animation-delay:" + delay + "s");
        g.appendChild(ring);
        g.appendChild(dot);
        svg.appendChild(g);
      }
    });

    /* baubles and hearts */
    var orn = [
      [110, 300, 9, "red"], [190, 296, 9, "red"], [150, 340, 7, "gold"],
      [96, 252, 8, "gold"], [206, 246, 8, "red"], [126, 214, 6, "red"],
      [178, 210, 7, "gold"], [150, 176, 6, "red"], [118, 132, 5, "gold"],
      [184, 138, 5, "red"], [150, 96, 4, "gold"]
    ];
    orn.forEach(function (o) {
      svg.appendChild(svgNode("circle", {
        cx: o[0], cy: o[1], r: o[2],
        fill: o[3] === "red" ? "url(#redG)" : "url(#goldG)",
        stroke: "rgba(0,0,0,0.25)", "stroke-width": "0.6"
      }));
    });

    [[132, 288], [170, 270], [140, 200], [164, 160]].forEach(function (h) {
      var s = 1.15;
      var p = "M" + h[0] + " " + (h[1] + 4 * s) +
        "c0-4 5-5.4 5-1.4 0-4 5-2.6 5 1.4 0 4-5 6.6-5 8-0-1.4-5-4-5-8Z";
      svg.appendChild(svgNode("path", { d: p, fill: "url(#goldG)", opacity: "0.95" }));
    });

    /* star on top */
    svg.appendChild(svgNode("path", {
      "class": "star",
      d: "M150 6c2.4 10.2 7.6 15.4 17.8 17.8-10.2 2.4-15.4 7.6-17.8 17.8-2.4-10.2-7.6-15.4-17.8-17.8 10.2-2.4 15.4-7.6 17.8-17.8Z"
    }));
  }

  /* ---------------- memories on the tree ---------------- */

  function renderMemories() {
    var box = el.memories;
    if (!box) return;
    box.innerHTML = "";

    var list = (cfg.memories || []).slice(0, 4);
    list.forEach(function (mem, i) {
      if (!mem) return;

      var fig = document.createElement("figure");
      fig.className = "mem mem-" + (i + 1);
      fig.style.animationDelay = (0.15 + i * 0.18).toFixed(2) + "s";

      var peg = document.createElement("span");
      peg.className = "peg";
      fig.appendChild(peg);

      var src = mem.src && String(mem.src).trim();
      if (src) {
        var img = document.createElement("img");
        img.src = src;
        img.alt = mem.caption || "";
        img.decoding = "async";
        fig.appendChild(img);
      } else {
        var ph = document.createElement("div");
        ph.className = "mem-ph";
        ph.innerHTML = "<span>&#10084;</span>";
        fig.appendChild(ph);
      }

      var cap = document.createElement("figcaption");
      cap.textContent = mem.caption || cfg.memoryNote || "";
      fig.appendChild(cap);

      fig.addEventListener("click", function (e) {
        e.stopPropagation();
        openMemory(mem);
      });

      box.appendChild(fig);
    });
  }

  function openMemory(mem) {
    if (!el.memView) return;
    var src = mem.src && String(mem.src).trim();
    if (src) {
      el.memBigImg.src = src;
      el.memBigImg.alt = mem.caption || "";
      el.memBigImg.hidden = false;
    } else {
      el.memBigImg.hidden = true;
      el.memBigImg.removeAttribute("src");
    }
    el.memBigCap.textContent = mem.caption || cfg.memoryNote || "";
    el.memView.hidden = false;
    requestAnimationFrame(function () { el.memView.classList.add("open"); });
  }

  function closeMemory() {
    if (!el.memView || el.memView.hidden) return;
    el.memView.classList.remove("open");
    el.memView.hidden = true;
  }

  /* ---------------- music ---------------- */

  function setupMusic() {
    var song = cfg.song || {};
    var hasAudio = !!(song.src && String(song.src).trim());
    var hasYt = !!(song.youtubeId && String(song.youtubeId).trim());

    if (song.title) {
      el.musicText.textContent = song.title;
    } else if (song.artist) {
      el.musicText.textContent = song.artist;
    } else {
      el.musicText.textContent = "الأغنية";
    }

    if (hasAudio) {
      audio = new Audio();
      audio.src = song.src;
      audio.loop = true;
      audio.preload = "auto";
      el.music.hidden = false;
      el.music.addEventListener("click", toggleMusic);
      return;
    }

    if (hasYt) {
      el.music.hidden = false;
      el.music.addEventListener("click", toggleMusic);
      loadYouTube(song.youtubeId);
      return;
    }

    // no song yet: in his own preview we still show where the button goes
    if (preview) {
      el.music.hidden = false;
      el.music.classList.add("wants");
      el.musicText.textContent = "الأغنية (ضيفها)";
    }
  }

  function loadYouTube(id) {
    var tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onload = function () {
      window.onYouTubeIframeAPIReady = function () {
        ytPlayer = new window.YT.Player(el.yt, {
          videoId: id,
          playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: id, playsinline: 1, rel: 0 },
          events: {
            onReady: function () { ytReady = true; },
            onStateChange: function (e) { setPlaying(e.data === 1); }
          }
        });
      };
      if (window.YT && window.YT.Player) window.onYouTubeIframeAPIReady();
    };
    document.head.appendChild(tag);
  }

  function setPlaying(on) {
    el.music.classList.toggle("playing", !!on);
    el.music.classList.remove("wants");
  }

  function playMusic() {
    if (audio) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () { askForMusic(); });
      return;
    }
    if (ytPlayer && ytReady) {
      ytPlayer.playVideo();
      setTimeout(function () {
        if (!ytPlayer || !ytPlayer.getPlayerState || ytPlayer.getPlayerState() !== 1) askForMusic();
      }, 1600);
      return;
    }
    if (ytPlayer || el.music.hidden === false) {
      // player still warming up
      setTimeout(playMusic, 700);
    }
  }

  function askForMusic() {
    if (el.music.hidden) return;
    el.music.classList.add("wants");
    el.musicText.textContent = "شغّلي الأغنية";
  }

  function toggleMusic() {
    if (audio) {
      if (audio.paused) { audio.play().catch(function () {}); setPlaying(true); }
      else { audio.pause(); setPlaying(false); }
      return;
    }
    if (ytPlayer && ytReady) {
      var state = ytPlayer.getPlayerState();
      if (state === 1) { ytPlayer.pauseVideo(); setPlaying(false); }
      else { ytPlayer.playVideo(); setPlaying(true); }
      return;
    }
    musicWanted = true;
    el.music.classList.remove("wants");
    el.musicText.textContent = "الأغنية";
  }

  /* prime the audio inside her first tap so the song can start at midnight */
  function primeAudio() {
    if (!audio) return;
    audio.muted = true;
    var p = audio.play();
    if (p && p.then) {
      p.then(function () {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = false;
      }).catch(function () {
        audio.muted = false;
      });
    } else {
      audio.muted = false;
    }
  }

  /* ---------------- flow ---------------- */

  var SCREENS = ["gate", "ask", "refused", "tree", "countdown", "reveal"];

  function show(section) {
    SCREENS.forEach(function (key) {
      var node = el[key];
      if (node) node.hidden = node !== section;
    });
  }

  /* ---------------- the gate and the two questions ---------------- */

  var answers = [];

  function gatePassword() {
    return String((cfg.gate && cfg.gate.password) || "").trim();
  }

  var gateCode = "";

  function showGate() {
    show(el.gate);
    gateCode = "";
    paintDots();
    el.gateWrong.hidden = true;
    el.gate.classList.remove("shake", "opened");
  }

  function paintDots() {
    var want = gatePassword();
    var slots = Math.max(want.length || 4, gateCode.length);
    var html = "";
    for (var i = 0; i < slots; i++) {
      html += '<span class="dot' + (i < gateCode.length ? " on" : "") + '"></span>';
    }
    el.gateDots.innerHTML = html;
  }

  function typeDigit(d) {
    var want = gatePassword();
    if (gateCode.length >= Math.max(want.length, 4)) return;
    gateCode += d;
    el.gateWrong.hidden = true;
    paintDots();
  }

  function backDigit() {
    gateCode = gateCode.slice(0, -1);
    paintDots();
  }

  function checkGate() {
    var want = gatePassword();
    if (!want) return;
    if (gateCode === want) {
      primeAudio();
      el.gate.classList.add("opened");
      setTimeout(startQuestions, 520);
      return;
    }
    el.gateWrong.textContent = cfg.gate.wrong || "";
    el.gateWrong.hidden = false;
    gateCode = "";
    paintDots();
    el.gate.classList.remove("shake");
    requestAnimationFrame(function () { el.gate.classList.add("shake"); });
  }

  function buildKeypad() {
    if (!el.keypad) return;
    el.keypad.innerHTML = "";
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];
    keys.forEach(function (k) {
      if (k === "") {
        el.keypad.appendChild(document.createElement("span"));
        return;
      }
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "key" + (k === "del" ? " del" : "");
      if (k === "del") btn.innerHTML = "&#9003;";
      else btn.textContent = k;
      btn.addEventListener("click", function () {
        if (k === "del") backDigit();
        else typeDigit(k);
      });
      el.keypad.appendChild(btn);
    });
  }

  function startQuestions() {
    buildQuestions();
    show(el.ask);
  }

  function buildQuestions() {
    var list = cfg.questions.list || [];
    answers = list.map(function () { return null; });
    el.askList.innerHTML = "";
    el.askNote.hidden = true;

    list.forEach(function (q, i) {
      var block = document.createElement("div");
      block.className = "ask-q";
      block.setAttribute("data-i", String(i));

      var text = document.createElement("p");
      text.className = "ask-text";
      text.textContent = q.text || "";
      block.appendChild(text);

      var row = document.createElement("div");
      row.className = "ask-btns";

      [["yes", cfg.questions.yes || "آه"], ["no", cfg.questions.no || "لا"]].forEach(function (pair) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ask-btn " + pair[0];
        btn.textContent = pair[1];
        btn.addEventListener("click", function () { setAnswer(i, pair[0], row); });
        row.appendChild(btn);
      });

      block.appendChild(row);
      el.askList.appendChild(block);
    });

    refreshNext();
  }

  function setAnswer(i, value, row) {
    answers[i] = value;
    var btns = row.querySelectorAll(".ask-btn");
    for (var k = 0; k < btns.length; k++) {
      btns[k].classList.toggle("sel", btns[k].classList.contains(value));
    }
    el.askNote.hidden = true;
    refreshNext();
  }

  function refreshNext() {
    var ready = answers.length > 0 && answers.every(function (a) { return a !== null; });
    el.askNext.disabled = !ready;
    el.askNext.classList.toggle("ready", ready);
  }

  function nextQuestions() {
    var ready = answers.length > 0 && answers.every(function (a) { return a !== null; });
    if (!ready) return;

    var allYes = answers.every(function (a) { return a === "yes"; });
    if (allYes) {
      celebrate();
      setTimeout(showTree, 1250);
      return;
    }

    if (cfg.allowRetry) {
      el.askNote.textContent = cfg.questions.retry || "";
      el.askNote.hidden = false;
      answers = answers.map(function () { return null; });
      var sels = el.askList.querySelectorAll(".ask-btn.sel");
      for (var k = 0; k < sels.length; k++) sels[k].classList.remove("sel");
      refreshNext();
      return;
    }

    show(el.refused);
  }

  /* ---------------- confetti, light enough for a mid-range phone ---------------- */

  function celebrate() {
    var canvas = document.getElementById("confetti");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = window.innerWidth;
    var h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.hidden = false;

    var COLORS = ["#e9cf9a", "#c9a25a", "#b3222f", "#f6e6c4", "#8e1b2a", "#f3d99a"];
    var PER_SIDE = 16;
    var pieces = [];
    var i;
    var rnd = function (a, b) { return a + Math.random() * (b - a); };

    function add(x, y, vx, vy) {
      pieces.push({
        x: x, y: y, vx: vx, vy: vy,
        size: rnd(4, 8),
        rot: rnd(0, Math.PI * 2),
        vr: rnd(-0.16, 0.16),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        round: Math.random() < 0.28
      });
    }

    for (i = 0; i < PER_SIDE; i++) {
      add(-12, rnd(0, h * 0.9), rnd(3.4, 7.2), rnd(-2.2, 2.4));
      add(w + 12, rnd(0, h * 0.9), rnd(-7.2, -3.4), rnd(-2.2, 2.4));
      add(rnd(0, w), -12, rnd(-1.6, 1.6), rnd(2.6, 5.2));
      add(rnd(0, w), h + 12, rnd(-1.6, 1.6), rnd(-7, -4));
    }

    var start = 0;

    function frame(t) {
      if (!start) start = t;
      var elapsed = t - start;
      ctx.clearRect(0, 0, w, h);

      for (var k = 0; k < pieces.length; k++) {
        var p = pieces[k];
        p.vy += 0.14;
        p.vx *= 0.995;
        p.vy *= 0.995;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;

        var fade = elapsed > 1900 ? Math.max(0, 1 - (elapsed - 1900) / 700) : 1;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      if (elapsed < 2700) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        canvas.hidden = true;
      }
    }

    requestAnimationFrame(frame);
  }

  function showTree() {
    show(el.tree);
    document.body.classList.add("is-tree");
  }

  var lit = false;

  /* her first tap: the tree lights up, the memories come out, audio is unlocked */
  function lightTree() {
    if (lit) return;
    lit = true;
    primeAudio();
    el.tree.classList.add("is-lit");
    setTimeout(function () { el.treeHint.classList.add("gone"); }, 2600);
    setTimeout(function () { el.toCountdown.hidden = false; }, 1100);
  }

  function start() {
    if (started) return;
    started = true;

    if (preview === "1" || preview === "reveal") {
      openLetter();
      return;
    }

    document.body.classList.remove("is-tree");
    document.body.classList.add("is-countdown");
    show(el.countdown);
    tick();
    timer = setInterval(tick, 1000);
  }

  function tick() {
    var now = Date.now();
    var left = endAt - now;

    if (left <= 0) {
      if (preview === "countdown") {
        paint(0);
        return;
      }
      openLetter();
      return;
    }

    paint(left);

    if (left <= 10000) el.countdown.classList.add("final");
    else el.countdown.classList.remove("final");
  }

  function paint(left) {
    var total = Math.floor(left / 1000);
    var days = Math.floor(total / 86400);
    var hours = Math.floor((total % 86400) / 3600);
    var minutes = Math.floor((total % 3600) / 60);
    var seconds = total % 60;

    el.d.textContent = pad(days);
    el.h.textContent = pad(hours);
    el.m.textContent = pad(minutes);
    el.s.textContent = pad(seconds);
  }

  var sceneTimers = [];
  var scenePlaying = false;

  function later(fn, ms) {
    sceneTimers.push(setTimeout(fn, ms));
  }

  function clearSceneTimers() {
    sceneTimers.forEach(clearTimeout);
    sceneTimers = [];
  }

  function openLetter() {
    if (revealed) return;
    revealed = true;
    if (timer) clearInterval(timer);
    document.body.classList.remove("is-tree", "is-countdown");
    document.body.classList.add("is-reveal");
    el.tree.hidden = true;
    el.countdown.hidden = true;
    if (window.__skyBurst) window.__skyBurst();

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !el.scene) {
      showLetter();
      return;
    }
    playScene();
  }

  function playScene() {
    scenePlaying = true;
    el.scene.hidden = false;
    document.body.classList.add("is-scene");
    el.scene.addEventListener("click", skipScene);
    requestAnimationFrame(function () { el.scene.classList.add("playing"); });

    later(function () { el.scene.classList.add("arrived"); }, 1550);
    later(function () { el.scene.classList.add("knocking"); }, 1900);
    later(function () { el.scene.classList.remove("knocking"); }, 3150);
    later(function () { el.scene.classList.add("open"); }, 3100);
    later(function () { el.scene.classList.add("handoff"); }, 4000);
    later(showLetter, 5350);
    later(function () { el.scene.classList.add("leaving"); }, 5500);
    later(function () {
      el.scene.hidden = true;
      scenePlaying = false;
      document.body.classList.remove("is-scene");
    }, 6500);
  }

  function skipScene() {
    if (!scenePlaying) return;
    scenePlaying = false;
    clearSceneTimers();
    el.scene.hidden = true;
    document.body.classList.remove("is-scene");
    showLetter();
  }

  function showLetter() {
    if (!el.reveal.hidden) return;
    el.reveal.hidden = false;
    setTimeout(playMusic, 420);
  }

  /* ---------------- boot ---------------- */

  function boot() {
    applyContent();
    endAt = new Date(cfg.meta.newYear).getTime();
    if (isNaN(endAt)) endAt = new Date("2027-01-01T00:00:00+02:00").getTime();

    // she opens the link after midnight: the scene plays straight away
    if (Date.now() >= endAt && preview !== "countdown" && preview !== "tree" && preview !== "lit") {
      el.tree.hidden = true;
      el.countdown.hidden = true;
      openLetter();
      return;
    }

    el.tree.addEventListener("click", lightTree);
    el.toCountdown.addEventListener("click", function (e) {
      e.stopPropagation();
      start();
    });
    if (el.memView) el.memView.addEventListener("click", closeMemory);
    buildKeypad();
    el.gateBtn.addEventListener("click", checkGate);
    document.addEventListener("keydown", function (e) {
      if (el.gate.hidden) return;
      if (/^[0-9]$/.test(e.key)) typeDigit(e.key);
      else if (e.key === "Backspace") backDigit();
      else if (e.key === "Enter") checkGate();
    });
    el.askNext.addEventListener("click", nextQuestions);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || el.ask.hidden === false) return;
      if (el.tree.hidden === false && !lit) lightTree();
    });

    if (preview === "gate") { showGate(); return; }
    if (preview === "ask") { startQuestions(); return; }
    if (preview === "countdown") { start(); return; }
    if (preview === "lit") { showTree(); lightTree(); return; }
    if (preview === "tree") { showTree(); return; }

    if (gatePassword()) showGate();
    else startQuestions();
  }

  var params = new URLSearchParams(window.location.search);
  preview = params.get("preview") || "";

  fetch("content.json", { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (data) cfg = deepMerge(DEFAULTS, data);
      boot();
    })
    .catch(function () { boot(); });

  /* ---------------- night sky ---------------- */

  (function sky() {
    var canvas = document.getElementById("sky");
    var ctx = canvas.getContext("2d");
    var stars = [];
    var shots = [];
    var flakes = [];
    var burstUntil = 0;
    var w = 0;
    var h = 0;
    var dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var count = Math.round(Math.min(190, (w * h) / 2600));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.25 + 0.35,
          a: Math.random() * 0.55 + 0.2,
          tw: Math.random() * Math.PI * 2,
          tws: 0.4 + Math.random() * 1.1,
          vy: 0.008 + Math.random() * 0.022,
          gold: Math.random() < 0.16
        });
      }

      var snowCount = Math.round(Math.min(80, (w * h) / 7000));
      flakes = [];
      for (var j = 0; j < snowCount; j++) {
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 1.5,
          vy: 0.18 + Math.random() * 0.45,
          ph: Math.random() * Math.PI * 2,
          amp: 0.15 + Math.random() * 0.5,
          a: 0.25 + Math.random() * 0.45
        });
      }
    }

    function shooting() {
      var fromLeft = Math.random() < 0.5;
      shots.push({
        x: fromLeft ? -40 : w + 40,
        y: Math.random() * h * 0.42,
        vx: (fromLeft ? 1 : -1) * (2.9 + Math.random() * 1.6),
        vy: 1.2 + Math.random() * 1.0,
        life: 0,
        max: 62 + Math.random() * 26
      });
    }

    function frame(t) {
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.tw += 0.014 * s.tws;
        s.y -= s.vy;
        if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
        var alpha = s.a * (0.62 + 0.38 * Math.sin(s.tw));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? "rgba(233,207,154," + alpha.toFixed(3) + ")"
          : "rgba(238,242,255," + alpha.toFixed(3) + ")";
        ctx.fill();
      }

      for (var j = shots.length - 1; j >= 0; j--) {
        var sh = shots[j];
        sh.life++;
        sh.x += sh.vx;
        sh.y += sh.vy;
        var fade = Math.sin((sh.life / sh.max) * Math.PI);
        var grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 15, sh.y - sh.vy * 22);
        grad.addColorStop(0, "rgba(255,246,225," + (0.85 * fade).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(255,246,225,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 15, sh.y - sh.vy * 22);
        ctx.stroke();
        if (sh.life > sh.max) shots.splice(j, 1);
      }

      if (Date.now() < burstUntil) {
        if (shots.length < 5 && Math.random() < 0.055) shooting();
      } else if (Math.random() < 0.0045) {
        shooting();
      }

      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k];
        f.ph += 0.008;
        f.y += f.vy;
        f.x += Math.sin(f.ph) * f.amp;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(240,244,255," + f.a.toFixed(3) + ")";
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    window.__skyBurst = function () {
      burstUntil = Date.now() + 2200;
      for (var i = 0; i < 5; i++) setTimeout(shooting, i * 150);
    };

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(frame);
  })();
})();
