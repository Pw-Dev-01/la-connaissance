window.courseCatalog = [
// BRANCHE 1 — ACTUALITÉ IA DÉCEMBRE 2026
{
  id: 'actualite-ia-122026',
  sortYear: false,
  title: 'Actualité IA : décembre 2026',
  note: 'Six chapitres suivent les annonces et publications documentées du 1er au 7 décembre 2026. Les dates correspondent aux publications des organismes cités. Les déclarations des entreprises sont présentées comme telles et ne sont pas assimilées à des évaluations indépendantes. Cette synthèse est arrêtée au 7 décembre 2026.',
  chapters: [
    {
      id: 'ia-actualite-2026-12-01-partenariat-openai-aws',
      title: '01 décembre 2026 — OpenAI et AWS élargissent leur partenariat',
      field: 'Actualité IA · Infrastructures cloud et déploiement',
      summary: 'Étudier pourquoi les partenariats entre fournisseurs de modèles et opérateurs cloud sont importants pour entraîner, héberger et distribuer des services d’intelligence artificielle.',
      lesson: {
        sections: [
          'Le 1er décembre 2026, OpenAI a publié une annonce relative à l’élargissement de son partenariat avec Amazon Web Services à l’occasion de re:Invent. La publication officielle confirme l’existence de cette annonce et son rattachement à la coopération entre les deux entreprises. Pour analyser correctement ce type d’accord, il faut distinguer les éléments annoncés publiquement des détails contractuels ou techniques qui ne sont pas nécessairement rendus publics.',
          'Un fournisseur cloud met à disposition des ressources informatiques accessibles à distance : processeurs, accélérateurs, mémoire, stockage, réseaux et logiciels d’administration. Les modèles d’IA modernes peuvent demander de grandes quantités de calcul pendant leur entraînement, puis des ressources disponibles en continu pour répondre aux utilisateurs. Le cloud permet d’ajuster la capacité utilisée, mais ne supprime ni les coûts énergétiques, ni les contraintes de disponibilité, ni les enjeux de sécurité.',
          'Un partenariat commercial ne prouve pas à lui seul qu’un modèle est plus performant. Il peut concerner l’infrastructure, la distribution, les services aux entreprises ou les outils destinés aux développeurs. Pour comparer deux systèmes, il faut des mesures précises : qualité sur des tâches définies, latence, coût par requête, disponibilité, sécurité et consommation de ressources. Les annonces commerciales doivent donc être lues en séparant les faits contractuels confirmés des bénéfices attendus.'
        ],
        example: {
          statement: 'Une équipe doit exécuter un entraînement nécessitant une capacité de calcul importante pendant une période limitée. Pourquoi une infrastructure cloud peut-elle être pertinente ?',
          calculation: 'Il faut comparer le coût total de la capacité réservée, du stockage, du transfert de données, de la maintenance et de l’exploitation avec celui d’une infrastructure détenue directement. Aucun résultat chiffré ne peut être calculé sans connaître ces paramètres.',
          answer: 'Le cloud peut permettre de mobiliser temporairement une capacité importante sans acheter immédiatement tous les équipements. Il ne garantit pas automatiquement une économie : le résultat dépend de la durée, du taux d’utilisation, du prix des ressources et des transferts de données.'
        },
        exercise: {
          question: 'Pourquoi une annonce de partenariat cloud ne suffit-elle pas à démontrer qu’un modèle d’IA est meilleur ?',
          answer: 'Parce qu’un partenariat décrit une coopération commerciale ou technique, tandis que la qualité d’un modèle doit être mesurée sur des tâches et des critères définis.'
        },
        exercises: [
          {
            question: 'Quelle entreprise est citée avec OpenAI dans l’annonce du 1er décembre 2026 ?',
            answer: 'Amazon Web Services (AWS).'
          },
          {
            question: 'Cite trois ressources informatiques généralement proposées par un fournisseur cloud.',
            answer: 'Par exemple : processeurs ou accélérateurs, mémoire, stockage et réseau.'
          },
          {
            question: 'Quel indicateur peut aider à comparer le coût d’utilisation de deux modèles ?',
            answer: 'Le coût par requête ou par unité de sortie, à condition de comparer des tâches et des niveaux de qualité équivalents.'
          }
        ],
        sources: [
          { title: 'OpenAI — OpenAI and AWS expand partnership at re:Invent, 1 December 2026', url: 'https://openai.com/index/openai-aws-reinvent-2026/' }
        ]
      }
    },
    {
      id: 'ia-actualite-2026-12-02-dots',
      title: '02 décembre 2026 — Extension de la disponibilité de Dots dans ChatGPT',
      field: 'Actualité IA · Agents et assistants numériques',
      summary: 'Comprendre la différence entre un assistant conversationnel et un agent capable de poursuivre des tâches à travers plusieurs étapes et outils.',
      lesson: {
        sections: [
          'Le 2 décembre 2026, OpenAI a annoncé que Dots devenait disponible avec ChatGPT Plus dans le monde entier. La présentation officielle décrit Dots comme un assistant proactif destiné à traiter des tâches du quotidien et à travailler avec des applications connectées. Cette description est celle de l’éditeur : elle ne signifie pas que toutes les applications, tous les pays ou toutes les actions sont nécessairement pris en charge dans chaque configuration.',
          'Un agent logiciel se distingue d’un simple échange de questions-réponses par sa capacité à poursuivre un objectif en plusieurs étapes. Il peut, selon les autorisations accordées, consulter des informations, préparer une action, utiliser un outil et vérifier le résultat. Cette autonomie doit rester encadrée : l’utilisateur doit connaître les accès accordés, les actions permises et les étapes qui nécessitent une confirmation.',
          'Les risques principaux concernent les erreurs d’interprétation, les informations incomplètes, les accès excessifs et les actions réalisées sur la base de contenus non fiables. Une bonne conception applique le principe du moindre privilège : l’agent ne reçoit que les autorisations indispensables. Les actions importantes doivent être explicables, réversibles lorsque c’est possible et soumises à validation humaine lorsque leur conséquence le justifie.'
        ],
        example: {
          statement: 'Un agent doit préparer un résumé de plusieurs documents puis proposer un courriel, sans l’envoyer.',
          calculation: 'Le processus peut être décomposé en quatre étapes : accéder aux documents autorisés, extraire les informations utiles, rédiger le brouillon, puis présenter le brouillon à l’utilisateur pour validation.',
          answer: 'L’agent peut automatiser la préparation et la rédaction, mais l’envoi reste bloqué tant que l’utilisateur ne l’a pas explicitement autorisé.'
        },
        exercise: {
          question: 'Pourquoi faut-il limiter les permissions accordées à un agent logiciel ?',
          answer: 'Pour réduire les conséquences possibles d’une erreur, d’une mauvaise interprétation ou d’un accès non nécessaire.'
        },
        exercises: [
          {
            question: 'À quelle date OpenAI a-t-elle annoncé l’extension mondiale de Dots à ChatGPT Plus ?',
            answer: 'Le 2 décembre 2026.'
          },
          {
            question: 'Quelle différence générale existe entre un chatbot classique et un agent logiciel ?',
            answer: 'Un agent peut enchaîner des étapes et utiliser des outils pour atteindre un objectif, dans les limites de ses permissions.'
          },
          {
            question: 'Que signifie le principe du moindre privilège ?',
            answer: 'Accorder uniquement les permissions nécessaires à la tâche, et aucune permission supplémentaire.'
          }
        ],
        sources: [
          { title: 'OpenAI — Bringing dots to more people in ChatGPT, 2 December 2026', url: 'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/' }
        ]
      }
    },
    {
      id: 'ia-actualite-2026-12-03-mesure-alignement',
      title: '03 décembre 2026 — Mesurer l’alignement des modèles',
      field: 'Actualité IA · Évaluation, sécurité et alignement',
      summary: 'Découvrir pourquoi l’alignement ne se résume pas à un score unique et pourquoi les évaluations doivent couvrir plusieurs situations.',
      lesson: {
        sections: [
          'Le 3 décembre 2026, OpenAI a publié un article intitulé « How we measure alignment ». Le sujet porte sur la manière de mesurer l’alignement. Dans le domaine de l’IA, ce terme désigne l’effort visant à faire en sorte que le comportement d’un système respecte des objectifs, des règles et des attentes humaines définis. Il ne s’agit pas d’une propriété simple que l’on pourrait certifier par un seul test.',
          'Une évaluation sérieuse combine plusieurs méthodes : jeux de tests contrôlés, scénarios adversariaux, analyse des réponses, tests de robustesse et observation du comportement dans des contextes variés. Chaque méthode a des limites. Un modèle peut réussir un jeu de tests et échouer dans une situation nouvelle, ou produire une réponse acceptable dans un contexte mais inadaptée dans un autre.',
          'Il faut aussi distinguer la performance mesurée de la sécurité en situation réelle. Les résultats dépendent du choix des questions, des critères de notation, des évaluateurs et des versions du modèle. Une publication méthodologique permet de comprendre les critères retenus, mais ne doit pas être interprétée comme une garantie absolue de comportement. Les évaluations doivent être répétées à mesure que le modèle, ses outils et ses usages évoluent.'
        ],
        example: {
          statement: 'Un modèle obtient un bon résultat à un test de sécurité composé de 100 questions. Peut-on conclure qu’il est sûr dans toutes les situations ?',
          calculation: 'Le test ne couvre qu’un échantillon de situations. Même un résultat parfait sur 100 questions ne prouve pas un résultat parfait sur l’ensemble des usages possibles.',
          answer: 'Non. Le test apporte un indice limité à son périmètre. Il faut diversifier les scénarios, examiner les erreurs et compléter les tests par une surveillance et des mécanismes de contrôle adaptés.'
        },
        exercise: {
          question: 'Pourquoi l’alignement ne peut-il pas être résumé par un seul score ?',
          answer: 'Parce que le comportement attendu dépend de nombreux contextes et dimensions, et qu’un score unique masque les limites et les types d’erreurs.'
        },
        exercises: [
          {
            question: 'Quel est le titre de la publication d’OpenAI du 3 décembre 2026 consacrée à ce sujet ?',
            answer: '« How we measure alignment ».'
          },
          {
            question: 'Cite deux méthodes utilisées pour évaluer un système d’IA.',
            answer: 'Par exemple : des jeux de tests contrôlés et des scénarios adversariaux.'
          },
          {
            question: 'Que démontre un bon score sur un jeu de tests limité ?',
            answer: 'Il montre que le système a obtenu de bons résultats sur le périmètre testé, mais ne garantit pas son comportement dans toutes les situations.'
          }
        ],
        sources: [
          { title: 'OpenAI — How we measure alignment, 3 December 2026', url: 'https://openai.com/index/how-we-measure-alignment/' }
        ]
      }
    },
    {
      id: 'ia-actualite-2026-12-04-courbes-perte',
      title: '04 décembre 2026 — Courbes de perte et progression des modèles',
      field: 'Actualité IA · Pré-entraînement et lois de mise à l’échelle',
      summary: 'Expliquer la fonction de perte, les courbes de pré-entraînement et les précautions nécessaires lorsqu’on compare des modèles.',
      lesson: {
        sections: [
          'Le 4 décembre 2026, Jared Kaplan, cofondateur et directeur scientifique d’Anthropic, a publié un texte sur la mesure des capacités des modèles et le rythme de progression de la frontière technologique. La publication partage une courbe de perte de pré-entraînement d’Anthropic et discute de l’usage possible de mesures communes pour suivre les progrès. Il s’agit d’une contribution de recherche et de transparence publiée par l’entreprise, pas d’une norme universelle adoptée par tous les laboratoires.',
          'Pendant le pré-entraînement, un modèle ajuste ses paramètres pour réduire une fonction de perte. Dans un modèle de langage, cette fonction quantifie notamment l’écart entre les prédictions du modèle et les éléments attendus dans les données d’entraînement. Une perte plus faible peut indiquer une meilleure prédiction sur la distribution évaluée, mais elle ne mesure pas directement toutes les capacités utiles, la fiabilité, l’alignement ou la qualité des réponses en usage réel.',
          'Comparer des courbes exige de connaître les conditions expérimentales : données utilisées, quantité de données, architecture, méthode de calcul de la perte, traitement des données et protocole d’évaluation. Une courbe ne suffit donc pas à établir qu’un modèle est globalement supérieur à un autre. La proposition de mesures partagées vise à rendre certaines tendances plus comparables et à nourrir les discussions sur le suivi prudent des progrès.'
        ],
        example: {
          statement: 'Deux modèles affichent une perte de pré-entraînement différente. Peut-on directement conclure que celui qui a la perte la plus faible est le meilleur assistant ?',
          calculation: 'Il faut vérifier que les deux pertes ont été calculées sur des données comparables, avec une méthode identique et un protocole compatible. Il faut ensuite évaluer séparément les tâches visées.',
          answer: 'Non. Une perte plus faible dans un cadre comparable est un indicateur utile de prédiction, mais elle ne remplace pas les évaluations de raisonnement, de factualité, de robustesse et de sécurité.'
        },
        exercise: {
          question: 'Que mesure une fonction de perte pendant le pré-entraînement ?',
          answer: 'Elle quantifie l’écart entre les prédictions du modèle et les valeurs attendues selon l’objectif d’apprentissage choisi.'
        },
        exercises: [
          {
            question: 'Qui a publié le texte d’Anthropic du 4 décembre 2026 sur les capacités et les courbes de perte ?',
            answer: 'Jared Kaplan, cofondateur et directeur scientifique d’Anthropic.'
          },
          {
            question: 'Une perte plus faible garantit-elle un meilleur alignement ?',
            answer: 'Non. La perte de pré-entraînement ne mesure pas à elle seule l’alignement.'
          },
          {
            question: 'Cite deux éléments nécessaires pour comparer correctement des courbes de perte.',
            answer: 'Par exemple : les données d’évaluation et la méthode de calcul, ainsi que l’architecture ou le protocole expérimental.'
          }
        ],
        sources: [
          { title: 'Anthropic — Measuring model capabilities for pacing the frontier, 4 December 2026', url: 'https://www.anthropic.com/research/measuring-capabilities-pacing-frontier' }
        ]
      }
    },
    {
      id: 'ia-actualite-2026-12-05-cryptographie-post-quantique',
      title: '05 décembre 2026 — IA, cryptographie et transition post-quantique',
      field: 'Actualité IA · Cybersécurité et gestion des risques',
      summary: 'Étudier la déclaration commune d’OpenAI et Anthropic et comprendre pourquoi les progrès des modèles imposent une évaluation prudente des risques cryptographiques.',
      lesson: {
        sections: [
          'Le 5 décembre 2026, Anthropic a publié une déclaration commune avec OpenAI au sujet de découvertes réalisées séparément par leurs chercheurs lors de tests de modèles non encore publiés. Le texte indique que les faiblesses concernées se trouvent dans des fondements mathématiques de certains mécanismes cryptographiques existants. Les entreprises précisent que ces observations ne remettent pas en cause les standards post-quantiques du NIST et ne constituent pas une menace immédiate pour le public.',
          'La cryptographie protège notamment les communications, l’authentification et les échanges de données. La cryptographie post-quantique désigne des méthodes conçues pour résister aux capacités attendues d’ordinateurs quantiques suffisamment puissants. Elle ne signifie pas que les ordinateurs quantiques actuels peuvent casser instantanément tous les systèmes. La transition est un travail d’inventaire, de sélection de standards, de tests d’interopérabilité et de remplacement progressif des mécanismes vulnérables.',
          'La déclaration explique que les deux entreprises travaillent avec les autorités américaines et accélèrent la migration de leurs propres systèmes vers des standards post-quantiques. Elle souligne également qu’elles ne publient pas les méthodes ni les détails opérationnels de leurs découvertes. Pour le lecteur, le point essentiel est de distinguer l’existence d’une recherche de sécurité, le risque immédiat pour les systèmes déployés et le calendrier de migration annoncé. Il ne faut pas transformer une déclaration de prudence en affirmation selon laquelle le chiffrement courant serait déjà cassé.'
        ],
        example: {
          statement: 'Une entreprise apprend qu’une famille de méthodes cryptographiques pourrait présenter des faiblesses à long terme. Quelle démarche générale doit-elle entreprendre ?',
          calculation: 'Elle doit inventorier les systèmes qui utilisent ces méthodes, identifier les données à protéger durablement, suivre les standards officiels, tester les solutions de remplacement et planifier une migration contrôlée.',
          answer: 'Elle doit organiser une transition structurée et suivre les recommandations des organismes compétents. La déclaration du 5 décembre ne signifie pas que toutes les communications actuelles sont immédiatement compromises.'
        },
        exercise: {
          question: 'Pourquoi faut-il éviter de confondre une découverte de recherche avec une compromission immédiate de tous les systèmes cryptographiques ?',
          answer: 'Parce que le risque dépend des méthodes concernées, des conditions d’exploitation et des systèmes déployés. La déclaration précise que les faiblesses signalées ne constituent pas une menace immédiate pour le public.'
        },
        exercises: [
          {
            question: 'Quelles sont les deux entreprises signataires de la déclaration publiée le 5 décembre 2026 ?',
            answer: 'OpenAI et Anthropic.'
          },
          {
            question: 'Les auteurs affirment-ils que les standards post-quantiques du NIST sont remis en cause ?',
            answer: 'Non. La déclaration précise que les faiblesses décrites ne concernent pas les standards post-quantiques du NIST.'
          },
          {
            question: 'Que signifie une migration vers la cryptographie post-quantique ?',
            answer: 'Le remplacement progressif de mécanismes cryptographiques par des standards conçus pour résister aux capacités attendues des ordinateurs quantiques.'
          }
        ],
        sources: [
          { title: 'Anthropic — Joint statement from Anthropic and OpenAI on recent advances in cryptography, 5 December 2026', url: 'https://www.anthropic.com/news/joint-statement-cryptography' }
        ]
      }
    },
    {
      id: 'ia-actualite-2026-12-07-bilan-et-limites',
      title: '07 décembre 2026 — Bilan provisoire et méthode de vérification',
      field: 'Actualité IA · Synthèse et esprit critique',
      summary: 'Mettre en perspective les annonces de la semaine et apprendre à distinguer publication officielle, résultat expérimental, promesse commerciale et interprétation.',
      lesson: {
        sections: [
          'Au 7 décembre 2026, les publications retenues illustrent plusieurs axes complémentaires de l’intelligence artificielle : infrastructures cloud, assistants capables d’utiliser des outils, évaluation de l’alignement, suivi des progrès pendant le pré-entraînement et cybersécurité. Ces sujets ne décrivent pas une seule avancée technique. Ils montrent plutôt que le développement de l’IA dépend à la fois des modèles, des centres de calcul, des logiciels, des méthodes d’évaluation et des règles de sécurité.',
          'Pour vérifier une actualité, il faut commencer par retrouver la publication originale et sa date. Il faut ensuite identifier la nature de l’information : annonce de produit, billet de recherche, article scientifique évalué par les pairs, documentation technique ou déclaration institutionnelle. Une annonce d’entreprise est une source primaire pour connaître ce que cette entreprise annonce, mais elle ne constitue pas automatiquement une validation indépendante de toutes les performances revendiquées.',
          'Une fiche de veille rigoureuse conserve la date, le nom de l’organisme, le lien direct, le périmètre exact de l’affirmation et les éventuelles limites. Si une donnée n’est pas publiée, elle doit rester inconnue plutôt que d’être complétée par supposition. Les informations évoluant rapidement, cette branche est un état documentaire arrêté au 7 décembre 2026 et doit être actualisée lorsqu’une nouvelle publication vérifiable apparaît.'
        ],
        example: {
          statement: 'Une entreprise affirme dans un communiqué que son nouveau modèle est le plus performant du marché. Quelle vérification faut-il effectuer avant de reprendre cette affirmation ?',
          calculation: 'Il faut rechercher les benchmarks utilisés, les versions comparées, les conditions d’exécution, les résultats détaillés et, si possible, une évaluation indépendante reproduisant les tests.',
          answer: 'Il faut attribuer la revendication à l’entreprise et ne pas la présenter comme un fait universel tant que les comparaisons indépendantes et reproductibles ne la confirment pas.'
        },
        exercise: {
          question: 'Quelle différence existe entre une source primaire et une validation indépendante ?',
          answer: 'Une source primaire permet de vérifier ce qu’un organisme a publié ou annoncé. Une validation indépendante examine séparément les résultats et peut tenter de les reproduire.'
        },
        exercises: [
          {
            question: 'À quelle date cette synthèse est-elle arrêtée ?',
            answer: 'Au 7 décembre 2026.'
          },
          {
            question: 'Pourquoi faut-il distinguer un communiqué commercial d’un article scientifique évalué par les pairs ?',
            answer: 'Parce que leur objectif, leur méthode de contrôle et leur niveau de validation ne sont pas identiques.'
          },
          {
            question: 'Que faut-il faire lorsqu’une information importante ne peut pas être vérifiée ?',
            answer: 'Indiquer explicitement qu’elle n’est pas vérifiée ou qu’elle est inconnue, et ne pas la présenter comme un fait.'
          }
        ],
        sources: [
          { title: 'OpenAI — Newsroom', url: 'https://openai.com/news/' },
          { title: 'Anthropic — Newsroom', url: 'https://www.anthropic.com/news' },
          { title: 'Google DeepMind — News', url: 'https://deepmind.google/blog/' }
        ]
      }
    }
  ]
},

// BRANCHE 2 — SUPER CALCULATEURS
{
  id: 'supers-calculateurs',
  title: 'Supercalculateurs : la puissance de calcul',
  note: 'Six chapitres retracent des jalons historiques du calcul haute performance, expliquent les unités FLOP/s et présentent le classement TOP500 de novembre 2026. Les performances TOP500 citées sont les résultats HPL publiés dans cette édition ; elles ne représentent pas toutes les applications possibles. Les dates historiques correspondent aux jalons documentés par le Department of Energy et les centres de calcul.',
  chapters: [
    {
      id: 'supercalculateurs-1964-cdc6600',
      title: '1964 — CDC 6600 et naissance du supercalcul moderne',
      field: 'Calcul haute performance · 1964 · Premiers supercalculateurs',
      summary: 'Comprendre le rôle du CDC 6600 dans l’histoire du calcul scientifique et la notion de performance mesurée en opérations par seconde.',
      lesson: {
        sections: [
          'Le CDC 6600, conçu par Seymour Cray et commercialisé par Control Data Corporation, est couramment présenté comme un jalon fondateur des supercalculateurs. Le Department of Energy des États-Unis le situe en 1964 et indique une performance de l’ordre de 3 mégaFLOPS. Les chronologies des institutions peuvent retenir des dates différentes selon qu’elles désignent la conception, la livraison, la mise en service ou la première utilisation ; il est donc préférable de parler du jalon de 1964 plutôt que de prétendre à une date unique de mise en service universelle.',
          'FLOPS signifie floating-point operations per second, soit opérations en virgule flottante par seconde. Une opération en virgule flottante est un calcul arithmétique effectué sur des nombres représentés avec une précision donnée. Les FLOPS sont une mesure de débit de calcul, pas une mesure de stockage. La mémoire se mesure en octets, tandis que le débit de transfert de données se mesure notamment en octets par seconde.',
          'Le CDC 6600 a marqué l’histoire par son organisation et sa capacité à exécuter des calculs scientifiques plus rapidement que les machines généralistes de son époque. L’évolution des supercalculateurs ne repose toutefois pas uniquement sur la fréquence des processeurs : elle dépend aussi du nombre d’unités de calcul, de la mémoire, des communications entre composants, des logiciels et de la capacité à exploiter le parallélisme.'
        ],
        example: {
          statement: 'Un système réalise 3 millions d’opérations en virgule flottante par seconde. Comment exprimer ce débit avec un préfixe SI ?',
          calculation: '1 méga = 10^6. Donc 3 000 000 FLOP/s = 3 MFLOP/s.',
          answer: 'Le débit s’écrit 3 MFLOP/s, soit 3 millions d’opérations en virgule flottante par seconde.'
        },
        exercise: {
          question: 'Que mesure une valeur exprimée en FLOP/s ?',
          answer: 'Le nombre d’opérations en virgule flottante effectuées chaque seconde.'
        },
        exercises: [
          {
            question: 'Quel système est associé au jalon historique de 1964 dans la chronologie du Department of Energy ?',
            answer: 'Le CDC 6600.'
          },
          {
            question: 'Que signifie le préfixe méga dans le système international ?',
            answer: 'Méga correspond à un facteur multiplicateur de 10^6.'
          },
          {
            question: 'Les FLOP/s mesurent-ils la capacité de stockage ?',
            answer: 'Non. Ils mesurent un débit de calcul ; le stockage se mesure en octets.'
          }
        ],
        sources: [
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' },
          { title: 'NCAR — Supercomputing history', url: 'https://www.cisl.ucar.edu/ncar-supercomputing-history' }
        ]
      }
    },
    {
      id: 'supercalculateurs-1976-cray1',
      title: '1976 — Cray-1 et l’architecture vectorielle',
      field: 'Calcul haute performance · 1976 · Architecture vectorielle',
      summary: 'Découvrir comment les architectures vectorielles accélèrent des calculs scientifiques répétitifs et pourquoi la mémoire est essentielle.',
      lesson: {
        sections: [
          'Le Cray-1, présenté au milieu des années 1970, est l’un des systèmes les plus emblématiques de l’histoire du calcul haute performance. La chronologie du centre NCAR indique la mise en service de son Cray-1A en juillet 1977 ; cette date concerne cet exemplaire précis et ne doit pas être confondue avec la présentation initiale du modèle. Le Cray-1 a popularisé une conception vectorielle adaptée à de nombreuses applications scientifiques.',
          'Une opération vectorielle applique une même opération à plusieurs éléments d’un vecteur de données. Au lieu de traiter chaque valeur comme une opération isolée, le processeur peut exploiter des unités spécialisées et un pipeline pour enchaîner les calculs. Cette approche est particulièrement utile pour les simulations numériques, le traitement de matrices et certains calculs physiques, à condition que les données et le programme se prêtent à cette organisation.',
          'La performance réelle dépend aussi de l’alimentation des unités de calcul en données. Si la mémoire ne fournit pas les valeurs assez rapidement, les unités de calcul attendent et le débit diminue. C’est pourquoi les concepteurs travaillent sur les registres, les caches, la bande passante mémoire et l’organisation des accès. Une architecture rapide sur le papier ne garantit pas le même avantage pour tous les logiciels.'
        ],
        example: {
          statement: 'Un programme doit additionner deux tableaux de 1 000 nombres. Pourquoi une instruction vectorielle peut-elle être avantageuse ?',
          calculation: 'Le même type d’opération est appliqué à une suite d’éléments. Une unité vectorielle peut traiter plusieurs valeurs par instruction ou par cycle de pipeline, selon l’architecture et les conditions.',
          answer: 'Le traitement vectoriel réduit le coût de répétition des opérations et peut augmenter le débit. Le gain exact dépend du processeur, de l’alignement des données, de la mémoire et du programme.'
        },
        exercise: {
          question: 'Dans quel type de calcul une architecture vectorielle est-elle souvent utile ?',
          answer: 'Dans les calculs répétitifs sur de grands tableaux de données, par exemple certaines opérations matricielles ou simulations scientifiques.'
        },
        exercises: [
          {
            question: 'Quel système est emblématique du calcul vectoriel dans les années 1970 ?',
            answer: 'Le Cray-1.'
          },
          {
            question: 'Pourquoi la bande passante mémoire influence-t-elle les performances ?',
            answer: 'Parce que les unités de calcul doivent recevoir les données assez rapidement pour rester occupées.'
          },
          {
            question: 'Une architecture vectorielle accélère-t-elle nécessairement tous les programmes ?',
            answer: 'Non. Le programme doit contenir des opérations adaptées et ne pas être limité par d’autres ressources.'
          }
        ],
        sources: [
          { title: 'NCAR — Supercomputing history', url: 'https://www.cisl.ucar.edu/ncar-supercomputing-history' },
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' }
        ]
      }
    },
    {
      id: 'supercalculateurs-1996-asci-red-teraflops',
      title: '1996 — ASCI Red et le passage au téraFLOP',
      field: 'Calcul haute performance · 1996 · Parallélisme massif',
      summary: 'Expliquer le passage à l’échelle du téraFLOP, le calcul parallèle et les difficultés de coordination entre des milliers de composants.',
      lesson: {
        sections: [
          'ASCI Red, installé au Sandia National Laboratories, a marqué un jalon important en 1996 en dépassant le téraFLOP de performance théorique de pointe. Le Department of Energy indique une performance de pointe de 1,34 téraFLOP/s. Le système faisait partie du programme Accelerated Strategic Computing Initiative et illustre la montée en puissance des architectures massivement parallèles.',
          'Le calcul parallèle consiste à répartir un problème entre plusieurs unités de calcul qui travaillent simultanément. Pour obtenir un gain, il faut découper le problème en tâches, distribuer les données, synchroniser les résultats et limiter les communications. Si les tâches sont trop petites ou si les échanges sont trop nombreux, le coût de coordination peut réduire le bénéfice du parallélisme.',
          'La performance de pointe théorique additionne les capacités annoncées des unités de calcul sous certaines hypothèses. Elle ne correspond pas nécessairement au débit obtenu par un programme réel. La performance dépend du type de calcul, de la précision numérique, de la mémoire et des communications. Les benchmarks ont donc un rôle important : ils permettent de comparer des systèmes selon un protocole connu, tout en gardant à l’esprit qu’aucun test ne représente toutes les applications.'
        ],
        example: {
          statement: 'Un calcul peut être divisé en 100 tâches indépendantes. Pourquoi 100 processeurs ne garantissent-ils pas un facteur d’accélération de 100 ?',
          calculation: 'Le temps total inclut le calcul utile, la distribution des tâches, les communications, la synchronisation et les parties qui restent séquentielles.',
          answer: 'Les coûts de coordination et les parties non parallélisables empêchent généralement une accélération parfaite. Le gain doit être mesuré sur l’application complète.'
        },
        exercise: {
          question: 'Quel est le principal intérêt du calcul parallèle ?',
          answer: 'Exécuter simultanément plusieurs parties d’un calcul afin de réduire le temps d’exécution lorsque le problème peut être efficacement réparti.'
        },
        exercises: [
          {
            question: 'Quel système est associé au jalon du téraFLOP en 1996 ?',
            answer: 'ASCI Red.'
          },
          {
            question: 'Quelle performance de pointe le Department of Energy indique-t-il pour ASCI Red ?',
            answer: '1,34 téraFLOP/s.'
          },
          {
            question: 'Pourquoi les communications entre processeurs peuvent-elles ralentir un calcul parallèle ?',
            answer: 'Elles consomment du temps et des ressources réseau ; si elles sont trop fréquentes, elles limitent le temps consacré au calcul utile.'
          }
        ],
        sources: [
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' },
          { title: 'Sandia National Laboratories — Historical supercomputing material', url: 'https://www.sandia.gov/' }
        ]
      }
    },
    {
      id: 'supercalculateurs-2008-roadrunner-petaflop',
      title: '2008 — Roadrunner et le pétaFLOP',
      field: 'Calcul haute performance · 2008 · Systèmes hybrides',
      summary: 'Comprendre le jalon du pétaFLOP et l’intérêt des systèmes combinant plusieurs types de processeurs.',
      lesson: {
        sections: [
          'En 2008, Roadrunner, développé pour le Los Alamos National Laboratory, est devenu le premier supercalculateur à franchir la barre du pétaFLOP/s dans le classement TOP500. Ce jalon a marqué le passage à une nouvelle échelle de puissance. Les systèmes de cette période ont aussi illustré l’intérêt des architectures hybrides, combinant des processeurs généralistes et des unités spécialisées pour certaines opérations.',
          'Une architecture hybride confie les tâches à différents types de composants. Les processeurs généralistes gèrent les opérations variées et la logique du programme, tandis que les accélérateurs peuvent traiter efficacement des calculs massivement parallèles. Cette organisation demande toutefois des logiciels adaptés, une répartition équilibrée des tâches et des transferts de données efficaces entre les composants.',
          'Le préfixe péta correspond à 10^15. Ainsi, 1 pétaFLOP/s équivaut à 1 000 téraFLOP/s ou 1 000 000 000 000 000 opérations en virgule flottante par seconde. Il faut distinguer cette unité de la capacité mémoire : un système peut disposer de nombreux pétaFLOP/s tout en ayant une mémoire limitée par rapport aux besoins d’une application donnée.'
        ],
        example: {
          statement: 'Convertir 1 pétaFLOP/s en téraFLOP/s.',
          calculation: '1 péta = 10^15 et 1 téra = 10^12. Donc 10^15 / 10^12 = 10^3, soit 1 000.',
          answer: '1 pétaFLOP/s = 1 000 téraFLOP/s.'
        },
        exercise: {
          question: 'Pourquoi un système hybride peut-il être plus efficace qu’un système reposant sur un seul type de processeur ?',
          answer: 'Il peut confier chaque type de tâche au composant le mieux adapté, à condition que le logiciel et les transferts de données soient bien conçus.'
        },
        exercises: [
          {
            question: 'Quel supercalculateur a franchi le jalon du pétaFLOP en 2008 ?',
            answer: 'Roadrunner.'
          },
          {
            question: 'À quelle puissance correspond le préfixe péta ?',
            answer: '10^15.'
          },
          {
            question: 'Combien de téraFLOP/s correspondent à 1 pétaFLOP/s ?',
            answer: '1 000 téraFLOP/s.'
          }
        ],
        sources: [
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' },
          { title: 'TOP500 — Historical lists and rankings', url: 'https://www.top500.org/' }
        ]
      }
    },
    {
      id: 'supercalculateurs-2022-frontier-exascale',
      title: '2022 — Frontier et l’entrée dans l’ère exascale',
      field: 'Calcul haute performance · 2022 · Exascale',
      summary: 'Définir l’exascale, distinguer performance théorique et mesurée, et présenter les défis énergétiques et logiciels des machines exascales.',
      lesson: {
        sections: [
          'Frontier, installé au Oak Ridge National Laboratory, a atteint le jalon exascale et a été classé premier du TOP500 en juin 2022. Un système exascale atteint au moins 1 exaFLOP/s, soit 10^18 opérations en virgule flottante par seconde selon la mesure considérée. Le Department of Energy rappelle que l’exascale est un jalon de performance du calcul numérique classique et ne doit pas être confondu avec l’informatique quantique.',
          'Atteindre l’exascale exige bien plus que multiplier le nombre de processeurs. Il faut gérer la consommation électrique, le refroidissement, la fiabilité d’un très grand nombre de composants, les transferts de données et la programmation parallèle. Les logiciels doivent exploiter efficacement les processeurs et les accélérateurs, tolérer les pannes et déplacer les données sans créer de goulots d’étranglement.',
          'Les usages scientifiques incluent la modélisation du climat, la recherche sur les matériaux, l’astrophysique, la fusion et certaines simulations biomédicales. Le calcul exascale ne garantit pas à lui seul une découverte : il fournit une capacité supplémentaire aux équipes scientifiques, qui doivent construire des modèles valides, vérifier les résultats et confronter les simulations aux observations.'
        ],
        example: {
          statement: 'Exprimer 1 exaFLOP/s en pétaFLOP/s.',
          calculation: '1 exa = 10^18 et 1 péta = 10^15. Donc 10^18 / 10^15 = 10^3, soit 1 000.',
          answer: '1 exaFLOP/s = 1 000 pétaFLOP/s.'
        },
        exercise: {
          question: 'Quelle est la définition usuelle du seuil exascale ?',
          answer: 'Une performance d’au moins 10^18 opérations en virgule flottante par seconde.'
        },
        exercises: [
          {
            question: 'Dans quel laboratoire américain Frontier est-il installé ?',
            answer: 'Au Oak Ridge National Laboratory.'
          },
          {
            question: 'À quelle puissance correspond 1 exa ?',
            answer: '10^18.'
          },
          {
            question: 'Cite deux défis techniques des supercalculateurs exascales.',
            answer: 'Par exemple : consommation électrique, refroidissement, fiabilité, transferts de données et programmation parallèle.'
          }
        ],
        sources: [
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' },
          { title: 'TOP500 — June 2022 list', url: 'https://www.top500.org/lists/top500/2022/06/' }
        ]
      }
    },
    {
      id: 'supercalculateurs-2026-unites-top500',
      title: 'Novembre 2026 — Unités de puissance et classement des plus grands systèmes',
      field: 'Calcul haute performance · Novembre 2026 · Mesures et classement TOP500',
      summary: 'Apprendre les préfixes des unités, comprendre le benchmark HPL et lire le classement TOP500 de novembre 2026 sans confondre les performances mesurées et théoriques.',
      lesson: {
        sections: [
          'Les unités de débit de calcul s’écrivent généralement en FLOP/s, puis avec un préfixe SI : kilo (10^3), méga (10^6), giga (10^9), téra (10^12), péta (10^15) et exa (10^18). Les préfixes SI sont décimaux. Il ne faut pas confondre ces puissances de 10 avec les unités binaires utilisées dans certains contextes informatiques pour la mémoire, comme kibi (2^10) ou gibi (2^30). Un FLOP/s mesure un débit de calcul ; un octet mesure une quantité de données.',
          'Le classement TOP500 utilise notamment le benchmark HPL, qui mesure la vitesse de résolution d’un grand système d’équations linéaires denses en précision double sur un ordinateur à mémoire distribuée. Le résultat Rmax correspond à la performance mesurée sur ce test. Rpeak est une estimation de la performance théorique de pointe selon les caractéristiques annoncées des processeurs. Rmax et Rpeak ne sont donc pas interchangeables, et le classement HPL ne décrit pas à lui seul la performance de toutes les applications.',
          'Dans l’édition TOP500 de novembre 2026, LineShine occupe la première place avec 2 198,40 pétaFLOP/s mesurés en HPL, soit environ 2,198 exaFLOP/s. El Capitan est deuxième avec 1 809,00 pétaFLOP/s, Frontier troisième avec 1 353,00 pétaFLOP/s, Aurora quatrième avec 1 012,00 pétaFLOP/s et JUPITER Booster cinquième avec 1 000,00 pétaFLOP/s. Ce classement est une photographie datée de novembre 2026 ; les rangs peuvent changer lors des éditions suivantes.',
          'La puissance électrique est une autre grandeur. TOP500 indique une consommation en kilowatts pour plusieurs systèmes, tandis que Green500 classe les systèmes selon leur efficacité énergétique. Il ne faut pas confondre les FLOP/s, qui mesurent le débit de calcul, avec les watts, qui mesurent une puissance électrique. Pour comparer l’efficacité, on peut examiner le nombre d’opérations par joule ou les FLOP/s par watt, en vérifiant que les mesures et les conditions de comparaison sont cohérentes.',
          'Un classement utile doit toujours préciser sa date, son benchmark et sa métrique. Une machine peut être excellente sur HPL et moins performante sur un autre type de charge de travail, par exemple une simulation irrégulière ou un calcul dominé par les accès mémoire. Les benchmarks complémentaires, comme HPCG, cherchent à caractériser d’autres aspects des systèmes. Le classement n’est donc pas une mesure absolue de la valeur d’un ordinateur pour chaque usage.'
        ],
        example: {
          statement: 'LineShine atteint 2 198,40 pétaFLOP/s dans le classement TOP500 de novembre 2026. Exprimer cette valeur en exaFLOP/s.',
          calculation: '1 exaFLOP/s = 1 000 pétaFLOP/s. Donc 2 198,40 / 1 000 = 2,1984 exaFLOP/s.',
          answer: 'La performance HPL publiée correspond à 2,1984 exaFLOP/s, soit environ 2,198 exaFLOP/s.'
        },
        exercise: {
          question: 'Pourquoi faut-il préciser le benchmark lorsqu’on annonce la performance d’un supercalculateur ?',
          answer: 'Parce que les performances dépendent de la charge de travail. Un résultat HPL mesure une tâche définie et ne prédit pas automatiquement les performances sur toutes les applications.'
        },
        exercises: [
          {
            question: 'Quel système occupe la première place du TOP500 de novembre 2026 et quelle est sa performance HPL Rmax publiée ?',
            answer: 'LineShine, avec 2 198,40 pétaFLOP/s.'
          },
          {
            question: 'Quelle différence existe entre Rmax et Rpeak dans le classement TOP500 ?',
            answer: 'Rmax est le résultat mesuré avec le benchmark HPL ; Rpeak est une estimation de la performance théorique de pointe.'
          },
          {
            question: 'Combien de pétaFLOP/s représentent 1 exaFLOP/s ?',
            answer: '1 000 pétaFLOP/s.'
          },
          {
            question: 'Quelle unité mesure la puissance électrique consommée par un supercalculateur ?',
            answer: 'Le watt (W), souvent exprimé en kilowatts (kW) ou mégawatts (MW).'
          },
          {
            question: 'Cite les cinq premiers systèmes du TOP500 de novembre 2026 dans l’ordre.',
            answer: '1. LineShine ; 2. El Capitan ; 3. Frontier ; 4. Aurora ; 5. JUPITER Booster.'
          }
        ],
        sources: [
          { title: 'TOP500 — November 2026 list', url: 'https://www.top500.org/lists/top500/list/2026/11/' },
          { title: 'TOP500 — November 2026 overview', url: 'https://top500.org/lists/top500/2026/11/' },
          { title: 'TOP500 — Frequently Asked Questions: HPL benchmark', url: 'https://www.top500.org/resources/frequently-asked-questions/' },
          { title: 'TOP500 — HPCG November 2026', url: 'https://www.top500.org/lists/hpcg/2026/11/' },
          { title: 'BIPM — Préfixes du SI', url: 'https://www.bipm.org/fr/measurement-units/si-prefixes' },
          { title: 'U.S. Department of Energy — DOE Explains: Exascale Computing', url: 'https://www.energy.gov/science/doe-explainsexascale-computing' }
        ]
      }
    }
  ]
},


{
  id: 'techno-informatique-quantique',
  title: 'Actualités informatique quantique : décembre 2026',
  note: 'Six chapitres chronologiques couvrant des jalons documentés entre août 2024 et décembre 2026 : cryptographie post-quantique, correction d’erreurs, processeurs à ions piégés et supraconducteurs, qubits logiques, calculs vérifiables et décodage en temps réel. Les annonces industrielles sont explicitement distinguées des résultats publiés dans des articles scientifiques. Les performances annoncées ne signifient pas que les ordinateurs quantiques remplacent les ordinateurs classiques pour les usages courants.',
  chapters: [
    {
      id: 'techno-informatique-quantique-cryptographie-willow',
      title: '2024 — Cryptographie post-quantique et franchissement du seuil de correction d’erreurs',
      field: 'Informatique quantique · Août à décembre 2024',
      summary: 'Comprendre pourquoi la sécurité numérique se prépare aux futurs ordinateurs quantiques et pourquoi la démonstration de Willow constitue un jalon de correction d’erreurs.',
      lesson: {
        sections: [
          'Le 13 août 2024, le NIST a publié trois normes fédérales de cryptographie post-quantique : FIPS 203, FIPS 204 et FIPS 205. Elles définissent respectivement un mécanisme d’établissement de clé fondé sur les réseaux euclidiens, une signature numérique fondée sur les réseaux euclidiens et une signature numérique fondée sur les fonctions de hachage. Leur objectif est de protéger les échanges et l’authentification contre des attaques futures rendues possibles par des ordinateurs quantiques suffisamment puissants. Il faut distinguer cette cryptographie post-quantique de la cryptographie quantique : les algorithmes normalisés par le NIST sont destinés à être exécutés sur des ordinateurs classiques et ne nécessitent pas de processeur quantique. Cette normalisation est donc une conséquence concrète des progrès attendus du calcul quantique, pas la preuve qu’un ordinateur actuel sait déjà casser les systèmes cryptographiques courants.',
          'Le 9 décembre 2024, Google Quantum AI a présenté Willow, un processeur supraconducteur de 105 qubits physiques, avec une expérience de correction d’erreurs par code de surface. Le résultat important n’est pas simplement le nombre de qubits : en augmentant la taille du code de surface, l’équipe a observé une diminution du taux d’erreur du qubit logique encodé. Le résultat a été présenté comme une démonstration sous le seuil (« below threshold »), c’est-à-dire dans un régime où ajouter des qubits physiques à un code améliore la protection logique au lieu d’aggraver les erreurs. Google rapporte une réduction d’environ un facteur 2 du taux d’erreur logique à chaque augmentation de taille étudiée, de la grille 3 × 3 à 5 × 5 puis 7 × 7. Le résultat est associé à un article publié dans Nature.',
          'Un qubit physique est l’élément matériel individuel, sensible au bruit et aux imperfections. Un qubit logique est une information quantique encodée collectivement dans plusieurs qubits physiques, afin de détecter et corriger certaines erreurs sans mesurer directement l’information logique. Le seuil dépend du code, du bruit et de l’architecture : le franchir dans une expérience donnée ne signifie pas que toutes les erreurs sont éliminées ni qu’un ordinateur quantique universel tolérant aux fautes est déjà disponible. Willow marque une étape expérimentale importante vers cette architecture, mais la construction de machines capables d’exécuter de très longs calculs fiables exige encore davantage de qubits logiques, des portes logiques fiables et un contrôle en temps réel.'
        ],
        example: {
          statement: 'Dans une expérience de code de surface, le taux d’erreur logique mesuré passe de 0,14 % à 0,07 % lorsque la taille du code augmente. Quel est le facteur de réduction ?',
          calculation: 'Facteur de réduction = 0,14 / 0,07 = 2. Le taux d’erreur est divisé par 2.',
          answer: 'Le taux d’erreur logique est divisé par 2. Cet exemple illustre le sens d’une amélioration sous le seuil ; les valeurs numériques de l’exemple sont pédagogiques et ne sont pas présentées comme les mesures exactes de Willow.'
        },
        exercise: {
          question: 'Pourquoi la publication des normes FIPS 203, 204 et 205 ne signifie-t-elle pas que le NIST a créé un ordinateur quantique ?',
          answer: 'Parce que ces normes définissent des algorithmes cryptographiques classiques conçus pour résister à de futures attaques quantiques. Elles sont exécutées sur des systèmes informatiques classiques.'
        },
        exercises: [
          {
            question: 'À quelle date le NIST a-t-il publié les trois premières normes FIPS post-quantiques citées ici ?',
            answer: 'Le 13 août 2024.'
          },
          {
            question: 'Que signifie « sous le seuil » dans une expérience de correction d’erreurs ?',
            answer: 'Cela signifie que, dans les conditions expérimentales et pour le code étudié, augmenter la taille de l’encodage réduit le taux d’erreur logique.'
          },
          {
            question: 'Un qubit logique est-il nécessairement un qubit physique supplémentaire ?',
            answer: 'Non. C’est une unité d’information encodée collectivement dans plusieurs degrés de liberté physiques, généralement plusieurs qubits physiques.'
          }
        ],
        sources: [
          {
            title: 'NIST — Approval of Three Federal Information Processing Standards for Post-Quantum Cryptography (13 août 2024)',
            url: 'https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips'
          },
          {
            title: 'Google Research — Making quantum error correction work (9 décembre 2024)',
            url: 'https://research.google/blog/making-quantum-error-correction-work/'
          },
          {
            title: 'Nature — Quantum error correction below the surface code threshold',
            url: 'https://www.nature.com/articles/s41586-024-08449-y'
          }
        ]
      }
    },
    {
      id: 'techno-informatique-quantique-helios',
      title: '2025 — Helios et la montée en puissance des processeurs à ions piégés',
      field: 'Informatique quantique · 5 novembre 2025',
      summary: 'Étudier le lancement commercial de Helios, l’approche des ions piégés et le rôle croissant des outils de programmation hybrides.',
      lesson: {
        sections: [
          'Le 5 novembre 2025, Quantinuum a annoncé le lancement commercial de Helios, un ordinateur quantique généraliste fondé sur des ions piégés. L’entreprise décrit un système de 98 qubits physiques et met en avant la fidélité de ses opérations ainsi qu’un moteur de contrôle en temps réel. Les ions sont confinés électromagnétiquement et manipulés par des impulsions laser ; cette architecture se distingue des circuits supraconducteurs, qui utilisent des circuits électriques refroidis à très basse température. Les ions piégés offrent notamment des interactions contrôlables et des temps de cohérence intéressants, mais leur mise à l’échelle exige de résoudre des problèmes de contrôle, de connectivité, de vitesse des opérations et d’intégration de nombreux composants.',
          'Le lancement commercial signifie que des clients peuvent accéder au système par les offres de Quantinuum. Il ne faut pas interpréter les formulations promotionnelles de l’entreprise comme une comparaison indépendante et exhaustive de toutes les machines disponibles. Quantinuum a cité parmi les premiers utilisateurs ou collaborateurs Amgen, BMW Group, JPMorganChase et SoftBank. Les domaines annoncés comprennent l’étude de matériaux, la chimie, la recherche biomédicale et certaines analyses financières. Ces partenariats indiquent des pistes d’expérimentation et d’évaluation ; ils ne prouvent pas à eux seuls qu’un avantage économique général ou une accélération pratique a déjà été obtenue dans chacun de ces domaines.',
          'Le lancement a également mis en avant Guppy, un langage de programmation fondé sur Python, destiné à exprimer des traitements quantiques et classiques dans un même programme. Cette approche hybride est essentielle parce qu’un ordinateur quantique ne fonctionne pas isolément : un ordinateur classique prépare les circuits, pilote l’expérience, traite les mesures et peut décoder les informations de correction d’erreurs. L’intérêt logiciel est donc de coordonner ces étapes et de faciliter l’expérimentation. La disponibilité commerciale d’un système constitue une étape d’accès et d’industrialisation, mais elle ne signifie pas que le système soit déjà tolérant aux fautes à grande échelle.'
        ],
        example: {
          statement: 'Un processeur est annoncé avec 98 qubits physiques. Peut-on en déduire qu’il dispose de 98 qubits logiques corrigés ?',
          calculation: 'Le nombre de qubits physiques décrit les éléments matériels. Le nombre de qubits logiques dépend du code correcteur, du nombre de qubits mobilisés par encodage, des taux d’erreur et des opérations logiques effectivement démontrées.',
          answer: 'Non. Le nombre de qubits physiques ne permet pas, à lui seul, de calculer le nombre de qubits logiques fiables.'
        },
        exercise: {
          question: 'Pourquoi un système quantique commercial a-t-il tout de même besoin d’ordinateurs classiques ?',
          answer: 'Les ordinateurs classiques assurent notamment la préparation et l’exécution des circuits, le contrôle du matériel, le traitement des mesures et certaines opérations de correction d’erreurs.'
        },
        exercises: [
          {
            question: 'Quelle entreprise a annoncé le lancement de Helios ?',
            answer: 'Quantinuum.'
          },
          {
            question: 'Quelle est la technologie de qubits utilisée par Helios ?',
            answer: 'Les ions piégés.'
          },
          {
            question: 'Que permet de combiner le langage Guppy selon l’annonce de lancement ?',
            answer: 'Des traitements quantiques et classiques au sein d’un même programme.'
          }
        ],
        sources: [
          {
            title: 'Quantinuum — Commercial launch of the Helios quantum computer (5 novembre 2025)',
            url: 'https://www.quantinuum.com/press-releases/quantinuum-announces-commercial-launch-of-new-helios-quantum-computer-that-offers-unprecedented-accuracy-to-enable-generative-quantum-ai-genqai'
          }
        ]
      }
    },
    {
      id: 'techno-informatique-quantique-codes-dynamiques-silicium',
      title: '2026 — Codes de surface dynamiques et premières opérations logiques en silicium',
      field: 'Informatique quantique · Janvier à mars 2026',
      summary: 'Découvrir deux pistes complémentaires : rendre la correction d’erreurs plus adaptable sur des processeurs supraconducteurs et démontrer des opérations logiques dans un processeur au silicium.',
      lesson: {
        sections: [
          'Le 13 janvier 2026, Google Quantum AI a décrit une démonstration expérimentale de codes de surface dynamiques. Dans un code de surface statique, les mêmes opérations physiques sont répétées pour mesurer les syndromes, c’est-à-dire les informations indirectes qui signalent la présence possible d’erreurs. Les circuits dynamiques alternent plusieurs constructions de circuits au fil des cycles. Cette flexibilité permet de choisir différentes connectivités et portes à 2 qubits, de réduire certains couplages nécessaires et de limiter certaines erreurs corrélées. Google décrit notamment des variantes hexagonales, « walking » et iSWAP. Ces circuits peuvent aussi aider à contourner des qubits ou des couplers défaillants, mais le résultat ne signifie pas que les défauts matériels disparaissent : il montre qu’une conception plus flexible des circuits de correction peut mieux composer avec certaines imperfections.',
          'Le 23 mars 2026, un article publié dans Nature Nanotechnology a présenté un processeur quantique au silicium utilisant un groupe de donneurs de phosphore. Les auteurs y rapportent la mise en œuvre d’un code logique [[4, 2, 2]], la préparation tolérante aux fautes d’états logiques et la caractérisation d’un ensemble universel de portes logiques à 1 et 2 qubits logiques. Ce résultat est important parce que les processeurs au silicium peuvent s’appuyer sur des procédés de fabrication proches de l’industrie des semi-conducteurs. Toutefois, démontrer les éléments nécessaires à des opérations logiques dans un petit processeur n’équivaut pas à disposer d’une machine de grande taille, ni à démontrer une correction d’erreurs tolérante aux fautes sur de longs calculs.',
          'Ces deux résultats illustrent la diversité des architectures étudiées. Les circuits supraconducteurs cherchent à améliorer la correction d’erreurs en adaptant les séquences d’opérations aux contraintes du matériel. Les qubits de spin dans le silicium cherchent à exploiter des dispositifs compatibles avec les techniques de fabrication des puces. Les ions piégés, les atomes neutres et les photons suivent d’autres stratégies. Il n’existe pas encore de technologie universellement gagnante : les comparaisons doivent tenir compte de la fidélité des portes, de la connectivité, de la durée de cohérence, du rendement de fabrication, de la vitesse de mesure et du coût de l’ensemble du système.'
        ],
        example: {
          statement: 'Un code logique [[4, 2, 2]] est rapporté dans une expérience sur silicium. Que représentent les nombres de cette notation ?',
          calculation: 'Dans la notation d’un code quantique [[n, k, d]], n désigne le nombre de qubits physiques, k le nombre de qubits logiques encodés et d la distance du code.',
          answer: 'Pour [[4, 2, 2]], le code utilise 4 qubits physiques pour encoder 2 qubits logiques et possède une distance 2. Cette notation décrit le code, pas à elle seule les performances globales du processeur.'
        },
        exercise: {
          question: 'Quel est l’intérêt principal des circuits dynamiques par rapport à une séquence de correction strictement statique ?',
          answer: 'Ils permettent d’alterner les constructions de circuits afin d’adapter les opérations, la connectivité et la gestion de certaines erreurs aux contraintes du matériel.'
        },
        exercises: [
          {
            question: 'Quel type de processeur est utilisé dans la démonstration de codes de surface dynamiques présentée par Google en janvier 2026 ?',
            answer: 'Un processeur à qubits supraconducteurs.'
          },
          {
            question: 'Quel matériau est au cœur du processeur logique décrit en mars 2026 ?',
            answer: 'Le silicium, avec un groupe de donneurs de phosphore.'
          },
          {
            question: 'La démonstration d’un ensemble universel de portes logiques prouve-t-elle qu’un ordinateur tolérant aux fautes à grande échelle est disponible ?',
            answer: 'Non. Elle démontre des opérations logiques essentielles, mais pas encore une machine de grande taille capable de calculs longs et fiables.'
          }
        ],
        sources: [
          {
            title: 'Google Research — Dynamic surface codes open new avenues for quantum error correction (13 janvier 2026)',
            url: 'https://research.google/blog/dynamic-surface-codes-open-new-avenues-for-quantum-error-correction/'
          },
          {
            title: 'Nature Nanotechnology — Universal logical operations in a silicon quantum processor (23 mars 2026)',
            url: 'https://www.nature.com/articles/s41565-026-02140-1'
          }
        ]
      }
    },
    {
      id: 'techno-informatique-quantique-correction-adaptative-autonome',
      title: 'Juillet 2026 — Correction d’erreurs adaptative et mémoire quantique autonome',
      field: 'Informatique quantique · 13 au 22 juillet 2026',
      summary: 'Analyser comment les chercheurs tentent de maintenir la stabilité des qubits malgré les dérives du matériel et d’améliorer la mémoire logique avec moins de ressources.',
      lesson: {
        sections: [
          'Le 13 juillet 2026, Nature Physics a publié une démonstration de correction d’erreurs pour un qubit logique encodé dans les états internes d’un seul ion atomique. Cette approche diffère des codes conventionnels qui répartissent généralement l’information logique entre plusieurs qubits physiques. Les chercheurs exploitent plusieurs niveaux internes de l’ion et un protocole de correction autonome. L’article rapporte une réduction des erreurs pouvant atteindre un facteur 2,2 et une augmentation de la durée de vie du qubit pouvant atteindre un facteur 1,5 par rapport au qubit non encodé. Ces facteurs sont les maxima rapportés dans les conditions étudiées ; ils ne doivent pas être interprétés comme des gains universels pour toutes les plateformes ou tous les types d’erreurs.',
          'Le 22 juillet 2026, Google Research a présenté des travaux combinant apprentissage par renforcement et correction d’erreurs quantiques pour adapter continuellement le contrôle d’un processeur aux dérives de ses paramètres. Les qubits sont des systèmes physiques dont les fréquences, amplitudes et phases de commande peuvent évoluer au cours du temps. Ces dérives peuvent réduire la fidélité des opérations si le système n’est pas recalibré. L’approche décrite apprend à ajuster le contrôle en réponse aux changements observés, afin de maintenir une opération plus stable pendant des calculs prolongés. Il s’agit d’un résultat de recherche présenté par l’équipe Google ; il ne signifie pas qu’un ordinateur quantique sait apprendre librement ou corriger toutes les erreurs sans intervention humaine.',
          'Ces deux travaux ciblent une difficulté centrale : la stabilité temporelle. La correction d’erreurs classique dans le domaine quantique détecte les erreurs au moyen de mesures indirectes, puis un décodeur estime les corrections à appliquer. Les stratégies autonomes cherchent à réduire le coût de ce processus ou à exploiter des degrés de liberté supplémentaires du matériel. Les stratégies adaptatives cherchent à compenser les variations lentes des composants et des signaux de commande. Pour atteindre la tolérance aux fautes, il faut combiner ces méthodes avec des opérations logiques fiables, des mesures rapides, un décodage suffisamment rapide et une architecture capable de fonctionner de manière répétée sans perdre l’information.'
        ],
        example: {
          statement: 'Une expérience rapporte une durée de vie logique maximale de 1,5 fois celle du qubit non encodé. Si la durée de référence est de 20 millisecondes, quelle durée correspond à ce facteur ?',
          calculation: 'Durée améliorée = 20 × 1,5 = 30 millisecondes.',
          answer: 'La durée correspondante est de 30 millisecondes. Ce calcul illustre le facteur annoncé ; il ne prétend pas que la durée de référence de 20 millisecondes soit celle de l’expérience publiée.'
        },
        exercise: {
          question: 'Pourquoi les dérives des paramètres de commande peuvent-elles perturber un calcul quantique ?',
          answer: 'Parce que les opérations quantiques reposent sur des commandes physiques précises. Si les fréquences, amplitudes ou phases dérivent, les portes appliquées peuvent s’écarter des opérations voulues et accumuler des erreurs.'
        },
        exercises: [
          {
            question: 'Quelle particularité distingue l’approche publiée dans Nature Physics en juillet 2026 ?',
            answer: 'Le qubit logique est encodé dans les états internes d’un seul ion atomique.'
          },
          {
            question: 'Quelle technique d’intelligence artificielle Google associe-t-il à la correction d’erreurs dans ses travaux du 22 juillet 2026 ?',
            answer: 'L’apprentissage par renforcement.'
          },
          {
            question: 'La correction autonome sur un ion supprime-t-elle le besoin de correction d’erreurs dans les grands processeurs ?',
            answer: 'Non. C’est une approche complémentaire et expérimentale ; son intégration dans des architectures plus grandes reste un sujet de recherche.'
          }
        ],
        sources: [
          {
            title: 'Nature Physics — Error correction of a logical qubit encoded in a single atomic ion (13 juillet 2026)',
            url: 'https://www.nature.com/articles/s41567-026-03315-2'
          },
          {
            title: 'Google Research — Towards a quantum computer that learns from its errors (22 juillet 2026)',
            url: 'https://research.google/blog/towards-a-quantum-computer-that-learns-from-its-errors/'
          }
        ]
      }
    },
    {
      id: 'techno-informatique-quantique-calculs-logiques-verifiables',
      title: 'Juillet à octobre 2026 — Calculs logiques vérifiables et baisse des erreurs',
      field: 'Informatique quantique · 30 juillet au 19 octobre 2026',
      summary: 'Étudier les méthodes qui cherchent à rendre les résultats quantiques vérifiables et les progrès annoncés dans la fidélité des mémoires logiques.',
      lesson: {
        sections: [
          'Le 30 juillet 2026, IBM et des chercheurs de l’Université de Chicago ont annoncé une démonstration fondée sur des circuits quantiques encodés et vérifiables. Leur publication sur arXiv décrit une construction de circuits structurés qui associe des propriétés de difficulté de calcul à un encodage par codes quantiques et à des mesures de syndromes permettant de certifier la fidélité expérimentale. Le manuscrit rapporte une expérience sur un circuit de 64 qubits, avec 76 qubits physiques utilisés pour l’encodage dans des codes spatio-temporels. Il rapporte une borne inférieure de fidélité de 0,349 avec un niveau de confiance de 95 %. L’entreprise a présenté cette expérience comme une démonstration d’avantage quantique vérifiable. Il convient cependant de préciser qu’il s’agit d’une annonce et d’un manuscrit scientifique disponible sur arXiv : l’affirmation d’avantage dépend de la définition du problème, des hypothèses de comparaison classique et de l’évaluation indépendante des méthodes de vérification.',
          'L’enjeu scientifique dépasse le seul nombre de qubits. Une démonstration d’avantage quantique doit établir qu’un calcul est difficile à reproduire avec les meilleures méthodes classiques connues, tout en fournissant des raisons solides de croire que le résultat quantique est correct. Ces exigences sont difficiles à satisfaire simultanément : plus un circuit est complexe, plus sa simulation classique peut devenir coûteuse, mais plus la vérification directe du résultat peut devenir délicate. L’encodage logique et les mesures de syndromes peuvent aider à détecter certains défauts et à établir une borne de fidélité. Ils ne constituent pas une preuve absolue indépendante de toute hypothèse, mais renforcent la traçabilité expérimentale du calcul.',
          'Le 19 octobre 2026, Quantinuum a annoncé que son système Helios avait atteint une fidélité de mémoire logique de 99,9995 %, soit cinq erreurs non corrigées par million d’opérations selon la métrique et les conditions décrites par l’entreprise. Quantinuum indique également que l’augmentation de la distance du code a réduit les erreurs de mémoire logique et de portes logiques dans ses essais. Ces résultats sont des données communiquées par le fabricant ; leur interprétation doit rester liée au protocole, au type de mémoire, aux opérations comptabilisées et aux conditions expérimentales. Une fidélité de mémoire logique ne doit pas être assimilée automatiquement à la fidélité de toutes les portes d’un ordinateur, ni à la probabilité de réussite d’un programme complet de grande taille.'
        ],
        example: {
          statement: 'Une fidélité de mémoire logique de 99,9995 % correspond à quelle proportion d’erreurs selon la métrique complémentaire ?',
          calculation: 'Taux d’erreur = 100 % − 99,9995 % = 0,0005 %. Sur 1 000 000 d’opérations, 0,0005 % × 1 000 000 = 5 opérations en moyenne selon cette métrique.',
          answer: 'Cela correspond à 5 erreurs non corrigées par million d’opérations, conformément à la formulation de Quantinuum. Cette conversion ne permet pas de prédire directement le taux d’échec d’un programme arbitraire.'
        },
        exercise: {
          question: 'Pourquoi une démonstration d’avantage quantique doit-elle aussi expliquer comment ses résultats sont vérifiés ?',
          answer: 'Parce qu’un calcul difficile à simuler classiquement peut également être difficile à vérifier. Il faut donc apporter des garanties expérimentales ou des certificats crédibles pour établir que le résultat obtenu est fiable.'
        },
        exercises: [
          {
            question: 'Quel problème les circuits structurés de la publication IBM–Université de Chicago cherchent-ils à résoudre ?',
            answer: 'Combiner la difficulté de calcul, la réduction des erreurs matérielles et la vérification de la fidélité du calcul quantique.'
          },
          {
            question: 'Que signifie une fidélité de mémoire logique de 99,9995 % dans l’annonce de Quantinuum ?',
            answer: 'Selon la métrique annoncée, elle correspond à cinq erreurs non corrigées par million d’opérations.'
          },
          {
            question: 'Peut-on comparer directement la fidélité d’une mémoire logique à celle d’une porte logique ?',
            answer: 'Non. Ce sont des métriques différentes qui doivent être interprétées selon les opérations, les protocoles et les conditions de mesure.'
          }
        ],
        sources: [
          {
            title: 'IBM Newsroom — IBM and The University of Chicago Demonstrate Quantum Advantage (30 juillet 2026)',
            url: 'https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits'
          },
          {
            title: 'arXiv — Sampling hard circuits with verifiably high fidelity (soumis le 28 juillet 2026, révisé le 2 septembre 2026)',
            url: 'https://arxiv.org/abs/2607.25941'
          },
          {
            title: 'Quantinuum — Closes In on One Million Error-Free Operations (19 octobre 2026)',
            url: 'https://www.quantinuum.com/blog/quantinuum-closes-in-on-one-million-error-free-operations'
          }
        ]
      }
    },
    {
      id: 'techno-informatique-quantique-nighthawk-decodage-temps-reel',
      title: 'Novembre à décembre 2026 — Mise à l’échelle des processeurs et décodage en temps réel',
      field: 'Informatique quantique · 11 novembre au 2 décembre 2026',
      summary: 'Faire le point sur les processeurs de nouvelle génération, les méthodes de décodage accélérées et les étapes encore nécessaires avant une informatique quantique tolérante aux fautes.',
      lesson: {
        sections: [
          'Le 11 novembre 2026, IBM a annoncé Nighthawk r3, un processeur en développement annoncé avec 520 qubits programmables et une capacité visée de 10 000 opérations quantiques sur les circuits décrits par l’entreprise. IBM a également indiqué vouloir relier deux processeurs de cette génération en 2027 pour dépasser 1 000 qubits dans un système intégré. Ces éléments doivent être lus avec précision : l’annonce décrit un processeur qui sera construit et des objectifs de développement, tandis que Nighthawk r2 est le système présenté comme disponible à cette date. Le nombre de qubits programmables ne suffit pas à caractériser la qualité d’un ordinateur quantique ; la connectivité, les erreurs, le nombre d’opérations fiables, les temps de cycle et les capacités de correction sont tout aussi importants.',
          'Le 1er décembre 2026, le MIT a présenté SOGRAND, une méthode de décodage destinée à améliorer la correction d’erreurs quantiques dans des calculs longs et complexes. Selon le compte rendu du MIT, la méthode estime des probabilités d’erreurs plutôt que de forcer immédiatement un choix définitif. Dans les simulations rapportées, elle a réduit le taux d’erreur de deux ordres de grandeur par rapport à une méthode de référence, tout en accélérant le décodage. Il s’agit de résultats de simulation rapportés dans le cadre de l’étude, et non de la démonstration que tous les processeurs quantiques existants bénéficient déjà de ce gain en fonctionnement réel. Un décodeur doit être suffisamment rapide et précis pour transformer les informations de syndrome en décisions de correction avant que les erreurs ne compromettent la suite du calcul.',
          'Le 2 décembre 2026, Quantinuum a annoncé une expérience sur Helios combinant calcul logique, décodage en temps réel et accélération par GPU. L’entreprise décrit un calcul logique universel piloté par des décisions de correction suffisamment rapides pour influencer une computation encore en cours. Cette étape porte sur l’intégration de plusieurs couches : processeur quantique, système de contrôle, décodeur classique accéléré et opérations logiques. L’annonce est attribuée à Quantinuum et doit être comprise comme un résultat revendiqué par l’entreprise, associé à un nouvel article scientifique. Plus largement, le programme de la DARPA illustre la prudence nécessaire : en octobre 2026, l’agence expliquait que sa phase finale devait confronter les plans industriels à des preuves matérielles et à des essais, afin d’évaluer si les architectures proposées peuvent réellement atteindre une échelle utile.'
        ],
        example: {
          statement: 'Une méthode de décodage réduit un taux d’erreur simulé de 2 % à 0,02 %. De combien le taux est-il divisé ?',
          calculation: 'Facteur de réduction = 2 / 0,02 = 100. Le taux est divisé par 100, soit une réduction de deux ordres de grandeur.',
          answer: 'Le taux est divisé par 100. Il s’agit d’un exemple numérique illustratif ; le résultat publié par le MIT doit être interprété selon son protocole de simulation et sa méthode de référence.'
        },
        exercise: {
          question: 'Pourquoi le décodage en temps réel est-il indispensable pour une architecture quantique tolérante aux fautes ?',
          answer: 'Parce que les informations de syndrome doivent être analysées assez rapidement pour que les corrections ou les décisions de contrôle influencent les opérations suivantes pendant que le calcul est encore en cours.'
        },
        exercises: [
          {
            question: 'Combien de qubits programmables IBM annonce-t-il pour Nighthawk r3 ?',
            answer: '520 qubits programmables, selon l’annonce du 11 novembre 2026.'
          },
          {
            question: 'SOGRAND a-t-il été présenté comme un gain déjà mesuré sur tous les ordinateurs quantiques commerciaux ?',
            answer: 'Non. Le MIT rapporte des résultats de simulation ; leur généralisation à des machines et à des conditions expérimentales différentes doit être évaluée.'
          },
          {
            question: 'Quel est le rôle du GPU dans l’annonce de Quantinuum du 2 décembre 2026 ?',
            answer: 'Il accélère le décodage classique en temps réel afin que les décisions de correction puissent guider le calcul logique en cours.'
          }
        ],
        sources: [
          {
            title: 'IBM Newsroom — Nighthawk r3 and plans to scale beyond 1,000 qubits (11 novembre 2026)',
            url: 'https://newsroom.ibm.com/2026-11-11-ibm-quantum-nighthawk-demonstrates-new-levels-of-speed-and-quality,-with-plans-to-scale-beyond-1,000-qubits-in-2027'
          },
          {
            title: 'MIT News — New study improves error correction in quantum systems (1 décembre 2026)',
            url: 'https://news.mit.edu/2026/new-study-improves-error-correction-in-quantum-systems-1201'
          },
          {
            title: 'Quantinuum — Fault-tolerant quantum computation enabled by real-time GPU decoding (2 décembre 2026)',
            url: 'https://quantinuum.gcs-web.com/news-releases/news-release-details/quantinuum-demonstrates-first-fault-tolerant-quantum-computation'
          },
          {
            title: 'DARPA — Four more teams enter Quantum Benchmarking Initiative final stage (7 octobre 2026)',
            url: 'https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage'
          }
        ]
      }
    }
  ]
},


{
  id: 'techno-vehicule-autonome',
  title: 'Actualités véhicules autonomes : décembre 2026',
  note: 'Six chapitres chronologiques consacrés à l’histoire récente, aux technologies, aux niveaux d’automatisation, aux cadres réglementaires et aux déploiements des véhicules autonomes. État documentaire arrêté au 8 décembre 2026. Les annonces d’entreprise sont identifiées comme telles et ne sont pas assimilées à des validations indépendantes. La conduite autonome reste dépendante de domaines opérationnels, de validations et de règles propres à chaque territoire.',
  chapters: [
    {
      id: 'techno-vehicule-autonome-origines',
      title: 'Les premières démonstrations modernes : des compétitions DARPA à la conduite urbaine (2004–2007)',
      field: 'Technologie · Recherche robotique et mobilité automatisée · 2004–2007',
      summary: 'Étudier le rôle des compétitions DARPA dans l’accélération de la recherche sur les véhicules sans conducteur, puis le passage de parcours désertiques contrôlés à des scénarios de circulation urbaine.',
      lesson: {
        sections: [
          'Au début des années 2000, la conduite automatisée est un domaine de recherche mobilisant robotique, informatique, perception artificielle, localisation et commande des véhicules. Les démonstrations doivent résoudre simultanément plusieurs problèmes : détecter les obstacles, estimer la position du véhicule, construire une représentation de l’environnement et choisir une trajectoire compatible avec les contraintes physiques. Une démonstration réussie dans un environnement limité ne signifie toutefois pas que le système puisse circuler partout. La météo, les routes inconnues, les comportements humains et les situations rares rendent le problème beaucoup plus complexe.',
          'Le DARPA Grand Challenge de 2004 constitue un jalon documenté. Organisée par l’agence américaine de recherche avancée de défense, l’épreuve demandait à des véhicules de parcourir de manière autonome un itinéraire désertique entre la Californie et le Nevada. Aucun participant n’a achevé le parcours. Cet échec est historiquement important : il a mis en évidence l’écart entre un prototype capable de se déplacer ponctuellement et un système capable de maintenir une conduite autonome fiable sur une longue distance.',
          'Le 8 octobre 2005, une nouvelle édition du Grand Challenge marque un progrès net : cinq véhicules terminent le parcours désertique de 132 miles, soit environ 212 km. L’équipe de Stanford remporte l’épreuve. Le résultat démontre que des systèmes associant capteurs, calcul embarqué, cartographie et planification peuvent fonctionner sur un itinéraire défini. Il ne prouve pas encore une aptitude générale à conduire dans les villes ou sur toutes les routes.',
          'En 2007, le DARPA Urban Challenge déplace la difficulté vers un environnement simulant la circulation urbaine. Les véhicules doivent notamment négocier des intersections, fusionner avec le trafic, dépasser et se garer, tout en interagissant avec d’autres véhicules autonomes et conduits par des humains. Six véhicules franchissent la ligne d’arrivée. Cette compétition constitue une étape majeure, car elle fait passer la démonstration d’un trajet isolé à des interactions routières plus proches des situations de circulation réelles.',
          'Ces compétitions n’ont pas directement produit des voitures autonomes universelles. Leur contribution essentielle est d’avoir stimulé une communauté de recherche, favorisé l’intégration de technologies jusque-là étudiées séparément et fourni des scénarios mesurables pour comparer les systèmes. Elles rappellent aussi une règle fondamentale de l’ingénierie : une performance observée dans un domaine précis ne peut être extrapolée sans preuve à des environnements différents.'
        ],
        example: {
          statement: 'En 2005, cinq véhicules ont terminé un parcours de 132 miles. Quelle distance cela représente-t-il approximativement en kilomètres ?',
          calculation: '1 mile = 1,60934 km. 132 × 1,60934 = 212,43 km environ.',
          answer: 'Le parcours représentait environ 212 km. Cette conversion décrit la longueur de l’épreuve, et non une autonomie maximale ou une performance généralisable à la circulation ordinaire.'
        },
        exercise: {
          question: 'Pourquoi la réussite d’un véhicule sur un parcours désertique ne suffit-elle pas à démontrer qu’il peut conduire de manière autonome en ville ?',
          answer: 'Parce que la ville ajoute des interactions complexes : intersections, autres usagers, règles de priorité, piétons, stationnement et comportements imprévisibles. Les capacités doivent être évaluées dans chaque domaine opérationnel pertinent.'
        },
        exercises: [
          {
            question: 'Quel a été le résultat du DARPA Grand Challenge de 2004 ?',
            answer: 'Aucun véhicule n’a terminé le parcours prévu.'
          },
          {
            question: 'Combien de véhicules ont achevé le parcours du Grand Challenge de 2005 ?',
            answer: 'Cinq véhicules ont terminé le parcours de 132 miles.'
          },
          {
            question: 'Quel changement majeur caractérise le DARPA Urban Challenge de 2007 ?',
            answer: 'Les véhicules devaient évoluer dans un environnement urbain simulé et gérer des interactions de circulation, notamment les intersections, les dépassements et les insertions.'
          }
        ],
        sources: [
          { title: 'DARPA — Grand Challenge', url: 'https://www.darpa.mil/about/innovation-timeline/grand-challenge' },
          { title: 'DARPA — The Grand Challenge: Ten Years Later', url: 'https://www.darpa.mil/news/2014/grand-challenge-ten-years-later' },
          { title: 'DARPA — Urban Challenge', url: 'https://www.darpa.mil/about/innovation-timeline/darpa-urban-challenge' }
        ]
      }
    },
    {
      id: 'techno-vehicule-autonome-technologies',
      title: 'Les briques technologiques et la classification des niveaux d’automatisation (2008–2021)',
      field: 'Technologie · Capteurs, intelligence artificielle, localisation et normes · 2008–2021',
      summary: 'Comprendre l’architecture d’un véhicule automatisé et distinguer précisément les niveaux d’assistance et d’autonomie définis par la classification SAE.',
      lesson: {
        sections: [
          'À mesure que les prototypes progressent, la recherche se concentre sur l’intégration de plusieurs fonctions. La perception repose sur des capteurs tels que les caméras, les radars et, selon les architectures, les capteurs lidar. Chaque technologie fournit des informations différentes : les caméras décrivent notamment les couleurs, les marquages et les panneaux ; les radars mesurent des distances et des vitesses relatives ; les lidars produisent des mesures géométriques de l’environnement. Aucun capteur n’est infaillible. La redondance et la fusion de données visent à améliorer la compréhension de la scène, sans supprimer toutes les incertitudes.',
          'La localisation estime où se trouve le véhicule. Elle peut combiner les données satellitaires, les mesures inertielles, les informations des roues et la comparaison de l’environnement observé avec une carte. La cartographie haute définition, lorsqu’elle est utilisée, apporte des informations détaillées sur la géométrie des voies et certains éléments routiers. Elle ne remplace pas la perception en temps réel : les travaux, les obstacles temporaires et les changements de circulation exigent que le système observe continuellement son environnement.',
          'La planification transforme la compréhension de la scène en décisions : suivre une voie, ralentir, s’arrêter, changer de direction ou choisir une trajectoire. La commande traduit ensuite ces décisions en actions sur la direction, l’accélération et le freinage. L’ensemble doit fonctionner avec des contraintes de temps réel et des mécanismes de sécurité. Un véhicule automatisé est donc un système cyberphysique : un logiciel prend des décisions qui agissent sur une machine physique évoluant dans un environnement ouvert.',
          'La norme SAE J3016 fournit un vocabulaire commun en distinguant six niveaux, de 0 à 5. Les niveaux 0 à 2 correspondent à l’absence d’automatisation de conduite ou à des aides qui exigent une supervision humaine continue. Au niveau 1, le système peut assister soit la direction, soit la vitesse. Au niveau 2, il peut assister les deux simultanément, mais le conducteur reste chargé de surveiller la conduite et l’environnement. Le fait qu’un véhicule maintienne sa voie et sa vitesse ne signifie donc pas que le conducteur puisse détourner son attention.',
          'Au niveau 3, le système assure la conduite dans des conditions définies, mais un conducteur doit pouvoir reprendre la conduite lorsqu’il est sollicité. Au niveau 4, le système peut gérer la conduite et la mise en sécurité dans son domaine opérationnel sans exiger une reprise par un conducteur. Ce domaine peut être limité à certaines zones, routes ou conditions. Le niveau 5 correspond à une automatisation complète dans toutes les conditions où un humain pourrait conduire. Cette distinction est essentielle : un service autonome de niveau 4 limité à une zone géographique n’est pas un véhicule universel de niveau 5.',
          'La classification SAE décrit le rôle fonctionnel du système et celui de l’être humain ; elle ne constitue pas à elle seule une autorisation de circulation, une certification de sécurité ou une garantie de performance. Les conditions concrètes d’utilisation, les limites géographiques, les conditions météorologiques et les procédures de secours doivent être documentées séparément. La version SAE J3016 révisée en septembre 2026 conserve cette gradation de 0 à 5 et précise les responsabilités associées aux différents niveaux.'
        ],
        example: {
          statement: 'Un véhicule contrôle simultanément sa vitesse et sa direction, mais le conducteur doit surveiller la route et rester prêt à intervenir. À quel niveau SAE cela correspond-il ?',
          calculation: 'La commande longitudinale (vitesse) et la commande latérale (direction) sont toutes deux assistées. La supervision humaine reste permanente.',
          answer: 'Il s’agit du niveau 2. La présence de deux fonctions automatisées ne transfère pas au système la responsabilité complète de la conduite.'
        },
        exercise: {
          question: 'Quelle différence fondamentale sépare le niveau SAE 2 du niveau SAE 4 ?',
          answer: 'Au niveau 2, le conducteur doit surveiller continuellement la conduite et reste responsable de l’exécution de la tâche. Au niveau 4, le système assume la conduite et la gestion du risque dans son domaine opérationnel, sans dépendre d’une reprise humaine pour se mettre en sécurité.'
        },
        exercises: [
          {
            question: 'Quel est le rôle principal du radar dans la perception d’un véhicule ?',
            answer: 'Il permet notamment de mesurer la distance et la vitesse relative d’objets détectés.'
          },
          {
            question: 'Un système de niveau 2 autorise-t-il le conducteur à cesser de surveiller la route ?',
            answer: 'Non. La supervision humaine doit rester continue.'
          },
          {
            question: 'Pourquoi le niveau 4 ne signifie-t-il pas nécessairement une conduite autonome partout ?',
            answer: 'Parce que le niveau 4 est défini dans un domaine opérationnel déterminé, qui peut être limité à des zones et à des conditions précises.'
          }
        ],
        sources: [
          { title: 'SAE International — J3016_202609, Taxonomy and Definitions for Terms Related to Driving Automation Systems', url: 'https://saemobilus.sae.org/topics/electrical-electronics-and-avionics/automation/driving-automation/automated-driving-systems' },
          { title: 'SAE International — J3016_202104, six niveaux d’automatisation', url: 'https://saemobilus.sae.org/standards/j3016_202104-taxonomy-definitions-terms-related-driving-automation-systems-road-motor-vehicles' },
          { title: 'NHTSA — Automated Vehicle Safety', url: 'https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety' },
          { title: 'NHTSA — Driver Assistance Technologies', url: 'https://www.nhtsa.gov/vehicle-safety/driver-assistance-technologies' }
        ]
      }
    },
    {
      id: 'techno-vehicule-autonome-experimentations',
      title: 'Des expérimentations aux premiers cadres d’exploitation et de sécurité (2016–2021)',
      field: 'Technologie · Essais sur route, domaines opérationnels et sécurité · 2016–2021',
      summary: 'Analyser le passage des prototypes de recherche aux essais et services encadrés, ainsi que les exigences de validation nécessaires avant toute exploitation sur route.',
      lesson: {
        sections: [
          'À partir de la seconde moitié des années 2010, les projets de conduite automatisée cherchent de plus en plus à confronter leurs systèmes à des environnements routiers réels. Cette évolution oblige les concepteurs à dépasser les démonstrations ponctuelles. Ils doivent définir un domaine opérationnel précis, souvent désigné par l’acronyme ODD (Operational Design Domain). Celui-ci décrit les conditions dans lesquelles le système est conçu pour fonctionner : types de routes, zones géographiques, vitesses, météo, luminosité et autres paramètres pertinents.',
          'L’évaluation ne peut pas se limiter au nombre de kilomètres parcourus. Une flotte peut accumuler une grande distance sans rencontrer certaines situations rares mais critiques. Les équipes utilisent donc des essais sur piste, des simulations, des scénarios reproduits et des tests sur route. La simulation permet de répéter des situations difficiles et de modifier des paramètres contrôlés ; les essais physiques vérifient le comportement réel du véhicule et de ses capteurs. Ces méthodes sont complémentaires et aucune ne suffit isolément à démontrer la sécurité dans toutes les circonstances.',
          'La sécurité fonctionnelle concerne les risques liés aux défaillances des systèmes électriques et électroniques. Pour les véhicules automatisés, l’analyse doit également tenir compte des limites de perception et de décision même lorsque le matériel fonctionne comme prévu. Une caméra peut être éblouie, un marquage au sol peut être absent ou un objet peut être difficile à classer. La sécurité dépend donc de la capacité du système à reconnaître ses limites, à éviter les manœuvres non sûres et à atteindre un état de risque minimal lorsque son domaine opérationnel n’est plus respecté.',
          'Les expérimentations ont aussi mis en évidence l’importance de la supervision à distance, de la maintenance et de l’intervention en cas d’incident. Un véhicule sans conducteur à bord peut néanmoins dépendre d’un centre opérationnel, d’équipes d’assistance et de procédures d’intervention. Il faut distinguer l’absence de conducteur dans l’habitacle de l’absence de toute intervention humaine dans l’organisation du service. L’exploitation autonome est donc autant une question de système technique que d’organisation et de responsabilité.',
          'La période a également rendu nécessaire un vocabulaire réglementaire plus précis. Les autorités doivent déterminer quelles fonctions relèvent de l’assistance au conducteur et lesquelles constituent un système de conduite automatisée assumant l’ensemble de la tâche dynamique dans un domaine opérationnel. Cette distinction conditionne les exigences de contrôle, d’homologation, de responsabilité et d’information des utilisateurs. Elle explique pourquoi une fonction commerciale présentée comme avancée ne doit pas être qualifiée automatiquement de conduite autonome.',
          'Les leçons de cette phase sont toujours pertinentes en 2026 : la sécurité ne se déduit ni d’une démonstration spectaculaire ni d’une promesse commerciale. Elle doit être étayée par des méthodes d’essai, une définition explicite des limites, une surveillance en service et une capacité démontrée à gérer les situations où le système ne peut plus poursuivre sa mission normalement.'
        ],
        example: {
          statement: 'Un système automatisé est validé uniquement sur des routes urbaines cartographiées, dans une zone délimitée et sous certaines conditions météorologiques. Peut-on en déduire qu’il est validé sur autoroute ?',
          calculation: 'Le domaine opérationnel testé comprend des routes urbaines et des conditions déterminées. L’autoroute n’est pas incluse dans les conditions décrites.',
          answer: 'Non. La validation ne peut pas être extrapolée à un domaine opérationnel qui n’a pas été démontré. Il faut des analyses et des essais adaptés aux nouvelles conditions.'
        },
        exercise: {
          question: 'Pourquoi les simulations et les essais sur route doivent-ils être utilisés de manière complémentaire ?',
          answer: 'La simulation permet de répéter et contrôler des scénarios variés, tandis que les essais physiques vérifient le comportement du véhicule dans le monde réel. Leur combinaison offre une évaluation plus robuste que l’une ou l’autre méthode isolée.'
        },
        exercises: [
          {
            question: 'Que signifie ODD dans le domaine des véhicules automatisés ?',
            answer: 'Operational Design Domain, ou domaine opérationnel de conception : l’ensemble des conditions dans lesquelles le système est conçu pour fonctionner.'
          },
          {
            question: 'Le kilométrage parcouru suffit-il à prouver la sécurité d’un système autonome ?',
            answer: 'Non. Il faut aussi évaluer les scénarios rencontrés, les situations rares, les limites du système et les procédures de sécurité.'
          },
          {
            question: 'Un véhicule sans conducteur à bord fonctionne-t-il nécessairement sans aucune assistance humaine ?',
            answer: 'Non. L’exploitation peut encore nécessiter une supervision à distance, une assistance opérationnelle et des équipes d’intervention.'
          }
        ],
        sources: [
          { title: 'NHTSA — Automated Vehicle Safety', url: 'https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety' },
          { title: 'Commission européenne — Règlement délégué (UE) 2022/1426, définitions de l’ADS et du domaine opérationnel', url: 'https://eur-lex.europa.eu/eli/reg_impl/2022/1426/oj/eng' },
          { title: 'SAE International — J3016_202609', url: 'https://saemobilus.sae.org/topics/electrical-electronics-and-avionics/automation/driving-automation/automated-driving-systems' }
        ]
      }
    },
    {
      id: 'techno-vehicule-autonome-reglementation',
      title: 'L’encadrement européen et la structuration des services autonomes (2022–2025)',
      field: 'Technologie et réglementation · Homologation européenne et exploitation · 2022–2025',
      summary: 'Étudier le règlement européen 2022/1426, ses usages couverts et la nécessité de relier homologation, domaine opérationnel, validation technique et exploitation réelle.',
      lesson: {
        sections: [
          'Le 5 août 2022, la Commission européenne adopte le règlement d’exécution (UE) 2022/1426. Ce texte établit des procédures uniformes et des spécifications techniques pour l’homologation des systèmes de conduite automatisée de véhicules entièrement automatisés. Il ne déclare pas que tous les véhicules peuvent circuler sans conducteur : il définit un cadre d’approbation pour des catégories de véhicules et des usages déterminés. Le texte couvre notamment les véhicules conçus pour transporter des personnes ou des marchandises dans une zone prédéfinie, les trajets de type hub-to-hub et certaines fonctions de stationnement automatisé.',
          'Le règlement définit un système de conduite automatisée (ADS) comme l’ensemble matériel et logiciel capable d’effectuer durablement la totalité de la tâche de conduite dynamique dans un domaine opérationnel spécifique. Cette définition est importante, car elle évite de confondre un système qui assiste un conducteur sur certaines fonctions avec un système qui assume l’ensemble de la conduite dans les conditions prévues. Elle relie aussi la capacité technique à un environnement d’utilisation explicitement délimité.',
          'L’homologation suppose une démonstration structurée de la conformité. Le constructeur doit fournir des éléments permettant d’évaluer la conception, les performances, les scénarios pertinents et la gestion des risques. Le cadre européen s’inscrit dans une logique de validation du système, et non dans la simple vérification d’une fonction isolée. Les exigences techniques et les procédures doivent être lues dans le texte réglementaire lui-même, car les conditions varient selon le type de véhicule et le cas d’usage.',
          'Entre 2022 et 2025, les services commerciaux de mobilité automatisée restent caractérisés par des périmètres géographiques et opérationnels déterminés. Le modèle du robotaxi repose généralement sur une flotte exploitée dans une zone définie, avec une gestion technique et opérationnelle du service. Il ne faut pas assimiler l’existence d’un service sans conducteur dans une ville à la disponibilité d’une voiture personnelle capable de conduire sans supervision sur tous les réseaux routiers.',
          'La distinction entre homologation d’un véhicule, autorisation d’un service et règles nationales de circulation demeure fondamentale. Une homologation technique ne dispense pas automatiquement l’exploitant de respecter les obligations locales applicables au transport de personnes, à l’assurance, à la gestion des incidents et à la protection des usagers. Les cadres réglementaires évoluent à des rythmes différents selon les juridictions ; une autorisation obtenue dans un pays ne vaut pas autorisation universelle.',
          'Cette période marque donc un changement institutionnel : la conduite automatisée n’est plus seulement évaluée comme une prouesse d’ingénierie. Elle devient un objet de réglementation, d’homologation et de gouvernance des services. Le défi consiste à permettre l’innovation sans considérer qu’une performance technique limitée suffit à garantir une sécurité adaptée à toutes les routes et à tous les usagers.'
        ],
        example: {
          statement: 'Un constructeur veut homologuer un véhicule automatisé destiné à relier deux plateformes logistiques selon un trajet prédéfini. Ce cas d’usage figure-t-il dans le champ du règlement européen 2022/1426 ?',
          calculation: 'Le règlement mentionne explicitement les véhicules entièrement automatisés de type hub-to-hub, conçus pour transporter des personnes ou des marchandises sur un itinéraire prédéfini avec des points de départ et d’arrivée fixes.',
          answer: 'Oui, ce cas d’usage est prévu dans le champ du règlement. Cela ne signifie pas que le véhicule est automatiquement homologué : il doit satisfaire aux procédures et spécifications techniques applicables.'
        },
        exercise: {
          question: 'Pourquoi une homologation technique ne doit-elle pas être confondue avec une autorisation universelle de circulation ?',
          answer: 'Parce que l’homologation porte sur un véhicule et un système dans des conditions définies. Les autorisations d’exploitation, les règles de circulation et les obligations de service peuvent dépendre d’autres textes et des juridictions concernées.'
        },
        exercises: [
          {
            question: 'À quelle date le règlement européen 2022/1426 a-t-il été adopté ?',
            answer: 'Le 5 août 2022.'
          },
          {
            question: 'Que désigne un trajet hub-to-hub dans ce règlement ?',
            answer: 'Un trajet automatisé sur un itinéraire prédéfini, avec des points de départ et d’arrivée fixes.'
          },
          {
            question: 'L’homologation d’un ADS prouve-t-elle qu’il peut fonctionner sur toutes les routes et par toutes les conditions météorologiques ?',
            answer: 'Non. Le système est évalué dans le cadre de ses usages et de son domaine opérationnel définis.'
          }
        ],
        sources: [
          { title: 'EUR-Lex — Règlement d’exécution (UE) 2022/1426', url: 'https://eur-lex.europa.eu/eli/reg_impl/2022/1426/oj/eng' },
          { title: 'EUR-Lex — Version consolidée et historique du règlement 2022/1426', url: 'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32022R1426' },
          { title: 'NHTSA — Automated Vehicle Safety', url: 'https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety' }
        ]
      }
    },
    {
      id: 'techno-vehicule-autonome-cadre-2026',
      title: 'Les évolutions réglementaires internationales et européennes de 2026',
      field: 'Technologie et réglementation · Homologation ADS et harmonisation internationale · 2026',
      summary: 'Présenter les changements réglementaires vérifiés en 2026, notamment le règlement européen 2026/481 et l’adoption par la CEE-ONU d’un cadre mondial consacré aux systèmes de conduite automatisée.',
      lesson: {
        sections: [
          'Le 3 mars 2026, la Commission européenne adopte le règlement d’exécution (UE) 2026/481, qui modifie le règlement 2022/1426 relatif aux procédures uniformes et aux spécifications techniques d’homologation des systèmes de conduite automatisée de véhicules entièrement automatisés. Le texte est publié au Journal officiel de l’Union européenne le 4 mars 2026 et entre en vigueur le 24 mars 2026. Il s’agit d’une modification du cadre existant, et non de son remplacement par un régime entièrement nouveau. Pour connaître précisément les dispositions modifiées, il faut consulter le texte officiel et sa version consolidée.',
          'Cette actualisation montre que la réglementation de la conduite automatisée est un processus évolutif. Les autorités doivent adapter les procédures d’approbation à la maturité des technologies et aux retours d’expérience. Les constructeurs, de leur côté, doivent suivre les versions applicables des textes et ne pas se fonder uniquement sur des résumés commerciaux ou des annonces. La conformité dépend du texte juridique en vigueur, de la catégorie du véhicule et du cas d’usage considéré.',
          'Le 24 juin 2026, le Forum mondial de l’harmonisation des règlements concernant les véhicules de la CEE-ONU (WP.29) adopte un cadre réglementaire mondial consacré aux systèmes de conduite automatisée entièrement sans conducteur. Selon la CEE-ONU, ce cadre vise à harmoniser les exigences de sécurité et les méthodes de validation. Il met notamment l’accent sur un système de gestion de la sécurité, une justification documentée de la sécurité, des essais crédibles et un suivi continu en service. Cette adoption représente une étape importante vers des règles communes, mais elle ne signifie pas que chaque pays autorise immédiatement tous les véhicules autonomes sur son réseau.',
          'La CEE-ONU indique que le cadre a reçu le soutien de grands marchés automobiles, notamment les États-Unis, la Chine, l’Union européenne, le Japon, le Canada et le Royaume-Uni. Il faut distinguer ce soutien politique et réglementaire de l’application concrète dans chaque territoire. L’entrée en vigueur internationale, les procédures nationales, les obligations d’homologation et les conditions d’exploitation doivent être examinées selon les dispositions juridiques effectivement applicables.',
          'L’approche dite de safety case, ou dossier argumenté de sécurité, consiste à présenter une argumentation structurée appuyée par des preuves. Le constructeur ne se contente pas d’affirmer que le véhicule est sûr : il doit relier les objectifs de sécurité, les risques identifiés, les mesures de maîtrise, les essais et les résultats. Le suivi en service complète cette démonstration, car les conditions réelles peuvent révéler des situations qui n’avaient pas été suffisamment représentées lors des essais initiaux.',
          'En décembre 2026, la conclusion raisonnable est donc celle d’une harmonisation progressive. Les textes adoptés créent des bases communes pour l’évaluation et l’approbation des ADS, mais ils ne suppriment ni les limites des domaines opérationnels ni la nécessité d’une mise en œuvre juridique et administrative. L’adoption d’une règle internationale ne doit pas être présentée comme une autorisation automatique de conduite autonome dans tous les pays.'
        ],
        example: {
          statement: 'Le règlement européen 2026/481 a été adopté le 3 mars 2026 et est entré en vigueur le 24 mars 2026. Combien de jours séparent ces deux dates ?',
          calculation: 'Du 3 mars au 24 mars 2026 : 24 − 3 = 21 jours.',
          answer: '21 jours séparent la date d’adoption de la date d’entrée en vigueur indiquée par EUR-Lex.'
        },
        exercise: {
          question: 'Pourquoi l’adoption d’un cadre mondial par la CEE-ONU ne signifie-t-elle pas que les véhicules autonomes sont immédiatement autorisés partout ?',
          answer: 'Parce que l’adoption d’un règlement international doit être suivie de son entrée en vigueur et de sa mise en œuvre selon les règles applicables aux États et aux marchés concernés. Les autorisations et conditions nationales restent à vérifier.'
        },
        exercises: [
          {
            question: 'Quel texte européen le règlement 2026/481 modifie-t-il ?',
            answer: 'Le règlement d’exécution (UE) 2022/1426.'
          },
          {
            question: 'Quel organisme a adopté le cadre mondial sur les systèmes de conduite automatisée le 24 juin 2026 ?',
            answer: 'Le Forum mondial de l’harmonisation des règlements concernant les véhicules de la CEE-ONU, connu sous le nom de WP.29.'
          },
          {
            question: 'Que signifie l’approche safety case ?',
            answer: 'Une démonstration argumentée de la sécurité, fondée sur des objectifs, des risques identifiés, des mesures de maîtrise et des preuves de validation.'
          }
        ],
        sources: [
          { title: 'EUR-Lex — Règlement d’exécution (UE) 2026/481 du 3 mars 2026', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202600481' },
          { title: 'CEE-ONU — Adoption des premières règles mondiales pour les véhicules entièrement autonomes, 24 juin 2026', url: 'https://unece.org/sustainable-development/press/unece-adopts-first-ever-global-rules-allowing-fully-autonomous' },
          { title: 'CEE-ONU — Groupe de travail sur les véhicules automatisés/autonomes et connectés', url: 'https://unece.org/transport/road-transport/working-party-automatedautonomous-and-connected-vehicles-introduction' },
          { title: 'EUR-Lex — Règlement d’exécution (UE) 2022/1426, version consolidée', url: 'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=celex:32022R1426' }
        ]
      }
    },
    {
      id: 'techno-vehicule-autonome-actualites',
      title: 'Déploiements, robotaxis et limites des systèmes en décembre 2026',
      field: 'Technologie · Actualités industrielles, services autonomes et limites opérationnelles · 2026',
      summary: 'Faire le point sur les annonces vérifiables de Waymo en 2026, son projet de déploiement à Munich, l’évolution des services américains et la distinction entre assistance supervisée et autonomie sans conducteur.',
      lesson: {
        sections: [
          'En 2026, le déploiement commercial des véhicules autonomes se développe principalement sous la forme de services organisés dans des zones définies, plutôt que sous celle de voitures personnelles capables de conduire sans restriction. Les robotaxis sont des véhicules affectés à un service de transport, dont le fonctionnement dépend d’un domaine opérationnel, d’une flotte, d’une infrastructure de supervision et de procédures de prise en charge des incidents. Leur présence dans certaines villes ne permet pas de conclure que la conduite autonome généralisée est résolue.',
          'Le 25 août 2026, Waymo annonce préparer l’arrivée de son service de transport autonome à Munich, en Allemagne. L’entreprise indique qu’elle commencera par cartographier les rues et effectuer des essais avec des spécialistes formés derrière le volant. Elle présente cette phase comme une validation progressive des conditions locales et annonce viser une ouverture commerciale vers la fin de 2027. Au 8 décembre 2026, cette annonce doit donc être décrite comme un projet en préparation, et non comme un service commercial déjà ouvert à Munich.',
          'Dans une publication du 27 octobre 2026, Waymo annonce que les utilisateurs de San Antonio, San Diego et Tampa peuvent commander des trajets autonomes via son application, et mentionne notamment la desserte de l’aéroport international de San Antonio. Le 28 octobre 2026, l’entreprise annonce également une extension de son périmètre dans plusieurs zones, notamment Los Angeles, Nashville, Orlando, San Diego et la région de la baie de San Francisco. Ces informations proviennent de l’entreprise elle-même : elles documentent ses annonces de service, mais ne constituent pas à elles seules une évaluation indépendante de la sécurité ou de la qualité du service.',
          'Waymo indique dans son annonce de Munich avoir dépassé 20 millions de trajets et servir des centaines de milliers de courses commerciales par semaine. Ces chiffres doivent être attribués explicitement à l’entreprise, car ils sont issus de sa communication. Ils donnent une indication de l’échelle revendiquée par l’opérateur, mais une analyse indépendante nécessiterait de connaître la période de comptage, la définition exacte d’un trajet, les zones concernées et les méthodes de vérification.',
          'Il est important de ne pas confondre les services de niveau 4 exploités dans des zones limitées avec les systèmes d’assistance vendus sur des voitures particulières. Tesla décrit son système Full Self-Driving (Supervised) comme une fonction nécessitant une supervision active du conducteur et précise explicitement qu’il ne rend pas le véhicule entièrement autonome. Cette précision du constructeur est déterminante : malgré son nom commercial, le système ne doit pas être présenté comme un robotaxi sans conducteur ni comme une automatisation de niveau 4 ou 5.',
          'La page Tesla consultée en décembre 2026 annonce le déploiement progressif de la version 15 de FSD (Supervised) et décrit des fonctions telles que la détection de certains obstacles, l’adaptation de la vitesse et la navigation personnalisée. Ces éléments décrivent des fonctions revendiquées par le fabricant. Ils ne changent pas la condition centrale affichée par Tesla : le conducteur doit rester attentif et responsable. La disponibilité varie selon les marchés, les véhicules, les versions logicielles et les autorisations réglementaires.',
          'Les enjeux techniques restent considérables : perception des usagers vulnérables, travaux, météo, visibilité, comportements inhabituels, cybersécurité, mises à jour logicielles, maintenance et réponse aux incidents. L’exploitation à grande échelle exige également une surveillance de la performance dans le temps. Les annonces de nouveaux territoires démontrent une extension commerciale, mais elles ne démontrent ni une autonomie universelle ni une absence de risque.',
          'Le bilan de décembre 2026 est donc contrasté. Les services sans conducteur se développent dans certains périmètres géographiques et les cadres réglementaires progressent. En parallèle, de nombreuses fonctions proposées aux automobilistes restent des aides supervisées. Le critère décisif n’est pas le nom commercial ou l’apparence du véhicule, mais la répartition réelle des responsabilités, le niveau d’automatisation reconnu et les conditions dans lesquelles le système est autorisé à fonctionner.'
        ],
        example: {
          statement: 'Waymo annonce le 25 août 2026 viser une ouverture commerciale à Munich vers la fin de 2027. Au 8 décembre 2026, cette ouverture doit-elle être considérée comme déjà réalisée ?',
          calculation: 'La date de l’annonce est le 25 août 2026. La date visée pour l’ouverture commerciale est postérieure au 8 décembre 2026 : la fin de l’année 2027.',
          answer: 'Non. Au 8 décembre 2026, il s’agit d’un objectif annoncé pour une date future. La préparation et les essais ne doivent pas être confondus avec l’ouverture effective du service.'
        },
        exercise: {
          question: 'Quelle différence faut-il faire entre un robotaxi opérant sans conducteur dans une zone définie et un véhicule équipé d’une assistance supervisée ?',
          answer: 'Le robotaxi peut relever d’une automatisation de niveau 4 dans son domaine opérationnel autorisé, sans demander à un passager de conduire. Une assistance supervisée, comme FSD (Supervised) selon Tesla, exige que le conducteur reste attentif et responsable de la conduite.'
        },
        exercises: [
          {
            question: 'Que préparait Waymo à Munich selon son annonce du 25 août 2026 ?',
            answer: 'La préparation d’un futur service de transport autonome, avec cartographie locale et essais progressifs avant une ouverture commerciale visée vers la fin de 2027.'
          },
          {
            question: 'Waymo avait-il annoncé l’ouverture commerciale de son service à Munich pour décembre 2026 ?',
            answer: 'Non. L’entreprise visait une ouverture commerciale vers la fin de 2027.'
          },
          {
            question: 'FSD (Supervised) est-il présenté par Tesla comme un système qui rend le véhicule entièrement autonome ?',
            answer: 'Non. Tesla précise que le système exige la supervision active du conducteur et ne rend pas le véhicule entièrement autonome.'
          }
        ],
        sources: [
          { title: 'Waymo — Servus München: Waymo is Coming to Germany, 25 août 2026', url: 'https://waymo.com/blog/2026/08/waymo-in-munich/' },
          { title: 'Waymo — Blog officiel, annonces des 27 et 28 octobre 2026', url: 'https://waymo.com/blog/' },
          { title: 'Tesla — Full Self-Driving (Supervised), page officielle', url: 'https://www.tesla.com/support/fsd' },
          { title: 'Tesla — Présentation officielle de FSD (Supervised)', url: 'https://www.tesla.com/fsd' },
          { title: 'NHTSA — Automated Vehicle Safety, niveaux et responsabilités', url: 'https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety' }
        ]
      }
    }
  ]
},


{
  id: 'techno-gpu',
  title: 'Actualités GPU : décembre 2026',
  note: 'Six chapitres chronologiques consacrés aux annonces et déploiements GPU de janvier à décembre 2026. La branche couvre les accélérateurs pour intelligence artificielle et calcul scientifique, les infrastructures de centres de données ainsi que les cartes graphiques professionnelles. Les performances et calendriers annoncés par les fabricants sont attribués à leurs auteurs ; ils ne constituent pas automatiquement des résultats indépendants. État documentaire arrêté au 8 décembre 2026.',
  chapters: [
    {
      id: 'techno-gpu-annonces-ces-2026',
      title: 'CES 2026 : AMD présente sa feuille de route Instinct et l’infrastructure Helios (5 janvier 2026)',
      field: 'Technologie · Accélérateurs GPU et infrastructures IA · 5 janvier 2026',
      summary: 'Examiner les annonces AMD au CES 2026 : portefeuille Instinct MI400, GPU MI440X, aperçu de MI500 et architecture de rack Helios.',
      lesson: {
        sections: [
          'Le 5 janvier 2026, à l’occasion du CES de Las Vegas, AMD présente plusieurs évolutions de son offre de calcul accéléré. L’annonce concerne principalement les GPU Instinct destinés aux centres de données, à l’entraînement et à l’inférence de modèles d’intelligence artificielle, ainsi qu’au calcul scientifique. Ces accélérateurs ne sont pas des cartes graphiques de jeu : ils sont conçus pour être intégrés à des serveurs et à des infrastructures de calcul où la mémoire, les communications entre GPU, l’alimentation et le refroidissement sont aussi importants que la puce elle-même.',
          'AMD présente alors la gamme Instinct MI400 et introduit le MI440X, destiné notamment aux déploiements d’IA d’entreprise sur site. L’entreprise décrit une configuration pouvant intégrer huit GPU dans un format adapté aux infrastructures professionnelles. Elle présente également le MI430X pour des charges de calcul scientifique et de haute précision. Les références et les caractéristiques communiquées par le fabricant doivent être distinguées des disponibilités commerciales effectives : une présentation de gamme ou une annonce de produit ne signifie pas que tous les modèles sont immédiatement livrables.',
          'AMD donne aussi un aperçu de Helios, une architecture d’infrastructure à l’échelle du rack associant des GPU Instinct MI455X, des processeurs EPYC de génération Venice, le réseau Pensando et la pile logicielle ROCm. Le concept de rack-scale signifie que le système est conçu comme un ensemble coordonné, et non comme une simple addition de cartes indépendantes. Les performances d’une telle infrastructure dépendent de la communication entre accélérateurs, de la capacité mémoire, de la distribution électrique, du refroidissement et de l’optimisation logicielle.',
          'Enfin, AMD prévisualise la génération Instinct MI500, annoncée comme une famille de génération ultérieure prévue pour 2027. Les objectifs de performances et les caractéristiques de produits futurs doivent être considérés comme des projections de feuille de route tant que les produits ne sont pas commercialisés et évalués dans des conditions reproductibles. Une feuille de route peut évoluer et ne constitue pas une garantie contractuelle de disponibilité ou de performance.'
        ],
        example: {
          statement: 'Une infrastructure comporte huit GPU dans un même serveur. Combien de GPU sont présents dans trois serveurs identiques ?',
          calculation: '8 GPU par serveur × 3 serveurs = 24 GPU.',
          answer: 'Les trois serveurs contiennent 24 GPU au total. Ce calcul ne permet pas, à lui seul, de déduire les performances : celles-ci dépendent aussi des interconnexions, de la mémoire, du logiciel et de la charge de travail.'
        },
        exercise: {
          question: 'Pourquoi une infrastructure GPU à l’échelle du rack ne se résume-t-elle pas à installer davantage de cartes graphiques ?',
          answer: 'Parce qu’il faut coordonner le calcul, la mémoire, les interconnexions, le réseau, l’alimentation, le refroidissement et les logiciels afin que les GPU puissent travailler efficacement ensemble.'
        },
        exercises: [
          {
            question: 'À quelle date AMD a-t-il présenté ses annonces Instinct au CES 2026 ?',
            answer: 'Le 5 janvier 2026.'
          },
          {
            question: 'À quel type de marché le MI440X est-il principalement destiné selon AMD ?',
            answer: 'Aux déploiements d’IA d’entreprise, notamment sur site.'
          },
          {
            question: 'Une feuille de route garantit-elle qu’un produit futur sera livré à la date et aux performances annoncées ?',
            answer: 'Non. Une feuille de route décrit une intention ou une planification du fabricant, susceptible d’évoluer.'
          }
        ],
        sources: [
          {
            title: 'AMD — AMD and its Partners Share Their Vision for AI Everywhere, for Everyone, 5 janvier 2026',
            url: 'https://ir.amd.com/news-events/press-releases/detail/1272/amd-and-its-partners-share-their-vision-for-ai-everywhere-for-everyone-at-ces-2026'
          },
          {
            title: 'AMD — Présentation officielle des annonces CES 2026',
            url: 'https://newsroom.amd.com/news/amd-and-its-partners-share-their-vision-for-ai-ev.html'
          },
          {
            title: 'AMD — Gamme Instinct MI400',
            url: 'https://www.amd.com/en/products/accelerators/instinct/mi400.html'
          }
        ]
      }
    },
    {
      id: 'techno-gpu-helios-partenariats',
      title: 'Juillet 2026 : Helios, MI455X et partenariats pour les centres de données IA (22–23 juillet 2026)',
      field: 'Technologie · GPU pour centres de données et calcul à grande échelle · 22–23 juillet 2026',
      summary: 'Étudier la présentation de Helios à l’échelle du rack, les annonces de partenariat et les enjeux de déploiement des accélérateurs MI450 et MI455X.',
      lesson: {
        sections: [
          'Les 22 et 23 juillet 2026, AMD publie plusieurs annonces autour de ses accélérateurs Instinct et de l’infrastructure Helios. Le fabricant décrit Helios comme une plateforme rack-scale destinée à l’entraînement de grands modèles, à l’inférence à grande échelle et aux charges de calcul intensif. La plateforme combine les GPU Instinct MI455X, des processeurs EPYC de sixième génération, le logiciel ROCm et les technologies réseau Pensando. L’intérêt de cette approche est de traiter le serveur ou le rack comme une unité intégrée, afin de réduire les déséquilibres entre calcul, mémoire et transfert de données.',
          'Le 22 juillet, AMD et Anthropic annoncent un partenariat stratégique prévoyant le déploiement pouvant atteindre 2 gigawatts de GPU Instinct de la série MI450 dans des systèmes Helios. Selon l’annonce, le déploiement du premier gigawatt devait commencer au premier semestre 2027. Cette formulation décrit un objectif de déploiement futur et non une capacité déjà installée en juillet 2026. Le chiffre exprimé en gigawatts correspond à une puissance électrique associée à l’infrastructure planifiée ; il ne désigne ni un nombre de GPU ni une mesure directe de puissance de calcul.',
          'Le 23 juillet, AMD détaille également sa collaboration avec Meta. Les deux entreprises indiquent travailler sur l’infrastructure IA à plusieurs niveaux : GPU Instinct, processeurs EPYC, réseau, logiciels et systèmes en rack. AMD précise que Meta développe des déploiements couvrant plusieurs générations d’accélérateurs, depuis MI300X et MI350X jusqu’à une solution personnalisée basée sur MI450. Une conception personnalisée ne doit pas être assimilée automatiquement à un produit standard disponible dans le commerce : elle peut être adaptée aux besoins et à l’environnement d’un client particulier.',
          'Les comparaisons de performances publiées par un fabricant doivent être lues avec attention. Un résultat de pointe en calcul FP4, par exemple, ne permet pas de conclure qu’un GPU sera plus rapide dans tous les modèles ou toutes les applications. Il faut connaître la précision numérique utilisée, la taille des modèles, le type de tâche, les conditions de mesure, le nombre de GPU et les logiciels employés. Les comparaisons entre infrastructures complètes doivent également prendre en compte le réseau, la mémoire et la consommation énergétique.'
        ],
        example: {
          statement: 'Un projet annonce une capacité électrique maximale de 2 gigawatts, dont un premier gigawatt doit être déployé dans une première phase. Quelle fraction de la capacité totale représente cette première phase ?',
          calculation: '1 GW ÷ 2 GW = 0,5, soit 50 %.',
          answer: 'La première phase représente 50 % de la capacité électrique annoncée. Il s’agit d’un objectif de déploiement communiqué par les partenaires, et non d’une capacité dont l’installation complète serait déjà démontrée.'
        },
        exercise: {
          question: 'Pourquoi faut-il connaître la précision numérique et la charge de travail avant de comparer deux GPU à partir d’un chiffre de performance ?',
          answer: 'Parce que les performances varient selon le format numérique, le modèle, le logiciel, la mémoire et la nature de la tâche. Un résultat obtenu dans un test précis ne peut pas être généralisé à toutes les applications.'
        },
        exercises: [
          {
            question: 'Quels éléments AMD associe-t-il dans la plateforme Helios ?',
            answer: 'Des GPU Instinct MI455X, des processeurs EPYC, le logiciel ROCm et des technologies réseau Pensando.'
          },
          {
            question: 'Le partenariat AMD-Anthropic de juillet 2026 signifie-t-il que 2 GW de GPU étaient déjà installés à cette date ?',
            answer: 'Non. L’annonce porte sur un déploiement pouvant atteindre 2 GW, avec une première phase annoncée pour 2027.'
          },
          {
            question: 'Que mesure le gigawatt dans une annonce d’infrastructure ?',
            answer: 'Une puissance électrique, et non un nombre de GPU ou une performance de calcul.'
          }
        ],
        sources: [
          {
            title: 'AMD — AAI 2026: AMD Launches AMD Helios Rackscale Solution for Frontier AI, 23 juillet 2026',
            url: 'https://newsroom.amd.com/news/aai-2026-helios-update/'
          },
          {
            title: 'AMD — AMD and Anthropic Announce Strategic Partnership to Deploy up to 2 Gigawatts of AMD Instinct MI450 Series GPUs, 22 juillet 2026',
            url: 'https://newsroom.amd.com/news/amd-anthropic-strategic-partnership/'
          },
          {
            title: 'AMD — From EPYC to Helios: AMD and Meta are Scaling the Future of AI, 23 juillet 2026',
            url: 'https://newsroom.amd.com/news/meta-ai-infrastructure-update/'
          },
          {
            title: 'AMD — AMD and OpenAI: Collaborating Across Every Layer of the Stack, 23 juillet 2026',
            url: 'https://newsroom.amd.com/news/aai-2026-openai-update/'
          }
        ]
      }
    },
    {
      id: 'techno-gpu-instinct-mi400-novembre',
      title: 'MI400 en novembre : MI430X, MI455X et introduction du MI450X (12 novembre 2026)',
      field: 'Technologie · GPU accélérateurs, IA et calcul scientifique · 12 novembre 2026',
      summary: 'Détailler les nouvelles informations d’AMD sur les déclinaisons MI430X, MI455X et MI450X, en distinguant caractéristiques publiées et résultats revendiqués.',
      lesson: {
        sections: [
          'Le 12 novembre 2026, AMD annonce de nouvelles informations concernant la famille Instinct MI400. Le communiqué porte sur trois orientations : le MI430X pour le calcul haute performance et les applications scientifiques, le MI455X intégré à l’infrastructure Helios et le MI450X présenté comme une option supplémentaire pour les clients Helios. Cette différenciation illustre la spécialisation croissante des accélérateurs : les besoins d’une simulation scientifique en double précision ne sont pas identiques à ceux d’un grand modèle de langage utilisé en inférence.',
          'Le MI430X est présenté par AMD pour le calcul scientifique, le calcul haute performance et certaines charges d’intelligence artificielle nécessitant des calculs de haute précision. La capacité FP64, ou double précision, est importante dans de nombreux domaines scientifiques, notamment certaines simulations numériques. Il ne faut toutefois pas conclure qu’un accélérateur doté d’une forte capacité FP64 sera automatiquement le meilleur choix pour l’inférence de tous les modèles : les formats numériques et les architectures optimales dépendent de l’application.',
          'AMD communique également des résultats de performance d’inférence pour le MI455X dans une configuration Helios. Ces résultats sont des mesures publiées par AMD. Pour les interpréter correctement, il faut consulter les conditions de test : modèles évalués, précision, nombre d’accélérateurs, configuration mémoire, logiciel et métrique retenue. Un résultat annoncé par le fabricant peut être utile pour comprendre le positionnement du produit, mais ne remplace pas une comparaison indépendante et reproductible entre plateformes.',
          'Le MI450X est introduit comme une autre option de la série MI400 pour les clients Helios. La fiche produit AMD indique une date de lancement au 12 novembre 2026 et une architecture CDNA 5. Elle mentionne notamment 288 Go de mémoire HBM4 pour la configuration publiée. Les capacités mémoire sont particulièrement importantes pour les modèles d’IA volumineux, car elles influencent la taille des paramètres et des données pouvant être conservés à proximité du calcul. Elles ne suffisent cependant pas à prédire seules la vitesse réelle d’exécution.',
          'La fiche technique du MI450X indique également des performances de pointe dans différents formats numériques. Ces valeurs doivent être associées à leur format précis : FP8, FP16 ou formats plus compacts ne représentent pas la même précision ni le même type de calcul. Les valeurs de pointe théoriques sont des maxima dans des conditions spécifiques ; elles ne sont pas équivalentes au débit soutenu d’une application réelle. La comparaison entre accélérateurs exige donc une méthodologie cohérente et des tests adaptés aux usages.'
        ],
        example: {
          statement: 'La fiche AMD du MI450X indique 288 Go de mémoire HBM4. Combien de téraoctets décimaux cela représente-t-il ?',
          calculation: '1 To = 1 000 Go. 288 Go ÷ 1 000 = 0,288 To.',
          answer: '288 Go correspondent à 0,288 To en unités décimales. Cette conversion décrit la capacité mémoire annoncée, pas la quantité de mémoire réellement disponible pour un modèle après prise en compte des réservations système.'
        },
        exercise: {
          question: 'Pourquoi faut-il distinguer les performances FP64 et FP8 lors de l’évaluation d’un accélérateur ?',
          answer: 'FP64 et FP8 correspondent à des formats numériques de précision différente et à des usages différents. Le calcul scientifique peut nécessiter la double précision, tandis que certaines charges d’IA exploitent des formats plus compacts. Les chiffres ne sont donc pas directement interchangeables.'
        },
        exercises: [
          {
            question: 'À quelle date AMD a-t-il introduit le MI450X dans son communiqué ?',
            answer: 'Le 12 novembre 2026.'
          },
          {
            question: 'Quelle architecture est indiquée pour le MI450X ?',
            answer: 'AMD CDNA 5.'
          },
          {
            question: 'Les performances de pointe théoriques correspondent-elles nécessairement aux performances d’une application réelle ?',
            answer: 'Non. Elles dépendent de conditions spécifiques et ne remplacent pas des mesures applicatives reproductibles.'
          }
        ],
        sources: [
          {
            title: 'AMD Newsroom — AMD Advances the Instinct MI400 Series for AI and Scientific Computing, 12 novembre 2026',
            url: 'https://newsroom.amd.com/news/amd-advances-instinct-mi400-series-ai-scientific-computing/'
          },
          {
            title: 'AMD — Fiche officielle du GPU Instinct MI450X',
            url: 'https://www.amd.com/en/products/accelerators/instinct/mi400/mi450x.html'
          },
          {
            title: 'AMD — Spécifications officielles des accélérateurs',
            url: 'https://www.amd.com/en/products/specifications/accelerators.html'
          },
          {
            title: 'AMD — Gamme Instinct MI400',
            url: 'https://www.amd.com/en/products/accelerators/instinct/mi400.html'
          }
        ]
      }
    },
    {
      id: 'techno-gpu-deploiements-scientifiques',
      title: 'Novembre 2026 : GPU AMD en production pour la recherche et les infrastructures IA (16–17 novembre 2026)',
      field: 'Technologie · Supercalculateurs, IA scientifique et services cloud · 16–17 novembre 2026',
      summary: 'Étudier l’ouverture du supercalculateur Lux aux chercheurs et le déploiement opérationnel de GPU MI350X par Neysa en Inde.',
      lesson: {
        sections: [
          'Le 16 novembre 2026, AMD annonce que le supercalculateur Lux est ouvert aux utilisateurs scientifiques au Oak Ridge National Laboratory, aux États-Unis. Le système est construit par HPE et associe des processeurs AMD EPYC, des GPU Instinct MI355X, le réseau AMD Pensando et le logiciel ROCm. Il est destiné à combiner intelligence artificielle, modélisation et simulation de haute performance. Ce type de machine illustre l’informatique hétérogène : le processeur généraliste et les accélérateurs GPU coopèrent, chacun prenant en charge les tâches pour lesquelles il est le mieux adapté.',
          'AMD indique que Lux figure au 14e rang de la liste TOP500 mentionnée dans son annonce. TOP500 classe les supercalculateurs à partir de résultats du benchmark LINPACK, qui mesure une catégorie définie de calcul en virgule flottante. Ce classement ne constitue pas une évaluation universelle de toutes les performances d’un système : les résultats sur l’IA, la mémoire, les simulations particulières ou l’efficacité énergétique peuvent suivre d’autres métriques. Il est donc important de préciser le benchmark lorsqu’un rang est cité.',
          'Le 17 novembre 2026, AMD annonce le déploiement opérationnel d’un cluster d’accélérateurs Instinct MI350X chez Neysa, en Inde, dans l’infrastructure Tytan. Le système est présenté pour des charges de production en IA générative, entraînement, ajustement de modèles, inférence et calcul haute performance. L’annonce indique une disponibilité d’infrastructure dédiée, mais ne fournit pas à elle seule une mesure indépendante de la qualité de service, du taux d’utilisation ou des performances obtenues par chaque client.',
          'Ces deux annonces montrent que l’évaluation d’un GPU ne peut pas être limitée à la fiche technique de la puce. Le résultat final dépend du serveur, des processeurs hôtes, de la mémoire, du réseau, du stockage, du refroidissement et de la pile logicielle. Les outils de programmation et bibliothèques d’optimisation influencent aussi la portabilité des applications et le temps nécessaire pour adapter un modèle à une architecture différente.',
          'ROCm est la plateforme logicielle ouverte d’AMD pour le calcul GPU. Elle comprend des outils, bibliothèques et environnements permettant de développer et d’exécuter des applications accélérées. La disponibilité d’un GPU ne garantit pas que toutes les applications CUDA fonctionnent sans adaptation : les développeurs doivent vérifier la compatibilité des bibliothèques, des frameworks, des pilotes et des versions logicielles. L’écosystème logiciel est ainsi un facteur déterminant dans le choix d’un accélérateur.'
        ],
        example: {
          statement: 'Un benchmark place un supercalculateur au rang 14 du classement TOP500. Peut-on en déduire qu’il est nécessairement le 14e meilleur système pour chaque application d’intelligence artificielle ?',
          calculation: 'TOP500 utilise le benchmark LINPACK. Celui-ci mesure une charge de calcul définie et ne couvre pas toutes les applications possibles.',
          answer: 'Non. Le rang TOP500 se rapporte au résultat du benchmark LINPACK. Les performances en IA, en simulation particulière ou en efficacité énergétique doivent être évaluées avec des métriques adaptées.'
        },
        exercise: {
          question: 'Pourquoi les performances d’un GPU installé dans un supercalculateur peuvent-elles différer de celles déduites de sa seule fiche technique ?',
          answer: 'Parce que le système complet dépend des processeurs hôtes, de la mémoire, du réseau, du stockage, du refroidissement, du logiciel et de la manière dont la charge de travail est répartie.'
        },
        exercises: [
          {
            question: 'Quel GPU AMD est mentionné dans la configuration du supercalculateur Lux ?',
            answer: 'L’AMD Instinct MI355X.'
          },
          {
            question: 'Quel benchmark est utilisé pour établir le classement TOP500 ?',
            answer: 'LINPACK, qui mesure une charge définie de calcul en virgule flottante.'
          },
          {
            question: 'Le déploiement de MI350X chez Neysa est-il présenté comme opérationnel dans l’annonce du 17 novembre ?',
            answer: 'Oui. AMD indique que le déploiement sur l’infrastructure Neysa Tytan est opérationnel.'
          }
        ],
        sources: [
          {
            title: 'AMD — Lux Supercomputer Opens to Scientific Users at Oak Ridge, 16 novembre 2026',
            url: 'https://newsroom.amd.com/news/amd-powered-lux-supercomputer-opens-scientific-users/'
          },
          {
            title: 'AMD — Neysa Scales AI Infrastructure in India with AMD Instinct MI350X GPUs on Tytan, 17 novembre 2026',
            url: 'https://newsroom.amd.com/news/neysa-scales-ai-infrastructure-india/'
          },
          {
            title: 'TOP500 — Liste officielle des supercalculateurs',
            url: 'https://www.top500.org/lists/top500/'
          },
          {
            title: 'AMD — Documentation ROCm',
            url: 'https://rocm.docs.amd.com/'
          }
        ]
      }
    },
    {
      id: 'techno-gpu-nvidia-vera-rubin',
      title: 'NVIDIA en décembre : Vera RTX PRO Server, Vera Rubin et calcul accéléré à l’échelle du système (1er décembre 2026)',
      field: 'Technologie · GPU professionnels, serveurs IA et informatique accélérée · 1er décembre 2026',
      summary: 'Analyser les annonces NVIDIA du GTC Washington : serveur Vera RTX PRO, plateforme Vera Rubin et projet d’infrastructure orbitale Kyber Galaxy.',
      lesson: {
        sections: [
          'Le 1er décembre 2026, lors du GTC de Washington, NVIDIA annonce le Vera RTX PRO Server, une plateforme serveur associant des processeurs NVIDIA Vera à des GPU RTX PRO 6000 Blackwell Server Edition. Le système est destiné aux charges professionnelles et aux outils utilisés par des agents logiciels, notamment dans la simulation, la conception, le calcul scientifique et le traitement de données. Cette annonce illustre une évolution du rôle des GPU : ils ne servent pas uniquement au rendu graphique ou à l’entraînement de réseaux neuronaux, mais accélèrent également des bibliothèques spécialisées utilisées par des applications professionnelles.',
          'NVIDIA annonce des configurations de serveur reposant sur son architecture modulaire MGX et des composants réseau tels que ConnectX et BlueField. La présence de processeurs, GPU, cartes réseau et unités de traitement de données dans un même système vise à réduire les goulots d’étranglement et à accélérer le déplacement des données. Le fabricant revendique jusqu’à 200 fois plus de performances que des serveurs reposant uniquement sur des processeurs x86 pour certains outils accélérés CUDA-X. Ce chiffre est une comparaison constructeur associée à une catégorie de tâches et ne signifie pas que toutes les applications sont 200 fois plus rapides.',
          'Le même jour, NVIDIA présente la plateforme Vera Rubin et annonce sa disponibilité générale dans certaines instances et infrastructures Amazon EC2. Vera Rubin désigne une plateforme d’infrastructure accélérée, et non une seule carte graphique isolée. L’ensemble associe des composants de calcul, de mémoire, d’interconnexion et de réseau. Pour les centres de données, l’unité de comparaison pertinente est souvent le système complet ou le rack, car les performances d’un modèle distribué dépendent de la communication entre accélérateurs autant que de la puissance de calcul d’une puce individuelle.',
          'NVIDIA annonce également Kyber Galaxy, une infrastructure Vera Rubin NVL72 adaptée à un projet de calcul orbital développé avec SpaceX. La société présente un objectif de lancement en 2027. Il s’agit d’un projet annoncé et non d’un centre de données orbital déjà en exploitation au 1er décembre 2026. L’intérêt technique évoqué concerne le traitement de données satellitaires et la possibilité d’effectuer davantage de calcul à proximité des sources de données. Les contraintes de rayonnement, de refroidissement, d’alimentation et de maintenance rendent toutefois ce contexte très différent d’un centre de données terrestre.',
          'Le 1er décembre, NVIDIA annonce aussi une collaboration avec Cerebras autour de l’inférence dite désagrégée. La proposition sépare deux étapes : le traitement du prompt, ou préremplissage, et la génération successive des jetons. L’annonce initiale associe des racks NVIDIA GB300 NVL72 au traitement des prompts et des systèmes Cerebras CS-3 à la génération rapide des jetons, avec le logiciel NVIDIA Dynamo pour coordonner le flux. Cette architecture montre qu’une application d’IA peut répartir différentes phases de calcul sur des matériels distincts lorsque leurs caractéristiques sont complémentaires.',
          'Ces annonces doivent être replacées dans le contexte du marché : les performances annoncées par NVIDIA sont des données de l’entreprise et les gains dépendent des logiciels, des modèles, des configurations et des tests. La disponibilité générale d’une instance cloud signifie qu’un service est proposé aux clients concernés, mais ne signifie pas que chaque configuration physique est accessible sans restriction dans toutes les régions. Les capacités et conditions commerciales doivent être vérifiées auprès du fournisseur cloud.'
        ],
        example: {
          statement: 'NVIDIA annonce un serveur pouvant accueillir huit GPU RTX PRO 6000 Blackwell Server Edition. Combien de GPU représentent cinq serveurs configurés de cette manière ?',
          calculation: '8 GPU par serveur × 5 serveurs = 40 GPU.',
          answer: 'Cinq serveurs de huit GPU représentent 40 GPU. Cette addition ne permet pas de déduire le débit d’un modèle distribué, qui dépend aussi des interconnexions et du parallélisme logiciel.'
        },
        exercise: {
          question: 'Pourquoi le chiffre « jusqu’à 200 fois plus rapide » annoncé pour le Vera RTX PRO Server ne doit-il pas être généralisé à tous les logiciels ?',
          answer: 'Parce qu’il se rapporte à des outils accélérés CUDA-X et à un protocole de comparaison précis avec des serveurs CPU x86. D’autres applications peuvent présenter des profils de calcul différents et obtenir des gains très différents.'
        },
        exercises: [
          {
            question: 'Quels GPU sont intégrés au Vera RTX PRO Server annoncé le 1er décembre 2026 ?',
            answer: 'Des NVIDIA RTX PRO 6000 Blackwell Server Edition.'
          },
          {
            question: 'Quel est le rôle annoncé de Kyber Galaxy ?',
            answer: 'Adapter une infrastructure Vera Rubin NVL72 à un projet de calcul orbital développé avec SpaceX, dont le lancement est annoncé pour 2027.'
          },
          {
            question: 'Quelle différence existe-t-il entre le préremplissage et la génération dans l’inférence désagrégée ?',
            answer: 'Le préremplissage traite le prompt d’entrée ; la génération produit ensuite les jetons de sortie de manière successive.'
          }
        ],
        sources: [
          {
            title: 'NVIDIA Newsroom — NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX, 1er décembre 2026',
            url: 'https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex'
          },
          {
            title: 'NVIDIA — Vera RTX PRO Server',
            url: 'https://www.nvidia.com/en-us/data-center/products/rtx-pro-server/'
          },
          {
            title: 'NVIDIA Newsroom — NVIDIA and US Technology Leaders Make Agents Faster and Safer, 1er décembre 2026',
            url: 'https://nvidianews.nvidia.com/news/nvidia-and-us-technology-leaders-make-agents-faster-and-safer/'
          },
          {
            title: 'NVIDIA — NVIDIA and AWS Bring Vera Rubin to General Availability on Amazon EC2, 1er décembre 2026',
            url: 'https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/'
          },
          {
            title: 'NVIDIA Newsroom — Cerebras and NVIDIA Collaborate to Accelerate Agentic Inference, 1er décembre 2026',
            url: 'https://nvidianews.nvidia.com/news/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference'
          }
        ]
      }
    },
    {
      id: 'techno-gpu-intel-arc-pro-b65',
      title: 'Intel Arc Pro B65 Super : une carte professionnelle renforcée pour les charges graphiques et l’inférence IA (3 décembre 2026)',
      field: 'Technologie · GPU professionnel et inférence locale · 3 décembre 2026',
      summary: 'Étudier la carte Intel Arc Pro B65 Super, ses caractéristiques publiées, son positionnement par rapport à la B65 standard et les limites des comparaisons de performances IA.',
      lesson: {
        sections: [
          'Le 3 décembre 2026, Intel annonce la carte graphique professionnelle Arc Pro B65 Super. Elle s’adresse aux stations de travail et à certains usages d’intelligence artificielle locale, notamment l’inférence. Intel indique que la carte conserve 20 cœurs Xe2 et 32 Go de mémoire GDDR6, avec une bande passante mémoire annoncée pouvant atteindre 608 Go/s. Ces caractéristiques la positionnent sur un segment différent des accélérateurs de centres de données de très grande taille : une carte de station de travail doit notamment tenir compte de la compatibilité avec les logiciels professionnels, des contraintes d’intégration et du refroidissement dans un poste de travail.',
          'La différence principale avec la version Arc Pro B65 standard concerne la fréquence graphique maximale annoncée : jusqu’à 2,75 GHz pour la B65 Super contre 2,4 GHz pour la B65. Intel indique également que les conceptions partenaires peuvent atteindre une puissance totale de carte de 260 W, contre 200 W pour la B65 standard. Les 20 cœurs Xe2 et les 32 Go de GDDR6 sont identiques dans les caractéristiques mises en avant. Une fréquence plus élevée peut augmenter les performances dans certaines charges, mais elle peut aussi accroître les besoins énergétiques et thermiques.',
          'Intel annonce que la B65 Super peut atteindre jusqu’à 91 % des performances d’inférence IA de l’Arc Pro B70 dans sa suite de tests. Le fabricant précise que ce résultat est une moyenne géométrique calculée sur plusieurs modèles, tailles de contexte et niveaux de concurrence, avec une configuration de test déterminée. Cette précision est importante : le résultat ne signifie pas que la B65 Super fournit 91 % des performances de la B70 dans chaque application, ni que la différence sera identique avec tous les modèles et logiciels.',
          'La carte est commercialisée par l’intermédiaire de partenaires fabricants de cartes additionnelles, ou AIB. Intel indique une disponibilité à partir du 3 décembre 2026 et précise que le prix dépend de la configuration finale du partenaire. Il n’existe donc pas un prix unique à déduire de l’annonce. Les fréquences, la puissance, le système de refroidissement et les connecteurs peuvent varier selon les modèles partenaires, ce qui impose de consulter la fiche du produit effectivement proposé.',
          'Cette annonce rappelle que le marché GPU ne se limite pas à la compétition entre accélérateurs géants pour centres de données. Les cartes professionnelles peuvent servir à la visualisation, à la création de contenu, à la conception assistée par ordinateur et à l’exécution locale de modèles. Le choix dépend de la mémoire disponible, des pilotes, des applications prises en charge, de la consommation, du bruit, du format de la carte et du coût total de possession. Une carte plus rapide dans un test IA ne sera pas nécessairement le meilleur choix pour un logiciel graphique particulier.'
        ],
        example: {
          statement: 'Intel annonce une fréquence maximale de 2,75 GHz pour la B65 Super contre 2,4 GHz pour la B65 standard. Quel est l’écart de fréquence en MHz ?',
          calculation: '2,75 GHz − 2,4 GHz = 0,35 GHz. 0,35 GHz × 1 000 = 350 MHz.',
          answer: 'L’écart annoncé est de 350 MHz. Cela ne permet pas de calculer directement un gain de performance identique dans toutes les applications.'
        },
        exercise: {
          question: 'Pourquoi le résultat « jusqu’à 91 % des performances de la B70 » doit-il être accompagné de la description du protocole de test ?',
          answer: 'Parce qu’il s’agit d’un résultat obtenu sur une suite de tests et des conditions précises. Les performances peuvent varier selon les modèles, les tailles de contexte, la concurrence, les logiciels et les paramètres utilisés.'
        },
        exercises: [
          {
            question: 'Combien de mémoire GDDR6 Intel annonce-t-il pour l’Arc Pro B65 Super ?',
            answer: '32 Go de GDDR6.'
          },
          {
            question: 'Quelle fréquence graphique maximale Intel annonce-t-il pour la B65 Super ?',
            answer: 'Jusqu’à 2,75 GHz.'
          },
          {
            question: 'Intel annonce-t-il un prix de vente unique pour toutes les cartes partenaires ?',
            answer: 'Non. Le prix varie selon la configuration et le modèle du partenaire AIB.'
          }
        ],
        sources: [
          {
            title: 'Intel Newsroom — Intel Launches New Intel Arc Pro B65 Super Workstation Graphics Card, 3 décembre 2026',
            url: 'https://www.intel.com/content/www/us/en/newsroom/news/client-computing/arc-pro-b65-super-workstation-graphics.html'
          },
          {
            title: 'Intel — Famille de cartes graphiques professionnelles Arc Pro',
            url: 'https://www.intel.com/content/www/us/en/products/details/discrete-gpus/arc/pro.html'
          }
        ]
      }
    }
  ]
},

{
  "id": "techno-informatique",
  "title": "Actualités des composants informatiques : décembre 2026",
  "note": "Six chapitres consacrés aux évolutions documentées des processeurs CPU, des GPU et accélérateurs IA, de la mémoire RAM, des SSD, des disques durs HDD et des technologies de fabrication et d’interconnexion. La période étudiée va du 01/01/2026 au 09/12/2026. Les annonces sont distinguées selon leur statut : commercialisation, production, expédition, échantillonnage, démonstration ou développement. Les performances annoncées par les fabricants sont des données constructeur et ne constituent pas une comparaison indépendante.",
  "chapters": [
    {
      "id": "processeurs-techno-informatique",
      "title": "Processeurs CPU : architectures, calcul hybride et accélération locale de l’IA",
      "field": "Technologie · Processeurs x86, CPU de serveur, SoC et NPU · Janvier à novembre 2026",
      "summary": "Étudier les évolutions des processeurs pour ordinateurs, stations de travail et centres de données. Le chapitre distingue les cœurs CPU généralistes, les accélérateurs IA intégrés et les architectures destinées aux serveurs.",
      "lesson": {
        "sections": [
          "Un processeur central (CPU, Central Processing Unit) exécute les instructions générales d’un système informatique. Ses performances dépendent notamment de l’architecture, du nombre de cœurs, de la fréquence, de la mémoire cache, de la bande passante mémoire, de la consommation et du logiciel. Une fréquence plus élevée ne garantit pas à elle seule une meilleure performance : les comparaisons doivent porter sur des charges de travail identiques, avec des configurations et des limites de puissance comparables. En 2026, les fabricants développent aussi des processeurs intégrant un NPU (Neural Processing Unit), une unité spécialisée dans certains calculs d’intelligence artificielle. Le CPU, le GPU et le NPU sont complémentaires : ils ne réalisent pas exactement les mêmes tâches et leur intérêt dépend du logiciel utilisé.",
          "Le 05/01/2026, AMD a présenté les processeurs embarqués Ryzen AI Embedded P100 et X100. AMD décrit une combinaison de cœurs CPU Zen 5, de graphiques RDNA 3.5 et d’un NPU XDNA 2. La série P100 annoncée au lancement comprend des configurations de 4 à 6 cœurs CPU et une capacité annoncée pouvant atteindre 50 TOPS pour le NPU. TOPS signifie trillions d’opérations par seconde dans la convention anglo-saxonne, mais ce chiffre théorique ne suffit pas à mesurer la vitesse réelle d’une application d’IA. Ces composants visent notamment les systèmes embarqués, l’automobile et l’automatisation industrielle ; ils ne doivent pas être confondus avec des processeurs de PC de bureau classiques.",
          "Le 02/03/2026, AMD a annoncé l’extension de la famille Ryzen AI 400 et Ryzen AI PRO 400 pour les PC et stations de travail. Le constructeur met en avant l’exécution locale de certaines fonctions d’IA et un NPU pouvant atteindre 50 TOPS dans la communication consacrée à cette gamme. Le calcul local peut réduire la dépendance à un service distant et limiter l’envoi de certaines données, mais cela dépend de l’application, de ses réglages et de la politique de traitement des données. La présence d’un NPU ne signifie pas que tous les modèles d’IA peuvent fonctionner intégralement sur le PC : la mémoire disponible, la puissance, la précision numérique et l’optimisation logicielle restent déterminantes.",
          "Le 22/04/2026, AMD a annoncé la commercialisation du Ryzen 9 9950X3D2 Dual Edition. La société le présente comme son premier processeur de bureau doté de 2 ensembles de mémoire cache 3D V-Cache, avec 208 Mo de cache total annoncés et une architecture Zen 5. La mémoire cache est une mémoire très rapide située dans le processeur ou à proximité immédiate de ses unités de calcul. Augmenter sa capacité peut réduire certains accès à la RAM, notamment dans les programmes sensibles à la latence et aux accès répétitifs. Le gain réel varie toutefois selon les jeux et applications : une grande quantité de cache ne garantit pas une amélioration uniforme dans tous les logiciels.",
          "Le 10/11/2026, AMD a annoncé la disponibilité générale de sa 6e génération de processeurs serveur EPYC SP7 fondés sur l’architecture Zen 6. L’annonce concerne le marché des centres de données, où les CPU assurent l’exécution des systèmes, des services, des bases de données, de la virtualisation et de tâches préparatoires ou complémentaires aux accélérateurs IA. Les systèmes équipés de ces processeurs sont annoncés comme expédiés par les principaux fabricants de serveurs. Il faut distinguer cette disponibilité générale de la disponibilité immédiate de chaque configuration chez chaque intégrateur ou fournisseur cloud. Pour les processeurs Intel, la salle de presse du fabricant publiait également en 2026 des actualités sur les plateformes Core Ultra et les usages informatiques avec IA ; les références et dates de lancement doivent être vérifiées sur les fiches produits propres à chaque modèle.",
          "Pour comparer correctement des CPU en 2026, il faut relever au minimum le nombre de cœurs et de threads, la génération d’architecture, la fréquence de base et maximale, la taille du cache, la puissance thermique configurée, le type de mémoire pris en charge, les lignes PCI Express et les fonctions d’accélération. Les mesures de performance doivent être associées à un protocole publié : logiciel, version, durée, système de refroidissement, mémoire et limite de puissance. Les chiffres TOPS des NPU, les fréquences maximales et les résultats internes des constructeurs ne sont pas directement interchangeables. Une comparaison sérieuse sépare les performances CPU classiques, les performances GPU et les performances NPU."
        ],
        "example": {
          "statement": "Un constructeur annonce un NPU de 50 TOPS. Que permet de conclure cette donnée ?",
          "calculation": "TOPS est une mesure de débit théorique d’opérations. Elle ne décrit pas, à elle seule, la latence, la précision, la consommation ni la performance d’un modèle précis.",
          "answer": "On peut conclure que le fabricant annonce une capacité théorique maximale de 50 TOPS dans les conditions définies par sa méthode. On ne peut pas en déduire qu’une application sera 50 fois plus rapide, ni comparer directement ce chiffre à celui d’un autre NPU sans connaître les précisions numériques et les conditions de mesure."
        },
        "exercise": {
          "question": "Pourquoi un NPU intégré à un processeur ne remplace-t-il pas systématiquement le CPU et le GPU ?",
          "answer": "Le CPU traite les instructions générales, le GPU convient aux traitements fortement parallèles et le NPU accélère certains calculs d’IA. Le logiciel doit aussi être conçu pour utiliser l’unité concernée."
        },
        "exercises": [
          {
            "question": "Quelle architecture AMD est citée pour les processeurs EPYC de 6e génération annoncés en novembre 2026 ?",
            "answer": "Zen 6."
          },
          {
            "question": "À quoi sert principalement la mémoire cache d’un CPU ?",
            "answer": "À conserver temporairement des données et instructions fréquemment utilisées afin de réduire certains accès à la mémoire principale."
          },
          {
            "question": "Une fréquence maximale plus élevée suffit-elle à désigner le meilleur processeur ?",
            "answer": "Non. L’architecture, le nombre de cœurs, le cache, la puissance, la mémoire, le refroidissement et le logiciel influencent aussi les résultats."
          }
        ],
        "sources": [
          {
            "title": "AMD Newsroom — Ryzen AI Embedded, 05/01/2026",
            "url": "https://newsroom.amd.com/news/amd-introduces-ryzen-ai-embedded-processor-portfol/"
          },
          {
            "title": "AMD Newsroom — Ryzen AI 400 Series, 02/03/2026",
            "url": "https://newsroom.amd.com/news/amd-gives-consumers-and-businesses-more-ai-pc-opti/"
          },
          {
            "title": "AMD Newsroom — Ryzen 9 9950X3D2 Dual Edition, 22/04/2026",
            "url": "https://newsroom.amd.com/news/amd-launches-ryzen-9-9950x3d2-dual-edition-processor/"
          },
          {
            "title": "AMD Newsroom — 6th Gen EPYC, 10/11/2026",
            "url": "https://newsroom.amd.com/news/6th-gen-epyc-lead-ai-enterprise-computing/"
          },
          {
            "title": "Intel Newsroom — actualités officielles des produits et plateformes",
            "url": "https://www.intel.com/content/www/us/en/newsroom/home.html"
          }
        ]
      }
    },
    {
      "id": "disques-hdd-techno-informatique",
      "title": "Disques durs HDD : enregistrement HAMR, densité surfacique et stockage massif",
      "field": "Technologie · Disques magnétiques, HAMR et centres de données · Mars 2026",
      "summary": "Expliquer pourquoi les disques durs restent utilisés pour le stockage massif et comment l’enregistrement magnétique assisté par chaleur augmente la densité des données.",
      "lesson": {
        "sections": [
          "Un disque dur HDD (Hard Disk Drive) stocke les données sur des plateaux magnétiques en rotation. Une tête de lecture-écriture se déplace au-dessus de la surface pour lire ou modifier les informations. Contrairement à un SSD, un HDD comporte des pièces mécaniques ; son temps d’accès dépend notamment de la rotation des plateaux et du déplacement de la tête. Les HDD restent pertinents dans les centres de données et les systèmes d’archivage en raison de leur coût par téraoctet et de leur capacité élevée. Les SSD sont généralement plus rapides pour les accès aléatoires et les latences faibles, tandis que les HDD sont adaptés aux volumes importants de données qui ne nécessitent pas la même réactivité.",
          "La densité surfacique correspond à la quantité de données enregistrées sur une surface donnée du support magnétique. Augmenter cette densité permet de stocker davantage de données sans augmenter proportionnellement le nombre ou la taille des plateaux. Toutefois, réduire la taille des zones magnétiques rend leur écriture plus difficile et exige une meilleure précision du système de lecture-écriture. Les fabricants développent donc des technologies de têtes, de matériaux, de contrôle et d’enregistrement afin de poursuivre l’augmentation des capacités tout en maintenant la fiabilité.",
          "HAMR signifie Heat-Assisted Magnetic Recording, ou enregistrement magnétique assisté par chaleur. Le principe consiste à chauffer très brièvement une petite zone du support pendant l’écriture afin de faciliter la modification de son état magnétique. Le chauffage est localisé et temporaire ; il ne s’agit pas de chauffer l’ensemble du disque. Cette technique permet d’utiliser des matériaux plus stables qui peuvent conserver des bits plus petits, ce qui favorise l’augmentation de la densité. Le système nécessite une intégration précise entre la source laser, la tête, les matériaux du plateau et l’électronique de commande.",
          "Le 03/03/2026, Seagate a annoncé que sa plateforme Mozaic 4+ fondée sur HAMR était qualifiée et en production chez 2 fournisseurs hyperscale. L’entreprise indiquait des capacités allant jusqu’à 44 To et plus de 4 To par plateau pour cette génération. Seagate précisait que les disques avaient commencé à être expédiés en volume à ces clients hyperscale. Ces informations décrivent l’état annoncé par le fabricant pour des déploiements spécifiques ; elles ne signifient pas que chaque modèle de 44 To est immédiatement disponible dans tous les magasins ou pour tous les marchés. La feuille de route vers 10 To par plateau et des capacités de disque plus élevées est une trajectoire annoncée, pas une capacité déjà commercialisée à cette date.",
          "La technologie HAMR doit être évaluée sur plusieurs critères : capacité totale, densité par plateau, taux d’erreur, fiabilité à long terme, consommation, vibrations, température, performances de lecture-écriture et coût d’exploitation. Dans un centre de données, la densité de stockage par rack est importante, car elle influe sur l’espace, l’alimentation et le refroidissement. Les disques de grande capacité peuvent réduire le nombre d’unités nécessaires pour stocker un volume donné, mais la performance globale dépend aussi du nombre de disques, de leur organisation en grappes, du réseau et des mécanismes de redondance.",
          "Les technologies HDD et SSD répondent donc à des besoins complémentaires. Les SSD sont adaptés aux données sollicitées fréquemment, aux bases de données sensibles à la latence et aux traitements nécessitant de nombreux accès rapides. Les HDD sont utiles pour conserver de très grands volumes de données à un coût par capacité généralement plus bas. Les architectures de stockage combinent souvent plusieurs niveaux : mémoire vive pour les données immédiatement utilisées, SSD pour les accès rapides et HDD pour les données volumineuses ou moins fréquemment consultées. Le choix dépend du coût total, de la fréquence d’accès, des exigences de disponibilité et du temps de restauration acceptable."
        ],
        "example": {
          "statement": "Un disque dur HAMR est annoncé avec une capacité de 44 To. Que faut-il vérifier avant de comparer cette capacité à celle d’un autre HDD ?",
          "calculation": "Il faut vérifier la capacité commercialisée du modèle exact, le nombre de plateaux, la technologie d’enregistrement, le format, l’interface et le marché visé.",
          "answer": "Il faut comparer des modèles réellement identifiés et disponibles dans le même contexte. Une capacité maximale annoncée pour une plateforme ou un client hyperscale ne prouve pas que toutes les variantes sont commercialisées au détail."
        },
        "exercise": {
          "question": "Pourquoi les HDD restent-ils utiles malgré la vitesse supérieure des SSD ?",
          "answer": "Ils permettent de stocker de très grandes capacités à un coût par téraoctet généralement avantageux, notamment pour les données peu sollicitées et les centres de données."
        },
        "exercises": [
          {
            "question": "Que signifie HAMR ?",
            "answer": "Heat-Assisted Magnetic Recording, ou enregistrement magnétique assisté par chaleur."
          },
          {
            "question": "Quelle capacité maximale Seagate a-t-il annoncée pour Mozaic 4+ en mars 2026 ?",
            "answer": "Jusqu’à 44 To pour les disques de cette plateforme annoncés dans le communiqué."
          },
          {
            "question": "Le chauffage HAMR concerne-t-il tout le plateau pendant l’écriture ?",
            "answer": "Non. Le principe repose sur le chauffage très localisé et temporaire de la zone écrite."
          }
        ],
        "sources": [
          {
            "title": "Seagate — Mozaic 4+ et disques HAMR jusqu’à 44 To, 03/03/2026",
            "url": "https://www.seagate.com/stories/articles/seagate-delivers-industrys-highest-capacity-hard-drives-with-next-generation-mozaic-4/"
          },
          {
            "title": "Seagate — explication de la plateforme Mozaic et de la densité, 03/03/2026",
            "url": "https://www.seagate.com/blog/as-data-grows-mozaic-keeps-scaling-with-it/"
          }
        ]
      }
    },
    {
      "id": "ssd-nand-techno-informatique",
      "title": "SSD et mémoire NAND : PCIe 6.0, NVMe et stockage à très haut débit",
      "field": "Technologie · SSD client et entreprise, NAND 3D, NVMe et PCI Express · Juillet à décembre 2026",
      "summary": "Examiner les progrès des SSD, les interfaces PCIe 6.0, les contrôleurs, la mémoire NAND et les usages du stockage flash dans les infrastructures IA.",
      "lesson": {
        "sections": [
          "Un SSD (Solid State Drive) stocke les données dans de la mémoire flash NAND et ne comporte pas de plateaux magnétiques en rotation. Un SSD comprend généralement des puces NAND, un contrôleur, un micrologiciel et parfois une mémoire tampon. Le contrôleur organise les accès, la correction d’erreurs, la gestion des blocs, l’usure et la traduction entre adresses logiques et emplacements physiques. La mémoire NAND s’use au fil des cycles d’écriture et d’effacement ; les contrôleurs utilisent donc des mécanismes de répartition de l’usure, de correction d’erreurs et de remplacement de blocs défectueux. Les performances dépendent du type de NAND, du nombre de canaux, du contrôleur, de la capacité, du cache, de la température et de la charge de travail.",
          "NVMe est un protocole de communication conçu pour les supports de stockage non volatils, notamment les SSD connectés via PCI Express. PCIe fournit la liaison physique et le débit entre le périphérique et le système ; NVMe définit la manière dont les commandes de stockage sont organisées. Les générations successives de PCIe augmentent le débit potentiel, mais le SSD, le contrôleur, le nombre de lignes, la plateforme et le logiciel doivent tous être compatibles. Installer un SSD PCIe 6.0 sur une plateforme plus ancienne ne permet pas de bénéficier automatiquement de la vitesse maximale de l’interface de nouvelle génération.",
          "Le 08/07/2026, Samsung a annoncé la production de masse du SSD professionnel PM1763 fondé sur PCIe 6.0. Le constructeur indique l’utilisation de sa 9e génération de V-NAND et d’un contrôleur gravé en 4 nm. Pour la version de 16 To, Samsung annonce des débits séquentiels pouvant atteindre 28 400 Mo/s en lecture et 21 900 Mo/s en écriture. Ces chiffres sont des performances maximales annoncées pour une configuration précise ; ils ne correspondent pas nécessairement aux débits soutenus sur toute la capacité ou dans des accès aléatoires. Le produit vise les serveurs IA et le calcul haute performance, pas le remplacement direct de tous les SSD grand public.",
          "Le 04/08/2026, Kioxia a annoncé la série GP1, un SSD PCIe 6.0 utilisant sa mémoire XL-FLASH de 2e génération. Le fabricant annonce jusqu’à 10 millions d’IOPS en lecture aléatoire et indique une conception orientée vers les accès directs des GPU et les infrastructures IA. IOPS signifie opérations d’entrée-sortie par seconde. Cette mesure est utile pour caractériser certaines charges de petits accès aléatoires, mais elle ne doit pas être confondue avec un débit séquentiel en Mo/s ou Go/s. Kioxia indiquait que les échantillons d’évaluation seraient disponibles pour certains clients à la fin de 2026 : il faut donc distinguer l’annonce, l’échantillonnage et une commercialisation générale.",
          "La mémoire NAND 3D empile verticalement des couches de cellules afin d’augmenter la densité de stockage. Les générations récentes améliorent notamment le nombre de couches, la densité, la vitesse d’interface et la gestion des cellules. Les cellules TLC stockent 3 bits par cellule et les cellules QLC 4 bits par cellule ; augmenter le nombre de bits par cellule permet d’accroître la densité, mais rend la gestion des niveaux de tension plus complexe et peut influencer l’endurance et les performances. Les résultats varient selon le contrôleur, le cache, le micrologiciel et la stratégie du fabricant. Il serait donc incorrect de déduire la durée de vie d’un SSD uniquement à partir du type TLC ou QLC.",
          "Les SSD d’entreprise sont évalués selon des critères différents des SSD destinés aux PC personnels : latence, endurance en écritures, cohérence des performances, protection contre les pertes d’alimentation, capacité, gestion thermique et disponibilité. Dans les centres de données, les SSD rapides peuvent stocker les données fréquemment consultées ou servir de niveau intermédiaire entre mémoire vive et stockage massif. Pour les charges d’IA, ils peuvent notamment accueillir des données et des caches de grande taille, mais ils ne remplacent pas la mémoire DRAM ou HBM pour les données qui doivent être accessibles avec une latence beaucoup plus faible.",
          "Le refroidissement devient important à mesure que les débits et la densité augmentent. Samsung mentionne une optimisation pour le refroidissement liquide dans le contexte du PM1763 destiné aux serveurs. Cela ne signifie pas que tous les SSD PCIe 6.0 exigent un refroidissement liquide : le besoin dépend de la consommation, de l’environnement, du flux d’air, de la charge et des limites thermiques du produit. Une installation doit suivre les recommandations du fabricant et vérifier la compatibilité du dissipateur, du boîtier et de la plateforme."
        ],
        "example": {
          "statement": "Un SSD annonce 10 millions d’IOPS en lecture aléatoire. Que mesure cette valeur ?",
          "calculation": "IOPS signifie opérations d’entrée-sortie par seconde. La valeur dépend notamment de la taille des blocs, de la profondeur de file, du nombre de threads et du profil de lecture utilisé.",
          "answer": "Elle mesure le nombre d’opérations d’accès par seconde dans les conditions du test annoncé. Elle ne donne pas directement le débit séquentiel en Mo/s et ne garantit pas la même performance dans toutes les applications."
        },
        "exercise": {
          "question": "Quelle différence existe-t-il entre PCIe et NVMe ?",
          "answer": "PCIe est une interconnexion matérielle ; NVMe est un protocole de commande de stockage conçu pour les mémoires non volatiles et généralement utilisé sur PCIe."
        },
        "exercises": [
          {
            "question": "Quelle génération de PCI Express utilise le Samsung PM1763 annoncé en juillet 2026 ?",
            "answer": "PCIe 6.0."
          },
          {
            "question": "Que signifie IOPS ?",
            "answer": "Input/Output Operations Per Second, soit opérations d’entrée-sortie par seconde."
          },
          {
            "question": "Un SSD PCIe 6.0 fonctionne-t-il nécessairement à son débit maximal sur une carte mère PCIe 4.0 ?",
            "answer": "Non. La liaison négocie une génération prise en charge par les deux côtés et le débit est limité par la plateforme."
          }
        ],
        "sources": [
          {
            "title": "Samsung Newsroom — production de masse du PM1763, 08/07/2026",
            "url": "https://news.samsung.com/global/samsung-begins-mass-production-of-pm1763-ssd-optimized-for-next-generation-ai-infrastructure"
          },
          {
            "title": "Kioxia — SSD PCIe 6.0 GP1, 04/08/2026",
            "url": "https://apac.kioxia.com/en-apac/business/news/2026/20260804-1.html"
          },
          {
            "title": "Micron — actualités et portefeuille SSD",
            "url": "https://www.micron.com/about/press/news"
          }
        ]
      }
    },
    {
      "id": "memoire-ram-techno-informatique",
      "title": "Mémoire RAM : DDR5, HBM4, modules haute capacité et interconnexion CXL",
      "field": "Technologie · DRAM, DDR5, HBM, LPDDR et CXL · Septembre à décembre 2026",
      "summary": "Analyser la mémoire vive des PC et serveurs, la mémoire HBM des accélérateurs et les solutions CXL qui permettent d’étendre ou de partager la capacité mémoire.",
      "lesson": {
        "sections": [
          "La mémoire vive DRAM conserve temporairement les données nécessaires aux programmes en cours d’exécution. La DDR5 est une génération de mémoire système utilisée dans de nombreux ordinateurs et serveurs récents. Les performances d’un sous-système mémoire dépendent de la fréquence de transfert, de la largeur du bus, du nombre de canaux, des latences, du contrôleur mémoire et de la configuration des modules. Les débits annoncés en MT/s représentent des transferts par seconde et ne sont pas exactement une fréquence d’horloge exprimée en MHz. La capacité, la vitesse et la compatibilité doivent être vérifiées ensemble : le processeur et la carte mère imposent des limites qui peuvent empêcher un module d’atteindre sa vitesse commerciale maximale.",
          "Le 15/09/2026, Micron a annoncé la démonstration d’un module serveur DDR5 RDIMM de 512 Go, avec des vitesses annoncées pouvant atteindre 9 200 MT/s. Le fabricant attribue cette densité à des innovations de packaging vertical des puces mémoire. Micron précise que des validations sont conduites sur plusieurs plateformes serveur, notamment avec AMD et Intel. Une démonstration ou une validation sur des plateformes ne signifie pas que tous les serveurs existants acceptent ce module. Les RDIMM sont des modules enregistrés destinés principalement aux serveurs et stations de travail compatibles ; ils ne sont pas interchangeables avec les DIMM non enregistrés de tous les PC de bureau.",
          "Le 12/10/2026, Marvell a annoncé les expanseurs mémoire Structera X de 2e génération compatibles CXL 3.2, avec six canaux mémoire DDR4 ou DDR5 selon la variante. Le fabricant annonce une connectivité PCIe 6.0 et des capacités maximales par contrôleur allant jusqu’à 9 To de DDR4 ou 6 To de DDR5. Ces produits sont destinés aux infrastructures de centres de données et à l’extension de mémoire pour les charges d’inférence IA. Marvell indiquait un échantillonnage prévu au 1er trimestre 2027 pour cette nouvelle génération : il s’agit donc d’une annonce et d’un calendrier prévisionnel, pas d’une disponibilité commerciale générale au 09/12/2026.",
          "CXL (Compute Express Link) est une interconnexion permettant à des processeurs et à des dispositifs compatibles d’accéder à des ressources mémoire de manière cohérente selon les capacités de la plateforme. L’objectif est notamment de mieux utiliser la mémoire, d’augmenter la capacité disponible et, dans certains systèmes, de partager des ressources entre plusieurs hôtes. CXL ne transforme pas toute mémoire distante en mémoire identique à la DRAM locale : la latence, la bande passante, la topologie, la sécurité et le support logiciel diffèrent. Les gains dépendent de l’application et de la façon dont les données sont placées entre mémoire locale et mémoire étendue.",
          "Le 01/12/2026, Micron a annoncé l’échantillonnage de modules DDR5 CSODIMM et CUDIMM de 64 Go basés sur sa technologie DRAM 1-gamma. La société indique un débit initial de 8 000 MT/s et des grades de vitesse prévus pouvant atteindre 9 200 MT/s. Ces modules visent notamment les PC et stations de travail pour lesquels la capacité mémoire peut limiter l’exécution de modèles d’IA locaux. Le terme « échantillonnage » signifie que des unités sont fournies à des partenaires pour évaluation ; il ne signifie pas nécessairement que tous les consommateurs peuvent acheter immédiatement les modules dans le commerce.",
          "La HBM (High Bandwidth Memory) est une mémoire DRAM empilée en plusieurs couches et reliée par des connexions verticales. Elle est placée très près du processeur ou de l’accélérateur afin de fournir une bande passante élevée avec une empreinte physique limitée. Micron présente en 2026 la HBM4, avec des produits de 12 couches et des échantillons de 16 couches selon les annonces et les étapes de qualification. Les valeurs de bande passante et d’efficacité publiées par un fournisseur doivent être lues avec la configuration exacte et le produit de comparaison. La HBM est distincte de la DDR5 : elle répond à des besoins différents et n’est pas un remplacement direct des barrettes DIMM classiques.",
          "Le 07/12/2026, Penguin Solutions a annoncé une carte mémoire CXL utilisant des modules DDR4. Cette approche vise à réutiliser des stocks ou des équipements DDR4 dans des infrastructures compatibles, notamment lorsque la disponibilité et le coût de la mémoire récente deviennent des contraintes. Il s’agit d’une annonce de fournisseur ; la pertinence dépend de la validation système, du support CXL, des performances attendues et des exigences de fiabilité. Enfin, la DDR6 a fait l’objet d’une présentation préliminaire en novembre 2026, mais les informations publiques consultées ne permettent pas de la décrire comme une génération de modules grand public largement commercialisée au 09/12/2026. Les caractéristiques en développement ne doivent pas être traitées comme une spécification finale."
        ],
        "example": {
          "statement": "Un serveur utilise un module mémoire annoncé à 9 200 MT/s. Que représente cette unité ?",
          "calculation": "MT/s signifie millions de transferts par seconde. 9 200 MT/s correspond à 9 200 millions de transferts par seconde pour l’interface considérée.",
          "answer": "Il s’agit d’un débit de transfert, pas d’une capacité mémoire. La capacité se mesure en Go ou To ; le débit de transfert se mesure en MT/s."
        },
        "exercise": {
          "question": "Pourquoi la HBM est-elle particulièrement utile aux accélérateurs IA ?",
          "answer": "Elle fournit une bande passante mémoire très élevée grâce à des puces DRAM empilées et placées à proximité de l’accélérateur."
        },
        "exercises": [
          {
            "question": "Quelle capacité Micron a-t-il annoncée pour son module DDR5 RDIMM démontré le 15/09/2026 ?",
            "answer": "512 Go."
          },
          {
            "question": "Que signifie CXL ?",
            "answer": "Compute Express Link."
          },
          {
            "question": "Un échantillon de mémoire est-il nécessairement un produit disponible à grande échelle ?",
            "answer": "Non. Il est destiné à l’évaluation ou à la qualification par des partenaires et clients."
          }
        ],
        "sources": [
          {
            "title": "Micron — module DDR5 RDIMM de 512 Go, 15/09/2026",
            "url": "https://investors.micron.com/news/press-release/2026/Micron-Advances-Memory-Innovation-With-the-Worlds-First-Ultra-Dense-Module-for-Next-Generation-Servers/default.aspx"
          },
          {
            "title": "Marvell — expanseurs mémoire CXL 3.2, 12/10/2026",
            "url": "https://www.marvell.com/company/newsroom/marvell-structera-x-cxl-3-2-memory-expanders-ai-inference.html"
          },
          {
            "title": "Micron — DDR5 64 Go 1-gamma, 01/12/2026",
            "url": "https://www.micron.com/about/press/news/micron-expands-ai-pc-memory-portfolio"
          },
          {
            "title": "Micron — présentation technique HBM4",
            "url": "https://www.micron.com/products/memory/hbm/hbm4"
          },
          {
            "title": "Penguin Solutions — carte mémoire DDR4 compatible CXL, 07/12/2026",
            "url": "https://ir.penguinsolutions.com/files/doc_news/Penguin-Solutions-Introduces-CXL-Enabled-DDR4-Module-to-Help-Address-Memory-Shortages-in-AI-Data-Centers-e44bf446e-2026.pdf"
          },
          {
            "title": "TechPowerUp — compte rendu de la présentation préliminaire JEDEC DDR6, 18/11/2026",
            "url": "https://www.techpowerup.com/354995/jedec-previews-next-generation-ddr6-dram"
          }
        ]
      }
    },
    {
      "id": "fabrication-interconnexions-techno-informatique",
      "title": "Fabrication des semi-conducteurs : packaging avancé, interconnexions et infrastructures IA",
      "field": "Technologie · Gravure, assemblage 2.5D/3D, interconnexions, alimentation et refroidissement · 2026",
      "summary": "Relier les innovations des composants aux procédés industriels qui les rendent possibles : fabrication des puces, assemblage avancé, interconnexion mémoire-processeur et contraintes énergétiques.",
      "lesson": {
        "sections": [
          "Un composant informatique moderne est le résultat de plusieurs étapes industrielles : conception du circuit, fabrication des transistors sur une tranche de silicium, découpe, assemblage dans un boîtier, tests et qualification. La finesse de gravure est un indicateur de génération de procédé, mais elle ne décrit pas à elle seule la qualité d’une puce. Les performances dépendent également de l’architecture, des bibliothèques de conception, des matériaux, de la densité, des interconnexions, du rendement de fabrication et de la gestion thermique. Les appellations commerciales des nœuds de fabrication ne correspondent pas nécessairement à une dimension physique unique mesurable sur chaque transistor.",
          "Le packaging avancé regroupe les techniques permettant de connecter plusieurs puces dans un même ensemble. Les architectures dites chiplet répartissent les fonctions entre plusieurs petites puces spécialisées plutôt que de tout intégrer dans un seul grand circuit. Cette approche peut améliorer le rendement de fabrication, faciliter la réutilisation de blocs et permettre de combiner des procédés différents. Elle crée toutefois des défis d’interconnexion : les échanges entre chiplets doivent offrir une bande passante suffisante, une latence maîtrisée, une consommation limitée et une fiabilité adaptée. Les connexions verticales, les interposeurs et les ponts de silicium font partie des techniques employées selon les produits.",
          "Les systèmes d’IA augmentent la demande en calcul, mémoire, stockage et réseau. Un accélérateur ne fonctionne pas isolément : il dépend de la mémoire HBM ou DDR, des SSD, des interfaces PCIe ou d’autres liens spécialisés, de l’alimentation et du refroidissement. Le débit utile du système peut être limité par le composant le plus contraignant. Par exemple, un accélérateur très puissant peut attendre les données si la mémoire ou le réseau ne suit pas. C’est pourquoi les concepteurs cherchent à rapprocher la mémoire du calcul, à augmenter la bande passante et à organiser les données en plusieurs niveaux.",
          "Le 12/10/2026, Marvell a présenté une génération d’expanseurs mémoire CXL 3.2 avec connectivité PCIe 6.0. Cette annonce illustre le rapprochement entre les technologies de mémoire, d’interconnexion et de calcul. Le fabricant annonce la possibilité de connecter plusieurs hôtes et de mutualiser une capacité mémoire importante selon la configuration. Les valeurs maximales annoncées par Marvell dépendent du modèle et de l’architecture utilisée. Le produit de nouvelle génération devait entrer en phase d’échantillonnage au 1er trimestre 2027 ; au 09/12/2026, il ne faut donc pas le présenter comme déjà largement déployé.",
          "Le 03/12/2026, SEMI a rapporté une hausse annuelle de 45 % des facturations mondiales d’équipements de fabrication de semi-conducteurs au 3e trimestre 2026, pour atteindre 48,84 milliards de dollars américains. Les facturations d’équipements reflètent les ventes des fournisseurs d’outils de production aux fabricants de puces ; elles ne sont pas équivalentes à la valeur des ventes de processeurs, de mémoire ou de cartes graphiques. Cette donnée fournit un indicateur de l’investissement industriel dans la capacité de production, notamment dans un contexte de demande soutenue par les infrastructures d’IA.",
          "La densification des composants augmente la quantité de chaleur à extraire dans certaines configurations. Les systèmes peuvent utiliser des dissipateurs, des ventilateurs, des chambres à vapeur ou des boucles de refroidissement liquide direct. Le refroidissement liquide peut améliorer l’extraction thermique à forte densité, mais il nécessite une conception adaptée, des contrôles de fuite, une maintenance et une infrastructure compatible. Le refroidissement ne doit pas être séparé de l’alimentation électrique : les choix de tension, de conversion de puissance, de distribution et de rendement influencent la consommation et la stabilité de l’ensemble.",
          "Les progrès matériels doivent enfin être évalués à l’échelle du système. Une puce plus rapide peut exiger davantage de mémoire, de puissance et de refroidissement ; une mémoire plus rapide peut demander un contrôleur et un circuit imprimé adaptés ; un SSD plus performant peut nécessiter une plateforme PCIe récente. Les critères de choix incluent donc la compatibilité, le coût total, la disponibilité, la fiabilité, la consommation, les performances mesurées et la durée de support. Les annonces industrielles doivent être datées et qualifiées selon leur statut réel : prototype, démonstration, échantillon, qualification, production ou livraison."
        ],
        "example": {
          "statement": "Un communiqué annonce une technologie de packaging avancé et un échantillonnage prévu au 1er trimestre 2027. Peut-on dire que les produits sont déjà disponibles en décembre 2026 ?",
          "calculation": "Il faut distinguer la date d’annonce, la période d’échantillonnage, la qualification client, le début de production et la livraison commerciale.",
          "answer": "Non. Un échantillonnage prévu au 1er trimestre 2027 est une étape future par rapport au 09/12/2026. Il ne prouve pas une disponibilité commerciale en décembre 2026."
        },
        "exercise": {
          "question": "Pourquoi le packaging avancé est-il devenu important pour les processeurs et accélérateurs modernes ?",
          "answer": "Il permet d’intégrer et de connecter plusieurs puces spécialisées, parfois issues de procédés différents, afin d’augmenter les capacités tout en maîtrisant les contraintes de fabrication et d’interconnexion."
        },
        "exercises": [
          {
            "question": "Que désigne le terme chiplet ?",
            "answer": "Une petite puce spécialisée qui constitue un élément d’un circuit intégré assemblé avec d’autres puces dans un même boîtier."
          },
          {
            "question": "Les facturations d’équipements de fabrication sont-elles identiques aux ventes de processeurs ?",
            "answer": "Non. Elles concernent les équipements industriels achetés par les fabricants de semi-conducteurs."
          },
          {
            "question": "Pourquoi faut-il considérer le refroidissement lors du choix d’un accélérateur ?",
            "answer": "La température influence le fonctionnement et la stabilité ; le système doit pouvoir évacuer la chaleur produite dans les conditions de charge prévues."
          }
        ],
        "sources": [
          {
            "title": "Marvell — expanseurs mémoire CXL 3.2 et PCIe 6.0, 12/10/2026",
            "url": "https://www.marvell.com/company/newsroom/marvell-structera-x-cxl-3-2-memory-expanders-ai-inference.html"
          },
          {
            "title": "SEMI — facturations mondiales d’équipements au 3e trimestre 2026, 03/12/2026",
            "url": "https://www.semi.org/en/semi-press-release/global-semiconductor-equipment-billings-increased-45-percent-year-over-year-in-q3-2026-semi-reports"
          },
          {
            "title": "Intel Newsroom — actualités officielles sur les technologies et la fabrication",
            "url": "https://www.intel.com/content/www/us/en/newsroom/home.html"
          },
          {
            "title": "Micron — technologies DRAM, NAND et packaging",
            "url": "https://www.micron.com/about"
          }
        ]
      }
    },
    {
      "id": "graphiques-techno-informatique",
      "title": "GPU et accélérateurs IA : calcul parallèle, mémoire graphique et stations de travail",
      "field": "Technologie · Cartes graphiques, accélérateurs et calcul parallèle · Janvier à décembre 2026",
      "summary": "Comprendre le rôle des GPU dans le rendu graphique, le calcul parallèle et l’intelligence artificielle, puis examiner une annonce professionnelle vérifiable de décembre 2026.",
      "lesson": {
        "sections": [
          "Un GPU (Graphics Processing Unit) est un processeur spécialisé dans l’exécution d’un grand nombre d’opérations en parallèle. Il a d’abord été conçu pour accélérer le rendu graphique, mais il est également utilisé pour le calcul scientifique, l’apprentissage automatique et l’inférence de modèles d’IA. Un GPU ne se résume pas à sa fréquence ou au nombre de ses unités de calcul : l’architecture, la mémoire vidéo, la bande passante, les pilotes, les bibliothèques de calcul et la compatibilité logicielle jouent un rôle majeur. Les GPU de jeu, les GPU professionnels et les accélérateurs de centres de données peuvent partager des principes techniques, tout en étant conçus pour des contraintes différentes.",
          "La mémoire graphique dédiée, souvent de type GDDR, stocke les textures, les images, les données géométriques et les tenseurs utilisés par les applications. Sa capacité et sa bande passante déterminent en partie la taille des données traitables et la vitesse à laquelle elles peuvent être transférées. Une carte graphique avec davantage de mémoire n’est pas automatiquement plus rapide : le nombre d’unités de calcul, l’architecture, les fréquences, la bande passante et le logiciel comptent également. Dans les systèmes d’IA, la capacité mémoire peut être aussi importante que la puissance de calcul, car les paramètres du modèle, les activations et les données intermédiaires doivent être stockés pendant l’exécution.",
          "Le 03/12/2026, Intel a annoncé la carte professionnelle Arc Pro B65 Super. La fiche de lancement indique 20 cœurs Xe2, 32 Go de mémoire GDDR6 et une bande passante mémoire annoncée jusqu’à 608 Go/s. La fréquence graphique maximale annoncée peut atteindre 2,75 GHz, contre 2,4 GHz pour la configuration Arc Pro B65 standard mentionnée dans le communiqué. Intel annonce également des conceptions partenaires pouvant atteindre 260 W de puissance totale de carte. Il s’agit d’une annonce de produit professionnel orienté stations de travail et charges d’IA ; ces caractéristiques ne permettent pas, à elles seules, de conclure à une supériorité générale face à toutes les cartes concurrentes.",
          "Intel indique que la B65 Super peut atteindre jusqu’à 91 % des performances d’inférence IA de l’Arc Pro B70 dans sa suite de tests interne. Cette valeur est une comparaison constructeur limitée aux modèles, tailles de contexte, niveaux de concurrence et conditions de test indiqués dans le communiqué. Elle ne doit pas être présentée comme une mesure universelle de performance. Pour comparer des GPU, il faut connaître les modèles utilisés, la précision numérique, la taille des lots, la longueur de contexte, la mémoire utilisée, le logiciel et le système complet. Une performance d’inférence ne représente pas nécessairement la performance en jeu, en rendu 3D ou en entraînement de modèles.",
          "Les accélérateurs IA de centre de données sont souvent conçus autour d’un ensemble associant GPU ou accélérateur spécialisé, mémoire à haute bande passante, interconnexion rapide et refroidissement adapté. La mémoire HBM est empilée au voisinage du processeur afin d’offrir une bande passante élevée. Les systèmes multi-accélérateurs doivent aussi échanger rapidement des données entre composants et avec la mémoire système. L’efficacité globale dépend donc de l’équilibre entre calcul, mémoire, réseau, stockage, alimentation et dissipation thermique. Ajouter des accélérateurs sans dimensionner les autres éléments peut laisser une partie de la puissance théorique inutilisée.",
          "En pratique, le choix d’un GPU doit partir de l’usage : jeux, conception assistée par ordinateur, rendu, montage vidéo, calcul scientifique, entraînement ou inférence IA. Il faut ensuite vérifier la mémoire nécessaire, les formats numériques pris en charge, les pilotes certifiés, les bibliothèques disponibles, la consommation, le refroidissement, les dimensions physiques et la compatibilité avec le système. Les chiffres annoncés par un fabricant doivent être conservés avec leur contexte de mesure. Une comparaison indépendante exige des tests reproductibles réalisés sur les mêmes logiciels et avec des paramètres identiques."
        ],
        "example": {
          "statement": "Une carte graphique possède 32 Go de GDDR6 et une bande passante annoncée de 608 Go/s. Ces deux données mesurent-elles la même chose ?",
          "calculation": "La capacité mémoire s’exprime en Go et indique la quantité de données pouvant être stockée. La bande passante s’exprime en Go/s et indique un débit de transfert théorique.",
          "answer": "Non. Les 32 Go décrivent la capacité de stockage de la mémoire graphique ; les 608 Go/s décrivent son débit maximal annoncé. Une capacité élevée ne signifie pas automatiquement une bande passante élevée."
        },
        "exercise": {
          "question": "Pourquoi la capacité de mémoire vidéo est-elle importante pour les modèles d’IA ?",
          "answer": "Elle détermine en partie la quantité de paramètres, de données et de résultats intermédiaires pouvant rester en mémoire pendant l’exécution du modèle."
        },
        "exercises": [
          {
            "question": "Quelle mémoire équipe l’Intel Arc Pro B65 Super annoncée le 03/12/2026 ?",
            "answer": "32 Go de GDDR6."
          },
          {
            "question": "Quelle différence existe-t-il entre entraînement et inférence ?",
            "answer": "L’entraînement ajuste les paramètres d’un modèle à partir de données ; l’inférence utilise un modèle déjà entraîné pour produire une sortie."
          },
          {
            "question": "Peut-on comparer directement deux chiffres de TOPS provenant de fiches techniques différentes ?",
            "answer": "Pas sans vérifier les précisions numériques, les conditions de mesure, les unités de calcul et les charges de travail concernées."
          }
        ],
        "sources": [
          {
            "title": "Intel Newsroom — Arc Pro B65 Super, 03/12/2026",
            "url": "https://www.intel.com/content/www/us/en/newsroom/news/client-computing/arc-pro-b65-super-workstation-graphics.html"
          },
          {
            "title": "AMD Newsroom — annonces Ryzen, graphiques et logiciels à CES 2026",
            "url": "https://ir.amd.com/news-events/press-releases/detail/1270/amd-expands-ai-leadership-across-client-graphics-and-software-with-new-ryzen-ryzen-ai-and-amd-rocm-announcements-at-ces-2026"
          }
        ]
      }
    }
  ]
},


]
