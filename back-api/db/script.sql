CREATE TABLE IF NOT EXISTS pages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

INSERT INTO pages (name) VALUES ('Home'), ('Space'), ('Computer');

CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    position_x INT NOT NULL,
    position_y INT NOT NULL,
    page_id int,
    CONSTRAINT fk_page FOREIGN KEY (page_id) REFERENCES pages(id)
);

insert into items (name, description, position_x, position_y, page_id) values
('CLaude (modele IA)', 'Claude est une série de grands modèles de langage développés par Anthropic[1]. C est aussi le nom de l agent conversationnel (chatbot) utilisant ces modèles pour dialoguer avec les utilisateurs. Claude permet aussi d analyser des images et différents types de fichiers, et d effectuer des recherches sur Internet.', 10, 20, 3),
('Voiture volante', 'Arriver en 2026 avec elon musk c ets une voiture qui vole grace a de l hydrogene.', 30, 40, 2),
('Implant mechnaique', 'Arriver en 2030 elle permet aux personnes d avoir des implants mécaniques sur le corps pour remplacer un de nos membres.', 50, 60, 1),
('Satellite starlink', 'Satellite de la constellation Starlink de SpaceX qui permettent de fournir une connectivité internet mondiale. Son objectif est de concurencer la fibre optique.', 70, 80, 2),
('GO lang', 'Language bas niveau créer par Google en 2007', 90, 100, 1),
('ADN', 'Les recherches sur l ADN se multiplient depuis les dernirer années.', 90, 100, 2),
('Telephone quantique', 'Le téléphone quantique est un téléphone qui utilise les principes de la physique quantique pour transmettre des informations de manière sécurisée et instantanée. Il repose sur le phénomène de l intrication quantique, qui permet à deux particules d être liées de manière à ce que l état de l une affecte instantanément l état de l autre, même si elles sont séparées par de grandes distances.', 90, 100, 1),
('Realite virtuelle', 'La réalité virtuelle (RV) est une technologie qui permet de créer un environnement simulé en 3D dans lequel l utilisateur peut interagir. Elle utilise des dispositifs tels que des casques de réalité virtuelle, des gants et des capteurs pour immerger l utilisateur dans un monde virtuel. La RV est utilisée dans divers domaines tels que les jeux vidéo, la formation, la médecine et l architecture.', 90, 100, 1),
('Bitcoin', 'Bitcoin est une monnaie numérique décentralisée, créée en 2009 par une personne ou un groupe d personnes utilisant le pseudonyme Satoshi Nakamoto.', 90, 100, 1),
('Java', 'Java est un langage de programmation orienté objet développé par Sun Microsystems en 1995. Il est conçu pour être portable, sécurisé et robuste, et est largement utilisé pour le développement d applications web, mobiles et d entreprise.', 90, 100, 1),
('Mars', 'Nous sommes arrivé sur mars en 2025 grace a la mission de SpaceX.', 90, 100, 2),
('Puce', 'Une puce est un petit composant électronique utilisé dans de nombreux appareils électroniques.', 90, 100, 2),
('Shinkansen', 'Le Shinkansen est un réseau de trains à grande vitesse au Japon, connu pour sa rapidité, sa ponctualité et sa sécurité.', 90, 100, 1),
('Drone Medical', 'Un drone médical est un véhicule aérien sans pilote conçu pour transporter des fournitures médicales, des médicaments ou des échantillons biologiques vers des zones difficiles d accès ou éloignées.', 90, 100, 2),
('Magic Carpet', 'Le magic carpet est un objet provenant d un jeu nommée deadlock en bêta depuis septembre 2024, il s agit d un item de Tier 4 (Le plus élever) qui peut être acheter pour 6400 âmes. Il s agit d un tapis volant augmentant les points de vie et le pouvoir spirituelle et permettant évidemment de voler', 50, 60, 2),
('Imprimante 3D', 'Une imprimante 3D fabrique un objet physique en ajoutant de la matière couche par couche à partir d un modèle. Elle à été democratiser à partir des année 2000 en 2012 Barak Obama annoncais un fond investi par les état unis pour développer le secteur et se positionner dans cette technologies future', 70, 80, 1),
('Organe artificielle', 'Un organe artificielle est un dispositif ou un tissu fabriqué par l humain et intégré au corps pour remplacer ou suppléer la fonction d un organe défaillant. Il vise à compenser le manque de greffons, à limiter les rejets et à améliorer la survie ou la qualité de vie des patients', 90, 100, 1);
