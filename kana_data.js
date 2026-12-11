const kanaCatalog = (() => {
  const basic = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
  const basicReadings = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');
  const marked = 'がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ';
  const markedReadings = 'ga gi gu ge go za ji zu ze zo da ji/di zu/du de do ba bi bu be bo pa pi pu pe po'.split(' ');
  const combinationRows = [
    ['き', 'ky'], ['し', 'sh'], ['ち', 'ch'], ['に', 'ny'], ['ひ', 'hy'], ['み', 'my'],
    ['り', 'ry'], ['ぎ', 'gy'], ['じ', 'j'], ['び', 'by'], ['ぴ', 'py']
  ];

  return {
    basic: [...basic].map((char, index) => [char, basicReadings[index]]),
    marked: [...marked].map((char, index) => [char, markedReadings[index]]),
    combinations: combinationRows.flatMap(([char, stem]) =>
      [...'ゃゅょ'].map((small, index) => [char + small, stem + 'auo'[index]])),
    toKatakana(value) {
      return value.replace(/[ぁ-ゖ]/gu, char => String.fromCodePoint(char.codePointAt(0) + 0x60));
    }
  };
})();
