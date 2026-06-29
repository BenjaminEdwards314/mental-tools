const Game = {
  questions: [{"dim": "positive", "text": "最近一个月，你经常感到愉快和满足。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "positive", "text": "你善于从日常小事中发现乐趣和美好。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "positive", "text": "即使遇到不顺利的事，你也能保持积极的心态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "satisfaction", "text": "你对目前的生活状态整体感到满意。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "satisfaction", "text": "如果人生能重来一次，你不会有太多想要改变的选择。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "satisfaction", "text": "你觉得自己的生活条件是符合理想的。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "connection", "text": "你身边有值得信赖、能够依靠的人。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "connection", "text": "你经常与朋友或家人保持联系和互动。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "connection", "text": "在需要帮助的时候，你知道有人会伸出援手。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "meaning", "text": "你觉得自己的日常生活是有意义和价值的。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "meaning", "text": "你所做的事情能让你感受到内心的充实。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "meaning", "text": "你有人生中认为重要的追求或信念。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "achievement", "text": "回顾过去，你能说出几件让自己骄傲的成就。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "achievement", "text": "你在工作或学习中经常能达成自己设定的目标。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "achievement", "text": "你觉得自己的努力正在获得应有的回报。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "health", "text": "你对自己目前的身体健康状况感到满意。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "health", "text": "你有足够的精力应对每天的生活和工作。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "health", "text": "你的睡眠质量总体是好的。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["positive", "satisfaction", "connection", "meaning", "achievement", "health"],
  labels: ["积极情绪", "生活满意度", "社会连接", "意义感", "成就感", "身心健康"],
  results: [{"min": 81, "type": "幸福满溢型", "badge": "🌞", "desc": "你的幸福感充足，懂得创造和享受快乐。", "suggestions": ["多关注幸福满溢型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 61, "type": "幸福成长型", "badge": "🌻", "desc": "你总体感到幸福，还有更多可探索的幸福来源。", "suggestions": ["多关注幸福成长型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 41, "type": "幸福探索型", "badge": "🔍", "desc": "你正在寻找让自己更幸福的方式。", "suggestions": ["多关注幸福探索型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "幸福待调制型", "badge": "🧪", "desc": "幸福配方还在调制中，从小事开始培养快乐。", "suggestions": ["多关注幸福待调制型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#ffca28',
  secondary: '#ffe082',
  accent: '#fff176',
  chartType: 'radar',
  icon: '🌻',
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
    container.innerHTML = `<div class='theme-icon'>${this.icon}</div>`;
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
    const cx=150, cy=150, r=90;
    const labels = ["积极情绪", "生活满意度", "社会连接", "意义感", "成就感", "身心健康"];
    const values = [dims.positive,dims.satisfaction,dims.connection,dims.meaning,dims.achievement,dims.health];
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    for(let k=1;k<=4;k++){
      ctx.beginPath();
      for(let i=0;i<6;i++){
        const a = -Math.PI/2 + Math.PI*2*i/6;
        const x = cx + Math.cos(a)*r*k/4, y = cy + Math.sin(a)*r*k/4;
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath(); ctx.stroke();
    }
    for(let i=0;i<6;i++){
      const a = -Math.PI/2 + Math.PI*2*i/6;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], cx+Math.cos(a)*(r+22), cy+Math.sin(a)*(r+22));
    }
    ctx.beginPath();
    for(let i=0;i<6;i++){
      const a = -Math.PI/2 + Math.PI*2*i/6;
      const v = values[i] / 100;
      const x = cx + Math.cos(a)*r*v, y = cy + Math.sin(a)*r*v;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
    ctx.strokeStyle = this.primary; ctx.lineWidth = 2; ctx.stroke();
    values.forEach((v,i)=>{
      const a = -Math.PI/2 + Math.PI*2*i/6;
      const x = cx + Math.cos(a)*r*(v/100), y = cy + Math.sin(a)*r*(v/100);
      ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fillStyle = this.accent; ctx.fill();
    });
        
  },

  share(){
    const modal = $('#shareModal');
    modal.classList.add('show');
    const type = $('#resultType').textContent;
    const score = $('#resultScore').textContent;
    Share.generateCard($('#shareCard'),{
      title: '我的测评结果', type: type,
      desc: `测评得分 ${score} 分 — 来测测你的幸福度量表`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
