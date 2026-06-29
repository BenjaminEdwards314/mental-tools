const Game = {
  questions: [{"dim": "order", "text": "你桌面上的东西必须按照固定的方式摆放。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "order", "text": "如果物品没有放在它应该在的位置，你会感到不舒服。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "order", "text": "你有一套自己遵循的做事顺序，打乱会让你烦躁。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "repeat", "text": "你会反复检查门是否锁好或电器是否关闭。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "repeat", "text": "有些动作或行为你会不自觉地重复多次。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "repeat", "text": "即使知道某件事已经做好了，你还是会再确认一遍。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "perfect", "text": "你对工作成果的要求很高，不容许有瑕疵。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "perfect", "text": "如果一件事情没有做到理想状态，你会反复修改。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "perfect", "text": "你很难接受事情做得差不多就行，总是追求尽善尽美。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "clean", "text": "你一天会洗手很多次，总觉得手不够干净。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "clean", "text": "使用公共物品（如扶手、门把）后你会有清洁的冲动。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "clean", "text": "你对居住环境的清洁程度有很高的标准。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "check", "text": "出门前你会反复确认带齐了所有必要物品。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "check", "text": "你会多次确认自己发送的消息或邮件没有错误。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}, {"dim": "check", "text": "对重要的事情，你经常会反复核对以防万一。", "opts": ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"]}],
  answers: [],
  current: 0,
  dimKeys: ["order", "repeat", "perfect", "clean", "check"],
  labels: ["秩序需求", "重复行为", "完美主义", "清洁偏好", "检查确认"],
  results: [{"min": 81, "type": "完美细节控", "badge": "🎯", "desc": "你对细节有极高的掌控欲，秩序感很强。", "suggestions": ["多关注完美细节控相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 61, "type": "秩序艺术家", "badge": "🖼", "desc": "你喜欢有序，但不排斥生活中的小意外。", "suggestions": ["多关注秩序艺术家相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 41, "type": "温柔秩序派", "badge": "📋", "desc": "你追求有序，但懂得灵活处理。", "suggestions": ["多关注温柔秩序派相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}, {"min": 0, "type": "随性自由派", "badge": "🌈", "desc": "你灵活开放，乐于接受生活中的变化。", "suggestions": ["多关注随性自由派相关的积极体验", "尝试把测评结果分享给朋友，一起讨论", "每天记录一个小进步，持续观察变化"]}],
  primary: '#26a69a',
  secondary: '#4db6ac',
  accent: '#b2dfdb',
  chartType: 'radar',
  icon: '🧩',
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
    const labels = ["秩序需求", "重复行为", "完美主义", "清洁偏好", "检查确认"];
    const values = [dims.order,dims.repeat,dims.perfect,dims.clean,dims.check];
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    for(let k=1;k<=4;k++){
      ctx.beginPath();
      for(let i=0;i<5;i++){
        const a = -Math.PI/2 + Math.PI*2*i/5;
        const x = cx + Math.cos(a)*r*k/4, y = cy + Math.sin(a)*r*k/4;
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath(); ctx.stroke();
    }
    for(let i=0;i<5;i++){
      const a = -Math.PI/2 + Math.PI*2*i/5;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], cx+Math.cos(a)*(r+22), cy+Math.sin(a)*(r+22));
    }
    ctx.beginPath();
    for(let i=0;i<5;i++){
      const a = -Math.PI/2 + Math.PI*2*i/5;
      const v = values[i] / 100;
      const x = cx + Math.cos(a)*r*v, y = cy + Math.sin(a)*r*v;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
    ctx.strokeStyle = this.primary; ctx.lineWidth = 2; ctx.stroke();
    values.forEach((v,i)=>{
      const a = -Math.PI/2 + Math.PI*2*i/5;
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
      desc: `测评得分 ${score} 分 — 来测测你的强迫症自测`,
      colorStart: this.primary + '66', colorEnd: this.secondary + '44', icon: this.icon
    });
  },

  closeShare(){ $('#shareModal').classList.remove('show'); },
  restart(){ App.goTo('home'); }
};
window.Game = Game;
