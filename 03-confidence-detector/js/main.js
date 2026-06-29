const Game = {
  questions: [{"dim": "ability", "text": "当你接手一项新任务时，你相信自己能很好地完成它。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "ability", "text": "即使别人质疑你的方案，你仍然坚持自己经过思考的判断。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "ability", "text": "在需要展示自己能力的时候，你不会感到怯场。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "social", "text": "在聚会中，你能轻松地与陌生人展开对话。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "social", "text": "你不会因为害怕说错话而避免在群体中表达观点。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "social", "text": "即使被人拒绝，你也不会因此否定自己的社交能力。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "appearance", "text": "你对自己在镜子中看到的形象基本感到满意。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "appearance", "text": "你不会过多地与他人比较外貌或身材。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "appearance", "text": "即使素颜或放松状态下，你也觉得自己的样子是可以接受的。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "resilience", "text": "遭遇失败后，你通常能在短时间内重拾信心。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "resilience", "text": "别人对你的负面评价不会长时间影响你的自我判断。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "resilience", "text": "你相信挫折是成长的必经之路，不会因此否定自己。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["ability", "social", "appearance", "resilience"],
  labels: ["能力自信", "社交自信", "外貌自信", "抗挫自信"],
  results: [{"min": 81, "type": "自信高光型", "badge": "🌟", "desc": "你像一颗稳定发光的恒星，对自己充满信心。", "suggestions": ["多关注自信高光型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 61, "type": "稳步成长型", "badge": "🌱", "desc": "你拥有扎实的自信基础，正在稳步向上成长。", "suggestions": ["多关注稳步成长型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 41, "type": "潜力蓄能型", "badge": "🔋", "desc": "你的自信正在积蓄能量，需要更多正向反馈。", "suggestions": ["多关注潜力蓄能型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "温柔待充电型", "badge": "💫", "desc": "你对自己很温柔，但偶尔会被自我怀疑影响。", "suggestions": ["多关注温柔待充电型相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#ff7e5f',
  secondary: '#feb47b',
  accent: '#ffcc33',
  chartType: 'radar',
  icon: '🌟',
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
    const labels = ["能力自信", "社交自信", "外貌自信", "抗挫自信"];
    const values = [dims.ability,dims.social,dims.appearance,dims.resilience];
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    for(let k=1;k<=4;k++){
      ctx.beginPath();
      for(let i=0;i<4;i++){
        const a = -Math.PI/2 + Math.PI*2*i/4;
        const x = cx + Math.cos(a)*r*k/4, y = cy + Math.sin(a)*r*k/4;
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath(); ctx.stroke();
    }
    for(let i=0;i<4;i++){
      const a = -Math.PI/2 + Math.PI*2*i/4;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], cx+Math.cos(a)*(r+22), cy+Math.sin(a)*(r+22));
    }
    ctx.beginPath();
    for(let i=0;i<4;i++){
      const a = -Math.PI/2 + Math.PI*2*i/4;
      const v = values[i] / 100;
      const x = cx + Math.cos(a)*r*v, y = cy + Math.sin(a)*r*v;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
    ctx.strokeStyle = this.primary; ctx.lineWidth = 2; ctx.stroke();
    values.forEach((v,i)=>{
      const a = -Math.PI/2 + Math.PI*2*i/4;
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
      desc: `测评得分 ${score} 分 — 来测测你的自信心测验`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
