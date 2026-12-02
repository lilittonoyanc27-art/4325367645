// Guide 1: Preparación para el examen de Lengua Castellana – 1.º ESO
// Complete curriculum data: Parts I–IV (Theory, Word Formation, Semantics, Literature),
// Part V (40 Exam Questions with detailed answers), Part VI (20-Question Mock Exam).

export const CORE_INTRO = {
  titleEs: 'Preparación para el examen de Lengua Castellana – 1.º ESO',
  titleHy: 'Իսպաներենի քննության նախապատրաստություն – 7-րդ դասարան',
  paragraphs: [
    {
      es: 'Según los temas indicados en el cuaderno, para preparar el examen es necesario estudiar la comunicación, la gramática, la formación de palabras, el análisis morfológico de los verbos y la literatura.',
      hy: 'Ըստ տետրում նշված թեմաների՝ քննությանը պատրաստվելու համար անհրաժեշտ է ուսումնասիրել հաղորդակցությունը, քերականությունը, բառերի կազմությունը, բայերի ձևաբանական վերլուծությունը և գրականությունը։'
    },
    {
      es: 'Primero estudiaremos la teoría (Teoría), después aparte la formación de palabras (LEX, MDP, MDS, MF, palabras simples, derivadas, compuestas y parasintéticas) y, al final, las preguntas y respuestas del examen.',
      hy: 'Սկզբում ուսումնասիրենք տեսությունը՝ Teoría, այնուհետև առանձին՝ բառերի կազմությունը՝ LEX, MDP, MDS, MF, palabras simples, derivadas, compuestas y parasintéticas, իսկ վերջում՝ քննության հարցերն ու պատասխանները։'
    }
  ]
};

export const CORE_SECTIONS = [
  // =========================================================
  // PARTE I. TEORÍA — ՏԵՍՈՒԹՅՈՒՆ
  // =========================================================
  {
    id: 'c-1',
    part: 'PARTE I',
    partTitleEs: 'PARTE I. TEORÍA',
    partTitleHy: 'ՄԱՍ I. ՏԵՍՈՒԹՅՈՒՆ',
    tabGroup: 'teoria',
    num: '1',
    titleEs: 'Funciones del lenguaje',
    titleHy: 'Լեզվի գործառույթները',
    blocks: [
      {
        type: 'bi',
        es: 'Las funciones del lenguaje son las diferentes finalidades con las que utilizamos el lenguaje.',
        hy: 'Լեզվի գործառույթները ցույց են տալիս, թե ինչ նպատակով ենք մենք օգտագործում լեզուն՝ տեղեկացնելու, զգացմունք արտահայտելու, հարցնելու, հրահանգելու և այլն։'
      },
      {
        type: 'table',
        headers: ['Función', 'Հայերեն', 'Finalidad'],
        hyCols: [1],
        rows: [
          ['Referencial o representativa', 'Տեղեկատվական', { es: 'Transmitir información objetiva.', hy: 'Տեղեկություն հաղորդել' }],
          ['Expresiva o emotiva', 'Զգացմունքային', { es: 'Expresar sentimientos y emociones.', hy: 'Զգացմունք արտահայտել' }],
          ['Apelativa o conativa', 'Ներգործական', { es: 'Influir en el receptor.', hy: 'Ազդել դիմացինի վրա' }],
          ['Fática', 'Հաղորդակցական կապի պահպանման', { es: 'Comprobar o mantener la comunicación.', hy: 'Ստուգել կամ պահպանել կապը' }],
          ['Metalingüística', 'Մետալեզվական', { es: 'Hablar sobre la propia lengua.', hy: 'Խոսել հենց լեզվի մասին' }],
          ['Poética', 'Գեղարվեստական', { es: 'Expresar el mensaje de forma bella y artística.', hy: 'Գեղեցիկ և արտահայտիչ ձևով հաղորդել միտքը' }]
        ]
      },
      { type: 'subheading', titleEs: 'A. Función referencial', titleHy: 'Ա. Տեղեկատվական գործառույթ' },
      {
        type: 'bi',
        es: 'Se utiliza para transmitir información de manera objetiva.',
        hy: 'Օգտագործվում է օբյեկտիվ տեղեկություն հաղորդելու համար։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Madrid es la capital de España.', hy: 'Մադրիդը Իսպանիայի մայրաքաղաքն է։' },
          { es: 'El examen empieza a las nueve.', hy: 'Քննությունը սկսվում է ժամը իննին։' },
          { es: 'La Tierra gira alrededor del Sol.', hy: 'Երկիրը պտտվում է Արեգակի շուրջը։' }
        ]
      },
      { type: 'subheading', titleEs: 'B. Función expresiva', titleHy: 'Բ. Զգացմունքային գործառույթ' },
      {
        type: 'bi',
        es: 'Se utiliza para expresar sentimientos, emociones y estados de ánimo.',
        hy: 'Օգտագործվում է զգացմունքներ և տրամադրություն արտահայտելու համար։'
      },
      {
        type: 'examples',
        items: [
          { es: '¡Estoy muy contento!', hy: 'Ես շատ ուրախ եմ։' },
          { es: 'Me da miedo la oscuridad.', hy: 'Ես վախենում եմ մթությունից։' },
          { es: '¡Qué tristeza!', hy: 'Ի՜նչ տխրություն։' }
        ]
      },
      { type: 'subheading', titleEs: 'C. Función apelativa', titleHy: 'Գ. Ներգործական գործառույթ' },
      {
        type: 'bi',
        es: 'El emisor intenta provocar una reacción en el receptor.',
        hy: 'Խոսողը ցանկանում է, որ դիմացինը որևէ գործողություն կատարի կամ արձագանքի։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Cierra la puerta, por favor.', hy: 'Փակիր դուռը, խնդրում եմ։' },
          { es: 'Estudia para el examen.', hy: 'Սովորիր քննության համար։' },
          { es: '¿Puedes ayudarme?', hy: 'Կարո՞ղ ես օգնել ինձ։' }
        ]
      },
      { type: 'subheading', titleEs: 'D. Función fática', titleHy: 'Դ. Հաղորդակցական կապի պահպանման գործառույթ' },
      {
        type: 'bi',
        es: 'Sirve para iniciar, mantener, comprobar o finalizar la comunicación.',
        hy: 'Օգտագործվում է հաղորդակցությունը սկսելու, շարունակելու, ստուգելու կամ ավարտելու համար։'
      },
      {
        type: 'examples',
        items: [
          { es: '¿Me escuchas?', hy: 'Լսո՞ւմ ես ինձ։' },
          { es: '¿Hola? ¿Estás ahí?', hy: 'Ալո՞, այստե՞ղ ես։' },
          { es: 'Hasta mañana.', hy: 'Մինչև վաղը։' }
        ]
      },
      { type: 'subheading', titleEs: 'E. Función metalingüística', titleHy: 'Ե. Մետալեզվական գործառույթ' },
      {
        type: 'bi',
        es: 'Se utiliza cuando hablamos del propio lenguaje.',
        hy: 'Օգտագործվում է, երբ խոսում ենք լեզվի, բառերի կամ քերականության մասին։'
      },
      {
        type: 'examples',
        items: [
          { es: '«Casa» es un sustantivo.', hy: '«Casa»-ն գոյական է։' },
          { es: 'El verbo «vivir» pertenece a la tercera conjugación.', hy: '«Vivir» բայը պատկանում է երրորդ խոնարհմանը։' }
        ]
      },
      { type: 'subheading', titleEs: 'F. Función poética', titleHy: 'Զ. Գեղարվեստական գործառույթ' },
      {
        type: 'bi',
        es: 'Se centra en la forma del mensaje y utiliza el lenguaje de manera artística.',
        hy: 'Ուշադրությունը կենտրոնանում է հաղորդագրության գեղարվեստական ձևի վրա։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Tus ojos son dos estrellas.', hy: 'Քո աչքերը երկու աստղ են։' },
          { es: 'El viento susurraba entre los árboles.', hy: 'Քամին շշնջում էր ծառերի միջև։' }
        ]
      }
    ]
  },

  {
    id: 'c-2',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '2',
    titleEs: 'Elementos de la comunicación',
    titleHy: 'Հաղորդակցության տարրերը',
    blocks: [
      {
        type: 'bi',
        es: 'La comunicación es el proceso mediante el cual se transmite información entre un emisor y un receptor.',
        hy: 'Հաղորդակցությունը տեղեկատվության փոխանցման գործընթաց է՝ ուղարկողի և ստացողի միջև։'
      },
      {
        type: 'table',
        headers: ['Elemento', 'Հայերեն', 'Explicación'],
        hyCols: [1],
        rows: [
          ['Emisor', 'Ուղարկող', { es: 'Persona que transmite el mensaje.', hy: 'Անձը, որը փոխանցում է հաղորդագրությունը։' }],
          ['Receptor', 'Ստացող', { es: 'Persona que recibe el mensaje.', hy: 'Անձը, որը ստանում է հաղորդագրությունը։' }],
          ['Mensaje', 'Հաղորդագրություն', { es: 'Información que se transmite.', hy: 'Տեղեկությունը, որը փոխանցվում է։' }],
          ['Canal', 'Հաղորդման միջոց', { es: 'Medio por el que se transmite el mensaje.', hy: 'Միջոցը, որով փոխանցվում է հաղորդագրությունը։' }],
          ['Código', 'Կոդ', { es: 'Sistema de signos utilizado.', hy: 'Օգտագործվող նշանների համակարգը։' }],
          ['Contexto', 'Համատեքստ', { es: 'Circunstancias en las que se produce la comunicación.', hy: 'Պայմանները, որոնցում տեղի է ունենում հաղորդակցությունը։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Ejemplo para el examen', titleHy: 'Քննության օրինակ' },
      {
        type: 'bi',
        es: 'La profesora envía un mensaje a Pablo por WhatsApp: «Mañana tenemos examen».',
        hy: 'Ուսուցչուհին WhatsApp-ով Պաբլոյին հաղորդագրություն է ուղարկում. «Վաղը քննություն ունենք»։'
      },
      {
        type: 'qaTable',
        items: [
          { qEs: '¿Quién es el emisor?', qHy: 'Ո՞վ է ուղարկողը։', aEs: 'La profesora.', aHy: 'Ուսուցչուհին։' },
          { qEs: '¿Quién es el receptor?', qHy: 'Ո՞վ է ստացողը։', aEs: 'Pablo.', aHy: 'Պաբլոն։' },
          { qEs: '¿Cuál es el mensaje?', qHy: 'Ո՞րն է հաղորդագրությունը։', aEs: 'Mañana tenemos examen.', aHy: 'Վաղը քննություն ունենք։' },
          { qEs: '¿Cuál es el canal?', qHy: 'Ո՞րն է հաղորդման միջոցը։', aEs: 'WhatsApp, como medio digital.', aHy: 'WhatsApp-ը՝ որպես թվային միջոց։' },
          { qEs: '¿Cuál es el código?', qHy: 'Ո՞րն է կոդը։', aEs: 'La lengua española.', aHy: 'Իսպաներենը։' },
          { qEs: '¿Cuál es el contexto?', qHy: 'Ո՞րն է համատեքստը։', aEs: 'La preparación de un examen escolar.', aHy: 'Դպրոցական քննության նախապատրաստությունը։' }
        ]
      }
    ]
  },

  {
    id: 'c-3',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '3',
    titleEs: 'Modalidades oracionales',
    titleHy: 'Նախադասությունների տեսակներն ըստ խոսողի նպատակի',
    blocks: [
      {
        type: 'bi',
        es: 'Las modalidades oracionales expresan la intención del hablante.',
        hy: 'Նախադասությունների այս տեսակները ցույց են տալիս խոսողի նպատակը՝ տեղեկացնել, հարցնել, հրամայել, ցանկություն կամ կասկած արտահայտել։'
      },
      {
        type: 'table',
        headers: ['Modalidad', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Enunciativa afirmativa', 'Հաստատական պատմողական', { es: 'Pedro estudia mucho.', hy: 'Պեդրոն շատ է սովորում։' }],
          ['Enunciativa negativa', 'Ժխտական պատմողական', { es: 'Pedro no estudia.', hy: 'Պեդրոն չի սովորում։' }],
          ['Interrogativa', 'Հարցական', { es: '¿Dónde vive Pedro?', hy: 'Որտե՞ղ է ապրում Պեդրոն։' }],
          ['Exclamativa', 'Բացականչական', { es: '¡Qué bonito!', hy: 'Ի՜նչ գեղեցիկ է։' }],
          ['Exhortativa o imperativa', 'Հրամայական', { es: 'Abre el libro.', hy: 'Բացիր գիրքը։' }],
          ['Desiderativa', 'Ցանկություն արտահայտող', { es: 'Ojalá apruebe el examen.', hy: 'Երանի թե հանձնեմ քննությունը։' }],
          ['Dubitativa', 'Կասկած արտահայտող', { es: 'Quizás venga mañana.', hy: 'Գուցե վաղը գա։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Interrogativas directas e indirectas', titleHy: 'Ուղղակի և անուղղակի հարցականներ' },
      {
        type: 'examples',
        items: [
          { es: '¿Dónde está el libro? (Directa)', hy: 'Որտե՞ղ է գիրքը։ (Ուղղակի)' },
          { es: 'No sé dónde está el libro. (Indirecta)', hy: 'Չգիտեմ՝ որտեղ է գիրքը։ (Անուղղակի)' }
        ]
      },
      {
        type: 'note',
        titleEs: '¿Cómo distinguirlas en el examen? Fíjate en la intención de la oración:',
        titleHy: 'Ինչպե՞ս տարբերել քննության ժամանակ։ Ուշադրություն դարձրու նախադասության նպատակին։',
        items: [
          { es: 'Ojalá → deseo (desiderativa)', hy: 'ցանկություն' },
          { es: 'Quizás, tal vez → duda (dubitativa)', hy: 'հաճախ կասկած' },
          { es: '¡Qué bonito! → exclamación (exclamativa)', hy: 'բացականչություն' },
          { es: 'Ven aquí → orden (imperativa)', hy: 'հրաման' },
          { es: '¿Cómo estás? → pregunta (interrogativa)', hy: 'հարց' }
        ]
      }
    ]
  },

  {
    id: 'c-4',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '4',
    titleEs: 'Tema 1. La comunicación y los textos',
    titleHy: 'Հաղորդակցությունը և տեքստերը',
    blocks: [
      { type: 'subheading', titleEs: '¿Qué es un texto?', titleHy: 'Ի՞նչ է տեքստը։' },
      {
        type: 'bi',
        es: 'Un texto es una unidad de comunicación que transmite un mensaje completo y tiene sentido en una situación determinada.',
        hy: 'Տեքստը հաղորդակցության միավոր է, որը փոխանցում է ամբողջական և իմաստալից հաղորդագրություն։'
      },
      { type: 'subheading', titleEs: 'Propiedades del texto', titleHy: 'Տեքստի հատկությունները' },
      {
        type: 'table',
        headers: ['Propiedad', 'Español', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Adecuación', 'Se adapta a la situación comunicativa.', 'Համապատասխանում է հաղորդակցության իրավիճակին։'],
          ['Coherencia', 'Las ideas tienen sentido y están organizadas.', 'Մտքերը տրամաբանորեն կապված են։'],
          ['Cohesión', 'Las partes del texto están conectadas lingüísticamente.', 'Տեքստի մասերը լեզվական միջոցներով կապված են միմյանց։']
        ]
      },
      { type: 'subheading', titleEs: 'Tipos de textos', titleHy: 'Տեքստերի տեսակները' },
      {
        type: 'table',
        headers: ['Tipo', 'Հայերեն', 'Características'],
        hyCols: [1],
        rows: [
          ['Narrativo', 'Պատմողական', { es: 'Cuenta acontecimientos.', hy: 'Պատմում է իրադարձությունների մասին։' }],
          ['Descriptivo', 'Նկարագրական', { es: 'Describe personas, objetos o lugares.', hy: 'Նկարագրում է մարդկանց, առարկաներ կամ վայրեր։' }],
          ['Dialogado', 'Երկխոսական', { es: 'Presenta una conversación.', hy: 'Ներկայացնում է զրույց։' }],
          ['Expositivo', 'Բացատրական', { es: 'Explica e informa sobre un tema.', hy: 'Բացատրում և տեղեկացնում է որևէ թեմայի մասին։' }],
          ['Argumentativo', 'Փաստարկային', { es: 'Defiende una opinión mediante argumentos.', hy: 'Պաշտպանում է կարծիք փաստարկների միջոցով։' }],
          ['Instructivo', 'Հրահանգային', { es: 'Indica los pasos que se deben seguir.', hy: 'Ցույց է տալիս քայլերը, որոնք պետք է կատարել։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Ejemplos', titleHy: 'Օրինակներ' },
      {
        type: 'examples',
        items: [
          { tag: 'Narrativo', es: 'Ayer Marcos salió de casa y encontró un perro perdido.', hy: 'Երեկ Մարկոսը դուրս եկավ տնից և գտավ կորած շուն։' },
          { tag: 'Descriptivo', es: 'La casa era grande, blanca y tenía un jardín precioso.', hy: 'Տունը մեծ էր, սպիտակ և ուներ գեղեցիկ այգի։' },
          { tag: 'Argumentativo', es: 'Creo que practicar deporte es importante porque mejora la salud.', hy: 'Կարծում եմ, որ սպորտով զբաղվելը կարևոր է, քանի որ այն բարելավում է առողջությունը։' },
          { tag: 'Instructivo', es: 'Abre el libro, lee el texto y responde a las preguntas.', hy: 'Բացիր գիրքը, կարդա տեքստը և պատասխանիր հարցերին։' }
        ]
      }
    ]
  },

  {
    id: 'c-5',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '5',
    titleEs: 'Tema 6. La lengua como sistema',
    titleHy: 'Լեզուն որպես համակարգ',
    blocks: [
      {
        type: 'bi',
        es: 'La lengua es un sistema organizado de signos y reglas que permite la comunicación entre las personas.',
        hy: 'Լեզուն նշանների և կանոնների կազմակերպված համակարգ է, որը մարդկանց հնարավորություն է տալիս հաղորդակցվել։'
      },
      { type: 'subheading', titleEs: 'Unidades de la lengua', titleHy: 'Լեզվի միավորները' },
      {
        type: 'table',
        headers: ['Español', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Fonema', 'Հնչույթ', '/p/, /m/, /s/'],
          ['Morfema', 'Ձևույթ', '-s, -ista, des-'],
          ['Palabra', 'Բառ', { es: 'Casa, estudiante', hy: 'Տուն, ուսանող' }],
          ['Sintagma', 'Բառակապակցություն', { es: 'La casa blanca', hy: 'Սպիտակ տունը' }],
          ['Oración', 'Նախադասություն', { es: 'Pedro estudia español.', hy: 'Պեդրոն իսպաներեն է սովորում։' }],
          ['Texto', 'Տեքստ', { es: 'Un cuento, una noticia', hy: 'Հեքիաթ, լուր' }]
        ]
      },
      { type: 'subheading', titleEs: 'Niveles de la lengua', titleHy: 'Լեզվի մակարդակները' },
      {
        type: 'table',
        headers: ['Nivel', 'Qué estudia'],
        rows: [
          [{ es: 'Fonológico', hy: 'Հնչյունաբանական' }, { es: 'Los fonemas y los sonidos.', hy: 'Հնչույթները' }],
          [{ es: 'Morfológico', hy: 'Ձևաբանական' }, { es: 'La estructura y las formas de las palabras.', hy: 'Բառերի կառուցվածքը և ձևերը' }],
          [{ es: 'Sintáctico', hy: 'Շարահյուսական' }, { es: 'La relación de las palabras en la oración.', hy: 'Բառերի կապը նախադասության մեջ' }],
          [{ es: 'Semántico', hy: 'Իմաստաբանական' }, { es: 'El significado de palabras y expresiones.', hy: 'Բառերի և արտահայտությունների իմաստը' }],
          [{ es: 'Textual', hy: 'Տեքստային' }, { es: 'La estructura del texto.', hy: 'Տեքստի կառուցվածքը' }]
        ]
      },
      {
        type: 'note',
        titleEs: 'Ejemplo: Las niñas pequeñas estudian español.',
        titleHy: 'Օրինակ՝ Փոքրիկ աղջիկները իսպաներեն են սովորում։',
        items: [
          { es: 'Morfología: niñas — sustantivo, femenino, plural.', hy: 'Ձևաբանություն՝ niñas — գոյական, իգական սեռ, հոգնակի։' },
          { es: 'Sintaxis: Las niñas pequeñas — sujeto.', hy: 'Շարահյուսություն՝ Las niñas pequeñas — ենթակա։' },
          { es: 'Semántica: estudiar — aprender.', hy: 'Իմաստաբանություն՝ սովորել։' }
        ]
      }
    ]
  },

  {
    id: 'c-6',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '6',
    titleEs: 'Categorías gramaticales',
    titleHy: 'Խոսքի մասերը',
    blocks: [
      {
        type: 'bi',
        es: 'En español distinguimos nueve categorías gramaticales principales.',
        hy: 'Իսպաներենում առանձնացնում ենք խոսքի ինը հիմնական մասեր։'
      },
      {
        type: 'table',
        headers: ['Categoría', 'Հայերեն', 'Ejemplos'],
        hyCols: [1],
        rows: [
          ['Sustantivo', 'Գոյական', { es: 'casa, niño, amor', hy: 'տուն, երեխա, սեր' }],
          ['Adjetivo', 'Ածական', { es: 'bonito, inteligente', hy: 'գեղեցիկ, խելացի' }],
          ['Verbo', 'Բայ', { es: 'estudiar, vivir', hy: 'սովորել, ապրել' }],
          ['Adverbio', 'Մակբայ', { es: 'ayer, bien, aquí', hy: 'երեկ, լավ, այստեղ' }],
          ['Determinante', 'Որոշիչ', { es: 'el, mi, este', hy: 'որոշյալ հոդ, իմ, այս' }],
          ['Pronombre', 'Դերանուն', { es: 'yo, tú, ella', hy: 'ես, դու, նա' }],
          ['Preposición', 'Նախդիր', { es: 'de, con, para', hy: '-ի/մասին, հետ, համար' }],
          ['Conjunción', 'Շաղկապ', { es: 'y, pero, porque', hy: 'և, բայց, որովհետև' }],
          ['Interjección', 'Ձայնարկություն', { es: '¡Ay!, ¡Uf!', hy: 'Ա՜յ, Ու՜ֆ' }]
        ]
      },
      { type: 'subheading', titleEs: 'Palabras variables e invariables', titleHy: 'Փոփոխվող և չփոփոխվող բառեր' },
      {
        type: 'bi',
        es: 'Palabras variables: Pueden cambiar de género, número, persona, tiempo, etc., según su categoría. Sustantivos, adjetivos, determinantes, pronombres y verbos. Ejemplo: niño → niña → niños → niñas.',
        hy: 'Փոփոխվող բառեր. Կարող են փոփոխվել ըստ սեռի, թվի, դեմքի, ժամանակի և այլն։ Գոյականներ, ածականներ, որոշիչներ, դերանուններ և բայեր։ Օրինակ՝ niño → niña → niños → niñas։'
      },
      {
        type: 'bi',
        es: 'Palabras invariables: No presentan flexión de género, número o persona. Adverbios, preposiciones, conjunciones e interjecciones. Ejemplo: ayer, pero, con, aquí.',
        hy: 'Չփոփոխվող բառեր. Չեն ունենում սեռի, թվի կամ դեմքի փոփոխություն։ Մակբայներ, նախդիրներ, շաղկապներ և ձայնարկություններ։ Օրինակ՝ ayer, pero, con, aquí։'
      },

      // 6.1 Sustantivo
      { type: 'subheading', titleEs: '6.1. Sustantivo', titleHy: '6.1. Գոյական' },
      {
        type: 'bi',
        es: 'El sustantivo designa personas, animales, objetos, lugares, sentimientos o ideas.',
        hy: 'Գոյականն անվանում է մարդկանց, կենդանիներ, առարկաներ, վայրեր, զգացմունքներ և գաղափարներ։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Հայերեն', 'Ejemplos'],
        hyCols: [1],
        rows: [
          ['Común', 'Հասարակ', { es: 'ciudad, niño', hy: 'քաղաք, երեխա' }],
          ['Propio', 'Հատուկ', { es: 'Madrid, Pedro', hy: 'Մադրիդ, Պեդրո' }],
          ['Concreto', 'Կոնկրետ', { es: 'mesa, perro', hy: 'սեղան, շուն' }],
          ['Abstracto', 'Վերացական', { es: 'amor, felicidad', hy: 'սեր, երջանկություն' }],
          ['Individual', 'Անհատական', { es: 'árbol, oveja', hy: 'ծառ, ոչխար' }],
          ['Colectivo', 'Հավաքական', { es: 'bosque, rebaño', hy: 'անտառ, հոտ' }],
          ['Contable', 'Հաշվելի', { es: 'libro, manzana', hy: 'գիրք, խնձոր' }],
          ['No contable', 'Անհաշվելի', { es: 'agua, azúcar', hy: 'ջուր, շաքար' }]
        ]
      },
      {
        type: 'examples',
        items: [
          { tag: 'Análisis', es: 'Mesas: sustantivo común, concreto, individual, contable, femenino, plural.', hy: 'Mesas (սեղաններ)՝ հասարակ, կոնկրետ, անհատական, հաշվելի, իգական սեռ, հոգնակի։' },
          { tag: 'Análisis', es: 'Amistad: sustantivo común, abstracto, femenino, singular.', hy: 'Amistad (ընկերություն)՝ հասարակ, վերացական, իգական սեռ, եզակի։' },
          { tag: 'Análisis', es: 'Rebaño: sustantivo común, concreto, colectivo, contable, masculino, singular.', hy: 'Rebaño (հոտ)՝ հասարակ, կոնկրետ, հավաքական, հաշվելի, արական սեռ, եզակի։' }
        ]
      },

      // 6.2 Adjetivo
      { type: 'subheading', titleEs: '6.2. Adjetivo', titleHy: '6.2. Ածական' },
      {
        type: 'bi',
        es: 'El adjetivo expresa una característica o cualidad del sustantivo.',
        hy: 'Ածականը ցույց է տալիս գոյականի հատկանիշը։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Un chico inteligente.', hy: 'Խելացի տղա։' },
          { es: 'Una casa grande.', hy: 'Մեծ տուն։' },
          { es: 'Unas flores bonitas.', hy: 'Գեղեցիկ ծաղիկներ։' }
        ]
      },
      { type: 'subheading', titleEs: 'Grados del adjetivo', titleHy: 'Ածականի համեմատության աստիճանները' },
      {
        type: 'table',
        headers: ['Grado', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Positivo', 'Դրական', { es: 'Alto', hy: 'Բարձր' }],
          ['Comparativo de superioridad', 'Գերազանցության համեմատական', { es: 'Más alto que', hy: 'Ավելի բարձր, քան' }],
          ['Comparativo de igualdad', 'Հավասարության համեմատական', { es: 'Tan alto como', hy: 'Այնքան բարձր, որքան' }],
          ['Comparativo de inferioridad', 'Ստորադասության համեմատական', { es: 'Menos alto que', hy: 'Ավելի ցածր/պակաս բարձր, քան' }],
          ['Superlativo absoluto', 'Բացարձակ գերադրական', { es: 'Altísimo', hy: 'Շատ բարձր / ամենաբարձր' }],
          ['Superlativo relativo', 'Հարաբերական գերադրական', { es: 'El más alto de la clase', hy: 'Դասարանի ամենաբարձրը' }]
        ]
      },
      {
        type: 'bi',
        es: 'Ejemplo de análisis: Bonitas — adjetivo calificativo, femenino, plural, grado positivo.',
        hy: 'Վերլուծության օրինակ՝ Bonitas — որակական ածական, իգական սեռ, հոգնակի թիվ, դրական աստիճան։'
      },

      // 6.3 Determinante
      { type: 'subheading', titleEs: '6.3. Determinante', titleHy: '6.3. Որոշիչ' },
      {
        type: 'bi',
        es: 'El determinante acompaña al sustantivo y concreta su significado.',
        hy: 'Որոշիչը դրվում է գոյականի հետ և հստակեցնում է դրա իմաստը։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Հայերեն', 'Ejemplos'],
        hyCols: [1],
        rows: [
          ['Artículo determinado', 'Որոշյալ հոդ', 'el, la, los, las'],
          ['Artículo indeterminado', 'Անորոշ հոդ', 'un, una, unos, unas'],
          ['Demostrativo', 'Ցուցական', 'este, esa, aquellos'],
          ['Posesivo', 'Ստացական', 'mi, tu, nuestro'],
          ['Numeral cardinal', 'Քանակական թվական', 'dos, cinco'],
          ['Numeral ordinal', 'Դասական թվական', 'primero, segundo'],
          ['Indefinido', 'Անորոշ', 'algún, muchos, pocos'],
          ['Interrogativo', 'Հարցական', 'qué, cuánto'],
          ['Exclamativo', 'Բացականչական', 'qué, cuánto']
        ]
      },
      {
        type: 'note',
        titleEs: 'Ejemplo: Mis tres amigos viven en Madrid.',
        titleHy: 'Օրինակ՝ Իմ երեք ընկերները ապրում են Մադրիդում։',
        items: [
          { es: 'Mis — determinante posesivo.', hy: 'Mis — ստացական որոշիչ։' },
          { es: 'Tres — determinante numeral cardinal.', hy: 'Tres — քանակական թվական որոշիչ։' }
        ]
      },

      // 6.4 Pronombre
      { type: 'subheading', titleEs: '6.4. Pronombre', titleHy: '6.4. Դերանուն' },
      {
        type: 'bi',
        es: 'El pronombre puede ocupar el lugar de un sustantivo o de un grupo nominal.',
        hy: 'Դերանունը կարող է փոխարինել գոյականին կամ անվանական բառակապակցությանը։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Ejemplos', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Personales', 'yo, tú, él, nosotros', 'ես, դու, նա, մենք'],
          ['Demostrativos', 'este, ese, aquel', 'սա, դա, այն'],
          ['Posesivos', 'el mío, el tuyo', 'իմը, քոնը'],
          ['Indefinidos', 'alguien, nadie, algo', 'ինչ-որ մեկը, ոչ ոք, ինչ-որ բան'],
          ['Numerales', 'dos, tres', 'երկու, երեք'],
          ['Interrogativos', 'quién, qué', 'ով, ինչ'],
          ['Relativos', 'que, quien', 'որը, ով']
        ]
      },
      { type: 'subheading', titleEs: 'Diferencia entre determinante y pronombre', titleHy: 'Որոշիչի և դերանվան տարբերությունը' },
      {
        type: 'table',
        headers: ['Determinante', 'Pronombre'],
        rows: [
          [{ es: 'Este libro es interesante.', hy: 'Այս գիրքը հետաքրքիր է։' }, { es: 'Este es interesante.', hy: 'Սա հետաքրքիր է։' }],
          [{ es: 'Mi mochila es roja.', hy: 'Իմ պայուսակը կարմիր է։' }, { es: 'La mía es roja.', hy: 'Իմը կարմիր է։' }],
          [{ es: 'Algunos alumnos estudian.', hy: 'Որոշ աշակերտներ սովորում են։' }, { es: 'Algunos estudian.', hy: 'Ոմանք սովորում են։' }],
          [{ es: 'Tengo dos hermanos.', hy: 'Ես երկու եղբայր ունեմ։' }, { es: 'Tengo dos.', hy: 'Ես երկուսն ունեմ։' }]
        ]
      },
      {
        type: 'note',
        es: 'Recuerda: si la palabra acompaña al sustantivo, es determinante. Si ocupa el lugar del sustantivo, es pronombre.',
        hy: 'Հիշիր. Եթե բառը ուղեկցում է գոյականին՝ determinante։ Եթե տվյալ գործածության մեջ զբաղեցնում է գոյականի տեղը՝ pronombre։'
      },

      // 6.5 Adverbio
      { type: 'subheading', titleEs: '6.5. Adverbio', titleHy: '6.5. Մակբայ' },
      {
        type: 'bi',
        es: 'El adverbio modifica a un verbo, a un adjetivo o a otro adverbio.',
        hy: 'Մակբայը լրացնում է բային, ածականին կամ մեկ այլ մակբային։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Հայերեն', 'Ejemplos'],
        hyCols: [1],
        rows: [
          ['Lugar', 'Տեղի', { es: 'aquí, allí, cerca, lejos', hy: 'այստեղ, այնտեղ, մոտ, հեռու' }],
          ['Tiempo', 'Ժամանակի', { es: 'hoy, ayer, mañana', hy: 'այսօր, երեկ, վաղը' }],
          ['Modo', 'Ձևի', { es: 'bien, mal, lentamente', hy: 'լավ, վատ, դանդաղորեն' }],
          ['Cantidad', 'Քանակի', { es: 'mucho, poco, bastante', hy: 'շատ, քիչ, բավականին' }],
          ['Afirmación', 'Հաստատման', { es: 'sí, también', hy: 'այո, նաև' }],
          ['Negación', 'Ժխտման', { es: 'no, tampoco', hy: 'ոչ, նույնպես ոչ' }],
          ['Duda', 'Կասկածի', { es: 'quizás, probablemente', hy: 'գուցե, հավանաբար' }]
        ]
      },
      {
        type: 'examples',
        items: [
          { es: 'Pedro corre rápidamente. (Rápidamente — adverbio de modo)', hy: 'Պեդրոն արագ է վազում։ (Rápidamente — ձևի մակբայ)' }
        ]
      },

      // 6.6 Nexos
      { type: 'subheading', titleEs: '6.6. Nexos', titleHy: '6.6. Կապակցող բառեր' },
      {
        type: 'bi',
        es: 'Los nexos sirven para unir palabras, grupos de palabras u oraciones.',
        hy: 'Կապակցող բառերը միացնում են բառերը, բառակապակցությունները կամ նախադասությունները։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Ejemplos', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Copulativos', 'y, e, ni', 'և, ոչ էլ'],
          ['Disyuntivos', 'o, u', 'կամ'],
          ['Adversativos', 'pero, sino', 'բայց, այլ'],
          ['Causales', 'porque, ya que', 'որովհետև, քանի որ'],
          ['Condicionales', 'si', 'եթե'],
          ['Concesivos', 'aunque', 'չնայած'],
          ['Finales', 'para que', 'որպեսզի'],
          ['Consecutivos', 'así que', 'այնպես որ']
        ]
      },
      {
        type: 'examples',
        items: [
          { es: 'Estudio porque tengo examen.', hy: 'Սովորում եմ, որովհետև քննություն ունեմ։' },
          { es: 'Quiero salir, pero estoy cansado.', hy: 'Ուզում եմ դուրս գալ, բայց հոգնած եմ։' },
          { es: 'Puedes estudiar o descansar.', hy: 'Կարող ես սովորել կամ հանգստանալ։' }
        ]
      }
    ]
  },

  {
    id: 'c-7',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '7',
    titleEs: 'El verbo',
    titleHy: 'Բայ',
    blocks: [
      {
        type: 'bi',
        es: 'El verbo expresa acciones, estados o procesos.',
        hy: 'Բայը ցույց է տալիս գործողություն, վիճակ կամ գործընթաց։'
      },
      { type: 'subheading', titleEs: 'Las tres conjugaciones', titleHy: 'Երեք խոնարհումները' },
      {
        type: 'table',
        headers: ['Conjugación', 'Terminación', 'Ejemplos'],
        rows: [
          [{ es: 'Primera', hy: 'Առաջին' }, '-ar', { es: 'estudiar, cantar, hablar', hy: 'սովորել, երգել, խոսել' }],
          [{ es: 'Segunda', hy: 'Երկրորդ' }, '-er', { es: 'comer, beber, aprender', hy: 'ուտել, խմել, սովորել' }],
          [{ es: 'Tercera', hy: 'Երրորդ' }, '-ir', { es: 'vivir, escribir, salir', hy: 'ապրել, գրել, դուրս գալ' }]
        ]
      },
      { type: 'subheading', titleEs: 'Formas personales y no personales', titleHy: 'Դիմավոր և անդեմ ձևեր' },
      {
        type: 'table',
        headers: ['Forma', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Personal', 'Դիմավոր ձև', 'canto, comieron'],
          ['Infinitivo', 'Անորոշ դերբայ', 'cantar'],
          ['Gerundio', 'Գերունդիո՝ ընթացող գործողության ձև', 'cantando'],
          ['Participio', 'Անցյալ դերբայ', 'cantado']
        ]
      },
      { type: 'subheading', titleEs: 'Modos verbales', titleHy: 'Բայի եղանակները' },
      {
        type: 'table',
        headers: ['Modo', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Indicativo', 'Սահմանական', { es: 'Estudio español.', hy: 'Ես իսպաներեն եմ սովորում։' }],
          ['Subjuntivo', 'Ստորադասական', { es: 'Espero que estudies.', hy: 'Հուսով եմ՝ կսովորես։' }],
          ['Imperativo', 'Հրամայական', { es: 'Estudia español.', hy: 'Սովորիր իսպաներեն։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Tiempos verbales', titleHy: 'Բայի ժամանակները' },
      {
        type: 'table',
        headers: ['Tiempo', 'Ejemplo', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Presente', 'Estudio', 'Սովորում եմ'],
          ['Pretérito perfecto compuesto', 'He estudiado', 'Սովորել եմ'],
          ['Pretérito imperfecto', 'Estudiaba', 'Սովորում էի'],
          ['Pretérito perfecto simple', 'Estudié', 'Սովորեցի'],
          ['Pretérito pluscuamperfecto', 'Había estudiado', 'Սովորել էի'],
          ['Pretérito anterior', 'Hube estudiado', 'Արդեն սովորել էի'],
          ['Futuro simple', 'Estudiaré', 'Կսովորեմ'],
          ['Futuro compuesto', 'Habré estudiado', 'Սովորած կլինեմ'],
          ['Condicional simple', 'Estudiaría', 'Կսովորեի'],
          ['Condicional compuesto', 'Habría estudiado', 'Սովորած կլինեի']
        ]
      },
      { type: 'subheading', titleEs: 'Aspecto perfectivo e imperfectivo', titleHy: 'Ավարտված և չավարտված գործողության դիտանկյուն' },
      {
        type: 'bi',
        es: 'Perfectivo: presenta la acción en su conjunto o como anterior y completada respecto a un momento de referencia.',
        hy: 'Գործողությունը ներկայացվում է ամբողջական կամ համապատասխան ժամանակային պահից առաջ ավարտված։'
      },
      {
        type: 'bi',
        es: 'Imperfectivo: presenta la acción sin destacar su final.',
        hy: 'Գործողությունը ներկայացվում է առանց դրա ավարտն ընդգծելու։'
      },
      {
        type: 'table',
        headers: ['Perfectivo', 'Imperfectivo'],
        rows: [
          [{ es: 'Cantó', hy: 'Երգեց' }, { es: 'Cantaba', hy: 'Երգում էր' }],
          [{ es: 'Ha comido', hy: 'Կերել է' }, { es: 'Come', hy: 'Ուտում է' }],
          [{ es: 'Había escrito', hy: 'Գրել էր' }, { es: 'Escribía', hy: 'Գրում էր' }],
          [{ es: 'Habrá terminado', hy: 'Ավարտած կլինի' }, { es: 'Terminará', hy: 'Կավարտի' }],
          [{ es: 'Habría estudiado', hy: 'Սովորած կլիներ' }, { es: 'Estudiaría', hy: 'Կսովորեր' }]
        ]
      },
      { type: 'subheading', titleEs: 'Voz activa y voz pasiva', titleHy: 'Ներգործական և կրավորական սեռ' },
      {
        type: 'bi',
        es: 'Voz activa: El sujeto realiza la acción.',
        hy: 'Ենթական կատարում է գործողությունը։'
      },
      {
        type: 'examples',
        items: [{ es: 'Pedro escribe una carta.', hy: 'Պեդրոն նամակ է գրում։' }]
      },
      {
        type: 'bi',
        es: 'Voz pasiva: El sujeto recibe la acción.',
        hy: 'Ենթական կրում է գործողությունը։'
      },
      {
        type: 'examples',
        items: [{ es: 'La carta es escrita por Pedro.', hy: 'Նամակը գրվում է Պեդրոյի կողմից։' }]
      }
    ]
  },

  {
    id: 'c-8',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '8',
    titleEs: 'Análisis morfológico de verbos',
    titleHy: 'Բայերի ձևաբանական վերլուծություն',
    blocks: [
      { type: 'note', es: 'En el examen es necesario determinar los siguientes datos del verbo:', hy: 'Քննության ժամանակ անհրաժեշտ է որոշել հետևյալ տվյալները։' },
      { type: 'subheading', titleEs: 'Modelo de análisis: Habían registrado', titleHy: 'Վերլուծության օրինակ՝ Habían registrado' },
      {
        type: 'table',
        headers: ['Característica', 'Respuesta'],
        rows: [
          [{ es: 'Infinitivo', hy: 'Անորոշ ձև' }, 'Registrar'],
          [{ es: 'Conjugación', hy: 'Խոնարհում' }, 'Primera (-ar)'],
          [{ es: 'Persona', hy: 'Դեմք' }, 'Tercera persona'],
          [{ es: 'Número', hy: 'Թիվ' }, 'Plural'],
          [{ es: 'Tiempo', hy: 'Ժամանակ' }, 'Pretérito pluscuamperfecto'],
          [{ es: 'Modo', hy: 'Եղանակ' }, 'Indicativo'],
          [{ es: 'Voz', hy: 'Սեռ' }, 'Activa'],
          [{ es: 'Aspecto', hy: 'Ասպեկտ' }, 'Perfectivo'],
          [{ es: 'Forma', hy: 'Ձև' }, 'Compuesta']
        ]
      },
      {
        type: 'note',
        titleEs: 'Atención (RAE - ASALE)',
        titleHy: 'Ուշադրություն (RAE - ASALE)',
        es: 'En el cuaderno aparece anotado como imperfectivo, pero según el análisis gramatical estándar (RAE - ASALE), el pretérito pluscuamperfecto tiene aspecto perfectivo. Es importante no confundirlos en el examen.',
        hy: 'Տետրում այս բայի համար գրված է imperfectivo, սակայն ընդունված քերականական վերլուծության համաձայն՝ pretérito pluscuamperfecto-ն ունի perfectivo ասպեկտ։ Կարևոր է քննության ժամանակ չշփոթել դրանք։'
      },
      { type: 'subheading', titleEs: 'Más ejemplos', titleHy: 'Ավելի շատ օրինակներ' },
      {
        type: 'table',
        headers: ['Verbo', 'Análisis morfológico'],
        rows: [
          ['Cantábamos', { es: '1.ª persona, plural, pretérito imperfecto, indicativo, activa, imperfectivo, 1.ª conjugación.', hy: '1-ին դեմք, հոգնակի, անցյալ անկատար, սահմանական, ներգործական, չավարտված ասպեկտ, 1-ին խոնարհում։' }],
          ['Comieron', { es: '3.ª persona, plural, pretérito perfecto simple, indicativo, activa, perfectivo, 2.ª conjugación.', hy: '3-րդ դեմք, հոգնակի, պարզ անցյալ կատարյալ, սահմանական, ներգործական, ավարտված ասպեկտ, 2-րդ խոնարհում։' }],
          ['He vivido', { es: '1.ª persona, singular, pretérito perfecto compuesto, indicativo, activa, perfectivo, 3.ª conjugación.', hy: '1-ին դեմք, եզակի, բաղադրյալ անցյալ կատարյալ, սահմանական, ներգործական, ավարտված ասպեկտ, 3-րդ խոնարհում։' }],
          ['Estudiarás', { es: '2.ª persona, singular, futuro simple, indicativo, activa, imperfectivo, 1.ª conjugación.', hy: '2-րդ դեմք, եզակի, պարզ ապառնի, սահմանական, ներգործական, չավարտված ասպեկտ, 1-ին խոնարհում։' }],
          ['Habíamos salido', { es: '1.ª persona, plural, pretérito pluscuamperfecto, indicativo, activa, perfectivo, 3.ª conjugación.', hy: '1-ին դեմք, հոգնակի, վաղակատար անցյալ, սահմանական, ներգործական, ավարտված ասպեկտ, 3-րդ խոնարհում։' }],
          ['Escribirían', { es: '3.ª persona, plural, condicional simple, indicativo, activa, imperfectivo, 3.ª conjugación.', hy: '3-րդ դեմք, հոգնակի, պարզ պայմանական, սահմանական, ներգործական, չավարտված ասպեկտ, 3-րդ խոնարհում։' }],
          ['Comáis', { es: '2.ª persona, plural, presente, subjuntivo, activa, imperfectivo, 2.ª conjugación.', hy: '2-րդ դեմք, հոգնակի, ներկա, ստորադասական, ներգործական, չավարտված ասպեկտ, 2-րդ խոնարհում։' }]
        ]
      }
    ]
  },

  {
    id: 'c-9',
    part: 'PARTE I',
    tabGroup: 'teoria',
    num: '9',
    titleEs: 'Perífrasis verbales',
    titleHy: 'Բայական կառույցներ',
    blocks: [
      {
        type: 'bi',
        es: 'Una perífrasis verbal es una combinación de un verbo auxiliar y una forma no personal que funciona como una unidad verbal.',
        hy: 'Բայական կառույցը բաղկացած է օժանդակ բայից և անդեմ բայական ձևից, որոնք միասին արտահայտում են մեկ բայական իմաստ։'
      },
      { type: 'subheading', titleEs: 'Perífrasis modales', titleHy: 'Եղանակային կառույցներ' },
      {
        type: 'table',
        headers: ['Perífrasis', 'Իմաստ', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Tener que + infinitivo', 'Պարտավորություն', { es: 'Tengo que estudiar.', hy: 'Ես պետք է սովորեմ։' }],
          ['Hay que + infinitivo', 'Անհրաժեշտություն', { es: 'Hay que trabajar.', hy: 'Պետք է աշխատել։' }],
          ['Deber + infinitivo', 'Պարտականություն', { es: 'Debes descansar.', hy: 'Դու պետք է հանգստանաս։' }],
          ['Poder + infinitivo', 'Հնարավորություն', { es: 'Puedo salir.', hy: 'Կարող եմ դուրս գալ։' }],
          ['Deber de + infinitivo', 'Ենթադրություն', { es: 'Debe de estar cansado.', hy: 'Հավանաբար հոգնած է։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Perífrasis aspectuales', titleHy: 'Գործողության ընթացքն արտահայտող կառույցներ' },
      {
        type: 'table',
        headers: ['Perífrasis', 'Իմաստ', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Ir a + infinitivo', 'Նախատեսվող գործողություն', { es: 'Voy a estudiar.', hy: 'Պատրաստվում եմ սովորել։' }],
          ['Empezar a + infinitivo', 'Գործողության սկիզբ', { es: 'Empieza a llover.', hy: 'Սկսում է անձրև գալ։' }],
          ['Ponerse a + infinitivo', 'Գործողության սկիզբ', { es: 'Se puso a llorar.', hy: 'Սկսեց լաց լինել։' }],
          ['Estar + gerundio', 'Ընթացող գործողություն', { es: 'Estoy leyendo.', hy: 'Ես կարդում եմ (հենց հիմա)։' }],
          ['Seguir + gerundio', 'Շարունակվող գործողություն', { es: 'Sigue trabajando.', hy: 'Շարունակում է աշխատել։' }],
          ['Llevar + gerundio', 'Գործողության տևողություն', { es: 'Llevo dos horas estudiando.', hy: 'Երկու ժամ է՝ սովորում եմ։' }],
          ['Acabar de + infinitivo', 'Հենց նոր կատարված գործողություն', { es: 'Acabo de llegar.', hy: 'Հենց նոր հասա։' }],
          ['Dejar de + infinitivo', 'Գործողության դադարեցում', { es: 'Dejó de fumar.', hy: 'Դադարեց ծխել։' }],
          ['Volver a + infinitivo', 'Կրկնվող գործողություն', { es: 'Volvió a llamar.', hy: 'Նորից զանգեց։' }],
          ['Soler + infinitivo', 'Սովորական գործողություն', { es: 'Suelo caminar.', hy: 'Սովորաբար քայլում եմ։' }]
        ]
      },
      {
        type: 'qa',
        label: 'Ejemplo de examen',
        questionEs: '¿Qué tipo de perífrasis es «Tengo que estudiar»?',
        questionHy: 'Ի՞նչ տեսակի բայական կառույց է «Tengo que estudiar»-ը։',
        answerEs: 'Es una perífrasis verbal modal de obligación, formada por tener que + infinitivo.',
        answerHy: 'Պարտավորություն արտահայտող եղանակային բայական կառույց է։'
      }
    ]
  },

  // =========================================================
  // PARTE II. FORMACIÓN DE PALABRAS — ԲԱՌԱԿԱԶՄՈՒԹՅՈՒՆ
  // =========================================================
  {
    id: 'c-10',
    part: 'PARTE II',
    partTitleEs: 'PARTE II. FORMACIÓN DE PALABRAS',
    partTitleHy: 'ՄԱՍ II. ԲԱՌԱԿԱԶՄՈՒԹՅՈՒՆ',
    tabGroup: 'palabras',
    num: '10',
    titleEs: 'Lexema y morfemas',
    titleHy: 'Արմատ և ձևույթներ',
    blocks: [
      {
        type: 'note',
        es: 'Este es un tema destacado aparte en el cuaderno. Es muy importante saber dividir la palabra en sus partes y clasificar su tipo de formación.',
        hy: 'Սա տետրում առանձին ընդգծված թեման է։ Շատ կարևոր է կարողանալ բառը բաժանել մասերի և որոշել դրա կազմության տեսակը։'
      },
      {
        type: 'table',
        headers: ['Abreviatura', 'Nombre completo', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['LEX', 'Lexema', 'Բառի արմատ'],
          ['MDP', 'Morfema derivativo prefijo', 'Բառակազմական նախածանց'],
          ['MDS', 'Morfema derivativo sufijo', 'Բառակազմական վերջածանց'],
          ['MD', 'Morfema derivativo', 'Բառակազմական ձևույթ'],
          ['MF', 'Morfema flexivo', 'Քերականական ձևույթ'],
          ['MFG', 'Morfema flexivo de género', 'Սեռի ձևույթ'],
          ['MFN', 'Morfema flexivo de número', 'Թվի ձևույթ']
        ]
      },
      {
        type: 'note',
        es: 'En el cuaderno aparecen claramente MDP, MDS y morfema flexivo. Aquí empleamos MF, MFG y MFN para distinguir los morfemas flexivos de género y número.',
        hy: 'Տետրում հստակ գրված են MDP, MDS և morfema flexivo։ Քո նշած MDF և FG հապավումները լուսանկարում առանձին սահմանված չեն։ Այստեղ օգտագործում ենք MF, MFG և MFN տարբերակները՝ քերականական ձևույթները տարբերելու համար։'
      },

      // 10.1 LEX
      { type: 'subheading', titleEs: '10.1. LEX — Lexema', titleHy: '10.1. LEX — Արմատ' },
      {
        type: 'bi',
        es: 'El lexema es la parte de la palabra que contiene su significado léxico fundamental.',
        hy: 'Արմատը բառի հիմնական իմաստը պարունակող մասն է։'
      },
      {
        type: 'morphemes',
        titleEs: 'Familia de palabras (pan)',
        titleHy: 'Բառերի ընտանիք (pan — հաց)',
        items: [
          { parts: [{ text: 'pan', tag: 'LEX' }, { text: 'adero', tag: 'MDS' }], resultEs: 'panadero', resultHy: 'հացթուխ' },
          { parts: [{ text: 'pan', tag: 'LEX' }, { text: 'adería', tag: 'MDS' }], resultEs: 'panadería', resultHy: 'հացատուն' },
          { parts: [{ text: 'pan', tag: 'LEX' }, { text: 'ecillo', tag: 'MDS' }], resultEs: 'panecillo', resultHy: 'փոքր հաց' },
          { parts: [{ text: 'pan', tag: 'LEX' }, { text: 'es', tag: 'MFN' }], resultEs: 'panes', resultHy: 'հացեր' }
        ],
        footnoteEs: 'El lexema común de todas estas palabras es PAN.',
        footnoteHy: 'Այս բոլոր բառերի ընդհանուր արմատն է PAN։'
      },

      // 10.2 MDP
      { type: 'subheading', titleEs: '10.2. MDP — Morfema derivativo prefijo', titleHy: '10.2. Բառակազմական նախածանց' },
      {
        type: 'bi',
        es: 'El prefijo se coloca delante del lexema y modifica su significado o contribuye a formar una palabra nueva.',
        hy: 'Նախածանցը դրվում է արմատից առաջ և մասնակցում նոր բառի կազմությանը։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'des', tag: 'MDP' }, { text: 'conocido', tag: 'Base' }], resultEs: 'desconocido', resultHy: 'անծանոթ' },
          { parts: [{ text: 'in', tag: 'MDP' }, { text: 'capaz', tag: 'Base' }], resultEs: 'incapaz', resultHy: 'անկարող' },
          { parts: [{ text: 're', tag: 'MDP' }, { text: 'hacer', tag: 'Base' }], resultEs: 'rehacer', resultHy: 'նորից անել' },
          { parts: [{ text: 'pre', tag: 'MDP' }, { text: 'historia', tag: 'Base' }], resultEs: 'prehistoria', resultHy: 'նախապատմություն' }
        ]
      },
      {
        type: 'table',
        headers: ['Prefijo', 'Նշանակություն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['des-', 'Հակառակ իմաստ, ժխտում', { es: 'Deshacer', hy: 'Քանդել, չեղարկել' }],
          ['in-', 'Ժխտում', { es: 'Incapaz', hy: 'Անկարող' }],
          ['im-', 'Ժխտում', { es: 'Imposible', hy: 'Անհնար' }],
          ['re-', 'Կրկին', { es: 'Releer', hy: 'Վերընթերցել' }],
          ['pre-', 'Նախքան', { es: 'Prehistoria', hy: 'Նախապատմություն' }],
          ['super-', 'Գերազանց, բարձր', { es: 'Superpotencia', hy: 'Գերտերություն' }],
          ['semi-', 'Կես', { es: 'Semicírculo', hy: 'Կիսաշրջան' }],
          ['anti-', 'Դեմ', { es: 'Antinatural', hy: 'Բնությանը հակառակ' }],
          ['sub-', 'Ներքևում, ստորադաս', { es: 'Subsuelo', hy: 'Ենթահող' }]
        ]
      },

      // 10.3 MDS
      { type: 'subheading', titleEs: '10.3. MDS — Morfema derivativo sufijo', titleHy: '10.3. Բառակազմական վերջածանց' },
      {
        type: 'bi',
        es: 'El sufijo se coloca detrás del lexema o de la base y permite formar nuevas palabras.',
        hy: 'Վերջածանցը դրվում է արմատից կամ հիմքից հետո և մասնակցում նոր բառի կազմությանը։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'flor', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }], resultEs: 'florista', resultHy: 'ծաղկավաճառ' },
          { parts: [{ text: 'papel', tag: 'LEX' }, { text: 'ería', tag: 'MDS' }], resultEs: 'papelería', resultHy: 'գրենական պիտույքների խանութ' },
          { parts: [{ text: 'feliz', tag: 'LEX' }, { text: 'mente', tag: 'MDS' }], resultEs: 'felizmente', resultHy: 'երջանիկ կերպով' },
          { parts: [{ text: 'am', tag: 'LEX' }, { text: 'able', tag: 'MDS' }], resultEs: 'amable', resultHy: 'բարեհամբույր' },
          { parts: [{ text: 'reloj', tag: 'LEX' }, { text: 'ero', tag: 'MDS' }], resultEs: 'relojero', resultHy: 'ժամագործ' }
        ]
      },
      {
        type: 'table',
        headers: ['Sufijo', 'Ejemplo', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['-ista', 'Florista', 'Ծաղկավաճառ'],
          ['-ero', 'Relojero', 'Ժամագործ'],
          ['-ería', 'Papelería', 'Գրենական պիտույքների խանութ'],
          ['-mente', 'Felizmente', 'Երջանիկ կերպով'],
          ['-able', 'Amable', 'Բարեհամբույր'],
          ['-dad', 'Igualdad', 'Հավասարություն'],
          ['-oso', 'Famoso', 'Հայտնի'],
          ['-ito', 'Gatito', 'Կատվիկ']
        ]
      },

      // 10.4 MF
      { type: 'subheading', titleEs: '10.4. MF — Morfema flexivo', titleHy: '10.4. Քերականական ձևույթ' },
      {
        type: 'bi',
        es: 'Los morfemas flexivos expresan información gramatical, como el género y el número, sin crear una palabra nueva.',
        hy: 'Քերականական ձևույթները ցույց են տալիս բառի քերականական հատկանիշները՝ սեռը, թիվը և այլն՝ առանց նոր բառ ստեղծելու։'
      },
      {
        type: 'morphemes',
        items: [
          {
            parts: [
              { text: 'niñ', tag: 'LEX', sub: 'Raíz' },
              { text: 'a', tag: 'MFG', sub: 'Género' },
              { text: 's', tag: 'MFN', sub: 'Número' }
            ],
            resultEs: 'NIÑAS — Sustantivo, femenino, plural, palabra simple.',
            resultHy: 'Աղջիկներ — գոյական, իգական սեռ, հոգնակի, պարզ բառ։'
          }
        ]
      },
      {
        type: 'table',
        headers: ['Palabra', 'LEX', 'MFG', 'MFN'],
        rows: [
          [{ es: 'Niños', hy: 'Տղաներ / երեխաներ' }, 'niñ', 'o', 's'],
          [{ es: 'Niñas', hy: 'Աղջիկներ' }, 'niñ', 'a', 's'],
          [{ es: 'Gatos', hy: 'Կատուներ (ար.)' }, 'gat', 'o', 's'],
          [{ es: 'Gatas', hy: 'Կատուներ (իգ.)' }, 'gat', 'a', 's'],
          [{ es: 'Altos', hy: 'Բարձրահասակներ (ար.)' }, 'alt', 'o', 's'],
          [{ es: 'Altas', hy: 'Բարձրահասակներ (իգ.)' }, 'alt', 'a', 's'],
          [{ es: 'Profesores', hy: 'Ուսուցիչներ' }, 'profesor', '—', 'es']
        ]
      },
      {
        type: 'note',
        titleEs: 'Diferencia importante',
        titleHy: 'Կարևոր տարբերություն',
        es: 'Gato → gatos: solo cambia el número, por tanto -s es MF. Gato → gatito: se forma un diminutivo, por tanto -ito es un sufijo derivativo (MDS).',
        hy: 'Gato → gatos. Փոխվում է միայն թիվը, հետևաբար -s-ը MF է։ Gato → gatito. Կազմվում է փոքրացուցիչ ձև, հետևաբար -ito-ն բառակազմական վերջածանց է (MDS)։'
      }
    ]
  },

  {
    id: 'c-11',
    part: 'PARTE II',
    tabGroup: 'palabras',
    num: '11',
    titleEs: 'Procesos de formación de palabras',
    titleHy: 'Բառերի կազմության տեսակները',
    blocks: [
      {
        type: 'table',
        headers: ['Tipo', 'Հայերեն', 'Estructura'],
        hyCols: [1],
        rows: [
          ['Simple', 'Պարզ բառ', 'LEX (+ MF)'],
          ['Derivada', 'Ածանցավոր բառ', 'LEX + MDP/MDS'],
          ['Compuesta', 'Բարդ բառ', 'LEX + LEX'],
          ['Parasintética', 'Պարասինթետիկ կազմություն', { es: 'MDP + LEX + MDS o LEX + LEX + MDS (esquema escolar)', hy: 'MDP + LEX + MDS կամ LEX + LEX + MDS՝ դպրոցական դասակարգմամբ' }]
        ]
      },

      // 11.1 Simples
      { type: 'subheading', titleEs: '11.1. Palabras simples', titleHy: '11.1. Պարզ բառեր' },
      {
        type: 'bi',
        es: 'Son palabras que contienen un solo lexema y pueden presentar morfemas flexivos, pero no derivativos.',
        hy: 'Պարունակում են մեկ արմատ և կարող են ունենալ քերականական ձևույթներ, բայց ոչ բառակազմական ածանցներ։'
      },
      {
        type: 'table',
        headers: ['Palabra', 'Análisis', 'Tipo'],
        rows: [
          [{ es: 'Sol', hy: 'Արև' }, 'LEX', 'Simple'],
          [{ es: 'Mar', hy: 'Ծով' }, 'LEX', 'Simple'],
          [{ es: 'Flores', hy: 'Ծաղիկներ' }, 'flor + es', 'Simple'],
          [{ es: 'Niñas', hy: 'Աղջիկներ' }, 'niñ + a + s', 'Simple'],
          [{ es: 'Perros', hy: 'Շներ' }, 'perr + o + s', 'Simple'],
          [{ es: 'Altas', hy: 'Բարձրեր (իգ.)' }, 'alt + a + s', 'Simple']
        ]
      },

      // 11.2 Derivadas
      { type: 'subheading', titleEs: '11.2. Palabras derivadas', titleHy: '11.2. Ածանցավոր բառեր' },
      {
        type: 'bi',
        es: 'Son palabras formadas mediante la adición de uno o varios morfemas derivativos a una base.',
        hy: 'Կազմվում են բառի հիմքին մեկ կամ մի քանի բառակազմական ածանց ավելացնելով։'
      },
      {
        type: 'table',
        headers: ['Palabra', 'División', 'Análisis'],
        rows: [
          [{ es: 'Florista', hy: 'Ծաղկավաճառ' }, 'flor + ista', 'LEX + MDS'],
          [{ es: 'Desleal', hy: 'Անհավատարիմ' }, 'des + leal', 'MDP + LEX'],
          [{ es: 'Semicírculo', hy: 'Կիսաշրջան' }, 'semi + círculo', 'MDP + base'],
          [{ es: 'Incapaz', hy: 'Անկարող' }, 'in + capaz', 'MDP + LEX'],
          [{ es: 'Felizmente', hy: 'Երջանիկ կերպով' }, 'feliz + mente', 'LEX + MDS'],
          [{ es: 'Relojero', hy: 'Ժամագործ' }, 'reloj + ero', 'LEX + MDS'],
          [{ es: 'Insoportable', hy: 'Անտանելի' }, 'in + soport + able', 'MDP + LEX + MDS'],
          [{ es: 'Desigualdad', hy: 'Անհավասարություն' }, 'des + igual + dad', 'MDP + LEX + MDS']
        ]
      },
      {
        type: 'note',
        titleEs: '¿Por qué «insoportable» no es parasintética?',
        titleHy: 'Ինչո՞ւ insoportable-ը parasintética չէ։',
        es: 'Porque ya existe la palabra «soportable». Primero se forma «soportable» y después se añade el prefijo «in-». Por lo tanto, es derivada.',
        hy: 'Որովհետև արդեն գոյություն ունի soportable բառը։ Նախ կազմվել է soportable, այնուհետև ավելացվել է in- նախածանցը։ Հետևաբար՝ derivada։'
      },

      // 11.3 Compuestas
      { type: 'subheading', titleEs: '11.3. Palabras compuestas', titleHy: '11.3. Բարդ բառեր' },
      {
        type: 'bi',
        es: 'Son palabras formadas por la unión de dos o más bases léxicas.',
        hy: 'Կազմվում են երկու կամ ավելի բառային հիմքերի միացումով։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'saca', tag: 'LEX' }, { text: 'corchos', tag: 'LEX' }], resultEs: 'Sacacorchos', resultHy: 'Խցանահան' },
          { parts: [{ text: 'abre', tag: 'LEX' }, { text: 'latas', tag: 'LEX' }], resultEs: 'Abrelatas', resultHy: 'Պահածոյի բացիչ' },
          { parts: [{ text: 'gira', tag: 'LEX' }, { text: 'sol', tag: 'LEX' }], resultEs: 'Girasol', resultHy: 'Արևածաղիկ' },
          { parts: [{ text: 'para', tag: 'LEX' }, { text: 'aguas', tag: 'LEX' }], resultEs: 'Paraguas', resultHy: 'Անձրևանոց' }
        ]
      },
      {
        type: 'table',
        headers: ['Compuesta', 'Formación', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Guardabosques', 'guarda + bosques', 'Անտառապահ'],
          ['Lavaplatos', 'lava + platos', 'Սպասք լվացող սարք'],
          ['Limpiaparabrisas', 'limpia + para + brisas', 'Ապակեմաքրիչ'],
          ['Pelirrojo', 'peli + rojo', 'Շիկակարմիր մազերով'],
          ['Medianoche', 'media + noche', 'Կեսգիշեր'],
          ['Baloncesto', 'balón + cesto', 'Բասկետբոլ'],
          ['Pasatiempo', 'pasa + tiempo', 'Ժամանց'],
          ['Quitamanchas', 'quita + manchas', 'Լաքահանող միջոց'],
          ['Cumpleaños', 'cumple + años', 'Ծննդյան օր']
        ]
      },

      // 11.4 Parasintéticas
      { type: 'subheading', titleEs: '11.4. Palabras parasintéticas', titleHy: '11.4. Պարասինթետիկ բառեր' },
      { type: 'note', es: 'En la clasificación escolar se distinguen dos estructuras principales.', hy: 'Դպրոցական դասակարգման մեջ տարբերակում են երկու հիմնական կառուցվածք։' },
      { type: 'subheading', titleEs: 'Tipo 1. Prefijo + lexema + sufijo', titleHy: 'Տեսակ 1. Նախածանց + արմատ + վերջածանց' },
      {
        type: 'bi',
        es: 'El prefijo y el sufijo se incorporan conjuntamente a la base para formar una palabra nueva.',
        hy: 'Նախածանցը և վերջածանցը միաժամանակ մասնակցում են նոր բառի կազմությանը։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'en', tag: 'MDP' }, { text: 'roj', tag: 'LEX' }, { text: 'ecer', tag: 'MDS' }], resultEs: 'Enrojecer — Parasintética', resultHy: 'Կարմրել' },
          { parts: [{ text: 'a', tag: 'MDP' }, { text: 'terr', tag: 'LEX' }, { text: 'izar', tag: 'MDS' }], resultEs: 'Aterrizar — Parasintética', resultHy: 'Վայրէջք կատարել' },
          { parts: [{ text: 'a', tag: 'MDP' }, { text: 'tornill', tag: 'LEX' }, { text: 'ar', tag: 'MDS' }], resultEs: 'Atornillar — Parasintética', resultHy: 'Պտուտակել' },
          { parts: [{ text: 'en', tag: 'MDP' }, { text: 'trist', tag: 'LEX' }, { text: 'ecer', tag: 'MDS' }], resultEs: 'Entristecer — Parasintética', resultHy: 'Տխրեցնել' },
          { parts: [{ text: 'em', tag: 'MDP' }, { text: 'pobr', tag: 'LEX' }, { text: 'ecer', tag: 'MDS' }], resultEs: 'Empobrecer — Parasintética', resultHy: 'Աղքատացնել' }
        ]
      },
      {
        type: 'table',
        headers: ['Palabra', 'Formación', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Enrojecer', 'en + roj + ecer', 'Կարմրել'],
          ['Aterrizar', 'a + terr + izar', 'Վայրէջք կատարել'],
          ['Atornillar', 'a + tornill + ar', 'Պտուտակել'],
          ['Entristecer', 'en + trist + ecer', 'Տխրեցնել'],
          ['Empobrecer', 'em + pobr + ecer', 'Աղքատացնել']
        ]
      },
      {
        type: 'compareCards',
        titleEs: '¿Cómo saber si es derivada o parasintética?',
        titleHy: 'Ինչպե՞ս հասկանալ՝ derivada է, թե parasintética։',
        items: [
          {
            title: 'INSOPORTABLE',
            formula: 'in + soport + able',
            detailEs: 'Existe la palabra «soportable».',
            detailHy: '«Soportable» բառը գոյություն ունի որպես հիմք։',
            result: 'Resultado: DERIVADA'
          },
          {
            title: 'ENROJECER',
            formula: 'en + roj + ecer',
            detailEs: 'Se forma a partir de «rojo» mediante la incorporación conjunta del prefijo y el sufijo.',
            detailHy: 'Կազմվում է «rojo» բառից՝ նախածանցի և վերջածանցի միաժամանակյա միացմամբ։',
            result: 'Resultado: PARASINTÉTICA'
          }
        ]
      },
      { type: 'subheading', titleEs: 'Tipo 2. Lexema + lexema + sufijo', titleHy: 'Տեսակ 2. Արմատ + արմատ + վերջածանց' },
      {
        type: 'note',
        es: 'En la clasificación escolar tradicional también se incluyen en este grupo palabras con base compuesta y sufijo derivativo.',
        hy: 'Դպրոցական ավանդական դասակարգման մեջ այս խմբում ներառվում են նաև բարդ հիմք և բառակազմական վերջածանց ունեցող որոշ բառեր։'
      },
      {
        type: 'morphemes',
        items: [
          { parts: [{ text: 'para', tag: 'LEX' }, { text: 'caid', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }], resultEs: 'Paracaidista', resultHy: 'Պարաշյուտիստ' },
          { parts: [{ text: 'centro', tag: 'LEX' }, { text: 'camp', tag: 'LEX' }, { text: 'ista', tag: 'MDS' }], resultEs: 'Centrocampista', resultHy: 'Կիսապաշտպան' },
          { parts: [{ text: 'quince', tag: 'LEX' }, { text: 'añ', tag: 'LEX' }, { text: 'ero', tag: 'MDS' }], resultEs: 'Quinceañero', resultHy: 'Տասնհինգամյա պատանի' }
        ]
      },
      {
        type: 'table',
        headers: ['Palabra', 'Հայերեն'],
        hyCols: [1],
        rows: [
          ['Paracaidista', 'Պարաշյուտիստ'],
          ['Centrocampista', 'Կիսապաշտպան'],
          ['Quinceañero', 'Տասնհինգամյա պատանի'],
          ['Veinteañero', 'Քսանն անց երիտասարդ']
        ]
      },
      {
        type: 'note',
        es: 'Para el examen sigue la clasificación del cuaderno. En los materiales escolares españoles también se usa este esquema, aunque la gramática académica moderna analiza algunas de estas palabras como derivadas de una base compuesta.',
        hy: 'Քննության համար հետևիր տետրում նշված դասակարգմանը։ Իսպանիայի դպրոցական ուսումնական նյութերում նույնպես հանդիպում է այս դասակարգումը, թեև ժամանակակից ակադեմիական քերականության մեջ նման բառերից որոշները վերլուծվում են որպես բարդ հիմքից կազմված ածանցավոր բառեր։'
      }
    ]
  },

  {
    id: 'c-12',
    part: 'PARTE II',
    tabGroup: 'palabras',
    num: '12',
    titleEs: 'Tabla de análisis de palabras',
    titleHy: 'Բառերի վերլուծության ընդհանուր աղյուսակ',
    blocks: [
      {
        type: 'table',
        headers: ['Palabra', 'División', 'Clasificación'],
        rows: [
          [{ es: 'Florista', hy: 'Ծաղկավաճառ' }, 'flor + ista', 'Derivada'],
          [{ es: 'Anormal', hy: 'Անբնական' }, 'a + normal', 'Derivada'],
          [{ es: 'Atornillar', hy: 'Պտուտակել' }, 'a + tornill + ar', 'Parasintética'],
          [{ es: 'Paracaidista', hy: 'Պարաշյուտիստ' }, 'para + caid + ista', 'Parasintética, según el esquema escolar'],
          [{ es: 'Semicírculo', hy: 'Կիսաշրջան' }, 'semi + círculo', 'Derivada'],
          [{ es: 'Desconocido', hy: 'Անծանոթ' }, 'des + conoc + ido', 'Derivada de base participial'],
          [{ es: 'Superdotado', hy: 'Գերօժտված' }, 'super + dot + ado', 'Derivada de base participial'],
          [{ es: 'Insoportable', hy: 'Անտանելի' }, 'in + soport + able', 'Derivada'],
          [{ es: 'Difícilmente', hy: 'Դժվարությամբ' }, 'difícil + mente', 'Derivada'],
          [{ es: 'Panadero', hy: 'Հացթուխ' }, 'pan + adero', 'Derivada'],
          [{ es: 'Honorable', hy: 'Պատվարժան' }, 'honor + able', 'Derivada'],
          [{ es: 'Boquiabierto', hy: 'Ապշած, բերանը բաց' }, 'boqui + abierto', 'Compuesta'],
          [{ es: 'Sacapuntas', hy: 'Մատիտ սրիչ' }, 'saca + puntas', 'Compuesta'],
          [{ es: 'Abrelatas', hy: 'Պահածոյի բացիչ' }, 'abre + latas', 'Compuesta'],
          [{ es: 'Gatos', hy: 'Կատուներ' }, 'gat + o + s', 'Simple'],
          [{ es: 'Enrojecer', hy: 'Կարմրել' }, 'en + roj + ecer', 'Parasintética'],
          [{ es: 'Aterrizar', hy: 'Վայրէջք կատարել' }, 'a + terr + izar', 'Parasintética'],
          [{ es: 'Desigualdad', hy: 'Անհավասարություն' }, 'des + igual + dad', 'Derivada']
        ]
      }
    ]
  },

  // =========================================================
  // PARTE III. PALABRAS Y SIGNIFICADOS
  // =========================================================
  {
    id: 'c-13',
    part: 'PARTE III',
    partTitleEs: 'PARTE III. PALABRAS Y SIGNIFICADOS',
    partTitleHy: 'ՄԱՍ III. ԲԱՌԵՐ ԵՎ ԻՄԱՍՏՆԵՐ',
    tabGroup: 'teoria',
    num: '13',
    titleEs: 'Tema 7. Palabras y significados',
    titleHy: 'Բառեր և իմաստներ',
    blocks: [
      { type: 'subheading', titleEs: 'Sinonimia', titleHy: 'Հոմանիշներ' },
      {
        type: 'bi',
        es: 'Son palabras que tienen significados iguales o semejantes.',
        hy: 'Նույն կամ մոտ իմաստ ունեցող բառեր։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Bonito – hermoso.', hy: 'Գեղեցիկ։' },
          { es: 'Feliz – contento.', hy: 'Ուրախ։' },
          { es: 'Empezar – comenzar.', hy: 'Սկսել։' },
          { es: 'Rápido – veloz.', hy: 'Արագ։' }
        ]
      },

      { type: 'subheading', titleEs: 'Antonimia', titleHy: 'Հականիշներ' },
      {
        type: 'bi',
        es: 'Son palabras que tienen significados opuestos.',
        hy: 'Հակառակ իմաստ ունեցող բառեր։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Alto – bajo.', hy: 'Բարձր – ցածր։' },
          { es: 'Fácil – difícil.', hy: 'Հեշտ – դժվար։' },
          { es: 'Entrar – salir.', hy: 'Մտնել – դուրս գալ։' },
          { es: 'Recordar – olvidar.', hy: 'Հիշել – մոռանալ։' }
        ]
      },

      { type: 'subheading', titleEs: 'Polisemia', titleHy: 'Բազմիմաստություն' },
      {
        type: 'bi',
        es: 'Una palabra tiene varios significados relacionados.',
        hy: 'Միևնույն բառն ունի մի քանի փոխկապակցված իմաստներ։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Cabeza: Parte del cuerpo / persona que dirige un grupo.', hy: 'Գլուխ՝ մարմնի մաս / խումբը ղեկավարող անձ։' },
          { es: 'Hoja: Parte de una planta / hoja de papel.', hy: 'Տերև / թղթի թերթ։' }
        ]
      },

      { type: 'subheading', titleEs: 'Monosemia', titleHy: 'Միիմաստություն' },
      {
        type: 'bi',
        es: 'Una palabra tiene un único significado léxico.',
        hy: 'Բառն ունի մեկ հիմնական բառային իմաստ։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Ejemplos: hipotenusa, fotosíntesis.', hy: 'Օրինակներ՝ ներքնաձիգ, ֆոտոսինթեզ։' }
        ]
      },

      { type: 'subheading', titleEs: 'Homonimia', titleHy: 'Համանունություն' },
      {
        type: 'bi',
        es: 'Palabras de diferente origen o significado que coinciden en su escritura o pronunciación.',
        hy: 'Տարբեր իմաստներ ունեցող բառեր, որոնք նույն կերպ են գրվում կամ արտասանվում։'
      },
      {
        type: 'table',
        headers: ['Tipo', 'Ejemplo'],
        rows: [
          [{ es: 'Homógrafas', hy: 'Նույնագրեր' }, { es: 'Vino (bebida) / vino (verbo venir)', hy: 'Գինի (ըմպելիք) / եկավ (venir բայ)' }],
          [{ es: 'Homófonas', hy: 'Նույնահունչ բառեր' }, { es: 'Hola / ola; vaca / baca', hy: 'Բարև / ալիք; կով / մեքենայի տանիքի բեռնակալ' }]
        ]
      },

      { type: 'subheading', titleEs: 'Campo semántico', titleHy: 'Իմաստային դաշտ' },
      {
        type: 'bi',
        es: 'Conjunto de palabras que comparten una parte de su significado.',
        hy: 'Իմաստային ընդհանուր հատկանիշ ունեցող բառերի խումբ։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Deportes: fútbol, tenis, baloncesto, natación.', hy: 'Սպորտաձևեր՝ ֆուտբոլ, թենիս, բասկետբոլ, լող։' },
          { es: 'Frutas: manzana, pera, naranja, plátano.', hy: 'Մրգեր՝ խնձոր, տանձ, նարինջ, բանան։' },
          { es: 'Colores: rojo, azul, verde, amarillo.', hy: 'Գույներ՝ կարմիր, կապույտ, կանաչ, դեղին։' }
        ]
      },

      { type: 'subheading', titleEs: 'Familia léxica', titleHy: 'Բառերի ընտանիք' },
      {
        type: 'bi',
        es: 'Conjunto de palabras que comparten un mismo lexema.',
        hy: 'Նույն արմատն ունեցող բառերի խումբ։'
      },
      {
        type: 'examples',
        items: [
          { es: 'Flor, florista, florero, floristería.', hy: 'Ծաղիկ, ծաղկավաճառ, ծաղկաման, ծաղկի խանութ։' },
          { es: 'Pan, panadero, panadería, panecillo.', hy: 'Հաց, հացթուխ, հացատուն, փոքր հաց։' },
          { es: 'Mar, marino, marinero, marítimo.', hy: 'Ծով, ծովային, նավաստի, ծովային։' }
        ]
      },

      { type: 'subheading', titleEs: 'Hiperónimos e hipónimos', titleHy: 'Ընդհանուր և մասնավոր իմաստ ունեցող բառեր' },
      {
        type: 'table',
        headers: ['Hiperónimo', 'Hipónimos'],
        rows: [
          [{ es: 'Animal', hy: 'Կենդանի' }, { es: 'Perro, gato, caballo', hy: 'Շուն, կատու, ձի' }],
          [{ es: 'Fruta', hy: 'Միրգ' }, { es: 'Manzana, pera, naranja', hy: 'Խնձոր, տանձ, նարինջ' }],
          [{ es: 'Vehículo', hy: 'Փոխադրամիջոց' }, { es: 'Coche, autobús, moto', hy: 'Մեքենա, ավտոբուս, մոտոցիկլ' }],
          [{ es: 'Deporte', hy: 'Սպորտ' }, { es: 'Fútbol, tenis, natación', hy: 'Ֆուտբոլ, թենիս, լող' }]
        ]
      },
      {
        type: 'note',
        es: 'Hiperónimo: concepto general. Hipónimo: tipo particular incluido dentro del concepto general.',
        hy: 'Hiperónimo — ընդհանուր հասկացություն։ Hipónimo — ընդհանուր հասկացության մեջ մտնող մասնավոր տեսակ։'
      },

      { type: 'subheading', titleEs: 'Denotación y connotación', titleHy: 'Ուղղակի և փոխաբերական իմաստ' },
      {
        type: 'bi',
        es: 'Denotación: significado literal y objetivo.',
        hy: 'Բառի ուղղակի, օբյեկտիվ իմաստը։'
      },
      {
        type: 'bi',
        es: 'Connotación: significado asociado, figurado o subjetivo.',
        hy: 'Բառի հետ կապված լրացուցիչ, փոխաբերական կամ զգացմունքային իմաստը։'
      },
      {
        type: 'examples',
        items: [
          { tag: 'Denotación', es: 'El león vive en África.', hy: 'Առյուծն ապրում է Աֆրիկայում։ (Ուղղակի իմաստ)' },
          { tag: 'Connotación', es: 'Pedro es un león. (Pedro es valiente)', hy: 'Պեդրոն առյուծ է։ (Փոխաբերական իմաստ՝ Պեդրոն քաջ է)' }
        ]
      }
    ]
  },

  // =========================================================
  // PARTE IV. LITERATURA — ԳՐԱԿԱՆՈՒԹՅՈՒՆ
  // =========================================================
  {
    id: 'c-14',
    part: 'PARTE IV',
    partTitleEs: 'PARTE IV. LITERATURA',
    partTitleHy: 'ՄԱՍ IV. ԳՐԱԿԱՆՈՒԹՅՈՒՆ',
    tabGroup: 'teoria',
    num: '14',
    titleEs: 'Tema 10. Introducción a la literatura',
    titleHy: 'Գրականության ներածություն',
    blocks: [
      {
        type: 'bi',
        es: 'La literatura es una manifestación artística que utiliza el lenguaje como medio de expresión.',
        hy: 'Գրականությունը արվեստի տեսակ է, որն օգտագործում է լեզուն որպես արտահայտման միջոց։'
      },
      { type: 'subheading', titleEs: 'Géneros literarios', titleHy: 'Գրական ժանրեր' },
      {
        type: 'table',
        headers: ['Género', 'Հայերեն', 'Características'],
        hyCols: [1],
        rows: [
          ['Narrativo', 'Պատմողական', { es: 'Cuenta una historia.', hy: 'Պատմում է պատմություն։' }],
          ['Lírico', 'Քնարական', { es: 'Expresa sentimientos y emociones.', hy: 'Արտահայտում է զգացմունքներ և հույզեր։' }],
          ['Dramático o teatral', 'Դրամատիկական', { es: 'Se escribe para ser representado.', hy: 'Գրվում է բեմադրվելու համար։' }]
        ]
      },
      { type: 'subheading', titleEs: 'Género narrativo', titleHy: 'Պատմողական ժանր' },
      {
        type: 'bi',
        es: 'Los elementos principales son el narrador, los personajes, la acción, el espacio y el tiempo.',
        hy: 'Հիմնական տարրերն են պատմողը, հերոսները, գործողությունը, տարածությունը և ժամանակը։'
      },
      {
        type: 'table',
        headers: ['Elemento', 'Հայերեն'],
        hyCols: [1],
        rows: [
          ['Narrador protagonista', 'Գլխավոր հերոս-պատմող'],
          ['Narrador testigo', 'Ականատես պատմող'],
          ['Narrador omnisciente', 'Ամենագետ պատմող'],
          ['Personaje principal', 'Գլխավոր հերոս'],
          ['Personaje secundario', 'Երկրորդական հերոս'],
          ['Planteamiento', 'Պատմության սկիզբ'],
          ['Nudo', 'Գործողությունների զարգացում'],
          ['Desenlace', 'Հանգուցալուծում']
        ]
      },
      { type: 'subheading', titleEs: 'Género lírico', titleHy: 'Քնարական ժանր' },
      {
        type: 'bi',
        es: 'Expresa los sentimientos, las emociones y los pensamientos de la voz poética.',
        hy: 'Արտահայտում է քնարական խոսողի զգացմունքները, հույզերը և մտքերը։'
      },
      {
        type: 'table',
        headers: ['Concepto', 'Հայերեն'],
        hyCols: [1],
        rows: [
          ['Verso', 'Բանաստեղծական տող'],
          ['Estrofa', 'Տուն'],
          ['Poema', 'Բանաստեղծություն'],
          ['Rima', 'Հանգ'],
          ['Métrica', 'Բանաստեղծական չափ'],
          ['Sinalefa', 'Հարակից բառերի ձայնավորների միավորում մեկ վանկում']
        ]
      },
      {
        type: 'examples',
        items: [
          { tag: 'Rima consonante', es: 'Coinciden las vocales y consonantes desde la última vocal tónica. Ejemplo: corazón – canción.', hy: 'Բաղաձայնային հանգ՝ համընկնում են և՛ ձայնավորները, և՛ բաղաձայնները վերջին շեշտված ձայնավորից սկսած (corazón – canción)։' },
          { tag: 'Rima asonante', es: 'Coinciden únicamente las vocales desde la última vocal tónica. Ejemplo: casa – rama.', hy: 'Ձայնավորային հանգ՝ համընկնում են միայն ձայնավորները վերջին շեշտված ձայնավորից սկսած (casa – rama)։' }
        ]
      },
      { type: 'subheading', titleEs: 'Género dramático o teatral', titleHy: 'Թատերական ժանր' },
      {
        type: 'bi',
        es: 'Se escribe principalmente para ser representado ante un público.',
        hy: 'Գրվում է հանդիսատեսի առջև բեմադրվելու համար։'
      },
      {
        type: 'table',
        headers: ['Elemento', 'Español', 'Հայերեն'],
        hyCols: [2],
        rows: [
          ['Acto', 'División principal de la obra.', 'Գործողություն'],
          ['Escena', 'División dramática, frecuentemente marcada por entradas y salidas.', 'Տեսարան'],
          ['Diálogo', 'Conversación entre personajes.', 'Երկխոսություն'],
          ['Monólogo', 'Intervención extensa de un personaje.', 'Մենախոսություն'],
          ['Acotaciones', 'Indicaciones del autor sobre movimientos, gestos o escenario.', 'Հեղինակի բեմական ցուցումներ'],
          ['Escenario', 'Lugar físico de la representación.', 'Բեմ'],
          ['Decorado', 'Elementos que ambientan la representación.', 'Բեմական ձևավորում']
        ]
      },
      {
        type: 'dialogue',
        lines: [
          { speaker: 'Pedro', es: '¿Dónde está mi hermano?', hy: 'Որտե՞ղ է իմ եղբայրը։' },
          { speaker: 'Ana', es: 'Está en el jardín.', hy: 'Նա այգում է։' },
          { stage: true, es: '(Pedro abre la puerta y sale rápidamente.)', hy: '(Պեդրոն բացում է դուռը և արագ դուրս է գալիս։)' }
        ],
        noteEs: 'La última parte entre paréntesis se llama acotación. Explica qué acción debe realizar el actor.',
        noteHy: 'Վերջին փակագծերի մեջ գրված հատվածը կոչվում է acotación։ Այն բացատրում է, թե դերասանն ինչ գործողություն պետք է կատարի։'
      }
    ]
  },

  {
    id: 'c-15',
    part: 'PARTE IV',
    tabGroup: 'teoria',
    num: '15',
    titleEs: 'Figuras literarias',
    titleHy: 'Գեղարվեստական արտահայտչամիջոցներ',
    blocks: [
      {
        type: 'table',
        headers: ['Figura', 'Հայերեն', 'Ejemplo'],
        hyCols: [1],
        rows: [
          ['Metáfora', 'Փոխաբերություն', { es: 'Tus ojos son estrellas.', hy: 'Քո աչքերը աստղեր են։' }],
          ['Símil', 'Համեմատություն', { es: 'Corre como el viento.', hy: 'Վազում է քամու պես։' }],
          ['Personificación', 'Անձնավորում', { es: 'El viento susurra.', hy: 'Քամին շշնջում է։' }],
          ['Hipérbole', 'Չափազանցություն', { es: 'Te he llamado mil veces.', hy: 'Հազար անգամ զանգել եմ քեզ։' }],
          ['Anáfora', 'Սկզբնային կրկնություն', { es: 'Aquí sueño, aquí vivo.', hy: 'Այստեղ երազում եմ, այստեղ ապրում եմ։' }],
          ['Epíteto', 'Մակդիր', { es: 'La blanca nieve.', hy: 'Սպիտակ ձյունը։' }],
          ['Antítesis', 'Հակադրություն', { es: 'Es tan corto el amor y tan largo el olvido.', hy: 'Այնքան կարճ է սերը և այնքան երկար՝ մոռացումը։' }],
          ['Paradoja', 'Պարադոքս', { es: 'Solo sé que no sé nada.', hy: 'Գիտեմ միայն, որ ոչինչ չգիտեմ։' }],
          ['Sinestesia', 'Զգայությունների համադրում', { es: 'Una voz dulce.', hy: 'Քաղցր ձայն։' }],
          ['Aliteración', 'Հնչյունների կրկնություն', { es: 'El suave susurro de las hojas.', hy: 'Տերևների մեղմ շշուկը։' }],
          ['Epanadiplosis', 'Նույն բառով սկսել և ավարտել', { es: 'Verde que te quiero verde.', hy: 'Կանաչ, որ սիրում եմ քեզ, կանաչ։' }],
          ['Onomatopeya', 'Ձայնարկում, ձայնի նմանակում', { es: 'Tic-tac, miau.', hy: 'Տիկ-տակ, մյաու։' }],
          ['Hipérbaton', 'Բառերի սովորական դասավորության փոփոխություն', { es: 'Del monte en la ladera.', hy: 'Լեռան լանջին։' }],
          ['Enumeración', 'Թվարկում', { es: 'Libros, lápices, mesas y sillas.', hy: 'Գրքեր, մատիտներ, սեղաններ և աթոռներ։' }]
        ]
      }
    ]
  }
];

// =========================================================
// PARTE V. 40 PREGUNTAS DE EXAMEN — ՔՆՆՈՒԹՅԱՆ 40 ՀԱՐՑԵՐ
// =========================================================
export const FORTY_QUESTIONS = [
  {
    n: 1,
    qEs: '¿Qué función del lenguaje aparece en «Cierra la ventana»?',
    qHy: '«Փակիր պատուհանը» նախադասության մեջ լեզվի ո՞ր գործառույթն է։',
    aEs: 'Función apelativa o conativa, porque el emisor da una orden para provocar una reacción en el receptor.',
    aHy: 'Ներգործական (apelativa) գործառույթ, քանի որ խոսողը հրահանգում է դիմացինին գործողություն կատարել։'
  },
  {
    n: 2,
    qEs: '¿Qué función aparece en «La Tierra gira alrededor del Sol»?',
    qHy: 'Լեզվի ո՞ր գործառույթն է։',
    aEs: 'Función referencial o representativa, porque transmite un dato objetivo.',
    aHy: 'Տեղեկատվական (referencial) գործառույթ, քանի որ հաղորդում է օբյեկտիվ փաստ։'
  },
  {
    n: 3,
    qEs: '¿Qué función aparece en «¡Estoy muy feliz!»?',
    qHy: 'Լեզվի ո՞ր գործառույթն է։',
    aEs: 'Función expresiva o emotiva, porque expresa un sentimiento o estado de ánimo del emisor.',
    aHy: 'Զգացմունքային (expresiva) գործառույթ, քանի որ արտահայտում է խոսողի զգացմունքն ու տրամադրությունը։'
  },
  {
    n: 4,
    qEs: '¿Qué función aparece en «Casa es un sustantivo»?',
    qHy: 'Լեզվի ո՞ր գործառույթն է։',
    aEs: 'Función metalingüística, porque se habla del propio lenguaje y de sus categorías gramaticales.',
    aHy: 'Մետալեզվական (metalingüística) գործառույթ, քանի որ խոսվում է հենց լեզվի մասին։'
  },
  {
    n: 5,
    qEs: '¿Qué función aparece en «¿Me escuchas?» si queremos comprobar la conexión?',
    qHy: 'Ո՞ր գործառույթն է, եթե ստուգում ենք կապը։',
    aEs: 'Función fática, porque sirve para comprobar y mantener el canal de comunicación.',
    aHy: 'Հաղորդակցական կապի պահպանման (fática) գործառույթ, քանի որ ստուգում է կապը։'
  },
  {
    n: 6,
    qEs: '¿Qué modalidad oracional es «Ojalá apruebe»?',
    qHy: 'Նախադասության ո՞ր տեսակն է։',
    aEs: 'Modalidad desiderativa, porque expresa un deseo del hablante.',
    aHy: 'Ցանկություն արտահայտող (desiderativa) նախադասություն։'
  },
  {
    n: 7,
    qEs: '¿Qué modalidad es «Quizás venga mañana»?',
    qHy: 'Նախադասության ո՞ր տեսակն է։',
    aEs: 'Modalidad dubitativa, porque expresa duda o posibilidad.',
    aHy: 'Կասկած արտահայտող (dubitativa) նախադասություն։'
  },
  {
    n: 8,
    qEs: 'Pedro llama a Ana por teléfono. ¿Cuál es el canal?',
    qHy: 'Պեդրոն զանգահարում է Անային։ Ո՞րն է հաղորդման միջոցը։',
    aEs: 'El teléfono (la línea telefónica), que es el medio por el cual se transmite el mensaje.',
    aHy: 'Հեռախոսը (հեռախոսային կապը)՝ հաղորդագրության փոխանցման միջոցը։'
  },
  {
    n: 9,
    qEs: '¿Cuáles son las tres propiedades fundamentales del texto?',
    qHy: 'Որո՞նք են տեքստի երեք հիմնական հատկությունները։',
    aEs: 'Adecuación, coherencia y cohesión.',
    aHy: 'Համապատասխանություն (adecuación), իմաստային ամբողջականություն (coherencia) և կապակցվածություն (cohesión)։'
  },
  {
    n: 10,
    qEs: '¿Qué categoría gramatical es «rápidamente»?',
    qHy: 'Ո՞ր խոսքի մասին է պատկանում rápidamente բառը։',
    aEs: 'Es un adverbio de modo (palabra invariable).',
    aHy: 'Ձևի մակբայ (adverbio de modo, չփոփոխվող բառ)։'
  },
  {
    n: 11,
    qEs: '¿Qué tipo de sustantivo es «felicidad»?',
    qHy: 'Գոյականի ո՞ր տեսակն է felicidad բառը։',
    aEs: 'Sustantivo común, abstracto, no contable, femenino, singular.',
    aHy: 'Հասարակ, վերացական (abstracto), անհաշվելի, իգական սեռի, եզակի գոյական։'
  },
  {
    n: 12,
    qEs: '¿Qué tipo de sustantivo es «rebaño»?',
    qHy: 'Գոյականի ո՞ր տեսակն է rebaño բառը։',
    aEs: 'Sustantivo común, concreto, colectivo, contable, masculino, singular.',
    aHy: 'Հասարակ, կոնկրետ, հավաքական (colectivo), հաշվելի, արական սեռի, եզակի գոյական։'
  },
  {
    n: 13,
    qEs: '¿Qué categoría es «mi» en «Mi casa»?',
    qHy: 'Ի՞նչ խոսքի մաս է mi բառը։',
    aEs: 'Es un determinante posesivo, porque acompaña y concreta al sustantivo «casa».',
    aHy: 'Ստացական որոշիչ (determinante posesivo), քանի որ ուղեկցում է «casa» գոյականին։'
  },
  {
    n: 14,
    qEs: '¿Qué categoría es «este» en «Este es mío»?',
    qHy: 'Ի՞նչ խոսքի մաս է este բառը։',
    aEs: 'Es un pronombre demostrativo, porque sustituye al sustantivo y no lo acompaña.',
    aHy: 'Ցուցական դերանուն (pronombre demostrativo), քանի որ փոխարինում է գոյականին։'
  },
  {
    n: 15,
    qEs: '¿Qué tipo de nexo es «pero»?',
    qHy: 'Ի՞նչ տեսակի շաղկապ է pero-ն։',
    aEs: 'Es una conjunción (nexo) adversativa, porque expresa contraste u oposición.',
    aHy: 'Հակադրական շաղկապ (conjunción adversativa)։'
  },
  {
    n: 16,
    qEs: '¿En qué grado está el adjetivo «altísimo»?',
    qHy: 'Ածականի ո՞ր աստիճանն է։',
    aEs: 'En grado superlativo absoluto.',
    aHy: 'Բացարձակ գերադրական աստիճան (superlativo absoluto)։'
  },
  {
    n: 17,
    qEs: 'Analiza morfológicamente «cantábamos».',
    qHy: 'Կատարիր cantábamos բայի ձևաբանական վերլուծությունը։',
    aEs: 'Verbo cantar (1.ª conjugación), 1.ª persona del plural, pretérito imperfecto de indicativo, voz activa, aspecto imperfectivo, forma simple.',
    aHy: 'Cantar բայ (1-ին խոնարհում), 1-ին դեմք, հոգնակի, սահմանական եղանակի անցյալ անկատար, ներգործական սեռ, չավարտված ասպեկտ (imperfectivo), պարզ ձև։'
  },
  {
    n: 18,
    qEs: 'Analiza morfológicamente «habían registrado».',
    qHy: 'Վերլուծիր habían registrado բայը։',
    aEs: 'Verbo registrar (1.ª conjugación), 3.ª persona del plural, pretérito pluscuamperfecto de indicativo, voz activa, aspecto perfectivo, forma compuesta.',
    aHy: 'Registrar բայ (1-ին խոնարհում), 3-րդ դեմք, հոգնակի, վաղակատար անցյալ (pluscuamperfecto), սահմանական եղանակ, ներգործական սեռ, ավարտված ասպեկտ (perfectivo), բաղադրյալ ձև։'
  },
  {
    n: 19,
    qEs: '¿Qué tipo de perífrasis es «Tengo que trabajar»?',
    qHy: 'Ի՞նչ տեսակի բայական կառույց է։',
    aEs: 'Perífrasis verbal modal de obligación (tener que + infinitivo).',
    aHy: 'Պարտավորություն արտահայտող եղանակային բայական կառույց (modal de obligación)։'
  },
  {
    n: 20,
    qEs: '¿Qué tipo de perífrasis es «Sigue estudiando»?',
    qHy: 'Ի՞նչ տեսակի բայական կառույց է։',
    aEs: 'Perífrasis verbal aspectual continuativa / durativa (seguir + gerundio), indica acción que continúa.',
    aHy: 'Շարունակվող գործողություն արտահայտող ասպեկտային բայական կառույց (aspectual continuativa)։'
  },
  {
    n: 21,
    qEs: '¿Qué es un lexema?',
    qHy: 'Ի՞նչ է արմատը։',
    aEs: 'Es la parte de la palabra que contiene su significado léxico fundamental y se repite en su familia léxica.',
    aHy: 'Բառի այն մասն է, որը պարունակում է հիմնական իմաստը և կրկնվում է նույն բառաընտանիքում։'
  },
  {
    n: 22,
    qEs: '¿Qué significa MDP?',
    qHy: 'Ի՞նչ է նշանակում MDP։',
    aEs: 'Morfema derivativo prefijo: se coloca delante del lexema para formar una nueva palabra.',
    aHy: 'Բառակազմական նախածանց (Morfema derivativo prefijo), որը դրվում է արմատից առաջ։'
  },
  {
    n: 23,
    qEs: '¿Qué significa MDS?',
    qHy: 'Ի՞նչ է նշանակում MDS։',
    aEs: 'Morfema derivativo sufijo: se coloca detrás del lexema para formar una nueva palabra.',
    aHy: 'Բառակազմական վերջածանց (Morfema derivativo sufijo), որը դրվում է արմատից հետո։'
  },
  {
    n: 24,
    qEs: '¿Qué significa MF?',
    qHy: 'Ի՞նչ է նշանակում MF։',
    aEs: 'Morfema flexivo: expresa información gramatical (género, número, desinencias verbales) sin crear una palabra nueva.',
    aHy: 'Քերականական ձևույթ (Morfema flexivo), որը ցույց է տալիս սեռ, թիվ կամ բայական հատկանիշ՝ առանց նոր բառ ստեղծելու։'
  },
  {
    n: 25,
    qEs: 'Divide y clasifica la palabra «niñas».',
    qHy: 'Բաժանիր և դասակարգիր niñas բառը։',
    aEs: 'niñ (LEX) + a (MFG) + s (MFN). Es una palabra simple porque solo tiene un lexema y morfemas flexivos.',
    aHy: 'niñ (արմատ) + a (սեռի ձևույթ) + s (թվի ձևույթ)։ Պարզ բառ է (palabra simple), քանի որ ունի միայն մեկ արմատ և քերականական ձևույթներ։'
  },
  {
    n: 26,
    qEs: 'Divide y clasifica «florista».',
    qHy: 'Բաժանիր և դասակարգիր florista բառը։',
    aEs: 'flor (LEX) + ista (MDS). Es una palabra derivada.',
    aHy: 'flor (արմատ) + ista (վերջածանց)։ Ածանցավոր բառ է (palabra derivada)։'
  },
  {
    n: 27,
    qEs: 'Divide y clasifica «semicírculo».',
    qHy: 'Բաժանիր և դասակարգիր semicírculo բառը։',
    aEs: 'semi (MDP) + círculo (LEX / base). Es una palabra derivada por prefijación.',
    aHy: 'semi (նախածանց) + círculo (արմատ/հիմք)։ Ածանցավոր բառ է (palabra derivada)։'
  },
  {
    n: 28,
    qEs: 'Divide y clasifica «sacacorchos».',
    qHy: 'Բաժանիր և դասակարգիր sacacorchos բառը։',
    aEs: 'saca (LEX) + corchos (LEX). Es una palabra compuesta (formada por dos bases léxicas).',
    aHy: 'saca (արմատ) + corchos (արմատ)։ Բարդ բառ է (palabra compuesta)։'
  },
  {
    n: 29,
    qEs: 'Divide y clasifica «atornillar».',
    qHy: 'Բաժանիր և դասակարգիր atornillar բառը։',
    aEs: 'a (MDP) + tornill (LEX) + ar (MDS). Es una palabra parasintética, porque el prefijo y el sufijo se unen simultáneamente a la base.',
    aHy: 'a (նախածանց) + tornill (արմատ) + ar (վերջածանց)։ Պարասինթետիկ բառ է (parasintética), քանի որ նախածանցն ու վերջածանցը միանում են միաժամանակ։'
  },
  {
    n: 30,
    qEs: '¿Por qué «insoportable» es derivada y no parasintética?',
    qHy: 'Ինչո՞ւ insoportable-ը ածանցավոր է։',
    aEs: 'Porque ya existe previamente la palabra «soportable». Primero se forma «soportable» y después se añade el prefijo «in-», no de forma simultánea.',
    aHy: 'Որովհետև արդեն գոյություն ունի «soportable» բառը։ Նախ կազմվում է soportable-ը, հետո ավելանում է in- նախածանցը, ուստի այն ածանցավոր է (derivada)։'
  },
  {
    n: 31,
    qEs: 'Divide y clasifica «paracaidista» según el esquema del cuaderno.',
    qHy: 'Բաժանիր paracaidista բառը՝ ըստ տետրի դասակարգման։',
    aEs: 'para (LEX) + caid (LEX) + ista (MDS). Según el esquema escolar del cuaderno, es una palabra parasintética (LEX + LEX + MDS).',
    aHy: 'para (LEX) + caid (LEX) + ista (MDS)։ Տետրի դպրոցական դասակարգմամբ՝ պարասինթետիկ բառ է (parasintética)։'
  },
  {
    n: 32,
    qEs: '¿Qué diferencia hay entre sinonimia y antonimia?',
    qHy: 'Ի՞նչ տարբերություն կա հոմանիշների և հականիշների միջև։',
    aEs: 'La sinonimia se da entre palabras con significados iguales o semejantes (feliz / contento), mientras que la antonimia se da entre palabras con significados opuestos (alto / bajo).',
    aHy: 'Հոմանիշներն ունեն նույն կամ մոտ իմաստ (feliz – contento), իսկ հականիշները՝ հակառակ իմաստ (alto – bajo)։'
  },
  {
    n: 33,
    qEs: '¿Qué relación existe entre «hola» y «ola»?',
    qHy: 'Ի՞նչ կապ կա hola և ola բառերի միջև։',
    aEs: 'Homonimia: son palabras homófonas, porque se pronuncian igual pero se escriben de forma diferente y tienen distinto significado.',
    aHy: 'Համանունություն՝ նույնահունչ բառեր (homófonas), որոնք նույն կերպ են արտասանվում, բայց տարբեր են գրվում և ունեն տարբեր իմաստ (բարև / ալիք)։'
  },
  {
    n: 34,
    qEs: '¿Qué es la polisemia?',
    qHy: 'Ի՞նչ է բազմիմաստությունը։',
    aEs: 'Es el fenómeno por el cual una misma palabra tiene varios significados relacionados entre sí (por ejemplo: hoja, cabeza).',
    aHy: 'Երևույթ է, երբ նույն բառն ունի մի քանի փոխկապակցված իմաստներ (օրինակ՝ hoja, cabeza)։'
  },
  {
    n: 35,
    qEs: '¿Qué relación existe entre flor, florista y florero?',
    qHy: 'Ի՞նչ կապ կա այս բառերի միջև։',
    aEs: 'Forman una familia léxica, porque todas comparten el mismo lexema: «flor».',
    aHy: 'Կազմում են բառերի ընտանիք (familia léxica), քանի որ բոլորն ունեն նույն «flor» արմատը։'
  },
  {
    n: 36,
    qEs: '¿Cuáles son los tres géneros literarios principales?',
    qHy: 'Որո՞նք են երեք հիմնական գրական ժանրերը։',
    aEs: 'Género narrativo, género lírico y género dramático (o teatral).',
    aHy: 'Պատմողական (narrativo), քնարական (lírico) և դրամատիկական կամ թատերական (dramático / teatral)։'
  },
  {
    n: 37,
    qEs: '¿Qué es una acotación teatral?',
    qHy: 'Ի՞նչ է թատերական acotación-ը։',
    aEs: 'Es una indicación del autor, normalmente entre paréntesis, sobre los movimientos, gestos, tonos de voz o el escenario de los personajes.',
    aHy: 'Հեղինակի բեմական ցուցումն է (սովորաբար փակագծերում) դերասանների շարժումների, ժեստերի կամ բեմի վերաբերյալ։'
  },
  {
    n: 38,
    qEs: '¿Qué figura literaria aparece en «Tus ojos son estrellas»?',
    qHy: 'Ո՞ր արտահայտչամիջոցն է։',
    aEs: 'Metáfora, porque identifica directamente dos realidades distintas (ojos y estrellas) sin usar la palabra «como».',
    aHy: 'Փոխաբերություն (metáfora), քանի որ ուղղակիորեն նույնացնում է աչքերն ու աստղերը՝ առանց «como» բառի։'
  },
  {
    n: 39,
    qEs: '¿Qué figura aparece en «Corre como el viento»?',
    qHy: 'Ո՞ր արտահայտչամիջոցն է։',
    aEs: 'Símil o comparación, porque compara dos elementos usando el nexo comparativo «como».',
    aHy: 'Համեմատություն (símil), քանի որ համեմատում է՝ օգտագործելով «como» բառը։'
  },
  {
    n: 40,
    qEs: '¿Qué figura aparece en «Te he llamado mil veces»?',
    qHy: 'Ո՞ր արտահայտչամիջոցն է։',
    aEs: 'Hipérbole, porque exagera la realidad de forma intencionada.',
    aHy: 'Չափազանցություն (hipérbole), քանի որ միտումնավոր չափազանցնում է իրականությունը։'
  }
];

// =========================================================
// PARTE VI. SIMULACRO DE EXAMEN 1 (20 preguntas · 10 puntos)
// =========================================================
export const EXAM_ONE = {
  id: 'exam-1',
  titleEs: 'Examen de Lengua Castellana — Simulacro 1',
  titleHy: 'Փորձնական քննություն 1 · 1.º ESO · 20 հարց · 10 միավոր',
  pointsPerQuestion: 0.5,
  maxPoints: 10,
  buttonLabel: 'Corregir examen',
  scoringNoteEs: 'Cada respuesta correcta vale 0,5 puntos.',
  scoringNoteHy: 'Յուրաքանչյուր ճիշտ պատասխան՝ 0,5 միավոր։',
  closingNoteEs: 'Este material está preparado según los temas de 1.º ESO. Antes del examen conviene repasar el análisis morfológico de palabras, las diferencias entre MDP/MDS/MF, derivada y parasintética, los tiempos verbales, la voz activa/pasiva y el aspecto perfectivo/imperfectivo.',
  closingNoteHy: 'Այս նյութը կազմված է լուսանկարներում նշված թեմաների հիման վրա՝ լրացված 1.º ESO մակարդակին համապատասխան տեսությամբ և օրինակներով։ Քննությունից առաջ հատկապես կարևոր է կրկնել բառերի ձևաբանական վերլուծությունը, MDP/MDS/MF տարբերությունները, parasintética և derivada բառերի տարբերությունը, բայերի ժամանակները, voz activa/pasiva և aspecto perfectivo/imperfectivo։',
  questions: [
    { n: 1, qEs: '¿Qué tipo de palabra es «abrelatas»?', qHy: 'Ի՞նչ տեսակի բառ է «abrelatas»-ը։', options: ['A. Simple', 'B. Derivada', 'C. Compuesta', 'D. Parasintética'], correct: 2, explainEs: 'Compuesta: abre (LEX) + latas (LEX).', explainHy: 'Բարդ բառ է (compuesta)՝ կազմված երկու արմատից (abre + latas)։' },
    { n: 2, qEs: '¿Qué morfema es «des-» en «desleal»?', qHy: 'Ի՞նչ ձևույթ է «des-»-ը «desleal» բառում։', options: ['A. LEX', 'B. MDP', 'C. MDS', 'D. MFN'], correct: 1, explainEs: 'MDP (morfema derivativo prefijo), va delante del lexema.', explainHy: 'MDP՝ բառակազմական նախածանց։' },
    { n: 3, qEs: '¿Qué morfema es «-ista» en «florista»?', qHy: 'Ի՞նչ ձևույթ է «-ista»-ն «florista» բառում։', options: ['A. MDS', 'B. MDP', 'C. MFN', 'D. LEX'], correct: 0, explainEs: 'MDS (morfema derivativo sufijo), va detrás del lexema.', explainHy: 'MDS՝ բառակազմական վերջածանց։' },
    { n: 4, qEs: '¿Qué tipo de palabra es «enrojecer»?', qHy: 'Ի՞նչ տեսակի բառ է «enrojecer»-ը։', options: ['A. Compuesta', 'B. Simple', 'C. Pronombre', 'D. Parasintética'], correct: 3, explainEs: 'Parasintética: en- (MDP) + roj (LEX) + -ecer (MDS) unidos simultáneamente.', explainHy: 'Պարասինթետիկ բառ (parasintética)՝ նախածանցը և վերջածանցը միանում են միաժամանակ։' },
    { n: 5, qEs: '¿Qué tipo de palabra es «insoportable»?', qHy: 'Ի՞նչ տեսակի բառ է «insoportable»-ը։', options: ['A. Simple', 'B. Derivada', 'C. Compuesta', 'D. Parasintética'], correct: 1, explainEs: 'Derivada: existe «soportable» y se le añade el prefijo «in-».', explainHy: 'Ածանցավոր բառ (derivada), որովհետև «soportable» բառն արդեն գոյություն ունի։' },
    { n: 6, qEs: '¿Qué modalidad es «Ojalá ganemos»?', qHy: 'Նախադասության ո՞ր տեսակն է «Ojalá ganemos»-ը։', options: ['A. Dubitativa', 'B. Enunciativa', 'C. Desiderativa', 'D. Imperativa'], correct: 2, explainEs: 'Desiderativa: expresa un deseo con «ojalá».', explainHy: 'Ցանկություն արտահայտող նախադասություն (desiderativa)։' },
    { n: 7, qEs: '¿Qué función aparece en «¡Qué alegría!»?', qHy: 'Լեզվի ո՞ր գործառույթն է «¡Qué alegría!»-ում։', options: ['A. Fática', 'B. Referencial', 'C. Metalingüística', 'D. Expresiva'], correct: 3, explainEs: 'Expresiva o emotiva: transmite un sentimiento de alegría.', explainHy: 'Զգացմունքային գործառույթ (expresiva)։' },
    { n: 8, qEs: '¿Qué elemento de la comunicación recibe el mensaje?', qHy: 'Հաղորդակցության ո՞ր տարրն է ստանում հաղորդագրությունը։', options: ['A. Receptor', 'B. Emisor', 'C. Código', 'D. Canal'], correct: 0, explainEs: 'El receptor es la persona que recibe el mensaje.', explainHy: 'Ստացողը (receptor) ստանում է հաղորդագրությունը։' },
    { n: 9, qEs: '¿Qué tiempo verbal es «habíamos comido»?', qHy: 'Բայի ո՞ր ժամանակն է «habíamos comido»-ն։', options: ['A. Pretérito imperfecto', 'B. Pretérito pluscuamperfecto', 'C. Futuro compuesto', 'D. Condicional simple'], correct: 1, explainEs: 'Pretérito pluscuamperfecto de indicativo (habíamos + participio).', explainHy: 'Վաղակատար անցյալ (pretérito pluscuamperfecto)։' },
    { n: 10, qEs: '¿Qué aspecto tiene «cantaba»?', qHy: 'Ի՞նչ ասպեկտ ունի «cantaba» բայը։', options: ['A. Perfectivo', 'B. Pasivo', 'C. Imperfectivo', 'D. Imperativo'], correct: 2, explainEs: 'Imperfectivo: el pretérito imperfecto presenta la acción sin destacar su final.', explainHy: 'Չավարտված ասպեկտ (imperfectivo)։' },
    { n: 11, qEs: '¿Qué perífrasis expresa obligación?', qHy: 'Ո՞ր բայական կառույցն է արտահայտում պարտավորություն։', options: ['A. Acabo de llegar', 'B. Sigo leyendo', 'C. Voy a salir', 'D. Tengo que estudiar'], correct: 3, explainEs: '«Tengo que estudiar» (tener que + infinitivo) es modal de obligación.', explainHy: '«Tengo que estudiar»-ը պարտավորություն արտահայտող եղանակային կառույց է։' },
    { n: 12, qEs: '¿Qué categoría es «ayer»?', qHy: 'Ո՞ր խոսքի մասն է «ayer» բառը։', options: ['A. Adverbio de tiempo', 'B. Sustantivo', 'C. Adjetivo', 'D. Determinante'], correct: 0, explainEs: '«Ayer» es un adverbio de tiempo.', explainHy: '«Ayer»-ը ժամանակի մակբայ է (adverbio de tiempo)։' },
    { n: 13, qEs: '¿Qué relación existe entre «feliz» y «contento»?', qHy: 'Ի՞նչ կապ կա «feliz» և «contento» բառերի միջև։', options: ['A. Antonimia', 'B. Sinonimia', 'C. Homonimia', 'D. Polisemia'], correct: 1, explainEs: 'Sinonimia: tienen significados semejantes.', explainHy: 'Հոմանիշներ են (sinonimia)։' },
    { n: 14, qEs: '¿Qué género literario se escribe para ser representado?', qHy: 'Ո՞ր գրական ժանրն է գրվում բեմադրվելու համար։', options: ['A. Narrativo', 'B. Lírico', 'C. Dramático', 'D. Expositivo'], correct: 2, explainEs: 'El género dramático o teatral se escribe para ser representado.', explainHy: 'Դրամատիկական / թատերական ժանր (dramático)։' },
    { n: 15, qEs: '¿Qué figura aparece en «El viento canta»?', qHy: 'Ո՞ր արտահայտչամիջոցն է «El viento canta»-ում։', options: ['A. Hipérbole', 'B. Anáfora', 'C. Símil', 'D. Personificación'], correct: 3, explainEs: 'Personificación: atribuye una acción humana (cantar) al viento.', explainHy: 'Անձնավորում (personificación)՝ քամուն տրվում է մարդկային հատկանիշ։' },
    { n: 16, qEs: '¿Qué grado presenta «más alto que»?', qHy: 'Ածականի ո՞ր աստիճանն է «más alto que»-ն։', options: ['A. Positivo', 'B. Comparativo de superioridad', 'C. Superlativo absoluto', 'D. Comparativo de igualdad'], correct: 1, explainEs: 'Comparativo de superioridad (más + adjetivo + que).', explainHy: 'Գերազանցության համեմատական աստիճան։' },
    { n: 17, qEs: '¿Qué tipo de sustantivo es «amor»?', qHy: 'Գոյականի ո՞ր տեսակն է «amor» բառը։', options: ['A. Abstracto', 'B. Propio', 'C. Colectivo', 'D. Concreto'], correct: 0, explainEs: 'Abstracto: designa un sentimiento o idea.', explainHy: 'Վերացական գոյական (abstracto)։' },
    { n: 18, qEs: '¿Qué tipo de nexo es «porque»?', qHy: 'Ի՞նչ տեսակի շաղկապ է «porque»-ն։', options: ['A. Adversativo', 'B. Disyuntivo', 'C. Causal', 'D. Copulativo'], correct: 2, explainEs: 'Causal: introduce una causa o motivo.', explainHy: 'Պատճառական շաղկապ (causal)։' },
    { n: 19, qEs: '¿Qué propiedad del texto organiza las ideas de forma lógica?', qHy: 'Տեքստի ո՞ր հատկությունն է տրամաբանորեն կազմակերպում մտքերը։', options: ['A. Adecuación', 'B. Rima', 'C. Métrica', 'D. Coherencia'], correct: 3, explainEs: 'Coherencia: las ideas tienen sentido y organización lógica.', explainHy: 'Իմաստային ամբողջականություն (coherencia)։' },
    { n: 20, qEs: '¿Qué morfema es «-s» en «niñas»?', qHy: 'Ի՞նչ ձևույթ է «-s»-ը «niñas» բառում։', options: ['A. MDP', 'B. MFN', 'C. MDS', 'D. LEX'], correct: 1, explainEs: 'MFN: morfema flexivo de número (plural).', explainHy: 'MFN՝ թվի քերականական ձևույթ։' }
  ]
};
