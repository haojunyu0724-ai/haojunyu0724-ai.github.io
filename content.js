const contactEmail='haojy26@mails.tsinghua.edu.cn';
const personalEmail='ql2763435258@163.com';
const linkedIn='https://www.linkedin.com/in/junyu-hao-007956432';
const portrait='profile.jpg';
const radarURL='https://floating-wind-radar.haojunyu0724.chatgpt.site/';
// Languages in display order. UI keys also serve as English text.
const locales=['en','fr','pt-BR','es','de'];
const messages={
  "Language": [
    "Langue",
    "Idioma",
    "Idioma",
    "Sprache"
  ],
  "Menu": [
    "Menu",
    "Menu",
    "Menú",
    "Menü"
  ],
  "Close": [
    "Fermer",
    "Fechar",
    "Cerrar",
    "Schließen"
  ],
  "Previous": [
    "Précédente",
    "Anterior",
    "Anterior",
    "Zurück"
  ],
  "Next": [
    "Suivante",
    "Próxima",
    "Siguiente",
    "Weiter"
  ],
  "Ocean Engineering": [
    "Génie océanique",
    "Engenharia Oceânica",
    "Ingeniería Oceánica",
    "Meerestechnik"
  ],
  "Hi, I’m": [
    "Bonjour, je suis",
    "Olá, sou",
    "Hola, soy",
    "Hallo, ich bin"
  ],
  "Ocean Engineering <span>at</span> Tsinghua University": [
    "Génie océanique <span>à</span> l’Université Tsinghua",
    "Engenharia Oceânica <span>na</span> Universidade Tsinghua",
    "Ingeniería Oceánica <span>en la</span> Universidad de Tsinghua",
    "Meerestechnik <span>an der</span> Tsinghua-Universität"
  ],
  "Scroll": [
    "Défiler",
    "Explorar",
    "Explorar",
    "Scrollen"
  ],
  "163 Mail": [
    "Mail 163",
    "E-mail 163",
    "Correo 163",
    "163 Mail"
  ],
  "Research tool": [
    "Outil de recherche",
    "Ferramenta de pesquisa",
    "Herramienta de investigación",
    "Recherchetool"
  ],
  "Floating Wind Radar": [
    "Radar de l’éolien flottant",
    "Radar da eólica flutuante",
    "Radar de eólica flotante",
    "Radar für schwimmende Windenergie"
  ],
  "I use this archive to follow papers, offshore projects and policy changes. Search by topic, compare sources or browse the weekly briefs.": [
    "J’y suis les publications scientifiques, les projets en mer et les évolutions réglementaires. Vous pouvez rechercher un sujet, comparer les sources ou lire les synthèses hebdomadaires.",
    "Uso este acervo para acompanhar artigos, projetos offshore e mudanças nas políticas públicas. Pesquise por tema, compare fontes ou leia os boletins semanais.",
    "Aquí sigo publicaciones, proyectos marinos y cambios normativos. Puedes buscar por tema, comparar fuentes o consultar los resúmenes semanales.",
    "Hier verfolge ich Fachartikel, Offshore-Projekte und politische Entwicklungen. Die Sammlung bietet eine Themensuche, Quellenvergleiche und Wochenberichte."
  ],
  "Open radar": [
    "Ouvrir le radar",
    "Abrir radar",
    "Abrir el radar",
    "Radar öffnen"
  ],
  "Restricted access": [
    "Accès restreint",
    "Acesso restrito",
    "Acceso restringido",
    "Zugriff beschränkt"
  ],
  "Project filters": [
    "Filtrer les projets",
    "Filtrar projetos",
    "Filtrar proyectos",
    "Projekte filtern"
  ],
  "Input": [
    "Entrée",
    "Entrada",
    "Entrada",
    "Eingang"
  ],
  "Observed": [
    "Mesure",
    "Leitura",
    "Lectura",
    "Messwert"
  ],
  "Sampled cosine over half a second": [
    "Cosinus échantillonné sur une demi-seconde",
    "Cosseno amostrado durante meio segundo",
    "Coseno muestreado durante medio segundo",
    "Abgetastete Kosinuskurve über eine halbe Sekunde"
  ],
  "Sampling rate": [
    "Fréquence d’échantillonnage",
    "Taxa de amostragem",
    "Frecuencia de muestreo",
    "Abtastrate"
  ],
  "Aliasing. The samples also fit a {f} Hz signal.": [
    "Repliement spectral. Les points correspondent aussi à un signal de {f} Hz.",
    "Há aliasing. As amostras também coincidem com um sinal de {f} Hz.",
    "Hay aliasing. Las muestras también coinciden con una señal de {f} Hz.",
    "Aliasing. Die Messpunkte passen auch zu einem Signal mit {f} Hz."
  ],
  "Exactly two samples per cycle. The result depends on phase.": [
    "Deux points par période. Le résultat dépend de la phase.",
    "Duas amostras por período. O resultado depende da fase.",
    "Dos muestras por periodo. El resultado depende de la fase.",
    "Zwei Abtastwerte pro Periode. Das Ergebnis hängt von der Phase ab."
  ],
  "Above twice the input frequency. The traces coincide.": [
    "La fréquence d’échantillonnage dépasse le double de la fréquence d’entrée. Les courbes se superposent.",
    "A taxa de amostragem supera o dobro da frequência de entrada. As curvas coincidem.",
    "La frecuencia de muestreo supera el doble de la frecuencia de entrada. Las curvas coinciden.",
    "Die Abtastrate liegt über dem Doppelten der Eingangsfrequenz. Die Kurven decken sich."
  ],
  "Research & engineering": [
    "Recherche et ingénierie",
    "Pesquisa e engenharia",
    "Investigación e ingeniería",
    "Forschung und Technik"
  ],
  "Present": [
    "Aujourd’hui",
    "Atual",
    "Actualidad",
    "Heute"
  ],
  "Selected honors & awards": [
    "Prix et distinctions",
    "Prêmios e distinções",
    "Premios y distinciones",
    "Preise und Auszeichnungen"
  ],
  "Pause slideshow": [
    "Suspendre le diaporama",
    "Pausar apresentação",
    "Pausar presentación",
    "Diashow anhalten"
  ],
  "Play slideshow": [
    "Lancer le diaporama",
    "Iniciar apresentação",
    "Iniciar presentación",
    "Diashow starten"
  ],
  "Nacelle assembly": [
    "Assemblage de la nacelle",
    "Montagem da nacele",
    "Montaje de la góndola",
    "Gondelbaugruppe"
  ],
  "Rotor assembly": [
    "Assemblage du rotor",
    "Montagem do rotor",
    "Montaje del rotor",
    "Rotorbaugruppe"
  ],
  "Seascape": [
    "Paysage marin",
    "Paisagem marinha",
    "Paisaje marino",
    "Meeresansicht"
  ],
  "Aurora": [
    "Aurore boréale",
    "Aurora boreal",
    "Aurora boreal",
    "Polarlicht"
  ],
  "Afterglow": [
    "Crépuscule",
    "Pôr do sol",
    "Atardecer",
    "Abendrot"
  ],
  "Moonlit sea": [
    "Mer au clair de lune",
    "Mar ao luar",
    "Mar a la luz de la luna",
    "Meer im Mondlicht"
  ],
  "Play animation": [
    "Lancer l’animation",
    "Iniciar animação",
    "Reproducir animación",
    "Animation starten"
  ],
  "Pause animation": [
    "Suspendre l’animation",
    "Pausar animação",
    "Pausar animación",
    "Animation anhalten"
  ],
  "Design inspired by {jun}, who credits {rui}.": [
    "Le graphisme s’inspire du site de {jun}, qui cite {rui} comme source d’inspiration.",
    "O design foi inspirado no site de {jun}, que cita {rui} como referência.",
    "El diseño se inspira en la página de {jun}, quien cita a {rui} como referente.",
    "Das Design ist von der Website von {jun} inspiriert, der {rui} als Vorbild nennt."
  ],
  "Strain gauges · Accelerometers · FBG": [
    "Jauges de déformation · Accéléromètres · FBG",
    "Extensômetros · Acelerômetros · FBG",
    "Galgas extensométricas · Acelerómetros · FBG",
    "Dehnungsmessstreifen · Beschleunigungssensoren · FBG"
  ]
};
const photos=[
  [
    "sigs.jpg",
    [
      "At Tsinghua SIGS",
      "À Tsinghua SIGS",
      "Na Tsinghua SIGS",
      "En Tsinghua SIGS",
      "An der Tsinghua SIGS"
    ]
  ],
  [
    "friends.jpg",
    [
      "Graduation day with friends",
      "Le jour de la remise des diplômes, entre amis",
      "Formatura com os amigos",
      "Graduación con amigos",
      "Abschlussfeier mit Freunden"
    ]
  ],
  [
    "talk.jpg",
    [
      "Presenting my undergraduate thesis",
      "Présentation de mon mémoire de licence",
      "Apresentação do meu trabalho de conclusão de curso",
      "Presentación de mi trabajo de fin de grado",
      "Vorstellung meiner Bachelorarbeit"
    ]
  ],
  [
    "river.jpg",
    [
      "By the river",
      "Au bord de l’eau",
      "À beira do rio",
      "Junto al río",
      "Am Fluss"
    ]
  ],
  [
    "campusdrive.jpg",
    [
      "Campus blood drive",
      "Collecte de sang sur le campus",
      "Campanha de doação de sangue no campus",
      "Campaña de donación de sangre en el campus",
      "Blutspende auf dem Campus"
    ]
  ],
  [
    "visit.jpg",
    [
      "On a company visit",
      "Visite d’entreprise",
      "Visita a uma empresa",
      "Visita a una empresa",
      "Betriebsbesichtigung"
    ]
  ],
  [
    "podium.jpg",
    [
      "A campus talk",
      "Conférence sur le campus",
      "Palestra no campus",
      "Charla en el campus",
      "Vortrag auf dem Campus"
    ]
  ],
  [
    "graduate.jpg",
    [
      "Looking ahead · DUT",
      "Un regard vers l’avenir · DUT",
      "De olho no futuro · DUT",
      "Mirando al futuro · DUT",
      "Blick nach vorn · DUT"
    ]
  ]
];
const sections={
  "intro": [
    "About",
    "Profil",
    "Sobre mim",
    "Sobre mí",
    "Über mich"
  ],
  "news": [
    "News",
    "Actualités",
    "Novidades",
    "Novedades",
    "Aktuelles"
  ],
  "research": [
    "Research",
    "Recherche",
    "Pesquisa",
    "Investigación",
    "Forschung"
  ],
  "experience": [
    "Experience",
    "Parcours",
    "Experiência",
    "Experiencia",
    "Werdegang"
  ],
  "awards": [
    "Awards",
    "Prix",
    "Prêmios",
    "Premios",
    "Preise"
  ],
  "gallery": [
    "Gallery",
    "Galerie",
    "Galeria",
    "Galería",
    "Galerie"
  ]
};
const bio=[
  [
    "I’m a master’s student at Tsinghua Shenzhen International Graduate School, pursuing a dual degree in Ocean Engineering and Civil and Hydraulic Engineering. I studied Ocean Technology at Dalian University of Technology before moving to Shenzhen.",
    "Je prépare un double diplôme de master en génie océanique et en génie civil et hydraulique à la Tsinghua Shenzhen International Graduate School. Avant de m’installer à Shenzhen, j’ai étudié les technologies marines à l’Université de technologie de Dalian.",
    "Faço um mestrado com dupla titulação em Engenharia Oceânica e Engenharia Civil e Hidráulica na Tsinghua Shenzhen International Graduate School. Antes de me mudar para Shenzhen, estudei Tecnologia Oceânica na Universidade de Tecnologia de Dalian.",
    "Curso un doble máster en Ingeniería Oceánica e Ingeniería Civil e Hidráulica en la Tsinghua Shenzhen International Graduate School. Antes de mudarme a Shenzhen estudié Tecnología Oceánica en la Universidad Tecnológica de Dalian.",
    "Ich studiere an der Tsinghua Shenzhen International Graduate School im Doppelmaster für Meerestechnik sowie Bauingenieurwesen und Wasserbau. Vor meinem Umzug nach Shenzhen habe ich an der Technischen Universität Dalian Meerestechnologie studiert."
  ],
  [
    "I study floating offshore wind turbines. My undergraduate thesis started with a practical question. If we shrink a turbine to one hundredth of its size, which aspects of its motion can we still predict? That led me from drawing rotor blades in SolidWorks to comparing wave responses in OpenFAST.",
    "J’étudie les éoliennes flottantes en mer. Mon mémoire de licence est parti d’une question pratique. Quels mouvements peut-on encore prévoir avec un modèle à l’échelle 1/100 ? J’ai dessiné les pales dans SolidWorks avant de comparer les réponses à la houle dans OpenFAST.",
    "Estudo turbinas eólicas flutuantes em alto-mar. Meu trabalho de graduação partiu de uma pergunta prática. Quais movimentos ainda conseguimos prever com um modelo em escala 1:100? Passei do desenho das pás no SolidWorks à comparação das respostas às ondas no OpenFAST.",
    "Estudio los aerogeneradores marinos flotantes. Mi trabajo de fin de grado partió de una pregunta práctica. ¿Qué movimientos podemos predecir con un modelo a escala 1:100? Empecé diseñando palas en SolidWorks y acabé comparando respuestas al oleaje en OpenFAST.",
    "Ich untersuche schwimmende Offshore-Windenergieanlagen. Am Anfang meiner Bachelorarbeit stand eine praktische Frage. Welche Bewegungen lassen sich mit einem Modell im Maßstab 1:100 noch vorhersagen? Ich entwarf Rotorblätter in SolidWorks und verglich die Reaktionen auf Wellen in OpenFAST."
  ],
  [
    "My current interests include extreme loads, structural response and the connections between global platform motion and local stresses. Outside the lab, I write and edit stories about student life at Tsinghua.",
    "Je m’intéresse aux charges extrêmes et à la façon dont les mouvements d’ensemble de la plateforme influent sur les contraintes locales. En dehors du laboratoire, je rédige et révise des articles sur la vie étudiante à Tsinghua.",
    "Hoje estudo cargas extremas e como o movimento global da plataforma afeta as tensões locais. Fora do laboratório, escrevo e edito matérias sobre a vida estudantil em Tsinghua.",
    "Me interesan las cargas extremas y cómo el movimiento global de la plataforma influye en las tensiones locales. Fuera del laboratorio escribo y edito artículos sobre la vida estudiantil en Tsinghua.",
    "Mich interessiert, wie sich extreme Lasten und die Bewegung der gesamten Plattform auf lokale Spannungen auswirken. Außerhalb des Labors schreibe und redigiere ich Beiträge über das Campusleben an der Tsinghua-Universität."
  ]
];
const updates=[
  [
    "2026.12",
    [
      "Compared two OC4 platform configurations under combined loading for my finite element course.",
      "Dans mon cours d’éléments finis, j’ai comparé deux configurations de la plateforme OC4 sous chargement combiné.",
      "Na disciplina de elementos finitos, comparei duas configurações da plataforma OC4 sob cargas combinadas.",
      "En la asignatura de elementos finitos comparé dos configuraciones de la plataforma OC4 bajo cargas combinadas.",
      "Im Kurs zur Finite-Elemente-Methode verglich ich zwei Varianten der OC4-Plattform unter kombinierter Belastung."
    ]
  ],
  [
    "2026.11",
    [
      "Built Floating Wind Radar to keep research papers, project updates and policy announcements in a searchable archive.",
      "J’ai créé Floating Wind Radar, une base de recherche qui réunit articles, actualités des projets et annonces publiques.",
      "Criei o Floating Wind Radar, um acervo pesquisável de artigos, novidades de projetos e anúncios de políticas públicas.",
      "Creé Floating Wind Radar, un archivo con buscador de artículos, novedades de proyectos y anuncios de políticas públicas.",
      "Mit Floating Wind Radar habe ich ein durchsuchbares Archiv für Fachartikel, Projektberichte und politische Ankündigungen aufgebaut."
    ]
  ],
  [
    "2026.09",
    [
      "Started my master’s studies at Tsinghua University in Shenzhen.",
      "J’ai commencé mon master à l’Université Tsinghua à Shenzhen.",
      "Iniciei o mestrado na Universidade Tsinghua, em Shenzhen.",
      "Empecé el máster en la Universidad de Tsinghua, en Shenzhen.",
      "Ich begann mein Masterstudium an der Tsinghua-Universität in Shenzhen."
    ]
  ],
  [
    "2026.06",
    [
      "Graduated from Dalian University of Technology after completing my thesis on floating wind turbine scaling.",
      "J’ai obtenu mon diplôme à Dalian après avoir terminé mon mémoire sur la modélisation à échelle réduite des éoliennes flottantes.",
      "Concluí a graduação na Universidade de Tecnologia de Dalian com um estudo sobre modelos reduzidos de turbinas eólicas flutuantes.",
      "Me gradué en la Universidad Tecnológica de Dalian con un trabajo sobre modelos a escala de aerogeneradores flotantes.",
      "Ich schloss mein Studium an der Technischen Universität Dalian mit einer Arbeit zu maßstäblichen Modellen schwimmender Windenergieanlagen ab."
    ]
  ]
];
const projects=[
  {
    "meta": [
      "Course project · 2026",
      "Projet de cours · 2026",
      "Projeto de disciplina · 2026",
      "Proyecto de curso · 2026",
      "Studienprojekt · 2026"
    ],
    "title": [
      "How much do diagonal braces change platform stiffness?",
      "Comment les diagonales modifient-elles la rigidité de la plateforme ?",
      "Quanto as diagonais alteram a rigidez da plataforma?",
      "¿Cómo cambia la rigidez de la plataforma con los refuerzos diagonales?",
      "Wie stark verändern Diagonalstreben die Steifigkeit der Plattform?"
    ],
    "tool": "Abaqus",
    "photo": "unbraced.png",
    "second": "braced.png",
    "labels": [
      [
        "Without diagonal braces",
        "Sans diagonales",
        "Sem diagonais",
        "Sin diagonales",
        "Ohne Diagonalstreben"
      ],
      [
        "With diagonal braces",
        "Avec diagonales",
        "Com diagonais",
        "Con diagonales",
        "Mit Diagonalstreben"
      ]
    ],
    "desc": [
      "I compared two finite element models of an OC4 semisubmersible under the same axial force, horizontal thrust and overturning moment.",
      "J’ai comparé deux modèles par éléments finis de la plateforme semi-submersible OC4 soumis au même effort axial, à la même poussée horizontale et au même moment de renversement.",
      "Comparei dois modelos de elementos finitos da plataforma semissubmersível OC4 sob a mesma força axial, o mesmo empuxo horizontal e o mesmo momento de tombamento.",
      "Comparé dos modelos de elementos finitos de la plataforma semisumergible OC4 con la misma fuerza axial, el mismo empuje horizontal y el mismo momento de vuelco.",
      "Ich verglich zwei FE-Modelle der Halbtaucherplattform OC4 bei gleicher Axialkraft, gleichem Horizontalschub und gleichem Kippmoment."
    ],
    "detail": [
      "At the peak of the prescribed load path, the horizontal displacement at the reference point was 856.56 mm without braces and 372.02 mm with braces. I also tracked equivalent plastic strain and compared the unloaded state with an axial-load-only baseline. These are results for simplified, equivalent static loads used in the course.",
      "Au maximum du chargement imposé, le déplacement horizontal au point de référence atteignait 856,56 mm sans diagonales et 372,02 mm avec diagonales. J’ai suivi la déformation plastique équivalente et comparé l’état après déchargement à celui sous effort axial seul. Ces résultats concernent les charges statiques équivalentes simplifiées du cours.",
      "No pico do carregamento, o deslocamento horizontal no ponto de referência foi de 856,56 mm sem diagonais e 372,02 mm com diagonais. Acompanhei a deformação plástica equivalente e comparei o estado após a descarga com o caso de carga axial isolada. Os valores se referem às cargas estáticas equivalentes simplificadas da disciplina.",
      "En el pico de carga, el desplazamiento horizontal del punto de referencia fue de 856,56 mm sin diagonales y 372,02 mm con ellas. Seguí la deformación plástica equivalente y comparé el estado tras la descarga con el caso de carga axial pura. Los resultados corresponden a las cargas estáticas equivalentes simplificadas del curso.",
      "Bei maximaler Belastung verschob sich der Referenzpunkt horizontal um 856,56 mm ohne und 372,02 mm mit Diagonalstreben. Ich verfolgte die plastische Vergleichsdehnung und verglich den Zustand nach der Entlastung mit dem unter reiner Axiallast. Die Werte gelten für die vereinfachten statischen Ersatzlasten der Übung."
    ],
    "field": "wind"
  },
  {
    "meta": [
      "Undergraduate thesis · 2026",
      "Mémoire de licence · 2026",
      "Trabalho de conclusão de curso · 2026",
      "Trabajo de fin de grado · 2026",
      "Bachelorarbeit · 2026"
    ],
    "title": [
      "A 1:100 model of a floating wind turbine",
      "Une éolienne flottante à l’échelle 1/100",
      "Uma turbina eólica flutuante em escala 1:100",
      "Un aerogenerador flotante a escala 1:100",
      "Eine schwimmende Windenergieanlage im Maßstab 1:100"
    ],
    "tool": "OpenFAST · SolidWorks",
    "photo": "oc4.png",
    "second": "frequency.png",
    "labels": [
      [
        "OC4 platform and turbine",
        "Plateforme OC4 et éolienne",
        "Plataforma OC4 e turbina",
        "Plataforma OC4 y turbina",
        "OC4-Plattform mit Windenergieanlage"
      ],
      [
        "Prototype pitch response spectrum",
        "Spectre de réponse en tangage du prototype",
        "Espectro de resposta em arfagem do protótipo",
        "Espectro de respuesta en cabeceo del prototipo",
        "Antwortspektrum der Nickbewegung im Originalmaßstab"
      ]
    ],
    "desc": [
      "I designed a scaled version of the NREL 5 MW turbine on the OC4 DeepCwind platform and compared its simulated motion with the full-scale system.",
      "J’ai conçu une maquette de l’éolienne NREL de 5 MW sur la plateforme OC4 DeepCwind et comparé ses mouvements simulés à ceux du système en vraie grandeur.",
      "Projetei um modelo reduzido da turbina NREL de 5 MW na plataforma OC4 DeepCwind e comparei os movimentos simulados nas duas escalas.",
      "Diseñé un modelo reducido de la turbina NREL de 5 MW sobre la plataforma OC4 DeepCwind y comparé su movimiento simulado con el del sistema a escala real.",
      "Ich entwarf ein verkleinertes Modell der 5-MW-Anlage des NREL auf der OC4-DeepCwind-Plattform und verglich seine simulierten Bewegungen mit denen der Anlage in Originalgröße."
    ],
    "detail": [
      "I ran still-water, regular-wave, irregular-wave and white-noise cases. After converting frequencies using Froude scaling, I compared surge, heave and pitch across the two models. The simulations capture the main response trends, but aerodynamic and mooring simplifications limit direct comparisons of absolute loads.",
      "J’ai simulé l’eau calme, la houle régulière et irrégulière ainsi qu’une excitation par bruit blanc. Après conversion des fréquences selon la similitude de Froude, j’ai comparé le cavalement, le pilonnement et le tangage. Les tendances se retrouvent aux deux échelles, mais les simplifications de l’aérodynamique et de l’ancrage limitent la comparaison des charges absolues.",
      "Simulei água calma, ondas regulares e irregulares e excitação por ruído branco. Converti as frequências pela semelhança de Froude e comparei os movimentos longitudinais, verticais e de rotação em torno do eixo transversal. As tendências principais se mantêm, mas as simplificações da aerodinâmica e da ancoragem limitam a comparação das cargas absolutas.",
      "Simulé agua en calma, oleaje regular e irregular y excitación por ruido blanco. Apliqué la semejanza de Froude a las frecuencias y comparé el avance, la oscilación vertical y el cabeceo. Los modelos reproducen las tendencias principales, aunque las simplificaciones aerodinámicas y del fondeo limitan la comparación de cargas absolutas.",
      "Ich simulierte ruhiges Wasser, regelmäßige und unregelmäßige Wellen sowie weißes Rauschen. Nach der Frequenzumrechnung gemäß der Froude-Ähnlichkeit verglich ich Längs-, Tauch- und Nickbewegungen. Die Haupttendenzen stimmen überein. Vereinfachungen bei Aerodynamik und Verankerung schränken den Vergleich absoluter Lasten ein."
    ],
    "field": "wind"
  },
  {
    "meta": [
      "Physics experiment · 2024",
      "Expérience de physique · 2024",
      "Experimento de física · 2024",
      "Experimento de física · 2024",
      "Physikexperiment · 2024"
    ],
    "title": [
      "The ruler trick",
      "Pourquoi une feuille de papier retient-elle une règle ?",
      "Como uma folha de papel segura uma régua?",
      "¿Cómo puede una hoja de papel sujetar una regla?",
      "Wie hält ein Blatt Papier ein Lineal fest?"
    ],
    "tool": "MATLAB",
    "photo": "ruler.svg",
    "labels": [
      [
        "Experimental setup · schematic",
        "Schéma du montage expérimental",
        "Esquema do experimento",
        "Esquema del montaje experimental",
        "Versuchsaufbau"
      ]
    ],
    "desc": [
      "I led a team investigating how a sheet of paper changes the motion of a ruler struck by a falling object.",
      "J’ai dirigé une équipe qui étudiait l’effet d’une feuille de papier sur le mouvement d’une règle frappée par un objet en chute libre.",
      "Liderei uma equipe que investigou como uma folha de papel altera o movimento de uma régua atingida por um objeto em queda.",
      "Dirigí un equipo que estudió cómo una hoja de papel afecta al movimiento de una regla golpeada por un objeto en caída.",
      "Ich leitete ein Team, das untersuchte, wie ein Blatt Papier die Bewegung eines Lineals nach dem Aufprall eines fallenden Gegenstands verändert."
    ],
    "detail": [
      "We varied the drop height and the length of the ruler extending beyond the table. We kept the measurement procedure consistent across trials and used a suction model to investigate the role of the air trapped between the paper and the tabletop.",
      "Nous avons fait varier la hauteur de chute et la longueur de règle dépassant de la table. Avec le même protocole de mesure à chaque essai, nous avons étudié le rôle de l’air sous le papier à l’aide d’un modèle d’aspiration.",
      "Variamos a altura da queda e o comprimento da régua que ficava para fora da mesa. Mantivemos o mesmo protocolo de medição e usamos um modelo de sucção para estudar o ar entre o papel e a mesa.",
      "Variamos la altura de caída y la longitud de la regla que sobresalía de la mesa. Mantuvimos el protocolo de medida y usamos un modelo de succión para estudiar el aire atrapado bajo el papel.",
      "Wir variierten die Fallhöhe und den Überstand des Lineals über die Tischkante. Bei gleichbleibendem Messverfahren untersuchten wir die Rolle der eingeschlossenen Luft mit einem Unterdruckmodell."
    ],
    "field": "mechanics"
  },
  {
    "field": "mechanics",
    "meta": [
      "Multibody dynamics · 2025",
      "Dynamique multicorps · 2025",
      "Dinâmica de sistemas multicorpos · 2025",
      "Dinámica multicuerpo · 2025",
      "Mehrkörperdynamik · 2025"
    ],
    "title": [
      "How a gripper closes and a worm drives a wheel",
      "De la fermeture d’une pince à la transmission par vis sans fin",
      "Do fechamento de uma garra à transmissão por coroa e sem-fim",
      "Del cierre de una pinza a la transmisión por tornillo sin fin",
      "Wie ein Greifer schließt und eine Schnecke ein Rad antreibt"
    ],
    "tool": "MSC Adams",
    "photo": "gripper.png",
    "second": "worm.png",
    "labels": [
      [
        "Gripper linkage and joints",
        "Articulations et bielles de la pince",
        "Articulações e elos da garra",
        "Articulaciones y eslabones de la pinza",
        "Gelenke und Gestänge des Greifers"
      ],
      [
        "Worm and wheel",
        "Roue et vis sans fin",
        "Coroa e parafuso sem-fim",
        "Corona y tornillo sin fin",
        "Schnecke und Schneckenrad"
      ]
    ],
    "desc": [
      "In a marine equipment design course, I worked with three mechanisms in Adams. Each one turned a different set of constraints into a visible motion.",
      "Dans un cours de conception d’équipements marins, j’ai simulé trois mécanismes dans Adams pour comprendre comment les liaisons déterminent leurs mouvements.",
      "Na disciplina de projeto de equipamentos marítimos, usei o Adams para estudar como as restrições determinam o movimento de três mecanismos.",
      "En una asignatura de diseño de equipos marinos simulé tres mecanismos en Adams para estudiar cómo las restricciones determinan su movimiento.",
      "Im Kurs zur Konstruktion von Schiffsausrüstung untersuchte ich in Adams, wie unterschiedliche Zwangsbedingungen die Bewegung dreier Mechanismen bestimmen."
    ],
    "detail": [
      "I built the shaper linkage from its dimensions, positioned the crank and rocker, added joints and a drive, then plotted the motion. For the gripper, I followed the motion from the central shaft through the links to the two jaws. In the worm drive, I set up the gear constraint and examined the driven wheel’s rotation.",
      "J’ai modélisé le mécanisme d’un étau-limeur, positionné la manivelle et le balancier, puis tracé le mouvement après avoir ajouté les liaisons et l’entraînement. Pour la pince, j’ai suivi la transmission du mouvement de la tige centrale aux deux mors. Enfin, j’ai défini la liaison d’engrenage pour observer la rotation de la roue entraînée par la vis.",
      "Modelei o mecanismo de uma plaina limadora, posicionei a manivela e o balancim, defini as juntas e o acionamento e tracei as curvas de movimento. No mecanismo da garra, acompanhei o movimento da haste central até os dois dedos. Por fim, configurei o engrenamento para observar a rotação da coroa.",
      "Modelé el mecanismo de una limadora, situé la manivela y el balancín, añadí las articulaciones y el accionamiento y tracé las curvas de movimiento. En la pinza seguí el movimiento del vástago central hasta las dos mordazas. En la transmisión definí el engrane y observé el giro de la corona.",
      "Ich modellierte das Gestänge einer Stoßmaschine, positionierte Kurbel und Schwinge und ergänzte Gelenke und Antrieb. Anschließend zeichnete ich die Bewegung auf. Beim Greifer verfolgte ich den Weg der Bewegung von der Mittelstange zu beiden Backen. Beim Schneckengetriebe definierte ich die Getriebekopplung und untersuchte die Drehung des Abtriebsrads."
    ]
  },
  {
    "field": "mechanics",
    "meta": [
      "Finite element analysis · 2025",
      "Analyse par éléments finis · 2025",
      "Análise por elementos finitos · 2025",
      "Análisis por elementos finitos · 2025",
      "Finite-Elemente-Analyse · 2025"
    ],
    "title": [
      "Where does a steel frame deflect most?",
      "Où le déplacement d’une ossature en acier est-il maximal ?",
      "Onde ocorre o maior deslocamento na estrutura de aço?",
      "¿Dónde se desplaza más la estructura de acero?",
      "Wo verformt sich der Stahlrahmen am stärksten?"
    ],
    "tool": "ANSYS · BEAM188 · SHELL181",
    "photo": "frame.png",
    "second": "mesh.png",
    "labels": [
      [
        "Total displacement in mm",
        "Déplacement total en mm",
        "Deslocamento total em mm",
        "Desplazamiento total en mm",
        "Gesamtverschiebung in mm"
      ],
      [
        "Beam and shell mesh",
        "Maillage de poutres et de coques",
        "Malha de vigas e cascas",
        "Malla de vigas y láminas",
        "Netz aus Balken- und Schalenelementen"
      ]
    ],
    "desc": [
      "I modeled a steel frame with tubular members and perforated plates, then traced how a distributed load at the top displaced the structure.",
      "J’ai modélisé une ossature en acier composée de tubes et de plaques perforées pour étudier les déplacements sous une charge répartie au sommet.",
      "Modelei uma estrutura de aço com barras tubulares e chapas perfuradas para estudar os deslocamentos sob uma carga distribuída no topo.",
      "Modelé una estructura de acero con barras tubulares y placas perforadas para estudiar su desplazamiento bajo una carga distribuida en la parte superior.",
      "Ich modellierte einen Stahlrahmen aus Rohren und gelochten Platten und untersuchte seine Verschiebungen unter einer verteilten Last an der Oberseite."
    ],
    "detail": [
      "The frame spans 11.10 m and stands 7.48 m tall. With its base fixed, I compared the total displacement with individual components. The maximum displacement in this static model was 19.82 mm, near the top edge of the large end plate.",
      "L’ossature mesure 11,10 m de long et 7,48 m de haut. Après avoir bloqué la base, j’ai comparé le déplacement total à ses composantes. Dans ce modèle statique, le maximum de 19,82 mm se situe près du bord supérieur de la grande plaque d’extrémité.",
      "A estrutura mede 11,10 m de comprimento e 7,48 m de altura. Com a base fixa, comparei o deslocamento total com suas componentes. No modelo estático, o máximo de 19,82 mm ocorreu próximo à borda superior da maior placa de extremidade.",
      "La estructura mide 11,10 m de largo y 7,48 m de alto. Con la base fija, comparé el desplazamiento total con sus componentes. El máximo en el modelo estático fue de 19,82 mm cerca del borde superior de la placa grande del extremo.",
      "Der Rahmen ist 11,10 m lang und 7,48 m hoch. Bei fest eingespannter Basis verglich ich die Gesamtverschiebung mit ihren Komponenten. Im statischen Modell trat das Maximum von 19,82 mm an der Oberkante der großen Endplatte auf."
    ]
  },
  {
    "field": "electronics",
    "meta": [
      "Marine instrumentation · Course review",
      "Instrumentation marine · Étude bibliographique",
      "Instrumentação marinha · Revisão bibliográfica",
      "Instrumentación marina · Revisión bibliográfica",
      "Maritime Messtechnik · Literaturstudie"
    ],
    "title": [
      "What should an offshore platform measure?",
      "Que faut-il mesurer sur une plateforme en mer ?",
      "O que medir em uma plataforma offshore?",
      "¿Qué conviene medir en una plataforma marina?",
      "Was sollte man auf einer Offshore-Plattform messen?"
    ],
    "tool": "Strain gauges · Accelerometers · FBG",
    "photo": "sensing.svg",
    "labels": [
      [
        "Platform monitoring concept",
        "Principe de surveillance de la plateforme",
        "Conceito de monitoramento da plataforma",
        "Esquema de monitorización de la plataforma",
        "Überwachungskonzept für die Plattform"
      ]
    ],
    "desc": [
      "I compared strain gauges, accelerometers and fiber-optic sensors for monitoring offshore structures. I was especially interested in how to tell a change in loading from a change in the structure itself.",
      "J’ai comparé les jauges de déformation, les accéléromètres et les capteurs à fibre optique pour distinguer un changement de charge d’une modification de la structure.",
      "Comparei extensômetros, acelerômetros e sensores de fibra óptica para entender como distinguir uma mudança de carga de uma alteração na própria estrutura.",
      "Comparé galgas extensométricas, acelerómetros y sensores de fibra óptica para distinguir una variación de carga de un cambio en la propia estructura.",
      "Ich verglich Dehnungsmessstreifen, Beschleunigungs- und Glasfasersensoren. Mich interessierte, wie sich Laständerungen von Veränderungen am Tragwerk unterscheiden lassen."
    ],
    "detail": [
      "Strain at a joint describes local loading, while an accelerometer picks up motion across a wider part of the platform. I explored how to use temperature as a reference when interpreting strain and how to compare changes in vibration with a finite element model. The report outlines a monitoring scheme and reviews the literature.",
      "La déformation d’un assemblage renseigne sur les efforts locaux. Un accéléromètre détecte les mouvements d’une zone plus large. Mon rapport étudie la prise en compte de la température et la comparaison des vibrations avec un modèle par éléments finis. Il propose un dispositif de suivi à partir de la littérature.",
      "A deformação em uma junta indica esforços locais. Um acelerômetro capta o movimento de uma região mais ampla. Analisei como usar a temperatura como referência e comparar as vibrações com um modelo de elementos finitos. O relatório reúne a revisão bibliográfica e uma proposta de monitoramento.",
      "La deformación en una unión refleja las cargas locales. Un acelerómetro capta el movimiento de una zona más amplia. Estudié cómo usar la temperatura como referencia y comparar las vibraciones con un modelo de elementos finitos. El informe revisa la bibliografía y propone un sistema de monitorización.",
      "Die Dehnung an einer Verbindung gibt Aufschluss über lokale Lasten. Ein Beschleunigungssensor erfasst Bewegungen größerer Bereiche. Ich untersuchte, wie man Temperatureinflüsse berücksichtigt und Schwingungen mit einem FE-Modell vergleicht. Die Arbeit umfasst eine Literaturstudie und ein Messkonzept."
    ]
  },
  {
    "field": "electronics",
    "demo": true,
    "meta": [
      "Interactive demo · Signal processing",
      "Démo interactive · Traitement du signal",
      "Demonstração interativa · Processamento de sinais",
      "Demostración interactiva · Procesamiento de señales",
      "Interaktive Demo · Signalverarbeitung"
    ],
    "title": [
      "When a 12 Hz vibration looks like 4 Hz",
      "Quand une vibration de 12 Hz semble n’en faire que 4",
      "Quando uma vibração de 12 Hz parece ter 4 Hz",
      "Cuando una vibración de 12 Hz parece de 4 Hz",
      "Warum eine 12-Hz-Schwingung wie 4 Hz aussehen kann"
    ],
    "tool": "JavaScript · SVG",
    "photo": "sampling.svg",
    "labels": [
      [
        "Waveform and sample points",
        "Signal et points d’échantillonnage",
        "Sinal e pontos de amostragem",
        "Señal y puntos de muestreo",
        "Signal und Abtastpunkte"
      ]
    ],
    "desc": [
      "Change the sampling rate and see how the same vibration can appear at a different frequency. The plot uses a synthetic signal.",
      "Faites varier la fréquence d’échantillonnage pour voir comment une même vibration peut apparaître à une autre fréquence. Le signal est synthétique.",
      "Altere a taxa de amostragem para ver como a mesma vibração pode parecer ter outra frequência. O gráfico usa um sinal sintético.",
      "Cambia la frecuencia de muestreo para ver cómo una misma vibración puede parecer de otra frecuencia. La gráfica usa una señal sintética.",
      "Verändern Sie die Abtastrate und beobachten Sie, wie dieselbe Schwingung mit einer anderen Frequenz erscheinen kann. Das Signal ist synthetisch."
    ],
    "detail": [
      "A 12 Hz cosine and a 4 Hz cosine give identical samples at 16 samples per second. To distinguish the original signal from lower frequencies, increase the sampling rate above 24 Hz. In an actual measurement, a filter ahead of the converter also limits high-frequency interference.",
      "À 16 échantillons par seconde, les cosinus de 12 Hz et de 4 Hz donnent les mêmes valeurs. Dépassez 24 Hz pour distinguer le signal d’origine. En pratique, un filtre en amont du convertisseur atténue aussi les perturbations à haute fréquence.",
      "Com 16 amostras por segundo, cossenos de 12 Hz e 4 Hz geram amostras idênticas. Eleve a taxa acima de 24 Hz para distinguir o sinal original. Na prática, um filtro antes do conversor também atenua interferências de alta frequência.",
      "A 16 muestras por segundo, los cosenos de 12 Hz y 4 Hz producen muestras idénticas. Sube la frecuencia de muestreo por encima de 24 Hz para distinguir la señal original. En la práctica, un filtro antes del convertidor también atenúa las interferencias de alta frecuencia.",
      "Bei 16 Abtastwerten pro Sekunde liefern Kosinussignale mit 12 Hz und 4 Hz identische Werte. Erhöhen Sie die Abtastrate auf über 24 Hz, um das ursprüngliche Signal zu erkennen. In der Praxis dämpft ein Filter vor dem Wandler zusätzlich hochfrequente Störungen."
    ]
  }
];
const fields={
  "all": [
    "All",
    "Tous",
    "Todos",
    "Todos",
    "Alle"
  ],
  "wind": [
    "Offshore wind",
    "Éolien en mer",
    "Eólica offshore",
    "Eólica marina",
    "Offshore-Wind"
  ],
  "mechanics": [
    "Mechanics",
    "Mécanique",
    "Mecânica",
    "Mecánica",
    "Mechanik"
  ],
  "electronics": [
    "Electronics & sensing",
    "Électronique et capteurs",
    "Eletrônica e sensores",
    "Electrónica y sensores",
    "Elektronik und Sensorik"
  ]
};
const positions=[
  [
    "2026 — 2029",
    [
      "Tsinghua University",
      "Université Tsinghua",
      "Universidade Tsinghua",
      "Universidad de Tsinghua",
      "Tsinghua-Universität"
    ],
    [
      "Master’s student · Shenzhen International Graduate School · Expected June 2029",
      "Master à la Shenzhen International Graduate School · Fin prévue en juin 2029",
      "Mestrado na Shenzhen International Graduate School · Conclusão prevista para junho de 2029",
      "Máster en la Shenzhen International Graduate School · Finalización prevista en junio de 2029",
      "Masterstudium an der Shenzhen International Graduate School · Voraussichtlicher Abschluss im Juni 2029"
    ]
  ],
  [
    "2026.09 —",
    [
      "Student editorial team",
      "Rédaction étudiante",
      "Equipe editorial estudantil",
      "Redacción estudiantil",
      "Studentische Redaktion"
    ],
    [
      "I lead a student writing team at Tsinghua SIGS, editing campus stories and covering programs such as the Spotlight series.",
      "Je dirige une équipe de rédaction à Tsinghua SIGS. Je révise les articles sur la vie du campus et couvre notamment la série Spotlight.",
      "Coordeno uma equipe de redação na Tsinghua SIGS. Edito matérias sobre o campus e cubro iniciativas como a série Spotlight.",
      "Coordino un equipo de redacción en Tsinghua SIGS. Edito artículos sobre el campus y cubro iniciativas como la serie Spotlight.",
      "Ich leite ein Redaktionsteam an der Tsinghua SIGS, redigiere Campusberichte und schreibe unter anderem über die Reihe Spotlight."
    ]
  ],
  [
    "2025.07 — 08",
    [
      "Molten salt energy storage",
      "Stockage d’énergie par sels fondus",
      "Armazenamento de energia em sais fundidos",
      "Almacenamiento de energía en sales fundidas",
      "Energiespeicherung in Salzschmelzen"
    ],
    [
      "Engineering intern at Beihuaji. I reviewed technical literature and helped record and analyze experimental data.",
      "En stage d’ingénierie chez Beihuaji, j’ai étudié la littérature technique et participé à la collecte et à l’analyse des données expérimentales.",
      "No estágio de engenharia na Beihuaji, revisei a literatura técnica e ajudei a registrar e analisar dados experimentais.",
      "Durante mis prácticas de ingeniería en Beihuaji revisé publicaciones técnicas y colaboré en el registro y análisis de datos experimentales.",
      "Während meines Ingenieurpraktikums bei Beihuaji wertete ich Fachliteratur aus und half bei der Erfassung und Analyse von Versuchsdaten."
    ]
  ],
  [
    "2025.01",
    [
      "Manufacturing fieldwork in Suzhou and Wuxi",
      "Étude de terrain à Suzhou et Wuxi",
      "Pesquisa de campo em fábricas de Suzhou e Wuxi",
      "Estudio de campo en fábricas de Suzhou y Wuxi",
      "Industriebesuche in Suzhou und Wuxi"
    ],
    [
      "I led a team of 15 students on factory visits and interviews. Our report won first prize at Dalian University of Technology.",
      "J’ai dirigé une équipe de 15 étudiants pour des visites d’usines et des entretiens. Notre rapport a remporté le premier prix de l’Université de technologie de Dalian.",
      "Liderei uma equipe de 15 estudantes em visitas a fábricas e entrevistas. Nosso relatório recebeu o primeiro prêmio da Universidade de Tecnologia de Dalian.",
      "Dirigí un equipo de 15 estudiantes en visitas a fábricas y entrevistas. Nuestro informe obtuvo el primer premio de la Universidad Tecnológica de Dalian.",
      "Ich leitete ein Team von 15 Studierenden bei Werksbesichtigungen und Interviews. Unser Bericht erhielt den ersten Preis der Technischen Universität Dalian."
    ]
  ],
  [
    "2022 — 2026",
    [
      "Dalian University of Technology",
      "Université de technologie de Dalian",
      "Universidade de Tecnologia de Dalian",
      "Universidad Tecnológica de Dalian",
      "Technische Universität Dalian"
    ],
    [
      "Bachelor’s degree in Ocean Technology · Panjin Campus",
      "Licence en technologies marines · Campus de Panjin",
      "Bacharelado em Tecnologia Oceânica · Campus de Panjin",
      "Grado en Tecnología Oceánica · Campus de Panjin",
      "Bachelor in Meerestechnologie · Campus Panjin"
    ]
  ]
];
const awards=[
  [
    [
      "Third Prize",
      "Troisième prix",
      "3º prêmio",
      "Tercer premio",
      "3. Preis"
    ],
    [
      "Challenge Cup · Open Challenge Track · 2026",
      "Challenge Cup · Défis ouverts · 2026",
      "Challenge Cup · Desafios abertos · 2026",
      "Challenge Cup · Retos abiertos · 2026",
      "Challenge Cup · Offene Aufgaben · 2026"
    ]
  ],
  [
    [
      "Honorable Mention",
      "Mention honorable",
      "Menção honrosa",
      "Mención de honor",
      "Anerkennung"
    ],
    [
      "Zhou Peiyuan Mechanics Competition for College Students",
      "Concours universitaire de mécanique Zhou Peiyuan",
      "Competição Universitária de Mecânica Zhou Peiyuan",
      "Concurso Universitario de Mecánica Zhou Peiyuan",
      "Zhou-Peiyuan-Wettbewerb für Mechanik"
    ]
  ],
  [
    [
      "Third Prize",
      "Troisième prix",
      "3º prêmio",
      "Tercer premio",
      "3. Preis"
    ],
    [
      "Chinese Mathematics Competitions",
      "Concours universitaire chinois de mathématiques",
      "Competição Chinesa de Matemática Universitária",
      "Concurso Universitario Chino de Matemáticas",
      "Chinesischer Mathematikwettbewerb für Studierende"
    ]
  ],
  [
    [
      "Outstanding Graduate",
      "Diplômé distingué",
      "Destaque da turma",
      "Graduado destacado",
      "Auszeichnung zum Studienabschluss"
    ],
    [
      "Liaoning Province",
      "Province du Liaoning",
      "Província de Liaoning",
      "Provincia de Liaoning",
      "Provinz Liaoning"
    ]
  ],
  [
    [
      "Yulan Scholarship",
      "Bourse Yulan",
      "Bolsa Yulan",
      "Beca Yulan",
      "Yulan-Stipendium"
    ],
    [
      "Dalian University of Technology · 2024–25",
      "Université de technologie de Dalian · 2024–2025",
      "Universidade de Tecnologia de Dalian · 2024–2025",
      "Universidad Tecnológica de Dalian · 2024–2025",
      "Technische Universität Dalian · 2024–2025"
    ]
  ],
  [
    [
      "Third Prize",
      "Troisième prix",
      "3º prêmio",
      "Tercer premio",
      "3. Preis"
    ],
    [
      "Asia and Pacific Mathematical Contest in Modeling · 2024",
      "Concours de modélisation mathématique Asie-Pacifique · 2024",
      "Competição de Modelagem Matemática da Ásia-Pacífico · 2024",
      "Concurso de Modelización Matemática de Asia-Pacífico · 2024",
      "Asien-Pazifik-Wettbewerb für mathematische Modellierung · 2024"
    ]
  ],
  [
    [
      "Second Prize",
      "Deuxième prix",
      "2º prêmio",
      "Segundo premio",
      "2. Preis"
    ],
    [
      "China Undergraduate Mathematical Contest in Modeling · Liaoning",
      "Concours universitaire chinois de modélisation mathématique · Liaoning",
      "Competição Chinesa de Modelagem Matemática Universitária · Liaoning",
      "Concurso Universitario Chino de Modelización Matemática · Liaoning",
      "Chinesischer Hochschulwettbewerb für mathematische Modellierung · Liaoning"
    ]
  ],
  [
    [
      "Second Prize",
      "Deuxième prix",
      "2º prêmio",
      "Segundo premio",
      "2. Preis"
    ],
    [
      "Liaoning Undergraduate Physics Experiment Competition",
      "Concours universitaire de physique expérimentale du Liaoning",
      "Competição Universitária de Física Experimental de Liaoning",
      "Concurso Universitario de Física Experimental de Liaoning",
      "Hochschulwettbewerb für Experimentalphysik in Liaoning"
    ]
  ],
  [
    [
      "Silver Award",
      "Médaille d’argent",
      "Medalha de prata",
      "Medalla de plata",
      "Silbermedaille"
    ],
    [
      "CUPT event · Harbin Institute of Technology",
      "Tournoi CUPT · Institut de technologie de Harbin",
      "Torneio CUPT · Instituto de Tecnologia de Harbin",
      "Torneo CUPT · Instituto Tecnológico de Harbin",
      "CUPT-Turnier · Technische Universität Harbin"
    ]
  ]
];