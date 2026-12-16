/* =========================================================
   PROJETS — source unique de vérité du site
   ---------------------------------------------------------
   Pour ajouter / modifier un projet, éditer ce tableau.
   L'ordre du tableau = l'ordre de l'index et du « projet suivant ».

   slug        identifiant → page : projet.html?p=<slug>
   title       nom affiché
   disciplines branding | packaging | print | web | illustration
   context     où le projet a été réalisé (vide = non affiché)
   year        année
   cover       visuel principal (vignettes, aperçus, en-tête)
   summary     phrase d'accroche (grand texte en tête de page)
   brief       le contexte / la demande
   answer      la réponse apportée
   deliverables liste des livrables
   colors      pastilles de la palette (facultatif)
   gallery     visuels de la page, dans l'ordre
               (le gabarit alterne pleine largeur / paires)
   ========================================================= */

const g = (slug, nums) => nums.map(n => `assets/img/${slug}/${String(n).padStart(2, "0")}.jpg`);

window.PROJECTS = [
  {
    slug: "cadeaux-com", title: "Cadeaux.com", disciplines: ["branding"], context: "Monsieur Tshirt", year: "2025",
    cover: "assets/img/cadeaux-colis.jpg",
    summary: "Trois pistes d'identité pour une marque de cadeaux personnalisés fabriqués en France.",
    brief: "Rachetée par Monsieur Tshirt, Cadeaux.com avait besoin d'une identité capable de rassurer d'un seul coup d'œil, de rester en mémoire et de fonctionner aussi bien sur un écran que sur un colis.",
    answer: "Trois pistes présentées. La première, très lisible, inscrit la lettre C dans la forme d'un cadeau : ruban, volume, perspective, tous les codes sont assumés. La deuxième construit un symbole-nœud plus graphique, la troisième mise sur une typographie display affirmée. Chacune est déclinée sur packaging, site e-commerce, textile et affiche.",
    deliverables: ["Recherches d'identité", "Logotype", "Packaging", "Web", "Présentation client"],
    colors: ["#B23FE0", "#E8A6FF", "#FFB800", "#FF7A1A", "#F1E9FF"],
    gallery: ["assets/img/cadeaux-colis.jpg", ...g("cadeaux-com", [2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16])],
  },
  {
    slug: "monsieur-tshirt", title: "Coffrets Monsieur Tshirt", disciplines: ["packaging", "illustration"], context: "Monsieur Tshirt", year: "2024",
    cover: "assets/img/mtshirt-boites.jpg",
    summary: "Des coffrets cadeaux qui transforment l'ouverture en moment.",
    brief: "Créer une gamme de packaging cadeau générique, déclinable selon les occasions, ainsi qu'une boîte à biscuits réalisée avec La Fabrique de Méline.",
    answer: "Une mosaïque de pictogrammes (cœurs, soleils, vagues, bulles) sur un bleu profond, des messages personnalisables en façade et un intérieur festif. Pour les biscuits, un ton gourmand et décalé : « Vous êtes à croquer ! ».",
    deliverables: ["Packaging", "Illustration", "Gabarits d'impression"],
    colors: ["#1F3A93", "#F2B8C6", "#E8543E", "#F5C542", "#F6EEDD"],
    gallery: ["assets/img/mtshirt-boites.jpg", "assets/img/mtshirt-coffret.jpg", "assets/img/mtshirt-biscuits.jpg"],
  },
  {
    slug: "laloca", title: "Laloca.prod", disciplines: ["branding"], context: "Freelance", year: "2025",
    cover: "assets/img/laloca/07.jpg",
    summary: "La charte d'une vidéaste storyteller, où la parenthèse devient signature.",
    brief: "Émilie filme les petits comme les grands moments d'une vie : pas de pose, pas de sourire forcé, seulement le mouvement et l'instant présent. Il fallait une identité aussi vivante et spontanée que sa façon de filmer.",
    answer: "Le logotype manuscrit s'inscrit entre parenthèses, comme l'instant suspendu qu'elle capture. La parenthèse devient un système complet : monogramme (la), palettes principale et secondaire chaleureuses, découpes photographiques fluides, typographies et papeterie.",
    deliverables: ["Logotype", "Charte graphique", "Palette", "Typographies", "Papeterie"],
    colors: ["#7A1C22", "#4E1418", "#E1572F", "#EFA54B", "#3D2347", "#E3D7E2"],
    gallery: ["assets/img/laloca-logo.jpg", ...g("laloca", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), "assets/img/laloca-signes.jpg"],
  },
  {
    slug: "muovi", title: "Muovi", disciplines: ["branding"], context: "Section4", year: "2023",
    cover: "assets/img/muovi-facade.jpg",
    summary: "L'identité d'une entreprise qui donne une seconde vie aux fibres textiles.",
    brief: "MUOVI produit du plastique pour l'industrie à partir de fibres polyester issues de textiles récupérés. Son nom signifie « plastique » en finnois et évoque aussi le mouvement : celui des fibres tissées et de leur cycle de vie.",
    answer: "Deux pistes présentées. La première associe un symbole en spirale (le mouvement, le cycle de production, l'entrelacement du tissu) à une typographie solide et structurée. La seconde, plus organique, déroule un fil dans un logotype manuscrit « au fil du recyclage ». Déclinaisons : signalétique, équipements, packaging, papeterie.",
    deliverables: ["Analyse", "Branding", "Logotype", "Déclinaisons", "Présentation client"],
    colors: ["#E0623A", "#BFD9E8", "#8E877C", "#3DB07E", "#FFE15A"],
    gallery: ["assets/img/muovi-facade.jpg", ...g("muovi", [1, 2, 3, 4, 5, 6]), "assets/img/muovi-cartes.jpg", "assets/img/muovi-casque.jpg", ...g("muovi", [7, 8, 9, 10, 11, 12])],
  },
  {
    slug: "pikion", title: "Pikion", disciplines: ["branding", "web"], context: "Section4", year: "2023",
    cover: "assets/img/pikion-logo.jpg",
    summary: "Une charte de 68 pages pour un vendeur de bois issu des forêts vosgiennes.",
    brief: "Pikion vend en ligne du bois scié et transformé aux particuliers. Engagée dans la gestion durable des forêts, la marque choisit son bois dans les Vosges et lie qualité, respect de l'environnement et prix accessibles.",
    answer: "Un nom ancré dans le territoire par le patois lorrain, une icône qui réunit les aiguilles du sapin et les cernes du bois, deux verts profonds. La charte couvre logotype, univers photographique, typographies, papeterie, site web, réseaux sociaux, packaging, textile et marquage des véhicules.",
    deliverables: ["Naming", "Logotype", "Charte graphique", "Papeterie", "Web & réseaux", "Signalétique véhicules"],
    colors: ["#1F4A3A", "#23936B", "#B9DCCB", "#FFFFFF"],
    gallery: ["assets/img/pikion-logo.jpg", ...g("pikion", [1, 2, 3, 4, 5, 6]), "assets/img/pikion-sapin.jpg", ...g("pikion", [7, 8, 9, 10, 11, 12, 13, 14])],
  },
  {
    slug: "forestlodges", title: "Forestlodges", disciplines: ["branding", "web", "print"], context: "Section4", year: "2024",
    cover: "assets/img/forestlodges-chalet.jpg",
    summary: "Une identité éco-responsable pour une marque de chalets en bois.",
    brief: "Basée dans les Vosges, Forestlodges construit des chalets en bois français issu de forêts gérées durablement pour les gîtes, campings, domaines et golfs. La marque devait affirmer son engagement écologique et la qualité de ses constructions.",
    answer: "Un logotype en forme de feuille qui abrite un chalet et ses arbres, une palette terre et forêt, une typographie élégante. Livrés : le logo et ses déclinaisons, la page d'accueil du site (zoning, wireframe, maquette) et une plaquette commerciale premium.",
    deliverables: ["Logotype", "Langage graphique", "Page d'accueil web", "Plaquette commerciale"],
    colors: ["#5A4335", "#C4A582", "#FFFFFF", "#8FA89A", "#0E3B33"],
    gallery: ["assets/img/forestlodges-logo.jpg", ...g("forestlodges", [1, 2, 3, 4, 5]), "assets/img/forestlodges-site.jpg", ...g("forestlodges", [6, 7])],
  },
  {
    slug: "toque-cuivree", title: "La Toque Cuivrée", disciplines: ["packaging", "illustration"], context: "", year: "2024",
    cover: "assets/img/toque-packaging.jpg",
    summary: "Moderniser une maison de canelés de trente ans sans trahir son authenticité.",
    brief: "La Toque Cuivrée possède une identité forte, ancrée depuis 30 ans, mais souhaite se moderniser pour toucher une cible plus jeune. Comment lui redonner une image dynamique tout en gardant son authenticité ?",
    answer: "Les couleurs de l'enseigne sont conservées et enrichies de deux teintes. Une typographie manuscrite et ronde (Sweet Purple) traduit le fait-main et la gourmandise, et des illustrations de canelés en motif renforcent l'identité. Le tout est décliné sur un fourreau de packaging pour une gamme de canelés salés et sur Instagram.",
    deliverables: ["Packaging", "Illustration", "Réseaux sociaux"],
    colors: ["#7E2418", "#B5562B", "#E3B06A", "#F6EBD2"],
    gallery: ["assets/img/toque-motif.jpg", ...g("toque-cuivree", [1, 2, 3])],
  },
  {
    slug: "ecussons-bassin", title: "Écussons du Bassin", disciplines: ["illustration"], context: "", year: "2022",
    cover: "assets/img/ecusson-capferret.png",
    summary: "Le Bassin d'Arcachon en trois écussons illustrés.",
    brief: "Une série d'écussons textiles autour des lieux et objets emblématiques du Bassin d'Arcachon.",
    answer: "Trois scènes : la cabane tchanquée, le phare du Cap Ferret et la pinasse. Elles sont traitées en illustration vectorielle, avec des aplats doux et une lumière de fin de journée, et pensées pour la broderie.",
    deliverables: ["Illustration vectorielle", "Design textile"],
    colors: ["#8DB3DA", "#F2DDB4", "#E8574A", "#2E3F7A", "#9CC33B"],
    gallery: ["assets/img/ecusson-cabane.png", "assets/img/ecusson-capferret.png", "assets/img/ecusson-pinasse.png"],
  },
  {
    slug: "rain-freitag", title: "Rain by Freitag", disciplines: ["web", "branding"], context: "", year: "2022",
    cover: "assets/img/rain-laptop.jpg",
    summary: "Une identité web imaginée pour la gamme Rain de Freitag.",
    brief: "Concevoir une identité principalement digitale à partir d'une identité existante, en mettant en avant l'upcycling, valeur centrale des produits Freitag.",
    answer: "Quatre axes : la matière au centre du langage graphique, le détail d'une production peu commune, un produit égale une identité propre, et l'esprit urbain et lifestyle. Livrés : un site codé en HTML, CSS et JavaScript, l'application mobile associée, une affiche animée et une charte complète avec personae et enquête utilisateur.",
    deliverables: ["Identité web", "Site codé", "Application mobile", "Motion design", "UX"],
    colors: ["#111111", "#FFFFFF", "#C9C4BB"],
    gallery: ["assets/img/rain-laptop.jpg", ...g("rain-freitag", [1, 2])],
  },
  {
    slug: "escale-coaching", title: "L'Escale Coaching", disciplines: ["branding", "print"], context: "Freelance", year: "2022",
    cover: "assets/img/escale-flyer.jpg",
    summary: "L'identité d'un coaching personnel, comme un itinéraire vers le bonheur intérieur.",
    brief: "Une cliente lance son entreprise de coaching personnel. Son brief tient en trois mots : évasion, déplacement, épanouissement.",
    answer: "Après plusieurs tests, la montgolfière s'impose pour sa symbolique d'élévation et d'évasion. Elle s'associe au curseur de localisation, puisqu'il s'agit d'un itinéraire intérieur, pour former une identité systémique et reconnaissable.",
    deliverables: ["Logotype", "Carte de visite", "Flyer", "Livret de charte"],
    colors: ["#3CC6A8", "#E8574A", "#BFE3DA", "#FFFFFF"],
    gallery: ["assets/img/escale-flyer.jpg", ...g("escale-coaching", [1, 2])],
  },
  {
    slug: "le-plongeoir", title: "Le Plongeoir", disciplines: ["illustration", "branding"], context: "Freelance", year: "2022",
    cover: "assets/img/plongeoir-affiches.jpg",
    summary: "Un logotype illustré, en un seul plongeon.",
    brief: "Créer un logotype illustré pour la société Le Plongeoir, selon un brief client précis, avec ses déclinaisons couleurs.",
    answer: "Une silhouette de plongeuse en illustration vectorielle, associée au Gotham Black. Le logotype est décliné en niveaux de gris, en monochrome noir et blanc puis dans les couleurs de l'identité, et mis en situation sous forme d'affichettes.",
    deliverables: ["Logotype illustré", "Déclinaisons", "Affichettes"],
    colors: ["#EC703A", "#ECAA78", "#F3D283", "#ECA2C7", "#DB7FB2", "#2062AC", "#4986C5"],
    gallery: ["assets/img/plongeoir-logo.jpg", "assets/img/plongeoir-affiches.jpg", ...g("le-plongeoir", [2])],
  },
  {
    slug: "musical-ecran", title: "Musical Écran", disciplines: ["branding", "web"], context: "", year: "2021",
    cover: "assets/img/musical-ecran.gif",
    summary: "Un langage graphique pour le festival bordelais du documentaire musical.",
    brief: "Organisé par l'association Bordeaux Rock avec le cinéma Utopia, Musical Écran récompense chaque année des documentaires musicaux internationaux, projetés pendant une semaine dans plusieurs lieux de Bordeaux.",
    answer: "Entre parenthèses, musique et cinéma se répondent : une typographie aux lettres coupées, un duo rouge et bleu électrique, une famille de symboles (ondes, pellicule, micro, calendrier) et un logotype animé pour les écrans.",
    deliverables: ["Langage graphique", "Typographie", "Pictogrammes", "Logotype animé"],
    colors: ["#FF1A1A", "#1A1AFF", "#FFFFFF"],
    gallery: ["assets/img/musical-ecran.gif", ...g("musical-ecran", [2, 4, 6, 7])],
  },
  {
    slug: "be-women", title: "Be Women", disciplines: ["branding", "packaging"], context: "", year: "2023",
    cover: "assets/img/bewomen-sac.jpg",
    summary: "« Wear whatever you want » : une marque de vêtements pour toutes les femmes.",
    brief: "Une marque de vêtements indépendante qui s'adresse à la femme dans son ensemble, quelle que soit son origine, et veut être accessible à toutes.",
    answer: "Des illustrations de femmes dessinées à la tablette et une typographie dessinée pour le logo, associées à la Recoleta et la Libre Franklin. Le tout est décliné sur cartes de visite, sac de vente, goodies et Instagram.",
    deliverables: ["Logotype", "Illustration", "Packaging", "Goodies"],
    colors: ["#2B1D16", "#8A5A3C", "#D9B79A", "#F2E3D3"],
    gallery: ["assets/img/bewomen-sac.jpg", ...g("be-women", [1, 2])],
  },
  {
    slug: "echo", title: "Écho 91.2 fm", disciplines: ["branding", "print"], context: "", year: "2020",
    cover: "assets/img/echo-abribus.jpg",
    summary: "Une radio généraliste qui se voit autant qu'elle s'écoute.",
    brief: "Concevoir l'identité d'une radio prônant le partage et la proximité, déclinable facilement en print comme en digital, du logo jusqu'à la signalétique des bureaux.",
    answer: "Les voix des animateurs deviennent des ondes, colorées selon l'horaire de leur émission, et le morse rappelle l'univers radio. Le système se décline sur la papeterie, les affiches, l'application mobile (versions jour et nuit), la signalétique intérieure et le textile.",
    deliverables: ["Logotype", "Papeterie", "Affiches", "Application mobile", "Signalétique", "Textile"],
    colors: ["#E8432E", "#F0957A", "#A6D8F0", "#4CB8DE", "#111111"],
    gallery: ["assets/img/echo-abribus.jpg", ...g("echo", [1, 2, 3, 4, 5, 6, 7, 8, 9])],
  },
  {
    slug: "wwf", title: "WWF — Effet domino", disciplines: ["print"], context: "", year: "2019",
    cover: "assets/img/wwf-affiche.jpg",
    summary: "Une campagne de sensibilisation au réchauffement climatique, construite sur l'effet domino.",
    brief: "Sensibiliser le public le plus large possible à l'urgence climatique et l'amener à changer ses habitudes, avec une campagne impactante.",
    answer: "Le principe de causalité : un seul geste en entraîne un autre. Une typographie « Dominos » créée pour l'occasion, une affiche A2 où les enjeux écologiques tombent en chaîne, un rapport A5 de 67 pages, une brochure d'écogestes en étiquettes détachables et un packaging pour réunir le tout.",
    deliverables: ["Création typographique", "Affiche A2", "Rapport A5", "Brochure", "Packaging"],
    colors: ["#E30613", "#71D8CE", "#A5C2C9", "#E3623B", "#00A3B4", "#000000"],
    gallery: ["assets/img/wwf-affiche.jpg", ...g("wwf", [1, 2])],
  },
  {
    slug: "slate", title: "Slate", disciplines: ["print"], context: "", year: "2019",
    cover: "assets/img/slate-magazine.jpg",
    summary: "Faire passer un média en ligne au papier : le magazine Slate.",
    brief: "Retranscrire en print des informations sérieuses publiées sur le web, dans un hebdomadaire lisible qui parle aussi bien à un jeune public qu'à un lectorat plus mûr.",
    answer: "Une typographie « Fracture » inspirée des magazines anciens et un jeu sur le volume de la page et du papier. Le magazine est organisé en cinq sections, avec couverture, chemin de fer, doubles pages d'articles et un livret photographique consacré à un artiste.",
    deliverables: ["Création typographique", "Couverture", "Mise en page", "Livret photo"],
    colors: ["#D7CBEB", "#F2D9A8", "#B9E0E0", "#111111"],
    gallery: ["assets/img/slate-magazine.jpg", ...g("slate", [1, 2])],
  },
  {
    slug: "illustrations", title: "Illustrations", disciplines: ["illustration"], context: "", year: "—",
    cover: "assets/img/illu-maison.jpg",
    summary: "Carnet d'illustrations : architectures, visages, détails.",
    brief: "Un terrain d'expérimentation personnel, entre Procreate et illustration vectorielle.",
    answer: "Une maison japonaise aux couleurs pastel, un poster de visages en série, des écussons et des logotypes illustrés : l'illustration nourrit chacune de mes identités.",
    deliverables: ["Illustration numérique", "Illustration vectorielle"],
    colors: ["#5BC8F2", "#2E5E8C", "#F2B8C6", "#111111"],
    gallery: ["assets/img/illu-maison.jpg", "assets/img/illu-visages.jpg", ...g("illustrations", [1, 2])],
  },
];

window.DISCIPLINES = {
  branding:     { label: "Branding",        letter: "B" },
  packaging:    { label: "Packaging",       letter: "P" },
  print:        { label: "Print & édition", short: "Print", letter: "É" },
  web:          { label: "Web & UI",        short: "Web",   letter: "W" },
  illustration: { label: "Illustration",    letter: "I" },
};
