/* Happy New Year — countdown that opens a letter at midnight.
   All words, photos and the song live in content.json. */

(function () {
  "use strict";

  /* =====================================================================
     HER THREE ANSWERS GO HERE — this is the one line to change.
     The address the answers are emailed to, between the quotes:
     ===================================================================== */
  var ANSWERS_EMAIL = "km4858147@gmail.com";

  /* =====================================================================
     THE FORM SERVICE — Web3Forms, for the address above. The key is public
     by design (it only lets a form post reach that one inbox).
     ===================================================================== */
  var WEB3FORMS_KEY = "fb84cf8d-cba2-46ad-8025-b7067b1e8087";
  var WEB3FORMS_URL = "https://api.web3forms.com/submit";

  /* public defaults only: nothing of his own words lives here, so the page
     source stays empty until content.json + private.json are unlocked */
  var DEFAULTS = {
    meta: {
      recipient: "",
      newYear: "2027-01-01T00:00:00+02:00",
      siteTitle: "Happy New Year"
    },
    gate: {
      script1: "Type the password",
      script2: "to open your gift",
      open: "Open",
      password: "",
      passwordHash: "",
      wrong: ""
    },
    questions: {
      list: [],
      yes: "آه",
      no: "لا",
      retry: "",
      refused: ""
    },
    allowRetry: false,
    tree: {
      line1: "",
      line2: "",
      hint: "",
      continue: "كمّلي"
    },
    memories: [],
    memoryNote: "",
    countdown: {
      label: "",
      note: "",
      units: { days: "يوم", hours: "ساعة", minutes: "دقيقة", seconds: "ثانية" }
    },
    numbers: [],
    three: {
      list: [],
      marks: ["\u0661", "\u0662", "\u0663"],
      hint: ""
    },
    call: {
      title: "مكالمة واردة",
      ringing: "بترن…",
      answer: "رد",
      decline: "رفض",
      answered: "المكالمة بدأت",
      declined: "مش هينفع كده 😅",
      retry: "جرّبي تاني",
      name: "Kero",
      avatar: "call-avatar.webp",
      avatarHint: ""
    },
    chat: {
      day: "النهاردة · ١٢:٠٠ بالليل",
      online: "متصل دلوقتي",
      placeholder: "اكتب رسالة…",
      open: "افتحي الرسالة",
      messages: []
    },
    flash: {
      text: "Happy New Year",
      hold: 1000
    },
    search: {
      line1: "أجمل حاجة دخلت بيها 2027",
      line2: "لقيناها ❤️",
      line3: "مفيش غير Dodo.",
      speed: 62,
      hold1: 900,
      gap: 450,
      hold2: 1400,
      hold3: 1600
    },
    trailer: {
      big: "سنة جديدة",
      script: "Dodo",
      skip: "دوسي على الشاشة تقدّمي",
      end: "خلص",
      next: "كمّلي",
      note: "",
      cards: []
    },
    reveal: {
      script: "Happy New Year",
      title: "",
      body: "",
      after: ""
    },
    photos: [],
    photoNote: "",
    scratch: { src: "", alt: "", line: "", hint: "" },
    note: {
      invite: "",
      placeholder: "",
      send: "ابعتيلي",
      empty: "",
      sending: "",
      sent: "",
      fail: "",
      again: "من الأول",
      endpoint: "",
      subject: ""
    },
    card: {
      line1: "هي دودو",
      line2: "وأنا، بدوب في حبها"
    },
    end: {
      title: "خلصنا يا صاحبتي ❤️",
      line: "كل سنة وأنتي معايا"
    },
    songPage: {
      label: "",
      audio: "",
      stopAt: 0,
      lines: [],
      song: "",
      artist: "",
      next: "كمّلي",
      youtubeId: "",
      youtubeUrl: ""
    },
    gateEmail: {
      on: false,
      subject: "",
      message: ""
    },
    pwa: {
      label: "ثبّتي التطبيق",
      iosTitle: "",
      iosSteps: "",
      otherTitle: "",
      otherSteps: "",
      close: "تمام"
    },
    song: { title: "", artist: "", youtubeId: "", youtubeUrl: "", src: "" }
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
    numbers: document.getElementById("numbers"),
    numYear: document.getElementById("num-year"),
    numCard: document.getElementById("num-card"),
    numVal: document.getElementById("num-val"),
    numLabel: document.getElementById("num-label"),
    numDots: document.getElementById("num-dots"),
    numHint: document.getElementById("num-hint"),
    call: document.getElementById("call"),
    callTop: document.getElementById("call-top"),
    callPhoto: document.getElementById("call-photo"),
    callWho: document.getElementById("call-who"),
    callName: document.getElementById("call-name"),
    callSub: document.getElementById("call-sub"),
    callHint: document.getElementById("call-hint"),
    callBtns: document.getElementById("call-btns"),
    callYes: document.getElementById("call-yes"),
    callNo: document.getElementById("call-no"),
    callRetry: document.getElementById("call-retry"),
    chat: document.getElementById("chat"),
    waAv: document.getElementById("wa-av"),
    waName: document.getElementById("wa-name"),
    waOnline: document.getElementById("wa-online"),
    waBody: document.getElementById("wa-body"),
    waDay: document.getElementById("wa-day"),
    waPlaceholder: document.getElementById("wa-placeholder"),
    waHint: document.getElementById("wa-hint"),
    waOpen: document.getElementById("wa-open"),
    trailer: document.getElementById("trailer"),
    tr: document.getElementById("tr"),
    trSkip: document.getElementById("tr-skip"),
    trHint: document.getElementById("tr-hint"),
    trNext: document.getElementById("tr-next"),
    search: document.getElementById("search"),
    searchPill1: document.getElementById("search-pill1"),
    searchPill2: document.getElementById("search-pill2"),
    searchText: document.getElementById("search-text"),
    searchAnswer: document.getElementById("search-answer"),
    searchLine3: document.getElementById("search-line3"),
    searchCaret: document.getElementById("search-caret"),
    flash: document.getElementById("flash"),
    flashText: document.getElementById("flash-text"),
    ask: document.getElementById("ask"),
    askTitle: document.getElementById("ask-title"),
    askList: document.getElementById("ask-list"),
    askNext: document.getElementById("ask-next"),
    askNote: document.getElementById("ask-note"),
    refused: document.getElementById("refused"),
    refusedText: document.getElementById("refused-text"),
    three: document.getElementById("three"),
    threeMark: document.getElementById("three-mark"),
    threeText: document.getElementById("three-text"),
    threeDots: document.getElementById("three-dots"),
    threeHint: document.getElementById("three-hint"),
    threeAnswer: document.getElementById("three-answer"),
    threeNext: document.getElementById("three-next"),
    threeStatus: document.getElementById("three-status"),
    threeGo: document.getElementById("three-go"),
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
    fwpage: document.getElementById("fwpage"),
    fwNext: document.getElementById("fw-next"),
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
    who: document.getElementById("who"),
    scratch: document.getElementById("scratch"),
    scFrame: document.getElementById("sc-frame"),
    scPhoto: document.getElementById("sc-photo"),
    scFoil: document.getElementById("sc-foil"),
    scLabel: document.getElementById("sc-label"),
    scLine: document.getElementById("sc-line"),
    scHint: document.getElementById("sc-hint"),
    scAgain: document.getElementById("sc-again"),
    toScratch: document.getElementById("to-scratch"),
    toNote: document.getElementById("to-note"),
    note: document.getElementById("note"),
    noteInvite: document.getElementById("note-invite"),
    noteForm: document.getElementById("note-form"),
    noteBox: document.getElementById("note-box"),
    noteSend: document.getElementById("note-send"),
    noteStatus: document.getElementById("note-status"),
    noteHint: document.getElementById("note-hint"),
    noteAgain: document.getElementById("note-again"),
    keepsakeLine1: document.getElementById("keepsake-line1"),
    keepsakeLine2: document.getElementById("keepsake-line2"),
    end: document.getElementById("end"),
    endTitle: document.getElementById("end-title"),
    endLine: document.getElementById("end-line"),
    songpage: document.getElementById("songpage"),
    spLabel: document.getElementById("sp-label"),
    spLyrics: document.getElementById("sp-lyrics"),
    spSong: document.getElementById("sp-song"),
    spSongText: document.getElementById("sp-song-text"),
    spNext: document.getElementById("sp-next"),
    spLink: document.getElementById("sp-link"),
    pager: document.getElementById("pager"),
    pagerNow: document.getElementById("pager-now"),
    pagerTotal: document.getElementById("pager-total"),
    install: document.getElementById("install"),
    installSheet: document.getElementById("install-sheet"),
    sheetTitle: document.getElementById("sheet-title"),
    sheetSteps: document.getElementById("sheet-steps"),
    sheetClose: document.getElementById("sheet-close")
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

  function applyContent(withPrivate) {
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
    renderScratch();
    renderNote();
    renderSongPage();
    renderEnd();
    showInstallChip();
    renderSongLink();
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

    /* no real photos yet: the strip does not exist at all */
    if (!list.length) {
      el.photos.hidden = true;
      el.photos.style.display = "none";
      return;
    }
    el.photos.hidden = false;
    el.photos.style.display = "";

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
    /* the tree is a real photo now; the svg stays empty on purpose */
    svg.innerHTML = "";
    svg.style.display = "none";
  }

  /* ---------------- memories on the tree ---------------- */

  /* four different wrapped gifts: different wrap, ribbon, bow and size */
  var GIFT_STYLES = [
    { a: "#fffdf5", b: "#e6d3ac", rib: "#f0cd8c", rib2: "#b98f45", bow: "round" },
    { a: "#c8403a", b: "#6d1013", rib: "#f3d79c", rib2: "#b98f45", bow: "loops" },
    { a: "#f2d49a", b: "#b3853c", rib: "#a91d2b", rib2: "#6d1013", bow: "knot" },
    { a: "#f9ece6", b: "#d3a094", rib: "#f3d79c", rib2: "#b98f45", bow: "star" }
  ];

  function giftMarkup(i) {
    var g = GIFT_STYLES[i % GIFT_STYLES.length];
    var id = "g" + i;
    var bow = "";
    if (g.bow === "round") {
      bow = '<circle cx="50" cy="30" r="9" fill="url(#' + id + 'r)"/>' +
            '<circle cx="47" cy="27" r="3" fill="#fff" opacity="0.55"/>';
    } else if (g.bow === "loops") {
      bow = '<path d="M50 32c-13-5-21-12-19-19 2-6 10-6 15 0 5 5 7 12 4 19Z" fill="url(#' + id + 'r)"/>' +
            '<path d="M50 32c13-5 21-12 19-19-2-6-10-6-15 0-5 5-7 12-4 19Z" fill="url(#' + id + 'r)"/>' +
            '<circle cx="50" cy="31" r="5.5" fill="#ffe9bd"/>';
    } else if (g.bow === "knot") {
      bow = '<path d="M50 32c-7-8-3-14 2-14s7 7 3 14" fill="url(#' + id + 'r)"/>' +
            '<path d="M50 32c7-8 3-14-2-14s-7 7-3 14" fill="url(#' + id + 'r)"/>' +
            '<circle cx="50" cy="31" r="3.4" fill="url(#' + id + 'r)"/>';
    } else {
      bow = '<path d="M50 24l3.2 6.6 7.3 1-5.3 5 1.3 7.2L50 40.4 43.5 44l1.3-7.2-5.3-5 7.3-1Z" fill="url(#' + id + 'r)"/>';
    }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="' + g.a + '"/><stop offset="1" stop-color="' + g.b + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + id + 'r" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="' + g.rib + '"/><stop offset="1" stop-color="' + g.rib2 + '"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<ellipse cx="50" cy="92" rx="34" ry="5" fill="#0b0406" opacity="0.35"/>' +
      '<rect x="14" y="36" width="72" height="54" rx="3" fill="url(#' + id + 'w)"/>' +
      '<rect x="10" y="28" width="80" height="14" rx="3" fill="url(#' + id + 'w)"/>' +
      '<rect x="10" y="28" width="80" height="14" rx="3" fill="#000" opacity="0.12"/>' +
      '<rect x="44" y="28" width="12" height="62" fill="url(#' + id + 'r)"/>' +
      '<rect x="10" y="42" width="80" height="9" fill="url(#' + id + 'r)" opacity="0.95"/>' +
      '<rect x="10" y="28" width="80" height="14" rx="3" fill="none" stroke="#000" stroke-width="0.8" opacity="0.18"/>' +
      bow +
      '</svg>';
  }

  var giftCount = 0;
  var giftsOpened = 0;
  var giftSeen = {};

  function renderMemories() {
    var box = el.memories;
    if (!box) return;
    box.innerHTML = "";

    var list = (cfg.memories || []).slice(0, 4);
    giftCount = list.length;
    list.forEach(function (mem, i) {
      if (!mem) return;

      var fig = document.createElement("figure");
      fig.className = "mem mem-" + (i + 1);
      /* she arrives in her own time, and the pulse starts staggered so the
         four gifts breathe one after another instead of in lockstep */
      fig.style.setProperty("--in", (0.15 + i * 0.18).toFixed(2) + "s");
      fig.style.setProperty("--pulseDelay", (i * 0.9).toFixed(2) + "s");
      fig.innerHTML = '<span class="peg"></span>' + giftMarkup(i);

      fig.addEventListener("click", function (e) {
        e.stopPropagation();
        openMemory(mem, i);
      });

      box.appendChild(fig);
    });
  }

  function openMemory(mem, index) {
    if (!el.memView) return;
    if (typeof index === "number" && !giftSeen[index]) {
      giftSeen[index] = true;
      giftsOpened += 1;
      /* only the gift she opened settles; the rest keep breathing */
      var opened = document.querySelector(".mem-" + (index + 1));
      if (opened) opened.classList.remove("pulse");
    }
    var src = mem.src && String(mem.src).trim();
    if (src) {
      el.memBigImg.src = src;
      el.memBigImg.alt = mem.caption || "";
      el.memBigImg.hidden = false;
    } else {
      el.memBigImg.hidden = true;
      el.memBigImg.removeAttribute("src");
    }
    el.memBigCap.textContent = mem.message || mem.caption || cfg.memoryNote || "";
    el.memView.hidden = false;
    requestAnimationFrame(function () { el.memView.classList.add("open"); });
  }

  function giftsLeftLine() {
    var left = giftCount - giftsOpened;
    if (left <= 0) return "فتحتي كل الهدايا \u{1F90D}";
    if (left === 1) return "فاضلة هدية واحدة، افتحيها";
    if (left === 2) return "فاضل هديتين، افتحيهم";
    return "فاضل " + left + " هدايا، افتحيهم";
  }

  function closeMemory() {
    if (!el.memView || el.memView.hidden) return;
    el.memView.classList.remove("open");
    el.memView.hidden = true;
    if (el.treeHint && lit) {
      el.treeHint.textContent = giftsLeftLine();
      el.treeHint.classList.add("is-quiet");
    }
  }

  /* ---------------- music ---------------- */
  /* The song is the official upload, played from YouTube's own embed.
     Everything before the questions is silent: the countdown, the code and the
     numbers never start it. It starts on the tap that answers the questions and
     moves her on to the gift, and stays on to the last screen. */

  var musicAvailable = false;
  var ytId = "";
  var ytVideo = "";
  var ytStart = 0;
  var ytFrame = null;
  var ytBooted = false;
  var songStarted = false;
  var songTries = 0;

  function setupMusic() {
    var song = cfg.song || {};
    var hasAudio = !!(song.src && String(song.src).trim());
    var hasYt = !!(song.youtubeId && String(song.youtubeId).trim());

    /* there is no play button any more */
    if (el.music) el.music.hidden = true;

    if (hasYt) {
      musicAvailable = true;
      ytId = String(song.youtubeId).trim();
      /* the player is loaded silent and unstarted; nothing plays yet */
      loadYouTubeApi();
      return;
    }

    if (hasAudio) {
      musicAvailable = true;
      audio = new Audio();
      audio.src = song.src;
      audio.loop = true;
      audio.preload = "none";
    }
  }

  /* There is deliberately no first-touch listener anywhere: before the questions
     are answered every tap stays silent. The start is her tap on "يلا بينا"
     (nextQuestions); the tree and the way on to the letter retry it if a device
     refused the first attempt. */

  function playerState() {
    var st = -1;
    try { st = (ytPlayer && ytReady && ytPlayer.getPlayerState) ? ytPlayer.getPlayerState() : -1; } catch (e) { st = -1; }
    return st;
  }

  /* every tap tries again until it is actually playing; three tries at most */
  function startSong() {
    if (!musicAvailable || !el.countdown.hidden) return;
    if (audio) {
      if (songStarted) return;
      songStarted = true;
      audio.muted = false;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      return;
    }
    if (!ytId) return;
    var st = playerState();
    if (st === 1 || st === 3) { songStarted = true; return; }
    if (songTries >= 3) return;
    songTries += 1;
    songStarted = true;
    if (st === -1 || !ytReady) { mountYouTube(true); return; }
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(100);
      ytPlayer.playVideo();
    } catch (e) {
      mountYouTube(true);
    }
  }

  /* a plain link, in case the embed is blocked */
  function renderSongLink() {
    var box = document.getElementById("yt-link");
    if (!box) return;
    var url = String((cfg.song && cfg.song.youtubeUrl) || "").trim();
    box.innerHTML = "";
    if (!url) { box.hidden = true; return; }
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "لو الأغنية مش شغالة، افتحيها من هنا";
    box.appendChild(a);
    box.hidden = false;
  }

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) { mountYouTube(false); return; }
    if (window.__ytApiLoading) return;
    window.__ytApiLoading = true;
    var tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onload = function () {
      window.onYouTubeIframeAPIReady = function () { mountYouTube(songStarted); };
      if (window.YT && window.YT.Player) window.onYouTubeIframeAPIReady();
    };
    document.head.appendChild(tag);
  }

  function ytSrc(autoplay) {
    var vid = ytVideo || ytId;
    var q = ["enablejsapi=1", "playsinline=1", "controls=0", "rel=0",
      "modestbranding=1", "iv_load_policy=3", "disablekb=1", "fs=0",
      "loop=1", "playlist=" + encodeURIComponent(vid),
      "autoplay=" + (autoplay ? 1 : 0)];
    if (ytStart > 0) q.push("start=" + Math.round(ytStart));
    if (location.origin && location.origin !== "null") q.push("origin=" + encodeURIComponent(location.origin));
    return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(vid) + "?" + q.join("&");
  }

  /* the frame is ours, so it carries allow="autoplay" (Android needs it);
     it is rebuilt inside her gesture, which is what lets iOS start the sound */
  function mountYouTube(autoplay, id) {
    if (id) ytVideo = id;
    if (!(ytVideo || ytId) || !el.yt) return;
    if (ytFrame && ytFrame.parentNode) ytFrame.parentNode.removeChild(ytFrame);
    ytPlayer = null;
    ytReady = false;
    ytBooted = false;
    ytFrame = document.createElement("iframe");
    ytFrame.id = "yt-player";
    ytFrame.title = "song";
    ytFrame.width = "320";
    ytFrame.height = "180";
    ytFrame.setAttribute("frameborder", "0");
    ytFrame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    ytFrame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    ytFrame.onload = function () { bootYtPlayer(); };
    ytFrame.src = ytSrc(autoplay);
    el.yt.appendChild(ytFrame);
  }

  function bootYtPlayer() {
    if (ytBooted) return;
    if (!window.YT || !window.YT.Player || !ytFrame) return;
    ytBooted = true;
    try {
      ytPlayer = new window.YT.Player(ytFrame, {
        events: {
          onReady: function () {
            ytReady = true;
            window.__ytPlayer = ytPlayer;
            try { ytPlayer.unMute(); ytPlayer.setVolume(100); } catch (e) {}
            if (songStarted) { try { ytPlayer.playVideo(); } catch (e) {} }
          },
          onStateChange: function (e) {
            window.__songState = e.data;
            if (e.data === 1) songStarted = true;
            /* if it ever stops, it goes back on by itself */
            if (e.data === 0 && songStarted) {
              try { ytPlayer.seekTo(0, true); ytPlayer.playVideo(); } catch (err) {}
            }
          }
        }
      });
    } catch (e) { ytPlayer = null; }
  }

  function stopSongForCountdown() {
    if (!songStarted) return;
    songStarted = false;
    songTries = 0;
    if (audio) { audio.pause(); }
    if (ytFrame && ytFrame.parentNode) ytFrame.parentNode.removeChild(ytFrame);
    ytFrame = null;
    ytPlayer = null;
    ytReady = false;
    ytBooted = false;
  }

  /* starts the song from a real gesture after the questions, and retries later */
  function primeAudio() { startSong(); }

  /* ---------------- flow ---------------- */

  var SCREENS = ["gate", "call", "search", "numbers", "ask", "refused", "tree", "countdown", "fwpage", "reveal", "chat", "scratch", "trailer", "note", "end"];

  function show(section) {
    SCREENS.forEach(function (key) {
      var node = el[key];
      if (node) node.hidden = node !== section;
    });
    /* the song card is meant to be screenshotted: nothing on it but the words */
    document.body.classList.toggle("is-songpage", section === el.songpage);
    /* every screen starts at its own top: a screen left scrolled would hide
       the headline and the hint above the fold */
    window.scrollTo(0, 0);
    paintPager(section);
  }

  /* ---------------- the page counter ---------------- */

  /* the pages she really walks through, in the order she meets them. the total
     is this list's length, so the count can never drift from the site */
  var pageList = null;

  function pages() {
    if (!pageList) {
      pageList = [
        el.countdown, el.fwpage, el.gate, el.call, el.search, el.numbers, el.ask,
        el.tree, el.chat, el.scene, el.reveal, el.scratch, el.trailer,
        el.note, el.end
      ].filter(function (node) { return !!node; });
    }
    return pageList;
  }

  function arNum(n) {
    var str = String(n), out = "";
    for (var i = 0; i < str.length; i++) {
      var d = str.charCodeAt(i) - 48;
      out += (d >= 0 && d <= 9) ? String.fromCharCode(1632 + d) : str.charAt(i);
    }
    return out;
  }

  function paintPager(node) {
    if (!el.pager) return;
    var list = pages();
    var at = list.indexOf(node);
    /* a branch off the road (the refusal) has no number */
    if (at < 0) { el.pager.hidden = true; return; }
    el.pager.hidden = false;
    el.pager.classList.toggle("on-paper", node === el.reveal);
    if (el.pagerNow) el.pagerNow.textContent = arNum(at + 1);
    if (el.pagerTotal) el.pagerTotal.textContent = arNum(list.length);
  }

  /* ---------------- the gate and the two questions ---------------- */

  var answers = [];

  function gatePassword() {
    return String((cfg.gate && cfg.gate.password) || "").trim();
  }

  /* ---- the code is checked against a hash, so it is not printed in the page ---- */

  function sha256Hex(text) {
    function rrot(x, n) { return (x >>> n) | (x << (32 - n)); }
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var msg = unescape(encodeURIComponent(String(text)));
    var bytes = [];
    var i;
    for (i = 0; i < msg.length; i++) bytes.push(msg.charCodeAt(i) & 255);
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    bytes.push(0, 0, 0, 0);
    bytes.push((bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);

    var w = new Array(64);
    for (var off = 0; off < bytes.length; off += 64) {
      for (i = 0; i < 16; i++) {
        w[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
      }
      for (i = 16; i < 64; i++) {
        var s0 = rrot(w[i - 15], 7) ^ rrot(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rrot(w[i - 2], 17) ^ rrot(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        var S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) {
      return ("00000000" + (x >>> 0).toString(16)).slice(-8);
    }).join("");
  }

  function gateHash() {
    return String((cfg.gate && cfg.gate.passwordHash) || "").trim().toLowerCase();
  }

  function gateMatches(code) {
    var h = gateHash();
    if (h) return sha256Hex(code) === h;
    var plain = gatePassword();
    return !!plain && code === plain;
  }

  function gateLocked() {
    return !!(gateHash() || gatePassword());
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
    var slots = Math.max(want.length || 4, gateCode.length || 4);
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
    if (!gateLocked()) return;
    if (gateMatches(gateCode)) {
      notifyGateOpen();
      el.gate.classList.add("opened");
      /* her words, the questions and the memories are only fetched now */
      loadPrivate().then(function () {
        setTimeout(showCall, 320);
      });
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

  /* ---------------- the numbers: their year, one card at a time ---------------- */

  var numAt = 0;
  var numSwipedAt = 0;

  function numberList() {
    var list = (cfg && cfg.numbers) || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (item && (item.value || item.label)) out.push(item);
    }
    return out;
  }

  /* every figure fills the card the same way: the longest line shrinks to fit,
     a short one stays big */
  function fitNumber() {
    if (!el.numVal) return;
    var room = el.numCard ? el.numCard.clientWidth - 44 : 0;
    if (room <= 0) return;
    var size = Math.min(window.innerWidth * 0.2, 74);
    el.numVal.style.fontSize = size + "px";
    var guard = 0;
    while (el.numVal.scrollWidth > room + 1 && size > 24 && guard < 40) {
      size -= 2;
      el.numVal.style.fontSize = size + "px";
      guard++;
    }
  }

  function paintNumber() {
    var list = numberList();
    if (!list.length) return;
    if (numAt < 0) numAt = 0;
    if (numAt > list.length - 1) numAt = list.length - 1;
    var item = list[numAt];
    el.numVal.textContent = String(item.value || "");
    el.numLabel.textContent = String(item.label || "");
    var dots = "";
    for (var i = 0; i < list.length; i++) {
      dots += '<span class="ndot' + (i === numAt ? " on" : "") + '"></span>';
    }
    el.numDots.innerHTML = dots;
    /* the same reveal every card: it comes up out of the dark once */
    el.numCard.classList.remove("in");
    void el.numCard.offsetWidth;
    el.numCard.classList.add("in");
    fitNumber();
  }

  function showNumbers() {
    if (!numberList().length) { startQuestions(); return; }
    numAt = 0;
    show(el.numbers);
    /* the numbers sit in the night sky, before the letter warms the room */
    document.body.classList.remove("is-tree", "is-countdown", "is-reveal", "is-scene");
    stepAt = stepIndex("numbers");
    paintPreviewBar();
    paintNumber();
    setTimeout(fitNumber, 60);
  }

  /* forward past the last card is the way on to her two questions */
  function numStep(delta) {
    var list = numberList();
    if (!list.length) return;
    var to = numAt + delta;
    if (to < 0) return;
    if (to > list.length - 1) { startQuestions(); return; }
    numAt = to;
    paintNumber();
  }

  function wireNumbers() {
    if (!el.numbers) return;

    el.numbers.addEventListener("click", function () {
      /* a swipe has already moved the story; the click it leaves behind must not */
      if (Date.now() - numSwipedAt < 700) return;
      numStep(1);
    });

    var from = null;
    el.numbers.addEventListener("touchstart", function (e) {
      var t = e.touches && e.touches[0];
      from = t ? { x: t.clientX, y: t.clientY } : null;
    }, { passive: true });

    el.numbers.addEventListener("touchend", function (e) {
      if (!from) return;
      var t = (e.changedTouches && e.changedTouches[0]) || null;
      var start = from;
      from = null;
      if (!t) return;
      var dx = t.clientX - start.x;
      var dy = t.clientY - start.y;
      var ax = Math.abs(dx);
      var ay = Math.abs(dy);
      if (Math.max(ax, ay) < 34) return; /* too small to be a swipe: leave it to the tap */
      numSwipedAt = Date.now();
      if (ax >= ay) numStep(dx < 0 ? 1 : -1);
      else numStep(dy < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
      if (!el.numbers || el.numbers.hidden) return;
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowLeft") {
        e.preventDefault();
        numStep(1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        numStep(-1);
      }
    });

    window.addEventListener("resize", function () {
      if (el.numbers && !el.numbers.hidden) fitNumber();
    });
  }

  /* ---------------- the search: he types it, then it answers ---------------- */

  var searchGen = 0;
  var searchTimer = null;

  function searchCfg() {
    var s = cfg.search || {};
    var speed = Number(s.speed);
    return {
      line1: String(s.line1 || ""),
      line2: String(s.line2 || ""),
      line3: String(s.line3 || ""),
      speed: isNaN(speed) ? 62 : Math.max(28, Math.min(160, speed)),
      hold1: Math.max(0, Math.min(8000, Number(s.hold1) || 0)),
      gap: Math.max(0, Math.min(4000, Number(s.gap) || 0)),
      hold2: Math.max(300, Math.min(9000, Number(s.hold2) || 1400)),
      hold3: Math.max(300, Math.min(9000, Number(s.hold3) || 1600))
    };
  }

  /* the answer line: the heart goes in its own span so it keeps a warm red */
  function paintAnswer(node, text) {
    if (!node) return;
    node.textContent = "";
    var src = String(text || "");
    var parts = src.split(/([\u2764\u2665\uFE0F])/);
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i] || parts[i] === "\uFE0F") continue;
      if (parts[i] === "\u2764" || parts[i] === "\u2665") {
        var sp = document.createElement("span");
        sp.className = "heart";
        sp.textContent = "\u2665";
        node.appendChild(sp);
      } else {
        node.appendChild(document.createTextNode(parts[i]));
      }
    }
  }

  /* the pill is measured once with the whole line, then locked, so it never
     jumps about while the letters arrive */
  function layoutSearchPill(c) {
    if (!el.searchPill1 || !el.searchText) return;
    /* it has to be laid out to be measured, but must not be seen yet */
    el.searchPill1.hidden = false;
    el.searchPill1.style.visibility = "hidden";
    el.searchPill1.style.width = "";
    el.searchPill1.style.fontSize = "";
    el.searchText.textContent = c.line1;
    if (el.searchCaret) el.searchCaret.hidden = false;
    var room = Math.min(window.innerWidth - 44, 366);
    var size = 17;
    var guard = 0;
    while (el.searchPill1.getBoundingClientRect().width > room && size > 12 && guard < 40) {
      size -= 0.5;
      el.searchPill1.style.fontSize = size + "px";
      guard++;
    }
    var w = Math.min(room, el.searchPill1.getBoundingClientRect().width);
    el.searchPill1.style.width = Math.ceil(w) + "px";
    el.searchText.textContent = "";
    el.searchPill1.style.visibility = "";
  }

  function showSearch() {
    var c = searchCfg();
    show(el.search);
    /* the pill is measured while it is on screen, so the width is real */
    paintAnswer(el.searchAnswer, c.line2);
    if (el.searchLine3) {
      el.searchLine3.textContent = c.line3;
      el.searchLine3.hidden = true;
      el.searchLine3.classList.remove("in");
    }
    layoutSearchPill(c);
    /* the night sky again, before the numbers */
    document.body.classList.remove("is-tree", "is-countdown", "is-reveal", "is-scene");
    stepAt = stepIndex("search");
    paintPreviewBar();
    runSearch();
  }

  function runSearch() {
    var gen = ++searchGen;
    var c = searchCfg();
    if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }

    if (el.searchPill2) { el.searchPill2.hidden = true; el.searchPill2.classList.remove("in", "out"); }
    if (el.searchLine3) { el.searchLine3.hidden = true; el.searchLine3.classList.remove("in"); }
    if (el.searchPill1) {
      el.searchPill1.hidden = false;
      el.searchPill1.classList.remove("out");
      el.searchPill1.classList.remove("in");
      void el.searchPill1.offsetWidth;
      el.searchPill1.classList.add("in");
    }
    if (el.searchText) el.searchText.textContent = "";
    if (el.searchCaret) el.searchCaret.hidden = false;

    var i = 0;
    function type() {
      if (gen !== searchGen) return;
      i++;
      if (el.searchText) el.searchText.textContent = c.line1.slice(0, i);
      if (i < c.line1.length) {
        searchTimer = setTimeout(type, c.speed);
        return;
      }
      searchTimer = setTimeout(afterTyping, c.hold1);
    }

    function afterTyping() {
      if (gen !== searchGen) return;
      if (el.searchCaret) el.searchCaret.hidden = true;
      if (el.searchPill1) {
        el.searchPill1.classList.remove("in");
        el.searchPill1.classList.add("out");
      }
      searchTimer = setTimeout(function () {
        if (gen !== searchGen) return;
        if (el.searchPill1) el.searchPill1.hidden = true;
        if (el.searchPill2) {
          el.searchPill2.hidden = false;
          el.searchPill2.classList.remove("in");
          void el.searchPill2.offsetWidth;
          el.searchPill2.classList.add("in");
        }
        searchTimer = setTimeout(function () {
          if (gen !== searchGen) return;
          if (el.searchLine3 && c.line3) {
            el.searchLine3.hidden = false;
            requestAnimationFrame(function () { el.searchLine3.classList.add("in"); });
          }
          searchTimer = setTimeout(function () {
            if (gen !== searchGen) return;
            showNumbers();
          }, c.hold3);
        }, c.hold2);
      }, 480 + c.gap);
    }

    if (!c.line1) { searchTimer = setTimeout(afterTyping, 200); return; }
    searchTimer = setTimeout(type, 320);
  }

  /* a tap moves it along for anyone who does not want to wait */
  function searchSkip() {
    var c = searchCfg();
    if (el.searchPill2 && !el.searchPill2.hidden) {
      searchGen++;
      if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
      showNumbers();
      return;
    }
    searchGen++;
    if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
    if (el.searchText) el.searchText.textContent = c.line1;
    if (el.searchCaret) el.searchCaret.hidden = true;
    if (el.searchPill1) { el.searchPill1.hidden = true; el.searchPill1.classList.remove("in", "out"); }
    if (el.searchPill2) {
      el.searchPill2.hidden = false;
      el.searchPill2.classList.remove("in");
      void el.searchPill2.offsetWidth;
      el.searchPill2.classList.add("in");
    }
  }

  /* ---------------- the call: she answers it before anything else opens ---------------- */

  var ringTimer = null;
  var ringCtx = null;
  var callAnswered = false;

  function callAudio() {
    if (ringCtx) return ringCtx;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      ringCtx = Ctx ? new Ctx() : null;
    } catch (e) { ringCtx = null; }
    return ringCtx;
  }

  /* a soft two-tone ring, the same as the demo: quiet on purpose */
  function beep(freq, dur, when, gain) {
    var a = callAudio();
    if (!a) return;
    try {
      var o = a.createOscillator();
      var g = a.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.value = 0;
      o.connect(g);
      g.connect(a.destination);
      var t = a.currentTime + (when || 0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain || 0.05, t + 0.02);
      g.gain.setValueAtTime(gain || 0.05, t + dur - 0.03);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) {}
  }

  function buzz(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
  }

  function ringOnce() {
    buzz([500, 180, 500, 900]);
    beep(440, 0.34, 0, 0.05);
    beep(480, 0.34, 0.02, 0.05);
  }

  function startRing() {
    stopRing();
    ringOnce();
    ringTimer = setInterval(ringOnce, 2600);
  }

  function stopRing() {
    if (ringTimer) { clearInterval(ringTimer); ringTimer = null; }
    try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {}
  }

  function callName() {
    var name = String((cfg.call && cfg.call.name) || "").trim();
    return name || "؟";
  }

  function renderCall() {
    var c = cfg.call || {};
    var name = callName();
    if (el.callTop) el.callTop.textContent = c.title || "";
    if (el.callName) el.callName.textContent = name;
    if (el.callWho) el.callWho.textContent = name.charAt(0).toUpperCase();
    if (el.callSub) el.callSub.textContent = c.ringing || "";
    if (el.callYes) el.callYes.querySelector("i").textContent = c.answer || "";
    if (el.callNo) el.callNo.querySelector("i").textContent = c.decline || "";
    if (el.callRetry) el.callRetry.textContent = c.retry || "";

    var photo = String(c.avatar || "").trim();
    if (el.callPhoto) {
      if (photo) {
        el.callPhoto.src = photo;
        el.callPhoto.alt = name;
        el.callPhoto.hidden = false;
      } else {
        el.callPhoto.hidden = true;
        el.callPhoto.removeAttribute("src");
      }
    }
    if (el.callWho) el.callWho.hidden = !!photo;
    if (el.callHint) {
      el.callHint.textContent = c.avatarHint || "";
      el.callHint.hidden = !!photo || !(c.avatarHint || "");
    }
  }

  function showCall() {
    callAnswered = false;
    if (el.callBtns) el.callBtns.hidden = false;
    if (el.callRetry) el.callRetry.hidden = true;
    renderCall();
    show(el.call);
    /* the call rings in the same night sky, before anything opens */
    document.body.classList.remove("is-tree", "is-countdown", "is-reveal", "is-scene");
    stepAt = stepIndex("call");
    paintPreviewBar();
    startRing();
  }

  /* the line always sits on one line, whatever words he puts in content.json */
  function fitFlash() {
    if (!el.flashText) return;
    var room = window.innerWidth - 48;
    var size = Math.min(window.innerWidth * 0.098, 48);
    el.flashText.style.fontSize = size + "px";
    var guard = 0;
    while (el.flashText.scrollWidth > room && size > 16 && guard < 40) {
      size -= 1.5;
      el.flashText.style.fontSize = size + "px";
      guard++;
    }
  }

  /* one line of light between answering and the numbers */
  function showFlash(next) {
    var f = cfg.flash || {};
    var text = String(f.text || "").trim();
    var hold = Math.max(300, Math.min(6000, Number(f.hold) || 1000));
    if (!text || !el.flash) { next(); return; }
    if (el.flashText) el.flashText.textContent = text;
    el.flash.hidden = false;
    fitFlash();
    requestAnimationFrame(function () { el.flash.classList.add("on"); });
    setTimeout(function () {
      el.flash.classList.remove("on");
      setTimeout(function () {
        el.flash.hidden = true;
        next();
      }, 420);
    }, hold);
  }

  function answerCall() {
    if (callAnswered) return;
    callAnswered = true;
    stopRing();
    if (el.callSub) el.callSub.textContent = (cfg.call && cfg.call.answered) || "";
    if (el.callBtns) el.callBtns.hidden = true;
    setTimeout(function () { showFlash(showSearch); }, 520);
  }

  function declineCall() {
    stopRing();
    if (el.callSub) el.callSub.textContent = (cfg.call && cfg.call.declined) || "";
    if (el.callBtns) el.callBtns.hidden = true;
    if (el.callRetry) el.callRetry.hidden = false;
  }

  function retryCall() {
    if (el.callRetry) el.callRetry.hidden = true;
    if (el.callBtns) el.callBtns.hidden = false;
    if (el.callSub) el.callSub.textContent = (cfg.call && cfg.call.ringing) || "";
    startRing();
  }

  /* ---------------- the chat: this is how the letter arrives ---------------- */

  var chatGen = 0;
  var chatLines = [];

  function chatMessages() {
    var list = (cfg.chat && cfg.chat.messages) || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (typeof m === "string" && m.trim()) out.push(m.trim());
      else if (m && m.text && String(m.text).trim()) out.push(String(m.text).trim());
    }
    return out;
  }

  function waDayLine() {
    var day = document.createElement("div");
    day.className = "wa-day";
    day.textContent = (cfg.chat && cfg.chat.day) || "";
    return day;
  }

  function showChat() {
    var c = cfg.chat || {};
    var name = callName();
    if (el.waName) el.waName.textContent = name;
    if (el.waAv) {
      var av = String((cfg.call && cfg.call.avatar) || "").trim();
      el.waAv.innerHTML = "";
      if (av) {
        var im = document.createElement("img");
        im.src = av;
        im.alt = "";
        el.waAv.appendChild(im);
        el.waAv.classList.add("has-img");
      } else {
        el.waAv.textContent = name.charAt(0).toUpperCase();
        el.waAv.classList.remove("has-img");
      }
    }
    if (el.waOnline) el.waOnline.textContent = c.online || "";
    if (el.waPlaceholder) el.waPlaceholder.textContent = c.placeholder || "";
    if (el.waOpen) {
      el.waOpen.textContent = c.open || "";
      el.waOpen.hidden = true;
    }
    if (el.waBody) {
      el.waBody.innerHTML = "";
      el.waBody.appendChild(waDayLine());
    }
    chatLines = chatMessages();
    var anyPlaceholder = false;
    for (var i = 0; i < chatLines.length; i++) if (isPlaceholder(chatLines[i])) anyPlaceholder = true;
    if (el.waHint) el.waHint.hidden = !anyPlaceholder;

    show(el.chat);
    document.body.classList.remove("is-tree", "is-countdown", "is-reveal", "is-scene");
    stepAt = stepIndex("chat");
    paintPreviewBar();
    runChat();
  }

  function bubble(text) {
    var b = document.createElement("div");
    b.className = "bub";
    b.textContent = text;
    if (el.waBody) {
      el.waBody.appendChild(b);
      el.waBody.scrollTop = el.waBody.scrollHeight;
    }
    return b;
  }

  function typing() {
    var t = document.createElement("div");
    t.className = "typ";
    t.innerHTML = "<i></i><i></i><i></i>";
    if (el.waBody) {
      el.waBody.appendChild(t);
      el.waBody.scrollTop = el.waBody.scrollHeight;
    }
    return t;
  }

  function runChat() {
    var gen = ++chatGen;
    var body = el.waBody;
    if (!body) return;
    var i = 0;

    function step() {
      if (gen !== chatGen) return;
      if (i >= chatLines.length) { finishChat(gen); return; }
      var wait = 760 + Math.random() * 380;
      var t = typing();
      setTimeout(function () {
        if (gen !== chatGen) return;
        t.remove();
        var b = bubble("");
        var txt = chatLines[i];
        var k = 0;
        (function type() {
          if (gen !== chatGen) return;
          k++;
          b.textContent = txt.slice(0, k);
          body.scrollTop = body.scrollHeight;
          if (k < txt.length) setTimeout(type, 24);
          else { i++; setTimeout(step, 320); }
        })();
      }, wait);
    }

    if (!chatLines.length) { finishChat(gen); return; }
    step();
  }

  function finishChat(gen) {
    if (gen !== chatGen) return;
    if (el.waOpen) el.waOpen.hidden = false;
  }

  /* a tap fills the whole chat at once for anyone who does not want to wait */
  function chatSkip() {
    if (!el.waOpen || !el.waOpen.hidden) return;
    chatGen++;
    if (el.waBody) {
      el.waBody.innerHTML = "";
      el.waBody.appendChild(waDayLine());
      for (var i = 0; i < chatLines.length; i++) bubble(chatLines[i]);
    }
    if (el.waOpen) el.waOpen.hidden = false;
  }

  /* ---------------- the trailer, right before she writes back ---------------- */

  var trGen = 0;
  var trTimer = null;
  var trAt = -1;
  var trCards = [];

  function trailerCards() {
    var list = (cfg.trailer && cfg.trailer.cards) || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (typeof c === "string" && c.trim()) out.push({ text: c.trim(), img: "" });
      else if (c && (c.text || c.t)) out.push({ text: String(c.text || c.t), img: String(c.img || "") });
    }
    return out;
  }

  /* emoji sit in their own span so they stay full size without stretching the line.
     Built at runtime: a browser that cannot parse the pattern just gets plain text. */
  var EMOJI_SPLIT = null;
  var EMOJI_ONLY = null;
  try {
    EMOJI_SPLIT = new RegExp("([\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{FE0F}\\u{200D}]+)", "gu");
    EMOJI_ONLY = new RegExp("^[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{FE0F}\\u{200D}]+$", "u");
  } catch (e) {
    EMOJI_SPLIT = null;
    EMOJI_ONLY = null;
  }

  function paintTrailerLine(node, text) {
    var src = String(text || "");
    node.textContent = "";
    if (!EMOJI_SPLIT || !EMOJI_ONLY) { node.textContent = src; return; }
    var parts = src.split(EMOJI_SPLIT);
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (EMOJI_ONLY.test(parts[i])) {
        var sp = document.createElement("span");
        sp.className = "emo";
        sp.textContent = parts[i];
        node.appendChild(sp);
      } else {
        node.appendChild(document.createTextNode(parts[i]));
      }
    }
  }

  /* reading time grows with the line: about four seconds for a short one,
     more for a longer one, and a beat of black between the cards */
  function readMs(text) {
    var n = String(text || "").length;
    return Math.min(12000, 4500 + Math.max(0, n - 16) * 110);
  }

  function showTrailer() {
    var t = cfg.trailer || {};
    var cards = trailerCards();
    var note = String(t.note || "").trim();
    var anyPlaceholder = !!note;
    for (var i = 0; i < cards.length; i++) if (isPlaceholder(cards[i].text)) anyPlaceholder = true;

    if (el.tr) {
      el.tr.innerHTML = "";
      cards.forEach(function (card) {
        var d = document.createElement("div");
        d.className = "tr-card";
        if (card.img) {
          var im = document.createElement("img");
          im.src = card.img;
          im.alt = "";
          d.appendChild(im);
        }
        var p = document.createElement("p");
        paintTrailerLine(p, card.text);
        d.appendChild(p);
        el.tr.appendChild(d);
      });
      var last = document.createElement("div");
      last.className = "tr-card";
      var lp = document.createElement("p");
      var big = document.createElement("span");
      big.className = "big";
      big.textContent = t.big || "";
      var sc = document.createElement("span");
      sc.className = "sc";
      sc.textContent = t.script || "";
      lp.appendChild(big);
      lp.appendChild(sc);
      last.appendChild(lp);
      el.tr.appendChild(last);
    }

    trCards = el.tr ? el.tr.querySelectorAll(".tr-card") : [];
    trAt = -1;
    trGen++;
    if (trTimer) { clearTimeout(trTimer); trTimer = null; }
    if (el.trNext) { el.trNext.textContent = t.next || ""; el.trNext.hidden = false; }
    if (el.trSkip) el.trSkip.textContent = t.skip || "";
    if (el.trHint) {
      el.trHint.textContent = note || "نص مؤقت";
      el.trHint.hidden = !anyPlaceholder;
    }

    show(el.trailer);
    /* a dark room for the film, then the warm room of the note */
    document.body.classList.remove("is-tree", "is-countdown", "is-reveal", "is-scene");
    stepAt = stepIndex("trailer");
    paintPreviewBar();
    trailerStep();
  }

  function trailerStep() {
    var gen = trGen;
    if (trTimer) { clearTimeout(trTimer); trTimer = null; }
    if (trAt >= 0 && trCards[trAt]) trCards[trAt].classList.remove("on");
    trAt++;
    if (trAt >= trCards.length) return;

    var card = trCards[trAt];
    var last = trAt === trCards.length - 1;
    var line = card.querySelector("p") ? card.querySelector("p").textContent : "";

    /* the page is hers the moment it opens: the first card is up straight
       away, the rest follow back to back, and «كمّلي» is already there */
    trTimer = setTimeout(function () {
      if (gen !== trGen) return;
      card.classList.add("on");
      if (last) {
        if (el.trSkip) el.trSkip.textContent = (cfg.trailer && cfg.trailer.end) || "";
        if (el.trNext) el.trNext.hidden = false;
        return;
      }
      trTimer = setTimeout(function () {
        if (gen === trGen) trailerStep();
      }, 900);
    }, trAt === 0 ? 0 : 300);
  }

  function trailerTap() {
    if (trAt >= trCards.length - 1) return;
    trailerStep();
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
      /* her tap on "يلا بينا" is the last gesture of the questions and the first
         moment of the gift: the song starts here, inside that tap */
      primeAudio();
      celebrate();
      setTimeout(showTree, 1500);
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
    var PER_SIDE = 28;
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
      add(-12, rnd(0, h * 0.9), rnd(3.4, 8.4), rnd(-2.6, 2.8));
      add(w + 12, rnd(0, h * 0.9), rnd(-8.4, -3.4), rnd(-2.6, 2.8));
      add(rnd(0, w), -12, rnd(-1.8, 1.8), rnd(2.8, 6));
      add(rnd(0, w), h + 12, rnd(-1.8, 1.8), rnd(-8, -4.4));
    }

    /* streamers: longer, thinner strips that tumble slower */
    for (i = 0; i < 26; i++) {
      var side = i % 4;
      var sx = side === 0 ? -14 : side === 1 ? w + 14 : rnd(0, w);
      var sy = side === 2 ? -14 : side === 3 ? h + 14 : rnd(0, h);
      pieces.push({
        x: sx, y: sy,
        vx: side === 0 ? rnd(4, 8) : side === 1 ? rnd(-8, -4) : rnd(-1.4, 1.4),
        vy: side === 2 ? rnd(3, 5.4) : side === 3 ? rnd(-7.4, -4.6) : rnd(-2.4, 2.4),
        size: rnd(11, 17),
        rot: rnd(0, Math.PI * 2),
        vr: rnd(-0.2, 0.2),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        streamer: true
      });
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

        var fade = elapsed > 2400 ? Math.max(0, 1 - (elapsed - 2400) / 800) : 1;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.streamer) {
          ctx.fillRect(-1.6, -p.size / 2, 3.2, p.size);
        } else if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      if (elapsed < 3300) {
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
    setTimeout(function () {
      el.treeHint.classList.remove("gone", "is-quiet");
      el.treeHint.classList.add("is-gifts");
      el.treeHint.textContent = (cfg.tree && cfg.tree.giftHint) || "افتحي الهدايا، كل واحدة فيها رسالة";
      var gifts = document.querySelectorAll(".mem");
      for (var i = 0; i < gifts.length; i++) gifts[i].classList.add("pulse");
    }, 900);
    setTimeout(function () { el.toCountdown.hidden = false; }, 1100);
  }

  /* before midnight the page is nothing but this clock */
  function startCountdown() {
    started = true;
    document.body.classList.remove("is-tree", "is-reveal", "is-scene");
    document.body.classList.add("is-countdown");
    el.tree.hidden = true;
    el.scene.hidden = true;
    show(el.countdown);
    stopSongForCountdown();
    tick();
    if (timer) clearInterval(timer);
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
      if (timer) clearInterval(timer);
      timer = null;
      paint(0);
      startFireworksPage();
      return;
    }

    paint(left);

    if (left <= 10000) el.countdown.classList.add("final");
    else el.countdown.classList.remove("final");
  }

  /* midnight: the sky opens on a page of its own, and she leaves it when the
     show is over, on her own tap of the button */
  var fwShown = false, fwTimer = null, fwWired = false;

  function startFireworksPage() {
    if (fwShown) return;
    fwShown = true;
    /* an old cached page has no such section: fall back to the old overlay */
    if (!el.fwpage) { if (window.__nyeFw) window.__nyeFw(); afterMidnight(); return; }
    show(el.fwpage);
    el.fwpage.classList.add("is-live");
    if (el.fwNext) el.fwNext.hidden = true;
    if (!fwWired && el.fwNext) {
      fwWired = true;
      el.fwNext.addEventListener("click", fwAdvance);
    }
    if (window.__nyeFw) window.__nyeFw();
    /* the button waits for the sky to go quiet */
    window.__nyeFwDone = fwRevealNext;
    fwTimer = setTimeout(fwRevealNext, 8600);
  }

  function fwRevealNext() {
    if (!fwShown) return;
    if (fwTimer) { clearTimeout(fwTimer); fwTimer = null; }
    if (el.fwNext) el.fwNext.hidden = false;
  }

  function fwAdvance() {
    if (!fwShown) return;
    fwShown = false;
    if (fwTimer) { clearTimeout(fwTimer); fwTimer = null; }
    window.__nyeFwDone = null;
    afterMidnight();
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

  /* the letter opens straight from the chat: the old door scene is retired */
  function openLetter() {
    if (revealed) return;
    revealed = true;
    if (timer) { clearInterval(timer); timer = null; }
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    el.tree.hidden = true;
    el.countdown.hidden = true;
    if (window.__skyBurst) window.__skyBurst();
    show(el.reveal);
    if (el.toScratch) el.toScratch.hidden = false;
  }

  function playScene() {
    scenePlaying = true;
    el.scene.hidden = false;
    paintPager(el.scene);
    document.body.classList.add("is-scene");
    el.scene.addEventListener("click", skipScene);
    requestAnimationFrame(function () { el.scene.classList.add("playing"); });

    later(function () { el.scene.classList.add("arrived"); }, 1550);
    later(function () { el.scene.classList.add("knocking"); }, 1900);
    later(function () { el.scene.classList.remove("knocking"); }, 3150);
    later(function () { el.scene.classList.add("open"); }, 3100);
    later(function () { el.scene.classList.add("handoff"); }, 3500);
    later(openLetter, 5750);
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
    openLetter();
  }

  /* Santa knocks and opens the way in; the chat is the message itself */
  function startScene() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !el.scene) { openLetter(); return; }
    playScene();
  }

  function showLetter() {
    if (!el.reveal.hidden) return;
    el.reveal.hidden = false;
    /* the song is already playing from her first tap; no button here.
       the one button at the very end leads to the last screen */
    if (el.toScratch) el.toScratch.hidden = false;
  }


  /* ---------------- the last screen: the scratch card ---------------- */

  var scCtx = null, scBound = false, scDrawing = false, scLast = null, scDone = false;

  function renderScratch() {
    var sc = cfg.scratch || {};
    if (el.scLine) el.scLine.textContent = sc.line || "";
    if (el.scHint && sc.hint) el.scHint.textContent = sc.hint;
  }

  function scSize() {
    if (!el.scFoil || !el.scFrame || !scCtx) return;
    var rect = el.scFrame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    el.scFoil.width = Math.round(rect.width * dpr);
    el.scFoil.height = Math.round(rect.height * dpr);
    el.scFoil.style.width = rect.width + "px";
    el.scFoil.style.height = rect.height + "px";
    scCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scPaint(rect.width, rect.height);
  }

  function scPaint(w, h) {
    scCtx.globalCompositeOperation = "source-over";
    scCtx.clearRect(0, 0, w, h);

    var g = scCtx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#f7e6bd");
    g.addColorStop(0.34, "#e2be7b");
    g.addColorStop(0.52, "#f3dcae");
    g.addColorStop(0.72, "#b78d44");
    g.addColorStop(1, "#e8c98f");
    scCtx.fillStyle = g;
    scCtx.fillRect(0, 0, w, h);

    var sh = scCtx.createLinearGradient(0, 0, w, h * 0.7);
    sh.addColorStop(0, "rgba(255,255,255,0.30)");
    sh.addColorStop(0.45, "rgba(255,255,255,0)");
    sh.addColorStop(0.75, "rgba(255,255,255,0.16)");
    sh.addColorStop(1, "rgba(120,80,20,0.10)");
    scCtx.fillStyle = sh;
    scCtx.fillRect(0, 0, w, h);

    scCtx.globalAlpha = 0.06;
    for (var i = 0; i < 900; i++) {
      scCtx.fillStyle = i % 2 ? "#fffaf0" : "#8a5f22";
      scCtx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
    }
    scCtx.globalAlpha = 1;
  }

  function scPoint(e) {
    var r = el.scFoil.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function scScratchAt(p) {
    var radius = Math.max(18, el.scFoil.clientWidth * 0.085);
    scCtx.globalCompositeOperation = "destination-out";
    scCtx.beginPath();
    scCtx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    scCtx.fill();
    var grad = scCtx.createRadialGradient(p.x, p.y, radius * 0.55, p.x, p.y, radius * 1.5);
    grad.addColorStop(0, "rgba(0,0,0,0.55)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    scCtx.fillStyle = grad;
    scCtx.beginPath();
    scCtx.arc(p.x, p.y, radius * 1.5, 0, Math.PI * 2);
    scCtx.fill();
  }

  function scRatio() {
    var small = document.createElement("canvas");
    small.width = 40;
    small.height = 50;
    var c = small.getContext("2d");
    c.drawImage(el.scFoil, 0, 0, 40, 50);
    var data;
    try { data = c.getImageData(0, 0, 40, 50).data; } catch (e) { return 0; }
    var clear = 0;
    for (var i = 3; i < data.length; i += 4) if (data[i] < 24) clear++;
    return clear / (40 * 50);
  }

  function scCheck() {
    if (scDone) return;
    if (scRatio() > 0.52) {
      scDone = true;
      el.scFoil.classList.add("gone");
      el.scLabel.classList.add("gone");
      el.scHint.classList.add("gone");
      el.scLine.classList.add("show");
      if (el.toNote) el.toNote.hidden = false;
      if (el.scAgain) el.scAgain.hidden = false;
    }
  }

  function scDown(e) {
    if (scDone) return;
    scDrawing = true;
    scLast = scPoint(e);
    scScratchAt(scLast);
    el.scLabel.classList.add("gone");
    el.scHint.classList.add("gone");
    if (el.scFoil.setPointerCapture && e.pointerId != null) {
      try { el.scFoil.setPointerCapture(e.pointerId); } catch (err) {}
    }
    e.preventDefault();
  }

  function scMove(e) {
    if (!scDrawing || scDone) return;
    var p = scPoint(e);
    if (scLast) {
      var dx = p.x - scLast.x, dy = p.y - scLast.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var step = Math.max(4, el.scFoil.clientWidth * 0.02);
      var n = Math.max(1, Math.round(dist / step));
      for (var i = 1; i <= n; i++) {
        scScratchAt({ x: scLast.x + (dx * i) / n, y: scLast.y + (dy * i) / n });
      }
    }
    scLast = p;
    e.preventDefault();
  }

  function scUp() {
    if (!scDrawing) return;
    scDrawing = false;
    scLast = null;
    scCheck();
  }

  function initScratch() {
    if (!el.scFoil || scBound) return;
    scCtx = el.scFoil.getContext("2d", { willReadFrequently: true });
    scBound = true;
    if (window.PointerEvent) {
      el.scFoil.addEventListener("pointerdown", scDown);
      el.scFoil.addEventListener("pointermove", scMove);
      el.scFoil.addEventListener("pointerup", scUp);
      el.scFoil.addEventListener("pointercancel", scUp);
      el.scFoil.addEventListener("pointerleave", scUp);
    } else {
      el.scFoil.addEventListener("mousedown", scDown);
      window.addEventListener("mousemove", scMove);
      window.addEventListener("mouseup", scUp);
      el.scFoil.addEventListener("touchstart", function (e) { scDown(e.touches[0] || e); }, { passive: false });
      el.scFoil.addEventListener("touchmove", function (e) { scMove(e.touches[0] || e); }, { passive: false });
      el.scFoil.addEventListener("touchend", scUp);
    }
    window.addEventListener("resize", function () {
      if (scDone || el.scratch.hidden) return;
      scSize();
    });
  }

  function showScratch() {
    if (!el.scratch) return;
    var sc = cfg.scratch || {};
    if (el.scPhoto && sc.src && String(sc.src).trim() && !el.scPhoto.getAttribute("src")) {
      el.scPhoto.src = sc.src;
      el.scPhoto.alt = sc.alt || "";
    }
    show(el.scratch);
    /* the last screen keeps the letter's warm room, so it reads as the same place */
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    stepAt = stepIndex("scratch");
    paintPreviewBar();

    /* every visit starts with a fresh foil */
    scDone = false;
    scDrawing = false;
    scLast = null;
    el.scFoil.classList.remove("gone");
    el.scLabel.classList.remove("gone");
    el.scHint.classList.remove("gone");
    el.scLine.classList.remove("show");
    if (el.toNote) el.toNote.hidden = true;
    if (el.scAgain) el.scAgain.hidden = true;

    initScratch();
    var paint = function () { scSize(); };
    if (el.scPhoto && !el.scPhoto.complete) {
      el.scPhoto.addEventListener("load", paint, { once: true });
    }
    requestAnimationFrame(paint);
    setTimeout(paint, 120);
  }

  /* ---------------- the note: she writes back, it lands in his inbox ---------------- */

  var noteSending = false;

  function noteSync() {
    if (!el.noteBox || !el.noteSend) return;
    var empty = el.noteBox.value.trim() === "";
    el.noteSend.disabled = noteSending || empty;
    if (el.noteHint) {
      el.noteHint.textContent = empty && el.noteBox.value.length > 0 ? (cfg.note.empty || "") : "";
    }
  }

  function noteStatus(msg, kind) {
    if (!el.noteStatus) return;
    el.noteStatus.textContent = msg || "";
    el.noteStatus.classList.toggle("err", kind === "err");
    el.noteStatus.classList.toggle("ok", kind === "ok");
  }

  function renderNote() {
    var n = cfg.note || {};
    if (el.noteInvite) el.noteInvite.textContent = n.invite || "";
    if (el.noteBox) el.noteBox.placeholder = n.placeholder || "";
    if (el.noteSend) el.noteSend.textContent = n.send || "ابعتيلي";
    if (el.noteAgain) el.noteAgain.textContent = n.again || "من الأول";
    var k = cfg.card || {};
    if (el.keepsakeLine1) el.keepsakeLine1.textContent = k.line1 || "";
    if (el.keepsakeLine2) el.keepsakeLine2.textContent = k.line2 || "";
    noteSync();
  }

  function renderEnd() {
    var e = cfg.end || {};
    if (el.endTitle) el.endTitle.textContent = e.title || "";
    if (el.endLine) el.endLine.textContent = e.line || "";
  }

  /* ---------------- three questions she answers, one at a time, before she writes back ---------------- */

  var threeAt = 0;
  var threeAnswers = [];
  var threeSending = false;
  var threeSent = false;

  function threeList() {
    var t = cfg.three || {};
    var list = Array.isArray(t.list) ? t.list : [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var q = String(list[i] || "").trim();
      if (q) out.push(q);
    }
    return out;
  }

  function threeMarks() {
    var m = (cfg.three && cfg.three.marks) || [];
    if (!Array.isArray(m) || m.length < 3) m = ["\u0661", "\u0662", "\u0663"];
    return m;
  }

  function threeStatus(text, kind) {
    if (el.threeStatus) {
      el.threeStatus.textContent = text || "";
      el.threeStatus.className = "three-status note-status" + (kind ? " " + kind : "");
    }
  }

  function saveThreeAnswer() {
    if (el.threeAnswer) threeAnswers[threeAt] = el.threeAnswer.value;
  }

  function threeAnyAnswer() {
    for (var i = 0; i < threeAnswers.length; i++) {
      if (String(threeAnswers[i] || "").replace(/\s+/g, "")) return true;
    }
    return false;
  }

  function threeSync() {
    if (!el.threeNext) return;
    var list = threeList();
    var last = threeAt >= list.length - 1;
    if (threeSent) {
      /* the send button keeps the news; a second button is the way on */
      el.threeNext.textContent = (cfg.three && cfg.three.sentBtn) || "\u0648\u0635\u0644\u062a\u0646\u064a \u2713";
      el.threeNext.disabled = true;
      if (el.threeGo) {
        el.threeGo.textContent = (cfg.three && cfg.three.next) || "\u0643\u0645\u0651\u0644\u064a";
        el.threeGo.hidden = false;
      }
      return;
    }
    if (el.threeGo) el.threeGo.hidden = true;
    el.threeNext.textContent = last
      ? ((cfg.three && cfg.three.send) || "\u0627\u0628\u0639\u062a\u064a\u0644\u064a")
      : ((cfg.three && cfg.three.next) || "\u0643\u0645\u0651\u0644\u064a");
    el.threeNext.disabled = threeSending || (last && !threeAnyAnswer());
  }

  function paintThree() {
    var list = threeList();
    if (!list.length) return;
    if (threeAt < 0) threeAt = 0;
    if (threeAt > list.length - 1) threeAt = list.length - 1;
    var marks = threeMarks();
    el.threeMark.textContent = marks[threeAt] || String(threeAt + 1);
    el.threeText.textContent = list[threeAt];
    if (el.threeAnswer) {
      el.threeAnswer.value = threeAnswers[threeAt] || "";
      el.threeAnswer.placeholder = (cfg.three && cfg.three.placeholder) || "";
      el.threeAnswer.readOnly = threeSending;
    }
    var dots = "";
    for (var i = 0; i < list.length; i++) {
      dots += '<span class="ndot' + (i === threeAt ? " on" : "") + '"></span>';
    }
    if (el.threeDots) el.threeDots.innerHTML = dots;
    if (!threeSent) threeStatus("", "");
    if (el.threeGo) el.threeGo.hidden = true;
    /* the same soft arrival for every question: up out of the dark once, then still */
    el.three.classList.remove("in");
    void el.three.offsetWidth;
    el.three.classList.add("in");
    threeSync();
  }

  function showThree() {
    if (!threeList().length) { showNote(); return; }
    threeAt = 0;
    threeAnswers = threeList().map(function () { return ""; });
    threeSending = false;
    threeSent = false;
    threeStatus("", "");
    show(el.three);
    /* the warm room of the note, entered one step early */
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    stepAt = stepIndex("three");
    paintPreviewBar();
    if (el.threeHint) {
      el.threeHint.textContent = (cfg.three && cfg.three.hint) || "";
      el.threeHint.hidden = !el.threeHint.textContent;
    }
    paintThree();
  }

  /* the three answers as the email will read them, with the time she sent them */
  function threePayload(withStamp) {
    var list = threeList();
    var marks = threeMarks();
    var lines = [];
    for (var i = 0; i < list.length; i++) {
      var a = String(threeAnswers[i] || "").trim();
      lines.push((marks[i] || String(i + 1)) + ") " + list[i]);
      lines.push("\u2192 " + (a || "(\u0645\u0641\u064a\u0634 \u0625\u062c\u0627\u0628\u0629)"));
      lines.push("");
    }
    var d = new Date();
    var when = "";
    try {
      when = d.toLocaleString("ar-EG", {
        timeZone: "Africa/Cairo", weekday: "long", day: "numeric", month: "long",
        year: "numeric", hour: "numeric", minute: "2-digit"
      });
    } catch (e) {
      when = d.toString();
    }
    lines.push("\u0627\u0644\u0648\u0642\u062a: " + when);
    if (withStamp !== false) lines.push("(" + d.toISOString() + ")");
    return lines.join("\n");
  }

  function sendAnswers() {
    if (threeSending || threeSent) return;
    threeSending = true;
    threeStatus((cfg.three && cfg.three.sending) || "", "");
    if (el.threeAnswer) el.threeAnswer.readOnly = true;
    threeSync();
    postForm({
      subject: (cfg.three && cfg.three.subject) || "\u0625\u062c\u0627\u0628\u0627\u062a \u0627\u0644\u062a\u0644\u0627\u062a \u0623\u0633\u0626\u0644\u0629",
      from_name: "\u0645\u0648\u0642\u0639 \u0631\u0627\u0633 \u0627\u0644\u0633\u0646\u0629",
      message: threePayload()
    }).then(function () {
      threeSent = true;
      threeStatus((cfg.three && cfg.three.sent) || "", "ok");
    }).catch(function () {
      threeStatus((cfg.three && cfg.three.fail) || "", "err");
    }).then(function () {
      threeSending = false;
      if (el.threeAnswer) el.threeAnswer.readOnly = false;
      threeSync();
    });
  }

  /* one button, the same on every question: on to the next, then the send */
  function threeNext() {
    if (threeSending) return;
    var list = threeList();
    if (!list.length) { showNote(); return; }
    saveThreeAnswer();
    if (threeSent) { showNote(); return; }
    if (threeAt < list.length - 1) {
      threeAt++;
      paintThree();
      return;
    }
    if (!threeAnyAnswer()) { threeSync(); return; }
    sendAnswers();
  }

  function wireThree() {
    if (!el.three) return;
    if (el.threeNext) el.threeNext.addEventListener("click", threeNext);
    if (el.threeGo) el.threeGo.addEventListener("click", function () { showNote(); });
    if (el.threeAnswer) el.threeAnswer.addEventListener("input", function () {
      saveThreeAnswer();
      threeSync();
    });
  }

  function showNote() {
    if (!el.note) return;
    show(el.note);
    /* the same warm room as the letter and the card, so the end feels like one place */
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    stepAt = stepIndex("note");
    paintPreviewBar();
    noteSending = false;
    if (el.noteBox) {
      el.noteBox.value = "";
      el.noteBox.readOnly = false;
    }
    noteStatus("", "");
    if (el.noteAgain) el.noteAgain.hidden = true;
    noteSync();
  }

  /* the last page: the note is sent, there is nothing left to tap */
  function showEnd() {
    if (!el.end) return;
    stopSpClock();
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    if (window.__skyBurst) window.__skyBurst();
    show(el.end);
    stepAt = stepIndex("end");
    paintPreviewBar();
  }

  /* ---------------- the song card: one song, three lines ---------------- */

  var spGen = 0;
  var spTimers = [];

  function songPageCfg() {
    var sp = cfg.songPage || {};
    var list = Array.isArray(sp.lines) ? sp.lines : [];
    var lines = [];
    for (var i = 0; i < list.length; i++) {
      var raw = list[i];
      var text = "";
      var at = null;
      if (raw && typeof raw === "object") {
        text = String(raw.text || "").trim();
        if (typeof raw.at === "number") at = raw.at;
        else if (raw.at !== undefined && raw.at !== null && String(raw.at).trim() !== "" && !isNaN(Number(raw.at))) at = Number(raw.at);
      } else {
        text = String(raw || "").trim();
      }
      if (text) lines.push({ text: text, at: at });
    }
    return {
      label: sp.label || "",
      lines: lines,
      startAt: (typeof sp.startAt === "number") ? sp.startAt : (Number(sp.startAt) || 0),
      song: sp.song || "",
      artist: sp.artist || "",
      next: sp.next || "كمّلي",
      audio: String(sp.audio || "").trim(),
      stopAt: (typeof sp.stopAt === "number") ? sp.stopAt : (Number(sp.stopAt) || 0),
      youtubeId: String(sp.youtubeId || "").trim(),
      youtubeUrl: String(sp.youtubeUrl || "").trim()
    };
  }

  function renderSongPage() {
    var sp = songPageCfg();
    if (el.spLabel) el.spLabel.textContent = sp.label;
    if (el.spNext) el.spNext.textContent = sp.next;
    var title = [sp.song, sp.artist].filter(function (x) { return !!x; }).join(" · ");
    if (el.spSong) el.spSong.hidden = !title;
    if (el.spSongText) el.spSongText.textContent = title;
    if (el.spLyrics) {
      el.spLyrics.innerHTML = "";
      for (var i = 0; i < sp.lines.length; i++) {
        var line = document.createElement("p");
        line.className = "sp-line";
        el.spLyrics.appendChild(line);
      }
    }
    if (el.spLink) {
      el.spLink.innerHTML = "";
      if (sp.youtubeUrl) {
        var a = document.createElement("a");
        a.href = sp.youtubeUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "لو الأغنية مش شغالة، افتحيها من هنا";
        el.spLink.appendChild(a);
      }
      el.spLink.hidden = true;
    }
  }

  var spAudio = null;
  var spAudioBroken = false;

  function showSpLink() {
    if (el.spLink) el.spLink.hidden = false;
  }

  function spAudioEl() {
    if (spAudio) return spAudio;
    spAudio = document.createElement("audio");
    window.__spAudio = spAudio;
    spAudio.preload = "auto";
    spAudio.setAttribute("playsinline", "");
    spAudio.addEventListener("error", function () {
      /* the clip did not load: the card falls back to the song on YouTube */
      spAudioBroken = true;
      playSongPageYoutube();
    });
    return spAudio;
  }

  /* the site's own song stops here; the card carries its own clip */
  function stopSiteSong() {
    if (audio) { try { audio.pause(); } catch (e) {} }
    try { if (ytPlayer && ytReady) ytPlayer.pauseVideo(); } catch (e) {}
  }

  function spPlaying() {
    var sp = songPageCfg();
    if (sp.audio && spAudio && !spAudioBroken) return !spAudio.paused && !spAudio.ended;
    try { return ytPlayer && ytReady && ytPlayer.getPlayerState() === 1; } catch (e) { return false; }
  }

  function spTime() {
    var sp = songPageCfg();
    if (sp.audio && spAudio && !spAudioBroken) return spAudio.currentTime;
    try { if (ytPlayer && ytReady) return ytPlayer.getCurrentTime(); } catch (e) {}
    return null;
  }

  function playSongPageYoutube() {
    var sp = songPageCfg();
    if (!sp.youtubeId) { showSpLink(); return; }
    ytVideo = sp.youtubeId;
    ytStart = sp.startAt > 0 ? sp.startAt : 0;
    if (ytPlayer && ytReady) {
      try {
        ytPlayer.loadVideoById({ videoId: sp.youtubeId, startSeconds: ytStart });
        ytPlayer.unMute();
        ytPlayer.setVolume(100);
        ytPlayer.playVideo();
        songStarted = true;
        watchSongPageAudio();
        return;
      } catch (e) {}
    }
    songStarted = true;
    mountYouTube(true, sp.youtubeId);
    watchSongPageAudio();
  }

  var spStopDone = false;
  var spStopWatch = null;
  var spFadeTimer = null;

  /* the clip ends on the last word: a short fade, then silence */
  function watchCardStop() {
    if (spStopWatch) window.clearInterval(spStopWatch);
    spStopDone = false;
    spStopWatch = window.setInterval(function () {
      var sp = songPageCfg();
      if (spStopDone || !(sp.stopAt > 0)) return;
      if (!(sp.audio && spAudio && !spAudioBroken)) return;
      if (spAudio.currentTime < sp.stopAt) return;
      spStopDone = true;
      window.clearInterval(spStopWatch);
      spStopWatch = null;
      var from = spAudio.volume || 1;
      var steps = 7;
      var i = 0;
      function fade() {
        i += 1;
        try { spAudio.volume = Math.max(0, from * (1 - i / steps)); } catch (e) {}
        if (i < steps) { spFadeTimer = window.setTimeout(fade, 50); return; }
        try { spAudio.pause(); spAudio.volume = from; } catch (e) {}
      }
      fade();
    }, 100);
  }

  function playSongPageSong() {
    var sp = songPageCfg();
    if (sp.audio && !spAudioBroken) {
      stopSiteSong();
      var a = spAudioEl();
      if (a.getAttribute("src") !== sp.audio) a.setAttribute("src", sp.audio);
      try { a.currentTime = sp.startAt > 0 ? sp.startAt : 0; } catch (e) {}
      a.muted = false;
      a.volume = 1;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
      watchSongPageAudio();
      watchCardStop();
      return;
    }
    playSongPageYoutube();
  }

  function watchSongPageAudio() {
    spTimers.push(window.setTimeout(function () {
      if (spPlaying()) return;
      showSpLink();
    }, 6000));
  }

  var spClock = null;

  function stopSpClock() {
    if (spClock) { window.clearTimeout(spClock); spClock = null; }
  }

  /* the words come with the song: every line starts at its own second of the audio,
     read from the player itself, so a pause or a seek takes the words with it */
  function typeSongPage() {
    var sp = songPageCfg();
    spGen += 1;
    var gen = spGen;
    stopSpClock();
    spTimers.forEach(function (t) { window.clearTimeout(t); });
    spTimers = [];
    var nodes = el.spLyrics ? [].slice.call(el.spLyrics.children) : [];
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = "";
      nodes[i].classList.remove("typing", "done");
    }
    if (el.spNext) el.spNext.hidden = true;
    if (el.spLink) el.spLink.hidden = true;

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function finishAll() {
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = sp.lines[i] ? sp.lines[i].text : "";
        nodes[i].classList.add("done");
      }
      if (el.spNext) el.spNext.hidden = false;
    }

    if (reduce || !nodes.length) { finishAll(); return; }

    var pageStart = Date.now();
    var next = 0;
    var typingNow = false;

    function startLine(i) {
      var node = nodes[i];
      var text = (sp.lines[i] && sp.lines[i].text) || "";
      next = i + 1;
      typingNow = true;
      var ci = 0;
      /* 140ms a letter, and never so slow that a line is still typing when the
         next one starts (or when the clip stops) */
      var stepMs = 140;
      var from = (sp.lines[i] && typeof sp.lines[i].at === "number") ? sp.lines[i].at + spShift : i * 6;
      var until = null;
      if (sp.lines[i + 1] && typeof sp.lines[i + 1].at === "number") until = sp.lines[i + 1].at + spShift;
      else if (sp.stopAt > 0) until = sp.stopAt;
      if (until !== null && text.length) {
        var room = (until - from) * 1000;
        if (room > 0) stepMs = Math.min(140, Math.max(45, Math.floor(room / text.length)));
      }
      node.classList.add("typing");
      function step() {
        if (gen !== spGen) return;
        ci += 1;
        node.textContent = text.slice(0, ci);
        if (ci < text.length) { spTimers.push(window.setTimeout(step, stepMs)); return; }
        node.classList.remove("typing");
        node.classList.add("done");
        typingNow = false;
      }
      step();
    }

    var audioSeen = false;
    var fallbackFrom = 0;
    var lastNow = 0;
    var stallFrom = 0;

    function clock() {
      if (gen !== spGen) return;
      var playing = spPlaying();
      var t = spTime();
      if (playing && typeof t === "number") audioSeen = true;

      /* the audio is the clock. it gets eight seconds to start; after that the page
         clock carries the words, and while it buffers or pauses the words hold still */
      var now;
      if (playing && typeof t === "number") {
        stallFrom = 0;
        now = t - sp.startAt;
      } else if (!audioSeen) {
        var waited = (Date.now() - pageStart) / 1000;
        if (waited < 8) { spClock = window.setTimeout(clock, 200); return; }
        if (!fallbackFrom) fallbackFrom = Date.now() - 8000;
        now = (Date.now() - fallbackFrom) / 1000;
      } else {
        /* the song stopped after playing (a blocked embed, a lost connection):
           the words keep going on the page clock, so the card never freezes
           without «كمّلي» */
        if (!stallFrom) stallFrom = Date.now();
        now = lastNow + (Date.now() - stallFrom) / 1000;
      }
      if (now > lastNow) lastNow = now;

      if (!typingNow && next < nodes.length) {
        var at = sp.lines[next] ? sp.lines[next].at : null;
        if (typeof at !== "number") at = next * 6;
        if (now >= at + spShift - 0.2) { startLine(next); }
      }
      if (next >= nodes.length && !typingNow) {
        if (el.spNext) el.spNext.hidden = false;
        spClock = null;
        return;
      }
      spClock = window.setTimeout(clock, 200);
    }

    spClock = window.setTimeout(clock, 250);
  }

  /* ---------------- the timing nudge: preview only ---------------- */

  var spShift = 0;
  var spTuneEls = null;
  var spTuneFlash = null;

  function spShiftText(v) {
    var s = Math.round(v * 10) / 10;
    var sign = s < 0 ? "\u2212" : (s > 0 ? "+" : "");
    return "الإزاحة: " + sign + Math.abs(s).toFixed(1) + " ث";
  }

  function loadSpShift() {
    try {
      var raw = window.localStorage.getItem("nye.spShift");
      if (raw !== null) {
        var v = parseFloat(raw);
        if (!isNaN(v)) spShift = Math.round(v * 10) / 10;
      }
    } catch (e) {}
  }

  function saveSpShift() {
    try { window.localStorage.setItem("nye.spShift", String(spShift)); } catch (e) {}
  }

  function paintSpTune() {
    if (!spTuneEls) return;
    spTuneEls.read.textContent = spShiftText(spShift);
  }

  function flashSpTune(msg) {
    if (!spTuneEls) return;
    spTuneEls.read.textContent = msg;
    if (spTuneFlash) window.clearTimeout(spTuneFlash);
    spTuneFlash = window.setTimeout(function () { spTuneFlash = null; paintSpTune(); }, 1400);
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      var box = document.createElement("textarea");
      box.value = text;
      box.setAttribute("readonly", "");
      box.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";
      document.body.appendChild(box);
      box.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(box);
      return ok;
    } catch (e) { return false; }
  }

  function nudgeSpShift(delta) {
    spShift = Math.round((spShift + delta) * 10) / 10;
    if (spShift > 30) spShift = 30;
    if (spShift < -30) spShift = -30;
    saveSpShift();
    paintSpTune();
    /* the words re-read the song from where it is now, with the new nudge */
    typeSongPage();
  }

  function buildSpTune() {
    if (spTuneEls || !el.songpage) return;
    loadSpShift();
    var bar = document.createElement("div");
    bar.className = "sp-tune";
    bar.innerHTML =
      '<button type="button" class="sp-tune-x" id="sp-tune-x" aria-label="إخفاء">&times;</button>' +
      '<span class="sp-tune-hint">حرّك لحد ما الكلام يطلع مع الغنا</span>' +
      '<span class="sp-tune-row">' +
        '<button type="button" class="sp-tune-btn" id="sp-early">بدري</button>' +
        '<span class="sp-tune-read" id="sp-read"></span>' +
        '<button type="button" class="sp-tune-btn" id="sp-late">متأخر</button>' +
      '</span>' +
      '<span class="sp-tune-row">' +
        '<button type="button" class="sp-tune-btn wide" id="sp-restart">أعد من الأول</button>' +
        '<button type="button" class="sp-tune-btn wide" id="sp-copy">نسخ الرقم</button>' +
      '</span>';
    el.songpage.appendChild(bar);
    spTuneEls = {
      bar: bar,
      read: bar.querySelector("#sp-read"),
      early: bar.querySelector("#sp-early"),
      late: bar.querySelector("#sp-late"),
      restart: bar.querySelector("#sp-restart"),
      copy: bar.querySelector("#sp-copy"),
      x: bar.querySelector("#sp-tune-x")
    };
    spTuneEls.x.addEventListener("click", function () { bar.hidden = true; });
    spTuneEls.early.addEventListener("click", function () { nudgeSpShift(-0.5); });
    spTuneEls.late.addEventListener("click", function () { nudgeSpShift(0.5); });
    spTuneEls.restart.addEventListener("click", function () {
      spShift = 0;
      saveSpShift();
      paintSpTune();
      playSongPageSong();
      typeSongPage();
    });
    spTuneEls.copy.addEventListener("click", function () {
      var txt = String(Math.round(spShift * 10) / 10);
      copyText(txt);
      flashSpTune("اتنسخ " + txt);
    });
    paintSpTune();
  }

  function showSongPage() {
    if (!el.songpage) { showEnd(); return; }
    document.body.classList.remove("is-tree", "is-countdown", "is-scene");
    document.body.classList.add("is-reveal");
    show(el.songpage);
    stepAt = stepIndex("songpage");
    paintPreviewBar();
    if (preview === "songpage") buildSpTune();
    playSongPageSong();
    typeSongPage();
  }

  /* FormSubmit answers a cross-origin fetch with a challenge that has no CORS
     headers, so the reply never reaches us. A real form post into a hidden
     frame behaves like a page load instead: the browser can clear anything in
     the way, and FormSubmit sends it on to our own sent.html, which tells us
     the message really left. */
  var noteFrame = null;

  function noteFrameEl() {
    if (noteFrame && noteFrame.parentNode) return noteFrame;
    noteFrame = document.createElement("iframe");
    noteFrame.id = "note-target";
    noteFrame.name = "note-target";
    noteFrame.setAttribute("aria-hidden", "true");
    noteFrame.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;overflow:hidden;z-index:-1";
    document.body.appendChild(noteFrame);
    return noteFrame;
  }

  var gateNotified = false;

  function notifyGateOpen() {
    var g = cfg.gateEmail || {};
    if (gateNotified || !g.on) return;
    gateNotified = true;
    postForm({
      subject: g.subject || "",
      from_name: "\u0645\u0648\u0642\u0639 \u0631\u0627\u0633 \u0627\u0644\u0633\u0646\u0629",
      message: g.message || ""
    }).catch(function () {});
  }

  function postForm(fields) {
    var payload = {};
    Object.keys(fields || {}).forEach(function (k) { payload[k] = fields[k]; });
    payload.access_key = WEB3FORMS_KEY;

    var ctrl = null;
    var opts = {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    };
    if (typeof AbortController === "function") {
      ctrl = new AbortController();
      opts.signal = ctrl.signal;
    }

    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = window.setTimeout(function () {
        if (done) return;
        done = true;
        if (ctrl) { try { ctrl.abort(); } catch (e) {} }
        reject(new Error("timeout"));
      }, 20000);

      function finish(ok, value) {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        if (ok) resolve(value);
        else reject(value instanceof Error ? value : new Error(String(value || "not delivered")));
      }

      fetch(WEB3FORMS_URL, opts).then(function (r) {
        return r.json().then(function (data) {
          var ok = !!data && (data.success === true || data.success === "true");
          if (ok) finish(true, data);
          else finish(false, new Error((data && (data.message || data.error)) || "not delivered"));
        }).catch(function () {
          finish(false, new Error("not delivered"));
        });
      }).catch(function (e) {
        finish(false, e);
      });
    });
  }

  function postNote(text) {
    var n = cfg.note || {};
    return postForm({
      subject: n.subject || "\u0631\u0633\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639",
      from_name: "\u0645\u0648\u0642\u0639 \u0631\u0627\u0633 \u0627\u0644\u0633\u0646\u0629",
      message: text
    });
  }

  function sendNote(e) {
    if (e) e.preventDefault();
    var n = cfg.note || {};
    var text = el.noteBox ? el.noteBox.value.trim() : "";
    if (noteSending || !text) { noteSync(); return; }
    noteSending = true;
    if (el.noteBox) el.noteBox.readOnly = true;
    noteStatus(n.sending || "", "");
    noteSync();
    postNote(text).then(function () {
      if (el.noteBox) {
        el.noteBox.value = "";
        if (el.noteBox.blur) el.noteBox.blur();
      }
      noteStatus(n.sent || "", "ok");
      if (el.noteAgain) el.noteAgain.hidden = false;
      /* she reads "وصلت" for a moment, then the song card opens */
      window.setTimeout(function () {
        if (el.note && !el.note.hidden) showEnd();
      }, 1800);
    }).catch(function () {
      noteStatus(n.fail || "", "err");
    }).then(function () {
      noteSending = false;
      if (el.noteBox) el.noteBox.readOnly = false;
      noteSync();
    });
  }

  /* ---------------- put it on her home screen ---------------- */

  var installPrompt = null;
  var installBound = false;

  function isStandalone() {
    try {
      if (window.matchMedia("(display-mode: standalone)").matches) return true;
      if (window.matchMedia("(display-mode: fullscreen)").matches) return true;
    } catch (e) {}
    return window.navigator.standalone === true;
  }

  function isIOS() {
    var ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    return navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1;
  }

  function showInstallChip() {
    if (!el.install) return;
    el.install.textContent = (cfg.pwa && cfg.pwa.label) || "ثبّتي التطبيق";
    el.install.hidden = isStandalone();
  }

  function openSheet(title, steps) {
    if (!el.installSheet) return;
    if (el.sheetTitle) el.sheetTitle.textContent = title || "";
    if (el.sheetSteps) el.sheetSteps.textContent = steps || "";
    if (el.sheetClose) el.sheetClose.textContent = (cfg.pwa && cfg.pwa.close) || "تمام";
    el.installSheet.hidden = false;
  }

  function closeSheet() {
    if (el.installSheet) el.installSheet.hidden = true;
  }

  function wireInstall() {
    if (installBound) return;
    installBound = true;

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      installPrompt = e;
      showInstallChip();
    });

    window.addEventListener("appinstalled", function () {
      installPrompt = null;
      if (el.install) el.install.hidden = true;
    });

    if (el.install) {
      el.install.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var p = cfg.pwa || {};
        if (installPrompt) {
          var prompt = installPrompt;
          installPrompt = null;
          try { prompt.prompt(); } catch (err) {}
          if (prompt.userChoice && prompt.userChoice.then) {
            prompt.userChoice.then(function (res) {
              if (res && res.outcome === "accepted" && el.install) el.install.hidden = true;
            }).catch(function () {});
          }
          return;
        }
        /* no browser prompt to give: show her the two taps herself */
        if (isIOS()) openSheet(p.iosTitle, p.iosSteps);
        else openSheet(p.otherTitle, p.otherSteps);
      });
    }

    if (el.sheetClose) el.sheetClose.addEventListener("click", closeSheet);
    if (el.installSheet) {
      el.installSheet.addEventListener("click", function (e) {
        if (e.target === el.installSheet) closeSheet();
      });
    }

    showInstallChip();
  }

  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    var https = location.protocol === "https:";
    var local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!https && !local) return;
    try {
      navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(function () {});
    } catch (e) {}
  }

  /* ---------------- boot ---------------- */

  function boot() {
    applyContent(false);
    endAt = new Date(cfg.meta.newYear).getTime();
    if (isNaN(endAt)) endAt = new Date("2027-01-01T00:00:00+02:00").getTime();

    /* her tap on the tree retries the song if a browser blocked the first
       attempt on the questions */
    el.tree.addEventListener("click", function () {
      lightTree();
      primeAudio();
    });
    if (el.toScratch) el.toScratch.addEventListener("click", showScratch);
    if (el.toNote) el.toNote.addEventListener("click", showTrailer);
    if (el.noteForm) el.noteForm.addEventListener("submit", sendNote);
    if (el.noteBox) el.noteBox.addEventListener("input", noteSync);
    if (el.spNext) el.spNext.addEventListener("click", showEnd);
    if (el.songpage) {
      el.songpage.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest(".sp-tune")) return;
        if (spPlaying()) return;
        playSongPageSong();
        typeSongPage();
      });
    }
    if (el.noteAgain) {
      el.noteAgain.addEventListener("click", function () {
        resetFlow();
        showTree();
        lightTree();
        stepAt = stepIndex("lit");
        paintPreviewBar();
      });
    }
    wireInstall();
    wireNumbers();
    wireThree();
    if (el.callYes) el.callYes.addEventListener("click", answerCall);
    if (el.callNo) el.callNo.addEventListener("click", declineCall);
    if (el.callRetry) el.callRetry.addEventListener("click", retryCall);
    if (el.chat) el.chat.addEventListener("click", function (e) {
      if (el.waOpen && !el.waOpen.hidden) return; /* the button has its own job */
      chatSkip();
    });
    if (el.waOpen) el.waOpen.addEventListener("click", function (e) {
      e.stopPropagation();
      startScene();
    });
    if (el.search) el.search.addEventListener("click", searchSkip);
    if (el.tr) el.tr.addEventListener("click", trailerTap);
    if (el.trNext) el.trNext.addEventListener("click", showNote);
    registerSW();
    if (el.scAgain) {
      el.scAgain.addEventListener("click", function () {
        resetFlow();
        showTree();
        lightTree();
        stepAt = stepIndex("lit");
        paintPreviewBar();
      });
    }
    el.toCountdown.addEventListener("click", function (e) {
      e.stopPropagation();
      /* a last retry on the way to the letter, still after the gift is open */
      primeAudio();
      showChat();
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

    /* the preview is his own walk-through: the clock never blocks it */
    if (preview) {
      document.body.classList.add("is-preview");
      buildPreviewBar();
      routeStep(preview, true);
      return;
    }

    if (Date.now() >= endAt) { startFireworksPage(); return; }
    startCountdown();
  }

  /* ---------------- the preview bar: six steps, one page, no reload ---------------- */

  var STEPS = [
    { key: "countdown", name: "العد التنازلي" },
    { key: "gate", name: "صندوق الهدية والكود" },
    { key: "call", name: "المكالمة" },
    { key: "search", name: "البحث" },
    { key: "numbers", name: "الأرقام" },
    { key: "ask", name: "السؤالين" },
    { key: "tree", name: "الشجرة (مطفية)" },
    { key: "lit", name: "الشجرة (منوّرة)" },
    { key: "chat", name: "الشات (وصول الرسالة)" },
    { key: "1", name: "سانتا والباب" },
    { key: "letter", name: "الرسالة" },
    { key: "scratch", name: "الكارت الأخير" },
    { key: "trailer", name: "التريلر" },
    { key: "note", name: "خانة الكلام والكارت" },
    { key: "end", name: "صفحة الختام" }
  ];
  var stepAt = 0;
  var barEls = null;

  function stepIndex(key) {
    for (var i = 0; i < STEPS.length; i++) if (STEPS[i].key === key) return i;
    return 0;
  }

  function buildPreviewBar() {
    var bar = document.createElement("div");
    bar.className = "pbar";
    bar.innerHTML =
      '<span class="pbar-tag">تجريبي</span>' +
      '<span class="pbar-name" id="pbar-name"></span>' +
      '<span class="pbar-count" id="pbar-count"></span>' +
      '<button type="button" class="pbar-btn" id="pbar-prev">رجوع</button>' +
      '<button type="button" class="pbar-btn next" id="pbar-next">التالي</button>';
    document.body.appendChild(bar);
    barEls = {
      bar: bar,
      name: document.getElementById("pbar-name"),
      count: document.getElementById("pbar-count"),
      prev: document.getElementById("pbar-prev"),
      next: document.getElementById("pbar-next")
    };
    barEls.prev.addEventListener("click", function () { goStep(-1); });
    barEls.next.addEventListener("click", function () { goStep(1); });
  }

  function paintPreviewBar() {
    if (!barEls) return;
    var step = STEPS[stepAt];
    barEls.name.textContent = step.name;
    barEls.count.textContent = (stepAt + 1) + " / " + STEPS.length;
    barEls.prev.disabled = stepAt === 0;
    barEls.next.disabled = stepAt === STEPS.length - 1;
  }

  function goStep(delta) {
    var to = stepAt + delta;
    if (to < 0 || to >= STEPS.length) return;
    routeStep(STEPS[to].key);
  }

  /* wipe every screen and every one-shot flag, so a step can be walked again */
  function resetFlow() {
    clearSceneTimers();
    scenePlaying = false;
    revealed = false;
    lit = false;
    started = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (el.scene) { el.scene.hidden = true; el.scene.className = "scene"; }
    document.body.classList.remove("is-scene", "is-reveal", "is-countdown", "is-tree");
    el.tree.classList.remove("is-lit");
    el.treeHint.classList.remove("gone", "is-gifts", "is-quiet");
    el.treeHint.textContent = cfg.tree.hint || "";
    giftsOpened = 0;
    giftSeen = {};
    var resetGifts = document.querySelectorAll(".mem.pulse");
    for (var rg = 0; rg < resetGifts.length; rg++) resetGifts[rg].classList.remove("pulse");
    el.toCountdown.hidden = true;
    if (el.toScratch) el.toScratch.hidden = true;
    if (el.toNote) el.toNote.hidden = true;
    if (el.music) { el.music.hidden = true; el.music.classList.remove("wants", "playing"); }
    gateCode = "";
    el.gateWrong.hidden = true;
    numAt = 0;
    threeAt = 0;
    if (el.three) el.three.classList.remove("in");
    stopRing();
    chatGen++;
    trGen++;
    if (trTimer) { clearTimeout(trTimer); trTimer = null; }
    spGen += 1;
    stopSpClock();
    spTimers.forEach(function (t) { clearTimeout(t); });
    spTimers = [];
    callAnswered = false;
    if (el.callBtns) el.callBtns.hidden = false;
    if (el.callRetry) el.callRetry.hidden = true;
    if (el.waOpen) el.waOpen.hidden = true;
    if (el.trNext) el.trNext.hidden = true;
    if (el.flash) { el.flash.hidden = true; el.flash.classList.remove("on"); }
    searchGen++;
    if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
    if (el.searchPill1) { el.searchPill1.hidden = true; el.searchPill1.classList.remove("in", "out"); }
    if (el.searchPill2) { el.searchPill2.hidden = true; el.searchPill2.classList.remove("in", "out"); }
  }

  function routeStep(key, first) {
    stepAt = stepIndex(key);
    paintPreviewBar();
    if (!first) resetFlow();
    loadPrivate().then(function () {
      if (key === "countdown") { startCountdown(); return; }
      if (key === "gate") { showGate(); return; }
      if (key === "call") { showCall(); return; }
      if (key === "search") { showSearch(); return; }
      if (key === "numbers") { showNumbers(); return; }
      if (key === "chat") { showChat(); return; }
      if (key === "letter") { openLetter(); return; }
      if (key === "1") { startScene(); return; }
      if (key === "trailer") { showTrailer(); return; }
      if (key === "ask") { startQuestions(); return; }
      if (key === "tree") { showTree(); return; }
      if (key === "lit") { showTree(); lightTree(); return; }
      if (key === "scratch") { showScratch(); return; }
      if (key === "note") { showNote(); return; }
      if (key === "end") { showEnd(); return; }
      resetFlow();
      openLetter();
    });
  }

  /* midnight: the clock is done, the gift box comes next */
  function afterMidnight() {
    /* the gift box comes first; her words are only fetched once the code lands */
    if (gateLocked()) { showGate(); return; }
    loadPrivate().then(function () { showNumbers(); });
  }

  var privatePromise = null;

  function loadPrivate() {
    if (privatePromise) return privatePromise;
    privatePromise = fetch("private.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data) cfg = deepMerge(cfg, data);
        applyContent(true);
        return cfg;
      })
      .catch(function () { return cfg; });
    return privatePromise;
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
          a: 0.25 + Math.random() * 0.45,
          gold: Math.random() < 0.5
        });
      }
    }

    var sprites = {};

    function makeStar(col, glow) {
      var size = 40;
      var c = document.createElement("canvas");
      c.width = c.height = size;
      var g = c.getContext("2d");
      var rg = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      rg.addColorStop(0, glow);
      rg.addColorStop(0.35, glow.replace(/[\d.]+\)$/, "0.35)"));
      rg.addColorStop(1, glow.replace(/[\d.]+\)$/, "0)"));
      g.fillStyle = rg;
      g.fillRect(0, 0, size, size);
      g.fillStyle = col;
      g.beginPath();
      var r = size * 0.34;
      g.moveTo(size / 2, size / 2 - r);
      g.quadraticCurveTo(size / 2 + r * 0.16, size / 2 - r * 0.16, size / 2 + r, size / 2);
      g.quadraticCurveTo(size / 2 + r * 0.16, size / 2 + r * 0.16, size / 2, size / 2 + r);
      g.quadraticCurveTo(size / 2 - r * 0.16, size / 2 + r * 0.16, size / 2 - r, size / 2);
      g.quadraticCurveTo(size / 2 - r * 0.16, size / 2 - r * 0.16, size / 2, size / 2 - r);
      g.fill();
      return c;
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

      if (!sprites.gold) {
        sprites.gold = makeStar("rgba(255,240,205,1)", "rgba(255,208,140,0.85)");
        sprites.white = makeStar("rgba(255,255,255,1)", "rgba(226,238,255,0.85)");
      }
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.tw += 0.014 * s.tws;
        s.y -= s.vy;
        if (s.y < -14) { s.y = h + 14; s.x = Math.random() * w; }
        var alpha = s.a * (0.55 + 0.45 * Math.sin(s.tw));
        var size = (5.5 + s.r * 11) * (0.85 + 0.25 * Math.sin(s.tw * 1.3));
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.drawImage(s.gold ? sprites.gold : sprites.white, s.x - size / 2, s.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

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
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        var sprite = f.gold ? sprites.gold : sprites.white;
        if (!sprite) continue;
        var size = 9 + f.r * 7;
        var tw = 0.68 + 0.32 * Math.sin(f.ph * 2.4);
        ctx.globalAlpha = Math.min(1, f.a * 1.5 * tw);
        ctx.drawImage(sprite, f.x - size / 2, f.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(frame);
    }

    window.__skyBurst = function () {
      burstUntil = Date.now() + 2200;
      for (var i = 0; i < 5; i++) setTimeout(shooting, i * 150);
    };

    sprites.gold = makeStar("rgba(255,236,190,1)", "rgba(255,214,150,0.85)");
    sprites.white = makeStar("rgba(255,253,248,1)", "rgba(255,248,235,0.8)");

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(frame);
  })();
  /* ---------------- fireworks at midnight ----------------
     The clock hits zero, the sky opens, the boom lands. The picture is drawn
     here on its own canvas; the sound is a real firework recording (CC0,
     freesound.org/s/336006) carried inside this file as a data URI, so the
     site still works with no network. Browsers refuse to start audio without
     a tap, so the sound unlocks on the first touch anywhere and the fireworks
     catch up as soon as it does. */
  (function fireworks() {
    var canvas = document.getElementById("fw");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, DPR = 1;
    var rockets = [], sparks = [];
    var raf = 0, lastT = 0, launchingUntil = 0, nextLaunch = 0, running = false;

    var COLORS = [
      "#ffd98a", "#e9cf9a", "#ffc46b", "#fff3d8", "#ffe6b0",
      "#ffd98a", "#e9cf9a", "#ffc46b",
      "#d4453f", "#a82634", "#8c1c2b"
    ];

    var BOOM_DATA = "data:audio/mpeg;base64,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";
    var ac = null, master = null, boomBuf = null, boomLoading = false, wantBoom = false;

    function sizeCanvas() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    sizeCanvas();
    window.addEventListener("resize", function () {
      sizeCanvas();
      if (!running) ctx.clearRect(0, 0, W, H);
    });

    function audioCtx() {
      if (ac) return ac;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ac = new AC(); } catch (e) { ac = null; }
      if (!ac) return null;
      try {
        var comp = ac.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 8;
        comp.ratio.value = 4;
        comp.attack.value = 0.004;
        comp.release.value = 0.22;
        master = ac.createGain();
        master.gain.value = 1;
        master.connect(comp);
        comp.connect(ac.destination);
      } catch (e) { master = null; }
      return ac;
    }

    function loadBoom() {
      if (boomBuf || boomLoading || !ac) return;
      boomLoading = true;
      try {
        var raw = atob(BOOM_DATA.split(",")[1]);
        var u8 = new Uint8Array(raw.length);
        for (var i = 0; i < raw.length; i++) u8[i] = raw.charCodeAt(i);
        ac.decodeAudioData(u8.buffer, function (buf) {
          boomBuf = buf;
          /* a boom still waiting on the decode lands the moment it is ready */
          if (wantBoom && running && ac && ac.state === "running") {
            if (playBoom()) wantBoom = false;
          }
        },
          function () { boomLoading = false; });
      } catch (e) { boomLoading = false; }
    }

    function playBoom() {
      if (!ac || !boomBuf || ac.state !== "running") return false;
      var src = ac.createBufferSource();
      src.buffer = boomBuf;
      src.playbackRate.value = 0.94 + Math.random() * 0.14;
      var g = ac.createGain();
      g.gain.value = 0.92;
      src.connect(g);
      g.connect(master || ac.destination);
      src.start(ac.currentTime + Math.random() * 0.02);
      return true;
    }

    /* a tap anywhere is what lets the browser make a sound later */
    function unlock() {
      var a = audioCtx();
      if (!a) return;
      loadBoom();
      if (a.state === "suspended") {
        a.resume().then(function () {
          if (wantBoom && running && playBoom()) wantBoom = false;
        }).catch(function () {});
      }
    }
    ["pointerdown", "touchstart", "mousedown", "keydown", "click"].forEach(function (ev) {
      document.addEventListener(ev, unlock, { passive: true });
    });

    function boom() {
      var a = audioCtx();
      if (!a) return false;
      loadBoom();
      if (a.state === "running" && boomBuf) return playBoom();
      wantBoom = true;
      return false;
    }

    /* a plain noise whistle as a shell climbs, no pitch, no tone */
    function whistle() {
      var a = audioCtx();
      if (!a || a.state !== "running") return;
      var t0 = a.currentTime;
      var len = Math.floor(a.sampleRate * 0.7);
      var buf = a.createBuffer(1, len, a.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var src = a.createBufferSource();
      src.buffer = buf;
      var bp = a.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 3.5;
      bp.frequency.setValueAtTime(700, t0);
      bp.frequency.exponentialRampToValueAtTime(2100, t0 + 0.6);
      var g = a.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.65);
      src.connect(bp); bp.connect(g); g.connect(master || a.destination);
      src.start(t0); src.stop(t0 + 0.7);
    }

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function launch(x, targetY, color) {
      rockets.push({
        x: x, y: H + 8,
        vx: (Math.random() - 0.5) * 26,
        vy: -(H * (0.62 + Math.random() * 0.22)),
        targetY: targetY,
        color: color || pick(COLORS),
        spark: 0
      });
      whistle();
    }

    function explode(x, y, color) {
      var count = 64 + Math.floor(Math.random() * 26);
      var power = (H / 844) * (165 + Math.random() * 105);
      var two = Math.random() < 0.34 ? pick(COLORS) : color;
      for (var i = 0; i < count; i++) {
        var a = (Math.PI * 2 * i) / count + Math.random() * 0.24;
        var speed = power * (0.5 + Math.random() * 0.7);
        sparks.push({
          x: x, y: y, px: x, py: y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 0,
          ttl: 1 + Math.random() * 0.9,
          color: Math.random() < 0.26 ? two : color,
          size: 1.6 + Math.random() * 1.7
        });
      }
      sparks.push({ x: x, y: y, px: x, py: y, vx: 0, vy: 0, life: 0, ttl: 0.22, color: "#fff6de", size: 9, flash: true });
      boom();
    }

    function frame(t) {
      if (!running) return;
      var dt = Math.min((t - lastT) / 1000, 0.05);
      lastT = t;
      var now = performance.now();

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.13)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      var i;
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 120 * dt;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.9, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 240, 205, 0.9)";
        ctx.fill();
        if (r.y <= r.targetY || r.vy >= 0) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (i = sparks.length - 1; i >= 0; i--) {
        var s = sparks[i];
        s.life += dt;
        if (s.life >= s.ttl) { sparks.splice(i, 1); continue; }
        s.px = s.x;
        s.py = s.y;
        s.vx *= (1 - 1.1 * dt);
        s.vy = s.vy * (1 - 1.1 * dt) + 210 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        var k = 1 - s.life / s.ttl;
        if (s.flash) {
          var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 46 * k + 12);
          g.addColorStop(0, "rgba(255, 246, 222, " + (0.85 * k).toFixed(3) + ")");
          g.addColorStop(1, "rgba(255, 214, 140, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 46 * k + 12, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        ctx.beginPath();
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = Math.max(0, k) * 0.95;
        ctx.lineWidth = s.size * (0.5 + k * 0.8);
        ctx.lineCap = "round";
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (now < launchingUntil && now >= nextLaunch) {
        launch(W * (0.12 + Math.random() * 0.76), H * (0.14 + Math.random() * 0.24));
        nextLaunch = now + 320 + Math.random() * 260;
      }

      if (now > launchingUntil + 2600 && !rockets.length && !sparks.length) {
        finish();
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function finish() {
      running = false;
      if (typeof window.__nyeFwDone === "function") { try { window.__nyeFwDone(); } catch (e) {} }
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      rockets = [];
      sparks = [];
      ctx.clearRect(0, 0, W, H);
      canvas.classList.remove("on");
    }

    function show() {
      if (running) return;
      running = true;
      rockets = [];
      sparks = [];
      ctx.clearRect(0, 0, W, H);
      sizeCanvas();
      canvas.classList.add("on");
      var now = performance.now();
      launchingUntil = now + 5200;
      nextLaunch = now;
      lastT = now;
      /* the first frame is already lit and already loud */
      explode(W * 0.5, H * 0.27, "#ffd98a");
      launch(W * 0.3, H * 0.24);
      launch(W * 0.72, H * 0.19);
      raf = requestAnimationFrame(frame);
    }

    /* ?test=fw - a rehearsal link for the sky before midnight. With it the show
       runs on load (or on the first tap, which is also what frees the sound),
       and a tap on the empty sky plays it again. Without the parameter not one
       line of this runs and the site behaves exactly as it always has. */
    (function testMode() {
      var m = /[?&]test=([^&#]*)/.exec(location.search);
      if (!m || m[1].indexOf("fw") !== 0) return;
      var started = false;
      function startTest() {
        if (started) return;
        started = true;
        /* the real page, not a rehearsal of the drawing */
        startFireworksPage();
        if (!boomBuf) wantBoom = true;
      }
      function onTap(e) {
        var t = e.target;
        var onControl = t && t.closest && t.closest("button,a,input,textarea,select,label");
        if (!started) { startTest(); return; }
        if (wantBoom) { if (boom()) wantBoom = false; return; }
        if (!running && !onControl) show();
      }
      document.addEventListener("pointerdown", onTap, true);
      document.addEventListener("touchstart", onTap, true);
      document.addEventListener("keydown", function () { if (!started) startTest(); }, true);
      /* let the page settle for a moment, then light it up on its own */
      setTimeout(function () { if (!started) startTest(); }, 800);
      window.__nyeFwTest = true;
    })();

    window.__nyeFw = show;
  })();

})();
