// 强迫症等级测试 H5 应用
(function() {
  'use strict';

  const questions = [{"dim": "order", "text": "你的桌面或常用物品必须按固定的方式摆放。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 1, "emoji": "📐"}, {"dim": "order", "text": "如果物品不在它该在的位置，你会有不舒服的感觉。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 2, "emoji": "🗂️"}, {"dim": "order", "text": "你做事情有自己的一套顺序，一旦被打乱会感到烦躁。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 3, "emoji": "📋"}, {"dim": "order", "text": "你对自己生活中的很多细节有严格的分类和摆放标准。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 4, "emoji": "🧮"}, {"dim": "repeat", "text": "你出门后会反复回去确认门是否锁好或电器是否关闭。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 5, "emoji": "🔄"}, {"dim": "repeat", "text": "有些行为你会不自觉地重复多次才能安心。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 6, "emoji": "🔁"}, {"dim": "repeat", "text": "即使明确知道一件事已经办妥了，你还是会再核查一遍。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 7, "emoji": "🔂"}, {"dim": "repeat", "text": "你发现自己在压力大时，重复行为会明显增多。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 8, "emoji": "🪞"}, {"dim": "perfect", "text": "你对交付的成果要求很高，很难容忍其中存在瑕疵。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 9, "emoji": "✨"}, {"dim": "perfect", "text": "一件事如果没有做到你理想的标准，你会反复修改打磨。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 10, "emoji": "🔍"}, {"dim": "perfect", "text": "你觉得事情差不多就行是难以接受的，总想做到极致。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 11, "emoji": "🏆"}, {"dim": "perfect", "text": "做决定时你常常反复比较，担心选不到最优方案。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 12, "emoji": "💎"}, {"dim": "clean", "text": "你每天会洗很多次手，总觉得手上不够干净。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 13, "emoji": "🧼"}, {"dim": "clean", "text": "接触公共物品（如扶手、门把）后，你立刻有清洁的冲动。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 14, "emoji": "🧽"}, {"dim": "clean", "text": "你对居住环境的清洁标准比身边大多数人要高。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 15, "emoji": "🧹"}, {"dim": "clean", "text": "你对外卖、餐厅等外食卫生状态有超出常人的敏感度。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 16, "emoji": "🫧"}, {"dim": "check", "text": "出门前你会反复确认是否带齐了所有必要物品。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 17, "emoji": "✔️"}, {"dim": "check", "text": "发送消息或邮件前，你会多次预览检查内容是否有误。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 18, "emoji": "📋"}, {"dim": "check", "text": "对待重要事务，你习惯反复核对以确保万无一失。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 19, "emoji": "🔐"}, {"dim": "check", "text": "你常常在睡前回想白天的事，检查有没有遗漏或做错的地方。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"], "id": 20, "emoji": "🔒"}];

  const options = [
    { value: 1, label: '完全不符合', emoji: '😕' },
    { value: 2, label: '不太符合', emoji: '🤔' },
    { value: 3, label: '一般', emoji: '😐' },
    { value: 4, label: '比较符合', emoji: '🙂' },
    { value: 5, label: '非常符合', emoji: '😊' }
  ];

  const dimensionConfig = {"order": {"name": "秩序需求", "icon": "📐", "color": "#2E7D9B", "desc": "秩序需求"}, "repeat": {"name": "重复行为", "icon": "🔄", "color": "#5FB5C9", "desc": "重复行为"}, "perfect": {"name": "完美主义", "icon": "✨", "color": "#4CAF50", "desc": "完美主义"}, "clean": {"name": "清洁偏好", "icon": "🧼", "color": "#FF9800", "desc": "清洁偏好"}, "check": {"name": "检查确认", "icon": "✔️", "color": "#E91E63", "desc": "检查确认"}};

  const levelConfig = [{"min": 81, "title": "完美细节控", "desc": "你对细节有极高的掌控欲，秩序感很强。", "color": "#4CAF50"}, {"min": 61, "title": "秩序艺术家", "desc": "你喜欢有序，但不排斥生活中的小意外。", "color": "#66BB6A"}, {"min": 41, "title": "温柔秩序派", "desc": "你追求有序，但懂得灵活处理。", "color": "#81C784"}, {"min": 0, "title": "随性自由派", "desc": "你灵活开放，乐于接受生活中的变化。", "color": "#FF9800"}];

  const suggestions = {"order": ["允许生活中 5% 的事物处于'不完美但可接受'的状态。", "给常用物品设定一个合理摆放区域，不必精确到毫米。"], "repeat": ["检查完毕时对自己说'好了，已经完成了'，强化完成的信号。", "把重复检查的次数记下来，每周尝试减少一次。"], "perfect": ["给任务设一个'完成即好'的时间限制，到期就交付不过度打磨。", "区分'重要的完美'和'不必要的完美'，把精力放在前者。"], "clean": ["制定合理的清洁频率表，严格遵守但不过度。", "接受'日常环境有一定微生物是正常的'这一科学事实。"], "check": ["使用清单一次性完成出门确认，避免来回反复。", "发送消息前设置 1 分钟冷静期，过时不改。"]};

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
    const order = ["order", "repeat", "perfect", "clean", "check"];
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
          value: values, name: '强迫症自测',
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
    const text = `我在强迫症测评中获得了 ${score}，被评为「${level}」！快来测测吧～`;
    shareText.textContent = text;
    shareModal.classList.add('active');
    if (navigator.share) {
      navigator.share({ title: '强迫症自测', text: text, url: window.location.href }).catch(() => {});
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
