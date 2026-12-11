const quizKeyboard = (() => {
  const input = document.getElementById('answer-input');
  const mode = document.getElementById('quiz-keyboard-mode');
  const script = document.getElementById('quiz-keyboard-script');
  const scriptLabel = document.getElementById('quiz-keyboard-script-label');
  const options = document.getElementById('quiz-keyboard-options');
  const keyboard = document.getElementById('quiz-kana-keyboard');
  const keys = document.getElementById('quiz-kana-keys');
  const storageKey = 'japolearn-quiz-keyboard';
  let nasalAtCursor = null;
  let readingPractice = false;

  const syllables = {
    a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
    ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
    sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ',
    ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と',
    na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
    ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
    ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
    ya: 'や', yu: 'ゆ', yo: 'よ',
    ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
    wa: 'わ', wo: 'を', wi: 'うぃ', we: 'うぇ',
    ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
    za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
    da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
    ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
    pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
    fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
    va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
    she: 'しぇ', je: 'じぇ', che: 'ちぇ',
    thi: 'てぃ', thu: 'てゅ', dhi: 'でぃ', dhu: 'でゅ',
    twu: 'とぅ', dwu: 'どぅ', tsa: 'つぁ', tsi: 'つぃ', tse: 'つぇ', tso: 'つぉ',
    '-': 'ー', ',': '、', '.': '。'
  };

  for (const [prefix, kana] of Object.entries({
    ky: 'き', gy: 'ぎ', sh: 'し', sy: 'し', ch: 'ち', ty: 'ち', cy: 'ち',
    ny: 'に', hy: 'ひ', by: 'び', py: 'ぴ', my: 'み', ry: 'り',
    j: 'じ', jy: 'じ', zy: 'じ', dy: 'ぢ', fy: 'ふ', vy: 'ゔ'
  })) {
    for (const [vowel, small] of Object.entries({ a: 'ゃ', u: 'ゅ', o: 'ょ' })) {
      syllables[prefix + vowel] = kana + small;
    }
  }
  for (const [ending, kana] of Object.entries({
    a: 'ぁ', i: 'ぃ', u: 'ぅ', e: 'ぇ', o: 'ぉ', ya: 'ゃ', yu: 'ゅ', yo: 'ょ', tsu: 'っ', tu: 'っ', wa: 'ゎ'
  })) {
    syllables['x' + ending] = kana;
    syllables['l' + ending] = kana;
  }

  const kanaCharacters = [
    'あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの',
    'はひふへほ', 'まみむめも', 'やゆよわを', 'らりるれろ', 'んっゃゅょ',
    'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ',
    'ぁぃぅぇぉ', 'ゔゎ、。・'
  ].join('');

  function inSelectedScript(kana) {
    return script.value === 'katakana'
      ? kana.replace(/[ぁ-ゖ]/g, character => String.fromCharCode(character.charCodeAt(0) + 0x60))
      : kana;
  }

  function convert(text, finish = false) {
    const lower = text.toLowerCase();
    let result = '';
    let index = 0;
    while (index < text.length) {
      const current = lower[index];
      const next = lower[index + 1];
      const afterNext = lower[index + 2];

      if (current === 'n' && (next === "'" || next === 'n' || (!next && finish) || (next && !/[aiueoy]/.test(next)))) {
        result += inSelectedScript('ん');
        index += next === "'" || (next === 'n' && (!afterNext || !/[aiueoy]/.test(afterNext))) ? 2 : 1;
        continue;
      }

      const doubled = current === next && /[bcdfghjklmpqrstvwxyz]/.test(current);
      if (doubled || lower.startsWith('tch', index)) {
        result += inSelectedScript('っ');
        index++;
        continue;
      }

      const token = [3, 2, 1].map(size => lower.slice(index, index + size)).find(part => Object.hasOwn(syllables, part));
      if (token) {
        result += inSelectedScript(syllables[token]);
        index += token.length;
      } else {
        result += text[index++];
      }
    }
    return result;
  }

  function convertInput(event) {
    const previousNasal = nasalAtCursor;
    nasalAtCursor = null;
    if (readingPractice || mode.value !== 'romaji' || event.isComposing || event.inputType?.startsWith('delete')) return;
    const end = input.selectionEnd;
    const prefix = input.value.slice(0, end);
    const suffix = input.value.slice(end);
    let romaji = prefix;
    // Una vocal después de nn puede completar la siguiente sílaba: konnichiha → こんにちは.
    if (previousNasal && suffix === previousNasal.suffix && prefix.startsWith(previousNasal.prefix)) {
      const added = prefix.slice(previousNasal.prefix.length);
      if (/^[aiueoy]/i.test(added)) romaji = previousNasal.prefix + 'n' + added;
    }
    const converted = convert(romaji);
    if (prefix === converted) return;
    input.setRangeText(converted, 0, end, 'end');
    if (/nn$/i.test(romaji) && converted.endsWith(inSelectedScript('ん'))) {
      nasalAtCursor = { prefix: converted, suffix };
    }
  }

  function updateKeyboard() {
    nasalAtCursor = null;
    const direct = !readingPractice && mode.value === 'kana';
    options.hidden = readingPractice;
    input.readOnly = direct;
    input.inputMode = direct ? 'none' : 'text';
    input.placeholder = readingPractice ? 'Escribí la lectura en rōmaji…'
      : mode.value === 'romaji' ? 'Escribí, por ejemplo, ha → は' : 'Escribí tu respuesta…';
    scriptLabel.classList.toggle('hidden', mode.value === 'device');
    keyboard.hidden = !direct;
    if (!direct) return;

    const buttons = Array.from(inSelectedScript(kanaCharacters), character => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-unit';
      button.dataset.kanaKey = character;
      button.textContent = character;
      return button;
    });
    keys.replaceChildren(...buttons);
  }

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (['device', 'romaji', 'kana'].includes(stored?.mode)) mode.value = stored.mode;
    if (['hiragana', 'katakana'].includes(stored?.script)) script.value = stored.script;
  } catch {
    // El teclado también funciona cuando el navegador bloquea el almacenamiento.
  }

  for (const select of [mode, script]) {
    select.addEventListener('change', () => {
      updateKeyboard();
      try {
        localStorage.setItem(storageKey, JSON.stringify({ mode: mode.value, script: script.value }));
      } catch {
        // La selección sigue activa durante la sesión.
      }
    });
  }
  input.addEventListener('input', convertInput);
  input.addEventListener('compositionend', convertInput);
  keyboard.addEventListener('pointerdown', event => {
    if (event.target.closest('[data-kana-key]')) event.preventDefault();
  });
  keyboard.addEventListener('click', event => {
    const button = event.target.closest('[data-kana-key]');
    if (!button) return;
    const key = button.dataset.kanaKey;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (key === 'backspace') {
      const previous = Array.from(input.value.slice(0, start)).pop() || '';
      input.setRangeText('', start === end ? start - previous.length : start, end, 'end');
    } else {
      input.setRangeText(key, start, end, 'end');
    }
  });
  updateKeyboard();

  return {
    setReadingPractice(active) {
      if (readingPractice === active) return;
      readingPractice = active;
      updateKeyboard();
    },
    finalize() {
      nasalAtCursor = null;
      if (!readingPractice && mode.value === 'romaji') input.value = convert(input.value, true);
      return input.value;
    }
  };
})();
