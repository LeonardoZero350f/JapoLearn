// Prácticas N7 — motor independiente del cuestionario por capítulos.
// Requiere quizData, shuffle y playBackgroundMusic definidos en index.html.
(function () {
  'use strict';

  const setup = {
    voc1: { name: 'Vocabulario · Actividad 1', desc: 'Elegí la escritura japonesa correcta', amount: 15, mode: 'choice' },
    voc2: { name: 'Vocabulario · Actividad 2', desc: 'Completá la oración con la palabra adecuada', amount: 10, mode: 'drop' },
    gram1: { name: 'Gramática · Actividad 1', desc: 'Completá la oración con la partícula correcta', amount: 6, mode: 'drop' },
    gram2: { name: 'Gramática · Actividad 2', desc: 'Elegí la forma gramatical correcta', amount: 9, mode: 'drop' },
    gram3: { name: 'Gramática · Actividad 3', desc: 'Completá el diálogo', amount: 5, mode: 'drop' },
    gram4: { name: 'Gramática · Actividad 4', desc: 'Leé el texto y respondé la pregunta', amount: 5, mode: 'choice' },
    gram5: { name: 'Gramática · Actividad 5', desc: 'Compras: ¿cuánto gastó?', amount: 5, mode: 'choice' }
  };
  const el = id => document.getElementById(id);
  const appViews = ['menu-view', 'quiz-view', 'results-view', 'adjective-view', 'adjective-results-view', 'n7-menu-view', 'n7-practice-view', 'n7-results-view'];
  let section = 'vocab';
  let session = null;
  let timer = null;
  let seconds = 0;
  let picked = null;
  let drag = null;
  let suppressClick = false;
  let recentIds = {};

  function switchTo(id) {
    appViews.forEach(name => el(name).classList.toggle('hidden', name !== id));
  }
  function timeText(sec) {
    return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
  }
  function clearN7Timer() { clearInterval(timer); timer = null; }
  function startN7Timer() {
    clearN7Timer(); seconds = 0;
    el('n7-timer').textContent = '00:00';
    timer = setInterval(() => { seconds++; el('n7-timer').textContent = timeText(seconds); },1000);
  }
  function cleanupDrag() {
    if (drag?.ghost) drag.ghost.remove();
    drag = null;
    el('n7-slot')?.classList.remove('over');
  }
  function openN7Menu(which) {
    section = which === 'grammar' ? 'grammar' : 'vocab';
    cleanupDrag(); clearN7Timer(); clearInterval(timerInterval);
    el('n7-menu-title').textContent = section === 'grammar' ? 'Práctica Gramática N7' : 'Práctica Vocabulario N7';
    el('n7-vocab-actions').classList.toggle('hidden', section !== 'vocab');
    el('n7-grammar-actions').classList.toggle('hidden', section !== 'grammar');
    switchTo('n7-menu-view');
  }
  function closeN7() {
    cleanupDrag(); clearN7Timer(); session = null;
    showMenu();
    switchTo('menu-view'); // Oculta también el submenú N7; evita que se superponga con el menú principal.
  }
  function returnN7Menu() {
    cleanupDrag(); clearN7Timer(); session = null;
    openN7Menu(section);
  }

  // Los sustantivos están al comienzo de Revision N7; seguidos de adjetivos y verbos.
  // Los adverbios, demostrativos, expresiones, fechas, números y clasificadores quedan fuera.
  function n7Vocabulary() {
    const full = quizData['Revision N7'];
    const end = full.findIndex(e => e.q === 'Verbo Viajar');
    if (end < 0) return [];
    const excluded = /^(Tu\/Vos|Yo(?: masculino neutro)?|Todos)$/i;
    return full.slice(0, end + 1).filter(item => !excluded.test(item.q) && item.a && !/[\/]/.test(item.a));
  }
  function kindOf(item) {
    if (item.q.startsWith('Adj-')) return 'adjetivos';
    if (item.q.startsWith('Verbo ') || item.q === 'Entendi' || item.q === 'Volvio caminando') return 'verbos';
    return 'sustantivos';
  }
  // Errores de escritura verosímiles: cada distractor difiere por UN carácter
  // (sustitución, omisión o inserción), en vez de mostrar palabras sin relación.
  const kanaRows = [
    'あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの',
    'はひふへほ','まみむめも','やゆよ','らりるれろ','わをん',
    'がぎぐげご','ざじずぜぞ','だぢづでど','ばびぶべぼ','ぱぴぷぺぽ',
    'ゃゅょっぁぃぅぇぉ',
    'アイウエオ','カキクケコ','サシスセソ','タチツテト','ナニヌネノ',
    'ハヒフヘホ','マミムメモ','ヤユヨ','ラリルレロ','ワヲン',
    'ガギグゲゴ','ザジズゼゾ','ダヂヅデド','バビブベボ','パピプペポ',
    'ャュョッァィゥェォ'
  ];
  const kanaAlternatives = Object.create(null);
  kanaRows.forEach(row => [...row].forEach(char => {
    kanaAlternatives[char] = [...row].filter(x => x !== char);
  }));
  const commonConfusions = {
    'し':'ちじ','ち':'しき','つ':'すづ','っ':'つ','じ':'しぢ',
    'ゃ':'ゅや','ゅ':'ょゆ','ょ':'ゅよ','ん':'の',
    'シ':'ツジ','ツ':'シヅ','ソ':'ン','ン':'ソ','ー':'ツ',
    'が':'か','ぎ':'き','ぐ':'く','げ':'け','ご':'こ',
    'だ':'た','で':'て','ど':'と','ば':'はぱ','び':'ひぴ','ぶ':'ふぷ',
    'べ':'へぺ','ぼ':'ほぽ'
  };
  function similarSpellings(word, allowedWords) {
    const chars = [...word];
    const candidates = [];
    const add = s => {
      // Nunca mostrar la respuesta ni otra palabra real del vocabulario N7.
      if (s !== word && s.trim() && !allowedWords.has(s) && !candidates.includes(s)) candidates.push(s);
    };
    // Cambiar exactamente un carácter por un kana parecido.
    chars.forEach((ch,i) => {
      const related = [...(commonConfusions[ch] || ''), ...(kanaAlternatives[ch] || [])];
      shuffle([...new Set(related)]).slice(0,7).forEach(alt => {
        const changed = chars.slice(); changed[i]=alt; add(changed.join(''));
      });
    });
    // Quitar un carácter, o agregar un carácter de la misma escritura.
    if (chars.length > 1) chars.forEach((_,i)=>add(chars.filter((_,j)=>j!==i).join('')));
    chars.forEach((ch,i) => {
      const choices = [ch,...(kanaAlternatives[ch] || []).slice(0,3)];
      choices.forEach(extra => {
        const changed=chars.slice(); changed.splice(i,0,extra); add(changed.join(''));
      });
    });
    const variants = shuffle(candidates);
    // Para palabras largas, preferir sustituciones para que sean menos fáciles de descartar.
    const substitutions = variants.filter(s => [...s].length === chars.length);
    const additions = variants.filter(s => [...s].length !== chars.length);
    return [...substitutions.slice(0,2), ...additions.slice(0,1), ...substitutions.slice(2), ...additions.slice(1)].slice(0,3);
  }
  function vocabBank() {
    const words=n7Vocabulary();
    const known = new Set(words.map(x=>x.a));
    return words.map((item,index) => {
      const variants = similarSpellings(item.a,known);
      if (variants.length !== 3) throw new Error('Faltan tres variantes para '+item.a);
      return {
        id:`voc1-${index}`,
        question:item.q.replace(/^Adj-(na|i)\s*/,'').replace(/^Verbo\s+/,''),
        options:shuffle([item.a,...variants]), answer:item.a,
        note:'Las otras opciones contienen errores pequeños de escritura.'
      };
    });
  }
  function chooseItems(id) {
    const spec = setup[id];
    const pool = id === 'voc1' ? vocabBank() : N7_BANK[id].map((q,i) => ({...q, id: `${id}-${i}`}));
    if (pool.length < spec.amount) throw new Error('Banco de preguntas insuficiente');
    const old = new Set(recentIds[id] || []);
    const fresh = shuffle(pool.filter(q => !old.has(q.id)));
    const repeats = shuffle(pool.filter(q => old.has(q.id)));
    const batch = fresh.concat(repeats).slice(0, spec.amount);
    recentIds[id] = batch.map(q => q.id);
    return batch;
  }
  function startN7Activity(id) {
    if (!setup[id]) return;
    cleanupDrag(); clearInterval(timerInterval);
    session = { id, spec:setup[id], deck:chooseItems(id), index:0, errors:[], wrongNow:[], solved:false };
    picked = null;
    el('n7-title').textContent = session.spec.name;
    el('n7-subtitle').textContent = session.spec.desc;
    switchTo('n7-practice-view');
    if (typeof playBackgroundMusic === 'function') playBackgroundMusic();
    startN7Timer();
    displayQuestion();
  }
  function textNode(tag,cls,content) {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    x.textContent = content;
    return x;
  }
  function displayQuestion() {
    if (!session) return;
    cleanupDrag(); picked = null;
    session.wrongNow = [];
    session.solved = false;
    const q = session.deck[session.index];
    const drop = session.spec.mode === 'drop';
    const prompt = el('n7-question');
    const story = el('n7-story');
    const slot = el('n7-slot');
    const feedback = el('n7-feedback');
    prompt.replaceChildren();
    story.replaceChildren();
    slot.textContent = 'Arrastrá aquí';
    slot.className = 'n7-slot';
    slot.disabled = !drop;
    el('n7-progress').textContent = `Pregunta ${session.index + 1} de ${session.deck.length}`;
    el('n7-next').classList.add('hidden');
    feedback.textContent = '';
    feedback.className = 'feedback';
    el('n7-options').replaceChildren();
    el('n7-instruction').textContent = drop
      ? 'Arrastrá una opción al espacio. También podés tocar una opción y después el espacio.'
      : 'Tocá o hacé clic en la opción correcta.';

    if (q.prices) {
      story.appendChild(textNode('h3','n7-price-heading','ねだん · Precios'));
      const grid=textNode('div','n7-price-grid','');
      q.prices.forEach(p=>{
        const card=textNode('div','n7-price-card','');
        card.appendChild(textNode('strong','',p.item));
        card.appendChild(textNode('small','',p.price));
        grid.appendChild(card);
      });
      story.appendChild(grid);
    }
    if (q.text) story.appendChild(textNode('div','n7-reading-text',q.text));
    if (q.a) prompt.appendChild(textNode('p','n7-dialogue-a',q.a));
    if (drop) {
      const [before, after] = q.stem.split('___');
      const inline = textNode('div','n7-sentence',before);
      inline.append(slot);
      inline.append(document.createTextNode(after));
      prompt.appendChild(inline);
    } else {
      slot.classList.add('hidden');
      prompt.appendChild(slot);
      prompt.appendChild(textNode('p','n7-task',q.question || `¿Cómo se escribe «${q.question}» en japonés?`));
      if (session.id === 'voc1') prompt.querySelector('p').textContent = `¿Cómo se escribe «${q.question}» en japonés?`;
    }
    const hint = el('n7-hint');
    const showUpfront = session.id === 'voc2' || (session.id === 'gram3' && q.hint?.startsWith('El objeto es:'));
    hint.textContent = showUpfront ? (q.hint || '') : '';
    hint.classList.toggle('hidden', !showUpfront || !q.hint);

    shuffle([...q.options]).forEach(value => {
      const btn = textNode('button','n7-answer',value);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        if (suppressClick) { suppressClick = false; return; }
        if (!session || session.solved) return;
        if (drop) selectOption(value);
        else tryAnswer(value);
      });
      if (drop) installDrag(btn,value);
      el('n7-options').appendChild(btn);
    });
  }
  function selectOption(value) {
    if (!session || session.solved) return;
    picked = value;
    el('n7-slot').classList.add('chosen');
    for (const b of el('n7-options').children) b.classList.toggle('selected', b.textContent===value);
    el('n7-instruction').textContent = `Seleccionaste «${value}». Tocá el espacio vacío para colocarlo, o arrastralo.`;
  }
  function tryAnswer(value) {
    if (!session || session.solved || !value) return;
    const q = session.deck[session.index];
    if (value !== q.answer) {
      session.wrongNow.push(value);
      el('n7-feedback').textContent = 'Incorrecto. Probá otra vez.';
      el('n7-feedback').className = 'feedback incorrect';
      if (session.spec.mode==='drop') {
        el('n7-slot').classList.add('incorrect');
        el('n7-slot').classList.remove('chosen');
        picked = null;
      }
      if (q.hint && el('n7-hint').classList.contains('hidden')) {
        el('n7-hint').textContent = 'Pista: '+q.hint;
        el('n7-hint').classList.remove('hidden');
      }
      return;
    }
    session.solved = true;
    session.errors.push({
      text: q.a ? q.a+' '+q.stem : (q.stem||q.question||q.text),
      answer: q.answer, attempts: [...session.wrongNow]
    });
    if (session.spec.mode==='drop') {
      el('n7-slot').textContent = value;
      el('n7-slot').className='n7-slot correct';
    }
    for (const btn of el('n7-options').children) {
      btn.disabled = true;
      btn.classList.toggle('right',btn.textContent === q.answer);
    }
    el('n7-feedback').textContent = (session.wrongNow.length ? '¡Correcto! Lo corregiste.' : '¡Correcto al primer intento!') + (session.id === 'gram5' && q.note ? '\n' + q.note : '');
    el('n7-feedback').className = 'feedback correct';
    el('n7-next').textContent = session.index === session.deck.length - 1 ? 'Ver resultados' : 'Siguiente pregunta';
    el('n7-next').classList.remove('hidden');
    el('n7-instruction').textContent='Respuesta correcta. Podés continuar.';
  }
  function nextN7() {
    if (!session || !session.solved) return;
    session.index++;
    if (session.index < session.deck.length) displayQuestion();
    else finishN7();
  }
  function finishN7() {
    cleanupDrag(); clearN7Timer();
    const records=session.errors;
    const first=records.filter(x=>!x.attempts.length);
    const corrected=records.filter(x=>x.attempts.length);
    el('n7-result-title').textContent=session.spec.name+' · Resultados';
    el('n7-result-score').textContent=`Correctas al primer intento: ${first.length} / ${records.length} · Corregidas: ${corrected.length}`;
    el('n7-result-time').textContent=`Tiempo total: ${timeText(seconds)}`;
    const list=el('n7-result-list');
    list.replaceChildren();
    for (const [label,collection,marked] of [['Para repasar',corrected,true],['Bien al primer intento',first,false]]) {
      const block=document.createElement('section');block.className='n7-result-group';
      block.appendChild(textNode('h3','',`${label} (${collection.length})`));
      if (!collection.length) block.appendChild(textNode('p','n7-muted',marked?'No hubo respuestas incorrectas.':'No hay preguntas en este grupo.'));
      collection.forEach(r=>{
        const card=textNode('div','n7-result-entry'+(marked?' needs-review':''),r.text);
        card.appendChild(textNode('small','',`Respuesta: ${r.answer}`));
        if (marked) card.appendChild(textNode('small','',`Intentaste: ${r.attempts.join(' → ')}`));
        block.appendChild(card);
      });
      list.appendChild(block);
    }
    switchTo('n7-results-view');
  }
  function installDrag(button,value) {
    button.addEventListener('pointerdown',e=>{
      if (!session || session.solved || (e.pointerType==='mouse' && e.button!==0)) return;
      cleanupDrag();
      drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,moved:false,ghost:null,value};
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener('pointermove',e=>{
      if (!drag || drag.id!==e.pointerId) return;
      if (!drag.moved && Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>7) {
        drag.moved=true;
        drag.ghost=textNode('div','n7-ghost',drag.value);
        document.body.appendChild(drag.ghost);
      }
      if (drag.moved) {
        e.preventDefault();
        drag.ghost.style.left=e.clientX+'px';
        drag.ghost.style.top=e.clientY+'px';
        const box=el('n7-slot').getBoundingClientRect();
        el('n7-slot').classList.toggle('over',e.clientX>=box.left && e.clientX<=box.right && e.clientY>=box.top && e.clientY<=box.bottom);
      }
    });
    button.addEventListener('pointerup',e=>{
      if (!drag || drag.id!==e.pointerId) return;
      const d=drag;
      const box=el('n7-slot').getBoundingClientRect();
      const inside=d.moved && e.clientX>=box.left && e.clientX<=box.right && e.clientY>=box.top && e.clientY<=box.bottom;
      cleanupDrag();
      if (d.moved) {
        suppressClick = true;
        if (inside) tryAnswer(d.value);
        // In pointer interactions the following click must not accidentally select the word.
      }
    });
    button.addEventListener('pointercancel',cleanupDrag);
  }

  el('n7-slot').addEventListener('click',()=>{
    if (session && !session.solved && session.spec.mode==='drop' && picked) tryAnswer(picked);
  });
  el('n7-next').addEventListener('click',nextN7);
  window.openN7Menu=openN7Menu;
  window.closeN7=closeN7;
  window.returnN7Menu=returnN7Menu;
  window.startN7Activity=startN7Activity;

  // Diagnóstico sencillo que también permite verificar bancos desde las pruebas automatizadas.
  window.n7PracticeStats = () => ({
    voc1:n7Vocabulary().length,voc2:N7_BANK.voc2.length,gram1:N7_BANK.gram1.length,
    gram2:N7_BANK.gram2.length,gram3:N7_BANK.gram3.length,
    gram4:N7_BANK.gram4.length,gram5:N7_BANK.gram5.length
  });
})();
