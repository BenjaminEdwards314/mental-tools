const Game = {
  questions: [{"dim": "negative", "text": "我经常为一些小事感到担忧和不安。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我常常感到不开心或情绪低落。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我很容易感到烦躁和易怒。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我对未来常常持悲观的态度。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我经常感到紧张和压力过大。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我很难从负面情绪中走出来。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "negative", "text": "我经常觉得事情会往坏的方向发展。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "我很难主动与陌生人开始交谈。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "在社交场合中，我倾向于保持沉默。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "我不太愿意向他人表达自己的真实感受。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "我更喜欢独处而不是参加社交活动。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "我觉得与人建立亲密关系是一件困难的事。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "在群体中我常常感到不自在。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "inhibition", "text": "我倾向于把自己的想法和情感藏在心里。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["negative", "inhibition"],
  labels: ["消极情绪", "社交抑制"],
  results: [{"min": 10, "type": "D型人格倾向", "badge": "💙", "desc": "你在消极情绪和社交抑制两方面得分均偏高，这是D型人格的典型特征。建议关注心理健康，积极寻求社交支持和专业帮助。", "suggestions": ["多关注D型人格倾向相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "非D型人格", "badge": "🌈", "desc": "你的情绪与社交模式较为灵活，压力应对能力较好，未达到D型人格的标准。", "suggestions": ["多关注非D型人格相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#5c6bc0',
  secondary: '#7986cb',
  accent: '#c5cae9',
  chartType: 'axis',
  icon: '🔍',
  particles: null,

  start(){
    this.answers = []; this.current = 0;
    this.initParticles();
    App.goTo('quiz');
    this.renderQuestion();
  },

  initParticles(){
    const canvas = document.getElementById('bgCanvas');
    if(!canvas) return;
    if(this.particles) this.particles.destroy();
    this.particles = new ParticleSystem(canvas,{
      count: 60, color: this.primary, speed: 0.6, size: 2.5
    });
  },

  renderQuestion(){
    const q = this.questions[this.current];
    $('#currentQ').textContent = this.current + 1;
    $('#totalQ').textContent = this.questions.length;
    $('#questionText').textContent = q.text;
    $('#progressFill').style.width = ((this.current / this.questions.length) * 100) + '%';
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

  select(score, el){
    el.classList.add('selected');
    const q = this.questions[this.current];
    this.answers.push({dimension: q.dim, score: score});
    setTimeout(() => {
      this.current++;
      if(this.current < this.questions.length) this.renderQuestion();
      else this.showResult();
    }, 350);
  },

  updateVisual(){
    const container = $('#visualContainer');
    if(!container) return;
    container.innerHTML = `<div class='heart-beat'>${this.icon}</div>`;
  },

calcScores(){
    const sums = {}; this.dimKeys.forEach(k => sums[k] = 0);
    this.answers.forEach(a => { sums[a.dimension] += a.score; });
    // Return raw sums (DS14 scoring: sum of 7 items, range 7-35 per dimension)
    const total = (sums['negative'] + sums['inhibition']) / 2;
    return {negative: sums['negative'], inhibition: sums['inhibition'], total: total};
  },

showResult(){
    const res = this.calcScores();
    const na = res['negative'];
    const si = res['inhibition'];
    const isTypeD = na >= 17 && si >= 17;
    let result = this.results[1]; // default: non-D
    if(isTypeD) result = this.results[0];
    $('#resultBadge').textContent = result.badge;
    $('#resultType').textContent = result.type;
    $('#resultScore').textContent = `NA:${na} SI:${si}`;
    $('#resultDesc').textContent = result.desc;
    $('#suggestions').innerHTML = (result.suggestions || []).map(s => `<div class="suggestion-item"><span class="suggestion-icon">✓</span><span>${s}</span></div>`).join('');
    this.drawChart({negative: na / 35 * 100, inhibition: si / 35 * 100});
    App.goTo('result');
  },

  drawChart(dims){
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.clearRect(0,0,300,300);
    ctx.strokeStyle='rgba(255,255,255,0.2)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(30,150); ctx.lineTo(270,150); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(150,30); ctx.lineTo(150,270); ctx.stroke();
    ctx.fillStyle='#fff'; ctx.font='13px sans-serif'; ctx.textAlign='center';
    ctx.fillText('消极情绪', 150, 25);
    ctx.fillText('社交抑制', 150, 290);
    ctx.fillStyle=this.accent; ctx.beginPath(); ctx.arc(150,150,6,0,Math.PI*2); ctx.fill();
    const na = dims.negative, si = dims.inhibition;
    const px = 30 + (na/100)*240, py = 270 - (si/100)*240;
    ctx.fillStyle=this.primary; ctx.beginPath(); ctx.arc(px,py,8,0,Math.PI*2); ctx.fill();
    ctx.font='12px sans-serif'; ctx.fillStyle='rgba(255,255,255,0.6)';
    ctx.fillText('NA: '+Math.round(na), px, py-12); ctx.fillText('SI: '+Math.round(si), px, py+20);
        
  },

  share(){
    const modal = $('#shareModal');
    modal.classList.add('show');
    const type = $('#resultType').textContent;
    const score = $('#resultScore').textContent;
    Share.generateCard($('#shareCard'),{
      title: '我的测评结果', type: type,
      desc: `测评得分 ${score} 分 — 来测测你的D型人格测试`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
