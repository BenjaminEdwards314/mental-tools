// 嫉妒心理诊断 H5 应用 · eq-test-h5 交互风格迁移
(function() {
  'use strict';

  const questions = [
    { id: 1, dimension: 'benign', dimensionName: '良性嫉妒', text: '看到同事获得升职机会，我会想更加努力工作以获得同样的机会。🚀' },
    { id: 2, dimension: 'benign', dimensionName: '良性嫉妒', text: '当朋友买了我也想要的东西时，我会激励自己通过努力也拥有它。🎯' },
    { id: 3, dimension: 'benign', dimensionName: '良性嫉妒', text: '看到他人的成功，我更多感受到的是动力而不是不满。🔥' },
    { id: 4, dimension: 'benign', dimensionName: '良性嫉妒', text: '他人的优秀成就会让我反思自己还可以在哪些方面提升。🪞' },
    { id: 5, dimension: 'benign', dimensionName: '良性嫉妒', text: '当看到别人获得我羡慕的东西时，我会想方设法提升自己。📈' },
    { id: 6, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '看到他人成功时，我有时会希望他们遭遇一些挫折。⚡' },
    { id: 7, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '当朋友比我更受欢迎时，我会在心里贬低他们。🌪️' },
    { id: 8, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '我有时会散布让我嫉妒的人的负面言论。🗣️' },
    { id: 9, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '看到别人比我过得好，我会感到愤愤不平。🌋' },
    { id: 10, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '当竞争对手成功时，我第一反应是怀疑他们用了不正当手段。🔍' },
    { id: 11, dimension: 'inferiority', dimensionName: '自卑驱动', text: '与成功人士相处时，我会不由自主地感到自己不够好。🌧️' },
    { id: 12, dimension: 'inferiority', dimensionName: '自卑驱动', text: '看到他人的优越条件，我会长时间陷入对自己处境的不满。🌀' },
    { id: 13, dimension: 'inferiority', dimensionName: '自卑驱动', text: '别人的成功会让我觉得自己的价值相比之下很低。🪫' },
    { id: 14, dimension: 'inferiority', dimensionName: '自卑驱动', text: '我经常觉得那些比我成功的人天生就有优势，我永远赶不上。⛰️' },
    { id: 15, dimension: 'inferiority', dimensionName: '自卑驱动', text: '看到比我条件好的人，我会感到深深的自我怀疑。🌙' },
    { id: 16, dimension: 'benign', dimensionName: '良性嫉妒', text: '总体来说，嫉妒是推动我进步的动力。✨' },
    { id: 17, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '我有时无法控制自己对他人的嫉妒情绪。⚡' },
    { id: 18, dimension: 'inferiority', dimensionName: '自卑驱动', text: '嫉妒让我更清楚地看到自己的不足。🌱' },
    { id: 19, dimension: 'benign', dimensionName: '良性嫉妒', text: '当我嫉妒时，我通常选择专注提升自己而不是关注他人。🧭' },
    { id: 20, dimension: 'malicious', dimensionName: '恶性嫉妒', text: '我会因为嫉妒而影响与他人的关系。💥' }
  ];

  const options = [
    { value: 1, label: '完全不符合', emoji: '😌' },
    { value: 2, label: '不太符合', emoji: '🤔' },
    { value: 3, label: '有时符合', emoji: '😐' },
    { value: 4, label: '比较符合', emoji: '🙂' },
    { value: 5, label: '完全符合', emoji: '🔥' }
  ];

  const dimensionConfig = {
    benign: { name: '良性嫉妒', icon: '🚀', color: '#E8844A', desc: '把羡慕转化为行动力的能力' },
    malicious: { name: '恶性嫉妒', icon: '⚡', color: '#9B59B6', desc: '嫉妒情绪中攻击与破坏倾向' },
    inferiority: { name: '自卑驱动', icon: '🌱', color: '#27AE60', desc: '嫉妒背后的自我怀疑与比较压力' }
  };

  const resultConfig = {
    benign: {
      title: '激励前行型',
      desc: '你的嫉妒更像是一台内在引擎。看到他人优秀时，你倾向于把羡慕转化为行动力，这是很珍贵的成长资源。',
      color: '#E8844A',
      tips: ['将羡慕转化为具体可执行的行动计划。', '与优秀的人建立良性竞争与合作关系。', '定期回顾自己的成长轨迹，看见进步。', '学会欣赏他人成功背后的努力与坚持。']
    },
    malicious: {
      title: '情绪风暴型',
      desc: '你的嫉妒偶尔会以强烈甚至破坏性的方式出现。这并不代表你不好，它往往是内心在保护价值感和公平感。',
      color: '#9B59B6',
      tips: ['嫉妒涌现时，先暂停并做 3 次深呼吸。', '尝试理解让你嫉妒的人背后的付出。', '找信任的人倾诉，而不是让情绪单独发酵。', '把注意力拉回自己可控的行动。']
    },
    inferiority: {
      title: '内心探索型',
      desc: '你的嫉妒更多来自自我价值感的波动。你敏锐地感知差距，也渴望成为更好的自己。温柔地看见自己，是成长的开始。',
      color: '#27AE60',
      tips: ['每天记录 3 件自己做得好的小事。', '练习与昨天的自己比较，而不是与别人比较。', '识别并温柔挑战"我永远比不上"的想法。', '尝试正念练习，减少自动化比较。']
    }
  };

  const tips = [
    '💡 小贴士：选择第一反应，不必过度分析',
    '💡 放松作答，嫉妒本身并不可耻',
    '💡 回想最近一个月的真实经历',
    '💡 诚实面对自己，结果才更有意义'
  ];

  const sparkleColors = ['#c8a864', '#b9914b', '#d9bd84', '#c79a5c'];
  const sparklesContainer = document.getElementById('sparkles');

  let currentIndex = 0;
  let answers = [];

  const screens = {
    welcome: document.getElementById('welcome-screen'),
    intro: document.getElementById('intro-screen'),
    quiz: document.getElementById('quiz-screen'),
    loading: document.getElementById('loading-screen'),
    result: document.getElementById('result-screen')
  };

  const startBtn = document.getElementById('start-btn');
  const beginBtn = document.getElementById('begin-btn');
  const backBtn = document.getElementById('back-btn');
  const progressText = document.getElementById('progress-text');
  const progressPercent = document.getElementById('progress-percent');
  const progressFill = document.getElementById('progress-fill');
  const questionNumber = document.getElementById('question-number');
  const questionDim = document.getElementById('question-dim');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options');
  const questionCard = document.getElementById('question-card');
  const tipText = document.getElementById('tip-text');
  const loadingText = document.getElementById('loading-text');
  const loadingBar = document.getElementById('loading-bar');
  const restartBtn = document.getElementById('restart-btn');
  const shareBtn = document.getElementById('share-btn');
  const shareModal = document.getElementById('share-modal');
  const closeShare = document.getElementById('close-share');
  const shareText = document.getElementById('share-text');

  // 切换页面（书本翻页过渡）
  function switchScreen(from, to) {
    from.classList.add('flip-out');
    to.classList.add('flip-pre');
    setTimeout(() => {
      from.classList.remove('active', 'flip-out');
      to.classList.remove('flip-pre');
      to.classList.add('active', 'flip-in');
    }, 120);
    setTimeout(() => {
      to.classList.remove('flip-in');
    }, 500);
  }

  startBtn.addEventListener('click', () => switchScreen(screens.welcome, screens.intro));
  beginBtn.addEventListener('click', () => {
    currentIndex = 0;
    answers = [];
    switchScreen(screens.intro, screens.quiz);
    renderQuestion();
  });

  backBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      answers.pop();
      renderQuestion('slide-right');
    }
  });

  function renderQuestion(direction) {
    const q = questions[currentIndex];
    const progress = (((currentIndex + 1) / questions.length) * 100).toFixed(0);
    progressText.textContent = `${currentIndex + 1} / ${questions.length}`;
    progressPercent.textContent = `${progress}%`;
    progressFill.style.width = `${progress}%`;

    function doRender() {
      questionNumber.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, '0')}`;
      questionDim.textContent = q.dimensionName;
      questionDim.style.background = dimensionConfig[q.dimension].color;
      questionText.textContent = q.text;
      tipText.textContent = tips[currentIndex % tips.length];
      optionsContainer.innerHTML = '';

      options.forEach((opt, idx) => {
        const el = document.createElement('div');
        el.className = 'option';
        el.innerHTML = `<div class="option-marker">${String.fromCharCode(65 + idx)}</div><div class="option-text">${opt.emoji} ${opt.label}</div>`;
        el.addEventListener('click', () => selectOption(opt.value, el));
        optionsContainer.appendChild(el);
      });
    }

    if (direction === 'slide-left' || direction === 'slide-right') {
      const outClass = direction === 'slide-left' ? 'slide-out-left' : 'slide-out-right';
      const inClass = direction === 'slide-left' ? 'slide-in-right' : 'slide-in-left';
      questionCard.classList.remove('slide-out-left', 'slide-out-right', 'slide-in-left', 'slide-in-right', 'page-turn');
      void questionCard.offsetWidth;
      questionCard.classList.add(outClass);
      setTimeout(() => {
        doRender();
        questionCard.classList.remove(outClass);
        questionCard.classList.add(inClass);
      }, 180);
      setTimeout(() => questionCard.classList.remove(inClass), 520);
    } else {
      doRender();
    }
  }

  function selectOption(value, el) {
    optionsContainer.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');

    answers.push({
      questionId: questions[currentIndex].id,
      dimension: questions[currentIndex].dimension,
      value: value
    });

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion('slide-left');
      } else {
        showLoading();
      }
    }, 350);
  }

  function showLoading() {
    switchScreen(screens.quiz, screens.loading);
    const loadingSteps = [
      { text: '正在收集情绪线索...', progress: 20 },
      { text: '计算三维嫉妒得分...', progress: 45 },
      { text: '匹配你的嫉妒类型...', progress: 70 },
      { text: '生成专属调节建议...', progress: 90 },
      { text: '分析完成！', progress: 100 }
    ];
    let step = 0;
    loadingBar.style.width = '0%';
    const interval = setInterval(() => {
      if (step >= loadingSteps.length) {
        clearInterval(interval);
        setTimeout(showResult, 420);
        return;
      }
      loadingText.textContent = loadingSteps[step].text;
      loadingBar.style.width = loadingSteps[step].progress + '%';
      step++;
    }, 400);
  }

  function calculateScores() {
    const totals = { benign: 0, malicious: 0, inferiority: 0 };
    const counts = { benign: 0, malicious: 0, inferiority: 0 };
    answers.forEach(a => {
      totals[a.dimension] += a.value;
      counts[a.dimension]++;
    });

    const dimensions = {};
    Object.keys(totals).forEach(key => {
      const avg = counts[key] ? totals[key] / counts[key] : 0;
      dimensions[key] = {
        score: parseFloat(avg.toFixed(2)),
        percent: Math.round((avg / 5) * 100),
        config: dimensionConfig[key]
      };
    });

    const dominant = Object.entries(dimensions).sort((a, b) => b[1].score - a[1].score)[0][0];
    const jealousyScore = Math.round(dimensions.malicious.percent * 0.5 + dimensions.inferiority.percent * 0.3 + dimensions.benign.percent * 0.2);
    return { jealousyScore, dimensions, dominant };
  }

  function showResult() {
    const { jealousyScore, dimensions, dominant } = calculateScores();
    const result = resultConfig[dominant];
    switchScreen(screens.loading, screens.result);

    document.getElementById('result-date').textContent = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
    animateScore(jealousyScore, result.color);
    document.getElementById('level-title').textContent = result.title;
    document.getElementById('level-desc').textContent = result.desc;
    renderDimensionCards(dimensions);
    renderRadarChart(dimensions);
    renderSuggestions(result, dominant);
    setTimeout(() => fireConfetti(result.color), 600);
  }

  function animateScore(target, color) {
    const el = document.getElementById('score-value');
    const circle = document.getElementById('score-circle');
    const circumference = 2 * Math.PI * 54;
    circle.style.strokeDashoffset = circumference;
    circle.style.filter = `drop-shadow(0 0 8px ${color})`;
    let current = 0;
    const duration = 1500;
    const startTime = performance.now();
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      current = Math.round(target * ease);
      el.textContent = current;
      circle.style.strokeDashoffset = circumference * (1 - ease * (target / 100));
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function renderDimensionCards(dimensions) {
    const container = document.getElementById('dimension-cards');
    container.innerHTML = '';
    Object.entries(dimensions).sort((a, b) => b[1].score - a[1].score).forEach(([key, data]) => {
      const card = document.createElement('div');
      card.className = 'dimension-card';
      card.innerHTML = `
        <div class="dimension-icon" style="background:${hexToRgba(data.config.color, .13)}">${data.config.icon}</div>
        <div class="dimension-info">
          <div class="dimension-name">${data.config.name}</div>
          <div class="dimension-score">${data.score}分 · ${getLevelLabel(data.percent)} · ${data.config.desc}</div>
          <div class="dimension-bar"><div class="dimension-bar-fill" style="width:0%;background:${data.config.color}" data-width="${data.percent}%"></div></div>
        </div>`;
      container.appendChild(card);
    });
    setTimeout(() => container.querySelectorAll('.dimension-bar-fill').forEach(bar => bar.style.width = bar.dataset.width), 300);
  }

  function renderRadarChart(dimensions) {
    const canvas = document.getElementById('radar-chart');
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 320;
    const height = 280;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const order = ['benign', 'malicious', 'inferiority'];
    const values = order.map(key => dimensions[key].score);
    const labels = order.map(key => dimensionConfig[key].name);
    const colors = order.map(key => dimensionConfig[key].color);
    const cx = width / 2;
    const cy = height / 2 + 6;
    const radius = Math.min(width, height) * 0.31;
    const sides = order.length;
    const angle = i => -Math.PI / 2 + i * 2 * Math.PI / sides;
    const startTime = performance.now();

    function frame(now) {
      const p = Math.min((now - startTime) / 1000, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      ctx.clearRect(0, 0, width, height);

      for (let ring = 1; ring <= 5; ring++) {
        const r = radius * ring / 5;
        ctx.beginPath();
        for (let i = 0; i <= sides; i++) {
          const a = angle(i % sides);
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = ring % 2 ? 'rgba(200, 168, 100, .06)' : 'rgba(180, 140, 80, .04)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(200, 168, 100, .28)';
        ctx.stroke();
      }

      for (let i = 0; i < sides; i++) {
        const a = angle(i);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
        ctx.strokeStyle = 'rgba(200, 168, 100, .22)';
        ctx.stroke();
      }

      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const idx = i % sides;
        const a = angle(idx);
        const r = radius * (values[idx] / 5) * ease;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, 'rgba(123,94,167,.32)');
      grad.addColorStop(1, 'rgba(232,132,74,.12)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = '#7B5EA7';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      for (let i = 0; i < sides; i++) {
        const a = angle(i);
        const r = radius * (values[i] / 5) * ease;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff8e9';
        ctx.stroke();
      }

      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < sides; i++) {
        const a = angle(i);
        const x = cx + Math.cos(a) * (radius + 34);
        const y = cy + Math.sin(a) * (radius + 28);
        ctx.fillStyle = colors[i];
        ctx.fillText(labels[i], x, y);
      }

      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderSuggestions(result, dominant) {
    const container = document.getElementById('suggestions');
    container.innerHTML = '';
    const icons = ['🌱', '✨', '💪', '📈', '🎯'];
    result.tips.forEach((text, index) => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.innerHTML = `<span class="suggestion-icon">${icons[index % icons.length]}</span><div><strong style="color:${result.color}">${resultConfig[dominant].title}</strong><p style="margin-top:4px;color:#666">${text}</p></div>`;
      container.appendChild(item);
    });
  }

  restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    answers = [];
    document.getElementById('score-circle').style.strokeDashoffset = 339.292;
    switchScreen(screens.result, screens.intro);
  });

  shareBtn.addEventListener('click', () => {
    const score = document.getElementById('score-value').textContent;
    const level = document.getElementById('level-title').textContent;
    const text = `我在嫉妒指数测试中获得了 ${score} 分，类型是「${level}」。来看看你的嫉妒会把你推向哪里吧～`;
    shareText.textContent = text;
    shareModal.classList.add('active');
    if (navigator.share) {
      navigator.share({ title: '嫉妒指数测试', text, url: window.location.href }).catch(() => {});
    }
  });
  closeShare.addEventListener('click', () => shareModal.classList.remove('active'));
  shareModal.addEventListener('click', e => { if (e.target === shareModal) shareModal.classList.remove('active'); });

  function getLevelLabel(percent) {
    if (percent >= 80) return '高';
    if (percent >= 55) return '中';
    return '低';
  }

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function fireConfetti(primaryColor) {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = [primaryColor, '#B89FCC', '#E8844A', '#C0617A', '#27AE60', '#c8a864'];
    const shapes = ['square', 'circle', 'triangle', 'heart'];
    const particles = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 3;
    for (let i = 0; i < 130; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 12 + 4;
      particles.push({
        x: centerX + (Math.random() - .5) * 100,
        y: centerY + (Math.random() - .5) * 100,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - Math.random() * 8,
        size: Math.random() * 10 + 5,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 16 - 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * .4 + .6,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        gravity: .18,
        drag: .98
      });
    }
    function drawShape(p) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
      else if (p.shape === 'triangle') { ctx.beginPath(); ctx.moveTo(0, -p.size / 2); ctx.lineTo(p.size / 2, p.size / 2); ctx.lineTo(-p.size / 2, p.size / 2); ctx.closePath(); ctx.fill(); }
      else if (p.shape === 'heart') { const s = p.size / 16; ctx.beginPath(); ctx.moveTo(0, 4*s); ctx.bezierCurveTo(-6*s,-2*s,-10*s,-4*s,-8*s,-8*s); ctx.bezierCurveTo(-6*s,-12*s,0,-10*s,0,-6*s); ctx.bezierCurveTo(0,-10*s,6*s,-12*s,8*s,-8*s); ctx.bezierCurveTo(10*s,-4*s,6*s,-2*s,0,4*s); ctx.fill(); }
      else { ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size); }
    }
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= p.drag; p.vy *= p.drag; p.rotation += p.rotationSpeed;
        if (p.y < canvas.height + 50 && p.opacity > 0) {
          active = true; p.opacity -= .003;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rotation * Math.PI) / 180); drawShape(p); ctx.restore();
        }
      });
      if (active) requestAnimationFrame(animate);
    }
    animate();
  }

  function createSparkles() {
    for (let i = 0; i < 14; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.animationDuration = (Math.random() * 6 + 5) + 's';
      sparkle.style.animationDelay = Math.random() * 8 + 's';
      sparkle.style.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      const size = Math.random() * 5 + 3;
      sparkle.style.width = size + 'px';
      sparkle.style.height = size + 'px';
      sparklesContainer.appendChild(sparkle);
    }
  }

  function initTilt() {
    document.querySelectorAll('.card, .result-card').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  function initParallax() {
    const bgShapes = document.querySelector('.bg-shapes');
    const handler = (clientX, clientY) => {
      const x = (clientX / window.innerWidth - .5) * 30;
      const y = (clientY / window.innerHeight - .5) * 30;
      bgShapes.style.transform = `translate(${x}px, ${y}px)`;
    };
    document.addEventListener('mousemove', e => handler(e.clientX, e.clientY));
    document.addEventListener('touchmove', e => { if (e.touches[0]) handler(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  }

  createSparkles();
  initTilt();
  initParallax();

  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) e.preventDefault();
    lastTouchEnd = now;
  }, false);
})();
