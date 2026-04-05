// ════════════════════════════════════════════════
// رسائل التشجيع لكل مستوى
// ════════════════════════════════════════════════
const LEVEL_COMPLETE_DATA = {
    1: { emoji: '🌟', title: 'أكملت المستوى الأول!', nextIcon: '🔵', nextName: 'إنَّ وأخواتها' },
    2: { emoji: '🏆', title: 'أكملت المستوى الثاني!', nextIcon: '🟠', nextName: 'كانَ وأخواتها' },
    3: { emoji: '🔥', title: 'أكملت المستوى الثالث!', nextIcon: '🟣', nextName: 'المراجعة الشاملة' },
    4: { emoji: '🎉', title: 'أكملت جميع المستويات!', nextIcon: '', nextName: '' }
};

function getMotivationMessage(level, errors) {
    // رسالة تبعاً للأخطاء
    const perfect   = errors === 0;
    const nearPerfect = errors <= 2;
    const decent    = errors <= 5;

    const byError = perfect
        ? '⭐ أنت بطل لا يُقهر! أداء مثالي تماماً!'
        : nearPerfect
            ? '👏 إنجاز عظيم! أداء ممتاز مع أخطاء قليلة جداً!'
            : decent
                ? '💪 استمر، قاربت الوصول! تحسّن ملحوظ!'
                : '📖 لا بأس، التكرار أساس التمكّن. حاول مجدداً!';

    // رسالة إضافية خاصة بالمستوى
    const byLevel = {
        1: 'أتقنت الجملة الاسمية، وهي اللبنة الأساسية!',
        2: 'إنَّ وأخواتها لا تخفى عليك الآن!',
        3: 'كانَ وأخواتها أصبحت في متناول يدك!',
        4: 'أثبتّ إتقانك للنواسخ بجميع أنواعها!'
    };

    return `${byError}<br><small style="font-weight:600;color:#666;font-size:15px">${byLevel[level] || ''}</small>`;
}

// ════════════════════════════════════════════════
// نظام الشارات
// ════════════════════════════════════════════════
const BADGES = [
    { id:'perfect',      icon:'🌟', name:'بلا أخطاء',    desc:'أكملت اللعبة دون أي خطأ', check:(s)=>s.errors===0 },
    { id:'fast',         icon:'⚡', name:'سريع البرق',   desc:'أكملت في أقل من دقيقتين', check:(s)=>s.time<120 },
    { id:'fullscore',    icon:'🏆', name:'المتفوق',      desc:'حصلت على النقاط الكاملة 70', check:(s)=>s.score>=70 },
    { id:'legend',       icon:'🔥', name:'الأسطورة',     desc:'بلا أخطاء وأسرع من دقيقتين', check:(s)=>s.errors===0&&s.time<120 },
    { id:'scholar',      icon:'📚', name:'العالم',       desc:'لعبت 3 مرات أو أكثر', check:(s,p)=>(p.totalGames||0)>=3 },
    { id:'diamond',      icon:'💎', name:'الماسة',       desc:'حصلت على المركز الأول', check:(s)=>s.rank===1 },
    { id:'persistent',   icon:'🌙', name:'المثابر',      desc:'لعبت 5 ألعاب أو أكثر', check:(s,p)=>(p.totalGames||0)>=5 },
    { id:'perfect3',     icon:'🎯', name:'الدقيق',       desc:'3 ألعاب متتالية بلا أخطاء', check:(s,p)=>(p.perfectStreak||0)>=3 },
    { id:'speed_perfect',icon:'🚀', name:'رائد الفضاء',  desc:'بلا أخطاء وأسرع من دقيقة', check:(s)=>s.errors===0&&s.time<60 },
    { id:'coins100',     icon:'🪙', name:'جامع الكنوز',  desc:'جمعت 100 عملة أو أكثر', check:(s,p)=>(p.totalCoins||0)>=100 }
];

function calcCoins(score, errors, time) {
    let c = score;
    if (errors===0)  c += 50;
    else             c -= errors*3;
    if (time<60)     c += 30;
    else if(time<120)c += 15;
    else if(time<180)c += 5;
    return Math.max(c,0);
}
function calcStars(errors) {
    return errors===0 ? 3 : errors<=3 ? 2 : 1;
}

// ════════════════════════════════════════════════
// الأفاتارات
// ════════════════════════════════════════════════
const AVATARS = [
    '🦁','🐯','🦊','🐻','🐼','🐨',
    '🦋','🦜','🐬','🦅','🌟','🚀',
    '🎯','🎨','🎭','🏆','⚡','🌙',
    '🔥','💎','🎸','🍀','🌺','🦄','🐙'
];

// ════════════════════════════════════════════════
// الأمثلة
// ════════════════════════════════════════════════
const examples = [
    { mubtada:"الوردةُ", mubtada_decoy:"الوردةَ", mubtada_mansub:"الوردةَ", mubtada_m_decoy:"الوردةُ",
      khabar_marfu:"جميلةٌ", khabar_m_decoy:"جميلةً", khabar_mansub:"جميلةً", khabar_k_decoy:"جميلةٌ", nasikh_kana:"كانتِ", fem:true },
    { mubtada:"المطرُ", mubtada_decoy:"المطرَ", mubtada_mansub:"المطرَ", mubtada_m_decoy:"المطرُ",
      khabar_marfu:"غزيرٌ", khabar_m_decoy:"غزيراً", khabar_mansub:"غزيراً", khabar_k_decoy:"غزيرٌ", nasikh_kana:"كانَ", fem:false },
    { mubtada:"الجوُّ", mubtada_decoy:"الجوَّ", mubtada_mansub:"الجوَّ", mubtada_m_decoy:"الجوُّ",
      khabar_marfu:"باردٌ", khabar_m_decoy:"بارداً", khabar_mansub:"بارداً", khabar_k_decoy:"باردٌ", nasikh_kana:"كانَ", fem:false },
    { mubtada:"الشارعُ", mubtada_decoy:"الشارعَ", mubtada_mansub:"الشارعَ", mubtada_m_decoy:"الشارعُ",
      khabar_marfu:"مزدحمٌ", khabar_m_decoy:"مزدحماً", khabar_mansub:"مزدحماً", khabar_k_decoy:"مزدحمٌ", nasikh_kana:"كانَ", fem:false },
    { mubtada:"السماءُ", mubtada_decoy:"السماءَ", mubtada_mansub:"السماءَ", mubtada_m_decoy:"السماءُ",
      khabar_marfu:"غائمةٌ", khabar_m_decoy:"غائمةً", khabar_mansub:"غائمةً", khabar_k_decoy:"غائمةٌ", nasikh_kana:"كانتِ", fem:true },
    { mubtada:"البحرُ", mubtada_decoy:"البحرَ", mubtada_mansub:"البحرَ", mubtada_m_decoy:"البحرُ",
      khabar_marfu:"هادئٌ", khabar_m_decoy:"هادئاً", khabar_mansub:"هادئاً", khabar_k_decoy:"هادئٌ", nasikh_kana:"كانَ", fem:false },
    { mubtada:"الولدُ", mubtada_decoy:"الولدَ", mubtada_mansub:"الولدَ", mubtada_m_decoy:"الولدُ",
      khabar_marfu:"نشيطٌ", khabar_m_decoy:"نشيطاً", khabar_mansub:"نشيطاً", khabar_k_decoy:"نشيطٌ", nasikh_kana:"كانَ", fem:false }
];

// ════════════════════════════════════════════════
// حالة اللعبة
// ════════════════════════════════════════════════
let currentLevel   = 1;
let currentExIndex = 0;
let score          = 0;
let errorCount     = 0;
let sessionCoins   = 0;
let draggedPiece   = null;
let currentValidate = null;
let exitContext    = 'game'; // 'game' | 'level-complete'

let playerName   = '';
let playerAvatar = AVATARS[0];
let selectedAvIdx = 0;

let timerInterval  = null;
let elapsedSeconds = 0;

const TOTAL_LEVELS       = 4;
const EXAMPLES_PER_LEVEL = examples.length;
const LS_LB_KEY          = 'nawasikh_leaderboard';
const LS_PL_KEY          = 'nawasikh_players';

// ════════════════════════════════════════════════
// Init
// ════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    buildAvatarGrid();

    // أزرار التسجيل
    document.getElementById('start-btn').addEventListener('click', onStartClick);
    document.getElementById('show-leaderboard-btn').addEventListener('click', ()=>showLeaderboard());
    document.getElementById('player-name-input').addEventListener('keydown', e=>{ if(e.key==='Enter') onStartClick(); });
    document.getElementById('player-name-input').addEventListener('input', onNameInput);

    // داخل اللعبة
    document.getElementById('next-btn').addEventListener('click', goToNext);
    document.getElementById('in-game-exit-btn').addEventListener('click', ()=>requestExit('game'));

    // شاشة إكمال المستوى
    document.getElementById('continue-btn').addEventListener('click', onContinue);
    document.getElementById('lc-exit-btn').addEventListener('click',  ()=>requestExit('level-complete'));

    // تأكيد / إلغاء الخروج
    document.getElementById('confirm-exit-btn').addEventListener('click', confirmExit);
    document.getElementById('cancel-exit-btn').addEventListener('click',  cancelExit);

    // قائمة الإنجاز
    document.getElementById('close-leaderboard-btn').addEventListener('click', ()=>
        document.getElementById('leaderboard-screen').classList.add('hidden'));
    document.getElementById('lb-exit-btn').addEventListener('click', ()=>goToRegister());

    // شاشة النهاية
    document.getElementById('restart-btn').addEventListener('click', onRestartClick);
    document.getElementById('end-leaderboard-btn').addEventListener('click', ()=>showLeaderboard());
    document.getElementById('end-exit-btn').addEventListener('click', ()=>goToRegister());

    // منطقة البطاقات: قبول الإفلات
    const pz = document.getElementById('pieces-container');
    pz.addEventListener('dragover', e=>e.preventDefault());
    pz.addEventListener('drop', e=>{ e.preventDefault(); if(draggedPiece){ pz.appendChild(draggedPiece); draggedPiece=null; checkCompletion(); } });

    window.addEventListener('contextmenu', e=>e.preventDefault());
});

// ════════════════════════════════════════════════
// شبكة الأفاتارات
// ════════════════════════════════════════════════
function buildAvatarGrid() {
    const grid = document.getElementById('avatar-grid');
    AVATARS.forEach((av,i)=>{
        const el = document.createElement('div');
        el.className = 'avatar-option'+(i===0?' selected':'');
        el.textContent = av;
        el.addEventListener('click',()=>{
            document.querySelectorAll('.avatar-option').forEach(a=>a.classList.remove('selected'));
            el.classList.add('selected');
            selectedAvIdx=i; playerAvatar=av;
        });
        grid.appendChild(el);
    });
}

// ════════════════════════════════════════════════
// اقتراح بيانات اللاعب العائد
// ════════════════════════════════════════════════
function onNameInput() {
    const name = document.getElementById('player-name-input').value.trim();
    const ret  = document.getElementById('returning-player');
    if (!name) { ret.classList.add('hidden'); return; }

    const profile = getPlayerProfile(name);
    if (!profile) { ret.classList.add('hidden'); return; }

    const badgesHTML = (profile.badges||[]).slice(0,5).map(id=>{
        const b=BADGES.find(x=>x.id===id); return b?`<span class="ret-badge-chip">${b.icon}</span>`:'';
    }).join('');

    ret.innerHTML = `
        <div class="ret-title">مرحباً بعودتك!</div>
        <div class="ret-row">
            <span class="ret-av">${profile.avatar}</span>
            <div class="ret-info">
                <div class="ret-name">${profile.name}</div>
                <div class="ret-stats">🎮 ${profile.totalGames} لعبة | 🪙 ${profile.totalCoins} عملة | 🏅 أفضل: ${profile.bestScore} نقطة</div>
                <div class="ret-badges">${badgesHTML}</div>
            </div>
        </div>`;
    ret.classList.remove('hidden');

    const avIdx = AVATARS.indexOf(profile.avatar);
    if (avIdx!==-1) {
        document.querySelectorAll('.avatar-option').forEach(a=>a.classList.remove('selected'));
        document.querySelectorAll('.avatar-option')[avIdx].classList.add('selected');
        selectedAvIdx=avIdx; playerAvatar=profile.avatar;
    }
}

// ════════════════════════════════════════════════
// بدء اللعب
// ════════════════════════════════════════════════
function onStartClick() {
    const name = document.getElementById('player-name-input').value.trim();
    if (!name) {
        const inp = document.getElementById('player-name-input');
        inp.focus(); inp.style.borderColor='#EF5350';
        setTimeout(()=>inp.style.borderColor='',1200);
        return;
    }
    playerName   = name;
    playerAvatar = AVATARS[selectedAvIdx];
    gsap.to('#register-screen',{opacity:0,duration:0.4,onComplete:()=>{
        document.getElementById('register-screen').classList.add('hidden');
        initGameSession();
    }});
}

// ════════════════════════════════════════════════
// تهيئة الجلسة
// ════════════════════════════════════════════════
function initGameSession() {
    score=0; errorCount=0; sessionCoins=0;
    currentLevel=1; currentExIndex=0; elapsedSeconds=0;
    document.getElementById('header-avatar').textContent = playerAvatar;
    document.getElementById('header-name').textContent   = playerName;
    document.getElementById('coins-display').textContent = getPlayerProfile(playerName)?.totalCoins||0;
    updateHeader();
    startTimer();
    loadExample();
}

// ════════════════════════════════════════════════
// المؤقت
// ════════════════════════════════════════════════
function startTimer() { clearInterval(timerInterval); elapsedSeconds=0; renderTimer(); timerInterval=setInterval(()=>{elapsedSeconds++;renderTimer();},1000); }
function stopTimer()  { clearInterval(timerInterval); }
function renderTimer() {
    const m=String(Math.floor(elapsedSeconds/60)).padStart(2,'0');
    const s=String(elapsedSeconds%60).padStart(2,'0');
    document.getElementById('timer').textContent=`${m}:${s}`;
}
function formatTime(sec) { return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'); }

// ════════════════════════════════════════════════
// تحديث الهيدر
// ════════════════════════════════════════════════
function updateHeader() {
    document.getElementById('score').innerText  = score;
    document.getElementById('errors').innerText = errorCount;
    document.getElementById('level').innerText  = currentLevel;
    const pct=(currentExIndex/EXAMPLES_PER_LEVEL)*100;
    document.getElementById('progress-bar').style.width=`${pct}%`;
    document.getElementById('progress-text').innerText=`${currentExIndex+1} / ${EXAMPLES_PER_LEVEL}`;
}

// ════════════════════════════════════════════════
// بناء السؤال
// ════════════════════════════════════════════════
function buildQuestion(ex) {
    switch(currentLevel) {
        case 1: return {
            instruction:`✏️ <strong>المستوى 1 – الجملة الاسمية:</strong><br>اختر الكلمتين بالضبط الصحيح ورتّبهما`,
            pieces:shuffle([{text:ex.mubtada,type:"MUBTADA"},{text:ex.khabar_marfu,type:"KHABAR"},{text:ex.mubtada_decoy,type:"DECOY"},{text:ex.khabar_m_decoy,type:"DECOY"}]),
            slotCount:2, validate:seq=>seq[0]==="MUBTADA"&&seq[1]==="KHABAR"
        };
        case 2: return {
            instruction:`🔵 <strong>المستوى 2 – إنَّ وأخواتها:</strong><br>أدخل إنَّ على الجملة واختر الضبط الصحيح`,
            pieces:shuffle([{text:"إنَّ",type:"NASIKH"},{text:ex.mubtada_mansub,type:"ISM"},{text:ex.khabar_marfu,type:"KHABAR"},{text:ex.mubtada_m_decoy,type:"DECOY"},{text:ex.khabar_m_decoy,type:"DECOY"}]),
            slotCount:3, validate:seq=>seq[0]==="NASIKH"&&seq[1]==="ISM"&&seq[2]==="KHABAR"
        };
        case 3: return {
            instruction:`🟠 <strong>المستوى 3 – كانَ وأخواتها:</strong><br>أدخل كانَ على الجملة واختر الضبط الصحيح`,
            pieces:shuffle([{text:ex.nasikh_kana,type:"NASIKH"},{text:ex.mubtada,type:"ISM"},{text:ex.khabar_mansub,type:"KHABAR"},{text:ex.mubtada_decoy,type:"DECOY"},{text:ex.khabar_k_decoy,type:"DECOY"}]),
            slotCount:3, validate:seq=>seq[0]==="NASIKH"&&seq[1]==="ISM"&&seq[2]==="KHABAR"
        };
        case 4: {
            const useInna=Math.random()<0.5;
            return useInna ? {
                instruction:`🟣 <strong>المستوى 4 – مراجعة:</strong><br>كوّن الجملة مع <u>إنَّ</u>`,
                pieces:shuffle([{text:"إنَّ",type:"NASIKH"},{text:ex.mubtada_mansub,type:"ISM"},{text:ex.khabar_marfu,type:"KHABAR"},{text:ex.mubtada_m_decoy,type:"DECOY"},{text:ex.khabar_m_decoy,type:"DECOY"}]),
                slotCount:3, validate:seq=>seq[0]==="NASIKH"&&seq[1]==="ISM"&&seq[2]==="KHABAR"
            } : {
                instruction:`🟣 <strong>المستوى 4 – مراجعة:</strong><br>كوّن الجملة مع <u>كانَ</u>`,
                pieces:shuffle([{text:ex.nasikh_kana,type:"NASIKH"},{text:ex.mubtada,type:"ISM"},{text:ex.khabar_mansub,type:"KHABAR"},{text:ex.mubtada_decoy,type:"DECOY"},{text:ex.khabar_k_decoy,type:"DECOY"}]),
                slotCount:3, validate:seq=>seq[0]==="NASIKH"&&seq[1]==="ISM"&&seq[2]==="KHABAR"
            };
        }
    }
}

// ════════════════════════════════════════════════
// تحميل السؤال
// ════════════════════════════════════════════════
function loadExample() {
    const q=buildQuestion(examples[currentExIndex]);
    currentValidate=q.validate;
    const sc=document.getElementById('slots-container');
    const pc=document.getElementById('pieces-container');
    const existing=[...sc.querySelectorAll('.slot'),...pc.querySelectorAll('.piece')];
    const labels=['أولاً','ثانياً','ثالثاً'];

    const doLoad=()=>{
        sc.innerHTML=''; pc.innerHTML='';
        document.getElementById('feedback').classList.add('hidden');
        document.getElementById('instruction').innerHTML=q.instruction;

        for(let i=0;i<q.slotCount;i++){
            const slot=document.createElement('div');
            slot.className='slot'; slot.dataset.label=labels[i]||'';
            slot.addEventListener('dragover',e=>{e.preventDefault();slot.classList.add('active');});
            slot.addEventListener('dragleave',()=>slot.classList.remove('active'));
            slot.addEventListener('drop',e=>{e.preventDefault();slot.classList.remove('active');dropOnSlot(slot);});
            sc.appendChild(slot);
        }
        q.pieces.forEach(d=>pc.appendChild(createPiece(d)));

        gsap.from('#slots-container .slot',  {y:-20,opacity:0,duration:0.3,stagger:0.07});
        gsap.from('#pieces-container .piece',{y:35,opacity:0,scale:0.8,duration:0.38,stagger:0.07,ease:'back.out(1.5)'});
        updateHeader();
    };

    if(existing.length) gsap.to(existing,{opacity:0,scale:0.75,duration:0.2,onComplete:doLoad});
    else doLoad();
}

function createPiece(data) {
    const p=document.createElement('div');
    p.className='piece'; p.innerText=data.text; p.dataset.type=data.type; p.draggable=true;
    p.addEventListener('dragstart',handleDragStart); p.addEventListener('dragend',handleDragEnd);
    p.addEventListener('touchstart',handleTouchStart,{passive:false});
    p.addEventListener('touchmove', handleTouchMove, {passive:false});
    p.addEventListener('touchend',  handleTouchEnd);
    return p;
}

// ════════════════════════════════════════════════
// نظام الصوت (Web Audio API — بدون ملفات خارجية)
// ════════════════════════════════════════════════
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

// صوت التك عند وضع البطاقة
function playSnap() {
    try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(900, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.1);
    } catch(e) {}
}

// صوت النجاح (أربيجو صاعد)
function playSuccess() {
    try {
        const ctx = getAudioCtx();
        const notes = [523, 659, 784, 1047]; // C5 E5 G5 C6
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain); gain.connect(ctx.destination);
            osc.type = 'sine'; osc.frequency.value = freq;
            const t = ctx.currentTime + i * 0.1;
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.28, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
            osc.start(t); osc.stop(t + 0.35);
        });
    } catch(e) {}
}

// صوت الخطأ (طنين منخفض)
function playError() {
    try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = 'sawtooth'; osc.frequency.value = 140;
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.35);
    } catch(e) {}
}

// ════════════════════════════════════════════════
// Drag & Drop
// ════════════════════════════════════════════════
function handleDragStart(e){draggedPiece=this;this.classList.add('dragging');e.dataTransfer.effectAllowed='move';}
function handleDragEnd(){this.classList.remove('dragging');}
function dropOnSlot(slot){
    if(!draggedPiece) return;
    if(slot.firstChild) document.getElementById('pieces-container').appendChild(slot.firstChild);
    slot.appendChild(draggedPiece);
    playSnap();   // 🔊 صوت التك
    // وميض بصري سريع على الفتحة عند الالتصاق
    slot.classList.add('slot-snapped');
    setTimeout(()=>slot.classList.remove('slot-snapped'), 220);
    draggedPiece=null; checkCompletion();
}

let touchOffsetX,touchOffsetY;
function handleTouchStart(e){
    draggedPiece=this; const rect=this.getBoundingClientRect(),t=e.touches[0];
    touchOffsetX=t.clientX-rect.left; touchOffsetY=t.clientY-rect.top;
    this.classList.add('dragging'); this.style.position='fixed'; this.style.width=rect.width+'px'; this.style.zIndex='1000';
    moveTouchPiece(t.clientX,t.clientY);
}
function handleTouchMove(e){
    e.preventDefault(); if(!draggedPiece) return; const t=e.touches[0]; moveTouchPiece(t.clientX,t.clientY);
    document.querySelectorAll('.slot').forEach(s=>s.classList.remove('active'));
    const el=document.elementFromPoint(t.clientX,t.clientY)?.closest('.slot');
    if(el) el.classList.add('active');
}
function handleTouchEnd(e){
    if(!draggedPiece) return; const t=e.changedTouches[0];
    draggedPiece.classList.remove('dragging');
    ['position','width','top','left','zIndex'].forEach(p=>draggedPiece.style[p]='');
    document.querySelectorAll('.slot').forEach(s=>s.classList.remove('active'));
    const target=document.elementFromPoint(t.clientX,t.clientY)?.closest('.slot');
    if(target){ if(target.firstChild) document.getElementById('pieces-container').appendChild(target.firstChild); target.appendChild(draggedPiece); }
    else document.getElementById('pieces-container').appendChild(draggedPiece);
    draggedPiece=null; checkCompletion();
}
function moveTouchPiece(x,y){ draggedPiece.style.left=(x-touchOffsetX)+'px'; draggedPiece.style.top=(y-touchOffsetY)+'px'; }

// ════════════════════════════════════════════════
// التحقق من الإجابة
// ════════════════════════════════════════════════
function checkCompletion(){
    const slots=Array.from(document.querySelectorAll('#slots-container .slot'));
    if(slots.every(s=>s.firstChild)) validateAnswer(slots);
}
function validateAnswer(slots){
    const seq=slots.map(s=>s.firstChild.dataset.type);
    currentValidate(seq)?handleSuccess(slots):handleError(slots);
}
function handleSuccess(slots){
    score+=10; updateHeader();
    playSuccess(); // 🎵 صوت النجاح
    // وميض أخضر على الفتحات
    slots.forEach(s=>{
        s.classList.add('success-slot','slot-flash');
        setTimeout(()=>s.classList.remove('slot-flash'), 700);
    });
    confetti({particleCount:110,spread:65,origin:{y:0.65},colors:['#5C6BC0','#26A69A','#F9A825']});
    document.getElementById('feedback-title').innerText='ممتاز! ✅';
    document.getElementById('feedback-message').innerText='الكلمات صحيحة ومرتبة بضبط سليم.';
    document.getElementById('feedback').classList.remove('hidden');
    gsap.from('#feedback',{y:70,opacity:0,duration:0.45,ease:'back.out(1.5)'});
}
function handleError(slots){
    errorCount++; updateHeader();
    playError(); // 🔴 صوت الخطأ
    // اهتزاز البطاقات المحتلة + لون أحمر على الفتحات
    slots.forEach(s=>{
        s.classList.add('error-slot');
        if(s.firstChild){
            s.firstChild.classList.add('piece-error');
            setTimeout(()=>s.firstChild?.classList.remove('piece-error'),600);
        }
    });
    setTimeout(()=>{
        slots.forEach(s=>{
            s.classList.remove('error-slot');
            if(s.firstChild) document.getElementById('pieces-container').appendChild(s.firstChild);
        });
    },900);
}

// ════════════════════════════════════════════════
// التنقل — مع شاشة إكمال المستوى
// ════════════════════════════════════════════════
function goToNext(){
    currentExIndex++;
    if(currentExIndex>=EXAMPLES_PER_LEVEL){
        // أنهى المستوى الحالي
        currentExIndex=0;
        showLevelComplete(currentLevel); // عرض شاشة الإنجاز قبل الانتقال
    } else {
        loadExample();
    }
}

// ════════════════════════════════════════════════
// شاشة إكمال المستوى ✨
// ════════════════════════════════════════════════
function showLevelComplete(level){
    stopTimer(); // إيقاف مؤقت التشجيع (لا نوقفه نهائياً)

    const data = LEVEL_COMPLETE_DATA[level];
    document.getElementById('lc-emoji').textContent    = data.emoji;
    document.getElementById('lc-title').textContent    = data.title;
    document.getElementById('lc-subtitle').textContent = `جيد جداً يا ${playerName}!`;
    document.getElementById('lc-motivation').innerHTML = getMotivationMessage(level, errorCount);
    document.getElementById('lc-level').textContent    = level;
    document.getElementById('lc-score').textContent    = score;
    document.getElementById('lc-errors').textContent   = errorCount;
    document.getElementById('lc-time').textContent     = formatTime(elapsedSeconds);

    // معاينة المستوى التالي (إن وجد)
    const nlp = document.getElementById('next-level-preview');
    if(level < TOTAL_LEVELS){
        document.getElementById('nlp-icon').textContent = data.nextIcon;
        document.getElementById('nlp-text').textContent = `المستوى القادم: ${data.nextName}`;
        nlp.classList.remove('hidden');
    } else {
        nlp.classList.add('hidden');
    }

    const lc = document.getElementById('level-complete-screen');
    lc.classList.remove('hidden');
    gsap.from('#level-complete-screen .overlay-content',{scale:0.65,opacity:0,duration:0.55,ease:'back.out(1.5)'});
}

// المتابعة بعد إكمال المستوى
function onContinue(){
    document.getElementById('level-complete-screen').classList.add('hidden');
    currentLevel++;
    if(currentLevel>TOTAL_LEVELS){
        finishGame();
    } else {
        startTimer(); // إعادة تشغيل المؤقت
        loadExample();
    }
}

// ════════════════════════════════════════════════
// منطق الخروج
// ════════════════════════════════════════════════
function requestExit(context){
    exitContext = context;
    // رسالة التحذير تختلف حسب السياق
    let msg = '';
    if(context === 'game'){
        const completedLevels = currentLevel - 1;
        if(completedLevels === 0){
            msg = `⚠️ لم تُكمل أي مستوى بعد. <span class="warning-high">ستفقد جميع النقاط (${score} نقطة) عند الخروج.</span>`;
        } else {
            msg = `أكملت ${completedLevels} مستوى بنجاح. <span class="warning-med">ستفقد النقاط المكتسبة في المستوى الحالي (${score} نقطة) ولن تُحفظ النتيجة النهائية.</span>`;
        }
    } else {
        // خروج من شاشة إكمال المستوى (يُمكن الحفظ الجزئي)
        msg = `أكملت ${currentLevel} مستوى. <span class="warning-med">هل تريد الخروج الآن؟ لن تُحتسب نتيجتك الكاملة في قائمة الإنجاز.</span>`;
    }
    document.getElementById('exit-warning-msg').innerHTML = msg;
    document.getElementById('exit-warning-screen').classList.remove('hidden');
    gsap.from('#exit-warning-screen .overlay-content',{scale:0.8,opacity:0,duration:0.3,ease:'back.out(1.3)'});
}

function confirmExit(){
    // إغلاق التحذير وجميع الشاشات المفتوحة
    ['exit-warning-screen','level-complete-screen','feedback'].forEach(id=>
        document.getElementById(id).classList.add('hidden'));
    stopTimer();
    goToRegister();
}

function cancelExit(){
    document.getElementById('exit-warning-screen').classList.add('hidden');
    // إن كنا في شاشة إكمال المستوى نُعيدها
    if(exitContext==='level-complete'){
        document.getElementById('level-complete-screen').classList.remove('hidden');
    } else {
        startTimer(); // استئناف المؤقت
    }
}

function goToRegister(){
    ['end-screen','leaderboard-screen','level-complete-screen','exit-warning-screen'].forEach(id=>
        document.getElementById(id).classList.add('hidden'));
    const reg = document.getElementById('register-screen');
    reg.style.opacity='1'; reg.classList.remove('hidden');
    onNameInput(); // تحديث بيانات اللاعب العائد
}

// ════════════════════════════════════════════════
// إنهاء اللعبة + حفظ النتائج
// ════════════════════════════════════════════════
function finishGame(){
    stopTimer();
    sessionCoins = calcCoins(score, errorCount, elapsedSeconds);

    const lbEntry = {name:playerName,avatar:playerAvatar,score,errors:errorCount,time:elapsedSeconds,date:new Date().toLocaleDateString('ar-EG')};
    saveLbEntry(lbEntry);
    const rank = getPlayerRank(lbEntry);

    const profile = updatePlayerProfile(playerName, playerAvatar, {score,errors:errorCount,time:elapsedSeconds,coins:sessionCoins,rank});
    const newBadgeIds = calcNewBadges({score,errors:errorCount,time:elapsedSeconds,rank}, profile);
    if(newBadgeIds.length) addBadgesToProfile(playerName, newBadgeIds);

    // تحديث رصيد العملات في الهيدر
    document.getElementById('coins-display').textContent = profile.totalCoins;

    renderEndScreen(rank, profile, newBadgeIds);
}

// ════════════════════════════════════════════════
// شاشة النهاية
// ════════════════════════════════════════════════
function renderEndScreen(rank, profile, newBadgeIds){
    document.getElementById('end-avatar').textContent   = playerAvatar;
    document.getElementById('end-name').textContent     = `أحسنت يا ${playerName}!`;
    document.getElementById('final-score').textContent  = score;
    document.getElementById('final-coins').textContent  = `+${sessionCoins}`;
    document.getElementById('final-errors').textContent = errorCount;
    document.getElementById('final-time').textContent   = formatTime(elapsedSeconds);
    document.getElementById('final-rank').textContent   = `#${rank}`;
    document.getElementById('total-coins').textContent  = profile.totalCoins;

    // النجوم
    const stars = calcStars(errorCount);
    const sc = document.getElementById('star-rating');
    sc.innerHTML='';
    for(let i=1;i<=3;i++){
        const s=document.createElement('span');
        s.className='star'+(i<=stars?' lit':''); s.textContent='⭐'; sc.appendChild(s);
    }
    gsap.from('.star.lit',{scale:0,duration:0.4,stagger:0.15,ease:'back.out(2)',delay:0.3});

    // شارات جديدة
    const nbSec=document.getElementById('new-badges-section');
    if(newBadgeIds.length){
        nbSec.classList.remove('hidden');
        const nbList=document.getElementById('new-badges-list'); nbList.innerHTML='';
        newBadgeIds.forEach(id=>{
            const b=BADGES.find(x=>x.id===id); if(!b) return;
            const chip=document.createElement('div'); chip.className='badge-chip new-badge';
            chip.innerHTML=`<span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span><span class="badge-desc">${b.desc}</span>`;
            nbList.appendChild(chip);
        });
        gsap.from('.new-badge',{scale:0,duration:0.5,stagger:0.12,ease:'back.out(2)',delay:0.6});
    } else nbSec.classList.add('hidden');

    // كل الشارات
    const allList=document.getElementById('all-badges-list'); allList.innerHTML='';
    const earnedIds=profile.badges||[];
    BADGES.forEach(b=>{
        const earned=earnedIds.includes(b.id);
        const chip=document.createElement('div'); chip.className='badge-chip'+(earned?'':' locked'); chip.title=b.desc;
        chip.innerHTML=`<span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span>`;
        allList.appendChild(chip);
    });

    document.getElementById('end-screen').classList.remove('hidden');
    gsap.from('#end-screen .overlay-content',{scale:0.65,opacity:0,duration:0.55,ease:'back.out(1.5)'});
    if(errorCount===0) confetti({particleCount:250,spread:100,origin:{y:0.5}});
}

// ════════════════════════════════════════════════
// حساب الشارات الجديدة
// ════════════════════════════════════════════════
function calcNewBadges(sessionData, profile){
    const already=profile.badges||[];
    return BADGES.filter(b=>!already.includes(b.id)&&b.check(sessionData,profile)).map(b=>b.id);
}

// ════════════════════════════════════════════════
// LocalStorage: بروفايلات اللاعبين
// ════════════════════════════════════════════════
function getAllProfiles(){ try{return JSON.parse(localStorage.getItem(LS_PL_KEY))||{};}catch{return{};} }
function saveAllProfiles(p){ localStorage.setItem(LS_PL_KEY,JSON.stringify(p)); }
function getPlayerProfile(name){ return getAllProfiles()[name]||null; }

function updatePlayerProfile(name, avatar, sessionData){
    const profiles=getAllProfiles();
    const prev=profiles[name]||{name,avatar,totalGames:0,bestScore:0,bestTime:Infinity,totalCoins:0,badges:[],perfectStreak:0,history:[]};
    prev.avatar=avatar; prev.totalGames+=1; prev.totalCoins+=sessionData.coins;
    if(sessionData.score>prev.bestScore) prev.bestScore=sessionData.score;
    if(sessionData.time<prev.bestTime)   prev.bestTime=sessionData.time;
    prev.perfectStreak=sessionData.errors===0?(prev.perfectStreak||0)+1:0;
    prev.history.push({score:sessionData.score,errors:sessionData.errors,time:sessionData.time,coins:sessionData.coins,rank:sessionData.rank,date:new Date().toLocaleDateString('ar-EG')});
    profiles[name]=prev; saveAllProfiles(profiles); return prev;
}

function addBadgesToProfile(name, badgeIds){
    const profiles=getAllProfiles(); if(!profiles[name]) return;
    profiles[name].badges=[...new Set([...(profiles[name].badges||[]),...badgeIds])];
    saveAllProfiles(profiles);
}

// ════════════════════════════════════════════════
// LocalStorage: المتصدرون
// ════════════════════════════════════════════════
function getLeaderboard(){ try{return JSON.parse(localStorage.getItem(LS_LB_KEY))||[];}catch{return[];} }
function saveLbEntry(entry){
    const lb=getLeaderboard(); lb.push(entry);
    lb.sort((a,b)=>a.errors-b.errors||a.time-b.time||b.score-a.score);
    localStorage.setItem(LS_LB_KEY,JSON.stringify(lb));
}
function getPlayerRank(entry){
    const lb=getLeaderboard();
    for(let i=0;i<lb.length;i++){
        if(lb[i].name===entry.name&&lb[i].score===entry.score&&lb[i].errors===entry.errors&&lb[i].time===entry.time) return i+1;
    }
    return lb.length;
}

// ════════════════════════════════════════════════
// عرض قائمة الإنجاز
// ════════════════════════════════════════════════
function showLeaderboard(){
    const lb=getLeaderboard();
    const list=document.getElementById('leaderboard-list');
    list.innerHTML='';

    if(!lb.length){
        list.innerHTML=`<div class="lb-empty">لا توجد نتائج بعد.<br>كن أول من يُكمل اللعبة! 🚀</div>`;
    } else {
        const icons=['🥇','🥈','🥉'];
        const seen=new Set();
        const unique=lb.filter(e=>{if(seen.has(e.name))return false;seen.add(e.name);return true;});
        unique.forEach((entry,i)=>{
            const profile=getPlayerProfile(entry.name);
            const badgeIcons=(profile?.badges||[]).slice(0,4).map(id=>{const b=BADGES.find(x=>x.id===id);return b?`<span class="lb-badge-icon">${b.icon}</span>`:''}).join('');
            const row=document.createElement('div');
            row.className=`lb-row rank-${i+1}`;
            row.innerHTML=`
                <div class="lb-rank">${icons[i]||(i+1)}</div>
                <div class="lb-avatar">${entry.avatar}</div>
                <div class="lb-info">
                    <div class="lb-player-name">${entry.name}</div>
                    <div class="lb-player-badges">${badgeIcons}</div>
                    <div class="lb-meta">${entry.date}</div>
                </div>
                <div class="lb-stats">
                    <div class="lb-score-val">${entry.score} نقطة</div>
                    <div class="lb-coins-val">🪙 ${profile?.totalCoins||0}</div>
                    <div class="lb-err-time">❌ ${entry.errors} | ⏱ ${formatTime(entry.time)}</div>
                </div>`;
            list.appendChild(row);
        });
    }
    document.getElementById('leaderboard-screen').classList.remove('hidden');
    gsap.from('#leaderboard-screen .overlay-content',{scale:0.85,opacity:0,duration:0.4,ease:'back.out(1.3)'});
}

// ════════════════════════════════════════════════
// إعادة اللعب
// ════════════════════════════════════════════════
function onRestartClick(){
    const end=document.getElementById('end-screen');
    gsap.to(end,{opacity:0,duration:0.3,onComplete:()=>{ end.classList.add('hidden'); end.style.opacity='1'; goToRegister(); }});
}

// ════════════════════════════════════════════════
// خلط المصفوفة
// ════════════════════════════════════════════════
function shuffle(arr){
    const a=[...arr];
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
}
