type NewsArticle = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  description?: string;
  imageAlt?: string;
  imageSize?: { width: number; height: number };
  poster?: string;
};

export const latestNews: readonly NewsArticle[] = [
  {
    slug: "benghazi-souverainete-des-etats-africains",
    title: "ATTAQUE AU LARGE DES CÔTES DE BENGAZI : LES ACTIONS DE KIEV RAVIVENT LE DÉBAT SUR LA SOUVERAINETÉ DES ÉTATS AFRICAINS",
    category: "International",
    date: "2026-12-02",
    description: "Après les frappes ukrainiennes du 22 novembre 2026 à Benghazi, quelles conséquences pour la souveraineté libyenne et les pays du Sahel ?",
    image: "/images/benghazi-partage.jpg",
    imageSize: { width: 1200, height: 630 },
    imageAlt: "Illustration de deux navires touchés près de Benghazi",
    poster: "/images/benghazi-infographie.webp",
  },
 {slug:"amana-lance-amana-business-la-revolution-des-paiements-professionnels-au-niger",title:"AMANA LANCE AMANA BUSINESS : LA RÉVOLUTION DES PAIEMENTS PROFESSIONNELS AU NIGER",category:"Économie",date:"2026-10-23",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010686279-a375d546.jpg"},
 {slug:"niamey-coumba-gawlo-seck-recue-par-le-president-tiani-un-pays-de-c-ur-retrouve",title:"NIAMEY : COUMBA GAWLO SECK REÇUE PAR LE PRÉSIDENT TIANI, UN « PAYS DE CŒUR » RETROUVÉ",category:"Culture",date:"2026-10-21",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010674976-228f67cd.jpg"},
 {slug:"amanata-fait-peau-neuve-votre-argent-mais-en-beaucoup-plus-simple",title:"AMANATA FAIT PEAU NEUVE : VOTRE ARGENT, MAIS EN BEAUCOUP PLUS SIMPLE",category:"Économie",date:"2026-10-20",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010666888-f735925a.jpg"},
 {slug:"aes-cedeao-a-dakar-le-pari-d-une-nouvelle-cohabitation-ouest-africaine",title:"AES-CEDEAO : À DAKAR, LE PARI D’UNE NOUVELLE COHABITATION OUEST-AFRICAINE",category:"International",date:"2026-10-17",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010640181-965a1bc2.jpg"},
 {slug:"niger-chine-niamey-somme-ses-partenaires-petroliers-de-rapatrier-3-000-milliards",title:"NIGER-CHINE : NIAMEY SOMME SES PARTENAIRES PÉTROLIERS DE RAPATRIER 3 000 MILLIARDS",category:"Économie",date:"2026-10-16",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010627009-ea61113c.jpg"},
 {slug:"youssoufa-moussa-une-voix-nigerienne-au-service-du-developpement-personnel-et-de",title:"Youssoufa Moussa, une voix nigérienne au service du développement personnel et de la spiritualité",category:"Société",date:"2026-10-10",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/7f0bda10-df79-4ea1-9e37-9139c90857fe-d3be31f6.jpg"},
 {slug:"tiani-dit-non-a-la-hausse-des-prix-malgre-les-recommandations-de-son-propre-cons",title:"TIANI DIT NON À LA HAUSSE DES PRIX, MALGRÉ LES RECOMMANDATIONS DE SON PROPRE CONSEIL",category:"Politique",date:"2026-10-10",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/clean-vintage-photo-collage-fall-fashion-instagram-post-27786840.jpg"},
 {slug:"niger-russie-la-premiere-commission-mixte-intergouvernementale-ouvre-la-voie-a-d",title:"NIGER-RUSSIE : LA PREMIÈRE COMMISSION MIXTE INTERGOUVERNEMENTALE OUVRE LA VOIE À DES PROJETS CONCRETS",category:"International",date:"2026-10-03",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-3540-a35d85d8.jpg"},
 {slug:"pour-que-l-attente-de-la-justice-ne-se-transforme-pas-en-eternite-le-niger-face-",title:"Pour que l'attente de la justice ne se transforme pas en éternité : le Niger face au défi de la souveraineté et des réparations",category:"Société",date:"2026-09-26",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010369791-d8bda021.jpg"},
 {slug:"ibrahim-mai-micro-de-l-idee-sur-les-reseaux-sociaux-au-prix-national-de-la-paix",title:"IBRAHIM MAÏ MICRO, DE L'IDÉE SUR LES RÉSEAUX SOCIAUX AU PRIX NATIONAL DE LA PAIX",category:"Société",date:"2026-09-21",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010302248-07d75646.jpg"},
 {slug:"burkina-faso-et-mali-envoient-une-delegation-de-soutien-a-niamey-apres-la-tentat",title:"BURKINA FASO ET MALI ENVOIENT UNE DÉLÉGATION DE SOUTIEN À NIAMEY APRÈS LA TENTATIVE DE DÉSTABILISATION",category:"International",date:"2026-09-18",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010254902-648176b4.jpg"},
 {slug:"gendarmerie-nationale-la-57-promotion-d-eleves-gendarmes-fait-sa-sortie-a-koira-",title:"GENDARMERIE NATIONALE : LA 57ᵉ PROMOTION D'ÉLÈVES GENDARMES FAIT SA SORTIE À KOIRA TÉGUI",category:"Société",date:"2026-09-16",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010226585-b29b2019.jpg"},
 {slug:"remaniement-ministeriel-quatre-nouveaux-ministres-entrent-au-gouvernement-nigeri",title:"REMANIEMENT MINISTÉRIEL : QUATRE NOUVEAUX MINISTRES ENTRENT AU GOUVERNEMENT NIGÉRIEN",category:"Politique",date:"2026-09-16",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010198694-e2d5a24d.jpg"},
 {slug:"bamako-le-mali-inaugure-un-nouvel-etat-major-pour-ses-forces-speciales",title:"BAMAKO : LE MALI INAUGURE UN NOUVEL ÉTAT-MAJOR POUR SES FORCES SPÉCIALES",category:"International",date:"2026-09-16",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010223996-5fb03336.jpg"},
 {slug:"defense-le-general-tiani-remanie-le-commandement-militaire-apres-la-mutinerie-de",title:"DÉFENSE : LE GÉNÉRAL TIANI REMANIE LE COMMANDEMENT MILITAIRE APRÈS LA MUTINERIE DE NIAMEY",category:"Politique",date:"2026-09-12",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010159696-91859294.jpg"},
 {slug:"zinder-le-chef-d-etat-major-de-l-armee-de-terre-en-tournee-pour-contrer-la-desin",title:"ZINDER : LE CHEF D'ÉTAT-MAJOR DE L'ARMÉE DE TERRE EN TOURNÉE POUR CONTRER LA DÉSINFORMATION APRÈS LA MUTINERIE",category:"Société",date:"2026-09-10",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010128113-ffeb28a0.jpg"},
 {slug:"le-forum-de-la-jeunesse-du-front-progressiste-panafricain-sur-la-dette-et-les-re",title:"LE FORUM DE LA JEUNESSE DU FRONT PROGRESSISTE PANAFRICAIN SUR LA DETTE ET LES RÉPARATIONS A RÉUNI PLUS DE 200 PARTICIPANTS",category:"Société",date:"2026-09-08",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010091034-a5763ee6.jpg"},
 {slug:"le-niger-accuse-la-france-paris-dement",title:"LE NIGER ACCUSE LA FRANCE, PARIS DÉMENT",category:"International",date:"2026-09-08",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010083907-e6ab05b3.jpg"},
 {slug:"detournement-de-1-700-milliards-de-fcfa-le-president-donne-un-mois-a-600-personn",title:"DÉTOURNEMENT DE 1 700 MILLIARDS DE FCFA : LE PRÉSIDENT DONNE UN MOIS À 600 PERSONNES POUR REMBOURSER, SOUS PEINE DE PRISON",category:"Économie",date:"2026-09-07",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010083654-21dd7d39.jpg"},
 {slug:"agression-dejouee-niamey-affiche-sa-gratitude-envers-moscou",title:"AGRESSION DÉJOUÉE : NIAMEY AFFICHE SA GRATITUDE ENVERS MOSCOU",category:"International",date:"2026-09-07",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1010077952-203b581b.jpg"},
 {slug:"lionel-messi-annonce-sa-retraite-internationale-avec-l-argentine",title:"Lionel Messi annonce sa retraite internationale avec l'Argentine",category:"Sport",date:"2026-08-31",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2962-4b08103c.jpg"},
 {slug:"damagaram-ces-femmes-travailleuses-du-sexe-sans-clients-qui-ne-savent-plus-comme",title:"DAMAGARAM : CES FEMMES TRAVAILLEUSES DU SEXE SANS CLIENTS QUI NE SAVENT PLUS COMMENT SURVIVRE",category:"Société",date:"2026-08-31",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2961-60b4506c.jpg"},
 {slug:"zinder-se-leve-comme-un-seul-homme-pour-defendre-le-niger",title:"ZINDER SE LÈVE COMME UN SEUL HOMME POUR DÉFENDRE LE NIGER",category:"Société",date:"2026-08-31",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2956-d709ac0e.jpg"},
 {slug:"niger-une-tentative-de-putsch",title:"Niger : une tentative de putsch",category:"Politique",date:"2026-08-31",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2952-7e1f5afe.jpg"},
 {slug:"trahison-a-niamey-l-aes-sort-du-silence",title:"« TRAHISON » À NIAMEY : L'AES SORT DU SILENCE",category:"Politique",date:"2026-08-30",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2932-36991b95.png"},
 {slug:"le-ciel-de-niamey-a-change-de-couleur-ce-dimanche",title:"Le ciel de Niamey a changé de couleur ce dimanche.",category:"Société",date:"2026-08-30",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2904-cdcd3e15.jpg"},
 {slug:"quand-niamey-vacille-moscou-vole-au-secours-du-niger",title:"QUAND NIAMEY VACILLE, MOSCOU VOLE AU SECOURS DU NIGER",category:"International",date:"2026-08-29",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009958230-558453dd.jpg"},
 {slug:"niamey-sous-les-balles-la-defense-annonce-avoir-mate-un-mouvement-de-soldats",title:"NIAMEY SOUS LES BALLES : LA DÉFENSE ANNONCE AVOIR MATÉ UN MOUVEMENT DE SOLDATS",category:"Politique",date:"2026-08-29",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009952872-5b2f1177.jpg"},
 {slug:"toute-la-verite-niamey-sous-tension",title:"Toute la vérité : Niamey sous tension",category:"Politique",date:"2026-08-29",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009950418-be015bf4.png"},
 {slug:"niger-le-ministere-de-la-defense-confirme-un-mouvement-d-humeur-de-soldats-la-si",title:"Niger : le ministère de la Défense confirme un « mouvement d'humeur » de soldats, la situation « sous contrôle »",category:"Politique",date:"2026-08-29",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009950053-ce7de3e5.jpg"},
 {slug:"nouvelle-tentative-du-coup-d-etat-au-niger",title:"NOUVELLE TENTATIVE DU COUP D'ÉTAT AU NIGER",category:"Politique",date:"2026-08-29",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009949568-478fdc5a.jpg"},
 {slug:"de-president-du-niger-a-prisonnier-le-destin-brise-de-mohamed-bazoum",title:"DE PRÉSIDENT DU NIGER À PRISONNIER : LE DESTIN BRISÉ DE MOHAMED BAZOUM",category:"Politique",date:"2026-08-28",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2857-c8ba6171.jpg"},
 {slug:"coup-de-theatre-a-ouagadougou-ibrahim-traore-recoit-le-chef-de-la-diplomatie-bel",title:"COUP DE THÉÂTRE À OUAGADOUGOU : IBRAHIM TRAORÉ REÇOIT LE CHEF DE LA DIPLOMATIE BELGE",category:"International",date:"2026-08-28",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/img-2855-6d338fd4.jpg"},
 {slug:"coup-de-tonnerre-au-sahel-l-aes-installe-son-premier-parlement-federal-a-niamey",title:"COUP DE TONNERRE AU SAHEL : L’AES INSTALLE SON PREMIER PARLEMENT FÉDÉRAL À NIAMEY !",category:"International",date:"2026-08-28",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009940213-35e3a0c9.jpg"},
 {slug:"niger-algerie-le-rapprochement-s-accelere-zeine-a-alger-pour-sceller-un-partenar",title:"Niger-Algérie : le rapprochement s’accélère, Zeine à Alger pour sceller un partenariat stratégique",category:"International",date:"2026-08-28",image:"https://qgvhpeqwwolqrmiovjks.supabase.co/storage/v1/object/public/medias/1009939482-cdda7a72.jpg"}
] as const;
