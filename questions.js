/**
 * Base de données des questions - Quiz Droit Notarial
 * Structure extensible par catégorie et chapitre
 */

const quizData = {
    categories: [
        {
            id: "regime-mat",
            name: "Régimes Matrimoniaux",
            icon: "💍",
            description: "Cours de régimes matrimoniaux - M1 Droit Notarial",
            color: "#6366f1",
            subjects: [
                {
                    id: "regime-primaire",
                    name: "Régime Primaire Impératif",
                    icon: "📋",
                    description: "Articles 212 à 226 du Code civil",
                    questions: [
                        {
                            question: "Quel article du Code civil définit les devoirs et droits respectifs des époux ?",
                            options: [
                                "Article 212",
                                "Article 215",
                                "Article 220",
                                "Article 226"
                            ],
                            correct: 0,
                            explanation: "L'article 212 du Code civil dispose que 'les époux se doivent mutuellement respect, fidélité, secours, assistance'. C'est le fondement du régime primaire impératif."
                        },
                        {
                            question: "Le régime primaire impératif s'applique :",
                            options: [
                                "Uniquement aux époux mariés sous le régime légal",
                                "Uniquement aux époux mariés sous un régime conventionnel",
                                "À tous les époux, quel que soit leur régime matrimonial",
                                "Uniquement aux époux ayant établi un contrat de mariage"
                            ],
                            correct: 2,
                            explanation: "Le régime primaire impératif (articles 212-226 C. civ.) s'applique à TOUS les époux, qu'ils soient mariés sous le régime légal ou sous un régime conventionnel. Il constitue un socle de règles incontournables."
                        },
                        {
                            question: "Selon l'article 215 du Code civil, le logement de la famille ne peut être aliéné sans :",
                            options: [
                                "L'autorisation du juge",
                                "Le consentement des deux époux",
                                "L'accord des enfants majeurs",
                                "Un acte notarié"
                            ],
                            correct: 1,
                            explanation: "L'article 215 alinéa 3 protège le logement familial : les droits sur celui-ci ne peuvent être aliénés ou grevés sans le consentement des deux époux, même si un seul est propriétaire."
                        },
                        {
                            question: "L'article 220 du Code civil concerne :",
                            options: [
                                "La contribution aux charges du mariage",
                                "La solidarité des dettes ménagères",
                                "La protection du logement familial",
                                "Le devoir de fidélité"
                            ],
                            correct: 1,
                            explanation: "L'article 220 établit la solidarité des époux pour les dettes ménagères : chacun a pouvoir pour passer seul les contrats qui ont pour objet l'entretien du ménage ou l'éducation des enfants."
                        },
                        {
                            question: "La présomption de pouvoir de l'article 222 permet à chaque époux de :",
                            options: [
                                "Vendre les biens communs",
                                "Disposer seul de ses biens propres mobiliers",
                                "Contracter des emprunts au nom du couple",
                                "Modifier le régime matrimonial"
                            ],
                            correct: 1,
                            explanation: "L'article 222 pose une présomption de pouvoir : chaque époux peut librement percevoir ses gains et salaires et en disposer après s'être acquitté des charges du mariage."
                        },
                        {
                            question: "Quelle est la sanction en cas de violation de l'article 215 (logement familial) ?",
                            options: [
                                "Nullité absolue de l'acte",
                                "Nullité relative invocable par l'époux non consentant",
                                "Inopposabilité de l'acte",
                                "Responsabilité civile uniquement"
                            ],
                            correct: 1,
                            explanation: "L'acte passé sans le consentement requis peut être annulé à la demande de l'époux qui n'a pas consenti. C'est une nullité relative (protectrice d'un intérêt privé) avec un délai d'un an."
                        },
                        {
                            question: "L'autonomie bancaire des époux est consacrée par :",
                            options: [
                                "L'article 212",
                                "L'article 215",
                                "L'article 221",
                                "L'article 226"
                            ],
                            correct: 2,
                            explanation: "L'article 221 consacre l'autonomie bancaire : chaque époux peut librement ouvrir un compte bancaire, sans l'accord de l'autre, et disposer des fonds qui y sont déposés."
                        },
                        {
                            question: "Les charges du mariage comprennent :",
                            options: [
                                "Uniquement les dépenses alimentaires",
                                "L'entretien du ménage, l'éducation des enfants et les dépenses de la vie courante",
                                "Uniquement le loyer et les factures",
                                "Les dettes professionnelles des époux"
                            ],
                            correct: 1,
                            explanation: "Les charges du mariage (art. 214) couvrent toutes les dépenses nécessaires à la vie du ménage : logement, nourriture, vêtements, éducation des enfants, soins médicaux, loisirs raisonnables."
                        },
                        {
                            question: "L'article 217 permet au juge d'autoriser un époux à passer seul un acte :",
                            options: [
                                "En cas de désaccord entre les époux",
                                "Si l'autre époux est hors d'état de manifester sa volonté",
                                "Pour toute opération immobilière",
                                "En cas de divorce"
                            ],
                            correct: 1,
                            explanation: "L'article 217 permet l'autorisation judiciaire si un époux est hors d'état de manifester sa volonté (absence, maladie), permettant à l'autre d'agir seul pour des actes qui normalement requièrent le consentement des deux."
                        },
                        {
                            question: "Le caractère impératif du régime primaire signifie que :",
                            options: [
                                "Les époux peuvent y déroger par contrat de mariage",
                                "Les règles s'appliquent d'office sans possibilité de dérogation",
                                "Le juge peut l'écarter si les époux le demandent",
                                "Il ne s'applique qu'en l'absence de contrat de mariage"
                            ],
                            correct: 1,
                            explanation: "Le caractère impératif (article 226) signifie que les dispositions du régime primaire s'appliquent de plein droit à tous les époux. Aucune convention ne peut y déroger."
                        }
                    ]
                },
                {
                    id: "regime-legal",
                    name: "Régime Légal - Communauté Réduite aux Acquêts",
                    icon: "⚖️",
                    description: "Articles 1400 à 1491 du Code civil",
                    questions: [
                        {
                            question: "Quel est le régime matrimonial légal en France depuis 1966 ?",
                            options: [
                                "La communauté universelle",
                                "La séparation de biens",
                                "La communauté réduite aux acquêts",
                                "La participation aux acquêts"
                            ],
                            correct: 2,
                            explanation: "Depuis la loi du 13 juillet 1965 (entrée en vigueur le 1er février 1966), le régime légal est la communauté réduite aux acquêts (articles 1400 et suivants du Code civil)."
                        },
                        {
                            question: "Dans le régime légal, les biens propres par nature comprennent :",
                            options: [
                                "Les salaires et revenus du travail",
                                "Les vêtements et linges personnels, actions en réparation d'un dommage corporel",
                                "Les économies placées sur un compte joint",
                                "Les biens acquis ensemble pendant le mariage"
                            ],
                            correct: 1,
                            explanation: "L'article 1404 énumère les propres par nature : vêtements, linges à usage personnel, actions en réparation d'un dommage corporel ou moral, instruments de travail nécessaires à la profession."
                        },
                        {
                            question: "Un bien reçu par donation pendant le mariage est :",
                            options: [
                                "Toujours commun",
                                "Propre au donataire sauf clause contraire",
                                "Commun si le donateur ne précise rien",
                                "Propre uniquement si c'est un immeuble"
                            ],
                            correct: 1,
                            explanation: "Article 1405 : les biens acquis par succession, donation ou legs sont propres au bénéficiaire. C'est la règle des propres par origine."
                        },
                        {
                            question: "La théorie des récompenses vise à :",
                            options: [
                                "Récompenser l'époux le plus travailleur",
                                "Rétablir l'équilibre entre les masses de biens lors de la dissolution",
                                "Distribuer les biens aux enfants",
                                "Permettre au juge de modifier le régime"
                            ],
                            correct: 1,
                            explanation: "Les récompenses (art. 1468 et s.) visent à corriger les transferts de valeur entre patrimoines propres et communauté survenus pendant le mariage, pour rétablir l'équilibre lors de la liquidation."
                        },
                        {
                            question: "L'acquêt est :",
                            options: [
                                "Un bien propre à chaque époux",
                                "Un bien acquis à titre onéreux pendant le mariage qui tombe en communauté",
                                "Un bien hérité pendant le mariage",
                                "Un bien apporté au mariage"
                            ],
                            correct: 1,
                            explanation: "L'acquêt est un bien acquis à titre onéreux pendant le mariage par l'un ou l'autre des époux. Il tombe en communauté selon l'article 1401."
                        },
                        {
                            question: "La présomption d'acquêts (article 1402) signifie que :",
                            options: [
                                "Tous les biens des époux sont propres",
                                "Tout bien est présumé commun sauf preuve contraire",
                                "Les acquêts sont présumés appartenir au mari",
                                "Les biens immobiliers sont toujours communs"
                            ],
                            correct: 1,
                            explanation: "L'article 1402 pose une présomption de communauté : tout bien meuble ou immeuble est réputé acquêt de communauté si l'on ne prouve qu'il est propre à l'un des époux."
                        },
                        {
                            question: "Le remploi permet de :",
                            options: [
                                "Vendre un bien commun sans accord",
                                "Conserver le caractère propre d'un bien malgré sa transformation",
                                "Transformer un bien propre en bien commun",
                                "Éviter le paiement des récompenses"
                            ],
                            correct: 1,
                            explanation: "Le remploi (articles 1434-1435) permet qu'un bien acquis avec des fonds propres conserve la qualité de propre, par déclaration d'emploi ou de remploi dans l'acte d'acquisition."
                        },
                        {
                            question: "La gestion concurrente des biens communs signifie :",
                            options: [
                                "Que seul le mari peut gérer les biens communs",
                                "Que chaque époux peut administrer seul les biens communs",
                                "Que les époux doivent toujours agir ensemble",
                                "Que la gestion est confiée à un tiers"
                            ],
                            correct: 1,
                            explanation: "La gestion concurrente (art. 1421) permet à chaque époux d'administrer seul les biens communs et d'en disposer, sauf exceptions (actes graves nécessitant cogestion)."
                        },
                        {
                            question: "La cogestion est requise pour :",
                            options: [
                                "L'achat de biens meubles courants",
                                "La vente d'un immeuble commun, la donation de biens communs",
                                "L'ouverture d'un compte bancaire",
                                "Le paiement des charges ménagères"
                            ],
                            correct: 1,
                            explanation: "L'article 1422 impose la cogestion (accord des deux époux) pour les actes de disposition à titre gratuit et les actes de disposition sur immeubles, fonds de commerce, parts sociales."
                        },
                        {
                            question: "Lors de la dissolution de la communauté, chaque époux reprend :",
                            options: [
                                "La moitié de tous les biens",
                                "Ses propres et la moitié de la communauté après liquidation",
                                "Uniquement ses biens propres",
                                "Les biens qu'il a personnellement acquis"
                            ],
                            correct: 1,
                            explanation: "À la dissolution, chaque époux reprend ses biens propres. Puis la communauté est liquidée : paiement des dettes communes, calcul des récompenses, et partage par moitié de l'actif net."
                        }
                    ]
                },
                {
                    id: "regimes-conventionnels",
                    name: "Régimes Conventionnels",
                    icon: "📜",
                    description: "Séparation de biens, communauté universelle, participation aux acquêts",
                    questions: [
                        {
                            question: "Le régime de séparation de biens se caractérise par :",
                            options: [
                                "L'existence d'une masse commune",
                                "L'absence de masse commune, chaque époux conservant la propriété de ses biens",
                                "Le partage immédiat des revenus",
                                "L'impossibilité de posséder des biens en indivision"
                            ],
                            correct: 1,
                            explanation: "En séparation de biens (art. 1536), il n'existe pas de masse commune. Chaque époux conserve la propriété, l'administration et la jouissance de ses biens personnels."
                        },
                        {
                            question: "La communauté universelle comprend :",
                            options: [
                                "Uniquement les acquêts",
                                "Tous les biens meubles et immeubles, présents et à venir",
                                "Uniquement les biens immobiliers",
                                "Les biens acquis après 10 ans de mariage"
                            ],
                            correct: 1,
                            explanation: "L'article 1526 définit la communauté universelle : tous les biens meubles et immeubles, présents et à venir, tombent en communauté, sauf exceptions légales (propres par nature)."
                        },
                        {
                            question: "La clause d'attribution intégrale au survivant dans une communauté universelle permet :",
                            options: [
                                "D'exclure les enfants de la succession",
                                "Au survivant de recevoir la totalité de la communauté sans partage avec les héritiers",
                                "De réduire les droits de succession",
                                "D'éviter la liquidation de la communauté"
                            ],
                            correct: 1,
                            explanation: "Cette clause permet au conjoint survivant de recevoir l'intégralité de la communauté. Les enfants n'ont alors que leurs droits sur le patrimoine du prémourant hors communauté (quasi inexistant)."
                        },
                        {
                            question: "Le régime de participation aux acquêts fonctionne :",
                            options: [
                                "Comme une communauté durant le mariage",
                                "Comme une séparation pendant le mariage, avec partage des acquêts à la dissolution",
                                "Avec mise en commun immédiate des revenus",
                                "Sans aucun partage à la dissolution"
                            ],
                            correct: 1,
                            explanation: "La participation aux acquêts (art. 1569) combine les avantages des deux systèmes : indépendance pendant le mariage (séparation) et partage de l'enrichissement à la dissolution (communauté)."
                        },
                        {
                            question: "La créance de participation est calculée :",
                            options: [
                                "Sur les revenus annuels",
                                "Sur la différence entre patrimoine final et patrimoine originaire de chaque époux",
                                "Uniquement sur les biens immobiliers",
                                "Par le juge de façon discrétionnaire"
                            ],
                            correct: 1,
                            explanation: "La créance de participation = (Acquêts de l'époux le plus enrichi - Acquêts de l'autre) / 2. Chaque patrimoine final est comparé au patrimoine originaire pour calculer les acquêts."
                        },
                        {
                            question: "Un contrat de mariage doit être établi :",
                            options: [
                                "Devant le maire",
                                "Par acte notarié, avant la célébration du mariage",
                                "Par acte sous seing privé",
                                "Devant le juge aux affaires familiales"
                            ],
                            correct: 1,
                            explanation: "Article 1394 : le contrat de mariage est un acte authentique reçu par notaire, qui doit être établi avant la célébration du mariage pour être opposable aux tiers."
                        },
                        {
                            question: "Le changement de régime matrimonial est possible :",
                            options: [
                                "À tout moment sans condition",
                                "Après 2 ans de mariage, par acte notarié et homologation judiciaire si nécessaire",
                                "Uniquement par jugement de divorce",
                                "Après 10 ans de mariage"
                            ],
                            correct: 1,
                            explanation: "Depuis 2019, le changement de régime est possible après 2 ans de mariage par acte notarié. L'homologation judiciaire n'est requise qu'en présence d'enfants mineurs ou d'opposition de tiers."
                        },
                        {
                            question: "Dans une séparation de biens, les biens indivis sont partagés :",
                            options: [
                                "Obligatoirement par moitié",
                                "Selon les quotes-parts de chaque époux définies à l'acquisition",
                                "Toujours au profit du mari",
                                "Par tirage au sort"
                            ],
                            correct: 1,
                            explanation: "Les biens indivis (acquis ensemble) sont partagés selon les quotes-parts indiquées dans l'acte d'acquisition. À défaut, la présomption est l'indivision par moitié."
                        },
                        {
                            question: "La société d'acquêts est :",
                            options: [
                                "Un régime à part entière",
                                "Une clause ajoutant une masse commune limitée au régime de séparation",
                                "Une société commerciale entre époux",
                                "Un régime interdit en France"
                            ],
                            correct: 1,
                            explanation: "La société d'acquêts est une clause conventionnelle qui ajoute une petite communauté à un régime de séparation de biens, permettant de mettre certains biens en commun."
                        },
                        {
                            question: "L'avantage matrimonial est :",
                            options: [
                                "Une réduction d'impôt",
                                "Un profit retiré par un époux des clauses du régime matrimonial",
                                "Un cadeau fait par les beaux-parents",
                                "Une pension alimentaire"
                            ],
                            correct: 1,
                            explanation: "L'avantage matrimonial est le bénéfice qu'un époux retire des clauses de son contrat de mariage ou régime matrimonial (ex : clause d'attribution intégrale)."
                        }
                    ]
                },
                {
                    id: "liquidation",
                    name: "Liquidation et Partage",
                    icon: "📊",
                    description: "Opérations de liquidation du régime matrimonial",
                    questions: [
                        {
                            question: "La liquidation du régime matrimonial a lieu en cas de :",
                            options: [
                                "Naissance d'un enfant",
                                "Divorce, décès ou changement de régime matrimonial",
                                "Achat d'un bien immobilier",
                                "Changement de domicile"
                            ],
                            correct: 1,
                            explanation: "La liquidation intervient lors de la dissolution du régime : divorce, séparation de corps, décès, ou changement de régime matrimonial (le régime antérieur est liquidé avant d'appliquer le nouveau)."
                        },
                        {
                            question: "La date de dissolution des effets patrimoniaux du mariage en cas de divorce est :",
                            options: [
                                "La date du mariage",
                                "La date de la demande en divorce",
                                "La date du jugement de divorce devenu définitif",
                                "La date choisie par les époux ou le juge"
                            ],
                            correct: 3,
                            explanation: "En principe, les effets patrimoniaux sont dissous à la date de l'ordonnance de non-conciliation ou à une date antérieure fixée par le juge si cessation de la cohabitation et collaboration."
                        },
                        {
                            question: "Le passif de communauté comprend :",
                            options: [
                                "Uniquement les dettes ménagères",
                                "Les dettes nées pendant le mariage à la charge de la communauté",
                                "Uniquement les emprunts immobiliers",
                                "Les dettes personnelles des époux avant le mariage"
                            ],
                            correct: 1,
                            explanation: "Le passif commun comprend les dettes contractées pendant le mariage dans l'intérêt du ménage, les dettes ménagères (art. 220), et les dettes résultant de la gestion des biens communs."
                        },
                        {
                            question: "Une récompense est due à la communauté quand :",
                            options: [
                                "Un époux fait un cadeau à l'autre",
                                "La communauté a payé une dette propre ou amélioré un bien propre",
                                "Les époux divorcent à l'amiable",
                                "Un époux travaille plus que l'autre"
                            ],
                            correct: 1,
                            explanation: "Article 1433 : la communauté a droit à récompense quand elle a servi à acquitter une dette propre ou à améliorer un bien propre d'un époux."
                        },
                        {
                            question: "Le calcul de la récompense due à la communauté suit la règle :",
                            options: [
                                "Du nominal : le montant exact dépensé",
                                "Du profit subsistant : le plus avantageux entre la dépense et la plus-value",
                                "De la valeur actuelle du bien",
                                "De la moitié de la valeur"
                            ],
                            correct: 1,
                            explanation: "Article 1469 : la récompense ne peut être moindre que la dépense faite, mais si elle a servi à acquérir ou améliorer un bien, elle égale le profit subsistant (plus-value actuelle)."
                        },
                        {
                            question: "Le compte d'administration permet de :",
                            options: [
                                "Ouvrir un compte bancaire commun",
                                "Établir le bilan des récompenses dues entre époux et communauté",
                                "Payer les impôts du couple",
                                "Gérer les biens des enfants"
                            ],
                            correct: 1,
                            explanation: "Le compte d'administration dresse le bilan des flux patrimoniaux entre les trois masses (propres mari, propres femme, communauté) pour établir qui doit récompense à qui."
                        },
                        {
                            question: "Le partage de la communauté s'effectue :",
                            options: [
                                "Obligatoirement par tiers",
                                "Par moitié entre les époux ou leurs héritiers",
                                "Au profit de l'époux le plus âgé",
                                "Selon les revenus de chacun"
                            ],
                            correct: 1,
                            explanation: "Article 1475 : après déduction du passif et règlement des récompenses, l'actif net de communauté est partagé par moitié entre les époux ou leurs héritiers."
                        },
                        {
                            question: "Le bénéfice d'émolument permet à l'époux acceptant :",
                            options: [
                                "De recevoir plus de la moitié",
                                "De n'être tenu des dettes communes qu'à concurrence de son émolument",
                                "D'exclure certains biens du partage",
                                "De refuser le partage"
                            ],
                            correct: 1,
                            explanation: "Le bénéfice d'émolument (art. 1483) limite la responsabilité de l'époux aux dettes de communauté à hauteur de ce qu'il a effectivement reçu au partage (son émolument)."
                        },
                        {
                            question: "La renonciation à la communauté permet à l'époux renonçant :",
                            options: [
                                "De garder tous les biens communs",
                                "D'échapper aux dettes communes mais aussi de perdre tout droit sur l'actif commun",
                                "De reporter le partage",
                                "D'obtenir une pension compensatoire"
                            ],
                            correct: 1,
                            explanation: "L'époux qui renonce perd tout droit sur les biens communs mais n'est plus tenu des dettes de communauté (art. 1492). Cette option peut être intéressante si le passif dépasse l'actif."
                        },
                        {
                            question: "L'attribution préférentielle permet à un époux :",
                            options: [
                                "De recevoir plus que sa part",
                                "De se voir attribuer certains biens (entreprise, logement) moyennant soulte",
                                "D'exclure l'autre du partage",
                                "De différer le partage de 10 ans"
                            ],
                            correct: 1,
                            explanation: "L'attribution préférentielle (art. 831 et s.) permet à un époux de demander l'attribution de certains biens (logement, entreprise), à charge de verser une soulte à l'autre."
                        }
                    ]
                }
            ]
        },
        {
            id: "criminologie",
            name: "Criminologie",
            icon: "🕵️", // Utilisation d'un emoji standard
            description: "Introduction, Histoire et Théories Criminologiques",
            color: "#e11d48", // Rouge/Rose foncé
            subjects: [
                {
                    id: "crimino-intro-histoire",
                    name: "Introduction & Histoire",
                    icon: "📚",
                    description: "Définitions, Antiquité, Moyen-Âge et Précurseurs",
                    questions: [
                        {
                            question: "Quelle est la différence fondamentale entre la criminologie et le droit pénal ?",
                            options: [
                                "Elles ont le même objet et les mêmes méthodes",
                                "La criminologie est une science empirique (ce qui est) alors que le droit pénal est une discipline normative (ce qui doit être)",
                                "Le droit pénal étudie le criminel alors que la criminologie étudie la loi",
                                "La criminologie ne s'intéresse qu'aux statistiques"
                            ],
                            correct: 1,
                            explanation: "La distinction majeure réside dans leur nature : la criminologie est une science empirique qui observe la réalité du phénomène criminel, tandis que le droit pénal est une discipline normative qui pose des règles."
                        },
                        {
                            question: "Selon Émile Durkheim, comment définit-on le crime ?",
                            options: [
                                "Comme une atteinte aux valeurs divines",
                                "Comme tout acte puni",
                                "Comme une anomalie biologique",
                                "Comme une déviance psychologique"
                            ],
                            correct: 1,
                            explanation: "Pour le sociologue Émile Durkheim, la définition est large et objective : 'nous appelons crime tout acte puni'. Cela lie la notion de crime à la réaction sociale (la peine)."
                        },
                        {
                            question: "Qu'est-ce que la 'criminalistique' ?",
                            options: [
                                "L'étude des causes du crime",
                                "L'ensemble des sciences et techniques pour établir les faits et identifier l'auteur (police scientifique)",
                                "La philosophie de la peine",
                                "Une branche de la sociologie pénale"
                            ],
                            correct: 1,
                            explanation: "La criminalistique regroupe les techniques d'investigation (police scientifique, médecine légale) visant à établir la preuve et l'identité de l'auteur, à distinguer de la criminologie qui étudie le phénomène criminel."
                        },
                        {
                            question: "Quel auteur du 19ème siècle a établi des 'cartes topographiques' du crime en France ?",
                            options: [
                                "Cesare Lombroso",
                                "André-Michel Guerry",
                                "Émile Durkheim",
                                "Gabriel Tarde"
                            ],
                            correct: 1,
                            explanation: "André-Michel Guerry, dans son 'Essai sur la statistique morale de la France' (1833), a utilisé des cartes pour analyser la répartition géographique des crimes, notant une régularité étonnante."
                        },
                        {
                            question: "Quelle est la thèse centrale de Cesare Lombroso dans 'L'Homme Criminel' ?",
                            options: [
                                "Le crime est le fruit de la misère sociale",
                                "Le criminel est un 'criminel-né', une réapparition d'un type primitif (atavisme)",
                                "Tout le monde peut devenir criminel selon les circonstances",
                                "Le crime est une construction purement juridique"
                            ],
                            correct: 1,
                            explanation: "Lombroso soutient la théorie du 'criminel-né', expliquant le crime par des causes anthropologiques et biologiques (atavisme), considérant le criminel comme un être resté en arrière dans l'évolution."
                        },
                        {
                            question: "Comment Rafael Garofalo définit-il l'état dangereux (témibilité) ?",
                            options: [
                                "La capacité physique à commettre un crime",
                                "La combinaison de la perversité constante (capacité criminelle) et du degré de sociabilité",
                                "Le risque de récidive légale",
                                "L'absence de remords"
                            ],
                            correct: 1,
                            explanation: "Pour Garofalo, l'état dangereux (ou témibilité) est la crainte qu'inspire le délinquant, résultant de sa capacité criminelle (perversité) et de son inadaptation sociale."
                        },
                        {
                            question: "Qu'est-ce que la 'phrénologie' de Franz Joseph Gall ?",
                            options: [
                                "L'étude des empreintes digitales",
                                "L'étude des liens entre la forme du crâne et le caractère des individus",
                                "L'analyse de l'écriture des criminels",
                                "La mesure des membres du corps"
                            ],
                            correct: 1,
                            explanation: "La phrénologie est la théorie selon laquelle les bosses du crâne reflètent le développement des zones du cerveau et donc le caractère et les facultés de l'individu."
                        },
                        {
                            question: "Adolphe Quetelet a développé le concept de :",
                            options: [
                                "Criminel-né",
                                "Penchant au crime",
                                "Prophylaxie criminelle",
                                "Victimologie"
                            ],
                            correct: 1,
                            explanation: "Quetelet, grâce aux statistiques, a défini le 'penchant au crime' comme la probabilité plus ou moins grande pour un individu, dans des circonstances données, de commettre un crime."
                        },
                        {
                            question: "Laquelle de ces affirmations est une critique majeure faite à la théorie de Lombroso ?",
                            options: [
                                "Elle était trop sociologique",
                                "Elle manquait de rigueur scientifique (échantillon biaisé, pas de groupe de contrôle) et avait des postulats racistes",
                                "Elle était trop clémente envers les criminels",
                                "Elle ne s'intéressait pas assez au physique des criminels"
                            ],
                            correct: 1,
                            explanation: "Lombroso a été critiqué pour sa méthodologie (comparaisons biaisées) et ses postulats racistes (l'homme blanc vs l'homme de couleur, l'atavisme)."
                        },
                        {
                            question: "Pour Platon, comment doit-on concevoir la peine ?",
                            options: [
                                "Comme une vengeance pure",
                                "Comme un moyen de guérison et d'éducation (retrouver l'harmonie intérieure)",
                                "Comme un moyen de remplir les caisses de l'État",
                                "Comme inutile"
                            ],
                            correct: 1,
                            explanation: "Platon avait une conception médicinale et éducative de la peine : le châtiment vise à guérir l'âme du criminel de son désordre intérieur et à rétablir l'harmonie."
                        }
                    ]
                },
                {
                    id: "crimino-theories-modernes",
                    name: "Théories & Concepts Clés",
                    icon: "🧠",
                    description: "Écoles de pensée, Méthodes et Débats Contemporains",
                    questions: [
                        {
                            question: "Quel est l'apport principal d'Enrico Ferri à la criminologie ?",
                            options: [
                                "Il a inventé le détecteur de mensonge",
                                "Il a soutenu que le crime a des causes multifactorielles (physiques, anthropologiques et sociales)",
                                "Il a écrit le Code pénal français",
                                "Il a nié l'existence du crime"
                            ],
                            correct: 1,
                            explanation: "Enrico Ferri, disciple de Lombroso mais plus sociologue, a développé la théorie de la multifactorialité du crime (facteurs endogènes et exogènes) s'éloignant du seul déterminisme biologique."
                        },
                        {
                            question: "Qu'est-ce que la 'criminologie du passage à l'acte' (Étienne De Greeff) ?",
                            options: [
                                "Une étude des lois",
                                "L'analyse du processus dynamique et temporel qui conduit un individu à commettre un crime",
                                "L'étude des statistiques policières",
                                "Une théorie sur l'hérédité"
                            ],
                            correct: 1,
                            explanation: "Étienne De Greeff a introduit une approche dynamique : le crime n'est pas juste un événement instantané mais l'aboutissement d'un processus psychologique (criminogenèse) avec des étapes (assentiment, crise, etc.)."
                        },
                        {
                            question: "Quelle école s'oppose à l'école positiviste (Lombroso/Ferri) sur la question du libre arbitre ?",
                            options: [
                                "L'école classique (Beccaria)",
                                "L'école de Chicago",
                                "L'école cartographique",
                                "L'école socialiste"
                            ],
                            correct: 0,
                            explanation: "L'école classique (Beccaria) fonde la responsabilité pénale sur le libre arbitre (choix rationnel), alors que l'école positiviste prône un déterminisme (le criminel est poussé au crime par des causes)."
                        },
                        {
                            question: "Selon Maurice Cusson, quels critères influencent le jugement de gravité d'un crime par la population ?",
                            options: [
                                "La médiatisation et la politique",
                                "L'atteinte à la sécurité intérieure (ex: terrorisme) et l'atteinte à l'équilibre des rapports sociaux (ex: victime vulnérable)",
                                "Le montant de l'amende encourue",
                                "L'âge du criminel uniquement"
                            ],
                            correct: 1,
                            explanation: "Cusson a montré que la gravité perçue dépend de la menace pour la sécurité collective (terrorisme > meurtre simple) et de l'injustice flagrante (agression sur personne âgée > rixe)."
                        },
                        {
                            question: "Qu'est-ce que le 'chiffre noir' de la délinquance ?",
                            options: [
                                "Le nombre de crimes commis la nuit",
                                "La différence entre la criminalité réelle et la criminalité enregistrée par les services de police/justice",
                                "Le code secret des criminels",
                                "Le budget de la police"
                            ],
                            correct: 1,
                            explanation: "Le chiffre noir représente la criminalité réelle qui échappe aux statistiques officielles (plaintes non déposées, infractions non constatées)."
                        },
                        {
                            question: "Quelle méthode permet de mesurer le chiffre noir ?",
                            options: [
                                "Les enquêtes de victimisation (sondages auprès de la population)",
                                "L'augmentation des patrouilles de police",
                                "L'analyse des empreintes génétiques",
                                "La lecture des journaux"
                            ],
                            correct: 0,
                            explanation: "Les enquêtes de victimisation interrogent directement les citoyens sur les infractions qu'ils ont subies, révélant ainsi des faits non déclarés à la police."
                        },
                        {
                            question: "Benigno Di Tullio est associé à quel courant ?",
                            options: [
                                "La criminologie clinique",
                                "La sociologie marxiste",
                                "La psychanalyse freudienne",
                                "L'économie du crime"
                            ],
                            correct: 0,
                            explanation: "Benigno Di Tullio est une figure de l'anthropologie criminelle et de la criminologie clinique, prônant l'étude individuelle du délinquant pour comprendre et traiter sa personnalité."
                        },
                        {
                            question: "La 'prophylaxie criminelle' désigne :",
                            options: [
                                "Le traitement médical des criminels",
                                "L'ensemble des mesures visant à prévenir la criminalité (comme l'hygiène prévient la maladie)",
                                "L'étude des profils criminels",
                                "L'enfermement perpétuel"
                            ],
                            correct: 1,
                            explanation: "Par analogie avec la médecine, la prophylaxie criminelle (ou prévention) vise l'ensemble des mesures sociales, éducatives ou situationnelles pour empêcher l'apparition du crime."
                        },
                        {
                            question: "Que signifie l'hétérogénéité du crime selon les sociologues ?",
                            options: [
                                "Que tous les crimes sont identiques",
                                "Que la définition légale du crime regroupe des comportements sociologiquement très différents",
                                "Que les criminels sont tous différents",
                                "Que le crime est un phénomène biologique"
                            ],
                            correct: 1,
                            explanation: "Les sociologues critiquent l'approche purement juridique car le 'crime' (au sens pénal) met dans le même sac des actes n'ayant rien à voir (ex: un meurtre passionnel et une escroquerie financière)."
                        },
                        {
                            question: "Quelle critique majeure est adressée aux statistiques officielles de la délinquance ?",
                            options: [
                                "Elles sont trop précises",
                                "Elles dépendent de l'activité policière et des variations législatives, ne reflétant pas toute la réalité",
                                "Elles sont rédigées en latin",
                                "Elles ne sont jamais publiées"
                            ],
                            correct: 1,
                            explanation: "Les statistiques policières mesurent surtout l'activité des services (les faits constatés) et sont influencées par les priorités politiques ou les changements de loi, biaisant la vision de la criminalité réelle."
                        },
                        {
                            question: "Pour les théologiens du Moyen-Âge (St Thomas d'Aquin), le crime est avant tout :",
                            options: [
                                "Une maladie mentale",
                                "Un péché, une expression du mal ou du démon",
                                "Une réaction sociale",
                                "Une erreur de calcul"
                            ],
                            correct: 1,
                            explanation: "Au Moyen-Âge, l'explication est religieuse : le crime est un péché, une faute morale grave contre Dieu et l'ordre divin, nécessitant expiation."
                        },
                        {
                            question: "La théorie de la 'réaction sociale' (ou étiquetage) s'intéresse à :",
                            options: [
                                "Pourquoi l'individu passe à l'acte",
                                "Comment la société et le système judiciaire désignent et traitent certains individus comme 'criminels'",
                                "La biologie du cerveau criminel",
                                "L'architecture des prisons"
                            ],
                            correct: 1,
                            explanation: "Cette approche sociologique (années 60) déplace le regard du criminel vers la société : le crime n'est pas une qualité de l'acte, mais une conséquence de l'application par les autres de règles et de sanctions (stigmatisation)."
                        }
                    ]
                },
                {
                    id: "crimino-sociologie",
                    name: "Sociologie Criminelle",
                    icon: "👥",
                    description: "Lacassagne, Durkheim, École de Chicago et Sutherland",
                    questions: [
                        {
                            question: "Quelle célèbre phrase d'Alexandre Lacassagne résume sa pensée sur l'influence du milieu ?",
                            options: [
                                "L'homme est un loup pour l'homme",
                                "Les sociétés ont les criminels qu'elles méritent",
                                "Le crime est une maladie contagieuse",
                                "La prison est l'école du crime"
                            ],
                            correct: 1,
                            explanation: "Lacassagne (École du milieu social de Lyon) affirmait : 'Le milieu social est le bouillon de culture de la criminalité, le microbe c'est le crime... Les sociétés ont les criminels qu'elles méritent'."
                        },
                        {
                            question: "Pour Gabriel Tarde, par quel mécanisme social le crime se propage-t-il ?",
                            options: [
                                "L'hérédité",
                                "L'imitation",
                                "La coercition",
                                "L'intuition"
                            ],
                            correct: 1,
                            explanation: "Dans 'La philosophie pénale' (1890), Tarde oppose à Lombroso ses 'lois de l'imitation'. Le crime est un comportement social appris et reproduit par imitation (mode ou coutume)."
                        },
                        {
                            question: "Selon Émile Durkheim, le crime est un phénomène :",
                            options: [
                                "Normal, inévitable et même utile",
                                "Pathologique et destructeur",
                                "Qui disparaitra dans une société parfaite",
                                "Purement biologique"
                            ],
                            correct: 0,
                            explanation: "Durkheim considère le crime comme un fait social 'normal' (présent dans toute société), inévitable (la conscience collective parfaite est impossible) et utile (il permet de définir les normes et d'évoluer)."
                        },
                        {
                            question: "Comment Durkheim définit-il l'anomie ?",
                            options: [
                                "L'absence de globules rouges",
                                "Une perturbation de l'ordre collectif par un affaiblissement des normes et des valeurs (dérèglement)",
                                "L'amitié entre criminels",
                                "Le refus de parler"
                            ],
                            correct: 1,
                            explanation: "L'anomie (qui peut mener au suicide ou au crime) est une situation de dérèglement social où les normes et contraintes sociales sont affaiblies, laissant l'individu dans une incertitude et une insatisfaction permanente."
                        },
                        {
                            question: "Quelle est la caractéristique principale de l'École de Chicago (Clifford Shaw) ?",
                            options: [
                                "L'étude du crâne des criminels",
                                "L'analyse écologique de la ville et de la désorganisation sociale par zones géographiques",
                                "L'analyse économique du crime",
                                "L'étude de la mafia sicilienne"
                            ],
                            correct: 1,
                            explanation: "L'École de Chicago étudie la criminalité sous un angle écologique : la ville est un organisme avec des zones naturelles. Shaw a montré que la criminalité se concentre dans les zones de transition 'désorganisées'."
                        },
                        {
                            question: "Selon Edwin Sutherland, comment devient-on criminel (Théorie de l'association différentielle) ?",
                            options: [
                                "Par naissance (mauvais gènes)",
                                "Par apprentissage, au contact de modèles criminels (le crime est appris comme n'importe quel métier)",
                                "Par pauvreté uniquement",
                                "Par un choc traumatique"
                            ],
                            correct: 1,
                            explanation: "Sutherland soutient que le comportement criminel est appris (learned) au contact de groupes qui favorisent la violation de la loi, par un processus de communication (techniques, mobiles, rationalisations)."
                        },
                        {
                            question: "Quel concept Thorsten Sellin a-t-il développé pour expliquer la criminalité des immigrés ?",
                            options: [
                                "Le conflit de cultures",
                                "Le choc des civilisations",
                                "L'assimilation forcée",
                                "Le rejet biologique"
                            ],
                            correct: 0,
                            explanation: "Sellin explique que le crime peut résulter d'un 'conflit de cultures' lorsque les normes de conduite du groupe d'origine de l'immigré sont en contradiction avec les lois du pays d'accueil."
                        },
                        {
                            question: "Dans la théorie de la tension ou de la frustration, pourquoi les individus commettent-ils des crimes ?",
                            options: [
                                "Par plaisir pur",
                                "En raison du décalage entre les buts culturels (réussite, argent) et les moyens légitimes pour les atteindre",
                                "Parce qu'ils sont nés méchants",
                                "Pour imiter la télévision"
                            ],
                            correct: 1,
                            explanation: "Merton (inspiré par l'anomie de Durkheim) explique le crime par la tension qui existe quand la société valorise la réussite matérielle mais n'offre pas à tous les moyens légaux d'y parvenir."
                        },
                        {
                            question: "Quelle est la thèse centrale de la théorie de l'étiquetage (Labelling Theory - Howard Becker) ?",
                            options: [
                                "Les étiquettes de vêtements incitent au vol",
                                "Ce n'est pas l'acte qui est déviant, mais la réaction sociale qui désigne (étiquette) l'auteur comme délinquant",
                                "Il faut étiqueter les criminels pour les reconnaître",
                                "Le crime est une maladie"
                            ],
                            correct: 1,
                            explanation: "Pour Becker (Outsiders), la déviance est créée par la société qui édicte les règles. Le déviant est celui qui a été étiqueté comme tel avec succès par les entrepreneurs de morale."
                        },
                        {
                            question: "Travis Hirschi (Théorie du lien social) pense que l'on respecte la loi parce que :",
                            options: [
                                "On a peur de la prison",
                                "On est attaché aux autres et à la société (investissement, croyances, attachement)",
                                "On est surveillé par des caméras",
                                "L'homme est naturellement bon"
                            ],
                            correct: 1,
                            explanation: "Pour Hirschi, c'est la force du lien social (attachement à la famille, engagement scolaire/pro, croyance aux valeurs) qui retient l'individu de commettre des crimes. Le crime survient quand ce lien est rompu."
                        },
                        {
                            question: "Qu'est-ce que le 'crime altruiste' dans la classification de Durkheim ?",
                            options: [
                                "Un vol pour donner aux pauvres",
                                "Un crime motivé par des devoirs ou des croyances collectives fortes qui dépassent l'individu (ex: crime politique, terrorisme, guerre)",
                                "Un crime sans victime",
                                "Un suicide collectif"
                            ],
                            correct: 1,
                            explanation: "L'individu est tellement intégré qu'il s'oublie pour le groupe. Il tue par devoir ou conviction idéologique, imposé par la conscience collective (ex: terroriste convaincu de sa cause)."
                        },
                        {
                            question: "Quelle critique Lacassagne adressait-il à Lombroso ?",
                            options: [
                                "Il n'utilisait pas assez de statistiques",
                                "Il négligeait totalement l'influence sociale au profit d'une fatalité biologique",
                                "Ses livres étaient trop chers",
                                "Il n'aimait pas les italiens"
                            ],
                            correct: 1,
                            explanation: "Lacassagne refusait la fatalité du 'criminel-né'. Pour lui, 'le social a le pas sur le biologique', même s'il ne niait pas certaines prédispositions, elles ne s'activaient que dans un mauvais milieu."
                        },
                        {
                            question: "Quelles sont les 'techniques de neutralisation' selon Sykes et Matza ?",
                            options: [
                                "Des prises de judo pour arrêter les criminels",
                                "Des justifications psychologiques utilisées par les délinquants pour nier leur culpabilité (ex: 'ils sont riches, ils ne le sentiront pas')",
                                "Des méthodes policières",
                                "Des poisons indétectables"
                            ],
                            correct: 1,
                            explanation: "Pour commettre le délit sans culpabilité, le délinquant utilise des techniques de neutralisation : déni de responsabilité, déni du préjudice, condamnation des accusateurs, appel à des loyautés supérieures."
                        },
                        {
                            question: "Selon la théorie des 'activités routinières' (Cohen et Felson), le crime se produit quand convergent :",
                            options: [
                                "La nuit, le brouillard et un couteau",
                                "Un délinquant motivé, une cible intéressante et l'absence de gardien capable",
                                "La pauvreté, la drogue et l'alcool",
                                "La pleine lune et la marée haute"
                            ],
                            correct: 1,
                            explanation: "C'est une approche situationnelle : le crime n'est pas dû à des pathologies, mais à une opportunité créée par la routine quotidienne qui rassemble ces trois éléments dans l'espace et le temps."
                        },
                        {
                            question: "Qu'est-ce que la sous-culture délinquante selon Albert Cohen ?",
                            options: [
                                "Un club de lecture en prison",
                                "Une culture de groupe qui renverse les valeurs dominantes (réactionnelle) pour valoriser ce que la société rejette, afin de gagner du statut",
                                "Une secte secrète",
                                "La culture populaire"
                            ],
                            correct: 1,
                            explanation: "Face à l'échec d'atteindre le statut social par les moyens légitimes (école), les jeunes de classes défavorisées créent une sous-culture où la délinquance devient le moyen d'obtenir du prestige."
                        }
                    ]
                },
                {
                    id: "crimino-bio-psycho",
                    name: "Psychocriminologie & Biologie",
                    icon: "🧬",
                    description: "Instincts, Cerveau, Processus Criminel et Prévention",
                    questions: [
                        {
                            question: "Qu'est-ce que la théorie de la 'perversité instinctive' développée par Ernest Dupré ?",
                            options: [
                                "Une théorie sur les pervers narcissiques",
                                "L'idée que le crime résulte d'anomalies constitutionnelles des instincts (conservation, reproduction, association)",
                                "Une théorie sur l'éducation des enfants",
                                "L'étude des animaux dangereux"
                            ],
                            correct: 1,
                            explanation: "Dupré (psychiatre) pensait que certains individus naissent avec des instincts (conservation, reproduction, association) pervertis ou atrophiés, les prédisposant au crime (ex: instinct de destruction)."
                        },
                        {
                            question: "Selon Olof Kinberg, qu'est-ce que l'inadaptation biologique ?",
                            options: [
                                "Une allergie au pollen",
                                "Le fait que l'individu réagit aux stimuli du milieu en fonction de sa propre structure biologique (alliage constitutionnel)",
                                "Le refus de s'adapter à la prison",
                                "Une maladie de la peau"
                            ],
                            correct: 1,
                            explanation: "Pour Kinberg, le passage à l'acte ne résulte pas d'un libre choix mais d'une inadaptation biologique : les forces pulsionnelles l'emportent sur les forces de résistance morale du sujet."
                        },
                        {
                            question: "Henri Laborit explique l'agressivité par :",
                            options: [
                                "La méchanceté pure",
                                "L'influence de la lune",
                                "La réaction à une frustration ou la défense d'une structure biologique face à un environnement social contraignant",
                                "La consommation de viande"
                            ],
                            correct: 2,
                            explanation: "Laborit (Biologie des comportements) distingue l'agressivité défensive, de compétition, ou d'apprentissage. Elle naît souvent quand l'action gratifiante est inhibée (punition, contrainte sociale)."
                        },
                        {
                            question: "Dans la théorie du cerveau triunique de Laborit, quel cerveau est responsable des pulsions primaires et de la survie ?",
                            options: [
                                "Le néo-cortex",
                                "Le cerveau limbique",
                                "Le cerveau reptilien",
                                "Le cervelet"
                            ],
                            correct: 2,
                            explanation: "Le cerveau reptilien (le plus ancien) gère les comportements de survie immédiate (boire, manger, se reproduire, défendre son territoire) et les réflexes de fuite ou de lutte."
                        },
                        {
                            question: "Qu'est-ce que la Sociobiologie (Edward O. Wilson) ?",
                            options: [
                                "L'étude des sociétés d'insectes appliquée à l'homme",
                                "Une branche de la sociologie marxiste",
                                "L'étude des réseaux sociaux",
                                "Une méthode de jardinage"
                            ],
                            correct: 0,
                            explanation: "La sociobiologie tente d'appliquer les lois de la biologie et de l'évolution (sélection naturelle des gènes) pour expliquer les comportements sociaux humains, y compris l'agressivité et l'altruisme."
                        },
                        {
                            question: "Comment Jean-François Gayraud analyse-t-il les mafias ?",
                            options: [
                                "Comme des clubs d'amis",
                                "Comme des entités biologiques (prédateurs ou parasites) répondant aux lois de la survie, de la sélection et du territoire",
                                "Comme des entreprises capitalistes classiques",
                                "Comme des partis politiques"
                            ],
                            correct: 1,
                            explanation: "Gayraud applique une grille de lecture biologique : la mafia est une organisation vivante qui survit par la prédation et le parasitisme, sélectionnant ses membres sur leur capacité de violence et de ruse."
                        },
                        {
                            question: "Quelle est l'approche d'Étienne De Greeff (Criminogenèse) ?",
                            options: [
                                "Statique : le crime est un instant T",
                                "Dynamique : le crime est l'aboutissement d'un processus psychologique temporel (assentiment, crise...)",
                                "Statistique : le crime est un chiffre",
                                "Juridique : le crime est une infraction"
                            ],
                            correct: 1,
                            explanation: "De Greeff étudie le 'processus de passage à l'acte'. Le crime n'est pas soudain, il se prépare psychologiquement par une lente érosion des résistances morales et une acceptation progressive de l'idée criminelle."
                        },
                        {
                            question: "Que préconise la théorie de la 'Honte Réintégrative' (Braithwaite) ?",
                            options: [
                                "D'humilier le délinquant sur la place publique",
                                "De désapprouver l'acte (honte) tout en réintégrant l'auteur dans la communauté (pardon) pour éviter la stigmatisation",
                                "De ne jamais faire honte au criminel",
                                "De bannir le criminel à vie"
                            ],
                            correct: 1,
                            explanation: "L'objectif est d'utiliser la honte ('shame') pour faire prendre conscience de la gravité de l'acte, mais de suivre cela d'une réintégration ('reintegration') pour éviter que le délinquant ne se marginalise."
                        },
                        {
                            question: "Selon Gary Becker (Théorie économique), le criminel est un 'Homo Economicus' qui :",
                            options: [
                                "Ne pense qu'à l'argent",
                                "Est totalement irrationnel",
                                "Fait un calcul rationnel Coûts / Bénéfices (Risque de prison vs Gain espéré)",
                                "Aime l'économie"
                            ],
                            correct: 2,
                            explanation: "Pour Gary Becker, le criminel est un être rationnel qui décide de commettre un crime si l'utilité attendue (gain) est supérieure au coût espéré (probabilité d'être pris x sévérité de la peine)."
                        },
                        {
                            question: "Laquelle de ces affirmations correspond à la théorie de la Justice Procédurale (Tom Tyler) ?",
                            options: [
                                "Seule la peine compte",
                                "Les gens obéissent à la loi s'ils perçoivent que la procédure et le traitement par les autorités ont été justes et équitables",
                                "Il faut supprimer les juges",
                                "La procédure est une perte de temps"
                            ],
                            correct: 1,
                            explanation: "La légitimité perçue des autorités est cruciale. Si le citoyen se sent traité avec respect et équité durant la procédure (police/justice), il acceptera mieux la sanction et respectera la loi."
                        },
                        {
                            question: "Qu'est-ce que l'agressivité de compétition selon Laborit ?",
                            options: [
                                "L'agressivité dans le sport",
                                "Un comportement acquis, valorisé socialement pour obtenir une gratification ou un statut dominant",
                                "Une maladie mentale",
                                "Un réflexe de survie"
                            ],
                            correct: 1,
                            explanation: "Contrairement à l'agressivité défensive (réflexe), l'agressivité de compétition est apprise car elle est récompensée par la société (être le meilleur, le plus fort, le plus riche)."
                        },
                        {
                            question: "En criminalistique, qu'est-ce que le 'profilage' (profiling) ?",
                            options: [
                                "Faire un portrait robot",
                                "Une technique pour déduire les caractéristiques psychologiques et comportementales d'un auteur inconnu à partir des traces de son crime",
                                "Vérifier le casier judiciaire",
                                "Une analyse ADN"
                            ],
                            correct: 1,
                            explanation: "Le profilage vise à aider l'enquête en dressant le profil probable de l'auteur (âge, sexe, psycho, mode de vie) à partir de l'analyse de la scène de crime (Modus Operandi, signature)."
                        },
                        {
                            question: "Howard Becker distingue le déviant 'secret' du déviant 'purement et simplement'. Le déviant secret est :",
                            options: [
                                "Celui qui a commis un acte déviant mais n'a pas été perçu ni étiqueté comme tel",
                                "Celui qui a été accusé à tort",
                                "Un espion",
                                "Celui qui avoue tout"
                            ],
                            correct: 0,
                            explanation: "Becker montre que l'étiquetage est sélectif. Le déviant secret transgresse la norme mais échappe à la réaction sociale (le 'chiffre noir'), contrairement à celui qui se fait prendre."
                        },
                        {
                            question: "Benigno Di Tullio est le père de :",
                            options: [
                                "La criminologie clinique (approche individuelle et thérapeutique)",
                                "La sociologie marxiste",
                                "La statistique criminelle",
                                "L'architecture carcérale"
                            ],
                            correct: 0,
                            explanation: "Di Tullio prônait l'étude clinique individuelle de chaque délinquant pour comprendre sa 'constitution délinquantielle' et proposer un traitement adapté (thérapeutique)."
                        },
                        {
                            question: "Quelle est la différence entre dangerosité criminologique et dangerosité psychiatrique ?",
                            options: [
                                "C'est la même chose",
                                "La première est la probabilité de commettre une infraction, la seconde est liée aux symptômes d'une maladie mentale",
                                "La criminologique concerne les voleurs, la psychiatrique les tueurs",
                                "Aucune différence n'existe"
                            ],
                            correct: 1,
                            explanation: "Il ne faut pas confondre : un malade mental n'est pas forcément dangereux criminellement (risque de passage à l'acte), et un dangereux criminel (ex: tueur à gages) n'est pas forcément malade mental."
                        }
                    ]
                }
            ]
        },
        {
            id: "successions",
            name: "Droit des Successions",
            icon: "📜",
            description: "Droit des successions - M1 Droit Notarial (à venir)",
            color: "#10b981",
            subjects: []
        },
        {
            id: "immobilier",
            name: "Droit Immobilier",
            icon: "🏠",
            description: "Droit immobilier notarial (à venir)",
            color: "#f59e0b",
            subjects: []
        },
        {
            id: "societes",
            name: "Droit des Sociétés",
            icon: "💼",
            description: "Droit des sociétés (à venir)",
            color: "#ef4444",
            subjects: []
        }
    ]
};

// Export pour utilisation dans le script principal
if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}
