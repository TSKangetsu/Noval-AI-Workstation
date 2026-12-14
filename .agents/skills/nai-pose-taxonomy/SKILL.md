---
name: nai-pose-taxonomy
description: >-
  Optional spatial composition, camera physics, multi-character partitioning,
  and posture vocabulary palette for NovelAI V4.5 / V5. Covers V5 native RGBA
  transparent cutouts, [Character N (A1..E5)] & source#/target#/mutual# role
  isolation, optical 1st-person POV consistency, specialized contact-channel
  geometry (knee-pit, armpit, prone rear-sole, visible-hands hair-wrap,
  unobstructed rear anal), winged giant insect partner & solo endurance
  physics, habituated mild-climax expression craft, creature/selfie UC
  collision traps, and progressive reference menus for two-person,
  multi-person, fantasy, and solo smartphone-selfie compositions.
---

# NovelAI V4.5 / V5 Spatial Composition & Posture Palette

## 1. Sensibility-First Composition Principle

Start every scene from **mood, narrative tension, gaze, lighting atmosphere, and natural T5 prose** rather than mechanically copy-pasting numbered posture SKUs or locking a single house style:
- Let the emotional beat dictate framing (intimate close crop, languid off-center negative space, dramatic chiaroscuro, or playful wide-angle foreshortening) and choose artists, color palettes, and body proportions freely per scene.
- Treat the catalogs in `./references/` as **optional vocabulary & inspiration menus** — borrow individual Danbooru posture anchors or camera physics tricks when helpful, and rewrite props, expressions, and environments organically.

---

## 2. Native Transparent Background (V5 RGBA Cutout Physics)

NovelAI Diffusion V5 (`nai-diffusion-5-full` / `nai-diffusion-5-full-medium`) natively outputs 32-bit straight-alpha RGBA PNGs when both prompt tags and the API hint are aligned:
- **Positive Tags**: `2.0::transparent background::, has alpha, alpha transparency, no background`
- **API Payload Parameter**: Set `"tag_hint_transparent_background": true` (boolean `true`, never integer `1`) inside `parameters`.
- **Scene Sanitization**: Omit room/atmosphere tags (`indoors, bedroom, window, bokeh, depth of field`) and swap furniture-bound poses (`lying on bed`, `kneeling on couch`) to surface-neutral geometry (`lying on back`, `kneeling`, `supporting weight`).
- **Negative UC**: `background, simple background, white background, black background, gradient background, indoors, outdoors, scenery, furniture, bed, couch, pillow, wall, floor, drop shadow`

---

## 3. Multi-Character Spatial Isolation (`[Character N]` & Role Prefixes)

Putting two or more distinct characters into a single flat prompt causes trait fusion, twin-cloning, or role inversion. Use V4.5 / V5 multi-character coordinate boxes (`5×5` grid: columns `A..E` = left-to-right `0.1..0.9`, rows `1..5` = top-to-bottom `0.1..0.9`):

1. **Header & Isolation**:
   - Declare total headcount (`2girls, yuri`, `1girl, 2boys, mmf threesome`, `2girls, 1boy, ffm threesome`, `2boys, yaoi`) plus shared environment, camera, and lighting in `[Base Prompt]` (omitting `solo`).
   - Isolate each character's identity, hair/eyes, outfit, and local action inside `[Character 1 (B3)]`, `[Character 2 (D3)]`, etc., adding `twins, identical hair` and unwanted headcounts to Negative UC.
   - When dressing a named character in a custom outfit inside `[Character N]`, place their canonical outfit tags in Negative UC so default accessories do not leak in.
2. **Directed Action Prefixes (`source#` / `target#` / `mutual#`)**:
   - Bind asymmetric actions explicitly so roles never flip:
     - Initiator box: `source#vaginal`, `source#anal`, `source#fellatio`, `source#breast grab`, `source#fingering`
     - Receiver box: `target#vaginal`, `target#anal`, `target#fellatio`, `target#breast grab`, `target#fingering`
     - Shared symmetric action (in both boxes): `mutual#french kiss`, `mutual#holding hands`, `mutual#hug`, `mutual#tribadism`
3. **Anti-Occlusion Grid Spacing & Token Sharing**:
   - Partition side/three-quarter trios **horizontally** (`B3 · C3 · D3` rather than vertical `C2 / C3 / C4` stacking) to prevent head/torso overlap, and anchor foreground/supine POV partners at bottom-center (`C5`) using concise (`12–22` token) partner descriptions so hero boxes retain most of the shared `512` T5 token budget.

---

## 4. Optical 1st-Person POV & Semantic Collision Physics

NovelAI V5 resolves conflicting visibility tags by contorting anatomy or flipping into a 3rd-person camera. Keep tags optically consistent with what the lens can actually see:

1. **Pure Rear-Facing POV (Preventing 180° "Owl Head-Turn")**:
   - In strict back-of-head rear POV (`from behind, facing away, back of head, bare back, shoulder blades, spine` — `from above` for doggy/prone, or `from below` for reverse cowgirl), **omit** iris/facial expression tags (`gradient eyes, smug, half-closed eyes, looking at viewer, nose blush`) and front-torso outfit details (`bare breasts, nipples, midriff, navel, red bowtie`), replacing them with somatic cues (`trembling, arched spine`).
   - Add `looking back, looking at viewer, face, eyes, front view, profile, bare breasts, nipples, navel` to Negative UC whenever no over-the-shoulder glance is intended.
2. **Over-the-Shoulder Downward Lap / Carry POV**:
   - When a character's back rests directly against the viewer's chest (reverse lap sit, reverse suspended carry, rear embrace), the viewer looks **down over her shoulders/hair crown** (`1.45::pov::, 1.4::from above::, top-down, looking down, pov hands, top of head, foreshortening`), not from a 3rd-person frontal low angle.
3. **Frontal POV Partner Cropping**:
   - Bare `1boy, faceless male, pov` often spawns a broad male back blocking the lower 40% of the canvas. Pair `pov hands` / `pov crotch` with **`male back, male head, male shoulders, from behind male, over-the-shoulder`** in Negative UC for clean 1st-person framing.
4. **Three High-Impact UC / Tag Collision Traps**:
   - **Multi-Legged Arthropods & Insect Partners**: Never put bare `extra legs` (or species tokens like `fly, insect, insects, bugs`) in Negative UC when depicting spiders, winged giant insects, or centipedes — it erases creature limbs or the insect itself. Use **`extra human arms, extra human legs`** instead (see Section 6 for full giant-insect UC hygiene).
   - **Segmented Fantasy Larvae**: Do not block `maggots` in UC when generating segmented glowing grubs/larvae (`worms, grubs, larvae`), or V5 collapses segmented bodies into round bubbles; block `round eggs` instead.
   - **Direct-Lens Smartphone Selfies**: When the smartphone *is* the camera lens outside the frame (floor upward squat, under-glass tabletop, extended-arm overhead, or desk timer flash), **block `holding phone, smartphone, cellphone, mobile phone, mirror` in UC** so V5 does not draw a duplicate floating phone in the character's hand.

---

## 5. Specialized Contact-Channel Geometry & UC Hygiene

Niche contact channels fail in NovelAI V4.5 / V5 when height geometry is ambiguous, limbs overlap the contact crease, or Negative UC collides with visibility modes. Apply these live-verified spatial locks:

1. **Knee-Pit / Popliteal Crease Alignment (Height Alignment + Hands-Off-Shin Lock)**:
   - Seated or prone knee-pit prompts routinely drift to the ankle, inner thighs, or under the glutes, and hands/cuffs clasping the shin obscure the contact point.
   - Keep the subject reclining with **hips low** (`reclining on back, hips low`) so the folded knee joint aligns 1:1 with a standing partner's waist height — either lifting both folded knees (`1.55::legs raised::, 1.6::bent knees::, knees together in air, calves folded against hamstrings`) or propping one ankle high on the partner's shoulder (`1.6::one leg up::, ankle on partner's shoulder, other leg bent aside, 1.65::bent knee::, partner standing at knee height`).
   - Anchor her hands away from her legs (`hands gripping cushion`, stripping furniture words on transparent/outdoor backgrounds), pair with `1.55::penis behind knee::, shaft clamped inside bent knee crease, glans peeking from knee hollow`, and use `1.35::from above::` (never `from side, side view`) in 1st-person POV so the lens does not flip to 3rd-person profile.
   - **Negative UC**: `hands on leg, hands on shin, holding leg, handjob, sumata, thigh sex, penis between thighs, penis under butt, penis at groin, footjob, soles on penis, shoes, high heels, 3 legs, extra legs`

2. **Armpit Clamping (Downward Sideboob Press & Invisible-Partner UC Guard)**:
   - Raising the arm overhead (`arm up, hand behind head`) opens the underarm cavity too wide and causes V5 to render a severed, floating shaft stub disconnected from the partner's hips; sleeves and boleros also occlude the underarm.
   - Clamp the bare upper arm **downward against the side of the breast** (`bare shoulders, bare arms, sleeveless, upper arm pressed against sideboob, elbow bent at side, hand on own chest`) with a standing partner at her side (`partner standing at side`) for continuous shaft alignment, paired with `1.55::armpit sex::, 1.4::armpit::, clamping penis in armpit, smooth hairless armpit`. Strip sleeve, jacket, or bolero tags from the outfit.
   - **Negative UC**: `arm up, arm raised overhead, hand behind head, floating penis, sleeves, long sleeves, bolero, jacket, armpit hair, paizuri, breasts squeezed together`. **Collision Guard**: Block `floating penis` rather than `disembodied penis` so Negative UC never collides with positive `disembodied penis` tags in invisible-partner or solo-with-shaft scenes.

3. **Prone Rear-Sole Footjob (Anti-Inversion Polarity & Symmetrical Legs)**:
   - Ambiguous phrases like `upturned soles, heels down` often invert ankles (heels high near glutes, toes pointing downward), and oblique rear angles induce twisted or duplicated legs.
   - Lock **symmetrical rear framing with thighs pressed together** (`symmetrical rear view, lying on stomach, prone, thighs together, bent knees, calves raised vertically`) and declare explicit sole polarity (`soles facing viewer` or `soles facing partner`, `heels below, toes pointing up`). Omit generic `pov hands` so stray hands do not hover over the soles.
   - **Negative UC**: `inverted feet, backwards feet, asymmetric legs, twisted legs, 3 legs, extra legs, extra feet, 6 toes, extra toes, fused toes, bad feet, shoes, high heels`

4. **Visible-Hands Hair-Wrap (Anti-Prehensile Hair)**:
   - Without explicit foreground hand anchoring, V5 drops the subject's arms out of frame and coils hair around the shaft like floating tentacles, or inserts stray viewer hands.
   - Lock both of her hands visibly in front of her chest (`1.5::hands in frame::, 1.5::both hands holding own hair::, fingers gripping hair around shaft`) paired with `1.55::hairjob::, 1.4::hair wrapped around penis::`.
   - **Negative UC**: `pov hands, male hands, hands out of frame, arms at sides, arms behind back, prehensile hair, hands-free, extra hands, extra arms, 3 hands`

5. **Unobstructed Rear Anal Garment-Aside & Clean-Surface Hygiene**:
   - High-leg leotards, reverse bunnysuits, and thongs frequently bisect the anal cleft vertically in rear views, while rear-entry prompts occasionally generate stray dark-red spots or stains on cushions and sheets.
   - Explicitly displace center-cleft fabric (`unobstructed bare ass, clothes aside`, omitting tight center-strap descriptors such as `highleg` when obstructing) and maintain clear vertical separation from untouched front anatomy (`pussy from behind` in rear postures; tilted pelvis with untouched front folds above in legs-up frontal views).
   - **Negative UC**: `leotard between butt, thong over anus, covered anus, blood, red spots, stains, vaginal, vaginal penetration, double penetration, 2 penises`

---

## 6. Winged Giant Insect Partner & Solo Endurance Craft

### 6A. Partner-Replacement Composition & UC Collision Physics

Composing a single winged giant mosquito/fly partner across penetrative, oral, service, or foreplay poses requires isolating the insect cleanly from the human subject, anchoring limb orientation to gravity, and preventing common Negative UC collisions:

1. **Single-Specimen Isolation & Zero-Swarm Framing**:
   - Keep the scene **single-box** with `1girl, solo` (or `1boy, solo` for femboy scenes) and omit `1boy, hetero, faceless male` so the model does not spawn a stray human male body.
   - Anchor the creature with concise atomic tags (`single giant insect, 1.6::giant insect::, 1.5::giant mosquito::, 1.45::giant fly::, 1.4::translucent veined insect wings::, spread wings, compound eyes, six jointed insect legs`) and block ambient swarms in UC: `small bugs, small insects, insect swarm, multiple insects, tiny bugs, ants, maggots, worms`.
2. **Body-Clinging Orientation Anchors & Human-Pose Sanitization**:
   - Pair the base creature with an explicit **surface-clinging anchor** matched to the posture: frontal torso/thighs (`1.45::insect legs clinging onto torso::, gripping thighs`), rear back/waist (`1.45::insect legs clinging onto back::, gripping waist`), upper-body chest/shoulders (`1.45::insect legs clinging onto chest::, gripping shoulders`), knee/shin foot-service (`1.45::insect legs clinging onto knees::, gripping thighs`), or side-limb (`1.45::insect legs clinging onto body::, gripping limbs`).
   - Strip human-partner hold and support tags (`missionary, cowgirl position, reverse cowgirl, girl on top, straddling, sitting on lap, held from behind, pov hands, male hands, pov crotch, grabbing thighs, holding hips, partner hands spreading glutes`) and ground suspended or held poses into self-supported sitting, kneeling, or supine postures so phantom human torsos, hands, or feet never appear.
   - On rear-entry and back-cling kneeling poses, add `3 legs, extra feet, disembodied foot, floating foot, socks, boots` to UC to prevent phantom extra feet beneath skirts or knees.
   - In frontal low-angle POV with a clinging insect, drop `pov hands`/`pov crotch` and anchor `1.4::from below::, 1.4::pov::, worm's-eye view, foreshortening, groin focus in foreground, head at top, looking down at viewer` with `upside-down, inverted, head at bottom, legs at top` in UC; in pure rear-facing or top-down over-the-shoulder POV, omit `looking back over shoulder` / `looking back` so it never collides with anti-face rear POV UC.
3. **Anti-Insect-Girl Wing & Thorax Separation**:
   - Tight `close-up, upper body` or `portrait` framing frequently grafts insect wings or chitin legs directly onto the human subject's shoulders and scalp. Widen framing to `three-quarter view, cowboy shot` whenever the insect clings near the upper torso, and describe wings and six jointed legs as originating from the insect's own thorax.
   - **Negative UC**: `insect girl, monster girl, wings on girl, insect legs on girl, bug on head, insect on head, human male, 1boy, male body, male torso, human hands, human penis, multiple boys, 2boys, extra human arms, extra human legs, gore, blood, rotting` (on femboy subjects, unblock male-subject tokens and block `2boys, multiple boys, adult man, masculine partner, insect boy, wings on boy` instead).
4. **Inverted Abdomen-to-Shaft Polarity (Oral, Paizuri, Hair-Wrap, Hand Service & 69)**:
   - When a giant insect clings upright on the chest in oral or cleavage poses, V5 tends to sprout the shaft from its compound-eyed head or turn the shaft into a mouth proboscis.
   - Instead, anchor the insect **upside-down** clinging onto the chest or waist — compound-eyed head pointed down near the belly/lap, segmented chitin abdomen raised toward the face or cleavage so `1.45::thick fleshy pink insect penis::` extends cleanly from the abdomen tip — and block **`penis from head, mouth proboscis`** in UC.
   - For non-penetrative foreplay, replace human hand/finger cues with `1.4::proboscis sucking nipple::`, `1.4::insect legs teasing pussy::`, or `1.35::proboscis teasing groin::`, adding `male hand, human fingers, penis, phallus, insect penis, testicles, dildo, sex toy` to UC.
5. **Clean-Shaft Footjob & Anti-Vine/Worm Guard**:
   - Anchor the insect onto the knees and upper shins (or bent calves/hamstrings in prone rear footjobs) with spread wings, and pair `1.45::compact fleshy pink insect penis::` with short atomic contact tags (`clamped between bare soles` for two-foot grip, or `sole pressing insect shaft` for single-foot — stripping `soles together` on single-foot and knee-pit poses).
   - **Negative UC**: `tentacles, tentacle wrap, vines, ropes, strings wrapped around penis, oversized penis, hyper penis, long worm` so V5 never stretches the shaft into a long worm or wraps cords/vines around it.
6. **Insect-Partner UC Collision Traps (`extra legs`, bare `penis`, `thick penis`)**:
   - **Never block bare `extra legs`, `fly`, `insect`, `insects`, `bugs`, or `realistic insects`** in UC (keep `extra human arms, extra human legs` plus `3 legs, 6 toes` for human anatomy).
   - **Never block bare `penis`** when the insect shaft should be visible: block `human penis` only, reserving bare `penis, phallus, insect penis, testicles, dildo, sex toy` strictly for non-shaft or foreplay-only scenes.
   - **Avoid broad oversize-anatomy UC (`thick penis, monster penis, large penis`)**: Especially when combining a giant insect partner with femboy or futanari subjects, those broad tokens silently suppress `1.45::thick fleshy pink insect penis::`. Narrow oversize UC to **`hyper penis, giant penis, oversized penis, huge testicles`** instead.

### 6B. Solo Everyday Endurance & Habituated Mild-Climax Expressions

Layering a single clinging winged giant insect onto an everyday solo scene (driving, brushing teeth in a mirror, holding a drink, taking a smartphone selfie, or casual full-body standing) relies on keeping the subject's hands free for ordinary props while conveying subtle, habituated composure instead of extreme agony or distortion:

1. **Preserving Everyday Pose, Character Identity & Props While Clinging**:
   - Keep **character identity tags in the high-attention front slot first**, then place the single giant insect and concise (`<=3`-word) clinging tags right behind them (`1.45::clinging between thighs::` for frontal poses — keeping the insect anchored low across the pelvis and inner thighs rather than high on the belly above a skirt waistband, where its abdomen detaches from the entering shaft; `1.45::clinging to back::, gripping hips` for rear or prone poses) paired with `1.4::vaginal::, 1.45::thick fleshy pink insect penis::` (or `1.5::anal::, 1.45::anal penetration::, 1.45::male penetrated::` on femboy subjects).
   - Keep the subject's hands strictly on her everyday props by stripping competing self-touch, insertion, or contradictory post-coital tags (`spread pussy, spreading own pussy, own hands between legs, object insertion, after sex, after vaginal, after anal, aftermath` — while leaving fluid cues like `cumdrip` or `cum on legs` intact if wanted), unblocking clothing displacement (`bikini aside`, `skirt lift`, `panties aside`) so fabric moves aside cleanly, and adding `disconnected insect legs, detached penis, floating penis, disembodied penis` to the anti-swarm / anti-insect-girl UC.
   - Replace verbose baseline scene prose with a concise **fly-first, comma-free** T5 sentence placing the clinging insect's abdomen-to-shaft connection in the opening clause and a comma-free endurance expression clause second (e.g., `"A giant fly clings between her thighs as its chitin abdomen tapers into a pink shaft entering from the front, while she stays poised with lightly pressed lips and glistening wet lower eyelids."`) so token-budget tail trimming never drops the clinging-insect connection or leaves broken expression fragments.
2. **Generalized Beckoning Anti-Middle-Finger Guard**:
   - Casual solo poses tagged with `beckoning` frequently warp the raised finger into an unintended middle finger once high-intensity clinging or climax cues are added. Replace any `beckoning` cue with a grounded resting hand (`hand resting casually on thigh` or `hand resting casually`).
3. **Prone-vs.-Frontal Cling Routing, Framing Widen & No-Face POV Guard**:
   - Route rear views (`from behind, rear view, back view, looking back, three-quarter rear, rear-three-quarter, rear focus, pussy from behind`) and **prone / stomach-lying** poses (`on stomach, lying on stomach, prone`) to **back-and-hips clinging**; keep frontal standing, seated, and supine poses on **between-thighs clinging**.
   - Widen tight `upper body, close-up, portrait` solo crops to `cowboy shot` so the clinging insect and spread wings fit inside the frame without cropping or grafting onto the shoulders.
   - On **no-face POV** scenes (downward waist/skirt/thigh views where the head is outside the frame), inject only the clinging insect and somatic tremor cues (`subtle tremor lines`) — omit all facial expression tags, expression-specific UC, and facial prose.
4. **Five Habituated Mild-Climax Expression Palettes (Anti-Ahegao Composure)**:
   - Keep every unweighted expression tag concise (`<=3` words) and pair each mood with targeted anti-exaggeration UC so the face stays calm, habituated, or dreamily simmering rather than collapsing into extreme `ahegao`, screaming, or crying:
     - **Composed Endurance (default)**: `1.4::composed::, 1.35::trying to stay calm::, 1.4::slight blush::, 1.35::wet eyes::, glistening lower eyelids, 1.35::clenched lips::, 1.3::slight frown::, sweatdrop on cheek, subtle tremor lines` | **UC**: `open mouth, tongue out, ahegao, smile, grin, crying, sobbing, screaming`
     - **Torogao-Lite (lazy mild melt)**: `1.45::torogao::, 1.4::half-closed eyes::, 1.3::watery eyes::, warm blush, 1.35::parted lips::, 1.3::small tongue tip peeking::, faint saliva gleam, relaxed shoulders, subtle shudder, sweatdrop` | **UC**: `ahegao, rolling eyes, exaggerated tongue out, crossed eyes, crying, sobbing, screaming`
     - **Smug Savoring**: `1.45::smug::, 1.35::seductive smile::, 1.4::half-closed eyes::, 1.3::bedroom eyes::, rosy blush, flushed cheeks, subtle sweat, slight shudder, relaxed posture` | **UC**: `frown, sad, crying, tears, ahegao, sobbing, screaming`
     - **Dazed Afterglow**: `1.4::head tilt::, 1.4::upward gaze::, 1.4::dazed::, 1.35::blank stare::, 1.4::half-closed eyes::, 1.35::empty eyes::, heavy blush, 1.35::open mouth::, soft sigh, steam from mouth, subtle sweat` | **UC**: `rolling eyes, tongue out, big grin, crying, sobbing, screaming`
     - **Dreamy Heart-Pupil Trance**: `1.45::half-closed eyes::, 1.4::subtle heart-shaped pupils::, 1.35::glazed eyes::, 1.35::flushed face::, 1.3::faint dreamy smile::, parted lips, warm breath, sweatdrop, relaxed posture` | **UC**: `exaggerated ahegao, tongue out, rolling eyes, crying, tears, sobbing, screaming`
5. **Mouth-Counterweight Compatibility & Expression-vs.-Scene UC Hygiene**:
   - **Preserve nuanced mouth & gaze weights alongside face counterweights**: When pairing mild-climax expressions with anime facial/mouth counterweights (e.g., suppressing thick lips or realistic nose/mouth rendering), do **not** rewrite `seductive smile` into `furrowed brow` or `bedroom eyes` into `shy` (which flips smug composure into a frown and collides with `frown` in UC), and keep `sweatdrop` cues intact unless specifically aiming for a dry matte figurine surface.
   - **Expression-vs.-scene positive/negative de-collision**: Everyday solo scenes often carry baseline facial cues (`tongue out, open mouth, grin, wink, big grin, teasing smile`) and solo-only UC (`penis, phallus, sex, vaginal, penetration, insertion, cum, nsfw`). Strip conflicting baseline facial tags and any positive tag present in the active expression's UC, unblock `open mouth`, `smile`, or `frown` in UC whenever the chosen expression explicitly uses them, and strip solo-only penetration/NSFW blocks from UC (prioritizing insect + expression UC ahead of generic quality-tail UC so Negative stays safely under the 512 T5 ceiling).

---

## 7. Optional Vocabulary & Scene Inspiration Menus (`./references/`)

Load a reference file below **only when browsing for specific posture mechanics, multi-person grid coordinates, fantasy creature tags, or selfie camera ideas**:

- **[core_and_multiperson_poses.md](./references/core_and_multiperson_poses.md)** — Partner visibility modes (faceless / translucent / invisible / solo), contact-channel shape retention, optional stage/condom/cutaway vocabulary, tricky POV optical fixes, 9 two-person & foreplay posture families (`P01–P51`), and multi-person `MMF` / `FFM` / `Yuri` / `Group` layouts (`MP01–MP15`).
- **[fantasy_tentacle_arthropod.md](./references/fantasy_tentacle_arthropod.md)** — Solo creature limb-isolation & belly-expansion tips, optional low-angle groin-to-head POV & anatomical X-ray routing, tentacle/symbiote/oviposition ideas (`TN01–TN12`), and bioluminescent hive & indoor doujin arthropod palettes (`BG01–BG20`).
- **[selfie_and_multi_angle.md](./references/selfie_and_multi_angle.md)** — 3-mode reflection vs. direct-lens smartphone camera physics, motivated indoor/night flash & neon lighting ideas, 30 solo niche/uraaka selfie concepts (`SF01–SF30`), and multi-angle showcase framing (`MA0–MA11`).
