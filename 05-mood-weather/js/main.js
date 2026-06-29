const Game = {
  questions: [{"dim": "sensitivity", "text": "别人一句无心的话，也可能让你情绪低落很久。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "sensitivity", "text": "你很容易察觉到周围环境的氛围变化。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "sensitivity", "text": "恐怖或悲伤的电影情节会严重影响你的情绪。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "recovery", "text": "发生不愉快的事情后，你能在几小时内恢复平静。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "recovery", "text": "即使遇到重大挫折，你也相信自己最终能走出来。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "recovery", "text": "你不会让一件小事毁了整天的心情。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "regulation", "text": "当你感到焦虑时，你能找到有效的方法让自己平静下来。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "regulation", "text": "你不会在情绪激动时做出让自己后悔的事。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "regulation", "text": "你能有意识地转换自己的情绪状态，比如从烦躁转为专注。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "stress", "text": "面对即将到来的重要事件，你能保持相对冷静。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "stress", "text": "即使有很多事情堆积在一起，你也不会感到崩溃。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "stress", "text": "你善于在高压环境下找到自己的节奏。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["sensitivity", "recovery", "regulation", "stress"],
  labels: ["情绪敏感度", "情绪恢复力", "情绪调节力", "压力反应"],
  results: [{"min": 81, "type": "情绪晴空型", "badge": "☀️", "desc": "你的情绪如晴天般稳定，能快速从波动中恢复。", "suggestions": ["多关注情绪晴空型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 61, "type": "情绪微风型", "badge": "🌤", "desc": "总体平稳，偶尔有情绪波动，但很快恢复。", "suggestions": ["多关注情绪微风型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 41, "type": "情绪多云型", "badge": "☁️", "desc": "情绪易受外界影响，需要更多自我觉察。", "suggestions": ["多关注情绪多云型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "情绪阵雨型", "badge": "🌧", "desc": "情绪起伏较明显，建议学习更多调节技巧。", "suggestions": ["多关注情绪阵雨型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#4fc3f7',
  secondary: '#81d4fa',
  accent: '#ffeb3b',
  chartType: 'weather',
  icon: '🌤',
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
    container.innerHTML = `<div class='weather-icon'>${['☀️','🌤','☁️','🌧','⛈'][Math.min(4,Math.floor(this.current/this.questions.length*5))]}</div>`;
  },

calcScores(){
    const s = {}; this.dimKeys.forEach(k => s[k] = {sum:0,count:0});
    this.answers.forEach(a => { if(s[a.dimension]){ s[a.dimension].sum += a.score; s[a.dimension].count++; } });
    const out = {}; let total = 0;
    this.dimKeys.forEach(k => { out[k] = s[k].count ? (s[k].sum / s[k].count) * 20 : 0; total += out[k]; });
    return {dims: out, total: total / this.dimKeys.length};
  },

showResult(){
    const res = this.calcScores();
    const total = res.total;
    let result = this.results[0];
    for(let r of this.results){ if(total >= r.min){ result = r; break; }}
    $('#resultBadge').textContent = result.badge;
    $('#resultType').textContent = result.type;
    $('#resultScore').textContent = Math.round(total);
    $('#resultDesc').textContent = result.desc;
    $('#suggestions').innerHTML = (result.suggestions || []).map(s => `<div class="suggestion-item"><span class="suggestion-icon">✓</span><span>${s}</span></div>`).join('');
    this.drawChart(res.dims);
    App.goTo('result');
  },

  drawChart(dims){
    const canvas = document.getElementById('resultChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 300 * dpr; canvas.height = 300 * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.clearRect(0,0,300,300);
    ctx.font='100px sans-serif'; ctx.textAlign='center'; ctx.fillText(this.icon,150,160);
    ctx.font='18px sans-serif'; ctx.fillStyle='rgba(255,255,255,0.8)';
    ctx.fillText('测评结果可视化',150,220);
    
  },

  share(){
    const modal = $('#shareModal');
    modal.classList.add('show');
    const type = $('#resultType').textContent;
    const score = $('#resultScore').textContent;
    Share.generateCard($('#shareCard'),{
      title: '我的测评结果', type: type,
      desc: `测评得分 ${score} 分 — 来测测你的情绪稳定性测试`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
