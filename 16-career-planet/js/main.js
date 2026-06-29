const Game = {
  questions: [{"dim": "r", "text": "我常常能清晰地认识到自己在现实型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "r", "text": "在现实型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "r", "text": "面对现实型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "i", "text": "我常常能清晰地认识到自己在研究型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "i", "text": "在研究型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "i", "text": "面对研究型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "a", "text": "我常常能清晰地认识到自己在艺术型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "a", "text": "在艺术型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "a", "text": "面对艺术型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "s", "text": "我常常能清晰地认识到自己在社会型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "s", "text": "在社会型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "s", "text": "面对社会型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "e", "text": "我常常能清晰地认识到自己在企业型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "e", "text": "在企业型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "e", "text": "面对企业型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "c", "text": "我常常能清晰地认识到自己在常规型方面的状态。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "c", "text": "在常规型方面，我通常表现得很自然。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "c", "text": "面对常规型相关的情境，我能从容应对。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["r", "i", "a", "s", "e", "c"],
  labels: ["现实型", "研究型", "艺术型", "社会型", "企业型", "常规型"],
  results: [{"min": 90, "type": "现实工匠星", "badge": "🔧", "desc": "你偏好动手操作和具体任务，喜欢使用工具、机器，注重实际成果。", "suggestions": ["多关注现实工匠星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 85, "type": "研究探索星", "badge": "🔬", "desc": "你热爱思考和分析，喜欢探索科学问题，善于独立研究和解决复杂难题。", "suggestions": ["多关注研究探索星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 80, "type": "艺术创作星", "badge": "🎨", "desc": "你富有创造力和想象力，喜欢通过艺术形式表达自我，追求美感和独特性。", "suggestions": ["多关注艺术创作星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 75, "type": "社会关怀星", "badge": "🤲", "desc": "你乐于助人，善于沟通和教导他人，在服务他人的过程中获得成就感。", "suggestions": ["多关注社会关怀星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 70, "type": "企业领袖星", "badge": "💼", "desc": "你具有领导力和说服力，喜欢管理和影响他人，追求目标和成就。", "suggestions": ["多关注企业领袖星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 65, "type": "常规秩序星", "badge": "📋", "desc": "你注重条理和规范，喜欢处理数据和细节，善于建立和维护系统。", "suggestions": ["多关注常规秩序星相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "多面探索者", "badge": "🚀", "desc": "你的职业兴趣较为多元，尚未集中于某一领域，多尝试不同方向有助于发现你的热情所在。", "suggestions": ["多关注多面探索者相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#3f51b5',
  secondary: '#7986cb',
  accent: '#c5cae9',
  chartType: 'radar',
  icon: '🪐',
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
    container.innerHTML = `<div class='planet'>${this.icon}</div>`;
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
    // Holland: pick the dimension with highest score
    let bestDim = this.dimKeys[0];
    let bestScore = 0;
    for(const d of this.dimKeys){ if(res.dims[d] > bestScore){ bestScore = res.dims[d]; bestDim = d; }}
    // Map dominant dimension to result (higher thresholds for clearer dominance)
    const dimIndex = this.dimKeys.indexOf(bestDim);
    const thresholdOrder = [90, 85, 80, 75, 70, 65, 0];
    const threshold = thresholdOrder[dimIndex];
    // Use the best score directly as total for display
    const displayScore = Math.round(bestScore);
    let result = this.results[this.results.length - 1];
    for(let i = 0; i < this.results.length; i++){
      if(displayScore >= this.results[i].min && i <= dimIndex){
        result = this.results[i]; break;
      }
    }
    if(!result || displayScore < 65){ result = this.results[this.results.length - 1]; }
    $('#resultBadge').textContent = result.badge;
    $('#resultType').textContent = result.type;
    $('#resultScore').textContent = displayScore;
    $('#resultDesc').textContent = result.desc;
    // Append dominant dimension info
    const dimLabel = this.labels[dimIndex];
    $('#suggestions').innerHTML = `<div class="suggestion-item"><span class="suggestion-icon">⭐</span><span><strong>主导类型：${dimLabel}</strong> — 这是你最突出的职业兴趣方向</span></div>` + (result.suggestions || []).map(s => `<div class="suggestion-item"><span class="suggestion-icon">✓</span><span>${s}</span></div>`).join('');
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
    const labels = ["现实型", "研究型", "艺术型", "社会型", "企业型", "常规型"];
    const values = [dims.r,dims.i,dims.a,dims.s,dims.e,dims.c];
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
      desc: `测评得分 ${score} 分 — 来测测你的职业兴趣测试`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
