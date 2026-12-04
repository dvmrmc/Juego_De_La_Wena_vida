/* El Camino De La Wena Vida — versión web.
   Textos basados en el game.rb original de David Ventura. */
(function () {
  const FASES = [
    {
      id: 'fase1',
      etapa: 'ETAPA 1 · 0 AÑOS',
      titulo: 'La sala de los recién nacíos',
      texto: [
        'Pongámonos en situación: acabas de nacer, o sea, 0 años. Estás en la sala esa donde ponen a los recién nacíos calvos.',
        'Uno de los recién nacíos calvos, con 13 pendientes y dos navajas, empieza a llorar reclamando a la grinpi de la enfermera un biberón de leche con tripis.',
        '¿Tú qué haces?'
      ],
      opciones: [
        {
          n: '1', t: 'Lloro para que a mí también me den leche con tripis',
          muerte: 'Te jartas de tripis con leche en menos de una semana, pero tienes la suerte de no morir y ser un cani estúpido durante el resto de tus cortos 7 años de vida.'
        },
        {
          n: '2', t: 'Me meo de miedo',
          muerte: 'La has cagao, porque el cani se ha quedao con tu calva y sabe en qué cuna duermes. Serás la primera víctima del calvo cani: no duras ni 6 horas vivo.'
        },
        {
          n: '3', t: 'Me quedo dormío, que así gasto menos energía y necesito menos leche',
          exito: '¡Gran elección! Has comenzado tu Camino de la Wena Vida de puta madre, porque la leche estaba podría y el cani se ha pegao 2 semanas cagándose por las patas abajo.'
        }
      ]
    },
    {
      id: 'fase2',
      etapa: 'ETAPA 2 · 7 AÑOS',
      titulo: 'La edad de los traumas',
      texto: [
        'Muy bien, has superado la primera etapa de tu vida, en la que tú y los que te rodeaban no habíais desarrollado vuestras mentes y erais una masa de instintos. Ahora entras en la edad de los traumas: tienes 7 años.',
        'Salir de la sala de las cunas gracias a ser un perro ha encaminado tu vida por el agradable camino del mínimo esfuerzo.',
        'Son las 6 de la tarde, la hora de la merienda, y te plantas en mitad del pasillo con un bocata de Nocilla. ¿Qué haces?'
      ],
      opciones: [
        {
          n: '1', t: 'Pillas el teléfono y llamas a tus colegas pa jugar al fúrbol',
          muerte: 'Tus colegas son unos animales de nacimiento: te pegan más patás a ti que al balón y terminas con 46 fracturas. En el hospital te viene a ver el siquiatra y, con la tontería de preguntarte si tienes un trauma por todas las piñas que te has llevao, te entra el trauma de que tienes un trauma (piénsalo, que seguro que no es tan difícil). Total, que te meten en un siquiátrico y un buen día te mueres en un arriesgado partido de petanca.'
        },
        {
          n: '2', t: 'Llamas a tus colegas pa hacer algo que produzca dinero y no canse',
          exito: 'Tus colegas y tú resultáis ser unos genios del negocio y os sacáis 500 pelas cada uno vendiéndole a unos yonkis del barrio las cosas que os encontráis en la nevera de vuestras casas, con las que os vais a disfrutar de vuestra infancia echando unas máquinas.'
        },
        {
          n: '3', t: 'Te pones a estudiar la tabla del 7',
          muerte: 'Te pones a comprobar con la calculadora si los resultados de la tabla del 7 te daban bien, pero como eres un vaina la calculadora te da calambre y coges un trauma con la electricidad que te hace morir con 8 años, intentando huir de la electricidad yéndote a vivir a una cueva.'
        },
        {
          n: '4', t: 'Llamas a tus colegas pa ir a mirarle las bragas a las niñas',
          muerte: 'Durante horas tus colegas y tú disfrutáis de vuestras primeras erecciones intencionadas. A ti te entra un trauma con las bragas en general y al día siguiente, camino del sicólogo, te atropella una moto.'
        }
      ]
    },
    {
      id: 'fase3',
      etapa: 'ETAPA 3 · ADOLESCENCIA',
      titulo: 'La etapa de folla',
      texto: [
        'Has triunfao en tu segunda etapa. Ahora entras en la adolescencia, la etapa de folla. Esta etapa va a ser definitiva a la hora de alcanzar La Wena Vida, así que mucho cuidaíto.',
        'Te pongo en situación: estás superando tus estudios a duras penas, ya que el truco de vender lo de la nevera ha evolucionao de muchas formas distintas (el mueble bar, drogas, etc.) y se puede decir que estás montao en el dólar.',
        'Con to ese dinero pa gastar no tienes tiempo pa casi nada. Total, que pese a que has desarrollado una personalidad un poco asquerosa, tienes una amiga íntima que, poco a poco, te da la impresión de que te está metiendo leña. ¿Qué haces?'
      ],
      opciones: [
        {
          n: '1', t: 'ME LA FOLLO',
          muerte: 'Eres el triunfador de la clase: la amiga esa está tela de wena y además descubres que todas esas pajillas te han convertío en un genio del sexo. Tu amiga le cuenta la experiencia a todas sus "adolescentes amigas", que por supuesto quieren probar. Total, que después de unas semanas te has jartao de folla y te llaman "el solo universitarias" (estás en 1º de bachiller) por razones evidentes. Pero entonces te das cuenta de que tienes gonorrea, clamidiasis, sífilis, herpes, condiloma, tricomoniasis, candidiasis... y el SIDA. Total, que del susto te entra una otitis que no te deja oír y, cuando estás cruzando la calle, te atropella un camión de los helados americano porque no oíste la asquerosa canción.'
        },
        {
          n: '2', t: 'NO me la follo',
          exito: 'Tu primera impresión (y la del resto del mundo masculino) es que la has cagao. De hecho yo, que soy el que hace el juego, pienso que la has cagao. Pero los acontecimientos se tuercen de una manera inesperada: tu amiga, que estaba muy wena, le cuenta a todas sus amigas que le dijiste que vuestra amistad era demasiado fuerte como para romperla por algo así. Entonces todas esas tías que antes te odiaban ahora te aman y quieren echar un polvo contigo. Tu fama de gran follador se extiende por todo el mundo y llega hasta Hollywood, donde una tal Salma quiere conocerte. Total, que te hace el numerito de Abierto Hasta El Amanecer.'
        },
        {
          n: '3', t: '', secreta: true,
          muerte: '¡¡Eres una máquina!! ¡¡Has descubierto el nivel secreto!! En él, aparte de conseguir 50 puntos, te mueres, porque aquí mando yo y me parece que hay que estar mu colgao para haber metío el 3 xDDDDDD. Está claro que había que darle al 1 (y no me digas que te has equivocao, porque el 3 y el 1 están separados).'
        }
      ]
    },
    {
      id: 'fase4',
      etapa: 'ETAPA 4 · ADULTO (FÍSICAMENTE)',
      titulo: 'La etapa de triunfa',
      texto: [
        'Has llegado a la última etapa de la vida, la llamada etapa de triunfa. Eres adulto (físicamente), has demostrao tu instinto de supervivencia, tu capacidad de hacer poco y ganar mucho y eres un follón. Ahora solo te falta el tesoro más preciado: cantidades ingentes de dinero.',
        'La situación es la siguiente: has terminado una ingeniería (único camino hacia la riqueza, o el más rápido) y tienes que hacer el proyecto fin de carrera. Pero tu falta de estudio durante toda tu vida ha hecho que tus expectativas para este trabajo final sean muy pobres.',
        'Sin embargo, sabes de un alumno de la facultad que está preparando un proyecto brutal que va a revolucionar el mundo como nada lo había hecho desde que se creó a la madre que te limpia la casa. ¿Qué haces?'
      ],
      opciones: [
        {
          n: '1', t: 'Lo matas (es la única manera), lo pisoteas y le robas el proyecto',
          victoria: 'Llegas con tu flamante nuevo proyecto dispuesto a comerte el mundo. A duras penas consigues que se lo crean, pero al final montas una empresa en torno al invento y te haces ultrabillonario. Pero el dinero no da la felicidad... APOTEKIE Y YA.'
        },
        {
          n: '2', t: 'Mandas un SMS al 5677 y te pones la canción de Bisbal en el móvil',
          muerte: 'Te cobran un euro + IVA y acaban con el resto de tu fortuna. Te mueres pobre, pero cada vez que te llaman al móvil el condicionamiento al que te ha sometido TVE con los mensajes hipnóticos de Operación Triunfo te hace sentir una artificial y casi desagradable sensación de alegría. Te cruzas a Bisbal por la calle y te da un infarto.'
        },
        {
          n: '3', t: 'Te repasas la tabla del 7, ya que no te la estudiaste en su día',
          muerte: 'Te da calambre la calculadora que no habías abierto desde que tu madre te la compró cuando tenías 7 años. Te causa un paro en tu pobre corazón y te quedas hecho un genio de la física pero con la desventaja de que no eres inteligente. No te mueres, pero casi.'
        },
        {
          n: '4', t: 'Llamas a Salma',
          muerte: 'Te vuelve a hacer la escenita de Abierto Hasta El Amanecer, pero ya no es lo mismo, así que la raptas y cobras por que le haga el numerito a otras personas. Triunfas, ya que no haces nada pero estás forrao de dinero... y aun así esto cuenta como muerte, porque lo digo yo.'
        },
        {
          n: '5', t: 'Te dedicas a tu pasión escondida: SER TENISTA',
          muerte: 'Fracasas porque el tenis dejó de existir en 2007 a causa de la invasión alienígena. Entrenando te pegas con una bola en los cojones y te matas.'
        },
        {
          n: '6', t: 'Presentas tu propio proyecto',
          muerte: 'Suspendes de por vida, ya que el que te evalúa el proyecto es alérgico al pegamento de contacto. Te pega la alergia y tú también te mueres.'
        },
        {
          n: '7', t: 'Presentas tu propio proyecto pero te follas a todas las profesoras/profesores que te evalúan',
          muerte: 'Follarte a la fea vieja empitonada de IP1 te hace plantearte el suicidio como profesión (y triunfas en tu profesión).'
        },
        {
          n: '8', t: 'La 2 y la 4 son ciertas',
          muerte: 'Apetekan. Esta palabra tan rara te mata porque sí.'
        },
        {
          n: '9', t: 'No haces nada (en plan Homer)',
          victoria: 'Mientras estás parado pensando en nada te cae un rayo, y en tu cabeza solo queda eso mismo: nada. Conclusión: eres feliz el resto de tu vida.'
        },
        {
          n: '12', t: '(La 10 y la 11 me las salto porque no se me ocurre nada) Agarra la palanca y... ¡¡TIRA!!',
          muerte: '¡¡Te toca un ladrillo pa metértelo por el culo!! El dolor te mata.'
        }
      ]
    }
  ];

  const $ = sel => document.querySelector(sel);
  const app = $('#app');
  const params = new URLSearchParams(location.search);
  const DATA = WenaLink.decode(params.get('d')) || { n: '', m: '', u: '' };

  let muertes = 0;
  let faseIdx = 0;

  function el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v; // solo para SVG propio
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    (Array.isArray(children) ? children : [children]).forEach(c => {
      if (c == null) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function scene(key, stamp) {
    const wrap = el('div', { class: 'scene', html: SCENES[key] });
    if (stamp) wrap.appendChild(el('div', { class: 'stamp stamp-' + stamp.kind }, stamp.text));
    return wrap;
  }

  function render(nodes, focusSel) {
    app.innerHTML = '';
    const card = el('main', { class: 'card pop' }, nodes);
    app.appendChild(card);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    // Solo se enfoca un botón en pantallas sin elección (para no destacar ninguna opción)
    if (focusSel) {
      const f = card.querySelector(focusSel);
      if (f) f.focus({ preventScroll: true });
    }
  }

  function counter() {
    return muertes ? el('div', { class: 'deaths' }, `☠ Muertes: ${muertes}`) : null;
  }

  // ---------- Pantallas ----------

  function landing() {
    const nombre = DATA.n.trim();
    render([
      el('div', { class: 'logo' }, [
        el('span', { class: 'logo-small' }, 'EL CAMINO DE LA'),
        el('span', { class: 'logo-big' }, 'WENA VIDA')
      ]),
      scene('landing'),
      el('h1', { class: 'hello' }, nombre ? `¡Bienvenid@, ${nombre}!` : '¡Bienvenid@, criatura!'),
      DATA.m ? el('p', { class: 'msg' }, DATA.m) : null,
      el('p', {}, 'Estás a punto de recorrer el mítico Camino De La Wena Vida: un juego conversacional creado en la universidad, ahora con dibujitos.'),
      el('p', {}, 'Cuatro etapas. Una vida. Muchas formas absurdas de morir. Si llegas al final de forma positiva, te espera un premio.'),
      el('button', { class: 'btn btn-go', onclick: () => { faseIdx = 0; fase(); } }, '¡EMPEZAR A VIVIR! ▶')
    ]);
  }

  function fase() {
    const f = FASES[faseIdx];
    const visibles = f.opciones.filter(o => !o.secreta);
    const secreta = f.opciones.find(o => o.secreta);
    render([
      el('div', { class: 'topbar' }, [
        el('span', { class: 'badge' }, f.etapa),
        el('span', { class: 'progress' }, FASES.map((_, i) => el('i', { class: i < faseIdx ? 'done' : i === faseIdx ? 'now' : '' }))),
        counter()
      ]),
      el('h2', {}, f.titulo),
      scene(f.id),
      el('div', { class: 'story' }, f.texto.map(p => el('p', {}, p))),
      el('div', { class: 'options' }, visibles.map(o =>
        el('button', { class: 'btn opt', 'data-key': o.n, onclick: () => elegir(o) }, [
          el('b', {}, o.n), el('span', {}, o.t)
        ])
      )),
      secreta ? el('button', { class: 'secret', 'data-key': secreta.n, 'aria-label': 'Opción 3', onclick: () => elegir(secreta) }, secreta.n + ')') : null,
      el('p', { class: 'hint' }, 'Truco: también puedes pulsar el número en el teclado.')
    ]);
  }

  function elegir(o) {
    if (o.muerte) return muerte(o.muerte);
    if (o.victoria) return victoria(o.victoria);
    return exito(o.exito);
  }

  function exito(texto) {
    const f = FASES[faseIdx];
    render([
      el('div', { class: 'topbar' }, [el('span', { class: 'badge' }, f.etapa), counter()]),
      scene(f.id, { kind: 'ok', text: '¡SUPERADO!' }),
      el('div', { class: 'story' }, [el('p', {}, texto)]),
      el('button', { class: 'btn btn-go', onclick: () => { faseIdx++; fase(); } }, 'SIGUIENTE ETAPA ▶')
    ]);
  }

  function muerte(texto) {
    muertes++;
    render([
      el('div', { class: 'topbar' }, [el('span', { class: 'badge badge-dead' }, 'GAME OVER'), counter()]),
      scene('muerte', { kind: 'dead', text: '¡MUERTO!' }),
      el('div', { class: 'story' }, [el('p', {}, texto)]),
      el('p', { class: 'laugh' }, '¡¡¡Te has muerto, mamón!!! Juajuajuajuajua (risa de malo estreñío)'),
      el('button', { class: 'btn btn-dead', onclick: () => { faseIdx = 0; fase(); } }, 'VOLVER A NACER ↺')
    ], '.btn-dead');
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
  }

  function victoria(texto) {
    const premio = DATA.u;
    render([
      el('div', { class: 'topbar' }, [el('span', { class: 'badge badge-win' }, '¡WENA VIDA ALCANZADA!'), counter()]),
      scene('victoria', { kind: 'win', text: '¡HAS TRIUNFAO!' }),
      el('div', { class: 'story' }, [el('p', {}, texto)]),
      el('p', { class: 'win-text' }, 'HAS TRIUNFAO, HAS RECORRIDO EL CAMINO DE LA WENA VIDA. Y ahora estudia, que hay que estar mu aburrío pa jugar a esto.'),
      premio
        ? el('a', { class: 'btn btn-prize', href: premio, target: '_blank', rel: 'noopener noreferrer' }, '🎁 RECOGER TU PREMIO')
        : el('p', { class: 'msg' }, '(Aquí iría tu premio, pero este enlace no trae ninguno. Pídeselo a quien te lo mandó.)'),
      el('details', { class: 'credits' }, [
        el('summary', {}, 'Créditos'),
        el('p', {}, '— Banda sonora: ChoPe'),
        el('p', {}, '— Canción principal (ChoPe ChoPe, ChoPe ChuLo): ChoPe. Efectivamente, te has dado cuenta de que el jueguecito no tiene música, pero seguro que 2 o 3 (muy posiblemente tú entre ellos) estén todavía subiéndole el volumen a los altavoces.'),
        el('p', {}, '— BetaTesters: Pablo Iñigo Blasco y Javier Carnero Iglesias'),
        el('p', {}, '— Apoyo moral: Pablo Iñigo Blasco y Antonio J.'),
        el('p', { class: 'prod' }, 'Producción: MICROCHOP')
      ]),
      el('button', { class: 'btn btn-small', onclick: () => { muertes = 0; faseIdx = 0; landing(); } }, 'Jugar otra vez')
    ], '.btn-prize, .btn');
    confetti();
  }

  function confetti() {
    const colors = ['#ff2e6e', '#ffe14d', '#06d6a0', '#7b2ff7', '#2ec4b6', '#fb5607'];
    for (let i = 0; i < 80; i++) {
      const c = el('i', { class: 'confetti' });
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 1.5 + 's';
      c.style.animationDuration = 2.5 + Math.random() * 2 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }
  }

  // Atajos de teclado: pulsa el número de la opción
  let buffer = '';
  let bufferTimer;
  document.addEventListener('keydown', e => {
    if (!/^[0-9]$/.test(e.key)) return;
    buffer += e.key;
    clearTimeout(bufferTimer);
    const tryPress = () => {
      const b = app.querySelector(`[data-key="${buffer}"]`);
      buffer = '';
      if (b) b.click();
    };
    // "1" podría ser el inicio de "12": esperamos un pelín
    if (buffer === '1' && app.querySelector('[data-key="12"]')) bufferTimer = setTimeout(tryPress, 450);
    else tryPress();
  });

  // Sin animación de "temblor" si el usuario prefiere menos movimiento
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('#wob animate').forEach(a => a.remove());
  }

  landing();
})();
