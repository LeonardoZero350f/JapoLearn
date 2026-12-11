// Material de estudio adaptado del documento de la app.
const theoryNumbers = [
  "Números del 1 al 10",
  "1 · いち",
  "2 · に",
  "3 · さん",
  "4 · よん",
  "5 · ご",
  "6 · ろく",
  "7 · なな",
  "8 · はち",
  "9 · きゅう",
  "10 · じゅう",
  "Del 11 al 99, じゅう marca las decenas. Agregá al final la lectura de las unidades cuando corresponda.",
  "11 · じゅういち",
  "15 · じゅうご",
  "17 · じゅうなな",
  "20 · にじゅう",
  "24 · にじゅうよん",
  "36 · さんじゅうろく",
  "78 · ななじゅうはち",
  "99 · きゅうじゅうきゅう",
  "100 se dice ひゃく. Para las demás centenas se agrega la cifra delante, con los cambios de lectura que muestran 300, 600 y 800.",
  "200 · にひゃく",
  "300 · さんびゃく",
  "400 · よんひゃく",
  "500 · ごひゃく",
  "600 · ろっぴゃく",
  "700 · ななひゃく",
  "800 · はっぴゃく",
  "1.000 se dice せん. Para los demás miles se agrega la cifra delante. Las lecturas irregulares son las de 3.000 y 8.000.",
  "2.000 · にせん",
  "3.000 · さんぜん",
  "4.000 · よんせん",
  "5.000 · ごせん",
  "8.000 · はっせん",
  "9.000 · きゅうせん",
  "El japonés agrupa las cifras de a cuatro. 10.000 se dice いちまん, y 20.000 se dice にまん.",
  "10.000 · いちまん",
  "20.000 · にまん",
  "30.000 · さんまん",
  "40.000 · よんまん",
  "50.000 · ごまん",
  "60.000 · ろくまん",
  "70.000 · ななまん",
  "80.000 · はちまん",
  "90.000 · きゅうまん",
  "100.000 es 10 × 10.000, así que se dice じゅうまん. Leé cuántos grupos de 10.000 hay y agregá まん.",
  "100.000 · じゅうまん",
  "200.000 · にじゅうまん",
  "300.000 · さんじゅうまん",
  "400.000 · よんじゅうまん",
  "500.000 · ごじゅうまん",
  "600.000 · ろくじゅうまん",
  "700.000 · ななじゅうまん",
  "800.000 · はちじゅうまん",
  "900.000 · きゅうじゅうまん",
  "1.000.000 es 100 × 10.000, así que se dice ひゃくまん. Se mantienen las lecturas irregulares de las centenas.",
  "3.000.000 · さんびゃくまん",
  "6.000.000 · ろっぴゃくまん",
  "8.000.000 · はっぴゃくまん",
  "Para 2, 4, 5, 7 y 9 millones, se agrega la cifra delante de ひゃくまん.",
  "Ejemplos:",
  "2.000.000 · にひゃくまん",
  "4.000.000 · よんひゃくまん",
  "7.000.000 · ななひゃくまん",
  "En los números compuestos, leé las posiciones de mayor a menor. Las posiciones con cero se omiten.",
  "Ejemplos:",
  "435 · よんひゃくさんじゅうご",
  "6.759 · ろくせんななひゃくごじゅうきゅう",
  "13.670 · いちまんさんぜんろっぴゃくななじゅう",
  "Para cifras de seis dígitos, separá el número en grupos de cuatro cifras, empezando desde la derecha.",
  "350.000 = 35 × 10.000 → さんじゅうごまん。",
  "681.894 · ろくじゅうはちまんせんはっぴゃくきゅうじゅうよん",
  "681.894 = 68 × 10.000 + 1.894. Leé primero 68 seguido de まん y después 1.894.",
  "El mismo procedimiento se aplica a los millones. La parte anterior a まん puede incluir centenas, con sus lecturas irregulares.",
  "Ejemplo:",
  "8.795.438 · はっぴゃくななじゅうきゅうまんごせんよんひゃくさんじゅうはち",
  "8.795.438 = 879 × 10.000 + 5.438. Leé 879 antes de まん y 5.438 después."
];

const theoryGrammar = [
  [
    "Sustantivo 1 は sustantivo 2 です。",
    "Partícula は(wa) es el hiragana (ha): indica que el sustantivo (S1) que le precede es el elemento principal de la oración. El hablante añade は a la palabra que corresponde al objeto del cual desea hablar y así forma la oración agregando diversas descripciones sobre el mismo.",
    "です (desu): Los Sustantivos usados con です funcionan como predicados. です indica el juicio o afirmación y también transmite cortesía por parte del hablante con relación al oyente. です cambia de forma en caso de oración negativa o en tiempo pretérito.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"わたし　は    レオナルド・ゼロ    です。","es":"Yo soy Leonardo Zero","parts":[["わたし","S1 (sustantivo 1)"],["は","Partícula"],["レオナルド・ゼロ","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"わたし　は　かいしゃいん　です。","es":"Soy empleado de una empresa","parts":[["わたし","S1 (sustantivo 1)"],["は","Partícula"],["かいしゃいん","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    "Sustantivo 1    は   Sustantivo 2 じゃありません。",
    "Sustantivo 1   は   Sustantivo 2  ではありません。",
    "Es la forma negativa de です. じゃありません se emplea en la conversación cotidiana. En discursos, en escritos formales, o en situaciones más formales en general se dice ではありません.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"セバスティアンさん　は　がくせい　じゃありません。","es":"El señor Sebastián no es estudiante.","parts":[["セバスティアンさん","S1 (sustantivo 1)"],["は","Partícula"],["がくせい","S2 (sustantivo 2)"],["じゃありません。"]]}
      ],
      structure: "(S1) partícula は (S2) じゃありません"
    },
    "Sustantivo 1 は Sustantivo 2 ですか。",
    "• Partícula か(ka) :  Es usada para expresar duda, inseguridad, etc. Por parte del hablante, agregando la partícula か al final de una oración se puede formar una oración interrogativa. Normalmente, la entonación se torna ascendente al final de una oración interrogativa.",
    "• Oración interrogativa que exige una respuesta afirmativa o negativa: se obtiene la forma interrogativa agregandose la partícula か al final de una oración sin marcar el orden de las palabras. Esta interrogativa es para preguntar si su contenido es correcto o no, así el oyente contesta con はい en caso afirmativo y いいえ en caso negativo.",
    {
      example: "Ejemplo 1 (afirmativa)",
      rows: [
        {"ja":"レオナルドさん　は　アルゼンチンじん　ですか。","es":"¿El señor Leonardo es argentino?","parts":[["レオナルドさん","S1 (sustantivo 1)"],["は","Partícula"],["アルゼンチンじん","S2 (sustantivo 2)"],["ですか。"]]},
        {"ja":"はい、アルゼンチンじん　です。","es":"Sí, es argentino."}
      ]
    },
    {
      example: "Ejemplo 2 (negativa)",
      rows: [
        {"ja":"レオナルドさん　は　せんせい　ですか。","es":"¿El señor Leonardo es profesor?","parts":[["レオナルドさん","S1 (sustantivo 1)"],["は","Partícula"],["せんせい","S2 (sustantivo 2)"],["ですか。"]]},
        {"ja":"いいえ、せんせい　じゃありません。","es":"No, no es profesor."}
      ]
    },
    "En una pregunta con palabra interrogativa, esa palabra ocupa el lugar de la información que se quiere conocer. Se añade か al final.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"あのかた　は　どなた　ですか。","es":"¿Quién es aquella persona?","parts":[["あのかた","S1 (sustantivo 1)"],["は","Partícula"],["どなた","S2 (sustantivo 2)"],["ですか。"]]},
        {"ja":"ゼロさんです。","es":"Es el señor Zero."}
      ]
    },
    "Sustantivo 1    も　Sustantivo 2",
    "Cuando se hace una afirmación con la idea de que un hecho similar ya ha ocurrido, se usa la partícula も, la cual significa también en este caso.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"レオナルドさん　は　かいしゃいんです。アレクサンダーさん　も　かいしゃいん　です。","es":"El señor Leonardo es empleado de una empresa. El señor Alexander también es empleado de una empresa.","parts":[["レオナルドさん は かいしゃいんです。"],["アレクサンダーさん","S1 (sustantivo 1)"],["も","Partícula"],["かいしゃいん","S2 (sustantivo 2)"],["です。"]]}
      ],
      structure: "(S1) partícula も (S2)"
    },
    "Sustantivo 1      の   Sustantivo 2",
    "Cuando S1 modifica a S2 se conectan S1 y S2 con la partícula  の. en la unidad 1, S1 representa un organismo o algún grupo al que pertenece S2.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ゼロさん　は　FRX の　しゃいんです。","es":"El señor Zero es empleado de FRX.","parts":[["ゼロさん は"],["FRX","S1 (sustantivo 1)"],["の","Partícula"],["しゃいん","S2 (sustantivo 2)"],["です。"]]}
      ],
      structure: "(S1) partícula の (S2)"
    },
    "~ さん",
    "En el japonés se agrega さん al apellido o nombre del oyente o de la tercera persona. Dado que さん implica respeto, no se debe agregar al nombre del hablante mismo. En el caso de niños en lugar de さん se usa ちゃん como expresión de cariño.",
    "Normalmente al referirse directamente a la otra persona cuyo nombre se conoce, no se usa あなた. En general, se le dirige la palabra agregandose さん a su nombre."
  ],
  [
    "これ / それ / あれ",
    "Son pronombres demostrativos y funcionan gramaticalmente como sustantivos. (se ponen como S1)",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"それ　は　じしょ　ですか。","es":"¿Eso es un diccionario?","parts":[["それ","S1 (sustantivo 1)"],["は","Partícula"],["じしょ","S2 (sustantivo 2)"],["ですか。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"これ　は　えんぴつ　です。","es":"Esto es un lápiz.","parts":[["これ","S1 (sustantivo 1)"],["は","Partícula"],["えんぴつ","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    "このS / その S / あの S",
    "En este caso los pronombres demostrativos modifican a los sustantivos.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"この　ほん　は　わたしの　です。","es":"Este libro es mío","parts":[["この ほん","S1 (sustantivo 1)"],["は","Partícula"],["わたしの","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"あの　かた　は　どなた　ですか。","es":"¿Quién es aquella persona?","parts":[["あの かた","S1 (sustantivo 1)"],["は","Partícula"],["どなた","S2 (sustantivo 2)"],["ですか。"]]}
      ]
    },
    "そうです。",
    "En caso de una oración sustantiva, normalmente el termino そうです es usado para contestar afirmativamente a una pregunta que requiere una respuesta afirmativa o negativa. La respuesta afirmativa en este caso es はい、そうです。",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"それ　は　じしょ　ですか。","es":"¿Eso es un diccionario?","parts":[["それ","S1 (sustantivo 1)"],["は","Partícula"],["じしょ","S2 (sustantivo 2)"],["ですか。"]]},
        {"ja":"はい、そうです。","es":"Sí, así es."}
      ]
    },
    "En caso de respuesta negativa, generalmente no se responde con そうです。 En su lugar, la mayoría de los casos, se usa ちがいます (no lo es) o se expresa la respuesta correcta.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"あれ　は　セバスティアンさんのですか。","es":"¿Aquello es del señor Sebastián?"},
        {"ja":"いいえ、ちがいます。","es":"No, no lo es"}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"それ　は　ジャープペンシル　ですか。","es":"¿Eso es un portaminas?","parts":[["それ","S1 (sustantivo 1)"],["は","Partícula"],["ジャープペンシル","S2 (sustantivo 2)"],["ですか。"]]},
        {"ja":"いいえ、ボールペンです。","es":"No, es una lapicera."}
      ]
    },
    "Oración 1　か、Oración 2　か",
    "En una oración interrogativa que requiere que el oyente seleccione la respuesta correcta de entre 2 o más oraciones interrogativas. Al contestar a este tipo de preguntas, se selecciona la alternativa sin usar はい O     いいえ。",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"これは　ほんですか、じしょですか。","es":"¿Esto es un libro o un diccionario?"},
        {"ja":"ほんです。","es":"Es un libro."}
      ]
    },
    "Sustantivo 1  の  Sustantivo 2",
    "En el capítulo 1 se vio que se conectan S1 y S2 con la partícula  の  Cuando S1 califica a S2.En este capítulo se aprenderan las siguientes formas de usar la partícula の.",
    "S1 Aclara que es S2.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"これは　コンピューターの　ほんです。","es":"Esto es un libro sobre computadoras.","parts":[["これは"],["コンピューター","S1 (sustantivo 1)"],["の","Partícula"],["ほん","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    "S1 Aclara a quién pertenece S2",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"これは　わたしの　ほんです。","es":"Este es mi libro.","parts":[["これは"],["わたし","S1 (sustantivo 1)"],["の","Partícula"],["ほん","S2 (sustantivo 2)"],["です。"]]}
      ]
    },
    "わたしの =  Mío",
    "あなたの =  Tuyo",
    "の Como sustituto del sustantivo. La partícula の Se usa en el lugar del sustantivo que aparecio anteriormente. Se usa la partícula の en el lugar de objetos pero nunca en lugar de las personas.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"あれは　だれのかばん　ですか。","es":"¿De quién es aquella maleta?"},
        {"ja":"エリザベスさんの　です。","es":"Es de la señorita Elizabeth"}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"これは　あなたの　ですか。","es":"¿Esta maleta es suya?"},
        {"ja":"いいえ、わたしの　じゃありません。","es":"No, no es mía."}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"レオナルドさんは　FRX のしゃいんですか。","es":"¿El señor Leonardo es empleado de FRX?"},
        {"ja":"はい、FRX のしゃいんです。","es":"Sí, es empleado de FRX","note":"Hay que poner el cargo, no puede ser はい、FRX のです."}
      ]
    },
    "お ~",
    "Cuando se agrega el prefijo お a un sustantivo, se expresa cortesía. El parentesis es para indicar que es opcional no va cuando lo escribimos.",
    {
      example: "Ejemplos",
      rows: [
        {"ja":"(お)みやげ","es":"Suvenir de viaje."},
        {"ja":"(お)さけ","es":"Alcohol."}
      ]
    },
    "Uso de そうですか。",
    "Se emplea esta expresión para manifestar que una persona ha entendido la información recibida. Se pronuncia con la entonación descendiente.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"A: このほんは　あなたのですか。","es":"A: ¿Este Libro es suyo?"},
        {"ja":"B: いいえ、ちがいます。アレクサンダーさんの　です。","es":"B: No, no lo es, es de Alexander."},
        {"ja":"A: そうですか。","es":"A: Ya veo. / Mira vos."}
      ]
    }
  ],
  [
    "ここ / そこ / あそこ / こちら / そちら / あちら",
    "Los adverbios ここ / そこ / あそこ indican lugares. ここ se refiere al lugar donde está el hablante, そこ donde está el oyente y あそこ a un lugar distante tanto del hablante como del oyente. Por otro lado こちら / そちら / あちら son adverbios que se refieren a direcciones, pero también se emplean para indicar lugares cercanos y en este caso, son la forma formal de ここ / そこ / あそこ.",
    "• Cuando el hablante considera que el oyente se encuentra dentro de su territorio, el lugar donde ambos están se indica con la palabra ここ. En esta situación そこ designa un punto un poco distante tanto del hablante como del oyente, y あそこ designa un lugar todavía más distante.",
    "Sustantivo 　は　 Lugar  です。",
    "Esta frase modelo sirve para indicar el lugar donde se encuentran objetos, lugares, personas, Etc.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"おてあらい　は　あそこ　です。","es":"El baño está allí.","parts":[["おてあらい","Tema"],["は","Partícula"],["あそこ"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"でんわ　は　にかい　です。","es":"El teléfono está en el segundo piso.","parts":[["でんわ","Tema"],["は","Partícula"],["にかい"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"フランコさん　は　じむしょ　です。","es":"El señor Franco está en la oficina.","parts":[["フランコさん","Tema"],["は","Partícula"],["じむしょ"],["です。"]]}
      ]
    },
    "どこ / どちら",
    "どこ se utiliza para preguntar por el lugar y どちら por la dirección. A veces se usa どちら para preguntar por el lugar, es una forma más cortés que どこ.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"おてあらい　は　どこ　ですか。","es":"¿Dónde está el baño?","parts":[["おてあらい","Tema"],["は","Partícula"],["どこ"],["ですか。"]]},
        {"ja":"あそこです。","es":"Está allí."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"エレベーター　は　どちら　ですか。","es":"¿Dónde está el ascensor?","parts":[["エレベーター","Tema"],["は","Partícula"],["どちら"],["ですか。"]]},
        {"ja":"あちらです。","es":"Está allí."}
      ]
    },
    "Al preguntar por el nombre de un país, empresa/compania, escuela, organización, etc. Al que alguien pertenece, se emplean どこo どちら en vez de なん。",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"がっこう　は　どこ　ですか。","es":"¿A qué colegio vas? O ¿Dónde esta la escuela?","parts":[["がっこう","Tema"],["は","Partícula"],["どこ"],["ですか。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"かいしゃ　は　どちら　ですか。","es":"¿En qué empresa trabaja? O ¿Dónde esta la empresa?","parts":[["かいしゃ","Tema"],["は","Partícula"],["どちら"],["ですか。"]]}
      ]
    },
    "S1 の  S2",
    "Cuando S1 representa el nombre de un país, y S2 un producto, S1 の  indica el lugar o país dónde se fabrico S2. Cuando S1 representa el nombre de una empresa, y S2 el producto, S1 の significa que S2 está hecho por  esa empresa. En ambos casos la pregunta correspondiente emplea el término interrogativo どこ.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"これは　どこの　コンピューター　ですか。","es":"¿De dónde es esta computadora?"},
        {"ja":"にほんの　コンピューター　です。","es":"Es una computadora de Japón"},
        {"ja":"SONY の　コンピューター　です。","es":"Es una computadora de Sony."}
      ]
    },
    "お  ~",
    "El prefijo お se agrega a una palabra que se refiere al oyente o a una tercera persona a fin de expresar respeto al hablante.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"(お)くに　は　どちら　ですか。","es":"¿de qué país es usted?","parts":[["(お)くに","Tema"],["は","Partícula"],["どちら"],["ですか。"]]}
      ]
    }
  ],
  [
    "いま  ~  じ  ~  ふん　です。",
    "Para expresar las horas se agregan los sufijos de conteo じ (Horas) y ふん (Minutos). Los numerales se colocan antes de estos sufijos.",
    "Horas:",
    "La 1:　いちじ",
    "Las 2:　にじ",
    "Las 3:　さんじ",
    "Las 4:　よじ                                   Irregular",
    "Las 5:　ごじ",
    "Las 6:　ろくじ",
    "Las 7:　しちじ                              Irregular",
    "Las 8:　はちじ",
    "Las 9:　くじ　                                Irregular",
    "Las 10:　じゅうじ",
    "Las 11:　じゅういちじ",
    "Las 12:　じゅうにじ",
    "Irregular: Se escriben diferente a su número de manera normal.",
    "Para leer minutos, se usa ふん después de 2, 5, 7 y 9. Con 1, 3, 4, 6, 8 y 10 se usa ぷん. Algunas cifras cambian de lectura, como いっ, ろっ, はっ y じっ.",
    "1 · いっぷん",
    "2 · にふん",
    "3 · さんぷん",
    "4 · よんぷん",
    "5 · ごふん",
    "6 · ろっぷん",
    "7 · ななふん",
    "8 · はっぷん",
    "9 · きゅうふん",
    "10 · じっぷん",
    "11 · じゅういっぷん",
    "12 · じゅうにふん",
    "Para 10 minutos también se puede decir じゅっぷん。",
    "Para preguntar por cifras con sufijo de conteo se agrega なん antes del sufijo. Para preguntar por la hora se emplea なんじ Y なんぷん para los minutos.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"いまなんじですか。","es":"¿Qué hora es?"},
        {"ja":"７じ１０ぷんです。","es":"Son las 7:10."}
      ]
    },
    "• Hemos visto en el capítulo 1 que la partícula は indica el tópico principal. El siguiente es un ejemplo del lugar adoptado como tópico principal usando la partícula は.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ニューヨーク　は　いまなんじ　ですか。","es":"¿Qué hora es en Nueva York?","parts":[["ニューヨーク","Tema"],["は","Partícula"],["いまなんじ"],["ですか。"]]},
        {"ja":"ごぜん　４じです。","es":"Son las 4 de la mañana."}
      ]
    },
    "Verbo ます / Verbo ません / Verbo ました / Verbo ませんでした",
    "Un verbo en forma ます funciona como predicado y expresa cortesía hacia quien escucha.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"わたしは　まいにち　べんきょうします。","es":"Estudio todos los días."}
      ]
    },
    "La forma ます puede expresar un hábito, un hecho actual o una acción futura. Estas terminaciones se aplican a los verbos de los tres grupos.",
    [
      ["Forma de おきます","Presente o futuro","Pasado"],
      ["Afirmativo","おきます","おきました"],
      ["Negativo","おきません","おきませんでした"]
    ],
    {
      example: "Ejemplo",
      rows: [
        {"ja":"きのう　べんきょうしました。","es":"Ayer estudié."}
      ]
    },
    "Para construir la forma interrogativa de una oración con verbo, no se cambia el orden de las palabras, se agrega la partícula か al final de la oración. La partícula interrogativa se coloca dónde está el asunto que se desea preguntar.",
    "Para contestar estás preguntas, se repite el verbo de la oración interrogativa. No se puede emplear",
    "そうです  y   ちがいます para responder oraciones verbales de forma interrogativa.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"きのう　べんきょうしましたか。","es":"¿Estudió ayer?"},
        {"ja":"はい、べんきょうしました。","es":"Sí, estudié."},
        {"ja":"いいえ、べんきょうしませんでした。","es":"No, no estudié."}
      ]
    },
    "S (Tiempo) に Verbo",
    "Colocando la partícula に detrás de un sustantivo que represente tiempo se indica el momento en que se realiza la acción. Se emplea junto con un verbo que signifique un movimiento que concluye en un instante. La partícula に se emplea cuando el Sustantivo que representa tiempo comprende cifras. En caso contrario no se emplea. Y en caso de los días de la semana se puede emplear pero es opcional.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"６じはん　に　おきます。","es":"Me levanto a las 6:30.","parts":[["６じはん","Tiempo"],["に","Partícula"],["おきます。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"きのう　はたらきました。","es":"Ayer trabajé."}
      ],
      structure: "S (Tiempo) V"
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"にちようび　(に)　やすみます。","es":"Descanso los domingos.","parts":[["にちようび","Tiempo"],["(に)","Partícula opcional"],["やすみます。","Verbo"]]}
      ],
      structure: "S (Tiempo) に opcional V"
    },
    "S1　から　S2　まで",
    "Desde                  Hasta",
    "から indica el momento o el lugar en que se inicia una acción y まで indica el tiempo o el lugar en que termina la acción.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"くじから　ごじまで　べんきょうします。","es":"Estudió desde las 9 hasta las 5.","parts":[["くじから","Desde las 9"],["ごじまで","Hasta las 5"],["べんきょうします。","Verbo"]]}
      ]
    },
    "• Pero no siempre los términos から y まで se usan combinados.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"９じから　はたらきます。","es":"Trabajo desde las 9."}
      ]
    },
    "• Para indicar las horas o la fecha del inicio y el final referente al sustantivo tomado como elemento principal, las partículas から y まで se pueden usar con la adición de です después de las mismas.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ぎんこうは　９じから　３じまでです。","es":"Los bancos están abiertos desde las 9 hasta las 3."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ひるやすみは　１２じからです。","es":"El descanso del medio día es desde las 12."}
      ]
    },
    "S1   と    S2",
    "La partícula と conecta 2 sustantivos de manera paralela. Puede interpretarse como と= Y",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ぎんこうのやすみは　どようび　と　にちようびです。","es":"Los bancos están cerrados los sabados y domingos."}
      ],
      structure: "S1 と S2"
    },
    "~  ね",
    "La particula ね al final de una oración funciona para expresar el sentimiento del hablante. ね refleja la simpatía del hablante para con el oyente, o la expectativa que tiene de que el oyente este de acuerdo con el. En este último sentido ね funciona para confirmar lo dicho.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"まいにち　１０じまで　べんきょうします。","es":"Estudio hasta las 10 todos los días.","parts":[["まいにち","Frecuencia"],["10じまで","Hasta las 10"],["べんきょうします。","Verbo"]]},
        {"ja":"たいへんですね。","es":"Debe de ser muy duro, ¿no?","parts":[["たいへん","Adjetivo な"],["です"],["ね。","Partícula"]],"note":"Entonación suave."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ファクンドさんの　でんわばんごうは　４５６の７８９０です。","es":"El número de teléfono del señor Facundo es 456-7890.","parts":[["ファクンドさんの でんわばんごう","Sustantivo (tema)"],["は","Partícula"],["456の7890","Número"],["です。"]]},
        {"ja":"４５６の７８９０ですね。","es":"456-7890, ¿verdad?","parts":[["456の7890","Número"],["です"],["ね。","Partícula de confirmación"]],"note":"Entonación ascendente para pedir confirmación."}
      ]
    }
  ],
  [
    "S(lugar)       へ　いきます / きます / かえります",
    "La partícula へ se escribe con el hiragana he y se pronuncia e. Indica la dirección o el destino del desplazamiento.",
    "Al emplear un verbo que indica desplazamiento, se agrega la partícula へ después del sustantivo que indica un lugar para mostrar la dirección del movimiento.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"きょうと　へ　いきます。","es":"Voy a Kioto","parts":[["きょうと","Destino"],["へ","Partícula"],["いきます。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"にほん　へ　きました。","es":"Vine a Japón.","parts":[["にほん","Destino"],["へ","Partícula"],["きました。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"うち　へ　かえります。","es":"Vuelvo a casa","parts":[["うち","Destino"],["へ","Partícula"],["かえります。","Verbo"]]}
      ]
    },
    "S(Lugar)        へ           V",
    "Negación (la partícula へ es opcional)",
    "どこ　(へ)　も　いきません / いきませんでした。",
    "Se emplea la partícula も cuando se quiere negar todo lo que implica la frase interrogativa. Se usa como forma negativa.",
    "どこも = Ningún lado",
    "なにも = Nada",
    "だれも = Nadie",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"どこ(へ)も      いきません。","es":"No voy a ningún lugar."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"なにも　たべません。","es":"No como nada."}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"だれも　きませんでした。","es":"No vino nadie."}
      ]
    },
    "S (vehículo)　で　いきます / きます / かえります",
    "La partícula で indica medios o métodos. Al agregarla a un sustantivo que represente un medio de transporte y usando verbos que indiquen desplazamiento, se expresa el método por el cual se va a dicho lugar.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"でんしゃ　で　いきます。","es":"Voy en tren","parts":[["でんしゃ","Transporte"],["で","Partícula"],["いきます。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"タクシー　で　きました。","es":"Vine en taxi","parts":[["タクシー","Transporte"],["で","Partícula"],["きました。","Verbo"]]}
      ]
    },
    "En caso de decir que se va a pie, no se agrega la partícula で, sino que se emplea あるいて。",
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"あるいて　かえりました。","es":"Regresé caminando"}
      ]
    },
    "S(Persona/Animal) 　と　Verbo",
    "Se emplea la partícula と para indicar que comparte una acción con otra persona o animal. Se puede interpretar と como con.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"かぞく　と　にほん　へ　きました。","es":"Vine a Japón con mi familia.","parts":[["かぞく"],["と","Partícula"],["にほん","Destino"],["へ","Partícula"],["きました。","Verbo"]]}
      ]
    },
    "Cuando actua solo se emplea ひとりで、en cuyo caso no se emplea la partícula と.",
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ひとりで　とうきょう　へ　いきます。","es":"Voy a Tokio solo","parts":[["ひとりで"],["とうきょう","Destino"],["へ","Partícula"],["いきます。","Verbo"]]}
      ]
    },
    "いつ → ¿Cuándo?",
    "Para preguntar por un determinado momento, normalmente se emplea el término interrogativo なん、por ejemplo なんじ、なんようび、なんがつ y なんにち. Pero hay casos en que se usa いつ (Cuando) para preguntar por el momento en que ocurrió o va a ocurrir un hecho. No se agrega la partícula に a いつ.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"いつ　にほん　へ　きましたか。","es":"¿Cuándo viniste a Japón?","parts":[["いつ"],["にほん","Destino"],["へ","Partícula"],["きましたか。","Verbo"]]},
        {"ja":"さんがつ　２５にちに　きました","es":"Vine el 25 de marzo."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"いつ　ひろしま　へ　いきますか。","es":"¿Cuándo vas a Hiroshima?","parts":[["いつ"],["ひろしま","Destino"],["へ","Partícula"],["いきますか。","Verbo"]]},
        {"ja":"らいしゅう　いきます。","es":"Voy la semana que viene."}
      ]
    },
    "~  よ",
    "La partícula  よ  se coloca al final de una oración. Es usada para indicar que el hablante quiere enfatizar la información que el oyente desconoce o para insistir en su juicio u opinión.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"この　でんしゃは　こうしえん　へ　いきますか。","es":"¿Va este tren a koshien?","parts":[["この でんしゃは"],["こうしえん","Destino"],["へ","Partícula"],["いきますか。","Verbo"]]},
        {"ja":"いいえ、いきません。つぎの　ふつうですよ。","es":"No, no va. El proximo tren local si."}
      ]
    },
    "そうですね。",
    "Es una expresión que indica consentimiento o asentimiento con lo que la otra parte a dicho. Existe la expresión similar そうですか、pero そうですか se usa cuando el hablante se convence sobre una afirmación que le es desconocida. Por otro lado, そうですね se usa para expresar consentimiento o asentimiento con lo que el hablante también pensaba o sobre lo que ya tenia conocimiento.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"あした　は　にちようびですか。","es":"¿Mañana es domingo verdad?"},
        {"ja":"はい、そうですね。","es":"Sí, así es."}
      ]
    }
  ],
  [
    "S 　を　V(Transitivo)",
    "Se emplea la partícula を(se pronuncia o) para indicar el objeto de un verbo transitivo.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"シュス　を　のみます。","es":"Bebo jugo","parts":[["シュス","Objeto directo"],["を","Partícula"],["のみます。","Verbo"]]}
      ]
    },
    "S　を　します",
    "El verbo します («hacer») se combina con distintos sustantivos. El sustantivo seguido de を indica la actividad.",
    "• Para jugar deportes o juegos.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"サッカー　を　します。","es":"Jugar al fútbol","parts":[["サッカー","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"トランプ　を　します。","es":"Jugar a las cartas","parts":[["トランプ","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    "• Para celebrar eventos:",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"パーティー　を　します。","es":"Celebrar una fiesta.","parts":[["パーティー","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"かいぎ　を　します。","es":"Hacer una reunion.","parts":[["かいぎ","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    "• Para hacer “algo”",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"しゅくだい　を　します。","es":"Hacer los deberes.","parts":[["しゅくだい","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"しごと　を　します。","es":"Hacer un trabajo.","parts":[["しごと","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"でんわ　を　します。","es":"Hacer una llamada telefónica.","parts":[["でんわ","Objeto directo"],["を","Partícula"],["します。","Verbo"]]}
      ]
    },
    "なに　を　しますか。",
    "Es una frase interrogativa para preguntarle por la acción a una persona. Como ¿que vas a hacer?",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"げつようび　なにを　しますか。","es":"¿Qué hará el lunes?"},
        {"ja":"きょうと　へ　いきます。","es":"Iré a Kioto.","parts":[["きょうと","Destino"],["へ","Partícula"],["いきます。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"きのう　なにを　しましたか。","es":"¿Qué hizo ayer?"},
        {"ja":"サッカー　を　しました。","es":"Jugué al fútbol.","parts":[["サッカー","Objeto directo"],["を","Partícula"],["しました。","Verbo"]]}
      ]
    },
    "なん  y  なに",
    "なん  y  なに tienen el mismo significado: que.",
    "なん se utiliza en los siguientes casos:",
    "• なん viene en el inicio de las palabras cuya primera sílaba pertenece a la fila た, だ o な.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"それは　なんですか。","es":"¿Qué es eso?"}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"なんの　ほんですか。","es":"¿De qué se trata el libro?"}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"なんで　ときょう　へ　いきますか。","es":"¿En qué va a Tokio?","parts":[["なんで"],["ときょう","Destino"],["へ","Partícula"],["いきますか。","Verbo"]]}
      ]
    },
    "Además del modo o método, なんで es un término utilizado también para preguntar el motivo. Cuando desea preguntar claramente el modo o el método hay veces en que se usa なにで.",
    "• Cuando es seguido por un sufijo de conteo también usamos なん.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ファクンドさん　は　なんさい　ですか。","es":"¿Cuántos años tiene Facundo?","parts":[["ファクンドさん","Tema"],["は","Partícula"],["なんさい"],["ですか。"]]}
      ]
    },
    "En los casos que no corresponde a los anteriores indicados utilizamos なに.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"なに　を　かいますか。","es":"¿Qué vas a comprar?","parts":[["なに","Objeto directo"],["を","Partícula"],["かいますか。","Verbo"]]}
      ]
    },
    "S(Lugar) 　で　V",
    "La partícula で también indica el lugar donde ocurre la acción cuando es precedida de un sustantivo que representa el lugar.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"えき　で　しんぶん　を　かいます。","es":"Compro el periódico en la estación.","parts":[["えき","Lugar"],["で","Partícula"],["しんぶん","Objeto directo"],["を","Partícula"],["かいます。","Verbo"]]}
      ]
    },
    "V　ませんか",
    "Es una expresión que se utiliza para invitar al oyente a hacer algo.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"いっしょに　きょうと　へ　いきませんか。","es":"¿No quiere venir a kioto juntos?","parts":[["いっしょに"],["きょうと","Destino"],["へ","Partícula"],["いきませんか。","Verbo"]]},
        {"ja":"ええ、いいですね。","es":"Sí, es una buena idea."}
      ]
    },
    "V　ましょう",
    "Es una forma que se usa para sugerir o invitar enfaticamente al oyente a hacer algo. También se emplea positivamente a una propuesta o invitación.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ちょっと　やすみましょう。","es":"¿Descansamos un poco?"}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"いっしょに　ひるごがん　を　たべませんか。","es":"¿Por qué no almorzamos juntos?","parts":[["いっしょに"],["ひるごがん","Objeto directo"],["を","Partícula"],["たべませんか。","Verbo"]]},
        {"ja":"ええ、たべましょう。","es":"Sí, almorcemos."}
      ]
    },
    "Aclaración: Tanto el verbo+ませんか, como el verbo+ましょう son expresiones para invitar al oyente a hacer algo, pero V ませんか implica más respeto por la voluntad del oyente que V ましょう.",
    "~ か",
    "La partícula か indica que el hablante se convencio sobre una información desconocida que ha obtenido. La utilizacion es igual que か de そうですか。(unidad 2)",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"にちようび　きょうと　へ　いきました。","es":"Fui a kioto el domingo.","parts":[["にちようび"],["きょうと","Destino"],["へ","Partícula"],["いきました。","Verbo"]]},
        {"ja":"きょうとですか。いいですね。","es":"¿Kioto? Que bueno."}
      ]
    }
  ],
  [
    "S(instrumento/medio)　で　 V",
    "En esta sección la partícula で, indica el método o medio usado para realizar una acción.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"はし　で　たべます。","es":"Yo como con palitos.","parts":[["はし","Medio"],["で","Partícula"],["たべます。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"にほんご　で　レポート　を　かきます。","es":"Escribo un informe en japonés.","parts":[["にほんご","Medio"],["で","Partícula"],["レポート","Objeto directo"],["を","Partícula"],["かきます。","Verbo"]]}
      ],
      structure: "S(medio) で V"
    },
    "“Palabra/oración” 　は　~ご　で　なんですか。",
    "Idioma",
    "Esta expresión interrogativa se usa para preguntar cómo se dice una palabra u oración en otro idioma.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"「ありがとう」は　えいご　で　なんですか。","es":"¿Cómo se dice 「ありがとう」en inglés?"},
        {"ja":"「Thank you」です。","es":"Se dice «thank you»."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"「De nada」は　にほんご　で　なんですか。","es":"¿Cómo se dice de nada en japonés?"},
        {"ja":"「どういたしまして」です。","es":"Se dice «どういたしまして»."}
      ]
    },
    "S1 (Persona)　に　 S2　を　あげます / かします / おしえます",
    "Los verbos tales como あげます / かします / おしえます, que significan dar, prestar y enseñar suelen utilizarse mencionando a aquellos que reciben lo que se regala, se presta o lo que se enseña, etc. La palabra que indica la otra parte es acompañada por la particula に.",
    "El (わたしは) entre parentesis porqué no es indispensable para que la oración tenga sentido y se entienda pero se puede poner igualmente.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"(わたしは)　エリザベスさん　に　はな　を　あげました。","es":"Le regalé unas flores a la señora Elizabeth.","parts":[["(わたしは) エリザベスさん"],["に","Partícula"],["はな","Objeto directo"],["を","Partícula"],["あげました。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"(わたしは)　セバスティアンさん　に　ほん　を　かしました。","es":"Le presté el libro al señor Sebastián.","parts":[["(わたしは) セバスティアンさん"],["に","Partícula"],["ほん","Objeto directo"],["を","Partícula"],["かしました。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"(わたしは)　ファクンドさん　に　えいご　を　おしえます。","es":"Le enseño inglés al señor Facundo.","parts":[["(わたしは) ファクンドさん"],["に","Partícula"],["えいご","Objeto directo"],["を","Partícula"],["おしえます。","Verbo"]]}
      ]
    },
    "S1 (Persona) 　に　S2　を　もらいます / かります / ならいます",
    "Los verbos tales como もらいます / かります / ならいます que significan recibir, tomar prestado y aprender, suelen utilizarse mencionando a aquellos que dan la acción. La palabra que indica la otra parte, es decir, la que está dando regalos, préstamos o enseñanza, se indica con la partícula に.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"(わたしは)　レオナルドさん　に　はな　を　もらいました。","es":"El señor Leonardo me regalo unas flores.","parts":[["(わたしは) レオナルドさん"],["に","Partícula"],["はな","Objeto directo"],["を","Partícula"],["もらいました。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"(わたしは)　アレクサンダーさん　に　CD　を　かりました。","es":"Tomé prestado un CD del señor Alexander.","parts":[["(わたしは) アレクサンダーさん"],["に","Partícula"],["CD","Objeto directo"],["を","Partícula"],["かりました。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"(わたしは)     フランコさん　に　ちゅうごくご　を　ならいます。","es":"Aprendo el chino con el señor Franco.","parts":[["(わたしは) フランコさん"],["に","Partícula"],["ちゅうごくご","Objeto directo"],["を","Partícula"],["ならいます。","Verbo"]]}
      ]
    },
    "• En esta frase modelo se puede usar la partícula から en vez de に. En especial, cuando se recibe algo de entidades como empresas, escuelas, etc. Se emplea から en vez de に.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ぎんこう　から　おかね　を　かりました。","es":"Tomé dinero prestado del banco.","parts":[["ぎんこう","Origen"],["から","Partícula"],["おかね","Objeto directo"],["を","Partícula"],["かりました。","Verbo"]]}
      ]
    },
    "もう　V ました　(ya hice tal acción)",
    "もう quiere decir “ya” y se emplea con  V ました. En este caso, V ました significa que en ese momento la acción ya ha sido concluida.",
    "La respuesta a la pregunta もう　V ましたか。es decir si una acción ya ha terminado o no, es はい、もうV ました。 En caso de que la acción no se haya concluido, es decir en una respuesta negativa se dice",
    "いいえ、まだです。(no, todavía no).",
    "Por otro lado いいえ、V ませんでした significa que una determinada acción no ha sido realizada en el pasado, por lo tanto, no es posible utilizar esta respuesta en este caso.",
    "まだです («todavía no») indica que la acción sigue pendiente.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"もう　にもつ　を　おくりましたか。","es":"¿Ya ha enviado el paquete?","parts":[["もう"],["にもつ","Objeto directo"],["を","Partícula"],["おくりましたか。","Verbo"]]},
        {"ja":"はい、おくりました。","es":"Sí, ya lo envié."},
        {"ja":"いいえ、まだです。","es":"No, todavía no."}
      ]
    },
    "Omisión de partículas",
    "En los diálogos, en caso de que el significado se comprenda por la relación con las palabras anteriores o posteriores muchas veces se pueden omitir las partículas.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"この　スプーン(は)　すてき　ですね。","es":"Es bonita esta cucharita."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"コーヒー　(を)　もういっぱい　いかがですか。","es":"¿Le apetece otra taza de café?"}
      ]
    }
  ],
  [
    "Adjetivos: Los adjetivos tienen una de las 2 siguientes funciones:",
    "• Servir de predicado indicando la condición del sustantivo en oraciones del tipo:",
    "S 　は　Adj　です。",
    "• Modificar sustantivos.",
    "Los adjetivos se clasifican en Adjetivos-い  y Adjetivos-な.",
    "S 　は　Adj-な　です。 en esta forma el な del Adj-な no se pone.",
    "S 　は　Adj-い　です。",
    "Una oración adjetiva afirmativa en el tiempo presente o futuro termina en です。 Cuando です viene al final de una oración adjetiva indica una actitud cortés del hablante para con el oyente. Antes de です, el Adj-な viene sin な, mientras que el Adj-い si viene con い.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ファクンドさん　は　しんせつ　です。","es":"El señor Facundo es amable.","parts":[["ファクンドさん","Tema"],["は","Partícula"],["しんせつ","Adjetivo"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ふじさん　は　たかい　です。","es":"El monte Fuji es alto.","parts":[["ふじさん","Tema"],["は","Partícula"],["たかい"],["です。"]]}
      ],
      structure: "S は Adj-い(con い) です"
    },
    "Para la negación:",
    "- S 　は　Adj-な(sin な)　 じゃありません。 También se puede usar la forma (ではありません) que vimos en anteriores capítulos.",
    "La forma negativa del Adj-な en el tiempo presente o futuro se forma añadiendo じゃo ではありません en el Adj-な(sin な).",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"あそこ　は　しずか　じゃありません。","es":"Allí no está tranquilo.","parts":[["あそこ","Tema"],["は","Partícula"],["しずか"],["じゃありません。"]]}
      ],
      structure: "S は Adj-な(sin な) じゃありません"
    },
    "- S 　は　Adj-い(se reemplaza la い) por くない　です。",
    "La forma negativa del Adj-い en el tiempo presente o futuro se obtiene retirando い, del Adj-い y agregando くないです.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"この　ほん　は　おもしろくないです。","es":"Este libro no es interesante.","note":"おもしろい pasa a おもしろくない"}
      ],
      structure: "S は Adj-い(con くない)"
    },
    "Hay un adjetivo con forma irregular: La forma negativa de いいです、es  よくないです。",
    "• La forma interrogativa de las oraciones adjetivas, siguen el mismo patrón que las oraciones sustantivas (unidad 1) o verbales (unidad 4). Para responder a ellas se repite el mismo adjetivo que aquel empleado en la pregunta. No se responde usando そうです ni ちがいます。 Recordad que si es negativa la respuesta utilizar la forma negativa del adjetivo.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ペキン　は　さむい　ですか。","es":"¿Hace frío en Pekín?","parts":[["ペキン","Tema"],["は","Partícula"],["さむい"],["ですか。"]]},
        {"ja":"はい、さむいです。","es":"Sí, hace frío."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ならこうえん　は　にぎやかですか。","es":"¿El parque de Nara es animado?"},
        {"ja":"いいえ、にぎやかじゃありません。","es":"No, no es animado."}
      ]
    },
    "Adj-な +   S",
    "Adj-い +   S",
    "Los adjetivos que se colocan delante de los sustantivos los modifican. Un Adj-な modifica a un sustantivo conservando la forma な.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ゼロさんは　しんせつな　せんせい　です。","es":"El señor Zero es un profesor amable.","parts":[["ゼロさんは"],["しんせつな","Adjetivo な"],["せんせい","Sustantivo"],["です。"]]}
      ]
    },
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ふじさんは　たかい　やま　です。","es":"El monte Fuji es una montaña alta.","parts":[["ふじさんは"],["たかい","Adjetivo い"],["やま","Sustantivo"],["です。"]]}
      ]
    },
    "Oración 1　が, Oración 2",
    "La partícula conjuntiva が une dos oraciones y puede expresar un contraste equivalente a «pero».",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"にほんの　たべものは　おいしいです　が、たかいです。","es":"La comida japonesa es sabrosa pero cara.","parts":[["にほんの たべものは おいしいです","Primera oración"],["が、","Conjunción"],["たかいです。","Segunda oración"]]}
      ]
    },
    "とても / あまり son Adverbios.",
    "Tanto とても como あまり son adverbios que indican el grado, y la intensidad. Ambos vienen antes del adjetivo al modificarlo.",
    "とても significa “muy o mucho” y se emplea con oraciones afirmativas. Por su parte, あまり se emplea en oraciones negativas y significa “no muy o no tanto”.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ペキンは　とても　さむい　です。","es":"En pekín hace mucho frío."}
      ]
    },
    "• No va ninguna partícula entre el adverbio y el adjetivo.",
    "Recordar que si el Adj-な va antes de un sustantivo conserva el な",
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"これは　とても　ゆうめいな　えいがです。","es":"Esta es una película muy famosa."}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"シャンガイは　あまり　さむくない　です。","es":"En Shanghái, no hace tanto frío."}
      ]
    },
    {
      example: "Ejemplo 4",
      rows: [
        {"ja":"フィレクスだいがくは　あまり　ゆうめいな　だいがくじゃありません。","es":"La universidad Firex no es una universidad muy famosa."}
      ]
    },
    "S は どうですか。 → Se responde con una descripción u opinión.",
    "Es una pregunta que sirve para conocer la impresion u opinión del oyente sobre alguna experiencia, algún lugar o alguna persona que este haya experimentado, visitado o encontrado.",
    "どう Se puede interpretar como “como”.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"にほんの　せいかつは　どうですか。","es":"¿Cómo es la vida en Japón?"},
        {"ja":"たのしい　です。","es":"Es divertida."}
      ],
      structure: "S1 は どんな S2 ですか。"
    },
    "どんな tambien es una forma de decir como, pero se puede interpretar como «qué clase de» o “de qué forma”.",
    "Se emplea la expresión interrogativa どんな delante de un S con el fin de modificarlo. Se usa para preguntar la condición o la naturaleza de personas o cosas.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"ならは　どんな　まちですか。","es":"¿Cómo es la ciudad de Nara?"},
        {"ja":"ふるい　まち　です。","es":"Es una ciudad antigua."}
      ]
    },
    "そうですね。",
    "en la unidad 5 aprendimos el uso de そうですね que expresa consentimiento o asentimiento con lo que la otra parte ha dicho. En el diálogo de este capítulo, la expresión そうですね indica que el hablante está pensando en una respuesta a la pregunta hecha por la otra parte. (una manera de “hacer tiempo” para poder responder).",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"しごと　は　どうですか。","es":"A: ¿Qué tal el trabajo?"},
        {"ja":"そうですね。いそがしいですが、おもしろいです。","es":"B: Bueno, Estoy atareado pero es muy interesante."}
      ]
    }
  ],
  [
    "Los patrones de esta unidad emplean が para señalar lo que existe, se comprende o se evalúa. Con un verbo transitivo, を suele marcar el objeto directo.",
    "S　が　あります / わかります",
    "S 　が　すきです / きらいです / じょうずです / へたです",
    "En una parte de los verbos y adjetivos, los objetos son expresados con la partícula が.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"わたしは　イタリアりょうり　が　すきです。","es":"Me gusta la comida italiana."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"にほんご　が　わかります。","es":"Entiendo el japonés.","parts":[["にほんご","Sustantivo"],["が","Partícula"],["わかります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"わたしは　くるまが　あります。","es":"tengo un auto."}
      ]
    },
    "どんな　S",
    "Además del modo de respuesta visto en la unidad 8, para oraciones interrogativas hechas con  どんな se puede responder también indicando concretamente el sustantivo en cuestión.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"どんな　スポーツ　が　すきですか。","es":"¿Qué deporte te gusta?"},
        {"ja":"サッカーが　すきです。","es":"Me gusta el fútbol."}
      ]
    },
    "よく/ だいたい / たくさん / すこし / あまり / ぜんぜん。",
    "Son adverbios que se colocan delante del verbo que se desea modificar.",
    [
      ["Oración","Grado","Cantidad"],
      ["Afirmativa","よくわかります。／ だいたいわかります。／ すこしわかります。","たくさんあります。／ すこしあります。"],
      ["Negativa","あまりわかりません。／ ぜんぜんわかりません。","あまりありません。／ ぜんぜんありません。"]
    ],
    "Recordad que no va partícula entre el verbo y el adv.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"えいご　が　よくわかります。","es":"Entiendo muy bien el inglés.","parts":[["えいご","Sustantivo"],["が","Partícula"],["よくわかります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"にほんご　が　すこしわかります。","es":"Entiendo un poco de japonés.","parts":[["にほんご","Sustantivo"],["が","Partícula"],["すこしわかります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"にほんご　が　あまりわかりません。","es":"No entiendo mucho el japonés.","parts":[["にほんご","Sustantivo"],["が","Partícula"],["あまりわかりません。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 4",
      rows: [
        {"ja":"おかねが　たくさん　あります。","es":"Tengo mucho dinero."}
      ]
    },
    {
      example: "Ejemplo 5",
      rows: [
        {"ja":"おかねが　ぜんぜん　ありません。","es":"No tengo nada de dinero."}
      ]
    },
    "• importante: すこし / あまり / ぜんぜん pueden modificar también a los adjetivos.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ここは　すこしさむいです。","es":"Hace un poco de frío aquí."}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"あの　えいがは　ぜんぜん　おもしろくないです。","es":"Aquella película no es nada interesante."}
      ]
    },
    "Oración 1 　から、Oración 2",
    "Lo que se indica antes de から、es causa de lo que se indica después.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"じかん　が　ありません　から、しんぶん　を　よみません。","es":"No leo el periódico porque no tengo tiempo.","parts":[["じかんが ありません","Causa"],["から、","Conector"],["しんぶんを よみません。","Resultado"]]}
      ]
    },
    "• También se puede expresar algo e indicar su causa después, adicionandose から. (es como dar vuelta la oración de arriba)",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"まいあさ　しんぶん　を　よみますか。","es":"¿Lee el periódico todas las mañanas?","parts":[["まいあさ"],["しんぶん","Objeto directo"],["を","Partícula"],["よみますか。","Verbo"]]},
        {"ja":"いいえ、よみません。じかん　が　ありませんから。","es":"No, no lo leo porque no tengo tiempo."}
      ]
    },
    "Uso de どうして。",
    "どうして es un término interrogativo para preguntar por la razón o el motivo. Se concluye la oración de respuesta con から. どうして se puede interpretar como ¿Por qué?",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"どうして 　あさしんぶんを　よみませんか。","es":"¿Por qué no lee el periódico por la mañana?"},
        {"ja":"じかん　が　ありませんから。","es":"Porque no tengo tiempo."}
      ]
    },
    "Cuando preguntan con どうして respondemos con から al final de la oración.",
    "Cuando se quiere preguntar el porqué de lo dicho por otra persona se puede decir どうしてですか。 En vez de repetir la expresión de este.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"A: きょうは　はやくかえります。","es":"A: Me voy a casa temprano hoy."},
        {"ja":"B: どうしてですか。","es":"B: ¿Por qué?"},
        {"ja":"A: こどもの　たんじょうびですから。","es":"A: Porque hoy es el cumpleaños de mi hijo."}
      ]
    }
  ],
  [
    "S　が　あります / います",
    "Los verbos あります / います indican la existencia o la presencia de objetos o personas. Transmiten información al oyente, describiendo exactamente la forma de ser del objeto o de la persona, y se usa agregandose が en el sustantivo que indica el objeto o la persona en cuestión.",
    "• あります: Es una forma verbal que se emplea cuando el sujeto es inanimado. (pueden ser objetos, plantas o lugares)",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"コンピューター　が　あります。","es":"Hay una computadora.","parts":[["コンピューター","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"さくら　が　あります。","es":"Hay flores de cerezo.","parts":[["さくら","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"こうえん　が　あります。","es":"Hay un parque.","parts":[["こうえん","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    "• Cuando el sujeto es animado, se emplea います. Es decir, para personas y animales.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"おとこのひと　が　います。","es":"Hay un hombre.","parts":[["おとこのひと","Sustantivo"],["が","Partícula"],["います。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"いぬ　が　います。","es":"Hay un perro.","parts":[["いぬ","Sustantivo"],["が","Partícula"],["います。","Verbo"]]}
      ]
    },
    "Lugar　に　 S　が　あります / います",
    "Aclaración: Se diferencia de Lugar　で　S　を　 V(transitivo), en esta forma usamos la partícula で antes del sustantivo y を antes del verbo transitivo.",
    "Con la forma Lugar　に　 S　が　あります / います es posible indicar que o quién está presente en el lugar indicado.",
    "• La partícula に indica el lugar donde se encuentra el objeto o la persona.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"わたしのへや　に　つくえ　が　あります。","es":"Hay un escritorio en mi cuarto.","parts":[["わたしのへや","Lugar"],["に","Partícula"],["つくえ","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"じむしょ　に　ゼロさん　が　います。","es":"El señor Zero está en mi oficina.","parts":[["じむしょ","Lugar"],["に","Partícula"],["ゼロさん","Sustantivo"],["が","Partícula"],["います。","Verbo"]]}
      ]
    },
    "なにが ありますか pregunta qué hay en un lugar. だれが いますか pregunta quién está allí.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"ちかに　なにが　ありますか。","es":"¿Qué hay en el subsuelo?"},
        {"ja":"レストラン　が　あります。","es":"Hay restaurantes.","parts":[["レストラン","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"うけつけに　だれが　いますか。","es":"¿Quién está en la recepción?"},
        {"ja":"エリザベスさん　が　います。","es":"Esta la señora Elizabeth.","parts":[["エリザベスさん","Sustantivo"],["が","Partícula"],["います。","Verbo"]]}
      ]
    },
    "Nota: No está restringido a los ejemplos arriba mencionados, tener cuidado ya que después del término interrogativo (だれ/なに) viene la partícula が. No se dice “x” なには, ni “x” だれは.",
    "S　は　Lugar　に　あります / います　 (localización con は)",
    "En esta estructura, は presenta al principio de la oración el objeto o la persona de la que se habla. に introduce el lugar.",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"とうきょうディスニーランドは　ちばけん　に　あります。","es":"Disneylandia de Tokio está en la prefectura de Chiba.","parts":[["とうきょうディスニーランドは"],["ちばけん","Lugar"],["に","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"レオナルドさんは　じむしょ　に　います。","es":"El señor Leonardo está en la oficina.","parts":[["レオナルドさんは"],["じむしょ","Lugar"],["に","Partícula"],["います。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"とうきょうディスニーランドは　どこ　に　ありますか。","es":"¿Dónde esta Disneylandia de Tokio?","parts":[["とうきょうディスニーランドは"],["どこ","Lugar"],["に","Partícula"],["ありますか。","Verbo"]]},
        {"ja":"ちばけん　に　あります。","es":"Está en la prefectura de Chiba.","parts":[["ちばけん","Lugar"],["に","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 4",
      rows: [
        {"ja":"レオナルドさんは　どこに　いますか。","es":"¿Dónde está el señor Leonardo?"},
        {"ja":"じむしょ　に　います。","es":"Está en la oficina.","parts":[["じむしょ","Lugar"],["に","Partícula"],["います。","Verbo"]]}
      ]
    },
    "Esta frase modelo se puede sustituir por S は lugar です del capítulo 3. En este caso tenga cuidado ya que la partícula に no viene después del interrogativo y del S que indica lugar que viene antes de です.",
    "S1(Objeto/persona/lugar)　の　 S2(Localización)",
    "Los indicadores de posición",
    "El S2 que indica la dirección o la localización, como por lo son: うえ、した、まえ、うしろ、みぎ、ひだり、なか、そと、となり、ちかく、あいだ、se expresa su posición con relación a S1.　Sirve para indicar un lugar específico, luego se sigue la forma de: lugar　に　 S　が　あります / います",
    {
      example: "Ejemplo 1",
      rows: [
        {"ja":"つくえ の うえ　に　しゃしん　が　あります","es":"Hay una foto arriba del escritorio.","parts":[["つくえ の"],["うえ","Lugar"],["に","Partícula"],["しゃしん","Sustantivo"],["が","Partícula"],["あります","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 2",
      rows: [
        {"ja":"ゆうびんきょく　は　ぎんこう の となり　に　あります。","es":"La oficina de correos está al lado del banco.","parts":[["ゆうびんきょく","Tema"],["は","Partícula"],["ぎんこう の"],["となり","Lugar"],["に","Partícula"],["あります。","Verbo"]]}
      ]
    },
    {
      example: "Ejemplo 3",
      rows: [
        {"ja":"ほんやは　はなや　と　スーパー　の　あいだ　に　あります。","es":"La librería queda entre la florería y el supermercado.","parts":[["ほんやは はなや"],["と","Partícula"],["スーパー の"],["あいだ","Lugar"],["に","Partícula"],["あります。","Verbo"]]}
      ]
    },
    "• Agregando la partícula で, esos sustantivos al igual que los otros, que representan la localización pueden también indicar el lugar en que ocurre una acción.",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"えき　の　ちかく　で　ともだち　に　あいました。","es":"Me encontré a un amigo cerca de la estación.","parts":[["えき の ちかく"],["で","Partícula"],["ともだち","Lugar"],["に","Partícula"],["あいました。","Verbo"]]}
      ]
    },
    "S1　や　S2 (など)",
    "Se puede interpretar como etc, y es opcional.",
    "と enumera elementos de forma exhaustiva. や presenta dos o más ejemplos de una lista abierta. Se puede agregar など al final con el sentido de «entre otros».",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"はこのなか　に　てがみ　や　しゃしん　(など)　が　あります。","es":"Hay cartas, fotos y otras cosas dentro de la caja.","parts":[["はこのなか","Lugar"],["に","Partícula"],["てがみ や しゃしん"],["(など)","Sustantivo"],["が","Partícula"],["あります。","Verbo"]]}
      ]
    },
    "FRX ストアですか。",
    "Un diálogo puede comenzar de la siguiente manera:",
    {
      example: "Ejemplo",
      rows: [
        {"ja":"A: すみません。FRX ストアは どこですか。","es":"A: Disculpe, ¿dónde está la tienda FRX?"},
        {"ja":"B: FRX ストアですか。あの ビルの なかです。","es":"B: ¿La tienda FRX? En aquel edificio."}
      ]
    },
    "Como en este diálogo, en una conversación real, en la mayoría de las veces no se responde inmediatamente sino que se confirma el punto de la pregunta hecha por la otra parte antes de contestar."
  ]
];
