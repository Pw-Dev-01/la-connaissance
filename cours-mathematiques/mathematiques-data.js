window.courseCatalog = [
  {
    id: 'premiere',
    title: 'Première · spécialité mathématiques',
    note: 'Programme en vigueur à la rentrée 2026-2027.',
    source: 'https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A',
    chapters: [
      {
        id: 'regles-puissances',
        title: 'Règles des puissances',
        field: 'Algèbre',
        summary: 'Produits, quotients, exposants négatifs et fractionnaires, racines et conditions d’existence dans ℝ.',
        lesson: {
          sections: [
            'Pour une base a > 0, on additionne les exposants dans un produit de même base et on les soustrait dans un quotient ; élever une puissance à une autre puissance revient à multiplier les exposants. Pour n entier positif, a⁻ⁿ = 1/aⁿ si a ≠ 0 ; a⁰ = 1 si a ≠ 0.',
            'Pour p/q irréductible avec q > 0 et a > 0, aᵖ⁄ᑫ est l’unique nombre positif dont la puissance q-ième vaut aᵖ ; si p < 0, c’est l’inverse correspondant. Pour a = 0, aʳ = 0 seulement si r > 0 ; les exposants nuls ou négatifs ne sont pas définis pour 0. Pour a < 0, aᵖ⁄ᑫ est réel exactement lorsque q est impair ; son signe est négatif si p est impair, positif si p est pair.',
            'Une racine d’indice pair exige un radicande positif ou nul ; une racine d’indice impair existe pour tout réel. En particulier, √(a²) = |a|. Attention aux parenthèses : (−2)⁴ = 16, mais −2⁴ = −16.'
          ],
          formula: {
            label: 'RÈGLES POUR a, b > 0 (m, n ∈ ℚ)',
            text: 'aᵐ × aⁿ = aᵐ⁺ⁿ  |  aᵐ/aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  (ab)ⁿ = aⁿbⁿ  |  a¹⁄² = √a  |  a⁻¹⁄² = 1/√a'
          },
          example: {
            statement: 'Simplifier 16³⁄⁴, 8⁻²⁄³ et √((−5)²).',
            calculation: '16³⁄⁴ = 2³ = 8 ; 8⁻²⁄³ = 1/(∛8)² = 1/4 ; √((−5)²) = |−5| = 5.',
            answer: 'Les résultats sont 8, 1/4 et 5.'
          },
          exercise: {
            question: 'Simplifier 27⁻²⁄³ et √((−4)²).',
            answer: '27⁻²⁄³ = 1/(∛27)² = 1/9 ; √((−4)²) = |−4| = 4.'
          }
        }
      },
      {
        id: 'premiere-suites',
        title: 'Suites numériques',
        field: 'Algèbre',
        summary: 'Modéliser une évolution à partir de termes successifs ; reconnaître les suites arithmétiques et géométriques, calculer des termes et des sommes.',
        lesson: {
          sections: [
            'Une suite est une liste ordonnée de nombres notés u₀, u₁, u₂, ... ou u₁, u₂, ... selon l’indice de départ. Son indice n représente souvent le temps ou le rang d’une étape.',
            'Une suite explicite donne directement uₙ en fonction de n. Une suite récurrente donne un premier terme et une règle pour calculer le suivant, par exemple uₙ₊₁ = uₙ + 4.'
          ],
          formula: {
            label: 'TERMES ET SOMMES',
            text: 'Arithmétique : uₙ = u₀ + nr ; Sₙ = (n + 1)(u₀ + uₙ)/2  |  Géométrique : vₙ = v₀qⁿ'
          },
          example: {
            statement: 'Une suite arithmétique commence à u₀ = 4 et augmente de 3 à chaque rang. Calculer u₅ et la somme de u₀ à u₅.',
            calculation: 'u₅ = 4 + 5 × 3 = 19. Il y a 6 termes, donc S = 6 × (4 + 19) / 2.',
            answer: 'u₅ = 19 et S = 69.'
          },
          exercise: {
            question: 'Une suite géométrique vérifie v₀ = 80 et vₙ₊₁ = 0,5vₙ. Calculer v₃.',
            answer: 'v₃ = 80 × 0,5³ = 80 × 0,125 = 10.'
          }
        }
      },
      {
        id: 'second-degre',
        title: 'Équations et inéquations du second degré',
        field: 'Algèbre',
        page: 'index.html',
        summary: 'Forme canonique, discriminant, résolution, factorisation, somme et produit des racines, signe du trinôme et résolution d’inéquations.',
        lesson: {
          sections: [
            'Une fonction polynôme du second degré s’écrit f(x) = ax² + bx + c avec a ≠ 0. Sa courbe est une parabole : tournée vers le haut si a > 0, vers le bas si a < 0. Résoudre l’équation ax² + bx + c = 0, c’est chercher les abscisses où la parabole coupe l’axe des abscisses : les racines.',
            'La forme canonique f(x) = a(x − α)² + β met en évidence le sommet S(α ; β) de la parabole. Elle s’obtient en complétant le carré, et c’est elle qui permet de démontrer toutes les formules de résolution.',
            'Le discriminant Δ = b² − 4ac décide du nombre de racines réelles : deux si Δ > 0, une (dite double) si Δ = 0, aucune si Δ < 0. Le signe de Δ détermine donc l’allure de la parabole par rapport à l’axe des abscisses.',
            'Quand les racines existent, le trinôme se factorise et son signe se déduit d’une règle simple : il a le signe de a à l’extérieur des racines et le signe contraire de a entre les racines. Cette règle permet de résoudre toute inéquation ax² + bx + c > 0, ≥ 0, < 0 ou ≤ 0.',
            'Méthode pour une inéquation : 1) se ramener à un second membre nul ; 2) calculer Δ et les racines éventuelles ; 3) déterminer le signe de a ; 4) lire l’ensemble solution dans le tableau de signes en choisissant des intervalles ouverts ou fermés selon que l’inégalité est stricte ou large.',
            'Erreurs fréquentes : oublier que a doit être non nul ; se tromper de signe en calculant −b quand b est négatif ; écrire √Δ alors que Δ < 0 ; oublier de ramener l’inéquation à un second membre nul avant d’étudier le signe ; fermer les crochets sur des racines pour une inégalité stricte.'
          ],
          formula: {
            label: 'DISCRIMINANT ET RACINES',
            text: 'Δ = b² − 4ac  |  Si Δ > 0 : x₁,₂ = (−b ± √Δ) / 2a  |  Si Δ = 0 : x₀ = −b / 2a  |  Si Δ < 0 : aucune racine réelle'
          },
          example: {
            statement: 'Résoudre dans ℝ l’équation x² − 4x − 5 = 0.',
            calculation: 'Ici a = 1, b = −4, c = −5. Δ = (−4)² − 4 × 1 × (−5) = 16 + 20 = 36, donc √Δ = 6. Alors x₁ = (4 − 6)/2 = −1 et x₂ = (4 + 6)/2 = 5.',
            answer: 'L’ensemble des solutions est S = {−1 ; 5}.'
          },
          exercise: {
            question: 'Résoudre dans ℝ l’inéquation x² − 2x − 8 < 0.',
            answer: 'Δ = 4 + 32 = 36 ; les racines sont (2 − 6)/2 = −2 et (2 + 6)/2 = 4. Comme a = 1 > 0, le trinôme est négatif strictement entre les racines : S = ]−2 ; 4[.'
          },
          equationDetails: [
            {
              title: 'Forme canonique',
              formula: 'ax² + bx + c = a[(x + b/2a)² − Δ/4a²] = a(x − α)² + β',
              explanation: 'On complète le carré : a(x² + (b/a)x) + c = a[(x + b/2a)² − b²/4a²] + c. La forme canonique donne le sommet de la parabole et conduit directement à la formule des racines.',
              parameters: 'α = −b/2a : abscisse du sommet ; β = f(α) = −Δ/4a : ordonnée du sommet ; a : coefficient dominant, non nul.',
              example: 'Pour x² − 6x + 5 : x² − 6x + 5 = (x − 3)² − 9 + 5.',
              result: 'x² − 6x + 5 = (x − 3)² − 4 ; le sommet est S(3 ; −4).'
            },
            {
              title: 'Discriminant',
              formula: 'Δ = b² − 4ac',
              explanation: 'Le discriminant est le nombre qui apparaît dans la forme canonique. Son signe indique combien la parabole coupe l’axe des abscisses : deux fois (Δ > 0), une fois en son sommet (Δ = 0) ou jamais (Δ < 0).',
              parameters: 'a, b, c : coefficients du trinôme ax² + bx + c avec a ≠ 0 ; Δ : discriminant, un réel.',
              example: 'Pour 2x² − 3x − 2 : Δ = (−3)² − 4 × 2 × (−2) = 9 + 16.',
              result: 'Δ = 25 > 0 : deux racines réelles distinctes.'
            },
            {
              title: 'Racines réelles',
              formula: 'Δ > 0 : x₁ = (−b − √Δ)/2a et x₂ = (−b + √Δ)/2a  |  Δ = 0 : x₀ = −b/2a',
              explanation: 'Si Δ > 0, l’équation a deux solutions distinctes ; si Δ = 0, elle a une unique solution, la racine double, qui est l’abscisse du sommet ; si Δ < 0, elle n’a aucune solution réelle car un carré ne peut valoir un nombre négatif.',
              parameters: 'a, b : coefficients de l’équation ; Δ : discriminant ; x₁, x₂ : racines réelles.',
              example: 'Pour 2x² − 3x − 2 = 0 : √Δ = 5, donc x₁ = (3 − 5)/4 et x₂ = (3 + 5)/4. Pour x² + x + 1 : Δ = 1 − 4 = −3.',
              result: 'Pour la première, S = {−1/2 ; 2}. Pour x² + x + 1 = 0, Δ < 0 : S = ∅ dans ℝ.'
            },
            {
              title: 'Factorisation du trinôme',
              formula: 'ax² + bx + c = a(x − x₁)(x − x₂)  si Δ > 0  |  a(x − x₀)²  si Δ = 0',
              explanation: 'Lorsque le trinôme a des racines réelles, il se factorise grâce à elles. Si Δ < 0, il ne se factorise pas dans ℝ. La factorisation permet d’étudier le signe d’un produit de facteurs du premier degré.',
              parameters: 'a : coefficient dominant ; x₁, x₂ : racines ; x₀ : racine double.',
              example: '2x² − 3x − 2 a pour racines −1/2 et 2 : 2(x + 1/2)(x − 2).',
              result: '2x² − 3x − 2 = (2x + 1)(x − 2).'
            },
            {
              title: 'Somme et produit des racines',
              formula: 'x₁ + x₂ = −b/a  et  x₁ × x₂ = c/a',
              explanation: 'Ces relations relient les racines aux coefficients sans calculer Δ. Elles servent à trouver une racine quand l’autre est connue, à repérer une racine évidente ou à construire une équation de racines données.',
              parameters: 'x₁, x₂ : racines de ax² + bx + c = 0 ; a, b, c : coefficients, a ≠ 0.',
              example: 'Pour x² − 5x + 6 = 0, on cherche deux nombres de somme 5 et de produit 6.',
              result: 'Les racines sont 2 et 3 : S = {2 ; 3}.'
            },
            {
              title: 'Signe du trinôme',
              formula: 'Δ > 0 : signe de a hors des racines, signe de −a entre elles  |  Δ = 0 : signe de a (nul en x₀)  |  Δ < 0 : signe de a pour tout réel x',
              explanation: 'Le tableau de signes se déduit de la position de la parabole par rapport à l’axe des abscisses. Il permet de résoudre toutes les inéquations du second degré sans développement supplémentaire.',
              parameters: 'a : coefficient dominant ; x₁ < x₂ : racines ; Δ : discriminant.',
              example: 'Résoudre −x² + x + 2 ≥ 0 : Δ = 1 + 8 = 9 ; racines −1 et 2 ; a = −1 < 0, donc le trinôme est positif entre les racines.',
              result: 'S = [−1 ; 2].'
            },
            {
              title: 'Sommet et extremum',
              formula: 'α = −b/2a  |  β = f(α)  |  a > 0 : minimum β  |  a < 0 : maximum β',
              explanation: 'La fonction f(x) = ax² + bx + c atteint son extremum au sommet de la parabole, en x = α. Elle est décroissante puis croissante si a > 0, et croissante puis décroissante si a < 0.',
              parameters: 'α : abscisse de l’extremum ; β : valeur de l’extremum ; a : signe qui détermine le sens de variation.',
              example: 'Pour f(x) = x² − 4x + 3 : α = 4/2 = 2 et f(2) = 4 − 8 + 3.',
              result: 'f admet un minimum égal à −1, atteint en x = 2.'
            }
          ],
          sourcesHeading: 'Sources et programme',
          sources: [
            {
              title: 'Programme de la classe de première, spécialité mathématiques (BOEN, rentrée 2026)',
              url: 'https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A'
            },
            {
              title: 'Wikipédia — Équation du second degré',
              url: 'https://fr.wikipedia.org/wiki/%C3%89quation_du_second_degr%C3%A9'
            }
          ]
        }
      },
      {
        id: 'premiere-derivee-locale',
        title: 'Dérivation : point de vue local',
        field: 'Analyse',
        summary: 'Taux de variation, nombre dérivé, tangente et approximation affine au voisinage d’un point.',
        lesson: {
          sections: [
            'Le taux de variation entre a et a + h est le quotient [f(a+h) − f(a)]/h. Lorsque h se rapproche de 0, si ce quotient tend vers un réel, sa limite est le nombre dérivé f′(a).',
            'Géométriquement, f′(a) est la pente de la tangente à la courbe au point d’abscisse a. Il permet aussi d’approcher f(a+h) lorsque h est petit.'
          ],
          formula: {
            label: 'NOMBRE DÉRIVÉ ET APPROXIMATION LOCALE',
            text: 'f′(a) = limₕ→₀ [f(a+h) − f(a)]/h  |  f(a+h) ≈ f(a) + hf′(a)'
          },
          example: {
            statement: 'Pour f(x) = x², calculer f′(3) puis l’équation de la tangente en x = 3.',
            calculation: 'f′(x) = 2x, donc f′(3) = 6 et f(3) = 9. La tangente est y = 6(x − 3) + 9.',
            answer: 'La pente vaut 6 et la tangente a pour équation y = 6x − 9.'
          },
          exercise: {
            question: 'Pour f(x) = x² + 1, donner la pente de la tangente en x = 2.',
            answer: 'f′(x) = 2x, donc f′(2) = 4.'
          }
        }
      },
      {
        id: 'premiere-derivee-variations',
        title: 'Dérivation : applications et variations',
        field: 'Analyse',
        summary: 'Dérivées usuelles, opérations, signe de la dérivée, variations, extremums et optimisation.',
        lesson: {
          sections: [
            'Le signe de f′ indique les variations de f : une dérivée positive correspond à une fonction croissante, une dérivée négative à une fonction décroissante.',
            'Si le signe de f′ passe de − à +, la fonction atteint un minimum local. S’il passe de + à −, elle atteint un maximum local. Une dérivée nulle seule ne suffit pas à conclure.'
          ],
          formula: {
            label: 'LIEN ENTRE DÉRIVÉE ET VARIATIONS',
            text: 'f′ > 0 ⇒ f croît  |  f′ < 0 ⇒ f décroît'
          },
          example: {
            statement: 'Étudier les variations de f(x) = x² − 4x + 1.',
            calculation: 'f′(x) = 2x − 4 = 2(x − 2). Elle est négative avant 2, nulle en 2 et positive après 2. f(2) = −3.',
            answer: 'f décroît puis croît ; son minimum vaut −3 en x = 2.'
          },
          exercise: {
            question: 'Étudier les variations de g(x) = x² − 6x + 8.',
            answer: 'g′(x) = 2(x − 3) : g décroît jusqu’à 3 puis croît. Son minimum est g(3) = −1.'
          }
        }
      },
      {
        id: 'premiere-exponentielle',
        title: 'Fonction exponentielle',
        field: 'Analyse',
        summary: 'Définition et propriétés de la fonction exponentielle, nombre e, croissance et dérivée.',
        lesson: {
          sections: [
            'La fonction exponentielle, notée exp, est l’unique fonction dérivable qui vérifie (eˣ)′ = eˣ et e⁰ = 1. On note e = e¹, avec e environ égal à 2,718.',
            'Elle est strictement positive et strictement croissante. Elle transforme une somme en produit, ce qui la rend utile pour modéliser une croissance proportionnelle.'
          ],
          formula: {
            label: 'PROPRIÉTÉS ET DÉRIVÉE',
            text: 'eᵃ⁺ᵇ = eᵃeᵇ  |  e⁻ᵃ = 1/eᵃ  |  (eˣ)′ = eˣ'
          },
          example: {
            statement: 'Étudier les variations de f(x) = eˣ − 2x.',
            calculation: 'f′(x) = eˣ − 2. Il existe un unique nombre α tel que e^α = 2. La dérivée est négative avant α, puis positive après.',
            answer: 'f décroît jusqu’à α, puis croît. Elle atteint son minimum en α.'
          },
          exercise: {
            question: 'Dériver g(x) = 3e²ˣ.',
            answer: 'La dérivée de e²ˣ est 2e²ˣ. Donc g′(x) = 3 × 2e²ˣ = 6e²ˣ.'
          }
        }
      },
      {
        id: 'premiere-trigonometrie',
        title: 'Trigonométrie',
        field: 'Analyse',
        summary: 'Cercle trigonométrique, radian, cosinus, sinus et valeurs remarquables.',
        lesson: {
          sections: [
            'Sur le cercle trigonométrique de rayon 1, l’angle est mesuré en radians. À l’angle x correspond le point de coordonnées (cos x ; sin x). Le sens positif est le sens inverse des aiguilles d’une montre.',
            'Un tour complet mesure 2π radians et un demi-tour π. Les coordonnées du cercle donnent immédiatement les valeurs de cos et sin pour les angles usuels.'
          ],
          formula: {
            label: 'IDENTITÉ FONDAMENTALE',
            text: 'cos²(x) + sin²(x) = 1  |  180° = π radians'
          },
          example: {
            statement: 'Résoudre cos(x) = 1/2 sur l’intervalle [0 ; 2π].',
            calculation: 'Sur le cercle, l’abscisse vaut 1/2 aux angles π/3 et 5π/3.',
            answer: 'Les solutions sont x = π/3 et x = 5π/3.'
          },
          exercise: {
            question: 'Donner les valeurs de cos(π/6) et sin(π/6).',
            answer: 'Sur le cercle trigonométrique, cos(π/6) = √3/2 et sin(π/6) = 1/2.'
          }
        }
      },
      {
        id: 'premiere-produit-scalaire',
        title: 'Calcul vectoriel et produit scalaire',
        field: 'Géométrie',
        summary: 'Projection orthogonale, angle entre vecteurs, bilinéarité et calculs dans une base orthonormée.',
        lesson: {
          sections: [
            'Le produit scalaire de deux vecteurs mesure leur alignement. Il est positif si l’angle est aigu, nul s’ils sont perpendiculaires, et négatif si l’angle est obtus.',
            'Dans un repère orthonormé, on peut calculer le produit scalaire avec les coordonnées. Cette méthode est souvent plus rapide que de calculer une longueur ou un angle.'
          ],
          formula: {
            label: 'DEUX FORMULES À CONNAÎTRE',
            text: 'u · v = ||u|| ||v|| cos(θ)  |  (x ; y) · (x′ ; y′) = xx′ + yy′'
          },
          example: {
            statement: 'Les vecteurs u = (3 ; 1) et v = (2 ; −6) sont-ils perpendiculaires ?',
            calculation: 'u · v = 3 × 2 + 1 × (−6) = 6 − 6 = 0.',
            answer: 'Le produit scalaire est nul : les deux vecteurs sont orthogonaux.'
          },
          exercise: {
            question: 'Calculer le produit scalaire de a = (1 ; 4) et b = (2 ; 3).',
            answer: 'a · b = 1 × 2 + 4 × 3 = 14.'
          }
        }
      },
      {
        id: 'premiere-geometrie-reperee',
        title: 'Géométrie repérée',
        field: 'Géométrie',
        summary: 'Vecteur normal à une droite, équation de cercle et projection orthogonale.',
        lesson: {
          sections: [
            'Une équation cartésienne de droite s’écrit ax + by + c = 0. Le vecteur n = (a ; b) est normal à la droite : il lui est perpendiculaire.',
            'Un cercle de centre Ω(h ; k) et de rayon r regroupe les points M(x ; y) dont la distance à Ω vaut r. La formule de distance donne directement son équation.'
          ],
          formula: {
            label: 'ÉQUATIONS REPÉRÉES',
            text: 'Droite : ax + by + c = 0  |  Cercle : (x − h)² + (y − k)² = r²'
          },
          example: {
            statement: 'Écrire l’équation du cercle de centre Ω(1 ; −2) et de rayon 3.',
            calculation: 'On remplace h par 1, k par −2 et r par 3 dans la formule du cercle.',
            answer: '(x − 1)² + (y + 2)² = 9.'
          },
          exercise: {
            question: 'Donner un vecteur normal à la droite 2x − 3y + 5 = 0.',
            answer: 'Les coefficients de x et y donnent le vecteur normal n = (2 ; −3).'
          }
        }
      },
      {
        id: 'premiere-probabilites-conditionnelles',
        title: 'Probabilités conditionnelles et indépendance',
        field: 'Probabilités',
        summary: 'Conditionnement, indépendance, formule des probabilités totales et répétition d’épreuves.',
        lesson: {
          sections: [
            'La probabilité de B sachant A se note P_A(B). Elle décrit la probabilité de B lorsqu’on sait déjà que A est réalisé. Dans un arbre, on multiplie les probabilités le long d’une branche.',
            'Deux événements A et B sont indépendants si le fait de connaître la réalisation de l’un ne change pas la probabilité de l’autre. Un arbre pondéré aide à organiser les cas et à totaliser les probabilités.'
          ],
          formula: {
            label: 'CONDITIONNEMENT, INDÉPENDANCE ET TOTALES',
            text: 'P_A(B) = P(A ∩ B) / P(A)  |  Indépendance : P(A ∩ B) = P(A)P(B)  |  P(B) = P(A)P_A(B) + P(non A)P_non A(B)'
          },
          example: {
            statement: 'Une usine produit 60 % des pièces sur A avec 2 % de défauts, et le reste sur B avec 5 % de défauts. Quelle est la proportion totale de défauts ?',
            calculation: 'P(D) = 0,60 × 0,02 + 0,40 × 0,05 = 0,012 + 0,020.',
            answer: '3,2 % des pièces sont défectueuses.'
          },
          exercise: {
            question: 'Avec ces données, calculer la probabilité qu’une pièce défectueuse vienne de A.',
            answer: 'P(A sachant D) = P(A ∩ D)/P(D) = 0,012/0,032 = 0,375, soit 37,5 %.'
          }
        }
      },
      {
        id: 'premiere-variables-aleatoires',
        title: 'Variables aléatoires réelles',
        field: 'Probabilités',
        summary: 'Loi, espérance, variance, écart-type et interprétation de ces indicateurs.',
        lesson: {
          sections: [
            'Une variable aléatoire associe un nombre à chaque issue d’une expérience. Sa loi donne les valeurs possibles et la probabilité de chacune ; la somme des probabilités vaut 1.',
            'L’espérance représente une moyenne théorique à long terme. La variance et l’écart-type mesurent la dispersion autour de cette moyenne.'
          ],
          formula: {
            label: 'ESPÉRANCE ET VARIANCE',
            text: 'E(X) = Σ xᵢpᵢ  |  V(X) = Σ (xᵢ − E(X))²pᵢ  |  σ(X) = √V(X)'
          },
          example: {
            statement: 'On lance un dé équilibré à six faces. Calculer son espérance.',
            calculation: 'Chaque valeur de 1 à 6 a la probabilité 1/6 : E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6.',
            answer: 'E(X) = 3,5.'
          },
          exercise: {
            question: 'Une variable vaut 0 avec probabilité 0,7 et 10 avec probabilité 0,3. Calculer son espérance.',
            answer: 'E(X) = 0 × 0,7 + 10 × 0,3 = 3.'
          }
        }
      },
      {
        id: 'premiere-echantillonnage',
        title: 'Échantillonnage et simulation',
        field: 'Probabilités',
        summary: 'Simuler une expérience, étudier une fréquence et interpréter la fluctuation d’échantillonnage.',
        lesson: {
          sections: [
            'Une fréquence observée dans un échantillon varie d’un échantillon à l’autre, même si la probabilité théorique p reste la même. Plus la taille n de l’échantillon augmente, plus la fréquence tend à se rapprocher de p.',
            'Une simulation informatique répète l’expérience un grand nombre de fois. Elle aide à observer cette fluctuation, mais ne remplace pas une justification mathématique.'
          ],
          formula: {
            label: 'ORDRE DE GRANDEUR DE LA FLUCTUATION',
            text: 'Écart-type de la fréquence : σ = √(p(1 − p) / n)'
          },
          example: {
            statement: 'Une pièce équilibrée est lancée 100 fois. Quelle est l’échelle de variation attendue de la fréquence de piles ?',
            calculation: 'p = 0,5 et n = 100, donc σ = √(0,5 × 0,5 / 100) = 0,05. Deux écarts-types valent environ 0,10.',
            answer: 'Une fréquence proche de 0,5, souvent entre 0,4 et 0,6, est cohérente avec ce modèle.'
          },
          exercise: {
            question: 'Pour p = 0,4 et n = 100, calculer l’écart-type de la fréquence.',
            answer: 'σ = √(0,4 × 0,6 / 100) ≈ 0,049.'
          }
        }
      }
    ]
  },
  {
    id: 'terminale',
    title: 'Terminale · spécialité mathématiques',
    note: 'Programme 2019 en vigueur en 2026-2027 ; nouveau programme à partir de 2027-2028.',
    source: 'https://www.education.gouv.fr/bo/19/Special8/MENE1921246A.htm',
    chapters: [
      {
        id: 'terminale-denombrement',
        title: 'Combinatoire et dénombrement',
        field: 'Algèbre et géométrie',
        summary: 'Principes additif et multiplicatif, arrangements, combinaisons, factorielle et triangle de Pascal.',
        lesson: {
          sections: [
            'Le principe additif sert à compter des choix incompatibles : on additionne leurs nombres de possibilités. Le principe multiplicatif sert aux choix successifs : on multiplie les nombres de possibilités à chaque étape.',
            'Choisir k objets parmi n sans tenir compte de l’ordre se compte avec un coefficient binomial. Ne confonds pas ce choix avec un arrangement, où l’ordre compte.'
          ],
          formula: {
            label: 'COMBINAISONS',
            text: 'C(n, k) = n! / (k!(n − k)!)'
          },
          example: {
            statement: 'Combien de comités de 3 personnes peut-on former avec 8 candidats ?',
            calculation: 'L’ordre des personnes dans le comité ne compte. On calcule C(8, 3) = 8 × 7 × 6 / (3 × 2 × 1).',
            answer: 'Il existe 56 comités.'
          },
          exercise: {
            question: 'Combien de paires distinctes peut-on choisir parmi 10 personnes ?',
            answer: 'L’ordre ne compte : C(10, 2) = 10 × 9 / 2 = 45 paires.'
          }
        }
      },
      {
        id: 'terminale-vecteurs-espace',
        title: 'Vecteurs, droites et plans de l’espace',
        field: 'Algèbre et géométrie',
        summary: 'Combinaisons linéaires, bases, repères et positions relatives dans l’espace.',
        lesson: {
          sections: [
            'Dans l’espace, un vecteur se décrit par trois coordonnées. Une droite est définie par un point et un vecteur directeur ; un plan peut être décrit par un point et deux directions non colinéaires.',
            'Les combinaisons linéaires permettent de tester l’alignement ou la coplanarité et de comparer les directions.'
          ],
          formula: {
            label: 'DROITE PARAMÉTRIQUE',
            text: 'M = A + t u, avec t ∈ ℝ'
          },
          example: {
            statement: 'Écrire une représentation paramétrique de la droite passant par A(1 ; 0 ; 2) et dirigée par u = (2 ; −1 ; 3).',
            calculation: 'On ajoute à A un multiple t du vecteur directeur : (x ; y ; z) = (1 ; 0 ; 2) + t(2 ; −1 ; 3).',
            answer: 'x = 1 + 2t, y = −t, z = 2 + 3t, avec t réel.'
          },
          exercise: {
            question: 'Donner un vecteur directeur de la droite x = 3 − t, y = 2 + 4t, z = 5t.',
            answer: 'Les coefficients de t donnent le vecteur directeur (−1 ; 4 ; 5).'
          }
        }
      },
      {
        id: 'terminale-orthogonalite',
        title: 'Orthogonalité et distances dans l’espace',
        field: 'Algèbre et géométrie',
        summary: 'Produit scalaire, vecteur normal, projection orthogonale et distance.',
        lesson: {
          sections: [
            'Un vecteur normal à un plan est perpendiculaire à toutes les directions de ce plan. Il permet d’écrire l’équation cartésienne du plan et de vérifier si une droite lui est perpendiculaire.',
            'La distance d’un point à un plan est la longueur du segment perpendiculaire allant du point au plan. La formule avec le vecteur normal évite de construire explicitement le projeté.'
          ],
          formula: {
            label: 'DISTANCE D’UN POINT À UN PLAN',
            text: 'Pour ax + by + cz + d = 0 : dist(P, plan) = |axₚ + byₚ + czₚ + d| / √(a² + b² + c²)'
          },
          example: {
            statement: 'Calculer la distance du point P(1 ; 0 ; 0) au plan 2x − y + 2z − 4 = 0.',
            calculation: 'Le numérateur vaut |2 − 4| = 2. La norme du vecteur normal (2 ; −1 ; 2) vaut √9 = 3.',
            answer: 'La distance est 2/3.'
          },
          exercise: {
            question: 'Quel est un vecteur normal au plan 3x + 2y − z + 7 = 0 ?',
            answer: 'Les coefficients de x, y et z forment un vecteur normal : (3 ; 2 ; −1).'
          }
        }
      },
      {
        id: 'terminale-equations-espace',
        title: 'Représentations paramétriques et équations cartésiennes',
        field: 'Algèbre et géométrie',
        summary: 'Équations de droites et de plans, intersections et résolution de systèmes.',
        lesson: {
          sections: [
            'Une représentation paramétrique décrit les coordonnées d’un point à l’aide d’un ou plusieurs paramètres. Une équation cartésienne décrit un ensemble de points par une relation entre x, y et z.',
            'Pour trouver une intersection, on remplace les coordonnées paramétriques dans l’équation cartésienne. On obtient une équation à résoudre sur le paramètre.'
          ],
          formula: {
            label: 'PLAN DE VECTEUR NORMAL n = (a ; b ; c)',
            text: 'ax + by + cz + d = 0'
          },
          example: {
            statement: 'La droite x = t, y = 1, z = 2t rencontre-t-elle le plan x + y + z = 4 ?',
            calculation: 'On substitue les coordonnées de la droite dans le plan : t + 1 + 2t = 4, donc 3t = 3 et t = 1.',
            answer: 'Oui. Le point d’intersection est (1 ; 1 ; 2).'
          },
          exercise: {
            question: 'Le point (1 ; 2 ; 1) appartient-il au plan 2x − y + z = 1 ?',
            answer: 'On calcule 2 × 1 − 2 + 1 = 1 : le point appartient au plan.'
          }
        }
      },
      {
        id: 'terminale-suites',
        title: 'Suites : limites et récurrence',
        field: 'Analyse',
        summary: 'Récurrence, limites, opérations, théorème des gendarmes et convergence monotone.',
        lesson: {
          sections: [
            'Une preuve par récurrence comporte trois temps : vérifier la propriété au premier rang, montrer que sa validité au rang n entraîne celle au rang n + 1, puis conclure.',
            'Pour prouver qu’une suite converge, on peut établir qu’elle est monotone et bornée. Une fois la convergence démontrée, si uₙ₊₁ = f(uₙ) et si f est continue, la limite L vérifie L = f(L).'
          ],
          formula: {
            label: 'THÉORÈME DE CONVERGENCE MONOTONE',
            text: 'Suite croissante et majorée ⇒ convergente  |  Suite décroissante et minorée ⇒ convergente'
          },
          example: {
            statement: 'On définit u₀ = 0 et uₙ₊₁ = (uₙ + 2)/2. Déterminer sa limite.',
            calculation: 'On montre par récurrence que 0 ≤ uₙ ≤ 2 et que uₙ₊₁ − uₙ = (2 − uₙ)/2 ≥ 0. La suite est croissante et majorée par 2, donc elle converge. Sa limite L vérifie L = (L + 2)/2.',
            answer: 'La limite est L = 2.'
          },
          exercise: {
            question: 'La suite uₙ = 1 − (1/3)ⁿ est-elle convergente ?',
            answer: '(1/3)ⁿ tend vers 0 quand n tend vers l’infini. Donc uₙ tend vers 1.'
          }
        }
      },
      {
        id: 'limites-fonctions',
        title: 'Limites de fonctions',
        field: 'Analyse',
        page: 'limites.html',
        summary: 'Limites en un point et à l’infini, asymptotes, opérations et croissances comparées.'
      },
      {
        id: 'terminale-convexite',
        title: 'Compléments de dérivation et convexité',
        field: 'Analyse',
        summary: 'Dérivée de fonctions composées, dérivée seconde, convexité et points d’inflexion.',
        lesson: {
          sections: [
            'La dérivée seconde f′′ décrit la variation de la pente. Si f′′ est positive sur un intervalle, la dérivée f′ y croît et f est convexe ; si f′′ est négative, f est concave.',
            'Un point d’inflexion est un point où la courbe change de convexité. Pour le repérer, on étudie le changement de signe de f′′, pas seulement son annulation.'
          ],
          formula: {
            label: 'CONVEXITÉ',
            text: 'f′′ ≥ 0 ⇒ f convexe  |  f′′ ≤ 0 ⇒ f concave'
          },
          example: {
            statement: 'Étudier la convexité de f(x) = x⁴.',
            calculation: 'f′(x) = 4x³ et f′′(x) = 12x², qui est positive ou nulle sur ℝ.',
            answer: 'La fonction x⁴ est convexe sur ℝ.'
          },
          exercise: {
            question: 'La fonction x³ a-t-elle un point d’inflexion ?',
            answer: 'Sa dérivée seconde est 6x, qui change de signe en 0 ; le point d’abscisse 0 est un point d’inflexion.'
          }
        }
      },
      {
        id: 'terminale-continuite',
        title: 'Continuité',
        field: 'Analyse',
        summary: 'Continuité, théorème des valeurs intermédiaires, dichotomie et suites récurrentes.',
        lesson: {
          sections: [
            'Une fonction continue ne présente pas de saut sur son intervalle. Le théorème des valeurs intermédiaires garantit qu’elle prend toutes les valeurs comprises entre deux valeurs déjà atteintes.',
            'Pour prouver qu’une équation f(x) = k admet une solution, encadre k entre f(a) et f(b). Si f est en plus strictement monotone, cette solution est unique.'
          ],
          formula: {
            label: 'THÉORÈME DES VALEURS INTERMÉDIAIRES',
            text: 'Si f est continue sur [a ; b], toute valeur entre f(a) et f(b) est atteinte.'
          },
          example: {
            statement: 'Montrer que l’équation x³ + x − 1 = 0 admet une solution dans [0 ; 1].',
            calculation: 'La fonction f(x) = x³ + x − 1 est continue. f(0) = −1 et f(1) = 1 : zéro est entre ces deux valeurs. De plus, f′(x) = 3x² + 1 > 0, donc f est strictement croissante.',
            answer: 'L’équation admet une unique solution dans [0 ; 1].'
          },
          exercise: {
            question: 'Une fonction continue vérifie f(2) = −3 et f(5) = 4. Que peut-on conclure sur f(x) = 0 ?',
            answer: 'Le nombre 0 est compris entre −3 et 4. Le théorème des valeurs intermédiaires garantit au moins une solution dans [2 ; 5].'
          }
        }
      },
      {
        id: 'terminale-logarithme',
        title: 'Fonction logarithme népérien',
        field: 'Analyse',
        summary: 'Fonction réciproque de l’exponentielle, propriétés, dérivée et limites.',
        lesson: {
          sections: [
            'Le logarithme népérien ln est la fonction réciproque de l’exponentielle. Il est défini uniquement pour x > 0 et vérifie ln(eˣ) = x ainsi que e^(ln x) = x.',
            'Le logarithme transforme les produits en sommes. Sa dérivée 1/x permet d’étudier ses variations et de résoudre des équations où l’inconnue apparaît dans un logarithme.'
          ],
          formula: {
            label: 'PROPRIÉTÉS À CONNAÎTRE',
            text: 'ln(ab) = ln(a) + ln(b)  |  ln(a/b) = ln(a) − ln(b)  |  (ln x)′ = 1/x'
          },
          example: {
            statement: 'Résoudre ln(x) = 2.',
            calculation: 'On applique l’exponentielle aux deux membres. Comme exp et ln sont réciproques, x = e².',
            answer: 'La solution est x = e², qui est bien strictement positive.'
          },
          exercise: {
            question: 'Calculer ln(√e).',
            answer: '√e = e^(1/2), donc ln(√e) = 1/2.'
          }
        }
      },
      {
        id: 'terminale-sinus-cosinus',
        title: 'Fonctions sinus et cosinus',
        field: 'Analyse',
        summary: 'Dérivées, variations, représentations graphiques et équations trigonométriques.',
        lesson: {
          sections: [
            'Les fonctions sinus et cosinus sont périodiques de période 2π. Leurs valeurs restent comprises entre −1 et 1, et leurs courbes se répètent à intervalles réguliers.',
            'Leurs dérivées sont liées : la dérivée de sin est cos et celle de cos est −sin. Les variations se déduisent du signe de ces dérivées sur les intervalles étudiés.'
          ],
          formula: {
            label: 'DÉRIVÉES ET IDENTITÉ',
            text: '(sin x)′ = cos x  |  (cos x)′ = −sin x  |  sin²x + cos²x = 1'
          },
          example: {
            statement: 'Résoudre sin(x) = √3/2 sur [−π ; π].',
            calculation: 'L’angle de référence est π/3. Sur le cercle trigonométrique, le sinus est positif dans les premier et deuxième quadrants.',
            answer: 'Les solutions sont π/3 et 2π/3.'
          },
          exercise: {
            question: 'Résoudre cos(x) = 0 sur [0 ; 2π].',
            answer: 'Le cosinus est nul aux deux intersections du cercle avec l’axe vertical : x = π/2 et x = 3π/2.'
          }
        }
      },
      {
        id: 'terminale-primitives',
        title: 'Primitives et équations différentielles',
        field: 'Analyse',
        summary: 'Primitives usuelles et résolution d’équations différentielles linéaires simples.',
        lesson: {
          sections: [
            'Une primitive F de f sur un intervalle vérifie F′ = f. Si F est une primitive, toutes les autres s’obtiennent en ajoutant une constante.',
            'L’équation y′ = ay décrit une grandeur dont le taux de variation est proportionnel à sa valeur. Sa solution générale est une exponentielle ; une condition initiale détermine la constante.'
          ],
          formula: {
            label: 'ÉQUATIONS DIFFÉRENTIELLES USUELLES',
            text: 'y′ = ay  ⇒  y = Ceᵃˣ  |  (eᵃˣ)′ = aeᵃˣ'
          },
          example: {
            statement: 'Résoudre y′ = 2y avec y(0) = 3.',
            calculation: 'La solution générale est y(x) = Ce²ˣ. La condition initiale donne y(0) = C = 3.',
            answer: 'y(x) = 3e²ˣ.'
          },
          exercise: {
            question: 'Résoudre y′ = 4y avec y(0) = 1.',
            answer: 'La solution générale est Ce⁴ˣ. Comme y(0) = C = 1, la solution est y(x) = e⁴ˣ.'
          }
        }
      },
      {
        id: 'terminale-integrales',
        title: 'Calcul intégral',
        field: 'Analyse',
        summary: 'Intégrale, aire, relation de Chasles, valeur moyenne et intégration par parties.',
        lesson: {
          sections: [
            'L’intégrale de f entre a et b représente l’aire algébrique sous sa courbe. Si f est positive, cette intégrale correspond à l’aire géométrique.',
            'Le théorème fondamental relie intégrale et primitive : pour trouver une intégrale, on cherche une primitive puis on calcule la différence de ses valeurs aux bornes.'
          ],
          formula: {
            label: 'THÉORÈME FONDAMENTAL',
            text: 'Si F′ = f, alors ∫ₐᵇ f(x) dx = F(b) − F(a)'
          },
          example: {
            statement: 'Calculer l’intégrale de x entre 0 et 2.',
            calculation: 'Une primitive de x est F(x) = x²/2. Donc F(2) − F(0) = 4/2 − 0.',
            answer: '∫₀² x dx = 2.'
          },
          exercise: {
            question: 'Calculer ∫₀¹ (2x + 1) dx.',
            answer: 'Une primitive est x² + x. La différence entre 1 et 0 vaut 2.'
          }
        }
      },
      {
        id: 'terminale-binomiale',
        title: 'Schéma de Bernoulli et loi binomiale',
        field: 'Probabilités',
        summary: 'Répétitions indépendantes, loi binomiale, espérance et problèmes de seuil.',
        lesson: {
          sections: [
            'Une épreuve de Bernoulli a deux issues : succès, de probabilité p, ou échec, de probabilité 1 − p. On répète la même épreuve n fois de façon indépendante.',
            'La variable X compte le nombre de succès. Elle suit une loi binomiale ; pour obtenir exactement k succès, on choisit les k positions des succès puis on multiplie les probabilités correspondantes.'
          ],
          formula: {
            label: 'LOI BINOMIALE B(n ; p)',
            text: 'P(X = k) = C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ  |  E(X) = np  |  V(X) = np(1 − p)'
          },
          example: {
            statement: 'On lance trois fois une pièce équilibrée. Quelle est la probabilité d’obtenir exactement deux piles ?',
            calculation: 'Il y a C(3,2) façons de choisir les deux succès. Chaque suite a une probabilité (1/2)³.',
            answer: 'P(X = 2) = C(3,2)(1/2)³ = 3/8.'
          },
          exercise: {
            question: 'Une épreuve de probabilité de succès 0,25 est répétée 4 fois. Quelle est la probabilité de n’obtenir aucun succès ?',
            answer: 'P(X = 0) = (1 − 0,25)⁴ = 0,75⁴ ≈ 0,316.'
          }
        }
      },
      {
        id: 'terminale-sommes-variables',
        title: 'Sommes de variables aléatoires',
        field: 'Probabilités',
        summary: 'Linéarité de l’espérance, variance et sommes de variables indépendantes.',
        lesson: {
          sections: [
            'L’espérance est linéaire : pour additionner les moyennes de plusieurs variables, l’indépendance n’est pas nécessaire.',
            'En revanche, pour additionner les variances, il faut que les variables soient indépendantes. Cela permet notamment d’étudier la somme de plusieurs gains ou de plusieurs mesures aléatoires.'
          ],
          formula: {
            label: 'SOMMES',
            text: 'E(X + Y) = E(X) + E(Y)  |  Si X et Y indépendantes : V(X + Y) = V(X) + V(Y)'
          },
          example: {
            statement: 'Deux dés équilibrés indépendants sont lancés. Donner l’espérance et la variance de leur somme.',
            calculation: 'Chaque dé a une espérance 3,5 et une variance 35/12. Les dés étant indépendants, on additionne les espérances et les variances.',
            answer: 'E(X + Y) = 7 et V(X + Y) = 35/6.'
          },
          exercise: {
            question: 'Deux variables indépendantes ont pour variances 2 et 5. Quelle est la variance de leur somme ?',
            answer: 'Par indépendance, V(X + Y) = 2 + 5 = 7.'
          }
        }
      },
      {
        id: 'terminale-grands-nombres',
        title: 'Concentration et loi des grands nombres',
        field: 'Probabilités',
        summary: 'Inégalités de concentration et interprétation de la loi des grands nombres.',
        lesson: {
          sections: [
            'La loi des grands nombres explique pourquoi la moyenne d’un grand échantillon se rapproche de l’espérance théorique. Elle donne un résultat de convergence, pas une garantie exacte sur chaque échantillon.',
            'L’inégalité de Bienaymé-Tchebychev majore la probabilité qu’une variable s’écarte fortement de son espérance à partir de sa variance.'
          ],
          formula: {
            label: 'INÉGALITÉ DE BIENAYMÉ-TCHEBYCHEV',
            text: 'P(|X − E(X)| ≥ a) ≤ V(X) / a²  pour a > 0'
          },
          example: {
            statement: 'Pour la moyenne de 100 lancers d’une pièce équilibrée, majorer la probabilité que la fréquence de piles s’écarte de 0,5 d’au moins 0,2.',
            calculation: 'La variance de la fréquence vaut 0,25/100 = 0,0025. Tchebychev donne une borne 0,0025/(0,2²) = 0,0625.',
            answer: 'La probabilité de cet écart est au plus 6,25 %.'
          },
          exercise: {
            question: 'Une variable a pour variance 9. Majorer P(|X − E(X)| ≥ 6).',
            answer: 'Tchebychev donne P ≤ 9/6² = 1/4.'
          }
        }
      }
    ]
  },
  {
    id: 'mpsi-mp2i',
    title: 'MPSI / MP2I · première année',
    note: 'Le programme de mathématiques de première année est commun aux deux filières.',
    source: 'https://www.education.gouv.fr/bo/21/Special1/ESRS2035779A.htm',
    chapters: [
      {
        id: 'sup-logique',
        title: 'Raisonnement et vocabulaire ensembliste',
        field: 'Algèbre',
        summary: 'Quantificateurs, raisonnement, récurrence, ensembles, applications et relations.',
        lesson: {
          sections: [
            'Une implication P ⇒ Q dit que toute situation où P est vraie rend Q vraie. Sa réciproque Q ⇒ P doit être démontrée séparément.',
            'Une preuve par contraposée remplace P ⇒ Q par non Q ⇒ non P. Une récurrence comporte une initialisation, une hérédité et une conclusion.'
          ],
          formula: {
            label: 'CONTRAPOSÉE',
            text: 'P ⇒ Q équivaut à non Q ⇒ non P'
          },
          example: {
            statement: 'Montrer que n² + n est pair pour tout entier n.',
            calculation: 'n² + n = n(n + 1). Parmi deux entiers consécutifs, l’un est pair.',
            answer: 'Le produit est pair, donc n² + n est pair.'
          },
          exercise: {
            question: 'Nier « pour tout réel x, x² ≥ 0 ».',
            answer: '« Il existe un réel x tel que x² < 0. » Cette proposition est fausse.'
          }
        }
      },
      {
        id: 'sup-calcul-trigo',
        title: 'Compléments de calcul algébrique et de trigonométrie',
        field: 'Algèbre',
        summary: 'Sommes, produits, formule du binôme, inégalités et formules trigonométriques.',
        lesson: {
          sections: [
            'La formule du binôme développe une puissance de somme grâce aux coefficients C(n,k). Les formules d’addition expriment les fonctions trigonométriques d’une somme à l’aide de celles des angles.',
            'Avant un calcul, repère si l’ordre compte et choisis entre somme, produit, arrangement ou combinaison.'
          ],
          formula: {
            label: 'BINÔME ET ADDITION',
            text: '(a + b)ⁿ = Σ C(n,k)aⁿ⁻ᵏbᵏ  |  cos(a + b) = cos a cos b − sin a sin b'
          },
          example: {
            statement: 'Développer (x + 2)⁴.',
            calculation: 'Les coefficients binomiaux sont 1, 4, 6, 4, 1 ; on multiplie chaque terme par la puissance correspondante de 2.',
            answer: 'x⁴ + 8x³ + 24x² + 32x + 16.'
          },
          exercise: {
            question: 'Quel est le coefficient de x² dans (x + 1)⁵ ?',
            answer: 'C(5,2) = 10.'
          }
        }
      },
      {
        id: 'sup-complexes',
        title: 'Nombres complexes',
        field: 'Algèbre',
        summary: 'Formes algébrique et trigonométrique, module, racines et transformations du plan.',
        lesson: {
          sections: [
            'Un complexe s’écrit z = a + ib avec i² = −1. Son conjugué est a − ib et son module vaut √(a² + b²).',
            'La forme trigonométrique z = r(cos θ + i sin θ) facilite les produits : les modules se multiplient et les arguments s’additionnent.'
          ],
          formula: {
            label: 'PRODUIT DE COMPLEXES',
            text: '|zw| = |z||w|  |  arg(zw) = arg(z) + arg(w) [2π]'
          },
          example: {
            statement: 'Résoudre z² + 1 = 0 dans ℂ.',
            calculation: 'L’équation équivaut à z² = −1. Les deux racines carrées de −1 sont opposées.',
            answer: 'z = i ou z = −i.'
          },
          exercise: {
            question: 'Donner le module et un argument de 1 + i.',
            answer: '|1 + i| = √2 et un argument est π/4.'
          }
        }
      },
      {
        id: 'sup-calcul-differentiel',
        title: 'Techniques fondamentales de calcul différentiel et intégral',
        field: 'Analyse',
        summary: 'Fonctions usuelles, dérivation, primitives et équations différentielles linéaires.',
        lesson: {
          sections: [
            'Les règles de dérivation de somme, produit, quotient et composition permettent de calculer une dérivée puis d’étudier les variations.',
            'Une primitive F de f vérifie F′ = f. Les équations différentielles se résolvent en tenant compte de leurs conditions initiales.'
          ],
          formula: {
            label: 'RÈGLES USUELLES',
            text: '(uv)′ = u′v + uv′  |  (f∘g)′ = (f′∘g)g′  |  (eˣ)′ = eˣ'
          },
          example: {
            statement: 'Dériver f(x) = xeˣ.',
            calculation: 'Par la règle du produit, f′(x) = 1 × eˣ + x × eˣ.',
            answer: 'f′(x) = (x + 1)eˣ.'
          },
          exercise: {
            question: 'Dériver (x² + 1)³.',
            answer: 'Par composition : 3(x² + 1)² × 2x = 6x(x² + 1)².'
          }
        }
      },
      {
        id: 'sup-reels-suites',
        title: 'Nombres réels et suites numériques',
        field: 'Analyse',
        summary: 'Borne supérieure, limites, suites monotones, suites extraites et suites récurrentes.',
        lesson: {
          sections: [
            'La propriété de la borne supérieure garantit qu’un ensemble non vide et majoré de réels possède une plus petite borne supérieure.',
            'Une suite monotone et bornée converge. Pour une suite récurrente, étudie d’abord un intervalle stable et le sens de variation.'
          ],
          formula: {
            label: 'CONVERGENCE MONOTONE',
            text: 'Croissante et majorée ⇒ convergente  |  Décroissante et minorée ⇒ convergente'
          },
          example: {
            statement: 'Étudier la limite de uₙ = 1 − 3⁻ⁿ.',
            calculation: 'La suite 3⁻ⁿ tend vers 0 lorsque n tend vers l’infini.',
            answer: 'uₙ tend vers 1.'
          },
          exercise: {
            question: 'Calculer la limite de uₙ = 2 + 1/(n + 1).',
            answer: 'Le terme 1/(n + 1) tend vers 0 ; la limite est 2.'
          }
        }
      },
      {
        id: 'sup-fonctions',
        title: 'Fonctions d’une variable réelle : limites et continuité, dérivabilité, convexité',
        field: 'Analyse',
        summary: 'Continuité, théorèmes de Rolle et des accroissements finis, dérivation et convexité.',
        lesson: {
          sections: [
            'Le théorème des accroissements finis relie la pente entre deux points à une valeur de la dérivée. Le théorème de Rolle en est un cas particulier.',
            'Une fonction deux fois dérivable est convexe sur un intervalle lorsque sa dérivée seconde y est positive.'
          ],
          formula: {
            label: 'ACCROISSEMENTS FINIS',
            text: 'Il existe c ∈ ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a)'
          },
          example: {
            statement: 'Étudier la convexité de f(x) = x².',
            calculation: 'f′(x) = 2x et f′′(x) = 2, donc f′′ est positive sur ℝ.',
            answer: 'La fonction carré est convexe sur ℝ.'
          },
          exercise: {
            question: 'Que déduire si f′′(x) < 0 sur un intervalle ?',
            answer: 'La fonction f est concave sur cet intervalle.'
          }
        }
      },
      {
        id: 'sup-arithmetique',
        title: 'Arithmétique dans l’ensemble des entiers relatifs',
        field: 'Algèbre',
        summary: 'Division euclidienne, PGCD, Bézout, nombres premiers et congruences.',
        lesson: {
          sections: [
            'L’algorithme d’Euclide calcule le PGCD par divisions successives. Le théorème de Bézout exprime ce PGCD comme combinaison linéaire des deux entiers.',
            'Les congruences comparent les restes de divisions et simplifient les calculs de divisibilité et de puissances.'
          ],
          formula: {
            label: 'DIVISION EUCLIDIENNE',
            text: 'a = bq + r  |  au + bv = PGCD(a,b) pour certains u,v ∈ ℤ'
          },
          example: {
            statement: 'Calculer le PGCD de 84 et 30.',
            calculation: '84 = 2×30 + 24 ; 30 = 24 + 6 ; 24 = 4×6.',
            answer: 'PGCD(84,30) = 6.'
          },
          exercise: {
            question: 'Donner le reste de 38 dans la division par 7.',
            answer: '38 = 5×7 + 3, le reste est 3.'
          }
        }
      },
      {
        id: 'sup-structures',
        title: 'Structures algébriques usuelles',
        field: 'Algèbre',
        summary: 'Lois de composition, groupes, sous-groupes, anneaux, corps et morphismes.',
        lesson: {
          sections: [
            'Un groupe est un ensemble muni d’une opération associative, d’un élément neutre et d’inverses. Un groupe est abélien si l’opération est commutative.',
            'Un anneau possède deux opérations compatibles ; dans un corps, chaque élément non nul possède un inverse multiplicatif.'
          ],
          formula: {
            label: 'STRUCTURE DE GROUPE',
            text: 'Associativité · élément neutre · inverse · stabilité de l’opération'
          },
          example: {
            statement: 'Les entiers relatifs munis de l’addition forment-ils un groupe ?',
            calculation: 'L’addition est associative, 0 est neutre et chaque n possède l’opposé −n.',
            answer: 'Oui, (ℤ, +) est un groupe abélien.'
          },
          exercise: {
            question: 'Quel est l’inverse de 7 dans (ℤ, +) ?',
            answer: '−7, car 7 + (−7) = 0.'
          }
        }
      },
      {
        id: 'sup-matrices-systemes',
        title: 'Calcul matriciel et systèmes linéaires',
        field: 'Algèbre',
        summary: 'Opérations matricielles, systèmes, inversion et méthode du pivot.',
        lesson: {
          sections: [
            'Les opérations élémentaires sur les lignes transforment un système linéaire sans modifier ses solutions. Le pivot de Gauss élimine successivement les inconnues.',
            'Une matrice carrée inversible permet de résoudre AX = B de manière unique pour tout second membre B.'
          ],
          formula: {
            label: 'ÉCRITURE MATRICIELLE',
            text: 'AX = B  |  Si A est inversible, X = A⁻¹B'
          },
          example: {
            statement: 'Résoudre x + y = 5 et x − y = 1.',
            calculation: 'En additionnant, 2x = 6, donc x = 3 ; puis y = 2.',
            answer: 'La solution est (3 ; 2).'
          },
          exercise: {
            question: 'Combien de solutions ont x + y = 2 et 2x + 2y = 4 ?',
            answer: 'Les équations sont dépendantes ; il existe une infinité de solutions.'
          }
        }
      },
      {
        id: 'sup-polynomes',
        title: 'Polynômes et fractions rationnelles',
        field: 'Algèbre',
        summary: 'Division euclidienne, racines, multiplicité, factorisation et éléments simples.',
        lesson: {
          sections: [
            'La division euclidienne écrit A = BQ + R avec deg(R) < deg(B). Si a est une racine d’un polynôme P, alors X − a est un facteur de P.',
            'La décomposition en éléments simples réécrit une fraction rationnelle comme somme de fractions plus faciles à étudier ou intégrer.'
          ],
          formula: {
            label: 'THÉORÈME FACTEUR',
            text: 'P(a) = 0 ⇔ P(X) = (X − a)Q(X) pour un polynôme Q'
          },
          example: {
            statement: 'Factoriser X² − 1.',
            calculation: 'C’est une différence de deux carrés.',
            answer: 'X² − 1 = (X − 1)(X + 1).'
          },
          exercise: {
            question: 'Vérifier si 2 est une racine de X² − 3X + 2.',
            answer: '2² − 3×2 + 2 = 0 : 2 est une racine.'
          }
        }
      },
      {
        id: 'sup-asymptotique',
        title: 'Analyse asymptotique',
        field: 'Analyse',
        summary: 'Comparaisons, équivalents, négligeabilité et développements limités.',
        lesson: {
          sections: [
            'Les relations de comparaison décrivent la taille relative de deux fonctions ou suites près d’une limite. L’équivalence f ~ g signifie que leur quotient tend vers 1.',
            'Ces outils simplifient les limites et permettent de remplacer localement une expression par une autre de même comportement dominant.'
          ],
          formula: {
            label: 'ÉQUIVALENT ET DÉVELOPPEMENT LIMITÉ',
            text: 'f ~ g si f/g → 1  |  sin(x) ~ x quand x → 0'
          },
          example: {
            statement: 'Déterminer un équivalent de x² + 3x quand x tend vers +∞.',
            calculation: '(x² + 3x)/x² = 1 + 3/x, et ce quotient tend vers 1.',
            answer: 'x² + 3x ~ x² quand x → +∞.'
          },
          exercise: {
            question: 'Donner un équivalent de 5x³ − 2x quand x tend vers +∞.',
            answer: 'Le terme dominant est 5x³ : 5x³ − 2x ~ 5x³.'
          }
        }
      },
      {
        id: 'sup-espaces-vectoriels',
        title: 'Espaces vectoriels et applications linéaires',
        field: 'Algèbre linéaire',
        summary: 'Sous-espaces, familles, bases, dimension, noyau, image et théorème du rang.',
        lesson: {
          sections: [
            'Un espace vectoriel est un ensemble où l’on peut additionner des vecteurs et les multiplier par un scalaire. Une base est une famille libre et génératrice ; elle permet d’écrire chaque vecteur de façon unique.',
            'Une application linéaire respecte les combinaisons linéaires. Son noyau regroupe les vecteurs envoyés sur 0, son image les valeurs atteintes.'
          ],
          formula: {
            label: 'THÉORÈME DU RANG EN DIMENSION FINIE',
            text: 'dim(E) = dim(ker f) + dim(Im f)'
          },
          example: {
            statement: 'Pour f(x,y) = (x + y, 0), déterminer le noyau.',
            calculation: 'f(x,y) = (0,0) équivaut à x + y = 0. Les vecteurs du noyau sont donc t(1,−1).',
            answer: 'ker f = Vect((1 ; −1)), de dimension 1.'
          },
          exercise: {
            question: 'Une application linéaire de ℝ³ dans ℝ² peut-elle être injective ?',
            answer: 'Non : le rang est au plus 2, donc le noyau a une dimension au moins égale à 1.'
          }
        }
      },
      {
        id: 'sup-matrices',
        title: 'Matrices',
        field: 'Algèbre linéaire',
        summary: 'Matrices d’applications, changements de bases, rang, trace et similitude.',
        lesson: {
          sections: [
            'Une matrice représente une application linéaire dans des bases données. Changer de base modifie sa matrice, mais pas l’application elle-même.',
            'Deux matrices semblables représentent le même endomorphisme dans deux bases différentes ; elles ont notamment le même déterminant et le même polynôme caractéristique.'
          ],
          formula: {
            label: 'CHANGEMENT DE BASE',
            text: 'A′ = P⁻¹AP'
          },
          example: {
            statement: 'Que représente une matrice diagonale diag(2,3) ?',
            calculation: 'Elle multiplie la première coordonnée par 2 et la seconde par 3.',
            answer: '(x ; y) est envoyé sur (2x ; 3y).'
          },
          exercise: {
            question: 'Quel est le rang de la matrice identité de taille 3 ?',
            answer: 'Ses trois colonnes sont indépendantes : son rang est 3.'
          }
        }
      },
      {
        id: 'sup-determinants',
        title: 'Groupe symétrique et déterminants',
        field: 'Algèbre linéaire',
        summary: 'Permutations, signature, déterminants, propriétés et calcul pratique.',
        lesson: {
          sections: [
            'Le déterminant est un nombre associé à une matrice carrée. Il détecte l’inversibilité : une matrice est inversible exactement lorsque son déterminant est non nul.',
            'Pour un système carré, un déterminant non nul garantit une solution unique. En dimension 2, le calcul se fait directement avec les quatre coefficients.'
          ],
          formula: {
            label: 'DÉTERMINANT 2 × 2',
            text: 'det([[a,b],[c,d]]) = ad − bc'
          },
          example: {
            statement: 'Calculer le déterminant de [[2,1],[3,4]].',
            calculation: 'On applique ad − bc : 2 × 4 − 1 × 3 = 8 − 3.',
            answer: 'Le déterminant vaut 5 ; la matrice est inversible.'
          },
          exercise: {
            question: 'La matrice [[1,2],[2,4]] est-elle inversible ?',
            answer: 'Son déterminant vaut 1×4 − 2×2 = 0 : elle n’est pas inversible.'
          }
        }
      },
      {
        id: 'sup-integration',
        title: 'Intégration',
        field: 'Analyse',
        summary: 'Intégrale sur un segment, sommes de Riemann et lien avec les primitives.',
        lesson: {
          sections: [
            'L’intégrale d’une fonction continue sur un segment peut être approchée par des sommes d’aires de rectangles. Les sommes de Riemann convergent vers cette intégrale lorsque le pas devient petit.',
            'Le théorème fondamental relie l’intégrale à une primitive. L’intégration par parties transforme parfois une intégrale difficile en une plus simple.'
          ],
          formula: {
            label: 'INTÉGRATION PAR PARTIES',
            text: '∫ₐᵇ u′v = [uv]ₐᵇ − ∫ₐᵇ uv′'
          },
          example: {
            statement: 'Calculer ∫₀¹ 2x dx.',
            calculation: 'Une primitive de 2x est x². On évalue x² entre 0 et 1.',
            answer: 'L’intégrale vaut 1.'
          },
          exercise: {
            question: 'Calculer ∫₀² 3 dx.',
            answer: 'Une primitive est 3x ; 3×2 − 3×0 = 6.'
          }
        }
      },
      {
        id: 'sup-denombrement',
        title: 'Dénombrement',
        field: 'Probabilités',
        summary: 'Cardinaux, arrangements, combinaisons et coefficients binomiaux.',
        lesson: {
          sections: [
            'Le dénombrement compte des possibilités sans les énumérer une à une. Le principe multiplicatif s’applique lorsque plusieurs choix successifs sont indépendants.',
            'Une combinaison choisit k objets parmi n sans tenir compte de l’ordre ; un arrangement tient compte de l’ordre.'
          ],
          formula: {
            label: 'COMBINAISONS',
            text: 'C(n,k) = n! / (k!(n − k)!)'
          },
          example: {
            statement: 'Combien de groupes de 3 personnes peut-on former parmi 10 ?',
            calculation: 'L’ordre n’importe pas : C(10,3) = 10×9×8/(3×2×1).',
            answer: 'Il existe 120 groupes.'
          },
          exercise: {
            question: 'Combien de façons d’ordonner 4 livres différents ?',
            answer: 'Il y a 4! = 24 ordres.'
          }
        }
      },
      {
        id: 'sup-probabilites',
        title: 'Probabilités',
        field: 'Probabilités',
        summary: 'Univers fini, conditionnement, indépendance, lois, espérance et variance.',
        lesson: {
          sections: [
            'Dans un univers fini équiprobable, la probabilité d’un événement est le nombre de cas favorables divisé par le nombre de cas possibles.',
            'Le conditionnement restreint l’univers à une information connue. L’indépendance signifie que cette information ne modifie pas les probabilités.'
          ],
          formula: {
            label: 'PROBABILITÉ CONDITIONNELLE',
            text: 'P_A(B) = P(A ∩ B) / P(A)'
          },
          example: {
            statement: 'On lance un dé équilibré. Sachant que le résultat est pair, quelle est la probabilité qu’il soit supérieur à 3 ?',
            calculation: 'Les issues paires sont {2,4,6}. Parmi elles, 4 et 6 sont supérieures à 3.',
            answer: 'La probabilité conditionnelle vaut 2/3.'
          },
          exercise: {
            question: 'Deux événements indépendants ont chacun une probabilité 1/2. Quelle est la probabilité de leur intersection ?',
            answer: 'Par indépendance, P(A∩B) = P(A)P(B) = 1/4.'
          }
        }
      },
      {
        id: 'sup-prehilbertiens',
        title: 'Espaces préhilbertiens réels',
        field: 'Algèbre linéaire',
        summary: 'Produit scalaire, orthogonalité, Gram-Schmidt et projection orthogonale.',
        lesson: {
          sections: [
            'Un produit scalaire généralise la notion de perpendicularité. Il définit une norme, une distance et un angle entre vecteurs.',
            'La projection orthogonale décompose un vecteur en une composante parallèle à un sous-espace et une composante perpendiculaire.'
          ],
          formula: {
            label: 'PROJECTION SUR UNE DROITE VECTORIELLE',
            text: 'projᵥ(u) = (u·v / v·v)v'
          },
          example: {
            statement: 'Projeter u = (3,2) sur la droite dirigée par v = (1,0).',
            calculation: 'u·v = 3 et v·v = 1 ; la projection vaut 3(1,0).',
            answer: 'projᵥ(u) = (3,0).'
          },
          exercise: {
            question: 'Les vecteurs (1,2) et (2,−1) sont-ils orthogonaux ?',
            answer: 'Le produit scalaire vaut 1×2 + 2×(−1) = 0 : ils sont orthogonaux.'
          }
        }
      },
      {
        id: 'sup-series',
        title: 'Procédés sommatoires discrets',
        field: 'Analyse',
        summary: 'Séries numériques, convergence, séries à termes positifs et convergence absolue.',
        lesson: {
          sections: [
            'Une série Σuₙ converge lorsque la suite de ses sommes partielles converge. La convergence absolue, obtenue si Σ|uₙ| converge, garantit la convergence de la série.',
            'Pour une série géométrique de raison q, la série converge si et seulement si |q| < 1. Les critères de comparaison permettent ensuite d’étudier d’autres séries.'
          ],
          formula: {
            label: 'SÉRIE GÉOMÉTRIQUE',
            text: 'Si |q| < 1, Σₙ₌₀∞ qⁿ = 1/(1 − q)'
          },
          example: {
            statement: 'Calculer la somme de la série géométrique Σₙ₌₀∞ (1/2)ⁿ.',
            calculation: 'Sa raison est q = 1/2, donc |q| < 1 et la somme vaut 1/(1 − 1/2).',
            answer: 'La somme vaut 2.'
          },
          exercise: {
            question: 'La série Σ(3/2)ⁿ converge-t-elle ?',
            answer: 'Non, car sa raison a une valeur absolue supérieure à 1 ; ses termes ne tendent même pas vers 0.'
          }
        }
      },
      {
        id: 'sup-fonctions-deux-variables',
        title: 'Fonctions de deux variables',
        field: 'Analyse',
        summary: 'Dérivées partielles, gradient, points critiques et recherche d’extremums.',
        lesson: {
          sections: [
            'Pour une fonction f(x,y), les dérivées partielles mesurent les variations lorsque l’on fait varier une coordonnée en gardant l’autre fixe.',
            'Un point critique annule le gradient. Il peut être un minimum, un maximum ou un point selle ; il faut donc examiner le comportement de la fonction autour de lui.'
          ],
          formula: {
            label: 'GRADIENT',
            text: '∇f(x,y) = (∂f/∂x ; ∂f/∂y)'
          },
          example: {
            statement: 'Chercher le minimum de f(x,y) = x² + y².',
            calculation: 'Les dérivées partielles sont 2x et 2y. Elles s’annulent ensemble uniquement en (0,0).',
            answer: 'f(x,y) ≥ 0, avec minimum 0 atteint en (0,0).'
          },
          exercise: {
            question: 'Calculer le gradient de f(x,y) = 3x² + y.',
            answer: '∂f/∂x = 6x et ∂f/∂y = 1, donc ∇f = (6x ; 1).'
          }
        }
      }
    ]
  },
  {
    id: 'pcsi',
    title: 'PCSI · première année',
    note: 'Programme de mathématiques de la filière PCSI, organisé en deux semestres.',
    source: 'https://www.education.gouv.fr/bo/21/Special1/ESRS2035780A.htm',
    chapters: [
      {
        id: 'pcsi-ensembliste',
        title: 'Raisonnement et vocabulaire ensembliste',
        field: 'Algèbre',
        summary: 'Logique, quantificateurs, raisonnements, ensembles et applications.',
        lesson: {
          sections: [
            'Une implication P ⇒ Q dit que toute situation où P est vraie rend Q vraie. Sa réciproque Q ⇒ P doit être démontrée séparément.',
            'Une preuve par contraposée remplace P ⇒ Q par non Q ⇒ non P. Une récurrence comporte une initialisation, une hérédité et une conclusion.'
          ],
          formula: {
            label: 'CONTRAPOSÉE',
            text: 'P ⇒ Q équivaut à non Q ⇒ non P'
          },
          example: {
            statement: 'Montrer que n² + n est pair pour tout entier n.',
            calculation: 'n² + n = n(n + 1). Parmi deux entiers consécutifs, l’un est pair.',
            answer: 'Le produit est pair, donc n² + n est pair.'
          },
          exercise: {
            question: 'Nier « pour tout réel x, x² ≥ 0 ».',
            answer: '« Il existe un réel x tel que x² < 0. » Cette proposition est fausse.'
          }
        }
      },
      {
        id: 'pcsi-calcul-trigo',
        title: 'Compléments de calcul algébrique et de trigonométrie',
        field: 'Algèbre',
        summary: 'Sommes, produits, formule du binôme, inégalités et cercle trigonométrique.',
        lesson: {
          sections: [
            'La formule du binôme développe une puissance de somme grâce aux coefficients C(n,k). Les formules d’addition expriment les fonctions trigonométriques d’une somme à l’aide de celles des angles.',
            'Avant un calcul, repère si l’ordre compte et choisis entre somme, produit, arrangement ou combinaison.'
          ],
          formula: {
            label: 'BINÔME ET ADDITION',
            text: '(a + b)ⁿ = Σ C(n,k)aⁿ⁻ᵏbᵏ  |  cos(a + b) = cos a cos b − sin a sin b'
          },
          example: {
            statement: 'Développer (x + 2)⁴.',
            calculation: 'Les coefficients binomiaux sont 1, 4, 6, 4, 1 ; on multiplie chaque terme par la puissance correspondante de 2.',
            answer: 'x⁴ + 8x³ + 24x² + 32x + 16.'
          },
          exercise: {
            question: 'Quel est le coefficient de x² dans (x + 1)⁵ ?',
            answer: 'C(5,2) = 10.'
          }
        }
      },
      {
        id: 'pcsi-complexes',
        title: 'Nombres complexes',
        field: 'Algèbre',
        summary: 'Conjugaison, module, formes trigonométrique et exponentielle, racines.',
        lesson: {
          sections: [
            'Un complexe s’écrit z = a + ib avec i² = −1. Son conjugué est a − ib et son module vaut √(a² + b²).',
            'La forme trigonométrique z = r(cos θ + i sin θ) facilite les produits : les modules se multiplient et les arguments s’additionnent.'
          ],
          formula: {
            label: 'PRODUIT DE COMPLEXES',
            text: '|zw| = |z||w|  |  arg(zw) = arg(z) + arg(w) [2π]'
          },
          example: {
            statement: 'Résoudre z² + 1 = 0 dans ℂ.',
            calculation: 'L’équation équivaut à z² = −1. Les deux racines carrées de −1 sont opposées.',
            answer: 'z = i ou z = −i.'
          },
          exercise: {
            question: 'Donner le module et un argument de 1 + i.',
            answer: '|1 + i| = √2 et un argument est π/4.'
          }
        }
      },
      {
        id: 'pcsi-calcul-diff',
        title: 'Techniques fondamentales de calcul différentiel et intégral',
        field: 'Analyse',
        summary: 'Fonctions d’une variable, dérivation, primitives et équations différentielles.',
        lesson: {
          sections: [
            'Les règles de dérivation de somme, produit, quotient et composition permettent de calculer une dérivée puis d’étudier les variations.',
            'Une primitive F de f vérifie F′ = f. Les équations différentielles se résolvent en tenant compte de leurs conditions initiales.'
          ],
          formula: {
            label: 'RÈGLES USUELLES',
            text: '(uv)′ = u′v + uv′  |  (f∘g)′ = (f′∘g)g′  |  (eˣ)′ = eˣ'
          },
          example: {
            statement: 'Dériver f(x) = xeˣ.',
            calculation: 'Par la règle du produit, f′(x) = 1 × eˣ + x × eˣ.',
            answer: 'f′(x) = (x + 1)eˣ.'
          },
          exercise: {
            question: 'Dériver (x² + 1)³.',
            answer: 'Par composition : 3(x² + 1)² × 2x = 6x(x² + 1)².'
          }
        }
      },
      {
        id: 'pcsi-reels-suites',
        title: 'Nombres réels et suites numériques',
        field: 'Analyse',
        summary: 'Limites, suites monotones, suites extraites et suites récurrentes.',
        lesson: {
          sections: [
            'La propriété de la borne supérieure garantit qu’un ensemble non vide et majoré de réels possède une plus petite borne supérieure.',
            'Une suite monotone et bornée converge. Pour une suite récurrente, étudie d’abord un intervalle stable et le sens de variation.'
          ],
          formula: {
            label: 'CONVERGENCE MONOTONE',
            text: 'Croissante et majorée ⇒ convergente  |  Décroissante et minorée ⇒ convergente'
          },
          example: {
            statement: 'Étudier la limite de uₙ = 1 − 3⁻ⁿ.',
            calculation: 'La suite 3⁻ⁿ tend vers 0 lorsque n tend vers l’infini.',
            answer: 'uₙ tend vers 1.'
          },
          exercise: {
            question: 'Calculer la limite de uₙ = 2 + 1/(n + 1).',
            answer: 'Le terme 1/(n + 1) tend vers 0 ; la limite est 2.'
          }
        }
      },
      {
        id: 'pcsi-fonctions',
        title: 'Fonctions d’une variable réelle : limites, continuité, dérivabilité',
        field: 'Analyse',
        summary: 'Limites, continuité, théorèmes de Rolle et des accroissements finis.',
        lesson: {
          sections: [
            'Le théorème des accroissements finis relie la pente entre deux points à une valeur de la dérivée. Le théorème de Rolle en est un cas particulier.',
            'Une fonction deux fois dérivable est convexe sur un intervalle lorsque sa dérivée seconde y est positive.'
          ],
          formula: {
            label: 'ACCROISSEMENTS FINIS',
            text: 'Il existe c ∈ ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a)'
          },
          example: {
            statement: 'Étudier la convexité de f(x) = x².',
            calculation: 'f′(x) = 2x et f′′(x) = 2, donc f′′ est positive sur ℝ.',
            answer: 'La fonction carré est convexe sur ℝ.'
          },
          exercise: {
            question: 'Que déduire si f′′(x) < 0 sur un intervalle ?',
            answer: 'La fonction f est concave sur cet intervalle.'
          }
        }
      },
      {
        id: 'pcsi-matrices-systemes',
        title: 'Calcul matriciel et systèmes linéaires',
        field: 'Algèbre',
        summary: 'Opérations matricielles, systèmes linéaires et inversibilité.',
        lesson: {
          sections: [
            'Les opérations élémentaires sur les lignes transforment un système linéaire sans modifier ses solutions. Le pivot de Gauss élimine successivement les inconnues.',
            'Une matrice carrée inversible permet de résoudre AX = B de manière unique pour tout second membre B.'
          ],
          formula: {
            label: 'ÉCRITURE MATRICIELLE',
            text: 'AX = B  |  Si A est inversible, X = A⁻¹B'
          },
          example: {
            statement: 'Résoudre x + y = 5 et x − y = 1.',
            calculation: 'En additionnant, 2x = 6, donc x = 3 ; puis y = 2.',
            answer: 'La solution est (3 ; 2).'
          },
          exercise: {
            question: 'Combien de solutions ont x + y = 2 et 2x + 2y = 4 ?',
            answer: 'Les équations sont dépendantes ; il existe une infinité de solutions.'
          }
        }
      },
      {
        id: 'pcsi-polynomes',
        title: 'Polynômes',
        field: 'Algèbre',
        summary: 'Degré, division euclidienne, racines, multiplicité et factorisation.',
        lesson: {
          sections: [
            'La division euclidienne écrit A = BQ + R avec deg(R) < deg(B). Si a est une racine d’un polynôme P, alors X − a est un facteur de P.',
            'La décomposition en éléments simples réécrit une fraction rationnelle comme somme de fractions plus faciles à étudier ou intégrer.'
          ],
          formula: {
            label: 'THÉORÈME FACTEUR',
            text: 'P(a) = 0 ⇔ P(X) = (X − a)Q(X) pour un polynôme Q'
          },
          example: {
            statement: 'Factoriser X² − 1.',
            calculation: 'C’est une différence de deux carrés.',
            answer: 'X² − 1 = (X − 1)(X + 1).'
          },
          exercise: {
            question: 'Vérifier si 2 est une racine de X² − 3X + 2.',
            answer: '2² − 3×2 + 2 = 0 : 2 est une racine.'
          }
        }
      },
      {
        id: 'pcsi-asymptotique',
        title: 'Analyse asymptotique',
        field: 'Analyse',
        summary: 'Comparaisons, équivalents, développements limités et Taylor-Young.',
        lesson: {
          sections: [
            'Les relations de comparaison décrivent la taille relative de deux fonctions ou suites près d’une limite. L’équivalence f ~ g signifie que leur quotient tend vers 1.',
            'Ces outils simplifient les limites et permettent de remplacer localement une expression par une autre de même comportement dominant.'
          ],
          formula: {
            label: 'ÉQUIVALENT ET DÉVELOPPEMENT LIMITÉ',
            text: 'f ~ g si f/g → 1  |  sin(x) ~ x quand x → 0'
          },
          example: {
            statement: 'Déterminer un équivalent de x² + 3x quand x tend vers +∞.',
            calculation: '(x² + 3x)/x² = 1 + 3/x, et ce quotient tend vers 1.',
            answer: 'x² + 3x ~ x² quand x → +∞.'
          },
          exercise: {
            question: 'Donner un équivalent de 5x³ − 2x quand x tend vers +∞.',
            answer: 'Le terme dominant est 5x³ : 5x³ − 2x ~ 5x³.'
          }
        }
      },
      {
        id: 'pcsi-espaces-vectoriels',
        title: 'Espaces vectoriels et applications linéaires',
        field: 'Algèbre linéaire',
        summary: 'Familles, dimension, applications linéaires, noyau, image et rang.',
        lesson: {
          sections: [
            'Un espace vectoriel est un ensemble où l’on peut additionner des vecteurs et les multiplier par un scalaire. Une base est une famille libre et génératrice ; elle permet d’écrire chaque vecteur de façon unique.',
            'Une application linéaire respecte les combinaisons linéaires. Son noyau regroupe les vecteurs envoyés sur 0, son image les valeurs atteintes.'
          ],
          formula: {
            label: 'THÉORÈME DU RANG EN DIMENSION FINIE',
            text: 'dim(E) = dim(ker f) + dim(Im f)'
          },
          example: {
            statement: 'Pour f(x,y) = (x + y, 0), déterminer le noyau.',
            calculation: 'f(x,y) = (0,0) équivaut à x + y = 0. Les vecteurs du noyau sont donc t(1,−1).',
            answer: 'ker f = Vect((1 ; −1)), de dimension 1.'
          },
          exercise: {
            question: 'Une application linéaire de ℝ³ dans ℝ² peut-elle être injective ?',
            answer: 'Non : le rang est au plus 2, donc le noyau a une dimension au moins égale à 1.'
          }
        }
      },
      {
        id: 'pcsi-matrices-determinants',
        title: 'Matrices et déterminants',
        field: 'Algèbre linéaire',
        summary: 'Rang, changement de base, matrices semblables et déterminants.',
        lesson: {
          sections: [
            'Une matrice peut représenter une application linéaire dans une base. Son rang mesure le nombre de directions indépendantes de son image.',
            'Le déterminant d’une matrice carrée teste son inversibilité. Pour une matrice 2 × 2, un calcul direct suffit ; en dimension supérieure, on utilise les opérations et propriétés du déterminant.'
          ],
          formula: {
            label: 'DÉTERMINANT EN DIMENSION 2',
            text: 'det([[a,b],[c,d]]) = ad − bc'
          },
          example: {
            statement: 'La matrice A = [[1,2],[3,4]] est-elle inversible ?',
            calculation: 'det(A) = 1×4 − 2×3 = −2, qui est non nul.',
            answer: 'A est inversible.'
          },
          exercise: {
            question: 'Calculer le déterminant de la matrice diagonale [[2,0],[0,−3]].',
            answer: 'Le déterminant vaut 2×(−3) = −6.'
          }
        }
      },
      {
        id: 'pcsi-integration',
        title: 'Intégration',
        field: 'Analyse',
        summary: 'Intégrale sur un segment, sommes de Riemann et lien intégrale-primitive.',
        lesson: {
          sections: [
            'L’intégrale d’une fonction continue sur un segment peut être approchée par des sommes d’aires de rectangles. Les sommes de Riemann convergent vers cette intégrale lorsque le pas devient petit.',
            'Le théorème fondamental relie l’intégrale à une primitive. L’intégration par parties transforme parfois une intégrale difficile en une plus simple.'
          ],
          formula: {
            label: 'INTÉGRATION PAR PARTIES',
            text: '∫ₐᵇ u′v = [uv]ₐᵇ − ∫ₐᵇ uv′'
          },
          example: {
            statement: 'Calculer ∫₀¹ 2x dx.',
            calculation: 'Une primitive de 2x est x². On évalue x² entre 0 et 1.',
            answer: 'L’intégrale vaut 1.'
          },
          exercise: {
            question: 'Calculer ∫₀² 3 dx.',
            answer: 'Une primitive est 3x ; 3×2 − 3×0 = 6.'
          }
        }
      },
      {
        id: 'pcsi-denombrement',
        title: 'Dénombrement',
        field: 'Probabilités',
        summary: 'Cardinaux, permutations, arrangements, combinaisons et coefficients binomiaux.',
        lesson: {
          sections: [
            'Le dénombrement compte des possibilités sans les énumérer une à une. Le principe multiplicatif s’applique lorsque plusieurs choix successifs sont indépendants.',
            'Une combinaison choisit k objets parmi n sans tenir compte de l’ordre ; un arrangement tient compte de l’ordre.'
          ],
          formula: {
            label: 'COMBINAISONS',
            text: 'C(n,k) = n! / (k!(n − k)!)'
          },
          example: {
            statement: 'Combien de groupes de 3 personnes peut-on former parmi 10 ?',
            calculation: 'L’ordre n’importe pas : C(10,3) = 10×9×8/(3×2×1).',
            answer: 'Il existe 120 groupes.'
          },
          exercise: {
            question: 'Combien de façons d’ordonner 4 livres différents ?',
            answer: 'Il y a 4! = 24 ordres.'
          }
        }
      },
      {
        id: 'pcsi-probabilites',
        title: 'Probabilités',
        field: 'Probabilités',
        summary: 'Conditionnement, indépendance, lois usuelles, espérance et variance.',
        lesson: {
          sections: [
            'Dans un univers fini équiprobable, la probabilité d’un événement est le nombre de cas favorables divisé par le nombre de cas possibles.',
            'Le conditionnement restreint l’univers à une information connue. L’indépendance signifie que cette information ne modifie pas les probabilités.'
          ],
          formula: {
            label: 'PROBABILITÉ CONDITIONNELLE',
            text: 'P_A(B) = P(A ∩ B) / P(A)'
          },
          example: {
            statement: 'On lance un dé équilibré. Sachant que le résultat est pair, quelle est la probabilité qu’il soit supérieur à 3 ?',
            calculation: 'Les issues paires sont {2,4,6}. Parmi elles, 4 et 6 sont supérieures à 3.',
            answer: 'La probabilité conditionnelle vaut 2/3.'
          },
          exercise: {
            question: 'Deux événements indépendants ont chacun une probabilité 1/2. Quelle est la probabilité de leur intersection ?',
            answer: 'Par indépendance, P(A∩B) = P(A)P(B) = 1/4.'
          }
        }
      },
      {
        id: 'pcsi-prehilbertiens',
        title: 'Espaces préhilbertiens réels',
        field: 'Algèbre linéaire',
        summary: 'Produit scalaire, orthogonalité, bases orthonormées et projections.',
        lesson: {
          sections: [
            'Un produit scalaire généralise la notion de perpendicularité. Il définit une norme, une distance et un angle entre vecteurs.',
            'La projection orthogonale décompose un vecteur en une composante parallèle à un sous-espace et une composante perpendiculaire.'
          ],
          formula: {
            label: 'PROJECTION SUR UNE DROITE VECTORIELLE',
            text: 'projᵥ(u) = (u·v / v·v)v'
          },
          example: {
            statement: 'Projeter u = (3,2) sur la droite dirigée par v = (1,0).',
            calculation: 'u·v = 3 et v·v = 1 ; la projection vaut 3(1,0).',
            answer: 'projᵥ(u) = (3,0).'
          },
          exercise: {
            question: 'Les vecteurs (1,2) et (2,−1) sont-ils orthogonaux ?',
            answer: 'Le produit scalaire vaut 1×2 + 2×(−1) = 0 : ils sont orthogonaux.'
          }
        }
      },
      {
        id: 'pcsi-series',
        title: 'Séries numériques',
        field: 'Analyse',
        summary: 'Convergence, séries géométriques, séries de Riemann et convergence absolue.',
        lesson: {
          sections: [
            'Une série Σuₙ converge lorsque la suite de ses sommes partielles converge. La convergence absolue, obtenue si Σ|uₙ| converge, garantit la convergence de la série.',
            'Pour une série géométrique de raison q, la série converge si et seulement si |q| < 1. Les critères de comparaison permettent ensuite d’étudier d’autres séries.'
          ],
          formula: {
            label: 'SÉRIE GÉOMÉTRIQUE',
            text: 'Si |q| < 1, Σₙ₌₀∞ qⁿ = 1/(1 − q)'
          },
          example: {
            statement: 'Calculer la somme de la série géométrique Σₙ₌₀∞ (1/2)ⁿ.',
            calculation: 'Sa raison est q = 1/2, donc |q| < 1 et la somme vaut 1/(1 − 1/2).',
            answer: 'La somme vaut 2.'
          },
          exercise: {
            question: 'La série Σ(3/2)ⁿ converge-t-elle ?',
            answer: 'Non, car sa raison a une valeur absolue supérieure à 1 ; ses termes ne tendent même pas vers 0.'
          }
        }
      },
      {
        id: 'pcsi-fonctions-deux-variables',
        title: 'Fonctions de deux variables',
        field: 'Analyse',
        summary: 'Continuité, dérivées partielles, gradient et extremums.',
        lesson: {
          sections: [
            'Pour une fonction f(x,y), les dérivées partielles mesurent les variations lorsque l’on fait varier une coordonnée en gardant l’autre fixe.',
            'Un point critique annule le gradient. Il peut être un minimum, un maximum ou un point selle ; il faut donc examiner le comportement de la fonction autour de lui.'
          ],
          formula: {
            label: 'GRADIENT',
            text: '∇f(x,y) = (∂f/∂x ; ∂f/∂y)'
          },
          example: {
            statement: 'Chercher le minimum de f(x,y) = x² + y².',
            calculation: 'Les dérivées partielles sont 2x et 2y. Elles s’annulent ensemble uniquement en (0,0).',
            answer: 'f(x,y) ≥ 0, avec minimum 0 atteint en (0,0).'
          },
          exercise: {
            question: 'Calculer le gradient de f(x,y) = 3x² + y.',
            answer: '∂f/∂x = 6x et ∂f/∂y = 1, donc ∇f = (6x ; 1).'
          }
        }
      }
    ]
  },
  {
    id: 'mp-mpi',
    title: 'MP / MPI · deuxième année',
    note: 'Les programmes de mathématiques MP et MPI sont communs.',
    source: 'https://www.education.gouv.fr/bo/21/Hebdo31/ESRS2111702A.htm',
    chapters: [
      {
        id: 'spe-structures',
        title: 'Structures algébriques usuelles',
        field: 'Algèbre',
        summary: 'Groupes, anneaux, idéaux et algèbres.',
        lesson: {
          sections: [
            'En deuxième année, les structures algébriques servent à organiser les opérations sur les ensembles de nombres et de polynômes. On étudie notamment les sous-groupes, les idéaux et les morphismes.',
            'Un idéal permet de construire un anneau quotient ; les classes modulo n donnent l’anneau ℤ/nℤ.'
          ],
          formula: {
            label: 'CONGRUENCE MODULO n',
            text: 'a ≡ b [n] ⇔ n divise (a − b)'
          },
          example: {
            statement: 'Calculer 17 modulo 5.',
            calculation: '17 = 3×5 + 2, donc le reste de la division est 2.',
            answer: '17 ≡ 2 [5].'
          },
          exercise: {
            question: 'À quelle classe modulo 4 appartient −1 ?',
            answer: '−1 = 3 − 4, donc −1 ≡ 3 [4].'
          }
        }
      },
      {
        id: 'spe-reduction',
        title: 'Réduction des endomorphismes et des matrices carrées',
        field: 'Algèbre linéaire',
        summary: 'Valeurs propres, diagonalisation, polynômes annulateurs et théorème de Cayley-Hamilton.',
        lesson: {
          sections: [
            'Une valeur propre λ de f est un scalaire pour lequel il existe un vecteur non nul x tel que f(x) = λx. Les vecteurs associés forment le sous-espace propre.',
            'Une base de vecteurs propres permet de représenter l’endomorphisme par une matrice diagonale. La réduction simplifie alors les puissances et l’étude de l’évolution d’un système.'
          ],
          formula: {
            label: 'CONDITION DE VALEUR PROPRE',
            text: 'det(A − λI) = 0'
          },
          example: {
            statement: 'Diagonaliser la matrice diagonale A = diag(2,3).',
            calculation: 'Les vecteurs de la base canonique sont déjà des vecteurs propres, associés respectivement à 2 et 3.',
            answer: 'A est déjà diagonale ; ses valeurs propres sont 2 et 3.'
          },
          exercise: {
            question: 'Quelles sont les valeurs propres de diag(−1,4,4) ?',
            answer: 'Les valeurs propres sont −1 et 4 ; 4 est de multiplicité 2.'
          }
        }
      },
      {
        id: 'spe-euclidien',
        title: 'Endomorphismes d’un espace euclidien',
        field: 'Algèbre linéaire',
        summary: 'Isométries, matrices orthogonales, théorème spectral et endomorphismes autoadjoints.',
        lesson: {
          sections: [
            'Un endomorphisme orthogonal conserve le produit scalaire et les longueurs. Sa matrice dans une base orthonormée est une matrice orthogonale.',
            'Le théorème spectral affirme qu’un endomorphisme autoadjoint possède une base orthonormée de vecteurs propres. Cette base rend la matrice diagonale réelle.'
          ],
          formula: {
            label: 'MATRICE ORTHOGONALE',
            text: 'AᵀA = I  |  A⁻¹ = Aᵀ'
          },
          example: {
            statement: 'La matrice identité est-elle orthogonale ?',
            calculation: 'IᵀI = I×I = I.',
            answer: 'Oui ; elle conserve les produits scalaires et les normes.'
          },
          exercise: {
            question: 'Que vaut le déterminant d’une matrice orthogonale ?',
            answer: 'Son déterminant vaut 1 ou −1.'
          }
        }
      },
      {
        id: 'spe-topologie',
        title: 'Topologie des espaces vectoriels normés',
        field: 'Analyse',
        summary: 'Normes, ouverts, fermés, continuité, compacité et équivalence des normes.',
        lesson: {
          sections: [
            'Une norme mesure la taille d’un vecteur et induit une distance. Elle permet de définir les boules, les suites convergentes, les ouverts et les fermés.',
            'En dimension finie, toutes les normes sont équivalentes : elles définissent les mêmes notions de convergence et de continuité. La compacité transforme ensuite des propriétés locales en résultats globaux.'
          ],
          formula: {
            label: 'DISTANCE INDUITE PAR UNE NORME',
            text: 'd(x,y) = ||x − y||'
          },
          example: {
            statement: 'Dans ℝ² muni de la norme usuelle, décrire la boule de centre (0,0) et de rayon 1.',
            calculation: 'La condition est √(x² + y²) < 1, soit x² + y² < 1.',
            answer: 'C’est le disque ouvert unité.'
          },
          exercise: {
            question: 'La suite (1/n) converge-t-elle vers 0 dans ℝ ?',
            answer: 'Oui : sa distance à 0 vaut 1/n, qui tend vers 0.'
          }
        }
      },
      {
        id: 'spe-series-vectorielles',
        title: 'Séries numériques et vectorielles',
        field: 'Analyse',
        summary: 'Convergence, comparaisons, séries vectorielles et théorème de Cesàro.',
        lesson: {
          sections: [
            'Une série Σuₙ dans un espace vectoriel normé converge lorsque ses sommes partielles convergent. En dimension finie, on peut étudier la convergence coordonnée par coordonnée.',
            'La convergence absolue, obtenue lorsque Σ||uₙ|| converge, implique la convergence de la série. Les comparaisons et les séries de référence sont les outils usuels.'
          ],
          formula: {
            label: 'CRITÈRE DE CONVERGENCE ABSOLUE',
            text: 'Σ ||uₙ|| converge ⇒ Σ uₙ converge'
          },
          example: {
            statement: 'La série vectorielle de terme uₙ = (2⁻ⁿ, 3⁻ⁿ) converge-t-elle ?',
            calculation: 'Chacune des deux coordonnées est une série géométrique convergente, de raison 1/2 et 1/3.',
            answer: 'La série converge coordonnée par coordonnée dans ℝ².'
          },
          exercise: {
            question: 'Que peut-on conclure si la série des normes Σ||uₙ|| converge ?',
            answer: 'La série vectorielle Σuₙ converge absolument, donc converge.'
          }
        }
      },
      {
        id: 'spe-series-fonctions',
        title: 'Suites et séries de fonctions, séries entières',
        field: 'Analyse',
        summary: 'Convergences simple, uniforme et normale, régularité et séries entières.',
        lesson: {
          sections: [
            'La convergence simple signifie que, pour chaque x fixé, la série numérique converge. La convergence uniforme contrôle l’erreur simultanément pour tous les x de l’ensemble.',
            'Une série entière Σaₙxⁿ converge à l’intérieur de son rayon R ; dans cet intervalle, elle définit une fonction que l’on peut souvent dériver terme à terme.'
          ],
          formula: {
            label: 'SÉRIE GÉOMÉTRIQUE EN x',
            text: 'Σₙ₌₀∞ xⁿ = 1/(1 − x) si |x| < 1'
          },
          example: {
            statement: 'Pour quelles valeurs de x la série Σxⁿ converge-t-elle ?',
            calculation: 'C’est une série géométrique de raison x ; elle converge si et seulement si |x| < 1.',
            answer: 'Son rayon de convergence vaut 1.'
          },
          exercise: {
            question: 'Quelle fonction représente Σₙ₌₀∞ (x/2)ⁿ pour |x| < 2 ?',
            answer: 'La somme vaut 1/(1 − x/2) = 2/(2 − x).'
          }
        }
      },
      {
        id: 'spe-fonctions-vectorielles',
        title: 'Fonctions vectorielles',
        field: 'Analyse',
        summary: 'Dérivation, intégration et formules de Taylor pour les fonctions à valeurs vectorielles.',
        lesson: {
          sections: [
            'Une fonction vectorielle associe à chaque réel un vecteur. Sa dérivée se calcule coordonnée par coordonnée dans une base.',
            'L’intégrale d’une fonction vectorielle se calcule également coordonnée par coordonnée ; elle représente le déplacement cumulé lorsque la fonction décrit une vitesse.'
          ],
          formula: {
            label: 'DÉRIVATION COORDONNÉE',
            text: 'Si f(t) = (x(t), y(t)), alors f′(t) = (x′(t), y′(t))'
          },
          example: {
            statement: 'Dériver f(t) = (t ; t²).',
            calculation: 'On dérive chaque coordonnée : (t)′ = 1 et (t²)′ = 2t.',
            answer: 'f′(t) = (1 ; 2t).'
          },
          exercise: {
            question: 'Dériver g(t) = (cos t ; eᵗ).',
            answer: 'g′(t) = (−sin t ; eᵗ).'
          }
        }
      },
      {
        id: 'spe-integrales',
        title: 'Intégration sur un intervalle quelconque',
        field: 'Analyse',
        summary: 'Intégrales généralisées, convergence dominée et intégration à paramètre.',
        lesson: {
          sections: [
            'Une intégrale sur un intervalle non borné est la limite d’intégrales sur des segments lorsque la borne tend vers l’infini. Elle converge si cette limite est finie.',
            'Les comparaisons avec des fonctions positives de référence aident à décider si une intégrale impropre converge.'
          ],
          formula: {
            label: 'INTÉGRALE IMPROPRE',
            text: '∫ₐ∞ f(x)dx = limᵦ→∞ ∫ₐᵇ f(x)dx'
          },
          example: {
            statement: 'Étudier ∫₁∞ 1/x² dx.',
            calculation: 'Une primitive de 1/x² est −1/x. L’intégrale jusqu’à b vaut 1 − 1/b.',
            answer: 'La limite vaut 1 ; l’intégrale converge.'
          },
          exercise: {
            question: 'L’intégrale ∫₁∞ 1/x dx converge-t-elle ?',
            answer: 'Non : l’intégrale jusqu’à b vaut ln(b), qui tend vers +∞.'
          }
        }
      },
      {
        id: 'spe-variables',
        title: 'Variables aléatoires discrètes',
        field: 'Probabilités',
        summary: 'Lois discrètes, espérance, variance, lois géométrique et de Poisson.',
        lesson: {
          sections: [
            'Une variable aléatoire discrète peut prendre un ensemble fini ou dénombrable de valeurs. Sa loi associe une probabilité à chaque valeur possible.',
            'L’espérance est définie lorsque la somme des valeurs absolues pondérées converge. Les lois géométrique et de Poisson modélisent des situations de comptage distinctes.'
          ],
          formula: {
            label: 'LOI GÉOMÉTRIQUE',
            text: 'P(X = k) = p(1 − p)ᵏ⁻¹ pour k ≥ 1  |  E(X) = 1/p'
          },
          example: {
            statement: 'On répète une épreuve de succès p = 1/4 jusqu’au premier succès. Quelle est l’attente moyenne ?',
            calculation: 'Le rang du premier succès suit une loi géométrique de paramètre p = 1/4.',
            answer: 'E(X) = 1/p = 4 essais.'
          },
          exercise: {
            question: 'Quelle est la probabilité que le premier succès arrive au troisième essai si p = 1/2 ?',
            answer: 'Il faut deux échecs puis un succès : (1/2)² × (1/2) = 1/8.'
          }
        }
      },
      {
        id: 'spe-equations-diff',
        title: 'Équations différentielles linéaires',
        field: 'Analyse',
        summary: 'Systèmes différentiels linéaires et exponentielle de matrice.',
        lesson: {
          sections: [
            'Un système différentiel linéaire s’écrit X′ = AX + B(t). Pour le système homogène à coefficients constants, la matrice exponentielle joue le rôle de l’exponentielle scalaire.',
            'La solution générale contient des constantes déterminées par les conditions initiales.'
          ],
          formula: {
            label: 'SYSTÈME HOMOGÈNE À COEFFICIENTS CONSTANTS',
            text: 'X′ = AX  ⇒  X(t) = eᵗᴬX(0)'
          },
          example: {
            statement: 'Résoudre y′ = 3y avec y(0) = 2.',
            calculation: 'L’équation homogène a pour solutions y(t) = Ce³ᵗ. La condition initiale impose C = 2.',
            answer: 'y(t) = 2e³ᵗ.'
          },
          exercise: {
            question: 'Quelle est la solution de y′ = −2y avec y(0) = 5 ?',
            answer: 'y(t) = 5e⁻²ᵗ.'
          }
        }
      },
      {
        id: 'spe-optimisation',
        title: 'Calcul différentiel et optimisation',
        field: 'Analyse',
        summary: 'Différentielle, gradient, règle de la chaîne et recherche d’extremums.',
        lesson: {
          sections: [
            'Le gradient regroupe les dérivées partielles et indique la direction de variation la plus forte. Un extremum intérieur d’une fonction différentiable se trouve parmi les points où le gradient s’annule.',
            'La matrice hessienne permet d’étudier la nature du point critique : minimum, maximum ou point selle.'
          ],
          formula: {
            label: 'CONDITION NÉCESSAIRE D’EXTREMUM INTÉRIEUR',
            text: '∇f(a) = 0'
          },
          example: {
            statement: 'Chercher le minimum de f(x,y) = x² + y².',
            calculation: 'Le gradient vaut (2x,2y) et s’annule en (0,0). Comme f(x,y) ≥ 0 partout, ce point est un minimum global.',
            answer: 'Le minimum vaut 0 en (0,0).'
          },
          exercise: {
            question: 'Trouver le point critique de f(x,y) = (x − 1)² + (y + 2)².',
            answer: 'Le gradient s’annule en (1,−2), où f atteint son minimum 0.'
          }
        }
      }
    ]
  },
  {
    id: 'pc',
    title: 'PC · deuxième année',
    note: 'Sept sections dans le programme de mathématiques de la filière PC.',
    source: 'https://www.education.gouv.fr/bo/21/Hebdo31/ESRS2111703A.htm',
    chapters: [
      {
        id: 'pc-algebre-lineaire',
        title: 'Algèbre linéaire',
        field: 'Algèbre',
        summary: 'Espaces vectoriels, réduction des endomorphismes, diagonalisation et trigonalisation.',
        lesson: {
          sections: [
            'Une valeur propre λ de f est un scalaire pour lequel il existe un vecteur non nul x tel que f(x) = λx. Les vecteurs associés forment le sous-espace propre.',
            'Une base de vecteurs propres permet de représenter l’endomorphisme par une matrice diagonale. La réduction simplifie alors les puissances et l’étude de l’évolution d’un système.'
          ],
          formula: {
            label: 'CONDITION DE VALEUR PROPRE',
            text: 'det(A − λI) = 0'
          },
          example: {
            statement: 'Diagonaliser la matrice diagonale A = diag(2,3).',
            calculation: 'Les vecteurs de la base canonique sont déjà des vecteurs propres, associés respectivement à 2 et 3.',
            answer: 'A est déjà diagonale ; ses valeurs propres sont 2 et 3.'
          },
          exercise: {
            question: 'Quelles sont les valeurs propres de diag(−1,4,4) ?',
            answer: 'Les valeurs propres sont −1 et 4 ; 4 est de multiplicité 2.'
          }
        }
      },
      {
        id: 'pc-espaces-euclidiens',
        title: 'Endomorphismes des espaces euclidiens',
        field: 'Algèbre',
        summary: 'Isométries, théorème spectral et endomorphismes autoadjoints.',
        lesson: {
          sections: [
            'Un endomorphisme orthogonal conserve le produit scalaire et les longueurs. Sa matrice dans une base orthonormée est une matrice orthogonale.',
            'Le théorème spectral affirme qu’un endomorphisme autoadjoint possède une base orthonormée de vecteurs propres. Cette base rend la matrice diagonale réelle.'
          ],
          formula: {
            label: 'MATRICE ORTHOGONALE',
            text: 'AᵀA = I  |  A⁻¹ = Aᵀ'
          },
          example: {
            statement: 'La matrice identité est-elle orthogonale ?',
            calculation: 'IᵀI = I×I = I.',
            answer: 'Oui ; elle conserve les produits scalaires et les normes.'
          },
          exercise: {
            question: 'Que vaut le déterminant d’une matrice orthogonale ?',
            answer: 'Son déterminant vaut 1 ou −1.'
          }
        }
      },
      {
        id: 'pc-evn',
        title: 'Espaces vectoriels normés',
        field: 'Analyse',
        summary: 'Normes, ouverts, fermés, limites, continuité et équivalence des normes.',
        lesson: {
          sections: [
            'Une norme mesure la taille d’un vecteur et induit une distance. Elle permet de définir les boules, les suites convergentes, les ouverts et les fermés.',
            'En dimension finie, toutes les normes sont équivalentes : elles définissent les mêmes notions de convergence et de continuité. La compacité transforme ensuite des propriétés locales en résultats globaux.'
          ],
          formula: {
            label: 'DISTANCE INDUITE PAR UNE NORME',
            text: 'd(x,y) = ||x − y||'
          },
          example: {
            statement: 'Dans ℝ² muni de la norme usuelle, décrire la boule de centre (0,0) et de rayon 1.',
            calculation: 'La condition est √(x² + y²) < 1, soit x² + y² < 1.',
            answer: 'C’est le disque ouvert unité.'
          },
          exercise: {
            question: 'La suite (1/n) converge-t-elle vers 0 dans ℝ ?',
            answer: 'Oui : sa distance à 0 vaut 1/n, qui tend vers 0.'
          }
        }
      },
      {
        id: 'pc-series-fonctions',
        title: 'Suites et séries de fonctions',
        field: 'Analyse',
        summary: 'Convergences de suites et séries, régularité et séries entières.',
        lesson: {
          sections: [
            'La convergence simple signifie que, pour chaque x fixé, la série numérique converge. La convergence uniforme contrôle l’erreur simultanément pour tous les x de l’ensemble.',
            'Une série entière Σaₙxⁿ converge à l’intérieur de son rayon R ; dans cet intervalle, elle définit une fonction que l’on peut souvent dériver terme à terme.'
          ],
          formula: {
            label: 'SÉRIE GÉOMÉTRIQUE EN x',
            text: 'Σₙ₌₀∞ xⁿ = 1/(1 − x) si |x| < 1'
          },
          example: {
            statement: 'Pour quelles valeurs de x la série Σxⁿ converge-t-elle ?',
            calculation: 'C’est une série géométrique de raison x ; elle converge si et seulement si |x| < 1.',
            answer: 'Son rayon de convergence vaut 1.'
          },
          exercise: {
            question: 'Quelle fonction représente Σₙ₌₀∞ (x/2)ⁿ pour |x| < 2 ?',
            answer: 'La somme vaut 1/(1 − x/2) = 2/(2 − x).'
          }
        }
      },
      {
        id: 'pc-integrales',
        title: 'Intégration sur un intervalle quelconque',
        field: 'Analyse',
        summary: 'Intégrales généralisées, convergence dominée et intégration à paramètre.',
        lesson: {
          sections: [
            'Une intégrale sur un intervalle non borné est la limite d’intégrales sur des segments lorsque la borne tend vers l’infini. Elle converge si cette limite est finie.',
            'Les comparaisons avec des fonctions positives de référence aident à décider si une intégrale impropre converge.'
          ],
          formula: {
            label: 'INTÉGRALE IMPROPRE',
            text: '∫ₐ∞ f(x)dx = limᵦ→∞ ∫ₐᵇ f(x)dx'
          },
          example: {
            statement: 'Étudier ∫₁∞ 1/x² dx.',
            calculation: 'Une primitive de 1/x² est −1/x. L’intégrale jusqu’à b vaut 1 − 1/b.',
            answer: 'La limite vaut 1 ; l’intégrale converge.'
          },
          exercise: {
            question: 'L’intégrale ∫₁∞ 1/x dx converge-t-elle ?',
            answer: 'Non : l’intégrale jusqu’à b vaut ln(b), qui tend vers +∞.'
          }
        }
      },
      {
        id: 'pc-variables',
        title: 'Variables aléatoires discrètes',
        field: 'Probabilités',
        summary: 'Lois discrètes, espérance, variance et loi faible des grands nombres.',
        lesson: {
          sections: [
            'Une variable aléatoire discrète peut prendre un ensemble fini ou dénombrable de valeurs. Sa loi associe une probabilité à chaque valeur possible.',
            'L’espérance est définie lorsque la somme des valeurs absolues pondérées converge. Les lois géométrique et de Poisson modélisent des situations de comptage distinctes.'
          ],
          formula: {
            label: 'LOI GÉOMÉTRIQUE',
            text: 'P(X = k) = p(1 − p)ᵏ⁻¹ pour k ≥ 1  |  E(X) = 1/p'
          },
          example: {
            statement: 'On répète une épreuve de succès p = 1/4 jusqu’au premier succès. Quelle est l’attente moyenne ?',
            calculation: 'Le rang du premier succès suit une loi géométrique de paramètre p = 1/4.',
            answer: 'E(X) = 1/p = 4 essais.'
          },
          exercise: {
            question: 'Quelle est la probabilité que le premier succès arrive au troisième essai si p = 1/2 ?',
            answer: 'Il faut deux échecs puis un succès : (1/2)² × (1/2) = 1/8.'
          }
        }
      },
      {
        id: 'pc-calcul-differentiel',
        title: 'Calcul différentiel',
        field: 'Analyse',
        summary: 'Dérivées partielles, gradient, matrice hessienne et optimisation.',
        lesson: {
          sections: [
            'Le gradient regroupe les dérivées partielles et indique la direction de variation la plus forte. Un extremum intérieur d’une fonction différentiable se trouve parmi les points où le gradient s’annule.',
            'La matrice hessienne permet d’étudier la nature du point critique : minimum, maximum ou point selle.'
          ],
          formula: {
            label: 'CONDITION NÉCESSAIRE D’EXTREMUM INTÉRIEUR',
            text: '∇f(a) = 0'
          },
          example: {
            statement: 'Chercher le minimum de f(x,y) = x² + y².',
            calculation: 'Le gradient vaut (2x,2y) et s’annule en (0,0). Comme f(x,y) ≥ 0 partout, ce point est un minimum global.',
            answer: 'Le minimum vaut 0 en (0,0).'
          },
          exercise: {
            question: 'Trouver le point critique de f(x,y) = (x − 1)² + (y + 2)².',
            answer: 'Le gradient s’annule en (1,−2), où f atteint son minimum 0.'
          }
        }
      }
    ]
  },
  {
    id: 'psi',
    title: 'PSI · deuxième année',
    note: 'La filière PSI suit un programme distinct de PC ; ces intitulés sont organisés en grands thèmes de mathématiques.',
    chapters: [
      {
        id: 'psi-algebre-lineaire',
        title: 'Algèbre linéaire et réduction',
        field: 'Algèbre',
        summary: 'Applications linéaires, matrices, valeurs propres et réduction.',
        lesson: {
          sections: [
            'Une valeur propre λ de f est un scalaire pour lequel il existe un vecteur non nul x tel que f(x) = λx. Les vecteurs associés forment le sous-espace propre.',
            'Une base de vecteurs propres permet de représenter l’endomorphisme par une matrice diagonale. La réduction simplifie alors les puissances et l’étude de l’évolution d’un système.'
          ],
          formula: {
            label: 'CONDITION DE VALEUR PROPRE',
            text: 'det(A − λI) = 0'
          },
          example: {
            statement: 'Diagonaliser la matrice diagonale A = diag(2,3).',
            calculation: 'Les vecteurs de la base canonique sont déjà des vecteurs propres, associés respectivement à 2 et 3.',
            answer: 'A est déjà diagonale ; ses valeurs propres sont 2 et 3.'
          },
          exercise: {
            question: 'Quelles sont les valeurs propres de diag(−1,4,4) ?',
            answer: 'Les valeurs propres sont −1 et 4 ; 4 est de multiplicité 2.'
          }
        }
      },
      {
        id: 'psi-espaces-euclidiens',
        title: 'Espaces euclidiens',
        field: 'Algèbre',
        summary: 'Produit scalaire, orthogonalité, isométries et théorème spectral.',
        lesson: {
          sections: [
            'Un endomorphisme orthogonal conserve le produit scalaire et les longueurs. Sa matrice dans une base orthonormée est une matrice orthogonale.',
            'Le théorème spectral affirme qu’un endomorphisme autoadjoint possède une base orthonormée de vecteurs propres. Cette base rend la matrice diagonale réelle.'
          ],
          formula: {
            label: 'MATRICE ORTHOGONALE',
            text: 'AᵀA = I  |  A⁻¹ = Aᵀ'
          },
          example: {
            statement: 'La matrice identité est-elle orthogonale ?',
            calculation: 'IᵀI = I×I = I.',
            answer: 'Oui ; elle conserve les produits scalaires et les normes.'
          },
          exercise: {
            question: 'Que vaut le déterminant d’une matrice orthogonale ?',
            answer: 'Son déterminant vaut 1 ou −1.'
          }
        }
      },
      {
        id: 'psi-topologie',
        title: 'Espaces vectoriels normés et topologie',
        field: 'Analyse',
        summary: 'Normes, convergence, continuité et compacité.',
        lesson: {
          sections: [
            'Une norme mesure la taille d’un vecteur et induit une distance. Elle permet de définir les boules, les suites convergentes, les ouverts et les fermés.',
            'En dimension finie, toutes les normes sont équivalentes : elles définissent les mêmes notions de convergence et de continuité. La compacité transforme ensuite des propriétés locales en résultats globaux.'
          ],
          formula: {
            label: 'DISTANCE INDUITE PAR UNE NORME',
            text: 'd(x,y) = ||x − y||'
          },
          example: {
            statement: 'Dans ℝ² muni de la norme usuelle, décrire la boule de centre (0,0) et de rayon 1.',
            calculation: 'La condition est √(x² + y²) < 1, soit x² + y² < 1.',
            answer: 'C’est le disque ouvert unité.'
          },
          exercise: {
            question: 'La suite (1/n) converge-t-elle vers 0 dans ℝ ?',
            answer: 'Oui : sa distance à 0 vaut 1/n, qui tend vers 0.'
          }
        }
      },
      {
        id: 'psi-series',
        title: 'Séries et suites de fonctions',
        field: 'Analyse',
        summary: 'Convergence de suites et séries, séries entières et régularité.',
        lesson: {
          sections: [
            'La convergence simple signifie que, pour chaque x fixé, la série numérique converge. La convergence uniforme contrôle l’erreur simultanément pour tous les x de l’ensemble.',
            'Une série entière Σaₙxⁿ converge à l’intérieur de son rayon R ; dans cet intervalle, elle définit une fonction que l’on peut souvent dériver terme à terme.'
          ],
          formula: {
            label: 'SÉRIE GÉOMÉTRIQUE EN x',
            text: 'Σₙ₌₀∞ xⁿ = 1/(1 − x) si |x| < 1'
          },
          example: {
            statement: 'Pour quelles valeurs de x la série Σxⁿ converge-t-elle ?',
            calculation: 'C’est une série géométrique de raison x ; elle converge si et seulement si |x| < 1.',
            answer: 'Son rayon de convergence vaut 1.'
          },
          exercise: {
            question: 'Quelle fonction représente Σₙ₌₀∞ (x/2)ⁿ pour |x| < 2 ?',
            answer: 'La somme vaut 1/(1 − x/2) = 2/(2 − x).'
          }
        }
      },
      {
        id: 'psi-integration',
        title: 'Intégration et intégrales généralisées',
        field: 'Analyse',
        summary: 'Intégrales sur un intervalle quelconque et convergence.',
        lesson: {
          sections: [
            'Une intégrale sur un intervalle non borné est la limite d’intégrales sur des segments lorsque la borne tend vers l’infini. Elle converge si cette limite est finie.',
            'Les comparaisons avec des fonctions positives de référence aident à décider si une intégrale impropre converge.'
          ],
          formula: {
            label: 'INTÉGRALE IMPROPRE',
            text: '∫ₐ∞ f(x)dx = limᵦ→∞ ∫ₐᵇ f(x)dx'
          },
          example: {
            statement: 'Étudier ∫₁∞ 1/x² dx.',
            calculation: 'Une primitive de 1/x² est −1/x. L’intégrale jusqu’à b vaut 1 − 1/b.',
            answer: 'La limite vaut 1 ; l’intégrale converge.'
          },
          exercise: {
            question: 'L’intégrale ∫₁∞ 1/x dx converge-t-elle ?',
            answer: 'Non : l’intégrale jusqu’à b vaut ln(b), qui tend vers +∞.'
          }
        }
      },
      {
        id: 'psi-equations-diff',
        title: 'Équations différentielles',
        field: 'Analyse',
        summary: 'Équations linéaires et systèmes différentiels.',
        lesson: {
          sections: [
            'Un système différentiel linéaire s’écrit X′ = AX + B(t). Pour le système homogène à coefficients constants, la matrice exponentielle joue le rôle de l’exponentielle scalaire.',
            'La solution générale contient des constantes déterminées par les conditions initiales.'
          ],
          formula: {
            label: 'SYSTÈME HOMOGÈNE À COEFFICIENTS CONSTANTS',
            text: 'X′ = AX  ⇒  X(t) = eᵗᴬX(0)'
          },
          example: {
            statement: 'Résoudre y′ = 3y avec y(0) = 2.',
            calculation: 'L’équation homogène a pour solutions y(t) = Ce³ᵗ. La condition initiale impose C = 2.',
            answer: 'y(t) = 2e³ᵗ.'
          },
          exercise: {
            question: 'Quelle est la solution de y′ = −2y avec y(0) = 5 ?',
            answer: 'y(t) = 5e⁻²ᵗ.'
          }
        }
      },
      {
        id: 'psi-probabilites',
        title: 'Probabilités et variables aléatoires',
        field: 'Probabilités',
        summary: 'Lois discrètes, espérance et variance.',
        lesson: {
          sections: [
            'Une variable aléatoire discrète peut prendre un ensemble fini ou dénombrable de valeurs. Sa loi associe une probabilité à chaque valeur possible.',
            'L’espérance est définie lorsque la somme des valeurs absolues pondérées converge. Les lois géométrique et de Poisson modélisent des situations de comptage distinctes.'
          ],
          formula: {
            label: 'LOI GÉOMÉTRIQUE',
            text: 'P(X = k) = p(1 − p)ᵏ⁻¹ pour k ≥ 1  |  E(X) = 1/p'
          },
          example: {
            statement: 'On répète une épreuve de succès p = 1/4 jusqu’au premier succès. Quelle est l’attente moyenne ?',
            calculation: 'Le rang du premier succès suit une loi géométrique de paramètre p = 1/4.',
            answer: 'E(X) = 1/p = 4 essais.'
          },
          exercise: {
            question: 'Quelle est la probabilité que le premier succès arrive au troisième essai si p = 1/2 ?',
            answer: 'Il faut deux échecs puis un succès : (1/2)² × (1/2) = 1/8.'
          }
        }
      },
      {
        id: 'psi-calcul-differentiel',
        title: 'Calcul différentiel et optimisation',
        field: 'Analyse',
        summary: 'Gradient, dérivées partielles et extremums.',
        lesson: {
          sections: [
            'Le gradient regroupe les dérivées partielles et indique la direction de variation la plus forte. Un extremum intérieur d’une fonction différentiable se trouve parmi les points où le gradient s’annule.',
            'La matrice hessienne permet d’étudier la nature du point critique : minimum, maximum ou point selle.'
          ],
          formula: {
            label: 'CONDITION NÉCESSAIRE D’EXTREMUM INTÉRIEUR',
            text: '∇f(a) = 0'
          },
          example: {
            statement: 'Chercher le minimum de f(x,y) = x² + y².',
            calculation: 'Le gradient vaut (2x,2y) et s’annule en (0,0). Comme f(x,y) ≥ 0 partout, ce point est un minimum global.',
            answer: 'Le minimum vaut 0 en (0,0).'
          },
          exercise: {
            question: 'Trouver le point critique de f(x,y) = (x − 1)² + (y + 2)².',
            answer: 'Le gradient s’annule en (1,−2), où f atteint son minimum 0.'
          }
        }
      }
    ]
  },
  {
    id: 'analyse-limites-derivees',
    title: 'Analyse · limites et dérivées',
    note: 'Deux cours complets d’analyse : comprendre les limites de fonctions (en un point, à l’infini, formes indéterminées, asymptotes), puis les dérivées (taux de variation, tangente, formules, variations).',
    chapters: [
      {
        id: 'limites-notion',
        title: 'Comprendre une limite',
        field: 'Analyse · limites',
        summary: 'Étudier la limite de f(x) quand x tend vers un nombre a, c’est observer les valeurs de f(x) lorsque x se rapproche de a.',
        lesson: {
          sections: [
            'Étudier la limite de f(x) quand x tend vers un nombre a, c’est observer les valeurs de f(x) lorsque x se rapproche de a. On ne demande pas forcément ce que vaut f(a) : la fonction peut même ne pas être définie en a.',
            'Cette écriture signifie que les valeurs de f(x) se rapprochent autant que l’on veut de L quand x se rapproche de a. Par exemple, si f(x) = x + 2, alors quand x tend vers 3, f(x) tend vers 5.',
            'On peut aussi étudier une limite à gauche, notée x → a⁻, ou à droite, notée x → a⁺. Les deux comportements peuvent être différents. Pour f(x) = 1 / (x − 2), quand x approche 2 par la gauche, le dénominateur est négatif et proche de zéro : la fonction tend vers −∞. Par la droite, elle tend vers +∞.',
            'Limite et valeur de la fonction : Une limite décrit un comportement autour d’un point, pas nécessairement la valeur de la fonction en ce point. Par exemple, (x² − 1) / (x − 1) n’est pas défini en 1, mais sa limite quand x → 1 existe.'
          ],
          formula: {
            label: 'LIMITE FINIE EN a',
            text: 'lim(x → a) f(x) = L'
          }
        }
      },
      {
        id: 'limites-infini',
        title: 'Les limites à l’infini',
        field: 'Analyse · limites',
        summary: 'Quand x devient très grand en valeur absolue, les termes d’une expression n’ont pas tous la même importance.',
        lesson: {
          sections: [
            'Quand x devient très grand en valeur absolue, les termes d’une expression n’ont pas tous la même importance. Pour un polynôme, le terme de plus haut degré finit par dominer les autres.',
            'Ainsi, pour f(x) = 2x³ − 5x + 1, le terme dominant est 2x³. Quand x → +∞, ce terme tend vers +∞, donc f(x) tend vers +∞. Quand x → −∞, 2x³ tend vers −∞, donc f(x) aussi.',
            'Quelques limites de référence — x → +∞Si n > 0, alors xⁿ → +∞.',
            'x → −∞Pour une puissance paire, xⁿ → +∞ ; pour une puissance impaire, xⁿ → −∞.',
            'x → ±∞Pour n > 0, 1 / xⁿ → 0. La fraction se rapproche de zéro sans nécessairement l’atteindre.',
            'Le cas d’un quotient de polynômes — Pour une fraction rationnelle, compare les degrés du numérateur et du dénominateur. À l’infini, les termes de plus haut degré dominent. Si les degrés sont égaux, la limite est le quotient des coefficients dominants. Si le degré du numérateur est plus petit, la limite vaut zéro.',
            '(3x² + x) / (2x² − 1)→ 3 / 2 quand x → ±∞',
            'Si le degré du numérateur est plus grand, la fraction peut tendre vers l’infini ; il faut alors étudier le signe et l’écart des degrés.'
          ],
          formula: {
            label: 'TERMES DOMINANTS',
            text: 'Quand |x| grandit, x³ domine x², qui domine x, qui domine 1.'
          }
        }
      },
      {
        id: 'limites-calculs',
        title: 'Les règles de calcul',
        field: 'Analyse · limites',
        summary: 'Quand les limites des fonctions u et v sont connues, on peut souvent en déduire la limite de leur somme, produit ou quotient.',
        lesson: {
          sections: [
            'Quand les limites des fonctions u et v sont connues, on peut souvent en déduire la limite de leur somme, produit ou quotient. Les règles suivantes s’appliquent lorsque les opérations ont un sens ; les cas indéterminés demandent une étude supplémentaire.',
            'SOMMEUne limite finie s’ajoute terme à terme. Une quantité qui tend vers +∞, additionnée à un nombre fixe, tend encore vers +∞.',
            'PRODUITOn multiplie les limites finies. Le produit d’une quantité qui tend vers +∞ par une constante positive tend vers +∞ ; si la constante est négative, il tend vers −∞.',
            'QUOTIENTSi le dénominateur tend vers une limite non nulle M, le quotient tend vers L / M. Si le dénominateur tend vers zéro, il faut étudier son signe.',
            'Exemple : quand x → 2, x² + 3x tend vers 2² + 3 × 2 = 10. Pour les polynômes, on peut remplacer directement x par la valeur vers laquelle il tend.',
            'Autre exemple : quand x → +∞, (5x + 1) / (x − 2) tend vers 5, car les deux polynômes sont de même degré et le quotient des coefficients dominants vaut 5 / 1.'
          ],
          formula: {
            label: 'LIMITE FINIE ET SOMME',
            text: 'Si u → L et v → M, alors u + v → L + M.'
          }
        }
      },
      {
        id: 'limites-indeterminations',
        title: 'Les formes indéterminées',
        field: 'Analyse · limites',
        summary: 'Une forme indéterminée signifie que les règles usuelles ne permettent pas, à elles seules, de conclure.',
        lesson: {
          sections: [
            'Une forme indéterminée signifie que les règles usuelles ne permettent pas, à elles seules, de conclure. Ce n’est pas le résultat de la limite : c’est un signal qu’il faut transformer ou simplifier l’expression.',
            'FORME INDETERMINÉE : 0 / 0',
            'FORME INDETERMINÉE : ∞ / ∞',
            'FORME INDETERMINÉE : 0 × ∞',
            'Exemple : lever une forme 0 / 0 — Quand x → 1, le numérateur x² − 1 tend vers zéro et le dénominateur x − 1 aussi. On obtient la forme 0 / 0 : impossible de conclure tout de suite. On factorise le numérateur :',
            'FACTORISER, PUIS SIMPLIFIER POUR x ≠ 1 : (x² − 1) / (x − 1) = (x − 1)(x + 1) / (x − 1) = x + 1',
            'Pour x ≠ 1, la fraction vaut donc x + 1, qui tend vers 2 lorsque x → 1. La limite cherchée est 2, même si la fraction de départ n’est pas définie en 1.',
            'Les bons réflexes — Pour une différence de polynômes, factorise par le terme dominant ou mets les expressions au même dénominateur.',
            'Pour une fraction en 0 / 0, factorise et simplifie, ou utilise une identité remarquable.',
            'Pour une fraction en ∞ / ∞, divise le numérateur et le dénominateur par la plus grande puissance de x.',
            'Ne simplifie jamais en un point où le dénominateur est nul sans préciser que l’égalité vaut pour les valeurs autorisées autour de ce point.'
          ],
          formula: {
            label: 'FORME INDETERMINÉE',
            text: '∞ − ∞'
          }
        }
      },
      {
        id: 'limites-asymptotes',
        title: 'Les asymptotes',
        field: 'Analyse · limites',
        summary: 'Une asymptote est une droite dont la courbe se rapproche indéfiniment.',
        lesson: {
          sections: [
            'Une asymptote est une droite dont la courbe se rapproche indéfiniment. Les limites permettent de les repérer et d’écrire leur équation.',
            'Asymptote verticale — Si f(x) tend vers +∞ ou −∞ quand x → a (à gauche, à droite ou des deux côtés), la droite d’équation x = a est une asymptote verticale. Par exemple, pour f(x) = 1 / (x − 2), la droite x = 2 est une asymptote verticale.',
            'Figure — Près de 2, la courbe s’approche de la droite pointillée sans jamais la couper. À gauche elle descend vers −∞ ; à droite elle monte vers +∞.',
            'Asymptote horizontale — Si f(x) → L quand x → +∞ (ou quand x → −∞), la droite y = L est une asymptote horizontale dans cette direction. Comme (3x² + x) / (2x² − 1) → 3 / 2, sa courbe admet la droite y = 3 / 2 comme asymptote horizontale aux deux infinis.',
            'Attention : Une fonction peut avoir des limites différentes en +∞ et en −∞. Il faut donc étudier séparément les deux directions avant de conclure.'
          ]
        }
      },
      {
        id: 'limites-exercices',
        title: 'À toi de jouer',
        field: 'Analyse · limites',
        summary: 'Commence par identifier la situation : substitution directe, comportement à l’infini, ou forme indéterminée ?',
        lesson: {
          sections: [
            'Commence par identifier la situation : substitution directe, comportement à l’infini, ou forme indéterminée ? Ouvre ensuite la correction pour comparer ta démarche.',
            'Exercice A — Calculer lim(x → 2) (x² + 3x − 1). Correction : Un polynôme est défini et continu en 2 : on remplace x par 2. 2² + 3 × 2 − 1 = 4 + 6 − 1 = 9. La limite vaut 9.',
            'Exercice B — Calculer lim(x → 1) (x² − 1) / (x − 1). Correction : La substitution donne 0 / 0, une forme indéterminée. Pour x ≠ 1, on factorise : (x² − 1) / (x − 1) = x + 1. La limite de x + 1 en 1 vaut 2. La limite vaut 2.',
            'Exercice C — Calculer lim(x → +∞) (4x² − x) / (2x² + 5). Correction : Les degrés du numérateur et du dénominateur sont égaux. Le quotient tend vers le quotient des coefficients dominants : 4 / 2 = 2. La limite vaut 2.',
            'Exercice D — Quelle est l’asymptote verticale de f(x) = 3 / (x + 4) ? Correction : Le dénominateur s’annule en x = −4. À proximité, la fonction devient infiniment grande en valeur absolue. La droite x = −4 est l’asymptote verticale.'
          ],
          exercise: {
            question: 'Calculer lim(x → 2) (x² + 3x − 1).',
            answer: 'Un polynôme est défini et continu en 2 : on remplace x par 2. 2² + 3 × 2 − 1 = 4 + 6 − 1 = 9. La limite vaut 9.'
          }
        }
      },
      {
        id: 'derivees-sens',
        title: 'Du taux de variation à la dérivée',
        field: 'Analyse · dérivées',
        summary: 'Entre deux points d’abscisses a et a + h, le taux de variation de f est la variation des ordonnées divisée par la variation des abscisses.',
        lesson: {
          sections: [
            'Entre deux points d’abscisses a et a + h, le taux de variation de f est la variation des ordonnées divisée par la variation des abscisses. Il correspond à la pente de la droite sécante à la courbe.',
            'Pour obtenir la pente au point d’abscisse a, on rapproche le deuxième point du premier : h tend vers zéro. Si le quotient se rapproche d’un nombre réel, ce nombre est la dérivée de f en a, notée f′(a).',
            'NOMBRE DÉRIVÉ EN a : f′(a) = lim(h → 0) [f(a + h) − f(a)] / h',
            'Exemple avec la fonction carré — Pour f(x) = x², calculons le taux de variation entre a et a + h :',
            'ON DÉVELOPPE ET ON SIMPLIFIE : [(a + h)² − a²] / h = (2ah + h²) / h = 2a + h',
            'Quand h → 0, l’expression 2a + h tend vers 2a. La fonction carré est donc dérivable et f′(a) = 2a. En un point d’abscisse 3, sa pente vaut 6.',
            'Vocabulaire : f′(a) est le nombre dérivé au point a. f′ désigne la fonction dérivée, qui associe à chaque x le nombre dérivé f′(x).'
          ],
          formula: {
            label: 'TAUX DE VARIATION ENTRE a ET a + h',
            text: '[f(a + h) − f(a)] / h avec h ≠ 0'
          }
        }
      },
      {
        id: 'derivees-tangente',
        title: 'L’équation de la tangente',
        field: 'Analyse · dérivées',
        summary: 'Au point de la courbe d’abscisse a, la tangente est la droite qui approche le mieux la courbe autour de ce point.',
        lesson: {
          sections: [
            'Au point de la courbe d’abscisse a, la tangente est la droite qui approche le mieux la courbe autour de ce point. Son coefficient directeur est le nombre dérivé f′(a), et elle passe par le point de coordonnées (a ; f(a)).',
            'Exemple : tangente à une parabole — Soit f(x) = x² et a = 3. On a f(3) = 9 et, puisque f′(x) = 2x, f′(3) = 6. La tangente passe par (3 ; 9) et a pour pente 6 :',
            'y = 6(x − 3) + 9Équation : y = 6x − 9',
            'Figure — Au point de contact (3 ; 9), la courbe et sa tangente ont la même pente : f′(3) = 6.',
            'Vérification : pour x = 3, l’équation de la tangente donne y = 9, comme la courbe. La droite et la courbe ont aussi la même pente au point de contact.',
            'Signe de la pente : Si f′(a) > 0, la tangente monte de gauche à droite. Si f′(a) < 0, elle descend. Si f′(a) = 0, elle est horizontale.'
          ],
          formula: {
            label: 'TANGENTE À LA COURBE AU POINT D’ABSCISSE a',
            text: 'y = f′(a)(x − a) + f(a)'
          }
        }
      },
      {
        id: 'derivees-formules',
        title: 'Les formules de dérivation',
        field: 'Analyse · dérivées',
        summary: 'Les fonctions usuelles ont des dérivées de référence.',
        lesson: {
          sections: [
            'Les fonctions usuelles ont des dérivées de référence. Les règles de somme, de produit et de quotient permettent ensuite de dériver des expressions plus complexes. Dans les formules, u et v sont des fonctions dérivables.',
            'Fonctions usuelles et leurs dérivées',
            'Fonction f(x) | Dérivée f′(x) | Condition',
            'k, constante | 0 | k réel',
            'x | 1 | ',
            'xⁿ | n xⁿ ⁻ ¹ | n entier positif',
            '1 / x | −1 / x² | x ≠ 0',
            '√x | 1 / (2√x) | x > 0',
            'SOMME(u + v)′ = u′ + v′. On dérive chaque terme séparément. Plus généralement, (ku)′ = ku′ pour une constante k.',
            'PRODUIT(uv)′ = u′v + uv′. On dérive le premier facteur en gardant le second, puis on ajoute le premier multiplié par la dérivée du second.',
            'QUOTIENT(u / v)′ = (u′v − uv′) / v², lorsque v ≠ 0. Au numérateur, retiens : « dérivée du haut fois le bas, moins le haut fois dérivée du bas ».',
            'Une erreur fréquente : La dérivée d’un produit n’est pas u′v′. Il faut appliquer la formule u′v + uv′.'
          ]
        }
      },
      {
        id: 'derivees-calculer',
        title: 'Calculer une dérivée',
        field: 'Analyse · dérivées',
        summary: 'Commence par repérer la structure de l’expression : somme, produit ou quotient.',
        lesson: {
          sections: [
            'Commence par repérer la structure de l’expression : somme, produit ou quotient. Applique la règle correspondante, puis simplifie. Pour un polynôme, dérive chaque terme ; un terme constant disparaît et la puissance descend devant le x.',
            'Exemple : un polynôme — Soit f(x) = 3x⁴ − 2x² + 5x − 7. On dérive terme à terme :',
            'Le terme constant −7 a pour dérivée zéro. Pour 3x⁴, on multiplie 3 par 4 et on diminue l’exposant d’une unité : 12x³.',
            'Exemple : un produit — Pour g(x) = (x² + 1)(2x − 3), posons u = x² + 1 et v = 2x − 3. Alors u′ = 2x et v′ = 2. La règle du produit donne :',
            'APPLIQUER (uv)′ = u′v + uv′ : g′(x) = 2x(2x − 3) + 2(x² + 1) = 6x² − 6x + 2',
            'On pouvait aussi développer d’abord g, puis dériver le polynôme obtenu. Les deux méthodes donnent le même résultat.'
          ],
          formula: {
            label: 'PUISSANCE, SOMME ET CONSTANTE',
            text: 'f′(x) = 12x³ − 4x + 5'
          }
        }
      },
      {
        id: 'derivees-variations',
        title: 'Du signe de f′ aux variations',
        field: 'Analyse · dérivées',
        summary: 'Sur un intervalle, le signe de la dérivée donne le sens de variation de la fonction.',
        lesson: {
          sections: [
            'Sur un intervalle, le signe de la dérivée donne le sens de variation de la fonction. Cette propriété transforme le calcul de f′(x) en outil pour décrire le comportement de f.',
            'f′ > 0La fonction f est strictement croissante : quand x augmente, f(x) augmente.',
            'f′ < 0La fonction f est strictement décroissante : quand x augmente, f(x) diminue.',
            'f′ = 0Si la dérivée est nulle sur tout un intervalle, la fonction y est constante. Si elle s’annule en un seul point, il faut regarder son signe avant et après pour déterminer s’il y a un extremum.',
            'Exemple : trouver un minimum — Soit f(x) = x² − 4x + 1. Sa dérivée est f′(x) = 2x − 4 = 2(x − 2). Elle est négative quand x < 2, nulle en 2, puis positive quand x > 2. La fonction décroît donc jusqu’à 2, puis croît : elle atteint un minimum en 2.',
            'f(2) = 4 − 8 + 1 = −3Minimum : −3 atteint pour x = 2',
            'Le signe avant et après compte : Une dérivée nulle ne suffit pas à prouver qu’il y a un maximum ou un minimum. Il faut vérifier que son signe change : de − à + pour un minimum, de + à − pour un maximum.'
          ]
        }
      },
      {
        id: 'derivees-exercices',
        title: 'À toi de jouer',
        field: 'Analyse · dérivées',
        summary: 'Pour chaque exercice, annonce d’abord la règle utilisée.',
        lesson: {
          sections: [
            'Pour chaque exercice, annonce d’abord la règle utilisée. Pour les variations, étudie le signe de la dérivée avant de conclure.',
            'Exercice A — Dériver f(x) = 5x³ − 2x + 4. Correction : On dérive terme à terme : (5x³)′ = 15x², (−2x)′ = −2 et 4′ = 0. Donc f′(x) = 15x² − 2.',
            'Exercice B — Déterminer l’équation de la tangente à f(x) = x² + 1 au point d’abscisse 2. Correction : On a f′(x) = 2x, donc f′(2) = 4, et f(2) = 5. La tangente vérifie y = 4(x − 2) + 5. Son équation est y = 4x − 3.',
            'Exercice C — Étudier les variations de g(x) = x² − 6x + 8. Correction : g′(x) = 2x − 6 = 2(x − 3). La dérivée est négative si x < 3, nulle en 3 et positive si x > 3. g décroît puis croît ; son minimum vaut g(3) = 9 − 18 + 8 = −1. Minimum : −1 atteint en x = 3.',
            'Exercice D — Dériver h(x) = (x + 1)(x² − 2). Correction : Avec la règle du produit, u = x + 1 et v = x² − 2, donc u′ = 1 et v′ = 2x. Alors h′ = x² − 2 + 2x(x + 1) = 3x² + 2x − 2. h′(x) = 3x² + 2x − 2.'
          ],
          exercise: {
            question: 'Dériver f(x) = 5x³ − 2x + 4.',
            answer: 'On dérive terme à terme : (5x³)′ = 15x², (−2x)′ = −2 et 4′ = 0. Donc f′(x) = 15x² − 2.'
          }
        }
      }
    ]
  },
  {
    id: 'grands-mathematiciens',
    title: 'Les grands mathématiciens',
    note: 'Vingt mathématiciens classés par date de naissance, d’Euclide à Grothendieck, avec leurs contributions et leurs dates vérifiées.',
    chapters: [
      {
        id: 'math-methode-selection',
        title: 'Comment peut-on classer des mathématiciens ?',
        field: 'Les grands mathématiciens',
        summary: 'Il n’existe pas de liste canonique des « plus grands mathématiciens ».',
        lesson: {
          sections: [
            'Il n’existe pas de liste canonique des « plus grands mathématiciens ». Aucune académie, aucun manuel de référence n’en publie une : un tel classement engage un jugement de valeur, non un fait, et il dépend de ce qu’on entend par « grand ». Présenter un classement comme allant de soi serait donc une affirmation non sourcée.',
            'Ce cours assume l’opération : il déclare les critères, et il les applique de façon vérifiable.',
            'Une contribution durable et formulable.Le candidat doit avoir produit un résultat que les mathématiques actuelles utilisent encore, exprimable en définition, en théorème ou en formule. Ce critère écarte ceux dont l’apport fut ensuite absorbé par un cadre plus général.',
            'Une innovation conceptuelle, pas seulement technique.Il ne suffit pas de mieux calculer : le personnage retenu doit avoir changé la façon de poser le problème — une notion, une structure ou un formalisme nouveau.',
            'Un rôle de chef de file.Le personnage a dirigé une école ou un groupe qui a formé d’autres chercheurs. Ce critère valorise la constitution d’un domaine, pas seulement un résultat isolé.',
            'Une présence dans le lectorat francophone.La liste privilégie les travaux décrits dans les manuels du site : c’est une contrainte éditoriale assumée, qui explique par exemple la présence de Fermat, dont l’œuvre est enseignée en terminale.',
            'Ce que ce critère exclut, et pourquoi c’est un choix : La liste ne comporte ni Archimède, ni Apollonius, ni Diophante, ni Ramanujan, ni Bourbaki. Ce sont des travaux fondamentaux — mais dont les résultats ont été progressivement intégrés dans des cadres plus généraux, ou dont l promovida reste inachevée. Écarter Ramanujan alors qu’on retient Gauss est discutable, et c’est discutable explicitement : c’est l’objet de la présente section.',
            'Les règles effectivement appliquées — Ordre chronologique de naissance : la liste est triée par date de naissance, ce qui n’a rien à voir avec une évaluation de valeur et ne doit pas être lu comme telle.',
            'Pas de classement par mérite : l’ordre des sections est un ordre de survenance, pas un podium. Aucune section ne prétend être plus importante qu’une autre.',
            'Dates vérifiées : chaque date de naissance et de décès provient de la source citée en section 24, et non de mémoire.',
            'Un fait par nom : chaque personnage est rattaché à une contribution précise et attribuée, jamais à une appréciation globale.'
          ]
        }
      },
      {
        id: 'math-euclide',
        title: 'Euclide d’Alexandrie (vers 325 av. J.-C. – vers 265 av. J.-C.)',
        field: 'Euclide — les Éléments',
        summary: 'Né vers 325 av. J.-C. à Alexandrie en Égypte et mort vers 265 av.',
        lesson: {
          sections: [
            'Né vers 325 av. J.-C. à Alexandrie en Égypte et mort vers 265 av. J.-C., Euclide est le mathématicien le plus prominent de l’Antiquité (MacTutor, Euclid of Alexandria). MacTutor précise que ses dates sont approximatives : la source indique « environ 325 av. J.-C. (probablement) » et « environ 265 av. J.-C. », et signale qu’il existe plusieurs personnages appelés Euclide dans les sources antiques.',
            'Son traité The Elements a influencé le développement des mathématiques occidentales pendant plus de deux mille ans (MacTutor). L’ouvrage ne se limite pas à la géométrie : il comprend l’arithmétique, la théorie des proportions, la théorie des nombres et les principes de la géométrie de solide. Le texte y distingue définition, postulat et axiome — trois notions que la logique moderne retrouvera.',
            'LES CINQ POSTULATS, DANS LEUR ÉNONCÉ LE PLUS COURANT : Par un point donné, on peut mener une droite.Il existe au moins une droite passant par ce point. ; Un segment peut être prolongé indéfiniment.La droite est sans fin dans les deux sens. ; Un cercle a un centre et un rayon.On peut tracer un cercle de centre et de rayon quelconques. ; Les angles droits sont tous égaux entre eux.Ce postulat fixe la notion d’angle droit. ; Si une droite coupe deux droites, les angles opposés valent.Les angles alternes-internes sont égaux : c’est le postulat qui, plus tard, sera remplacé par la géométrie non euclidienne.',
            'Une anecdote, et sa limite : Proclus rapporte que Ptolémée aurait demandé à Euclide un chemin plus court pour apprendre la géométrie, et qu’Euclide aurait répondu qu’il n’y a pas de « voie royale vers la géométrie » (MacTutor). Proclus vivait vers 450 apr. J.-C., soit bien après Euclide : ce sont ses paroles, rapportées des siècles plus tard. Le cours les cite comme témoignage ancien, non comme un fait contemporain vérifié.',
            'La portée du geste est méthodologique autant que géométrique : Euclide ne pose pas un résultat nouveau, il organise un savoir existant en une chaîne de définitions et de démonstrations. C’est cette architecture — et non la liste des théorèmes — qui a fait de lui, selon MacTutor, le principal professeur de mathématiques de tous les temps.'
          ]
        }
      },
      {
        id: 'math-al-khwarizmi',
        title: 'Al-Khwarizmi (vers 780 – vers 850)',
        field: 'Al-Khwarizmi — l’algèbre',
        summary: 'Né vers 780, possiblement à Baghdad, et mort vers 850, Abu Ja’far Muhammad ibn Musa al-Khwarizmi est un mathématicien musulman.',
        lesson: {
          sections: [
            'Né vers 780, possiblement à Baghdad, et mort vers 850, Abu Ja’far Muhammad ibn Musa al-Khwarizmi est un mathématicien musulman. MacTutor note que nous connaissons très peu de détails de sa vie et avertit que cette paucité a donné lieu à de nombreuses spéculations.',
            'Son traité d’algèbre, Hisab al-jabr w’al-muqabala, « donne le mot algèbre et peut être considéré comme le premier livre écrit sur l’algèbre » (MacTutor). Il y présentait une classification des équations du second degré en trois types, selon le signe des coefficients — classification qui n’a de sens que si l’on distingue « positif » et « négatif », donc si le zéro et les signes sont manipulés comme nombres.',
            'Deux mots qui viennent de lui : MacTutor indique que le mot algorithme dérive de son nom, et que son traité d’algèbre a fourni le mot algèbre. Ces deux entrées lexicales, toujours employées, sont un fait de langue, pas une appréciation : elles disent la diffusion de l’œuvre, non sa valeur.',
            'Al-Khwarizmi a travaillé au sein de la « Maison de la Sagesse » de Baghdad, où les manuscrits grecs étaient traduits (MacTutor). Ce contexte compte : la transmission des mathématiques grecques vers l’arabe, puis vers l’Europe latine, passe par ce milieu. Le cours ne conclut pas qu’il « a inventé l’algèbre » au sens strict, mais il retient l’attribution que la source sustain : son traité est le premier livre spécifiquement consacré à l’algèbre.'
          ],
          formula: {
            label: 'LES TROIS TYPES D’ÉQUATIONS CHEZ AL-KHWARIZMI',
            text: 'x² = c racines carrées | x² + ax = c racines | x² + ax = b aucune racine'
          }
        }
      },
      {
        id: 'math-omar-khayyam',
        title: 'Omar Khayyam (1048 – 1131)',
        field: 'Omar Khayyam — les cubiques',
        summary: 'Né le 18 mai 1048 à Nishapur (actuel Iran) et mort le 4 décembre 1131 à Nishapur, Omar Khayyam est un savant musulman, poète et mathématicien (MacTutor, Omar Khayyam).',
        lesson: {
          sections: [
            'Né le 18 mai 1048 à Nishapur (actuel Iran) et mort le 4 décembre 1131 à Nishapur, Omar Khayyam est un savant musulman, poète et mathématicien (MacTutor, Omar Khayyam). Son nom signifie littéralement « fabricant de tentes ».',
            'MacTutor résume sa contribution mathématique en une phrase : il « a découvert une méthode géométrique pour résoudre les équations cubiques en intersectant une parabole et un cercle ». Ses Problèmes d’algèbre, rédigés avant 25 ans, classent les équations cubiques par type — un travail qu’il jugeait lui-même inachevé.',
            'Ce que cette méthode ne fait pas : Résoudre graphiquement une cubique par intersection de courbes ne donne pas de formule explicite valable partout, et ne se généralise pas au-delà du degré trois. C’est précisément pourquoi cette limite a motivé la formulation des formules de Cardano, puis l’arbitrage Abel-Ruffini : au-delà du troisième degré, certaines équations n’ont pas de solution radicale. Présenter Khayyam comme ayant « résolu les cubiques » serait donc une formulation trop large (voir la section 19 pour la logique de cette limite).',
            'Khayyam a également travaillé sur la réforme du calendrier et sur des tables astronomiques (MacTutor). Son œuvre mathématique est cependant restée peu connue en Europe : ses manuscrits n’ont été étudiés qu’à partir du XIX^(e) siècle. Le cours retient de lui une contribution précise et vérifiable — la résolution géométrique des cubiques — plutôt qu’une réputation générale de « grand savant ».'
          ],
          formula: {
            label: 'RÉSOUDRE UNE CUBIQUE PAR L’INTERSECTION DE DEUX COURBES',
            text: 'parabole : y = x³ | cercle : y = c − x | abscisse } x'
          }
        }
      },
      {
        id: 'math-fibonacci',
        title: 'Léonard de Pise, dit Fibonacci (vers 1170 – vers 1250)',
        field: 'Fibonacci — le Liber abaci',
        summary: 'Né vers 1170 à Pise et mort vers 1250 — MacTutor qualifie les deux dates de « probablement » et « possiblement » —, Léonard Pisano est plus connu sous le surnom de Fibonacci (MacTutor, Fibonacci).',
        lesson: {
          sections: [
            'Né vers 1170 à Pise et mort vers 1250 — MacTutor qualifie les deux dates de « probablement » et « possiblement » —, Léonard Pisano est plus connu sous le surnom de Fibonacci (MacTutor, Fibonacci).',
            'MacTutor indique que le Liber abaci (livre de l’abaque), écrit en 1202, « a introduit en Europe le système décimal positionnel à base dix et l’usage des chiffres arabes ». Le mot « chiffre » vient en effet de l’arabe ṣifr, « zéro » : l’essentiel du gain n’est pas le nombre nouveau mais la base positionnelle et le zéro.',
            'Le problème des oiseaux de Fibonacci — combien de couples de lapins en un an — n’est qu’une des applications de cette récurrence ; la généralisation est linéaire et se traite au niveau terminal dans le chapitre suites numériques.',
            'Pourquoi le zéro compte plus que le chiffre : Sans 0 comme chiffre, on ne peut pas distinguer « rien » de « il n’y a pas de nombre à cette position », et le calcul s’arrête. Avec le zéro et la base dix positionnelle, une addition se fait par report dans une seule colonne. L’introduction du Liber abaci a donc apporté une méthode de calcul avant d’apporter des nombres nouveaux.',
            'MacTutor souligne le caractère novateur du Liber abaci dans un contexte européen où l’arithmétique antique était largement oubliée. Le cours retient cette contribution précise — l’introduction effective du calcul décimal positionnel en Europe — et non une appréciation générale.'
          ],
          formula: {
            label: 'LA DÉFINITION RÉCURRENTE DE LA SUITE DE FIBONACCI',
            text: 'u(n + 2) = u(n + 1) + u_n | u₀ = 0, u₁ = 1'
          }
        }
      },
      {
        id: 'math-descartes',
        title: 'René Descartes (1596 – 1650)',
        field: 'Descartes — la géométrie analytique',
        summary: 'Né le 31 mars 1596 à La Haye (près de Tours, France) et mort le 11 février 1650 à Stockholm, en Suède, René Descartes est un philosophe et mathématicien français (MacTutor, René Descartes).',
        lesson: {
          sections: [
            'Né le 31 mars 1596 à La Haye (près de Tours, France) et mort le 11 février 1650 à Stockholm, en Suède, René Descartes est un philosophe et mathématicien français (MacTutor, René Descartes).',
            'MacTutor indique que son ouvrage La Géométrie contient « son application de l’algèbre à la géométrie, d’où la géométrie cartésienne qui nous est familière ». L’idée tient en une opération : associer un symbole à chaque grandeur, puis traiter les figures comme des relations entre ces symboles.',
            'Ce que la méthode ne fait pas : La « règle des signes » que Descartes formule pour classer les courbes ne donne pas une méthode générale de résolution de toutes les équations : au-delà du quatrième degré, elle échoue. C’est la même limite qu’on rencontre chez Khayyam (section 04), et elle prépare le terrain à l’arbitrage Abel-Ruffini (section 19).',
            'La notation moderne des puissances et des variables lui doit beaucoup ; MacTutor signale d’ailleurs qu’il exista plusieurs usages de la variable avant lui. Le cours retient la géométrie analytique comme contribution attribuée, sans lui attribuer l’invention exclusive de chaque symbole utilisé aujourd’hui.'
          ],
          formula: {
            label: 'UNE DROITE, PUIS UN CERCLE, EN COORDONNÉES',
            text: 'droite :} y = ax + b | cercle } x² + y² = r²'
          }
        }
      },
      {
        id: 'math-fermat',
        title: 'Pierre de Fermat (1601 – 1665)',
        field: 'Fermat — le dernier théorème',
        summary: 'Né le 17 août 1601 à Beaumont-de-Lomagne et mort le 12 janvier 1665 à Castres, Pierre de Fermat est un juriste et fonctionnaire français, surtout connu pour ses travaux de théorie des nombres et pour le « dernier théorème de…',
        lesson: {
          sections: [
            'Né le 17 août 1601 à Beaumont-de-Lomagne et mort le 12 janvier 1665 à Castres, Pierre de Fermat est un juriste et fonctionnaire français, surtout connu pour ses travaux de théorie des nombres et pour le « dernier théorème de Fermat » (MacTutor, Pierre de Fermat).',
            'Une date de naissance contestée : MacTutor signale lui-même un désaccord sur l’année : « il y a un litige [14] sur la date de naissance de Pierre telle qu’elle est donnée ci-dessus, puisqu’il est possible qu’il ait eu un frère aîné, également nommé Pierre, mais mort jeune. » Le cours retient la date de la source (1601) et signale le désaccord plutôt que de trancher.',
            'Le théorème est une conjecture, écrite en marge d’un ouvrage de Diophante : il n’existe pas d’entiers non nuls x, y, z et n tels que…',
            'La démonstration n’est venue qu’en 1995, par Andrew Wiles (MacTutor, Andrew Wiles). Il a reçu le prix Abel 2016 « for his stunning proof of Fermat’s Last Theorem by way of the modularity conjecture for semistable elliptic curves, opening a new era in number theory » (Abel Prize), et le Clay Research Award 1999 pour son rôle dans le développement de la théorie des nombres (Clay Mathematics Institute).',
            'Un prix partagé par la recherche collective : La démonstration de Wiles ne fut possible qu’elle s’appuie sur des résultats de modularité établis par de nombreux mathématiciens depuis les années 1970 (dont la conjecture de Taniyama-Ibukawa, démontré par Gross et Zagier). Attribuer cette preuve à un seul nom serait factuellement faux : la formule « Wiles a démontré Fermat » décrit un résultat, pas une performance solitaire.',
            'Fermat a par ailleurs travaillé sur les maxima et minima et sur la méthode de descente, fondement de son approche arithmétique. Le cours retient de lui le dernier théorème — parce qu’il est enseigné au lycée et parce que son statut, longtemps conjecturé, documente la différence entre un énoncé non résolu et un énoncé faux.'
          ],
          formula: {
            label: 'LE DERNIER THÉORÈME DE FERMAT',
            text: 'x,y,z,n∈ℕ^(*) : xⁿ + yⁿ = zⁿ'
          }
        }
      },
      {
        id: 'math-pascal',
        title: 'Blaise Pascal (1623 – 1662)',
        field: 'Pascal — le calcul des probabilités',
        summary: 'Né le 19 juin 1623 à Clermont (aujourd’hui Clermont-Ferrand) et mort le 19 août 1662 à Paris, Blaise Pascal est un mathématicien et philosophe français (MacTutor, Blaise Pascal).',
        lesson: {
          sections: [
            'Né le 19 juin 1623 à Clermont (aujourd’hui Clermont-Ferrand) et mort le 19 août 1662 à Paris, Blaise Pascal est un mathématicien et philosophe français (MacTutor, Blaise Pascal).',
            'MacTutor indique qu’« en correspondance avec Fermat, il a posé les fondements de la théorie des probabilités ». Le point de départ est concret : comment répartir les gains d’un jeu de hasard qui s’interrompt en cours de partie. C’est le premier vrai calcul de probabilités, et il se fait par combinatoire — dénombrer des cas et compter des cas favorables.',
            'Ce triangle, déjà connu en Inde et dans le monde islamique, fut publié par Pascal en 1654 comme outil de calcul (MacTutor, Pascal’s Mystic Hexagram). Il est aujourd’hui au programme de terminale spécialité mathématiques, en lien avec le chapitre règles des puissances.',
            'Deux contributions, deux domaines : Pascal est aussi l’inventeur de la Pascaline, première machine à calculer mécanique, construite vers 1642–1645 pour son père collecteur d’impôts (MacTutor, Pascal’s calculator). Elle n’a pas d’affichage — les résultats se lisaient sur un cadran — et il n’en fut produit qu’une cinquantaine d’exemplaires (MacTutor). Confondre la Pascaline avec le triangle de Pascal serait confondre deux objets sans rapport.'
          ],
          formula: {
            label: 'LE COEFFICIENT BINOMIAL, LU SUR LE TRIANGLE DE PASCAL',
            text: '((n) / (k)) = (n!) / (k!(n − k)!), 0 ≤ k ≤ n | ((n − 1) / (k − 1)) + ((n − 1) / (k)) = ((n) / (k))'
          }
        }
      },
      {
        id: 'math-leibniz',
        title: 'Gottfried Wilhelm Leibniz (1646 – 1716)',
        field: 'Leibniz — le calcul différentiel',
        summary: 'Né le 1^(er) juillet 1646 à Leipzig et mort le 14 novembre 1716 à Hanovre, Gottfried Leibniz est un mathématicien et philosophe allemand (MacTutor, Gottfried Leibniz).',
        lesson: {
          sections: [
            'Né le 1^(er) juillet 1646 à Leipzig et mort le 14 novembre 1716 à Hanovre, Gottfried Leibniz est un mathématicien et philosophe allemand (MacTutor, Gottfried Leibniz).',
            'MacTutor note avec précision qu’il « a développé la notation actuelle du calcul différentiel et intégral, bien qu’il n’ait jamais pensé la dérivée comme une limite ». Cette nuance compte : Leibniz justifiait ses infinitésimaux par la tradition scolastique, et non par le concept moderne de limite ; la rigueur de celui-ci viendra plus tard, avec Cauchy et Weierstrass.',
            'Leibniz a aussi construit une machine à calculer à rouages, et il est à l’origine de l’écriture binaire utilisée par les machines modernes (MacTutor, Leibniz’s calculating machine). Comme Pascal, il unifie le calcul automatique et le calcul abstrait : l’un sert à exécuter des multiplications, l’autre à organiser un raisonnement.',
            'Pourquoi les deux notations diffèrent : dy/dx se lit comme un quotient de grandeurs : une image qui conduit naturellement à la notion de dérivée. ∫ f dx présente une somme continue de « petits morceaux » : c’est l’image du fills — l’inverse de la différence — qui motive la notation. Ce ne sont pas des détails graphiques : la notation oriente ce que le calculateur croit qu’il fait.'
          ],
          formula: {
            label: 'LES DEUX OPÉRATEURS, ET LE THÉORÈME FONDAMENTAL',
            text: 'dérivée :} f′(x) = (df) / (dx) | intégrale } ∫f(x) dx | si } F′ = f, alors } ∫f = F + K'
          }
        }
      },
      {
        id: 'math-euler',
        title: 'Leonhard Euler (1707 – 1783)',
        field: 'Euler — l’identité et la méthode',
        summary: 'Né le 15 avril 1707 à Bâle et mort le 18 septembre 1783 à Saint-Pétersbourg, Leonhard Euler est un mathématicien suisse qui a apporté des contributions considérables à la géométrie analytique, à la trigonométrie, à l’analyse et…',
        lesson: {
          sections: [
            'Né le 15 avril 1707 à Bâle et mort le 18 septembre 1783 à Saint-Pétersbourg, Leonhard Euler est un mathématicien suisse qui a apporté des contributions considérables à la géométrie analytique, à la trigonométrie, à l’analyse et à la théorie des nombres (MacTutor, Leonhard Euler).',
            'Euler a produit plus de 800 travaux (MacTutor). Sa manière de travailler — se concentrer sur un problème plutôt que d’avancer par étapes, quitte à laisser des calculs inachevés — est devenue un modèle de méthode.',
            'L’identité ne se justifie pas par l’intuition : L’identité d’Euler est une conséquence de la périodicité de l’exponentielle complexe, et non un fait qui la fonde. La présenter comme une évidence intuitive — « puisque π est le demi-tour » — revient à inverser l’ordre du raisonnement. On peut la démontrer par plusieurs voies ; dire laquelle est « évidente » relève du goût, non des mathématiques.',
            'Euler a aussi résolu le problème des ponts de Königsberg (1736), fondement de la théorie des graphes : il montre que le problème se résout par des degrés et non par la géométrie (MacTutor, The Königsberg Bridges Problem). Cette formalisation est à la base de l’informatique moderne : un graphe est un ensemble de sommets reliés par des arêtes.',
            'MacTutor signale qu’Euler a introduit la notation e pour la base des logarithmes népériens et a popularisé i pour l’unité imaginaire. Le cours retient de lui ces trois apports — l’identité, la notation, les graphes — tous vérifiables, plutôt qu’une appréciation générale de son acuité.'
          ],
          formula: {
            label: 'L’IDENTITÉ D’EULER, ET LE LIEN AVEC LE NOMBRE e',
            text: 'e^(iπ) + 1 = 0 | d’où } e^(iθ) = f(θ) + ig(θ), e = e · 1'
          }
        }
      },
      {
        id: 'math-lagrange',
        title: 'Joseph-Louis Lagrange (1736 – 1813)',
        field: 'Lagrange — la mécanique analytique',
        summary: 'Né le 25 janvier 1736 à Turin et mort le 10 avril 1813 à Paris, Joseph-Louis Lagrange est un mathématicien franco-italien.',
        lesson: {
          sections: [
            'Né le 25 janvier 1736 à Turin et mort le 10 avril 1813 à Paris, Joseph-Louis Lagrange est un mathématicien franco-italien. MacTutor précise qu’il a été baptisé sous le nom de Giuseppe Lodovico Lagrangia, et que l’encyclopédie italienne le compte parmi les mathématiciens italiens.',
            'Sa Mécanique analytique (1788) fonde la mécanique classique : il montre que les équations du mouvement s’écrivent à partir d’une seule fonction, sans avoir à dessiner la figure du système — d’où le nom d’« analytique ».',
            'Pourquoi « T − V » et non « T + V » ? : Le signe moins dans le lagrangien n’est pas un détail de notation : les équations du mouvement sont invariantes par translation dans le temps. C’est cette symétrie qui fait que les équations ne contiennent pas explicitement le temps. Le lien entre symétries et grandeurs conservées sera systématisé par Emmy Noether (section 17).',
            'Lagrange a aussi fondé la méthode des variations, qui donne les conditions d’extremum d’une quantité dépendant d’une fonction à optimiser. MacTutor souligne qu’il fut en grande partie autodidacte : certains de ses résultats apparurent d’abord dans sa correspondance avant d’être publiés. Le cours retient de lui l’idée structurante : passer du dessin à la seule fonction d’énergie.'
          ],
          formula: {
            label: 'LES ÉQUATIONS DE LAGRANGE, POUR UN SYSTÈME À UN LIEN',
            text: 'L = T − V, T = (1) / (2)mq^(˙)² | (d) / (dt)((∂L) / (∂q^(˙))) − (∂L) / (∂q) = 0'
          }
        }
      },
      {
        id: 'math-sophie-germain',
        title: 'Sophie Germain (1776 – 1831)',
        field: 'Sophie Germain — la première preuve',
        summary: 'Née le 1^(er) avril 1776 à Paris et morte le 27 juin 1831 à Paris, Marie-Sophie Germain est une mathématicienne française (MacTutor, Sophie Germain).',
        lesson: {
          sections: [
            'Née le 1^(er) avril 1776 à Paris et morte le 27 juin 1831 à Paris, Marie-Sophie Germain est une mathématicienne française (MacTutor, Sophie Germain). MacTutor indique qu’elle a apporté « une contribution majeure à la théorie des nombres (en particulier à la théorie des nombres premiers), à l’acoustique et à l’élasticité ».',
            'Élève de Lagrange — elle lui écrit à 16 ans — elle reste sans contact avec lui pendant des années : il ignore qu’il correspond avec une jeune femme. Elle travaille sur le théorème de Sophie Germain, qui porte sur la divisibilité des solutions de x^(p) + y^(p) = z^(p) lorsque l’exposant p est un nombre premier impair.',
            'Ce que le théorème ne fait pas : Il ne démontre pas le dernier théorème de Fermat : il traite le premier cas, où l’exposant est premier. Wikipedia précise qu’elle a identifié un nombre premier auxiliaire q pour tout nombre premier inférieur à 100, et que Legendre lui a attribué en 1823 le théorème ainsi que son application aux exposants inférieurs à 100. Le passage de « un cas particulier établi » à « démonstration complète » a demandé plus de deux siècles.',
            '« Première » ne veut pas dire « première femme » : Son théorème est surtout le premier résultat significatif obtenu sur le dernier théorème de Fermat : c’est dans ce sens précis que le cours emploie le mot « première », et c’est le sens qu’atteste la formule ci-dessus. Présenter Sophie Germain comme celle qui a « résolu » le dernier théorème serait doublement faux — le problème ne fut résolu qu’en 1995 (section 07).',
            'Elle a également travaillé sur la courbure des surfaces — anticipant les résultats de Gauss sur les surfaces à courbure constante — et sur la propagation des ondes sonores. Sa correspondance avec Gauss porte sur la mécanique et sur les probabilités ; MacTutor note qu’elle trouva dans les travaux de Gauss un renforcement de ses propres idées sur la probabilité. Le cours retient le théorème ci-dessus comme sa contribution mathématique principale et vérifiable.'
          ],
          formula: {
            label: 'LE THÉORÈME DE SOPHIE GERMAIN, ÉNONCÉ OFFICIEL',
            text: 'x^(p) + y^(p) = z^(p), p premier } | p²∣x, p²∣y, p²∣z'
          }
        }
      },
      {
        id: 'math-gauss',
        title: 'Carl Friedrich Gauss (1777 – 1855)',
        field: 'Gauss — la géométrie des nombres',
        summary: 'Né le 30 avril 1777 à Brunswick (aujourd’hui Brunswick, Allemagne) et mort le 23 février 1855 à Göttingen, Carl Friedrich Gauss est un mathématicien et physicien allemand (MacTutor, Carl Friedrich Gauss).',
        lesson: {
          sections: [
            'Né le 30 avril 1777 à Brunswick (aujourd’hui Brunswick, Allemagne) et mort le 23 février 1855 à Göttingen, Carl Friedrich Gauss est un mathématicien et physicien allemand (MacTutor, Carl Friedrich Gauss).',
            'MacTutor signale que, dès l’Académie, il a découvert la loi de Bode, le binôme de Newton, la moyenne arithmético-géométrique, la loi de réciprocité quadratique et le théorème des nombres premiers. Ses Disquisitiones Arithmeticae, publiées à l’été de 1801, comportent sept sections dont six consacrées à la théorie des nombres.',
            'LA RÉCIPROCITÉ QUADRATIQUE (LEI DE GAUSS) : ((p) / (q)) = (−1)^(((p − 1)(q − 1)) / (4))',
            'Une contribution séparée : la construction du 17-gon : MacTutor signale que Gauss a construit, à la règle et au compas, un polygone régulier à 17 côtés — la plus grande avancée dans ce domaine depuis l’Antiquité grecque. Le résultat a été publié comme section VII des Disquisitiones. Il illustre le critère de la section 01 : la contribution est durable parce qu’elle est vérifiable par une construction, pas parce qu’elle serait plus importante qu’une autre.',
            'MacTutor souligne aussi que Gauss a utilisé sa méthode des moindres carrés — sans la publier — pour retrouver la planète Cérès : « lorsque Cérès a été redécouverte par Zach le 7 décembre 1801, elle était presque exactement là où Gauss l’avait prédite ». Le cours retient de lui trois apports attribués et documentés : la loi normale, la réciprocité quadratique et la construction du 17-gon.'
          ],
          formula: {
            label: 'LA LOI NORMALE',
            text: 'f(x) = (1) / (σ√(2π))e^(− ((x − μ)²) / (2σ²))'
          }
        }
      },
      {
        id: 'math-boole',
        title: 'George Boole (1815 – 1864)',
        field: 'Boole — l’algèbre de la logique',
        summary: 'Né le 2 novembre 1815 à Lincoln (Angleterre) et mort le 8 décembre 1864 à Ballintemple (comté de Cork, Irlande), George Boole est un mathématicien et logicien anglais (MacTutor, George Boole).',
        lesson: {
          sections: [
            'Né le 2 novembre 1815 à Lincoln (Angleterre) et mort le 8 décembre 1864 à Ballintemple (comté de Cork, Irlande), George Boole est un mathématicien et logicien anglais (MacTutor, George Boole).',
            'MacTutor indique qu’il « a approché la logique d’une manière nouvelle, en la réduisant à une simple algèbre, en incorporant la logique dans les mathématiques ». Son ouvrage Investigation of the Laws of Thought paraît en 1854 (MacTutor).',
            'L’addition booléenne n’est pas l’addition ordinaire : En algèbre booléenne, 1 + 1 = 1 et non 2. Une proposition « P ou Q » est vraie dès que l’une des deux l’est : compter les occurrences ne compte rien. Le passage des tables de ℕ aux tables de {0, 1} est précisément ce qui rend la logique calculable — et c’est ce qui fonde les circuits logiques modernes.',
            'MacTutor note que Boole a également travaillé sur les équations différentielles, le calcul des différences finies et les méthodes générales de probabilité. Le cours retient de lui l’algèbre booléenne comme contribution principale : elle est utilisée quotidiennement, de la conception des circuits à l’analyse de la logique propositionnelle.'
          ],
          formula: {
            label: 'L’ALGÈBRE BOOLÉENNE, ET LA CORRESPONDANCE AVEC LES ENSEMBLES',
            text: 'x∨y = 1 si } x = 1 ou }y = 1 | x∧y = 1 si } x = 1 et }y = 1 | en ensembles : } A∪B, A∩B, ℙ∖A'
          }
        }
      },
      {
        id: 'math-cantor',
        title: 'Georg Cantor (1845 – 1918)',
        field: 'Cantor — l’infini dénombrable',
        summary: 'Né le 3 mars 1845 à Saint-Pétersbourg et mort le 6 janvier 1918 à Halle (Allemagne), Georg Cantor est un mathématicien d’origine russe (MacTutor, Georg Cantor).',
        lesson: {
          sections: [
            'Né le 3 mars 1845 à Saint-Pétersbourg et mort le 6 janvier 1918 à Halle (Allemagne), Georg Cantor est un mathématicien d’origine russe (MacTutor, Georg Cantor).',
            'MacTutor le présente comme « le fondateur de la théorie des ensembles » et note qu’il a introduit la notion de nombres cardinaux infinis. Son résultat de 1874 démontre que l’ensemble des réels n’est pas dénombrable, en montrant que l’ensemble des nombres réels algébriques — donc la plupart d’entre eux — est dénombrable.',
            'L’argument diagonal, en une ligne : Énumérons les réels sous forme de tableau décimal infini. Construisons ensuite un nombre dont la première décimale diffère de la première ligne, la deuxième de la deuxième ligne, etc. Ce nombre n’est dans aucune ligne du tableau — donc il n’y a pas d’énumération. MacTutor signale que Cantor a lui-même publié en 1874 la première démonstration de l’indénombrabilité des réels ; l’argument diagonal est la forme moderne de ce résultat.',
            'MacTutor précise qu’à Halle, la direction de ses recherches s’est tournée de la théorie des nombres vers l’analyse, à la suite d’un défi de Heine sur l’unicité de développement en série trigonométrique. Cantor est aussi à l’origine de la topologie des espaces de dimension infinie — des espaces abstraits dont le nombre de points varie —, dont l’idée est au cœur de l’informatique théorique. Le cours retient de lui la théorie des ensembles comme contribution structurante, sans lui attribuer l’invention du concept d’infini, qui existait avant lui.'
          ],
          formula: {
            label: 'LA HIÉRARCHIE DES CARDINAUX INFINIS',
            text: 'ℵ0 = ℕ = ℤ = ℚ≺ℝ≺℘^((ℕ)) | en général } A≺℘^((A)) pour tout }A'
          }
        }
      },
      {
        id: 'math-hilbert',
        title: 'David Hilbert (1862 – 1943)',
        field: 'Hilbert — les fondations',
        summary: 'Né le 23 janvier 1862 à Wehlau, près de Königsberg (aujourd’hui Kaliningrad, Russie), et mort le 14 février 1943 à Göttingen, David Hilbert est l’un des mathématiciens les plus influents du XX^(e) siècle (MacTutor, David Hilbert).',
        lesson: {
          sections: [
            'Né le 23 janvier 1862 à Wehlau, près de Königsberg (aujourd’hui Kaliningrad, Russie), et mort le 14 février 1943 à Göttingen, David Hilbert est l’un des mathématiciens les plus influents du XX^(e) siècle (MacTutor, David Hilbert).',
            'MacTutor indique que « son travail en géométrie a eu la plus grande influence dans ce domaine après Euclide » et qu’« une étude systématique des axiomes de la géométrie euclidienne a conduit Hilbert à proposer 21 axiomes », dont il a ensuite analysé la signification.',
            'LES 23 PROBLÈMES, ET LE PROGRAMME DE FONDATIONS : Mettre les entiers naturels en axiomes.Ne pas les définir à partir des nombres réels, mais les poser au fondement. ; Symboliser le fini par le fini seul.N’introduire ni infini, ni limite, ni nombre transcendant dans les définitions de départ.',
            'Le 23e problème, dérivé de la 19e conjecture de Riemann, a été résolu par Kolmogorov et Arnold dans les années 1950 (MacTutor, Hilbert’s 24 Problems).',
            'Ce qui est résolu, et ce qui ne l’est pas : La liste de Hilbert n’est pas un catalogue de problèmes résolus : plusieurs restent ouverts à ce jour, dont la conjecture de Riemann, qui figure aussi parmi les sept problèmes du prix Millennium de la Clay (Clay Mathematics Institute). La Clay signale d’ailleurs que l’une des sept liste aussi dans les vingt-trois problèmes de Hilbert — le lien est ainsi daté et documenté, non supposé.',
            'Hilbert a également axiomatisé la géométrie, défini les espaces de Hilbert et formulé des principes de minimisation. MacTutor relève qu’il était un mauvais élève dans sa jeunesse, et qu’il décrivait l’enfant qu’il avait été comme « dull and silly » : le cours retient cette information parce qu’elle est documentée par la source, et non parce qu’elle flatte le récit.'
          ]
        }
      },
      {
        id: 'math-emmy-noether',
        title: 'Emmy Noether (1882 – 1935)',
        field: 'Emmy Noether — les symétries',
        summary: 'Née le 23 mars 1882 à Erlangen (Bavière) et morte le 14 avril 1935 à Bryn Mawr (Pennsylvanie), Emmy Amalie Noether est une mathématicienne allemande (MacTutor, Emmy Noether).',
        lesson: {
          sections: [
            'Née le 23 mars 1882 à Erlangen (Bavière) et morte le 14 avril 1935 à Bryn Mawr (Pennsylvanie), Emmy Amalie Noether est une mathématicienne allemande (MacTutor, Emmy Noether).',
            'MacTutor indique qu’elle est « surtout connue pour ses contributions à l’algèbre abstraite, en particulier son étude des conditions de chaîne sur les idéaux d’anneaux » — ce qui définit la structure noethérienne, notion centrale de l’algèbre commutative moderne.',
            'LE THÉORÈME DE NOETHER, ET SON LIEN AVEC LAGRANGE : À toute symétrie continue du système correspond une grandeur conservée.Le groupe de symétries G associe une grandeur C, conservée au cours du mouvement. ; Cas particulier : l’énergie.Pour L = T − V, l’indépendance du temps — symétrie temporelle — équivaut à la conservation de l’énergie. C’est le lagrangien de la section 11.',
            'MacTutor situe ses résultats sur les problèmes variationnels invariants à 1918 (Siegmund-Schultze 2011, cité dans la notice). Son théorème fait le lien entre deux cours du site : l’analyse (section 11) et la physique — il explique pourquoi l’énergie se conserve, et non seulement qu’elle se conserve.',
            'Un parcours dont le cours ne peut pas tout dire : MacTutor rapporte que le père d’Emmy Noether était un mathématicien distingué, qu’elle fut refusée comme doctorante par plusieurs universités parce qu’elle était femme, et qu’elle ne put obtenir un poste universitaire qu’en étant non rémunérée. Le cours retient ce fait institutionnel parce qu’il est documenté : il explique les conditions dans lesquelles le travail a été fait, et non la valeur du travail lui-même.',
            'Émigrée en 1933, elle meurt à 53 ans, deux ans avant la publication de ses Selected Papers. Le cours retient d’elle deux contributions distinctes et vérifiables : la structure noethérienne en algèbre et le théorème de Noether en physique théorique.'
          ]
        }
      },
      {
        id: 'math-kolmogorov',
        title: 'Andrei Kolmogorov (1903 – 1987)',
        field: 'Kolmogorov — le hasard axiomatisé',
        summary: 'Né le 25 avril 1903 à Tambov (Russie) et mort le 20 octobre 1987 à Moscou, Andrei Nikolaïevitch Kolmogorov est un mathématicien soviétique (MacTutor, Andrei Kolmogorov).',
        lesson: {
          sections: [
            'Né le 25 avril 1903 à Tambov (Russie) et mort le 20 octobre 1987 à Moscou, Andrei Nikolaïevitch Kolmogorov est un mathématicien soviétique (MacTutor, Andrei Kolmogorov).',
            'MacTutor indique qu’il fut « l’un des développeurs de la théorie des probabilités » et qu’il utilisa ensuite ces travaux pour étudier le mouvement des planètes et l’écoulement turbulent de l’air d’un moteur à réaction.',
            'Ce que l’axiomatisation change : Avant Kolmogorov, la probabilité reposait sur des interprétations contradictoires : fréquence à long terme, degré de certitude subjective, mesure. En posant trois axiomes, il transforme la probabilité en fonction sur un ensemble, calculable indépendamment de l’interprétation. On peut ensuite comparer deux théories au lieu de se demander laquelle est « la bonne ».',
            'MacTutor signale qu’étudiant, Kolmogorov construisit dès 1922 une fonction sommable divergant presque partout, ce qui surprit les spécialistes et rendit son nom connu internationalement. Il reçut notamment le prix Balzan en 1962 et le prix Wolf en 1980 (MacTutor). Le cours retient de lui les trois axiomes : c’est le cadre encore utilisé dans tous les cours de probabilité du site.'
          ],
          formula: {
            label: 'LES TROIS AXIOMES DE LA PROBABILITÉ',
            text: 'P(Ω) = 1 | P(A) ≥ 0 | P(⋃_nA_n) = ∑^(∞)P(A_n), si les }A_n, disjoints}'
          }
        }
      },
      {
        id: 'math-godel',
        title: 'Kurt Gödel (1906 – 1978)',
        field: 'Gödel — l’incomplétude',
        summary: 'Né le 28 avril 1906 à Brünn (aujourd’hui Brno, République tchèque) et mort le 14 janvier 1978 à Princeton (New Jersey), Kurt Gödel est un logicien et mathématicien austro-allemand puis américain (MacTutor, Kurt Gödel).',
        lesson: {
          sections: [
            'Né le 28 avril 1906 à Brünn (aujourd’hui Brno, République tchèque) et mort le 14 janvier 1978 à Princeton (New Jersey), Kurt Gödel est un logicien et mathématicien austro-allemand puis américain (MacTutor, Kurt Gödel).',
            'MacTutor résume son apport en une phrase : « Gödel a démontré des résultats fondamentaux sur les systèmes axiomatiques montrant que dans tout système axiomatique mathématique il existe des propositions qui ne peuvent être ni démontrées ni réfutées à partir des axiomes du système ». Sa thèse de doctorat, soutenue en 1929 sous la direction de Hahn, portait sur la complétude du calcul fonctionnel du premier ordre.',
            'Ce que le théorème ne dit pas : L’incomplétude ne signifie pas que les mathématiques seraient « vraies » ou « fausses ». Elle dit qu’aucun système formel assez puissant ne peut prouver toutes les propositions qu’il affirme, et cela ne coûte rien à la mathématique : on travaille depuis toujours avec des systèmes partiels. Comme le formule MacTutor, la conclusion porte sur les systèmes axiomatiques, non sur la vérité.',
            'MacTutor rapporte aussi que Gödel appartenait au cercle du positivisme logique de Vienne jusqu’en 1938, avant de se rendre à Princeton. Le cours retient de lui le premier théorème d’incomplétude (1931), seule contribution retenue ici — les autres résultats, plus techniques, ne sont pas nécessaires à la progression du cours.'
          ],
          formula: {
            label: 'CE QUE DIT LE PREMIER THÉORÈME D’INCOMPLÉTUDE',
            text: 'S⊬G, G∈ℕ'
          }
        }
      },
      {
        id: 'math-turing',
        title: 'Alan Turing (1912 – 1954)',
        field: 'Turing — la machine',
        summary: 'Né le 23 juin 1912 à Londres et mort le 7 juin 1954 à Wilmslow (Cheshire), Alan Mathison Turing est un mathématicien britannique (MacTutor, Alan Turing).',
        lesson: {
          sections: [
            'Né le 23 juin 1912 à Londres et mort le 7 juin 1954 à Wilmslow (Cheshire), Alan Mathison Turing est un mathématicien britannique (MacTutor, Alan Turing).',
            'MacTutor indique que « le travail de Turing a été fondamental pour les fondations théoriques de l’informatique ». En 1936, il définit une machine abstraite — un automate lisant sur un ruban — et montre qu’il existe des fonctions qu’aucune machine ne peut calculer.',
            'Pourquoi cela concerne les mathématiques, pas seulement l’informatique : Avant Turing, on disait d’une suite « convergente » sans savoir dire ce qu’une machine peut ou non calculer. En réduisant le calcul à une manipulation de symboles, il rend cette question précise : la suite de Liouville converge-t-elle ? Question qui était jusque-là sans formulation mathématique claire.',
            'MacTutor signale que Turing s’intéressait au bridge et aux échecs, qu’il fut un coureur de fond et qu’il reçut le prix Smith en 1951. Le cours retient de lui la définition de la machine universelle et le problème de l’arrêt — un problème indécidable, c’est-à-dire qu’aucun algorithme ne peut décider si un programme donné s’arrête ou s’exécute indéfiniment.'
          ],
          formula: {
            label: 'LA DÉFINITION D’UN ENSEMBLE DÉNOMBRABLE',
            text: 'A dénombrable } ⇔ φ:ℕ → A, φ∈ℬ, φ∈ℬ ⇒ φ∘φ⁻¹ = id_A'
          }
        }
      },
      {
        id: 'math-grothendieck',
        title: 'Alexander Grothendieck (1928 – 2014)',
        field: 'Grothendieck — les schémas',
        summary: 'Né le 28 mars 1928 à Berlin et mort le 13 novembre 2014 à Saint-Girons (France), Alexander Grothendieck est un mathématicien né à l’étranger, d’origine allemande (MacTutor, Alexander Grothendieck).',
        lesson: {
          sections: [
            'Né le 28 mars 1928 à Berlin et mort le 13 novembre 2014 à Saint-Girons (France), Alexander Grothendieck est un mathématicien né à l’étranger, d’origine allemande (MacTutor, Alexander Grothendieck).',
            'MacTutor indique qu’il est un mathématicien d’origine allemande, lauréat de la médaille Fields en 1966, et qu’il a apporté d’importantes contributions en topologie, en algèbre et en logique.',
            'Pourquoi les schémas ont changé la géométrie : L’idée fondatrice : on définit un objet localement, sur de petits morceaux, et l’objet global se recolle seul. Cela remplace les définitions par équations globales par des définitions locales — plus flexibles, et valables dans des contextes où les équations ne suffisent pas. C’est le passage d’une géométrie qui « calcule des courbes » à une géométrie qui « organise des espaces ».',
            'MacTutor rapporte aussi que Grothendieck a refusé toute distinction honorifique à partir de la fin des années 1970 et s’est retiré de la vie publique. Le cours retient ce fait parce qu’il est documenté par la source, et précise qu’il n’a aucun effet sur la valeur de l’œuvre : les schémas sont aujourd’hui le langage standard de la géométrie algébrique, et la médaille Fields de 1966 est un fait daté et attribué.'
          ],
          formula: {
            label: 'LE PRINCIPE DE L’IDÉE : DÉFINIR SUR TOUT, DÉFINIR LOCALEMENT',
            text: 'Hom(F_A,F_B) = lim(u → X)Hom(F_u,G)'
          }
        }
      },
      {
        id: 'math-tableau-chronologique',
        title: 'Les vingt, dans l’ordre de naissance',
        field: 'Les grands mathématiciens',
        summary: 'Le tableau ci-dessous récapitule la liste.',
        lesson: {
          sections: [
            'Le tableau ci-dessous récapitule la liste. Il est trié par date de naissance, ce qui ne constitue pas un classement par mérite. Chaque ligne renvoie à la section détaillée.',
            'Les vingt mathématiciens retenus, triés par date de naissance. Les dates proviennent des sources citées en section 24.',
            '# | Nom | Naissance | Décès | Contribution principale',
            '01 | Euclide | vers 325 av. J.-C. | vers 265 av. J.-C. | Les Éléments, organisation axiomatique',
            '02 | Al-Khwarizmi | vers 780 | vers 850 | Premier traité d’algèbre',
            '03 | Omar Khayyam | 18 mai 1048 | 4 déc. 1131 | Résolution géométrique des cubiques',
            '04 | Fibonacci | vers 1170 | vers 1250 | Liber abaci, calcul décimal positionnel',
            '05 | René Descartes | 31 mars 1596 | 11 fév. 1650 | Géométrie analytique',
            '06 | Pierre de Fermat | 17 août 1601 | 12 janv. 1665 | Dernier théorème',
            '07 | Blaise Pascal | 19 juin 1623 | 19 août 1662 | Probabilités, triangle de Pascal',
            '08 | Gottfried Leibniz | 1^(er) juil. 1646 | 14 nov. 1716 | Calcul différentiel et intégral, notation',
            '09 | Leonhard Euler | 15 avr. 1707 | 18 sept. 1783 | Identité d’Euler, théorie des graphes',
            '10 | Joseph-Louis Lagrange | 25 janv. 1736 | 10 avr. 1813 | Mécanique analytique, lagrangien',
            '11 | Sophie Germain | 1^(er) avr. 1776 | 27 juin 1831 | Premier cas du dernier théorème',
            '12 | Carl Friedrich Gauss | 30 avr. 1777 | 23 fév. 1855 | Loi normale, réciprocité quadratique',
            '13 | George Boole | 2 nov. 1815 | 8 déc. 1864 | Algèbre booléenne',
            '14 | Georg Cantor | 3 mars 1845 | 6 janv. 1918 | Théorie des ensembles, infinis',
            '15 | David Hilbert | 23 janv. 1862 | 14 fév. 1943 | Axiomatique, 23 problèmes',
            '16 | Emmy Noether | 23 mars 1882 | 14 avr. 1935 | Théorèmes de Noether, structures noethériennes',
            '17 | Andrei Kolmogorov | 25 avr. 1903 | 20 oct. 1987 | Axiomes de la probabilité',
            '18 | Kurt Gödel | 28 avr. 1906 | 14 janv. 1978 | Théorèmes d’incomplétude',
            '19 | Alan Turing | 23 juin 1912 | 7 juin 1954 | Machine de Turing, problème de l’arrêt',
            '20 | Alexander Grothendieck | 28 mars 1928 | 13 nov. 2014 | Schémas, géométrie algébrique',
            'Lecture : la liste couvre vingt-quatre siècles, de l’Alexandrie ptolémaïque au XXI^(e). Elle comporte deux mathématiciennes — Sophie Germain et Emmy Noether — et quatre contributions non-européennes : al-Khwarizmi et Omar Khayyam (monde islamique), Kolmogorov (Russie), Grothendieck (né à Berlin, actif en France). Un seul prix Abel apparaît dans la liste : celui d’Andrew Wiles en 2016, pour la démonstration du dernier théorème de Fermat (Abel Prize) — et il n’appartient pas à un membre des vingt, précisément parce que la démonstration est collective.'
          ]
        }
      },
      {
        id: 'math-exercices',
        title: 'Exercices corrigés',
        field: 'Les grands mathématiciens',
        summary: 'Douze exercices portant sur les faits établis dans ce cours : dates, attributions et formules.',
        lesson: {
          sections: [
            'Douze exercices portant sur les faits établis dans ce cours : dates, attributions et formules. Essaie de répondre avant d’ouvrir la correction.',
            'Exercice A — Quel est le plus ancien des vingt mathématiciens, et quelle œuvre a-t-il écrite ? Correction : Euclide, né vers 325 av. J.-C. à Alexandrie et mort vers 265 av. J.-C. (MacTutor). Réponse : Euclide, auteur des Éléments. L’ouvrage a influencé les mathématiques occidentales pendant plus de deux mille ans (section 02).',
            'Exercice B — Quel mot français vient du nom d’al-Khwarizmi ? Lequel vient de son traité d’algèbre ? Correction : Deux mots : algorithme, qui dérive de son nom, et algèbre, qui vient du titre de son traité Hisab al-jabr w’al-muqabala (MacTutor). Réponse : algorithme et algèbre. Ce sont des faits de langue, qui disent la diffusion de l’œuvre, non sa valeur (section 03).',
            'Exercice C — Écrire la relation de récurrence de la suite de Fibonacci et ses deux premiers termes. Correction : uₙ₊₂ = uₙ₊₁ + uₙ, avec u₀ = 0 et u₁ = 1, soit la suite 0, 1, 1, 2, 3, 5, 8, 13, … Réponse : la relation ci-dessus. Elle est linéaire, donc du type traité dans le chapitre suites numériques (section 05).',
            'Exercice D — Quel mathématicien de la liste est à l’origine de la première machine à calculer mécanique, et laquelle ? Correction : Blaise Pascal, pour la Pascaline, construite vers 1642–1645 (MacTutor). Elle n’a pas d’affichage — les résultats se lisaient sur un cadran — et il n’en fut produit qu’une cinquantaine d’exemplaires. Réponse : Pascal et la Pascaline. À ne pas confondre avec le triangle de Pascal, qui est une table combinatoire (section 08).',
            'Exercice E — Qui a démontré le dernier théorème de Fermat, et en quelle année ? Quel prix a-t-il reçu, avec quel motif exact ? Correction : Andrew Wiles, en 1995 (MacTutor, Andrew Wiles). Il a reçu le prix Abel 2016 « for his stunning proof of Fermat’s Last Theorem by way of the modularity conjecture for semistable elliptic curves, opening a new era in number theory » (Abel Prize). Il avait aussi reçu le Clay Research Award 1999 pour son rôle dans le développement de la théorie des nombres (Clay Mathematics Institute). Réponse : Andrew Wiles. La démonstration s’appuie sur des résultats de modularité établis collectivement depuis les années 1970 (section 07).',
            'Exercice G — Résoudre l’équation x² + 5x = 6 et dire dans quel type elle entre chez al-Khwarizmi. Correction : On factorise : (x − 1)(x + 6) = 0, donc x = 1 ou x = −6. Ou, par le discriminant : Δ = 25 + 24 = 49 > 0, deux racines. Réponse : x = 1 et x = −6. C’est le deuxième type d’al-Khwarizmi, x² + ax = c avec a = 5 et c = 6, les deux coefficients étant positifs (section 03).',
            'Exercice H — Quel mathématicien est volontairement absent de cette liste ? Justifiez l’exclusion par le critère de la section 01. Correction : Plusieurs réponses sont défendables ; le cours cite explicitement Archimède, Apollonius, Diophante, Ramanujan et le groupe Bourbaki parmi les exclus. Ramanujan (1887–1920) est l’exemple le plus discutable : ses résultats en théorie des nombres sont fondamentaux, mais son œuvre n’a pas été achevée — ce qui le distingue des mathématiciens retenus, dont les contributions sont closes et utilisables. Réponse : toute figure dont l’apport fut absorbé par un cadre plus général ou resta inachevé. L’exclusion est un choix déclaré, non un oubli (section 01).',
            'Exercice I — Dans quel ordre chronologique se placent Sophie Germain, Gauss, Boole et Cantor ? Correction : Par date de naissance : Sophie Germain (1776), Gauss (1777), Boole (1815), Cantor (1845). Réponse : cet ordre correspond aux sections 12, 13, 14 et 15. C’est un ordre de survenance, non de mérite : Sophie Germain n’est pas « moins grande » que Gauss, née un an avant elle (section 01).',
            'Exercice J — Écrire l’identité d’Euler et expliquer ce qu’elle fixe. Correction : e^(iπ) + 1 = 0 Elle découle de la périodicité de l’exponentielle complexe : e^(iθ) = f(θ) + i·g(θ). Réponse : l’identité ci-dessus. Ce n’est pas une évidence intuitive mais une conséquence de la périodicité ; la présenter comme « allant de soi » inverse l’ordre du raisonnement (section 10).',
            'Exercice K — Énoncer les trois axiomes de Kolmogorov et dire ce que l’axiomatisation a changé. Correction : P(Ω) = 1 ; P(A) ≥ 0 ; P(⋃Aₙ) = Σ P(Aₙ) pour des événements deux à deux disjoints, publiés en 1933 (MacTutor). Réponse : ces trois axiomes. Ils transforment la probabilité en fonction sur un ensemble, indépendamment de toute interprétation — on peut alors comparer deux théories (section 18).',
            'Exercice L — Quel résultat de Gödel est le plus célèbre, et que dit-il exactement ? Correction : Le premier théorème d’incomplétude (1931) : dans tout système axiomatique cohérent et assez riche, il existe une phrase indémontrable dans ce système (MacTutor). Attention : le théorème ne dit pas que les mathématiques sont fausses, mais que les mathématiques contiennent plus de vérités que tout système formel ne peut en démontrer. Aucun système axiomatique complet ne peut prouver toutes les vérités arithmétiques. Réponse : le premier théorème d’incomplétude. L’incomplétude porte sur les systèmes et non sur la vérité : elle fixe une limite à la démonstration, pas au savoir.'
          ],
          exercise: {
            question: 'Quel est le plus ancien des vingt mathématiciens, et quelle œuvre a-t-il écrite ?',
            answer: 'Euclide, né vers 325 av. J.-C. à Alexandrie et mort vers 265 av. J.-C. (MacTutor). Réponse : Euclide, auteur des Éléments. L’ouvrage a influencé les mathématiques occidentales pendant plus de deux mille ans (section 02).'
          }
        }
      },
      {
        id: 'math-sources',
        title: 'Sources vérifiées',
        field: 'Les grands mathématiciens',
        summary: 'Chaque date de naissance, date de décès et attribution de ce cours provient d’une des sources ci-dessous, toutes consultées en ligne.',
        lesson: {
          sections: [
            'Chaque date de naissance, date de décès et attribution de ce cours provient d’une des sources ci-dessous, toutes consultées en ligne.',
            'Euclide, al-Khwarizmi, Omar Khayyam, Fibonacci, Descartes, Fermat, Pascal, Leibniz, Euler, Lagrange, Sophie Germain, Gauss, Boole, Cantor, Hilbert, Emmy Noether, Kolmogorov, Gödel, Turing, Grothendieck : fiches biographiques de MacTutor History of Mathematics, University of St Andrews — articles Euclid of Alexandria, Al-Khwarizmi, Omar Khayyam, Fibonacci, René Descartes, Pierre de Fermat, Blaise Pascal, Gottfried Leibniz, Leonhard Euler, Joseph-Louis Lagrange, Sophie Germain, Carl Friedrich Gauss, George Boole, Georg Cantor, David Hilbert, Emmy Noether, Andrei Kolmogorov, Kurt Gödel, Alan Turing et Alexander Grothendieck.',
            'Sophie Germain : énoncé du théorème : Wikipédia (anglais), Sophie Germain’s theorem — divisibilité par p² dès qu’un nombre premier auxiliaire q existe, identification d’un tel q pour tout premier inférieur à 100, attribution par Legendre en 1823.',
            'Wiles et le dernier théorème de Fermat : MacTutor, Andrew Wiles (date de la preuve : 1995) et The Abel Prize, Sir Andrew J. Wiles (motif exact du prix 2016).',
            'Prix Clay et problèmes du millénaire : Clay Mathematics Institute, Andrew Wiles (Clay Research Award 1999) et Clay Mathematics Institute, The Millennium Prize Problems (sept problèmes, conjecture de Riemann incluse dans la liste de Hilbert).',
            'Limites déclarées. Aucune source ne publie de liste canonique des « plus grands mathématiciens » : la section 01 expose donc des critères explicites, et le tableau de la section 22 est un ordre de naissance, non un classement par mérite. Les dates d’Euclide, d’al-Khwarizmi et de Fibonacci sont incertaines et la source les donne avec les mentions « environ », « probablement » et « possiblement ». Pour Fermat, MacTutor signale lui-même un litige sur l’année de naissance. L’anecdote des « ponts de Königsberg » et celle de la « voie royale vers la géométrie » ne sont retenues que comme résultats résolus et comme témoignage antique rapporté, jamais comme faits contemporains. Enfin, plusieurs formules de ce cours — identité d’Euler, axiomes de Kolmogorov, théorème de Sophie Germain, CTSC de Grothendieck — sont énoncées en version condensée et sans démonstration, ce qui est adapté à un cours de synthèse et ne remplace pas l’étude de la preuve complète.'
          ],
          sourcesHeading: 'Sources',
          sources: [
            {
              title: 'MacTutor History of Mathematics',
              url: 'https://mathshistory.st-andrews.ac.uk/'
            },
            {
              title: 'Wikipédia (anglais), Sophie Germain’s theorem',
              url: 'https://en.wikipedia.org/wiki/Sophie_Germain%27s_theorem'
            },
            {
              title: 'MacTutor, Andrew Wiles',
              url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Wiles/'
            },
            {
              title: 'The Abel Prize, Sir Andrew J. Wiles',
              url: 'https://abelprize.no/abel-prize-laureates/2016'
            },
            {
              title: 'Clay Mathematics Institute, Andrew Wiles',
              url: 'https://www.claymath.org/people/andrew-wiles/'
            },
            {
              title: 'Clay Mathematics Institute, The Millennium Prize Problems',
              url: 'https://www.claymath.org/millennium-problems/'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'grands-livres-mathematiques',
    title: 'Les grands livres de mathématiques',
    note: 'Dix ouvrages de référence, d’Euclide à Bourbaki : titre, auteur, édition, date de parution et résumé de chaque livre.',
    chapters: [
      {
        id: 'euclide-elements',
        title: 'Les Éléments (Elementa geometriae)',
        field: 'Euclide · 1482 (première édition imprimée)',
        summary: 'Euclide, première édition imprimée : Venise, 1482.',
        lesson: {
          fiche: [
            [
              'Titre',
              'Elementa geometriae (le texte s’ouvre par : « Preclarissimus liber elementorum Euclidis perspicacissimi in artem geometrie… »)'
            ],
            [
              'Auteur',
              'Euclide (texte compilé vers 300 av. J.-C.) ; traduction latine d’Adélard de Bath, établie à partir de l’arabe, éditée par Campanus de Novare'
            ],
            [
              'Édition',
              'Venise, Erhard Ratdolt. Première édition imprimée (editio princeps), en latin, avec une lettre dédicatoire de Ratdolt à Giovanni Mocenigo.'
            ],
            [
              'Date de parution',
              '25 mai 1482 (date du colophon : « octauis Calen. Iun. »)'
            ]
          ],
          sections: [
            'Les Éléments d’Euclide sont présentés par les bibliographes comme le plus ancien manuel de mathématiques encore en usage. L’édition de Ratdolt est la première version imprimée de l’ouvrage : elle reproduit le texte latin d’Adélard de Bath (XIIe siècle), traduit de l’arabe, revu au XIIIe siècle par Campanus de Novare.',
            'Ratdolt y résout le problème de l’impression des figures géométriques : le volume en contient plus de quatre cents, et on ignore encore s’il les a obtenues par des bois gravés ou par des moules métalliques. Le texte, très dépendant de Campanus, n’est pas fidèle à l’original grec, et Ratdolt y appelle Euclide « de Mégare », une confusion avec un autre philosophe grec. Selon la Linda Hall Library, cette édition compte quinze livres au lieu de treize.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Smithsonian Libraries — Euclide, Elementa geometriae (Venise, Ratdolt, 1482)',
              url: 'https://library.si.edu/es/digital-library/book/preclarissimusl00eucl'
            },
            {
              title: 'Bibliothèque de l’Université Keio — Euclide, Elementa geometriae (Venise, 25 mai 1482)',
              url: 'https://dcollections.lib.keio.ac.jp/en/node/205697'
            },
            {
              title: 'Linda Hall Library (MAA Convergence) — Euclid’s Elementa geometriae printed by Ratdolt',
              url: 'https://old.maa.org/node/841544'
            },
            {
              title: 'St John’s College, Cambridge — Euclid, Elementa geometriae (Venise, 1482)',
              url: 'https://www.joh.cam.ac.uk/node/2281'
            }
          ]
        }
      },
      {
        id: 'cardano-ars-magna',
        title: 'Ars magna (Artis magnae, sive de regulis algebraicis)',
        field: 'Girolamo Cardano · 1545',
        summary: 'Girolamo Cardano, Nuremberg, 1545.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Artis magnae, sive de regulis algebraicis, Lib. unus (« Le Grand Art, ou les règles de l’algèbre »)'
            ],
            [
              'Auteur',
              'Girolamo Cardano (1501-1576)'
            ],
            [
              'Édition',
              'Nuremberg, Johann Petreius, in-folio, 82 feuillets foliotés. Édition originale ; une seconde édition paraît du vivant de Cardano, en 1570.'
            ],
            [
              'Date de parution',
              '1545'
            ]
          ],
          sections: [
            'L’Ars magna est le grand traité d’algèbre de Cardano. Il expose la résolution des équations du troisième degré, par une méthode que Cardano avait obtenue de Niccolò Tartaglia et qu’il publie sans l’accord de celui-ci, ainsi que celle des équations du quatrième degré. Cardano y reconnaît aussi que Scipione del Ferro avait découvert la même formule que Tartaglia.',
            'Cardano ne se contente pas de chercher une solution : il observe les relations entre les racines d’une équation et ses coefficients, ce qui lui vaut d’être considéré comme l’un des fondateurs de la théorie des équations algébriques. Il distingue treize types d’équations du troisième degré, étudiés aux chapitres XI à XXIII. L’ouvrage est imprimé à Nuremberg par Johann Petreius, l’éditeur du De revolutionibus de Copernic.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Christie’s — Cardano, Artis magnae (Nuremberg, Petreius, 1545)',
              url: 'https://www.christies.com.cn/lot/lot-923991'
            },
            {
              title: 'Wikipédia (anglais) — Ars Magna (Cardano book)',
              url: 'https://en.wikipedia.org/wiki/Ars_Magna_(Cardano_book)'
            },
            {
              title: 'German Medical Science — Cardano et Johannes Petreius',
              url: 'https://www.egms.de/static/en/meetings/dgnc2008/08dgnc320.shtml'
            }
          ]
        }
      },
      {
        id: 'diophante-arithmetica',
        title: 'Arithmeticorum libri sex (Arithmétiques de Diophante)',
        field: 'Diophante d’Alexandrie, éd. Bachet de Méziriac · 1621',
        summary: 'Diophante, édité par Claude-Gaspard Bachet de Méziriac, Paris, 1621.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Diophanti Alexandrini Arithmeticorum libri sex, et de numeris multangulis liber unus. Nunc primum Graece & Latine editi, atque absolutissimis commentariis illustrati'
            ],
            [
              'Auteur',
              'Diophante d’Alexandrie (actif vers le milieu du IIIe siècle) ; texte grec, traduction latine et commentaires établis par Claude-Gaspard Bachet de Méziriac (1581-1638)'
            ],
            [
              'Édition',
              'Paris, 1621, in-folio, texte grec et latin en colonnes parallèles. Il existe deux adresses, Sébastien Cramoisy et Hieronymus Drouart, identiques sauf pour la page de titre. Première édition du texte grec.'
            ],
            [
              'Date de parution',
              '1621'
            ]
          ],
          sections: [
            'Les Arithmétiques de Diophante sont un traité antique sur la résolution d’équations en nombres. L’édition de Bachet est la première à donner le texte grec ; elle l’accompagne de la traduction latine de Wilhelm Xylander, parue en 1575, et de commentaires de Bachet.',
            'Cette édition attire l’attention de Pierre de Fermat sur la théorie des nombres : c’est dans sa copie que Fermat a écrit en marge l’énoncé de son célèbre « dernier théorème ». Une autre édition, avec les commentaires de Fermat, publiée par son fils Samuel de Fermat, paraît à Toulouse en 1670 chez Bernard Bosc.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Thomas Jefferson’s Libraries — Catalogue Sowerby : Diophanti Arithmeticorum (Paris, 1621)',
              url: 'https://tjlibraries.monticello.org/transcripts/sowerby/IV_1.html'
            },
            {
              title: 'Université de Kyoto — Diophanti Alexandrini Arithmeticorum libri sex (1621)',
              url: 'https://rmda.kulib.kyoto-u.ac.jp/en/item/RB00028884'
            },
            {
              title: 'Christie’s — Diophante, Arithmeticorum libri sex (Paris, 1621)',
              url: 'https://www.christies.com.cn/lot/lot-6352308'
            },
            {
              title: 'Bibliorare — Diophante, édition de Toulouse (1670) avec les commentaires de Fermat',
              url: 'https://www.bibliorare.com/lot/516943/'
            }
          ]
        }
      },
      {
        id: 'descartes-geometrie',
        title: 'La Géométrie (dans le Discours de la méthode)',
        field: 'René Descartes · 1637',
        summary: 'René Descartes, Leyde, 1637.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Discours de la méthode pour bien conduire sa raison, & chercher la vérité dans les sciences. Plus la Dioptrique. Les Météores. Et la Géométrie. Qui sont des essais de cette Méthode (La Géométrie est le troisième essai)'
            ],
            [
              'Auteur',
              'René Descartes (1596-1650) ; le volume paraît sans nom d’auteur'
            ],
            [
              'Édition',
              'Leyde, Jan Maire, in-4. Édition originale : 78 pages pour le Discours, puis 413 pages pour les essais. Descartes reçoit 200 exemplaires pour toute rémunération.'
            ],
            [
              'Date de parution',
              '8 juin 1637 (fin de l’impression ; privilège français du 4 mai 1637)'
            ]
          ],
          sections: [
            'La Géométrie est le troisième et dernier essai du volume, après la Dioptrique et les Météores. C’est le seul ouvrage de mathématiques que Descartes ait publié. Le Livre premier occupe les pages 297 à 314 de l’édition originale et passe pour le texte où Descartes introduit les coordonnées dites cartésiennes. Il y traite notamment le problème de Pappus, présenté comme la naissance de la géométrie analytique.',
            'Descartes écrit en français plutôt qu’en latin, pour toucher ceux qui ne se servent que de leur raison naturelle. Une traduction latine de La Géométrie, accompagnée de notes de Florimond de Beaune, paraît du vivant de Descartes.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Bibliorare — Descartes, Discours de la méthode (Leyde, Jean Maire, 1637)',
              url: 'https://www.bibliorare.com/lot/134946/'
            },
            {
              title: 'Gazette Drouot — Descartes, Discours de la méthode (Leyde, 1637)',
              url: 'https://gazette-drouot.com/en/lots/13345563--c2-a7-descartes-rene---discours---'
            },
            {
              title: 'BibNum (OpenEdition) — Le Livre premier de La Géométrie de Descartes',
              url: 'https://journals.openedition.org/bibnum/635'
            },
            {
              title: 'Source Library — Descartes, Discours de la méthode et Essais (édition originale de 1637)',
              url: 'https://ficino.sourcelibrary.org/book/6953e52177f38f6761beffa2/page/6953e52277f38f6761beffaf'
            }
          ]
        }
      },
      {
        id: 'newton-principia',
        title: 'Principia (Philosophiae naturalis principia mathematica)',
        field: 'Isaac Newton · 1687',
        summary: 'Isaac Newton, Londres, 1687.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Philosophiae naturalis principia mathematica'
            ],
            [
              'Auteur',
              'Isaac Newton (1642-1727), édité par Edmond Halley'
            ],
            [
              'Édition',
              'Londres, « jussu Societatis Regiae ac typis Josephi Streater », in-4. Édition originale, imprimée par ordre de la Royal Society ; Halley en suit l’impression et en supporte le coût.'
            ],
            [
              'Date de parution',
              '1687 (le 5 juillet 1687, Halley annonce à Newton l’achèvement de l’impression)'
            ]
          ],
          sections: [
            'Les Principia exposent les trois lois du mouvement et la loi de la gravitation universelle, et résolvent le problème du mouvement des planètes. L’ouvrage établit aussi les bases mathématiques du mouvement des corps, ainsi que celui des fluides et l’effet des frottements.',
            'Le manuscrit, copié par Humphrey Newton, est conservé à la Royal Society. Le tirage de la première édition est petit : peut-être 250 exemplaires selon Bonhams. Une deuxième édition, très révisée avec la collaboration de Roger Cotes, paraît en 1713 et est considérée comme l’édition de référence.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Boston Public Library — Newton, Principia (Londres, 1687)',
              url: 'https://ark.digitalcommonwealth.org/ark:/50959/1n79hq60p'
            },
            {
              title: 'Cambridge Digital Library — Manuscrit des Principia (Royal Society MS/69)',
              url: 'https://cudl.lib.cam.ac.uk/view/MS-ROYALSOCIETY-00069'
            },
            {
              title: 'Université de Glasgow — Newton, Principia (Londres, 1687)',
              url: 'https://www.gla.ac.uk/myglasgow/archivespecialcollections/digitisedcollections/revolutionsinastronomy/sirisaacnewtonprincipia'
            },
            {
              title: 'Bonhams — Newton, Principia, première édition (1687)',
              url: 'https://www.bonhams.com/auction/22714/lot/165/newton-isaac-philosophiae-naturalis-principia-mathematica-first-edition-joseph-streater-1687'
            }
          ]
        }
      },
      {
        id: 'euler-introductio',
        title: 'Introductio in analysin infinitorum',
        field: 'Leonhard Euler · 1748',
        summary: 'Leonhard Euler, Lausanne, 1748.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Introductio in analysin infinitorum, auctore Leonhardo Eulero. Tomus primus [secundus]'
            ],
            [
              'Auteur',
              'Leonhard Euler (1707-1783)'
            ],
            [
              'Édition',
              'Lausanne, Marc-Michel Bousquet et associés, 2 volumes in-4, avec frontispice gravé, portrait du dédicataire Jean-Jacques Dortous de Mairan et 40 planches dépliantes. Édition originale.'
            ],
            [
              'Date de parution',
              '1748 (texte rédigé en 1745)'
            ]
          ],
          sections: [
            'Le premier tome rassemble les travaux d’Euler sur les séries infinies, les produits infinis et les fractions continues. Euler y fait de la fonction le concept central de l’analyse, introduit la notation f(x) et souligne le rôle fondamental du nombre e et de l’exponentielle.',
            'Le second tome porte sur la géométrie analytique et l’étude des courbes algébriques. Les bibliographes comparent le rôle de l’ouvrage pour l’analyse moderne à celui des Éléments d’Euclide pour la géométrie antique.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Euler Archive — E101 : Introductio in analysin infinitorum, volume 1',
              url: 'https://scholarlycommons.pacific.edu/euler-works/101/'
            },
            {
              title: 'Euler Archive — E102 : Introductio in analysin infinitorum, volume 2',
              url: 'https://scholarlycommons.pacific.edu/euler-works/102/'
            },
            {
              title: 'Bibliothèques numériques de la Défense (notice d’après la BnF) — Introductio in analysin infinitorum',
              url: 'https://bibliotheques-numeriques.defense.gouv.fr/impression/document/a2dbdb7c-4859-4d87-8b0d-88abc23df17c'
            },
            {
              title: 'Université de Kyoto — Introductio in analysin infinitorum (1748)',
              url: 'https://rmda.kulib.kyoto-u.ac.jp/en/item/rb00028899'
            },
            {
              title: 'Christie’s — Euler, Introductio in analysin infinitorum (Lausanne, 1748)',
              url: 'https://www.christies.com.cn/lot/lot-933528'
            }
          ]
        }
      },
      {
        id: 'gauss-disquisitiones',
        title: 'Disquisitiones arithmeticae',
        field: 'Carl Friedrich Gauss · 1801',
        summary: 'Carl Friedrich Gauss, Leipzig, 1801.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Disquisitiones arithmeticae, auctore Carolo Friderico Gauss'
            ],
            [
              'Auteur',
              'Carl Friedrich Gauss (1777-1855)'
            ],
            [
              'Édition',
              'Leipzig, « in commissis apud Gerh. Fleischer, jun. », in-8 (XVIII pages, 668 pages, 10 feuillets). Édition originale, en latin.'
            ],
            [
              'Date de parution',
              '1801 (la dédicace au duc de Brunswick est datée de juillet 1801)'
            ]
          ],
          sections: [
            'Gauss rédige l’ouvrage en 1798, à 21 ans, et le publie en 1801. Il comprend sept sections et 366 articles. Les trois premières rassemblent des résultats connus (congruences, théorème fondamental de l’arithmétique, racines primitives…) ; la section V, plus de la moitié du volume, est consacrée aux formes quadratiques.',
            'On y trouve la démonstration par Gauss de la loi de réciprocité quadratique, que ni Euler ni Legendre n’avaient obtenue, ainsi que la construction du polygone régulier à dix-sept côtés. Les typographes ayant mal compris ces mathématiques nouvelles, le volume contient un erratum de quatre pages et des feuillets de remplacement. Une seconde édition paraît en 1870, après la mort de Gauss ; la traduction anglaise d’Arthur Clarke est publiée en 1966.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Bibliothèque de l’ETH Zurich (swisscollections) — Disquisitiones arithmeticae (Leipzig, 1801)',
              url: 'https://swisscollections.k8s-001.unibas.ch/Record/991085527879705501'
            },
            {
              title: 'MacTutor (Université de St Andrews) — Gauss : Disquisitiones Arithmeticae',
              url: 'https://mathshistory.st-andrews.ac.uk/Extras/Gauss_Disquisitiones'
            },
            {
              title: 'Christie’s — Gauss, Disquisitiones arithmeticae (Leipzig, 1801)',
              url: 'https://onlineonly.christies.com.cn/s/printed-manuscript-americana-science/disquisitiones-arithmeticae-33/173673'
            },
            {
              title: 'Smithsonian Libraries — Disquisitiones arithmeticae',
              url: 'https://library.si.edu/digital-library/book/disquisitionesa00gaus'
            },
            {
              title: 'Wikipédia (anglais) — Disquisitiones Arithmeticae',
              url: 'https://en.wikipedia.org/wiki/Disquisitiones_Arithmeticae'
            }
          ]
        }
      },
      {
        id: 'cauchy-cours-d-analyse',
        title: 'Cours d’analyse de l’École royale polytechnique',
        field: 'Augustin-Louis Cauchy · 1821',
        summary: 'Augustin-Louis Cauchy, Paris, 1821.',
        lesson: {
          fiche: [
            [
              'Titre complet',
              'Cours d’analyse de l’École royale polytechnique ; Ire partie. Analyse algébrique'
            ],
            [
              'Auteur',
              'Augustin-Louis Cauchy (1789-1857)'
            ],
            [
              'Édition',
              'Paris, de l’Imprimerie royale, Debure frères, libraires du Roi et de la Bibliothèque du Roi. Édition originale.'
            ],
            [
              'Date de parution',
              '1821'
            ]
          ],
          sections: [
            'Ce livre est tiré de l’enseignement de Cauchy à l’École polytechnique. Le Cours d’analyse devait comprendre plusieurs parties, mais seule la première, l’Analyse algébrique, a été publiée ; on désigne donc par ce nom l’ouvrage entier.',
            'On y trouve des définitions de la limite et de la continuité d’une fonction. L’ouvrage est devenu très influent comme une des premières tentatives pour fonder l’analyse sur une base rigoureuse.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Internet Archive — Cauchy, Cours d’analyse (1821), exemplaire numérisé',
              url: 'https://archive.org/details/coursdanalysedel00cauc'
            },
            {
              title: 'Université de Lille — Œuvres complètes de Cauchy, 2e série, tome III (Cours d’analyse)',
              url: 'https://lillonum.univ-lille.fr/files/original/8673b36cd9bbcf5f58ebc81873b56b692ff29c1e.pdf'
            },
            {
              title: 'Société mathématique du Canada (Notes) — Taking a cue from Cauchy',
              url: 'https://notes.math.ca/en/article/taking-a-cue-from-cauchy/'
            },
            {
              title: 'Wikipédia (anglais) — Cours d’analyse',
              url: 'https://en.wikipedia.org/wiki/Cours_d%27analyse'
            }
          ]
        }
      },
      {
        id: 'whitehead-russell-principia-mathematica',
        title: 'Principia Mathematica',
        field: 'Alfred North Whitehead et Bertrand Russell · 1910-1913',
        summary: 'Alfred North Whitehead et Bertrand Russell, Cambridge, 1910-1913.',
        lesson: {
          fiche: [
            [
              'Titre',
              'Principia Mathematica'
            ],
            [
              'Auteurs',
              'Alfred North Whitehead (1861-1947) et Bertrand Russell (1872-1970)'
            ],
            [
              'Édition',
              'Cambridge, at the University Press, 3 volumes grand in-8. Édition originale. Tirage : 750 exemplaires du premier volume, réduit à 500 pour les volumes II et III.'
            ],
            [
              'Date de parution',
              'Volume I : 1910 ; volume II : 1912 ; volume III : 1913 (seconde édition : 1925 pour le volume I, 1927 pour les volumes II et III)'
            ]
          ],
          sections: [
            'Les Principia Mathematica sont un ouvrage sur les fondements des mathématiques. Les auteurs y tentent de déduire l’ensemble des mathématiques d’un petit nombre d’idées primitives et de principes d’inférence logique, à l’aide d’une notation symbolique très précise. L’ouvrage fait suite aux Principles of Mathematics de Russell (1903).',
            'Les auteurs n’ont pas atteint pleinement leur objectif, certaines de leurs théories et axiomes s’étant révélés insatisfaisants. Mais ces échecs ont stimulé la recherche, et l’ouvrage a profondément marqué la logique mathématique, la théorie des ensembles et la philosophie analytique.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Project Gutenberg — Principia Mathematica, vol. 1 (Cambridge, 1910-1913)',
              url: 'https://www.gutenberg.org/ebooks/78050'
            },
            {
              title: 'Christie’s — Whitehead et Russell, Principia mathematica (Cambridge, 1910-1913)',
              url: 'https://onlineonly.christies.com.cn/s/valuable-books-manuscripts/alfred-north-whitehead-1861-1947-bertrand-russell-1872-1970-152/93457'
            },
            {
              title: 'History of Information — Russell et Whitehead, Principia Mathematica',
              url: 'https://historyofinformation.com/detail.php?id=1729'
            }
          ]
        }
      },
      {
        id: 'bourbaki-elements-de-mathematique',
        title: 'Éléments de mathématique',
        field: 'Nicolas Bourbaki · 1939',
        summary: 'Nicolas Bourbaki, Paris, 1939.',
        lesson: {
          fiche: [
            [
              'Titre',
              'Éléments de mathématique (« mathématique » est écrit volontairement au singulier)'
            ],
            [
              'Auteur',
              'Nicolas Bourbaki, pseudonyme collectif d’un groupe de mathématiciens, principalement français, dont Henri Cartan, Claude Chevalley, Jean Dieudonné et André Weil'
            ],
            [
              'Édition',
              'Paris, Hermann, collection « Actualités scientifiques et industrielles ». Le premier volume paru est le fascicule de résultats de la Théorie des ensembles (ASI 846).'
            ],
            [
              'Date de parution',
              '1939 (début de la publication)'
            ]
          ],
          sections: [
            'Les Éléments de mathématique sont un traité qui vise à présenter les mathématiques de façon rigoureuse et systématique à partir de leurs fondements. Le livre I, Théorie des ensembles, ouvre le traité ; l’ouvrage est composé de dix livres, divisés en chapitres. Le titre rend hommage à Euclide, et le singulier exprime l’idée de rétablir l’unité des mathématiques.',
            'Les éditions Hermann reçoivent le projet en 1937, auprès de leur directeur Enrique Freymann, et publient dès 1939 les premiers fascicules sans indiquer l’identité des rédacteurs. Les volumes ne sont pas parus dans l’ordre du traité : le premier à paraître est un fascicule de résultats, c’est-à-dire des définitions et des énoncés sans démonstration.'
          ],
          sourcesHeading: 'Notices bibliographiques',
          sources: [
            {
              title: 'Bibliothèque nationale de France — Communiqué : archives de Nicolas Bourbaki (éditions Hermann)',
              url: 'https://www.bnf.fr/sites/default/files/2018-11/cp_bourbaki.pdf'
            },
            {
              title: 'Institut Élie Cartan de Lorraine — Premières éditions françaises des Éléments de mathématique',
              url: 'https://dev-iecl.univ-lorraine.fr/wp-content/uploads/2021/04/BOURBAKI_depouillement_chapitre_premieres_editions_fr_des_elements_de_mathematique_par_Nicolas_Bourbaki.pdf'
            },
            {
              title: 'Springer — Bourbaki, Théorie des ensembles (réimpression de l’édition de 1970)',
              url: 'https://link.springer.com/10.1007/978-3-540-34035-5'
            },
            {
              title: 'LibraryThing — Nicolas Bourbaki',
              url: 'https://www.librarything.com/author/bourbakinicolas'
            }
          ]
        }
      }
    ]
  },

{
  id: 'equations-differentielles',
  title: 'Les équations différentielles',
  note: 'Six chapitres progressifs consacrés aux équations différentielles ordinaires : vocabulaire et problèmes de Cauchy, équations du premier ordre, modèles de croissance et méthodes numériques, équations linéaires du second ordre, oscillateurs et applications physiques, puis systèmes différentiels et transformée de Laplace. Les méthodes présentées s’appliquent sous les hypothèses précisées dans chaque chapitre ; une formule de solution ne dispense pas de vérifier le domaine de validité et les conditions initiales.',
  chapters: [
    {
      id: 'fondements-equations-differentielles',
      title: 'Fondements : définition, ordre et problèmes de Cauchy',
      field: 'Mathématiques · Équations différentielles ordinaires · Fondements',
      summary: 'Définir une équation différentielle, reconnaître son ordre, distinguer solution générale et solution particulière, et comprendre le rôle des conditions initiales ainsi que des théorèmes d’existence et d’unicité.',
      lesson: {
        sections: [
          'Une équation différentielle est une relation qui met en jeu une fonction inconnue et une ou plusieurs de ses dérivées. Pour une fonction y dépendant d’une variable indépendante t, une équation peut par exemple relier y, y′ et t. Résoudre l’équation signifie déterminer une fonction qui satisfait cette relation sur un intervalle. Il ne s’agit donc pas de trouver un nombre isolé, mais une fonction entière. Une équation différentielle ordinaire (EDO) ne comporte qu’une variable indépendante ; une équation aux dérivées partielles comporte plusieurs variables indépendantes et relève d’un cadre distinct.',
          'L’ordre d’une EDO est l’ordre de la dérivée la plus élevée qui apparaît. Ainsi, y′ + 3y = 0 est du premier ordre, tandis que y″ − 4y′ + 4y = 0 est du second ordre. Le degré, lorsqu’il est défini, concerne la puissance de la dérivée d’ordre le plus élevé après élimination des éventuels dénominateurs et radicaux portant sur les dérivées ; il ne doit pas être confondu avec l’ordre. Une équation est linéaire si la fonction inconnue et ses dérivées apparaissent à la puissance 1, sans être multipliées entre elles, avec des coefficients qui ne dépendent que de la variable indépendante. Par exemple, y′ + p(t)y = q(t) est linéaire, alors que y′ = y² est non linéaire.',
          'Une solution générale contient habituellement autant de constantes arbitraires que l’ordre de l’équation, dans le cadre régulier d’une EDO ordinaire résolue. Une solution particulière est obtenue en fixant ces constantes à l’aide de données supplémentaires. Pour une équation du premier ordre, une condition initiale y(t₀) = y₀ sélectionne souvent une courbe de la famille générale. Pour une équation du second ordre, il faut généralement deux conditions indépendantes, par exemple y(t₀) et y′(t₀). Ces données forment un problème de Cauchy, aussi appelé problème à valeur initiale.',
          'L’existence et l’unicité ne sont pas automatiques pour toute équation. Pour une équation explicite y′ = f(t,y), une condition suffisante classique est que f et sa dérivée partielle par rapport à y soient continues dans un voisinage du point initial ; le théorème de Picard-Lindelöf garantit alors une solution locale unique. Cette condition est suffisante, mais pas nécessaire. Si les hypothèses échouent, il faut examiner le problème précisément : il peut ne pas avoir de solution, en avoir plusieurs, ou tout de même en avoir une unique. Il faut également distinguer existence locale et prolongement global sur tout l’intervalle souhaité.',
          'La vérification d’une solution est une étape essentielle. On dérive la fonction proposée, on remplace la fonction et ses dérivées dans l’équation, puis on vérifie l’égalité. On contrôle séparément les conditions initiales et le domaine où les expressions sont définies. Cette démarche permet de détecter une constante oubliée, une erreur de signe ou une solution qui ne satisfait qu’une partie du problème.'
        ],
        formula: {
          label: 'FORME GÉNÉRALE D’UNE EDO DU PREMIER ORDRE',
          text: 'y′ = f(t, y)'
        },
        example: {
          statement: 'Résoudre y′ = 2t avec la condition initiale y(0) = 3, puis vérifier la solution.',
          calculation: 'On intègre : y(t) = ∫2t dt = t² + C. La condition y(0) = 3 donne 0 + C = 3, donc C = 3. La dérivée de y(t) = t² + 3 vaut y′(t) = 2t.',
          answer: 'La solution du problème de Cauchy est y(t) = t² + 3. Elle vérifie l’équation puisque y′ = 2t, et la condition initiale puisque y(0) = 3.'
        },
        exercise: {
          question: 'Quel nombre de conditions initiales indépendantes faut-il généralement pour déterminer une solution particulière d’une EDO linéaire du second ordre ?',
          answer: 'Deux conditions indépendantes sont généralement nécessaires, par exemple y(t₀) et y′(t₀), sous réserve que le problème soit bien posé.'
        },
        exercises: [
          {
            question: 'Quel est l’ordre de l’équation y‴ + 2y′ − y = 0 ?',
            answer: 'L’ordre est 3, car la dérivée d’ordre le plus élevé est y‴.'
          },
          {
            question: 'L’équation y′ + t²y = cos(t) est-elle linéaire ?',
            answer: 'Oui. Elle est de la forme y′ + p(t)y = q(t), avec p(t) = t² et q(t) = cos(t).'
          },
          {
            question: 'Pourquoi une condition initiale est-elle utile ?',
            answer: 'Elle permet de sélectionner, parmi les solutions possibles de l’équation, celle qui correspond à la valeur observée ou imposée au temps initial.'
          }
        ],
        equationDetails: [
          {
            title: 'Équation différentielle du premier ordre',
            formula: 'y′ = f(t, y)',
            explanation: 'Cette écriture explicite indique que la pente de la solution au point (t,y) est déterminée par f. Une courbe solution doit avoir en chaque point une pente égale à la valeur de f en ce point.',
            parameters: 't : variable indépendante ; y(t) : fonction inconnue ; y′(t) : dérivée de y par rapport à t ; f : fonction prescrivant la pente.',
            example: 'Pour y′ = 2t, la fonction y(t) = t² + 3 possède bien la dérivée 2t.',
            result: 'La relation est satisfaite sur tout intervalle réel.'
          },
          {
            title: 'Problème de Cauchy',
            formula: 'y′ = f(t, y),  y(t₀) = y₀',
            explanation: 'L’équation décrit l’évolution et la condition initiale fixe la valeur de la solution à l’instant t₀. L’existence et l’unicité dépendent des propriétés de f dans un voisinage du point initial.',
            parameters: 't₀ : valeur initiale de la variable indépendante ; y₀ : valeur initiale de la fonction ; f : second membre de l’EDO.',
            example: 'y′ = 2t avec y(0) = 3 conduit à y(t) = t² + 3.',
            result: 'Une solution particulière est déterminée dans le domaine où le problème possède une solution unique.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Calculus Volume 2, 4.1 Basics of Differential Equations',
            url: 'https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations'
          },
          {
            title: 'MIT OpenCourseWare — 18.03SC Differential Equations, Fall 2011',
            url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/'
          },
          {
            title: 'University of Oxford — A1: Differential Equations 1 (2024–25)',
            url: 'https://courses.maths.ox.ac.uk/course/view.php?id=5511'
          }
        ]
      }
    },
    {
      id: 'equations-premier-ordre',
      title: 'Équations différentielles du premier ordre',
      field: 'Mathématiques · EDO · Séparation des variables et équations linéaires',
      summary: 'Résoudre les équations à variables séparables et les équations linéaires par facteur intégrant, en tenant compte des solutions constantes et des conditions initiales.',
      lesson: {
        sections: [
          'Une équation du premier ordre est dite à variables séparables lorsqu’elle peut s’écrire y′ = g(t)h(y). Lorsque h(y) n’est pas nulle, on sépare les variables sous la forme dy/h(y) = g(t)dt, puis on intègre les deux membres. Il faut toutefois commencer par rechercher les valeurs constantes y = y* telles que h(y*) = 0 : elles peuvent fournir des solutions d’équilibre qui seraient perdues si l’on divisait directement par h(y). Après intégration, on applique les conditions initiales et on précise l’intervalle de validité.',
          'La méthode de séparation conduit souvent à une relation implicite entre t et y. Il n’est pas toujours possible, ni nécessaire, d’isoler y à l’aide de fonctions élémentaires. Une solution implicite reste valable si elle définit une fonction suffisamment régulière et satisfait l’équation sur l’intervalle considéré. Les étapes de calcul doivent conserver les constantes d’intégration et respecter les restrictions de domaine, notamment lorsqu’un logarithme ou une division apparaît.',
          'Une EDO linéaire du premier ordre se met sous la forme standard y′ + p(t)y = q(t). On construit le facteur intégrant μ(t) = exp(∫p(t)dt). En multipliant l’équation par μ, le membre de gauche devient la dérivée du produit μy : (μy)′ = μq. Il suffit alors d’intégrer, puis de diviser par μ, qui est strictement positif lorsqu’il est défini comme une exponentielle réelle. Cette méthode s’applique sur un intervalle où p et q sont continues.',
          'La séparation des variables et le facteur intégrant répondent à des formes différentes. Il faut d’abord reconnaître la structure de l’équation plutôt que choisir une méthode au hasard. Certaines équations peuvent être traitées par plusieurs techniques, tandis que d’autres exigent des substitutions ou des méthodes plus avancées. Il n’existe pas de méthode élémentaire universelle qui résout toutes les EDO du premier ordre.',
          'Les modèles de décroissance et de relaxation conduisent fréquemment à une équation linéaire du type y′ + ky = b, où k est constant. La solution combine un régime transitoire exponentiel et une valeur d’équilibre b/k lorsque k est non nul. Cette lecture permet de comprendre le comportement à long terme sans se limiter à la manipulation algébrique.'
        ],
        formula: {
          label: 'FACTEUR INTÉGRANT',
          text: 'μ(t) = exp(∫p(t)dt),  y′ + p(t)y = q(t)'
        },
        example: {
          statement: 'Résoudre y′ + 2y = 4 avec y(0) = 1.',
          calculation: 'Ici p(t) = 2 et q(t) = 4. Le facteur intégrant est μ(t) = e^(2t). Ainsi (e^(2t)y)′ = 4e^(2t). En intégrant, e^(2t)y = 2e^(2t) + C, donc y = 2 + Ce^(−2t). Avec y(0) = 1, on obtient C = −1.',
          answer: 'La solution est y(t) = 2 − e^(−2t). Elle vérifie y(0) = 1 et tend vers 2 lorsque t tend vers +∞.'
        },
        exercise: {
          question: 'Quelle est la première précaution à prendre avant de séparer les variables dans y′ = g(t)h(y) ?',
          answer: 'Rechercher les solutions constantes h(y) = 0, car une division par h(y) pourrait les éliminer.'
        },
        exercises: [
          {
            question: 'Résoudre y′ = 3t² avec y(0) = 2.',
            answer: 'Une intégration donne y = t³ + C. La condition initiale impose C = 2, donc y(t) = t³ + 2.'
          },
          {
            question: 'Quel facteur intégrant convient à y′ + 5y = q(t) ?',
            answer: 'μ(t) = e^(5t), car μ(t) = exp(∫5dt).'
          },
          {
            question: 'Résoudre y′ = −3y avec y(0) = 4.',
            answer: 'La séparation donne dy/y = −3dt, donc y = Ce^(−3t). La condition initiale impose C = 4 : y(t) = 4e^(−3t).'
          }
        ],
        equationDetails: [
          {
            title: 'Séparation des variables',
            formula: 'y′ = g(t)h(y),  dy/h(y) = g(t)dt',
            explanation: 'La méthode sépare les dépendances en t et en y afin d’intégrer chaque côté. Les solutions constantes issues de h(y) = 0 doivent être examinées à part avant toute division.',
            parameters: 't : variable indépendante ; y : fonction inconnue ; g : fonction de t ; h : fonction de y.',
            example: 'Pour y′ = ty et y ≠ 0 : dy/y = tdt, donc ln|y| = t²/2 + C.',
            result: 'y(t) = C₁ exp(t²/2), avec la solution nulle y(t) = 0 également incluse lorsque C₁ = 0.'
          },
          {
            title: 'Facteur intégrant d’une équation linéaire',
            formula: 'μ(t) = exp(∫p(t)dt),  y(t) = [∫μ(t)q(t)dt + C]/μ(t)',
            explanation: 'Le facteur intégrant transforme le membre de gauche en dérivée d’un produit. La formule est valable sur un intervalle où les coefficients sont continus.',
            parameters: 'p(t), q(t) : coefficients connus ; μ(t) : facteur intégrant ; C : constante déterminée par une condition initiale.',
            example: 'Pour y′ + 2y = 4, μ = e^(2t), puis (e^(2t)y)′ = 4e^(2t).',
            result: 'y(t) = 2 + Ce^(−2t). Avec y(0) = 1, y(t) = 2 − e^(−2t).'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Calculus Volume 2, 4.3 Separable Equations',
            url: 'https://openstax.org/books/calculus-volume-2/pages/4-3-separable-equations'
          },
          {
            title: 'OpenStax — Calculus Volume 2, 4.5 First-Order Linear Equations',
            url: 'https://openstax.org/books/calculus-volume-2/pages/4-5-first-order-linear-equations'
          },
          {
            title: 'MIT OpenCourseWare — 18.03 Differential Equations, Readings',
            url: 'https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/pages/readings/'
          }
        ]
      }
    },
    {
      id: 'modelisation-et-methodes-numeriques',
      title: 'Modélisation, croissance et méthodes numériques',
      field: 'Mathématiques appliquées · Modèles différentiels · Approximation numérique',
      summary: 'Construire des modèles de croissance, de décroissance et de saturation, interpréter les équilibres et approcher numériquement une solution lorsque la résolution exacte est difficile.',
      lesson: {
        sections: [
          'Une EDO sert à traduire une loi d’évolution locale. Si la vitesse de variation d’une quantité y est proportionnelle à cette quantité, le modèle est y′ = ky. Sa solution est exponentielle : y(t) = y₀e^(kt). Pour k positif, la quantité augmente ; pour k négatif, elle décroît. Le paramètre k a l’unité inverse de celle du temps. Le modèle exponentiel est utile sur des intervalles où l’hypothèse de proportionnalité reste pertinente, mais il ne décrit pas nécessairement les contraintes à long terme d’une population ou d’une ressource.',
          'La loi logistique ajoute une capacité limite K : y′ = ry(1 − y/K), avec r positif et K positif. Les équilibres sont y = 0 et y = K. Lorsque la quantité est comprise entre 0 et K, le taux de croissance est positif ; au-dessus de K, le modèle prédit une diminution. La croissance ralentit à mesure que y approche K. Ce modèle constitue une idéalisation : une population réelle peut subir des variations de ressources, de structure d’âge, de migration et d’environnement qui ne sont pas représentées par cette équation.',
          'Les équations différentielles apparaissent aussi dans les phénomènes de refroidissement, de mélange et de relaxation. Une loi de refroidissement de Newton, sous une température ambiante constante Tₐ et un coefficient positif k, s’écrit T′ = −k(T − Tₐ). La différence entre la température du corps et celle du milieu décroît exponentiellement. Le modèle suppose notamment que le coefficient d’échange et la température ambiante restent suffisamment constants.',
          'Quand aucune solution analytique simple n’est disponible, une méthode numérique permet d’estimer la trajectoire. La méthode d’Euler utilise la pente au début de chaque pas : y(n+1) = y(n) + h f(t(n), y(n)), et t(n+1) = t(n) + h. On répète cette opération à partir de la condition initiale. Le pas h contrôle la finesse du calcul : le diminuer améliore souvent l’approximation dans un régime régulier, mais augmente le nombre de calculs et ne garantit pas à lui seul la stabilité ou l’exactitude.',
          'L’erreur numérique dépend de la méthode, du pas et du comportement de la solution. Pour Euler explicite, l’erreur globale est généralement d’ordre 1 en h sur un intervalle régulier : lorsque h est divisé par 2, l’erreur est souvent approximativement divisée par 2 dans le régime asymptotique. Cette observation ne remplace pas une étude de convergence. Pour les calculs scientifiques, on compare souvent plusieurs pas, on contrôle les unités et on confronte si possible le résultat numérique à une solution exacte ou à une méthode plus précise.'
        ],
        formula: {
          label: 'MÉTHODE D’EULER EXPLICITE',
          text: 'y(n+1) = y(n) + h f(t(n), y(n))'
        },
        example: {
          statement: 'Approcher la solution de y′ = −y avec y(0) = 1 par la méthode d’Euler, en utilisant un pas h = 0,1, jusqu’à t = 0,2.',
          calculation: 'Au départ, t₀ = 0 et y₀ = 1. La pente vaut f(0,1) = −1, donc y₁ = 1 + 0,1 × (−1) = 0,9. Au deuxième pas, la pente vaut −0,9, donc y₂ = 0,9 + 0,1 × (−0,9) = 0,81.',
          answer: 'L’approximation d’Euler donne y(0,2) ≈ 0,81. La solution exacte est e^(−0,2) ≈ 0,8187 ; cet écart illustre l’erreur d’approximation numérique.'
        },
        exercise: {
          question: 'Dans la méthode d’Euler explicite, que représente le pas h ?',
          answer: 'C’est l’incrément de la variable indépendante entre deux approximations successives.'
        },
        exercises: [
          {
            question: 'Pour y′ = 0,2y, le taux k est-il associé à une croissance ou à une décroissance ?',
            answer: 'À une croissance exponentielle, car k est positif.'
          },
          {
            question: 'Quels sont les équilibres du modèle logistique y′ = ry(1 − y/K) ?',
            answer: 'Les équilibres sont y = 0 et y = K, car le second membre s’annule pour ces deux valeurs.'
          },
          {
            question: 'Avec Euler, y′ = 2t, y(0) = 0 et h = 0,5, quelle est l’approximation y(0,5) ?',
            answer: 'y₁ = 0 + 0,5 × 0 = 0. La pente initiale est nulle ; l’approximation au premier pas est donc 0, alors que la solution exacte donne 0,125.'
          }
        ],
        equationDetails: [
          {
            title: 'Croissance ou décroissance exponentielle',
            formula: 'y′ = ky,  y(t) = y₀e^(kt)',
            explanation: 'Le taux instantané de variation est proportionnel à la quantité présente. Le signe de k détermine le sens de l’évolution, et la solution suppose k constant.',
            parameters: 'y(t) : quantité à l’instant t ; y₀ : quantité initiale ; k : taux constant (unité inverse du temps) ; t : temps.',
            example: 'Avec y₀ = 100 et k = 0,03 par an, après 1 an : y(1) = 100e^0,03.',
            result: 'y(1) ≈ 103,05. La valeur est une prédiction du modèle exponentiel.'
          },
          {
            title: 'Équation logistique',
            formula: 'y′ = ry(1 − y/K)',
            explanation: 'Le taux de croissance relatif diminue avec y et s’annule à la capacité limite K. Les deux solutions d’équilibre sont 0 et K. Le modèle est une approximation déterministe à paramètres constants.',
            parameters: 'r : taux intrinsèque de croissance ; K : capacité limite ; y : quantité modélisée.',
            example: 'Si r = 0,2, K = 1000 et y = 500, alors y′ = 0,2 × 500 × (1 − 0,5).',
            result: 'y′ = 50 unités de quantité par unité de temps.'
          },
          {
            title: 'Méthode d’Euler explicite',
            formula: 'y(n+1) = y(n) + h f(t(n), y(n))',
            explanation: 'La méthode remplace localement la courbe par sa tangente sur un petit intervalle. Elle fournit une approximation et non une identité exacte.',
            parameters: 'h : pas ; t(n) : temps au pas n ; y(n) : approximation de la solution ; f : second membre de l’EDO.',
            example: 'Pour y′ = −y, y₀ = 1 et h = 0,1 : y₁ = 1 + 0,1(−1) = 0,9.',
            result: 'Après deux pas, y₂ = 0,81 à t = 0,2.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Calculus Volume 2, 4.2 Direction Fields and Numerical Methods',
            url: 'https://openstax.org/books/calculus-volume-2/pages/4-2-direction-fields-and-numerical-methods'
          },
          {
            title: 'OpenStax — Calculus Volume 2, 4.4 The Logistic Equation',
            url: 'https://openstax.org/books/calculus-volume-2/pages/4-4-the-logistic-equation'
          },
          {
            title: 'MIT OpenCourseWare — Differential Equations, Unit I: First Order Differential Equations',
            url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/'
          }
        ]
      }
    },
    {
      id: 'equations-lineaires-second-ordre',
      title: 'Équations linéaires du second ordre',
      field: 'Mathématiques · EDO linéaires · Équation caractéristique',
      summary: 'Résoudre les équations linéaires homogènes à coefficients constants, distinguer les cas de racines réelles distinctes, doubles ou complexes, puis traiter certains seconds membres simples.',
      lesson: {
        sections: [
          'Une équation linéaire du second ordre à coefficients constants s’écrit ay″ + by′ + cy = g(t), avec a non nul et a, b, c constants. Elle est homogène lorsque g(t) = 0 et non homogène dans le cas contraire. Pour l’équation homogène, le principe de superposition affirme qu’une combinaison linéaire de solutions est encore une solution. La solution générale nécessite deux solutions linéairement indépendantes, ce qui reflète l’ordre 2 de l’équation.',
          'Pour une équation homogène à coefficients constants, on cherche une solution de la forme y = e^(rt). En substituant, on obtient l’équation caractéristique ar² + br + c = 0. Si elle possède deux racines réelles distinctes r₁ et r₂, la solution générale est y = C₁e^(r₁t) + C₂e^(r₂t). Si la racine réelle r est double, la solution générale devient y = (C₁ + C₂t)e^(rt). Si les racines sont α ± iβ, avec β non nul, une base réelle de solutions est e^(αt)cos(βt) et e^(αt)sin(βt).',
          'Les conditions initiales déterminent les constantes C₁ et C₂. On calcule d’abord y′, puis on remplace t par la valeur initiale dans y et y′. Cela donne un système de deux équations algébriques. Il faut vérifier que les deux fonctions fondamentales sont indépendantes ; dans le cas des racines distinctes ou complexes conjuguées, cette indépendance est garantie par les formes usuelles présentées.',
          'Pour une équation non homogène, la solution générale s’écrit y = y_h + y_p, où y_h est la solution générale de l’équation homogène associée et y_p une solution particulière de l’équation complète. Lorsque g(t) est une combinaison de polynômes, d’exponentielles ou de fonctions sinusoïdales, la méthode des coefficients indéterminés consiste à proposer une forme adaptée pour y_p, puis à déterminer ses coefficients par substitution. Si la forme proposée recoupe une solution homogène, il faut la multiplier par une puissance suffisante de t afin d’obtenir une forme indépendante.',
          'La méthode des coefficients indéterminés ne s’applique pas à un second membre arbitraire. La variation des constantes fournit une méthode plus générale pour les équations linéaires, sous des hypothèses de régularité. Dans tous les cas, on contrôle la solution en la substituant dans l’équation non homogène, puis on applique les conditions initiales ou aux limites.'
        ],
        formula: {
          label: 'ÉQUATION CARACTÉRISTIQUE',
          text: 'ar² + br + c = 0'
        },
        example: {
          statement: 'Résoudre y″ − 3y′ + 2y = 0 avec y(0) = 1 et y′(0) = 0.',
          calculation: 'L’équation caractéristique est r² − 3r + 2 = 0, soit (r − 1)(r − 2) = 0. Les racines sont 1 et 2, donc y = C₁e^t + C₂e^(2t). La première condition donne C₁ + C₂ = 1. La dérivée vaut y′ = C₁e^t + 2C₂e^(2t), donc la seconde donne C₁ + 2C₂ = 0. On obtient C₂ = −1 et C₁ = 2.',
          answer: 'La solution est y(t) = 2e^t − e^(2t). Elle vérifie y(0) = 1 et y′(0) = 0.'
        },
        exercise: {
          question: 'Quelle forme prend la solution générale lorsque l’équation caractéristique possède une racine réelle double r ?',
          answer: 'y(t) = (C₁ + C₂t)e^(rt).'
        },
        exercises: [
          {
            question: 'Résoudre y″ − 5y′ + 6y = 0.',
            answer: 'L’équation caractéristique r² − 5r + 6 = 0 possède les racines 2 et 3. Donc y(t) = C₁e^(2t) + C₂e^(3t).'
          },
          {
            question: 'Quel type de solution obtient-on si les racines sont 1 ± 2i ?',
            answer: 'y(t) = e^t[C₁cos(2t) + C₂sin(2t)].'
          },
          {
            question: 'Quelle décomposition utilise-t-on pour résoudre une équation linéaire non homogène ?',
            answer: 'On écrit la solution générale comme la somme d’une solution générale de l’équation homogène associée et d’une solution particulière de l’équation complète : y = y_h + y_p.'
          }
        ],
        equationDetails: [
          {
            title: 'Équation caractéristique',
            formula: 'ar² + br + c = 0',
            explanation: 'Elle est obtenue en substituant y = e^(rt) dans l’équation homogène ay″ + by′ + cy = 0. Ses racines déterminent la forme de la solution générale.',
            parameters: 'a, b, c : coefficients constants avec a ≠ 0 ; r : racine caractéristique ; t : variable indépendante.',
            example: 'Pour y″ − 3y′ + 2y = 0, l’équation caractéristique est r² − 3r + 2 = 0.',
            result: 'Les racines sont r₁ = 1 et r₂ = 2, d’où y = C₁e^t + C₂e^(2t).'
          },
          {
            title: 'Racines complexes conjuguées',
            formula: 'r = α ± iβ,  y(t) = e^(αt)[C₁cos(βt) + C₂sin(βt)]',
            explanation: 'Les deux solutions exponentielles complexes conjuguées peuvent être recombinées en deux solutions réelles indépendantes. Le facteur exponentiel règle l’amplitude et les fonctions trigonométriques décrivent l’oscillation.',
            parameters: 'α : partie réelle ; β : partie imaginaire positive ; C₁, C₂ : constantes réelles.',
            example: 'Pour y″ + 2y′ + 5y = 0, les racines sont −1 ± 2i.',
            result: 'y(t) = e^(−t)[C₁cos(2t) + C₂sin(2t)].'
          },
          {
            title: 'Superposition pour une équation non homogène',
            formula: 'y = y_h + y_p',
            explanation: 'La différence entre deux solutions de la même équation non homogène satisfait l’équation homogène associée. Toute solution s’obtient donc en ajoutant une solution particulière à la famille homogène.',
            parameters: 'y_h : solution générale de l’équation homogène associée ; y_p : une solution particulière de l’équation complète.',
            example: 'Pour y″ − y = 1, une solution particulière constante est y_p = −1.',
            result: 'La solution générale est y(t) = C₁e^t + C₂e^(−t) − 1.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Calculus Volume 3, 7.1 Second-Order Linear Equations',
            url: 'https://openstax.org/books/calculus-volume-3/pages/7-1-second-order-linear-equations'
          },
          {
            title: 'OpenStax — Calculus Volume 3, Chapter 7 Key Concepts',
            url: 'https://openstax.org/books/calculus-volume-3/pages/7-key-concepts'
          },
          {
            title: 'MIT OpenCourseWare — 18.03SC Differential Equations, Unit II: Second Order Constant Coefficient Linear Equations',
            url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/'
          }
        ]
      }
    },
    {
      id: 'oscillateurs-et-applications-physiques',
      title: 'Oscillateurs et applications physiques',
      field: 'Physique mathématique · Oscillations libres, amorties et forcées',
      summary: 'Relier les EDO du second ordre à la mécanique et aux circuits RLC, distinguer oscillations libres, amortissement, excitation extérieure et résonance.',
      lesson: {
        sections: [
          'La deuxième loi de Newton permet de construire des équations différentielles du mouvement. Pour une masse m attachée à un ressort idéal de raideur k, si x mesure l’écart à la position d’équilibre et si les frottements sont négligés, la force de rappel vaut −kx. L’équation du mouvement est alors mx″ + kx = 0. La solution est sinusoïdale : le système oscille autour de l’équilibre avec une pulsation propre ω₀ = √(k/m). Cette fréquence caractérise le modèle idéal non amorti.',
          'Un amortissement visqueux linéaire ajoute une force opposée à la vitesse, modélisée par −cx′ avec c positif. L’équation du mouvement est alors mx″ + cx′ + kx = 0. Le discriminant du polynôme caractéristique distingue trois régimes : sous-amorti lorsque c² < 4mk, critique lorsque c² = 4mk, et sur-amorti lorsque c² > 4mk. Dans le régime sous-amorti, le mouvement oscille avec une amplitude décroissante ; dans les deux autres régimes, le retour à l’équilibre ne présente pas d’oscillation libre.',
          'Une force extérieure F(t) conduit à mx″ + cx′ + kx = F(t). La réponse combine un régime transitoire, associé à l’équation homogène, et une réponse forcée liée à l’excitation. Pour une excitation sinusoïdale, le régime permanent dépend de la fréquence d’excitation. L’amplitude peut devenir importante lorsque cette fréquence se rapproche d’une fréquence de résonance ; l’amortissement limite généralement le pic. La résonance réelle dépend des paramètres et ne doit pas être confondue systématiquement avec la pulsation propre non amortie.',
          'Les circuits RLC série conduisent à une équation de même structure. En notant q(t) la charge du condensateur, L l’inductance, R la résistance et C la capacité, la loi des mailles donne Lq″ + Rq′ + q/C = E(t). Le courant est i(t) = q′(t). Les termes représentent respectivement les effets inductif, résistif et capacitif. Cette analogie mathématique permet de transférer les méthodes de résolution des oscillateurs mécaniques aux circuits électriques, tout en respectant les unités et la signification physique de chaque paramètre.',
          'La modélisation physique exige de préciser les hypothèses : petites déformations pour un ressort linéaire, frottement proportionnel à la vitesse dans le modèle visqueux, composants idéalisés et paramètres constants dans le circuit RLC. Si ces hypothèses ne sont pas satisfaites, l’équation doit être adaptée. Une solution mathématique n’est interprétable physiquement qu’après vérification des conditions initiales, des unités et du domaine de validité du modèle.'
        ],
        formula: {
          label: 'OSCILLATEUR MÉCANIQUE AMORTI ET FORCÉ',
          text: 'mx″ + cx′ + kx = F(t)'
        },
        example: {
          statement: 'Un oscillateur non amorti possède une masse m = 2 kg et une raideur k = 18 N/m. Déterminer sa pulsation propre et sa période.',
          calculation: 'ω₀ = √(k/m) = √(18/2) = √9 = 3 rad/s. La période vaut T = 2π/ω₀ = 2π/3 s.',
          answer: 'La pulsation propre est ω₀ = 3 rad/s et la période vaut T = 2π/3 ≈ 2,09 s.'
        },
        exercise: {
          question: 'Quel terme de l’équation mx″ + cx′ + kx = F(t) représente l’amortissement visqueux ?',
          answer: 'Le terme cx′, qui modélise une force proportionnelle à la vitesse et opposée au mouvement.'
        },
        exercises: [
          {
            question: 'Pour m = 1 kg et k = 25 N/m, quelle est la pulsation propre de l’oscillateur non amorti ?',
            answer: 'ω₀ = √(k/m) = √25 = 5 rad/s.'
          },
          {
            question: 'Un oscillateur est-il sous-amorti si c² < 4mk ?',
            answer: 'Oui. Les racines caractéristiques sont complexes conjuguées et le mouvement libre est oscillant avec une amplitude décroissante.'
          },
          {
            question: 'Dans un circuit RLC série, quelle grandeur est la dérivée de la charge q(t) ?',
            answer: 'Le courant i(t) = q′(t).'
          }
        ],
        equationDetails: [
          {
            title: 'Oscillateur harmonique non amorti',
            formula: 'mx″ + kx = 0,  ω₀ = √(k/m)',
            explanation: 'La force de rappel du ressort est proportionnelle au déplacement et dirigée vers l’équilibre. Le mouvement idéal est périodique et conserve son énergie mécanique.',
            parameters: 'm : masse (kg) ; k : raideur (N/m) ; x : déplacement (m) ; ω₀ : pulsation propre (rad/s).',
            example: 'Pour m = 2 kg et k = 18 N/m, ω₀ = √(18/2).',
            result: 'ω₀ = 3 rad/s et T = 2π/3 s.'
          },
          {
            title: 'Oscillateur amorti',
            formula: 'mx″ + cx′ + kx = 0',
            explanation: 'Le coefficient c positif représente un amortissement visqueux linéaire. Le rapport entre c² et 4mk détermine le régime sous-amorti, critique ou sur-amorti.',
            parameters: 'm : masse (kg) ; c : coefficient d’amortissement (kg/s) ; k : raideur (N/m) ; x : déplacement (m).',
            example: 'Avec m = 1 kg, c = 2 kg/s et k = 10 N/m, c² = 4 et 4mk = 40.',
            result: 'Comme c² < 4mk, le régime est sous-amorti.'
          },
          {
            title: 'Circuit RLC série',
            formula: 'Lq″ + Rq′ + q/C = E(t),  i(t) = q′(t)',
            explanation: 'La loi des mailles conduit à une EDO du second ordre pour la charge. La résistance dissipe de l’énergie, l’inductance s’oppose aux variations du courant et le condensateur stocke une énergie électrique.',
            parameters: 'L : inductance (H) ; R : résistance (Ω) ; C : capacité (F) ; q : charge (C) ; i : courant (A) ; E(t) : tension imposée (V).',
            example: 'Dans un circuit libre sans source, E(t) = 0 et l’équation devient Lq″ + Rq′ + q/C = 0.',
            result: 'Le comportement dépend de l’amortissement électrique déterminé par R, L et C.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Calculus Volume 3, 7.3 Applications',
            url: 'https://openstax.org/books/calculus-volume-3/pages/7-3-applications'
          },
          {
            title: 'OpenStax — University Physics Volume 1, Simple Harmonic Motion',
            url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion'
          },
          {
            title: 'MIT OpenCourseWare — 18.03SC Differential Equations, Second Order Constant Coefficient Linear Equations',
            url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/'
          }
        ]
      }
    },
    {
      id: 'systemes-differentiels-et-laplace',
      title: 'Systèmes différentiels et transformée de Laplace',
      field: 'Mathématiques avancées · Systèmes linéaires · Matrices · Transformée de Laplace',
      summary: 'Écrire une EDO d’ordre supérieur comme un système du premier ordre, étudier les valeurs propres et les portraits de phase, puis utiliser la transformée de Laplace pour traiter des problèmes à conditions initiales.',
      lesson: {
        sections: [
          'Un système différentiel rassemble plusieurs fonctions inconnues couplées. Un système linéaire autonome s’écrit X′(t) = AX(t), où X est un vecteur de fonctions et A une matrice constante. Les solutions dépendent des valeurs propres et des vecteurs propres de A. Lorsque la matrice est diagonalisable, les modes propres permettent de construire la solution à partir d’exponentielles. Les valeurs propres complexes produisent des composantes oscillantes, tandis que leur partie réelle détermine croissance ou décroissance.',
          'Une EDO scalaire d’ordre n peut être transformée en système du premier ordre en introduisant de nouvelles variables représentant la fonction et ses dérivées successives. Pour une EDO du second ordre, on pose x₁ = y et x₂ = y′ ; le système devient x₁′ = x₂ et x₂′ est obtenu à partir de l’équation initiale. Cette écriture permet d’utiliser les outils matriciels et de représenter le mouvement dans un espace de phase.',
          'Les points d’équilibre d’un système autonome satisfont F(X*) = 0. Pour un système linéaire X′ = AX, l’origine est un équilibre. La nature locale des trajectoires est reliée aux valeurs propres : des parties réelles négatives indiquent une décroissance des modes, des parties réelles positives une croissance, et des parties réelles nulles demandent une analyse plus fine. Pour un système non linéaire, la linéarisation autour d’un équilibre utilise la matrice jacobienne ; elle donne une information locale, mais ne décrit pas nécessairement le comportement global.',
          'La transformée de Laplace associe à une fonction temporelle f(t), définie pour t positif, une fonction F(s) = ∫₀∞ e^(−st)f(t)dt lorsque l’intégrale converge. Elle transforme les dérivées en expressions algébriques faisant intervenir les valeurs initiales : L{y′} = sY(s) − y(0) et L{y″} = s²Y(s) − sy(0) − y′(0). Cette propriété est particulièrement utile pour résoudre des EDO linéaires à coefficients constants avec conditions initiales et des excitations par morceaux.',
          'Pour résoudre un problème par Laplace, on transforme les deux membres, on remplace les transformées des dérivées en intégrant les conditions initiales, puis on isole Y(s). On décompose généralement la fraction rationnelle en éléments simples et on applique la transformée inverse. Il faut vérifier la région de convergence et les hypothèses de croissance des fonctions. La méthode n’est pas un raccourci universel : elle est surtout efficace pour les problèmes linéaires adaptés à cette transformation.'
        ],
        formula: {
          label: 'TRANSFORMÉE DE LAPLACE D’UNE DÉRIVÉE',
          text: 'L{y′}(s) = sY(s) − y(0)'
        },
        example: {
          statement: 'Résoudre y′ + 2y = 0 avec y(0) = 3 par transformée de Laplace.',
          calculation: 'En notant Y(s) = L{y}(s), on obtient sY(s) − 3 + 2Y(s) = 0. Donc (s + 2)Y(s) = 3, puis Y(s) = 3/(s + 2). La transformée inverse donne y(t) = 3e^(−2t).',
          answer: 'La solution est y(t) = 3e^(−2t), qui vérifie l’équation différentielle et la condition initiale.'
        },
        exercise: {
          question: 'Quelle information initiale apparaît dans la transformée de Laplace de y′ ?',
          answer: 'La valeur initiale y(0), selon L{y′}(s) = sY(s) − y(0).'
        },
        exercises: [
          {
            question: 'Comment transforme-t-on une EDO du second ordre en système du premier ordre ?',
            answer: 'On introduit une variable pour y et une autre pour y′, puis on écrit leurs dérivées à partir de l’équation initiale.'
          },
          {
            question: 'Quelle est la transformée de Laplace de la constante 1 pour Re(s) > 0 ?',
            answer: 'L{1}(s) = 1/s.'
          },
          {
            question: 'Résoudre X′ = AX signifie-t-il résoudre une seule équation scalaire ?',
            answer: 'Non. Il faut résoudre un système couplé ; la matrice A et ses valeurs propres structurent les modes de la solution.'
          }
        ],
        equationDetails: [
          {
            title: 'Système linéaire autonome',
            formula: 'X′(t) = AX(t)',
            explanation: 'La matrice A couple les composantes du vecteur d’état. Les valeurs propres de A déterminent les modes exponentiels et contribuent à la classification de la stabilité de l’équilibre.',
            parameters: 'X(t) : vecteur d’état ; A : matrice constante ; X′ : dérivée composante par composante.',
            example: 'Pour A = [[−1, 0], [0, −2]], les deux composantes vérifient x₁′ = −x₁ et x₂′ = −2x₂.',
            result: 'x₁(t) = C₁e^(−t) et x₂(t) = C₂e^(−2t) ; les deux modes décroissent.'
          },
          {
            title: 'Transformée de Laplace',
            formula: 'F(s) = L{f(t)} = ∫₀∞ e^(−st)f(t)dt',
            explanation: 'La transformation est définie lorsque l’intégrale impropre converge. Elle convertit certaines opérations différentielles en opérations algébriques dans le domaine de s.',
            parameters: 't : variable temporelle ; s : variable complexe ; f(t) : fonction originale ; F(s) : transformée de Laplace.',
            example: 'Pour f(t) = 1 et Re(s) > 0, F(s) = ∫₀∞e^(−st)dt = 1/s.',
            result: 'L{1}(s) = 1/s pour Re(s) > 0.'
          },
          {
            title: 'Transformée de Laplace de la dérivée',
            formula: 'L{y′}(s) = sY(s) − y(0)',
            explanation: 'La valeur initiale intervient explicitement. C’est ce qui rend la méthode adaptée aux problèmes à valeur initiale.',
            parameters: 'Y(s) : transformée de y(t) ; y(0) : valeur initiale ; s : variable de Laplace.',
            example: 'Pour y′ + 2y = 0 et y(0) = 3 : sY − 3 + 2Y = 0.',
            result: 'Y(s) = 3/(s + 2), donc y(t) = 3e^(−2t).'
          }
        ],
        sources: [
          {
            title: 'MIT OpenCourseWare — 18.03 Differential Equations, Notes and Exercises',
            url: 'https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/pages/readings/notes_exe/'
          },
          {
            title: 'MIT OpenCourseWare — 18.03 Differential Equations, Readings',
            url: 'https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/pages/readings/'
          },
          {
            title: 'University of Oxford — A1: Differential Equations 1 (2024–25)',
            url: 'https://courses.maths.ox.ac.uk/course/view.php?id=5511'
          }
        ]
      }
    }
  ]
},

{
  id: 'math-fonctions-exponentielles',
  title: 'Fonctions exponentielles',
  note: 'Six chapitres approfondis sur la définition, les propriétés, les graphes, la croissance et la décroissance, la résolution d’équations, la modélisation, les intérêts composés et la constante e. Les modèles exponentiels sont des approximations adaptées à des hypothèses et à des intervalles précis.',
  chapters: [
    {
      id: 'definition-fonction-exponentielle',
      title: 'Définition, notation et calcul d’une fonction exponentielle',
      field: 'Mathématiques · Fonctions · Bases et propriétés',
      summary: 'Reconnaître une fonction exponentielle, comprendre sa base et son exposant variable, puis calculer des images et utiliser les règles des puissances.',
      lesson: {
        sections: [
          'Une fonction exponentielle est une fonction dans laquelle la variable apparaît dans l’exposant. La forme de base est f(x) = b^x, avec b > 0 et b ≠ 1. La base b est fixe ; c’est l’exposant x qui varie. Cette condition sur la base permet de définir b^x comme un nombre réel positif pour tout réel x.',
          'La forme f(x) = a·b^x est souvent utilisée pour les modèles : a est une valeur initiale non nulle et b est le facteur multiplicatif par unité d’entrée. Lorsque x = 0, f(0) = a, puisque b^0 = 1. Le facteur b ne doit pas être confondu avec un taux exprimé en pourcentage : pour une hausse de r par période, le facteur est 1 + r, avec r écrit en valeur décimale.',
          'Les règles des puissances permettent de calculer avec des exposants entiers : b^m·b^n = b^(m+n), b^m/b^n = b^(m−n) lorsque les expressions sont définies, et (b^m)^n = b^(mn). Un exposant négatif correspond à l’inverse : b^(−n) = 1/b^n. Ces règles aident à simplifier et à comparer des expressions exponentielles.'
        ],
        formula: {
          label: 'FORME EXPONENTIELLE ET RÈGLES DES PUISSANCES',
          text: 'f(x) = a·b^x, avec a ≠ 0, b > 0 et b ≠ 1  |  b^m·b^n = b^(m+n)  |  b^(−n) = 1/b^n'
        },
        example: {
          statement: 'Soit f(x) = 3·2^x. Calculer f(−2) et f(3).',
          calculation: 'f(−2) = 3·2^(−2) = 3·(1/4) = 0,75 ; f(3) = 3·2^3 = 3·8.',
          answer: 'f(−2) = 0,75 et f(3) = 24.'
        },
        exercise: {
          question: 'Pour g(x) = 5·4^x, calculer g(0) et g(2).',
          answer: 'g(0) = 5·4^0 = 5 ; g(2) = 5·16 = 80.'
        },
        exercises: [
          {
            question: 'Dans 7·1,5^x, quelle quantité est la base ?',
            answer: 'La base est 1,5.'
          },
          {
            question: 'Calculer 2^(−3).',
            answer: '2^(−3) = 1/2^3 = 1/8.'
          },
          {
            question: 'Pourquoi 1^x n’est-il pas une fonction exponentielle au sens usuel ?',
            answer: 'Parce que la base 1 est exclue : 1^x vaut toujours 1, donc la fonction est constante.'
          }
        ],
        equationDetails: [
          {
            title: 'Forme générale',
            formula: 'f(x) = a·b^x',
            explanation: 'Cette écriture décrit une fonction exponentielle transformée par un facteur a. Pour une fonction parent b^x, a = 1 ; le facteur a règle l’échelle verticale et f(0) = a.',
            parameters: 'f(x) : valeur de la fonction ; x : variable réelle ; a : valeur initiale non nulle ; b : base positive, différente de 1.',
            example: 'Pour f(x) = 4·1,5^x, f(0) = 4·1,5^0 = 4.',
            result: 'La valeur initiale est 4.'
          },
          {
            title: 'Exposant négatif',
            formula: 'b^(−x) = 1/b^x',
            explanation: 'L’exposant négatif indique l’inverse de la puissance correspondante, et non une valeur négative.',
            parameters: 'b : base non nulle ; x : exposant pour lequel les puissances sont définies.',
            example: '5^(−2) = 1/25.',
            result: '5^(−2) = 0,04.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.1 Exponential Functions',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions'
          },
          {
            title: 'OpenStax — College Algebra 2e, 6.1 Exponential Functions',
            url: 'https://openstax.org/books/college-algebra-2e/pages/6-1-exponential-functions'
          },
          {
            title: 'Khan Academy — Introduction to exponential functions',
            url: 'https://www.khanacademy.org/v/exponential-growth'
          }
        ]
      }
    },
    {
      id: 'croissance-decroissance-graphes',
      title: 'Croissance, décroissance et propriétés graphiques',
      field: 'Mathématiques · Fonctions · Étude graphique',
      summary: 'Déterminer le sens de variation, le domaine, l’image, l’intersection avec l’axe vertical et l’asymptote horizontale des exponentielles.',
      lesson: {
        sections: [
          'Pour la fonction parent f(x) = b^x, la base détermine le sens de variation. Si b > 1, la fonction est strictement croissante ; si 0 < b < 1, elle est strictement décroissante. Dans les deux cas, les valeurs restent positives, f(0) = 1, et la courbe ne coupe pas l’axe des abscisses.',
          'Le domaine de b^x est l’ensemble des réels et son image est l’ensemble des réels strictement positifs. La droite y = 0 est une asymptote horizontale : la fonction s’en approche quand x tend vers −∞ pour b > 1, ou quand x tend vers +∞ pour 0 < b < 1, sans l’atteindre.',
          'Dans f(x) = a·b^x, si a > 0, la courbe reste au-dessus de l’axe horizontal ; si a < 0, elle est sous cet axe. Une forme transformée f(x) = a·b^(x−h) + k déplace la courbe horizontalement et verticalement : l’asymptote devient y = k et le point de référence est f(h) = a + k. Les transformations doivent être lues dans l’expression, en tenant compte du signe dans x−h.'
        ],
        formula: {
          label: 'PROPRIÉTÉS DE LA FONCTION PARENT',
          text: 'f(x) = b^x  |  Domaine : ℝ  |  Image : ]0 ; +∞[  |  f(0) = 1  |  Asymptote : y = 0'
        },
        example: {
          statement: 'Étudier le sens de variation et l’asymptote de f(x) = (1/3)^x.',
          calculation: 'La base vérifie 0 < 1/3 < 1. De plus, f(0) = 1 et (1/3)^x > 0 pour tout x réel.',
          answer: 'La fonction est strictement décroissante, son domaine est ℝ, son image est ]0 ; +∞[ et son asymptote horizontale est y = 0.'
        },
        exercise: {
          question: 'Pour h(x) = 2^x + 4, donner l’asymptote horizontale et h(0).',
          answer: 'L’asymptote est y = 4 et h(0) = 1 + 4 = 5.'
        },
        exercises: [
          {
            question: 'La fonction 0,8^x est-elle croissante ou décroissante ?',
            answer: 'Strictement décroissante, car sa base est comprise entre 0 et 1.'
          },
          {
            question: 'Quel est le domaine de 6^x ?',
            answer: 'Tous les réels.'
          },
          {
            question: 'Quelle est l’image de 4·2^x si a = 4 ?',
            answer: 'L’image est ]0 ; +∞[ car le facteur initial est positif et 2^x est toujours positif.'
          }
        ],
        equationDetails: [
          {
            title: 'Sens de variation',
            formula: 'b > 1 : b^x croît ; 0 < b < 1 : b^x décroît',
            explanation: 'Le facteur multiplicatif constant entre deux valeurs espacées d’une unité est b. Un facteur supérieur à 1 augmente les valeurs ; un facteur entre 0 et 1 les réduit.',
            parameters: 'b : base réelle positive et différente de 1.',
            example: '3^x augmente quand x augmente ; (1/2)^x diminue quand x augmente.',
            result: 'Le sens de variation se déduit de la base.'
          },
          {
            title: 'Translation verticale',
            formula: 'f(x) = a·b^x + k ; asymptote y = k',
            explanation: 'Ajouter k à chaque valeur déplace le graphe verticalement de k unités et déplace son asymptote horizontale.',
            parameters: 'a : amplitude verticale non nulle ; b : base ; k : translation verticale.',
            example: 'f(x) = 2^x + 3 possède l’asymptote y = 3.',
            result: 'L’asymptote est y = 3.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.2 Graphs of Exponential Functions',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-2-graphs-of-exponential-functions'
          },
          {
            title: 'OpenStax — Precalculus 2e, 4.1 Exponential Functions',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions'
          },
          {
            title: 'Khan Academy — Graphs of exponential growth and decay',
            url: 'https://www.khanacademy.org/math/algebra-home/alg-exp-and-log'
          }
        ]
      }
    },
    {
      id: 'taux-modeles-exponentiels',
      title: 'Taux de variation et construction de modèles exponentiels',
      field: 'Mathématiques · Modélisation · Données',
      summary: 'Relier un pourcentage par période au facteur multiplicatif et construire un modèle à partir d’une valeur initiale ou de deux données.',
      lesson: {
        sections: [
          'Un modèle exponentiel décrit une évolution dans laquelle la quantité est multipliée par le même facteur à chaque intervalle de durée égale. Il se distingue d’un modèle linéaire, où l’on ajoute la même quantité à chaque intervalle. Les pourcentages successifs s’appliquent à la valeur déjà obtenue, ce qui produit une variation multiplicative.',
          'Si une quantité augmente de r par période, son facteur de croissance est b = 1 + r. Si elle diminue de p par période, son facteur de décroissance est b = 1 − p. Les taux doivent être écrits sous forme décimale : 6 % correspond à 0,06. Pour un modèle A(t) = A₀·b^t, A₀ représente la quantité au temps initial et t le nombre de périodes.',
          'Quand on connaît deux points (t₁, A₁) et (t₂, A₂) d’un modèle exponentiel, le rapport des quantités permet de déterminer le facteur par période : b = (A₂/A₁)^(1/(t₂−t₁)), si les quantités sont positives et si le modèle est cohérent avec les données. Le modèle reste une représentation : les extrapolations très éloignées des données doivent être interprétées avec prudence.'
        ],
        formula: {
          label: 'MODÈLE À FACTEUR CONSTANT',
          text: 'A(t) = A₀·b^t  |  croissance : b = 1 + r  |  décroissance : b = 1 − p'
        },
        example: {
          statement: 'Une quantité de 250 augmente de 8 % par période. Écrire le modèle et calculer la valeur après 3 périodes.',
          calculation: 'b = 1 + 0,08 = 1,08 ; A(3) = 250·1,08^3 = 250·1,259712.',
          answer: 'A(3) = 314,928, soit environ 314,93 unités.'
        },
        exercise: {
          question: 'Une valeur initiale de 900 diminue de 12 % par période. Quel facteur de décroissance utiliser ?',
          answer: 'b = 1 − 0,12 = 0,88.'
        },
        exercises: [
          {
            question: 'Un montant augmente de 3 % par période. Quel est son facteur multiplicatif ?',
            answer: '1,03.'
          },
          {
            question: 'Un montant diminue de 25 % par période. Quel facteur multiplicatif représente cette baisse ?',
            answer: '0,75.'
          },
          {
            question: 'Une quantité passe de 40 à 60 en 2 périodes selon un modèle exponentiel. Quel facteur par période correspond à ces deux valeurs ?',
            answer: 'b = (60/40)^(1/2) = √1,5 ≈ 1,225.'
          }
        ],
        equationDetails: [
          {
            title: 'Croissance en pourcentage',
            formula: 'A(t) = A₀·(1 + r)^t',
            explanation: 'À chaque période, la quantité est multipliée par 1 + r. Le taux r est exprimé sous forme décimale et supposé constant.',
            parameters: 'A₀ : valeur initiale ; r : taux par période ; t : nombre de périodes.',
            example: 'A₀ = 250, r = 0,08, t = 3 : A(3) = 250·1,08^3.',
            result: 'A(3) ≈ 314,93.'
          },
          {
            title: 'Décroissance en pourcentage',
            formula: 'A(t) = A₀·(1 − p)^t',
            explanation: 'Une baisse de p par période laisse la fraction 1 − p de la quantité précédente. La fraction restante est appliquée à nouveau à chaque période.',
            parameters: 'A₀ : valeur initiale ; p : taux de diminution décimal, avec 0 < p < 1 ; t : périodes.',
            example: 'A₀ = 900 et p = 0,12 : après une période, A = 900·0,88.',
            result: 'Après une période, A = 792.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.1 Exponential Functions',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions'
          },
          {
            title: 'Khan Academy — Exponential models FAQ',
            url: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:exp-model/x2ec2f6f830c9fb89:interpret-exp/a/exponential-models-faq'
          },
          {
            title: 'Khan Academy — Exponential growth and decay FAQ',
            url: 'https://www.khanacademy.org/test-prep/get-ready-for-sat-prep-math/x9eb58585c728c6ea:get-ready-problem-solving-and-data-analysis/x9eb58585c728c6ea:linear-and-exponential-growth/a/exponential-growth-decay-faq'
          }
        ]
      }
    },
    {
      id: 'equations-exponentielles',
      title: 'Équations exponentielles et introduction aux logarithmes',
      field: 'Mathématiques · Équations · Méthodes de résolution',
      summary: 'Résoudre les équations exponentielles par égalité des bases ou par logarithme, et comprendre le logarithme comme opération inverse.',
      lesson: {
        sections: [
          'Une équation exponentielle est une équation où l’inconnue apparaît dans un exposant. Lorsque les deux membres peuvent être exprimés avec la même base positive différente de 1, l’injectivité de la fonction x ↦ b^x permet d’égaliser les exposants. Cette méthode évite d’utiliser des logarithmes lorsque les bases communes sont évidentes.',
          'Si les bases ne peuvent pas être rendues identiques facilement, les logarithmes permettent d’isoler l’exposant. Le logarithme en base b de N, noté log_b(N), est l’exposant auquel il faut élever b pour obtenir N. Il est défini pour N > 0, b > 0 et b ≠ 1. Les logarithmes naturels ln et décimaux log sont des cas particuliers de cette définition.',
          'Les logarithmes sont l’inverse des fonctions exponentielles correspondantes : log_b(b^x) = x et b^(log_b N) = N pour N positif. En prenant le logarithme des deux membres d’une équation, on peut ensuite utiliser les propriétés des logarithmes pour résoudre. Une solution calculée doit être vérifiée dans l’équation initiale et respecter le domaine des expressions.'
        ],
        formula: {
          label: 'ÉQUIVALENCE EXPONENTIELLE–LOGARITHMIQUE',
          text: 'b^x = N ⇔ x = log_b(N), avec b > 0, b ≠ 1 et N > 0'
        },
        example: {
          statement: 'Résoudre 2^x = 16.',
          calculation: '16 = 2^4 ; les bases étant égales et différentes de 1, on obtient x = 4.',
          answer: 'La solution est x = 4.'
        },
        exercise: {
          question: 'Résoudre 5^x = 125.',
          answer: '125 = 5^3, donc x = 3.'
        },
        exercises: [
          {
            question: 'Résoudre 3^(x+1) = 27.',
            answer: '27 = 3^3, donc x + 1 = 3 et x = 2.'
          },
          {
            question: 'Que signifie log₂(8) ?',
            answer: 'C’est l’exposant auquel il faut élever 2 pour obtenir 8 ; log₂(8) = 3.'
          },
          {
            question: 'Pourquoi l’argument d’un logarithme doit-il être positif dans les réels ?',
            answer: 'Parce que la valeur d’une exponentielle de base positive est strictement positive : elle ne peut produire ni zéro ni un nombre négatif.'
          }
        ],
        equationDetails: [
          {
            title: 'Résolution par égalité des bases',
            formula: 'b^S = b^T ⇔ S = T, pour b > 0 et b ≠ 1',
            explanation: 'La fonction exponentielle de base b est injective. Deux puissances de même base prennent la même valeur seulement lorsque leurs exposants sont égaux.',
            parameters: 'b : base commune ; S et T : expressions des exposants.',
            example: '4^(x−1) = 4^3 donne x − 1 = 3.',
            result: 'x = 4.'
          },
          {
            title: 'Résolution avec logarithme',
            formula: 'b^x = N ⇔ x = log_b(N)',
            explanation: 'Le logarithme fournit l’exposant inconnu. Pour une résolution numérique, on peut utiliser ln : x = ln(N)/ln(b), avec N positif et b positif différent de 1.',
            parameters: 'N : nombre positif ; b : base positive différente de 1 ; x : exposant recherché.',
            example: '3^x = 20 : x = ln(20)/ln(3).',
            result: 'x ≈ 2,727.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.3 Logarithmic Functions',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions'
          },
          {
            title: 'OpenStax — Precalculus 2e, 4.5 Logarithmic Properties',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties'
          },
          {
            title: 'Khan Academy — Exponential and logarithmic functions',
            url: 'https://www.khanacademy.org/math/algebra-home/alg-exp-and-log'
          }
        ]
      }
    },
    {
      id: 'interets-composes-constante-e',
      title: 'Intérêts composés et croissance continue',
      field: 'Mathématiques · Finance · Modèles continus',
      summary: 'Comparer une capitalisation périodique à une capitalisation continue et interpréter la constante e.',
      lesson: {
        sections: [
          'Les intérêts composés sont calculés en ajoutant les intérêts accumulés au capital, puis en calculant les intérêts suivants sur le nouveau montant. Pour une capitalisation n fois par année, le facteur de croissance à chaque période est 1 + r/n, où r est le taux annuel nominal écrit en décimal. Après t années, le nombre de périodes est nt.',
          'Lorsque la fréquence de capitalisation augmente, la formule de capitalisation périodique se rapproche d’un modèle de capitalisation continue. La constante e, environ 2,718281828, apparaît dans cette limite et dans de nombreux modèles exponentiels continus. La formule continue A(t) = P·e^(rt) suppose un taux continu r constant.',
          'Le taux, la durée et la fréquence doivent utiliser des unités cohérentes. Pour un taux annuel et une durée exprimée en années, t est en années ; n indique les périodes de capitalisation annuelles. Le résultat mathématique d’un modèle financier n’inclut pas automatiquement les frais, taxes, conditions contractuelles ou changements réels de taux.'
        ],
        formula: {
          label: 'CAPITALISATION PÉRIODIQUE ET CONTINUE',
          text: 'A(t) = P·(1 + r/n)^(nt)  |  Capitalisation continue : A(t) = P·e^(rt)'
        },
        example: {
          statement: 'Un capital de 1 000 € est placé à 4 % par an, capitalisé annuellement, pendant 3 ans. Calculer le montant final.',
          calculation: 'A = 1 000·(1 + 0,04)^3 = 1 000·1,124864.',
          answer: 'A ≈ 1 124,86 €.'
        },
        exercise: {
          question: 'Avec P = 2 000 €, r = 0,03, n = 12 et t = 2 ans, écrire la formule de capitalisation mensuelle.',
          answer: 'A(2) = 2 000·(1 + 0,03/12)^(12·2).'
        },
        exercises: [
          {
            question: 'Que représente n dans la formule des intérêts composés ?',
            answer: 'Le nombre de périodes de capitalisation par année.'
          },
          {
            question: 'Quelle est l’approximation de la constante e à 6 décimales ?',
            answer: 'e ≈ 2,718282.'
          },
          {
            question: 'Écrire le modèle continu avec un capital initial P et un taux continu r.',
            answer: 'A(t) = P·e^(rt).'
          }
        ],
        equationDetails: [
          {
            title: 'Intérêts composés périodiques',
            formula: 'A(t) = P·(1 + r/n)^(nt)',
            explanation: 'Chaque période ajoute au capital les intérêts de la période précédente. La formule suppose un taux nominal annuel r constant, une fréquence n fixe et une durée t en années.',
            parameters: 'A(t) : montant après t années ; P : capital initial ; r : taux annuel en décimal ; n : périodes par année ; t : années.',
            example: 'P = 1 000 €, r = 0,04, n = 1, t = 3 : A = 1 000·1,04^3.',
            result: 'A ≈ 1 124,86 €.'
          },
          {
            title: 'Capitalisation continue',
            formula: 'A(t) = P·e^(rt)',
            explanation: 'Le modèle continu est la limite de la capitalisation périodique quand la fréquence augmente sans borne, pour le taux et la durée fixés.',
            parameters: 'P : capital initial ; e : constante mathématique ; r : taux continu ; t : durée en années si r est annuel.',
            example: 'P = 1 000 €, r = 0,04 et t = 3 : A = 1 000·e^(0,12).',
            result: 'A ≈ 1 127,50 €.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.1 Exponential Functions (compound interest)',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions'
          },
          {
            title: 'OpenStax — Precalculus 2e, 4 Key Equations',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-key-equations'
          },
          {
            title: 'OpenStax — Calculus Volume 1, 1.5 Exponential and Logarithmic Functions',
            url: 'https://openstax.org/books/calculus-volume-1/pages/1-5-exponential-and-logarithmic-functions'
          },
          {
            title: 'Khan Academy — Compound interest and e',
            url: 'https://www.khanacademy.org/math/algebra-home/alg-exp-and-log'
          }
        ]
      }
    },
    {
      id: 'applications-modeles-exponentiels',
      title: 'Applications : évolution, décroissance, temps caractéristiques et limites',
      field: 'Mathématiques · Sciences · Applications',
      summary: 'Interpréter les modèles exponentiels dans des contextes de population, décroissance, demi-vie et refroidissement, sans confondre modèle et observation.',
      lesson: {
        sections: [
          'Les fonctions exponentielles servent à représenter des phénomènes où le taux de variation instantané est proportionnel à la quantité présente. Selon le signe du paramètre, le modèle décrit une croissance ou une décroissance. Des exemples courants incluent certains modèles de population, les intérêts composés, la décroissance radioactive et des modèles de refroidissement dans des conditions spécifiées.',
          'Dans un modèle continu A(t) = A₀·e^(kt), k positif correspond à une croissance et k négatif à une décroissance. Une demi-vie est la durée nécessaire pour que la quantité modélisée atteigne la moitié de sa valeur initiale dans un modèle de décroissance exponentielle. Le temps de doublement est la durée nécessaire pour atteindre le double de la valeur initiale dans un modèle de croissance exponentielle. Ces durées sont constantes dans les modèles continus à coefficient k constant.',
          'La loi de refroidissement de Newton, sous une forme simple, décrit l’écart entre la température d’un objet et celle de l’environnement par une décroissance exponentielle, lorsque les conditions et le coefficient de transfert sont considérés constants. Les hypothèses du modèle peuvent être insuffisantes si l’environnement, la géométrie, les échanges ou les propriétés du matériau changent. Une fonction exponentielle ne doit donc pas être appliquée à un phénomène sans vérifier que ses hypothèses conviennent.'
        ],
        formula: {
          label: 'MODÈLE CONTINU ET DURÉES CARACTÉRISTIQUES',
          text: 'A(t) = A₀·e^(kt)  |  k < 0 : décroissance  |  k > 0 : croissance  |  demi-vie : t½ = ln(2)/|k|'
        },
        example: {
          statement: 'Une quantité suit A(t) = 80·e^(−0,2t). Calculer la quantité après 5 unités de temps et la demi-vie du modèle.',
          calculation: 'A(5) = 80·e^(−1) ≈ 80/2,71828 ; t½ = ln(2)/0,2 ≈ 3,4657.',
          answer: 'A(5) ≈ 29,43 unités ; la demi-vie ≈ 3,47 unités de temps.'
        },
        exercise: {
          question: 'Un modèle de croissance continu a k = 0,15. Écrire la formule du temps de doublement.',
          answer: 't₂ = ln(2)/k = ln(2)/0,15 ≈ 4,62 unités de temps.'
        },
        exercises: [
          {
            question: 'Pour A(t) = A₀·e^(−0,05t), le modèle est-il en croissance ou en décroissance ?',
            answer: 'En décroissance, car k < 0.'
          },
          {
            question: 'Que signifie une demi-vie dans un modèle exponentiel ?',
            answer: 'La durée pour laquelle la quantité atteint la moitié de sa valeur initiale.'
          },
          {
            question: 'Pourquoi les projections à long terme d’un modèle exponentiel doivent-elles être prudentes ?',
            answer: 'Parce que les conditions réelles peuvent changer et les hypothèses de taux constant ne pas rester valides.'
          }
        ],
        equationDetails: [
          {
            title: 'Modèle de croissance ou décroissance continue',
            formula: 'A(t) = A₀·e^(kt)',
            explanation: 'Le modèle suppose que le taux de variation instantané est proportionnel à la quantité présente et que le coefficient k reste constant au cours de la période étudiée.',
            parameters: 'A(t) : quantité à l’instant t ; A₀ : quantité initiale ; k : taux continu par unité de temps ; t : temps.',
            example: 'A₀ = 80, k = −0,2, t = 5 : A(5) = 80·e^(−1).',
            result: 'A(5) ≈ 29,43.'
          },
          {
            title: 'Demi-vie',
            formula: 't½ = ln(2)/|k|, pour k < 0',
            explanation: 'On pose A(t½) = A₀/2 dans le modèle continu de décroissance et on isole t½. Le résultat ne dépend pas de A₀ lorsque k est constant.',
            parameters: 't½ : demi-vie ; k : taux exponentiel négatif.',
            example: 'k = −0,2 : t½ = ln(2)/0,2.',
            result: 't½ ≈ 3,47 unités de temps.'
          },
          {
            title: 'Temps de doublement',
            formula: 't₂ = ln(2)/k, pour k > 0',
            explanation: 'On pose A(t₂) = 2A₀ dans le modèle continu de croissance et on isole le temps.',
            parameters: 't₂ : temps de doublement ; k : taux exponentiel positif.',
            example: 'k = 0,15 : t₂ = ln(2)/0,15.',
            result: 't₂ ≈ 4,62 unités de temps.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Precalculus 2e, 4.7 Exponential and Logarithmic Models',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-7-exponential-and-logarithmic-models'
          },
          {
            title: 'OpenStax — Precalculus 2e, 4 Key Equations (half-life, doubling time, cooling)',
            url: 'https://openstax.org/books/precalculus-2e/pages/4-key-equations'
          },
          {
            title: 'OpenStax — Calculus Volume 1, 1.5 Exponential and Logarithmic Functions',
            url: 'https://openstax.org/books/calculus-volume-1/pages/1-5-exponential-and-logarithmic-functions'
          },
          {
            title: 'Khan Academy — Exponential models and growth/decay',
            url: 'https://www.khanacademy.org/math/algebra-home/alg-exp-and-log'
          }
        ]
      }
    }
  ]
},
{
  id: 'math-Integrales',
  title: 'Intégrales',
  note: 'Six chapitres sur le calcul intégral à une variable : sommes de Riemann, intégrale définie, théorème fondamental, primitives, techniques d’intégration et applications géométriques. Le cadre est celui de l’intégrale de Riemann des fonctions continues.',
  chapters: [
    {
      id: 'aires-sommes-riemann',
      title: 'Aires et sommes de Riemann',
      field: 'Mathématiques · Analyse · Approximation d’une aire par des rectangles',
      summary: 'Comprendre comment l’aire sous une courbe est approchée par des sommes de rectangles, puis définie comme une limite.',
      lesson: {
        sections: [
          'Le problème de l’aire sous une courbe est à l’origine du calcul intégral. Pour une fonction f continue et positive sur [a, b], on cherche l’aire de la région comprise entre la courbe y = f(x), l’axe des x et les droites x = a et x = b. Quand la courbe n’est pas une droite, aucune formule élémentaire de géométrie ne donne directement cette aire : on approche donc la région par des rectangles, dont l’aire est facile à calculer. L’idée d’approcher une aire par des figures simples remonte à l’Antiquité, notamment à la méthode d’exhaustion utilisée par Archimède.',
          'On découpe [a, b] en n sous-intervalles de même largeur Δx = (b − a)/n. Les points de la partition sont xᵢ = a + i·Δx pour i = 0, 1, …, n, avec x₀ = a et xₙ = b. Sur chaque sous-intervalle [xᵢ₋₁, xᵢ], on construit un rectangle de largeur Δx et de hauteur f(x*ᵢ), où x*ᵢ est un point choisi dans ce sous-intervalle. La somme des aires de ces rectangles est une somme de Riemann : Σ f(x*ᵢ)·Δx, avec i de 1 à n.',
          'Trois choix du point x*ᵢ sont classiques. La somme de gauche utilise l’extrémité gauche : Lₙ = Σ f(xᵢ₋₁)·Δx. La somme de droite utilise l’extrémité droite : Rₙ = Σ f(xᵢ)·Δx. La somme du milieu utilise le milieu de chaque sous-intervalle : Mₙ = Σ f((xᵢ₋₁ + xᵢ)/2)·Δx. Ces trois sommes approchent la même aire, mais avec des erreurs différentes.',
          'Si f est croissante sur [a, b], la somme de gauche sous-estime l’aire et la somme de droite la surestime : Lₙ ≤ A ≤ Rₙ. Si f est décroissante, c’est l’inverse : Rₙ ≤ A ≤ Lₙ. Cet encadrement donne une estimation de l’erreur commise, puisque l’aire exacte est comprise entre les deux sommes.',
          'Pour passer des sommes à une limite, on utilise la notation sigma et trois formules usuelles : Σ i = n(n + 1)/2, Σ i² = n(n + 1)(2n + 1)/6 et Σ i³ = [n(n + 1)/2]², avec i de 1 à n. On utilise aussi la linéarité : Σ (c·aᵢ) = c·Σ aᵢ, Σ (aᵢ + bᵢ) = Σ aᵢ + Σ bᵢ et Σ c = n·c pour une constante c.',
          'Quand n tend vers l’infini, Δx tend vers 0 et les rectangles épousent de mieux en mieux la courbe. Pour une fonction continue sur [a, b], les sommes de Riemann associées à des partitions régulières convergent vers une même limite, quel que soit le choix des points x*ᵢ. Cette limite est l’aire A = lim Σ f(x*ᵢ)·Δx lorsque f est positive. Elle sera appelée intégrale définie dans le chapitre suivant. Cette définition est due, dans sa forme moderne, à Bernhard Riemann, au XIXᵉ siècle.'
        ],
        example: {
          statement: 'Soit f(x) = x² sur [0, 1]. Calculer la somme de droite R₄ avec n = 4, puis la limite de Rₙ quand n tend vers l’infini.',
          calculation: 'Δx = 1/4. Les points de droite sont 1/4, 1/2, 3/4 et 1, et les valeurs de f sont 1/16, 4/16, 9/16 et 16/16. Donc R₄ = (1/4)·(30/16) = 30/64 = 15/32 = 0,46875. Pour n quelconque : Rₙ = Σ (i/n)²·(1/n) = (1/n³)·Σ i² = (1/n³)·n(n + 1)(2n + 1)/6 = (n + 1)(2n + 1)/(6n²). Quand n → ∞, Rₙ → 2/6 = 1/3.',
          answer: 'R₄ = 15/32 = 0,46875, et la limite de Rₙ est 1/3. L’aire sous y = x² entre 0 et 1 vaut donc 1/3. La somme de droite surestime l’aire car f est croissante.'
        },
        exercise: {
          question: 'Calculer la somme de gauche L₄ pour f(x) = x sur [0, 2], puis la comparer à l’aire exacte.',
          answer: 'Δx = 1/2 et les points de gauche sont 0, 1/2, 1 et 3/2. Donc L₄ = (1/2)·(0 + 1/2 + 1 + 3/2) = (1/2)·3 = 3/2. L’aire exacte du triangle est (1/2)·2·2 = 2. Comme f est croissante, la somme de gauche sous-estime l’aire.'
        },
        exercises: [
          {
            question: 'Quelle est la largeur Δx lorsqu’on découpe [1, 5] en n = 8 sous-intervalles de même largeur ?',
            answer: 'Δx = (5 − 1)/8 = 1/2.'
          },
          {
            question: 'Calculer Σ i² pour i de 1 à 10 avec la formule n(n + 1)(2n + 1)/6.',
            answer: '10 × 11 × 21 / 6 = 385.'
          },
          {
            question: 'Calculer R₂ pour f(x) = x² sur [0, 1] et vérifier la formule Rₙ = (n + 1)(2n + 1)/(6n²).',
            answer: 'Δx = 1/2, les points de droite sont 1/2 et 1, donc R₂ = (1/2)·(1/4 + 1) = 5/8. La formule donne 3 × 5 / (6 × 4) = 15/24 = 5/8.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.1 Approximating Areas', url: 'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas' },
          { title: 'OpenStax — Calculus Volume 2, 1.1 Approximating Areas', url: 'https://openstax.org/books/calculus-volume-2/pages/1-1-approximating-areas' },
          { title: 'Wikipedia — Riemann sum', url: 'https://en.wikipedia.org/wiki/Riemann_sum' },
          { title: 'Wikipedia — Method of exhaustion', url: 'https://en.wikipedia.org/wiki/Method_of_exhaustion' }
        ]
      }
    },
    {
      id: 'integrale-definie',
      title: 'L’intégrale définie et ses propriétés',
      field: 'Mathématiques · Analyse · Intégrale de Riemann',
      summary: 'Définir l’intégrale comme limite de sommes de Riemann, interpréter l’aire algébrique et maîtriser les propriétés de base.',
      lesson: {
        sections: [
          'Soit f une fonction définie sur [a, b]. L’intégrale définie de f de a à b est ∫ₐᵇ f(x) dx = lim Σ f(x*ᵢ)·Δx quand n → ∞, lorsque cette limite existe. On dit alors que f est intégrable sur [a, b]. Dans la notation, le symbole ∫ est un S allongé, introduit par Leibniz et rappelant le mot somme ; a et b sont les bornes, f(x) est l’intégrande et dx indique la variable d’intégration.',
          'Toute fonction continue sur [a, b] est intégrable. Une fonction bornée qui n’a qu’un nombre fini de points de discontinuité l’est aussi. En revanche, une fonction non bornée sur [a, b] n’est pas intégrable au sens de Riemann. La variable d’intégration est muette : ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt.',
          'Si f(x) ≥ 0 sur [a, b], l’intégrale est l’aire de la région sous la courbe. Si f prend des valeurs négatives, l’intégrale est une aire algébrique : l’aire des parties situées au-dessus de l’axe des x moins l’aire des parties situées en dessous. L’intégrale n’est donc pas toujours égale à l’aire géométrique totale entre la courbe et l’axe.',
          'Conventions et propriétés algébriques : ∫ₐᵃ f(x) dx = 0 ; ∫ₐᵇ f(x) dx = −∫_b^a f(x) dx ; ∫ₐᵇ c dx = c(b − a) pour une constante c ; linéarité : ∫ₐᵇ [f(x) + g(x)] dx = ∫ₐᵇ f(x) dx + ∫ₐᵇ g(x) dx et ∫ₐᵇ c·f(x) dx = c·∫ₐᵇ f(x) dx ; relation de Chasles : ∫ₐᶜ f(x) dx = ∫ₐᵇ f(x) dx + ∫_b^c f(x) dx, quelle que soit la position de b par rapport à a et c, à condition que f soit intégrable sur l’intervalle le plus large.',
          'Propriétés de comparaison : si f(x) ≤ g(x) sur [a, b] avec a ≤ b, alors ∫ₐᵇ f(x) dx ≤ ∫ₐᵇ g(x) dx. Si m ≤ f(x) ≤ M sur [a, b], alors m(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a). Enfin |∫ₐᵇ f(x) dx| ≤ ∫ₐᵇ |f(x)| dx. Ces inégalités permettent d’encadrer une intégrale sans la calculer.',
          'La valeur moyenne de f sur [a, b] est f_moy = (1/(b − a))·∫ₐᵇ f(x) dx. Théorème de la moyenne pour les intégrales : si f est continue sur [a, b], il existe c dans [a, b] tel que f(c) = f_moy. Géométriquement, le rectangle de base [a, b] et de hauteur f(c) a la même aire que la région sous la courbe.',
          'Certaines intégrales se calculent par la géométrie, sans primitive. Par exemple, ∫₋ᵣʳ √(r² − x²) dx est l’aire d’un demi-disque de rayon r, soit πr²/2. Autre cas utile : si f est impaire et intégrable sur [−a, a], alors ∫₋ₐᵃ f(x) dx = 0 ; si f est paire, ∫₋ₐᵃ f(x) dx = 2·∫₀ᵃ f(x) dx.'
        ],
        example: {
          statement: 'Calculer la valeur moyenne de f(x) = x sur [0, 4], puis trouver le point c donné par le théorème de la moyenne.',
          calculation: 'L’intégrale ∫₀⁴ x dx est l’aire d’un triangle de base 4 et de hauteur 4 : (1/2)·4·4 = 8. La valeur moyenne est donc 8/4 = 2. On cherche c tel que f(c) = 2, c’est-à-dire c = 2, qui appartient bien à [0, 4].',
          answer: 'La valeur moyenne de f sur [0, 4] est 2, atteinte en c = 2.'
        },
        exercise: {
          question: 'Calculer ∫₋₃³ √(9 − x²) dx en utilisant la géométrie.',
          answer: 'La courbe y = √(9 − x²) est le demi-cercle supérieur de rayon 3. L’intégrale vaut donc la moitié de l’aire du disque : (1/2)·π·3² = 9π/2.'
        },
        exercises: [
          {
            question: 'Calculer ∫₀⁴ 3 dx.',
            answer: '3 × (4 − 0) = 12, soit l’aire d’un rectangle de base 4 et de hauteur 3.'
          },
          {
            question: 'On sait que ∫₀² f(x) dx = 5 et ∫₂⁵ f(x) dx = 3. Que vaut ∫₀⁵ f(x) dx ?',
            answer: 'Par la relation de Chasles, ∫₀⁵ f(x) dx = 5 + 3 = 8.'
          },
          {
            question: 'Pourquoi ∫₋₂² x dx = 0 alors que la région entre la droite y = x et l’axe des x a une aire non nulle ?',
            answer: 'L’intégrale est une aire algébrique. Le triangle situé sous l’axe sur [−2, 0] compte −2 et le triangle situé au-dessus sur [0, 2] compte +2, donc la somme est nulle. C’est aussi la propriété des fonctions impaires.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.2 The Definite Integral', url: 'https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral' },
          { title: 'Wikipedia — Riemann integral', url: 'https://en.wikipedia.org/wiki/Riemann_integral' },
          { title: 'Wikipedia — Integral', url: 'https://en.wikipedia.org/wiki/Integral' },
          { title: 'Wikipedia — Mean value theorem', url: 'https://en.wikipedia.org/wiki/Mean_value_theorem' }
        ]
      }
    },
    {
      id: 'theoreme-fondamental',
      title: 'Le théorème fondamental du calcul',
      field: 'Mathématiques · Analyse · Lien entre dérivation et intégration',
      summary: 'Comprendre pourquoi dériver et intégrer sont des opérations réciproques, et calculer une intégrale à l’aide d’une primitive.',
      lesson: {
        sections: [
          'Le théorème fondamental du calcul relie deux idées apparemment distinctes : la dérivée, qui mesure un taux de variation, et l’intégrale, qui accumule des quantités. Il a été mis en forme au XVIIᵉ siècle par Isaac Newton et Gottfried Wilhelm Leibniz, qui ont chacun développé le calcul infinitésimal de façon indépendante. Il permet de calculer une intégrale sans passer par la limite de sommes de Riemann.',
          'Première partie. Soit f continue sur [a, b] et F définie par F(x) = ∫ₐˣ f(t) dt. Alors F est continue sur [a, b], dérivable sur ]a, b[ et F′(x) = f(x). Autrement dit, la fonction « aire accumulée depuis a » est une primitive de f. Dans cette écriture, t est la variable muette et x est la borne supérieure variable.',
          'Idée de la démonstration : F(x + h) − F(x) = ∫ₓˣ⁺ʰ f(t) dt. D’après le théorème de la moyenne, cette quantité est égale à f(c_h)·h pour un point c_h compris entre x et x + h. En divisant par h, on obtient f(c_h). Quand h tend vers 0, c_h tend vers x et, par continuité de f, f(c_h) tend vers f(x). La continuité de f est donc essentielle à ce raisonnement.',
          'Deuxième partie. Si f est continue sur [a, b] et si F est une primitive quelconque de f, alors ∫ₐᵇ f(x) dx = F(b) − F(a). On note souvent F(b) − F(a) = [F(x)]ₐᵇ. Le résultat ne dépend pas de la primitive choisie : si on remplace F par F + C, la constante C disparaît dans la différence F(b) − F(a).',
          'Version avec composition : si f est continue et g dérivable, alors d/dx ∫ₐ^{g(x)} f(t) dt = f(g(x))·g′(x). Cette formule vient de la première partie combinée à la dérivée d’une fonction composée. Si la borne inférieure est aussi variable, on sépare l’intégrale en deux avec la relation de Chasles.',
          'Le théorème garantit l’existence d’une primitive pour toute fonction continue, mais pas qu’elle s’exprime avec des fonctions élémentaires. Par exemple, la fonction x ↦ ∫₀ˣ e^(−t²) dt est bien définie et dérivable, de dérivée e^(−x²), mais elle ne s’écrit pas avec les fonctions usuelles ; elle est liée à la fonction d’erreur erf(x) = (2/√π)·∫₀ˣ e^(−t²) dt. Même chose pour x ↦ ∫ (sin t)/t dt.',
          'Exemple de définition d’une fonction par une intégrale : pour x > 0, posons F(x) = ∫₁ˣ (1/t) dt. Alors F′(x) = 1/x et F(1) = 0. Comme ln x vérifie les mêmes deux conditions, on obtient F(x) = ln x. De nombreux cours définissent d’ailleurs le logarithme népérien de cette façon.'
        ],
        example: {
          statement: 'Calculer ∫₁³ x² dx, puis la dérivée de G(x) = ∫₁^(x³) sin t dt.',
          calculation: 'Une primitive de x² est x³/3. Donc ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3. Pour G, on applique la version avec composition avec f(t) = sin t et g(x) = x³ : G′(x) = sin(x³)·3x².',
          answer: '∫₁³ x² dx = 26/3 et G′(x) = 3x²·sin(x³).'
        },
        exercise: {
          question: 'Calculer ∫₀^π sin x dx.',
          answer: 'Une primitive de sin x est −cos x. Donc ∫₀^π sin x dx = [−cos x]₀^π = −cos π + cos 0 = 1 + 1 = 2.'
        },
        exercises: [
          {
            question: 'Que vaut la dérivée de F(x) = ∫₀ˣ e^(t²) dt ?',
            answer: 'D’après la première partie du théorème, F′(x) = e^(x²).'
          },
          {
            question: 'Calculer ∫₀¹ (3x² + 1) dx.',
            answer: 'Une primitive est x³ + x. Donc l’intégrale vaut [x³ + x]₀¹ = (1 + 1) − 0 = 2.'
          },
          {
            question: 'Pourquoi la constante C n’apparaît-elle pas dans le calcul de ∫ₐᵇ f(x) dx = F(b) − F(a) ?',
            answer: 'Si l’on remplace F par F + C, on obtient (F(b) + C) − (F(a) + C) = F(b) − F(a) : la constante s’annule.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.3 The Fundamental Theorem of Calculus', url: 'https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus' },
          { title: 'OpenStax — Calculus Volume 2, 1.3 The Fundamental Theorem of Calculus', url: 'https://openstax.org/books/calculus-volume-2/pages/1-3-the-fundamental-theorem-of-calculus' },
          { title: 'Wikipedia — Fundamental theorem of calculus', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus' },
          { title: 'Wikipedia — Error function', url: 'https://en.wikipedia.org/wiki/Error_function' }
        ]
      }
    },
    {
      id: 'primitives-variation-nette',
      title: 'Primitives, intégrales indéfinies et variation nette',
      field: 'Mathématiques · Analyse · Calcul de primitives usuelles',
      summary: 'Connaître les primitives usuelles, utiliser le théorème de la variation nette et distinguer déplacement et distance parcourue.',
      lesson: {
        sections: [
          'Une primitive de f sur un intervalle I est une fonction F dérivable sur I telle que F′(x) = f(x) pour tout x de I. Si F est une primitive de f, toutes les autres primitives sur cet intervalle sont de la forme F + C, où C est une constante. L’ensemble des primitives s’appelle l’intégrale indéfinie et se note ∫ f(x) dx = F(x) + C.',
          'Il ne faut pas confondre les deux notions : l’intégrale définie ∫ₐᵇ f(x) dx est un nombre, alors que l’intégrale indéfinie ∫ f(x) dx est une famille de fonctions. Le lien est donné par le théorème fondamental : ∫ₐᵇ f(x) dx = [F(x)]ₐᵇ.',
          'Primitives usuelles, obtenues en lisant à l’envers le tableau des dérivées : ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C pour n ≠ −1 ; ∫ (1/x) dx = ln|x| + C sur un intervalle ne contenant pas 0 ; ∫ eˣ dx = eˣ + C ; ∫ aˣ dx = aˣ/ln a + C pour a > 0 et a ≠ 1 ; ∫ sin x dx = −cos x + C ; ∫ cos x dx = sin x + C ; ∫ sec² x dx = tan x + C.',
          'Primitives liées aux fonctions trigonométriques réciproques : ∫ 1/(1 + x²) dx = arctan x + C et ∫ 1/√(1 − x²) dx = arcsin x + C pour −1 < x < 1. Par linéarité, ∫ [c·f(x) + g(x)] dx = c·∫ f(x) dx + ∫ g(x) dx. On vérifie toujours une primitive en la dérivant.',
          'Théorème de la variation nette : si F est dérivable et si F′ est continue sur [a, b], alors ∫ₐᵇ F′(x) dx = F(b) − F(a). L’intégrale d’un taux de variation donne la variation totale de la quantité. Exemples : l’intégrale d’un débit donne un volume, l’intégrale d’une vitesse donne une variation de position.',
          'Déplacement et distance. Si v(t) est la vitesse algébrique d’un mobile sur une droite, le déplacement entre t = a et t = b est ∫ₐᵇ v(t) dt, qui peut être négatif ou nul. La distance totale parcourue est ∫ₐᵇ |v(t)| dt. Pour la calculer, on cherche les instants où v change de signe et on sépare l’intégrale en morceaux.',
          'Fonctions paires et impaires. Pour f impaire, ∫₋ₐᵃ f(x) dx = 0. Pour f paire, ∫₋ₐᵃ f(x) dx = 2·∫₀ᵃ f(x) dx. Ces propriétés évitent parfois de longs calculs. Attention : on ne peut appliquer ces règles que sur un intervalle symétrique par rapport à 0.'
        ],
        example: {
          statement: 'Un mobile a pour vitesse v(t) = 2t − 4 (en m/s) sur l’intervalle [0, 5] (en s). Calculer son déplacement et la distance totale parcourue.',
          calculation: 'Une primitive de v est t² − 4t. Déplacement : ∫₀⁵ (2t − 4) dt = [t² − 4t]₀⁵ = (25 − 20) − 0 = 5. La vitesse s’annule en t = 2, est négative sur [0, 2] et positive sur [2, 5]. Distance : ∫₀² |v| dt = −[t² − 4t]₀² = −(4 − 8) = 4, puis ∫₂⁵ v dt = [t² − 4t]₂⁵ = 5 − (−4) = 9. Total : 4 + 9 = 13.',
          answer: 'Le déplacement est de 5 m et la distance totale parcourue est de 13 m.'
        },
        exercise: {
          question: 'Déterminer ∫ (4x³ − 2x + 1) dx et vérifier le résultat par dérivation.',
          answer: 'Par linéarité, ∫ (4x³ − 2x + 1) dx = x⁴ − x² + x + C. Vérification : la dérivée de x⁴ − x² + x + C est 4x³ − 2x + 1.'
        },
        exercises: [
          {
            question: 'Calculer ∫₁⁴ √x dx.',
            answer: 'On écrit √x = x^(1/2), de primitive (2/3)x^(3/2). Donc ∫₁⁴ √x dx = (2/3)(4^(3/2) − 1) = (2/3)(8 − 1) = 14/3.'
          },
          {
            question: 'Calculer ∫₀¹ eˣ dx.',
            answer: '[eˣ]₀¹ = e − 1.'
          },
          {
            question: 'Pourquoi écrit-on ln|x| et non ln x pour une primitive de 1/x ?',
            answer: 'La fonction 1/x est définie pour tout x ≠ 0, alors que ln x n’est défini que pour x > 0. La dérivée de ln|x| est 1/x aussi bien pour x > 0 que pour x < 0.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.4 Integration Formulas and the Net Change Theorem', url: 'https://openstax.org/books/calculus-volume-1/pages/5-4-integration-formulas-and-the-net-change-theorem' },
          { title: 'OpenStax — Calculus Volume 1, 4.10 Antiderivatives', url: 'https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives' },
          { title: 'Wikipedia — Antiderivative', url: 'https://en.wikipedia.org/wiki/Antiderivative' },
          { title: 'Wikipedia — List of integrals', url: 'https://en.wikipedia.org/wiki/Lists_of_integrals' }
        ]
      }
    },
    {
      id: 'substitution-parties',
      title: 'Changement de variable et intégration par parties',
      field: 'Mathématiques · Analyse · Techniques d’intégration',
      summary: 'Maîtriser les deux techniques de base qui transforment une intégrale difficile en intégrale plus simple.',
      lesson: {
        sections: [
          'Le changement de variable (ou substitution) est la lecture inverse de la dérivée d’une fonction composée. Comme (F(g(x)))′ = F′(g(x))·g′(x), on a ∫ f(g(x))·g′(x) dx = ∫ f(u) du avec u = g(x) et du = g′(x) dx, où f = F′. On l’utilise lorsque l’intégrande contient une fonction composée multipliée par la dérivée de la fonction intérieure, à un facteur constant près.',
          'Méthode : (1) choisir u = g(x), souvent la fonction intérieure ou ce qui se trouve sous une racine, un exposant ou un dénominateur ; (2) calculer du = g′(x) dx ; (3) réécrire entièrement l’intégrale en fonction de u ; (4) calculer la primitive ; (5) revenir à x pour une intégrale indéfinie.',
          'Pour une intégrale définie, on change aussi les bornes : ∫ₐᵇ f(g(x))·g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du. Il n’est alors pas nécessaire de revenir à la variable x. La fonction g doit être dérivable avec g′ continue, et f continue sur l’image de g.',
          'L’intégration par parties est la lecture inverse de la dérivée d’un produit. De (u·v)′ = u′·v + u·v′, on déduit ∫ u dv = u·v − ∫ v du, c’est-à-dire ∫ u(x)·v′(x) dx = u(x)·v(x) − ∫ u′(x)·v(x) dx. Pour une intégrale définie : ∫ₐᵇ u·v′ dx = [u·v]ₐᵇ − ∫ₐᵇ u′·v dx.',
          'Choix de u et de dv. On choisit u de sorte que u′ soit plus simple que u, et dv de sorte que v soit calculable. Une règle pratique, présentée dans OpenStax, est le mnémonique LIATE : on choisit u dans l’ordre Logarithmes, fonctions trigonométriques Inverses, fonctions Algébriques (polynômes), fonctions Trigonométriques, fonctions Exponentielles. C’est une aide heuristique et non une règle absolue.',
          'Cas particuliers utiles : pour ∫ ln x dx, on prend u = ln x et dv = dx, ce qui donne x·ln x − x + C. Il arrive qu’il faille intégrer par parties plusieurs fois, par exemple pour ∫ x² eˣ dx. Dans certains cas, comme ∫ eˣ sin x dx, deux intégrations par parties font réapparaître l’intégrale de départ, et l’on résout alors une équation pour la déterminer.'
        ],
        example: {
          statement: 'Calculer ∫₀² 2x(x² + 1)³ dx par changement de variable, puis ∫₀¹ x·eˣ dx par parties.',
          calculation: 'Première intégrale : on pose u = x² + 1, donc du = 2x dx. Bornes : x = 0 donne u = 1 et x = 2 donne u = 5. L’intégrale devient ∫₁⁵ u³ du = [u⁴/4]₁⁵ = (625 − 1)/4 = 156. Seconde intégrale : on pose u = x et dv = eˣ dx, donc du = dx et v = eˣ. Alors ∫₀¹ x·eˣ dx = [x·eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1.',
          answer: '∫₀² 2x(x² + 1)³ dx = 156 et ∫₀¹ x·eˣ dx = 1.'
        },
        exercise: {
          question: 'Déterminer ∫ x·cos x dx par parties et vérifier par dérivation.',
          answer: 'On pose u = x et dv = cos x dx, donc du = dx et v = sin x. Alors ∫ x·cos x dx = x·sin x − ∫ sin x dx = x·sin x + cos x + C. Vérification : (x·sin x + cos x)′ = sin x + x·cos x − sin x = x·cos x.'
        },
        exercises: [
          {
            question: 'Déterminer ∫ cos(3x) dx.',
            answer: 'On pose u = 3x, donc du = 3 dx. Alors ∫ cos(3x) dx = (1/3)·∫ cos u du = (1/3)·sin(3x) + C.'
          },
          {
            question: 'Calculer ∫₀¹ 2x·e^(x²) dx.',
            answer: 'On pose u = x², du = 2x dx, les bornes deviennent 0 et 1. Alors ∫₀¹ eᵘ du = e − 1.'
          },
          {
            question: 'Montrer que ∫ ln x dx = x·ln x − x + C.',
            answer: 'On pose u = ln x et dv = dx, donc du = (1/x) dx et v = x. Alors ∫ ln x dx = x·ln x − ∫ x·(1/x) dx = x·ln x − x + C.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.5 Substitution', url: 'https://openstax.org/books/calculus-volume-1/pages/5-5-substitution' },
          { title: 'OpenStax — Calculus Volume 2, 3.1 Integration by Parts', url: 'https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts' },
          { title: 'Wikipedia — Integration by substitution', url: 'https://en.wikipedia.org/wiki/Integration_by_substitution' },
          { title: 'Wikipedia — Integration by parts', url: 'https://en.wikipedia.org/wiki/Integration_by_parts' }
        ]
      }
    },
    {
      id: 'applications-aires-volumes',
      title: 'Applications : aires entre courbes et volumes',
      field: 'Mathématiques · Analyse · Applications géométriques de l’intégrale',
      summary: 'Utiliser l’intégrale pour calculer des aires entre deux courbes, des volumes de solides et des longueurs de courbes.',
      lesson: {
        sections: [
          'Le principe commun des applications géométriques est de découper la grandeur cherchée en petits éléments, d’en écrire une valeur approchée sous forme de somme de Riemann, puis de passer à la limite pour obtenir une intégrale. On retrouve ainsi les aires, les volumes et les longueurs.',
          'Aire entre deux courbes. Si f(x) ≥ g(x) sur [a, b], l’aire de la région comprise entre les courbes y = f(x) et y = g(x) est A = ∫ₐᵇ [f(x) − g(x)] dx. Si les courbes se croisent sur [a, b], on calcule d’abord les abscisses d’intersection, on découpe l’intervalle, et on intègre sur chaque morceau la différence « courbe du dessus moins courbe du dessous » ; ce qui revient à intégrer |f(x) − g(x)|.',
          'Volume par tranches. Si un solide s’étend de x = a à x = b et si l’aire de sa section perpendiculaire à l’axe des x au point x est A(x), son volume est V = ∫ₐᵇ A(x) dx, pourvu que A soit continue. C’est le principe général dont découlent les méthodes suivantes.',
          'Méthode des disques. Si f est continue et positive sur [a, b], le solide obtenu en faisant tourner la région sous y = f(x) autour de l’axe des x a pour sections des disques de rayon f(x). Son volume est V = π·∫ₐᵇ [f(x)]² dx. Méthode des rondelles : si on fait tourner la région comprise entre y = f(x) et y = g(x) avec f(x) ≥ g(x) ≥ 0, alors V = π·∫ₐᵇ ([f(x)]² − [g(x)]²) dx.',
          'Méthode des coques cylindriques. Pour une rotation autour de l’axe des y d’une région sous y = f(x) avec 0 ≤ a < b, le volume est V = 2π·∫ₐᵇ x·f(x) dx. Chaque coque de rayon x, de hauteur f(x) et de petite épaisseur dx a pour volume approché 2π·x·f(x)·dx. Cette méthode évite parfois d’exprimer x en fonction de y.',
          'Longueur d’une courbe. Si f est dérivable avec f′ continue sur [a, b], la longueur de la courbe y = f(x) entre x = a et x = b est L = ∫ₐᵇ √(1 + [f′(x)]²) dx. Cette formule vient du théorème de Pythagore appliqué à de petits segments de la courbe. Elle conduit souvent à des intégrales difficiles, que l’on évalue parfois numériquement.',
          'Pour vérifier un résultat, on contrôle son ordre de grandeur et on recoupe avec une formule connue. Par exemple, la méthode des disques redonne le volume de la sphère et du cône, ce qui confirme la cohérence de la méthode.'
        ],
        example: {
          statement: 'Calculer l’aire comprise entre y = x et y = x² sur [0, 1], puis le volume obtenu en faisant tourner la région sous y = √x, pour 0 ≤ x ≤ 4, autour de l’axe des x.',
          calculation: 'Intersection : x = x² donne x = 0 ou x = 1. Sur ]0, 1[, x ≥ x². Aire = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6. Volume par disques : V = π·∫₀⁴ (√x)² dx = π·∫₀⁴ x dx = π·[x²/2]₀⁴ = π·8 = 8π.',
          answer: 'L’aire vaut 1/6 et le volume vaut 8π.'
        },
        exercise: {
          question: 'Calculer l’aire de la région comprise entre la parabole y = x² et la droite y = 4.',
          answer: 'Intersection : x² = 4 donne x = −2 ou x = 2. Sur [−2, 2], la droite est au-dessus. Aire = ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 16 − 16/3 = 32/3.'
        },
        exercises: [
          {
            question: 'Retrouver le volume d’une sphère de rayon r en faisant tourner le demi-disque y = √(r² − x²) autour de l’axe des x.',
            answer: 'V = π·∫₋ᵣʳ (r² − x²) dx = π·[r²x − x³/3]₋ᵣʳ = π·(2r³ − 2r³/3) = 4πr³/3.'
          },
          {
            question: 'Retrouver le volume d’un cône de rayon de base r et de hauteur h, en faisant tourner y = (r/h)x sur [0, h] autour de l’axe des x.',
            answer: 'V = π·∫₀ʰ (r·x/h)² dx = π·(r²/h²)·[x³/3]₀ʰ = π·r²·h/3.'
          },
          {
            question: 'Que faut-il faire pour calculer l’aire entre deux courbes qui se croisent à l’intérieur de [a, b] ?',
            answer: 'Il faut déterminer les points d’intersection, découper [a, b] en intervalles sur lesquels une courbe reste au-dessus de l’autre, puis additionner les intégrales de « dessus moins dessous » ; ce qui revient à intégrer |f(x) − g(x)|.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 2, 2.1 Areas between Curves', url: 'https://openstax.org/books/calculus-volume-2/pages/2-1-areas-between-curves' },
          { title: 'OpenStax — Calculus Volume 2, 2.2 Determining Volumes by Slicing', url: 'https://openstax.org/books/calculus-volume-2/pages/2-2-determining-volumes-by-slicing' },
          { title: 'OpenStax — Calculus Volume 2, 2.3 Volumes of Revolution: Cylindrical Shells', url: 'https://openstax.org/books/calculus-volume-2/pages/2-3-volumes-of-revolution-cylindrical-shells' },
          { title: 'OpenStax — Calculus Volume 2, 2.4 Arc Length of a Curve and Surface Area', url: 'https://openstax.org/books/calculus-volume-2/pages/2-4-arc-length-of-a-curve-and-surface-area' },
          { title: 'Wikipedia — Disc integration', url: 'https://en.wikipedia.org/wiki/Disc_integration' },
          { title: 'Wikipedia — Shell integration', url: 'https://en.wikipedia.org/wiki/Shell_integration' }
        ]
      }
    }
  ]
},

{
  id: 'math-probabilites',
  title: 'Probabilités',
  note: 'Six chapitres sur les probabilités : espace probabilisé et axiomes, probabilités conditionnelles et théorème de Bayes, dénombrement, variables aléatoires discrètes, lois binomiale et de Poisson, puis variables continues, loi normale et théorème central limite. Les exemples numériques sont des modèles idéalisés.',
  chapters: [
    {
      id: 'espace-probabilise',
      title: 'Espace probabilisé, événements et axiomes',
      field: 'Mathématiques · Probabilités · Fondements',
      summary: 'Définir une expérience aléatoire, des événements et une mesure de probabilité, puis démontrer les règles de calcul de base.',
      lesson: {
        sections: [
          'Une expérience aléatoire est une expérience dont le résultat ne peut pas être prévu avec certitude, mais dont l’ensemble des résultats possibles est connu. Cet ensemble s’appelle l’univers et se note Ω. Un événement est une partie de Ω : par exemple, pour un lancer de dé, Ω = {1, 2, 3, 4, 5, 6} et « obtenir un nombre pair » est l’événement {2, 4, 6}. L’événement certain est Ω et l’événement impossible est l’ensemble vide ∅.',
          'On combine les événements avec les opérations sur les ensembles : A ∪ B (A ou B), A ∩ B (A et B) et Aᶜ (le contraire de A). Deux événements sont incompatibles (ou disjoints) si A ∩ B = ∅. Il ne faut pas confondre incompatibilité et indépendance, notion étudiée au chapitre suivant.',
          'Les premières réflexions systématiques sur le calcul des chances sont associées à la correspondance entre Blaise Pascal et Pierre de Fermat en 1654, à propos de problèmes de jeux de hasard. Pierre-Simon de Laplace a ensuite développé la théorie dans sa Théorie analytique des probabilités (1812). La formalisation moderne repose sur la théorie de la mesure : Andreï Kolmogorov a publié en 1933 les axiomes qui fondent aujourd’hui la théorie.',
          'Les axiomes de Kolmogorov définissent une probabilité P sur Ω : (1) pour tout événement A, P(A) ≥ 0 ; (2) P(Ω) = 1 ; (3) pour toute suite d’événements deux à deux incompatibles A₁, A₂, …, P(A₁ ∪ A₂ ∪ …) = P(A₁) + P(A₂) + …. Dans le cas d’un nombre fini d’événements, la troisième condition se réduit à P(A ∪ B) = P(A) + P(B) lorsque A ∩ B = ∅.',
          'Conséquences des axiomes : P(∅) = 0 ; P(Aᶜ) = 1 − P(A) ; 0 ≤ P(A) ≤ 1 ; si A ⊂ B alors P(A) ≤ P(B) ; et, pour deux événements quelconques, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Cette dernière formule corrige le double comptage de A ∩ B. Passer par l’événement contraire est souvent la méthode la plus rapide pour calculer une probabilité du type « au moins un ».',
          'Cas de l’équiprobabilité. Si Ω est fini et si tous les résultats élémentaires ont la même probabilité, alors P(A) = |A| / |Ω|, c’est-à-dire le nombre de cas favorables divisé par le nombre de cas possibles. Cette formule n’est valable que si l’hypothèse d’équiprobabilité est justifiée : par exemple, pour la somme de deux dés, les onze valeurs de 2 à 12 ne sont pas équiprobables, alors que les 36 couples ordonnés (premier dé, second dé) le sont pour des dés équilibrés.',
          'Interprétations de la probabilité. Dans l’interprétation fréquentiste, P(A) est la limite de la fréquence relative de A quand le nombre de répétitions tend vers l’infini, ce que justifie la loi des grands nombres vue au dernier chapitre. Dans l’interprétation bayésienne, la probabilité mesure un degré de croyance. Les règles de calcul sont les mêmes dans les deux cas.'
        ],
        formula: {
          label: 'AXIOMES ET RÈGLES DE BASE',
          text: 'P(A) ≥ 0  |  P(Ω) = 1  |  P(Aᶜ) = 1 − P(A)  |  P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'
        },
        example: {
          statement: 'On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme des deux faces soit égale à 7 ?',
          calculation: 'L’univers contient 6 × 6 = 36 couples ordonnés équiprobables. Les couples de somme 7 sont (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) et (6, 1), soit 6 cas favorables. Donc P = 6/36.',
          answer: 'La probabilité d’obtenir une somme égale à 7 est 6/36 = 1/6, soit environ 0,167.'
        },
        exercise: {
          question: 'On lance deux dés équilibrés. Quelle est la probabilité d’obtenir au moins un 6 ?',
          answer: 'L’événement contraire est « aucun 6 » : 5 × 5 = 25 couples sur 36. Donc P = 1 − 25/36 = 11/36, soit environ 0,306.'
        },
        exercises: [
          {
            question: 'Si P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2, que vaut P(A ∪ B) ?',
            answer: 'P(A ∪ B) = 0,5 + 0,4 − 0,2 = 0,7.'
          },
          {
            question: 'Une personne affirme que la probabilité d’un événement est −0,2. Pourquoi est-ce impossible ?',
            answer: 'Le premier axiome impose P(A) ≥ 0. Une probabilité est toujours comprise entre 0 et 1.'
          },
          {
            question: 'Pour la somme de deux dés, peut-on dire que P(somme = 7) = 1/11 parce qu’il y a 11 sommes possibles ?',
            answer: 'Non. Les sommes de 2 à 12 ne sont pas équiprobables. Il faut compter dans l’univers des 36 couples équiprobables : P(somme = 7) = 6/36 = 1/6.'
          }
        ],
        equationDetails: [
          {
            title: 'Axiomes de Kolmogorov (cas fini)',
            formula: 'P(A) ≥ 0  ;  P(Ω) = 1  ;  P(A ∪ B) = P(A) + P(B) si A ∩ B = ∅',
            explanation: 'Une probabilité est une fonction positive, de valeur totale 1, qui s’additionne sur des événements incompatibles. Toutes les autres règles s’en déduisent.',
            parameters: 'P : probabilité (sans unité, entre 0 et 1) ; Ω : univers ; A, B : événements, c’est-à-dire des parties de Ω ; ∅ : ensemble vide.',
            example: 'Pour un dé équilibré, A = {1, 2} et B = {5} sont incompatibles : P(A ∪ B) = 2/6 + 1/6.',
            result: 'P(A ∪ B) = 1/2.'
          },
          {
            title: 'Équiprobabilité',
            formula: 'P(A) = |A| / |Ω|',
            explanation: 'Quand tous les résultats élémentaires ont la même probabilité, la probabilité d’un événement est le rapport du nombre de cas favorables au nombre de cas possibles.',
            parameters: '|A| : nombre d’éléments de A (cas favorables) ; |Ω| : nombre d’éléments de l’univers fini (cas possibles) ; P(A) : probabilité (sans unité).',
            example: 'Pour un dé équilibré, A = « nombre pair » = {2, 4, 6} : P(A) = 3/6.',
            result: 'P(A) = 1/2.'
          },
          {
            title: 'Événement contraire',
            formula: 'P(Aᶜ) = 1 − P(A)',
            explanation: 'A et Aᶜ sont incompatibles et leur union est Ω, donc P(A) + P(Aᶜ) = 1. On l’utilise pour les événements du type « au moins un ».',
            parameters: 'Aᶜ : événement contraire de A (A ne se réalise pas) ; P(A) : probabilité de A.',
            example: 'Probabilité d’obtenir au moins un pile en 3 lancers d’une pièce équilibrée : l’événement contraire est « trois faces », de probabilité (1/2)³ = 1/8.',
            result: 'P(au moins un pile) = 1 − 1/8 = 7/8.'
          },
          {
            title: 'Probabilité d’une union',
            formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
            explanation: 'Quand A et B ne sont pas incompatibles, la somme P(A) + P(B) compte deux fois A ∩ B ; on retire donc cette probabilité une fois.',
            parameters: 'A, B : événements quelconques ; A ∩ B : A et B se réalisent ensemble ; A ∪ B : l’un au moins se réalise.',
            example: 'Si P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2 : P(A ∪ B) = 0,5 + 0,4 − 0,2.',
            result: 'P(A ∪ B) = 0,7.'
          }
        ],
        sources: [
          { title: 'OpenStax — Introductory Statistics 2e, 3.1 Terminology', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology' },
          { title: 'OpenStax — Introductory Statistics 2e, 3.3 Two Basic Rules of Probability', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability' },
          { title: 'OpenStax — Precalculus 2e, 11.7 Probability', url: 'https://openstax.org/books/precalculus-2e/pages/11-7-probability' },
          { title: 'Wikipedia — Probability axioms', url: 'https://en.wikipedia.org/wiki/Probability_axioms' }
        ]
      }
    },
    {
      id: 'probabilites-conditionnelles',
      title: 'Probabilités conditionnelles, indépendance et théorème de Bayes',
      field: 'Mathématiques · Probabilités · Information partielle',
      summary: 'Mettre à jour une probabilité lorsqu’une information est connue, caractériser l’indépendance et inverser un conditionnement avec la formule de Bayes.',
      lesson: {
        sections: [
          'La probabilité conditionnelle de A sachant B, notée P(A | B), mesure la probabilité de A lorsqu’on sait que B s’est réalisé. Pour P(B) > 0, elle est définie par P(A | B) = P(A ∩ B) / P(B). Intuitivement, on restreint l’univers à B et on renormalise. Pour une probabilité équiprobable, P(A | B) = |A ∩ B| / |B|.',
          'En réécrivant la définition, on obtient la formule des probabilités composées : P(A ∩ B) = P(A | B)·P(B) = P(B | A)·P(A). Elle se généralise : P(A₁ ∩ A₂ ∩ A₃) = P(A₁)·P(A₂ | A₁)·P(A₃ | A₁ ∩ A₂). C’est le principe du calcul sur un arbre de probabilités : on multiplie les probabilités le long d’une branche.',
          'Deux événements A et B sont indépendants si P(A ∩ B) = P(A)·P(B). Si P(B) > 0, cela équivaut à P(A | B) = P(A) : savoir que B s’est réalisé ne modifie pas la probabilité de A. Attention : deux événements incompatibles de probabilités non nulles ne sont jamais indépendants, puisque P(A ∩ B) = 0 alors que P(A)·P(B) > 0.',
          'Formule des probabilités totales. Si B₁, …, Bₖ forment une partition de Ω (des événements incompatibles deux à deux, de probabilités non nulles, dont l’union est Ω), alors pour tout événement A : P(A) = P(A | B₁)·P(B₁) + … + P(A | Bₖ)·P(Bₖ). On décompose le calcul selon les cas possibles.',
          'Théorème de Bayes. Avec les mêmes hypothèses et P(A) > 0, P(Bⱼ | A) = P(A | Bⱼ)·P(Bⱼ) / [P(A | B₁)·P(B₁) + … + P(A | Bₖ)·P(Bₖ)]. Il permet d’inverser un conditionnement : passer de « probabilité du résultat sachant la cause » à « probabilité de la cause sachant le résultat ». Thomas Bayes est l’auteur d’un mémoire publié à titre posthume en 1763 ; Laplace a ensuite généralisé et diffusé ce raisonnement.',
          'Erreur fréquente : confondre P(A | B) et P(B | A). Dans le cas d’un test de dépistage pour une maladie rare, même un test précis peut avoir une valeur prédictive positive faible, car les faux positifs issus de la grande population saine sont plus nombreux que les vrais positifs. Cet effet est appelé négligence du taux de base. Le calcul explicite avec la formule de Bayes évite ce piège.',
          'Probabilités avec ou sans remise. Dans un tirage sans remise, les tirages successifs ne sont pas indépendants : la composition de l’urne change. Dans un tirage avec remise, ils le sont. Le calcul par probabilités conditionnelles successives traite les deux cas.'
        ],
        formula: {
          label: 'PROBABILITÉ CONDITIONNELLE ET BAYES',
          text: 'P(A | B) = P(A ∩ B) / P(B)  |  P(A ∩ B) = P(A)P(B) si A, B indépendants  |  P(Bⱼ | A) = P(A | Bⱼ)P(Bⱼ) / Σᵢ P(A | Bᵢ)P(Bᵢ)'
        },
        example: {
          statement: 'Une maladie touche 1 % d’une population. Un test la détecte dans 95 % des cas chez les malades (sensibilité) et donne un résultat positif à tort chez 5 % des personnes saines. Une personne a un test positif. Quelle est la probabilité qu’elle soit malade ?',
          calculation: 'Soit M « malade » et T « test positif ». P(M) = 0,01, P(T | M) = 0,95 et P(T | Mᶜ) = 0,05. Probabilités totales : P(T) = 0,95 × 0,01 + 0,05 × 0,99 = 0,0095 + 0,0495 = 0,059. Bayes : P(M | T) = 0,0095 / 0,059 ≈ 0,161.',
          answer: 'La probabilité d’être malade sachant que le test est positif est d’environ 16,1 %, bien inférieure à la sensibilité de 95 %, car la maladie est rare.'
        },
        exercise: {
          question: 'Une urne contient 3 boules rouges et 2 boules bleues. On tire deux boules sans remise. Quelle est la probabilité d’obtenir deux boules rouges ?',
          answer: 'P(R₁) = 3/5 et P(R₂ | R₁) = 2/4. Donc P(R₁ ∩ R₂) = 3/5 × 2/4 = 6/20 = 3/10 = 0,3.'
        },
        exercises: [
          {
            question: 'Si A et B sont indépendants avec P(A) = 0,3 et P(B) = 0,5, que vaut P(A ∩ B) ?',
            answer: 'P(A ∩ B) = 0,3 × 0,5 = 0,15.'
          },
          {
            question: 'Deux événements incompatibles, tous deux de probabilité non nulle, peuvent-ils être indépendants ?',
            answer: 'Non. Pour des événements incompatibles, P(A ∩ B) = 0, alors que P(A)·P(B) est strictement positif.'
          },
          {
            question: 'On lance deux dés équilibrés. Quelle est la probabilité que le second dé indique 6 sachant que la somme vaut 7 ?',
            answer: 'Six couples donnent une somme de 7 et un seul a un 6 sur le second dé, le couple (1, 6). Donc P = 1/6.'
          }
        ],
        equationDetails: [
          {
            title: 'Probabilité conditionnelle',
            formula: 'P(A | B) = P(A ∩ B) / P(B)  (P(B) > 0)',
            explanation: 'On restreint l’univers à l’événement B connu, puis on rapporte la probabilité de A ∩ B à celle de B.',
            parameters: 'P(A | B) : probabilité de A sachant B ; P(A ∩ B) : probabilité que A et B se réalisent ; P(B) : probabilité de B, strictement positive.',
            example: 'Deux dés équilibrés. A : « somme = 7 », B : « premier dé = 3 ». P(A ∩ B) = 1/36 et P(B) = 1/6.',
            result: 'P(A | B) = (1/36)/(1/6) = 1/6.'
          },
          {
            title: 'Indépendance',
            formula: 'P(A ∩ B) = P(A)·P(B)',
            explanation: 'Deux événements sont indépendants lorsque la réalisation de l’un ne change pas la probabilité de l’autre.',
            parameters: 'A, B : événements ; P(A), P(B) : leurs probabilités ; P(A ∩ B) : probabilité qu’ils se réalisent ensemble.',
            example: 'Deux lancers indépendants d’une pièce équilibrée, A = « pile au premier », B = « pile au second » : P(A ∩ B) = 1/2 × 1/2.',
            result: 'P(A ∩ B) = 1/4.'
          },
          {
            title: 'Formule des probabilités totales',
            formula: 'P(A) = Σᵢ P(A | Bᵢ)·P(Bᵢ)',
            explanation: 'Quand les Bᵢ forment une partition de Ω, on décompose P(A) selon la situation Bᵢ dans laquelle on se trouve.',
            parameters: 'Bᵢ : partition de Ω (incompatibles, de probabilités non nulles, d’union Ω) ; P(Bᵢ) : probabilité de chaque cas ; P(A | Bᵢ) : probabilité de A dans chaque cas.',
            example: 'La machine A produit 60 % des pièces avec 2 % de défauts ; la machine B produit 40 % avec 5 % de défauts : P(D) = 0,02 × 0,6 + 0,05 × 0,4 = 0,012 + 0,020.',
            result: 'P(D) = 0,032, soit 3,2 % de pièces défectueuses.'
          },
          {
            title: 'Formule de Bayes',
            formula: 'P(Bⱼ | A) = P(A | Bⱼ)·P(Bⱼ) / Σᵢ P(A | Bᵢ)·P(Bᵢ)',
            explanation: 'La formule de Bayes calcule la probabilité d’une cause Bⱼ sachant qu’un résultat A est observé, à partir des probabilités du résultat sachant chaque cause.',
            parameters: 'Bⱼ : cause étudiée ; A : résultat observé, avec P(A) > 0 ; le dénominateur est P(A) donné par les probabilités totales.',
            example: 'Pour la production précédente, quelle est la probabilité que la pièce défectueuse vienne de A ? P(A | D) = 0,012 / 0,032.',
            result: 'P(A | D) = 0,375, soit 37,5 %.'
          }
        ],
        sources: [
          { title: 'OpenStax — Introductory Statistics 2e, 3.2 Independent and Mutually Exclusive Events', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events' },
          { title: 'OpenStax — Introductory Statistics 2e, 3.3 Two Basic Rules of Probability', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability' },
          { title: 'Wikipedia — Conditional probability', url: 'https://en.wikipedia.org/wiki/Conditional_probability' },
          { title: 'Wikipedia — Bayes’ theorem', url: 'https://en.wikipedia.org/wiki/Bayes%27_theorem' }
        ]
      }
    },
    {
      id: 'denombrement',
      title: 'Dénombrement : permutations, arrangements et combinaisons',
      field: 'Mathématiques · Probabilités · Analyse combinatoire',
      summary: 'Compter les cas possibles et favorables avec les principes multiplicatif et additif, les factorielles et les coefficients binomiaux.',
      lesson: {
        sections: [
          'Dans un modèle équiprobable, calculer une probabilité revient à compter. Le principe multiplicatif dit que si une procédure se fait en k étapes successives, avec n₁ choix à la première, n₂ à la deuxième, …, nₖ à la dernière (indépendamment des choix précédents), le nombre total de résultats est n₁ × n₂ × … × nₖ. Le principe additif dit que, pour deux choix s’excluant mutuellement, on additionne les nombres de possibilités.',
          'Permutations. Le nombre de façons d’ordonner n objets distincts est n! = n × (n − 1) × … × 2 × 1, avec la convention 0! = 1. Par exemple, il y a 5! = 120 façons de ranger 5 livres sur une étagère. Si certains objets sont identiques, on divise par les factorielles des effectifs de chaque type : le mot « MAMAN » a 5!/(2! × 2!) = 30 anagrammes, car M et A apparaissent chacun deux fois.',
          'Arrangements. Le nombre de façons de choisir k éléments parmi n en tenant compte de l’ordre, sans répétition, est A(n, k) = n!/(n − k)! = n × (n − 1) × … × (n − k + 1). Exemple : un podium de 3 coureurs parmi 10 correspond à A(10, 3) = 10 × 9 × 8 = 720 résultats possibles.',
          'Combinaisons. Le nombre de façons de choisir k éléments parmi n sans tenir compte de l’ordre est C(n, k) = n! / (k!·(n − k)!), noté aussi « k parmi n ». On a C(n, k) = C(n, n − k) et la relation de Pascal : C(n, k) = C(n − 1, k − 1) + C(n − 1, k). La relation entre arrangements et combinaisons est A(n, k) = C(n, k) × k!, car chaque groupe de k éléments peut être ordonné de k! façons.',
          'Théorème du binôme : (a + b)ⁿ = Σ C(n, k)·aⁿ⁻ᵏ·bᵏ, la somme portant sur k de 0 à n. Pour a = b = 1, on obtient Σ C(n, k) = 2ⁿ, le nombre de parties d’un ensemble à n éléments. Cette identité est à l’origine de la loi binomiale du chapitre 5.',
          'Tirages dans une urne. Pour un tirage simultané de n objets parmi N, tous les groupes de n objets sont équiprobables et il y en a C(N, n). Si l’urne contient K objets d’un type donné, la probabilité d’en obtenir exactement k est la loi hypergéométrique : P(X = k) = C(K, k)·C(N − K, n − k) / C(N, n). Elle modélise un tirage sans remise.',
          'Le problème des anniversaires illustre la puissance du dénombrement avec l’événement contraire : pour n personnes (année de 365 jours, naissances uniformes et indépendantes, 29 février ignoré), la probabilité qu’aucune ne partage la même date est 365 × 364 × … × (365 − n + 1) / 365ⁿ. Pour n = 23, la probabilité qu’au moins deux personnes aient le même anniversaire dépasse 1/2 : elle vaut environ 0,507.'
        ],
        formula: {
          label: 'DÉNOMBREMENT',
          text: 'n! = n(n − 1)…1  |  A(n, k) = n! / (n − k)!  |  C(n, k) = n! / (k!(n − k)!)'
        },
        example: {
          statement: 'Au loto, on choisit 6 numéros parmi 49 sans tenir compte de l’ordre. Combien y a-t-il de grilles possibles et quelle est la probabilité que la grille choisie soit exactement la grille gagnante ?',
          calculation: 'Le nombre de grilles est C(49, 6) = 49! / (6!·43!) = (49 × 48 × 47 × 46 × 45 × 44) / 720 = 13 983 816. Chaque grille est équiprobable, donc la probabilité d’en gagner une donnée est 1/13 983 816.',
          answer: 'Il y a 13 983 816 grilles possibles ; la probabilité de tirer exactement la grille choisie est 1/13 983 816, soit environ 7,15 × 10⁻⁸.'
        },
        exercise: {
          question: 'Combien d’anagrammes (avec ou sans sens) peut-on former avec les lettres distinctes du mot MATH ?',
          answer: 'Les 4 lettres sont distinctes, donc le nombre d’anagrammes est 4! = 4 × 3 × 2 × 1 = 24.'
        },
        exercises: [
          {
            question: 'Calculer C(5, 2) et vérifier que C(5, 2) = C(5, 3).',
            answer: 'C(5, 2) = 5!/(2!·3!) = 120/12 = 10 et C(5, 3) = 5!/(3!·2!) = 10. La symétrie C(n, k) = C(n, n − k) est vérifiée.'
          },
          {
            question: 'Une urne contient 4 boules rouges et 6 boules bleues. On tire simultanément 3 boules. Quelle est la probabilité d’obtenir exactement 2 boules rouges ?',
            answer: 'P = C(4, 2)·C(6, 1) / C(10, 3) = 6 × 6 / 120 = 36/120 = 0,3.'
          },
          {
            question: 'Dans un groupe de 23 personnes, quelle est la probabilité approximative qu’au moins deux aient la même date d’anniversaire (année de 365 jours, naissances uniformes) ?',
            answer: 'Environ 0,507, soit un peu plus d’une chance sur deux.'
          }
        ],
        equationDetails: [
          {
            title: 'Permutations',
            formula: 'n! = n × (n − 1) × … × 2 × 1  et  0! = 1',
            explanation: 'Le nombre d’ordres possibles de n objets distincts est n!, car il y a n choix pour la première place, n − 1 pour la deuxième, etc.',
            parameters: 'n : nombre d’objets distincts (entier ≥ 0) ; n! : factorielle de n.',
            example: 'Ranger 5 livres distincts sur une étagère : 5! = 5 × 4 × 3 × 2 × 1.',
            result: '120 rangements possibles.'
          },
          {
            title: 'Arrangements',
            formula: 'A(n, k) = n! / (n − k)!',
            explanation: 'On choisit k éléments parmi n en tenant compte de l’ordre et sans répétition : n choix pour le premier, n − 1 pour le deuxième, etc., jusqu’au k-ième.',
            parameters: 'n : nombre d’éléments disponibles ; k : nombre d’éléments choisis (0 ≤ k ≤ n) ; A(n, k) : nombre de suites ordonnées sans répétition.',
            example: 'Podium de 3 coureurs parmi 10 : A(10, 3) = 10 × 9 × 8.',
            result: '720 podiums possibles.'
          },
          {
            title: 'Combinaisons',
            formula: 'C(n, k) = n! / (k!·(n − k)!)',
            explanation: 'On compte les groupes non ordonnés de k éléments parmi n. On divise A(n, k) par k! car les k! ordres d’un même groupe donnent le même groupe.',
            parameters: 'n : nombre d’éléments disponibles ; k : taille du groupe (0 ≤ k ≤ n) ; C(n, k) : coefficient binomial, aussi noté « k parmi n ».',
            example: 'Choisir 6 numéros parmi 49 : C(49, 6) = (49 × 48 × 47 × 46 × 45 × 44) / 720.',
            result: '13 983 816 combinaisons.'
          },
          {
            title: 'Loi hypergéométrique',
            formula: 'P(X = k) = C(K, k)·C(N − K, n − k) / C(N, n)',
            explanation: 'On tire n objets sans remise dans une population de N objets dont K sont d’un type donné ; X est le nombre d’objets de ce type obtenus.',
            parameters: 'N : effectif de la population ; K : effectif du type étudié ; n : taille du tirage ; k : nombre d’objets du type étudié obtenus (0 ≤ k ≤ min(n, K)).',
            example: 'Urne de N = 10 boules dont K = 4 rouges, tirage de n = 3 boules, k = 2 : P = C(4, 2)·C(6, 1) / C(10, 3) = 6 × 6 / 120.',
            result: 'P(X = 2) = 0,3.'
          }
        ],
        sources: [
          { title: 'OpenStax — Precalculus 2e, 11.5 Counting Principles', url: 'https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles' },
          { title: 'OpenStax — Precalculus 2e, 11.6 Binomial Theorem', url: 'https://openstax.org/books/precalculus-2e/pages/11-6-binomial-theorem' },
          { title: 'OpenStax — Introductory Statistics 2e, 4.5 Hypergeometric Distribution', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution' },
          { title: 'Wikipedia — Combination', url: 'https://en.wikipedia.org/wiki/Combination' },
          { title: 'Wikipedia — Birthday problem', url: 'https://en.wikipedia.org/wiki/Birthday_problem' }
        ]
      }
    },
    {
      id: 'variables-discretes',
      title: 'Variables aléatoires discrètes : espérance et variance',
      field: 'Mathématiques · Probabilités · Variables aléatoires',
      summary: 'Décrire une variable aléatoire discrète par sa loi, calculer son espérance, sa variance et son écart type, et utiliser les propriétés de linéarité.',
      lesson: {
        sections: [
          'Une variable aléatoire est une fonction X qui associe un nombre réel à chaque résultat d’une expérience aléatoire. Elle est discrète si elle prend un nombre fini de valeurs, ou une infinité dénombrable de valeurs (0, 1, 2, …). Par exemple, le nombre de piles en 10 lancers est une variable aléatoire discrète. La notation P(X = x) désigne la probabilité que X prenne la valeur x.',
          'La loi de X est la liste des valeurs x₁, x₂, … et des probabilités pᵢ = P(X = xᵢ). Elle vérifie pᵢ ≥ 0 et Σ pᵢ = 1. La fonction de répartition est F(x) = P(X ≤ x) : elle est croissante, comprise entre 0 et 1, constante par morceaux dans le cas discret, et vérifie P(a < X ≤ b) = F(b) − F(a).',
          'L’espérance (ou moyenne) de X est E(X) = Σ xᵢ·pᵢ. C’est la moyenne pondérée des valeurs par leurs probabilités, interprétée comme la valeur moyenne obtenue sur un grand nombre de répétitions. Elle n’est pas nécessairement une valeur que X peut prendre : pour un dé, E(X) = 3,5. Pour une fonction g, E(g(X)) = Σ g(xᵢ)·pᵢ.',
          'La variance mesure la dispersion autour de l’espérance : Var(X) = E[(X − μ)²] avec μ = E(X). La formule de Kœnig–Huygens donne un calcul plus pratique : Var(X) = E(X²) − [E(X)]². L’écart type est σ = √Var(X), exprimé dans la même unité que X. Une variance est toujours positive ou nulle, et elle est nulle seulement si X est presque sûrement constante.',
          'Linéarité. Pour des constantes a et b : E(aX + b) = a·E(X) + b et Var(aX + b) = a²·Var(X). Pour deux variables X et Y quelconques, E(X + Y) = E(X) + E(Y). Si X et Y sont indépendantes, Var(X + Y) = Var(X) + Var(Y). Sans indépendance, il faut ajouter un terme de covariance : Var(X + Y) = Var(X) + Var(Y) + 2·Cov(X, Y).',
          'Interprétation décisionnelle. L’espérance d’un gain permet de juger un jeu : un jeu est équitable si l’espérance du gain algébrique est nulle. Cependant, l’espérance ne dit rien du risque : deux jeux de même espérance peuvent avoir des variances très différentes. Le choix entre eux dépend alors de l’aversion au risque de la personne.'
        ],
        formula: {
          label: 'ESPÉRANCE ET VARIANCE',
          text: 'E(X) = Σ xᵢpᵢ  |  Var(X) = E(X²) − [E(X)]²  |  E(aX + b) = aE(X) + b  |  Var(aX + b) = a²Var(X)'
        },
        example: {
          statement: 'Soit X le résultat d’un lancer d’un dé équilibré à six faces. Calculer E(X), Var(X) et l’écart type de X.',
          calculation: 'Chaque valeur de 1 à 6 a pour probabilité 1/6. E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = 3,5. E(X²) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Var(X) = 91/6 − 3,5² = 91/6 − 49/4 = (182 − 147)/12 = 35/12 ≈ 2,917. Écart type σ = √(35/12) ≈ 1,708.',
          answer: 'E(X) = 3,5, Var(X) = 35/12 ≈ 2,917 et σ ≈ 1,71.'
        },
        exercise: {
          question: 'On lance une pièce équilibrée. On gagne 3 € si on obtient pile et on perd 1 € si on obtient face. Quelle est l’espérance du gain ? Le jeu est-il équitable ?',
          answer: 'E(G) = 3 × 1/2 + (−1) × 1/2 = 1 €. L’espérance est non nulle (1 € par partie), donc le jeu n’est pas équitable : il est favorable au joueur.'
        },
        exercises: [
          {
            question: 'Si E(X) = 3,5 et Var(X) = 35/12, que valent E(2X + 1) et Var(2X + 1) ?',
            answer: 'E(2X + 1) = 2 × 3,5 + 1 = 8 et Var(2X + 1) = 2² × 35/12 = 35/3 ≈ 11,67.'
          },
          {
            question: 'Pour un dé équilibré, que vaut la fonction de répartition en x = 3 ?',
            answer: 'F(3) = P(X ≤ 3) = 3/6 = 1/2.'
          },
          {
            question: 'Une variance peut-elle être négative ?',
            answer: 'Non. Var(X) = E[(X − μ)²] est l’espérance d’un carré, donc elle est toujours positive ou nulle.'
          }
        ],
        equationDetails: [
          {
            title: 'Espérance d’une variable discrète',
            formula: 'E(X) = Σᵢ xᵢ·pᵢ',
            explanation: 'L’espérance est la moyenne des valeurs possibles, pondérée par leurs probabilités.',
            parameters: 'xᵢ : valeurs possibles de X ; pᵢ = P(X = xᵢ) : probabilités (Σ pᵢ = 1) ; E(X) : espérance, dans l’unité de X.',
            example: 'Pour un dé équilibré : E(X) = (1 + 2 + 3 + 4 + 5 + 6) × 1/6.',
            result: 'E(X) = 3,5.'
          },
          {
            title: 'Variance et formule de Kœnig–Huygens',
            formula: 'Var(X) = E[(X − μ)²] = E(X²) − [E(X)]²',
            explanation: 'La variance est l’écart quadratique moyen à l’espérance. La seconde écriture est généralement plus rapide pour les calculs.',
            parameters: 'μ = E(X) : espérance ; E(X²) = Σ xᵢ²·pᵢ ; Var(X) : variance, dans le carré de l’unité de X ; σ = √Var(X) : écart type.',
            example: 'Pour un dé équilibré : E(X²) = 91/6 et μ² = 12,25, donc Var(X) = 91/6 − 49/4.',
            result: 'Var(X) = 35/12 ≈ 2,917.'
          },
          {
            title: 'Transformation affine',
            formula: 'E(aX + b) = a·E(X) + b  et  Var(aX + b) = a²·Var(X)',
            explanation: 'Une translation de b ne change pas la dispersion ; une multiplication par a multiplie la variance par a².',
            parameters: 'a, b : constantes réelles ; X : variable aléatoire d’espérance E(X) et de variance Var(X).',
            example: 'Avec E(X) = 3,5, Var(X) = 35/12 et la variable 2X + 1 : E = 2 × 3,5 + 1 et Var = 4 × 35/12.',
            result: 'E(2X + 1) = 8 et Var(2X + 1) = 35/3.'
          },
          {
            title: 'Fonction de répartition',
            formula: 'F(x) = P(X ≤ x)  et  P(a < X ≤ b) = F(b) − F(a)',
            explanation: 'La fonction de répartition cumule les probabilités jusqu’à x. Elle est définie pour toute variable aléatoire, discrète ou continue.',
            parameters: 'F(x) : fonction de répartition, croissante, de limite 0 en −∞ et 1 en +∞ ; a < b : bornes de l’intervalle.',
            example: 'Pour un dé équilibré : P(2 < X ≤ 5) = F(5) − F(2) = 5/6 − 2/6.',
            result: 'P(2 < X ≤ 5) = 1/2.'
          }
        ],
        sources: [
          { title: 'OpenStax — Introductory Statistics 2e, 4.1 Probability Distribution Function (PDF) for a Discrete Random Variable', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable' },
          { title: 'OpenStax — Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation' },
          { title: 'Wikipedia — Expected value', url: 'https://en.wikipedia.org/wiki/Expected_value' },
          { title: 'Wikipedia — Variance', url: 'https://en.wikipedia.org/wiki/Variance' }
        ]
      }
    },
    {
      id: 'lois-binomiale-poisson',
      title: 'Lois discrètes usuelles : binomiale, géométrique et de Poisson',
      field: 'Mathématiques · Probabilités · Lois de probabilité',
      summary: 'Reconnaître et utiliser les lois de Bernoulli, binomiale, géométrique et de Poisson, avec leur espérance et leur variance.',
      lesson: {
        sections: [
          'Une épreuve de Bernoulli est une expérience à deux issues, succès (probabilité p) et échec (probabilité 1 − p). La variable X valant 1 en cas de succès et 0 sinon suit la loi de Bernoulli de paramètre p : E(X) = p et Var(X) = p(1 − p). Le nom rend hommage à Jacob Bernoulli, dont l’ouvrage Ars Conjectandi a été publié à titre posthume en 1713.',
          'Loi binomiale. On répète n épreuves de Bernoulli identiques et indépendantes, avec la même probabilité de succès p. Le nombre X de succès suit la loi binomiale B(n, p) : P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ pour k = 0, 1, …, n. On a E(X) = np et Var(X) = np(1 − p). Le facteur C(n, k) compte les positions possibles des k succès parmi les n épreuves.',
          'Conditions d’emploi. La loi binomiale suppose un nombre fixe d’épreuves, deux issues, une probabilité constante et l’indépendance. Un tirage sans remise dans une petite population ne respecte pas l’indépendance et relève plutôt de la loi hypergéométrique ; si la population est très grande devant l’échantillon, la loi binomiale est une bonne approximation.',
          'Loi géométrique. On répète des épreuves de Bernoulli indépendantes de probabilité de succès p jusqu’au premier succès. Le rang X du premier succès vérifie P(X = k) = (1 − p)ᵏ⁻¹·p pour k = 1, 2, 3, …, avec E(X) = 1/p et Var(X) = (1 − p)/p². Par exemple, pour un dé équilibré, p = 1/6 et l’on attend en moyenne 6 lancers pour obtenir un 6.',
          'Loi de Poisson. Elle modélise le nombre d’événements rares survenant dans un intervalle de temps ou d’espace fixé, lorsqu’ils se produisent indépendamment à un taux moyen constant. Pour un paramètre λ > 0, P(X = k) = e^(−λ)·λᵏ / k! pour k = 0, 1, 2, …, avec E(X) = Var(X) = λ. Elle porte le nom de Siméon Denis Poisson, qui l’a étudiée en 1837.',
          'Approximation de la binomiale par Poisson. Quand n est grand et p petit, avec λ = np modéré, B(n, p) est bien approchée par la loi de Poisson de paramètre λ. Par exemple, pour n = 1000 et p = 0,002 (λ = 2), P(X = 0) vaut environ 0,1351 avec la loi binomiale et 0,1353 avec la loi de Poisson.',
          'Pour choisir une loi, on se pose quatre questions : l’expérience est-elle répétée un nombre fixé de fois (binomiale) ou jusqu’au premier succès (géométrique) ? Les épreuves sont-elles indépendantes et de probabilité constante ? Compte-t-on des événements dans un intervalle plutôt que des succès dans des épreuves (Poisson) ? Le tirage est-il sans remise dans une petite population (hypergéométrique) ?'
        ],
        formula: {
          label: 'LOIS BINOMIALE ET DE POISSON',
          text: 'P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ  |  E(X) = np  |  Var(X) = np(1 − p)  |  P(X = k) = e^(−λ)λᵏ / k!'
        },
        example: {
          statement: 'On lance 10 fois une pièce équilibrée. Quelle est la probabilité d’obtenir exactement 6 piles ? Quelles sont l’espérance et la variance du nombre de piles ?',
          calculation: 'Le nombre de piles suit B(10 ; 0,5). P(X = 6) = C(10, 6) × 0,5⁶ × 0,5⁴ = 210 × 0,5¹⁰ = 210/1024 ≈ 0,2051. E(X) = 10 × 0,5 = 5 et Var(X) = 10 × 0,5 × 0,5 = 2,5.',
          answer: 'P(X = 6) = 210/1024 ≈ 0,205 ; E(X) = 5 ; Var(X) = 2,5.'
        },
        exercise: {
          question: 'On lance 4 fois un dé équilibré. Quelle est la probabilité d’obtenir au moins un 6 ?',
          answer: 'L’événement contraire est « aucun 6 en 4 lancers », de probabilité (5/6)⁴ = 625/1296. Donc P = 1 − 625/1296 = 671/1296 ≈ 0,518.'
        },
        exercises: [
          {
            question: 'Pour X de loi B(20 ; 0,3), calculer E(X) et Var(X).',
            answer: 'E(X) = 20 × 0,3 = 6 et Var(X) = 20 × 0,3 × 0,7 = 4,2.'
          },
          {
            question: 'Un standard reçoit en moyenne 3 appels par heure, modélisés par une loi de Poisson. Quelle est la probabilité de n’avoir aucun appel dans une heure ?',
            answer: 'P(X = 0) = e^(−3) × 3⁰/0! = e^(−3) ≈ 0,0498.'
          },
          {
            question: 'Avec un dé équilibré, quelle est la probabilité d’obtenir le premier 6 exactement au troisième lancer ?',
            answer: 'Loi géométrique avec p = 1/6 : P(X = 3) = (5/6)² × 1/6 = 25/216 ≈ 0,116.'
          }
        ],
        equationDetails: [
          {
            title: 'Loi binomiale',
            formula: 'P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ',
            explanation: 'Probabilité d’obtenir exactement k succès en n épreuves de Bernoulli indépendantes, de probabilité de succès constante p.',
            parameters: 'n : nombre d’épreuves ; p : probabilité de succès (0 ≤ p ≤ 1) ; k : nombre de succès (0 ≤ k ≤ n) ; C(n, k) : coefficient binomial.',
            example: 'Pour n = 10, p = 0,5 et k = 6 : P(X = 6) = 210 × 0,5¹⁰.',
            result: 'P(X = 6) = 210/1024 ≈ 0,205.'
          },
          {
            title: 'Espérance et variance de la loi binomiale',
            formula: 'E(X) = np  et  Var(X) = np(1 − p)',
            explanation: 'X est la somme de n variables de Bernoulli indépendantes, chacune d’espérance p et de variance p(1 − p). On additionne les espérances et les variances.',
            parameters: 'n : nombre d’épreuves ; p : probabilité de succès ; E(X) : nombre moyen de succès ; Var(X) : variance du nombre de succès.',
            example: 'Pour B(20 ; 0,3) : E(X) = 20 × 0,3 et Var(X) = 20 × 0,3 × 0,7.',
            result: 'E(X) = 6 et Var(X) = 4,2.'
          },
          {
            title: 'Loi géométrique',
            formula: 'P(X = k) = (1 − p)ᵏ⁻¹·p  et  E(X) = 1/p',
            explanation: 'Probabilité que le premier succès survienne à l’épreuve numéro k, après k − 1 échecs consécutifs.',
            parameters: 'p : probabilité de succès à chaque épreuve (0 < p ≤ 1) ; k : rang du premier succès (k ≥ 1) ; E(X) : nombre moyen d’épreuves nécessaires.',
            example: 'Premier 6 au troisième lancer d’un dé équilibré : P(X = 3) = (5/6)² × 1/6.',
            result: 'P(X = 3) = 25/216 ≈ 0,116.'
          },
          {
            title: 'Loi de Poisson',
            formula: 'P(X = k) = e^(−λ)·λᵏ / k!  avec E(X) = Var(X) = λ',
            explanation: 'Probabilité d’observer k événements rares et indépendants dans un intervalle fixé, lorsque le nombre moyen d’événements dans cet intervalle est λ.',
            parameters: 'λ : nombre moyen d’événements dans l’intervalle (λ > 0) ; k : nombre d’événements observés (k = 0, 1, 2, …) ; e ≈ 2,71828.',
            example: 'Avec λ = 3 appels par heure : P(X = 2) = e^(−3) × 3²/2! = 4,5 × e^(−3).',
            result: 'P(X = 2) ≈ 0,224.'
          }
        ],
        sources: [
          { title: 'OpenStax — Introductory Statistics 2e, 4.3 Binomial Distribution', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution' },
          { title: 'OpenStax — Introductory Statistics 2e, 4.4 Geometric Distribution', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution' },
          { title: 'OpenStax — Introductory Statistics 2e, 4.6 Poisson Distribution', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution' },
          { title: 'Wikipedia — Binomial distribution', url: 'https://en.wikipedia.org/wiki/Binomial_distribution' },
          { title: 'Wikipedia — Poisson distribution', url: 'https://en.wikipedia.org/wiki/Poisson_distribution' }
        ]
      }
    },
    {
      id: 'continues-normale-tcl',
      title: 'Variables continues, loi normale et théorème central limite',
      field: 'Mathématiques · Probabilités · Variables à densité',
      summary: 'Manipuler les densités de probabilité, la loi uniforme, la loi exponentielle et la loi normale, puis comprendre la loi des grands nombres et le théorème central limite.',
      lesson: {
        sections: [
          'Une variable aléatoire continue (à densité) prend ses valeurs dans un intervalle de réels. Elle est décrite par une densité f : f(x) ≥ 0 pour tout x et l’intégrale de f sur ℝ vaut 1. La probabilité d’un intervalle est l’aire sous la courbe : P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx. Pour une variable à densité, P(X = x) = 0 pour tout réel x, donc inclure ou exclure les bornes ne change pas la probabilité.',
          'La fonction de répartition est F(x) = P(X ≤ x) = ∫ f(t) dt de −∞ à x, et f = F′ aux points où F est dérivable. L’espérance est E(X) = ∫ x·f(x) dx et la variance Var(X) = E(X²) − [E(X)]². Les propriétés de linéarité vues au chapitre précédent restent valables.',
          'Loi uniforme sur [a, b] : f(x) = 1/(b − a) sur [a, b] et 0 ailleurs. Alors P(c ≤ X ≤ d) = (d − c)/(b − a) pour a ≤ c ≤ d ≤ b, E(X) = (a + b)/2 et Var(X) = (b − a)²/12. Loi exponentielle de paramètre λ > 0 : f(x) = λ·e^(−λx) pour x ≥ 0, avec E(X) = 1/λ ; elle modélise des temps d’attente et possède la propriété d’absence de mémoire.',
          'Loi normale N(μ, σ²) : sa densité est f(x) = [1/(σ√(2π))]·e^(−(x − μ)²/(2σ²)). Elle est symétrique autour de μ (l’espérance) et son écart type est σ. Elle a été introduite par Abraham de Moivre dès 1733 comme approximation de la loi binomiale, puis étudiée par Laplace et Gauss. Les probabilités se calculent par la variable centrée réduite Z = (X − μ)/σ, qui suit N(0, 1), à l’aide de tables ou d’un logiciel, car la densité n’a pas de primitive élémentaire.',
          'Règle empirique 68–95–99,7. Pour une variable normale, P(μ − σ ≤ X ≤ μ + σ) ≈ 0,6827, P(μ − 2σ ≤ X ≤ μ + 2σ) ≈ 0,9545 et P(μ − 3σ ≤ X ≤ μ + 3σ) ≈ 0,9973. Ces pourcentages ne dépendent ni de μ ni de σ. Ils fournissent des ordres de grandeur utiles pour interpréter des écarts à la moyenne.',
          'Loi des grands nombres. Soit X₁, X₂, … des variables indépendantes de même loi, d’espérance μ finie, et X̄ₙ leur moyenne sur n observations. Alors X̄ₙ se rapproche de μ quand n augmente : c’est la loi faible (convergence en probabilité) ; la loi forte affirme la convergence presque sûre. Le cas des épreuves de Bernoulli remonte à Jacob Bernoulli (1713) et justifie l’interprétation fréquentiste de la probabilité.',
          'Théorème central limite. Si X₁, …, Xₙ sont indépendantes, de même loi, d’espérance μ et de variance σ² finie et non nulle, alors la variable (X̄ₙ − μ)/(σ/√n) converge en loi vers N(0, 1) quand n tend vers l’infini. Ainsi la moyenne d’un grand nombre d’observations est approximativement normale, d’espérance μ et d’écart type σ/√n, quelle que soit la loi d’origine. Une règle pratique courante est n ≥ 30, mais la qualité de l’approximation dépend de la forme de la loi d’origine.'
        ],
        formula: {
          label: 'LOI NORMALE ET THÉORÈME CENTRAL LIMITE',
          text: 'P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx  |  Z = (X − μ)/σ  |  (X̄ₙ − μ)/(σ/√n) → N(0, 1)'
        },
        example: {
          statement: 'Un score suit une loi normale de moyenne μ = 100 et d’écart type σ = 15. Quelle est la probabilité qu’un score soit compris entre 85 et 115 ?',
          calculation: 'On standardise : Z = (X − 100)/15. Pour X = 85, Z = −1 ; pour X = 115, Z = 1. Donc P(85 ≤ X ≤ 115) = P(−1 ≤ Z ≤ 1) = Φ(1) − Φ(−1) ≈ 0,8413 − 0,1587.',
          answer: 'La probabilité est d’environ 0,6827, soit 68,3 % : c’est la probabilité d’être à moins d’un écart type de la moyenne.'
        },
        exercise: {
          question: 'Soit X de loi uniforme sur [0, 10]. Calculer P(2 ≤ X ≤ 5), E(X) et Var(X).',
          answer: 'La densité vaut 1/10 sur [0, 10]. P(2 ≤ X ≤ 5) = (5 − 2)/10 = 0,3. E(X) = (0 + 10)/2 = 5 et Var(X) = 10²/12 = 25/3 ≈ 8,33.'
        },
        exercises: [
          {
            question: 'Pourquoi P(X = 3) = 0 pour une variable continue, alors que 3 est une valeur possible ?',
            answer: 'La probabilité est l’aire sous la densité ; elle est nulle pour un seul point, qui a une largeur nulle. Seuls les intervalles ont une probabilité non nulle.'
          },
          {
            question: 'Si X suit N(50 ; 4²), quelle est la probabilité que X soit compris entre 42 et 58 ?',
            answer: 'Z va de (42 − 50)/4 = −2 à (58 − 50)/4 = 2. Donc P ≈ 0,9545.'
          },
          {
            question: 'On observe n = 100 variables indépendantes de même loi, d’écart type σ = 2. Quel est l’écart type de leur moyenne ?',
            answer: 'σ/√n = 2/√100 = 2/10 = 0,2.'
          }
        ],
        equationDetails: [
          {
            title: 'Densité de probabilité',
            formula: 'P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx  avec  f(x) ≥ 0  et  ∫ f(x) dx = 1 sur ℝ',
            explanation: 'Pour une variable continue, la probabilité d’un intervalle est l’aire située sous la densité entre les bornes. L’aire totale sous la densité vaut 1.',
            parameters: 'f : densité de probabilité (positive) ; a ≤ b : bornes de l’intervalle ; X : variable aléatoire continue.',
            example: 'Loi uniforme sur [0, 10] : f(x) = 1/10, donc P(2 ≤ X ≤ 5) = ∫₂⁵ (1/10) dx = 3/10.',
            result: 'P(2 ≤ X ≤ 5) = 0,3.'
          },
          {
            title: 'Loi uniforme',
            formula: 'f(x) = 1/(b − a) sur [a, b]  ;  E(X) = (a + b)/2  ;  Var(X) = (b − a)²/12',
            explanation: 'Tous les sous-intervalles de même longueur ont la même probabilité.',
            parameters: 'a < b : bornes du support ; E(X) : milieu de l’intervalle ; Var(X) : variance, dans le carré de l’unité de X.',
            example: 'Pour a = 0 et b = 10 : E(X) = 10/2 et Var(X) = 100/12.',
            result: 'E(X) = 5 et Var(X) = 25/3 ≈ 8,33.'
          },
          {
            title: 'Loi normale et standardisation',
            formula: 'Z = (X − μ)/σ  avec  X ~ N(μ, σ²)  et  Z ~ N(0, 1)',
            explanation: 'Toute variable normale se ramène à la loi normale centrée réduite par translation et changement d’échelle, ce qui permet d’utiliser une seule table.',
            parameters: 'μ : espérance de X ; σ : écart type de X (σ > 0) ; Z : variable centrée réduite ; Φ(z) = P(Z ≤ z) : fonction de répartition de N(0, 1).',
            example: 'Pour μ = 100 et σ = 15 : P(85 ≤ X ≤ 115) = P(−1 ≤ Z ≤ 1) = Φ(1) − Φ(−1).',
            result: 'P ≈ 0,6827.'
          },
          {
            title: 'Théorème central limite',
            formula: '(X̄ₙ − μ)/(σ/√n) → N(0, 1) quand n → ∞',
            explanation: 'La moyenne de n variables indépendantes de même loi, d’espérance μ et d’écart type σ finis, est approximativement normale pour n grand, d’écart type σ/√n.',
            parameters: 'X̄ₙ : moyenne de n observations ; μ : espérance commune ; σ : écart type commun (non nul) ; n : nombre d’observations ; σ/√n : écart type de la moyenne.',
            example: 'Pour n = 100 et σ = 2 : écart type de la moyenne = 2/√100.',
            result: 'σ/√n = 0,2.'
          }
        ],
        sources: [
          { title: 'OpenStax — Introductory Statistics 2e, 5.1 Properties of Continuous Probability Density Functions', url: 'https://openstax.org/books/introductory-statistics-2e/pages/5-1-properties-of-continuous-probability-density-functions' },
          { title: 'OpenStax — Introductory Statistics 2e, 6.1 The Standard Normal Distribution', url: 'https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution' },
          { title: 'OpenStax — Introductory Statistics 2e, 7.1 The Central Limit Theorem for Sample Means (Averages)', url: 'https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages' },
          { title: 'Wikipedia — Normal distribution', url: 'https://en.wikipedia.org/wiki/Normal_distribution' },
          { title: 'Wikipedia — Central limit theorem', url: 'https://en.wikipedia.org/wiki/Central_limit_theorem' },
          { title: 'Wikipedia — Law of large numbers', url: 'https://en.wikipedia.org/wiki/Law_of_large_numbers' }
        ]
      }
    }
  ]
},


{
  id: 'math-algebre-lineaire',
  title: 'Algèbre linéaire',
  note: 'Six chapitres pour étudier les systèmes linéaires, les matrices, les espaces vectoriels, les applications linéaires, les déterminants et les valeurs propres. Le parcours privilégie les liens entre calcul, géométrie et structure algébrique. Les exemples sont calculés dans les corps des réels, sauf indication contraire.',
  chapters: [
    {
      id: 'systemes-lineaires-elimination',
      title: 'Systèmes linéaires et méthode de Gauss',
      field: 'Algèbre linéaire · Équations linéaires et réduction par lignes',
      summary: 'Modéliser un système par une matrice augmentée, appliquer les opérations élémentaires sur les lignes et déterminer si le système possède une solution unique, aucune solution ou une infinité de solutions.',
      lesson: {
        sections: [
          'Un système linéaire est un ensemble d’équations dans lesquelles les inconnues apparaissent au premier degré. Pour m équations et n inconnues, on peut regrouper les coefficients dans une matrice A, les inconnues dans un vecteur x et les seconds membres dans un vecteur b. Le système s’écrit alors A x = b. Cette écriture sépare les coefficients, les inconnues et les données, et permet d’étudier des systèmes de grande taille sans réécrire toutes les équations.',

          'La matrice augmentée [A | b] rassemble la matrice des coefficients et la colonne des seconds membres. Les opérations élémentaires autorisées sont l’échange de deux lignes, la multiplication d’une ligne par un scalaire non nul et l’ajout à une ligne d’un multiple d’une autre ligne. Chacune conserve exactement l’ensemble des solutions du système. Elles servent à obtenir une forme échelonnée, puis éventuellement une forme échelonnée réduite.',

          'L’élimination de Gauss consiste à choisir des pivots successifs et à annuler les coefficients situés sous chaque pivot. Une fois la forme échelonnée obtenue, la remontée permet de déterminer les inconnues. Dans la forme échelonnée réduite, chaque pivot vaut 1 et constitue l’unique entrée non nulle de sa colonne. Une colonne sans pivot correspond à une variable libre, qui peut être choisie comme paramètre.',

          'La dernière colonne permet de détecter l’incompatibilité : une ligne de la forme [0 ... 0 | c], avec c non nul, représente l’équation impossible 0 = c. Si aucune ligne de ce type n’apparaît, le système est compatible. Il possède une solution unique si chaque inconnue est une variable pivot, et une infinité de solutions s’il reste au moins une variable libre. Cette classification vaut aussi pour les systèmes rectangulaires.',

          'La factorisation A = L U formalise l’élimination lorsque les pivots nécessaires existent sans permutation, ou après prise en compte d’une matrice de permutation. L est triangulaire inférieure et U triangulaire supérieure. Cette décomposition est utile lorsqu’on doit résoudre plusieurs systèmes ayant la même matrice A mais des seconds membres différents : la factorisation peut être réutilisée au lieu de recommencer toute l’élimination.'
        ],
        example: {
          statement: 'Résoudre le système x + y = 5 et 2x - y = 1 par élimination.',
          calculation: 'La matrice augmentée est [[1, 1 | 5], [2, -1 | 1]]. On effectue L2 <- L2 - 2L1, ce qui donne [[1, 1 | 5], [0, -3 | -9]]. La deuxième ligne donne y = 3. En remplaçant dans x + y = 5, on obtient x = 2.',
          answer: 'La solution unique est (x, y) = (2, 3). La vérification donne 2 + 3 = 5 et 2 × 2 - 3 = 1.'
        },
        exercise: {
          question: 'Pourquoi une opération élémentaire sur les lignes de la matrice augmentée ne change-t-elle pas l’ensemble des solutions ?',
          answer: 'Parce que chacune de ces opérations remplace les équations par des équations équivalentes : échange, multiplication par un scalaire non nul ou combinaison avec une autre équation. Le système obtenu possède donc exactement les mêmes solutions.'
        },
        exercises: [
          {
            question: 'Que signifie une ligne [0, 0, 0 | 4] dans une matrice augmentée ?',
            answer: 'Elle représente 0 = 4. Le système est incompatible et ne possède aucune solution.'
          },
          {
            question: 'Dans un système compatible à 4 inconnues, que permet de conclure la présence de 3 colonnes pivots ?',
            answer: 'Il reste 1 variable libre. Le système possède donc une infinité de solutions.'
          },
          {
            question: 'Quelle est la différence entre une forme échelonnée et une forme échelonnée réduite ?',
            answer: 'Dans une forme échelonnée, les pivots se décalent vers la droite en descendant et les entrées sous les pivots sont nulles. Dans la forme réduite, chaque pivot vaut 1 et est seul élément non nul de sa colonne.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Solving Systems with Gaussian Elimination',
            url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/11-6-solving-systems-with-gaussian-elimination'
          },
          {
            title: 'OpenStax — Solve Systems of Equations Using Matrices',
            url: 'https://openstax.org/books/intermediate-algebra-2e/pages/4-5-solve-systems-of-equations-using-matrices'
          },
          {
            title: 'MIT OpenCourseWare — Linear Algebra, 18.06',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT — 18.06 Linear Algebra, notes and archived exercises',
            url: 'https://www.mit.edu/~18.06/'
          }
        ]
      }
    },
    {
      id: 'matrices-operations-inverse',
      title: 'Matrices, opérations et inversibilité',
      field: 'Algèbre linéaire · Calcul matriciel et matrices carrées',
      summary: 'Comprendre les dimensions, les opérations matricielles, le produit, la transposition, l’identité et l’inverse, puis relier l’inversibilité à la résolution des systèmes.',
      lesson: {
        sections: [
          'Une matrice de taille m × n est un tableau de m lignes et n colonnes. Son coefficient situé à la ligne i et à la colonne j se note généralement a(i,j). Une matrice représente notamment une famille de coefficients d’un système linéaire ou les coordonnées d’une transformation linéaire dans des bases fixées. Il faut toujours vérifier les dimensions avant d’effectuer une opération.',

          'L’addition et la soustraction sont définies pour deux matrices de même taille et se font coefficient par coefficient. La multiplication par un scalaire multiplie chaque coefficient par ce scalaire. Le produit A B est défini lorsque le nombre de colonnes de A est égal au nombre de lignes de B. Si A est de taille m × n et B de taille n × p, alors A B est de taille m × p. Le coefficient (i,j) du produit est la somme des produits des coefficients de la ligne i de A par ceux de la colonne j de B.',

          'Le produit matriciel n’est généralement pas commutatif : A B peut être différent de B A, et l’un des deux produits peut même ne pas être défini. En revanche, il est associatif et distributif par rapport à l’addition. La matrice identité I joue le rôle du 1 : lorsque les dimensions conviennent, A I = A et I A = A. La transposée Aᵀ s’obtient en échangeant lignes et colonnes ; elle vérifie (A B)ᵀ = Bᵀ Aᵀ.',

          'Pour une matrice carrée A, une inverse A⁻¹ est une matrice qui vérifie A A⁻¹ = A⁻¹ A = I. Une matrice carrée est inversible si et seulement si son déterminant est non nul, si ses colonnes sont linéairement indépendantes, si son rang est maximal ou si le système A x = b possède une solution unique pour tout vecteur b. Ces propriétés sont des formulations équivalentes de l’inversibilité.',

          'L’inverse, lorsqu’elle existe, est unique. Pour une matrice 2 × 2 [[a,b],[c,d]], la formule est A⁻¹ = 1/(ad - bc) × [[d,-b],[-c,a]], à condition que ad - bc soit non nul. En dimension supérieure, on peut calculer l’inverse par réduction de la matrice augmentée [A | I] jusqu’à obtenir [I | A⁻¹]. En calcul numérique, les méthodes de factorisation sont souvent préférées au calcul explicite de l’inverse.'
        ],
        example: {
          statement: 'Calculer l’inverse de A = [[2, 1], [1, 1]].',
          calculation: 'Le déterminant vaut 2 × 1 - 1 × 1 = 1. Il est non nul, donc A est inversible. La formule en dimension 2 donne A⁻¹ = [[1, -1], [-1, 2]]. Le produit A A⁻¹ vaut [[1, 0], [0, 1]], ce qui vérifie le résultat.',
          answer: 'A⁻¹ = [[1, -1], [-1, 2]].'
        },
        exercise: {
          question: 'Le produit d’une matrice A de taille 2 × 3 par une matrice B de taille 3 × 4 est-il défini, et quelle est sa taille ?',
          answer: 'Oui. Les dimensions intérieures sont égales à 3 ; le produit A B est donc défini et possède 2 lignes et 4 colonnes, soit une taille 2 × 4.'
        },
        exercises: [
          {
            question: 'Une matrice carrée dont le déterminant est nul peut-elle être inversible ?',
            answer: 'Non. Pour une matrice carrée, le déterminant nul équivaut à la non-inversibilité.'
          },
          {
            question: 'Pourquoi A B et B A ne sont-ils pas nécessairement égaux ?',
            answer: 'Le produit matriciel dépend de l’ordre des facteurs ; il représente la composition de transformations, qui n’est généralement pas commutative.'
          },
          {
            question: 'Quelle est la transposée d’une matrice de taille 2 × 3 ?',
            answer: 'Une matrice de taille 3 × 2, obtenue en échangeant les lignes et les colonnes.'
          }
        ],
        sources: [
          {
            title: 'OpenStax — Matrices and Matrix Operations',
            url: 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/11-5-matrices-and-matrix-operations'
          },
          {
            title: 'MIT OpenCourseWare — Multiplication and Inverse Matrices',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT — 18.06 Linear Algebra',
            url: 'https://www.mit.edu/~18.06/'
          }
        ]
      }
    },
    {
      id: 'espaces-vectoriels-bases-dimension',
      title: 'Espaces vectoriels, sous-espaces, bases et dimension',
      field: 'Algèbre linéaire · Structure des espaces vectoriels sur un corps',
      summary: 'Étudier les espaces vectoriels et leurs sous-espaces, les combinaisons linéaires, la dépendance, les familles génératrices, les bases et la dimension.',
      lesson: {
        sections: [
          'Un espace vectoriel sur un corps, par exemple R, est un ensemble muni d’une addition de vecteurs et d’une multiplication par des scalaires qui satisfont les règles usuelles : associativité, commutativité de l’addition, existence d’un vecteur nul et d’opposés, distributivité et compatibilité avec le produit des scalaires. Les exemples fondamentaux sont Rⁿ, les espaces de polynômes et les espaces de matrices de taille fixée.',

          'Un sous-ensemble W d’un espace vectoriel V est un sous-espace vectoriel s’il contient le vecteur nul et reste stable par combinaisons linéaires : pour u et v dans W et pour des scalaires α et β, αu + βv appartient encore à W. Cette caractérisation rassemble la stabilité par addition et par multiplication scalaire. Une droite passant par l’origine dans R² est un sous-espace ; une droite qui ne passe pas par l’origine ne l’est pas.',

          'Une combinaison linéaire de vecteurs v1,...,vk est une expression α1v1 + ... + αkvk. L’ensemble de toutes ces combinaisons est leur espace engendré, noté span(v1,...,vk). Une famille est génératrice d’un espace si elle permet d’obtenir tous ses vecteurs. Elle est linéairement indépendante si la seule combinaison linéaire égale au vecteur nul est celle dont tous les coefficients sont nuls. Dans le cas contraire, elle est dépendante.',

          'Une base est une famille à la fois libre et génératrice. Elle fournit une représentation unique de chaque vecteur par ses coordonnées dans cette base. Dans un espace vectoriel de dimension finie, toutes les bases ont le même nombre d’éléments ; ce nombre est la dimension. Dans Rⁿ, la base canonique contient les n vecteurs dont un seul coefficient vaut 1 et dont les autres valent 0.',

          'Pour extraire une base d’une famille de vecteurs, on peut placer ces vecteurs en colonnes d’une matrice et effectuer une réduction de Gauss. Les colonnes pivots de la matrice initiale constituent une base de l’espace engendré par les colonnes. Le nombre de pivots est le rang. Il ne faut pas confondre les colonnes pivots de la matrice initiale avec les colonnes correspondantes de sa forme réduite : les premières donnent une base de l’espace colonne initial.'
        ],
        example: {
          statement: 'Dans R³, étudier la famille u = (1, 0, 1), v = (0, 1, 1) et w = (1, 1, 2).',
          calculation: 'On remarque que w = u + v. La famille {u, v, w} est donc dépendante. Les vecteurs u et v ne sont pas multiples l’un de l’autre et sont indépendants. Leur espace engendré est l’ensemble des vecteurs (a, b, a + b), c’est-à-dire le plan d’équation z = x + y.',
          answer: 'Une base de ce plan est {u, v}. Sa dimension est 2. La famille {u, v, w} n’est pas une base puisqu’elle est dépendante.'
        },
        exercise: {
          question: 'Pourquoi une famille qui est à la fois libre et génératrice est-elle une base ?',
          answer: 'La propriété génératrice garantit que chaque vecteur de l’espace peut être représenté. La liberté garantit que cette représentation est unique. Ces deux propriétés définissent une base.'
        },
        exercises: [
          {
            question: 'L’ensemble des vecteurs (x, y) de R² vérifiant x + y = 0 est-il un sous-espace ?',
            answer: 'Oui. Il contient (0,0) et est stable par toute combinaison linéaire. C’est la droite y = -x.'
          },
          {
            question: 'Une famille de 4 vecteurs de R³ peut-elle être libre ?',
            answer: 'Non. Dans R³, toute famille de plus de 3 vecteurs est dépendante.'
          },
          {
            question: 'Combien de vecteurs contient une base de l’espace des polynômes de degré inférieur ou égal à 2 ?',
            answer: '3. Une base canonique est {1, X, X²} ; la dimension est donc 3.'
          }
        ],
        sources: [
          {
            title: 'MIT OpenCourseWare — Independence, Basis and Dimension',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT — 18.06 Linear Algebra, lecture summaries',
            url: 'https://www.mit.edu/~18.06/'
          },
          {
            title: 'University of Waterloo — Linear Algebra 2 notes',
            url: 'https://math.uwaterloo.ca/~f2alfais/notes/math235-notes.pdf'
          }
        ]
      }
    },
    {
      id: 'applications-lineaires-noyau-image-rang',
      title: 'Applications linéaires, noyau, image et rang',
      field: 'Algèbre linéaire · Transformations linéaires et théorème du rang',
      summary: 'Définir les applications linéaires, les représenter par des matrices, déterminer leur noyau et leur image, et appliquer le théorème du rang-noyau.',
      lesson: {
        sections: [
          'Une application T de V vers W est linéaire si elle respecte les combinaisons linéaires : T(αu + βv) = αT(u) + βT(v). En particulier, elle vérifie T(0) = 0 et T(u + v) = T(u) + T(v). Une translation non nulle, par exemple, n’est pas une application linéaire car elle n’envoie pas nécessairement le vecteur nul sur le vecteur nul.',

          'Lorsque V et W sont de dimension finie et que des bases sont choisies, une application linéaire est représentée par une matrice. Les colonnes de cette matrice sont les coordonnées des images des vecteurs de la base du domaine. Si [x] désigne le vecteur des coordonnées de x, alors les coordonnées de T(x) s’obtiennent en multipliant la matrice de T par [x]. La matrice dépend des bases choisies, tandis que l’application elle-même n’en dépend pas.',

          'Le noyau de T, noté Ker(T), est l’ensemble des vecteurs envoyés sur le vecteur nul. C’est un sous-espace du domaine. L’image de T, notée Im(T), est l’ensemble des vecteurs atteints dans le codomaine ; c’est un sous-espace du codomaine. Le noyau mesure les directions perdues par la transformation, tandis que l’image décrit les sorties effectivement possibles.',

          'Le rang d’une application linéaire est la dimension de son image. Sa nullité est la dimension de son noyau. Pour une application linéaire définie sur un espace de dimension finie, le théorème du rang-noyau affirme que dimension du domaine = rang + nullité. Pour une matrice A à n colonnes, cela devient n = rang(A) + dimension(Ker(A)). Ce résultat relie le nombre de variables pivots et le nombre de variables libres dans le système homogène A x = 0.',

          'Une application linéaire est injective si et seulement si son noyau est réduit au vecteur nul. Elle est surjective si son image est tout le codomaine. Lorsque le domaine et le codomaine ont la même dimension finie, injectivité, surjectivité et bijectivité sont équivalentes. Pour une matrice carrée, ces propriétés sont également équivalentes à l’inversibilité de la matrice.'
        ],
        example: {
          statement: 'Soit T de R³ vers R² définie par T(x, y, z) = (x + y, y + z). Déterminer son noyau, son rang et sa nullité.',
          calculation: 'Le noyau est défini par x + y = 0 et y + z = 0. Donc x = -y et z = -y, d’où (x,y,z) = y(-1,1,-1). Le noyau est engendré par un vecteur non nul et sa dimension vaut 1. La matrice de T est [[1,1,0],[0,1,1]] ; ses deux lignes sont indépendantes, donc son rang vaut 2.',
          answer: 'Ker(T) = span{(-1, 1, -1)}, rang(T) = 2 et nullité(T) = 1. Le théorème du rang-noyau est vérifié : 3 = 2 + 1.'
        },
        exercise: {
          question: 'Que signifie géométriquement qu’une application linéaire de R³ vers R² ait un noyau de dimension 1 ?',
          answer: 'Une direction vectorielle du domaine est envoyée sur le vecteur nul. Le noyau est une droite vectorielle de R³.'
        },
        exercises: [
          {
            question: 'Toute application linéaire envoie-t-elle le vecteur nul sur le vecteur nul ?',
            answer: 'Oui. En prenant α = 0 dans la propriété de linéarité, on obtient T(0) = 0.'
          },
          {
            question: 'Une application linéaire de R⁴ vers R² peut-elle être injective ?',
            answer: 'Non. Son rang est au plus 2 ; le théorème du rang-noyau impose une nullité au moins égale à 2. Son noyau ne peut donc pas être réduit au vecteur nul.'
          },
          {
            question: 'Si une application de R³ vers R³ a un noyau réduit à {0}, quelle est sa dimension d’image ?',
            answer: '3, d’après le théorème du rang-noyau. Elle est donc injective et surjective.'
          }
        ],
        sources: [
          {
            title: 'MIT OpenCourseWare — Column Space and Nullspace',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT OpenCourseWare — The Four Fundamental Subspaces',
            url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/'
          },
          {
            title: 'University of Waterloo — Linear Algebra 2 notes',
            url: 'https://math.uwaterloo.ca/~f2alfais/notes/math235-notes.pdf'
          }
        ]
      }
    },
    {
      id: 'determinants-geometrie-inversibilite',
      title: 'Déterminants, géométrie et inversibilité',
      field: 'Algèbre linéaire · Déterminants des matrices carrées',
      summary: 'Calculer des déterminants, comprendre leurs propriétés, interpréter leur valeur géométriquement et les relier à l’inversibilité et aux systèmes linéaires.',
      lesson: {
        sections: [
          'Le déterminant est un nombre associé à une matrice carrée. Pour une matrice 2 × 2 [[a,b],[c,d]], il vaut ad - bc. Il n’est défini que pour les matrices carrées. En dimension supérieure, on peut le calculer par développement selon une ligne ou une colonne, ou par réduction en tenant compte des effets des opérations élémentaires sur les lignes.',

          'Le déterminant est multiplié par -1 lorsqu’on échange deux lignes, multiplié par le facteur utilisé lorsqu’on multiplie une ligne par un scalaire, et inchangé lorsqu’on ajoute à une ligne un multiple d’une autre ligne. Pour une matrice triangulaire, le déterminant est le produit des coefficients diagonaux. Enfin, det(A B) = det(A) det(B), det(Aᵀ) = det(A), et det(I) = 1.',

          'Le déterminant est nul exactement lorsque les colonnes de la matrice sont linéairement dépendantes, ou de manière équivalente lorsque la matrice carrée n’est pas inversible. Si le déterminant est non nul, le système A x = b admet une solution unique pour chaque b. Si le déterminant est nul, la matrice ne peut pas être inversible ; selon b, le système peut être incompatible ou avoir plusieurs solutions.',

          'Dans R², la valeur absolue du déterminant d’une matrice 2 × 2 donne le facteur d’aire de la transformation linéaire correspondante. Le signe indique si l’orientation est conservée ou inversée. En dimension 3, la valeur absolue donne le facteur de volume. Plus généralement, le déterminant mesure le facteur signé de changement de volume dans l’espace de dimension considérée.',

          'La règle de Cramer exprime les coordonnées de l’unique solution d’un système carré au moyen de déterminants, lorsque det(A) est non nul. Elle est utile pour établir des résultats théoriques et pour les petits systèmes, mais elle n’est généralement pas la méthode la plus efficace numériquement pour les grandes matrices. L’élimination de Gauss et les factorisations sont préférées en calcul scientifique.'
        ],
        example: {
          statement: 'Calculer le déterminant de A = [[2, 1], [3, 2]] et interpréter le résultat.',
          calculation: 'Pour une matrice 2 × 2, det(A) = ad - bc. Ici, det(A) = 2 × 2 - 1 × 3 = 4 - 3 = 1. Le déterminant est non nul, donc A est inversible.',
          answer: 'det(A) = 1. La transformation associée conserve l’orientation et les aires, car son facteur d’aire vaut |1| = 1.'
        },
        exercise: {
          question: 'Que peut-on conclure si le déterminant d’une matrice carrée est nul ?',
          answer: 'La matrice n’est pas inversible, ses colonnes sont linéairement dépendantes et son rang est strictement inférieur à sa taille.'
        },
        exercises: [
          {
            question: 'Quel est le déterminant de [[4, 2], [2, 1]] ?',
            answer: '4 × 1 - 2 × 2 = 0. La matrice est singulière et n’est pas inversible.'
          },
          {
            question: 'Quel est le déterminant d’une matrice triangulaire dont la diagonale vaut 2, 3 et -1 ?',
            answer: 'Le produit des coefficients diagonaux : 2 × 3 × (-1) = -6.'
          },
          {
            question: 'Si det(A) = 5 et det(B) = -2, que vaut det(A B) ?',
            answer: 'det(A B) = det(A) det(B) = 5 × (-2) = -10.'
          }
        ],
        sources: [
          {
            title: 'MIT OpenCourseWare — Properties of Determinants',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT OpenCourseWare — Cramer’s Rule, Inverse Matrix and Volume',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'OpenStax — Systems of Linear Equations and Cramer’s Rule',
            url: 'https://openstax.org/books/contemporary-mathematics/pages/5-9-systems-of-linear-equations-in-two-variables'
          }
        ]
      }
    },
    {
      id: 'valeurs-propres-vecteurs-propres-diagonalisation',
      title: 'Valeurs propres, vecteurs propres et diagonalisation',
      field: 'Algèbre linéaire · Spectre des matrices et décomposition diagonale',
      summary: 'Déterminer les valeurs propres et les vecteurs propres, construire une diagonalisation lorsque c’est possible et comprendre ses usages pour les puissances de matrices.',
      lesson: {
        sections: [
          'Pour une matrice carrée A, un vecteur non nul v est un vecteur propre associé à la valeur propre λ si A v = λ v. La transformation conserve alors la direction portée par v et multiplie ce vecteur par λ. Le vecteur nul est exclu de la définition, car il vérifierait cette égalité pour toute valeur de λ et ne permettrait pas de caractériser une direction propre.',

          'La relation A v = λ v équivaut à (A - λI)v = 0. Pour qu’il existe une solution non nulle, la matrice A - λI doit être singulière ; on obtient donc l’équation caractéristique det(A - λI) = 0. Les racines de ce polynôme sont les valeurs propres. Sur les réels, elles peuvent être réelles ou complexes ; une matrice réelle n’a pas nécessairement toutes ses valeurs propres réelles.',

          'Pour chaque valeur propre λ, les vecteurs propres associés, auxquels on ajoute le vecteur nul, forment le sous-espace propre Ker(A - λI). La multiplicité algébrique d’une valeur propre est son nombre d’apparitions comme racine du polynôme caractéristique. Sa multiplicité géométrique est la dimension de son sous-espace propre. La multiplicité géométrique est toujours comprise entre 1 et la multiplicité algébrique, pour une valeur propre considérée.',

          'Une matrice n × n est diagonalisable si elle possède une base de vecteurs propres. En plaçant ces vecteurs propres en colonnes d’une matrice inversible P et les valeurs propres correspondantes sur la diagonale de D, on obtient A = P D P⁻¹. Une condition suffisante est l’existence de n valeurs propres distinctes. Plus généralement, il faut disposer de n vecteurs propres linéairement indépendants ; des valeurs propres répétées n’empêchent donc pas automatiquement la diagonalisation.',

          'La diagonalisation simplifie le calcul des puissances : si A = P D P⁻¹, alors Aⁿ = P Dⁿ P⁻¹, et Dⁿ se calcule en élevant chaque coefficient diagonal à la puissance n. Les matrices symétriques réelles possèdent une propriété particulièrement importante : elles sont diagonalisables dans une base orthonormée. On parle alors de diagonalisation orthogonale, avec A = Q D Qᵀ et QᵀQ = I.'
        ],
        example: {
          statement: 'Diagonaliser A = [[2, 1], [0, 3]] en déterminant ses valeurs propres et des vecteurs propres associés.',
          calculation: 'La matrice est triangulaire supérieure : ses valeurs propres sont ses coefficients diagonaux, soit 2 et 3. Pour λ = 2, résoudre (A - 2I)v = 0 donne y = 0 ; on peut choisir v1 = (1,0). Pour λ = 3, l’équation donne y = x ; on peut choisir v2 = (1,1). Ces deux vecteurs sont indépendants. En prenant P = [[1,1],[0,1]] et D = [[2,0],[0,3]], on vérifie A = P D P⁻¹.',
          answer: 'La matrice est diagonalisable sur R. Une diagonalisation est A = P D P⁻¹ avec P = [[1,1],[0,1]] et D = [[2,0],[0,3]].'
        },
        exercise: {
          question: 'Une matrice carrée ayant n valeurs propres distinctes est-elle diagonalisable sur le corps où ces valeurs propres existent ?',
          answer: 'Oui. Des vecteurs propres associés à des valeurs propres distinctes sont linéairement indépendants ; on obtient donc une base de vecteurs propres.'
        },
        exercises: [
          {
            question: 'Le vecteur nul peut-il être un vecteur propre ?',
            answer: 'Non. Un vecteur propre doit être non nul par définition.'
          },
          {
            question: 'Quelles sont les valeurs propres d’une matrice triangulaire dont la diagonale est (1, 4, 4) ?',
            answer: 'Les valeurs propres sont 1 et 4. La valeur propre 4 apparaît avec multiplicité algébrique 2.'
          },
          {
            question: 'Pourquoi la diagonalisation facilite-t-elle le calcul de Aⁿ ?',
            answer: 'Parce que Aⁿ = P Dⁿ P⁻¹ et que la puissance d’une matrice diagonale se calcule en élevant séparément ses coefficients diagonaux à la puissance n.'
          }
        ],
        sources: [
          {
            title: 'MIT OpenCourseWare — Eigenvalues and Eigenvectors',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'MIT OpenCourseWare — Diagonalization and Powers of A',
            url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
          },
          {
            title: 'Mathematics LibreTexts — The Eigenvalue-Eigenvector Equation',
            url: 'https://math.libretexts.org/Bookshelves/Linear_Algebra/Map%3A_Linear_Algebra_%28Waldron_Cherney_and_Denton%29/12%3A_Eigenvalues_and_Eigenvectors/12.02%3A_The_Eigenvalue-Eigenvector_Equation'
          },
          {
            title: 'Mathematics LibreTexts — Eigenvalues and Eigenvectors',
            url: 'https://math.libretexts.org/Bookshelves/Linear_Algebra/Linear_Algebra_with_Applications_%28Nicholson%29/03%3A_Determinants_and_Diagonalization/3.03%3A_Eigenvalues_and_Eigenvectors'
          }
        ]
      }
    }
  ]
},

{
  id: 'math-Integrales',
  title: 'Intégrales',
  note: 'Six chapitres sur le calcul intégral à une variable : sommes de Riemann, intégrale définie, théorème fondamental, primitives, techniques d’intégration et applications géométriques. Le cadre est celui de l’intégrale de Riemann des fonctions continues.',
  chapters: [
    {
      id: 'aires-sommes-riemann',
      title: 'Aires et sommes de Riemann',
      field: 'Mathématiques · Analyse · Approximation d’une aire par des rectangles',
      summary: 'Comprendre comment l’aire sous une courbe est approchée par des sommes de rectangles, puis définie comme une limite.',
      lesson: {
        sections: [
          'Le problème de l’aire sous une courbe est à l’origine du calcul intégral. Pour une fonction f continue et positive sur [a, b], on cherche l’aire de la région comprise entre la courbe y = f(x), l’axe des x et les droites x = a et x = b. Quand la courbe n’est pas une droite, aucune formule élémentaire de géométrie ne donne directement cette aire : on approche donc la région par des rectangles, dont l’aire est facile à calculer. L’idée d’approcher une aire par des figures simples remonte à l’Antiquité, notamment à la méthode d’exhaustion utilisée par Archimède.',
          'On découpe [a, b] en n sous-intervalles de même largeur Δx = (b − a)/n. Les points de la partition sont xᵢ = a + i·Δx pour i = 0, 1, …, n, avec x₀ = a et xₙ = b. Sur chaque sous-intervalle [xᵢ₋₁, xᵢ], on construit un rectangle de largeur Δx et de hauteur f(x*ᵢ), où x*ᵢ est un point choisi dans ce sous-intervalle. La somme des aires de ces rectangles est une somme de Riemann : Σ f(x*ᵢ)·Δx, avec i de 1 à n.',
          'Trois choix du point x*ᵢ sont classiques. La somme de gauche utilise l’extrémité gauche : Lₙ = Σ f(xᵢ₋₁)·Δx. La somme de droite utilise l’extrémité droite : Rₙ = Σ f(xᵢ)·Δx. La somme du milieu utilise le milieu de chaque sous-intervalle : Mₙ = Σ f((xᵢ₋₁ + xᵢ)/2)·Δx. Ces trois sommes approchent la même aire, mais avec des erreurs différentes.',
          'Si f est croissante sur [a, b], la somme de gauche sous-estime l’aire et la somme de droite la surestime : Lₙ ≤ A ≤ Rₙ. Si f est décroissante, c’est l’inverse : Rₙ ≤ A ≤ Lₙ. Cet encadrement donne une estimation de l’erreur commise, puisque l’aire exacte est comprise entre les deux sommes.',
          'Pour passer des sommes à une limite, on utilise la notation sigma et trois formules usuelles : Σ i = n(n + 1)/2, Σ i² = n(n + 1)(2n + 1)/6 et Σ i³ = [n(n + 1)/2]², avec i de 1 à n. On utilise aussi la linéarité : Σ (c·aᵢ) = c·Σ aᵢ, Σ (aᵢ + bᵢ) = Σ aᵢ + Σ bᵢ et Σ c = n·c pour une constante c.',
          'Quand n tend vers l’infini, Δx tend vers 0 et les rectangles épousent de mieux en mieux la courbe. Pour une fonction continue sur [a, b], les sommes de Riemann associées à des partitions régulières convergent vers une même limite, quel que soit le choix des points x*ᵢ. Cette limite est l’aire A = lim Σ f(x*ᵢ)·Δx lorsque f est positive. Elle sera appelée intégrale définie dans le chapitre suivant. Cette définition est due, dans sa forme moderne, à Bernhard Riemann, au XIXᵉ siècle.'
        ],
        formula: {
          label: 'SOMME DE RIEMANN ET AIRE',
          text: 'Δx = (b − a)/n  |  A = lim(n→∞) Σᵢ₌₁ⁿ f(x*ᵢ)Δx'
        },
        example: {
          statement: 'Soit f(x) = x² sur [0, 1]. Calculer la somme de droite R₄ avec n = 4, puis la limite de Rₙ quand n tend vers l’infini.',
          calculation: 'Δx = 1/4. Les points de droite sont 1/4, 1/2, 3/4 et 1, et les valeurs de f sont 1/16, 4/16, 9/16 et 16/16. Donc R₄ = (1/4)·(30/16) = 30/64 = 15/32 = 0,46875. Pour n quelconque : Rₙ = Σ (i/n)²·(1/n) = (1/n³)·Σ i² = (1/n³)·n(n + 1)(2n + 1)/6 = (n + 1)(2n + 1)/(6n²). Quand n → ∞, Rₙ → 2/6 = 1/3.',
          answer: 'R₄ = 15/32 = 0,46875, et la limite de Rₙ est 1/3. L’aire sous y = x² entre 0 et 1 vaut donc 1/3. La somme de droite surestime l’aire car f est croissante.'
        },
        exercise: {
          question: 'Calculer la somme de gauche L₄ pour f(x) = x sur [0, 2], puis la comparer à l’aire exacte.',
          answer: 'Δx = 1/2 et les points de gauche sont 0, 1/2, 1 et 3/2. Donc L₄ = (1/2)·(0 + 1/2 + 1 + 3/2) = (1/2)·3 = 3/2. L’aire exacte du triangle est (1/2)·2·2 = 2. Comme f est croissante, la somme de gauche sous-estime l’aire.'
        },
        exercises: [
          {
            question: 'Quelle est la largeur Δx lorsqu’on découpe [1, 5] en n = 8 sous-intervalles de même largeur ?',
            answer: 'Δx = (5 − 1)/8 = 1/2.'
          },
          {
            question: 'Calculer Σ i² pour i de 1 à 10 avec la formule n(n + 1)(2n + 1)/6.',
            answer: '10 × 11 × 21 / 6 = 385.'
          },
          {
            question: 'Calculer R₂ pour f(x) = x² sur [0, 1] et vérifier la formule Rₙ = (n + 1)(2n + 1)/(6n²).',
            answer: 'Δx = 1/2, les points de droite sont 1/2 et 1, donc R₂ = (1/2)·(1/4 + 1) = 5/8. La formule donne 3 × 5 / (6 × 4) = 15/24 = 5/8.'
          }
        ],
        equationDetails: [
          {
            title: 'Largeur et points de la partition',
            formula: 'Δx = (b − a)/n  et  xᵢ = a + i·Δx',
            explanation: 'On découpe l’intervalle [a, b] en n sous-intervalles de même largeur. Les points xᵢ sont les extrémités de ces sous-intervalles.',
            parameters: 'Δx : largeur d’un sous-intervalle ; a, b : bornes de l’intervalle (a < b) ; n : nombre de sous-intervalles (entier ≥ 1) ; i : indice de 0 à n. On a x₀ = a et xₙ = b.',
            example: 'Pour [1, 5] et n = 8 : Δx = (5 − 1)/8.',
            result: 'Δx = 1/2.'
          },
          {
            title: 'Somme de Riemann (gauche et droite)',
            formula: 'Lₙ = Σᵢ₌₁ⁿ f(xᵢ₋₁)Δx  et  Rₙ = Σᵢ₌₁ⁿ f(xᵢ)Δx',
            explanation: 'Chaque terme est l’aire d’un rectangle de largeur Δx et de hauteur égale à la valeur de f à l’extrémité gauche (Lₙ) ou droite (Rₙ) du sous-intervalle. Pour f croissante, Lₙ sous-estime et Rₙ surestime l’aire.',
            parameters: 'Lₙ, Rₙ : sommes de gauche et de droite ; f : fonction continue ; Δx : largeur d’un sous-intervalle ; xᵢ : points de la partition ; n : nombre de rectangles.',
            example: 'Pour f(x) = x sur [0, 2] avec n = 4 : L₄ = (1/2)(0 + 1/2 + 1 + 3/2).',
            result: 'L₄ = 3/2, alors que l’aire exacte vaut 2.'
          },
          {
            title: 'Formules de sommation',
            formula: 'Σᵢ₌₁ⁿ i = n(n + 1)/2  ;  Σᵢ₌₁ⁿ i² = n(n + 1)(2n + 1)/6  ;  Σᵢ₌₁ⁿ i³ = [n(n + 1)/2]²',
            explanation: 'Ces formules permettent de calculer exactement une somme de Riemann pour n quelconque, puis d’en prendre la limite.',
            parameters: 'i : indice de sommation ; n : nombre de termes (entier ≥ 1).',
            example: 'Pour n = 10 : Σ i² = 10 × 11 × 21 / 6.',
            result: 'Σ i² = 385.'
          },
          {
            title: 'Aire comme limite de sommes',
            formula: 'A = lim(n→∞) Σᵢ₌₁ⁿ f(x*ᵢ)Δx',
            explanation: 'Quand n tend vers l’infini, Δx tend vers 0 et les rectangles épousent la courbe. Pour f continue et positive, la limite existe et ne dépend pas du choix des points x*ᵢ.',
            parameters: 'A : aire sous la courbe de f entre x = a et x = b ; f : fonction continue et positive ; x*ᵢ : point choisi dans le i-ième sous-intervalle ; Δx = (b − a)/n.',
            example: 'Pour f(x) = x² sur [0, 1] : Rₙ = (n + 1)(2n + 1)/(6n²), dont la limite est 2/6.',
            result: 'A = 1/3.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.1 Approximating Areas', url: 'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas' },
          { title: 'OpenStax — Calculus Volume 2, 1.1 Approximating Areas', url: 'https://openstax.org/books/calculus-volume-2/pages/1-1-approximating-areas' },
          { title: 'Wikipedia — Riemann sum', url: 'https://en.wikipedia.org/wiki/Riemann_sum' },
          { title: 'Wikipedia — Method of exhaustion', url: 'https://en.wikipedia.org/wiki/Method_of_exhaustion' }
        ]
      }
    },
    {
      id: 'integrale-definie',
      title: 'L’intégrale définie et ses propriétés',
      field: 'Mathématiques · Analyse · Intégrale de Riemann',
      summary: 'Définir l’intégrale comme limite de sommes de Riemann, interpréter l’aire algébrique et maîtriser les propriétés de base.',
      lesson: {
        sections: [
          'Soit f une fonction définie sur [a, b]. L’intégrale définie de f de a à b est ∫ₐᵇ f(x) dx = lim Σ f(x*ᵢ)·Δx quand n → ∞, lorsque cette limite existe. On dit alors que f est intégrable sur [a, b]. Dans la notation, le symbole ∫ est un S allongé, introduit par Leibniz et rappelant le mot somme ; a et b sont les bornes, f(x) est l’intégrande et dx indique la variable d’intégration.',
          'Toute fonction continue sur [a, b] est intégrable. Une fonction bornée qui n’a qu’un nombre fini de points de discontinuité l’est aussi. En revanche, une fonction non bornée sur [a, b] n’est pas intégrable au sens de Riemann. La variable d’intégration est muette : ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt.',
          'Si f(x) ≥ 0 sur [a, b], l’intégrale est l’aire de la région sous la courbe. Si f prend des valeurs négatives, l’intégrale est une aire algébrique : l’aire des parties situées au-dessus de l’axe des x moins l’aire des parties situées en dessous. L’intégrale n’est donc pas toujours égale à l’aire géométrique totale entre la courbe et l’axe.',
          'Conventions et propriétés algébriques : ∫ₐᵃ f(x) dx = 0 ; ∫ₐᵇ f(x) dx = −∫_b^a f(x) dx ; ∫ₐᵇ c dx = c(b − a) pour une constante c ; linéarité : ∫ₐᵇ [f(x) + g(x)] dx = ∫ₐᵇ f(x) dx + ∫ₐᵇ g(x) dx et ∫ₐᵇ c·f(x) dx = c·∫ₐᵇ f(x) dx ; relation de Chasles : ∫ₐᶜ f(x) dx = ∫ₐᵇ f(x) dx + ∫_b^c f(x) dx, quelle que soit la position de b par rapport à a et c, à condition que f soit intégrable sur l’intervalle le plus large.',
          'Propriétés de comparaison : si f(x) ≤ g(x) sur [a, b] avec a ≤ b, alors ∫ₐᵇ f(x) dx ≤ ∫ₐᵇ g(x) dx. Si m ≤ f(x) ≤ M sur [a, b], alors m(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a). Enfin |∫ₐᵇ f(x) dx| ≤ ∫ₐᵇ |f(x)| dx. Ces inégalités permettent d’encadrer une intégrale sans la calculer.',
          'La valeur moyenne de f sur [a, b] est f_moy = (1/(b − a))·∫ₐᵇ f(x) dx. Théorème de la moyenne pour les intégrales : si f est continue sur [a, b], il existe c dans [a, b] tel que f(c) = f_moy. Géométriquement, le rectangle de base [a, b] et de hauteur f(c) a la même aire que la région sous la courbe.',
          'Certaines intégrales se calculent par la géométrie, sans primitive. Par exemple, ∫₋ᵣʳ √(r² − x²) dx est l’aire d’un demi-disque de rayon r, soit πr²/2. Autre cas utile : si f est impaire et intégrable sur [−a, a], alors ∫₋ₐᵃ f(x) dx = 0 ; si f est paire, ∫₋ₐᵃ f(x) dx = 2·∫₀ᵃ f(x) dx.'
        ],
        formula: {
          label: 'INTÉGRALE DÉFINIE',
          text: '∫ₐᵇ f(x) dx = lim(n→∞) Σᵢ₌₁ⁿ f(x*ᵢ)Δx'
        },
        example: {
          statement: 'Calculer la valeur moyenne de f(x) = x sur [0, 4], puis trouver le point c donné par le théorème de la moyenne.',
          calculation: 'L’intégrale ∫₀⁴ x dx est l’aire d’un triangle de base 4 et de hauteur 4 : (1/2)·4·4 = 8. La valeur moyenne est donc 8/4 = 2. On cherche c tel que f(c) = 2, c’est-à-dire c = 2, qui appartient bien à [0, 4].',
          answer: 'La valeur moyenne de f sur [0, 4] est 2, atteinte en c = 2.'
        },
        exercise: {
          question: 'Calculer ∫₋₃³ √(9 − x²) dx en utilisant la géométrie.',
          answer: 'La courbe y = √(9 − x²) est le demi-cercle supérieur de rayon 3. L’intégrale vaut donc la moitié de l’aire du disque : (1/2)·π·3² = 9π/2.'
        },
        exercises: [
          {
            question: 'Calculer ∫₀⁴ 3 dx.',
            answer: '3 × (4 − 0) = 12, soit l’aire d’un rectangle de base 4 et de hauteur 3.'
          },
          {
            question: 'On sait que ∫₀² f(x) dx = 5 et ∫₂⁵ f(x) dx = 3. Que vaut ∫₀⁵ f(x) dx ?',
            answer: 'Par la relation de Chasles, ∫₀⁵ f(x) dx = 5 + 3 = 8.'
          },
          {
            question: 'Pourquoi ∫₋₂² x dx = 0 alors que la région entre la droite y = x et l’axe des x a une aire non nulle ?',
            answer: 'L’intégrale est une aire algébrique. Le triangle situé sous l’axe sur [−2, 0] compte −2 et le triangle situé au-dessus sur [0, 2] compte +2, donc la somme est nulle. C’est aussi la propriété des fonctions impaires.'
          }
        ],
        equationDetails: [
          {
            title: 'Définition de l’intégrale définie',
            formula: '∫ₐᵇ f(x) dx = lim(n→∞) Σᵢ₌₁ⁿ f(x*ᵢ)Δx',
            explanation: 'L’intégrale définie est la limite des sommes de Riemann. Elle représente une aire algébrique : les parties situées sous l’axe des x comptent négativement.',
            parameters: 'f : fonction intégrable sur [a, b] (par exemple continue) ; a, b : bornes ; dx : variable d’intégration (muette) ; x*ᵢ : point du i-ième sous-intervalle.',
            example: 'Pour la fonction constante f(x) = 3 sur [0, 4] : ∫₀⁴ 3 dx = 3 × (4 − 0).',
            result: '∫₀⁴ 3 dx = 12.'
          },
          {
            title: 'Relation de Chasles',
            formula: '∫ₐᶜ f(x) dx = ∫ₐᵇ f(x) dx + ∫_b^c f(x) dx',
            explanation: 'On peut découper un intervalle d’intégration en plusieurs morceaux et additionner les intégrales obtenues.',
            parameters: 'a, b, c : trois bornes de l’intervalle sur lequel f est intégrable ; f : fonction intégrable.',
            example: 'Si ∫₀² f(x) dx = 5 et ∫₂⁵ f(x) dx = 3 : ∫₀⁵ f(x) dx = 5 + 3.',
            result: '∫₀⁵ f(x) dx = 8.'
          },
          {
            title: 'Encadrement d’une intégrale',
            formula: 'm(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a)',
            explanation: 'Si f est comprise entre m et M sur [a, b] avec a < b, l’intégrale est comprise entre l’aire du plus petit et celle du plus grand rectangle de base [a, b].',
            parameters: 'm : minorant de f sur [a, b] ; M : majorant de f sur [a, b] ; a < b.',
            example: 'Pour f(x) = x² sur [0, 2] : m = 0 et M = 4, donc 0 ≤ ∫₀² x² dx ≤ 4 × 2.',
            result: '0 ≤ ∫₀² x² dx ≤ 8. La valeur exacte, 8/3, sera obtenue au chapitre suivant.'
          },
          {
            title: 'Valeur moyenne d’une fonction',
            formula: 'f_moy = (1/(b − a)) ∫ₐᵇ f(x) dx',
            explanation: 'La valeur moyenne est la hauteur du rectangle de base [a, b] qui a la même aire que la région sous la courbe. Pour f continue, elle est atteinte en au moins un point c de [a, b].',
            parameters: 'f_moy : valeur moyenne de f sur [a, b] ; f : fonction continue ; a < b.',
            example: 'Pour f(x) = x sur [0, 4] : ∫₀⁴ x dx = 8, donc f_moy = 8/4.',
            result: 'f_moy = 2, atteinte en c = 2.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.2 The Definite Integral', url: 'https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral' },
          { title: 'Wikipedia — Riemann integral', url: 'https://en.wikipedia.org/wiki/Riemann_integral' },
          { title: 'Wikipedia — Integral', url: 'https://en.wikipedia.org/wiki/Integral' },
          { title: 'Wikipedia — Mean value theorem', url: 'https://en.wikipedia.org/wiki/Mean_value_theorem' }
        ]
      }
    },
    {
      id: 'theoreme-fondamental',
      title: 'Le théorème fondamental du calcul',
      field: 'Mathématiques · Analyse · Lien entre dérivation et intégration',
      summary: 'Comprendre pourquoi dériver et intégrer sont des opérations réciproques, et calculer une intégrale à l’aide d’une primitive.',
      lesson: {
        sections: [
          'Le théorème fondamental du calcul relie deux idées apparemment distinctes : la dérivée, qui mesure un taux de variation, et l’intégrale, qui accumule des quantités. Il a été mis en forme au XVIIᵉ siècle par Isaac Newton et Gottfried Wilhelm Leibniz, qui ont chacun développé le calcul infinitésimal de façon indépendante. Il permet de calculer une intégrale sans passer par la limite de sommes de Riemann.',
          'Première partie. Soit f continue sur [a, b] et F définie par F(x) = ∫ₐˣ f(t) dt. Alors F est continue sur [a, b], dérivable sur ]a, b[ et F′(x) = f(x). Autrement dit, la fonction « aire accumulée depuis a » est une primitive de f. Dans cette écriture, t est la variable muette et x est la borne supérieure variable.',
          'Idée de la démonstration : F(x + h) − F(x) = ∫ₓˣ⁺ʰ f(t) dt. D’après le théorème de la moyenne, cette quantité est égale à f(c_h)·h pour un point c_h compris entre x et x + h. En divisant par h, on obtient f(c_h). Quand h tend vers 0, c_h tend vers x et, par continuité de f, f(c_h) tend vers f(x). La continuité de f est donc essentielle à ce raisonnement.',
          'Deuxième partie. Si f est continue sur [a, b] et si F est une primitive quelconque de f, alors ∫ₐᵇ f(x) dx = F(b) − F(a). On note souvent F(b) − F(a) = [F(x)]ₐᵇ. Le résultat ne dépend pas de la primitive choisie : si on remplace F par F + C, la constante C disparaît dans la différence F(b) − F(a).',
          'Version avec composition : si f est continue et g dérivable, alors d/dx ∫ₐ^{g(x)} f(t) dt = f(g(x))·g′(x). Cette formule vient de la première partie combinée à la dérivée d’une fonction composée. Si la borne inférieure est aussi variable, on sépare l’intégrale en deux avec la relation de Chasles.',
          'Le théorème garantit l’existence d’une primitive pour toute fonction continue, mais pas qu’elle s’exprime avec des fonctions élémentaires. Par exemple, la fonction x ↦ ∫₀ˣ e^(−t²) dt est bien définie et dérivable, de dérivée e^(−x²), mais elle ne s’écrit pas avec les fonctions usuelles ; elle est liée à la fonction d’erreur erf(x) = (2/√π)·∫₀ˣ e^(−t²) dt. Même chose pour x ↦ ∫ (sin t)/t dt.',
          'Exemple de définition d’une fonction par une intégrale : pour x > 0, posons F(x) = ∫₁ˣ (1/t) dt. Alors F′(x) = 1/x et F(1) = 0. Comme ln x vérifie les mêmes deux conditions, on obtient F(x) = ln x. De nombreux cours définissent d’ailleurs le logarithme népérien de cette façon.'
        ],
        formula: {
          label: 'THÉORÈME FONDAMENTAL DU CALCUL',
          text: 'd/dx ∫ₐˣ f(t) dt = f(x)  |  ∫ₐᵇ f(x) dx = F(b) − F(a)'
        },
        example: {
          statement: 'Calculer ∫₁³ x² dx, puis la dérivée de G(x) = ∫₁^(x³) sin t dt.',
          calculation: 'Une primitive de x² est x³/3. Donc ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3. Pour G, on applique la version avec composition avec f(t) = sin t et g(x) = x³ : G′(x) = sin(x³)·3x².',
          answer: '∫₁³ x² dx = 26/3 et G′(x) = 3x²·sin(x³).'
        },
        exercise: {
          question: 'Calculer ∫₀^π sin x dx.',
          answer: 'Une primitive de sin x est −cos x. Donc ∫₀^π sin x dx = [−cos x]₀^π = −cos π + cos 0 = 1 + 1 = 2.'
        },
        exercises: [
          {
            question: 'Que vaut la dérivée de F(x) = ∫₀ˣ e^(t²) dt ?',
            answer: 'D’après la première partie du théorème, F′(x) = e^(x²).'
          },
          {
            question: 'Calculer ∫₀¹ (3x² + 1) dx.',
            answer: 'Une primitive est x³ + x. Donc l’intégrale vaut [x³ + x]₀¹ = (1 + 1) − 0 = 2.'
          },
          {
            question: 'Pourquoi la constante C n’apparaît-elle pas dans le calcul de ∫ₐᵇ f(x) dx = F(b) − F(a) ?',
            answer: 'Si l’on remplace F par F + C, on obtient (F(b) + C) − (F(a) + C) = F(b) − F(a) : la constante s’annule.'
          }
        ],
        equationDetails: [
          {
            title: 'Théorème fondamental, première partie',
            formula: 'd/dx ∫ₐˣ f(t) dt = f(x)',
            explanation: 'La fonction qui accumule l’aire sous f depuis a est dérivable et sa dérivée est f elle-même, à condition que f soit continue.',
            parameters: 'f : fonction continue sur [a, b] ; x : borne supérieure variable dans [a, b] ; t : variable muette d’intégration.',
            example: 'Pour F(x) = ∫₀ˣ cos(t²) dt : F′(x) = cos(x²).',
            result: 'F′(x) = cos(x²).'
          },
          {
            title: 'Théorème fondamental, deuxième partie',
            formula: '∫ₐᵇ f(x) dx = F(b) − F(a)',
            explanation: 'Pour calculer une intégrale définie, on cherche une primitive F de f puis on calcule la différence de ses valeurs aux bornes. La constante d’intégration s’annule dans cette différence.',
            parameters: 'f : fonction continue sur [a, b] ; F : primitive de f (F′ = f) ; a, b : bornes.',
            example: 'Pour f(x) = x² sur [1, 3], F(x) = x³/3 : F(3) − F(1) = 27/3 − 1/3.',
            result: '∫₁³ x² dx = 26/3.'
          },
          {
            title: 'Dérivée d’une intégrale à borne variable',
            formula: 'd/dx ∫ₐ^{g(x)} f(t) dt = f(g(x))·g′(x)',
            explanation: 'Quand la borne supérieure est une fonction g de x, on applique la première partie du théorème et la règle de dérivation d’une fonction composée.',
            parameters: 'f : fonction continue ; g : fonction dérivable ; a : borne inférieure constante ; g′ : dérivée de g.',
            example: 'Pour G(x) = ∫₁^{x³} sin t dt : f(t) = sin t et g(x) = x³, donc G′(x) = sin(x³) × 3x².',
            result: 'G′(x) = 3x²·sin(x³).'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.3 The Fundamental Theorem of Calculus', url: 'https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus' },
          { title: 'OpenStax — Calculus Volume 2, 1.3 The Fundamental Theorem of Calculus', url: 'https://openstax.org/books/calculus-volume-2/pages/1-3-the-fundamental-theorem-of-calculus' },
          { title: 'Wikipedia — Fundamental theorem of calculus', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus' },
          { title: 'Wikipedia — Error function', url: 'https://en.wikipedia.org/wiki/Error_function' }
        ]
      }
    },
    {
      id: 'primitives-variation-nette',
      title: 'Primitives, intégrales indéfinies et variation nette',
      field: 'Mathématiques · Analyse · Calcul de primitives usuelles',
      summary: 'Connaître les primitives usuelles, utiliser le théorème de la variation nette et distinguer déplacement et distance parcourue.',
      lesson: {
        sections: [
          'Une primitive de f sur un intervalle I est une fonction F dérivable sur I telle que F′(x) = f(x) pour tout x de I. Si F est une primitive de f, toutes les autres primitives sur cet intervalle sont de la forme F + C, où C est une constante. L’ensemble des primitives s’appelle l’intégrale indéfinie et se note ∫ f(x) dx = F(x) + C.',
          'Il ne faut pas confondre les deux notions : l’intégrale définie ∫ₐᵇ f(x) dx est un nombre, alors que l’intégrale indéfinie ∫ f(x) dx est une famille de fonctions. Le lien est donné par le théorème fondamental : ∫ₐᵇ f(x) dx = [F(x)]ₐᵇ.',
          'Primitives usuelles, obtenues en lisant à l’envers le tableau des dérivées : ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C pour n ≠ −1 ; ∫ (1/x) dx = ln|x| + C sur un intervalle ne contenant pas 0 ; ∫ eˣ dx = eˣ + C ; ∫ aˣ dx = aˣ/ln a + C pour a > 0 et a ≠ 1 ; ∫ sin x dx = −cos x + C ; ∫ cos x dx = sin x + C ; ∫ sec² x dx = tan x + C.',
          'Primitives liées aux fonctions trigonométriques réciproques : ∫ 1/(1 + x²) dx = arctan x + C et ∫ 1/√(1 − x²) dx = arcsin x + C pour −1 < x < 1. Par linéarité, ∫ [c·f(x) + g(x)] dx = c·∫ f(x) dx + ∫ g(x) dx. On vérifie toujours une primitive en la dérivant.',
          'Théorème de la variation nette : si F est dérivable et si F′ est continue sur [a, b], alors ∫ₐᵇ F′(x) dx = F(b) − F(a). L’intégrale d’un taux de variation donne la variation totale de la quantité. Exemples : l’intégrale d’un débit donne un volume, l’intégrale d’une vitesse donne une variation de position.',
          'Déplacement et distance. Si v(t) est la vitesse algébrique d’un mobile sur une droite, le déplacement entre t = a et t = b est ∫ₐᵇ v(t) dt, qui peut être négatif ou nul. La distance totale parcourue est ∫ₐᵇ |v(t)| dt. Pour la calculer, on cherche les instants où v change de signe et on sépare l’intégrale en morceaux.',
          'Fonctions paires et impaires. Pour f impaire, ∫₋ₐᵃ f(x) dx = 0. Pour f paire, ∫₋ₐᵃ f(x) dx = 2·∫₀ᵃ f(x) dx. Ces propriétés évitent parfois de longs calculs. Attention : on ne peut appliquer ces règles que sur un intervalle symétrique par rapport à 0.'
        ],
        formula: {
          label: 'PRIMITIVES ET VARIATION NETTE',
          text: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C  |  ∫ₐᵇ F′(x) dx = F(b) − F(a)'
        },
        example: {
          statement: 'Un mobile a pour vitesse v(t) = 2t − 4 (en m/s) sur l’intervalle [0, 5] (en s). Calculer son déplacement et la distance totale parcourue.',
          calculation: 'Une primitive de v est t² − 4t. Déplacement : ∫₀⁵ (2t − 4) dt = [t² − 4t]₀⁵ = (25 − 20) − 0 = 5. La vitesse s’annule en t = 2, est négative sur [0, 2] et positive sur [2, 5]. Distance : ∫₀² |v| dt = −[t² − 4t]₀² = −(4 − 8) = 4, puis ∫₂⁵ v dt = [t² − 4t]₂⁵ = 5 − (−4) = 9. Total : 4 + 9 = 13.',
          answer: 'Le déplacement est de 5 m et la distance totale parcourue est de 13 m.'
        },
        exercise: {
          question: 'Déterminer ∫ (4x³ − 2x + 1) dx et vérifier le résultat par dérivation.',
          answer: 'Par linéarité, ∫ (4x³ − 2x + 1) dx = x⁴ − x² + x + C. Vérification : la dérivée de x⁴ − x² + x + C est 4x³ − 2x + 1.'
        },
        exercises: [
          {
            question: 'Calculer ∫₁⁴ √x dx.',
            answer: 'On écrit √x = x^(1/2), de primitive (2/3)x^(3/2). Donc ∫₁⁴ √x dx = (2/3)(4^(3/2) − 1) = (2/3)(8 − 1) = 14/3.'
          },
          {
            question: 'Calculer ∫₀¹ eˣ dx.',
            answer: '[eˣ]₀¹ = e − 1.'
          },
          {
            question: 'Pourquoi écrit-on ln|x| et non ln x pour une primitive de 1/x ?',
            answer: 'La fonction 1/x est définie pour tout x ≠ 0, alors que ln x n’est défini que pour x > 0. La dérivée de ln|x| est 1/x aussi bien pour x > 0 que pour x < 0.'
          }
        ],
        equationDetails: [
          {
            title: 'Primitive d’une puissance',
            formula: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C  (n ≠ −1)',
            explanation: 'On augmente l’exposant de 1 puis on divise par le nouvel exposant. La constante C représente toutes les primitives possibles sur un intervalle.',
            parameters: 'n : exposant réel différent de −1 ; C : constante d’intégration arbitraire.',
            example: 'Pour n = 3 sur [0, 2] : ∫₀² x³ dx = [x⁴/4]₀² = 16/4 − 0.',
            result: '∫₀² x³ dx = 4.'
          },
          {
            title: 'Primitive de 1/x',
            formula: '∫ (1/x) dx = ln|x| + C',
            explanation: 'La fonction 1/x est définie pour x ≠ 0 ; la valeur absolue permet de couvrir les intervalles où x est négatif. La primitive se calcule sur un intervalle qui ne contient pas 0.',
            parameters: 'x : variable réelle non nulle ; ln : logarithme népérien ; C : constante d’intégration.',
            example: 'Pour [1, e] : ∫₁ᵉ (1/x) dx = ln e − ln 1.',
            result: '∫₁ᵉ (1/x) dx = 1.'
          },
          {
            title: 'Théorème de la variation nette',
            formula: '∫ₐᵇ F′(x) dx = F(b) − F(a)',
            explanation: 'L’intégrale d’un taux de variation donne la variation totale de la grandeur entre a et b.',
            parameters: 'F : grandeur dérivable ; F′ : taux de variation, supposé continu ; a, b : bornes (mêmes unités que la variable).',
            example: 'Un débit q(t) = 2t (en L·min⁻¹) entre t = 0 et t = 3 min : ∫₀³ 2t dt = [t²]₀³.',
            result: 'Le volume écoulé est 9 L.'
          },
          {
            title: 'Déplacement et distance parcourue',
            formula: 'Δx = ∫ₐᵇ v(t) dt  et  d = ∫ₐᵇ |v(t)| dt',
            explanation: 'Le déplacement est une grandeur algébrique ; la distance parcourue est toujours positive et s’obtient en intégrant la valeur absolue de la vitesse, donc en découpant l’intervalle aux instants où v change de signe.',
            parameters: 'Δx : déplacement (m) ; d : distance parcourue (m) ; v(t) : vitesse algébrique (m·s⁻¹) ; t : date (s).',
            example: 'Pour v(t) = 2t − 4 sur [0, 5] : Δx = [t² − 4t]₀⁵ = 5 ; d = 4 + 9.',
            result: 'Δx = 5 m et d = 13 m.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.4 Integration Formulas and the Net Change Theorem', url: 'https://openstax.org/books/calculus-volume-1/pages/5-4-integration-formulas-and-the-net-change-theorem' },
          { title: 'OpenStax — Calculus Volume 1, 4.10 Antiderivatives', url: 'https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives' },
          { title: 'Wikipedia — Antiderivative', url: 'https://en.wikipedia.org/wiki/Antiderivative' },
          { title: 'Wikipedia — List of integrals', url: 'https://en.wikipedia.org/wiki/Lists_of_integrals' }
        ]
      }
    },
    {
      id: 'substitution-parties',
      title: 'Changement de variable et intégration par parties',
      field: 'Mathématiques · Analyse · Techniques d’intégration',
      summary: 'Maîtriser les deux techniques de base qui transforment une intégrale difficile en intégrale plus simple.',
      lesson: {
        sections: [
          'Le changement de variable (ou substitution) est la lecture inverse de la dérivée d’une fonction composée. Comme (F(g(x)))′ = F′(g(x))·g′(x), on a ∫ f(g(x))·g′(x) dx = ∫ f(u) du avec u = g(x) et du = g′(x) dx, où f = F′. On l’utilise lorsque l’intégrande contient une fonction composée multipliée par la dérivée de la fonction intérieure, à un facteur constant près.',
          'Méthode : (1) choisir u = g(x), souvent la fonction intérieure ou ce qui se trouve sous une racine, un exposant ou un dénominateur ; (2) calculer du = g′(x) dx ; (3) réécrire entièrement l’intégrale en fonction de u ; (4) calculer la primitive ; (5) revenir à x pour une intégrale indéfinie.',
          'Pour une intégrale définie, on change aussi les bornes : ∫ₐᵇ f(g(x))·g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du. Il n’est alors pas nécessaire de revenir à la variable x. La fonction g doit être dérivable avec g′ continue, et f continue sur l’image de g.',
          'L’intégration par parties est la lecture inverse de la dérivée d’un produit. De (u·v)′ = u′·v + u·v′, on déduit ∫ u dv = u·v − ∫ v du, c’est-à-dire ∫ u(x)·v′(x) dx = u(x)·v(x) − ∫ u′(x)·v(x) dx. Pour une intégrale définie : ∫ₐᵇ u·v′ dx = [u·v]ₐᵇ − ∫ₐᵇ u′·v dx.',
          'Choix de u et de dv. On choisit u de sorte que u′ soit plus simple que u, et dv de sorte que v soit calculable. Une règle pratique, présentée dans OpenStax, est le mnémonique LIATE : on choisit u dans l’ordre Logarithmes, fonctions trigonométriques Inverses, fonctions Algébriques (polynômes), fonctions Trigonométriques, fonctions Exponentielles. C’est une aide heuristique et non une règle absolue.',
          'Cas particuliers utiles : pour ∫ ln x dx, on prend u = ln x et dv = dx, ce qui donne x·ln x − x + C. Il arrive qu’il faille intégrer par parties plusieurs fois, par exemple pour ∫ x² eˣ dx. Dans certains cas, comme ∫ eˣ sin x dx, deux intégrations par parties font réapparaître l’intégrale de départ, et l’on résout alors une équation pour la déterminer.'
        ],
        formula: {
          label: 'SUBSTITUTION ET INTÉGRATION PAR PARTIES',
          text: '∫ₐᵇ f(g(x))g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du  |  ∫ u dv = uv − ∫ v du'
        },
        example: {
          statement: 'Calculer ∫₀² 2x(x² + 1)³ dx par changement de variable, puis ∫₀¹ x·eˣ dx par parties.',
          calculation: 'Première intégrale : on pose u = x² + 1, donc du = 2x dx. Bornes : x = 0 donne u = 1 et x = 2 donne u = 5. L’intégrale devient ∫₁⁵ u³ du = [u⁴/4]₁⁵ = (625 − 1)/4 = 156. Seconde intégrale : on pose u = x et dv = eˣ dx, donc du = dx et v = eˣ. Alors ∫₀¹ x·eˣ dx = [x·eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1.',
          answer: '∫₀² 2x(x² + 1)³ dx = 156 et ∫₀¹ x·eˣ dx = 1.'
        },
        exercise: {
          question: 'Déterminer ∫ x·cos x dx par parties et vérifier par dérivation.',
          answer: 'On pose u = x et dv = cos x dx, donc du = dx et v = sin x. Alors ∫ x·cos x dx = x·sin x − ∫ sin x dx = x·sin x + cos x + C. Vérification : (x·sin x + cos x)′ = sin x + x·cos x − sin x = x·cos x.'
        },
        exercises: [
          {
            question: 'Déterminer ∫ cos(3x) dx.',
            answer: 'On pose u = 3x, donc du = 3 dx. Alors ∫ cos(3x) dx = (1/3)·∫ cos u du = (1/3)·sin(3x) + C.'
          },
          {
            question: 'Calculer ∫₀¹ 2x·e^(x²) dx.',
            answer: 'On pose u = x², du = 2x dx, les bornes deviennent 0 et 1. Alors ∫₀¹ eᵘ du = e − 1.'
          },
          {
            question: 'Montrer que ∫ ln x dx = x·ln x − x + C.',
            answer: 'On pose u = ln x et dv = dx, donc du = (1/x) dx et v = x. Alors ∫ ln x dx = x·ln x − ∫ x·(1/x) dx = x·ln x − x + C.'
          }
        ],
        equationDetails: [
          {
            title: 'Changement de variable',
            formula: '∫ₐᵇ f(g(x))·g′(x) dx = ∫_{g(a)}^{g(b)} f(u) du',
            explanation: 'On pose u = g(x), donc du = g′(x) dx, et on change les bornes. C’est la lecture inverse de la dérivée d’une fonction composée.',
            parameters: 'g : fonction dérivable avec g′ continue ; f : fonction continue sur l’image de g ; u : nouvelle variable ; a, b : bornes en x ; g(a), g(b) : bornes en u.',
            example: 'Pour ∫₀^(π/2) cos x·sin² x dx : u = sin x, du = cos x dx, bornes 0 et 1, donc ∫₀¹ u² du = [u³/3]₀¹.',
            result: '∫₀^(π/2) cos x·sin² x dx = 1/3.'
          },
          {
            title: 'Intégration par parties (primitive)',
            formula: '∫ u dv = u·v − ∫ v du',
            explanation: 'Cette formule vient de la dérivée d’un produit. On choisit u simple à dériver et dv simple à intégrer.',
            parameters: 'u, v : fonctions dérivables ; du = u′ dx ; dv = v′ dx.',
            example: 'Pour ∫ x·eˣ dx : u = x, dv = eˣ dx, donc du = dx et v = eˣ ; ∫ x·eˣ dx = x·eˣ − ∫ eˣ dx.',
            result: '∫ x·eˣ dx = (x − 1)·eˣ + C.'
          },
          {
            title: 'Intégration par parties (intégrale définie)',
            formula: '∫ₐᵇ u·v′ dx = [u·v]ₐᵇ − ∫ₐᵇ u′·v dx',
            explanation: 'Le terme tout intégré [u·v]ₐᵇ est évalué aux bornes, ce qui évite de revenir à une primitive générale.',
            parameters: 'u, v : fonctions dérivables sur [a, b] avec u′ et v′ continues ; a, b : bornes.',
            example: 'Pour ∫₁ᵉ ln x dx : u = ln x, v′ = 1, donc [x·ln x]₁ᵉ − ∫₁ᵉ 1 dx = e − (e − 1).',
            result: '∫₁ᵉ ln x dx = 1.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 1, 5.5 Substitution', url: 'https://openstax.org/books/calculus-volume-1/pages/5-5-substitution' },
          { title: 'OpenStax — Calculus Volume 2, 3.1 Integration by Parts', url: 'https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts' },
          { title: 'Wikipedia — Integration by substitution', url: 'https://en.wikipedia.org/wiki/Integration_by_substitution' },
          { title: 'Wikipedia — Integration by parts', url: 'https://en.wikipedia.org/wiki/Integration_by_parts' }
        ]
      }
    },
    {
      id: 'applications-aires-volumes',
      title: 'Applications : aires entre courbes et volumes',
      field: 'Mathématiques · Analyse · Applications géométriques de l’intégrale',
      summary: 'Utiliser l’intégrale pour calculer des aires entre deux courbes, des volumes de solides et des longueurs de courbes.',
      lesson: {
        sections: [
          'Le principe commun des applications géométriques est de découper la grandeur cherchée en petits éléments, d’en écrire une valeur approchée sous forme de somme de Riemann, puis de passer à la limite pour obtenir une intégrale. On retrouve ainsi les aires, les volumes et les longueurs.',
          'Aire entre deux courbes. Si f(x) ≥ g(x) sur [a, b], l’aire de la région comprise entre les courbes y = f(x) et y = g(x) est A = ∫ₐᵇ [f(x) − g(x)] dx. Si les courbes se croisent sur [a, b], on calcule d’abord les abscisses d’intersection, on découpe l’intervalle, et on intègre sur chaque morceau la différence « courbe du dessus moins courbe du dessous » ; ce qui revient à intégrer |f(x) − g(x)|.',
          'Volume par tranches. Si un solide s’étend de x = a à x = b et si l’aire de sa section perpendiculaire à l’axe des x au point x est A(x), son volume est V = ∫ₐᵇ A(x) dx, pourvu que A soit continue. C’est le principe général dont découlent les méthodes suivantes.',
          'Méthode des disques. Si f est continue et positive sur [a, b], le solide obtenu en faisant tourner la région sous y = f(x) autour de l’axe des x a pour sections des disques de rayon f(x). Son volume est V = π·∫ₐᵇ [f(x)]² dx. Méthode des rondelles : si on fait tourner la région comprise entre y = f(x) et y = g(x) avec f(x) ≥ g(x) ≥ 0, alors V = π·∫ₐᵇ ([f(x)]² − [g(x)]²) dx.',
          'Méthode des coques cylindriques. Pour une rotation autour de l’axe des y d’une région sous y = f(x) avec 0 ≤ a < b, le volume est V = 2π·∫ₐᵇ x·f(x) dx. Chaque coque de rayon x, de hauteur f(x) et de petite épaisseur dx a pour volume approché 2π·x·f(x)·dx. Cette méthode évite parfois d’exprimer x en fonction de y.',
          'Longueur d’une courbe. Si f est dérivable avec f′ continue sur [a, b], la longueur de la courbe y = f(x) entre x = a et x = b est L = ∫ₐᵇ √(1 + [f′(x)]²) dx. Cette formule vient du théorème de Pythagore appliqué à de petits segments de la courbe. Elle conduit souvent à des intégrales difficiles, que l’on évalue parfois numériquement.',
          'Pour vérifier un résultat, on contrôle son ordre de grandeur et on recoupe avec une formule connue. Par exemple, la méthode des disques redonne le volume de la sphère et du cône, ce qui confirme la cohérence de la méthode.'
        ],
        formula: {
          label: 'AIRES ET VOLUMES PAR INTÉGRATION',
          text: 'A = ∫ₐᵇ [f(x) − g(x)] dx  |  V = π∫ₐᵇ [f(x)]² dx'
        },
        example: {
          statement: 'Calculer l’aire comprise entre y = x et y = x² sur [0, 1], puis le volume obtenu en faisant tourner la région sous y = √x, pour 0 ≤ x ≤ 4, autour de l’axe des x.',
          calculation: 'Intersection : x = x² donne x = 0 ou x = 1. Sur ]0, 1[, x ≥ x². Aire = ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6. Volume par disques : V = π·∫₀⁴ (√x)² dx = π·∫₀⁴ x dx = π·[x²/2]₀⁴ = π·8 = 8π.',
          answer: 'L’aire vaut 1/6 et le volume vaut 8π.'
        },
        exercise: {
          question: 'Calculer l’aire de la région comprise entre la parabole y = x² et la droite y = 4.',
          answer: 'Intersection : x² = 4 donne x = −2 ou x = 2. Sur [−2, 2], la droite est au-dessus. Aire = ∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 16 − 16/3 = 32/3.'
        },
        exercises: [
          {
            question: 'Retrouver le volume d’une sphère de rayon r en faisant tourner le demi-disque y = √(r² − x²) autour de l’axe des x.',
            answer: 'V = π·∫₋ᵣʳ (r² − x²) dx = π·[r²x − x³/3]₋ᵣʳ = π·(2r³ − 2r³/3) = 4πr³/3.'
          },
          {
            question: 'Retrouver le volume d’un cône de rayon de base r et de hauteur h, en faisant tourner y = (r/h)x sur [0, h] autour de l’axe des x.',
            answer: 'V = π·∫₀ʰ (r·x/h)² dx = π·(r²/h²)·[x³/3]₀ʰ = π·r²·h/3.'
          },
          {
            question: 'Que faut-il faire pour calculer l’aire entre deux courbes qui se croisent à l’intérieur de [a, b] ?',
            answer: 'Il faut déterminer les points d’intersection, découper [a, b] en intervalles sur lesquels une courbe reste au-dessus de l’autre, puis additionner les intégrales de « dessus moins dessous » ; ce qui revient à intégrer |f(x) − g(x)|.'
          }
        ],
        equationDetails: [
          {
            title: 'Aire entre deux courbes',
            formula: 'A = ∫ₐᵇ [f(x) − g(x)] dx  (f ≥ g sur [a, b])',
            explanation: 'On intègre la différence entre la courbe supérieure et la courbe inférieure. Si les courbes se croisent, on découpe l’intervalle aux points d’intersection.',
            parameters: 'A : aire (unités d’aire) ; f : courbe supérieure ; g : courbe inférieure ; a, b : bornes en x.',
            example: 'Entre y = √x et y = x² sur [0, 1] : A = ∫₀¹ (√x − x²) dx = [(2/3)x^(3/2) − x³/3]₀¹.',
            result: 'A = 2/3 − 1/3 = 1/3.'
          },
          {
            title: 'Volume par la méthode des disques',
            formula: 'V = π ∫ₐᵇ [f(x)]² dx',
            explanation: 'Une rotation de la région sous y = f(x) autour de l’axe des x engendre des disques de rayon f(x) et d’aire π[f(x)]².',
            parameters: 'V : volume (unités de volume) ; f : fonction continue et positive ; a, b : bornes en x.',
            example: 'Cône obtenu avec f(x) = x sur [0, 2] : V = π ∫₀² x² dx = π [x³/3]₀².',
            result: 'V = 8π/3.'
          },
          {
            title: 'Volume par la méthode des coques cylindriques',
            formula: 'V = 2π ∫ₐᵇ x·f(x) dx',
            explanation: 'Pour une rotation autour de l’axe des y, chaque coque de rayon x, de hauteur f(x) et d’épaisseur dx a pour volume approché 2π·x·f(x)·dx.',
            parameters: 'V : volume ; x : rayon de la coque ; f(x) : hauteur de la coque ; 0 ≤ a < b.',
            example: 'Région sous y = x² sur [0, 1] tournant autour de l’axe des y : V = 2π ∫₀¹ x³ dx = 2π [x⁴/4]₀¹.',
            result: 'V = π/2.'
          },
          {
            title: 'Longueur d’une courbe',
            formula: 'L = ∫ₐᵇ √(1 + [f′(x)]²) dx',
            explanation: 'La longueur est la somme de petits segments de longueur √(dx² + dy²) = √(1 + [f′(x)]²)·dx.',
            parameters: 'L : longueur de la courbe y = f(x) entre x = a et x = b ; f : fonction dérivable avec f′ continue.',
            example: 'Pour f(x) = (2/3)x^(3/2) sur [0, 3] : f′(x) = √x, donc L = ∫₀³ √(1 + x) dx = [(2/3)(1 + x)^(3/2)]₀³.',
            result: 'L = (2/3)(8 − 1) = 14/3.'
          }
        ],
        sources: [
          { title: 'OpenStax — Calculus Volume 2, 2.1 Areas between Curves', url: 'https://openstax.org/books/calculus-volume-2/pages/2-1-areas-between-curves' },
          { title: 'OpenStax — Calculus Volume 2, 2.2 Determining Volumes by Slicing', url: 'https://openstax.org/books/calculus-volume-2/pages/2-2-determining-volumes-by-slicing' },
          { title: 'OpenStax — Calculus Volume 2, 2.3 Volumes of Revolution: Cylindrical Shells', url: 'https://openstax.org/books/calculus-volume-2/pages/2-3-volumes-of-revolution-cylindrical-shells' },
          { title: 'OpenStax — Calculus Volume 2, 2.4 Arc Length of a Curve and Surface Area', url: 'https://openstax.org/books/calculus-volume-2/pages/2-4-arc-length-of-a-curve-and-surface-area' },
          { title: 'Wikipedia — Disc integration', url: 'https://en.wikipedia.org/wiki/Disc_integration' },
          { title: 'Wikipedia — Shell integration', url: 'https://en.wikipedia.org/wiki/Shell_integration' }
        ]
      }
    }
  ]
},

]

