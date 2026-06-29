const Game = {
  questions: [{"dim": "control", "text": "面对困境时，你相信自己多少能影响事情的发展。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "control", "text": "你不会感到自己对当前的处境完全无能为力。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "control", "text": "即使在混乱的局面中，你也能找到自己能掌控的部分。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "ownership", "text": "当事情不顺利时，你会主动寻找自己能做的改进。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "ownership", "text": "你不会把失败完全归咎于外部环境。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "ownership", "text": "面对问题，你的第一反应是解决问题而不是找责任人。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "reach", "text": "你不会让一个问题影响到生活的其他方面。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "reach", "text": "工作中的困难通常不会影响你的家庭生活。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "reach", "text": "你能把挫折限制在它发生的领域内，不让它扩散。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "endurance", "text": "你坚信眼前的困难只是暂时的，不会永远持续下去。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "endurance", "text": "即使在低谷期，你也相信未来会变好。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "endurance", "text": "过去的困难最终都过去了，这让你对现在更有信心。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["control", "ownership", "reach", "endurance"],
  labels: ["控制感", "担当力", "影响度", "持续性"],
  results: [{"min": 81, "type": "全能英雄", "badge": "🦸", "desc": "你拥有超强的逆商，能把挫折转化为成长动力。", "suggestions": ["多关注全能英雄相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 61, "type": "掌控者", "badge": "🎮", "desc": "你相信自己能影响结果，面对困难不退缩。", "suggestions": ["多关注掌控者相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 41, "type": "担当者", "badge": "💪", "desc": "你愿意为自己的处境负责，积极寻找解决办法。", "suggestions": ["多关注担当者相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "成长英雄", "badge": "🌟", "desc": "你正在培养自己的逆商，每一次挫折都是训练。", "suggestions": ["多关注成长英雄相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#00bcd4',
  secondary: '#4dd0e1',
  accent: '#b2ebf2',
  chartType: 'radar',
  icon: '🦸',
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
    const labels = ["控制感", "担当力", "影响度", "持续性"];
    const values = [dims.control,dims.ownership,dims.reach,dims.endurance];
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
      desc: `测评得分 ${score} 分 — 来测测你的逆商测试`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
