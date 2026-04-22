// questions.js — Actividad CES en Casa
// Videos: La Biología Digital y la IA | La Advertencia Final de Huang | NO aprendas a Programar
// ── Total: 50 pts (5 preguntas × 2 pts + 40 preguntas × 1 pt) ─────────────

const QUIZ_SECTIONS = [
  { id: 1, name: "Video 1 — Biología Digital e IA",     abbrev: "Video 1", color: "#3B82F6" },
  { id: 2, name: "Video 2 — La Advertencia de Huang",   abbrev: "Video 2", color: "#8B5CF6" },
  { id: 3, name: "Video 3 — Aprende a Pensar",          abbrev: "Video 3", color: "#10B981" },
];

const QUIZ_QUESTIONS = [

  // ══════════════════════════════════════════════════════
  // SECCIÓN 1 — Video 1: La Biología Digital y la IA (17 pts)
  // ══════════════════════════════════════════════════════

  {
    id: 1, section: 1, points: 1,
    topic: "El impacto histórico de la IA",
    question: "Jensen Huang compara el impacto actual de la IA con un gran momento histórico. Completa la afirmación correcta.",
    code:
`El orador compara la IA con una nueva [1] industrial
que, a diferencia del vapor o la electricidad que amplificaron
la energía física, amplifica nuestra [2] humana.

Además, menciona que llamarla el "[3] iPhone" de la IA
se queda corto para describir su magnitud.`,
    blanks: [
      { id: 1, options: ["revolución", "crisis", "transición", "interrupción"], correct: "revolución" },
      { id: 2, options: ["inteligencia", "productividad", "creatividad", "memoria"], correct: "inteligencia" },
      { id: 3, options: ["momento", "instante", "período", "ciclo"], correct: "momento" },
    ],
  },

  {
    id: 2, section: 1, points: 1,
    topic: "El próximo gran campo de la computación",
    question: "Según el video, ¿cuál es el próximo gran campo de la computación? Completa la frase del orador.",
    code:
`Según Jensen Huang, el próximo gran campo de la computación
es la [1].

El orador afirma que ya no es solo una ciencia [2],
sino que es "[3] nuevo código".`,
    blanks: [
      { id: 1, options: ["biología", "química", "física cuántica", "neurología"], correct: "biología" },
      { id: 2, options: ["observacional", "experimental", "teórica", "empírica"], correct: "observacional" },
      { id: 3, options: ["el", "un", "su", "del"], correct: "el" },
    ],
  },

  {
    id: 3, section: 1, points: 1,
    topic: "Biología tradicional: serendipia y ensayo/error",
    question: "¿Por qué la biología tradicional era una ciencia impulsada por la suerte? Completa la descripción.",
    code:
`Durante siglos, la biología consistió en observar mediante
[1], diseccionar organismos y probar miles de
compuestos químicos al [2] en placas de Petri,

esperando que alguno [3] sin efectos letales.
Por eso se consideraba una ciencia de serendipia.`,
    blanks: [
      { id: 1, options: ["microscopios", "telescopios", "espectrómetros", "calculadoras"], correct: "microscopios" },
      { id: 2, options: ["azar", "orden", "criterio", "diseño"], correct: "azar" },
      { id: 3, options: ["funcionara", "fallara", "reaccionara", "mutara"], correct: "funcionara" },
    ],
  },

  {
    id: 4, section: 1, points: 1,
    topic: "ADN como información y software de la vida",
    question: "Desde los primeros principios computacionales, ¿qué es el ADN? Completa la analogía.",
    code:
`Desde los primeros principios computacionales:

El ADN es [1]. El código genético está escrito
con cuatro letras [2] que escriben el "software de la vida".

Las proteínas actúan como las [3] que ejecutan
dicho software.`,
    blanks: [
      { id: 1, options: ["información", "energía", "materia", "estructura"], correct: "información" },
      { id: 2, options: ["base", "clave", "digital", "binarias"], correct: "base" },
      { id: 3, options: ["máquinas", "células", "neuronas", "enzimas"], correct: "máquinas" },
    ],
  },

  {
    id: 5, section: 1, points: 1,
    topic: "Límites de la Ley de Moore para biología",
    question: "¿Por qué la Ley de Moore no basta para simular biología molecular? Completa la explicación.",
    code:
`La Ley de Moore ya no es suficiente porque:

1. La complejidad de simular el [1] de proteínas
   es astronómica comparada con digitalizar texto.

2. La física [2] impide seguir reduciendo y
   acelerando los chips CPU tradicionales al mismo ritmo.`,
    blanks: [
      { id: 1, options: ["plegamiento", "movimiento", "crecimiento", "análisis"], correct: "plegamiento" },
      { id: 2, options: ["térmica", "cuántica", "molecular", "nuclear"], correct: "térmica" },
    ],
  },

  {
    id: 6, section: 1, points: 1,
    topic: "CUDA y la apuesta de NVIDIA",
    question: "¿Qué tecnología creó NVIDIA para posibilitar el paralelismo masivo? Completa los datos.",
    code:
`Hace casi 20 años, NVIDIA tuvo que crear [1] e invertir
fuertemente en computación acelerada mediante [2].

A pesar de que inicialmente Wall Street no lo entendió y
[3] severamente a la empresa por esta decisión.`,
    blanks: [
      { id: 1, options: ["CUDA", "TensorFlow", "OpenCL", "DirectX"], correct: "CUDA" },
      { id: 2, options: ["GPUs", "CPUs", "TPUs", "FPGAs"], correct: "GPUs" },
      { id: 3, options: ["penalizó", "apoyó", "ignoró", "financió"], correct: "penalizó" },
    ],
  },

  {
    id: 7, section: 1, points: 2,
    topic: "Generar vs. Descubrir fármacos",
    question: "¿Qué cambio de paradigma ocurre en el desarrollo de medicamentos con IA generativa? (2 pts)",
    code:
`ANTES: Era necesario "[1]" fármacos — proceso
ineficiente que suele fallar en un 90 %.

AHORA: Podemos "[2]" estructuras proteicas y
moléculas que nunca han [3] en la naturaleza.`,
    blanks: [
      { id: 1, options: ["descubrir", "sintetizar", "probar", "buscar"], correct: "descubrir" },
      { id: 2, options: ["generar", "copiar", "buscar", "catalogar"], correct: "generar" },
      { id: 3, options: ["existido", "aparecido", "evolucionado", "formado"], correct: "existido" },
    ],
  },

  {
    id: 8, section: 1, points: 1,
    topic: "Analogía lingüística de Jensen Huang",
    question: "¿Qué analogía lingüística usa Huang para explicar cómo la IA entiende la biología?",
    code:
`Jensen Huang compara:

  Secuencias de aminoácidos  →  [1]
  Proteínas                  →  [2]
  Función biológica final    →  el [3] del lenguaje`,
    blanks: [
      { id: 1, options: ["palabras", "letras", "párrafos", "frases"], correct: "palabras" },
      { id: 2, options: ["oraciones", "capítulos", "libros", "textos"], correct: "oraciones" },
      { id: 3, options: ["significado", "contexto", "origen", "sonido"], correct: "significado" },
    ],
  },

  {
    id: 9, section: 1, points: 1,
    topic: "Consejo contraintuitivo a estudiantes",
    question: "¿Qué consejo contraintuitivo se les da a los estudiantes respecto a programación y carrera?",
    code:
`Consejo: Estudia el [1] del problema
(biología, química, agricultura) en lugar de solo aprender
a programar (como C++ o Java).

El nuevo lenguaje de programación es el lenguaje [2],
y la IA escribirá el código.

Los humanos deben aportar el "[3]", no el "cómo".`,
    blanks: [
      { id: 1, options: ["dominio", "lenguaje", "algoritmo", "sistema"], correct: "dominio" },
      { id: 2, options: ["humano", "matemático", "binario", "formal"], correct: "humano" },
      { id: 3, options: ["qué", "cómo", "por qué", "cuándo"], correct: "qué" },
    ],
  },

  {
    id: 10, section: 1, points: 1,
    topic: "Fábricas de IA para la biología",
    question: "¿A qué se refiere el término 'Fábricas de IA para la biología'?",
    code:
`Las "Fábricas de IA para la biología" son centros de datos
masivos llenos de [1] que simulan millones de
interacciones [2] por segundo.

Su objetivo es explorar espacios químicos para curar el cáncer,
el Alzheimer o diseñar enzimas que degraden [3].`,
    blanks: [
      { id: 1, options: ["supercomputadoras", "laboratorios", "microscopios", "servidores web"], correct: "supercomputadoras" },
      { id: 2, options: ["moleculares", "neuronales", "celulares", "digitales"], correct: "moleculares" },
      { id: 3, options: ["plástico", "carbono", "nitrógeno", "metales"], correct: "plástico" },
    ],
  },

  {
    id: 11, section: 1, points: 1,
    topic: "Mercado de cero billones de dólares",
    question: "¿Qué es un mercado de 'cero billones de dólares'?",
    code:
`Un mercado de "cero billones de dólares" es un problema
tan [1] computacionalmente que nadie paga
por resolverlo porque se asume [2].

Sin embargo, al romper esa barrera, se desbloquea un
valor [3] y se crea una industria completamente nueva.`,
    blanks: [
      { id: 1, options: ["complejo", "costoso", "lento", "arriesgado"], correct: "complejo" },
      { id: 2, options: ["imposible", "irrelevante", "innecesario", "inútil"], correct: "imposible" },
      { id: 3, options: ["infinito", "marginal", "potencial", "limitado"], correct: "infinito" },
    ],
  },

  {
    id: 12, section: 1, points: 1,
    topic: "Jerarquías y comunicación en NVIDIA",
    question: "¿Por qué el orador prefiere estructuras corporativas extremadamente planas?",
    code:
`El orador considera que las [1] son enemigas
de la verdad y distorsionan la información.

Para resolver problemas complejos, la comunicación debe
fluir [2] para que cualquiera pueda desafiar
a la autoridad basándose en [3].`,
    blanks: [
      { id: 1, options: ["jerarquías", "reuniones", "estrategias", "políticas"], correct: "jerarquías" },
      { id: 2, options: ["rápidamente", "verticalmente", "silenciosamente", "formalmente"], correct: "rápidamente" },
      { id: 3, options: ["datos", "intuición", "experiencia", "antigüedad"], correct: "datos" },
    ],
  },

  {
    id: 13, section: 1, points: 1,
    topic: "Lección del fracaso de la Riva 128",
    question: "¿Qué lección vital aprendió NVIDIA tras estar al borde de la quiebra con la Riva 128?",
    code:
`Tras el fracaso de la Riva 128, NVIDIA aprendió:

 - Tener [1] y resiliencia ante el fracaso.
 - [2] rápido cuando el mercado lo requiere.
 - Entender que no importa la inteligencia propia:
   el mercado y las leyes de la [3]
   tienen la última palabra.`,
    blanks: [
      { id: 1, options: ["humildad", "ambición", "cautela", "paciencia"], correct: "humildad" },
      { id: 2, options: ["pivotar", "escalar", "expandir", "invertir"], correct: "pivotar" },
      { id: 3, options: ["física", "química", "biología", "economía"], correct: "física" },
    ],
  },

  {
    id: 14, section: 1, points: 2,
    topic: "Gemelo digital de un paciente",
    question: "¿Cuál es el propósito de crear un 'gemelo digital' de un paciente en medicina? (2 pts)",
    code:
`El objetivo es probar un [1] experimental
miles de veces en la simulación computacional de un paciente
(con su mismo ADN e historial médico).

Esto permite predecir [2] y toxicidad
antes de aplicarlo en el mundo [3].`,
    blanks: [
      { id: 1, options: ["tratamiento", "diagnóstico", "medicamento", "procedimiento"], correct: "tratamiento" },
      { id: 2, options: ["eficacia", "costo", "velocidad", "disponibilidad"], correct: "eficacia" },
      { id: 3, options: ["real", "virtual", "clínico", "experimental"], correct: "real" },
    ],
  },

  {
    id: 15, section: 1, points: 1,
    topic: "La Ley de Huang vs. Ley de Moore",
    question: "¿En qué consiste la 'Ley de Huang' y cómo se diferencia de la Ley de Moore?",
    code:
`Ley de Moore: los chips tradicionales mejoran al doble
cada [1] años.

Ley de Huang: el rendimiento de la IA se duplica cada
[2] meses gracias al "codiseño": optimizar el chip
pensando en el algoritmo y viceversa.

Esto significa que la IA mejora [3] veces más rápido.`,
    blanks: [
      { id: 1, options: ["2", "1", "3", "5"], correct: "2" },
      { id: 2, options: ["6", "12", "18", "3"], correct: "6" },
      { id: 3, options: ["4", "2", "10", "100"], correct: "4" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // SECCIÓN 2 — Video 2: La Advertencia Final de Jensen Huang (17 pts)
  // ══════════════════════════════════════════════════════

  {
    id: 16, section: 2, points: 1,
    topic: "El mensaje invertido sobre programación",
    question: "¿Cuál es el mensaje actual de Huang comparado con el mensaje tradicional de líderes tecnológicos?",
    code:
`Mensaje TRADICIONAL (últimos 10-15 años):
  Era vital que todos aprendieran a [1]
  (como C++, Java o Python).

Mensaje ACTUAL de Huang:
  La barrera tecnológica ha [2] y ahora nadie
  debería tener que aprender a programar para [3].`,
    blanks: [
      { id: 1, options: ["programar", "diseñar", "calcular", "administrar"], correct: "programar" },
      { id: 2, options: ["caído", "subido", "cambiado", "desaparecido"], correct: "caído" },
      { id: 3, options: ["crear", "trabajar", "innovar", "competir"], correct: "crear" },
    ],
  },

  {
    id: 17, section: 2, points: 1,
    topic: "El lenguaje más poderoso del mundo",
    question: "Según Jensen Huang, ¿cuál es hoy el lenguaje de programación más poderoso del mundo?",
    code:
`Según Jensen Huang, el lenguaje de programación más poderoso
del mundo hoy es el lenguaje [1].

Ahora, si puedes [2] y hablar, puedes instruir
a la máquina para que [3] por ti.`,
    blanks: [
      { id: 1, options: ["humano", "Python", "matemático", "binario"], correct: "humano" },
      { id: 2, options: ["razonar", "codificar", "diseñar", "calcular"], correct: "razonar" },
      { id: 3, options: ["programe", "diseñe", "trabaje", "aprenda"], correct: "programe" },
    ],
  },

  {
    id: 18, section: 2, points: 1,
    topic: "Del 'cómo' al 'qué': ascenso en la cadena de valor",
    question: "¿Qué cambio fundamental ocurre en la labor humana al delegar el 'cómo' a la IA?",
    code:
`Al delegar el "cómo" a la inteligencia artificial:

  - Dejamos de preocuparnos por la [1] (cómo).
  - Nos obsesionamos con la [2] (qué y por qué).

Esto nos hace [3] en la cadena de valor,
enfocándonos en decisiones de mayor impacto.`,
    blanks: [
      { id: 1, options: ["sintaxis", "semántica", "lógica", "gramática"], correct: "sintaxis" },
      { id: 2, options: ["semántica", "sintaxis", "pragmática", "estructura"], correct: "semántica" },
      { id: 3, options: ["ascender", "descender", "especializarnos", "automatizarnos"], correct: "ascender" },
    ],
  },

  {
    id: 19, section: 2, points: 1,
    topic: "Materia prima y producto final de la nueva industria",
    question: "En la nueva revolución industrial de Huang, ¿cuáles son la materia prima y el producto final?",
    code:
`En la nueva revolución industrial:

  Materia prima:   [1] + electricidad
  Producto final:  [2]

Así como las fábricas antes producían bienes físicos,
las nuevas "fábricas de IA" producen [3].`,
    blanks: [
      { id: 1, options: ["datos", "código", "software", "hardware"], correct: "datos" },
      { id: 2, options: ["inteligencia", "información", "energía", "computación"], correct: "inteligencia" },
      { id: 3, options: ["inteligencia", "robots", "aplicaciones", "chips"], correct: "inteligencia" },
    ],
  },

  {
    id: 20, section: 2, points: 1,
    topic: "El muro de la física en los transistores",
    question: "¿Por qué la Ley de Moore (escala de Dennard) dejó de ser suficiente?",
    code:
`La Ley de Moore dejó de funcionar porque la [1]
impuso un muro que impide seguir encogiendo
[2] indefinidamente.

Ya no es posible obtener el doble de rendimiento
por el mismo [3] y energía.`,
    blanks: [
      { id: 1, options: ["física", "química", "biología", "economía"], correct: "física" },
      { id: 2, options: ["transistores", "circuitos", "chips", "procesadores"], correct: "transistores" },
      { id: 3, options: ["costo", "tiempo", "espacio", "material"], correct: "costo" },
    ],
  },

  {
    id: 21, section: 2, points: 1,
    topic: "Principio de computación acelerada de NVIDIA",
    question: "¿En qué consiste el principio de la computación acelerada propuesto por NVIDIA?",
    code:
`El principio de computación acelerada consiste en:

Tomar el [1] % del código que consume el
[2] % del tiempo de ejecución y procesarlo
en [3] utilizando la GPU.

Esto puede acelerar el trabajo entre 100 y 1000 veces.`,
    blanks: [
      { id: 1, options: ["5", "10", "50", "1"], correct: "5" },
      { id: 2, options: ["99", "50", "75", "90"], correct: "99" },
      { id: 3, options: ["paralelo", "secuencia", "serie", "ciclos"], correct: "paralelo" },
    ],
  },

  {
    id: 22, section: 2, points: 1,
    topic: "NVIDIA y los mercados de cero billones",
    question: "¿Por qué Huang afirma que NVIDIA no tiene competidores?",
    code:
`NVIDIA se niega a participar en mercados donde el
[1] ya está resuelto.

Se enfocan exclusivamente en problemas tan difíciles y
complejos que nadie más se atreve a tocarlos:
los mercados de [2] billones de dólares.

Al resolver lo "imposible", crean [3] completamente nuevas.`,
    blanks: [
      { id: 1, options: ["problema", "precio", "producto", "mercado"], correct: "problema" },
      { id: 2, options: ["0", "1", "10", "100"], correct: "0" },
      { id: 3, options: ["industrias", "empresas", "tecnologías", "soluciones"], correct: "industrias" },
    ],
  },

  {
    id: 23, section: 2, points: 1,
    topic: "Qué es CUDA y su propósito original",
    question: "¿Qué es CUDA y cuál fue su propósito original cuando se lanzó?",
    code:
`CUDA es una arquitectura de [1] que permitió a
científicos e investigadores usar las tarjetas gráficas
(GPUs) para realizar cálculos [2] generales
(supercomputación).

Su propósito original no era solo renderizar [3].`,
    blanks: [
      { id: 1, options: ["software", "hardware", "firmware", "middleware"], correct: "software" },
      { id: 2, options: ["lineales", "cuánticos", "neurales", "estadísticos"], correct: "lineales" },
      { id: 3, options: ["videojuegos", "imágenes médicas", "simulaciones", "animaciones"], correct: "videojuegos" },
    ],
  },

  {
    id: 24, section: 2, points: 1,
    topic: "Reacción de Wall Street ante CUDA",
    question: "¿Cómo reaccionaron los inversores ante el enorme gasto de crear CUDA?",
    code:
`Cuando NVIDIA gastó enormes recursos en crear CUDA:

Wall Street [1] severamente a la empresa.
Las ganancias [2] y la capitalización de
mercado se mantuvo plana o cayó.

Los inversores no entendían por qué se incluía
[3] en tarjetas de videojuegos.`,
    blanks: [
      { id: 1, options: ["castigó", "apoyó", "ignoró", "financió"], correct: "castigó" },
      { id: 2, options: ["bajaron", "subieron", "estabilizaron", "desaparecieron"], correct: "bajaron" },
      { id: 3, options: ["supercomputación", "inteligencia artificial", "biología", "física"], correct: "supercomputación" },
    ],
  },

  {
    id: 25, section: 2, points: 2,
    topic: "El Big Bang de la inteligencia artificial (2012)",
    question: "¿Qué evento de 2012 es descrito como el 'Big Bang de la IA'? (2 pts)",
    code:
`En 2012, investigadores (Krizhevsky, Sutskever y Hinton)
usaron las GPUs de NVIDIA para entrenar a [1].

Por primera vez, una computadora reconoció [2]
mejor que un ser humano.

Este evento se considera el "Big Bang" de la
inteligencia [3] moderna.`,
    blanks: [
      { id: 1, options: ["AlexNet", "GPT-1", "DeepMind", "ResNet"], correct: "AlexNet" },
      { id: 2, options: ["imágenes", "voz", "texto", "video"], correct: "imágenes" },
      { id: 3, options: ["artificial", "computacional", "digital", "neuronal"], correct: "artificial" },
    ],
  },

  {
    id: 26, section: 2, points: 1,
    topic: "El carácter como fuente de grandeza",
    question: "Según la experiencia de Huang, ¿de dónde proviene la verdadera grandeza?",
    code:
`Según Huang, la grandeza no viene de la mera [1],
sino del [2].

Este carácter se forma a través del sufrimiento,
de haber [3], de haber visto el abismo
y haber encontrado la forma de superarlo.`,
    blanks: [
      { id: 1, options: ["inteligencia", "riqueza", "educación", "tecnología"], correct: "inteligencia" },
      { id: 2, options: ["carácter", "talento", "esfuerzo", "conocimiento"], correct: "carácter" },
      { id: 3, options: ["fallado", "triunfado", "aprendido", "crecido"], correct: "fallado" },
    ],
  },

  {
    id: 27, section: 2, points: 1,
    topic: "60 reportes directos para eliminar burocracia",
    question: "¿Por qué Jensen Huang tiene 60 reportes directos en lugar de los 6-7 recomendados?",
    code:
`Huang tiene [1] reportes directos (en lugar de 6-7)
para mantener una estructura [2] y evitar la burocracia.

Al eliminar capas intermedias, se elimina el problema del
"[3] roto", y la verdad fluye rápidamente hacia arriba.`,
    blanks: [
      { id: 1, options: ["60", "30", "20", "100"], correct: "60" },
      { id: 2, options: ["plana", "vertical", "matricial", "jerárquica"], correct: "plana" },
      { id: 3, options: ["teléfono", "mensaje", "correo", "informe"], correct: "teléfono" },
    ],
  },

  {
    id: 28, section: 2, points: 1,
    topic: "Las malas noticias en NVIDIA",
    question: "¿Cómo se debe manejar la comunicación de malas noticias en la cultura de NVIDIA?",
    code:
`En la cultura organizacional de NVIDIA:

Las malas noticias deben viajar a la velocidad de la [1].

Se requiere [2] intelectual para admitir
errores de inmediato, de forma que el problema
se pueda [3] lo antes posible.`,
    blanks: [
      { id: 1, options: ["luz", "sonido", "información", "comunicación"], correct: "luz" },
      { id: 2, options: ["honestidad", "valentía", "disciplina", "madurez"], correct: "honestidad" },
      { id: 3, options: ["abordar", "ocultar", "delegar", "reportar"], correct: "abordar" },
    ],
  },

  {
    id: 29, section: 2, points: 2,
    topic: "IA física y el Omniverso",
    question: "¿Qué es la 'IA física' y para qué sirve el 'Omniverso'? (2 pts)",
    code:
`La "IA física" es la IA que interactúa con el mundo físico:
[1] y vehículos autónomos.

El gran desafío es que entrenarla en el mundo real es lento
y muy [2].

Por eso se usa el "Omniverso": un entorno de [3]
donde se crean gemelos digitales para entrenar robots
de forma segura.`,
    blanks: [
      { id: 1, options: ["robots", "drones", "satélites", "sensores"], correct: "robots" },
      { id: 2, options: ["peligroso", "costoso", "lento", "impreciso"], correct: "peligroso" },
      { id: 3, options: ["simulación", "computación", "almacenamiento", "comunicación"], correct: "simulación" },
    ],
  },

  {
    id: 30, section: 2, points: 1,
    topic: "IA Soberana: datos como recurso nacional",
    question: "¿Qué concepto define a la 'IA Soberana' y por qué es importante?",
    code:
`La "IA Soberana" es el principio de que los [1]
(idioma, cultura, leyes) son el recurso más valioso
de una nación.

Por eso cada país debe construir su propia
infraestructura de IA [2] en lugar de exportar
sus datos para que [3] generen la inteligencia.`,
    blanks: [
      { id: 1, options: ["datos", "chips", "algoritmos", "modelos"], correct: "datos" },
      { id: 2, options: ["local", "global", "compartida", "abierta"], correct: "local" },
      { id: 3, options: ["otros", "empresas", "gobiernos", "máquinas"], correct: "otros" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // SECCIÓN 3 — Video 3: NO aprendas a Programar, Aprende a Pensar (16 pts)
  // ══════════════════════════════════════════════════════

  {
    id: 31, section: 3, points: 1,
    topic: "La frase polémica que abre el debate",
    question: "¿Qué frase polémica de Jensen Huang abre el video y plantea el debate principal?",
    code:
`La frase que abre el debate es:

"Ya [1] debería [2] a programar."
                          — Jensen Huang, CEO de NVIDIA

Esta afirmación generó controversia porque contradice
décadas de consejos sobre la importancia del [3].`,
    blanks: [
      { id: 1, options: ["nadie", "alguien", "todos", "ninguno"], correct: "nadie" },
      { id: 2, options: ["aprender", "enseñar", "dedicarse", "limitarse"], correct: "aprender" },
      { id: 3, options: ["código", "diseño", "cálculo", "lenguaje"], correct: "código" },
    ],
  },

  {
    id: 32, section: 3, points: 1,
    topic: "El verdadero riesgo de la IA",
    question: "¿Cuál es el verdadero riesgo frente a la IA, según el autor del video?",
    code:
`El verdadero riesgo NO es que la IA [1] por nosotros.

El verdadero riesgo es que dejemos de [2]
porque la IA lo hace más [3].

Si delegamos el pensamiento, atrofiamos nuestra
capacidad cognitiva más importante.`,
    blanks: [
      { id: 1, options: ["programe", "trabaje", "decida", "piense"], correct: "programe" },
      { id: 2, options: ["pensar", "programar", "trabajar", "crear"], correct: "pensar" },
      { id: 3, options: ["rápido", "barato", "eficiente", "preciso"], correct: "rápido" },
    ],
  },

  {
    id: 33, section: 3, points: 1,
    topic: "Porcentaje de desarrolladores que usan IA",
    question: "¿Qué porcentaje de desarrolladores en EE.UU. ya usa herramientas de IA según el video?",
    code:
`Según datos presentados en el video:

El [1] % de desarrolladores en Estados Unidos
ya está utilizando herramientas de inteligencia [2].

Solo el [3] % restante no usa herramientas de IA.`,
    blanks: [
      { id: 1, options: ["92", "75", "85", "50"], correct: "92" },
      { id: 2, options: ["artificial", "generativa", "computacional", "predictiva"], correct: "artificial" },
      { id: 3, options: ["8", "15", "25", "50"], correct: "8" },
    ],
  },

  {
    id: 34, section: 3, points: 1,
    topic: "El fenómeno del 'vibe coding'",
    question: "¿Cómo define el video el fenómeno del 'vibe coding'?",
    code:
`El "vibe coding" es la capacidad de construir software
[1] simplemente describiendo la [2]
y sintiendo el flujo del problema,

sin tocar una sola [3] de código.`,
    blanks: [
      { id: 1, options: ["complejo", "simple", "básico", "modular"], correct: "complejo" },
      { id: 2, options: ["intención", "sintaxis", "estructura", "lógica"], correct: "intención" },
      { id: 3, options: ["línea", "función", "variable", "instrucción"], correct: "línea" },
    ],
  },

  {
    id: 35, section: 3, points: 1,
    topic: "El lenguaje más popular según Karpathy",
    question: "Según Andrej Karpathy (cofundador de OpenAI), ¿cuál es el lenguaje de programación más popular?",
    code:
`Según Andrej Karpathy, cofundador de [1] y
exdirector de IA en Tesla:

El lenguaje de programación más popular actualmente
es el [2].

Esto implica que hablar con claridad se vuelve más valioso
que escribir [3] perfecto.`,
    blanks: [
      { id: 1, options: ["OpenAI", "Google", "DeepMind", "Microsoft"], correct: "OpenAI" },
      { id: 2, options: ["inglés", "Python", "JavaScript", "SQL"], correct: "inglés" },
      { id: 3, options: ["código", "texto", "datos", "prompts"], correct: "código" },
    ],
  },

  {
    id: 36, section: 3, points: 1,
    topic: "El valor humano: el juicio",
    question: "¿Dónde radica el verdadero valor humano en la era de la IA?",
    code:
`En la era de la mecanización  →  el valor era la fuerza física.
En la era de la computación   →  el valor era la memoria y cálculo.
En la era de la IA            →  el valor es el [1].

La máquina puede [2] procesos a gran escala,
pero no puede [3] qué vale la pena ejecutar.`,
    blanks: [
      { id: 1, options: ["juicio", "código", "dato", "algoritmo"], correct: "juicio" },
      { id: 2, options: ["ejecutar", "diseñar", "decidir", "evaluar"], correct: "ejecutar" },
      { id: 3, options: ["decidir", "ejecutar", "calcular", "procesar"], correct: "decidir" },
    ],
  },

  {
    id: 37, section: 3, points: 1,
    topic: "La calidad del pensamiento refleja la calidad del output",
    question: "¿De qué depende la calidad de los resultados que produce la IA?",
    code:
`Según el ejemplo del analista financiero del video:

Los resultados de la IA son un reflejo exacto de la calidad
del [1] de quien la usa.

Si la instrucción no tiene [2], estructura ni
criterio, el resultado será [3].`,
    blanks: [
      { id: 1, options: ["pensamiento", "código", "prompt", "dato"], correct: "pensamiento" },
      { id: 2, options: ["contexto", "sintaxis", "lógica", "precisión"], correct: "contexto" },
      { id: 3, options: ["mediocre", "incorrecto", "lento", "costoso"], correct: "mediocre" },
    ],
  },

  {
    id: 38, section: 3, points: 1,
    topic: "Analogía: sintaxis, semántica y compilador",
    question: "Usando la analogía del video: si el código es la sintaxis, ¿qué son el pensamiento y la IA?",
    code:
`Analogía del video:

  El código      →  la [1]  (la forma)
  El pensamiento →  la [2]  (el significado)
  La IA          →  el [3]  (quien ejecuta)

Esto muestra que lo más valioso no es saber escribir código,
sino saber pensar con claridad.`,
    blanks: [
      { id: 1, options: ["sintaxis", "semántica", "gramática", "lógica"], correct: "sintaxis" },
      { id: 2, options: ["semántica", "sintaxis", "pragmática", "retórica"], correct: "semántica" },
      { id: 3, options: ["compilador", "intérprete", "editor", "depurador"], correct: "compilador" },
    ],
  },

  {
    id: 39, section: 3, points: 1,
    topic: "Habilidad #1 del Foro Económico Mundial para 2030",
    question: "Según el Foro Económico Mundial, ¿cuál será la habilidad más demandada para el año 2030?",
    code:
`Según el [1] Económico Mundial:

La habilidad número uno más demandada por los empleadores
para el año [2] será el pensamiento [3].

Esto revela que las habilidades cognitivas superan a las
habilidades técnicas en importancia futura.`,
    blanks: [
      { id: 1, options: ["Foro", "Banco", "Fondo", "Instituto"], correct: "Foro" },
      { id: 2, options: ["2030", "2025", "2035", "2040"], correct: "2030" },
      { id: 3, options: ["analítico", "computacional", "creativo", "lateral"], correct: "analítico" },
    ],
  },

  {
    id: 40, section: 3, points: 1,
    topic: "¿La educación prepara para la era IA?",
    question: "¿Qué porcentaje de empleadores cree que la educación tradicional NO prepara para el futuro con IA?",
    code:
`Según datos del video:

Solo el [1] % de empleadores considera que la
educación tradicional SÍ está preparando adecuadamente
a los estudiantes.

Esto significa que el [2] % cree que la educación
[3] está fallando ante los retos de la IA.`,
    blanks: [
      { id: 1, options: ["3", "10", "25", "50"], correct: "3" },
      { id: 2, options: ["97", "75", "90", "50"], correct: "97" },
      { id: 3, options: ["tradicional", "técnica", "universitaria", "básica"], correct: "tradicional" },
    ],
  },

  {
    id: 41, section: 3, points: 2,
    topic: "La 'descarga cognitiva' según Microsoft",
    question: "¿Qué efecto negativo encontró Microsoft sobre el uso frecuente de herramientas como ChatGPT? (2 pts)",
    code:
`Microsoft encontró que el uso frecuente de herramientas
de IA genera una "[1] cognitiva".

Las personas [2] el pensar a la IA, su esfuerzo
cognitivo disminuye y su capacidad de pensamiento
[3] cae, atrofiando ese músculo mental.`,
    blanks: [
      { id: 1, options: ["descarga", "sobrecarga", "mejora", "transferencia"], correct: "descarga" },
      { id: 2, options: ["delegan", "enseñan", "comparten", "transfieren"], correct: "delegan" },
      { id: 3, options: ["crítico", "analítico", "creativo", "sistémico"], correct: "crítico" },
    ],
  },

  {
    id: 42, section: 3, points: 1,
    topic: "Las tres metodologías para la era IA",
    question: "¿Cuáles son las tres metodologías principales que recomienda el autor para desarrollar inteligencia?",
    code:
`Las tres metodologías principales recomendadas son:

  1. Pensamiento [1]   (ver el todo y sus conexiones)
  2. [2] Thinking       (empatizar, definir, idear, etc.)
  3. Pensamiento [3]   (cuestionar, analizar, evaluar)`,
    blanks: [
      { id: 1, options: ["Sistémico", "Lateral", "Deductivo", "Inductivo"], correct: "Sistémico" },
      { id: 2, options: ["Design", "Strategic", "Creative", "Critical"], correct: "Design" },
      { id: 3, options: ["Crítico", "Analógico", "Computacional", "Visual"], correct: "Crítico" },
    ],
  },

  {
    id: 43, section: 3, points: 1,
    topic: "Las cinco etapas del Design Thinking",
    question: "¿Cuáles son las cinco etapas del 'Design Thinking' usadas por empresas como Apple y Google?",
    code:
`Las cinco etapas del Design Thinking son:

  1. [1]    (ponerse en el lugar del usuario)
  2. Definir   (enmarcar el problema correctamente)
  3. [2]    (generar múltiples soluciones)
  4. Prototipar (construir versiones rápidas)
  5. [3]    (verificar con usuarios reales)`,
    blanks: [
      { id: 1, options: ["Empatizar", "Analizar", "Investigar", "Observar"], correct: "Empatizar" },
      { id: 2, options: ["Idear", "Crear", "Diseñar", "Proponer"], correct: "Idear" },
      { id: 3, options: ["Testear", "Lanzar", "Validar", "Publicar"], correct: "Testear" },
    ],
  },

  {
    id: 44, section: 3, points: 1,
    topic: "Las cuatro acciones exclusivamente humanas según McKinsey",
    question: "Según McKinsey, ¿cuáles son las cuatro acciones clave que solo los humanos pueden hacer en el futuro?",
    code:
`Según McKinsey, en el futuro las personas se enfocarán en:

  1. Hacer mejores [1]
  2. [2] resultados
  3. [3] máquinas
  4. Ejercer juicio (juzgar en lugar de ejecutar)`,
    blanks: [
      { id: 1, options: ["preguntas", "algoritmos", "modelos", "datos"], correct: "preguntas" },
      { id: 2, options: ["Interpretar", "Procesar", "Generar", "Almacenar"], correct: "Interpretar" },
      { id: 3, options: ["Guiar", "Programar", "Reemplazar", "Diseñar"], correct: "Guiar" },
    ],
  },

  {
    id: 45, section: 3, points: 1,
    topic: "México y la adopción de IA en América Latina",
    question: "Según los datos de América Latina presentados en el video, ¿qué país lidera la adopción de IA?",
    code:
`Según datos sobre América Latina:

[1] lidera la adopción de IA en empleos, con el
[2] % de las empresas buscando perfiles
con habilidades en inteligencia artificial.

El obstáculo principal para adoptar IA, según el
[3] % de líderes empresariales, es la falta de
pensamiento crítico en sus equipos.`,
    blanks: [
      { id: 1, options: ["México", "Brasil", "Argentina", "Colombia"], correct: "México" },
      { id: 2, options: ["70", "50", "80", "60"], correct: "70" },
      { id: 3, options: ["45", "30", "60", "75"], correct: "45" },
    ],
  },

];
