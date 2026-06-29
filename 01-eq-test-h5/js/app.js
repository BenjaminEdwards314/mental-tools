// 情商测试 H5 应用
(function() {
  'use strict';

  // 题目数据：5 个维度，每个维度 4 题，共 20 题
  const questions = [
    // 自我情绪觉察
    { id: 1, dimension: 'selfAwareness', dimensionName: '自我情绪觉察', text: '我能准确识别自己当下的情绪状态。🪞' },
    { id: 2, dimension: 'selfAwareness', dimensionName: '自我情绪觉察', text: '当情绪波动时，我能意识到是什么引发了这种情绪。🌊' },
    { id: 3, dimension: 'selfAwareness', dimensionName: '自我情绪觉察', text: '我清楚自己的情绪会如何影响我的行为和决策。🧭' },
    { id: 4, dimension: 'selfAwareness', dimensionName: '自我情绪觉察', text: '我能够区分相似的情绪，比如沮丧和失望。🎭' },
    // 情绪管理
    { id: 5, dimension: 'emotionManagement', dimensionName: '情绪管理', text: '当感到愤怒或焦虑时，我能很快让自己冷静下来。🧊' },
    { id: 6, dimension: 'emotionManagement', dimensionName: '情绪管理', text: '我不会让负面情绪长时间影响我的生活。🌤️' },
    { id: 7, dimension: 'emotionManagement', dimensionName: '情绪管理', text: '面对压力，我能保持相对平和的心态。⛰️' },
    { id: 8, dimension: 'emotionManagement', dimensionName: '情绪管理', text: '我能用健康的方式表达情绪，而不是压抑或爆发。🌿' },
    // 自我激励
    { id: 9, dimension: 'selfMotivation', dimensionName: '自我激励', text: '即使遇到困难，我也能保持积极的心态。🔥' },
    { id: 10, dimension: 'selfMotivation', dimensionName: '自我激励', text: '我善于给自己设定目标并坚持执行。🎯' },
    { id: 11, dimension: 'selfMotivation', dimensionName: '自我激励', text: '我能从失败中快速恢复并继续前进。🦅' },
    { id: 12, dimension: 'selfMotivation', dimensionName: '自我激励', text: '我对自己的人生方向有清晰的规划。🗺️' },
    // 同理心
    { id: 13, dimension: 'empathy', dimensionName: '同理心', text: '我能敏锐地察觉到他人的情绪变化。👂' },
    { id: 14, dimension: 'empathy', dimensionName: '同理心', text: '当别人倾诉时，我能设身处地地理解他们的感受。💞' },
    { id: 15, dimension: 'empathy', dimensionName: '同理心', text: '我善于读懂他人的非语言信号，如表情和语气。👁️' },
    { id: 16, dimension: 'empathy', dimensionName: '同理心', text: '我能在冲突中理解各方的立场和感受。⚖️' },
    // 社交技巧
    { id: 17, dimension: 'socialSkills', dimensionName: '社交技巧', text: '我善于与他人建立和维持良好关系。🤝' },
    { id: 18, dimension: 'socialSkills', dimensionName: '社交技巧', text: '在团队合作中，我能有效沟通并化解矛盾。🌉' },
    { id: 19, dimension: 'socialSkills', dimensionName: '社交技巧', text: '我能根据不同场合调整自己的沟通方式。🎩' },
    { id: 20, dimension: 'socialSkills', dimensionName: '社交技巧', text: '我擅长激励和带动身边的人。✨' }
  ];

  const options = [
    { value: 1, label: '完全不符合', emoji: '😕' },
    { value: 2, label: '不太符合', emoji: '🤔' },
    { value: 3, label: '一般', emoji: '😐' },
    { value: 4, label: '比较符合', emoji: '🙂' },
    { value: 5, label: '完全符合', emoji: '😊' }
  ];

  const dimensionConfig = {
    selfAwareness: { name: '自我情绪觉察', icon: '🔍', color: '#2E7D9B', desc: '觉察自身情绪的能力' },
    emotionManagement: { name: '情绪管理', icon: '🧘', color: '#4CAF50', desc: '调节与控制情绪的能力' },
    selfMotivation: { name: '自我激励', icon: '🚀', color: '#FF9800', desc: '驱动自我前行的能力' },
    empathy: { name: '同理心', icon: '💝', color: '#E91E63', desc: '理解他人感受的能力' },
    socialSkills: { name: '社交技巧', icon: '🤝', color: '#9C27B0', desc: '建立良好关系的能力' }
  };

  const levelConfig = [
    { min: 90, title: '情商大师', desc: '你的情商水平非常出色，能够敏锐觉察并妥善管理情绪，是身边人的情绪稳定器。', color: '#4CAF50' },
    { min: 80, title: '情商达人', desc: '你拥有较高的情商，在情绪管理和人际交往方面表现优秀，继续努力会更出色。', color: '#66BB6A' },
    { min: 70, title: '情商良好', desc: '你的情商处于良好水平，能够较好地应对日常情绪与人际挑战。', color: '#81C784' },
    { min: 60, title: '情商中等', desc: '你的情商处于中等水平，部分场景下可以更加关注情绪信号并提升应对方式。', color: '#FF9800' },
    { min: 40, title: '情商待提升', desc: '你在情绪觉察和管理方面还有较大成长空间，建议多进行情绪觉察练习。', color: '#FF7043' },
    { min: 0, title: '需要关注', desc: '你的情商得分偏低，可能会在日常生活中遇到一些情绪困扰，建议寻求专业帮助。', color: '#F44336' }
  ];

  const suggestions = {
    selfAwareness: [
      '每天花 5 分钟记录自己的情绪变化，写下情绪触发的原因。',
      '尝试在情绪出现时，先暂停并给这种情绪命名。'
    ],
    emotionManagement: [
      '当情绪强烈时，尝试深呼吸或短暂离开现场，给自己冷静的时间。',
      '学习用"我感到...因为..."的句式表达情绪，而不是指责他人。'
    ],
    selfMotivation: [
      '将大目标拆分为小目标，每完成一项都给自己正向反馈。',
      '培养一项固定的好习惯，如晨间阅读或运动。'
    ],
    empathy: [
      '倾听他人时，先放下自己的判断，专注于对方的感受。',
      '尝试复述对方的话，确认自己是否理解正确。'
    ],
    socialSkills: [
      '主动表达赞美和感谢，增强与他人的正向连接。',
      '在冲突中先寻求共识，再讨论分歧。'
    ]
  };

  const tips = [
    '💡 小贴士：选择第一反应，不必过度思考',
    '💡 放松作答，没有标准答案',
    '💡 回想最近一个月的真实经历',
    '💡 诚实面对自己，结果才更有意义'
  ];

  const sparklesContainer = document.getElementById('sparkles');
  const sparkleColors = ['#5FB5C9', '#E91E63', '#9C27B0', '#FF9800', '#4CAF50', '#ffffff'];

  // 状态
  let currentIndex = 0;
  let answers = [];
  let chart = null;

  // DOM 元素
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

  // 欢迎页 -> 说明页
  startBtn.addEventListener('click', () => {
    switchScreen(screens.welcome, screens.intro);
  });

  // 知情同意
    beginBtn.disabled = !consentCheck.checked;
  });

  // 说明页 -> 答题页
  beginBtn.addEventListener('click', () => {
    currentIndex = 0;
    answers = [];
    switchScreen(screens.intro, screens.quiz);
    renderQuestion();
  });

  // 返回上一题
  backBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      answers.pop();
      renderQuestion('slide-right');
    }
  });

  // 渲染题目
  function renderQuestion(direction) {
    const q = questions[currentIndex];
    const progress = (((currentIndex + 1) / questions.length) * 100).toFixed(0);
    
    progressText.textContent = `${currentIndex + 1} / ${questions.length}`;
    progressPercent.textContent = `${progress}%`;
    progressFill.style.width = `${progress}%`;

    function doRender() {
      questionNumber.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, '0')}`;
      questionText.textContent = q.text;
      tipText.textContent = tips[currentIndex % tips.length];

      optionsContainer.innerHTML = '';
      options.forEach((opt, idx) => {
        const el = document.createElement('div');
        el.className = 'option';
        el.innerHTML = `
          <div class="option-marker">${String.fromCharCode(65 + idx)}</div>
          <div class="option-text">${opt.emoji} ${opt.label}</div>
        `;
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

  // 选择选项
  function selectOption(value, el) {
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');

    answers.push({
      questionId: questions[currentIndex].id,
      dimension: questions[currentIndex].dimension,
      value: value
    });

    // 延迟进入下一题，增强交互感
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion('slide-left');
      } else {
        showLoading();
      }
    }, 350);
  }

  // 加载页
  function showLoading() {
    switchScreen(screens.quiz, screens.loading);
    
    const loadingSteps = [
      { text: '正在收集答题数据...', progress: 20 },
      { text: '计算五维能力得分...', progress: 45 },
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

  // 计算得分
  function calculateScores() {
    const dimensionScores = {};
    const dimensionCounts = {};

    answers.forEach(a => {
      if (!dimensionScores[a.dimension]) {
        dimensionScores[a.dimension] = 0;
        dimensionCounts[a.dimension] = 0;
      }
      dimensionScores[a.dimension] += a.value;
      dimensionCounts[a.dimension]++;
    });

    const result = {};
    let total = 0;
    Object.keys(dimensionScores).forEach(key => {
      const avg = dimensionScores[key] / dimensionCounts[key];
      result[key] = {
        score: parseFloat(avg.toFixed(2)),
        percent: Math.round((avg / 5) * 100),
        config: dimensionConfig[key]
      };
      total += avg;
    });

    const eqScore = Math.round((total / 5) * 20);
    return { eqScore, dimensions: result };
  }

  // 展示结果
  function showResult() {
    const { eqScore, dimensions } = calculateScores();
    const level = levelConfig.find(l => eqScore >= l.min);
    
    switchScreen(screens.loading, screens.result);
    
    // 日期
    document.getElementById('result-date').textContent = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // 分数动画
    animateScore(eqScore);
    document.getElementById('level-title').textContent = level.title;
    document.getElementById('level-desc').textContent = level.desc;

    // 分数环颜色
    const scoreCircle = document.getElementById('score-circle');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'scoreGradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', level.color);
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#5FB5C9');
    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    scoreCircle.parentElement.insertBefore(defs, scoreCircle);

    // 维度卡片
    renderDimensionCards(dimensions);

    // 雷达图
    renderRadarChart(dimensions);

    // 建议
    renderSuggestions(dimensions);

    // 彩纸
    setTimeout(() => fireConfetti(), 600);
  }

  // 分数动画
  function animateScore(target) {
    const el = document.getElementById('score-value');
    const circle = document.getElementById('score-circle');
    const circumference = 2 * Math.PI * 54; // 339.292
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
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  // 维度卡片
  function renderDimensionCards(dimensions) {
    const container = document.getElementById('dimension-cards');
    container.innerHTML = '';

    const sorted = Object.entries(dimensions)
      .sort((a, b) => b[1].score - a[1].score);

    sorted.forEach(([key, data]) => {
      const card = document.createElement('div');
      card.className = 'dimension-card';
      card.innerHTML = `
        <div class="dimension-icon" style="background: ${hexToRgba(data.config.color, 0.12)}">${data.config.icon}</div>
        <div class="dimension-info">
          <div class="dimension-name">${data.config.name}</div>
          <div class="dimension-score">${data.score}分 · ${getLevelLabel(data.percent)}</div>
          <div class="dimension-bar">
            <div class="dimension-bar-fill" style="width: 0%; background: ${data.config.color}" data-width="${data.percent}%"></div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

    // 进度条动画
    setTimeout(() => {
      container.querySelectorAll('.dimension-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }, 300);
  }

  // 雷达图
  function renderRadarChart(dimensions) {
    const chartDom = document.getElementById('radar-chart');
    if (chart) {
      chart.dispose();
    }
    chart = echarts.init(chartDom);

    const order = ['selfAwareness', 'emotionManagement', 'selfMotivation', 'empathy', 'socialSkills'];
    const indicator = order.map(key => ({
      name: dimensionConfig[key].name,
      max: 5,
      color: '#666'
    }));
    const values = order.map(key => dimensions[key].score);

    const option = {
      radar: {
        indicator: indicator,
        radius: '65%',
        center: ['50%', '50%'],
        splitNumber: 5,
        axisName: {
          fontSize: 12,
          color: '#666'
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(46, 125, 155, 0.02)', 'rgba(46, 125, 155, 0.05)', 
                    'rgba(46, 125, 155, 0.08)', 'rgba(46, 125, 155, 0.11)', 
                    'rgba(46, 125, 155, 0.14)']
          }
        },
        axisLine: {
          lineStyle: { color: 'rgba(46, 125, 155, 0.2)' }
        },
        splitLine: {
          lineStyle: { color: 'rgba(46, 125, 155, 0.2)' }
        }
      },
      series: [{
        type: 'radar',
        data: [{
          value: values,
          name: '情商五维',
          areaStyle: {
            color: 'rgba(46, 125, 155, 0.25)'
          },
          lineStyle: {
            color: '#2E7D9B',
            width: 2
          },
          itemStyle: {
            color: '#2E7D9B',
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: true,
            formatter: '{c}',
            color: '#2E7D9B',
            fontSize: 12,
            fontWeight: 'bold'
          }
        }]
      }]
    };

    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
  }

  // 建议
  function renderSuggestions(dimensions) {
    const container = document.getElementById('suggestions');
    container.innerHTML = '';

    // 找出得分最低的 2 个维度
    const sorted = Object.entries(dimensions)
      .sort((a, b) => a[1].score - b[1].score)
      .slice(0, 2);

    const icons = ['🌱', '✨', '💪', '📈', '🎯'];
    let iconIndex = 0;

    sorted.forEach(([key, data]) => {
      suggestions[key].forEach(text => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `
          <span class="suggestion-icon">${icons[iconIndex % icons.length]}</span>
          <div>
            <strong style="color:${data.config.color}">${data.config.name}</strong>
            <p style="margin-top:4px;color:#666">${text}</p>
          </div>
        `;
        container.appendChild(item);
        iconIndex++;
      });
    });
  }

  // 再测一次
  restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    answers = [];
    document.getElementById('score-circle').style.strokeDashoffset = 339.292;
    switchScreen(screens.result, screens.intro);
  });

  // 分享
  shareBtn.addEventListener('click', () => {
    const score = document.getElementById('score-value').textContent;
    const level = document.getElementById('level-title').textContent;
    const text = `我在情商测试中获得了 ${score} 分，被评为「${level}」！快来测测你的情商吧～`;
    shareText.textContent = text;
    shareModal.classList.add('active');
    
    if (navigator.share) {
      navigator.share({
        title: '情商测试',
        text: text,
        url: window.location.href
      }).catch(() => {});
    }
  });

  closeShare.addEventListener('click', () => {
    shareModal.classList.remove('active');
  });

  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      shareModal.classList.remove('active');
    }
  });

  // 工具函数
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

  // 彩纸效果
  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#2E7D9B', '#5FB5C9', '#4CAF50', '#FF9800', '#E91E63', '#9C27B0'];
    const shapes = ['square', 'circle', 'triangle', 'heart'];
    const particles = [];
    const particleCount = 140;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 3;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 12 + 4;
      particles.push({
        x: centerX + (Math.random() - 0.5) * 100,
        y: centerY + (Math.random() - 0.5) * 100,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - Math.random() * 8,
        size: Math.random() * 10 + 5,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 16 - 8,
        rotationAxis: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.4 + 0.6,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        gravity: 0.18,
        drag: 0.98,
        glitter: Math.random() > 0.6
      });
    }

    function drawShape(ctx, p) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;

      switch (p.shape) {
        case 'circle':
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'triangle':
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.closePath();
          ctx.fill();
          break;
        case 'heart':
          const s = p.size / 16;
          ctx.beginPath();
          ctx.moveTo(0, 4 * s);
          ctx.bezierCurveTo(-6 * s, -2 * s, -10 * s, -4 * s, -8 * s, -8 * s);
          ctx.bezierCurveTo(-6 * s, -12 * s, 0, -10 * s, 0, -6 * s);
          ctx.bezierCurveTo(0, -10 * s, 6 * s, -12 * s, 8 * s, -8 * s);
          ctx.bezierCurveTo(10 * s, -4 * s, 6 * s, -2 * s, 0, 4 * s);
          ctx.fill();
          break;
        default:
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      }

      if (p.glitter) {
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.size / 4, -p.size / 4, p.size / 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let animationId;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.rotation += p.rotationSpeed;

        if (p.y < canvas.height + 50 && p.opacity > 0) {
          active = true;
          p.opacity -= 0.003;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.scale(
            1,
            Math.cos((p.rotationAxis + p.rotation) * Math.PI / 180) * 0.4 + 0.6
          );
          drawShape(ctx, p);
          ctx.restore();
        }
      });

      if (active) {
        animationId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationId);
      }
    }

    animate();
  }

  // 创建流光粒子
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

  // 3D 倾斜效果
  function initTilt() {
    const tiltElements = document.querySelectorAll('.card, .result-card');
    tiltElements.forEach(el => {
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
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }
  initTilt();

  // 背景视差
  function initParallax() {
    const bgShapes = document.querySelector('.bg-shapes');
    if (!bgShapes) return;
    const handler = (clientX, clientY) => {
      const x = (clientX / window.innerWidth - 0.5) * 30;
      const y = (clientY / window.innerHeight - 0.5) * 30;
      bgShapes.style.transform = `translate(${x}px, ${y}px)`;
    };
    document.addEventListener('mousemove', (e) => handler(e.clientX, e.clientY));
    document.addEventListener('touchmove', (e) => {
      if (e.touches[0]) handler(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }
  initParallax();

  // 防止双击缩放
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
})();
