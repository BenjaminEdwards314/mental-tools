/**
 * 心理测评合集导航页
 * 渲染 16 个工具入口卡片并处理跳转
 */
(function() {
  'use strict';

  const tools = [
    {
      id: '01',
      folder: '01-eq-test-h5',
      name: '情商测试',
      icon: '🧠',
      tag: '情绪智慧'
    },
    {
      id: '02',
      folder: '02-jealousy-test-h5',
      name: '嫉妒心理',
      icon: '🍋',
      tag: '情感关系'
    },
    {
      id: '03',
      folder: '03-confidence-detector',
      name: '自信心',
      icon: '💪',
      tag: '自我认知'
    },
    {
      id: '04',
      folder: '04-creativity-color',
      name: '创造力',
      icon: '🎨',
      tag: '思维潜能'
    },
    {
      id: '05',
      folder: '05-mood-weather',
      name: '情绪稳定',
      icon: '🌤️',
      tag: '情绪管理'
    },
    {
      id: '06',
      folder: '06-ocd-level',
      name: '强迫症',
      icon: '🔄',
      tag: '心理健康'
    },
    {
      id: '07',
      folder: '07-family-bond',
      name: '家庭亲和',
      icon: '🏠',
      tag: '家庭关系'
    },
    {
      id: '08',
      folder: '08-social-battery',
      name: '孤独倾向',
      icon: '🌙',
      tag: '社交心理'
    },
    {
      id: '09',
      folder: '09-pressure-cooker',
      name: '工作压力',
      icon: '⚖️',
      tag: '职场心理'
    },
    {
      id: '10',
      folder: '10-love-language',
      name: '婚姻质量',
      icon: '💞',
      tag: '亲密关系'
    },
    {
      id: '11',
      folder: '11-happiness-recipe',
      name: '幸福度量',
      icon: '🌈',
      tag: '主观幸福'
    },
    {
      id: '12',
      folder: '12-reliability-index',
      name: '责任心',
      icon: '🛡️',
      tag: '人格特质'
    },
    {
      id: '13',
      folder: '13-d-type-personality',
      name: 'D型人格',
      icon: '🔒',
      tag: '人格诊断'
    },
    {
      id: '14',
      folder: '14-anger-volcano',
      name: '愤怒控制',
      icon: '🌋',
      tag: '情绪调节'
    },
    {
      id: '15',
      folder: '15-resilience-hero',
      name: '逆商测试',
      icon: '🦸',
      tag: '抗压能力'
    },
    {
      id: '16',
      folder: '16-career-planet',
      name: '职业兴趣',
      icon: '🪐',
      tag: '职业发展'
    }
  ];

  const grid = document.getElementById('tools-grid');

  function createCard(tool, index) {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${tool.name}：${tool.tag}`);
    card.style.transitionDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <div class="tool-icon">${tool.icon}</div>
      <div class="tool-name">${tool.name}</div>
      <div class="tool-tag">${tool.tag}</div>
    `;

    // 点击跳转
    const navigate = () => {
      window.location.href = `../${tool.folder}/index.html`;
    };

    card.addEventListener('click', function(e) {
      createRipple(e, card);
      setTimeout(navigate, 220);
    });

    // 键盘支持
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigate();
      }
    });

    return card;
  }

  function createRipple(e, card) {
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';

    const size = Math.max(rect.width, rect.height);
    const x = (e.clientX || rect.left + rect.width / 2) - rect.left - size / 2;
    const y = (e.clientY || rect.top + rect.height / 2) - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  }

  function renderTools() {
    if (!grid) return;

    tools.forEach((tool, index) => {
      const card = createCard(tool, index);
      grid.appendChild(card);
    });

    // 触发入场动画
    requestAnimationFrame(() => {
      const cards = grid.querySelectorAll('.tool-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, index * 50);
      });
    });
  }

  function createSparkles() {
    const container = document.getElementById('sparkles');
    if (!container) return;

    const sparkleCount = 18;
    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.animationDuration = `${6 + Math.random() * 6}s`;
      sparkle.style.animationDelay = `${Math.random() * 6}s`;
      sparkle.style.width = `${2 + Math.random() * 4}px`;
      sparkle.style.height = sparkle.style.width;
      container.appendChild(sparkle);
    }
  }

  function init() {
    renderTools();
    createSparkles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
