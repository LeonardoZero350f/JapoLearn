(() => {
  const panel = document.getElementById('theory-panel');
  const review = 'Revisión N7';
  const units = Array.from({ length: 10 }, (_, index) => 'Unidad ' + (index + 1));
  const groups = [
    new Set('あいます いきます おわります かいます かえります かきます ききます きります すいます ちがいます とります のみます はたらきます やすみます よみます おくります もらいます かします ならいます わかります あります'.split(' ')),
    new Set('おきます たべます ねます みます あげます かります おしえます かけます います'.split(' '))
  ];
  const extraVerbs = { しゅくだいをします: 'Hacer los deberes / Hacer la tarea', おはなみをします: 'Contemplar los cerezos en flor' };
  const kanji = [
    ['一', 'Uno', 'イチ・イツ', 'ひと・ひとつ'], ['二', 'Dos', 'ニ', 'ふた・ふたつ'],
    ['三', 'Tres', 'サン', 'み・みっつ'], ['四', 'Cuatro', 'シ', 'よ・よん・よっつ'],
    ['五', 'Cinco', 'ゴ', 'いつ・いつつ'], ['六', 'Seis', 'ロク', 'む・むっつ'],
    ['七', 'Siete', 'シチ', 'なな・ななつ'], ['八', 'Ocho', 'ハチ', 'や・やっつ'],
    ['九', 'Nueve', 'キュウ・ク', 'ここの・ここのつ'], ['十', 'Diez', 'ジュウ・ジッ', 'とお・と'],
    ['百', 'Cien', 'ヒャク', '—'], ['千', 'Mil', 'セン', 'ち'], ['万', 'Diez mil', 'マン・バン', '—'],
    ['日', 'Sol / Día', 'ニチ・ジツ', 'ひ・か'], ['月', 'Luna / Mes', 'ゲツ・ガツ', 'つき'],
    ['火', 'Fuego', 'カ', 'ひ'], ['水', 'Agua', 'スイ', 'みず'], ['木', 'Árbol / Madera', 'モク・ボク', 'き・こ'],
    ['金', 'Oro / Dinero', 'キン・コン', 'かね・かな'], ['土', 'Tierra', 'ド・ト', 'つち'],
    ['人', 'Persona', 'ジン・ニン', 'ひと'], ['山', 'Montaña', 'サン', 'やま'], ['川', 'Río', 'セン', 'かわ'],
    ['上', 'Arriba', 'ジョウ', 'うえ・あがる・あげる'], ['下', 'Abajo', 'カ・ゲ', 'した・さがる・さげる'],
    ['中', 'Dentro / Medio', 'チュウ', 'なか'], ['大', 'Grande', 'ダイ・タイ', 'おおきい'],
    ['小', 'Pequeño', 'ショウ', 'ちいさい・こ・お'], ['本', 'Libro / Origen', 'ホン', 'もと']
  ];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(label, action, className = '') {
    const node = element('button', label, ('btn-unit ' + className).trim());
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function screen(title, back) {
    const heading = element('h2', title);
    heading.tabIndex = -1;
    panel.replaceChildren();
    if (back) panel.append(button('← Volver a Teoría', showIndex, 'theory-back'));
    panel.append(heading);
    if (!panel.hidden) heading.focus();
  }

  function showIndex() {
    screen('Teoría');
    const grid = element('div', '', 'unit-grid');
    grid.append(button('Introducción', showIntroduction, 'theory-wide'));
    units.forEach((unit, index) => grid.append(button(unit, () => showUnit(unit, index))));
    grid.append(button(review, () => showUnit(review, 10)), button('Kanji', showKanji));
    panel.append(grid);
  }

  function showUnit(unit, index) {
    screen(unit, true);
    const actions = element('div', '', 'unit-grid theory-actions');
    const content = element('div');
    const vocab = button('Vocabulario', () => select(vocab, showVocabulary));
    const grammar = button('Gramática', () => select(grammar, showGrammar));
    for (const option of [vocab, grammar]) option.setAttribute('aria-pressed', 'false');
    actions.append(vocab, grammar);
    panel.append(actions, content);

    function select(active, render) {
      for (const option of [vocab, grammar]) option.setAttribute('aria-pressed', String(option === active));
      content.replaceChildren();
      render();
    }

    function showVocabulary() {
      const list = element('dl', '', 'theory-list');
      const source = index === 10 ? 'Revision N7' : 'Capitulo ' + (index + 1);
      for (const { q, a } of quizData[source]) {
        const adjective = q.match(/^(?:Forma negativa )?Adj-(na|i)\s+/i);
        const type = adjective?.[1].toLowerCase();
        const verb = q.match(/^Verbo\s+/i);
        const group = (verb || Object.hasOwn(extraVerbs, a)) && verbGroup(a);
        const meaning = extraVerbs[a] || q.replace(/^Adj-(?:na|i)\s+|^Verbo\s+/i, '');
        const row = element('div');
        const word = element('dt', a);
        word.lang = 'ja';
        if (type || group) {
          const tag = element('span', type ? ' (Adj-' + type + ')' : ' (Grupo ' + group + ')', 'theory-tag');
          tag.lang = 'es';
          word.append(tag);
        }
        row.append(word, element('dd', formatMeaning(meaning)));
        list.append(row);
      }
      content.append(list);
    }

    function showGrammar() {
      if (index === 10) {
        content.append(element('p', 'Elegí una unidad para repasar sus estructuras y ejemplos.'));
        const grid = element('div', '', 'unit-grid');
        units.forEach((label, unitIndex) => grid.append(button(label, () => {
          const openGrammar = showUnit(label, unitIndex);
          openGrammar();
        })));
        content.append(grid);
      } else {
        content.append(renderNotes(theoryGrammar[index]));
      }
    }

    return () => select(grammar, showGrammar);
  }

  function verbGroup(expression) {
    const verb = expression.split(/[をに]/).at(-1);
    if (verb === 'きます' || verb.endsWith('します')) return 3;
    if (groups[0].has(verb)) return 1;
    if (groups[1].has(verb)) return 2;
    return null;
  }

  const accentedWords = Object.fromEntries(('adiós aquí allí así después día días fácil difícil frío húmedo inglés japonés lápiz mío mía muchísimo muchísimas músico médico número periódico película práctico rápido teléfono telefónica útil miércoles sábado autobús avión pantalón café última último próximo próxima corazón estación dirección francés alemán dólares célebre energético hábil')
    .split(' ')
    .map(word => [word.normalize('NFD').replace(/\p{M}/gu, ''), word]));

  function formatMeaning(meaning) {
    return meaning.trim().replace(/\s*\/{1,2}\s*/g, ' / ').replace(/\(\s+/g, '(')
      .replace(/\p{L}+/gu, word => {
        const corrected = accentedWords[word.toLowerCase()];
        if (!corrected) return word;
        return /^\p{Lu}/u.test(word) ? corrected[0].toUpperCase() + corrected.slice(1) : corrected;
      })
      .replace(/^Tu(?= \/| |$)/, 'Tú').replace(/^El$/, 'Él').replace(/^Si,/i, 'Sí,');
  }

  function renderNotes(lines) {
    const article = element('article', '', 'theory-prose');
    for (const text of lines) {
      if (text.example) {
        article.append(renderExample(text));
        continue;
      }
      if (Array.isArray(text)) {
        const table = element('table', '', 'theory-table');
        text.forEach((values, index) => {
          const row = table.insertRow();
          values.forEach((value, column) => {
            const header = index === 0 || column === 0;
            const cell = element(header ? 'th' : 'td', value);
            if (header) cell.scope = index === 0 ? 'col' : 'row';
            if (!header) cell.lang = 'ja';
            row.append(cell);
          });
        });
        article.append(table);
        continue;
      }
      const number = /^\d[\d.]* · [\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text);
      const pattern = /^(?:S(?:ustantivo|\d|\b)|V(?:erbo|\b)|Adj-|Oración \d|Lugar　|~)/.test(text) && text.length < 100;
      article.append(element('p', number ? '→ ' + text : text, number ? 'theory-example' : pattern ? 'theory-pattern' : ''));
    }
    return article;
  }

  function renderExample({ example, rows, structure }) {
    const card = element('figure', '', 'grammar-example');
    card.append(element('figcaption', example));
    for (const { ja, es, parts, note } of rows) {
      const pair = element('div', '', 'grammar-pair');
      const japanese = element('div', '', 'grammar-line');
      japanese.append(element('span', 'Japonés', 'grammar-language'));
      if (parts) {
        const sentence = element('div', '', 'grammar-parts');
        for (const [word, role] of parts) {
          const part = element('span', '', 'grammar-part');
          const spelling = element('span', word);
          spelling.lang = 'ja';
          part.append(spelling);
          if (role) {
            const label = element('span', '', 'grammar-role');
            const arrow = element('span', '↑');
            arrow.setAttribute('aria-hidden', 'true');
            label.append(arrow, ' ', role);
            part.append(label);
          }
          sentence.append(part);
        }
        japanese.append(sentence);
      } else {
        const sentence = element('span', ja.replace(/\s+/g, ' '), 'grammar-japanese');
        sentence.lang = 'ja';
        japanese.append(sentence);
      }
      const spanish = element('div', '', 'grammar-line');
      spanish.append(element('span', 'Español', 'grammar-language'), element('span', es));
      pair.append(spanish, japanese);
      if (note) pair.append(element('div', note, 'grammar-note'));
      card.append(pair);
    }
    if (structure) {
      const diagram = element('div', '', 'grammar-note');
      diagram.append(element('span', 'Estructura', 'grammar-language'), element('span', structure));
      card.append(diagram);
    }
    return card;
  }

  function showKanji() {
    screen('Kanji', true);
    panel.append(element('p', 'Cada ficha muestra su significado y algunas lecturas frecuentes. La lectura depende de la palabra.'));
    const list = element('dl', '', 'theory-list');
    for (const [character, meaning, on, kun] of kanji) {
      const row = element('div');
      const term = element('dt', character);
      term.lang = 'ja';
      const reading = element('dd', meaning);
      for (const [label, value] of [['On’yomi', on], ['Kun’yomi', kun]]) {
        const word = element('span', value);
        word.lang = 'ja';
        reading.append(document.createElement('br'), label + ' · ', word);
      }
      row.append(term, reading);
      list.append(row);
    }
    panel.append(list);
  }

  const intro = [
    ['La escritura japonesa',
      'El japonés combina kanji y dos silabarios llamados kana. El hiragana y el katakana tienen 46 signos básicos cada uno y representan, en general, los mismos sonidos. Por ejemplo, ha se escribe は en hiragana y ハ en katakana.',
      'Los kana representan moras, unidades rítmicas. Pueden corresponder a una vocal, a una consonante con vocal o a sonidos como ん. Las combinaciones con kana pequeños y las marcas de sonorización amplían el repertorio.',
      'Los kanji proceden de la escritura china, que llegó a Japón a través de Asia continental. Representan significados y ayudan a distinguir palabras que suenan igual. Muchos tienen varias lecturas de origen chino (on’yomi) o japonés (kun’yomi).',
      'En horizontal se lee de izquierda a derecha. En vertical se lee de arriba abajo y las columnas avanzan de derecha a izquierda. Fijate en el orden y la dirección de los trazos para distinguir シ de ツ y ン de ソ.'],
    ['Cuándo se usa cada escritura',
      'Hiragana · Se usa para partículas, terminaciones gramaticales, palabras escritas sin kanji y ayudas de lectura. Las terminaciones que acompañan a un kanji se llaman okurigana.',
      'Katakana · Se usa para préstamos, nombres extranjeros, onomatopeyas y énfasis. También es habitual escribir en katakana las lecturas on’yomi de un diccionario.',
      'Kanji · Se usan para muchas raíces de palabras y nombres propios. Una misma palabra puede combinar kanji y hiragana.'],
    ['Pronunciación',
      'Las cinco vocales se parecen a las del español. La u japonesa suele pronunciarse con los labios menos redondeados. Una vocal larga dura aproximadamente dos moras. En katakana, ー indica que se alarga la vocal anterior. デンマーク (Dinamarca) se lee denmāku.',
      'Las secuencias ou y ei suelen sonar como vocales largas en palabras como おはよう (ohayō) y せんせい (sensē).',
      'La っ o ッ pequeña marca una breve pausa que alarga la consonante siguiente. Por ejemplo, きって se lee kitte.',
      'En habla natural, la i y la u pueden perder sonoridad entre consonantes sordas o al final de ciertas palabras. La u de です puede oírse muy débil. En やわらかくて (yawarakakute), la u de く también puede debilitarse.',
      'La h se aspira suavemente, como en inglés. En ふ, el aire pasa entre los labios. La y se aproxima a la i de «hielo». La r suele parecerse a la de «pero». En préstamos, nombres como Lina y Paola se pueden adaptar como リナ y パオラ.',
      'を se pronuncia normalmente o. La g de gi y ge suena como en «guitarra» y «guerra». La z de za, zu, ze y zo es sonora. La j de ja, ji, ju y jo se parece a la j del inglés.',
      'En し (shi) el aire pasa de forma continua. En ち (chi) hay un cierre breve antes de soltarlo. Nya, nyu y nyo se aproximan a ña, ñu y ño.'],
    ['Variantes y combinaciones',
      'Un kana de la fila i se puede combinar con ゃ, ゅ o ょ pequeños. き + ょ → きょ (kyo) se lee como una sola mora.',
      'El dakuten (゛), también llamado ten-ten, cambia las filas k, s, t y h. て → で y は → ば. El handakuten (゜), o maru, cambia la fila h a p. は → ぱ.']
  ];

  function showIntroduction() {
    screen('Introducción', true);
    const actions = element('div', '', 'unit-grid theory-actions');
    const hiragana = button('Hiragana', () => select(hiragana, () => renderKana(content, false)));
    const katakana = button('Katakana', () => select(katakana, () => renderKana(content, true)));
    const reading = button('Lectura', () => select(reading, renderIntro));
    const numbers = button('Números', () => select(numbers, renderNumbers));
    actions.append(reading, numbers, hiragana, katakana);
    const content = element('div');
    panel.append(actions, content);
    select(reading, renderIntro);

    function select(active, render) {
      for (const option of actions.children) option.setAttribute('aria-pressed', String(option === active));
      content.replaceChildren();
      render();
    }

    function renderIntro() {
      for (const [heading, ...paragraphs] of intro) {
        content.append(element('h3', heading));
        for (const paragraph of paragraphs) content.append(element('p', paragraph));
      }
    }

    function renderNumbers() {
      content.append(element('h3', 'Construcción de números'), renderNotes(theoryNumbers));
    }
  }

  const smallKana = 'ぁぃぅぇぉゃゅょっゎ';
  const smallNames = ['a pequeña', 'i pequeña', 'u pequeña', 'e pequeña', 'o pequeña', 'ya pequeña', 'yu pequeña', 'yo pequeña', 'tsu pequeña', 'wa pequeña'];

  function renderKana(content, katakana) {
    const detail = element('section', '', 'kana-detail');
    detail.setAttribute('aria-live', 'polite');
    detail.append(element('p', 'Elegí un carácter para ver su lectura y el orden de sus trazos.'));
    const detailTitle = element('h3');
    detailTitle.tabIndex = -1;
    content.append(detail);
    let selected;
    addGrid('Signos básicos', kanaCatalog.basic);
    addGrid('Dakuten y handakuten', [
      ...kanaCatalog.marked,
      ...(katakana ? [['ゔ', 'vu']] : [])
    ]);
    addGrid('Signos pequeños', [
      ...[...smallKana].map((char, index) => [char, smallNames[index]]),
      ...(katakana ? [['ヵ', 'ka pequeña'], ['ヶ', 'ke pequeña']] : [])
    ]);
    if (katakana) addGrid('Vocal larga', [['ー', 'Alargamiento vocálico']]);
    addGrid('Combinaciones', kanaCatalog.combinations);
    if (katakana) addGrid('Combinaciones en préstamos', [
      ['イェ', 'ye'], ['ウィ', 'wi'], ['ウェ', 'we'], ['ウォ', 'wo'],
      ['シェ', 'she'], ['ジェ', 'je'], ['チェ', 'che'], ['ティ', 'ti'], ['ディ', 'di'],
      ['トゥ', 'tu'], ['ドゥ', 'du'], ['ファ', 'fa'], ['フィ', 'fi'], ['フェ', 'fe'], ['フォ', 'fo'],
      ['ヴァ', 'va'], ['ヴィ', 'vi'], ['ヴェ', 've'], ['ヴォ', 'vo']
    ]);

    function addGrid(title, entries) {
      const grid = element('div', '', 'kana-grid');
      content.append(element('h3', title), grid);
      for (const [char, reading] of entries) {
        const glyph = katakana ? kanaCatalog.toKatakana(char) : char;
        const tile = button(glyph, () => {
          selected?.setAttribute('aria-pressed', 'false');
          selected = tile;
          tile.setAttribute('aria-pressed', 'true');
          detailTitle.textContent = glyph + ' · ' + reading;
          const diagrams = element('div', '', 'kana-diagrams');
          for (const letter of glyph) diagrams.append(strokeDiagram(letter, katakana));
          detail.replaceChildren(detailTitle, diagrams, element('p', 'Arriba está el modelo. Abajo, los números marcan dónde empieza cada trazo.'));
          detailTitle.focus();
        });
        tile.lang = 'ja';
        tile.title = reading;
        tile.setAttribute('aria-label', glyph + ' · ' + reading);
        tile.setAttribute('aria-pressed', 'false');
        grid.append(tile);
      }
    }
  }

  function strokeDiagram(char, katakana) {
    const small = katakana ? 'ァィゥェォャュョッヮヵヶ' : smallKana;
    const full = katakana ? 'アイウエオヤユヨツワカケ' : 'あいうえおやゆよつわ';
    const smallIndex = small.indexOf(char);
    const [base, mark] = (smallIndex === -1 ? char : full[smallIndex]).normalize('NFD');
    const strokes = base === 'ー' ? [{ path: 'M21,53 L87,53', start: [21, 53] }] : kanaStrokeData[base];
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 109 218');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', char + ' · Modelo arriba, orden de trazos abajo');
    const marks = mark === '\u3099'
      ? [{ path: 'M83 16 l6 8', start: [83, 16] }, { path: 'M94 12 l6 8', start: [94, 12] }]
      : mark === '\u309a'
        ? [{ path: 'M91 13 a7 7 0 1 0 0 14 a7 7 0 1 0 0 -14', start: [91, 13] }]
        : [];
    const transform = smallIndex !== -1 ? 'translate(20 28) scale(.69)' : mark ? 'translate(0 11) scale(.84)' : '';
    drawCell(0, false);
    drawCell(109, true);
    return svg;

    function drawCell(offset, numbered) {
      const cell = svgChild(svg, 'g', { transform: 'translate(0 ' + offset + ')' });
      svgChild(cell, 'rect', { x: .5, y: .5, width: 108, height: 108, fill: 'white', stroke: '#505050' });
      svgChild(cell, 'path', { d: 'M54.5 1v107 M1 54.5h107', stroke: '#aaa', 'stroke-width': .7, 'stroke-dasharray': '2 1' });
      const letter = svgChild(cell, 'g', { transform });
      const ink = numbered ? '#c4c4c4' : '#171717';
      for (const [target, paths] of [[letter, strokes], [cell, marks]]) {
        for (const { path } of paths) {
          svgChild(target, 'path', { d: path, fill: 'none', stroke: ink, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        }
      }
      if (!numbered) return;
      strokes.forEach(({ start }, index) => addNumber(letter, start, index + 1));
      marks.forEach(({ start }, index) => addNumber(cell, start, strokes.length + index + 1));
    }

    function addNumber(target, [x, y], number) {
      const labelX = x < 15 ? x + 5 : x - 5;
      const labelY = Math.max(7, y - 6);
      svgChild(target, 'circle', { cx: labelX, cy: labelY, r: 5.1, fill: '#fff', stroke: '#576775', 'stroke-width': .7 });
      svgChild(target, 'text', {
        x: labelX, y: labelY, fill: '#233645', 'font-size': 8, 'font-weight': 700,
        'text-anchor': 'middle', 'dominant-baseline': 'central'
      }).textContent = number;
    }
  }

  function svgChild(parent, name, attributes) {
    const child = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [attribute, value] of Object.entries(attributes)) child.setAttribute(attribute, value);
    parent.append(child);
    return child;
  }

  showIndex();
})();
