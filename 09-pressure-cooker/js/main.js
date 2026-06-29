const Game = {
  questions: [{"dim": "load", "text": "你经常需要加班或在非工作时间处理工作事务。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "load", "text": "你手上的任务量经常让你感到不堪重负。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "load", "text": "即使在家休息，你的脑海里也总是想着工作的事。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "role", "text": "你清楚知道自己的工作职责和上级的期望。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "role", "text": "你不会同时接到来自不同上级的相互矛盾的任务。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "role", "text": "工作中你的角色和责任是明确而合理的。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "people", "text": "你和同事之间的关系融洽，合作顺畅。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "people", "text": "工作中即使有冲突，也能得到妥善处理。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "people", "text": "你的上级会给予你适当的支持和指导。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "career", "text": "你对目前工作的晋升和发展前景感到满意。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "career", "text": "你觉得当前的工作能让你的能力得到发挥和提升。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "career", "text": "你对职业发展的方向有清晰的规划。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "balance", "text": "你通常能在工作和个人生活之间找到合适的平衡。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "balance", "text": "你有足够的时间和精力陪伴家人或发展个人兴趣。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "balance", "text": "你不会因为工作而忽略了自己的身心健康。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["load", "role", "people", "career", "balance"],
  labels: ["工作负荷", "角色冲突", "人际关系", "职业发展", "工作生活平衡"],
  results: [{"min": 71, "type": "临界预警", "badge": "🚨", "desc": "压力水平较高，建议及时调整并寻求帮助。", "suggestions": ["多关注临界预警相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 51, "type": "高压沸腾", "badge": "🌡️", "desc": "压力较大，需要主动减压和休息。", "suggestions": ["多关注高压沸腾相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 31, "type": "温热慢炖", "badge": "🍲", "desc": "有一定压力，尚在可控范围内。", "suggestions": ["多关注温热慢炖相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "轻松小火", "badge": "🍵", "desc": "压力可控，状态良好，继续保持。", "suggestions": ["多关注轻松小火相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#ff7043',
  secondary: '#ffab91',
  accent: '#ffccbc',
  chartType: 'pressure',
  icon: '🍲',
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
    container.innerHTML = `<div class='pot'>${this.icon}<div class='steam' style='opacity:${this.current/this.questions.length}'></div></div>`;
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
    ctx.fillStyle='rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(150,150,100,Math.PI,0); ctx.fill();
    ctx.fillStyle=this.primary; ctx.beginPath(); ctx.arc(150,150,100,Math.PI,Math.PI+(Object.values(dims).reduce((a,b)=>a+b,0)/Object.values(dims).length/100)*Math.PI); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='24px sans-serif'; ctx.textAlign='center';
    ctx.fillText(Math.round(Object.values(dims).reduce((a,b)=>a+b,0)/Object.values(dims).length),150,150);
        
  },

  share(){
    const modal = $('#shareModal');
    modal.classList.add('show');
    const type = $('#resultType').textContent;
    const score = $('#resultScore').textContent;
    Share.generateCard($('#shareCard'),{
      title: '我的测评结果', type: type,
      desc: `测评得分 ${score} 分 — 来测测你的工作压力自测`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
