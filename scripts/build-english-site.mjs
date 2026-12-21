import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const assetVersion = "2026112102";

const sourcePages = [
  "news/montagne-4-saisons-equipements-diversification-stations-ski/index.html",
  "index.html",
  "solution.html",
  "realisations.html",
  "equipe.html",
  "news.html",
  "faq.html",
  "contact.html",
  "plan-du-site.html",
  "mentions-legales.html",
  "news/carroz-nouveau-site-bloc/index.html",
  "news/inauguration-carroz-12-septembre-2026/index.html",
  "news/inauguration-prototype-bliiida-metz/index.html",
  "news/louis-dubuy-rejoint-monolithe/index.html",
  "news/makerland-metz-2025/index.html",
  "news/partenariat-ffme-monolithe/index.html",
  "news/pitch-inno-domaines-skiables-france-2026/index.html",
  "news/prototype-bliiida-metz/index.html",
  "news/salon-des-maires-2025/index.html",
  "news/salon-escalade-2026-prix-innovation/index.html",
  "news/the-pool-metz/index.html",
];

const text = new Map(Object.entries({
  // Four-season mountain resorts.
  "Montagne 4 saisons : quels équipements choisir en 2027 ? | Monolithe": "Four-season resorts: which facilities should you choose in 2027? | Monolithe",
  "Comment diversifier les activités d’une station de ski ? Des idées pour aménager les fronts de neige et l’exemple des blocs d’escalade des Carroz.": "How can ski resorts offer more activities year-round? Explore ideas for the base area and see how Les Carroz introduced natural rock bouldering.",
  "Blocs d’escalade des Carroz d’Arâches": "Climbing boulders in Les Carroz d’Arâches",
  "Montagne": "Mountain resorts",
  "Montagne 4 saisons : quels équipements choisir en 2027 ?": "Four-season resorts: which facilities should you choose in 2027?",
  "Montagne quatre saisons : quels équipements pour diversifier les activités d’une station de ski en 2027 ?": "Beyond skiing: which facilities can help mountain resorts diversify in 2027?",
  "Que faire d’un front de neige au mois de juin ?": "What can you do with the base of a ski slope in June?",
  "À quelques pas des hébergements et des commerces, les espaces où se croisent skieurs et moniteurs en hiver changent de visage au printemps. Pour les communes de montagne, c’est souvent là que commence la réflexion sur les activités à proposer le reste de l’année.": "Just a few steps from shops and accommodation, the places where skiers and instructors cross paths in winter look very different in spring. For mountain communities, this is often where planning for the rest of the year begins.",
  "Imaginons une famille de retour de randonnée à seize heures. Les parents s’installent en terrasse. L’un des enfants voudrait retrouver les copains rencontrés la veille, l’autre aimerait encore faire du vélo. Que peuvent-ils faire à pied depuis le centre de la station, pour une heure ou deux, sans avoir organisé leur après-midi à l’avance ?": "Imagine a family returning from a hike at four in the afternoon. The parents settle down at an outdoor café. One child wants to meet up with friends from yesterday, while the other still has energy for a bike ride. What can they do for an hour or two within walking distance of the resort centre, without planning ahead?",
  "La réponse tient parfois à quelques centaines de mètres de cheminement piéton, à une piste de vélo visible depuis la place du village ou à un espace de grimpe où chacun peut essayer un passage à son niveau.": "Sometimes the answer is a few hundred metres of footpath, a bike track visible from the village square or a bouldering area where everyone can try a problem at their own level.",
  "Du domaine skiable à la destination quatre saisons": "From ski area to year-round destination",
  "L’évolution de l’enneigement conduit de nombreuses stations, en particulier en moyenne montagne, à diversifier leurs activités. La question se pose en été, mais aussi au printemps et à l’automne, quand les remontées mécaniques sont à l’arrêt et qu’une partie des commerces a fermé.": "Changing snow conditions are prompting many resorts, particularly at mid-altitude, to diversify. This matters in summer, but also in spring and autumn, when the lifts stop running and some shops close.",
  "Ces périodes comptent pour les habitants. Les enfants continuent à sortir de l’école, les associations à organiser des activités et les familles à chercher des endroits où se retrouver le week-end. Un équipement sportif ouvert à tous peut servir à ces différents publics au fil des saisons.": "These months matter to residents. Children still come out of school, local clubs organise activities and families look for places to meet at weekends. A sports facility open to everyone can serve all these groups throughout the year.",
  "Pour repérer les lieux qui s’y prêtent, une première visite à pied en dehors des vacances scolaires est instructive. Où les jeunes se donnent-ils rendez-vous ? Par où passe-t-on pour rejoindre le village depuis les résidences ? Quels espaces restent au soleil en fin d’après-midi ? Les réponses peuvent orienter le choix du site autant que celui de l’activité.": "To find promising locations, start with a walk outside the school holidays. Where do young people meet? Which paths connect holiday apartments to the village? Where does the sun linger in the late afternoon? The answers can guide both the choice of site and the activity.",
  "Quels équipements installer en station ?": "Which facilities work well in a mountain resort?",
  "Un même séjour peut associer une descente en luge sur rails, une matinée en parcours aventure et plusieurs passages au pumptrack du village. Certaines activités justifient à elles seules une sortie. D’autres trouvent leur place entre deux sorties, parfois chaque jour de la semaine.": "A single holiday might include an alpine coaster ride, a morning on a ropes course and several visits to the village pump track. Some activities are an outing in their own right. Others fit between outings, sometimes every day of the week.",
  "Équipement": "Facility",
  "Usages possibles": "Possible uses",
  "Point à vérifier sur place": "What to check on site",
  "Luge sur rails": "Alpine coaster",
  "Sortie en famille ou en groupe": "Family or group outing",
  "Tracé, accès au départ et intégration dans le paysage": "Route, access to the start and impact on the landscape",
  "Tyrolienne": "Zip line",
  "Découverte du relief depuis les airs": "A bird’s-eye view of the terrain",
  "Implantation des départs et arrivées, retour des participants": "Launch and landing points and the return route",
  "Parcours aventure": "Treetop adventure course",
  "Sortie en forêt avec plusieurs niveaux de difficulté": "Forest activities at different difficulty levels",
  "État des arbres, sensibilité du milieu et conditions d’accueil": "Tree health, sensitive habitats and visitor facilities",
  "Pistes de VTT": "Mountain bike trails",
  "Initiation ou descente sportive": "Beginner rides or technical descents",
  "Liaison entre les pistes, le village et les remontées": "Connections between trails, village and lifts",
  "Pumptrack": "Pump track",
  "Pratique du vélo, de la trottinette ou du roller": "Cycling, scooters and inline skating",
  "Séparation des trajectoires et proximité des habitations": "Separation of riding lines and proximity to homes",
  "Skatepark": "Skatepark",
  "Pratique libre et rencontres entre pratiquants": "Informal sessions and meeting other skaters",
  "Accès à pied, voisinage et partage des espaces": "Pedestrian access, neighbours and shared spaces",
  "Blocs d’escalade en pierre naturelle": "Natural rock boulders",
  "Découverte de la grimpe et pratique régulière": "First climbs and regular practice",
  "Orientation des blocs, zones de réception et circulation autour du site": "Boulder orientation, landing zones and paths around the site",
  "Parcours de trail balisés": "Waymarked trail running routes",
  "Boucles de différentes longueurs au départ du village": "Loops of varying lengths from the village",
  "Lisibilité des départs et cohabitation avec les autres usagers": "Clearly marked starting points and shared trail use",
  "Sentier pédagogique": "Discovery trail",
  "Découverte de la géologie, de la faune ou du patrimoine": "Exploring local geology, wildlife or heritage",
  "Accessibilité du parcours et intérêt des étapes": "Accessibility and points of interest along the route",
  "Aire de jeux paysagère": "Landscaped playground",
  "Jeux de proximité et rencontres entre familles": "Local play and a meeting place for families",
  "Ombre, visibilité et présence d’assises": "Shade, sightlines and seating",
  "Sur un front de neige, le premier travail consiste à superposer les usages d’été et d’hiver sur un même plan. Une zone qui semble disponible en juillet peut accueillir une file d’attente en février ou servir au passage des engins de damage. Un terrain légèrement en retrait, relié au centre par un chemin piéton, sera parfois mieux adapté à un aménagement permanent.": "At the foot of the slopes, start by mapping summer and winter uses together. An area that looks empty in July might hold a lift queue in February or provide access for snow groomers. A site set slightly back and linked to the centre by a footpath may be better suited to a permanent facility.",
  "Pourquoi prévoir des activités en accès libre ?": "Why offer free, open-access activities?",
  "Sur un pumptrack, un enfant peut passer une semaine à apprendre à enchaîner deux bosses sans pédaler. Sur un bloc d’escalade, il peut revenir plusieurs soirs de suite pour réussir le mouvement qui lui résiste.": "On a pump track, a child might spend a week learning to ride over two rollers without pedalling. On a boulder, they might return several evenings in a row to master one tricky move.",
  "Cette possibilité de revenir change la façon dont on s’approprie un lieu. On y retrouve d’autres pratiquants, on observe leur manière de faire, on essaie à son tour. Pour les habitants, le même espace peut devenir un rendez-vous après l’école ou le dimanche matin.": "Being able to come back changes how people feel about a place. They meet other riders or climbers, watch how they do it and try for themselves. For residents, it can become a regular meeting spot after school or on Sunday mornings.",
  "Quelques détails d’aménagement facilitent ces usages. Des bancs à l’ombre permettent aux accompagnants de rester à proximité. Un stationnement vélo évite d’encombrer les zones de pratique. Un cheminement bien dessiné permet de traverser le site sans couper une trajectoire ou passer sous un grimpeur.": "Small design choices help. Shaded benches let friends and family stay nearby. Bike racks keep activity areas clear. A well-planned path lets people cross the site without cutting across a rider’s line or walking under a climber.",
  "Pourquoi aménager des blocs d’escalade quand on a déjà des falaises ?": "Why install boulders when there are already cliffs nearby?",
  "La présence de falaises sur le territoire d’une commune ne dit pas grand-chose de leur accessibilité depuis le village. Selon les sites, il faut prévoir une marche d’approche, maîtriser les techniques d’assurage ou disposer de matériel spécifique. Certains secteurs font aussi l’objet de restrictions saisonnières pour protéger les milieux naturels.": "Having cliffs within the municipality tells you little about how accessible they are from the village. Some crags require an approach hike, belaying skills or specialist equipment. Seasonal restrictions may also protect sensitive habitats.",
  "Un espace de bloc en cœur de station répond à un autre usage. On peut y faire une courte séance sur le chemin du retour, retrouver un partenaire ou travailler plusieurs fois le même mouvement. La pratique se déroule à faible hauteur, sans corde ni baudrier, avec des zones de réception aménagées et des consignes propres au site.": "A bouldering area in the resort centre serves a different purpose. Climbers can stop for a short session on the way home, meet a partner or practise a move repeatedly. They climb close to the ground without ropes or harnesses, with purpose-built landing zones and site-specific guidance.",
  "Aux Carroz d’Arâches, trois blocs de granit et une quarantaine de passages": "Les Carroz d’Arâches: three granite boulders and around 40 problems",
  "En Haute-Savoie, la commune d’Arâches-la-Frasse a intégré un espace d’escalade sur pierre naturelle à la zone de loisirs du Mont Favy, aux Carroz d’Arâches.": "In Haute-Savoie, the municipality of Arâches-la-Frasse added a natural rock climbing area to the Mont Favy leisure park in Les Carroz d’Arâches.",
  "Pour ce projet, l’équipe de Monolithe a sélectionné trois blocs de granit en carrière. Dès cette étape, il faut imaginer ce que le grimpeur pourra faire de chaque relief. Une arête se prête-t-elle à une traversée ? Un creux permettra-t-il de poser le pied ? Que devient le mouvement si l’on incline légèrement le bloc ?": "The Monolithe team selected three granite boulders at a quarry. Even then, we had to imagine how climbers might use each feature. Could they traverse an edge? Would a hollow make a good foothold? How would the move change if we tilted the boulder slightly?",
  "La numérisation en trois dimensions aide à préparer l’implantation. Une fois les rochers en place, les ouvreurs testent les mouvements, identifient les lignes et évaluent leur difficulté. Aux Carroz, ils ont ainsi ouvert une quarantaine de passages cotés du 4+ au 7b, sans ajouter de prises en résine.": "3D scanning helps us plan the layout. Once the rocks are in place, route setters test moves, identify lines and grade them. At Les Carroz, they set around 40 problems graded 4+ to 7b without adding resin holds.",
  "Sur place, un QR code donne accès au topo numérique, le guide qui permet de repérer les passages et de choisir celui que l’on souhaite essayer.": "A QR code on site opens the digital climbing guide, helping visitors find problems and choose one to try.",
  "Voir la vidéo de la réalisation des Carroz d’Arâches": "Watch how we built the Les Carroz d’Arâches site",
  "Et si chaque massif faisait découvrir sa géologie par l’escalade ?": "Could climbing introduce visitors to the geology of each mountain range?",
  "Le grès des Vosges, le granit du mont Lozère et le calcaire du Jura ne se ressemblent ni à l’œil ni sous les doigts. Pour un grimpeur, la texture d’une surface peut changer la manière de poser le pied ou de tenir une prise.": "Sandstone from the Vosges, granite from Mont Lozère and limestone from the Jura look and feel different. For a climber, surface texture can change how they place a foot or grip a hold.",
  "Lorsque les caractéristiques de la pierre et les possibilités d’approvisionnement le permettent, travailler avec une carrière régionale donne une dimension supplémentaire au projet. Un parcours peut raconter la formation du massif, l’histoire de la carrière et le travail des femmes et des hommes qui extraient la pierre.": "Where rock quality and supply allow, working with a regional quarry adds another dimension. A climbing circuit can tell the story of how the mountains formed, the history of the quarry and the people who extract the stone.",
  "Le topo lui-même peut servir de point de départ à cette découverte. Donner à un passage le nom d’un col, d’un lieu-dit ou d’une figure locale, puis en raconter l’origine en quelques lignes, relie le geste du grimpeur au territoire qui l’accueille.": "The climbing guide itself can be a starting point. Naming a problem after a mountain pass, a local landmark or a historical figure and explaining the name in a few lines connects the climber’s movements to the place.",
  "Sept questions à se poser avant de choisir un équipement": "Seven questions to ask before choosing a facility",
  "Qui utilisera le site en dehors des vacances scolaires ?": "Who will use the site outside school holidays?",
  "Les écoles, les associations et les habitants peuvent aider à préciser les usages attendus.": "Schools, clubs and residents can help identify likely uses.",
  "À quelles périodes le terrain est-il praticable ?": "When is the ground suitable for use?",
  "L’exposition, le déneigement, le drainage et le temps de séchage varient parfois fortement d’une parcelle à l’autre.": "Exposure, snow clearance, drainage and drying times can vary considerably between plots.",
  "Peut-on rejoindre le site quand les remontées sont fermées ?": "Can people reach the site when the lifts are closed?",
  "Le trajet depuis le village mérite d’être testé à pied et à vélo.": "Try the route from the village on foot and by bike.",
  "Que se passe-t-il au même endroit en hiver ?": "What happens here in winter?",
  "Il faut situer les pistes, les cheminements, les zones de stockage de neige et les accès de secours.": "Map ski runs, paths, snow storage areas and emergency access routes.",
  "Comment les différents publics partageront-ils l’espace ?": "How will different groups share the space?",
  "Observer les déplacements des pratiquants, des accompagnants et des passants aide à anticiper les croisements.": "Watch participants, companions and passers-by move around to anticipate where their paths will cross.",
  "Quelles particularités du paysage faut-il préserver ?": "Which landscape features should be preserved?",
  "Une vue dégagée, un bosquet ou un chemin ancien peuvent guider l’implantation.": "An open view, a grove or an old path can guide the layout.",
  "Comment saura-t-on si l’aménagement répond aux attentes ?": "How will you know whether the facility meets expectations?",
  "Des observations à plusieurs moments de l’année et des échanges avec les usagers permettront d’identifier les améliorations utiles.": "Observe the site at different times of year and talk to users to identify useful improvements.",
  "Une station où l’on aime vivre toute l’année": "A resort people love living in all year round",
  "Pour imaginer la prochaine saison d’été, une commune peut choisir de commencer par une journée de printemps tout à fait ordinaire. Les remontées sont fermées, les visiteurs peu nombreux et les enfants viennent de sortir de l’école.": "To plan for next summer, a community might start with an ordinary spring day. The lifts are closed, visitors are few and school has just finished.",
  "Où ont-ils envie d’aller ? Peuvent-ils s’y rendre facilement ? Qu’est-ce qui leur donnera envie d’y retourner demain ?": "Where do the children want to go? Can they get there easily? What will make them want to return tomorrow?",
  "Les lieux qui répondent à ces questions ont de bonnes chances de trouver aussi leur place dans les souvenirs de vacances.": "Places that answer those questions are likely to become part of visitors’ holiday memories too.",
  "Vous préparez un projet de diversification en montagne ?": "Planning to diversify activities at a mountain resort?",
  "Monolithe accompagne les collectivités, les exploitants de domaines skiables, les architectes paysagistes et les bureaux d’études dans la conception d’espaces d’escalade sur pierre naturelle.": "Monolithe works with local authorities, ski area operators, landscape architects and engineering firms to design natural rock climbing spaces.",
  "Vous avez repéré un terrain ? Envoyez-nous quelques photos et un plan de situation. Nous pourrons échanger sur les possibilités d’implantation, les usages envisagés et les pierres disponibles dans la région.": "Have a site in mind? Send us a few photos and a location plan. We can discuss possible layouts, intended uses and the stone available in your region.",
  "Découvrir nos réalisations": "Explore our projects",
  "Contacter Victor Jacquet": "Contact Victor Jacquet",
  // Shared header and footer.
  "L'escalade naturelle": "Natural rock climbing",
  "en milieu urbain.": "in urban spaces.",
  "En": "In",
  "milieu urbain": "urban spaces",
  "Notre solution": "Our solution",
  "Réalisations": "Projects",
  "Notre équipe": "Our team",
  "Prendre RDV/Être recontacté": "Book a meeting / Get a callback",
  "Coordonnées": "Contact details",
  "Adresse": "Address",
  "Téléphone": "Phone",
  "Horaires": "Opening hours",
  "Lundi au vendredi, 9h - 18h": "Monday to Friday, 9 am–6 pm",
  "Aide &amp; informations": "Help &amp; information",
  "Nous contacter": "Contact us",
  "Nos garanties": "Our commitments",
  "Roche naturelle et recyclée": "Natural, reclaimed rock",
  "Intégration paysagère": "Landscape integration",
  "Respect des normes et réglementations": "Compliance with standards and regulations",
  "Plan du site": "Sitemap",
  "Mentions légales": "Legal notice",

  // Homepage.
  "Découvrir tous nos projets": "Explore all our projects",
  "Des blocs d’escalade en roche naturelle pour transformer vos espaces extérieurs,": "Natural rock climbing boulders designed to transform your outdoor spaces,",
  "avec une durabilité hors norme": "with exceptional durability",
  "Des aménagements durables issus de": "Durable, plastic-free facilities made from",
  "matériaux recyclés, zéro plastique": "reclaimed materials",
  ", pour valoriser vos espaces publics tout en répondant à la": ", designed to enhance public spaces while meeting the",
  "forte demande d'équipements sportifs": "strong demand for local sports facilities",
  "de votre population.": "from your community.",
  "Voir les réalisations": "View our projects",
  "Télécharger la plaquette": "Download the brochure",
  "Pourquoi nos clients choisissent Monolithe?": "Why do our clients choose Monolithe?",
  "L'escalade, un sport en plein essor": "Climbing: a fast-growing sport",
  "Une nouvelle offre d'équipement public sportif": "A new kind of public sports facility",
  "Une autre approche, écologique, design, et durable": "A different approach: ecological, design-led and durable",
  "Un équipement sécuritaire": "A safe facility",
  "Plus de 200 salles d’escalade en France.": "More than 200 climbing gyms in France.",
  "3 fois plus qu’il y a 15 ans.": "Three times more than 15 years ago.",
  "Introduction aux JO, Tokyo 2021.": "Olympic debut at Tokyo 2021.",
  "Nombre d’épreuves doublé": "The number of events doubled",
  "aux JO de": "at the",
  "Paris 2024": "Paris 2024 Olympics",
  "(2 médailles)": "(2 medals)",
  "Nombre d’épreuves triplé": "The number of events will triple",
  "Los Angeles 2028": "Los Angeles 2028 Olympics",
  "3 millions de pratiquants": "3 million climbers",
  "Authenticité": "Authenticity",
  "Une expérience de grimpe brute reproduisant fidèlement la texture, les volumes et les sensations de la roche naturelle.": "A raw climbing experience that faithfully preserves the texture, features and feel of natural rock.",
  "Accessibilité": "Accessibility",
  "Une pratique démocratisée grâce à des équipements urbains 100 % gratuits et en libre accès pour tous.": "A more accessible sport, supported by free urban facilities that are open to everyone.",
  "Durabilité": "Durability",
  "Des structures éco-responsables et résilientes, conçues pour s'intégrer durablement dans le paysage de la ville.": "Resilient, environmentally responsible structures designed to become a lasting part of the urban landscape.",
  "Lien social": "Community",
  "De nouveaux lieux de vie intergénérationnels qui ramènent la montagne à la ville pour rassembler autour du sport.": "New intergenerational places that bring the mountains into the city and connect people through sport.",
  "Réemploi raisonné": "Considered reuse",
  "Des blocs de roche naturelle issus de carrières, sélectionnés avec soin pour leur qualité, leur présence et leur potentiel sportif.": "Natural rock boulders reclaimed from quarries and carefully selected for their quality, visual presence and climbing potential.",
  "Circuit court": "Local sourcing",
  "Une démarche 100 % française, avec un approvisionnement de la pierre sourcé au plus près de chaque projet d'implantation.": "A French-made approach, with stone sourced as close as possible to each project site.",
  "Zéro entretien": "Virtually maintenance-free",
  "La robustesse absolue de la roche massive garantit une durabilité maximale, sans aucun coût opérationnel pour les collectivités.": "The inherent strength of solid rock provides exceptional durability with virtually no operating costs for local authorities.",
  "Design organique": "Organic design",
  "Une esthétique minérale, brute et élégante, pensée pour s'intégrer de façon harmonieuse dans les parcs et espaces paysagers.": "A raw, elegant mineral aesthetic designed to blend naturally into parks and landscaped spaces.",
  "Ingénierie d'implantation": "Site engineering",
  "Chaque projet fait l’objet d’une étude dédiée pour garantir une implantation cohérente et normée.": "Every project undergoes a dedicated study to ensure a coherent, standards-compliant installation.",
  "Maîtrise des hauteurs &amp; risques": "Height and risk management",
  "La hauteur est strictement limitée pour rester dans le cadre du bloc de plein air, conforme NF EN 12572-2.": "Height is strictly limited to remain within the scope of outdoor bouldering under NF EN 12572-2.",
  "Système d'amortissement": "Impact-absorbing surface",
  "Le sol amortissant est dimensionné selon les normes de la": "The impact-absorbing surface is designed in accordance with",
  "Signalétique &amp; topo pédagogique": "Signage &amp; climbing guide",
  "Chaque site dispose d'une signalétique claire pour la lecture des parcours et les consignes d'utilisation.": "Every site includes clear signage explaining the routes and conditions of use.",
  "Contrôle et transparence": "Inspection and transparency",
  "Nous fournissons les dossiers techniques nécessaires aux bureaux de contrôle pour une mise en service sans réserve.": "We provide inspection bodies with all technical documentation required for a smooth commissioning process.",
  "Exemple de projet": "Project example",
  "Accessible sur demande — site privé.": "Available by appointment — private site.",
  "Date de réalisation": "Completion date",
  "Été 2025.": "Summer 2025.",
  "Type de roche": "Rock type",
  "Deux monolithes, calcaire.": "Two limestone boulders.",
  "Sol": "Landing surface",
  "Sol amortissant en gravier.": "Impact-absorbing gravel surface.",
  "Parcours": "Routes",
  "Environ 30 parcours.": "Approximately 30 routes.",
  "Public visé": "Users",
  "Adulte et enfant.": "Adults and children.",
  "Niveaux": "Grades",
  "Découverte à confirmé (niveau 4a - 7b).": "Beginner to advanced (grades 4a–7b).",
  "Type de mur": "Climbing styles",
  "Dalle, proue, dévers.": "Slab, prow and overhang.",
  "Emprise au sol": "Site area",
  "Environ 100 m².": "Approximately 100 m².",
  "Télécharger le topo du site": "Download the site guide",
  "Voir l’emplacement": "View location",
  "Tous nos projets": "All our projects",
  "Questions fréquentes": "Frequently asked questions",
  "Nos équipements sont-ils éligibles aux aides publiques ?": "Are our facilities eligible for public funding?",
  "Oui. Nos équipements sont répertoriés comme des": "Yes. Our facilities are classified as",
  "blocs d’escalade": "climbing boulders",
  "et peuvent donc être éligibles à différentes aides publiques. Ils peuvent notamment bénéficier d’aides de l’État au titre du": "and may therefore qualify for different public funding schemes, including French government support through the",
  "plan 5000 équipements": "5,000 Sports Facilities programme",
  ", ainsi que d’autres politiques publiques de subvention des équipements sportifs.": ", as well as other public policies supporting sports facilities.",
  "Peut-on amener un groupe de collégiens ou lycéens sur les sites Monolithe ?": "Can secondary school groups use a Monolithe site?",
  "Oui. Nous travaillons déjà avec des": "Yes. We already work with",
  "professeurs d’escalade": "climbing instructors",
  "qui voient dans nos projets une possibilité simple et peu onéreuse de faire découvrir à leurs élèves": "who see our projects as a simple and affordable way to introduce students to",
  "l’escalade de bloc en milieu extérieur": "outdoor bouldering",
  ". Ces sites peuvent donc constituer un support très accessible pour des groupes scolaires, dans un cadre lisible et adapté à l’initiation comme à la progression.": ". These sites provide an accessible setting for school groups, with clear routes suitable for both discovery and progression.",
  "En quoi Monolithe se distingue-t-il d’une structure artificielle classique ?": "How is Monolithe different from a conventional artificial structure?",
  "Monolithe travaille avec": "Monolithe uses",
  "de vrais blocs de roche naturelle recyclés": "genuine reclaimed natural rock boulders",
  "issus de carrière. Les parcours sont créés directement dans la roche,": "from quarries. Routes are created directly on the rock,",
  "sans ajout de prises artificielles": "without artificial holds",
  ", puis référencés dans un topo. Le résultat est une pratique plus proche du bloc extérieur et une intégration paysagère plus naturelle.": ", and documented in a climbing guide. The result is an experience closer to outdoor bouldering, with a more natural fit in the landscape.",
  "À qui s’adresse Monolithe ?": "Who is Monolithe for?",
  "Monolithe s’adresse à": "Monolithe works with",
  "tout porteur de projet, public comme privé": "public and private project owners",
  ", qui souhaite aménager un lieu accessible à un groupe, dans un cadre public ou privé. La majorité de nos clients sont des": ", looking to develop a space for groups in either a public or private setting. Most of our clients are",
  "collectivités": "local authorities",
  ", mais nous accompagnons aussi des projets privés, comme des": ", but we also support private projects such as",
  "salles d’escalade": "climbing gyms",
  "ou des": "or",
  "entreprises disposant d’un espace extérieur": "companies with outdoor space",
  "Voir la FAQ complète": "View the full FAQ",
  "Vous avez un projet ou une question ?": "Do you have a project or a question?",
  "Vous avez un projet ou une question&nbsp;?": "Do you have a project or a question?",
  "Choisissez directement le mode de contact qui vous convient.": "Choose the contact option that works best for you.",
  "Être recontacté": "Get a callback",
  "Prendre rendez-vous": "Book a meeting",

  // Solution page.
  "Des structures d’escalade urbaine en roche naturelle, pensées pour vos espaces extérieurs": "Natural rock climbing structures designed for outdoor spaces",
  "Notre procédé en détails": "How we build it",
  "Sélection des rochers en carrière": "Selecting rock at the quarry",
  "Tout commence en carrière par le": "Everything starts at the quarry with the",
  "choix minutieux de nos rochers": "careful selection of our boulders",
  ", qui sont en grande majorité des rebuts non exploités. Lors de cette sélection, nous recherchons le compromis idéal entre les dimensions, le potentiel d'escalade et l'esthétique de la pierre.": ". Most are unused quarry offcuts. We seek the best balance between size, climbing potential and the natural appearance of the stone.",
  "Afin de": "To",
  "limiter notre empreinte carbone": "reduce our carbon footprint",
  "et de conserver une véritable cohérence territoriale, nous veillons à sourcer nos rochers au plus proche de nos clients. Nous sommes d'ailleurs capables de travailler avec différents types de carrières, à la seule condition que": "and maintain a strong connection to each region, we source rock as close as possible to our clients. We can work with many types of quarry, provided that",
  "la roche soit compatible avec la grimpe": "the rock is suitable for climbing",
  "(non friable).": "(non-friable).",
  "Études d’exécution": "Detailed engineering",
  "Après la sélection des rochers,": "Once the boulders have been selected,",
  "une phase d’étude technique": "a technical engineering phase",
  "définit les conditions optimales d’assemblage et d’ouverture des parcours. Chaque projet fait l’objet d’une analyse structurelle complète.": "defines the optimal conditions for assembly and route setting. Every project undergoes a full structural analysis.",
  "Pour chaque installation,": "For every installation,",
  "une note de calcul et un plan d’exécution": "structural calculations and detailed construction drawings",
  "sont fournis, garantissant la conformité aux normes en vigueur et la fiabilité structurelle de chaque Monolithe.": "are provided to demonstrate compliance with applicable standards and the structural reliability of each Monolithe installation.",
  "Pose et assemblage des Monolithes": "Installation and assembly",
  "Sciage horizontal": "Horizontal cutting",
  "de la surface de pose pour garantir la stabilité.": "of the bearing surface to ensure stability.",
  "Carottage": "Core drilling",
  "pour créer les réservations d’ancrage lorsque cela est nécessaire.": "to create anchor recesses where required.",
  "Barres de liaison en acier": "Steel connecting bars",
  "scellées lorsque cela est nécessaire.": "secured in place where required.",
  "Pose des rochers": "Positioning the boulders",
  "sur les fondations préalablement préparées.": "on the prepared foundations.",
  "Finitions": "Finishing work",
  ": nettoyage, ajustements esthétiques ou taille légère de la pierre.": ": cleaning, visual adjustments and light stone shaping where needed.",
  "Réalisation de la plateforme absorbante": "Creating the impact-absorbing surface",
  "Après la pose des Monolithes,": "Once the boulders are installed,",
  "une plateforme de réception absorbante": "an impact-absorbing landing surface",
  "est mise en place afin d’assurer la sécurité des pratiquants. Elle est généralement composée de": "is installed to protect climbers. It generally consists of",
  "graviers 8/16 sur 40 cm d’épaisseur": "8/16 rounded gravel laid to a depth of 40 cm",
  ", conformément aux recommandations de": ", in accordance with the recommendations of",
  "la norme NF EN 12572-2": "NF EN 12572-2",
  "et de la": "and the",
  "pour les SAE en extérieur sans tapis fixe.": "for outdoor climbing structures without permanent mats.",
  "D’autres matériaux peuvent être utilisés à condition de": "Other materials may be used provided that they",
  "respecter le coefficient d’absorption réglementaire": "meet the required impact-absorption coefficient",
  "lié à la norme appliquée.": "under the applicable standard.",
  "Ouverture et référencement des parcours de bloc": "Route setting and documentation",
  "Une fois les blocs installés,": "Once the boulders are installed,",
  "une équipe de grimpeurs professionnels": "a team of professional climbers",
  "intervient pour tester et valider les lignes d’escalade potentielles, tailler légèrement la roche si nécessaire et évaluer les niveaux de difficulté.": "tests and validates potential lines, lightly shapes the rock where necessary and assesses each route’s grade.",
  "Création de": "Creation of",
  "petites aspérités naturelles": "small natural features",
  ", sans ajout de prises artificielles.": ", without adding artificial holds.",
  "Cotations et répartition des niveaux": "Grades and difficulty distribution",
  "selon les souhaits du client et les caractéristiques du bloc.": "based on the client’s objectives and the characteristics of the boulder.",
  "Référencement sur le site internet de Monolithe": "Publication on the Monolithe website",
  ", et éventuellement de la commune.": ", and on the local authority’s website where appropriate.",
  "Panneau d’affichage sur place": "On-site information panel",
  "avec plan des blocs, niveaux et consignes de sécurité.": "with a boulder plan, grades and safety guidance.",
  "Sécurité et conformité réglementaire": "Safety and regulatory compliance",
  "Chez Monolithe, la sécurité n’est jamais traitée comme un sujet secondaire.": "At Monolithe, safety is never an afterthought.",
  "Nous concevons chaque projet avec une exigence claire : proposer": "Every project is designed around one clear requirement: delivering",
  "un équipement public sûr, lisible et pleinement conforme": "a safe, intuitive and fully compliant public facility",
  ".": ".",
  "Nous respectons les normes applicables et nous travaillons directement avec": "We comply with all applicable standards and work directly with the",
  "la Fédération Française de la Montagne et de l’Escalade": "French Mountaineering and Climbing Federation",
  "pour nous assurer que chaque projet s’inscrit dans le bon cadre technique et réglementaire.": "to ensure that every project meets the relevant technical and regulatory framework.",
  "Hauteur du bloc, qualité du sol absorbant, implantation, zones de réception, signalétique et conditions d’usage : ces sujets sont": "Boulder height, landing-surface performance, layout, fall zones, signage and conditions of use are all",
  "intégrés dès la conception": "addressed from the earliest design stage",
  ". Ils ne sont jamais traités en fin de parcours.": ", never added at the end of the process.",
  "Respect du cadre normatif": "Compliance with standards",
  "Nos installations respectent": "Our installations comply with",
  ", qui encadre les blocs d’escalade extérieurs jusqu’à 4 mètres de hauteur.": ", which governs outdoor bouldering structures up to four metres high.",
  "Signalétique sur site": "On-site signage",
  "Chaque projet intègre": "Every project includes",
  "une signalétique claire": "clear signage",
  "avec consignes d’usage, cotations et repères de lecture pour les pratiquants.": "with conditions of use, grades and route information for climbers.",
  "Conception sécuritaire": "Safety-led engineering",
  "Chaque projet est étudié au cas par cas par": "Every project is individually engineered by",
  "un bureau d’étude spécialisé": "a specialist engineering firm",
  ", puis vérifié pour assurer et justifier la stabilité de chaque Monolithe.": ", then independently checked to verify and document the stability of each Monolithe installation.",
  "Vision": "Our vision",
  "« Par son intégration minérale et sculpturale, chaque Monolithe constitue aussi un élément architectural à part entière, valorisant les aménagements urbains tout en accueillant une activité sportive, ludique et inclusive.": "“Through its sculptural, mineral presence, every Monolithe installation becomes an architectural feature in its own right—enhancing public spaces while supporting an inclusive, playful sporting activity.",
  "Notre solution s’adresse autant aux élus en quête d’aménagements durables et innovants qu’aux citoyens désireux de pratiquer un sport accessible, en plein air et sans contrainte. »": "Our solution is designed both for public decision-makers seeking sustainable, innovative facilities and for people who want an accessible outdoor sport without unnecessary constraints.”",
  "Théau et Victor, Co-fondateurs de Monolithe": "Théau and Victor, co-founders of Monolithe",

  // Projects page.
  "Découvrez tous nos projets": "Explore all our projects",
  "Été 2025": "Summer 2025",
  "Deux rochers en calcaire.": "Two limestone boulders.",
  "Télécharger le topo": "Download the climbing guide",
  "Cliquer pour voir la fiche technique": "Click to view technical details",
  "Date": "Date",
  "Deux monolithes, calcaire": "Two limestone boulders",
  "Sol amortissant en gravier": "Impact-absorbing gravel surface",
  "Environ 30 parcours": "Approximately 30 routes",
  "Adulte et enfant": "Adults and children",
  "Découverte à confirmé (4a - 7b)": "Beginner to advanced (4a–7b)",
  "Dalle, proue, dévers": "Slab, prow and overhang",
  "Environ 100 m²": "Approximately 100 m²",
  "Été 2026": "Summer 2026",
  "Trois rochers en granite.": "Three granite boulders.",
  "Granite": "Granite",
  "Sol amortissant en copeaux de bois": "Impact-absorbing wood-chip surface",
  "Environ 40 parcours": "Approximately 40 routes",
  "Adultes et enfants": "Adults and children",
  "180 m²": "180 m²",
  "Prochainement": "Coming soon",

  // Team page.
  "Notre histoire": "Our story",
  "Monolithe est né de notre": "Monolithe grew out of our",
  "passion pour l’escalade": "passion for climbing",
  "et d’une forte volonté d'entreprendre pour concevoir des": "and a strong entrepreneurial drive to create",
  "équipements publics de qualité": "high-quality public facilities",
  "qui démocratisent la pratique notre sport de cœur.": "that make the sport we love accessible to more people.",
  "Parce que l'aménagement public exige de la rigueur, nous mettons nos": "Public-space projects demand rigour, so we apply our",
  "compétences en gestion et en ingénierie": "management and engineering expertise",
  "au service de vos territoires.": "to the needs of your area.",
  "Nous développons des aménagements en roche naturelle pensés pour les collectivités,": "We develop natural rock facilities for local authorities,",
  "fabriqués en France": "made in France",
  "et conçus pour durer. Chaque projet cherche à rendre l’escalade plus accessible, tout en proposant une implantation": "and built to last. Every project aims to make climbing more accessible through an installation that is",
  "sobre, sécurisée et respectueuse de l'environnement": "restrained, safe and environmentally responsible",
  "Ingénieur &amp; entrepreneur, dix ans d’expérience dans la construction d’ouvrages d’art complexes, destructeur de bi-doigts, broyeur de pinces.": "Engineer and entrepreneur with ten years’ experience building complex civil-engineering structures; destroyer of two-finger pockets and crusher of pinches.",
  "Co-fondateur et Directeur": "Co-founder and Managing Director",
  "Juriste &amp; entrepreneur, 10 ans d’expérience au service de différentes institutions publiques et industries vertes, réglettes lover, spécialiste des métas “système D”.": "Lawyer and entrepreneur with ten years’ experience working with public institutions and green industries; crimp lover and specialist in improvised beta.",
  "Co-fondateur": "Co-founder",
  "De multiples expériences dans la vente, en charge du développement commercial, toujours prêt pour essayer un nouveau sport et renforcer la relation client.": "A varied background in sales and responsible for business development; always ready to try a new sport and strengthen client relationships.",
  "Développement commercial": "Business development",
  "Ils nous ont fait confiance": "Trusted by",

  // Contact page.
  "Être recontacté ou prendre rendez-vous": "Get a callback or book a meeting",
  "Laissez-nous vos coordonnées et votre message.": "Leave your contact details and a message.",
  "Nous revenons vers vous rapidement pour faire un premier point sur votre besoin, votre site et vos objectifs.": "We will get back to you promptly to discuss your requirements, site and objectives.",
  "Formulaire de contact": "Contact form",
  "Nom et prénom": "Full name",
  "Votre message": "Your message",
  "Merci. Votre demande a bien été envoyée et nous revenons vers vous rapidement.": "Thank you. Your request has been sent and we will get back to you shortly.",
  "Vous pouvez réserver un rendez-vous avec nous de manière automatique.": "You can book a meeting with us directly online.",
  "Ce temps d’échange nous permettra de vous présenter plus en détail notre produit, notre procédé de fabrication et la manière dont Monolithe peut s’intégrer à votre projet.": "During this conversation, we can present our product and manufacturing process in more detail and discuss how Monolithe could fit into your project.",
  "Choisissez simplement le créneau qui vous convient dans l’agenda ci-contre.": "Simply choose a convenient time in the calendar.",
  "Prendre rendez-vous avec Monolithe": "Book a meeting with Monolithe",

  // FAQ page.
  "Des questions ?": "Questions?",
  "Notre FAQ est là pour ça.": "Our FAQ is here to help.",
  "Et si vous ne trouvez toujours pas votre réponse, alors": "If you still cannot find the answer you need,",
  "écrivez-nous !": "contact us!",
  "écrivez-nous&nbsp;!": "contact us!",
  "Les projets sont-ils toujours sur mesure ?": "Is every project custom-designed?",
  "Oui.": "Yes.",
  "Chaque projet est réalisé sur mesure.": "Every project is custom-designed.",
  "Monolithe adapte le nombre de blocs, le type de roche, l’emprise au sol, le nombre de parcours, les niveaux de difficulté, le topo et le panneau d’information au contexte du site.": "Monolithe adapts the number of boulders, type of rock, site area, number and difficulty of routes, climbing guide and information panel to the specific site.",
  "Quel espace faut-il prévoir ?": "How much space is required?",
  "L’emprise dépend du projet. Elle est définie selon le nombre de blocs, leurs dimensions, les circulations et le sol amortissant. À titre indicatif, le projet type présenté à Metz/Bliiida occupe": "The footprint depends on the project and is determined by the number and size of boulders, circulation routes and landing surface. As an indication, the pilot project at Metz/Bliiida occupies",
  "100 m²": "100 m²",
  "avec un": "with",
  "gravier roulé 8/16 sur 40 cm d’épaisseur": "8/16 rounded gravel laid to a depth of 40 cm",
  "Quel public peut utiliser l’équipement ?": "Who can use the facility?",
  "Les parcours peuvent couvrir plusieurs niveaux,": "Routes can span several grades,",
  "du débutant à l’expert": "from beginner to expert",
  ". L’ouverture est pensée pour permettre une progression claire et une pratique adaptée aux usages définis avec le client.": ". Route setting is designed to support clear progression and match the uses agreed with the client.",
  "Comment la sécurité est-elle prise en compte ?": "How is safety addressed?",
  "Dès la conception. Les structures sont étudiées par un bureau d’études à partir d’un scan 3D des blocs et des données techniques de la roche, puis validées par un bureau de contrôle. Chaque installation respecte": "From the design stage. A specialist engineering firm analyses the structures using a 3D scan of the boulders and technical rock data, followed by verification from an inspection body. Every installation complies with",
  ", avec une hauteur maximale de": ", with a maximum height of",
  "4 m": "4 m",
  ", un sol amortissant et une signalétique sur site.": ", an impact-absorbing surface and on-site signage.",
  "Les crash pads sont-ils obligatoires ?": "Are crash pads required?",
  "La réglementation n’impose pas l’utilisation de": "Regulations do not require the use of",
  "crash pads": "crash pads",
  ", car nos installations restent dans le cadre autorisé en matière de hauteur. En revanche, nous pouvons fournir des crash pads": ", because our installations remain within the permitted height limits. However, we can supply crash pads",
  "en supplément": "as an optional extra",
  "pour les collectivités qui en font la demande. Dans ce cas, nous recommandons de les mettre à disposition du public dans le": "when requested by a local authority. In that case, we recommend making them available to the public through the",
  "CCAS": "local community centre",
  "gymnase le plus proche du site": "sports hall closest to the site",
  "Quel type de sol est nécessaire ?": "What type of landing surface is required?",
  "Le sol doit": "The surface must",
  "respecter la réglementation en vigueur": "comply with current regulations",
  ". Nous préconisons un sol en": ". We recommend",
  "gravier roulé": "rounded gravel",
  ", mais il est également possible d’utiliser du sable ou des copeaux de bois. Nous ne recommandons pas les": ", although sand or wood chips can also be used. We do not recommend",
  "sols synthétiques": "synthetic surfaces",
  ", qui sont moins écologiques et protègent moins bien qu’un sol en gravier roulé. Pour le gravier roulé, nous préconisons généralement un": ", which are less environmentally responsible and offer less protection than rounded gravel. For rounded gravel, we generally recommend",
  "calibre 8/16 sur 40 cm d’épaisseur": "8/16 grading laid to a depth of 40 cm",
  "Peut-on intégrer Monolithe dans un site déjà aménagé ?": "Can Monolithe be integrated into an existing site?",
  "Oui. Monolithe conçoit ses installations pour des zones urbaines ou de loisirs, avec": "Yes. Monolithe designs installations for urban and leisure areas, with",
  "une intégration esthétique et discrète dans le paysage": "a restrained, attractive fit within the landscape",
  ". Le dispositif peut donc s’inscrire dans un parc ou un espace public existant, sous réserve de faisabilité technique et d’usage.": ". The facility can therefore be incorporated into an existing park or public space, subject to technical and operational feasibility.",
  "Comment se déroule une étude de faisabilité ?": "What does a feasibility study cover?",
  "En pratique, elle sert à": "It is used to",
  "cadrer le projet avant conception détaillée": "define the project before detailed design",
  ": emprise au sol, type de roche, nombre de blocs, niveaux de parcours, sol amortissant et contraintes techniques du site. Le projet entre ensuite dans une logique de conception sur mesure et de vérification technique.": ": footprint, rock type, number of boulders, route grades, landing surface and site constraints. The project then moves into custom design and technical verification.",
  "Quel entretien faut-il prévoir ?": "What maintenance is required?",
  "Nos installations sont": "Our installations are",
  "durables": "durable",
  "et exigent un minimum d’entretien comparé à des équipements publics classiques en plastique, polymères ou métal. L’entretien courant porte surtout sur le sol amortissant, les abords du site et la lisibilité de la signalétique. Nos pierres sont par nature": "and require minimal maintenance compared with conventional public facilities made from plastic, polymers or metal. Routine maintenance mainly concerns the landing surface, the surrounding area and the legibility of signage. The stone is naturally",
  "résistantes aux intempéries": "weather-resistant",
  ". La pierre peut se patiner avec le temps et le passage des grimpeurs après une décennie. Dans ce cas,": ". After a decade of use, the surface may become polished by climbers. If that happens,",
  "un simple sablage réalisé sur site en une journée": "a simple one-day sandblasting treatment carried out on site",
  "permet de remettre la pierre à son état brut.": "restores the rock to its original texture.",
  "Peut-on adapter la difficulté des parcours ?": "Can route difficulty be adapted?",
  "Oui. Les lignes sont testées avec des ouvreurs professionnels, les cotations sont validées et les niveaux peuvent aller": "Yes. Routes are tested by professional route setters, grades are validated and difficulty can range",
  ". Cette répartition est définie avec le client selon les objectifs du projet.": ". The distribution of grades is agreed with the client based on the project objectives.",
  "Répondez-vous à des marchés publics ?": "Can you respond to public tenders?",
  "Nous sommes en capacité de répondre à des marchés publics.": "We are able to respond to public procurement procedures.",
  "Les plus petits projets peuvent parfois être réalisés en": "Smaller projects can sometimes be delivered through a",
  "marché de gré à gré": "direct award",
  ", tandis que les projets plus importants nécessitent souvent une": ", while larger projects often require an",
  "procédure adaptée": "appropriate procurement procedure",
  "pour respecter les seuils applicables et le cadre de la commande publique.": "to comply with applicable thresholds and public procurement rules.",
  "Nos équipements sont-ils éligibles aux aides publiques ?": "Are our facilities eligible for public funding?",
  "et peuvent donc être éligibles à différentes aides publiques. Ils peuvent notamment bénéficier d’aides de l’État au titre du": "and may therefore qualify for different public funding schemes, including French government support through the",
  "Installez-vous Monolithe partout en France ?": "Do you install Monolithe throughout France?",
  "Oui. Nous pouvons installer Monolithe": "Yes. We can install Monolithe",
  "partout en France": "anywhere in France",
  ", que ce soit dans de grandes agglomérations, à la campagne, dans des stations de ski dans le cadre de la": ", in major cities, rural areas, ski resorts pursuing",
  "montagne quatre saisons": "four-season mountain tourism",
  ", ou encore dans des stations balnéaires.": ", and coastal resorts.",

  // News index.
  "Suivez-nous également sur": "Follow us on",
  "pour découvrir l'ensemble de nos activités !": "to keep up with all our activities!",
  "Congrès": "Conference",
  "Montagne 4 saisons : Monolithe sélectionné au Pitch Inno’ 2026 de Domaines Skiables de France": "Four-season mountain tourism: Monolithe selected for the 2026 Pitch Inno’ by Domaines Skiables de France",
  "Monolithe présentera ses espaces d’escalade en roche naturelle aux principaux acteurs de la montagne française réunis à Valence.": "Monolithe will present its natural rock climbing facilities to leading stakeholders from France’s mountain industry in Valence.",
  "Lire la news": "Read the story",
  "Inauguration": "Opening",
  "Les Carroz : rendez-vous le 12 septembre pour l’inauguration des blocs d’escalade Monolithe": "Les Carroz: join us on 12 September for the opening of the Monolithe climbing boulders",
  "Découvrez et testez les nouveaux blocs en roche naturelle du Spot Multi-Activités Les Cîmes lors d’une journée sportive et conviviale.": "Discover and try the new natural rock boulders at Les Cîmes Multi-Activity Park during a friendly day of sport.",
  "Partenariat": "Partnership",
  "La FFME et Monolithe s’associent pour développer l’escalade de bloc en accès libre": "The FFME and Monolithe partner to develop freely accessible bouldering",
  "La FFME et Monolithe signent un partenariat pour accompagner le développement d’espaces de bloc en roche naturelle, gratuits et en accès libre.": "The FFME and Monolithe have signed a partnership to support the development of free, open-access natural rock bouldering facilities.",
  "Une nouvelle étape pour Monolithe : un nouveau site d’escalade de bloc arrive aux Carroz": "A new milestone for Monolithe: a new bouldering site is coming to Les Carroz",
  "Monolithe a été": "Monolithe has been",
  "sélectionné pour réaliser un espace de bloc en roche": "selected to create a natural rock bouldering facility",
  "dans le cadre du marché d’extension du skatepark des Carroz.": "as part of the Les Carroz skatepark extension project.",
  "Salon": "Trade show",
  "Salon de l'escalade : un trophée de l'innovation pour Monolithe !": "Climbing Trade Show: Monolithe wins an Innovation Award!",
  "Les 10 et 11 janvier 2026, Monolithe était présent au Salon de l’Escalade, stand": "On 10 and 11 January 2026, Monolithe exhibited at the Climbing Trade Show, stand",
  ", et a reçu le": ", and received the",
  "Trophée de la Verticalité": "Verticality Award",
  "dans la catégorie « Innovations ».": "in the Innovation category.",
  "Monolithe au Salon des Maires 2025 à Paris": "Monolithe at the 2025 Salon des Maires in Paris",
  "Le 18 novembre 2025, Monolithe sera présent à": "On 18 November 2025, Monolithe will be at",
  "Paris, Porte de Versailles": "Paris Porte de Versailles",
  ", pour rencontrer les élus et présenter sa vision de l’escalade dans l’espace public.": ", meeting elected representatives and presenting its vision for climbing in public spaces.",
  "Équipe": "Team",
  "Nouvelle aventure pour Monolithe : Louis Dubuy rejoint l’équipe": "A new chapter for Monolithe: Louis Dubuy joins the team",
  "Monolithe accueille": "Monolithe welcomes",
  "Louis Dubuy en alternance pour 2 ans": "Louis Dubuy on a two-year work-study programme",
  "afin d’accompagner son développement commercial et marketing.": "to support its sales and marketing development.",
  "Monolithe participe à Makerland Metz 2025": "Monolithe takes part in Makerland Metz 2025",
  "Les 20 et 21 septembre 2025, Monolithe sera présent à": "On 20 and 21 September 2025, Monolithe will be at",
  "pour présenter son prototype et proposer une session découverte ouverte à tous.": "to present its prototype and offer an introductory session open to everyone.",
  "Inauguration du premier prototype Monolithe à Bliiida en présence du maire de Metz": "Monolithe’s first prototype opens at Bliiida in the presence of the Mayor of Metz",
  "Le lancement officiel du prototype Monolithe s’est tenu à Bliiida, avec les élus, les partenaires du projet et la": "The official launch of the Monolithe prototype took place at Bliiida with elected representatives, project partners and the",
  "Fédération française de la montagne et de l’escalade": "French Mountaineering and Climbing Federation",
  "Monolithe présente son prototype d’escalade en roche naturelle à Bliiida": "Monolithe presents its natural rock climbing prototype at Bliiida",
  "À Metz,": "In Metz,",
  "Monolithe a dévoilé un premier prototype": "Monolithe unveiled its first prototype",
  "pensé pour faire entrer l’escalade sur roche naturelle dans l’espace urbain.": "designed to bring natural rock climbing into urban spaces.",
  "Juin 2024": "June 2024",
  "Monolithe rejoint l’accélérateur The Pool à Metz": "Monolithe joins The Pool accelerator in Metz",
  "À la mi-2024, Monolithe a intégré": "In mid-2024, Monolithe joined",
  "à Metz, une étape importante qui confirme le potentiel du projet et renforce sa crédibilité.": "in Metz—an important milestone that confirms the project’s potential and strengthens its credibility.",

  // Legal and sitemap.
  "Respect des droits d’auteur": "Copyright",
  "L’ensemble de ce site relève de la législation française et internationale sur le droit d’auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés. La reproduction de tout ou partie de ce site sur un support électronique quel qu’il soit est formellement interdite sauf autorisation expresse du directeur de la publication.": "This entire website is governed by French and international copyright and intellectual property law. All reproduction rights are reserved. Reproducing all or part of this website on any electronic medium is strictly prohibited without the express permission of the publication director.",
  "Un outil gestionnaire des statistiques du site stocke des informations relatives au profil des internautes : équipement, navigateur utilisé, origine géographique des requêtes, date et heure de la connexion, navigation sur le site, etc. Ces données de connexion permettent des extractions statistiques. L’utilisation des traceurs est régie par l’article 32 II de la loi n° 78-17 du 6 janvier 1978, transposant l’article 5.3 de la directive 2002/58/CE du parlement européen et du conseil du 12 juillet 2002 modifiée par la directive 2009/136/CE. Pour en savoir plus sur les cookies, nous vous invitons à consulter le site de la CNIL.": "A website analytics tool stores information relating to visitors’ profiles, including their device, browser, approximate geographic origin, connection date and time, and navigation on the website. This connection data is used to produce statistics. Trackers are governed by Article 32 II of French Law No. 78-17 of 6 January 1978, transposing Article 5.3 of Directive 2002/58/EC of the European Parliament and of the Council of 12 July 2002, as amended by Directive 2009/136/EC. For more information about cookies, please consult the CNIL website.",
  "Respect des lois en vigueur": "Compliance with applicable law",
  "Le site respecte la vie privée de l’internaute et se conforme strictement aux lois en vigueur sur la protection de la vie privée et des libertés individuelles. Aucune information personnelle n’est cédée à des tiers.": "The website respects visitors’ privacy and strictly complies with applicable laws protecting privacy and individual freedoms. No personal information is sold or transferred to third parties.",
  "Liens hypertexte": "External links",
  "Le site propose des liens vers d’autres sites. Chaque fois, il est systématiquement précisé vers quel site nous vous proposons d’aller. Ces pages, dont les adresses sont régulièrement vérifiées, ne font pas partie de notre site. Elles n’engagent pas la responsabilité de la rédaction du site qui ne peut être tenue pour responsable des contenus vers lesquels ces liens pointent.": "The website contains links to third-party websites. The destination is identified whenever such a link is provided. These pages, whose addresses are checked regularly, are not part of our website. Monolithe accepts no responsibility for their content.",
  "Hébergement": "Hosting",
  "Le site monolitheclimbing.fr est hébergé par HOSTINGER, dont le siège social est situé HOSTINGER INTERNATIONAL LTD, 61 Lordou Vironos Street, 6023 Larnaca, Chypre, joignable par le moyen suivant :": "The monolitheclimbing.fr website is hosted by HOSTINGER INTERNATIONAL LTD, whose registered office is at 61 Lordou Vironos Street, 6023 Larnaca, Cyprus. The hosting provider can be contacted at:",
  "Pages principales": "Main pages",
  "Accueil": "Home",
  "Le": "On",
  "Les": "On",
  "et": "and",
  "ou le": "or the",
  "Louis Dubuy rejoint Monolithe": "Louis Dubuy joins Monolithe",
  "Un nouveau site d’escalade de bloc arrive aux Carroz": "A new bouldering site is coming to Les Carroz",
  "Inauguration du prototype Monolithe à Bliiida": "Opening of the Monolithe prototype at Bliiida",
  "Monolithe présente son prototype à Bliiida": "Monolithe presents its prototype at Bliiida",
  "Sélection des blocs de roche massifs en carrière.": "Selecting massive rock boulders at the quarry.",
  "Étude technique et modélisation du projet avant exécution.": "Technical engineering and project modelling before construction.",
  "Pose et assemblage des blocs sur site.": "Positioning and assembling the boulders on site.",
  "La plateforme peut être en gravier roulé, sable, ou copeaux.": "The landing surface can be made from rounded gravel, sand or wood chips.",
  "Exemple de topo Monolithe pour le référencement et la lecture des parcours.": "Example of a Monolithe climbing guide documenting the routes.",
}));

const articleText = new Map(Object.entries({
  // Shared article labels and dates.
  "Fil d'Ariane": "Breadcrumb",
  "Retour aux news": "Back to news",
  "24 et 25 septembre 2026": "24 and 25 September 2026",
  "10 et 11 janvier 2026": "10 and 11 January 2026",
  "Paris, le 10 juillet 2026": "Paris, 10 July 2026",
  "FFME : Mathilde Farges,": "FFME: Mathilde Farges,",
  "Monolithe : Théau Réveillé,": "Monolithe: Théau Réveillé,",

  // Les Carroz project announcement.
  "Monolithe a été sélectionné pour la réalisation d’un espace d’escalade en blocs de roche dans le cadre du marché d’extension du skatepark des Carroz.": "Monolithe has been selected to create a natural rock bouldering facility as part of the Les Carroz skatepark extension project.",
  "Une nouvelle étape pour Monolithe.": "A new milestone for Monolithe.",
  "Un nouveau site d’escalade de bloc sur de véritables rochers arrive aux Carroz.": "A new bouldering site built from genuine natural rock is coming to Les Carroz.",
  "Nous sommes très heureux d’annoncer que nous avons été sélectionnés pour la réalisation d’un": "We are delighted to announce that we have been selected to create a",
  "espace d’escalade en blocs de roche": "natural rock bouldering facility",
  "Le site proposera": "The site will feature",
  "une trentaine de parcours tous niveaux": "around thirty routes across a range of grades",
  ", pour permettre à chacun de découvrir ou de s’aiguiser sur du bloc en extérieur.": ", giving everyone the opportunity to discover outdoor bouldering or sharpen their skills.",
  "La chasse aux blocs est ouverte.": "The search for the perfect boulders is on.",
  "Merci à": "Thank you to",
  "pour leur confiance sur ce projet.": "for placing their trust in us for this project.",

  // Les Carroz opening.
  "Inauguration aux Carroz": "Les Carroz opening",
  "Le samedi 12 septembre 2026, Monolithe vous donne rendez-vous aux Carroz pour découvrir et tester les nouveaux blocs d’escalade en roche naturelle installés au Spot Multi-Activités Les Cîmes. Une journée d’inauguration placée sous le signe du sport, de la découverte et de la convivialité.": "On Saturday 12 September 2026, Monolithe invites you to Les Carroz to discover and try the new natural rock climbing boulders at Les Cîmes Multi-Activity Park. The opening day will be dedicated to sport, discovery and community.",
  "Une nouvelle étape pour Monolithe aux Carroz": "A new milestone for Monolithe in Les Carroz",
  "Après plusieurs mois de conception et de réalisation, les nouveaux blocs d’escalade en roche naturelle des Carroz sont prêts à accueillir leurs premiers grimpeurs.": "After several months of design and construction, the new natural rock climbing boulders in Les Carroz are ready to welcome their first climbers.",
  "Intégrés au nouvel aménagement du Spot Multi-Activités Les Cîmes, à proximité du skate park, ces blocs ont été pensés pour proposer une expérience de grimpe au plus proche de l’escalade en extérieur, accessible aussi bien aux débutants qu’aux pratiquants confirmés.": "Integrated into the new Les Cîmes Multi-Activity Park near the skatepark, the boulders provide an experience close to outdoor climbing and are accessible to beginners and experienced climbers alike.",
  "Ce projet représente une étape importante pour Monolithe et concrétise notre ambition : faire entrer l’escalade sur roche naturelle dans les espaces publics, avec des équipements durables, accessibles et intégrés à leur environnement.": "This project marks an important milestone for Monolithe and brings our ambition to life: introducing natural rock climbing into public spaces through durable, accessible facilities that belong in their surroundings.",
  "Une après-midi pour découvrir et tester les blocs": "An afternoon to discover and try the boulders",
  "À l’occasion de l’inauguration des Cîmes, nous vous invitons à venir grimper avec nous le samedi 12 septembre à partir de 13 h 30.": "To celebrate the opening of Les Cîmes, join us for a climbing session on Saturday 12 September from 1:30 pm.",
  "Au programme :": "Programme:",
  "Démonstrations sur les nouveaux blocs.": "Demonstrations on the new boulders.",
  "Session de grimpe ouverte à tous.": "A climbing session open to everyone.",
  "Découverte des différents parcours et niveaux.": "An introduction to the different routes and grades.",
  "Tests de chaussons avec Evolv Europe.": "Climbing shoe trials with Evolv Europe.",
  "Découverte et tests de produits de grimpe avec SNAP Climbing.": "Climbing product demonstrations and trials with SNAP Climbing.",
  "Boissons proposées par Symples, spécialiste des infusions pétillantes.": "Drinks from Symples, specialists in sparkling botanical infusions.",
  "Que vous soyez grimpeur régulier, débutant ou simplement curieux de découvrir l’escalade de bloc sur roche naturelle, cette journée sera l’occasion de venir essayer librement l’équipement et d’échanger avec l’équipe Monolithe et les partenaires présents.": "Whether you climb regularly, are just starting out or are simply curious about natural rock bouldering, the day is an opportunity to try the facility freely and meet the Monolithe team and our partners.",
  "Les Cîmes : un nouveau spot sportif et de loisirs aux Carroz": "Les Cîmes: a new sports and leisure destination in Les Carroz",
  "Les blocs d’escalade s’inscrivent dans un projet d’aménagement plus large porté par la commune d’Arâches-la-Frasse.": "The climbing boulders form part of a wider development led by the municipality of Arâches-la-Frasse.",
  "Le nom « Les Cîmes » désigne désormais l’ensemble de la zone d’activités située entre la crèche et le centre équestre. Elle rassemble notamment le skate park, les jeux pour enfants, le pump track, le city stade, le mini-golf, l’Aquacîme, le gymnase, les terrains de tennis, de pickleball et de padel, ainsi que les blocs d’escalade, le pas de tir, l’accrobranche et le parcours vita.": "The name “Les Cîmes” now covers the entire activity area between the nursery and the equestrian centre. It includes the skatepark, children’s play area, pump track, multi-use games area, mini-golf, Aquacîme, sports hall, tennis, pickleball and padel courts, as well as the climbing boulders, shooting range, treetop course and fitness trail.",
  "L’objectif : réunir sous une même identité un véritable espace de sport, de loisirs et de plein air au cœur des Carroz.": "The aim is to bring a genuine sports, leisure and outdoor destination in the heart of Les Carroz under one shared identity.",
  "Pour découvrir l’ensemble du projet et le programme de la journée d’inauguration, consultez la": "For details of the full project and opening-day programme, read the",
  "présentation du Spot Multi-Activités Les Cîmes publiée par la mairie d’Arâches-la-Frasse": "presentation of Les Cîmes Multi-Activity Park published by the municipality of Arâches-la-Frasse",
  "Informations pratiques": "Practical information",
  "Date : samedi 12 septembre 2026": "Date: Saturday 12 September 2026",
  "Animations Monolithe : à partir de 13 h 30": "Monolithe activities: from 1:30 pm",
  "Lieu : Spot Multi-Activités Les Cîmes, route du Mont Favy, Les Carroz d’Arâches": "Location: Les Cîmes Multi-Activity Park, Route du Mont Favy, Les Carroz d’Arâches",
  "La journée d’inauguration des Cîmes débutera dès la matinée avec différentes animations organisées par la commune. L’inauguration publique est prévue à 11 h 30, avant les démonstrations et animations sportives de l’après-midi.": "The Les Cîmes opening day begins in the morning with activities organised by the municipality. The public opening ceremony is scheduled for 11:30 am, followed by demonstrations and sports activities in the afternoon.",
  "Rendez-vous le 12 septembre aux Carroz pour venir découvrir, tester et grimper sur les nouveaux blocs Monolithe.": "Join us in Les Carroz on 12 September to discover, try and climb on the new Monolithe boulders.",

  // Prototype opening in Metz.
  "Inauguration Bliiida Metz": "Bliiida Metz opening",
  "Le lancement officiel du premier prototype Monolithe s’est tenu à Bliiida, avec la présence d’élus, de partenaires et d’acteurs de la grimpe engagés autour du projet.": "The first Monolithe prototype officially opened at Bliiida in the presence of elected representatives, partners and members of the climbing community involved in the project.",
  ", le premier prototype Monolithe a été inauguré à": ", the first Monolithe prototype opened at",
  ". Ce lancement officiel s’est tenu en présence d’élus et de partenaires mobilisés autour du projet.": ". Elected representatives and project partners attended the official launch.",
  "Le maire de Metz,": "The Mayor of Metz,",
  ", le directeur du département développement et équipement à la": ", the Director of Development and Facilities at the",
  "FFME - Fédération française de la montagne et de l'escalade": "FFME – French Mountaineering and Climbing Federation",
  ", ainsi que": ", together with",
  ", porteur du projet, ont pris la parole pour partager leurs visions et les enjeux liés à ce type d’aménagement.": ", who leads the project, spoke about their respective visions and the issues surrounding this type of facility.",
  "L’objectif est clair : amener l’escalade naturelle au cœur des espaces urbains, en intégrant des rebuts de carrière sélectionnés pour leur fort potentiel de grimpe.": "The objective is clear: bring natural rock climbing into the heart of urban spaces by using quarry offcuts selected for their strong climbing potential.",
  "Les infrastructures ont été pensées comme des espaces de rencontre, de sport et de partage, accessibles à tous, afin de permettre aussi bien aux débutants qu’aux grimpeurs confirmés de s’y essayer.": "The facilities are designed as accessible places for meeting, sport and shared experiences, where beginners and experienced climbers alike can have a go.",
  "Ce prototype constitue une première étape. Le projet a vocation à se développer dans de nombreux espaces urbains dans les années à venir.": "This prototype is a first step. The project is intended to expand into many more urban spaces in the years ahead.",

  // Team announcement.
  "Arrivée de Louis Dubuy": "Louis Dubuy joins Monolithe",
  "Monolithe accueille Louis Dubuy en alternance pour 2 ans afin d’accompagner son développement commercial et marketing.": "Monolithe welcomes Louis Dubuy on a two-year work-study programme to support its sales and marketing development.",
  "Nouvelle aventure pour Monolithe.": "A new chapter for Monolithe.",
  "Nous avons le plaisir d’accueillir": "We are delighted to welcome",
  ", qui nous rejoint en alternance pour": ", who is joining us on a",
  "2 ans": "two-year work-study programme",
  "Son rôle : apporter un soutien précieux dans notre": "His role is to provide valuable support for our",
  "développement commercial et marketing": "sales and marketing development",
  ", et nous accompagner lors de grands événements comme le Salon des Sports et Parasports ou le Salon de l’Escalade.": ", and to join us at major events such as the Sports and Parasports Show and the Climbing Trade Show.",
  "Ensemble, nous pourrons faire vivre et grandir le projet Monolithe climbing, pour rester fidèles à notre mission :": "Together, we will continue to build the Monolithe project while remaining true to our mission:",
  "proposer une pratique sportive durable en milieu urbain": "providing sustainable opportunities for sport in urban environments",
  "et contribuer à l’embellissement de nos villes.": "and helping make our cities more attractive.",
  "Bienvenue à toi Louis.": "Welcome to the team, Louis.",

  // Makerland.
  "Les 20 et 21 septembre 2025, Monolithe sera présent à BLIIIDA pour présenter son prototype innovant et proposer une session découverte ouverte à tous.": "On 20 and 21 September 2025, Monolithe will be at BLIIIDA to present its innovative prototype and offer an introductory session open to everyone.",
  "Monolithe Climbing participe à Makerland Metz.": "Monolithe Climbing is taking part in Makerland Metz.",
  "Les 20 et 21 septembre, nous serons présents à": "On 20 and 21 September, we will be at",
  "pour cette édition 2025 de Makerland.": "for the 2025 edition of Makerland.",
  "L’occasion pour nous de vous faire découvrir Monolithe si vous ne connaissez pas encore.": "It is the perfect opportunity to discover Monolithe if you have not met us yet.",
  "Nous présenterons notre prototype innovant": "We will present our innovative prototype",
  ", pensé pour réinventer la pratique de l’escalade.": ", designed to rethink how climbing can be experienced.",
  "Nous proposerons également une session découverte ouverte à tous": "We will also offer an introductory session open to everyone",
  ", avec crashpads et chaussons mis à disposition.": ", with crash pads and climbing shoes available.",
  "Makerland, c’est l’occasion parfaite de partager notre vision, de faire découvrir notre projet à un public curieux et passionné, et de rencontrer d’autres acteurs de l’innovation et du faire-ensemble.": "Makerland is an ideal opportunity to share our vision, introduce the project to a curious and enthusiastic audience, and meet other people working in innovation and collaborative making.",
  "Rendez-vous à BLIIIDA – Metz": "Join us at BLIIIDA – Metz",
  "Samedi 20 septembre de 14h à 22h et dimanche 21 septembre de 11h à 19h.": "Saturday 20 September from 2 pm to 10 pm and Sunday 21 September from 11 am to 7 pm.",
  "Entrée gratuite.": "Free entry.",
  "Nous avons hâte de vous accueillir et d’échanger autour de notre passion.": "We look forward to welcoming you and sharing our passion.",

  // FFME partnership.
  "La": "The",
  "et Monolithe annoncent la signature d’un partenariat pour accompagner le développement d’espaces d’escalade de bloc en roche naturelle, installés en extérieur, gratuits et en accès libre.": "and Monolithe have signed a partnership to support the development of free, open-access natural rock bouldering facilities outdoors.",
  "(FFME) et la jeune entreprise": "(FFME) and French start-up",
  "annoncent la signature d’un partenariat visant à accompagner le développement, dans les centres urbains, d’espaces d’escalade de bloc en roche naturelle, installés en extérieur, gratuits et en accès libre.": "have announced a partnership to support the development of free, open-access natural rock bouldering facilities in urban centres.",
  "Avec ce partenariat, la FFME et Monolithe souhaitent contribuer à l’émergence d’équipements sportifs de proximité innovants, pensés pour démocratiser la pratique de l’escalade tout en répondant aux enjeux de sécurité, d’intégration territoriale et de transition écologique.": "Through this partnership, the FFME and Monolithe aim to support the emergence of innovative local sports facilities that make climbing more accessible while addressing safety, local integration and environmental transition.",
  "Entreprise française, Monolithe conçoit et installe des blocs d’escalade en roche naturelle destinés aux espaces publics. Ces équipements permettent aux collectivités de proposer une nouvelle offre sportive, visible et accessible, adaptée aussi bien aux habitants qu’aux clubs, aux jeunes publics et aux acteurs locaux.": "Monolithe is a French company that designs and installs natural rock climbing boulders for public spaces. These facilities enable local authorities to offer a visible and accessible new sporting activity for residents, clubs, young people and local organisations.",
  "Acteur institutionnel de référence pour le développement et la sécurisation de l’escalade en France, la FFME accompagnera Monolithe dans la structuration de cette nouvelle offre. Le partenariat prévoit notamment un travail commun autour de l’information des pratiquants, de l’affichage de sécurité, de la production de ressources à destination des collectivités et de l’appropriation des installations par les clubs locaux.": "As France’s leading institutional body for the development and safety of climbing, the FFME will support Monolithe in structuring this new offer. The partnership includes joint work on climber information, safety signage, resources for local authorities and engagement with local clubs.",
  "« Ce partenariat illustre pleinement l’ambition de la FFME : soutenir l’accessibilité et la présence de l’escalade dans tous les territoires. Ce qui nous a particulièrement convaincus dans la démarche de Monolithe, c’est cette volonté de réintroduire l’authenticité du minéral au sein même de nos espaces de vie urbains. En alliant la noblesse de la roche naturelle à des structures accessibles en accès libre, nous souhaitons proposer une expérience de grimpe authentique, innovante et durable, ancrée dans la réalité de nos territoires. »": "“This partnership fully reflects the FFME’s ambition to make climbing accessible and present across every region. What particularly convinced us about Monolithe’s approach is its determination to reintroduce the authenticity of natural stone into our urban living spaces. By combining the character of natural rock with freely accessible structures, we want to offer an authentic, innovative and durable climbing experience rooted in local communities.”",
  ", déclare Sandra Berger, présidente de la FFME.": " said Sandra Berger, President of the FFME.",
  "Ce partenariat intervient dans un contexte marqué par le Plan Équipements 2026 de l’Agence nationale du Sport, qui met l’accent sur l’innovation, la sobriété, la correction des inégalités d’accès à la pratique sportive, la transition écologique et la mutualisation des équipements avec les clubs et associations.": "The partnership comes as the French National Sports Agency’s 2026 Facilities Plan places particular emphasis on innovation, responsible resource use, reducing inequalities in access to sport, environmental transition and sharing facilities with clubs and associations.",
  "Par leur conception extérieure, leur faible besoin en infrastructure et leur vocation d’accès libre, les équipements Monolithe apportent une réponse concrète à ces nouvelles attentes. Ils offrent aux communes, intercommunalités, départements et régions une solution durable pour créer des lieux de pratique sportifs, conviviaux et fédérateurs.": "With their outdoor design, limited infrastructure requirements and open-access model, Monolithe facilities provide a practical response to these priorities. They offer municipalities, intermunicipal bodies, departments and regions a durable way to create welcoming sports spaces that bring people together.",
  "« Ce partenariat avec la FFME marque une étape importante pour Monolithe. Il confirme l’intérêt de développer des équipements de bloc en roche naturelle accessibles à tous, capables de s’intégrer dans l’espace public et de répondre aux besoins des collectivités. Notre ambition est simple : rendre l’escalade plus visible, plus ouverte et plus durable. »": "“This partnership with the FFME marks an important milestone for Monolithe. It confirms the value of developing natural rock bouldering facilities that are accessible to everyone, fit naturally into public spaces and meet the needs of local authorities. Our ambition is simple: make climbing more visible, open and sustainable.”",
  ", déclare Théau Réveillé, cofondateur et directeur général de Monolithe.": " said Théau Réveillé, co-founder and Managing Director of Monolithe.",
  "Une première réalisation aux Carroz illustre cette ambition commune. Situé à proximité de Chamonix, cet espace de bloc en roche naturelle montre le potentiel de ces équipements pour les territoires de montagne comme pour les collectivités souhaitant enrichir leur offre sportive de proximité. Son inauguration officielle est prévue à la rentrée 2026.": "A first project in Les Carroz demonstrates this shared ambition. Located near Chamonix, this natural rock bouldering facility shows the potential of such equipment for mountain regions and for local authorities seeking to expand their local sports offer. Its official opening is planned for September 2026.",
  "À propos de la FFME": "About the FFME",
  "est la fédération sportive agréée par le ministère chargé des Sports pour le développement de plusieurs activités, dont l’escalade. Elle rassemble environ 1 000 clubs et plus de 125 000 licenciés. Elle œuvre au développement, à l’encadrement, à la sécurisation et à la promotion des pratiques de montagne et d’escalade sur l’ensemble du territoire.": "is the sports federation recognised by the French Ministry of Sport for the development of several activities, including climbing. It brings together approximately 1,000 clubs and more than 125,000 members, and works to develop, regulate, safeguard and promote mountain sports and climbing throughout France.",
  "À propos de Monolithe": "About Monolithe",
  "Monolithe est une entreprise française qui conçoit et installe des blocs d’escalade en roche naturelle pour les espaces publics. Ses équipements permettent de créer des lieux de pratique du bloc en extérieur, en accès libre et gratuit, pensés pour les collectivités, les habitants, les clubs et les acteurs locaux.": "Monolithe is a French company that designs and installs natural rock climbing boulders in public spaces. Its facilities create free, open-access outdoor bouldering areas for local authorities, residents, clubs and community organisations.",
  "Contacts presse": "Press contacts",

  // Four-season mountain tourism / Pitch Inno'.
  "Monolithe fait partie des six entreprises sélectionnées pour participer au Pitch Inno’ 2026, organisé à l’occasion du Congrès de Domaines Skiables de France, les 24 et 25 septembre à Valence. Une occasion de présenter nos espaces d’escalade en roche naturelle aux principaux acteurs de la montagne française, à un moment où la diversification des activités et le développement de la montagne quatre saisons deviennent des enjeux majeurs pour les stations.": "Monolithe is one of six companies selected for the 2026 Pitch Inno’, held during the Domaines Skiables de France conference in Valence on 24 and 25 September. It is an opportunity to present our natural rock climbing facilities to leading stakeholders from France’s mountain industry as activity diversification and four-season tourism become key priorities for resorts.",
  "Monolithe parmi les innovations sélectionnées pour le Pitch Inno’ 2026": "Monolithe among the innovations selected for the 2026 Pitch Inno’",
  "Les 24 et 25 septembre 2026, les professionnels de la montagne se retrouveront à Valence pour le Congrès de Domaines Skiables de France.": "On 24 and 25 September 2026, mountain-industry professionals will gather in Valence for the Domaines Skiables de France conference.",
  "Ce rendez-vous annuel rassemble près de 800 professionnels et décideurs de la montagne française : exploitants de remontées mécaniques et de domaines skiables, fournisseurs, élus, institutionnels et acteurs du tourisme.": "This annual event brings together almost 800 professionals and decision-makers from France’s mountain industry, including ski-lift and ski-area operators, suppliers, elected representatives, institutions and tourism stakeholders.",
  "Dans ce cadre, Monolithe a été sélectionné pour participer au Pitch Inno’ 2026, organisé par le Cluster Montagne en partenariat avec Domaines Skiables de France.": "Monolithe has been selected to take part in the 2026 Pitch Inno’, organised by Cluster Montagne in partnership with Domaines Skiables de France.",
  "Six entreprises ont été retenues cette année pour présenter des solutions innovantes destinées à accompagner l’évolution des territoires de montagne.": "Six companies were selected this year to present innovative solutions supporting the evolution of mountain regions.",
  "Monolithe y présentera son concept d’espaces d’escalade de bloc en roche naturelle, conçus pour créer des équipements outdoor accessibles, durables et intégrés au paysage.": "Monolithe will present its natural rock bouldering concept, designed to create accessible and durable outdoor facilities that blend into the landscape.",
  "Une participation qui prend tout son sens face à l’un des grands sujets qui occupe aujourd’hui les stations : comment construire une montagne attractive toute l’année ?": "The invitation is especially relevant to one of the major questions facing resorts today: how can mountain destinations remain attractive throughout the year?",
  "Du domaine skiable à la destination de montagne quatre saisons": "From ski area to four-season mountain destination",
  "Le changement climatique transforme progressivement les conditions d’exploitation des stations de montagne.": "Climate change is progressively transforming operating conditions for mountain resorts.",
  "L’évolution de l’enneigement, la hausse des températures et la plus grande variabilité des saisons hivernales conduisent les territoires à réfléchir à des modèles touristiques moins dépendants du seul ski.": "Changing snowfall, rising temperatures and greater variability between winter seasons are leading destinations to consider tourism models that depend less heavily on skiing alone.",
  "Météo-France anticipe notamment une réduction importante de la durée de présence de la neige au sol dans les différents massifs français au fur et à mesure du réchauffement climatique.": "Météo-France forecasts a significant reduction in the duration of snow cover across French mountain ranges as the climate warms.",
  "Cette évolution ne signifie évidemment pas la disparition du ski ni des activités hivernales. Elle oblige en revanche à réfléchir plus largement à l’usage de la montagne et à son attractivité au fil des saisons.": "This does not mean the disappearance of skiing or winter activities. It does, however, require a broader view of how mountain areas are used and how they can remain attractive across the seasons.",
  "La question devient alors : que peut proposer une station lorsque les remontées mécaniques ne tournent pas ou lorsque la neige n’est pas au rendez-vous ?": "The question then becomes: what can a resort offer when ski lifts are not running or snow conditions are limited?",
  "Randonnée, VTT, trail, escalade, activités familiales, parcours sportifs, patrimoine, bien-être ou équipements de loisirs : de nombreux territoires travaillent désormais à élargir leur offre.": "Hiking, mountain biking, trail running, climbing, family activities, fitness trails, heritage, wellbeing and leisure facilities are all helping destinations broaden their offer.",
  "C’est tout l’enjeu de la montagne 4 saisons.": "That is the challenge of four-season mountain tourism.",
  "Le tourisme quatre saisons, un enjeu stratégique pour les stations de montagne": "Four-season tourism: a strategic priority for mountain resorts",
  "Cette transformation est déjà engagée à l’échelle nationale.": "This transformation is already under way across France.",
  "À travers le programme Avenir Montagnes, les pouvoirs publics accompagnent les territoires dans la diversification de leur offre touristique et le développement d’un modèle plus résilient.": "Through the Avenir Montagnes programme, public authorities are supporting regions as they diversify their tourism offer and develop more resilient models.",
  "L’objectif n’est plus uniquement d’attirer des visiteurs pendant quelques semaines d’hiver ou d’été, mais de créer des raisons de venir, de rester et de revenir tout au long de l’année.": "The objective is no longer simply to attract visitors for a few weeks in winter or summer, but to create reasons to visit, stay and return throughout the year.",
  "Pour une station, cette stratégie de tourisme quatre saisons répond à plusieurs enjeux :": "For a resort, a four-season tourism strategy addresses several priorities:",
  "Diversifier les activités proposées aux visiteurs.": "Diversifying the activities available to visitors.",
  "Réduire la dépendance économique à l’enneigement.": "Reducing economic dependence on snowfall.",
  "Renforcer l’attractivité estivale et hors saison.": "Increasing summer and off-season appeal.",
  "Proposer davantage d’activités outdoor accessibles aux familles et aux habitants.": "Providing more outdoor activities for families and residents.",
  "Valoriser les espaces publics existants.": "Making better use of existing public spaces.",
  "Créer des équipements cohérents avec l’identité et le paysage de montagne.": "Creating facilities that reflect the identity and landscape of the mountains.",
  "Dans cette logique, l’escalade dispose d’un véritable potentiel.": "Climbing has considerable potential within this approach.",
  "L’escalade, une activité naturellement adaptée à la montagne 4 saisons": "Climbing: a natural fit for four-season mountain tourism",
  "La montagne et l’escalade partagent une évidence : la roche.": "Mountains and climbing share one obvious element: rock.",
  "C’est précisément autour de cette matière que Monolithe développe ses projets.": "That material is at the heart of every Monolithe project.",
  "Plutôt que de reproduire en extérieur une salle d’escalade traditionnelle, nous concevons des espaces de bloc à partir de véritables blocs de roche naturelle, aménagés pour proposer différents parcours et niveaux de difficulté.": "Rather than reproducing a conventional climbing gym outdoors, we create bouldering areas from genuine natural rock, with routes across a range of grades.",
  "Ces équipements permettent d’introduire une pratique sportive et ludique dans un parc, une base de loisirs, un espace touristique ou au cœur d’une station.": "These facilities introduce a playful sporting activity into parks, leisure areas, visitor destinations and the heart of mountain resorts.",
  "L’escalade de bloc présente plusieurs caractéristiques intéressantes dans une stratégie de diversification touristique en montagne.": "Bouldering offers several advantages within a mountain tourism diversification strategy.",
  "Elle peut être pratiquée sans remontée mécanique, s’adresse à différents niveaux de pratique, occupe une emprise relativement limitée et peut compléter d’autres activités déjà présentes sur un site : pump track, skatepark, parcours sportif, aire de jeux, VTT ou randonnée.": "It requires no ski lift, serves a wide range of abilities, has a relatively compact footprint and complements activities such as pump tracks, skateparks, fitness trails, play areas, mountain biking and hiking.",
  "Elle permet également de conserver un lien très fort avec l’identité de la montagne grâce à l’utilisation de la roche naturelle.": "The use of natural rock also preserves a strong connection with mountain identity.",
  "L’objectif n’est donc pas de créer une attraction supplémentaire déconnectée du territoire, mais un équipement outdoor qui trouve naturellement sa place dans son environnement.": "The aim is not to add an attraction disconnected from its location, but to create an outdoor facility that belongs naturally in its environment.",
  "Les Carroz : un exemple concret de diversification des activités en station": "Les Carroz: a practical example of resort diversification",
  "Quelques jours avant le Congrès de Domaines Skiables de France, Monolithe inaugurera justement l’une de ses réalisations en territoire de montagne.": "A few days before the Domaines Skiables de France conference, Monolithe will open one of its mountain projects.",
  "Le 12 septembre 2026, les nouveaux blocs d’escalade en roche naturelle réalisés aux Carroz d’Arâches, en Haute-Savoie, seront officiellement inaugurés au sein du Spot Multi-Activités Les Cîmes.": "On 12 September 2026, the new natural rock climbing boulders in Les Carroz d’Arâches, Haute-Savoie, will officially open at Les Cîmes Multi-Activity Park.",
  "Le projet s’intègre dans une zone qui rassemble de nombreuses pratiques sportives et de loisirs : skatepark, pump track, city stade, mini-golf, tennis, padel, accrobranche, parcours vita et désormais escalade de bloc.": "The project forms part of an area combining numerous sports and leisure activities, including a skatepark, pump track, multi-use games area, mini-golf, tennis, padel, treetop course, fitness trail and now bouldering.",
  "Cette réalisation illustre concrètement ce que peut être une approche quatre saisons de l’aménagement d’une station : rassembler plusieurs activités outdoor complémentaires sur un même site et proposer des usages qui dépassent la seule saison hivernale.": "The project shows what a four-season approach can look like in practice: complementary outdoor activities brought together on one site, with uses extending well beyond winter.",
  "Pour Monolithe, Les Carroz constituent ainsi un exemple particulièrement pertinent à présenter quelques jours plus tard aux professionnels réunis à Valence.": "For Monolithe, Les Carroz is therefore a particularly relevant example to share with professionals gathering in Valence a few days later.",
  "Le Pitch Inno’ : présenter de nouvelles solutions aux acteurs de la montagne": "Pitch Inno’: presenting new solutions to mountain-industry stakeholders",
  "Le Pitch Inno’ est organisé par le Cluster Montagne, réseau qui rassemble les acteurs français de l’aménagement touristique en montagne, en partenariat avec Domaines Skiables de France.": "Pitch Inno’ is organised by Cluster Montagne, a network of French mountain tourism development stakeholders, in partnership with Domaines Skiables de France.",
  "Son objectif est de mettre en avant des solutions récentes et différenciantes pouvant répondre aux problématiques des exploitants et des territoires de montagne.": "Its aim is to showcase new and distinctive solutions addressing the challenges faced by operators and mountain regions.",
  "Pour cette édition 2026, le format évolue.": "The format is evolving for the 2026 edition.",
  "Chaque entreprise sélectionnée bénéficie notamment d’une vidéo professionnelle de 1 minute 30, diffusée pendant la séquence Pitch Inno’, suivie d’une interview sur scène lors du Congrès.": "Each selected company receives a 90-second professional video shown during the Pitch Inno’ session, followed by an on-stage interview at the conference.",
  "Les entreprises seront également présentes au sein d’un espace collectif dédié pendant l’événement.": "The companies will also be present in a dedicated shared exhibition area throughout the event.",
  "Pour Monolithe, ce rendez-vous sera avant tout l’occasion d’échanger directement avec les exploitants, collectivités et aménageurs qui réfléchissent aujourd’hui à l’évolution de leurs stations.": "For Monolithe, the event is above all an opportunity to speak directly with operators, local authorities and developers planning the future of their resorts.",
  "Imaginer la station de montagne de demain": "Imagining the mountain resort of tomorrow",
  "La transition vers une montagne quatre saisons ne repose pas sur une activité miracle.": "The shift towards four-season mountain tourism does not depend on a single miracle activity.",
  "Elle passe plutôt par la construction progressive d’une offre cohérente, adaptée à chaque territoire : des activités complémentaires, accessibles à différents publics et capables de fonctionner à plusieurs périodes de l’année.": "It depends on gradually building a coherent offer suited to each area: complementary activities for different audiences that can operate at several times of year.",
  "Dans cette transformation, les espaces publics et les infrastructures outdoor ont un rôle important à jouer.": "Public spaces and outdoor infrastructure have an important role to play in this transformation.",
  "Notre conviction chez Monolithe est simple : l’escalade sur roche naturelle peut faire partie de cette nouvelle génération d’équipements de montagne.": "At Monolithe, our conviction is simple: natural rock climbing can form part of this new generation of mountain facilities.",
  "Une pratique sportive emblématique de ces territoires, proposée dans un format accessible à un public beaucoup plus large.": "It brings a sport that is emblematic of mountain regions to a much wider audience in an accessible format.",
  "Notre participation au Pitch Inno’ 2026 du Congrès de Domaines Skiables de France sera l’occasion de présenter cette vision aux professionnels de la montagne et d’échanger avec les stations qui imaginent déjà leur activité de demain.": "Our participation in the 2026 Pitch Inno’ at the Domaines Skiables de France conference will allow us to share this vision with mountain professionals and resorts already imagining their future activities.",
  "Rendez-vous les 24 et 25 septembre 2026 à Valence.": "Join us in Valence on 24 and 25 September 2026.",
  "Vous êtes une station, une collectivité ou un aménageur et vous réfléchissez au développement d’activités outdoor quatre saisons ?": "Are you a resort, local authority or developer considering new four-season outdoor activities?",
  "Contactez Monolithe pour échanger sur votre projet.": "Contact Monolithe to discuss your project.",

  // Bliiida prototype presentation.
  "À Metz, Monolithe a dévoilé un premier prototype pensé pour faire entrer l’escalade sur roche naturelle dans l’espace urbain.": "In Metz, Monolithe unveiled its first prototype designed to bring natural rock climbing into urban spaces.",
  ", Monolithe a présenté à": ", Monolithe unveiled at",
  "Bliiida, à Metz": "Bliiida in Metz",
  ", un prototype de bloc d’escalade en roche naturelle destiné à une pratique urbaine en accès libre. Cette première démonstration publique marque une étape importante dans le développement du projet.": ", a natural rock bouldering prototype designed for open-access urban use. This first public demonstration marked an important milestone in the project’s development.",
  "Avec cette installation, Monolithe défend une approche différente de l’escalade outdoor : proposer une expérience": "With this installation, Monolithe champions a different approach to outdoor climbing: an experience that is",
  "plus naturelle, plus lisible et plus intégrée au paysage urbain": "more natural, intuitive and integrated into the urban landscape",
  ". L’objectif est de créer des équipements qui trouvent leur place dans les espaces publics tout en offrant une vraie expérience de grimpe.": ". The aim is to create facilities that belong in public spaces while providing a genuine climbing experience.",
  "Ce prototype incarne la volonté de faire dialoguer": "The prototype brings together",
  "sport, design minéral et usage collectif": "sport, mineral design and shared public use",
  ". Il ouvre aussi la voie à de futurs projets pour les villes, les tiers-lieux et les acteurs du sport outdoor.": ". It also opens the way for future projects with cities, third places and outdoor sports organisations.",

  // Salon des Maires.
  "Le 18 novembre 2025, Monolithe sera présent à Paris, Porte de Versailles, au refuge montagne du pavillon 6. Un rendez-vous important pour rencontrer les élus des territoires, présenter notre démarche et échanger autour de nouvelles façons d’intégrer l’escalade dans l’espace public.": "On 18 November 2025, Monolithe will be at Paris Porte de Versailles in the mountain pavilion, Hall 6. This important event is an opportunity to meet elected representatives, present our approach and discuss new ways of integrating climbing into public spaces.",
  "Le 18 novembre 2025, Monolithe sera présent à Paris, Porte de Versailles, à l’occasion du Salon des Maires, au refuge montagne du pavillon 6.": "On 18 November 2025, Monolithe will attend the Salon des Maires at Paris Porte de Versailles, in the mountain pavilion in Hall 6.",
  "Cette présence est un moment important pour notre projet. Elle nous permet d’aller à la rencontre des élus et des décideurs des territoires, de leur présenter notre vision de l’escalade sur roche naturelle en milieu urbain, et d’ouvrir le dialogue sur les nouvelles manières d’aménager des espaces sportifs attractifs, durables et accessibles.": "This is an important moment for our project. It enables us to meet elected representatives and local decision-makers, present our vision for natural rock climbing in urban environments and discuss new ways of creating attractive, durable and accessible sports spaces.",
  "Pour Monolithe, ces échanges sont essentiels. Ils permettent d’expliquer concrètement notre démarche, de partager les bénéfices de notre solution pour les villes et les collectivités, et de montrer comment une installation minérale peut devenir à la fois un équipement sportif, un lieu de rencontre et un élément fort d’un aménagement public.": "These conversations are essential to Monolithe. They allow us to explain our approach, share the benefits of our solution for cities and local authorities, and show how a mineral installation can be a sports facility, a meeting place and a defining feature of a public-space project.",
  "Nous serons ravis d’échanger avec les collectivités, les partenaires et l’ensemble des acteurs présents au salon autour de ces enjeux.": "We look forward to discussing these issues with local authorities, partners and everyone attending the show.",
  "Rendez-vous le 18 novembre 2025 au refuge montagne du pavillon 6.": "Join us on 18 November 2025 in the mountain pavilion, Hall 6.",

  // Climbing Trade Show.
  "Salon Escalade 2026": "2026 Climbing Trade Show",
  "Les 10 et 11 janvier 2026, Monolithe était présent au Salon de l’Escalade, stand B02. Deux journées riches en échanges, en découvertes et en fréquentation autour de nos rochers, conclues par l’obtention du Trophée de la Verticalité dans la catégorie « Innovations ».": "Monolithe exhibited at the Climbing Trade Show on 10 and 11 January 2026, stand B02. Two busy days of conversations and discovery around our boulders concluded with the Verticality Award in the Innovation category.",
  ", Monolithe a participé au Salon de l’Escalade pour présenter son approche de l’escalade sur roche naturelle et échanger avec les pratiquants, professionnels et passionnés de la discipline.": ", Monolithe attended the Climbing Trade Show to present its approach to natural rock climbing and meet climbers, professionals and enthusiasts.",
  "Tout au long du week-end, nous avons eu le plaisir d’accueillir": "Throughout the weekend, we were delighted to welcome",
  "de très nombreux visiteurs": "a large number of visitors",
  "sur notre stand et autour de nos rochers. Ces rencontres ont donné lieu à des discussions stimulantes sur l’évolution des pratiques, la place de l’escalade dans l’espace public et les nouvelles façons de rendre cette discipline accessible.": "to our stand and boulders. These meetings sparked valuable conversations about evolving climbing practices, the role of climbing in public spaces and new ways to make the sport accessible.",
  "Le salon a également été marqué par un temps fort pour Monolithe avec l’organisation d’une": "Another highlight was a",
  "conférence consacrée à l’escalade en accès libre dans les villes": "conference on open-access climbing in cities",
  ". Ce moment d’échange a permis d’aborder les enjeux liés à l’implantation de structures naturelles en milieu urbain, entre usages sportifs, qualité des espaces publics et nouvelles formes de convivialité.": ". The discussion explored the challenges of installing natural structures in urban settings, including sports use, the quality of public spaces and new forms of community interaction.",
  "Ce week-end se conclut enfin par une belle reconnaissance pour notre projet, avec l’obtention du": "The weekend ended with significant recognition for our project: the",
  "dans la catégorie « Innovations ». Une distinction qui vient saluer notre démarche et renforcer notre envie de développer de nouvelles expériences de grimpe en milieu urbain.": "in the Innovation category. The award recognises our approach and strengthens our determination to develop new climbing experiences in urban spaces.",
  "Un grand merci aux organisateurs du Salon de l’Escalade, ainsi qu’à": "Our sincere thanks to the Climbing Trade Show organisers and to",
  "toutes celles et ceux qui sont venus nous rencontrer, grimper, échanger et découvrir l’univers Monolithe": "everyone who came to meet us, climb, talk and discover the Monolithe world",

  // The Pool.
  "À la mi-2024, Monolithe a intégré l’accélérateur The Pool à Metz. Une étape importante dans le développement du projet, qui vient reconnaître son potentiel et renforcer sa crédibilité auprès de son écosystème.": "In mid-2024, Monolithe joined The Pool start-up accelerator in Metz—an important development milestone that recognised the project’s potential and strengthened its credibility within the local ecosystem.",
  "À la mi-2024, Monolithe a rejoint": "In mid-2024, Monolithe joined",
  ", l’accélérateur de startups basé à Metz. Cette intégration représente un jalon important dans le parcours de l’entreprise.": ", the start-up accelerator based in Metz. Joining the programme marked an important milestone in the company’s journey.",
  "Être accompagné par un accélérateur constitue bien plus qu’une étape de structuration : c’est aussi un signal de confiance. Pour Monolithe, cette reconnaissance vient confirmer le potentiel du projet, la solidité de sa vision et sa capacité à répondre à de nouveaux enjeux autour de l’escalade sur roche naturelle en milieu urbain.": "Support from an accelerator is more than a step in structuring a company: it is also a signal of confidence. For Monolithe, this recognition confirmed the project’s potential, the strength of its vision and its ability to address new challenges surrounding natural rock climbing in urban environments.",
  "Rejoindre The Pool a permis à Monolithe d’évoluer dans un environnement stimulant, au contact d’expertises, de méthodes et d’échanges utiles pour accélérer son développement. Cette dynamique a contribué à consolider le projet, à affiner son positionnement et à renforcer sa capacité à se projeter sur le long terme.": "Joining The Pool gave Monolithe a stimulating environment, access to expertise and methods, and valuable conversations that accelerated its development. This momentum helped consolidate the project, refine its positioning and strengthen its long-term outlook.",
  "Cette étape marque ainsi une avancée importante pour Monolithe, à la fois comme entreprise en développement et comme acteur porteur d’une approche nouvelle de l’escalade, plus naturelle, plus accessible et mieux intégrée aux espaces de vie.": "This milestone represents an important step forward for Monolithe, both as a growing company and as an advocate for a new approach to climbing that is more natural, accessible and integrated into everyday spaces.",
}));

for (const [source, translation] of articleText) text.set(source, translation);

const attributes = new Map(Object.entries({
  "Monolithe, retour à l'accueil": "Monolithe, back to home",
  "Navigation principale": "Main navigation",
  "Video d'introduction Monolithe": "Monolithe introduction video",
  "Faire défiler vers le contenu": "Scroll to the content",
  "Projet Monolithe installé en espace public": "Monolithe project installed in a public space",
  "Points clés de la nouvelle offre d'équipement public sportif": "Key benefits of this new kind of public sports facility",
  "Points clés de l'approche écologique design et durable": "Key features of the ecological, design-led and durable approach",
  "Points clés sur la sécurité": "Key safety principles",
  "Galerie du projet Bliiida": "Bliiida project gallery",
  "Navigation de la galerie": "Gallery navigation",
  "Photo précédente": "Previous photo",
  "Photo suivante": "Next photo",
  "Choisir une photo du projet": "Choose a project photo",
  "FAQ de la page d'accueil": "Homepage FAQ",
  "Questions fréquentes sur Monolithe": "Frequently asked questions about Monolithe",
  "Section contact": "Contact section",
  "Équipe Monolithe au Salon des Maires": "Monolithe team at the Salon des Maires",
  "Accès rapide aux options de contact": "Quick access to contact options",
  "Votre nom": "Your name",
  "nom@collectivite.fr": "name@organisation.com",
  "Votre numéro": "Your phone number",
  "Décrivez votre besoin, votre site ou vos questions.": "Tell us about your requirements, site or questions.",
  "Prendre rendez-vous avec Monolithe": "Book a meeting with Monolithe",
  "Aperçu de la vidéo de présentation de Monolithe": "Preview of the Monolithe presentation video",
  "Lire la vidéo de présentation Monolithe": "Play the Monolithe presentation video",
  "Afficher la description de Théau": "Show Théau’s profile",
  "Afficher la description de Victor": "Show Victor’s profile",
  "Afficher la description de Louis": "Show Louis’s profile",
  "Logos partenaires Monolithe": "Monolithe partner logos",
  "Liste des réalisations Monolithe": "List of Monolithe projects",
  "Carte du projet Bliiida à Metz. Cliquer pour afficher la fiche technique.": "Bliiida project card in Metz. Click to view technical details.",
  "Carte du projet Les Carroz. Cliquer pour afficher la fiche technique.": "Les Carroz project card. Click to view technical details.",
  "Projet Bliiida à Metz": "Bliiida project in Metz",
  "Projet Les Carroz d'Arâches": "Les Carroz d’Arâches project",
  "Projet Monolithe prochainement": "Upcoming Monolithe project",
  "Lire la news": "Read the story",
  "Site Monolithe": "Monolithe website",
  "Nouvelle demande de contact Monolithe": "New Monolithe contact request",
  "Vidéo du schéma technique d’un Monolithe": "Video of the Monolithe technical design",
  "Sélection des blocs de roche massifs en carrière": "Selecting massive rock boulders at the quarry",
  "Étude d’exécution sur ordinateur pour un projet Monolithe": "Detailed computer modelling for a Monolithe project",
  "Pose et assemblage des rochers Monolithe": "Positioning and assembling Monolithe boulders",
  "Plateforme absorbante en gravier, sable ou copeaux": "Impact-absorbing surface made from gravel, sand or wood chips",
  "Topo des parcours d'escalade Monolithe": "Monolithe climbing route guide",
  "Portrait de Théau Réveillé": "Portrait of Théau Réveillé",
  "Portrait de Victor Jacquet": "Portrait of Victor Jacquet",
  "Portrait de Louis Dubuy": "Portrait of Louis Dubuy",
  "Vue du projet Bliiida à Metz": "View of the Bliiida project in Metz",
  "Vue complémentaire du projet Bliiida": "Additional view of the Bliiida project",
  "Fiche technique du projet Bliiida à Metz": "Technical specifications for the Bliiida project in Metz",
  "Monolithe sélectionné au Pitch Inno’ 2026 du Congrès de Domaines Skiables de France": "Monolithe selected for the 2026 Pitch Inno’ at the Domaines Skiables de France conference",
  "Blocs d’escalade Monolithe installés aux Carroz": "Monolithe climbing boulders installed in Les Carroz",
  "Blocs d’escalade Monolithe installés au Spot Multi-Activités Les Cîmes aux Carroz": "Monolithe climbing boulders installed at Les Cîmes Multi-Activity Park in Les Carroz",
  "Projet Monolithe aux Carroz d'Arâches": "Monolithe project in Les Carroz d’Arâches",
  "Monolithe au Salon des Maires 2025 à Paris": "Monolithe at the 2025 Salon des Maires in Paris",
  "Louis Dubuy rejoint l'équipe Monolithe": "Louis Dubuy joins the Monolithe team",
  "Monolithe à Makerland Metz": "Monolithe at Makerland Metz",
  "Inauguration du prototype Monolithe à Bliiida en présence du maire de Metz": "Opening of the Monolithe prototype at Bliiida with the Mayor of Metz",
  "Prototype Monolithe présenté à Bliiida à Metz": "Monolithe prototype presented at Bliiida in Metz",
  "Prototype Monolithe installé à Bliiida à Metz": "Monolithe prototype installed at Bliiida in Metz",
  "Monolithe rejoint l'accélérateur The Pool à Metz": "Monolithe joins The Pool accelerator in Metz",
  "François Grosdidier et Théau Réveillé lors de l'inauguration du prototype Monolithe à Bliiida": "François Grosdidier and Théau Réveillé at the opening of the Monolithe prototype at Bliiida",
  "La FFME et Monolithe annoncent leur partenariat": "The FFME and Monolithe announce their partnership",
  "Monolithe sélectionné au Pitch Inno’ 2026 de Domaines Skiables de France": "Monolithe selected for the 2026 Pitch Inno’ by Domaines Skiables de France",
  "Monolithe au Salon de l’Escalade 2026": "Monolithe at the 2026 Climbing Trade Show",
  "Afficher la fiche technique du projet Bliiida": "Show technical details for the Bliiida project",
  "Afficher la fiche technique du projet Les Carroz": "Show technical details for the Les Carroz project",
  "Projet Bliiida sur le site de Metz": "Bliiida project at the Metz site",
  "Projet Bliiida sur le site de Metz avec des enfants": "Children climbing at the Bliiida project in Metz",
  "Fiche technique du projet Les Carroz": "Technical specifications for the Les Carroz project",
  "Afficher la photo 1": "Show photo 1",
  "Afficher la photo 2": "Show photo 2",
  "Afficher la photo 3": "Show photo 3",
  "Afficher la photo 4": "Show photo 4",
  "Topo d’escalade Monolithe accessible en ligne": "Monolithe climbing guide available online",
  "Pose et assemblage d’un Monolithe sur site": "Positioning and assembling a Monolithe installation on site",
  "Illustration Monolithe pour la FAQ": "Monolithe FAQ illustration",
  "Fiche technique du projet Bliiida": "Technical specifications for the Bliiida project",
  "Graphique sur l'essor de l'escalade": "Chart showing the growth of climbing",
  "Mickael Mawem sur le projet Bliiida": "Mickael Mawem climbing at the Bliiida project",
}));

const metaDescriptions = new Map(Object.entries({
  "Monolithe conçoit des aménagements d’escalade en roche naturelle pour les espaces extérieurs : projets sur mesure, intégration paysagère, sécurité, durabilité et étude de faisabilité.": "Monolithe designs natural rock climbing facilities for outdoor spaces, combining custom engineering, landscape integration, safety and exceptional durability.",
  "Découvrez la solution Monolithe : blocs d’escalade en roche naturelle, projets sur mesure, intégration paysagère, ouverture des parcours et signalétique dédiée.": "Discover the Monolithe solution: natural rock climbing boulders, custom engineering, landscape integration, professional route setting and dedicated signage.",
  "Découvrez les réalisations et projets types Monolithe : aménagements d’escalade en roche naturelle, intégration paysagère, parcours sur mesure et usages pour l’espace public.": "Explore Monolithe projects: natural rock climbing facilities, landscape integration and custom routes for outdoor public spaces.",
  "Découvrez l’approche d’équipe Monolithe : une organisation tournée vers la conception, l’implantation, la sécurité et la mise en service de projets d’escalade naturelle pour les collectivités.": "Meet the Monolithe team, combining engineering, public-sector and climbing expertise to deliver safe, durable natural rock facilities.",
  "Consultez les news Monolithe dans une grille claire et ordonnée.": "Read the latest news, projects and events from Monolithe.",
  "Retrouvez les réponses aux questions fréquentes sur les projets Monolithe : espace nécessaire, sécurité, sur mesure, entretien, niveaux de pratique et étude de faisabilité.": "Answers to common questions about Monolithe projects, including space, safety, maintenance, route grades, funding and feasibility studies.",
  "Contactez Monolithe pour être recontacté ou prendre rendez-vous autour de votre projet d’escalade naturelle.": "Contact Monolithe to discuss your natural rock climbing project or book a meeting with our team.",
  "Consultez l’ensemble des pages du site Monolithe : solution, réalisations, équipe, FAQ, contact et pages légales.": "Browse all pages on the Monolithe website, including our solution, projects, team, news, FAQ and contact page.",
  "Consultez les mentions légales du site Monolithe : droits d’auteur, cookies, respect des lois, liens hypertexte et hébergement.": "Read the Monolithe website legal notice, including copyright, cookies, privacy, external links and hosting information.",
  "Le 6 mars 2026, Monolithe a annoncé sa sélection pour réaliser un nouvel espace d’escalade de bloc en roche aux Carroz.": "On 6 March 2026, Monolithe announced its selection to create a new natural rock bouldering facility in Les Carroz.",
  "Rendez-vous le 12 septembre 2026 aux Carroz pour découvrir et tester les nouveaux blocs d’escalade Monolithe au Spot Multi-Activités Les Cîmes.": "Join Monolithe in Les Carroz on 12 September 2026 to discover and try the new natural rock climbing boulders at Les Cîmes.",
  "Le 25 avril 2025, le premier prototype Monolithe a été inauguré à Bliiida à Metz en présence des élus, des partenaires et de la FFME.": "On 25 April 2025, the first Monolithe prototype opened at Bliiida in Metz in the presence of elected representatives, partners and the FFME.",
  "Le 9 octobre 2025, Monolithe annonce l’arrivée de Louis Dubuy en alternance pour accompagner son développement commercial et marketing.": "On 9 October 2025, Monolithe announced that Louis Dubuy had joined the team to support sales and marketing development.",
  "Les 20 et 21 septembre 2025, Monolithe participe à Makerland Metz à BLIIIDA pour présenter son prototype et faire découvrir l’escalade sur roche naturelle.": "On 20 and 21 September 2025, Monolithe will present its prototype and introduce natural rock climbing at Makerland Metz at BLIIIDA.",
  "La FFME et Monolithe signent un partenariat pour développer des espaces d’escalade de bloc en roche naturelle, gratuits et en accès libre.": "The FFME and Monolithe have signed a partnership to develop free, open-access natural rock bouldering facilities.",
  "Monolithe fait partie des six entreprises sélectionnées pour participer au Pitch Inno’ 2026 du Congrès de Domaines Skiables de France à Valence.": "Monolithe is one of six companies selected for the 2026 Pitch Inno’ at the Domaines Skiables de France conference in Valence.",
  "À Metz, Monolithe a dévoilé à Bliiida un premier prototype d’escalade en roche naturelle pensé pour l’espace urbain.": "In Metz, Monolithe unveiled its first natural rock climbing prototype at Bliiida, designed for urban spaces.",
  "Le 18 novembre 2025, Monolithe sera présent au Salon des Maires à Paris pour rencontrer les élus des territoires et présenter sa démarche autour de l’escalade sur roche naturelle en milieu urbain.": "On 18 November 2025, Monolithe will attend the Salon des Maires in Paris to meet elected representatives and present its approach to natural rock climbing in urban spaces.",
  "Les 10 et 11 janvier 2026, Monolithe a participé au Salon de l’Escalade et a reçu le Trophée de la Verticalité dans la catégorie Innovations.": "On 10 and 11 January 2026, Monolithe attended the Climbing Trade Show and received the Verticality Award in the Innovation category.",
  "À la mi-2024, Monolithe a rejoint l’accélérateur The Pool à Metz, une étape importante dans le développement du projet.": "In mid-2024, Monolithe joined The Pool accelerator in Metz, an important milestone in the project’s development.",
}));

const titleTranslations = new Map(Object.entries({
  "Monolithe - L'escalade naturelle en milieu urbain": "Monolithe - Natural rock climbing in urban spaces",
  "La solution Monolithe - Escalade naturelle sur mesure pour l’espace public": "The Monolithe solution - Natural rock climbing for outdoor spaces",
  "Monolithe - Découvrez tous nos projets": "Monolithe - Explore all our projects",
  "Notre équipe | Monolithe": "Our team | Monolithe",
  "FAQ Monolithe - Questions fréquentes des collectivités": "Monolithe FAQ - Frequently asked questions",
  "Contact Monolithe - Être recontacté ou prendre rendez-vous": "Contact Monolithe - Get a callback or book a meeting",
  "Plan du site - Monolithe": "Sitemap - Monolithe",
  "Mentions légales - Monolithe": "Legal notice - Monolithe",
  "Une nouvelle étape pour Monolithe : un nouveau site d’escalade de bloc arrive aux Carroz | Monolithe": "A new milestone for Monolithe: a bouldering site is coming to Les Carroz | Monolithe",
  "Les Carroz : inauguration des blocs d’escalade Monolithe le 12 septembre | Monolithe": "Les Carroz: Monolithe climbing boulders opening on 12 September | Monolithe",
  "Inauguration du premier prototype Monolithe à Bliiida en présence du maire de Metz | Monolithe": "Monolithe’s first prototype opens at Bliiida with the Mayor of Metz | Monolithe",
  "Nouvelle aventure pour Monolithe : Louis Dubuy rejoint l’équipe | Monolithe": "A new chapter for Monolithe: Louis Dubuy joins the team | Monolithe",
  "Monolithe participe à Makerland Metz 2025 | Monolithe": "Monolithe takes part in Makerland Metz 2025 | Monolithe",
  "La FFME et Monolithe s’associent pour développer l’escalade de bloc en accès libre | Monolithe": "The FFME and Monolithe partner to develop open-access bouldering | Monolithe",
  "Monolithe sélectionné au Pitch Inno’ 2026 de Domaines Skiables de France | Monolithe": "Monolithe selected for the 2026 Pitch Inno’ by Domaines Skiables de France | Monolithe",
  "Monolithe présente son prototype d’escalade en roche naturelle à Bliiida | Monolithe": "Monolithe presents its natural rock climbing prototype at Bliiida | Monolithe",
  "Monolithe au Salon des Maires 2025 à Paris | Monolithe": "Monolithe at the 2025 Salon des Maires in Paris | Monolithe",
  "Salon de l'escalade : un trophée de l'innovation pour Monolithe ! | Monolithe": "Climbing Trade Show: Monolithe wins an Innovation Award! | Monolithe",
  "Monolithe rejoint l’accélérateur The Pool à Metz | Monolithe": "Monolithe joins The Pool accelerator in Metz | Monolithe",
}));

const frenchMonthNames = new Map(Object.entries({
  janvier: "January",
  février: "February",
  mars: "March",
  avril: "April",
  mai: "May",
  juin: "June",
  juillet: "July",
  août: "August",
  septembre: "September",
  octobre: "October",
  novembre: "November",
  décembre: "December",
}));

attributes.set("Comment diversifier les activités d’une station de ski ? Des idées pour aménager les fronts de neige et l’exemple des blocs d’escalade des Carroz.", "How can ski resorts offer more activities year-round? Explore ideas for the base area and see how Les Carroz introduced natural rock bouldering.");
attributes.set("Blocs d’escalade des Carroz d’Arâches", "Climbing boulders in Les Carroz d’Arâches");
attributes.set("Montagne", "Mountain resorts");

const switcherStart = "<!-- language-switcher:start -->";
const switcherEnd = "<!-- language-switcher:end -->";
const landingSwitcherStart = "<!-- landing-language-switcher:start -->";
const landingSwitcherEnd = "<!-- landing-language-switcher:end -->";

function routeFor(file, english = false) {
  let route;
  if (file === "index.html") route = "/";
  else if (file.startsWith("news/") && file.endsWith("/index.html")) route = `/${file.replace(/index\.html$/, "")}`;
  else route = `/${file}`;
  return english ? `/en${route}` : route;
}

function alternateLinks(file) {
  const fr = `https://monolitheclimbing.fr${routeFor(file)}`;
  const en = `https://monolitheclimbing.fr${routeFor(file, true)}`;
  return { fr, en };
}

function relativeLanguageHref(file, currentLanguage, targetLanguage) {
  const isArticle = file.startsWith("news/");
  if (currentLanguage === "fr" && targetLanguage === "en") {
    if (file === "index.html") return "en/";
    if (isArticle) return `../../en/${file.replace(/index\.html$/, "")}`;
    return `en/${file}`;
  }
  if (file === "index.html") return "../";
  if (isArticle) return `../../../${file.replace(/index\.html$/, "")}`;
  return `../${file}`;
}

function languageSwitcher(file, language, mobile = false) {
  const frHref = language === "fr" ? null : relativeLanguageHref(file, language, "fr");
  const enHref = language === "en" ? null : relativeLanguageHref(file, language, "en");
  const className = mobile ? "nav-language-switcher" : "header-language-switcher";
  const item = (code, href, active) => {
    if (active) return `<span aria-current="page">${code}</span>`;
    const lang = code.toLowerCase();
    return `<a href="${href}" lang="${lang}" hreflang="${lang}">${code}</a>`;
  };
  return `${switcherStart}\n          <div class="${className}" aria-label="${language === "en" ? "Language selection" : "Choix de la langue"}">\n            ${item("FR", frHref, language === "fr")}\n            <span aria-hidden="true">/</span>\n            ${item("EN", enHref, language === "en")}\n          </div>\n          ${switcherEnd}`;
}

function landingLanguageSwitcher(file, language) {
  const frHref = language === "fr" ? null : relativeLanguageHref(file, language, "fr");
  const enHref = language === "en" ? null : relativeLanguageHref(file, language, "en");
  const item = (code, href, active) => {
    if (active) return `<span aria-current="page">${code}</span>`;
    const lang = code.toLowerCase();
    return `<a href="${href}" lang="${lang}" hreflang="${lang}">${code}</a>`;
  };

  return `${landingSwitcherStart}
          <div class="home-video-language-switcher" aria-label="${language === "en" ? "Language selection" : "Choix de la langue"}">
            ${item("FR", frHref, language === "fr")}
            <span aria-hidden="true">/</span>
            ${item("EN", enHref, language === "en")}
          </div>
          ${landingSwitcherEnd}`;
}

function stripGeneratedLanguageElements(html) {
  const escapedStart = switcherStart.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedEnd = switcherEnd.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedLandingStart = landingSwitcherStart.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const escapedLandingEnd = landingSwitcherEnd.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return html
    .replace(/\s*<li class="nav-language-item">[\s\S]*?<\/li>/g, "")
    .replace(new RegExp(`${escapedStart}[\\s\\S]*?${escapedEnd}\\s*`, "g"), "")
    .replace(new RegExp(`${escapedLandingStart}[\\s\\S]*?${escapedLandingEnd}\\s*`, "g"), "");
}

function addLanguageSwitchers(html, file, language) {
  html = stripGeneratedLanguageElements(html);
  const mobile = `<li class="nav-language-item">\n          ${languageSwitcher(file, language, true)}\n        </li>`;
  html = html.replace(/(\s*<\/ul>\s*<\/nav>)/, `\n        ${mobile}$1`);
  html = html.replace(
    /(<div class="header-actions">)/,
    `$1\n        ${languageSwitcher(file, language)}`,
  );
  if (file === "index.html") {
    html = html.replace(
      /(<a class="home-video-hero-logo"[\s\S]*?<\/a>)/,
      `$1\n          ${landingLanguageSwitcher(file, language)}`,
    );
  }
  return html;
}

function addSeoLinks(html, file, language) {
  const { fr, en } = alternateLinks(file);
  const canonical = language === "en" ? en : fr;
  html = html
    .replace(/\s*<link rel="canonical"[^>]*>/g, "")
    .replace(/\s*<link rel="alternate"[^>]*hreflang=[^>]*>/g, "");
  const links = [
    `    <link rel="canonical" href="${canonical}">`,
    `    <link rel="alternate" hreflang="fr" href="${fr}">`,
    `    <link rel="alternate" hreflang="en" href="${en}">`,
    `    <link rel="alternate" hreflang="x-default" href="${fr}">`,
  ].join("\n");
  return html.replace(/\n\s*<link rel="stylesheet"/, `\n${links}\n    <link rel="stylesheet"`);
}

function updateAssetVersions(html) {
  return html
    .replace(/styles\.css\?v=\d+/g, `styles.css?v=${assetVersion}`)
    .replace(/app\.js\?v=\d+/g, `app.js?v=${assetVersion}`);
}

function translateDate(value) {
  let translated = value;
  for (const [fr, en] of frenchMonthNames) {
    translated = translated.replace(new RegExp(`\\b${fr}\\b`, "gi"), (match) => {
      if (match[0] === match[0].toUpperCase()) return en.toUpperCase();
      return match[0] === match[0].toUpperCase() ? en.toUpperCase() : en;
    });
  }
  return translated;
}

function translateTextNodes(html) {
  return html.replace(/>([^<]+)</g, (full, raw) => {
    const core = raw.trim();
    if (!core) return full;
    const leading = raw.slice(0, raw.indexOf(core));
    const trailing = raw.slice(raw.indexOf(core) + core.length);
    const translated = text.get(core) ?? titleTranslations.get(core) ?? translateDate(core);
    return `>${leading}${translated}${trailing}<`;
  });
}

function translateAttributes(html) {
  return html.replace(/\b(aria-label|alt|title|placeholder|content|value)="([^"]*)"/g, (full, name, value) => {
    let translated = attributes.get(value) ?? metaDescriptions.get(value);
    if (!translated && value.startsWith("Lire la news ")) {
      const subject = value.slice("Lire la news ".length);
      translated = `Read the story: ${text.get(subject) ?? subject}`;
    }
    translated ??= translateDate(value);
    if (translated === value) return full;
    return `${name}="${translated}"`;
  });
}

function adjustAssetPaths(html, file) {
  if (file.startsWith("news/")) return html.replaceAll("../../assets/", "../../../assets/");
  return html.replaceAll('"assets/', '"../assets/');
}

function buildEnglishPage(source, file) {
  let html = source.replace('<html lang="fr">', '<html lang="en">');
  html = updateAssetVersions(html);
  html = adjustAssetPaths(html, file);
  html = addLanguageSwitchers(html, file, "en");
  html = addSeoLinks(html, file, "en");
  html = translateTextNodes(html);
  html = translateAttributes(html);
  html = html.replaceAll("</strong> :", "</strong>:");
  return html;
}

for (const file of sourcePages) {
  const sourcePath = path.join(root, file);
  const source = fs.readFileSync(sourcePath, "utf8");

  const french = updateAssetVersions(addSeoLinks(addLanguageSwitchers(source, file, "fr"), file, "fr"));
  fs.writeFileSync(sourcePath, french);

  const outputPath = path.join(root, "en", file);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, buildEnglishPage(source, file));
}

console.log(`Built ${sourcePages.length} English pages in /en and updated reciprocal language links.`);
