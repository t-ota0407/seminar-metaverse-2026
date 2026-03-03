'use strict';

/* ============================================================
   他の人の会話（モックデータ）
   ============================================================ */
const MOCK_CONVERSATIONS = [
  {
    user: "今日、桜が咲き始めてた。気づいたら一人で立ち止まって見てた",
    ai:   "気づいたら見てた、ってやつ、わかる。きれいなものって足を止めさせるよな",
  },
  {
    user: "仕事でまたミスしちゃった。今日はもうしんどい",
    ai:   "そっか。でもこうして火の前まで来れたんだから、今日はよくやったよ",
  },
  {
    user: "久しぶりに昔の友達と飯食った。めちゃくちゃ笑った",
    ai:   "それはいい夜だったね。そういう時間、大事にしてほしいな",
  },
  {
    user: "最近なんか眠くてさ、ずっと眠い",
    ai:   "体が休みたがってるのかもな。今夜はゆっくりしてってよ",
  },
  {
    user: "子どもが今日、初めて自分で自転車乗れた",
    ai:   "それは見たかったな。どんな顔してた？",
  },
  {
    user: "好きな人に告白したら、ふられた",
    ai:   "そっか。それ、ちゃんと勇気あったよ。しばらくここにいなよ",
  },
  {
    user: "最近料理始めて、今日カレー作ったら意外と美味しくて",
    ai:   "手で作ったものって、なんか違うよな。次は何作る？",
  },
  {
    user: "おばあちゃんの声が聞きたくなって、久しぶりに電話した",
    ai:   "きっと向こうも嬉しかったと思うよ",
  },
  {
    user: "転職しようか、もう何ヶ月も迷ってる",
    ai:   "迷ってる時間も、答えを探してる時間だと思うよ。焦らなくていい",
  },
  {
    user: "今日、道で財布拾って届けてきた",
    ai:   "さらっとやってるのがいいな",
  },
  {
    user: "最近なんにも感動しなくなった気がして、ちょっと怖い",
    ai:   "こうして火を見てるじゃないか。感じてるよ、ちゃんと",
  },
  {
    user: "後輩がすごく成長してて、嬉しいような寂しいような",
    ai:   "それが教えるってことなんだろうな。複雑な気持ちも含めて",
  },
  {
    user: "雨の音が好きで、今日ずっと聞いてた",
    ai:   "いい時間じゃないか。何もしない時間って、案外必要なのかもな",
  },
  {
    user: "ずっと欲しかったもの、やっと買えた",
    ai:   "長く待ったものほど、手に入れた時の感じが違うよな",
  },
  {
    user: "親に感謝してるのに、うまく伝えられないんだよな",
    ai:   "伝えられなくても、思ってること自体がもう伝わってることもあるよ",
  },
  {
    user: "今日だけで三回コーヒーこぼした",
    ai:   "それはもう今日は休んでいい日だよ",
  },
  {
    user: "来月から一人暮らし始める。楽しみだけど少し怖い",
    ai:   "両方あって当然だよ。その緊張感ごと楽しんでいけそう",
  },
  {
    user: "図書館で偶然おもしろい本見つけて、一気に読んじゃった",
    ai:   "それって最高の一日じゃないか",
  },
  {
    user: "今日、空がすごくきれいで、写真撮ったけど全然伝わらなくて",
    ai:   "そういうのって、その場にいた人だけのものだよな",
  },
  {
    user: "ずっと苦手だった人と、今日初めてちゃんと話せた",
    ai:   "それ、小さくないよ。よかったね",
  },
];

class MockConversationDisplay {
  constructor() {
    this.queue   = this._shuffle([...MOCK_CONVERSATIONS]);
    this.pointer = 0;
    this.active  = [];
    this.MAX     = 2; // 同時表示の最大数
  }

  _shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  _next() {
    const conv = this.queue[this.pointer % this.queue.length];
    this.pointer++;
    // 一周したらシャッフルし直す
    if (this.pointer % this.queue.length === 0) {
      this._shuffle(this.queue);
    }
    return conv;
  }

  _position() {
    // 左ゾーン (1〜16vw) か 右ゾーン (right: 1〜16vw) をランダムに選ぶ
    const side = Math.random() < 0.5 ? 'left' : 'right';
    const xPct = 1 + Math.random() * 15;       // 1〜16 vw
    const yPct = 14 + Math.random() * 52;      // 14〜66 vh（下のinputと上端を除く）
    return { side, xPct, yPct };
  }

  show() {
    if (this.active.length >= this.MAX) return;

    const conv = this._next();
    const pos  = this._position();

    const el = document.createElement('div');
    el.className = 'mock-conversation';
    el.style.top  = `${pos.yPct}vh`;
    if (pos.side === 'left') {
      el.style.left = `${pos.xPct}vw`;
    } else {
      el.style.right = `${pos.xPct}vw`;
    }

    el.innerHTML = `
      <p class="mock-user-msg">「 ${conv.user} 」</p>
      <p class="mock-ai-msg">${conv.ai}</p>
    `;

    document.body.appendChild(el);
    this.active.push(el);

    // フェードイン
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));

    // 一定時間後にフェードアウトして削除
    const stayMs = 14000 + Math.random() * 10000; // 14〜24 秒表示
    setTimeout(() => {
      el.classList.remove('visible');
      setTimeout(() => {
        el.remove();
        this.active = this.active.filter(a => a !== el);
      }, 2200); // transition 終了後
    }, stayMs);
  }

  start() {
    const schedule = () => {
      this.show();
      const nextMs = 10000 + Math.random() * 12000; // 10〜22 秒ごとに次を出す
      setTimeout(schedule, nextMs);
    };
    // 最初の1件は 4〜8 秒後に表示
    setTimeout(schedule, 4000 + Math.random() * 4000);
  }
}

/* ============================================================
   スプラッシュ画面
   ============================================================ */
(function initSplash() {
  const splash    = document.getElementById('splash');
  const lines     = splash.querySelectorAll('.splash-line');
  const enterBtn  = document.getElementById('enter-btn');
  const scene     = document.getElementById('main-scene');
  const inputArea = document.getElementById('main-input');
  const controls  = document.getElementById('main-controls');
  const mockDisplay = new MockConversationDisplay();

  // メイン UI を最初は非表示
  scene.classList.add('ui-hidden');
  inputArea.classList.add('ui-hidden');
  controls.classList.add('ui-hidden');

  // 各行を時間差でフェードイン
  const delays = [900, 3000, 5600, 8400];
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add('visible'), delays[i]);
  });

  // ボタンを最後に表示
  setTimeout(() => enterBtn.classList.add('visible'), 11200);

  function dismissSplash() {
    // ユーザー操作のタイミングで音を開始（ブラウザの自動再生ポリシー対策）
    audio.start();

    // スプラッシュをフェードアウト
    splash.classList.add('hidden');

    // メイン UI をフェードイン
    setTimeout(() => {
      scene.classList.remove('ui-hidden');
      inputArea.classList.remove('ui-hidden');
      controls.classList.remove('ui-hidden');
      document.getElementById('user-input').focus();

      // モック会話をスプラッシュ後に開始
      mockDisplay.start();

      // スプラッシュを DOM から完全に除去
      setTimeout(() => splash.remove(), 1800);
    }, 400);
  }

  enterBtn.addEventListener('click', dismissSplash);

  // キーボードの Enter でも進める（ボタンが表示されてから）
  document.addEventListener('keydown', function onEnterKey(e) {
    if (e.key === 'Enter' && enterBtn.classList.contains('visible')) {
      document.removeEventListener('keydown', onEnterKey);
      dismissSplash();
    }
  });
})();


/* ============================================================
   星空（Canvas）
   ============================================================ */
(function initStars() {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 3200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x:       Math.random() * canvas.width,
        y:       Math.random() * canvas.height * 0.75, // 上3/4に集中
        r:       Math.random() * 1.2 + 0.2,
        alpha:   Math.random() * 0.7 + 0.2,
        speed:   Math.random() * 0.008 + 0.002,
        phase:   Math.random() * Math.PI * 2,
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      const a = s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 220, 255, ${a})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})();


/* ============================================================
   煙（Canvas）
   ============================================================ */
(function initSmoke() {
  const canvas = document.getElementById('smoke-canvas');
  const ctx = canvas.getContext('2d');
  const particles = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function getCampfireOrigin() {
    // 焚火の大まかな位置（CSS と合わせる）
    return {
      x: window.innerWidth / 2,
      y: window.innerHeight - 180,
    };
  }

  function spawnParticle() {
    const o = getCampfireOrigin();
    particles.push({
      x:   o.x + (Math.random() - 0.5) * 20,
      y:   o.y,
      vx:  (Math.random() - 0.5) * 0.4,
      vy:  -(Math.random() * 0.8 + 0.5),
      r:   Math.random() * 14 + 6,
      a:   Math.random() * 0.08 + 0.04,
      da:  -(Math.random() * 0.0008 + 0.0004),
    });
  }

  function drawSmoke() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.15) spawnParticle();

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x  += p.vx;
      p.y  += p.vy;
      p.r  += 0.12;
      p.a  += p.da;
      p.vx += (Math.random() - 0.5) * 0.04;

      if (p.a <= 0) { particles.splice(i, 1); continue; }

      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0,   `rgba(180,140,100,${p.a})`);
      g.addColorStop(1,   `rgba(80,60,40,0)`);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }
    requestAnimationFrame(drawSmoke);
  }
  requestAnimationFrame(drawSmoke);
})();


/* ============================================================
   飛び火（ember）
   ============================================================ */
(function initEmbers() {
  function spawnEmber() {
    const campfireX = window.innerWidth / 2;
    const campfireY = window.innerHeight - 175;

    const el = document.createElement('div');
    el.className = 'ember';
    const size = Math.random() * 3 + 1.5;
    el.style.width  = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left   = `${campfireX + (Math.random() - 0.5) * 30}px`;
    el.style.top    = `${campfireY}px`;

    const dx = (Math.random() - 0.5) * 120;
    const dy = -(Math.random() * 160 + 60);
    el.style.setProperty('--ex', `${dx}px`);
    el.style.setProperty('--ey', `${dy}px`);

    const dur = Math.random() * 2 + 1.5;
    el.style.animationDuration = `${dur}s`;

    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  function scheduleEmber() {
    spawnEmber();
    setTimeout(scheduleEmber, Math.random() * 600 + 200);
  }
  scheduleEmber();
})();


/* ============================================================
   焚火サウンド（Web Audio API）
   ============================================================ */
class CampfireAudio {
  constructor() {
    this.ctx      = null;
    this.masterGain = null;
    this.muted    = false;
    this.started  = false;
  }

  start() {
    if (this.started) return;
    this.started = true;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.55;
    this.masterGain.connect(this.ctx.destination);
    this._createFireBase();
    this._scheduleCrackle();
  }

  _createFireBase() {
    // ブラウンノイズをローパスフィルタで焚火らしく
    const sr   = this.ctx.sampleRate;
    const len  = sr * 4;
    const buf  = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * w) / 1.02;
      last = data[i];
      data[i] *= 3.5;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop   = true;

    const lpf = this.ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.value = 380;
    lpf.Q.value = 0.4;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.55;

    src.connect(lpf);
    lpf.connect(gain);
    gain.connect(this.masterGain);
    src.start();
  }

  _scheduleCrackle() {
    if (!this.ctx) return;
    const sr  = this.ctx.sampleRate;
    const len = Math.floor(sr * (Math.random() * 0.08 + 0.03));
    const buf = this.ctx.createBuffer(1, len, sr);
    const d   = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.15));
    }

    const src  = this.ctx.createBufferSource();
    src.buffer = buf;

    const hpf = this.ctx.createBiquadFilter();
    hpf.type = 'highpass';
    hpf.frequency.value = 900;

    const gain = this.ctx.createGain();
    gain.gain.value = Math.random() * 0.4 + 0.1;

    src.connect(hpf);
    hpf.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    setTimeout(() => this._scheduleCrackle(), Math.random() * 1800 + 400);
  }

  setMute(muted) {
    this.muted = muted;
    if (this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(
        muted ? 0 : 0.55,
        this.ctx.currentTime + 0.5
      );
    }
  }
}

const audio = new CampfireAudio();


/* ============================================================
   メッセージ表示
   ============================================================ */
const messagesEl = document.getElementById('messages');
const MAX_VISIBLE = 4; // 最大表示メッセージ数

function addMessage(userText) {
  // 古いメッセージをフェードさせる
  const existing = messagesEl.querySelectorAll('.message');
  existing.forEach(el => {
    el.classList.add('fading');
    // フェードが終わったら DOM から削除（最大数を超えた場合）
    if (existing.length >= MAX_VISIBLE) {
      setTimeout(() => el.remove(), 1500);
    }
  });

  const wrap = document.createElement('div');
  wrap.className = 'message';

  // ユーザーの言葉
  const userEl = document.createElement('p');
  userEl.className = 'msg-user';
  userEl.textContent = `「 ${userText} 」`;
  wrap.appendChild(userEl);

  // AIの返答エリア
  const aiEl = document.createElement('p');
  aiEl.className = 'msg-ai';
  wrap.appendChild(aiEl);

  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  return aiEl;
}

function showThinking(aiEl) {
  const dots = document.createElement('span');
  dots.className = 'thinking-dots';
  dots.innerHTML = '<span></span><span></span><span></span>';
  aiEl.appendChild(dots);
  return dots;
}

function appendText(aiEl, text) {
  // カーソルがあれば一旦退避
  const cursor = aiEl.querySelector('.cursor');
  if (cursor) cursor.remove();

  aiEl.appendChild(document.createTextNode(text));

  // カーソルを末尾に追加
  const cur = document.createElement('span');
  cur.className = 'cursor';
  aiEl.appendChild(cur);
}

function finishText(aiEl) {
  const cursor = aiEl.querySelector('.cursor');
  if (cursor) cursor.remove();
}


/* ============================================================
   API 呼び出し（ストリーミング SSE）
   ============================================================ */
async function sendMessage(userText) {
  const aiEl = addMessage(userText);
  const dots = showThinking(aiEl);

  let firstChunk = true;

  try {
    const response = await fetch('/chat', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ message: userText }),
    });

    if (!response.ok) throw new Error('network error');

    const reader  = response.body.getReader();
    const decoder = new TextDecoder();
    let   buffer  = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop(); // 未完結の行を保持

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const raw = line.slice(6).trim();
        if (!raw) continue;

        let data;
        try { data = JSON.parse(raw); } catch { continue; }

        if (data.error) {
          if (firstChunk) dots.remove();
          appendText(aiEl, data.error);
          finishText(aiEl);
          return;
        }

        if (data.chunk) {
          if (firstChunk) { dots.remove(); firstChunk = false; }
          appendText(aiEl, data.chunk);
          messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        if (data.done) {
          finishText(aiEl);
        }
      }
    }
  } catch (err) {
    if (firstChunk) dots.remove();
    appendText(aiEl, '焚火が揺れすぎて、声が聞こえなかったみたい。もう一度話しかけてみて。');
    finishText(aiEl);
    console.error(err);
  }
}


/* ============================================================
   UI イベント
   ============================================================ */
const inputEl  = document.getElementById('user-input');
const sendBtn  = document.getElementById('send-btn');
const muteBtn  = document.getElementById('mute-btn');
const resetBtn = document.getElementById('reset-btn');

let isSending = false;

function autoResize() {
  inputEl.style.height = 'auto';
  inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
}

async function handleSend() {
  const text = inputEl.value.trim();
  if (!text || isSending) return;

  isSending = true;
  inputEl.disabled = true;
  sendBtn.disabled = true;
  inputEl.value    = '';
  inputEl.style.height = 'auto';

  audio.start(); // すでに起動済みの場合は何もしない（念のため）

  await sendMessage(text);

  isSending = false;
  inputEl.disabled = false;
  sendBtn.disabled = false;
  inputEl.focus();
}

inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});
inputEl.addEventListener('input', autoResize);
sendBtn.addEventListener('click', handleSend);

// ミュートボタン
let muted = false;
muteBtn.addEventListener('click', () => {
  audio.start(); // 初回起動
  muted = !muted;
  audio.setMute(muted);
  document.getElementById('icon-sound-on').style.display  = muted ? 'none' : '';
  document.getElementById('icon-sound-off').style.display = muted ? '' : 'none';
});

// リセットボタン
resetBtn.addEventListener('click', async () => {
  if (!confirm('会話をリセットしますか？')) return;
  await fetch('/reset', { method: 'POST' });
  messagesEl.innerHTML = '';
});

// 最初にフォーカス
inputEl.focus();
