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
  title: 'Actualités informatique quantique : des corrections d’erreurs aux premiers calculs logiques vérifiables',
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

]