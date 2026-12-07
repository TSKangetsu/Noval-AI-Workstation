---
name: nai-pose-taxonomy
description: >-
  Optional spatial composition, camera physics, multi-character partitioning,
  and posture vocabulary palette for NovelAI V4.5 / V5. Covers V5 native RGBA
  transparent cutouts, [Character N (A1..E5)] & source#/target#/mutual# role
  isolation, optical 1st-person POV consistency, specialized contact-channel
  geometry (knee-pit, armpit, prone rear-sole, visible-hands hair-wrap,
  unobstructed rear anal), creature/selfie UC collision traps, and progressive
  reference menus for two-person, multi-person, fantasy, and solo
  smartphone-selfie compositions.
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
   - **Multi-Legged Arthropods**: Never put bare `extra legs` in Negative UC when depicting spiders, insects, or centipedes (it erases creature legs); use **`extra human arms, extra human legs`** instead.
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

## 6. Optional Vocabulary & Scene Inspiration Menus (`./references/`)

Load a reference file below **only when browsing for specific posture mechanics, multi-person grid coordinates, fantasy creature tags, or selfie camera ideas**:

- **[core_and_multiperson_poses.md](./references/core_and_multiperson_poses.md)** — Partner visibility modes (faceless / translucent / invisible / solo), contact-channel shape retention, optional stage/condom/cutaway vocabulary, tricky POV optical fixes, 9 two-person & foreplay posture families (`P01–P51`), and multi-person `MMF` / `FFM` / `Yuri` / `Group` layouts (`MP01–MP15`).
- **[fantasy_tentacle_arthropod.md](./references/fantasy_tentacle_arthropod.md)** — Solo creature limb-isolation & belly-expansion tips, optional low-angle groin-to-head POV & anatomical X-ray routing, tentacle/symbiote/oviposition ideas (`TN01–TN12`), and bioluminescent hive & indoor doujin arthropod palettes (`BG01–BG20`).
- **[selfie_and_multi_angle.md](./references/selfie_and_multi_angle.md)** — 3-mode reflection vs. direct-lens smartphone camera physics, motivated indoor/night flash & neon lighting ideas, 30 solo niche/uraaka selfie concepts (`SF01–SF30`), and multi-angle showcase framing (`MA0–MA11`).
