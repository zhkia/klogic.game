document.addEventListener('DOMContentLoaded', () => {

    const QUESTIONS_DB = [
        { id: 1, type: "kmap-2", topic: "Boolean Algebra", question: "Simplify the K-Map: 1s at indices 2 and 3.", data: { vars: ["A", "B"], ones: [2, 3] }, options: ["A", "B", "A'", "B'"], correct: 0 },
        { id: 2, type: "kmap-2", topic: "Boolean Algebra", question: "Simplify: 1s at indices 0 and 2.", data: { vars: ["A", "B"], ones: [0, 2] }, options: ["A", "B'", "A'", "B"], correct: 1 },
        { id: 3, type: "kmap-2", topic: "Boolean Algebra", question: "Pattern Check: 1s at 1 and 2.", data: { vars: ["A", "B"], ones: [1, 2] }, options: ["AND", "OR", "XOR", "NAND"], correct: 2 },
        { id: 4, type: "kmap-2", topic: "Boolean Algebra", question: "Simplify: 1s at 0, 1, 2, 3.", data: { vars: ["A", "B"], ones: [0, 1, 2, 3] }, options: ["0", "1", "A", "AB"], correct: 1 },
        { id: 5, type: "kmap-2", topic: "Boolean Algebra", question: "Simplify: 1s at index 3.", data: { vars: ["A", "B"], ones: [3] }, options: ["A + B", "AB", "A'B'", "A"], correct: 1 },
        { id: 6, type: "kmap-3", topic: "K-Map (3-Var)", question: "Group 1s at 0, 1, 4, 5. Term?", data: { vars: ["A", "BC"], ones: [0, 1, 4, 5] }, options: ["B'", "C'", "A", "BC"], correct: 0 },
        { id: 7, type: "kmap-3", topic: "K-Map (3-Var)", question: "Term for indices 0 and 1?", data: { vars: ["A", "BC"], ones: [0, 1] }, options: ["A'B'", "A'C", "BC", "A"], correct: 0 },
        { id: 8, type: "kmap-3", topic: "K-Map (3-Var)", question: "Corner Grouping: 0, 2, 4, 6.", data: { vars: ["A", "BC"], ones: [0, 2, 4, 6] }, options: ["C'", "B", "A'", "C"], correct: 0 },
        { id: 9, type: "kmap-3", topic: "K-Map (3-Var)", question: "What is Gray Code for col 3?", data: { vars: ["A", "BC"], ones: [] }, options: ["11", "10", "01", "00"], correct: 1 },
        { id: 10, type: "kmap-3", topic: "K-Map (3-Var)", question: "Full row A=1 is 1s.", data: { vars: ["A", "BC"], ones: [4,5,6,7] }, options: ["A", "B", "C", "1"], correct: 0 },
        { id: 11, type: "tree", topic: "Binary Trees", question: "PRE-ORDER Traversal (Root, Left, Right).", data: { structure: { id: "1", left: { id: "2" }, right: { id: "3" } } }, options: ["1-2-3", "2-1-3", "2-3-1", "3-2-1"], correct: 0 },
        { id: 12, type: "tree", topic: "Binary Trees", question: "IN-ORDER Traversal (Left, Root, Right).", data: { structure: { id: "A", left: { id: "B" }, right: { id: "C" } } }, options: ["B-A-C", "A-B-C", "B-C-A", "C-B-A"], correct: 0 },
        { id: 13, type: "tree", topic: "Binary Trees", question: "POST-ORDER Traversal.", data: { structure: { id: "+", left: { id: "A" }, right: { id: "B" } } }, options: ["A B +", "+ A B", "A + B", "B A +"], correct: 0 },
        { id: 14, type: "tree", topic: "Binary Trees", question: "Identify the Leaf Node.", data: { structure: { id: "R", left: { id: "A" }, right: { id: "B" } } }, options: ["R", "A & B", "Only A", "None"], correct: 1 },
        { id: 15, type: "tree", topic: "Binary Trees", question: "Tree Height (Root=0).", data: { structure: { id: "A", left: { id: "B", left: {id:"C"} }, right: { id: "D" } } }, options: ["2", "1", "3", "0"], correct: 0 },
        { id: 16, type: "tree", topic: "Binary Trees", question: "Identify Root.", data: { structure: { id: "X", left: { id: "Y" }, right: { id: "Z" } } }, options: ["X", "Y", "Z", "All"], correct: 0 },
        { id: 17, type: "tree", topic: "Binary Trees", question: "Parent of D?", data: { structure: { id: "A", left: { id: "B", left: {id:"D"} } } }, options: ["A", "B", "D", "None"], correct: 1 },
        { id: 18, type: "tree", topic: "Binary Trees", question: "Full Binary Tree check.", data: { structure: { id: "A", left: { id: "B" }, right: { id: "C" } } }, options: ["Yes", "No"], correct: 0 },
        { id: 19, type: "tree", topic: "Binary Trees", question: "Expression Tree for 1+2.", data: { structure: { id: "+", left: { id: "1" }, right: { id: "2" } } }, options: ["1+2", "12+", "+12", "2+1"], correct: 0 },
        { id: 20, type: "tree", topic: "Binary Trees", question: "Max nodes at level 2?", data: { structure: { id: "R" } }, options: ["2", "4", "8", "1"], correct: 1 },
        { id: 21, type: "matrix", topic: "Matrices", question: "Adjacency Matrix for A-B.", data: { nodes: ["A", "B"], edges: [[0, 1]] }, options: ["[[0,1],[1,0]]", "[[1,0],[0,1]]", "[[0,0],[1,1]]", "[[1,1],[0,0]]"], correct: 0 },
        { id: 22, type: "matrix", topic: "Matrices", question: "Degree of Node 2?", data: { nodes: ["1", "2", "3"], edges: [[1, 0], [1, 2]] }, options: ["1", "2", "3", "0"], correct: 1 },
        { id: 23, type: "matrix", topic: "Matrices", question: "Is graph connected?", data: { nodes: ["A", "B", "C"], edges: [[0, 1]] }, options: ["No", "Yes"], correct: 0 },
        { id: 24, type: "matrix", topic: "Matrices", question: "K3 Complete Graph edges.", data: { nodes: ["1", "2", "3"], edges: [[0,1],[1,2],[2,0]] }, options: ["3", "2", "4", "6"], correct: 0 },
        { id: 25, type: "matrix", topic: "Matrices", question: "Loop at Node A.", data: { nodes: ["A"], edges: [[0,0]] }, options: ["Matrix[0][0]=1", "Matrix[0][1]=1", "Matrix[1][0]=1", "0"], correct: 0 },
        { id: 26, type: "matrix", topic: "Matrices", question: "Directed edge A->B.", data: { nodes: ["A","B"], edges: [] }, options: ["Matrix[0][1]=1", "Matrix[1][0]=1", "Symmetric", "Diagonal"], correct: 0 },
        { id: 27, type: "matrix", topic: "Matrices", question: "Matrix size for 4 nodes.", data: { nodes: ["1","2","3","4"], edges: [] }, options: ["4x4", "2x4", "4x2", "16x1"], correct: 0 },
        { id: 28, type: "matrix", topic: "Matrices", question: "Sum of row degrees.", data: { nodes: ["A","B"], edges: [[0,1]] }, options: ["2x Edges", "Edges", "Nodes", "0"], correct: 0 },
        { id: 29, type: "matrix", topic: "Matrices", question: "Isolated Node row.", data: { nodes: ["A","B"], edges: [] }, options: ["All 0s", "All 1s", "Diagonal 1", "None"], correct: 0 },
        { id: 30, type: "matrix", topic: "Matrices", question: "Identify Path length.", data: { nodes: ["1","2","3"], edges: [[0,1],[1,2]] }, options: ["2", "3", "1", "0"], correct: 0 }
    ];

    const audio = new (window.AudioContext || window.webkitAudioContext)();
    function sfx(type) {
        if(audio.state === 'suspended') audio.resume();
        const o = audio.createOscillator(), g = audio.createGain();
        o.connect(g); g.connect(audio.destination);
        const t = audio.currentTime;
        if(type==='click'){ o.frequency.setValueAtTime(800,t); o.frequency.exponentialRampToValueAtTime(100,t+0.1); g.gain.setValueAtTime(0.1,t); o.start(t); o.stop(t+0.1); }
        else if(type==='win'){ o.type='triangle'; o.frequency.setValueAtTime(440,t); o.frequency.setValueAtTime(880,t+0.1); g.gain.setValueAtTime(0.1,t); g.gain.linearRampToValueAtTime(0,t+0.4); o.start(t); o.stop(t+0.4); }
        else if(type==='lose'){ o.type='sawtooth'; o.frequency.setValueAtTime(150,t); o.frequency.linearRampToValueAtTime(50,t+0.3); g.gain.setValueAtTime(0.1,t); g.gain.linearRampToValueAtTime(0,t+0.3); o.start(t); o.stop(t+0.3); }
    }

    const MAX_TIME = 15;
    let state = { gameQ: [], idx: 0, hp: 100, score: 0, timer: MAX_TIME, hacks: {f50:1, frz:1}, interval: null };

    const D = {
        screens: { title: document.getElementById('title-screen'), game: document.getElementById('game-interface'), over: document.getElementById('modal-overlay'), end: document.getElementById('end-modal'), pause: document.getElementById('pause-modal'), info: document.getElementById('info-modal') },
        ui: { map: document.getElementById('progress-map'), ai: document.getElementById('ai-core'), tBar: document.getElementById('timer-bar'), topic: document.getElementById('topic-tag'), svg: document.getElementById('svg-content'), txt: document.getElementById('question-text'), opts: document.getElementById('options-container'), hp: document.getElementById('hp-fill'), sc: document.getElementById('score'), fb: document.getElementById('feedback-overlay'), fbT: document.getElementById('feedback-title'), fbM: document.getElementById('feedback-text') },
        btn: { start: document.getElementById('btn-start'), how: document.getElementById('btn-how'), menu: document.getElementById('btn-menu'), resume: document.getElementById('btn-resume'), exit: document.getElementById('btn-exit'), next: document.getElementById('btn-next'), home: document.getElementById('btn-home'), f50: document.getElementById('btn-5050'), frz: document.getElementById('btn-freeze'), closeInfo: document.getElementById('btn-close-info') }
    };

    function init() {
        createParticles();
        document.getElementById('high-score-val').innerText = localStorage.getItem('kLogic_Best') || 0;
        
        D.btn.start.onclick = start;
        D.btn.how.onclick = () => showModal('info');
        D.btn.closeInfo.onclick = hideModal;
        D.btn.menu.onclick = () => { clearInterval(state.interval); showModal('pause'); };
        D.btn.resume.onclick = () => { hideModal(); startTimer(false); };
        D.btn.exit.onclick = () => location.reload();
        D.btn.home.onclick = () => location.reload();
        D.btn.next.onclick = nextQ;
        D.btn.f50.onclick = use5050;
        D.btn.frz.onclick = useFreeze;

        document.querySelectorAll('button').forEach(b => {
            b.onclick = (e) => {
                if(b.id !== 'btn-start' && b.id !== 'btn-next') sfx('click');
                if(b.id === 'btn-start') start();
                if(b.id === 'btn-next') nextQ();
                if(b.id === 'btn-how') showModal('info');
                if(b.id === 'btn-close-info') hideModal();
                if(b.id === 'btn-menu') { clearInterval(state.interval); showModal('pause'); }
                if(b.id === 'btn-resume') { hideModal(); startTimer(false); }
                if(b.id === 'btn-exit') location.reload();
                if(b.id === 'btn-home') location.reload();
                if(b.id === 'btn-5050') use5050();
                if(b.id === 'btn-freeze') useFreeze();
            }
        });
    }

    function start() {
        state.idx = 0; state.hp = 100; state.score = 0; state.hacks = {f50:1, frz:1};
        state.gameQ = shuffle([...QUESTIONS_DB]); 
        
        D.ui.map.innerHTML = '';
        state.gameQ.forEach(() => {
            const n = document.createElement('div'); n.className = 'map-node';
            D.ui.map.appendChild(n);
        });

        D.screens.title.classList.add('hidden');
        D.screens.game.classList.remove('hidden');
        updateStats();
        loadQ();
    }

    function loadQ() {
        if(state.idx >= state.gameQ.length) return end(true);
        const q = state.gameQ[state.idx];
        
        Array.from(D.ui.map.children).forEach(c => c.classList.remove('active'));
        if(D.ui.map.children[state.idx]) D.ui.map.children[state.idx].classList.add('active');

        setAI('idle');
        D.ui.fb.classList.add('hidden');
        D.ui.topic.innerText = q.topic;
        D.ui.txt.innerText = q.question;
        D.ui.svg.innerHTML = '';
        D.ui.opts.innerHTML = '';

        if(q.type.includes('kmap')) renderKMap(q.type, q.data);
        else if(q.type === 'tree') renderTree(q.data);
        else if(q.type === 'matrix') renderMatrix(q.data);

        q.options.forEach((opt, i) => {
            const b = document.createElement('button');
            b.className = 'option-btn'; b.innerText = opt;
            b.onclick = (e) => { e.stopPropagation(); answer(i, q); };
            D.ui.opts.appendChild(b);
        });

        D.btn.f50.disabled = !state.hacks.f50;
        D.btn.frz.disabled = !state.hacks.frz;
        startTimer(true);
    }

    function startTimer(reset) {
        if(reset) state.timer = MAX_TIME;
        clearInterval(state.interval);
        D.ui.tBar.style.width = '100%';
        D.ui.tBar.style.background = 'var(--neon-gold)';
        
        state.interval = setInterval(() => {
            state.timer--;
            const pct = (state.timer / MAX_TIME) * 100;
            D.ui.tBar.style.width = pct + '%';
            if(state.timer < 5) D.ui.tBar.style.background = 'var(--neon-red)';
            if(state.timer <= 0) { clearInterval(state.interval); answer(-1, state.gameQ[state.idx]); }
        }, 1000);
    }

    function answer(idx, q) {
        clearInterval(state.interval);
        const node = D.ui.map.children[state.idx];
        const isCorrect = idx === q.correct;
        
        if(isCorrect) {
            sfx('win'); setAI('correct'); state.score += 100 + (state.timer * 10);
            node.classList.add('correct'); showFeedback("ACCESS GRANTED", "Logic Verified.", true);
        } else {
            sfx('lose'); setAI('wrong'); state.hp -= 34; 
            node.classList.add('wrong'); showFeedback("ACCESS DENIED", "Incorrect.", false);
        }
        updateStats();
    }

    function nextQ() {
        if(state.hp <= 0) return end(false);
        state.idx++;
        if(state.idx < state.gameQ.length) loadQ();
        else end(true);
    }

    function end(win) {
        showModal('end');
        document.getElementById('end-title').innerText = win ? "SYSTEM HACKED" : "FATAL ERROR";
        document.getElementById('end-title').style.color = win ? "var(--neon-green)" : "var(--neon-red)";
        document.getElementById('end-msg').innerText = win ? "Root access granted." : "Integrity Failure.";
        document.getElementById('final-score').innerText = state.score;
        const best = localStorage.getItem('kLogic_Best') || 0;
        if(state.score > best) localStorage.setItem('kLogic_Best', state.score);
    }

    function setAI(mode) { D.ui.ai.className = `ai-core ${mode}`; }
    function showFeedback(t, m, win) {
        D.ui.fbT.innerText = t; D.ui.fbT.style.color = win ? "var(--neon-green)" : "var(--neon-red)";
        D.ui.fbM.innerText = m; D.ui.fb.classList.remove('hidden');
    }
    function updateStats() {
        D.ui.hp.style.width = Math.max(0, state.hp) + '%';
        D.ui.hp.style.background = state.hp > 50 ? 'var(--neon-green)' : 'var(--neon-red)';
        D.ui.sc.innerText = state.score;
    }
    function use5050() {
        state.hacks.f50 = 0; D.btn.f50.disabled = true;
        const q = state.gameQ[state.idx];
        const opts = Array.from(D.ui.opts.children);
        const wrong = opts.filter((_, i) => i !== q.correct);
        shuffle(wrong).slice(0, 2).forEach(b => { b.style.opacity = 0.2; b.disabled = true; });
    }
    function useFreeze() {
        state.hacks.frz = 0; D.btn.frz.disabled = true;
        clearInterval(state.interval); D.ui.tBar.style.background = 'var(--neon-cyan)';
    }
    function showModal(id) { D.screens.over.classList.remove('hidden'); D.screens[id].classList.remove('hidden'); }
    function hideModal() { D.screens.over.classList.add('hidden'); Array.from(D.screens.over.children).forEach(c => c.classList.add('hidden')); }
    function shuffle(a) { for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
    function createParticles() { for(let i=0; i<20; i++){const d=document.createElement('div');d.className='particle';d.style.left=Math.random()*100+'vw';d.style.animationDelay=Math.random()*5+'s';document.getElementById('particles').appendChild(d);} }

    const NS="http://www.w3.org/2000/svg";
    function svg(w,h){const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox",`0 0 ${w} ${h}`);return s;}
    
    function renderKMap(t,d){
        const is3=t.includes('3'),c=is3?4:2,s=svg(c*55+40,160);
        const txt=(x,y,v)=>{const e=document.createElementNS(NS,"text");e.setAttribute("x",x);e.setAttribute("y",y);e.textContent=v;e.classList.add("k-text");s.appendChild(e);};
        txt(20,20,d.vars.join('\\'));
        for(let r=0;r<2;r++){
            txt(10,60+r*55,r);
            for(let k=0;k<c;k++){
                if(r===0)txt(50+k*55,20,is3?['00','01','11','10'][k]:k);
                const R=document.createElementNS(NS,"rect");
                R.setAttribute("x",35+k*55);R.setAttribute("y",35+r*55);
                R.setAttribute("width",50);R.setAttribute("height",50);
                R.classList.add("k-cell");
                if(d.ones.includes(r*c+k)){R.classList.add("k-one");txt(60+k*55,60+r*55,"1");}else txt(60+k*55,60+r*55,"0");
                s.appendChild(R);
            }
        }
        D.ui.svg.appendChild(s);
    }

    function renderTree(d){const s=svg(400,200);function dr(n,x,y,l){if(!n)return;const o=80/(l+1);if(n.left){const L=document.createElementNS(NS,"line");L.setAttribute("x1",x);L.setAttribute("y1",y);L.setAttribute("x2",x-o);L.setAttribute("y2",y+50);L.classList.add("tree-link");s.prepend(L);dr(n.left,x-o,y+50,l+1);}if(n.right){const L=document.createElementNS(NS,"line");L.setAttribute("x1",x);L.setAttribute("y1",y);L.setAttribute("x2",x+o);L.setAttribute("y2",y+50);L.classList.add("tree-link");s.prepend(L);dr(n.right,x+o,y+50,l+1);}const C=document.createElementNS(NS,"circle");C.setAttribute("cx",x);C.setAttribute("cy",y);C.setAttribute("r",15);C.classList.add("tree-node");s.appendChild(C);const T=document.createElementNS(NS,"text");T.setAttribute("x",x);T.setAttribute("y",y+1);T.textContent=n.id;T.classList.add("k-text");s.appendChild(T);}dr(d.structure,200,30,0);D.ui.svg.appendChild(s);}
    
    function renderMatrix(d){
        const s = svg(300,200);
        const count = d.nodes.length;
        const cx = 150, cy = 100, r = 70;
        const points = d.nodes.map((_, i) => {
            const angle = (2 * Math.PI * i) / count - (Math.PI / 2);
            return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
        });

        d.edges.forEach(e => {
            if(points[e[0]] && points[e[1]]) {
                const L = document.createElementNS(NS,"line");
                L.setAttribute("x1", points[e[0]].x); L.setAttribute("y1", points[e[0]].y);
                L.setAttribute("x2", points[e[1]].x); L.setAttribute("y2", points[e[1]].y);
                L.classList.add("tree-link"); s.appendChild(L);
            }
        });

        d.nodes.forEach((n, i) => {
            const C = document.createElementNS(NS,"circle");
            C.setAttribute("cx", points[i].x); C.setAttribute("cy", points[i].y); C.setAttribute("r", 15);
            C.classList.add("tree-node"); s.appendChild(C);
            const T = document.createElementNS(NS,"text");
            T.setAttribute("x", points[i].x); T.setAttribute("y", points[i].y + 1);
            T.textContent = n; T.classList.add("k-text"); s.appendChild(T);
        });
        D.ui.svg.appendChild(s);
    }

    init();
});