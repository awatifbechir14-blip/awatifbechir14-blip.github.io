window.PROJETS=[
 {
  "k": "econometrie",
  "t": "Modèles logit sous R : note Yuka et engagement climat des entreprises",
  "c": "Économétrie qualitative, master 1, en binôme",
  "df": "Deux modèles pour deux questions : ce qui explique la note d'un produit alimentaire, et ce qui pousse une entreprise cotée à répondre au questionnaire climat du CDP.",
  "q": "Une note Yuka a quatre niveaux ordonnés, une réponse au CDP est un oui ou un non. Quel modèle choisir pour chacune, et que disent les coefficients une fois traduits en langage courant ?",
  "role": "Projet encadré par Mme Imen Ghattassi, mené en binôme. Sur Yuka, j'ai fait le nettoyage, les statistiques descriptives, la qualité du modèle et les effets marginaux. Sur le CDP, le nettoyage, la spécification et l'estimation du modèle.",
  "res": [
   [
    "Yuka, AUC",
    "0,9967"
   ],
   [
    "Yuka, test de Brant",
    "p = 0,35"
   ],
   [
    "CDP, AUC",
    "0,7408"
   ],
   [
    "Comité, odds ratio",
    "2,73"
   ]
  ],
  "lim": "Le modèle Yuka ajuste les données de très près et certains odds ratios sont démesurés, ce qui invite à la prudence sur les ordres de grandeur. Côté CDP, ce sont des associations sur une seule année, sans variable de secteur : je ne peux pas parler de cause.",
  "tl": [
   "R",
   "Logit ordonné",
   "Logit binaire",
   "Test de Brant",
   "Courbe ROC",
   "Odds ratios"
  ],
  "repo": "https://github.com/awatifbechir14-blip/econometrie-qualitative-logit-r",
  "s": [
   {
    "h": "Regarder la variable à expliquer",
    "p": [
     "Je commence par compter. Sur 1 000 produits, 368 sont notés Mauvais et seulement 133 Excellent. Les classes ont un ordre naturel, mais rien ne dit que l'écart entre Mauvais et Médiocre vaut celui entre Bon et Excellent.",
     "C'est ce constat qui écarte la régression linéaire et m'amène au logit ordonné."
    ],
    "m": {
     "img": "img/eco_yuka_1.jpg",
     "cap": "Répartition des 1 000 produits, sortie de mon script R."
    }
   },
   {
    "h": "Vérifier que les variables séparent les classes",
    "p": [
     "Avant d'estimer, je trace chaque caractéristique nutritionnelle classe par classe. Calories, sucres, graisses saturées et sel descendent quand la note monte. Fibres et protéines font l'inverse.",
     "Je teste aussi le label bio et l'ultra-transformation avec un khi-deux : les deux sont liés à la note. Enfin, la plus forte corrélation entre variables explicatives est de 0,06 en valeur absolue, donc aucune ne fait doublon."
    ],
    "m": {
     "img": "img/eco_yuka_2.jpg",
     "cap": "Six variables nutritionnelles selon la classe Yuka."
    }
   },
   {
    "h": "Construire le modèle par étapes",
    "p": [
     "J'estime trois modèles emboîtés : un modèle vide, un modèle avec les sept variables nutritionnelles, puis le même avec le bio et l'ultra-transformation. À chaque ajout, le test du rapport de vraisemblance dit si le gain est réel.",
     "Il l'est : la déviance passe de 2 655 à 925, puis à 331."
    ],
    "m": {
     "file": "Script EQ Yuka.R",
     "code": "anova(mod0, mod1, mod2, test = \"Chisq\")",
     "out": "Likelihood ratio tests of ordinal regression models\n  Resid. df Resid. Dev   Test   Df  LR stat. Pr(Chi)\n1       997  2654.8574\n2       990   924.9156 1 vs 2    7 1729.9418       0\n3       988   331.4345 2 vs 3    2  593.4811       0",
     "cap": "Script relancé le 31 décembre 2026 sur les données d'origine."
    }
   },
   {
    "h": "Mettre le modèle à l'épreuve",
    "p": [
     "Un modèle peut coller aux données et reposer sur une hypothèse fausse. Le test de Brant vérifie celle du logit ordonné : l'effet d'une variable doit être le même à chaque passage de classe. Avec p = 0,35, elle n'est pas rejetée.",
     "La courbe ROC mesure ensuite la capacité à séparer les bons produits des mauvais. L'aire atteint 0,9967. C'est très élevé, et j'y reviens dans les limites."
    ],
    "m": {
     "img": "img/eco_roc_yuka.jpg",
     "cap": "Courbe ROC du logit ordonné, AUC de 0,997."
    }
   },
   {
    "h": "Passer aux entreprises : qui répond au questionnaire climat ?",
    "p": [
     "Deuxième question, 552 entreprises de l'EURO STOXX 600, dont 313 ont répondu au CDP. La réponse est binaire, j'utilise donc un logit binaire.",
     "Le graphique montre l'écart avant tout modèle : 91,7 % des entreprises répondantes ont un comité dédié au développement durable, contre 66,5 % des autres."
    ],
    "m": {
     "img": "img/eco_csr.jpg",
     "cap": "Présence d'un comité de développement durable, selon la réponse au CDP."
    }
   },
   {
    "h": "Traduire les coefficients",
    "p": [
     "Un coefficient de logit ne se lit pas directement. Je le convertis en odds ratio avec son intervalle de confiance. À caractéristiques égales, avoir un comité multiplie par 2,7 la cote de réponse.",
     "Pour rendre le résultat concret, je calcule aussi la probabilité pour trois profils types. Elle va de 14,6 % pour une petite entreprise sans comité à 81,3 % pour une grande entreprise bien notée qui en a un."
    ],
    "m": {
     "file": "Script EQ CDP.R",
     "code": "exp(cbind(\"Odds Ratio\" = coef(mod2), confint(mod2)))",
     "out": "                             Odds Ratio 2.5 % 97.5 %\nEnvironment Pillar Score          1.020 1.011  1.030\nlog_EMPLOYEES                     1.212 1.074  1.373\nCSR_bin                           2.726 1.590  4.758\n\n                                          Profil P_CDP\n1 Petite entreprise, faible EPS, sans CSR        0.146\n2 Entreprise moyenne, EPS moyen, avec CSR        0.627\n3 Grande entreprise, EPS élevé, avec CSR         0.813",
     "cap": "Extrait de la sortie : les trois variables significatives et les trois profils."
    }
   }
  ],
  "photo": "img/photo_econometrie.jpg"
 },
 {
  "k": "tension",
  "t": "Détection d'anomalies de tension artérielle en temps réel",
  "c": "Kafka, Elasticsearch, Kibana, master 1, en binôme",
  "df": "Une chaîne qui reçoit des mesures de tension en continu, repère celles qui sortent des seuils et les affiche dans un tableau de bord.",
  "q": "Comment signaler une hypertension ou une hypotension au moment où la mesure arrive, et pas le lendemain dans un rapport ?",
  "role": "Projet mené à deux, de la génération des messages au tableau de bord.",
  "res": [
   [
    "Anomalies affichées",
    "773"
   ],
   [
    "Types d'anomalies",
    "4"
   ],
   [
    "Standard",
    "HL7 FHIR"
   ],
   [
    "Elasticsearch",
    "8.11"
   ]
  ],
  "lim": "Les données sont simulées, avec des plages élargies exprès : environ 87 % des mesures sortent des seuils, ce qui n'arriverait jamais dans un vrai service. Les seuils sont aussi les mêmes pour tous, sans tenir compte de l'âge ni des antécédents.",
  "tl": [
   "Python",
   "Apache Kafka",
   "Elasticsearch",
   "Kibana",
   "Docker",
   "FHIR"
  ],
  "repo": "https://github.com/awatifbechir14-blip/Projet-DataScience-",
  "s": [
   {
    "h": "Fabriquer un flux réaliste",
    "p": [
     "Nous n'avions pas de capteurs, donc un programme Python joue leur rôle. Il crée un patient fictif, tire une tension au hasard et l'emballe dans une ressource FHIR, le standard d'échange des données de santé.",
     "Les codes LOINC identifient chaque mesure sans ambiguïté : 8480-6 pour la systolique, 8462-4 pour la diastolique. Un autre logiciel hospitalier saurait la lire."
    ],
    "m": {
     "file": "Producer.py, un message généré",
     "code": "fhir_resource = generer_observation_fhir(\n    patient_id, systolic, diastolic, timestamp)",
     "out": "{ \"resourceType\": \"Observation\",\n  \"status\": \"final\",\n  \"component\": [\n    { \"code\": { \"coding\": [{ \"system\": \"http://loinc.org\",\n          \"code\": \"8480-6\",\n          \"display\": \"Systolic blood pressure\" }] },\n      \"valueQuantity\": { \"value\": 75, \"unit\": \"mmHg\" } },\n    { \"code\": { \"coding\": [{ \"system\": \"http://loinc.org\",\n          \"code\": \"8462-4\",\n          \"display\": \"Diastolic blood pressure\" }] },\n      \"valueQuantity\": { \"value\": 112, \"unit\": \"mmHg\" } } ] }",
     "cap": "Message produit par notre générateur, raccourci pour la lecture."
    }
   },
   {
    "h": "Séparer l'émission de l'analyse",
    "p": [
     "Le producteur ne parle jamais directement à l'analyse. Il publie dans un canal Kafka, blood_pressure, et un consommateur lit ce canal à son rythme. Si l'analyse s'arrête, les messages attendent.",
     "L'adresse du serveur, le nom du canal et la cadence sont des variables d'environnement. On change de machine sans toucher au code."
    ],
    "m": {
     "file": "Consumer.py",
     "code": "consumer = KafkaConsumer(\n    'blood_pressure',\n    bootstrap_servers='localhost:9092',\n    value_deserializer=lambda m: json.loads(m.decode('utf-8')))\n\nfor message in consumer:\n    data = message.value\n    print(f\"Reçu : {data}\")\n    traiter_donnees(data)",
     "out": "",
     "cap": "Le consommateur : il lit chaque message et le transmet à l'analyse."
    }
   },
   {
    "h": "Appliquer les seuils médicaux",
    "p": [
     "La règle tient en quatre comparaisons. Systolique au-dessus de 140 ou sous 90, diastolique au-dessus de 90 ou sous 60. Une même mesure peut cumuler deux anomalies, et la fonction les renvoie toutes les deux.",
     "Regardez la quatrième ligne : une systolique trop basse avec une diastolique trop haute. Le système ne tranche pas, il signale les deux."
    ],
    "m": {
     "file": "Detection_anamalies.py, appliqué à neuf messages",
     "code": "if systolic > 140:   anomalies.append(\"hypertension_systolique\")\nelif systolic < 90:  anomalies.append(\"hypotension_systolique\")\nif diastolic > 90:   anomalies.append(\"hypertension_diastolique\")\nelif diastolic < 60: anomalies.append(\"hypotension_diastolique\")",
     "out": "c15521b1  SYS=97   DIA=118  -> hypertension_diastolique\n12979bfc  SYS=133  DIA=74   -> normal\ne8af30f7  SYS=135  DIA=77   -> normal\n5c54e05b  SYS=88   DIA=124  -> hypotension_systolique,\n                               hypertension_diastolique\n467c0714  SYS=185  DIA=78   -> hypertension_systolique\n46287225  SYS=189  DIA=127  -> hypertension_systolique,\n                               hypertension_diastolique\ne57b37e7  SYS=171  DIA=90   -> hypertension_systolique\na32dc482  SYS=100  DIA=73   -> normal\nac189004  SYS=127  DIA=80   -> normal",
     "cap": "Fonctions exécutées le 31 décembre 2026, sans le serveur Kafka."
    }
   },
   {
    "h": "Ne garder que l'utile dans le moteur de recherche",
    "p": [
     "Une mesure normale n'a pas besoin d'être consultée en urgence : elle part dans un fichier JSON local. Une anomalie est indexée dans Elasticsearch, avec le patient, les valeurs, le type et l'heure.",
     "Le moteur de recherche ne contient ainsi que les cas à regarder."
    ],
    "m": {
     "img": "img/tension_tri.jpg",
     "cap": "Le tri des mesures, schéma de notre présentation."
    }
   },
   {
    "h": "Rendre les anomalies visibles",
    "p": [
     "Kibana lit l'index et affiche quatre vues : le nombre de cas, leur répartition par type, leur évolution toutes les trente secondes et la liste des patients concernés.",
     "Lors de notre démonstration, 773 anomalies étaient remontées. Les hypertensions des deux mesures à la fois formaient le groupe le plus nombreux."
    ],
    "m": {
     "img": "img/tension_kibana.jpg",
     "cap": "Capture de notre tableau de bord Kibana, mars 2026."
    }
   }
  ],
  "photo": "img/photo_tension.jpg"
 },
 {
  "k": "licence",
  "t": "Récidive du cancer de la thyroïde : l'âge ou le tabac ?",
  "c": "Stage de fin de licence, statistique sous R, 2025",
  "df": "383 patients suivis au moins dix ans. Une étude pour séparer deux facteurs qui avancent ensemble, défendue devant un jury.",
  "q": "Les patients âgés rechutent plus souvent, et ils fument aussi davantage. Est-ce l'âge qui compte, le tabac, ou les deux ?",
  "role": "Travail individuel à l'université d'Évry : la question, le nettoyage, les graphiques, les tests, un rapport de 23 pages en LaTeX et une soutenance le 5 juin 2025. Les données sont publiques, réunies par S. Borzooei et A. Tarokhian.",
  "res": [
   [
    "Patients",
    "383"
   ],
   [
    "Effet du tabac",
    "+37 points"
   ],
   [
    "Effet d'une année",
    "+0,5 point"
   ],
   [
    "Khi-deux, p",
    "0,0001"
   ]
  ],
  "lim": "Ce sont des données observées : je montre un lien, pas une cause. Il n'y a que 49 fumeurs, le stade du cancer n'est pas dans le modèle, et je n'ai pas établi si les deux effets se renforcent l'un l'autre.",
  "tl": [
   "R",
   "ggplot2",
   "dplyr",
   "Khi-deux",
   "Régression logistique",
   "Effets marginaux",
   "LaTeX",
   "Beamer"
  ],
  "repo": "",
  "src": [
   [
    "Les données, UCI Machine Learning Repository",
    "https://doi.org/10.24432/C5632J"
   ]
  ],
  "s": [
   {
    "h": "Comprendre les données avant de calculer",
    "p": [
     "Chaque ligne est un patient, décrit par seize caractéristiques et une réponse : le cancer est-il revenu ? C'est le cas pour 108 patients sur 383, soit 28 %.",
     "Je renomme les réponses en français et je crée une variable à trois niveaux, car un ancien fumeur n'est ni un fumeur ni quelqu'un qui n'a jamais fumé."
    ],
    "m": {
     "file": "Rapport de stage, préparation",
     "code": "Thyroid$etat_tabagisme <- with(Thyroid,\n  ifelse(Smoking == \"Fumeur\", \"Fumeur actuel\",\n  ifelse(Hx.Smoking == \"Ancien-Fumeur\", \"Ancien-Fumeur\",\n         \"Jamais Fumé\")))",
     "out": "  Jamais Fumé  Ancien-Fumeur  Fumeur actuel\n          318             16             49",
     "cap": "Code de mon rapport, raccourci. Aucune valeur manquante dans la base."
    }
   },
   {
    "h": "Regarder l'âge",
    "p": [
     "L'âge médian est de 44,5 ans chez les patients qui ont rechuté, contre 36 ans chez les autres. L'écart se voit tout de suite.",
     "À ce stade, on pourrait conclure que l'âge explique la récidive. Ce serait trop rapide."
    ],
    "m": {
     "img": "img/lic_age.jpg",
     "cap": "Graphique de mon rapport, remis en forme."
    }
   },
   {
    "h": "Regarder le tabac",
    "p": [
     "Je compare ensuite la réponse au premier traitement. Chez les fumeurs, 59 % ont encore des lésions visibles après. Chez ceux qui n'ont jamais fumé, 19 %.",
     "Les anciens fumeurs ressemblent à ceux qui n'ont jamais fumé, mais ils ne sont que 16. Je n'en tire rien de plus."
    ],
    "m": {
     "img": "img/lic_tabac.jpg",
     "cap": "Graphique de mon rapport, remis en forme."
    }
   },
   {
    "h": "Vérifier que les deux sont liés",
    "p": [
     "Je coupe l'âge à 45 ans, un seuil que la classification américaine des cancers utilisait pour la thyroïde. À partir de 45 ans, 22 % des patients fument, contre 8 % avant.",
     "Un test du khi-deux dit si un tel écart peut venir du hasard. Avant de le lancer, je contrôle que les effectifs attendus dépassent 5 dans chaque case, sinon le test n'est pas valable."
    ],
    "m": {
     "file": "Rapport de stage, test du khi-deux",
     "code": "chisq.test(Ageclasse, Smoking)",
     "out": "            Non-Fumeur  Fumeur\nmoins de 45        233      20\n45 et plus         101      29\n\nX-squared = 14.701, df = 1, p-value = 0.000126",
     "cap": "L'âge et le tabac sont liés : regarder l'un sans l'autre mélange les deux effets."
    }
   },
   {
    "h": "Séparer les deux effets",
    "p": [
     "La récidive est un oui ou un non, donc j'utilise une régression logistique, avec l'âge et le tabac dans le même modèle. Les coefficients bruts ne se lisent pas directement. Je calcule les effets marginaux, qui se lisent en points de probabilité.",
     "À âge égal, un fumeur a environ 37 points de plus. Une année de plus, à tabac égal, n'en ajoute que 0,5."
    ],
    "m": {
     "file": "Rapport de stage, modèle logit",
     "code": "effet_indep <- glm(Recurred ~ Smoking + Age,\n                   data = Thyroid,\n                   family = binomial(link = \"logit\"))\nsummary(margins(effet_indep))",
     "out": "        factor    AME     SE      z      p\n           Age 0.0048 0.0014 3.4579 0.0005\n SmokingFumeur 0.3676 0.0794 4.6320 0.0000",
     "cap": "Modèle relancé le 31 décembre 2026 : mêmes résultats que dans le rapport."
    }
   },
   {
    "h": "Montrer le résultat à quelqu'un qui ne fait pas de statistiques",
    "p": [
     "Un tableau de coefficients ne parle à personne. Une courbe, si. L'écart vertical entre les deux lignes est l'effet du tabac, la pente est celui de l'âge.",
     "La zone claire est l'incertitude. Elle est large chez les fumeurs, parce qu'ils ne sont que 49."
    ],
    "m": {
     "img": "img/lic_modele.jpg",
     "cap": "Tracé le 31 décembre 2026 à partir du modèle de mon rapport. Une moyenne sur ces 383 patients, pas un outil de diagnostic."
    }
   }
  ],
  "photo": "img/photo_licence.jpg"
 },
 {
  "k": "unigo",
  "t": "UniGo : conception d'une application de covoiturage étudiant",
  "c": "MasterLab, master 1, équipe de huit",
  "df": "Le dossier de conception complet d'une application de campus : parcours, écrans, règles, données et indicateurs.",
  "q": "À Villetaneuse, beaucoup d'étudiants viennent en voiture et le stationnement est limité. Comment mettre en relation conducteurs et passagers, identifiés par leur compte universitaire ?",
  "role": "Huit étudiants, deux masters. J'étais architecte solution côté BIDABI. Mon travail a porté sur la conception, le cahier des charges et le dossier fonctionnel, pas sur le développement.",
  "res": [
   [
    "Livrable technique",
    "48 pages"
   ],
   [
    "Écrans décrits",
    "7"
   ],
   [
    "Automatismes",
    "5"
   ],
   [
    "Tables",
    "4"
   ]
  ],
  "lim": "C'est un dossier d'architecture, pas une application en ligne. Les chiffres visibles dans les maquettes sont des exemples.",
  "tl": [
   "Analyse fonctionnelle",
   "Cahier des charges",
   "Modélisation de données",
   "Workflows",
   "Maquettes"
  ],
  "repo": "https://github.com/awatifbechir14-blip/unigo-covoiturage-etudiant-conception",
  "s": [
   {
    "h": "Poser le parcours avant les écrans",
    "p": [
     "Tout part d'une question simple : que fait un étudiant, dans quel ordre ? Le parcours tient en onze étapes, de la connexion par l'ENT à l'évaluation mutuelle.",
     "Le passager et le conducteur se séparent à l'étape trois, l'un cherche et l'autre publie, puis se rejoignent dès la demande de réservation."
    ],
    "m": {
     "img": "img/unigo_parcours.jpg",
     "cap": "Parcours utilisateur global, extrait du livrable technique."
    }
   },
   {
    "h": "Organiser la navigation",
    "p": [
     "À partir du parcours, l'application s'organise autour d'un accueil et de cinq entrées : rechercher, publier, mes trajets, messages et profil.",
     "Chaque entrée mène à ses propres écrans. On voit d'un coup d'œil par où passe un utilisateur, et combien de gestes le séparent d'une réservation."
    ],
    "m": {
     "img": "img/unigo_navigation.jpg",
     "cap": "Diagramme de navigation de l'application."
    }
   },
   {
    "h": "Dessiner les écrans",
    "p": [
     "Sept écrans ont été maquettés. Chacun est décrit de la même façon dans le dossier : les informations affichées, puis les actions possibles.",
     "La recherche demande une destination, une date, une heure et un nombre de passagers. Une option permet aussi de voyager uniquement entre femmes."
    ],
    "m": {
     "img": "img/unigo_ecrans.jpg",
     "cap": "Quatre des sept maquettes : accueil, recherche, détail et publication."
    }
   },
   {
    "h": "Écrire les règles du système",
    "p": [
     "Un trajet passe par cinq états, de publié à terminé. Une réservation a les siens : demandée, puis acceptée, refusée, annulée ou terminée.",
     "Écrire ces états oblige à répondre aux cas gênants. Si un passager annule, la place redevient disponible, et la flèche en pointillé du schéma le dit."
    ],
    "m": {
     "img": "img/unigo_etats.jpg",
     "cap": "États d'un trajet et d'une réservation."
    }
   },
   {
    "h": "Prévoir ce qui se déclenche seul",
    "p": [
     "Cinq automatismes sont décrits du déclencheur au résultat : le scan du QR code, la demande, l'annulation, la fin de trajet et l'évaluation.",
     "Celui du QR code contrôle deux choses avant de démarrer : que le code est valide, et qu'il n'a pas déjà servi. Sinon, l'accès est bloqué et la tentative signalée."
    ],
    "m": {
     "img": "img/unigo_flux.jpg",
     "cap": "Flux 1 : scan du QR code et démarrage du trajet."
    }
   },
   {
    "h": "Relier les données aux indicateurs",
    "p": [
     "Quatre tables suffisent : utilisateurs, trajets, réservations, évaluations. Le même utilisateur peut noter et être noté, d'où une double relation avec les évaluations.",
     "De ces tables découlent les indicateurs de pilotage de l'équipe, regroupés en trois thèmes : activité, performance et qualité."
    ],
    "m": {
     "img": "img/unigo_modele_donnees_relations.jpg",
     "cap": "Les quatre tables et leurs relations."
    }
   }
  ],
  "photo": "img/photo_unigo.jpg"
 },
 {
  "k": "ventes",
  "t": "Analyse des ventes ClassicModels en SQL et Python",
  "c": "Base MySQL et pandas, master 1, en binôme",
  "df": "Une entreprise fictive de voitures miniatures, huit tables, et les questions qu'un responsable commercial poserait.",
  "q": "Qui porte le chiffre d'affaires, quels produits se vendent, et quels stocks risquent de manquer ?",
  "role": "Projet mené en binôme : requêtes SQL, règles automatiques dans la base, puis graphiques et analyses en Python.",
  "res": [
   [
    "Tables",
    "8"
   ],
   [
    "Commandes",
    "326"
   ],
   [
    "Meilleur client",
    "668 770 $"
   ],
   [
    "Déclencheurs",
    "3"
   ]
  ],
  "lim": "ClassicModels est une base d'exercice, avec une seule entreprise fictive. Les données de 2005 s'arrêtent en mai, donc on ne compare pas cette année-là aux deux autres.",
  "tl": [
   "MySQL",
   "Jointures",
   "Procédures stockées",
   "Déclencheurs",
   "Python",
   "pandas",
   "matplotlib"
  ],
  "repo": "",
  "s": [
   {
    "h": "Comprendre la base",
    "p": [
     "Avant la première requête, il faut le plan. Huit tables relient les clients, leurs commandes, les produits et les vendeurs. Pour obtenir un chiffre d'affaires, il faut par exemple traverser clients, commandes et lignes de commande.",
     "Une jointure oubliée sur ce chemin, et un montant est compté plusieurs fois."
    ],
    "m": {
     "img": "img/ventes_diagramme_eer.jpg",
     "cap": "Diagramme de la base, réalisé dans MySQL Workbench."
    }
   },
   {
    "h": "Trouver ce qui se vend",
    "p": [
     "Première question commerciale : quels produits partent le plus ? La requête additionne les quantités de toutes les commandes, produit par produit.",
     "La Ferrari 360 Spider arrive loin devant, avec 1 808 unités contre 1 111 pour la deuxième. Derrière elle, les produits se tiennent dans un mouchoir de poche."
    ],
    "m": {
     "file": "requetes.sql",
     "code": "SELECT productName,\n       SUM(quantityOrdered) AS total_quantite_vendue\nFROM products\nJOIN orderdetails\n  ON products.productCode = orderdetails.productCode\nGROUP BY productName\nORDER BY total_quantite_vendue DESC\nLIMIT 10;",
     "out": "| 1992 Ferrari 360 Spider red             | 1808 |\n| 1937 Lincoln Berline                    | 1111 |\n| American Airlines: MD-11S               | 1085 |\n| 1941 Chevrolet Special Deluxe Cabriolet | 1076 |\n| 1930 Buick Marquette Phaeton            | 1074 |",
     "cap": "Les cinq premières lignes, requête exécutée sur MySQL 8."
    }
   },
   {
    "h": "Repérer les clients qui comptent",
    "p": [
     "Même logique côté clients, en ne gardant que les commandes livrées. Deux noms dominent : Euro+ Shopping Channel et Mini Gifts Distributors, avec plus de 580 000 dollars chacun. Le troisième est à 180 000.",
     "Perdre un de ces deux clients se verrait immédiatement."
    ],
    "m": {
     "file": "requetes.sql",
     "code": "WHERE orders.status = 'Shipped'\nGROUP BY customers.customerNumber, customers.customerName\nORDER BY chiffre_affaires DESC\nLIMIT 5;",
     "out": "| customerName                 | chiffre_affaires |\n| Euro+ Shopping Channel       |        668770.46 |\n| Mini Gifts Distributors Ltd. |        584188.24 |\n| Australian Collectors, Co.   |        180585.07 |\n| Muscle Machine Inc           |        177913.95 |\n| Dragon Souveniers, Ltd.      |        156251.03 |",
     "cap": "Fin de la requête et son résultat."
    }
   },
   {
    "h": "Faire travailler la base toute seule",
    "p": [
     "Certaines règles ne doivent pas dépendre de la vigilance de quelqu'un. Nous avons donc écrit des procédures, une fonction et trois déclencheurs.",
     "Celui-ci vérifie le stock avant chaque ligne de commande. Notre test en commande 10 000 d'un coup : la base refuse. Un autre garde la trace de chaque changement de statut."
    ],
    "m": {
     "file": "03_procedures_et_triggers.sql",
     "code": "CREATE TRIGGER Verification_Stock\nBEFORE INSERT ON orderdetails\nFOR EACH ROW\nBEGIN\n  IF (SELECT quantityInStock FROM products\n      WHERE productCode = NEW.productCode)\n     < NEW.quantityOrdered THEN\n    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT =\n      ' Stock insuffisant pour valider cette ligne.';\n  END IF;\nEND",
     "out": "ERROR 1644 (45000):  Stock insuffisant pour valider cette ligne.",
     "cap": "Le déclencheur, et sa réponse à une commande de 10 000 unités."
    }
   },
   {
    "h": "Lire la saison",
    "p": [
     "En Python, la même base raconte autre chose. Les ventes sont calmes toute l'année et s'envolent en fin d'année, avec deux pics en novembre 2003 et novembre 2004.",
     "Pour un responsable, la conséquence est pratique : le stock se prépare à l'automne."
    ],
    "m": {
     "img": "img/ventes_par_mois.jpg",
     "cap": "Évolution mensuelle des ventes, de 2003 à 2005."
    }
   },
   {
    "h": "Anticiper les ruptures",
    "p": [
     "Il reste à croiser avec les stocks. Le graphique classe les vingt références les plus basses. La BSA Gold Star n'a plus que 15 unités et la Ford Mustang 1968 en a 68.",
     "C'est la liste qu'on voudrait trouver sur son bureau avant les pics de novembre."
    ],
    "m": {
     "img": "img/ventes_stocks_faibles_top20.jpg",
     "cap": "Les vingt produits dont le stock est le plus bas."
    }
   }
  ],
  "photo": "img/photo_ventes.jpg"
 },
 {
  "k": "homicides",
  "t": "910 416 homicides américains analysés avec PySpark",
  "c": "Calcul distribué, master 1, groupe de quatre",
  "df": "Quarante-neuf années de données du FBI, et une question : quelles affaires n'ont jamais été résolues ?",
  "q": "Comment les homicides ont-ils évolué aux États-Unis de 1976 à 2024, et où les affaires restent-elles sans réponse ?",
  "role": "Projet encadré par Toufik Djebra. J'ai pris l'analyse exploratoire, à partir de la base nettoyée par l'équipe, et présenté les résultats à l'oral.",
  "res": [
   [
    "Homicides",
    "910 416"
   ],
   [
    "Non résolus",
    "29,1 %"
   ],
   [
    "Pic annuel",
    "24 274 en 1993"
   ],
   [
    "Pire taux de résolution",
    "40,1 % à DC"
   ]
  ],
  "lim": "La base recense ce que les polices ont déclaré. Une affaire sans auteur connu est comptée comme non résolue, même si elle a pu l'être plus tard. Le regroupement des affaires froides a été fait par d'autres membres du groupe.",
  "tl": [
   "PySpark",
   "Google Colab",
   "Agrégations",
   "Fonctions de fenêtre",
   "matplotlib"
  ],
  "repo": "https://github.com/awatifbechir14-blip/pyspark-homicides-usa-analyse-exploratoire",
  "s": [
   {
    "h": "Mesurer l'ampleur",
    "p": [
     "La base pèse plus de 300 Mo et compte 910 416 lignes, une par victime. Je travaille avec PySpark, qui répartit les calculs au lieu de tout charger d'un bloc dans un tableau.",
     "Le premier chiffre donne le ton : 265 252 affaires n'ont pas d'auteur identifié. C'est près de trois sur dix."
    ],
    "m": {
     "file": "projetpyspark_part2, Google Colab",
     "code": "total       = df.count()\nnon_resolus = df.filter(F.col('IsUnsolved') == True).count()\nresolus     = total - non_resolus",
     "out": "BILAN GLOBAL - 1976 à 2024\n  Total homicides       : 910,416\n  Affaires résolues     : 645,164  (70.86%)\n  Affaires non résolues : 265,252  (29.14%)",
     "cap": "Bilan affiché par mon carnet Colab."
    }
   },
   {
    "h": "Suivre les années",
    "p": [
     "Je regroupe ensuite par année. La courbe monte jusqu'à 24 274 homicides en 1993, puis chute de 40 % en six ans.",
     "En 2020, elle repart d'un coup : 22 620 cas, contre 16 780 l'année d'avant. Les données ne disent pas pourquoi, mais la rupture est nette."
    ],
    "m": {
     "img": "img/hom_annees.jpg",
     "cap": "Nombre d'homicides par an, carnet Colab."
    }
   },
   {
    "h": "Regarder si les enquêtes aboutissent",
    "p": [
     "Le nombre de cas ne suffit pas. Le taux de résolution descend de 79 % en 1976 à environ 67 % au début des années 1990, au moment où les homicides sont les plus nombreux.",
     "Il reste bas pendant trente ans et remonte depuis 2020, jusqu'à 78 % en 2024."
    ],
    "m": {
     "img": "img/hom_taux.jpg",
     "cap": "Part des affaires résolues par an."
    }
   },
   {
    "h": "Descendre au niveau des États",
    "p": [
     "La Californie a le plus de cas, mais c'est aussi l'État le plus peuplé. Je compare donc les taux, en écartant les territoires de moins de 500 cas, trop petits pour être comparés.",
     "Le classement change. À Washington DC, seules 40 % des affaires sont résolues."
    ],
    "m": {
     "file": "projetpyspark_part2, Google Colab",
     "code": "df_etat.filter(F.col(\"total\") > 500) \\\n       .orderBy(F.col(\"taux_resolution\").asc()) \\\n       .show(5, truncate=False)",
     "out": "+--------------------+------+-----------+---------------+\n|State               |total |non_resolus|taux_resolution|\n+--------------------+------+-----------+---------------+\n|District of Columbia|10082 |6040       |40.1           |\n|New York            |63045 |28020      |55.6           |\n|Maryland            |24171 |9942       |58.9           |",
     "cap": "Trois premières lignes de la sortie."
    }
   },
   {
    "h": "Savoir qui sont les oubliés",
    "p": [
     "Je garde uniquement les affaires non résolues et je les regroupe par profil de victime. Les hommes noirs en représentent 127 209, soit près d'une sur deux.",
     "Pour les armes, une fonction de fenêtre classe chaque arme à l'intérieur de son État et ne garde que la première. Le résultat est le même partout : le pistolet."
    ],
    "m": {
     "file": "projetpyspark_part2, Google Colab",
     "code": "df.filter(F.col(\"IsUnsolved\") == True) \\\n  .groupBy(\"VicRace\", \"VicSex\") \\\n  .agg(F.count(\"*\").alias(\"nb_non_resolus\")) \\\n  .orderBy(F.col(\"nb_non_resolus\").desc()) \\\n  .show(5, truncate=False)",
     "out": "+-------+------+--------------+\n|VicRace|VicSex|nb_non_resolus|\n+-------+------+--------------+\n|Black  |Male  |127209        |\n|White  |Male  |86089         |\n|White  |Female|22832         |\n|Black  |Female|19317         |",
     "cap": "Affaires non résolues selon le profil de la victime."
    }
   },
   {
    "h": "Tout ramener sur une carte",
    "p": [
     "Pour l'oral, il fallait une image qui se comprenne sans tableau. La taille du cercle donne le nombre de cas, la couleur la part d'affaires non résolues.",
     "Le nord-est ressort tout de suite, avec Washington, New York et le Maryland."
    ],
    "m": {
     "img": "img/hom_carte.jpg",
     "cap": "Taux de non-résolution par État."
    }
   }
  ],
  "photo": "img/photo_homicides.jpg"
 },
 {
  "k": "reseaux",
  "t": "Réseaux sociaux et bien-être mental : 481 réponses analysées",
  "c": "Python et apprentissage automatique, master 1, en binôme",
  "df": "Le temps passé sur les réseaux est-il le vrai problème, ou la façon de s'en servir ?",
  "q": "Dans quelle mesure l'intensité d'usage et les comportements sont-ils associés au bien-être mental, et certains profils sont-ils plus vulnérables ?",
  "role": "J'ai fait la préparation des données, les statistiques descriptives et l'exploration visuelle. Ma binôme a pris les comportements à risque, la segmentation et le modèle.",
  "res": [
   [
    "Réponses",
    "481"
   ],
   [
    "Profils",
    "3"
   ],
   [
    "Bien classés",
    "89,7 %"
   ],
   [
    "À risque repérés",
    "24 sur 27"
   ]
  ],
  "lim": "Les réponses sont déclarées par les participants, surtout des étudiants. Le modèle prédit un score calculé à partir du même questionnaire. Ce sont des liens, pas des causes, et ce n'est pas un outil de diagnostic.",
  "tl": [
   "Python",
   "pandas",
   "seaborn",
   "scikit-learn",
   "KMeans",
   "Régression logistique"
  ],
  "repo": "https://github.com/awatifbechir14-blip/reseaux-sociaux-bien-etre-mental-python",
  "s": [
   {
    "h": "Remettre les réponses au propre",
    "p": [
     "Un questionnaire ouvert laisse passer plusieurs façons d'écrire la même chose. Pour le genre, NB, Non binary et Nonbinary étaient comptés à part. Je les ai réunis dans une seule catégorie.",
     "Sans ce nettoyage, chaque graphique par genre aurait été faux."
    ],
    "m": {
     "file": "projet_reseaux_sociaux_bien_etre_mental.ipynb",
     "code": "DF['genre'] = DF['genre'].replace({\n    'Female': 'Femme', 'Male': 'Homme',\n    'NB': 'Non-binaire', 'Non-binary': 'Non-binaire',\n    'Non binary': 'Non-binaire', 'Nonbinary': 'Non-binaire',\n    ...})\nprint(DF['genre'].value_counts())",
     "out": "Femme          263\nHomme          211\nNon-binaire      4\nAutre            3",
     "cap": "Extrait de mon carnet, code et résultat."
    }
   },
   {
    "h": "Rendre les réponses calculables",
    "p": [
     "Le temps d'écran était en toutes lettres, « Between 1 and 2 hours ». J'ai donné à chaque tranche une valeur en heures pour pouvoir faire des moyennes. Les plateformes, saisies en liste, sont devenues une colonne chacune.",
     "Résultat sur les plateformes : YouTube et Facebook touchent plus de 400 répondants sur 481, TikTok seulement 94."
    ],
    "m": {
     "img": "img/res_plateformes.jpg",
     "cap": "Nombre d'utilisateurs par plateforme dans l'échantillon."
    }
   },
   {
    "h": "Résumer des questions en scores",
    "p": [
     "Les questions se recoupent. Je les ai regroupées en quatre dimensions, l'attention, l'anxiété, l'estime de soi et la dépression, chacune étant la moyenne de ses questions sur une échelle de 1 à 5.",
     "Le score global permet ensuite de comparer. Les plus de 30 ans vont nettement mieux que les autres, dont les médianes se tiennent."
    ],
    "m": {
     "img": "img/res_age.jpg",
     "cap": "Score global selon l'âge. Plus il est haut, plus la personne va mal."
    }
   },
   {
    "h": "Comparer le temps et les comportements",
    "p": [
     "C'est la réponse à la question de départ. Se laisser distraire, se comparer aux autres et défiler sans but sont plus liés au score de dépression que le nombre d'heures.",
     "Le temps d'écran arrive cinquième sur six. Il compte, mais il n'est pas le premier signal. Cette partie a été menée par ma binôme."
    ],
    "m": {
     "img": "img/res_facteurs.jpg",
     "cap": "Corrélation de chaque facteur avec le score de dépression."
    }
   },
   {
    "h": "Faire apparaître des profils",
    "p": [
     "Une segmentation KMeans donne trois groupes. Le plus instructif compte 146 personnes : 2 h 50 d'écran par jour, et pourtant le score de dépression le plus élevé, 3,72 sur 5.",
     "Une alerte basée uniquement sur le temps d'écran serait passée à côté d'elles."
    ],
    "m": {
     "img": "img/res_profils.jpg",
     "cap": "Scores moyens des trois profils."
    }
   },
   {
    "h": "Tester une prédiction",
    "p": [
     "Dernière étape : une régression logistique apprend sur 384 réponses et se vérifie sur 97 autres. Elle classe correctement 89,7 % des personnes.",
     "Je regarde surtout l'erreur la plus grave, ne pas voir quelqu'un à risque. Cela arrive 3 fois sur 27."
    ],
    "m": {
     "img": "img/res_confusion.jpg",
     "cap": "Matrice de confusion sur les 97 réponses de test."
    }
   }
  ],
  "photo": "img/photo_reseaux.jpg"
 },
 {
  "k": "traduction",
  "t": "Pipeline de traduction français-anglais, modulaire et évalué",
  "c": "Architecture logicielle et MLOps, master 1, projet individuel",
  "df": "Une chaîne de traduction découpée en modules, du chargement des textes à la note de qualité.",
  "q": "Comment écrire un traitement qu'on puisse étendre sans tout casser, et dont on sache mesurer la qualité ?",
  "role": "Projet individuel : organisation des modules, intégration du modèle, évaluation et configuration de l'intégration continue.",
  "res": [
   [
    "Modules",
    "5"
   ],
   [
    "Formats lus",
    "JSON et CSV"
   ],
   [
    "Métriques",
    "BLEU et chrF"
   ],
   [
    "Style",
    "Black, 24 fichiers"
   ]
  ],
  "lim": "Le dépôt ne contient qu'un test minimal, qui ne vérifie pas encore la logique. Écrire de vrais tests pour la fabrique et le nettoyage est la prochaine étape.",
  "tl": [
   "Python",
   "HuggingFace",
   "BLEU",
   "chrF",
   "Programmation orientée objet",
   "GitHub Actions"
  ],
  "repo": "https://github.com/awatifbechir14-blip/ml_project",
  "s": [
   {
    "h": "Accepter plusieurs formats d'entrée",
    "p": [
     "Les textes peuvent arriver en JSON ou en CSV. Une fabrique regarde l'extension et renvoie le bon chargeur. Le reste du programme reçoit toujours le même tableau.",
     "Pour lire un nouveau format, on ajoute une classe et une condition dans la fabrique. Le nettoyage, la traduction et l'évaluation ne changent pas."
    ],
    "m": {
     "file": "src/loaders/loader_factory.py",
     "code": "if p.is_file():\n    ext = p.suffix.lower()\n    if ext == \".json\":\n        return JsonLoader(p.parent, pattern=p.name)\n    if ext == \".csv\":\n        return CSVLoader(p.parent, pattern=p.name)\n    raise ValueError(f\"Extension non supportée : {ext}\")",
     "out": "create(\"a.json\")  ->  JsonLoader\ncreate(\"a.csv\")   ->  CSVLoader",
     "cap": "La fabrique, et le chargeur renvoyé pour deux fichiers de test."
    }
   },
   {
    "h": "Nettoyer avant de traduire",
    "p": [
     "Une ligne sans traduction de référence ne peut pas être évaluée, elle est donc retirée. Les espaces en trop disparaissent aussi.",
     "Ce travail a sa propre classe, qui travaille sur une copie. Le tableau d'origine reste intact si l'on veut comparer."
    ],
    "m": {
     "file": "src/processors/data_processor.py",
     "code": "def clean(self) -> pd.DataFrame:\n    df = self.df.copy()\n    df = df.dropna(subset=[\"source\", \"reference\"])\n    df[\"source\"] = df[\"source\"].str.strip()\n    df[\"reference\"] = df[\"reference\"].str.strip()\n    return df",
     "out": "",
     "cap": "Le nettoyage, isolé dans sa propre classe."
    }
   },
   {
    "h": "Brancher un modèle pré-entraîné",
    "p": [
     "La traduction s'appuie sur opus-mt-fr-en, un modèle ouvert de l'université d'Helsinki. Je ne l'ai pas entraîné, je l'ai intégré.",
     "Son nom est un simple paramètre. Pour passer à une autre paire de langues, on change une chaîne de caractères."
    ],
    "m": {
     "file": "src/translators/translator.py",
     "code": "def translate_text(self, text: str) -> str:\n    inputs = self.tokenizer(text, return_tensors=\"pt\",\n                            truncation=True)\n    outputs = self.model.generate(**inputs, max_length=200)\n    return self.tokenizer.decode(outputs[0],\n                                 skip_special_tokens=True)",
     "out": "",
     "cap": "L'appel au modèle Helsinki-NLP/opus-mt-fr-en."
    }
   },
   {
    "h": "Noter le résultat",
    "p": [
     "Une traduction se juge par rapport à une référence humaine. J'utilise deux mesures : BLEU, qui compare des suites de mots, et chrF, qui compare des suites de caractères.",
     "La seconde pardonne mieux une terminaison différente. Les deux ensemble évitent de se fier à un seul chiffre."
    ],
    "m": {
     "file": "src/evaluators/evaluator.py",
     "code": "def compute_bleu(self):\n    bleu = corpus_bleu(self.hypotheses, [self.references])\n    return bleu.score\n\ndef compute_chrf(self):\n    chrf = corpus_chrf(self.hypotheses, [self.references])\n    return chrf.score",
     "out": "",
     "cap": "Les deux métriques, calculées avec sacrebleu."
    }
   },
   {
    "h": "Enchaîner et contrôler",
    "p": [
     "Un orchestrateur lance les étapes dans l'ordre et enregistre un fichier après chacune. Si la traduction finale surprend, on sait à quelle étape remonter.",
     "Un fichier d'intégration continue décrit les contrôles à lancer à chaque envoi : les tests et le format du code. Le format passe sur les 24 fichiers. La couverture de tests, elle, reste à écrire."
    ],
    "m": {
     "file": ".github/workflows/ci.yml, puis exécution locale",
     "code": "- name: Run tests\n  run: pytest\n- name: Check formatting\n  run: black --check .",
     "out": "1 passed in 0.05s\nAll done!\n24 files would be left unchanged.",
     "cap": "Commandes du workflow relancées le 31 décembre 2026."
    }
   }
  ],
  "photo": "img/photo_traduction.jpg"
 },
 {
  "k": "resnet",
  "t": "Versionner les données et le modèle d'un ResNet-18 avec DVC",
  "c": "MLOps et reproductibilité, master 1",
  "df": "Reprendre un projet de classification d'images et garder la trace des données et du modèle, pas seulement du code.",
  "q": "Un entraînement qui marche une fois ne sert à rien si l'on ne sait plus avec quelles images il a été fait. Comment le garder en mémoire sans remplir Git de gros fichiers ?",
  "role": "Le code de collecte et de classification vient du projet modèle de M. El-Nouty. Mon travail : l'adaptation, la collecte des données et tout le versionnage avec DVC.",
  "res": [
   [
    "Fichiers versionnés",
    "253"
   ],
   [
    "Poids du modèle",
    "44,8 Mo"
   ],
   [
    "Catégories",
    "4"
   ],
   [
    "Outil",
    "DVC"
   ]
  ],
  "lim": "Le stockage DVC est sur ma machine. Quelqu'un d'autre peut lire le code et les empreintes, mais il lui faudrait un stockage partagé pour récupérer les images et le modèle.",
  "tl": [
   "DVC",
   "Git",
   "Python",
   "PyTorch",
   "ResNet-18",
   "aiohttp"
  ],
  "repo": "https://github.com/awatifbechir14-blip/bidabi-clone-alone",
  "s": [
   {
    "h": "Partir d'un code existant, et le dire",
    "p": [
     "L'exercice s'appelle « Clone, Adapt, Create ». Je suis partie du dépôt de l'enseignant, que j'ai d'abord remis en état de marche sous Python 3.12 avec des dépendances à jour.",
     "L'historique Git garde chaque étape, de la mise à jour de l'environnement jusqu'à la version finale."
    ],
    "m": {
     "img": "img/dvc_commits.jpg",
     "cap": "Historique public du dépôt sur GitHub."
    }
   },
   {
    "h": "Collecter les images",
    "p": [
     "Les photos viennent d'OpenFoodFacts, une base ouverte de produits alimentaires. J'ai adapté la collecte à plusieurs catégories : pain, lait, beurre et champagne.",
     "Le script envoie jusqu'à dix requêtes à la fois et écarte les produits sans nom, sans catégorie ou sans photo."
    ],
    "m": {
     "file": "src/asyscrapper.py",
     "code": "CATEGORY = \"butter\"  # \"bread\", \"milk\", \"champagnes\", \"butter\"\nMAX_CONCURRENT_REQUESTS = 10\n\ndef is_valid_product(product):\n    required = [\"_id\", \"product_name\", \"categories_tags\"]\n    if not all(product.get(f) for f in required):\n        return False\n    return bool(get_best_image(product))",
     "out": "",
     "cap": "Catégories et filtre de la collecte, script du cours adapté."
    }
   },
   {
    "h": "Sortir les données de Git",
    "p": [
     "Git suit très bien du texte, beaucoup moins des centaines d'images. DVC prend le relais : le dossier d'images est stocké ailleurs, et Git ne garde qu'un fichier de quelques lignes.",
     "Ce fichier contient une empreinte. Si une seule image change, l'empreinte change aussi."
    ],
    "m": {
     "file": "data/raw.dvc",
     "code": "outs:",
     "out": "- md5: 2741c37cff2eb3fca4fb50dd9140b358.dir\n  size: 6541538\n  nfiles: 253\n  hash: md5\n  path: raw",
     "cap": "Tout ce que Git conserve des 253 fichiers collectés."
    }
   },
   {
    "h": "Faire pareil pour le modèle",
    "p": [
     "Les poids du ResNet-18 pèsent 45 Mo. Ils reçoivent le même traitement, dans le même dépôt.",
     "Chaque version du projet relie donc trois choses : le code, les images et le modèle qui en est sorti. Revenir en arrière ramène les trois ensemble."
    ],
    "m": {
     "file": "best_model_resnet18_finetuned.pth.dvc",
     "code": "outs:",
     "out": "- md5: 8a976ce0c14b674333379b645f111331\n  size: 44794763\n  hash: md5\n  path: best_model_resnet18_finetuned.pth",
     "cap": "La référence du modèle entraîné."
    }
   }
  ],
  "photo": "img/photo_resnet.jpg"
 },
 {
  "k": "crypto",
  "t": "Compression, cryptanalyse et session TLS en Python",
  "c": "Mathématiques du big data, master 2, travaux individuels",
  "df": "Compresser un texte au plus court, casser un chiffrement sans la clé, puis reconstruire ce qui protège une page web.",
  "q": "De combien de bits a-t-on vraiment besoin pour écrire une lettre, et que vaut un secret qu'on peut retrouver en comptant ?",
  "role": "Trois carnets individuels, chacun avec la méthode, le code, l'interprétation des résultats et une conclusion.",
  "res": [
   [
    "Efficacité de Huffman",
    "99,3 %"
   ],
   [
    "Gain face à 8 bits",
    "48,6 %"
   ],
   [
    "Clé retrouvée",
    "26 lettres sur 26"
   ],
   [
    "Contrôles TLS",
    "4 sur 4"
   ]
  ],
  "lim": "Les nombres utilisés sont petits, pour que chaque calcul reste lisible. Le but était de comprendre le mécanisme, pas de protéger de vraies données. Le chiffrement AES vient d'une bibliothèque.",
  "tl": [
   "Python",
   "Huffman",
   "Cryptanalyse",
   "RSA",
   "ECDSA",
   "TLS"
  ],
  "repo": "https://github.com/awatifbechir14-blip/tp-m2-bidabi-compression-et-cryptographie",
  "s": [
   {
    "h": "Compresser en comptant les lettres",
    "p": [
     "Dans un texte français de 2 051 lettres, le e revient 289 fois et certaines lettres une seule. Le codage de Huffman en profite : code court pour les lettres fréquentes, long pour les rares.",
     "Mon programme fusionne à chaque tour les deux groupes les plus légers, jusqu'à n'en avoir plus qu'un. Le e finit avec 3 bits, les lettres les plus rares avec 11."
    ],
    "m": {
     "img": "img/cry_arbre.jpg",
     "cap": "L'arbre construit par mon code. Appuyez pour l'agrandir."
    }
   },
   {
    "h": "Se comparer à la limite théorique",
    "p": [
     "L'entropie de Shannon fixe le minimum possible : 4,083 bits par lettre pour ce texte. Mon code atteint 4,113.",
     "C'est 99,3 % de l'optimum, et 48,6 % plus court que le codage habituel sur 8 bits."
    ],
    "m": {
     "file": "01_compression_codage_de_huffman.ipynb",
     "code": "bits = sum(eff[c] * len(codes[c]) for c in eff)\nL = bits / N",
     "out": "Bits Huffman = 8436 | code fixe 5 bits = 10255 | 8 bits = 16408\nL = 4.1131, H = 4.0833, efficacité H/L = 99.3%\nGain vs 5 bits = 17.7%, gain vs 8 bits = 48.6%",
     "cap": "Mesure sur le texte entier."
    }
   },
   {
    "h": "Attaquer un texte chiffré",
    "p": [
     "Deuxième carnet. Chaque lettre est remplacée par une autre, selon une clé secrète. Il existe 26! clés possibles, impossible de toutes les essayer.",
     "Mais les fréquences, elles, ne bougent pas. À gauche le texte chiffré, à droite le français : les deux profils se ressemblent. Le F du message est presque sûrement un e."
    ],
    "m": {
     "img": "img/cry_freq.jpg",
     "cap": "Fréquences des lettres : texte chiffré et français courant."
    }
   },
   {
    "h": "Retrouver le message sans la clé",
    "p": [
     "À partir de deux lettres, j'avance par déduction : les paires fréquentes, les mots d'une lettre, puis les mots presque lisibles. « Rour » ne peut être que « pour ».",
     "En cinq passes, les 26 lettres tombent. Je n'ouvre la vraie clé qu'à la fin, pour vérifier."
    ],
    "m": {
     "file": "02_chiffrement_monoalphabetique.ipynb",
     "code": "afficher(CHIFFRE, HYP, \"Étape 3\")",
     "out": "Étape 1 :  Pe SNC EBGB QX EQTTees IBssNOes EesNCTe\nÉtape 2 :  le SNC data ou donnees IassNOes desNCne\nÉtape 3 :  le SiC data ou donnees IassiOes desiCne\nÉtape 4 :  le big data ou donnees massives designe\n\nPermutation identique : True",
     "cap": "La même phrase, étape après étape. Les majuscules restent à trouver."
    }
   },
   {
    "h": "Reconstruire une session sécurisée",
    "p": [
     "Le troisième carnet monte ce qui se cache derrière le cadenas du navigateur. J'ai codé Diffie-Hellman, RSA et ECDSA avec leurs outils de base : test de primalité, Euclide étendu, exponentiation rapide.",
     "Ensuite, je les assemble en une session TLS simplifiée. Le client et le serveur tombent sur le même secret sans jamais l'échanger, puis le client vérifie à qui il parle."
    ],
    "m": {
     "file": "03_tls_diffie_hellman_rsa_ecdsa.ipynb",
     "code": "K_client = exp_rapide(B, a, p)\nK_server = exp_rapide(A, b, p)",
     "out": "Secret DH partagé K = 740915 (identique des deux côtés)\n1) Déchiffrement AES-GCM du vol serveur : OK\n2) Signature du certificat vérifiée : True\n3) CertificateVerify : True\n4) Finished serveur : True\nOctet modifié en transit -> rejeté : InvalidTag",
     "cap": "Contrôles de la session, sortie résumée."
    }
   }
  ],
  "photo": "img/photo_crypto.jpg"
 },
 {
  "k": "fraude",
  "t": "Détecteur de paiements frauduleux en Python orienté objet",
  "c": "Programmation épurée et machine learning, master 2, équipe de trois",
  "df": "Une application qui signale les paiements suspects et explique pourquoi, écrite pour être reprise par quelqu'un d'autre.",
  "q": "Comment repérer une fraude parmi des milliers de paiements, sans accuser à tort, et avec un code qu'on peut faire évoluer ?",
  "role": "Projet mené à trois. J'ai pris les données, les détecteurs à règles et le détecteur par apprentissage automatique.",
  "res": [
   [
    "Fraudes trouvées",
    "41 % à 52 %"
   ],
   [
    "Alertes justes",
    "81 % à 71 %"
   ],
   [
    "Tests, équipe",
    "142"
   ],
   [
    "Tests, ma partie",
    "49"
   ]
  ],
  "lim": "Les fraudes ont été inventées par nous, donc les résultats restent à vérifier sur de vraies données. Et une fraude ratée entre dans l'historique du client, ce qui peut cacher les suivantes.",
  "tl": [
   "Python",
   "Programmation orientée objet",
   "Principes SOLID",
   "scikit-learn",
   "LOF",
   "pytest"
  ],
  "repo": "",
  "s": [
   {
    "h": "Créer des données crédibles",
    "p": [
     "Nous avons préféré générer nos paiements plutôt que de prendre un jeu public, pour savoir exactement où sont les fraudes. Mon générateur en crée 5 000, pour 30 clients, avec 20 fraudes de cinq types.",
     "J'y ai glissé des pièges honnêtes, comme un ordinateur à 1 200 euros ou un voyage. Un détecteur qui crie à chaque achat inhabituel se ferait tout de suite repérer."
    ],
    "m": {
     "img": "img/fra_donnees.jpg",
     "cap": "Les données du projet, diapositive de notre soutenance."
    }
   },
   {
    "h": "Réécrire pour pouvoir ajouter",
    "p": [
     "Ma première version tenait dans une seule classe, avec un if par type de détecteur. Elle marchait, mais chaque nouvelle règle obligeait à la rouvrir.",
     "Dans la version finale, chaque règle a sa classe et la même méthode analyser. Un montant au-dessus de 1 000 euros, plus de quatre paiements en dix minutes, un pays jamais visité : trois règles, trois classes."
    ],
    "m": {
     "img": "img/fra_avant_apres.jpg",
     "cap": "Le même détecteur, avant et après la réécriture."
    }
   },
   {
    "h": "Ajouter un modèle qui apprend seul",
    "p": [
     "Certaines fraudes ne franchissent aucun seuil. Pour elles, j'ai ajouté un modèle LOF. Il compare chaque paiement à ses vingt voisins les plus proches et signale celui qui est isolé.",
     "Sur six modèles comparés, il trouvait le plus de fraudes, 62 % contre 39 % pour l'Isolation Forest. Son poids est limité : seul, il ne peut pas déclencher d'alerte."
    ],
    "m": {
     "img": "img/fra_lof.jpg",
     "cap": "Le détecteur LOF, branché sans modifier le reste du programme."
    }
   },
   {
    "h": "Suivre un cas du début à la fin",
    "p": [
     "Chloé paie 267,52 euros. Montant, rythme, heure et pays sont normaux. Avec les règles seules, le score s'arrête à 0,40 et le paiement passe.",
     "Le modèle ajoute 0,30. Le total dépasse le seuil de 0,50, et l'alerte affiche ses raisons."
    ],
    "m": {
     "img": "img/fra_exemple.jpg",
     "cap": "Analyse complète du paiement T04367."
    }
   },
   {
    "h": "Mesurer le gain, et son prix",
    "p": [
     "Je teste sur dix fichiers que le réglage n'avait jamais vus. Les fraudes trouvées passent de 82 à 104 sur 200.",
     "En échange, les fausses alertes montent de 19 à 43. L'équipe a retenu cette version, parce qu'une fraude ratée coûte plus cher qu'une vérification inutile."
    ],
    "m": {
     "img": "img/fra_resultats.jpg",
     "cap": "Rappel et précision, avant et après l'ajout du modèle."
    }
   }
  ],
  "photo": "img/photo_fraude.jpg"
 },
 {
  "k": "apd",
  "t": "Aide au développement et croissance dans 54 pays africains",
  "c": "Économétrie de panel, master 2, groupe de trois",
  "df": "Dons, prêts et annulations de dette ont-ils le même effet sur la croissance ?",
  "q": "On parle souvent de l'aide au développement comme d'un bloc. Un don et un prêt produisent-ils vraiment les mêmes effets ?",
  "role": "Projet encadré par Mahdi Fawaz. Je suis chargée de la collecte, du nettoyage et de la fusion des données. L'estimation se fait avec le reste du groupe.",
  "res": [
   [
    "Base finale",
    "1 486 lignes"
   ],
   [
    "Pays",
    "54"
   ],
   [
    "Période",
    "1996 à 2023"
   ],
   [
    "Sources",
    "3"
   ]
  ],
  "lim": "Le projet est en cours. L'aide va souvent aux pays qui vont mal, ce qui peut masquer son effet : c'est la prochaine difficulté à traiter.",
  "tl": [
   "Python",
   "pandas",
   "OCDE DAC2A",
   "Banque mondiale",
   "UCDP/PRIO",
   "Effets fixes"
  ],
  "repo": "",
  "s": [
   {
    "h": "Récupérer les flux d'aide",
    "p": [
     "Je télécharge les données de l'OCDE directement depuis Python : plus de 1,6 million de lignes, tous types d'aide confondus. J'en garde trois, les dons, les prêts et les allègements de dette.",
     "Un filtre retire les totaux par groupe de donateurs. Sans lui, la même aide serait comptée deux fois."
    ],
    "m": {
     "file": "Projet_econometrie_M2.ipynb",
     "code": "types_voulus = {\n    'ODA grants, disbursements': 'grants',\n    'ODA Loans, net disbursements': 'loans',\n    'Net debt relief': 'debt_relief',\n}",
     "out": "  iso3  year  debt_relief  grants  loans\n0  AGO  1996        13.85  280.63  84.36\n1  AGO  1997        13.67  228.47  55.95\n2  AGO  1998        11.39  202.46  67.41\n54 pays",
     "cap": "Premières lignes après le tri, ici pour l'Angola."
    }
   },
   {
    "h": "Faire parler trois sources entre elles",
    "p": [
     "La croissance vient de la Banque mondiale et les conflits de la base UCDP/PRIO. Aucune n'écrit les noms de pays comme les autres.",
     "Je convertis donc tout en codes ISO à trois lettres et je vérifie qu'aucun pays n'est perdu. La fusion exige ensuite une seule ligne par pays et par année, sinon elle s'arrête."
    ],
    "m": {
     "file": "Projet_econometrie_M2.ipynb",
     "code": "df_final = df_aid_pivot.merge(df_wdi, on=['iso3', 'year'],\n                 how='inner', validate='one_to_one')\ndf_final = df_final.merge(df_conflict_final,\n                 on=['iso3', 'year'],\n                 how='left', validate='one_to_one')",
     "out": "Non convertis : []\nNombre de doublons pays/année : 0",
     "cap": "La fusion et ses deux contrôles."
    }
   },
   {
    "h": "Regarder les trous en face",
    "p": [
     "Un panel complet n'existe pas. L'investissement manque dans 20,5 % des lignes, et six pays n'en ont aucune valeur.",
     "Pour la dette, l'absence a un sens : pas d'allègement cette année-là. Je mets zéro. Pour l'investissement, je laisse le vide, parce que le remplir reviendrait à inventer."
    ],
    "m": {
     "file": "Projet_econometrie_M2.ipynb",
     "code": "print((df_final.isna().sum() / len(df_final) * 100).round(1))",
     "out": "debt_relief                    25.6\nloans                           1.3\ncroissance_pib_hab              2.6\ninvestissement_pib             20.5\nouverture_commerciale          15.3\nrente_ressources_naturelles    10.2",
     "cap": "Part de valeurs manquantes par variable, en %."
    }
   },
   {
    "h": "Préparer des variables comparables",
    "p": [
     "Cent millions de dollars ne pèsent pas pareil au Nigeria et aux Comores. Je rapporte donc l'aide au PIB de chaque pays, puis je la décale d'un an pour regarder l'effet après le versement.",
     "La matrice de corrélation vérifie que les variables ne se répètent pas. La plus forte, 0,51, relie dons et allègements de dette."
    ],
    "m": {
     "img": "img/apd_corr.jpg",
     "cap": "Corrélations entre les variables explicatives."
    }
   },
   {
    "h": "Première estimation",
    "p": [
     "Le test de Hausman oriente vers des effets fixes, qui comparent chaque pays à lui-même dans le temps. Aucune des trois formes d'aide n'a d'effet significatif à ce stade.",
     "C'est un résultat provisoire. Il montre surtout que l'effet, s'il existe, ne se voit pas d'une année sur l'autre."
    ],
    "m": {
     "file": "Projet_econometrie_M2.ipynb",
     "code": "model_fe_final = PanelOLS(y, X, entity_effects=True,\n                          time_effects=True)",
     "out": "Statistique de Hausman : 116.8391   P-value : 0.0000\n\n                          coefficient  p_value  significatif_5%\ngrants_pct_pib_lag1           -0.0452   0.5426            False\nloans_pct_pib_lag1            -0.0740   0.3391            False\ndebt_relief_pct_pib_lag1       0.0479   0.5087            False",
     "cap": "Estimation sur 1 049 observations et 48 pays."
    }
   }
  ],
  "photo": "img/photo_apd.jpg"
 },
 {
  "k": "arkanoid",
  "t": "Arkanoid, un jeu programmé avec Processing",
  "c": "Programmation impérative, première année de licence, 2023",
  "df": "Une balle, une raquette, un personnage en cage. 493 lignes de code, et vous pouvez y jouer ici.",
  "q": "Comment faire tenir un jeu entier, avec ses règles, son dessin, ses sons et ses écrans, dans un programme qui se répète des dizaines de fois par seconde ?",
  "role": "Devoir individuel de première année. L'énoncé découpait le jeu en étapes. J'ai été aidée par une professeure qui m'expliquait ce que je ne comprenais pas, et je l'ai signalé dans l'en-tête de mon code.",
  "res": [
   [
    "Lignes de code",
    "493"
   ],
   [
    "États du jeu",
    "3"
   ],
   [
    "Par touche",
    "10 points"
   ],
   [
    "Rendu",
    "février 2023"
   ]
  ],
  "lim": "Le jeu n'a pas de briques : la fonction existe dans mon code, mais elle est vide. Le rebond sur la cage est approximatif, il faut relancer le programme après une partie perdue, et les images sont relues à chaque passage de la boucle, ce qui ralentit le jeu.",
  "tl": [
   "Processing",
   "Programmation impérative",
   "Fonctions",
   "Boucle de rendu",
   "Collisions",
   "Trigonométrie"
  ],
  "repo": "",
  "s": [
   {
    "h": "Le jeu, à essayer",
    "p": [
     "La balle rebondit sur les murs, la raquette et la cage. Toucher la cage rapporte 10 points. Si la balle passe sous la raquette, la partie est finie et le score repart à zéro.",
     "La vidéo montre mon programme d'origine. Le bouton Jouer lance les mêmes règles, réécrites en JavaScript pour votre navigateur."
    ],
    "m": {
     "vif": "ark",
     "cap": "Mon jeu en marche, filmé en janvier 2023."
    }
   },
   {
    "h": "Découper le jeu en trois états",
    "p": [
     "Processing appelle la fonction draw() en boucle. Tout le jeu passe donc par elle, y compris l'attente et la fin de partie.",
     "J'utilise une variable, etat, qui vaut INIT, GO ou OVER. La balle n'avance que dans l'état GO. La touche espace lance la partie."
    ],
    "m": {
     "file": "Arkanoid.pde, la boucle",
     "code": "void draw() {\n  afficheJeu();\n  if (etat == INIT) {\n    afficheEcran(\"GET READY\");\n  } else if (etat == GO) {\n    deplaceBalle();\n    rebondMurs();\n    rebondRaquette();\n    rebondBoss(x1, y1, newBalleX, newBalleY);\n    miseAJourBalle();\n  } else if (etat == OVER) {\n    afficheEcran(\"GAME OVER\");\n  }\n}",
     "out": "",
     "cap": "Toute la partie tient dans ces quelques lignes, chacune renvoie à une fonction."
    }
   },
   {
    "h": "Dessiner le personnage avec des formes simples",
    "p": [
     "Le personnage n'est pas une image. Ce sont trois triangles, des ellipses, un rectangle et un quadrilatère, placés à la main avec leurs coordonnées.",
     "L'ordre compte : ce qui est dessiné en dernier passe devant. La tête vient après les oreilles, les pupilles après les yeux. Je réduis ensuite le tout de moitié pour le faire entrer dans la cage."
    ],
    "m": {
     "img": "img/ark_boss.jpg",
     "cap": "À gauche, le dessin seul, tracé à partir des coordonnées de mon code. À droite, dans le jeu."
    }
   },
   {
    "h": "Faire partir la balle",
    "p": [
     "La balle démarre avec un angle au hasard, toujours vers le haut, entre 45 degrés à gauche et 45 degrés à droite.",
     "Le cosinus et le sinus transforment cet angle en deux vitesses, une horizontale et une verticale. La balle va ainsi à la même allure dans toutes les directions."
    ],
    "m": {
     "file": "Arkanoid.pde, le départ",
     "code": "float angle = random(5*PI/4, 7*PI/4);\nballeVx = balleVitesse * cos(angle);\nballeVy = balleVitesse * sin(angle);",
     "out": "",
     "cap": "Dans Processing, l'axe vertical descend : un sinus négatif fait donc monter la balle."
    }
   },
   {
    "h": "Rebondir sur un mur",
    "p": [
     "Pour rebondir sur un mur vertical, il suffit d'inverser la vitesse horizontale. Mais si la balle a déjà dépassé le mur, elle resterait coincée dedans et vibrerait.",
     "Je la replace donc exactement au bord avant de continuer."
    ],
    "m": {
     "file": "Arkanoid.pde, les murs",
     "code": "if (newBalleX > (maxX - balleD/2) || newBalleX < (minX + balleD/2)) {\n  balleVx = balleVx * -1;\n  soundMur.play();\n  if (newBalleX > (maxX - balleD/2)) {\n    newBalleX = maxX - balleD/2;\n  } else {\n    newBalleX = minX + balleD/2;\n  }\n}",
     "out": "",
     "cap": "Le test tient compte du rayon de la balle, pas seulement de son centre."
    }
   },
   {
    "h": "Ne pas traverser la raquette",
    "p": [
     "La balle avance de 10 pixels à chaque image. Elle peut donc être au-dessus de la raquette à une image et en dessous à la suivante, sans jamais la toucher.",
     "La solution est de comparer deux positions : avant, elle était au-dessus ; maintenant, elle est passée dessous, et elle est bien entre les deux bords. Alors elle a touché."
    ],
    "m": {
     "file": "Arkanoid.pde, la raquette",
     "code": "if (balleY <= raquetteY - balleD/2 - raquetteH/2\n    && newBalleY >= raquetteY - balleD/2 - raquetteH/2\n    && newBalleX <= raquetteX + raquetteL/2\n    && newBalleX >= raquetteX - raquetteL/2) {\n  newBalleY = raquetteY - balleD/2 - raquetteH/2;\n  balleVy = balleVy * -1;\n  soundRaquette.play();\n}",
     "out": "",
     "cap": "Quatre conditions, toutes nécessaires."
    }
   }
  ],
  "photo": "img/photo_arkanoid.jpg"
 },
 {
  "k": "euclide",
  "t": "La théorie des proportions dans les Éléments d'Euclide",
  "c": "Mémoire de mathématiques, deuxième année de licence, 2023",
  "df": "Retrouver le résultat de Thalès sans aucun nombre, seulement en comparant des aires. Un mémoire de 14 pages, avec une figure à manipuler.",
  "q": "Comment Euclide pouvait-il parler de rapports entre des longueurs, alors que les nombres réels n'existaient pas ?",
  "role": "Mémoire individuel, écrit en LaTeX et rendu en décembre 2023. Il porte sur les livres V et VI. La démonstration suit une version publiée par l'académie de Versailles, que j'ai détaillée étape par étape.",
  "res": [
   [
    "Mémoire",
    "14 pages"
   ],
   [
    "Livres étudiés",
    "V et VI"
   ],
   [
    "Rapports démontrés",
    "3"
   ],
   [
    "Nombre d'or",
    "1,618"
   ]
  ],
  "lim": "Je me suis appuyée surtout sur des sources en ligne, pas sur une édition commentée du texte d'Euclide. La démonstration ne traite que le sens direct : la réciproque est énoncée, pas démontrée.",
  "tl": [
   "Géométrie",
   "Démonstration",
   "Histoire des mathématiques",
   "LaTeX"
  ],
  "repo": "",
  "src": [
   [
    "Le livre V, édition commentée de D. Joyce",
    "https://mathcs.clarku.edu/~djoyce/elements/bookV/bookV.html"
   ],
   [
    "Le livre VI, proposition 1, Clay Mathematics Institute",
    "https://www.claymath.org/library/historical/euclid/files/elem.6.1.html"
   ]
  ],
  "s": [
   {
    "h": "Dire que deux rapports sont égaux, sans calculer",
    "p": [
     "Le livre V, inspiré des travaux d'Eudoxe, ne définit pas un rapport comme un nombre. Il dit quand deux rapports sont les mêmes. On multiplie la première et la troisième grandeur par un entier m, la deuxième et la quatrième par un entier n, et on compare.",
     "Si les deux comparaisons donnent toujours le même signe, quels que soient m et n, les rapports sont égaux. L'intérêt est que cela marche même pour des longueurs sans mesure commune, comme le côté d'un carré et sa diagonale."
    ],
    "m": {
     "file": "Livre V, définition 5",
     "code": "A = 3, B = 2, C = 6, D = 4\nA/B = C/D  si, pour tous m et n,\nmA et nB se comparent comme mC et nD",
     "out": "m  n     mA ? nB      mC ? nD\n1  1      3 > 2        6 > 4\n1  2      3 < 4        6 < 8\n2  3      6 = 6       12 = 12\n2  4      6 < 8       12 < 16\n3  4      9 > 8       18 > 16",
     "cap": "Exemple numérique ajouté pour cette page. Cinq essais illustrent la règle, ils ne la prouvent pas."
    }
   },
   {
    "h": "Passer aux aires",
    "p": [
     "La première proposition du livre VI relie les longueurs aux surfaces : deux triangles de même hauteur sont entre eux comme leurs bases. Si une base est deux fois plus longue, l'aire est deux fois plus grande.",
     "C'est l'outil de tout le mémoire. Il permet de remplacer un rapport de longueurs par un rapport d'aires, puis de revenir."
    ],
    "m": {
     "img": "img/euc_bases.jpg",
     "cap": "Même hauteur : le rapport des aires est celui des bases."
    }
   },
   {
    "h": "La figure à manipuler",
    "p": [
     "Dans un triangle ABC, on trace une droite DE parallèle à BC, puis les segments DC et BE. Les triangles BDC et BEC ont la même base, BC. Comme DE est parallèle à BC, ils ont aussi la même hauteur, donc la même aire.",
     "Déplacez la droite, puis le sommet. Les deux aires changent, mais restent égales entre elles, et les trois rapports restent égaux aussi."
    ],
    "m": {
     "vif": "euclide",
     "cap": "Figure refaite pour cette page. Les aires et les rapports sont calculés à partir des points affichés."
    }
   },
   {
    "h": "De l'égalité des aires à celle des longueurs",
    "p": [
     "On retire ces deux aires égales du grand triangle. Il reste ADC et AEB, qui ont donc la même aire eux aussi.",
     "ADC et ABC partagent la même hauteur issue de C, donc leurs aires sont entre elles comme AD et AB. De l'autre côté, AEB et ABC sont entre elles comme AE et AC. Les deux rapports sont égaux."
    ],
    "m": {
     "file": "La démonstration",
     "code": "aire(BDC) = aire(BEC)\naire(ADC) = aire(ABC) - aire(BDC)\naire(AEB) = aire(ABC) - aire(BEC)\ndonc  aire(ADC) = aire(AEB)\n\naire(ADC) / aire(ABC) = AD / AB\naire(AEB) / aire(ABC) = AE / AC",
     "out": "AD / AB = AE / AC",
     "cap": "Le cœur du mémoire : aucune longueur n'a été mesurée."
    }
   },
   {
    "h": "Le troisième rapport",
    "p": [
     "Il manque DE sur BC. On trace la hauteur AK, qui coupe DE en L et partage le triangle en deux.",
     "Le même raisonnement s'applique de chaque côté : DL sur BK et LE sur KC valent tous les deux AL sur AK. En réunissant les deux morceaux, on obtient DE sur BC, et les trois rapports sont égaux."
    ],
    "m": {
     "img": "img/euc_hauteur.jpg",
     "cap": "La hauteur AK ramène le problème à deux triangles plus simples."
    }
   },
   {
    "h": "Une ouverture : le nombre d'or",
    "p": [
     "Euclide définit aussi une façon particulière de couper un segment : le tout est au grand morceau ce que le grand est au petit.",
     "Ce rapport vaut environ 1,618. C'est le nombre d'or, et il ne vient ici que d'une proportion."
    ],
    "m": {
     "img": "img/euc_or.jpg",
     "cap": "Le tout sur a, et a sur b : le même rapport."
    }
   }
  ],
  "photo": "img/photo_euclide.jpg"
 }
];
