export interface RoomStory {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly takeaway: string;
  readonly sources: readonly { readonly label: string; readonly url: string }[];
}

export const ROOM_STORIES: readonly RoomStory[] = [
  {
    id: 'go',
    kicker: 'La peluche Go',
    title: 'Une petite peluche, un langage à découvrir',
    paragraphs: [
      'Cette peluche me donne une porte d’entrée vers Go. Le gopher, dessiné par Renée French, représente le projet et sa communauté. Derrière cette silhouette se trouve un langage conçu chez Google par Robert Griesemer, Rob Pike et Ken Thompson, puis ouvert au public en 2009 : une réponse aux difficultés rencontrées dans les grands projets logiciels.',
      'Go cherche notamment à rendre le code plus simple à maintenir et à faciliter les programmes qui coordonnent plusieurs tâches. Son compilateur transforme le code en programme exécutable, tandis que ses outils prennent en charge des tâches comme le formatage. La peluche n’explique pas tout cela, mais elle invite à commencer par un petit programme plutôt que par une théorie entière.',
    ],
    takeaway:
      'Essaie un premier programme Go dans le Playground accessible depuis sa documentation officielle.',
    sources: [
      { label: 'Go — Origines et objectifs du langage', url: 'https://go.dev/doc/faq' },
      { label: 'Go — Histoire du gopher', url: 'https://go.dev/blog/gopher' },
    ],
  },
  {
    id: 'rust',
    kicker: 'Les crabes Rust',
    title: 'Apprendre à faire attention à la mémoire',
    paragraphs: [
      'Ces petits crabes m’invitent à regarder ce qui se passe sous le programme. Une application utilise de la mémoire pour conserver ses données ; mal gérer cet espace peut provoquer des erreurs. Rust aborde ce problème avec des règles de propriété : le compilateur vérifie comment les valeurs sont utilisées et refuse certains programmes avant même leur exécution.',
      'Ces vérifications demandent parfois de revoir sa manière d’écrire, mais elles rendent explicites les responsabilités autour des données. Elles ne promettent pas un logiciel sans aucun défaut : une erreur de calcul reste possible. Rust permet aussi des opérations dites unsafe, qui exigent des précautions supplémentaires ; ce mot ne désactive pas pour autant toutes les vérifications du compilateur.',
    ],
    takeaway:
      'Lis les règles de propriété de Rust, puis observe une erreur du compilateur sur un exemple du livre officiel.',
    sources: [
      {
        label: 'Le livre Rust — La propriété des valeurs',
        url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html',
      },
      {
        label: 'Le livre Rust — Comprendre unsafe',
        url: 'https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html',
      },
    ],
  },
  {
    id: 'libre',
    kicker: 'Le cœur du libre',
    title: 'Un cœur pour quatre libertés',
    paragraphs: [
      'Ce cœur à circuits me sert ici de repère pour parler du logiciel libre, sans l’associer à une marque. Le sujet n’est pas seulement de recevoir un programme gratuitement. Il s’agit de pouvoir choisir ce que l’on en fait, comprendre son fonctionnement et participer à son évolution, au lieu de rester uniquement spectateur.',
      'La définition du logiciel libre repose sur quatre libertés : utiliser le programme pour tout usage, étudier et modifier son fonctionnement, redistribuer des copies, puis partager ses versions modifiées. L’accès au code source est nécessaire pour étudier et transformer le programme. Une licence précise ces droits ; un simple téléchargement gratuit ne suffit donc pas à les garantir.',
    ],
    takeaway:
      'Avant de qualifier un logiciel de libre, vérifie que sa licence accorde ces quatre libertés.',
    sources: [
      {
        label: 'Projet GNU — Les quatre libertés du logiciel libre',
        url: 'https://www.gnu.org/philosophy/free-sw.fr.html',
      },
    ],
  },
  {
    id: 'java',
    kicker: 'L’affiche Java',
    title: 'Derrière un nom, plusieurs distributions',
    paragraphs: [
      'Cette affiche me rappelle qu’un nom familier peut cacher plusieurs réalités. Java désigne un langage et une plateforme ; pour développer ou exécuter des programmes, on utilise une distribution de ses outils. OpenJDK est le projet collaboratif qui développe une implémentation ouverte de cette plateforme. Il faut donc distinguer le langage du logiciel effectivement installé sur son ordinateur.',
      'Les distributions OpenJDK d’Oracle sont proposées sous GPL version 2 avec exception Classpath, qui permet notamment de lier des modules indépendants sous d’autres licences. Oracle JDK suit d’autres conditions, variables selon la version et les mises à jour. Dire que Java est entièrement payant, ou toujours libre sans préciser la distribution, ferait disparaître ces différences importantes.',
    ],
    takeaway:
      'Repère la distribution et la version de ton JDK, puis consulte leur licence avant de choisir un usage.',
    sources: [
      {
        label: 'Oracle — FAQ officielle des licences Java',
        url: 'https://www.oracle.com/java/technologies/javase/jdk-faqs.html',
      },
      {
        label: 'OpenJDK — GPL et exception Classpath',
        url: 'https://openjdk.org/legal/gplv2+ce.html',
      },
    ],
  },
  {
    id: 'linux',
    kicker: 'L’ordinateur',
    title: 'Sous l’écran, un travail à plusieurs',
    paragraphs: [
      'L’ordinateur attire le regard vers l’écran, mais je préfère parfois imaginer les couches qui le font fonctionner. Linux est un noyau : il gère notamment les ressources de la machine pour les programmes. Ce n’est pas, à lui seul, tout le système que l’on utilise pour ouvrir un terminal, travailler ou lancer une application.',
      'Le projet GNU a développé de nombreux éléments d’un système libre, comme des outils de programmation et des utilitaires. Leur association avec le noyau Linux forme les systèmes souvent appelés GNU/Linux. Cette distinction permet de voir un travail collectif plutôt qu’un auteur unique : une distribution assemble ces composants avec d’autres logiciels pour proposer un ensemble utilisable.',
    ],
    takeaway:
      'Explore les composants de ta distribution pour distinguer son noyau, ses outils et ses applications.',
    sources: [
      {
        label: 'Projet GNU — Linux et le système GNU',
        url: 'https://www.gnu.org/gnu/linux-and-gnu.fr.html',
      },
    ],
  },
  {
    id: 'video',
    kicker: 'Le téléphone vidéo',
    title: 'La vidéo change aussi selon son hébergement',
    paragraphs: [
      'Sur ce téléphone, une vidéo semble tenir dans un simple bouton de lecture. Pourtant, son hébergement compte aussi. YouTube est un service de Google, avec des règles communes à sa plateforme et des outils pour publier, regarder et partager. Cette organisation centralisée se distingue d’un réseau de sites autonomes, sans résumer à elle seule la qualité des vidéos proposées.',
      'PeerTube, développé par Framasoft, est un logiciel libre permettant de créer une plateforme vidéo. Plusieurs plateformes peuvent se fédérer tout en gardant leur administration et leur modération. Ce n’est donc pas un site unique ni une absence de règles : choisir son hébergeur reste important. Le libre concerne ici le logiciel, pas automatiquement les droits de réutilisation de chaque vidéo.',
    ],
    takeaway:
      'Sur une plateforme PeerTube, consulte les règles de l’hébergeur et la licence de la vidéo avant de la repartager.',
    sources: [
      {
        label: 'YouTube — Conditions d’utilisation du service',
        url: 'https://www.youtube.com/t/terms',
      },
      { label: 'Framasoft — Comprendre PeerTube', url: 'https://joinpeertube.org/fr/' },
    ],
  },
  {
    id: 'train',
    kicker: 'Le petit train',
    title: 'Construire des lignes et un projet commun',
    paragraphs: [
      'Ce petit train me fait penser aux réseaux que l’on construit morceau par morceau. OpenTTD est un jeu de simulation de transports inspiré de Transport Tycoon Deluxe, qu’il prolonge avec de nouvelles possibilités. Son code est publié sous GPL version 2 : le jeu devient ainsi aussi un projet que l’on peut étudier, modifier et faire évoluer.',
      'Cette construction commune ne se limite pas à programmer une nouvelle locomotive. Le projet accueille des corrections de traduction et des signalements de problèmes, en plus des contributions au code. Un rapport utile décrit les étapes pour reproduire une erreur et peut joindre une sauvegarde. Ces petits gestes permettent à d’autres de comprendre, vérifier et améliorer le même jeu.',
    ],
    takeaway:
      'Pour contribuer à OpenTTD, commence par une traduction à corriger ou un problème clairement reproductible.',
    sources: [
      {
        label: 'OpenTTD — Présentation et licence du projet',
        url: 'https://raw.githubusercontent.com/OpenTTD/OpenTTD/master/README.md',
      },
      {
        label: 'OpenTTD — Guide des contributions',
        url: 'https://raw.githubusercontent.com/OpenTTD/OpenTTD/master/CONTRIBUTING.md',
      },
    ],
  },
  {
    id: 'lune',
    kicker: 'La lune',
    title: 'Préparer un regard vers le ciel',
    paragraphs: [
      'Cette lune me donne envie de lever les yeux au-delà de l’écran. Stellarium est un planétarium libre pour ordinateur : il simule un ciel en trois dimensions et permet d’explorer étoiles, planètes et satellites. On peut y faire avancer le temps ou afficher les constellations, pour passer d’une lumière aperçue à une question plus précise.',
      'La simulation ne remplace pas une observation dehors ; elle peut aider à la préparer et à reconnaître ce que l’on cherche. Le projet permet aussi de contribuer à ses traductions, de signaler un problème ou d’ajouter des paysages. Explorer l’astronomie avec un logiciel libre, c’est également pouvoir regarder comment cet outil de découverte est construit et amélioré.',
    ],
    takeaway:
      'Dans Stellarium, affiche les constellations et fais varier le temps pour préparer ta prochaine observation.',
    sources: [
      {
        label: 'Stellarium — Présentation, fonctions et contributions',
        url: 'https://stellarium.org/fr/',
      },
    ],
  },
];
