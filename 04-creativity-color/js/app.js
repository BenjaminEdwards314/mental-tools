// 创造力颜色测试 H5 应用
(function() {
  'use strict';

  const questions = [{"dim": "imagination", "text": "看到天边的云朵时，你常常能把它联想成各种有趣的形象。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 1, "emoji": "🌈"}, {"dim": "imagination", "text": "你喜欢在脑海中构建幻想故事或场景。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 2, "emoji": "☁️"}, {"dim": "imagination", "text": "听别人讲故事时，你的脑中会自然地浮现出生动的画面。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 3, "emoji": "🎭"}, {"dim": "imagination", "text": "你经常会在发呆时产生天马行空的念头，并觉得很有趣。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 4, "emoji": "🌟"}, {"dim": "curiosity", "text": "遇到不懂的事情，你会立刻搜索或询问，不会轻易放过。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 5, "emoji": "🔍"}, {"dim": "curiosity", "text": "你对习以为常的事情也经常冒出「为什么会这样」的疑问。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 6, "emoji": "❓"}, {"dim": "curiosity", "text": "你乐于花时间了解一个完全陌生的领域。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 7, "emoji": "🧭"}, {"dim": "curiosity", "text": "当别人分享你不知道的信息时，你会产生强烈的求知欲。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 8, "emoji": "🎓"}, {"dim": "risk", "text": "你愿意尝试结果不确定的新事物，即使有可能失败。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 9, "emoji": "🚀"}, {"dim": "risk", "text": "在讨论中，你不怕提出和大家不同的观点。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 10, "emoji": "🎲"}, {"dim": "risk", "text": "比起按老办法做事，你更愿意用没试过的思路试试看。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 11, "emoji": "🌊"}, {"dim": "risk", "text": "面对一个有风险但可能带来突破的选择，你倾向于尝试。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 12, "emoji": "🪂"}, {"dim": "challenge", "text": "面对一个复杂的问题，你会努力拆解并逐步攻克。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 13, "emoji": "🧗"}, {"dim": "challenge", "text": "你享受解决困难问题后那种成就感。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 14, "emoji": "🏔️"}, {"dim": "challenge", "text": "别人觉得棘手的任务，反而会激发你的兴趣。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 15, "emoji": "⚡"}, {"dim": "challenge", "text": "即使一个问题暂时没有头绪，你也会持续寻找突破点。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 16, "emoji": "🏆"}, {"dim": "originality", "text": "同一个问题，你常常能想到和身边人不一样的解决思路。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 17, "emoji": "💡"}, {"dim": "originality", "text": "你不太喜欢照搬现成的方法，总会想加入自己的改进。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 18, "emoji": "🎨"}, {"dim": "originality", "text": "身边的人常说你的想法比较独特。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 19, "emoji": "✨"}, {"dim": "originality", "text": "你经常能把两个看似不相关的概念，组合出一个新想法。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 20, "emoji": "🧩"}];

  const options = [
    { value: 1, label: '完全不符合', emoji: '😕' },
    { value: 2, label: '不太符合', emoji: '🤔' },
    { value: 3, label: '一般', emoji: '😐' },
    { value: 4, label: '比较符合', emoji: '🙂' },
    { value: 5, label: '非常符合', emoji: '😊' }
  ];

  const dimensionConfig = {"imagination": {"name": "想象力", "icon": "🌈", "color": "#2E7D9B", "desc": "想象力"}, "curiosity": {"name": "好奇心", "icon": "🔍", "color": "#5FB5C9", "desc": "好奇心"}, "risk": {"name": "冒险性", "icon": "🚀", "color": "#4CAF50", "desc": "冒险性"}, "challenge": {"name": "挑战性", "icon": "🧗", "color": "#FF9800", "desc": "挑战性"}, "originality": {"name": "独创性", "icon": "💡", "color": "#E91E63", "desc": "独创性"}};

  const levelConfig = [{"min": 81, "title": "星空幻想家", "desc": "你的想象力如银河般辽阔，善于构建新世界。", "color": "#4CAF50"}, {"min": 61, "title": "深海探索者", "desc": "你拥有强烈的好奇心，总在追问为什么。", "color": "#66BB6A"}, {"min": 41, "title": "烈焰探险家", "desc": "你敢于冒险，愿意跳出舒适区尝试新事物。", "color": "#81C784"}, {"min": 0, "title": "森林造梦师", "desc": "你的创造力独特而温和，擅长组合与再创造。", "color": "#FF9800"}];

  const suggestions = {"imagination": ["每天花 5 分钟做'联想练习'：看到一个物品，想 5 种不同的用途。", "尝试用图片、音乐或涂鸦表达一个想法，而不是只用文字。"], "curiosity": ["每周探索一个你不熟悉的话题，哪怕只花 10 分钟了解。", "把'我不知道'当作开启探索的信号，而不是挫折。"], "risk": ["每周做一件结果不确定的小事，比如走一条没走过的路。", "把'试错'看作数据收集而非失败，记录下每次尝试的收获。"], "challenge": ["面对难题时，先拆解为 3 个小步骤，逐个击破。", "给自己设定一个稍微有难度的小目标，享受突破的过程。"], "originality": ["在现有方案上主动问'还能怎样做得不同'，养成改良习惯。", "记录你的奇思妙想，哪怕暂时无法实现，先储存创意。"]};

  const tips = [
    '💡 小贴士：选择第一反应，不必过度思考',
    '💡 放松作答，没有标准答案',
    '💡 回想最近一个月的真实经历',
    '💡 诚实面对自己，结果才更有意义'
  ];

  const sparklesContainer = document.getElementById('sparkles');
  const sparkleColors = ['#5FB5C9', '#d9bd84', '#c79a5c', '#cdb074', '#b8884c', '#ffffff'];

  let currentIndex = 0;
  let answers = [];
  let chart = null;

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
    const progress = (((currentIndex + 1) / questions.length) * 100).toFixed(0);
    progressText.textContent = `${currentIndex + 1} / ${questions.length}`;
    progressPercent.textContent = `${progress}%`;
    progressFill.style.width = `${progress}%`;

    function doRender() {
      questionNumber.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, '0')}`;
      const q = questions[currentIndex];
      questionText.textContent = q.text + (q.emoji ? ' ' + q.emoji : '');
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
    answers.push({ questionId: questions[currentIndex].id || currentIndex + 1, dimension: questions[currentIndex].dim, value: value });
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
      { text: '正在收集答题数据...', progress: 20 },
      { text: '计算各维度得分...', progress: 45 },
      { text: '生成你的专属画像...', progress: 70 },
      { text: '正在生成成长建议...', progress: 90 },
      { text: '分析完成！', progress: 100 }
    ];
    let step = 0;
    const interval = setInterval(() => {
      if (step >= loadingSteps.length) {
        clearInterval(interval);
        setTimeout(showResult, 400);
        return;
      }
      loadingText.textContent = loadingSteps[step].text;
      loadingBar.style.width = loadingSteps[step].progress + '%';
      step++;
    }, 400);
  }

  function calculateScores() {
    const dimensionScores = {};
    const dimensionCounts = {};
    answers.forEach(a => {
      if (!dimensionScores[a.dimension]) { dimensionScores[a.dimension] = 0; dimensionCounts[a.dimension] = 0; }
      dimensionScores[a.dimension] += a.value;
      dimensionCounts[a.dimension]++;
    });
    const result = {};
    let total = 0;
    Object.keys(dimensionScores).forEach(key => {
      const avg = dimensionScores[key] / dimensionCounts[key];
      result[key] = { score: parseFloat(avg.toFixed(2)), percent: Math.round((avg / 5) * 100), config: dimensionConfig[key] };
      total += avg;
    });
    const totalScore = Math.round((total / Object.keys(dimensionScores).length) * 20);
    return { totalScore, dimensions: result };
  }

  function showResult() {
    const { totalScore, dimensions } = calculateScores();
    const level = levelConfig.find(l => totalScore >= l.min);
    switchScreen(screens.loading, screens.result);
    document.getElementById('result-date').textContent = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
    animateScore(totalScore);
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('level-desc').textContent = level.desc;

    const scoreCircle = document.getElementById('score-circle');
    scoreCircle.parentElement.querySelectorAll('defs').forEach(d => d.remove());
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'scoreGradient');
    gradient.setAttribute('x1', '0%'); gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%'); gradient.setAttribute('y2', '100%');
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%'); stop1.setAttribute('stop-color', level.color || '#2E7D9B');
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%'); stop2.setAttribute('stop-color', '#5FB5C9');
    gradient.appendChild(stop1); gradient.appendChild(stop2); defs.appendChild(gradient);
    scoreCircle.parentElement.insertBefore(defs, scoreCircle);

    renderDimensionCards(dimensions);
    renderRadarChart(dimensions);
    renderSuggestions(dimensions);
    setTimeout(() => fireConfetti(), 600);
  }

  function animateScore(target) {
    const el = document.getElementById('score-value');
    const circle = document.getElementById('score-circle');
    const circumference = 2 * Math.PI * 54;
    let current = 0;
    const duration = 1500;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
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
    const sorted = Object.entries(dimensions).sort((a, b) => b[1].score - a[1].score);
    sorted.forEach(([key, data]) => {
      const card = document.createElement('div');
      card.className = 'dimension-card';
      card.innerHTML = `
        <div class="dimension-icon" style="background: ${hexToRgba(data.config.color, 0.12)}">${data.config.icon}</div>
        <div class="dimension-info">
          <div class="dimension-name">${data.config.name}</div>
          <div class="dimension-score">${data.score}分 · ${getLevelLabel(data.percent)}</div>
          <div class="dimension-bar"><div class="dimension-bar-fill" style="width: 0%; background: ${data.config.color}" data-width="${data.percent}%"></div></div>
        </div>`;
      container.appendChild(card);
    });
    setTimeout(() => {
      container.querySelectorAll('.dimension-bar-fill').forEach(bar => { bar.style.width = bar.dataset.width; });
    }, 300);
  }

  function renderRadarChart(dimensions) {
    const chartDom = document.getElementById('radar-chart');
    if (chart) chart.dispose();
    chart = echarts.init(chartDom);
    const order = ["imagination", "curiosity", "risk", "challenge", "originality"];
    const indicator = order.map(key => ({ name: dimensionConfig[key].name, max: 5, color: '#666' }));
    const values = order.map(key => dimensions[key].score);
    const option = {
      radar: {
        indicator: indicator, radius: '65%', center: ['50%', '50%'], splitNumber: 5,
        axisName: { fontSize: 12, color: '#666' },
        splitArea: { areaStyle: { color: ['rgba(46,125,155,0.02)', 'rgba(46,125,155,0.05)', 'rgba(46,125,155,0.08)', 'rgba(46,125,155,0.11)', 'rgba(46,125,155,0.14)'] } },
        axisLine: { lineStyle: { color: 'rgba(46,125,155,0.2)' } },
        splitLine: { lineStyle: { color: 'rgba(46,125,155,0.2)' } }
      },
      series: [{
        type: 'radar',
        data: [{
          value: values, name: '创造力测验',
          areaStyle: { color: 'rgba(46,125,155,0.25)' },
          lineStyle: { color: '#2E7D9B', width: 2 },
          itemStyle: { color: '#2E7D9B', borderColor: '#fff', borderWidth: 2 },
          label: { show: true, formatter: '{c}', color: '#2E7D9B', fontSize: 12, fontWeight: 'bold' }
        }]
      }]
    };
    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
  }

  function renderSuggestions(dimensions) {
    const container = document.getElementById('suggestions');
    container.innerHTML = '';
    const sorted = Object.entries(dimensions).sort((a, b) => a[1].score - b[1].score).slice(0, 2);
    const icons = ['🌱', '✨', '💪', '📈', '🎯'];
    let iconIndex = 0;
    sorted.forEach(([key, data]) => {
      const list = suggestions[key] || [`多关注${data.config.name}相关的积极体验`, '尝试把测评结果分享给朋友，一起讨论', '每天记录一个小进步，持续观察变化'];
      list.forEach(text => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `<span class="suggestion-icon">${icons[iconIndex % icons.length]}</span><div><strong style="color:${data.config.color}">${data.config.name}</strong><p style="margin-top:4px;color:#666">${text}</p></div>`;
        container.appendChild(item);
        iconIndex++;
      });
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
    const text = `我在创造力测评中获得了 ${score}，被评为「${level}」！快来测测吧～`;
    shareText.textContent = text;
    shareModal.classList.add('active');
    if (navigator.share) {
      navigator.share({ title: '创造力测验', text: text, url: window.location.href }).catch(() => {});
    }
  });

  closeShare.addEventListener('click', () => { shareModal.classList.remove('active'); });
  shareModal.addEventListener('click', (e) => { if (e.target === shareModal) shareModal.classList.remove('active'); });

  function getLevelLabel(percent) {
    if (percent >= 90) return '卓越';
    if (percent >= 80) return '优秀';
    if (percent >= 70) return '良好';
    if (percent >= 60) return '中等';
    if (percent >= 40) return '待提升';
    return '需关注';
  }

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#2E7D9B', '#5FB5C9', '#4CAF50', '#d9bd84', '#c79a5c', '#cdb074'];
    const shapes = ['square', 'circle', 'triangle', 'heart'];
    const particles = [];
    const particleCount = 140;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 3;
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 12 + 4;
      particles.push({
        x: centerX + (Math.random() - 0.5) * 100, y: centerY + (Math.random() - 0.5) * 100,
        vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity - Math.random() * 8,
        size: Math.random() * 10 + 5, rotation: Math.random() * 360, rotationSpeed: Math.random() * 16 - 8, rotationAxis: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)], opacity: Math.random() * 0.4 + 0.6,
        shape: shapes[Math.floor(Math.random() * shapes.length)], gravity: 0.18, drag: 0.98, glitter: Math.random() > 0.6
      });
    }

    function drawShape(ctx, p) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      switch (p.shape) {
        case 'circle': ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); break;
        case 'triangle': ctx.beginPath(); ctx.moveTo(0, -p.size / 2); ctx.lineTo(p.size / 2, p.size / 2); ctx.lineTo(-p.size / 2, p.size / 2); ctx.closePath(); ctx.fill(); break;
        case 'heart':
          const s = p.size / 16;
          ctx.beginPath(); ctx.moveTo(0, 4 * s); ctx.bezierCurveTo(-6 * s, -2 * s, -10 * s, -4 * s, -8 * s, -8 * s); ctx.bezierCurveTo(-6 * s, -12 * s, 0, -10 * s, 0, -6 * s); ctx.bezierCurveTo(0, -10 * s, 6 * s, -12 * s, 8 * s, -8 * s); ctx.bezierCurveTo(10 * s, -4 * s, 6 * s, -2 * s, 0, 4 * s); ctx.fill(); break;
        default: ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      }
      if (p.glitter) { ctx.globalAlpha = 0.9; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.size / 4, -p.size / 4, p.size / 8, 0, Math.PI * 2); ctx.fill(); }
    }

    let animationId;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= p.drag; p.vy *= p.drag; p.rotation += p.rotationSpeed;
        if (p.y < canvas.height + 50 && p.opacity > 0) {
          active = true; p.opacity -= 0.003;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rotation * Math.PI) / 180); ctx.scale(1, Math.cos((p.rotationAxis + p.rotation) * Math.PI / 180) * 0.4 + 0.6); drawShape(ctx, p); ctx.restore();
        }
      });
      if (active) animationId = requestAnimationFrame(animate); else cancelAnimationFrame(animationId);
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
  createSparkles();

  function initTilt() {
    document.querySelectorAll('.card, .result-card').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }
  initTilt();

  function initParallax() {
    const bgShapes = document.querySelector('.bg-shapes');
    if (!bgShapes) return;
    const handler = (clientX, clientY) => {
      const x = (clientX / window.innerWidth - 0.5) * 30;
      const y = (clientY / window.innerHeight - 0.5) * 30;
      bgShapes.style.transform = `translate(${x}px, ${y}px)`;
    };
    document.addEventListener('mousemove', (e) => handler(e.clientX, e.clientY));
    document.addEventListener('touchmove', (e) => { if (e.touches[0]) handler(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  }
  initParallax();

  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) e.preventDefault();
    lastTouchEnd = now;
  }, false);
})();
