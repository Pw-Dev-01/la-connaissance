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
]