# Direction visuelle ARVEN (`web/`) - Quiet Minimalist

**Statut :** Direction principale retenue (en cours d'exploration affinée sur les détails de rayon et de typographie).

---

## Cap esthétique

ARVEN pivote vers un **minimalisme calme, sobre et limpide** (*Quiet Design* / *Precision UI*).

L'objectif n'est plus un néo-brutalisme bruyant (bordures épaisses `2px`, ombres dures décalées `4px 4px 0`, effets sticker), mais la **clarté structurelle des lignes droites, des surfaces calmes et de la hiérarchie typographique**. Les visuels marketing trop colorés ou démonstratifs (type Mercury) sont écartés pour préserver une crédibilité d'outil de confiance, lisible sur la durée aussi bien pour les apprenants que pour les formateurs.

---

## Les 5 principes directeurs

1. **Quasi-monochrome, zéro bruit visuel**
   - Clair : Ivoire (`#FAFAF8`) en fond principal, blanc pur sur les surfaces d'action.
   - Sombre : Charcoal (`#121418`) en fond principal, teintes sombres légèrement relevées pour les cartes.
   - Gris neutres calibrés pour la hiérarchie de lecture.
   - Ink Blue (`#082D5B`) réservé avec retenue aux points de sens : Sceau `K4`, action principale, statut `Maîtrise certifiée ARVEN`.

2. **Bordures `1px` capillaires et surfaces plates**
   - Pas d'ombres portées lourdes ni de glassmorphism.
   - La séparation entre les zones passe par des filets `1px` discrets et de légers écarts de teinte entre le fond et les cartes.

3. **Micro-visuels produit découpés au scalpel**
   - Petits fragments d'interface épurés qui illustrent une seule idée à la fois (transition `À chaud -> J+7`, mini-carte de cohorte, bloc de certificat).
   - Jamais de grandes captures d'écran surchargées ni d'illustrations flashy.

4. **Typographie droite, limpide et aérée**
   - Sans-serif géométrique nette pour l'interface et la lecture.
   - Mono tabulaire pour les chiffres, délais (`J+7`), compteurs et identifiants de preuve.
   - Option 100% gratuite gardée en réserve : **Instrument Serif** (via `next/font/google`, licence SIL OFL) pour des accents éditoriaux ponctuels (mot d'emphase en Hero ou certificats) sans coût de licence. Toute la typographie passe par des variables CSS centralisées dans `src/app/globals.css`.

5. **Une seule idée par section et espace vide assumé**
   - Le vide crée le calme et guide l'attention.
   - Confort de lecture longue durée dans le dashboard formateur comme en session d'évaluation apprenant.

---

## Références validées et contre-exemples

| Référence | URL | Ce que l'on retient pour ARVEN |
| :--- | :--- | :--- |
| **Linear** | https://linear.app | Mode sombre Charcoal, retenue, micro-surfaces produit, contraste chirurgical |
| **Slash** | - | Minimalisme épuré, clarté institutionnelle, zéro superflu |
| **Midday** | https://midday.ai | Quasi-monochrome très minimaliste, bordures `1px` fines, rythme reposant |
| **Polar** | https://polar.sh | Équilibre dark/light, cartes propres, copywriting direct |
| **Resend** | https://resend.com | Sobriété éditoriale, typographie nette, blocs de preuve minimalistes |
| **Chariow** | https://chariow.com/fr | Clarté et concret du copywriting francophone (ton uniquement) |

**À éviter :**
- Visuels flashy, dégradés saturés ou effets marketing démonstratifs (type Mercury).
- Ombres dures néo-brutalistes et bordures épaisses `2px`.
- Glassmorphism, flous décoratifs et effets gadget.
- Animations rebondissantes ou ostentatoires.

---

## Motion et micro-interactions

- Librairie : `motion/react` (paquet `motion`), configurée globalement via `<MotionConfig reducedMotion="user" transition={ARVEN_TRANSITION}>` dans `src/app/providers.tsx`.
- Tokens centralisés dans `src/lib/motion.ts` :
  - Courbe officielle : `ARVEN_EASE = [0.2, 0.6, 0.2, 1]` (décélération calme, zéro rebond).
  - UI courante : `220ms` (`ARVEN_TRANSITION`).
  - Sceau `K4 · Noyau de Preuve` : `600ms` (`ARVEN_SEAL_TRANSITION`).
- Principes de craft (`emil-design-eng` et `apple-design`) : transitions interruptibles, `transform-origin` ancré, feedback tactile net. La retenue visuelle ARVEN reste prioritaire.
- Primitives de marque réutilisables (`src/components/brand/`) :
  - `<ArvenLockupMotion />` : révélation unique fidèle à la vidéo (guide diagonal 45°, convergence des deux plis `A`/`V`, verrouillage magnétique du noyau `-45deg -> 0deg`, glissement à gauche et tracé lettre par lettre de `ARVEN`). La marque reste ensuite immobile (zéro boucle, zéro spinner circulaire).
  - `<ArvenSealMotion variant="reveal" | "loading" | "interactive" />` : déclinaison compacte du sceau `K4` (révélation unique avec verrouillage `-45deg -> 0deg`, respiration douce du noyau seul en `loading` compact, ou micro-réaction au survol).
  - `<ArvenLoader />` : en mode bloc (branché sur `src/app/[locale]/loading.tsx`), combine `<ArvenLockupMotion />` immobile après son entrée avec un **rail capillaire `1px`** façon Linear/Vercel (`data-loader-indicator="rail"`) ; en mode `inline`, utilise le sceau compact `<ArvenSealMotion variant="loading" />`.

---

## Transition technique dans `web/`

Les tokens CSS de `src/app/globals.css` sont découplés des composants. Au démarrage des premiers écrans produit (landing, authentification Magic Link, espace formateur, session d'évaluation), les primitives UI seront progressivement alignées sur cette direction Quiet Minimalist :
- passage vers des bordures `1px` capillaires et suppression des ombres néo-brutalistes lourdes ;
- décision finale sur le rayon des angles : `0px` architectural (façon grille stricte) ou micro-rayon tactile (`4px` à `6px`) sur les boutons, champs et badges ;
- test éventuel de `--font-editorial` (`Instrument Serif`) uniquement sur les titres Hero ou les certificats.
