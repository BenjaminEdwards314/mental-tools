/**
 * 心理工具H5共享工具库
 * 提供：页面切换、Canvas粒子、得分计算、结果生成、分享卡片、本地存储等
 */

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

const App = {
  pages: {},
  currentPage: null,
  data: {},

  registerPage(name, element) {
    this.pages[name] = element;
  },

  goTo(name, options = {}) {
    const target = this.pages[name];
    if (!target) return;

    if (this.currentPage) {
      this.currentPage.classList.remove('active');
    }

    setTimeout(() => {
      target.classList.add('active');
      this.currentPage = target;
      if (options.onEnter) options.onEnter(target);
    }, options.delay || 300);
  },

  setData(key, value) {
    this.data[key] = value;
  },

  getData(key) {
    return this.data[key];
  }
};

// 本地存储工具
const Storage = {
  prefix: 'psych_tool_',
  set(key, value) {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch (e) {}
  },
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.prefix + key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  }
};

// 粒子系统
class ParticleSystem {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.options = {
      count: 50,
      color: 'rgba(255, 255, 255, 0.5)',
      speed: 0.5,
      size: 2,
      ...options
    };
    this.particles = [];
    this.resize();
    this.init();
    this.animate();

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth * window.devicePixelRatio;
    this.canvas.height = window.innerHeight * window.devicePixelRatio;
    this.canvas.style.width = window.innerWidth + 'px';
    this.canvas.style.height = window.innerHeight + 'px';
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.options.count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * this.options.speed,
        vy: (Math.random() - 0.5) * this.options.speed,
        size: Math.random() * this.options.size + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = this.options.color.replace('ALPHA', p.alpha);
      this.ctx.fill();
    });
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
  }
}

// 流星/粒子效果
class ShootingStars {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.options = {
      count: 3,
      color: '#ffffff',
      ...options
    };
    this.stars = [];
    this.resize();
    this.init();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth * window.devicePixelRatio;
    this.canvas.height = window.innerHeight * window.devicePixelRatio;
    this.canvas.style.width = window.innerWidth + 'px';
    this.canvas.style.height = window.innerHeight + 'px';
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  }

  init() {
    for (let i = 0; i < this.options.count; i++) {
      this.stars.push(this.createStar());
    }
  }

  createStar() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height * 0.5,
      length: Math.random() * 80 + 50,
      speed: Math.random() * 3 + 2,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
      opacity: 0,
      delay: Math.random() * 200
    };
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.stars.forEach(s => {
      if (s.delay > 0) {
        s.delay--;
        return;
      }
      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.opacity = Math.min(s.opacity + 0.02, 0.8);

      const grad = this.ctx.createLinearGradient(s.x, s.y, s.x - Math.cos(s.angle) * s.length, s.y - Math.sin(s.angle) * s.length);
      grad.addColorStop(0, `rgba(255,255,255,${s.opacity})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      this.ctx.strokeStyle = grad;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.moveTo(s.x, s.y);
      this.ctx.lineTo(s.x - Math.cos(s.angle) * s.length, s.y - Math.sin(s.angle) * s.length);
      this.ctx.stroke();

      if (s.x > this.width || s.y > this.height) {
        Object.assign(s, this.createStar());
      }
    });
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
  }
}

// 通用评分工具
const Scoring = {
  calculateAverage(answers, dimensions) {
    const scores = {};
    const counts = {};
    dimensions.forEach(d => { scores[d] = 0; counts[d] = 0; });
    answers.forEach(a => {
      if (scores[a.dimension] !== undefined) {
        scores[a.dimension] += a.score;
        counts[a.dimension]++;
      }
    });
    const result = {};
    Object.keys(scores).forEach(d => {
      result[d] = counts[d] ? scores[d] / counts[d] : 0;
    });
    return result;
  },

  totalScore(answers) {
    return answers.reduce((sum, a) => sum + a.score, 0);
  },

  normalize(value, min, max, targetMin = 0, targetMax = 100) {
    return targetMin + (value - min) / (max - min) * (targetMax - targetMin);
  }
};

// 结果分享工具
const Share = {
  generateCard(container, options) {
    const { title, type, desc, colorStart, colorEnd, icon } = options;
    container.innerHTML = `
      <div class="share-card" style="background: linear-gradient(135deg, ${colorStart}, ${colorEnd});">
        <div class="result-icon" style="font-size: 48px; margin-bottom: 16px;">${icon}</div>
        <div class="result-title">${title}</div>
        <div class="result-type">${type}</div>
        <div class="result-desc">${desc}</div>
        <div style="position: absolute; bottom: 16px; font-size: 11px; opacity: 0.6;">扫码测一测</div>
      </div>
    `;
  },

  saveImage(element) {
    // 实际项目中使用 html2canvas 或 canvas 绘制
    // 此处提供基础提示
    alert('请长按海报图片保存或点击右上角分享');
  }
};

// 音频工具（可选）
const AudioFX = {
  sounds: {},
  enabled: false,

  init() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
  },

  playTone(frequency, duration, type = 'sine') {
    if (!this.ctx) this.init();
    if (!this.enabled) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  playClick() {
    this.playTone(800, 0.1);
  },

  playSuccess() {
    this.playTone(523, 0.1);
    setTimeout(() => this.playTone(659, 0.1), 100);
    setTimeout(() => this.playTone(784, 0.2), 200);
  }
};

// 缓动函数
const Easing = {
  easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
  easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }
};

// 动画数值
function animateValue(obj, key, from, to, duration, callback) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = Easing.easeOutQuart(progress);
    const value = from + (to - from) * eased;
    obj[key] = value;
    if (callback) callback(value);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// 文本打字机效果
function typeWriter(element, text, speed = 50) {
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
  return timer;
}

// 触摸/滑动支持
function addSwipe(element, callbacks = {}) {
  let startX = 0, startY = 0, endX = 0, endY = 0;
  element.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  element.addEventListener('touchend', e => {
    endX = e.changedTouches[0].clientX;
    endY = e.changedTouches[0].clientY;
    const dx = endX - startX;
    const dy = endY - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      if (dx > 0 && callbacks.onSwipeRight) callbacks.onSwipeRight();
      else if (dx < 0 && callbacks.onSwipeLeft) callbacks.onSwipeLeft();
    }
  }, { passive: true });
}

// 初始化页面注册与背景微光粒子
document.addEventListener('DOMContentLoaded', () => {
  $$('.page').forEach(page => {
    App.registerPage(page.dataset.page, page);
  });

  // 生成微光粒子
  const sparkles = $('#sparkles');
  if (sparkles) {
    const colors = ['rgba(255,126,95,0.6)', 'rgba(0,210,255,0.5)', 'rgba(155,89,182,0.5)', 'rgba(255,204,51,0.5)', 'rgba(255,255,255,0.6)'];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('div');
      s.className = 'sparkle';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDuration = (5 + Math.random() * 6) + 's';
      s.style.animationDelay = (Math.random() * 8) + 's';
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      s.style.width = (3 + Math.random() * 4) + 'px';
      s.style.height = s.style.width;
      sparkles.appendChild(s);
    }
  }
});

// 工具导出
window.PsychTools = { $, $$, App, Storage, ParticleSystem, ShootingStars, Scoring, Share, AudioFX, Easing, animateValue, typeWriter, addSwipe };