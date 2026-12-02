// Guide 2: Lengua Castellana – 1.º ESO — Քննության խորացված նախապատրաստություն
// Complete Deep Dive theory (Sections 1–11), 20 Morphological Analysis Practice Words,
// 30-Question Practical Exam #2, 20-Item Pre-Exam Summary, and Armenian -> Spanish Trainer Deck.

export const ADV_INTRO = {
  titleEs: 'Lengua Castellana – 1.º ESO · Preparación Profundizada',
  titleHy: 'Քննության խորացված նախապատրաստություն',
  paragraphs: [
    {
      es: 'En esta ocasión estudiaremos los temas con mayor detalle, prestando atención no solo a las definiciones, sino también a cómo reconocerlos, diferenciarlos y analizarlos correctamente durante el examen.',
      hy: 'Այս անգամ ավելի մանրամասն կուսումնասիրենք թեմաները՝ ուշադրություն դարձնելով ոչ միայն սահմանումներին, այլև նրան, թե ինչպես ճանաչել, տարբերակել և ճիշտ վերլուծել դրանք քննության ժամանակ։'
    }
  ]
};

export const ADV_SECTIONS = [
  // =========================================================
  // 1. Morfología y formación de palabras
  // =========================================================
  {
    id: 'a-1',
    num: '1',
    titleEs: 'Morfología y formación de palabras',
    titleHy: 'Ձևաբանություն և բառակազմություն',
    blocks: [
      { type: 'subheading', titleEs: '¿Qué es la morfología?', titleHy: 'Ի՞նչ է ձևաբանությունը։' },
      {
        type: 'bi',
        es: 'La morfología es la parte de la gramática que estudia la estructura interna de las palabras, sus componentes y sus variaciones.',
        hy: 'Ձևաբանությունը քերականության այն բաժինն է, որն ուսումնասիրում է բառերի ներքին կառուցվածքը, բաղադրիչները և փոփոխությունները։'
      },
      {
        type: 'note',
        es: 'Por ejemplo, palabras como niñas, panaderos, insoportable o enrojecer pueden dividirse en distintos componentes.',
        hy: 'Օրինակ՝ niñas, panaderos, insoportable, enrojecer բառերը կարելի է բաժանել տարբեր բաղադրիչների։'
      },
      { type: 'subheading', titleEs: 'Tipos de morfemas', titleHy: 'Ձևույթների տեսակները' },
      {
        type: 'table',
        headers: ['Abreviatura', 'Español', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['LEX', 'Lexema', 'Արմատ'],
          ['MDP', 'Morfema derivativo prefijo', 'Բառակազմական նախածանց'],
          ['MDS', 'Morfema derivativo sufijo', 'Բառակազմական վերջածանց'],
          ['MF', 'Morfema flexivo', 'Քերականական ձևույթ'],
          ['MFG', 'Morfema flexivo de género', 'Սեռի քերականական ձևույթ'],
          ['MFN', 'Morfema flexivo de número', 'Թվի քերականական ձևույթ']
        ]
      },
      {
        type: 'note',
        es: 'En el cuaderno se utilizan especialmente las abreviaturas LEX, MDP, MDS y MF. Aquí usamos también MFG y MFN para distinguir género y número.',
        hy: 'Տետրում օգտագործվում են հատկապես LEX, MDP, MDS և MF հապավումները։ Սեռի և թվի ձևույթները տարբերակելու համար այստեղ նաև օգտագործում ենք MFG և MFN։'
      },

      // 1.1 Lexema
      { type: 'subheading', titleEs: '1.1. Lexema (LEX)', titleHy: '1.1. Արմատ' },
      {
        type: 'bi',
        es: 'Es la parte de la palabra que contiene el significado léxico fundamental y que suele repetirse en las palabras de una misma familia.',
        hy: 'Արմատը բառի հիմնական իմաստը պարունակող մասն է, որը սովորաբար կրկնվում է նույն բառաընտանիքի բառերում։'
      },
      {
        type: 'table',
        headers: ['Palabra', 'Lexema', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Pan', 'pan', 'Հաց'],
          ['Panadero', 'pan', 'Հացթուխ'],
          ['Panadería', 'pan', 'Հացատուն'],
          ['Panecillo', 'pan', 'Փոքր հաց'],
          ['Flor', 'flor', 'Ծաղիկ'],
          ['Florista', 'flor', 'Ծաղկավաճառ'],
          ['Florero', 'flor', 'Ծաղկաման'],
          ['Floristería', 'flor', 'Ծաղկի խանութ'],
          ['Zapato', 'zapat', 'Կոշիկ'],
          ['Zapatero', 'zapat', 'Կոշկակար'],
          ['Zapatería', 'zapat', 'Կոշիկի խանութ']
        ]
      },
      {
        type: 'qa',
        label: 'Pregunta de examen',
        questionEs: '¿Cuál es el lexema común de las palabras «panadero», «panadería» y «panecillo»?',
        questionHy: 'Ո՞րն է այս բառերի ընդհանուր արմատը։',
        answerEs: 'El lexema común es «pan», porque todas las palabras pertenecen a la misma familia léxica.',
        answerHy: 'Ընդհանուր արմատը «pan»-ն է, քանի որ բոլոր բառերը պատկանում են նույն բառաընտանիքին։'
      },

      // 1.2 MDP
      { type: 'subheading', titleEs: '1.2. MDP – Morfema derivativo prefijo', titleHy: '1.2. Բառակազմական նախածանց' },
      {
        type: 'bi',
        es: 'El prefijo es un morfema que se añade delante de una base léxica para modificar su significado.',
        hy: 'Նախածանցը բառի հիմքից առաջ ավելացվող ձևույթ է, որը փոփոխում է բառի իմաստը։'
      },
      {
        type: 'table',
        headers: ['Prefijo', 'Significado', 'Ejemplo', 'Հայերեն'],
        hyCols: [3],
        rows: [
          ['a-', 'Negación', 'Anormal', 'Անբնական'],
          ['des-', 'Negación u oposición', 'Desleal', 'Անհավատարիմ'],
          ['in-', 'Negación', 'Injusto', 'Անարդար'],
          ['im-', 'Negación', 'Imposible', 'Անհնար'],
          ['i-', 'Negación', 'Ilegal', 'Անօրինական'],
          ['re-', 'Repetición', 'Reescribir', 'Նորից գրել'],
          ['pre-', 'Anterioridad', 'Prehistoria', 'Նախապատմություն'],
          ['sub-', 'Inferioridad', 'Submarino', 'Ստորջրյա'],
          ['super-', 'Superioridad', 'Superdotado', 'Գերօժտված'],
          ['semi-', 'Mitad', 'Semicírculo', 'Կիսաշրջան'],
          ['anti-', 'Oposición', 'Antinatural', 'Բնությանը հակառակ'],
          ['inter-', 'Entre', 'Internacional', 'Միջազգային'],
          ['multi-', 'Muchos', 'Multicolor', 'Բազմագույն'],
          ['extra-', 'Fuera de', 'Extraterrestre', 'Այլմոլորակային']
        ]
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'a', tag: 'MDP' }, { text: 'normal', tag: 'LEX' }], resultEs: 'ANORMAL — Palabra derivada', resultHy: 'Անբնական — Ածանցավոր բառ' },
          { parts: [{ text: 'des', tag: 'MDP' }, { text: 'leal', tag: 'LEX' }], resultEs: 'DESLEAL — Palabra derivada', resultHy: 'Անհավատարիմ — Ածանցավոր բառ' }
        ]
      },
      {
        type: 'qa',
        label: 'Pregunta de examen',
        questionEs: '¿Qué indica el prefijo «semi-» en la palabra «semicírculo»?',
        questionHy: 'Ի՞նչ է ցույց տալիս «semi-» նախածանցը «semicírculo» բառում։',
        answerEs: 'Indica la mitad de algo. Un semicírculo es la mitad de un círculo.',
        answerHy: '«Semi-» նախածանցը ցույց է տալիս որևէ բանի կեսը։ Semicírculo նշանակում է կիսաշրջան։'
      },

      // 1.3 MDS
      { type: 'subheading', titleEs: '1.3. MDS – Morfema derivativo sufijo', titleHy: '1.3. Բառակազմական վերջածանց' },
      {
        type: 'bi',
        es: 'El sufijo es un morfema derivativo que se añade detrás de la base léxica y puede modificar su significado o su categoría gramatical.',
        hy: 'Վերջածանցը բառակազմական ձևույթ է, որը դրվում է բառի հիմքից հետո և կարող է փոխել բառի իմաստը կամ խոսքի մասը։'
      },
      {
        type: 'table',
        headers: ['Sufijo', 'Palabra', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['-ista', 'Deportista', 'Մարզիկ'],
          ['-ero', 'Zapatero', 'Կոշկակար'],
          ['-ería', 'Librería', 'Գրախանութ'],
          ['-dad', 'Igualdad', 'Հավասարություն'],
          ['-eza', 'Belleza', 'Գեղեցկություն'],
          ['-ción', 'Formación', 'Ձևավորում'],
          ['-mente', 'Lentamente', 'Դանդաղորեն'],
          ['-able', 'Honorable', 'Պատվարժան'],
          ['-ible', 'Comprensible', 'Հասկանալի'],
          ['-oso', 'Peligroso', 'Վտանգավոր'],
          ['-ito', 'Gatito', 'Կատվիկ'],
          ['-azo', 'Golpazo', 'Ուժեղ հարված'],
          ['-ísimo', 'Altísimo', 'Շատ բարձր'],
          ['-dor', 'Jugador', 'Խաղացող']
        ]
      },
      { type: 'subheading', titleEs: '¿Puede un sufijo cambiar la categoría gramatical?', titleHy: 'Կարո՞ղ է վերջածանցը փոխել խոսքի մասը։' },
      {
        type: 'table',
        headers: ['Palabra original', 'Palabra derivada', 'Cambio'],
        rows: [
          [{ es: 'Bello', hy: 'Գեղեցիկ' }, { es: 'Belleza', hy: 'Գեղեցկություն' }, 'Adjetivo → Sustantivo'],
          [{ es: 'Feliz', hy: 'Երջանիկ' }, { es: 'Felizmente', hy: 'Երջանիկ կերպով' }, 'Adjetivo → Adverbio'],
          [{ es: 'Jugar', hy: 'Խաղալ' }, { es: 'Jugador', hy: 'Խաղացող' }, 'Verbo → Sustantivo'],
          [{ es: 'Peligro', hy: 'Վտանգ' }, { es: 'Peligroso', hy: 'Վտանգավոր' }, 'Sustantivo → Adjetivo'],
          [{ es: 'Igual', hy: 'Հավասար' }, { es: 'Igualdad', hy: 'Հավասարություն' }, 'Adjetivo → Sustantivo'],
          [{ es: 'Honor', hy: 'Պատիվ' }, { es: 'Honorable', hy: 'Պատվարժան' }, 'Sustantivo → Adjetivo'],
          [{ es: 'Triste', hy: 'Տխուր' }, { es: 'Tristeza', hy: 'Տխրություն' }, 'Adjetivo → Sustantivo']
        ]
      },
      {
        type: 'bi',
        es: 'Ejemplo: Difícil → difícilmente. Difícil es un adjetivo, pero difícilmente es un adverbio.',
        hy: 'Օրինակ՝ Difícil → difícilmente։ Difícil-ը ածական է, իսկ difícilmente-ն՝ մակբայ։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'difícil', tag: 'LEX' }, { text: 'mente', tag: 'MDS' }], resultEs: 'DIFÍCILMENTE — Derivada, adverbio', resultHy: 'Դժվարությամբ — Ածանցավոր, մակբայ' }
        ]
      },

      // 1.4 Morfemas flexivos
      { type: 'subheading', titleEs: '1.4. Morfemas flexivos', titleHy: '1.4. Քերականական ձևույթներ' },
      {
        type: 'bi',
        es: 'Los morfemas flexivos no crean nuevas palabras léxicas, sino que expresan características gramaticales.',
        hy: 'Քերականական ձևույթները չեն ստեղծում նոր բառային միավորներ, այլ ցույց են տալիս բառի քերականական հատկանիշները։'
      },
      { type: 'subheading', titleEs: 'Flexión de género', titleHy: 'Սեռի փոփոխություն' },
      {
        type: 'table',
        headers: ['Masculino', 'Femenino'],
        rows: [
          [{ es: 'Niño', hy: 'Տղա' }, { es: 'Niña', hy: 'Աղջիկ' }],
          [{ es: 'Gato', hy: 'Կատու (ար.)' }, { es: 'Gata', hy: 'Կատու (իգ.)' }],
          [{ es: 'Amigo', hy: 'Ընկեր' }, { es: 'Amiga', hy: 'Ընկերուհի' }],
          [{ es: 'Alto', hy: 'Բարձր (ար.)' }, { es: 'Alta', hy: 'Բարձր (իգ.)' }],
          [{ es: 'Bonito', hy: 'Գեղեցիկ (ար.)' }, { es: 'Bonita', hy: 'Գեղեցիկ (իգ.)' }],
          [{ es: 'Hermano', hy: 'Եղբայր' }, { es: 'Hermana', hy: 'Քույր' }]
        ]
      },
      { type: 'subheading', titleEs: 'Flexión de número', titleHy: 'Թվի փոփոխություն' },
      {
        type: 'table',
        headers: ['Singular', 'Plural'],
        rows: [
          [{ es: 'Flor', hy: 'Ծաղիկ' }, { es: 'Flores', hy: 'Ծաղիկներ' }],
          [{ es: 'Papel', hy: 'Թուղթ' }, { es: 'Papeles', hy: 'Թղթեր' }],
          [{ es: 'Niño', hy: 'Երեխա' }, { es: 'Niños', hy: 'Երեխաներ' }],
          [{ es: 'Gato', hy: 'Կատու' }, { es: 'Gatos', hy: 'Կատուներ' }],
          [{ es: 'Animal', hy: 'Կենդանի' }, { es: 'Animales', hy: 'Կենդանիներ' }],
          [{ es: 'Profesor', hy: 'Ուսուցիչ' }, { es: 'Profesores', hy: 'Ուսուցիչներ' }]
        ]
      },
      {
        type: 'morphemes',
        titleEs: 'Análisis completo',
        titleHy: 'Ամբողջական վերլուծություն',
        items: [
          { parts: [{ text: 'gat', tag: 'LEX' }, { text: 'a', tag: 'MFG' }, { text: 's', tag: 'MFN' }], resultEs: 'GATAS — Palabra simple', resultHy: 'Կատուներ (իգ.) — Պարզ բառ' },
          { parts: [{ text: 'bonit', tag: 'LEX' }, { text: 'o', tag: 'MFG' }, { text: 's', tag: 'MFN' }], resultEs: 'BONITOS — Palabra simple', resultHy: 'Գեղեցիկներ — Պարզ բառ' },
          { parts: [{ text: 'flor', tag: 'LEX' }, { text: 'es', tag: 'MFN' }], resultEs: 'FLORES — Palabra simple', resultHy: 'Ծաղիկներ — Պարզ բառ' },
          { parts: [{ text: 'herman', tag: 'LEX' }, { text: 'a', tag: 'MFG' }, { text: 's', tag: 'MFN' }], resultEs: 'HERMANAS — Palabra simple', resultHy: 'Քույրեր — Պարզ բառ' }
        ]
      },
      {
        type: 'note',
        titleEs: 'Importante recordar',
        titleHy: 'Կարևոր է հիշել',
        es: 'No todas las terminaciones -a y -o son morfemas de género. Por ejemplo, «mano» es femenino y «problema» es masculino.',
        hy: 'Ոչ բոլոր -a և -o վերջավորություններն են սեռի ձևույթներ։ Օրինակ՝ mano բառը իգական սեռի է, իսկ problema բառը՝ արական։ Հետևաբար միայն բառի վերջին տառով չի կարելի որոշել նրա սեռը։'
      },
      { type: 'subheading', titleEs: 'Diferencia entre MDS y MF', titleHy: 'MDS-ի և MF-ի տարբերությունը' },
      {
        type: 'table',
        headers: ['Palabra', 'Morfema', 'Tipo'],
        rows: [
          [{ es: 'Florista', hy: 'Ծաղկավաճառ' }, '-ista', 'MDS'],
          [{ es: 'Flores', hy: 'Ծաղիկներ' }, '-es', 'MFN'],
          [{ es: 'Niñas', hy: 'Աղջիկներ' }, '-a', 'MFG'],
          [{ es: 'Niñas', hy: 'Աղջիկներ' }, '-s', 'MFN'],
          [{ es: 'Felizmente', hy: 'Երջանիկ կերպով' }, '-mente', 'MDS'],
          [{ es: 'Igualdad', hy: 'Հավասարություն' }, '-dad', 'MDS'],
          [{ es: 'Gatos', hy: 'Կատուներ' }, '-s', 'MFN']
        ]
      },
      {
        type: 'note',
        es: 'Si el afijo crea una palabra nueva, es MDS. Si solo cambia el género o el número, es MF.',
        hy: 'Եթե ածանցը ստեղծում է նոր բառ՝ MDS։ Եթե ձևույթը միայն փոխում է թիվը կամ սեռը՝ MF։'
      }
    ]
  },

  // =========================================================
  // 2. Palabras simples, derivadas, compuestas y parasintéticas
  // =========================================================
  {
    id: 'a-2',
    num: '2',
    titleEs: 'Palabras simples, derivadas, compuestas y parasintéticas',
    titleHy: 'Պարզ, ածանցավոր, բարդ և պարասինթետիկ բառեր',
    blocks: [
      { type: 'subheading', titleEs: '2.1. Palabras simples — Fórmula: LEX + (MF)', titleHy: '2.1. Պարզ բառեր' },
      {
        type: 'bi',
        es: 'Una palabra simple está formada por un solo lexema y puede llevar morfemas flexivos, pero no contiene morfemas derivativos.',
        hy: 'Պարզ բառը կազմված է մեկ արմատից և կարող է ունենալ քերականական ձևույթներ, սակայն չի պարունակում բառակազմական ածանցներ։'
      },
      {
        type: 'table',
        headers: ['Palabra', 'División', 'Análisis'],
        rows: [
          [{ es: 'Mar', hy: 'Ծով' }, 'mar', 'LEX'],
          [{ es: 'Sol', hy: 'Արև' }, 'sol', 'LEX'],
          [{ es: 'Mesas', hy: 'Սեղաններ' }, 'mesa + s', 'Base + MFN'],
          [{ es: 'Perros', hy: 'Շներ' }, 'perr + o + s', 'LEX + MFG + MFN'],
          [{ es: 'Gatas', hy: 'Կատուներ (իգ.)' }, 'gat + a + s', 'LEX + MFG + MFN'],
          [{ es: 'Flores', hy: 'Ծաղիկներ' }, 'flor + es', 'LEX + MFN'],
          [{ es: 'Altos', hy: 'Բարձրեր (ար.)' }, 'alt + o + s', 'LEX + MFG + MFN'],
          [{ es: 'Hermanos', hy: 'Եղբայրներ' }, 'herman + o + s', 'LEX + MFG + MFN'],
          [{ es: 'Árboles', hy: 'Ծառեր' }, 'árbol + es', 'LEX + MFN']
        ]
      },
      {
        type: 'qa',
        label: 'Pregunta',
        questionEs: '¿Por qué «flores» es una palabra simple?',
        questionHy: 'Ինչո՞ւ է «flores»-ը պարզ բառ։',
        answerEs: 'Porque contiene un solo lexema y un morfema flexivo de número.',
        answerHy: 'Քանի որ պարունակում է միայն մեկ արմատ և թվի քերականական ձևույթ։'
      },

      // 2.2 Derivadas
      { type: 'subheading', titleEs: '2.2. Palabras derivadas', titleHy: '2.2. Ածանցավոր բառեր' },
      {
        type: 'bi',
        es: 'Una palabra derivada se forma añadiendo uno o varios prefijos o sufijos a una base léxica.',
        hy: 'Ածանցավոր բառը կազմվում է բառի հիմքին մեկ կամ մի քանի նախածանց կամ վերջածանց ավելացնելով։'
      },
      {
        type: 'table',
        headers: ['Estructura', 'Ejemplo'],
        rows: [
          ['MDP + LEX', { es: 'Desleal', hy: 'Անհավատարիմ' }],
          ['LEX + MDS', { es: 'Florista', hy: 'Ծաղկավաճառ' }],
          ['MDP + LEX + MDS', { es: 'Insoportable', hy: 'Անտանելի' }],
          ['LEX + MDS + MF', { es: 'Relojeros', hy: 'Ժամագործներ' }]
        ]
      },
      {
        type: 'morphemes',
        titleEs: 'Ejemplos de análisis',
        titleHy: 'Վերլուծության օրինակներ',
        items: [
          { parts: [{ text: 'des', tag: 'MDP' }, { text: 'igual', tag: 'LEX' }, { text: 'dad', tag: 'MDS' }], resultEs: 'DESIGUALDAD — Derivada', resultHy: 'Անհավասարություն' },
          { parts: [{ text: 'in', tag: 'MDP' }, { text: 'soport', tag: 'LEX' }, { text: 'able', tag: 'MDS' }], resultEs: 'INSOPORTABLE — Derivada', resultHy: 'Անտանելի' },
          { parts: [{ text: 'honor', tag: 'LEX' }, { text: 'able', tag: 'MDS' }], resultEs: 'HONORABLE — Derivada', resultHy: 'Պատվարժան' },
          { parts: [{ text: 'flor', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }], resultEs: 'FLORISTA — Derivada', resultHy: 'Ծաղկավաճառ' },
          { parts: [{ text: 'i', tag: 'MDP' }, { text: 'legal', tag: 'LEX' }], resultEs: 'ILEGAL — Derivada', resultHy: 'Անօրինական' },
          { parts: [{ text: 'reloj', tag: 'LEX' }, { text: 'er', tag: 'MDS' }, { text: 'o', tag: 'MFG' }, { text: 's', tag: 'MFN' }], resultEs: 'RELOJEROS — Derivada', resultHy: 'Ժամագործներ' }
        ]
      },

      // 2.3 Compuestas
      { type: 'subheading', titleEs: '2.3. Palabras compuestas — Fórmula: LEX + LEX', titleHy: '2.3. Բարդ բառեր' },
      {
        type: 'bi',
        es: 'Son palabras que se forman mediante la unión de dos o más bases léxicas.',
        hy: 'Բարդ բառերը կազմվում են երկու կամ ավելի բառային հիմքերի միացումով։'
      },
      {
        type: 'table',
        headers: ['Palabra compuesta', 'Formación', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Abrebotellas', 'abre + botellas', 'Շշերի բացիչ'],
          ['Abrelatas', 'abre + latas', 'Պահածոյի բացիչ'],
          ['Sacapuntas', 'saca + puntas', 'Մատիտ սրիչ'],
          ['Sacacorchos', 'saca + corchos', 'Խցանահան'],
          ['Rompecabezas', 'rompe + cabezas', 'Գլուխկոտրուկ'],
          ['Paracaídas', 'para + caídas', 'Պարաշյուտ'],
          ['Paraguas', 'para + aguas', 'Անձրևանոց'],
          ['Girasol', 'gira + sol', 'Արևածաղիկ'],
          ['Guardameta', 'guarda + meta', 'Դարպասապահ'],
          ['Baloncesto', 'balón + cesto', 'Բասկետբոլ'],
          ['Boquiabierto', 'boqui + abierto', 'Բերանը բաց, ապշած'],
          ['Pelirrojo', 'peli + rojo', 'Կարմրահեր'],
          ['Malhumor', 'mal + humor', 'Վատ տրամադրություն'],
          ['Buenaventura', 'buena + ventura', 'Բախտավորություն'],
          ['Medianoche', 'media + noche', 'Կեսգիշեր'],
          ['Mediodía', 'medio + día', 'Կեսօր'],
          ['Cumpleaños', 'cumple + años', 'Ծննդյան օր']
        ]
      },
      { type: 'subheading', titleEs: 'Tipos de composición', titleHy: 'Բարդացման տեսակները' },
      {
        type: 'table',
        headers: ['Estructura', 'Ejemplo'],
        rows: [
          ['Verbo + sustantivo', { es: 'Sacapuntas', hy: 'Մատիտ սրիչ' }],
          ['Verbo + sustantivo', { es: 'Lavaplatos', hy: 'Սպասք լվացող սարք' }],
          ['Sustantivo + sustantivo', { es: 'Baloncesto', hy: 'Բասկետբոլ' }],
          ['Sustantivo + adjetivo', { es: 'Pelirrojo', hy: 'Կարմրահեր' }],
          ['Adjetivo + sustantivo', { es: 'Medianoche', hy: 'Կեսգիշեր' }],
          ['Adverbio + verbo', { es: 'Malvivir', hy: 'Վատ ապրել' }]
        ]
      },
      {
        type: 'qa',
        label: 'Pregunta de examen',
        questionEs: '¿Por qué «boquiabierto» es una palabra compuesta?',
        questionHy: 'Ինչո՞ւ է boquiabierto բառը բարդ բառ։',
        answerEs: 'Porque está formada por dos bases léxicas: boca y abierto. La primera aparece en la forma «boqui-».',
        answerHy: 'Քանի որ կազմված է երկու բառային հիմքից՝ boca և abierto։'
      },

      // 2.4 Parasintéticas
      { type: 'subheading', titleEs: '2.4. Palabras parasintéticas', titleHy: '2.4. Պարասինթետիկ կազմությամբ բառեր' },
      {
        type: 'bi',
        es: 'La parasíntesis es un procedimiento de formación de palabras en el que se combinan simultáneamente determinados elementos de derivación o, según la clasificación escolar tradicional, composición y derivación.',
        hy: 'Պարասինթեզը բառակազմական եղանակ է, որի դեպքում բառի կազմությանը միաժամանակ մասնակցում են որոշակի ածանցներ կամ բարդացման և ածանցման տարրեր։'
      },
      { type: 'subheading', titleEs: 'Primer tipo: MDP + LEX + MDS', titleHy: 'Առաջին տեսակ՝ MDP + LEX + MDS' },
      {
        type: 'table',
        headers: ['Palabra', 'MDP', 'LEX', 'MDS', 'Հայերեն'],
        hyCols: [4],
        rows: [
          ['Atornillar', 'a-', 'tornill', '-ar', 'Պտուտակել'],
          ['Enrojecer', 'en-', 'roj', '-ecer', 'Կարմրել'],
          ['Entristecer', 'en-', 'trist', '-ecer', 'Տխրեցնել'],
          ['Enloquecer', 'en-', 'loqu', '-ecer', 'Խելագարվել'],
          ['Envejecer', 'en-', 'vej', '-ecer', 'Ծերանալ'],
          ['Empobrecer', 'em-', 'pobr', '-ecer', 'Աղքատանալ'],
          ['Engordar', 'en-', 'gord', '-ar', 'Գիրանալ'],
          ['Enmudecer', 'en-', 'mud', '-ecer', 'Համրանալ'],
          ['Aterrizar', 'a-', 'terr', '-izar', 'Վայրէջք կատարել'],
          ['Acobardar', 'a-', 'cobard', '-ar', 'Վախեցնել'],
          ['Ennegrecer', 'en-', 'negr', '-ecer', 'Սևացնել'],
          ['Empequeñecer', 'em-', 'pequeñ', '-ecer', 'Փոքրացնել']
        ]
      },
      {
        type: 'note',
        es: 'Aquí las terminaciones verbales se presentan según el análisis escolar simplificado del cuaderno.',
        hy: 'Այստեղ բայական վերջավորությունները ներկայացված են տետրում օգտագործվող դպրոցական պարզեցված վերլուծության համաձայն։'
      },
      {
        type: 'compareCards',
        titleEs: '¿Cómo distinguir una palabra derivada de una parasintética?',
        titleHy: 'Ինչպե՞ս տարբերել ածանցավոր և պարասինթետիկ բառերը։',
        items: [
          {
            title: 'Ejemplo 1. Insoportable',
            formula: 'In + soport + able',
            detailEs: 'Existe la palabra «soportable». Podemos formar la palabra insoportable añadiendo el prefijo in- a soportable.',
            detailHy: '«Soportable» բառը գոյություն ունի ինքնուրույն։ Հետևաբար նախածանցը և վերջածանցը պարտադիր չէ, որ միաժամանակ ավելացվեն։',
            result: 'Resultado: DERIVADA'
          },
          {
            title: 'Ejemplo 2. Entristecer',
            formula: 'En + trist + ecer',
            detailEs: 'Se forma a partir del adjetivo triste mediante la combinación de en- y -ecer.',
            detailHy: 'Կազմվում է triste ածականից՝ նախածանցի և վերջածանցի համատեղ ավելացմամբ։',
            result: 'Resultado: PARASINTÉTICA'
          },
          {
            title: 'Ejemplo 3. Desigualdad',
            formula: 'Des + igual + dad',
            detailEs: 'Existen las palabras desigual e igualdad.',
            detailHy: 'Գոյություն ունեն միջանկյալ բառեր՝ desigual և igualdad։',
            result: 'Resultado: DERIVADA'
          },
          {
            title: 'Ejemplo 4. Atornillar',
            formula: 'A + tornill + ar',
            detailEs: 'Se forma a partir del sustantivo tornillo mediante un proceso de parasíntesis verbal.',
            detailHy: 'Կազմվում է tornillo՝ պտուտակ գոյականից։',
            result: 'Resultado: PARASINTÉTICA'
          }
        ]
      },
      { type: 'subheading', titleEs: 'Segundo tipo: LEX + LEX + MDS', titleHy: 'Երկրորդ տեսակ՝ LEX + LEX + MDS' },
      {
        type: 'table',
        headers: ['Palabra', 'División', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Paracaidista', 'para + caid + ista', 'Պարաշյուտիստ'],
          ['Centrocampista', 'centro + camp + ista', 'Կիսապաշտպան'],
          ['Quinceañero', 'quince + añ + ero', 'Տասնհինգամյա պատանի'],
          ['Veinteañero', 'veinte + añ + ero', 'Քսանն անց երիտասարդ'],
          ['Sietemesino', 'siete + mes + ino', 'Յոթ ամսական ծնված']
        ]
      },
      {
        type: 'note',
        es: 'Para el examen sigue el esquema del cuaderno del profesor. Por ejemplo, «paracaidista» aparece como parasintética, aunque en un análisis lingüístico estricto puede considerarse derivada de «paracaídas».',
        hy: 'Քննության համար հետևիր ուսուցչի տետրում նշված սխեմային։ Օրինակ՝ paracaidista-ն այնտեղ ներկայացված է որպես parasintética։ Ավելի խիստ լեզվաբանական վերլուծության դեպքում այն կարելի է դիտարկել որպես paracaídas բարդ բառից ածանցված բառ։'
      }
    ]
  },

  // Section 3 (20 practice words) is rendered via dedicated interactive component in app.js (TWENTY_WORDS below),
  // plus also accessible directly inside Deep Dive!

  // =========================================================
  // 4. Análisis morfológico del verbo
  // =========================================================
  {
    id: 'a-4',
    num: '4',
    titleEs: 'Análisis morfológico del verbo',
    titleHy: 'Բայի ձևաբանական վերլուծություն',
    blocks: [
      { type: 'note', es: 'Al analizar un verbo en el examen se deben determinar ocho características principales.', hy: 'Քննության ժամանակ բայը վերլուծելիս պետք է որոշել ութ հիմնական հատկանիշ։' },
      {
        type: 'table',
        headers: ['Característica', 'Հայերեն'],
        hyCols: [1],
        rows: [
          ['Infinitivo', 'Բայի անորոշ ձև'],
          ['Conjugación', 'Խոնարհում'],
          ['Persona', 'Դեմք'],
          ['Número', 'Թիվ'],
          ['Tiempo verbal', 'Ժամանակ'],
          ['Modo', 'Եղանակ'],
          ['Voz', 'Սեռ'],
          ['Aspecto', 'Ասպեկտ']
        ]
      },
      { type: 'subheading', titleEs: '4.1. Persona y número', titleHy: '4.1. Դեմք և թիվ' },
      {
        type: 'table',
        headers: ['Persona', 'Singular', 'Plural'],
        rows: [
          [{ es: 'Primera persona', hy: 'Առաջին դեմք' }, { es: 'Yo', hy: 'Ես' }, { es: 'Nosotros', hy: 'Մենք' }],
          [{ es: 'Segunda persona', hy: 'Երկրորդ դեմք' }, { es: 'Tú', hy: 'Դու' }, { es: 'Vosotros', hy: 'Դուք' }],
          [{ es: 'Tercera persona', hy: 'Երրորդ դեմք' }, { es: 'Él, ella, usted', hy: 'Նա, Դուք (քաղ.)' }, { es: 'Ellos, ellas, ustedes', hy: 'Նրանք, Դուք (հոգ.)' }]
        ]
      },
      { type: 'subheading', titleEs: 'Ejemplo con el verbo cantar', titleHy: 'Օրինակ՝ cantar բայով' },
      {
        type: 'table',
        headers: ['Forma verbal', 'Persona', 'Número'],
        rows: [
          [{ es: 'Canto', hy: 'Երգում եմ' }, 'Primera', 'Singular'],
          [{ es: 'Cantas', hy: 'Երգում ես' }, 'Segunda', 'Singular'],
          [{ es: 'Canta', hy: 'Երգում է' }, 'Tercera', 'Singular'],
          [{ es: 'Cantamos', hy: 'Երգում ենք' }, 'Primera', 'Plural'],
          [{ es: 'Cantáis', hy: 'Երգում եք' }, 'Segunda', 'Plural'],
          [{ es: 'Cantan', hy: 'Երգում են' }, 'Tercera', 'Plural']
        ]
      },
      { type: 'subheading', titleEs: '4.2. Tiempos simples y compuestos', titleHy: '4.2. Պարզ և բաղադրյալ ժամանակներ' },
      {
        type: 'bi',
        es: 'Los tiempos simples se forman con una sola forma verbal conjugada. Los tiempos compuestos se forman con el verbo auxiliar haber y un participio.',
        hy: 'Պարզ ժամանակները կազմվում են մեկ խոնարհված բայով, իսկ բաղադրյալ ժամանակները՝ haber օժանդակ բայով և անցյալ դերբայով։'
      },
      {
        type: 'table',
        headers: ['Tiempo simple', 'Tiempo compuesto'],
        rows: [
          ['Canto', 'He cantado'],
          ['Cantaba', 'Había cantado'],
          ['Canté', 'Hube cantado'],
          ['Cantaré', 'Habré cantado'],
          ['Cantaría', 'Habría cantado']
        ]
      },
      { type: 'subheading', titleEs: 'Formas no personales del verbo', titleHy: 'Բայի անդեմ ձևերը' },
      { type: 'note', es: 'Las formas no personales del verbo no expresan persona gramatical. También existen formas compuestas: haber comido, habiendo comido.', hy: 'Բայի անդեմ ձևերը չեն ցույց տալիս քերականական դեմք։ Կան նաև բաղադրյալ անդեմ ձևեր՝ haber comido, habiendo comido։' },
      {
        type: 'table',
        headers: ['Infinitivo', 'Gerundio', 'Participio'],
        rows: [
          [{ es: 'Hablar', hy: 'Խոսել' }, 'Hablando', 'Hablado'],
          [{ es: 'Comer', hy: 'Ուտել' }, 'Comiendo', 'Comido'],
          [{ es: 'Vivir', hy: 'Ապրել' }, 'Viviendo', 'Vivido'],
          [{ es: 'Escribir', hy: 'Գրել' }, 'Escribiendo', 'Escrito'],
          [{ es: 'Hacer', hy: 'Անել' }, 'Haciendo', 'Hecho'],
          [{ es: 'Ver', hy: 'Տեսնել' }, 'Viendo', 'Visto'],
          [{ es: 'Abrir', hy: 'Բացել' }, 'Abriendo', 'Abierto'],
          [{ es: 'Decir', hy: 'Ասել' }, 'Diciendo', 'Dicho'],
          [{ es: 'Romper', hy: 'Կոտրել' }, 'Rompiendo', 'Roto'],
          [{ es: 'Volver', hy: 'Վերադառնալ' }, 'Volviendo', 'Vuelto']
        ]
      },
      { type: 'subheading', titleEs: '4.3. Modo indicativo, subjuntivo e imperativo', titleHy: '4.3. Սահմանական, ստորադասական և հրամայական եղանակներ' },
      {
        type: 'table',
        headers: ['Modo', 'Función', 'Ejemplo'],
        rows: [
          [{ es: 'Indicativo', hy: 'Սահմանական — փաստ կամ պնդում' }, { es: 'Presenta hechos o afirmaciones.', hy: 'Ներկայացնում է փաստեր կամ պնդումներ։' }, { es: 'Pedro estudia.', hy: 'Պեդրոն սովորում է։' }],
          [{ es: 'Subjuntivo', hy: 'Ստորադասական — ցանկություն, կասկած, գնահատական' }, { es: 'Puede expresar deseos, dudas, valoraciones o posibilidades.', hy: 'Կարող է արտահայտել ցանկություններ, կասկածներ կամ հնարավորություններ։' }, { es: 'Espero que Pedro estudie.', hy: 'Հուսով եմ՝ Պեդրոն կսովորի։' }],
          [{ es: 'Imperativo', hy: 'Հրամայական — հրաման, խնդրանք կամ հորդոր' }, { es: 'Expresa órdenes o instrucciones.', hy: 'Արտահայտում է հրամաններ կամ հրահանգներ։' }, { es: 'Estudia, Pedro.', hy: 'Սովորիր, Պեդրո։' }]
        ]
      },
      { type: 'subheading', titleEs: '4.4. Aspecto perfectivo e imperfectivo', titleHy: '4.4. Ավարտված և չավարտված ասպեկտ' },
      {
        type: 'bi',
        es: 'Aspecto perfectivo: la acción se presenta como un todo delimitado o como anterior y completada respecto a un momento de referencia.',
        hy: 'Ավարտված ասպեկտ (perfectivo)՝ գործողությունը ներկայացվում է որպես ավարտուն ամբողջություն։'
      },
      {
        type: 'bi',
        es: 'Aspecto imperfectivo: la acción se presenta sin destacar su límite final.',
        hy: 'Չավարտված ասպեկտ (imperfectivo)՝ գործողությունը ներկայացվում է առանց վերջնական ավարտն ընդգծելու։'
      },
      {
        type: 'examples',
        items: [
          { tag: 'Perfectivo', es: 'Ayer estudié durante dos horas.', hy: 'Երեկ երկու ժամ սովորեցի։ — Perfectivo' },
          { tag: 'Imperfectivo', es: 'Estudiaba cuando sonó el teléfono.', hy: 'Սովորում էի, երբ հեռախոսը զանգեց։ — Imperfectivo' }
        ]
      },
      {
        type: 'table',
        headers: ['Verbo', 'Tiempo', 'Aspecto escolar'],
        rows: [
          ['Cantaba', 'Pretérito imperfecto', 'Imperfectivo'],
          ['Canté', 'Pretérito perfecto simple', 'Perfectivo'],
          ['He cantado', 'Pretérito perfecto compuesto', 'Perfectivo'],
          ['Había cantado', 'Pretérito pluscuamperfecto', 'Perfectivo'],
          ['Escribo', 'Presente', 'Imperfectivo'],
          ['Escribieron', 'Pretérito perfecto simple', 'Perfectivo']
        ]
      },
      {
        type: 'note',
        es: 'No confundas el tiempo del auxiliar «haber» con el aspecto de todo el tiempo compuesto: «había» está en imperfecto, pero «había cantado» es pluscuamperfecto y tiene aspecto perfectivo.',
        hy: 'Մի շփոթիր haber օժանդակ բայի ժամանակը ամբողջ բաղադրյալ ժամանակի ասպեկտի հետ։ Օրինակ՝ había-ն imperfecto ձևով է, բայց había cantado-ն ամբողջությամբ pluscuamperfecto է և դպրոցական դասակարգման մեջ սովորաբար համարվում է perfectivo։'
      },
      { type: 'subheading', titleEs: 'Análisis completo de diferentes verbos', titleHy: 'Տարբեր բայերի ամբողջական վերլուծություն' },
      {
        type: 'table',
        headers: ['Característica', 'Habían registrado', 'Escribíamos', 'Comieron'],
        rows: [
          ['Infinitivo', 'Registrar', 'Escribir', 'Comer'],
          ['Persona', '3.ª', '1.ª', '3.ª'],
          ['Número', 'Plural', 'Plural', 'Plural'],
          ['Tiempo', 'Pluscuamperfecto', 'Imperfecto', 'Perfecto simple'],
          ['Modo', 'Indicativo', 'Indicativo', 'Indicativo'],
          ['Voz', 'Activa', 'Activa', 'Activa'],
          ['Aspecto', 'Perfectivo', 'Imperfectivo', 'Perfectivo'],
          ['Conjugación', '1.ª', '3.ª', '2.ª'],
          ['Forma', 'Compuesta', 'Simple', 'Simple']
        ]
      },
      {
        type: 'qaTable',
        introEs: 'Preguntas de examen (Verbos)',
        introHy: 'Քննության հարցեր (Բայեր)',
        items: [
          {
            qEs: '¿En qué tiempo está el verbo «habíamos aprendido»?',
            qHy: 'Ի՞նչ ժամանակով է habíamos aprendido բայը։',
            aEs: 'Pretérito pluscuamperfecto de indicativo, primera persona del plural, voz activa, aspecto perfectivo, segunda conjugación.',
            aHy: 'Վաղակատար անցյալ (pluscuamperfecto), սահմանական եղանակ, 1-ին դեմք հոգնակի, ներգործական սեռ, ավարտված ասպեկտ, 2-րդ խոնարհում։'
          },
          {
            qEs: '¿En qué tiempo está «vivíamos»?',
            qHy: 'Ի՞նչ ժամանակով է vivíamos բայը։',
            aEs: 'Pretérito imperfecto de indicativo, primera persona del plural, voz activa, aspecto imperfectivo, tercera conjugación.',
            aHy: 'Անցյալ անկատար (pretérito imperfecto), սահմանական եղանակ, 1-ին դեմք հոգնակի, ներգործական սեռ, չավարտված ասպեկտ, 3-րդ խոնարհում։'
          },
          {
            qEs: '¿En qué tiempo está «habéis estudiado»?',
            qHy: 'Ի՞նչ ժամանակով է habéis estudiado բայը։',
            aEs: 'Pretérito perfecto compuesto de indicativo, segunda persona del plural, voz activa, aspecto perfectivo, primera conjugación.',
            aHy: 'Բաղադրյալ անցյալ կատարյալ (pretérito perfecto compuesto), սահմանական եղանակ, 2-րդ դեմք հոգնակի, ներգործական սեռ, ավարտված ասպեկտ, 1-ին խոնարհում։'
          }
        ]
      }
    ]
  },

  // =========================================================
  // 5. Perífrasis verbales
  // =========================================================
  {
    id: 'a-5',
    num: '5',
    titleEs: 'Perífrasis verbales',
    titleHy: 'Բայական կառույցներ',
    blocks: [
      {
        type: 'bi',
        es: 'Una perífrasis verbal está formada por un verbo auxiliar y una forma no personal del verbo que juntos funcionan como una unidad.',
        hy: 'Բայական կառույցը բաղկացած է օժանդակ բայից և անդեմ բայական ձևից, որոնք միասին գործում են որպես մեկ բայական միավոր։'
      },
      {
        type: 'morphemes',
        titleEs: 'Estructura',
        titleHy: 'Կառուցվածք',
        items: [
          {
            parts: [
              { text: 'Tengo', tag: 'LEX', sub: 'Verbo auxiliar' },
              { text: 'que', tag: 'MDP', sub: 'Nexo' },
              { text: 'estudiar', tag: 'MDS', sub: 'Infinitivo' }
            ],
            resultEs: 'Tengo que estudiar.',
            resultHy: 'Ես պետք է սովորեմ։'
          }
        ]
      },
      { type: 'subheading', titleEs: 'Perífrasis modales', titleHy: 'Եղանակային կառույցներ' },
      {
        type: 'table',
        headers: ['Tipo', 'Perífrasis', 'Ejemplo', 'Հայերեն'],
        hyCols: [3],
        rows: [
          ['Obligación', 'Tener que + inf.', 'Tengo que salir.', 'Պետք է դուրս գամ։'],
          ['Obligación', 'Deber + inf.', 'Debes estudiar.', 'Պետք է սովորես։'],
          ['Obligación', 'Hay que + inf.', 'Hay que trabajar.', 'Անհրաժեշտ է աշխատել։'],
          ['Posibilidad', 'Poder + inf.', 'Puedo ayudarte.', 'Կարող եմ օգնել քեզ։'],
          ['Probabilidad', 'Deber de + inf.', 'Debe de estar en casa.', 'Հավանաբար տանն է։']
        ]
      },
      { type: 'subheading', titleEs: 'Perífrasis aspectuales', titleHy: 'Ասպեկտային կառույցներ' },
      {
        type: 'table',
        headers: ['Tipo', 'Perífrasis', 'Ejemplo'],
        rows: [
          ['Ingresiva', 'Estar a punto de + inf.', { es: 'Está a punto de salir.', hy: 'Ուր որ է դուրս կգա։' }],
          ['Incoativa', 'Empezar a + inf.', { es: 'Empezó a llover.', hy: 'Սկսեց անձրև գալ։' }],
          ['Incoativa', 'Ponerse a + inf.', { es: 'Se puso a estudiar.', hy: 'Սկսեց սովորել։' }],
          ['Durativa', 'Estar + gerundio', { es: 'Está estudiando.', hy: 'Սովորում է (հիմա)։' }],
          ['Continuativa', 'Seguir + gerundio', { es: 'Sigue leyendo.', hy: 'Շարունակում է կարդալ։' }],
          ['Durativa', 'Llevar + gerundio', { es: 'Lleva horas leyendo.', hy: 'Ժամերով կարդում է։' }],
          ['Reiterativa', 'Volver a + inf.', { es: 'Volvió a llamar.', hy: 'Նորից զանգեց։' }],
          ['Terminativa', 'Dejar de + inf.', { es: 'Dejó de correr.', hy: 'Դադարեց վազել։' }],
          ['Terminativa', 'Acabar de + inf.', { es: 'Acaba de llegar.', hy: 'Հենց նոր հասավ։' }],
          ['Habitual', 'Soler + inf.', { es: 'Suele caminar.', hy: 'Սովորաբար քայլում է։' }]
        ]
      },
      { type: 'subheading', titleEs: '¿Todas las combinaciones de dos verbos son perífrasis? — No.', titleHy: 'Արդյո՞ք երկու բայերի բոլոր համակցությունները perífrasis են։ — Ոչ։' },
      {
        type: 'table',
        headers: ['Oración', '¿Perífrasis?', 'Explicación'],
        rows: [
          [{ es: 'Estoy estudiando.', hy: 'Ես սովորում եմ։' }, 'Sí', { es: 'Acción en desarrollo.', hy: 'Ընթացող գործողություն։' }],
          [{ es: 'Tengo que estudiar.', hy: 'Պետք է սովորեմ։' }, 'Sí', { es: 'Obligación.', hy: 'Պարտավորություն։' }],
          [{ es: 'Sigue trabajando.', hy: 'Շարունակում է աշխատել։' }, 'Sí', { es: 'Continuación.', hy: 'Շարունակվող գործողություն։' }],
          [{ es: 'Voy a estudiar.', hy: 'Պատրաստվում եմ սովորել։' }, 'Sí', { es: 'Acción futura o prevista.', hy: 'Ապագա կամ նախատեսվող գործողություն։' }],
          [{ es: 'Voy al parque a correr.', hy: 'Գնում եմ այգի՝ վազելու։' }, 'No', { es: 'Ir conserva el significado de desplazamiento.', hy: 'Ir բայը պահպանում է տեղաշարժի իր ուղիղ իմաստը։' }],
          [{ es: 'Deseo viajar.', hy: 'Ցանկանում եմ ճանապարհորդել։' }, 'No', { es: 'Viajar funciona como complemento de desear.', hy: 'Viajar-ը հանդես է գալիս որպես desear բայի լրացում։' }]
        ]
      },
      {
        type: 'note',
        es: 'Recuerda: en una perífrasis ambos verbos expresan juntos una única acción principal con matiz de obligación, tiempo, duración, etc.',
        hy: 'Հիշիր. Perífrasis-ի դեպքում բայերը միասին արտահայտում են մեկ հիմնական գործողություն՝ լրացնելով այն պարտավորության, ժամանակի, տևողության կամ այլ իմաստով։'
      }
    ]
  },

  // =========================================================
  // 6. Funciones del lenguaje y modalidades oracionales
  // =========================================================
  {
    id: 'a-6',
    num: '6',
    titleEs: 'Funciones del lenguaje y modalidades oracionales',
    titleHy: 'Լեզվի գործառույթների և նախադասությունների տեսակների տարբերությունը',
    blocks: [
      { type: 'note', es: 'Estos dos temas suelen confundirse con frecuencia en el examen.', hy: 'Այս երկու թեմաները շատ հաճախ շփոթում են քննության ժամանակ։' },
      {
        type: 'bi',
        es: 'Función del lenguaje: ¿Para qué se utiliza el lenguaje?',
        hy: 'Լեզվի գործառույթը ցույց է տալիս, թե ինչ նպատակով է օգտագործվում լեզուն։'
      },
      {
        type: 'bi',
        es: 'Modalidad oracional: ¿Qué actitud o intención manifiesta el hablante mediante la oración?',
        hy: 'Նախադասության տեսակը ցույց է տալիս խոսողի վերաբերմունքը կամ հաղորդակցական նպատակը։'
      },
      {
        type: 'table',
        headers: ['Oración', 'Función', 'Modalidad'],
        rows: [
          [{ es: 'Madrid está en España.', hy: 'Մադրիդը Իսպանիայում է։' }, 'Referencial', 'Enunciativa afirmativa'],
          [{ es: '¡Estoy muy cansado!', hy: 'Ես շատ հոգնած եմ։' }, 'Expresiva', 'Exclamativa'],
          [{ es: 'Cierra la puerta.', hy: 'Փակիր դուռը։' }, 'Apelativa', 'Imperativa'],
          [{ es: '¿Dónde está el libro?', hy: 'Որտե՞ղ է գիրքը։' }, 'Apelativa', 'Interrogativa'],
          [{ es: 'Ojalá ganemos el partido.', hy: 'Երանի թե հաղթենք խաղը։' }, 'Expresiva', 'Desiderativa'],
          [{ es: 'Quizás llueva mañana.', hy: 'Գուցե վաղը անձրև գա։' }, 'Expresiva, según el contexto', 'Dubitativa'],
          [{ es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' }, 'Fática, si se comprueba la conexión', 'Interrogativa'],
          [{ es: '«Casa» es un sustantivo.', hy: '«Casa»-ն գոյական է։' }, 'Metalingüística', 'Enunciativa afirmativa'],
          [{ es: 'Tus ojos son dos estrellas.', hy: 'Քո աչքերը երկու աստղ են։' }, 'Poética', 'Enunciativa afirmativa']
        ]
      },
      {
        type: 'qa',
        label: 'Pregunta importante de examen',
        questionEs: 'Identifica la función del lenguaje y la modalidad oracional de la siguiente oración: «¡Qué alegría verte!»',
        questionHy: 'Որոշիր լեզվի գործառույթը և նախադասության տեսակը «¡Qué alegría verte!» նախադասության մեջ։',
        answerEs: 'Función expresiva, porque transmite una emoción. Modalidad exclamativa, porque expresa esa emoción con intensidad.',
        answerHy: 'Զգացմունքային գործառույթ և բացականչական նախադասություն։'
      },
      { type: 'subheading', titleEs: 'Interrogativas totales y parciales', titleHy: 'Ընդհանուր և մասնակի հարցականներ' },
      {
        type: 'bi',
        es: 'Interrogativa total: Se puede responder normalmente con «sí» o «no». Ejemplos: ¿Has estudiado para el examen? / ¿Vives en Madrid? / ¿Te gusta el fútbol?',
        hy: 'Ընդհանուր հարցական՝ սովորաբար կարելի է պատասխանել «այո» կամ «ոչ»։ (Պատրաստվե՞լ ես քննությանը։ / Ապրո՞ւմ ես Մադրիդում։ / Սիրո՞ւմ ես ֆուտբոլ։)'
      },
      {
        type: 'bi',
        es: 'Interrogativa parcial: Solicita una información concreta. Ejemplos: ¿Dónde vives? / ¿Cuándo empieza el examen? / ¿Por qué estás triste?',
        hy: 'Մասնակի հարցական՝ պահանջում է կոնկրետ տեղեկություն։ (Որտե՞ղ ես ապրում։ / Ե՞րբ է սկսվում քննությունը։ / Ինչո՞ւ ես տխուր։)'
      },
      {
        type: 'table',
        headers: ['Oración', 'Tipo'],
        rows: [
          [{ es: '¿Tienes hermanos?', hy: 'Եղբայրներ կամ քույրեր ունե՞ս։' }, 'Interrogativa total directa'],
          [{ es: '¿Cuántos hermanos tienes?', hy: 'Քանի՞ եղբայր/քույր ունես։' }, 'Interrogativa parcial directa'],
          [{ es: 'No sé si vendrá Pedro.', hy: 'Չգիտեմ՝ Պեդրոն կգա՞, թե ոչ։' }, 'Interrogativa total indirecta subordinada'],
          [{ es: 'No sé dónde vive Pedro.', hy: 'Չգիտեմ՝ որտեղ է ապրում Պեդրոն։' }, 'Interrogativa parcial indirecta subordinada']
        ]
      },
      {
        type: 'note',
        es: 'En los dos últimos ejemplos la oración principal es enunciativa y contiene en su interior una interrogativa indirecta.',
        hy: 'Վերջին երկու օրինակներում ամբողջ նախադասությունը պատմողական է, իսկ դրա ներսում կա անուղղակի հարցական կառույց։'
      }
    ]
  },

  // =========================================================
  // 7. Categorías gramaticales — Análisis de oraciones
  // =========================================================
  {
    id: 'a-7',
    num: '7',
    titleEs: 'Categorías gramaticales — Análisis en contexto',
    titleHy: 'Խոսքի մասերի վերլուծություն',
    blocks: [
      { type: 'note', es: 'En el examen pueden darte una oración completa y pedirte la categoría gramatical de cada palabra.', hy: 'Քննության ժամանակ կարող են տալ ամբողջական նախադասություն և պահանջել որոշել յուրաքանչյուր բառի խոսքի մասը։' },
      { type: 'subheading', titleEs: 'Ejemplo 1: Mis dos mejores amigos viven cerca del colegio.', titleHy: 'Օրինակ 1՝ Իմ երկու լավագույն ընկերներն ապրում են դպրոցի մոտ։' },
      {
        type: 'table',
        headers: ['Palabra', 'Categoría', 'Análisis'],
        rows: [
          ['Mis', 'Determinante', 'Posesivo, plural'],
          ['Dos', 'Determinante', 'Numeral cardinal'],
          ['Mejores', 'Adjetivo', 'Calificativo, plural, comparativo'],
          ['Amigos', 'Sustantivo', 'Masculino, plural, común'],
          ['Viven', 'Verbo', 'Presente, indicativo, 3.ª persona plural'],
          ['Cerca', 'Adverbio', 'De lugar'],
          ['Del', 'Contracción', 'De + el'],
          ['Colegio', 'Sustantivo', 'Masculino, singular, común']
        ]
      },
      { type: 'subheading', titleEs: 'Ejemplo 2: Aquella niña pequeña corre muy rápidamente.', titleHy: 'Օրինակ 2՝ Այն փոքրիկ աղջիկը շատ արագ է վազում։' },
      {
        type: 'table',
        headers: ['Palabra', 'Categoría'],
        rows: [
          ['Aquella', 'Determinante demostrativo'],
          ['Niña', 'Sustantivo común, femenino, singular'],
          ['Pequeña', 'Adjetivo calificativo'],
          ['Corre', 'Verbo'],
          ['Muy', 'Adverbio de cantidad'],
          ['Rápidamente', 'Adverbio de modo']
        ]
      },
      { type: 'subheading', titleEs: 'Ejemplo 3: Nosotros estudiamos mucho porque mañana tenemos un examen importante.', titleHy: 'Օրինակ 3՝ Մենք շատ ենք սովորում, որովհետև վաղը կարևոր քննություն ունենք։' },
      {
        type: 'table',
        headers: ['Palabra', 'Categoría'],
        rows: [
          ['Nosotros', 'Pronombre personal'],
          ['Estudiamos', 'Verbo'],
          ['Mucho', 'Adverbio de cantidad'],
          ['Porque', 'Conjunción causal'],
          ['Mañana', 'Adverbio de tiempo'],
          ['Tenemos', 'Verbo'],
          ['Un', 'Determinante artículo indeterminado'],
          ['Examen', 'Sustantivo'],
          ['Importante', 'Adjetivo calificativo']
        ]
      },
      { type: 'subheading', titleEs: '7.1. Palabras que pueden pertenecer a diferentes categorías', titleHy: '7.1. Բառեր, որոնք կարող են պատկանել տարբեր խոսքի մասերի' },
      {
        type: 'table',
        headers: ['Oración', 'Categoría'],
        rows: [
          [{ es: 'Tengo muchos libros.', hy: 'Ես շատ գրքեր ունեմ։' }, 'Determinante indefinido'],
          [{ es: 'Estudio mucho.', hy: 'Ես շատ եմ սովորում։' }, 'Adverbio de cantidad'],
          [{ es: 'Muchos llegaron tarde.', hy: 'Շատերը ուշացան։' }, 'Pronombre indefinido'],
          [{ es: 'Este coche es nuevo.', hy: 'Այս մեքենան նոր է։' }, 'Determinante demostrativo'],
          [{ es: 'Este es nuevo.', hy: 'Սա նոր է։' }, 'Pronombre demostrativo'],
          [{ es: 'Tengo poco dinero.', hy: 'Քիչ գումար ունեմ։' }, 'Determinante indefinido'],
          [{ es: 'Duermo poco.', hy: 'Քիչ եմ քնում։' }, 'Adverbio de cantidad'],
          [{ es: 'Algunos alumnos estudian.', hy: 'Որոշ աշակերտներ սովորում են։' }, 'Determinante indefinido'],
          [{ es: 'Algunos no estudian.', hy: 'Ոմանք չեն սովորում։' }, 'Pronombre indefinido']
        ]
      },
      {
        type: 'note',
        titleEs: 'Regla de examen',
        titleHy: 'Քննության կանոն',
        es: 'Para identificar la categoría gramatical de una palabra, mira siempre la oración completa y no solo la palabra aislada.',
        hy: 'Բառի խոսքի մասը որոշելու համար միշտ պետք է նայել ամբողջ նախադասությանը, այլ ոչ թե միայն տվյալ բառին։'
      },
      { type: 'subheading', titleEs: '7.2. Nexos y preposiciones', titleHy: '7.2. Շաղկապներ և նախդիրներ' },
      {
        type: 'bi',
        es: 'Las preposiciones relacionan palabras o grupos de palabras. Las conjunciones pueden unir palabras, grupos u oraciones.',
        hy: 'Նախդիրները կապում են բառերը կամ բառակապակցությունները, իսկ շաղկապները կարող են միացնել բառեր, բառակապակցություններ և նախադասություններ։'
      },
      {
        type: 'table',
        headers: ['Oración', 'Palabra', 'Categoría'],
        rows: [
          [{ es: 'Voy a Madrid.', hy: 'Գնում եմ Մադրիդ։' }, 'a', 'Preposición'],
          [{ es: 'Estudio con Pedro.', hy: 'Սովորում եմ Պեդրոյի հետ։' }, 'con', 'Preposición'],
          [{ es: 'El libro es de Ana.', hy: 'Գիրքը Անայինն է։' }, 'de', 'Preposición'],
          [{ es: 'Trabajo para vivir.', hy: 'Աշխատում եմ ապրելու համար։' }, 'para', 'Preposición'],
          [{ es: 'Pedro y Ana estudian.', hy: 'Պեդրոն և Անան սովորում են։' }, 'y', 'Conjunción copulativa'],
          [{ es: 'Quiero salir, pero llueve.', hy: 'Ուզում եմ դուրս գալ, բայց անձրև է գալիս։' }, 'pero', 'Conjunción adversativa'],
          [{ es: 'No salgo porque llueve.', hy: 'Դուրս չեմ գալիս, որովհետև անձրև է գալիս։' }, 'porque', 'Conjunción causal'],
          [{ es: 'Puedes venir o quedarte.', hy: 'Կարող ես գալ կամ մնալ։' }, 'o', 'Conjunción disyuntiva'],
          [{ es: 'Si estudias, aprobarás.', hy: 'Եթե սովորես, կհանձնես։' }, 'si', 'Conjunción condicional']
        ]
      }
    ]
  },

  // =========================================================
  // 8. La comunicación y los textos
  // =========================================================
  {
    id: 'a-8',
    num: '8',
    titleEs: 'La comunicación y los textos',
    titleHy: 'Հաղորդակցությունը և տեքստերը',
    blocks: [
      { type: 'subheading', titleEs: 'Comunicación verbal y no verbal', titleHy: 'Խոսքային և ոչ խոսքային հաղորդակցություն' },
      {
        type: 'table',
        headers: ['Tipo', 'Explicación', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Verbal oral', 'Utiliza palabras habladas.', 'Բանավոր հաղորդակցություն'],
          ['Verbal escrita', 'Utiliza palabras escritas.', 'Գրավոր հաղորդակցություն'],
          ['No verbal', 'Utiliza gestos, imágenes, sonidos o señales.', 'Ոչ խոսքային հաղորդակցություն']
        ]
      },
      {
        type: 'bi',
        es: 'Ejemplo: Un árbitro muestra una tarjeta roja a un jugador.',
        hy: 'Օրինակ՝ Մրցավարը ֆուտբոլիստին կարմիր քարտ է ցույց տալիս։'
      },
      {
        type: 'table',
        headers: ['Elemento', 'Respuesta'],
        rows: [
          ['Emisor', { es: 'El árbitro', hy: 'Մրցավարը' }],
          ['Receptor', { es: 'El jugador', hy: 'Ֆուտբոլիստը' }],
          ['Mensaje', { es: 'El jugador queda expulsado.', hy: 'Ֆուտբոլիստը հեռացվում է խաղից։' }],
          ['Canal', { es: 'Visual', hy: 'Տեսողական' }],
          ['Código', { es: 'Las señales del reglamento de fútbol', hy: 'Ֆուտբոլի կանոնների նշանները' }],
          ['Contexto', { es: 'Un partido de fútbol', hy: 'Ֆուտբոլային հանդիպում' }],
          ['Tipo de comunicación', { es: 'No verbal', hy: 'Ոչ խոսքային' }]
        ]
      },
      { type: 'subheading', titleEs: 'Adecuación, coherencia y cohesión', titleHy: 'Համապատասխանություն, իմաստային ամբողջականություն և կապակցվածություն' },
      {
        type: 'bi',
        es: 'Adecuación: El texto debe adaptarse a la situación y al destinatario. Informal: «Hola, ¿qué tal?» / Formal: «Buenos días, ¿cómo se encuentra usted?»',
        hy: 'Համապատասխանություն՝ տեքստը պետք է համապատասխանի իրավիճակին և հասցեատիրոջը։ (Ոչ պաշտոնական՝ «Բարև, ինչպե՞ս ես» / Պաշտոնական՝ «Բարի օր, ինչպե՞ս եք Ձեզ զգում»)'
      },
      {
        type: 'bi',
        es: 'Coherencia: Las ideas deben tener una relación lógica. Texto coherente: «Ayer llovió mucho. Por eso no salimos de casa.» Texto incoherente: «Ayer llovió mucho. Los números tienen miedo de las ventanas.»',
        hy: 'Իմաստային ամբողջականություն՝ մտքերը պետք է տրամաբանորեն կապված լինեն։ (Տրամաբանական՝ «Երեկ շատ անձրև եկավ։ Այդ պատճառով տնից դուրս չեկանք։»)'
      },
      {
        type: 'bi',
        es: 'Cohesión: Las diferentes partes del texto se relacionan mediante pronombres, conectores, sinónimos y otros recursos lingüísticos. Ejemplo: «Pedro tenía un perro. El animal era muy pequeño. Además, era muy tranquilo.»',
        hy: 'Կապակցվածություն՝ տեքստի տարբեր մասերը կապվում են դերանուններով, կապակցող բառերով, հոմանիշներով և այլ լեզվական միջոցներով։ («El animal»-ը փոխարինում է «perro» բառին, իսկ «además»-ը կապում է մտքերը։)'
      },
      { type: 'subheading', titleEs: 'Conectores textuales', titleHy: 'Տեքստային կապակցիչներ' },
      {
        type: 'table',
        headers: ['Tipo', 'Conectores', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Adición', 'Además, también', 'Բացի այդ, նաև'],
          ['Contraste', 'Sin embargo, no obstante', 'Սակայն, այնուամենայնիվ'],
          ['Causa', 'Porque, ya que', 'Որովհետև, քանի որ'],
          ['Consecuencia', 'Por eso, por lo tanto', 'Այդ պատճառով, հետևաբար'],
          ['Orden', 'Primero, después, finalmente', 'Սկզբում, հետո, վերջում'],
          ['Ejemplificación', 'Por ejemplo', 'Օրինակ'],
          ['Explicación', 'Es decir', 'Այսինքն']
        ]
      }
    ]
  },

  // =========================================================
  // 9. Palabras y significados
  // =========================================================
  {
    id: 'a-9',
    num: '9',
    titleEs: 'Palabras y significados',
    titleHy: 'Բառեր և իմաստներ',
    blocks: [
      { type: 'subheading', titleEs: '9.1. Significante y significado', titleHy: '9.1. Նշանակիչ և նշանակյալ' },
      {
        type: 'bi',
        es: 'Significante: Es la forma sonora o gráfica del signo lingüístico.',
        hy: 'Նշանակիչ՝ բառի հնչյունային կամ գրավոր ձևն է։'
      },
      {
        type: 'bi',
        es: 'Significado: Es el concepto o idea que asociamos con el significante.',
        hy: 'Նշանակյալ՝ այն հասկացությունն է, որը կապում ենք բառի ձևի հետ։'
      },
      {
        type: 'compareCards',
        titleEs: 'Signo lingüístico: ÁRBOL',
        titleHy: 'Լեզվական նշան՝ ÁRBOL (ծառ)',
        items: [
          { title: 'Significante', formula: 'Á-R-B-O-L', detailEs: 'Forma sonora o escrita de la palabra.', detailHy: 'Բառի ձևը (գրավոր և հնչյունային) — Նշանակիչ', result: 'Forma externa' },
          { title: 'Significado', formula: 'Concepto mental', detailEs: 'Idea o imagen mental de un árbol.', detailHy: 'Ծառի մասին հասկացությունը — Նշանակյալ', result: 'Concepto' }
        ]
      },
      { type: 'subheading', titleEs: '9.2. Polisemia y homonimia', titleHy: '9.2. Բազմիմաստություն և համանունություն' },
      {
        type: 'table',
        headers: ['Palabra (Polisemia)', 'Significado 1', 'Significado 2'],
        rows: [
          [{ es: 'Hoja', hy: 'Տերև / թերթ' }, { es: 'Hoja de un árbol', hy: 'Ծառի տերև' }, { es: 'Hoja de papel', hy: 'Թղթի էջ' }],
          [{ es: 'Cabeza', hy: 'Գլուխ / ղեկավար' }, { es: 'Parte del cuerpo', hy: 'Գլուխ' }, { es: 'Persona que dirige', hy: 'Ղեկավար' }],
          [{ es: 'Diente', hy: 'Ատամ' }, { es: 'Pieza de la boca', hy: 'Ատամ' }, { es: 'Diente de una sierra', hy: 'Սղոցի ատամ' }],
          [{ es: 'Brazo', hy: 'Թև / հենակ' }, { es: 'Extremidad superior', hy: 'Ձեռքի հատված' }, { es: 'Brazo de un sillón', hy: 'Բազկաթոռի հենակ' }],
          [{ es: 'Boca', hy: 'Բերան / մուտք' }, { es: 'Cavidad bucal', hy: 'Բերան' }, { es: 'Entrada de un túnel', hy: 'Թունելի մուտք' }]
        ]
      },
      {
        type: 'table',
        headers: ['Palabras (Homonimia)', 'Tipo', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Vaca / baca', 'Homófonas', 'Կով / մեքենայի տանիքի բեռնակալ'],
          ['Hola / ola', 'Homófonas', 'Բարև / ալիք'],
          ['Bello / vello', 'Homófonas', 'Գեղեցիկ / մարմնի աղվամազ'],
          ['Tubo / tuvo', 'Homófonas', 'Խողովակ / ուներ'],
          ['Vino / vino', 'Homógrafas', 'Գինի / եկավ'],
          ['Nada / nada', 'Homógrafas', 'Ոչինչ / լողում է']
        ]
      },
      { type: 'subheading', titleEs: '9.3. Campo semántico y familia léxica', titleHy: '9.3. Իմաստային դաշտ և բառաընտանիք' },
      {
        type: 'table',
        headers: ['Campo semántico', 'Familia léxica'],
        rows: [
          [{ es: 'Fútbol, tenis, natación', hy: 'Ֆուտբոլ, թենիս, լող' }, { es: 'Deporte, deportista, deportivo', hy: 'Սպորտ, մարզիկ, սպորտային' }],
          [{ es: 'Manzana, pera, naranja', hy: 'Խնձոր, տանձ, նարինջ' }, { es: 'Fruta, frutero, frutería', hy: 'Միրգ, մրգավաճառ, մրգի խանութ' }],
          [{ es: 'Perro, gato, caballo', hy: 'Շուն, կատու, ձի' }, { es: 'Perro, perrito, perrera', hy: 'Շուն, շնիկ, շնաբուծարան' }],
          [{ es: 'Mesa, silla, armario', hy: 'Սեղան, աթոռ, պահարան' }, { es: 'Flor, florista, florero', hy: 'Ծաղիկ, ծաղկավաճառ, ծաղկաման' }]
        ]
      },
      {
        type: 'bi',
        es: 'Diferencia fundamental: El campo semántico agrupa palabras relacionadas por su significado; la familia léxica agrupa palabras que comparten una raíz.',
        hy: 'Իմաստային դաշտում բառերը կապված են իրենց իմաստով, իսկ բառաընտանիքում ունեն ընդհանուր արմատ։'
      }
    ]
  },

  // =========================================================
  // 10. Literatura
  // =========================================================
  {
    id: 'a-10',
    num: '10',
    titleEs: 'Literatura (Profundización)',
    titleHy: 'Գրականություն (խորացված)',
    blocks: [
      { type: 'subheading', titleEs: '10.1. Literatura culta y literatura popular', titleHy: '10.1. Հեղինակային և ժողովրդական գրականություն' },
      {
        type: 'table',
        headers: ['Característica', 'Literatura culta', 'Literatura popular'],
        rows: [
          ['Autor', { es: 'Generalmente conocido', hy: 'Սովորաբար հայտնի' }, { es: 'Frecuentemente anónimo', hy: 'Հաճախ անանուն' }],
          ['Transmisión', { es: 'Principalmente escrita', hy: 'Հիմնականում գրավոր' }, { es: 'Frecuentemente oral', hy: 'Հաճախ բանավոր' }],
          ['Lenguaje', { es: 'Puede ser elaborado', hy: 'Մշակված լեզու' }, { es: 'Suele ser sencillo y accesible', hy: 'Պարզ և մատչելի լեզու' }],
          ['Variaciones', { es: 'Texto generalmente estable', hy: 'Կայուն տեքստ' }, { es: 'Puede tener distintas versiones', hy: 'Տարբեր տարբերակներ' }],
          ['Ejemplos', { es: 'Novelas, poemas de autor', hy: 'Վեպեր, հեղինակային բանաստեղծություններ' }, { es: 'Canciones tradicionales, refranes, romances tradicionales', hy: 'Ժողովրդական երգեր, առածներ, ավանդական ռոմանսներ' }]
        ]
      },
      {
        type: 'note',
        es: 'Literatura culta: obra de autor con lenguaje elaborado. Literatura popular: tradición transmitida con frecuencia de forma oral.',
        hy: 'Literatura culta՝ հեղինակային, մշակված գրականություն։ Literatura popular՝ ժողովրդական գրականություն, որը հաճախ փոխանցվում է սերնդեսերունդ բանավոր ձևով։'
      },
      { type: 'subheading', titleEs: '10.2. Tipos de narrador', titleHy: '10.2. Պատմողի տեսակները' },
      {
        type: 'table',
        headers: ['Narrador', 'Explicación', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Protagonista', 'Cuenta su propia historia.', 'Պատմում է իր պատմությունը։'],
          ['Testigo', 'Cuenta acontecimientos que ha observado.', 'Պատմում է իր տեսած դեպքերը։'],
          ['Omnisciente', 'Conoce las acciones, los pensamientos y sentimientos.', 'Գիտի հերոսների մտքերն ու զգացմունքները։'],
          ['Observador externo', 'Cuenta lo que puede observar desde fuera.', 'Պատմում է արտաքինից տեսանելի դեպքերը։']
        ]
      },
      {
        type: 'examples',
        items: [
          { tag: 'Protagonista', es: 'Ayer salí de casa muy temprano porque tenía un partido importante.', hy: 'Երեկ շատ վաղ դուրս եկա տնից, որովհետև կարևոր խաղ ունեի։' },
          { tag: 'Omnisciente', es: 'Pedro salió de casa. Estaba preocupado, aunque nadie sabía lo que pensaba.', hy: 'Պեդրոն դուրս եկավ տնից։ Նա անհանգստացած էր, չնայած ոչ ոք չգիտեր՝ ինչ էր մտածում։' }
        ]
      },
      { type: 'subheading', titleEs: '10.3. Métrica', titleHy: '10.3. Բանաստեղծական չափ' },
      {
        type: 'bi',
        es: 'La métrica estudia la medida de los versos, la rima y su organización.',
        hy: 'Բանաստեղծական չափն ուսումնասիրում է տողերի վանկերի քանակը, հանգը և կառուցվածքը։'
      },
      {
        type: 'table',
        headers: ['Número de sílabas', 'Nombre'],
        rows: [
          ['2', 'Bisílabo'],
          ['3', 'Trisílabo'],
          ['4', 'Tetrasílabo'],
          ['5', 'Pentasílabo'],
          ['6', 'Hexasílabo'],
          ['7', 'Heptasílabo'],
          ['8', 'Octosílabo'],
          ['9', 'Eneasílabo'],
          ['10', 'Decasílabo'],
          ['11', 'Endecasílabo'],
          ['12', 'Dodecasílabo'],
          ['14', 'Alejandrino']
        ]
      },
      {
        type: 'bi',
        es: 'Arte menor: versos de ocho sílabas o menos. Arte mayor: versos de nueve sílabas o más.',
        hy: 'Arte menor՝ ութ կամ պակաս վանկ ունեցող տողեր։ Arte mayor՝ ինը կամ ավելի վանկ ունեցող տողեր։'
      },
      { type: 'subheading', titleEs: 'Ley del acento final', titleHy: 'Վերջին բառի շեշտադրության կանոնը' },
      {
        type: 'table',
        headers: ['Última palabra', 'Regla'],
        rows: [
          [{ es: 'Aguda', hy: 'Վերջնավանկ շեշտված' }, '+1 sílaba'],
          [{ es: 'Llana', hy: 'Նախավերջին վանկ շեշտված' }, 'No cambia'],
          [{ es: 'Esdrújula', hy: 'Նախավերջից առաջին վանկ շեշտված' }, '−1 sílaba']
        ]
      },
      {
        type: 'note',
        titleEs: 'Ejemplo: Canta mi corazón.',
        titleHy: 'Օրինակ՝ Երգում է իմ սիրտը։',
        es: 'Can / ta / mi / co / ra / zón = 6 + 1 = 7 sílabas. «Corazón» es aguda, por eso se suma una sílaba.',
        hy: 'Can / ta / mi / co / ra / zón = 6 + 1 = 7 sílabas. Corazón-ը aguda բառ է, այդ պատճառով ավելացնում ենք մեկ վանկ։'
      },
      { type: 'subheading', titleEs: 'Sinalefa', titleHy: 'Սինալեֆա' },
      {
        type: 'bi',
        es: 'Se produce cuando la vocal final de una palabra y la vocal inicial de la siguiente se cuentan en una sola sílaba métrica.',
        hy: 'Երբ մի բառի վերջին ձայնավորը և հաջորդ բառի սկզբի ձայնավորը միավորվում են մեկ բանաստեղծական վանկի մեջ։'
      },
      {
        type: 'syllables',
        verseEs: 'La luna está brillante',
        verseHy: 'Լուսինը փայլուն է',
        units: [
          { text: 'La', num: '1' },
          { text: 'lu', num: '2' },
          { text: 'na_es', num: '3', highlight: true },
          { text: 'tá', num: '4' },
          { text: 'bri', num: '5' },
          { text: 'llan', num: '6' },
          { text: 'te', num: '7' }
        ],
        caption: 'luna + está → sinalefa: a_e · 7 sílabas métricas'
      },
      { type: 'subheading', titleEs: '10.4. El romance', titleHy: '10.4. Ռոմանս' },
      {
        type: 'bi',
        es: 'El romance tradicional es una composición poética formada por una serie indefinida de versos octosílabos, con rima asonante en los versos pares y sin rima obligatoria en los impares.',
        hy: 'Ռոմանսը բանաստեղծական ստեղծագործություն է, որը սովորաբար բաղկացած է ութվանկանի տողերից։ Զույգ տողերն ունեն ձայնավորային հանգ, իսկ կենտ տողերը պարտադիր չեն հանգավորվում։'
      },
      {
        type: 'poem',
        titleEs: 'Ejemplo de romance',
        titleHy: 'Ռոմանսի օրինակ',
        verses: [
          { n: '1.', es: 'Por caminos silenciosos', hy: 'Լուռ ճանապարհներով', metric: '8–' },
          { n: '2.', es: 'caminaba con su capa', hy: 'քայլում էր իր թիկնոցով', metric: '8a' },
          { n: '3.', es: 'bajo los cielos oscuros', hy: 'մութ երկինքների տակ', metric: '8–' },
          { n: '4.', es: 'y miraba las montañas', hy: 'և նայում էր լեռներին', metric: '8a' },
          { n: '5.', es: 'Recordaba viejos tiempos', hy: 'Հիշում էր հին ժամանակները', metric: '8–' },
          { n: '6.', es: 'cuando vivía sin armas', hy: 'երբ ապրում էր առանց զենքի', metric: '8a' }
        ],
        footnote: 'Rima asonante a-a: capa, montañas, armas.'
      },
      {
        type: 'qa',
        label: 'Pregunta de examen',
        questionEs: '¿Qué características tiene un romance?',
        questionHy: 'Ի՞նչ հատկանիշներ ունի ռոմանսը։',
        answerEs: 'Está formado tradicionalmente por versos octosílabos, con rima asonante en los versos pares y versos impares sueltos.',
        answerHy: 'Բաղկացած է ութվանկանի տողերից։ Զույգ տողերը հանգավորվում են ձայնավորներով, իսկ կենտ տողերը պարտադիր չեն հանգավորվում։'
      }
    ]
  },

  // =========================================================
  // 11. Figuras literarias — Diferencias
  // =========================================================
  {
    id: 'a-11',
    num: '11',
    titleEs: 'Figuras literarias — Cómo diferenciarlas',
    titleHy: 'Արտահայտչամիջոցների տարբերությունները',
    blocks: [
      { type: 'note', es: 'En el examen no basta con nombrar la figura literaria: también hay que explicar por qué pertenece a ese tipo.', hy: 'Քննության ժամանակ անհրաժեշտ է ոչ միայն անվանել արտահայտչամիջոցը, այլև բացատրել, թե ինչու է այդ օրինակը պատկանում տվյալ տեսակին։' },
      {
        type: 'table',
        headers: ['Figura', 'Ejemplo', 'Explicación'],
        rows: [
          ['Metáfora', { es: 'Tu sonrisa es el sol.', hy: 'Քո ժպիտը արևն է։' }, { es: 'Identifica dos realidades diferentes.', hy: 'Նույնացնում է երկու տարբեր հասկացություններ։' }],
          ['Símil', { es: 'Brillas como el sol.', hy: 'Փայլում ես արևի պես։' }, { es: 'Compara usando «como».', hy: 'Համեմատում է՝ օգտագործելով como։' }],
          ['Personificación', { es: 'La luna me sonreía.', hy: 'Լուսինն ինձ ժպտում էր։' }, { es: 'Atribuye cualidades humanas a seres inanimados.', hy: 'Անշունչ երևույթին տալիս է մարդկային հատկանիշ։' }],
          ['Hipérbole', { es: 'Tengo un millón de cosas que hacer.', hy: 'Միլիոն գործ ունեմ անելու։' }, { es: 'Exagera la realidad.', hy: 'Չափազանցնում է իրականությունը։' }],
          ['Anáfora', { es: 'Quiero vivir, quiero soñar, quiero viajar.', hy: 'Ուզում եմ ապրել, ուզում եմ երազել, ուզում եմ ճանապարհորդել։' }, { es: 'Repite una palabra al inicio de segmentos sucesivos.', hy: 'Կրկնում է բառը հաջորդական հատվածների սկզբում։' }],
          ['Epanadiplosis', { es: 'Silencio, solo quiero silencio.', hy: 'Լռություն, միայն լռություն եմ ուզում։' }, { es: 'Empieza y termina con la misma palabra.', hy: 'Նույն բառով սկսում և ավարտում է հատվածը։' }],
          ['Antítesis', { es: 'Unos ríen y otros lloran.', hy: 'Ոմանք ծիծաղում են, ուրիշները՝ լաց լինում։' }, { es: 'Contrapone ideas opuestas.', hy: 'Հակադրում է տարբեր իմաստներ։' }],
          ['Paradoja', { es: 'Vivo sin vivir en mí.', hy: 'Ապրում եմ՝ իմ մեջ չապրելով։' }, { es: 'Presenta una contradicción aparente.', hy: 'Ներկայացնում է թվացյալ հակասություն։' }],
          ['Sinestesia', { es: 'Su voz era dulce.', hy: 'Նրա ձայնը քաղցր էր։' }, { es: 'Combina sensaciones de distintos sentidos.', hy: 'Միավորում է տարբեր զգայություններ։' }],
          ['Epíteto', { es: 'La blanca nieve.', hy: 'Սպիտակ ձյունը։' }, { es: 'Destaca una cualidad propia del sustantivo.', hy: 'Ընդգծում է գոյականին բնորոշ հատկանիշ։' }],
          ['Aliteración', { es: 'Mi mamá me mima.', hy: 'Իմ մայրիկն ինձ փայփայում է։' }, { es: 'Repite determinados sonidos.', hy: 'Կրկնում է որոշակի հնչյուններ։' }],
          ['Enumeración', { es: 'Había libros, mesas, sillas y cuadros.', hy: 'Կային գրքեր, սեղաններ, աթոռներ և նկարներ։' }, { es: 'Enumera objetos o ideas.', hy: 'Թվարկում է առարկաներ կամ գաղափարներ։' }],
          ['Hipérbaton', { es: 'Del salón salió Pedro.', hy: 'Սրահից դուրս եկավ Պեդրոն։' }, { es: 'Altera el orden habitual de las palabras.', hy: 'Փոխում է բառերի սովորական դասավորությունը։' }]
        ]
      },
      {
        type: 'compareCards',
        titleEs: 'Pares clave que suelen confundirse',
        titleHy: 'Հաճախ շփոթվող զույգեր',
        items: [
          { title: 'Metáfora o símil', formula: 'Sin «como» vs Con «como»', detailEs: 'Tus ojos son estrellas (Metáfora). · Tus ojos brillan como estrellas (Símil).', detailHy: 'Փոխաբերությունը նույնացնում է ուղղակիորեն, համեմատությունը՝ «como»-ով։', result: 'Metáfora ≠ Símil' },
          { title: 'Anáfora o epanadiplosis', formula: 'Inicio repetido vs Inicio + final', detailEs: 'Sueño contigo, sueño con verte, sueño con hablarte (Anáfora). · Sueño, todo parece un sueño (Epanadiplosis).', detailHy: 'Անաֆորան կրկնում է սկզբում, էպանադիպլոսիսը՝ սկզբում և վերջում։', result: 'Anáfora ≠ Epanadiplosis' },
          { title: 'Antítesis o paradoja', formula: 'Oposición vs Contradicción aparente', detailEs: 'La vida y la muerte (Antítesis). · Cuanto más aprendo, menos creo saber (Paradoja).', detailHy: 'Հակադրություն (անտիթեզ) vs թվացյալ հակասություն (պարադոքս)։', result: 'Antítesis ≠ Paradoja' }
        ]
      }
    ]
  }
];

// =========================================================
// 3. Práctica de análisis morfológico: 20 palabras para analizar
// =========================================================
export const TWENTY_WORDS = [
  {
    n: 1,
    word: 'Adornados',
    hy: 'Զարդարված',
    parts: [{ text: 'adorn', tag: 'LEX' }, { text: 'ad', tag: 'MDS' }, { text: 'o', tag: 'MFG' }, { text: 's', tag: 'MFN' }],
    type: 'Derivada',
    noteEs: 'Participio/adjetivo derivado del verbo adornar; lleva sufijo -ad- y morfemas flexivos de género (-o) y número (-s).',
    noteHy: 'Ածանցավոր բառ (derivada)՝ արմատ + բառակազմական վերջածանց + սեռի և թվի ձևույթներ։'
  },
  {
    n: 2,
    word: 'Difícilmente',
    hy: 'Դժվարությամբ',
    parts: [{ text: 'difícil', tag: 'LEX' }, { text: 'mente', tag: 'MDS' }],
    type: 'Derivada',
    noteEs: 'Adverbio derivado del adjetivo «difícil» mediante el sufijo -mente.',
    noteHy: 'Ածանցավոր բառ (derivada)՝ դժվար (ածական) → դժվարությամբ (մակբայ)։'
  },
  {
    n: 3,
    word: 'Panaderos',
    hy: 'Հացթուխներ',
    parts: [{ text: 'pan', tag: 'LEX' }, { text: 'ader', tag: 'MDS' }, { text: 'o', tag: 'MFG' }, { text: 's', tag: 'MFN' }],
    type: 'Derivada',
    noteEs: 'Sustantivo derivado de «pan» con sufijo -ader- y flexión de género (-o) y número (-s).',
    noteHy: 'Ածանցավոր բառ (derivada)՝ pan արմատից՝ սեռի և թվի ձևույթներով։'
  },
  {
    n: 4,
    word: 'Semicírculo',
    hy: 'Կիսաշրջան',
    parts: [{ text: 'semi', tag: 'MDP' }, { text: 'círculo', tag: 'LEX' }],
    type: 'Derivada',
    noteEs: 'Derivada por prefijación: prefijo semi- (mitad) + base círculo.',
    noteHy: 'Ածանցավոր բառ (derivada)՝ semi- նախածանցով։'
  },
  {
    n: 5,
    word: 'Desconocido',
    hy: 'Անծանոթ',
    parts: [{ text: 'des', tag: 'MDP' }, { text: 'conoc', tag: 'LEX' }, { text: 'id', tag: 'MDS' }, { text: 'o', tag: 'MFG' }],
    type: 'Derivada (de base participial)',
    noteEs: 'Existe «conocido»; se añade el prefijo des-, por tanto es derivada.',
    noteHy: 'Ածանցավոր բառ (derivada), քանի որ «conocido» բառն արդեն գոյություն ունի։'
  },
  {
    n: 6,
    word: 'Superdotado',
    hy: 'Գերօժտված',
    parts: [{ text: 'super', tag: 'MDP' }, { text: 'dot', tag: 'LEX' }, { text: 'ad', tag: 'MDS' }, { text: 'o', tag: 'MFG' }],
    type: 'Derivada (de base participial)',
    noteEs: 'Existe «dotado»; se añade el prefijo super-, por tanto es derivada.',
    noteHy: 'Ածանցավոր բառ (derivada), քանի որ «dotado» բառը գոյություն ունի։'
  },
  {
    n: 7,
    word: 'Insoportable',
    hy: 'Անտանելի',
    parts: [{ text: 'in', tag: 'MDP' }, { text: 'soport', tag: 'LEX' }, { text: 'able', tag: 'MDS' }],
    type: 'Derivada',
    noteEs: 'Existe previamente «soportable», luego se añade «in-». No es parasintética.',
    noteHy: 'Ածանցավոր բառ (derivada), որովհետև «soportable»-ը գոյություն ունի առանձին։'
  },
  {
    n: 8,
    word: 'Boquiabierto',
    hy: 'Ապշած (բերանը բաց)',
    parts: [{ text: 'boqui', tag: 'LEX' }, { text: 'abierto', tag: 'LEX' }],
    type: 'Compuesta',
    noteEs: 'Formada por dos bases léxicas: boca (boqui-) + abierto.',
    noteHy: 'Բարդ բառ (compuesta)՝ boca և abierto երկու հիմքերից։'
  },
  {
    n: 9,
    word: 'Honorable',
    hy: 'Պատվարժան',
    parts: [{ text: 'honor', tag: 'LEX' }, { text: 'able', tag: 'MDS' }],
    type: 'Derivada',
    noteEs: 'Adjetivo derivado del sustantivo «honor» mediante el sufijo -able.',
    noteHy: 'Ածանցավոր բառ (derivada)՝ honor գոյականից + -able վերջածանց։'
  },
  {
    n: 10,
    word: 'Atornillar',
    hy: 'Պտուտակել',
    parts: [{ text: 'a', tag: 'MDP' }, { text: 'tornill', tag: 'LEX' }, { text: 'ar', tag: 'MDS' }],
    type: 'Parasintética',
    noteEs: 'Se forma a partir de «tornillo» incorporando simultáneamente a- y -ar (no existen *atornillo ni *tornillar).',
    noteHy: 'Պարասինթետիկ բառ (parasintética)՝ a- նախածանցը և -ar վերջածանցը միանում են միաժամանակ։'
  },
  {
    n: 11,
    word: 'Paracaidista',
    hy: 'Պարաշյուտիստ',
    parts: [{ text: 'para', tag: 'LEX' }, { text: 'caid', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }],
    type: 'Parasintética (esquema escolar)',
    noteEs: 'Según el esquema escolar del cuaderno: LEX + LEX + MDS = parasintética.',
    noteHy: 'Դպրոցական դասակարգմամբ՝ պարասինթետիկ (LEX + LEX + MDS)։'
  },
  {
    n: 12,
    word: 'Enrojecer',
    hy: 'Կարմրել',
    parts: [{ text: 'en', tag: 'MDP' }, { text: 'roj', tag: 'LEX' }, { text: 'ecer', tag: 'MDS' }],
    type: 'Parasintética',
    noteEs: 'A partir de «rojo» con prefijo en- y sufijo -ecer simultáneos (no existen *enrojo ni *rojecer).',
    noteHy: 'Պարասինթետիկ բառ (parasintética)՝ en- + roj + -ecer միաժամանակ։'
  },
  {
    n: 13,
    word: 'Desigualdad',
    hy: 'Անհավասարություն',
    parts: [{ text: 'des', tag: 'MDP' }, { text: 'igual', tag: 'LEX' }, { text: 'dad', tag: 'MDS' }],
    type: 'Derivada',
    noteEs: 'Existen tanto «desigual» como «igualdad», por lo que es derivada.',
    noteHy: 'Ածանցավոր բառ (derivada), քանի որ գոյություն ունեն desigual և igualdad բառերը։'
  },
  {
    n: 14,
    word: 'Sacacorchos',
    hy: 'Խցանահան',
    parts: [{ text: 'saca', tag: 'LEX' }, { text: 'corchos', tag: 'LEX' }],
    type: 'Compuesta',
    noteEs: 'Compuesta por verbo (saca) + sustantivo (corchos).',
    noteHy: 'Բարդ բառ (compuesta)՝ երկու արմատից։'
  },
  {
    n: 15,
    word: 'Amigas',
    hy: 'Ընկերուհիներ',
    parts: [{ text: 'amig', tag: 'LEX' }, { text: 'a', tag: 'MFG' }, { text: 's', tag: 'MFN' }],
    type: 'Simple',
    noteEs: 'Un solo lexema + morfemas flexivos de género (-a) y número (-s). Sin derivativos.',
    noteHy: 'Պարզ բառ (simple)՝ մեկ արմատ և քերականական ձևույթներ։'
  },
  {
    n: 16,
    word: 'Imposible',
    hy: 'Անհնար',
    parts: [{ text: 'im', tag: 'MDP' }, { text: 'posible', tag: 'LEX' }],
    type: 'Derivada',
    noteEs: 'Derivada por prefijación: im- (negación) + posible.',
    noteHy: 'Ածանցավոր բառ (derivada)՝ im- ժխտական նախածանցով։'
  },
  {
    n: 17,
    word: 'Pelirrojo',
    hy: 'Կարմրահեր',
    parts: [{ text: 'peli', tag: 'LEX' }, { text: 'rojo', tag: 'LEX' }],
    type: 'Compuesta',
    noteEs: 'Compuesta por sustantivo (pelo → peli-) + adjetivo (rojo).',
    noteHy: 'Բարդ բառ (compuesta)՝ pelo և rojo հիմքերից։'
  },
  {
    n: 18,
    word: 'Entristecer',
    hy: 'Տխրեցնել',
    parts: [{ text: 'en', tag: 'MDP' }, { text: 'trist', tag: 'LEX' }, { text: 'ecer', tag: 'MDS' }],
    type: 'Parasintética',
    noteEs: 'Se forma desde «triste» añadiendo simultáneamente en- y -ecer.',
    noteHy: 'Պարասինթետիկ բառ (parasintética)՝ triste-ից en- և -ecer միաժամանակ։'
  },
  {
    n: 19,
    word: 'Floristas',
    hy: 'Ծաղկավաճառներ',
    parts: [{ text: 'flor', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }, { text: 's', tag: 'MFN' }],
    type: 'Derivada',
    noteEs: 'Derivada de «flor» + sufijo -ista + morfema flexivo de número (-s).',
    noteHy: 'Ածանցավոր բառ (derivada)՝ flor + -ista վերջածանց + -s թվի ձևույթ։'
  },
  {
    n: 20,
    word: 'Releer',
    hy: 'Վերընթերցել',
    parts: [{ text: 're', tag: 'MDP' }, { text: 'leer', tag: 'LEX' }],
    type: 'Derivada',
    noteEs: 'Derivada por prefijación: prefijo re- (repetición) + verbo leer.',
    noteHy: 'Ածանցավոր բառ (derivada)՝ re- կրկնության նախածանցով։'
  }
];

// =========================================================
// 12. Examen práctico 2 — 30 preguntas · español y armenio
// =========================================================
export const EXAM_TWO = {
  id: 'exam-2',
  titleEs: 'Simulacro de examen 2 — Examen práctico',
  titleHy: 'Փորձնական քննություն 2 · 30 հարց · 1.º ESO · իսպաներեն և հայերեն',
  pointsPerQuestion: null,
  maxPoints: 30,
  buttonLabel: 'Corregir examen',
  scoringNoteEs: 'Estas preguntas sirven para repasar todos los temas juntos. Haz clic en cualquier pregunta en español para abrir su traducción al armenio.',
  scoringNoteHy: 'Այս հարցերը նախատեսված են բոլոր թեմաները միասին կրկնելու համար։ Յուրաքանչյուր հարցի վրա սեղմելով կարող ես բացել հայերեն թարգմանությունը։',
  questions: [
    { n: 1, qEs: '¿Qué estudia la morfología?', qHy: 'Ի՞նչ է ուսումնասիրում ձևաբանությունը։', options: ['A. La estructura y las formas de las palabras', 'B. Los personajes de una novela', 'C. La pronunciación de los sonidos'], correct: 0, explainEs: 'La morfología estudia la estructura interna, los componentes y las formas de las palabras.', explainHy: 'Ձևաբանությունը ուսումնասիրում է բառերի կառուցվածքը և ձևերը։' },
    { n: 2, qEs: '¿Qué tipo de morfema es «-dad» en «igualdad»?', qHy: 'Ի՞նչ ձևույթ է -dad-ը։', options: ['A. MDP', 'B. MDS', 'C. MFN'], correct: 1, explainEs: 'MDS: morfema derivativo sufijo que crea un sustantivo.', explainHy: 'MDS՝ բառակազմական վերջածանց։' },
    { n: 3, qEs: '¿Qué tipo de morfema es «in-» en «incapaz»?', qHy: 'Ի՞նչ ձևույթ է in- նախածանցը։', options: ['A. MFG', 'B. MDS', 'C. MDP'], correct: 2, explainEs: 'MDP: morfema derivativo prefijo de negación.', explainHy: 'MDP՝ բառակազմական նախածանց։' },
    { n: 4, qEs: '¿Cuál es el lexema de «panadero»?', qHy: 'Ո՞րն է panadero բառի արմատը։', options: ['A. Pan', 'B. Adero', 'C. Panad'], correct: 0, explainEs: 'El lexema común de pan, panadero, panadería es «pan».', explainHy: 'Արմատը «pan»-ն է։' },
    { n: 5, qEs: '¿Qué tipo de palabra es «desigualdad»?', qHy: 'Ի՞նչ տեսակի բառ է desigualdad-ը։', options: ['A. Compuesta', 'B. Derivada', 'C. Simple'], correct: 1, explainEs: 'Derivada (existen desigual e igualdad).', explainHy: 'Ածանցավոր բառ (derivada)։' },
    { n: 6, qEs: '¿Qué tipo de palabra es «envejecer»?', qHy: 'Ի՞նչ տեսակի բառ է envejecer-ը։', options: ['A. Simple', 'B. Compuesta', 'C. Parasintética'], correct: 2, explainEs: 'Parasintética: en- + vej + -ecer simultáneamente.', explainHy: 'Պարասինթետիկ բառ (parasintética)։' },
    { n: 7, qEs: '¿Qué tipo de palabra es «rompecabezas»?', qHy: 'Ի՞նչ տեսակի բառ է rompecabezas-ը։', options: ['A. Compuesta', 'B. Derivada', 'C. Simple'], correct: 0, explainEs: 'Compuesta: rompe + cabezas (LEX + LEX).', explainHy: 'Բարդ բառ (compuesta)։' },
    { n: 8, qEs: '¿Qué tipo de morfema es «-s» en «gatos»?', qHy: 'Ի՞նչ ձևույթ է -s-ը։', options: ['A. MDP', 'B. MFN', 'C. MDS'], correct: 1, explainEs: 'MFN: morfema flexivo de número (plural).', explainHy: 'MFN՝ թվի քերականական ձևույթ։' },
    { n: 9, qEs: '¿Qué tipo de palabra es «hermanas»?', qHy: 'Ի՞նչ տեսակի բառ է hermanas-ը։', options: ['A. Parasintética', 'B. Compuesta', 'C. Simple'], correct: 2, explainEs: 'Simple: herman (LEX) + a (MFG) + s (MFN).', explainHy: 'Պարզ բառ (simple)։' },
    { n: 10, qEs: '¿Qué categoría gramatical es «lentamente»?', qHy: 'Ո՞ր խոսքի մասն է lentamente-ն։', options: ['A. Adverbio', 'B. Adjetivo', 'C. Sustantivo'], correct: 0, explainEs: 'Adverbio de modo formado con el sufijo -mente.', explainHy: 'Մակբայ (adverbio)։' },
    { n: 11, qEs: '¿Qué es «aquellos» en «Aquellos libros son míos»?', qHy: 'Ի՞նչ խոսքի մաս է aquellos-ը։', options: ['A. Pronombre', 'B. Determinante demostrativo', 'C. Adverbio'], correct: 1, explainEs: 'Determinante demostrativo, porque acompaña al sustantivo «libros».', explainHy: 'Ցուցական որոշիչ (determinante demostrativo), քանի որ ուղեկցում է libros գոյականին։' },
    { n: 12, qEs: '¿Qué es «aquellos» en «Aquellos son míos»?', qHy: 'Ի՞նչ խոսքի մաս է aquellos-ը այս դեպքում։', options: ['A. Conjunción', 'B. Sustantivo', 'C. Pronombre demostrativo'], correct: 2, explainEs: 'Pronombre demostrativo, porque sustituye al sustantivo.', explainHy: 'Ցուցական դերանուն (pronombre demostrativo), քանի որ փոխարինում է գոյականին։' },
    { n: 13, qEs: '¿Qué tipo de nexo es «aunque»?', qHy: 'Ի՞նչ տեսակի շաղկապ է aunque-ն։', options: ['A. Concesivo', 'B. Causal', 'C. Copulativo'], correct: 0, explainEs: 'Conjunción concesiva.', explainHy: 'Զիջական շաղկապ (concesivo)։' },
    { n: 14, qEs: '¿Qué tiempo es «habían vivido»?', qHy: 'Ի՞նչ ժամանակով է habían vivido բայը։', options: ['A. Pretérito imperfecto', 'B. Pretérito pluscuamperfecto', 'C. Pretérito perfecto simple'], correct: 1, explainEs: 'Pretérito pluscuamperfecto de indicativo.', explainHy: 'Վաղակատար անցյալ (pretérito pluscuamperfecto)։' },
    { n: 15, qEs: '¿Qué persona y número tiene «escribíamos»?', qHy: 'Ի՞նչ դեմքով և թվով է escribíamos բայը։', options: ['A. Tercera singular', 'B. Segunda plural', 'C. Primera plural'], correct: 2, explainEs: 'Primera persona del plural (nosotros escribíamos).', explainHy: 'Առաջին դեմք, հոգնակի թիվ։' },
    { n: 16, qEs: '¿Qué aspecto tiene «comieron»?', qHy: 'Ի՞նչ ասպեկտ ունի comieron բայը։', options: ['A. Perfectivo', 'B. Imperfectivo', 'C. Subjuntivo'], correct: 0, explainEs: 'Perfectivo: acción completada en pretérito perfecto simple.', explainHy: 'Ավարտված ասպեկտ (perfectivo)։' },
    { n: 17, qEs: '¿Qué aspecto tiene «comían»?', qHy: 'Ի՞նչ ասպեկտ ունի comían բայը։', options: ['A. Perfectivo', 'B. Imperfectivo', 'C. Imperativo'], correct: 1, explainEs: 'Imperfectivo: acción en desarrollo sin destacar su final.', explainHy: 'Չավարտված ասպեկտ (imperfectivo)։' },
    { n: 18, qEs: '¿Qué tipo de perífrasis es «volvió a estudiar»?', qHy: 'Ի՞նչ տեսակի բայական կառույց է։', options: ['A. Obligación', 'B. Probabilidad', 'C. Reiterativa'], correct: 2, explainEs: 'Reiterativa (volver a + infinitivo indica repetición).', explainHy: 'Կրկնվող գործողություն արտահայտող (reiterativa)։' },
    { n: 19, qEs: '¿Qué tipo de perífrasis es «se puso a llorar»?', qHy: 'Ի՞նչ տեսակի բայական կառույց է։', options: ['A. Incoativa', 'B. Durativa', 'C. Modal de obligación'], correct: 0, explainEs: 'Incoativa: señala el inicio de una acción.', explainHy: 'Գործողության սկիզբն արտահայտող (incoativa)։' },
    { n: 20, qEs: '¿Qué función tiene «¡Estoy muy preocupado!»?', qHy: 'Լեզվի ո՞ր գործառույթն է։', options: ['A. Referencial', 'B. Expresiva', 'C. Fática'], correct: 1, explainEs: 'Expresiva: manifiesta preocupación (emoción).', explainHy: 'Զգացմունքային գործառույթ (expresiva)։' },
    { n: 21, qEs: '¿Qué modalidad presenta «Tal vez llegue tarde»?', qHy: 'Նախադասության ո՞ր տեսակն է։', options: ['A. Desiderativa', 'B. Exclamativa', 'C. Dubitativa'], correct: 2, explainEs: 'Dubitativa: expresa duda con «tal vez».', explainHy: 'Կասկած արտահայտող նախադասություն (dubitativa)։' },
    { n: 22, qEs: '¿Qué modalidad presenta «¿Tienes hambre?»?', qHy: 'Հարցական նախադասության ո՞ր տեսակն է։', options: ['A. Interrogativa total', 'B. Interrogativa parcial', 'C. Enunciativa'], correct: 0, explainEs: 'Interrogativa total: se responde con sí o no.', explainHy: 'Ընդհանուր հարցական (interrogativa total)՝ պատասխանվում է այո/ոչ։' },
    { n: 23, qEs: '¿Qué propiedad del texto organiza las ideas lógicamente?', qHy: 'Տեքստի ո՞ր հատկությունն է ապահովում մտքերի տրամաբանական կապը։', options: ['A. Adecuación', 'B. Coherencia', 'C. Métrica'], correct: 1, explainEs: 'Coherencia: relación lógica entre las ideas del texto.', explainHy: 'Իմաստային ամբողջականություն (coherencia)։' },
    { n: 24, qEs: '¿Qué relación tienen «flor», «florero» y «florista»?', qHy: 'Ի՞նչ կապ ունեն այս բառերը։', options: ['A. Antonimia', 'B. Campo semántico exclusivamente', 'C. Familia léxica'], correct: 2, explainEs: 'Familia léxica: comparten el mismo lexema «flor».', explainHy: 'Բառաընտանիք (familia léxica)՝ ունեն նույն flor արմատը։' },
    { n: 25, qEs: '¿Qué relación tienen «tubo» y «tuvo»?', qHy: 'Ի՞նչ կապ ունեն tubo և tuvo բառերը։', options: ['A. Homonimia: homófonas', 'B. Sinonimia', 'C. Antonimia'], correct: 0, explainEs: 'Homonimia (homófonas): suenan igual pero se escriben distinto y tienen significados diferentes.', explainHy: 'Համանունություն՝ նույնահունչ բառեր (homófonas)։' },
    { n: 26, qEs: '¿Qué narrador conoce los pensamientos de todos los personajes?', qHy: 'Ո՞ր պատմողը գիտի բոլոր հերոսների մտքերը։', options: ['A. Testigo', 'B. Omnisciente', 'C. Protagonista necesariamente'], correct: 1, explainEs: 'El narrador omnisciente conoce todo, incluidos pensamientos y sentimientos.', explainHy: 'Ամենագետ պատմող (omnisciente)։' },
    { n: 27, qEs: '¿Cuántas sílabas tiene un verso octosílabo?', qHy: 'Քանի՞ վանկ ունի octosílabo տողը։', options: ['A. Seis', 'B. Diez', 'C. Ocho'], correct: 2, explainEs: 'Un verso octosílabo tiene ocho sílabas métricas.', explainHy: 'Ութ վանկ (ocho)։' },
    { n: 28, qEs: '¿Qué rima tiene un romance tradicional en los versos pares?', qHy: 'Ի՞նչ հանգ ունեն ռոմանսի զույգ տողերը։', options: ['A. Asonante', 'B. Consonante obligatoria', 'C. Ninguna'], correct: 0, explainEs: 'Rima asonante en los versos pares y versos impares sueltos.', explainHy: 'Ձայնավորային հանգ (asonante)։' },
    { n: 29, qEs: '¿Qué figura aparece en «Una mirada dulce»?', qHy: 'Ո՞ր արտահայտչամիջոցն է։', options: ['A. Hipérbole', 'B. Sinestesia', 'C. Anáfora'], correct: 1, explainEs: 'Sinestesia: combina sensaciones de distintos sentidos (vista + gusto).', explainHy: 'Զգայությունների համադրում (sinestesia)։' },
    { n: 30, qEs: '¿Qué figura aparece en «Noche, solo pienso en la noche»?', qHy: 'Ո՞ր արտահայտչամիջոցն է։', options: ['A. Símil', 'B. Enumeración', 'C. Epanadiplosis'], correct: 2, explainEs: 'Epanadiplosis: comienza y termina con la misma palabra («noche»).', explainHy: 'Էպանադիպլոսիս (epanadiplosis)՝ նույն բառով սկսում և ավարտում է։' }
  ]
};

// =========================================================
// 13. Resumen para memorizar antes del examen (20 items)
// =========================================================
export const SUMMARY_CARDS = {
  titleEs: '13. Resumen para memorizar antes del examen',
  titleHy: 'Ամփոփում՝ քննությունից առաջ հիշելու համար',
  closingTipEs: 'En el examen es especialmente importante responder con oraciones completas usando estructuras como «Es una palabra derivada porque…», «Está formada por…», «Pertenece a esta categoría porque…», «La función del lenguaje es…».',
  closingTipHy: 'Քննության ժամանակ հատկապես կարևոր է սովորել պատասխանել ամբողջական նախադասություններով՝ օգտագործելով «Es una palabra derivada porque…», «Está formada por…», «Pertenece a esta categoría porque…», «La función del lenguaje es…» կառուցվածքները։ Այդպես աշակերտը ոչ միայն կտա ճիշտ պատասխանը, այլև կկարողանա հիմնավորել այն։',
  items: [
    { qEs: '¿Qué es LEX?', qHy: 'Ի՞նչ է LEX-ը։', aEs: 'Raíz de la palabra.', aHy: 'Բառի արմատը։' },
    { qEs: '¿Qué es MDP?', qHy: 'Ի՞նչ է MDP-ն։', aEs: 'Prefijo derivativo.', aHy: 'Բառակազմական նախածանց։' },
    { qEs: '¿Qué es MDS?', qHy: 'Ի՞նչ է MDS-ը։', aEs: 'Sufijo derivativo.', aHy: 'Բառակազմական վերջածանց։' },
    { qEs: '¿Qué es MF?', qHy: 'Ի՞նչ է MF-ը։', aEs: 'Morfema flexivo.', aHy: 'Քերականական ձևույթ։' },
    { qEs: '¿Qué es una palabra simple?', qHy: 'Ի՞նչ է պարզ բառը։', aEs: 'Un lexema, con o sin flexión.', aHy: 'Մեկ արմատ՝ քերականական ձևույթով կամ առանց դրա։' },
    { qEs: '¿Qué es una palabra derivada?', qHy: 'Ի՞նչ է ածանցավոր բառը։', aEs: 'Base + prefijo o sufijo.', aHy: 'Հիմք + նախածանց կամ վերջածանց։' },
    { qEs: '¿Qué es una palabra compuesta?', qHy: 'Ի՞նչ է բարդ բառը։', aEs: 'Dos o más bases léxicas.', aHy: 'Երկու կամ ավելի բառային հիմքեր։' },
    { qEs: '¿Qué es una parasintética?', qHy: 'Ի՞նչ է պարասինթետիկ բառը։', aEs: 'Combinación simultánea de elementos formativos.', aHy: 'Բառակազմական տարրերի միաժամանակյա համադրում։' },
    { qEs: '¿Qué es el aspecto perfectivo?', qHy: 'Ի՞նչ է ավարտված ասպեկտը։', aEs: 'Acción presentada como un todo o como completada.', aHy: 'Գործողությունը ներկայացվում է որպես ավարտված ամբողջություն։' },
    { qEs: '¿Qué es el aspecto imperfectivo?', qHy: 'Ի՞նչ է չավարտված ասպեկտը։', aEs: 'Acción sin destacar su final.', aHy: 'Գործողություն՝ առանց ավարտն ընդգծելու։' },
    { qEs: '¿Qué es una perífrasis verbal?', qHy: 'Ի՞նչ է բայական կառույցը։', aEs: 'Auxiliar + forma no personal.', aHy: 'Օժանդակ բայ + անդեմ բայական ձև։' },
    { qEs: '¿Qué es un determinante?', qHy: 'Ի՞նչ է որոշիչը։', aEs: 'Acompaña y concreta al sustantivo.', aHy: 'Ուղեկցում և հստակեցնում է գոյականը։' },
    { qEs: '¿Qué es un pronombre?', qHy: 'Ի՞նչ է դերանունը։', aEs: 'Puede sustituir a un grupo nominal.', aHy: 'Կարող է փոխարինել անվանական բառակապակցությանը։' },
    { qEs: '¿Qué es la polisemia?', qHy: 'Ի՞նչ է բազմիմաստությունը։', aEs: 'Una palabra con varios significados relacionados.', aHy: 'Մեկ բառ՝ մի քանի փոխկապակցված իմաստներով։' },
    { qEs: '¿Qué es una acotación?', qHy: 'Ի՞նչ է acotación-ը։', aEs: 'Indicación escénica del autor.', aHy: 'Հեղինակի բեմական ցուցում։' },
    { qEs: '¿Qué es una sinalefa?', qHy: 'Ի՞նչ է սինալեֆան։', aEs: 'Unión de vocales contiguas en una sílaba métrica.', aHy: 'Հարակից ձայնավորների միավորում մեկ բանաստեղծական վանկում։' },
    { qEs: '¿Qué es un romance?', qHy: 'Ի՞նչ է ռոմանսը։', aEs: 'Poema tradicional octosílabo con rima asonante en los pares.', aHy: 'Ութվանկանի ավանդական բանաստեղծություն՝ զույգ տողերում ձայնավորային հանգով։' },
    { qEs: '¿Qué es la metáfora?', qHy: 'Ի՞նչ է փոխաբերությունը։', aEs: 'Identificación figurada entre dos realidades.', aHy: 'Երկու իրողությունների փոխաբերական նույնացում։' },
    { qEs: '¿Qué es la anáfora?', qHy: 'Ի՞նչ է անաֆորան։', aEs: 'Repetición al principio de segmentos sucesivos.', aHy: 'Բառի կրկնություն հաջորդական հատվածների սկզբում։' },
    { qEs: '¿Qué es la epanadiplosis?', qHy: 'Ի՞նչ է էպանադիպլոսիսը։', aEs: 'Repetición al principio y al final de un segmento.', aHy: 'Նույն բառի կրկնություն հատվածի սկզբում և վերջում։' }
  ]
};

// =========================================================
// Interactive Armenian -> Spanish (Հայերեն → Իսպաներեն) Trainer Deck
// =========================================================
export const HY_TO_ES_DECK = [
  // Comunicación y funciones
  { cat: 'Comunicación', hy: 'Տեղեկատվական գործառույթ', es: 'Función referencial o representativa', hint: 'Madrid es la capital de España.' },
  { cat: 'Comunicación', hy: 'Զգացմունքային գործառույթ', es: 'Función expresiva o emotiva', hint: '¡Estoy muy contento!' },
  { cat: 'Comunicación', hy: 'Ներգործական գործառույթ', es: 'Función apelativa o conativa', hint: 'Cierra la puerta, por favor.' },
  { cat: 'Comunicación', hy: 'Հաղորդակցական կապի պահպանման գործառույթ', es: 'Función fática', hint: '¿Me escuchas?' },
  { cat: 'Comunicación', hy: 'Մետալեզվական գործառույթ', es: 'Función metalingüística', hint: '«Casa» es un sustantivo.' },
  { cat: 'Comunicación', hy: 'Գեղարվեստական գործառույթ', es: 'Función poética', hint: 'Tus ojos son dos estrellas.' },
  { cat: 'Comunicación', hy: 'Ուղարկող / Ստացող', es: 'Emisor / Receptor', hint: 'Elementos de la comunicación' },
  { cat: 'Comunicación', hy: 'Հաղորդագրություն / Հաղորդման միջոց / Կոդ / Համատեքստ', es: 'Mensaje / Canal / Código / Contexto', hint: 'Elementos de la comunicación' },
  { cat: 'Comunicación', hy: 'Համապատասխանություն / Իմաստային ամբողջականություն / Կապակցվածություն', es: 'Adecuación / Coherencia / Cohesión', hint: 'Propiedades del texto' },
  { cat: 'Comunicación', hy: 'Ցանկություն արտահայտող նախադասություն', es: 'Oración desiderativa', hint: 'Ojalá apruebe el examen.' },
  { cat: 'Comunicación', hy: 'Կասկած արտահայտող նախադասություն', es: 'Oración dubitativa', hint: 'Quizás venga mañana.' },
  { cat: 'Comunicación', hy: 'Հրամայական նախադասություն', es: 'Oración exhortativa o imperativa', hint: 'Abre el libro.' },

  // Morfología y formación de palabras
  { cat: 'Morfología', hy: 'Բառի արմատ', es: 'Lexema (LEX)', hint: 'pan- en panadero' },
  { cat: 'Morfología', hy: 'Բառակազմական նախածանց', es: 'Morfema derivativo prefijo (MDP)', hint: 'des- en desleal' },
  { cat: 'Morfología', hy: 'Բառակազմական վերջածանց', es: 'Morfema derivativo sufijo (MDS)', hint: '-ista en florista' },
  { cat: 'Morfología', hy: 'Քերականական ձևույթ (սեռի / թվի)', es: 'Morfema flexivo (MF · MFG / MFN)', hint: 'niñ + a + s' },
  { cat: 'Morfología', hy: 'Պարզ բառ', es: 'Palabra simple', hint: 'Sol, flores, niñas' },
  { cat: 'Morfología', hy: 'Ածանցավոր բառ', es: 'Palabra derivada', hint: 'Florista, desleal, insoportable' },
  { cat: 'Morfología', hy: 'Բարդ բառ', es: 'Palabra compuesta', hint: 'Sacacorchos, abrelatas, girasol' },
  { cat: 'Morfología', hy: 'Պարասինթետիկ բառ', es: 'Palabra parasintética', hint: 'Enrojecer, aterrizar, atornillar' },
  { cat: 'Morfología', hy: 'Պտուտակել', es: 'Atornillar', hint: 'a + tornill + ar (Parasintética)' },
  { cat: 'Morfología', hy: 'Կարմրել', es: 'Enrojecer', hint: 'en + roj + ecer (Parasintética)' },
  { cat: 'Morfología', hy: 'Վայրէջք կատարել', es: 'Aterrizar', hint: 'a + terr + izar (Parasintética)' },
  { cat: 'Morfología', hy: 'Անտանելի', es: 'Insoportable', hint: 'in + soport + able (Derivada)' },
  { cat: 'Morfología', hy: 'Ապշած, բերանը բաց', es: 'Boquiabierto', hint: 'boqui + abierto (Compuesta)' },
  { cat: 'Morfología', hy: 'Խցանահան', es: 'Sacacorchos', hint: 'saca + corchos (Compuesta)' },
  { cat: 'Morfología', hy: 'Պահածոյի բացիչ', es: 'Abrelatas', hint: 'abre + latas (Compuesta)' },
  { cat: 'Morfología', hy: 'Կիսաշրջան', es: 'Semicírculo', hint: 'semi + círculo (Derivada)' },
  { cat: 'Morfología', hy: 'Պարաշյուտիստ', es: 'Paracaidista', hint: 'para + caid + ista (Parasintética escolar)' },

  // Gramática y verbos
  { cat: 'Gramática', hy: 'Գոյական / Ածական / Բայ / Մակբայ', es: 'Sustantivo / Adjetivo / Verbo / Adverbio', hint: 'Categorías gramaticales' },
  { cat: 'Gramática', hy: 'Որոշիչ / Դերանուն / Նախդիր / Շաղկապ', es: 'Determinante / Pronombre / Preposición / Conjunción', hint: 'Categorías gramaticales' },
  { cat: 'Gramática', hy: 'Վերացական գոյական / Հավաքական գոյական', es: 'Sustantivo abstracto / Sustantivo colectivo', hint: 'amor, felicidad / bosque, rebaño' },
  { cat: 'Gramática', hy: 'Բացարձակ գերադրական աստիճան', es: 'Superlativo absoluto', hint: 'Altísimo' },
  { cat: 'Gramática', hy: 'Սահմանական / Ստորադասական / Հրամայական եղանակ', es: 'Indicativo / Subjuntivo / Imperativo', hint: 'Modos verbales' },
  { cat: 'Gramática', hy: 'Ավարտված ասպեկտ / Չավարտված ասպեկտ', es: 'Aspecto perfectivo / Aspecto imperfectivo', hint: 'Cantó vs Cantaba' },
  { cat: 'Gramática', hy: 'Ներգործական սեռ / Կրավորական սեռ', es: 'Voz activa / Voz pasiva', hint: 'Pedro escribe / La carta es escrita' },
  { cat: 'Gramática', hy: 'Բայական կառույց (պարտավորություն)', es: 'Perífrasis verbal modal de obligación', hint: 'Tengo que estudiar.' },
  { cat: 'Gramática', hy: 'Սովորում եմ / Սովորել եմ / Սովորում էի / Սովորեցի', es: 'Estudio / He estudiado / Estudiaba / Estudié', hint: 'Tiempos verbales' },

  // Semántica y Literatura
  { cat: 'Semántica y Literatura', hy: 'Հոմանիշներ / Հականիշներ', es: 'Sinonimia / Antonimia', hint: 'feliz–contento / alto–bajo' },
  { cat: 'Semántica y Literatura', hy: 'Բազմիմաստություն / Համանունություն', es: 'Polisemia / Homonimia', hint: 'hoja / hola–ola' },
  { cat: 'Semántica y Literatura', hy: 'Իմաստային դաշտ / Բառերի ընտանիք', es: 'Campo semántico / Familia léxica', hint: 'fútbol–tenis / flor–florista' },
  { cat: 'Semántica y Literatura', hy: 'Ուղղակի իմաստ / Փոխաբերական իմաստ', es: 'Denotación / Connotación', hint: 'El león vive en África / Pedro es un león' },
  { cat: 'Semántica y Literatura', hy: 'Պատմողական / Քնարական / Դրամատիկական ժանր', es: 'Género narrativo / lírico / dramático', hint: 'Géneros literarios' },
  { cat: 'Semántica y Literatura', hy: 'Հեղինակի բեմական ցուցումներ', es: 'Acotaciones teatrales', hint: '(Pedro abre la puerta y sale.)' },
  { cat: 'Semántica y Literatura', hy: 'Փոխաբերություն / Համեմատություն', es: 'Metáfora / Símil', hint: 'Tus ojos son estrellas / Corre como el viento' },
  { cat: 'Semántica y Literatura', hy: 'Անձնավորում / Չափազանցություն', es: 'Personificación / Hipérbole', hint: 'El viento susurra / Te he llamado mil veces' },
  { cat: 'Semántica y Literatura', hy: 'Սկզբնային կրկնություն / Նույն բառով սկսել և ավարտել', es: 'Anáfora / Epanadiplosis', hint: 'Aquí sueño, aquí vivo / Verde que te quiero verde' },
  { cat: 'Semántica y Literatura', hy: 'Զգայությունների համադրում / Հակադրություն / Պարադոքս', es: 'Sinestesia / Antítesis / Paradoja', hint: 'Voz dulce / Amor–olvido / Solo sé que no sé nada' },
  { cat: 'Semántica y Literatura', hy: 'Հարակից ձայնավորների միավորում մեկ վանկում', es: 'Sinalefa', hint: 'La lu-na_es-tá bri-llan-te' },
  { cat: 'Semántica y Literatura', hy: 'Ութվանկանի տողեր՝ զույգ տողերում ձայնավորային հանգով', es: 'El romance', hint: '8– / 8a / 8– / 8a' }
];
