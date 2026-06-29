/**
 * 心理工具H5统一游戏引擎
 * 支持：多维度测评、动态视觉反馈、雷达图/坐标图/电池图/仪表盘等结果展示、分享海报
 */

const ToolEngine = {
  config: null,
  answers: [],
  current: 0,
  particles: null,

  init(config) {
    this.config = config;
    this.answers = [];
    this.current = 0;
    this.registerPages();
    this.initBackground();
  },

  registerPages() {
    document.querySelectorAll('.page').forEach(page => {
      App.registerPage(page.dataset.page, page);
    });
  },

  initBackground() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas || !this.config.particleColor) return;
    if (this.particles) this.particles.destroy();
    this.particles = new ParticleSystem(canvas, {
      count: this.config.particleCount || 55,
      color: this.config.particleColor,
      speed: this.config.particleSpeed || 0.6,
      size: this.config.particleSize || 2.5
    });
  },

  start() {
    this.answers = [];
    this.current = 0;
    this.initBackground();
    App.goTo('quiz');
    this.renderQuestion();
  },

  renderQuestion() {
    const q = this.config.questions[this.current];
    $('#currentQ').textContent = this.current + 1;
    $('#totalQ').textContent = this.config.questions.length;
    $('#questionText').textContent = q.text;
    $('#progressFill').style.width = ((this.current / this.config.questions.length) * 100) + '%';

    const container = $('#optionsContainer');
    container.innerHTML = '';
    q.opts.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'option fade-in';
      div.style.animationDelay = (i * 0.05) + 's';
      div.textContent = opt;
      div.onclick = () => this.select(i + 1, div);
      container.appendChild(div);
    });

    this.updateVisual();
  },

  select(score, el) {
    el.classList.add('selected');
    const q = this.config.questions[this.current];
    this.answers.push({ dimension: q.dim, score: score });
    setTimeout(() => {
      this.current++;
      if (this.current < this.config.questions.length) this.renderQuestion();
      else this.showResult();
    }, 350);
  },

  updateVisual() {
    const container = $('#visualContainer');
    if (!container || !this.config.visualUpdater) return;
    this.config.visualUpdater(container, this.current, this.config.questions.length, this.config);
  },

  calcScores() {
    const s = {};
    this.config.dimKeys.forEach(k => s[k] = { sum: 0, count: 0 });
    this.answers.forEach(a => {
      if (s[a.dimension]) { s[a.dimension].sum += a.score; s[a.dimension].count++; }
    });
    const out = {};
    let total = 0;
    this.config.dimKeys.forEach(k => {
      out[k] = s[k].count ? (s[k].sum / s[k].count) * 20 : 0;
      total += out[k];
    });
    return { dims: out, total: total / this.config.dimKeys.length };
  },

  showResult() {
    const res = this.calcScores();
    const total = res.total;
    let result = this.config.results[0];
    for (let r of this.config.results) {
      if (total >= r.min) { result = r; break; }
    }
    $('#resultBadge').textContent = result.badge;
    $('#resultType').textContent = result.type;
    $('#resultScore').textContent = Math.round(total);
    $('#resultDesc').textContent = result.desc;
    $('#suggestions').innerHTML = (result.suggestions || []).map(s =>
      `<div class="suggestion-item"><span class="suggestion-icon">✓</span><span>${s}</span></div>`
    ).join('');
    this.config.chartDrawer(res.dims, this.config);
    App.goTo('result');
  },

  share() {
    const modal = $('#shareModal');
    modal.classList.add('show');
    const type = $('#resultType').textContent;
    const score = $('#resultScore').textContent;
    Share.generateCard($('#shareCard'), {
      title: '我的测评结果',
      type: type,
      desc: `测评得分 ${score} 分 — 来测测你的${this.config.name}`,
      colorStart: this.config.primary + '66',
      colorEnd: this.config.secondary + '44',
      icon: this.config.icon
    });
  },

  closeShare() { $('#shareModal').classList.remove('show'); },
  restart() { App.goTo('home'); }
};

// 可视化更新器集合
ToolEngine.visuals = {
  themeIcon(container, current, total, config) {
    container.innerHTML = `<div class="theme-icon">${config.icon}</div>`;
  },
  battery(container, current, total, config) {
    const pct = (current / total) * 100;
    container.innerHTML = `<div class="battery"><div class="battery-fill" style="width:${pct}%"></div></div>`;
  },
  volcano(container, current, total, config) {
    const op = current / total;
    container.innerHTML = `<div class="volcano">${config.icon}<div class="smoke" style="opacity:${op}"></div></div>`;
  },
  pot(container, current, total, config) {
    const op = current / total;
    container.innerHTML = `<div class="pot">${config.icon}<div class="steam" style="opacity:${op}"></div></div>`;
  },
  heart(container, current, total, config) {
    container.innerHTML = `<div class="heart-beat">${config.icon}</div>`;
  },
  planet(container, current, total, config) {
    container.innerHTML = `<div class="planet">${config.icon}</div>`;
  },
  weather(container, current, total, config) {
    const icons = ['☀️', '🌤', '☁️', '🌧', '⛈'];
    const idx = Math.min(4, Math.floor((current / total) * 5));
    container.innerHTML = `<div class="weather-icon">${icons[idx]}</div>`;
  }
};

// 图表绘制器集合
ToolEngine.charts = {
  radar(dims, config) {
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, 300, 300);
    const cx = 150, cy = 150, r = 90;
    const labels = config.labels;
    const values = config.dimKeys.map(k => dims[k]);
    const n = labels.length;
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    for (let k = 1; k <= 4; k++) {
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + Math.PI * 2 * i / n;
        const x = cx + Math.cos(a) * r * k / 4, y = cy + Math.sin(a) * r * k / 4;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.stroke();
    }
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * 2 * i / n;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], cx + Math.cos(a) * (r + 22), cy + Math.sin(a) * (r + 22));
    }
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * 2 * i / n;
      const v = values[i] / 100;
      const x = cx + Math.cos(a) * r * v, y = cy + Math.sin(a) * r * v;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = config.primary + '33'; ctx.fill();
    ctx.strokeStyle = config.primary; ctx.lineWidth = 2; ctx.stroke();
    values.forEach((v, i) => {
      const a = -Math.PI / 2 + Math.PI * 2 * i / n;
      const x = cx + Math.cos(a) * r * (v / 100), y = cy + Math.sin(a) * r * (v / 100);
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fillStyle = config.accent; ctx.fill();
    });
  },
  axis(dims, config) {
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, 300, 300);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(30, 150); ctx.lineTo(270, 150); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(150, 30); ctx.lineTo(150, 270); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(config.labels[0], 150, 25);
    ctx.fillText(config.labels[1], 150, 290);
    ctx.fillStyle = config.accent; ctx.beginPath(); ctx.arc(150, 150, 6, 0, Math.PI * 2); ctx.fill();
    const na = dims[config.dimKeys[0]], si = dims[config.dimKeys[1]];
    const px = 30 + (na / 100) * 240, py = 270 - (si / 100) * 240;
    ctx.fillStyle = config.primary; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    ctx.font = '12px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText('NA: ' + Math.round(na), px, py - 12); ctx.fillText('SI: ' + Math.round(si), px, py + 20);
  },
  battery(dims, config) {
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, 300, 300);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4;
    ctx.strokeRect(70, 100, 160, 80); ctx.fillRect(230, 120, 20, 40);
    const v = Object.values(dims).reduce((a, b) => a + b, 0) / Object.values(dims).length;
    ctx.fillStyle = v > 60 ? '#4caf50' : v > 40 ? '#ffeb3b' : '#f44336';
    ctx.fillRect(74, 104, v / 100 * 152, 72);
    ctx.fillStyle = '#fff'; ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(v) + '% 电量', 150, 220);
  },
  pressure(dims, config) {
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, 300, 300);
    const v = Object.values(dims).reduce((a, b) => a + b, 0) / Object.values(dims).length;
    ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(150, 150, 100, Math.PI, 0); ctx.fill();
    ctx.fillStyle = config.primary; ctx.beginPath(); ctx.arc(150, 150, 100, Math.PI, Math.PI + (v / 100) * Math.PI); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '24px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(v), 150, 150);
  },
  icon(dims, config) {
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, 300, 300);
    ctx.font = '100px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(config.icon, 150, 160);
    ctx.font = '18px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText('测评结果可视化', 150, 220);
  }
};

window.ToolEngine = ToolEngine;
