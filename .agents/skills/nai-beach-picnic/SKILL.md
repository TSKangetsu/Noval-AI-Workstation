---
name: nai-beach-picnic
description: >-
  NovelAI V4.5 / V5 craft guide for seaside beach picnic, emerald ocean
  shallows, solo beach volleyball post-coital aftermath, and solo beach 3-stage
  CG variations (海滩野餐 / 海滨遮阳伞·翡翠浅滩·沙滩排球事后溢出·海滩单人三态差分). Covers 5
  scene-bound coastal lighting archetypes (including moonlit bonfire
  no-backlight rules), canonical beach-skin accessory & oiled-skin unblocking,
  placed-sandals & crowd-silhouette UC collision guards, sunscreen/split-waterline/watermelon
  prop physics, athletic 2-hand taut-bikini volleyball aftermath overflow
  (including pure-rear net jump blocks), and Multi-Box gender routing.
---

# NovelAI V4.5 / V5 Seaside Beach Picnic & Beach Volleyball Aftermath Craft Guide

Use this skill when composing seaside beach picnic encounters, crystal-clear ocean shallows interactions, athletic solo beach volleyball post-coital aftermath scenes, and same-seed 3-stage solo beach invitations on NovelAI V4.5 / V5 without tiled-pool drift, school-uniform leaks, footwear/prop UC collisions, or broken athletic limb conservation.

---

## 1. Five Scene-Bound Coastal & Beach Lighting Archetypes

- **Non-Daylight & No-Backlight Discipline**:
  - Pair rim `1.25::backlighting::` with open-sky noon, parasol-edge shade, crystal shallows, and golden sunset modes (`1`–`4`), while stripping global `sunlight, daylight, clear blue sky` tags on sunset and nocturnal modes (`4`, `5`).
  - **Moonlit Bonfire No-Backlight Rule**: On nocturnal driftwood bonfire coves (`5`), strip `backlighting, rim lighting, warm indoor lighting, overexposure, pastel colors, light colors` so warm firelight stays localized on skin against deep moonlit sea shadows.

1. **Dazzling Tropical Noon (Backlit)**:
   - `bright summer sunlight, turquoise ocean surf, white sand glare`
   - **UC Guard**: `night, pitch dark, indoors, swimming pool, pool tiles`
2. **Parasol Dappled Shade (Backlit)**:
   - `cool beach umbrella shade, sunlit white sand background, ocean bokeh`
   - **UC Guard**: `night, pitch dark, indoors, ceiling light, swimming pool`
3. **Crystal Shallows Caustics (Backlit)**:
   - `crystal-clear emerald sea shallows, white wave foam, 1.45::water caustics::`
   - **UC Guard**: `night, murky water, indoors, swimming pool, pool tiles`
4. **Golden Sunset Shoreline (Backlit, Non-Daylight)**:
   - `warm golden-orange ocean sunset, hair rim light, wet sand reflections`
   - **UC Guard**: `harsh noon sun, clear blue sky, pitch dark, indoors, swimming pool`
5. **Moonlit Bonfire Cove (No Backlight, Non-Daylight)**:
   - `dark blue moonlit sea cove, warm orange campfire glow, flickering embers`
   - **UC Guard**: `daylight, bright sun, clear blue sky, backlighting, indoors, fireplace`

---

## 2. Canonical Beach-Skin Unblocking, Wardrobe & Environmental Collision Guards

- **Canonical Beach-Skin Accessory & Oiled-Skin Unblocking**:
  - When featuring a character with a canonical beach-picnic skin (e.g., `1.45::javelin (beach picnic!) (azur lane)::, high ponytail, mini crown, hair ribbon, wrist scrunchie` paired with `blue frilled bikini, blue hip ribbon`), unblock **`swimsuit, bikini, crown, tiara, hair crown, wristband, bracelet`** from character and style negatives while keeping canonical uniform items (**`serafuku, neckerchief, plaid, pleated skirt, gloves, white gloves`**) blocked so school uniforms never bleed into beachwear.
  - Whenever glossy sunscreen highlights (`oiled skin`, `oiled buttocks`) are active, unblock **`oiled`** from global style negatives to prevent matte/oiled token cancellation.
- **Anti-Indoor / Anti-Pool Drift Lock**:
  - Keep coastal compositions anchored to natural sand and ocean waves rather than bedrooms or tiled swimming pools:
    ```text
    bed, mattress, pillow, bedroom, couch, sofa, indoor bathroom, bathtub, swimming pool, pool tiles, lane lines
    ```
- **Background Beach Silhouettes vs. Voyeur UC Guard**:
  - Block **`crowd watching, onlookers looking, voyeur, group sex, gangbang, 3boys`** in Negative UC.
  - Write **`distant blurred silhouettes`** (never `crowd watching`) in Positive when framing coastal sea-cave stealth so shoreline ambiance renders cleanly with zero positive/negative token collision.
- **Barefoot vs. Placed-Sandals Prop Guard (CRITICAL)**:
  - Pair barefoot beach poses (`1.5::bare feet::`) with:
    ```text
    bad feet, mutated feet, extra toes, 6 toes, missing toes, fused toes, deformed feet, shoes, sneakers, boots, high heels, wearing sandals
    ```
  - When beach sandals are intentionally placed off the edge of a picnic mat (`white sandals off mat`), **never** put bare `sandals` in Negative UC — block **`wearing sandals`** instead so the resting sandals render cleanly beside bare feet.
- **Sideboob vs. Covered-Chest vs. Motivated Exposure**:
  - Default intact-bikini scenes block `nipples, areolae, bare breasts`.
  - On prone untied-halter sunscreen scenes (`1.55::untied bikini::, bare back, 1.4::sideboob::`), block **`nipples, areolae`** *without* blocking `bare breasts` so T5 sub-token overlap does not flatten natural sideboob curvature.

---

## 3. Seaside Picnic, Shallows & Changing-Tent Prop Physics

- **Sunscreen Bottle Grounding, Anti-Soap-Foam & 4-Hand Conservation**:
  - Ground the container physically (`uncapped white 1.65::sunscreen bottle:: on mat` or `beside lounger`) alongside `glossy white 1.6::lotion::, 1.6::oiled skin::` and block **`soap bubbles, soap foam, massage table`** so white sunscreen never turns into bath lather.
  - On reclining POV lounger breast-massage scenes, account for all 4 hands (`hands gripping armrests` for the reclining character + `1.55::pov hands::, massaging lotion on breasts` for the viewer; swap to `massaging lotion on flat chest` in crossdressing femboy mode) and block `extra hands, 5 hands`.
- **Split-Waterline Translucent Swim-Ring Refraction**:
  - Combine `1.65::partially underwater::, half-submerged view, horizontal 1.55::waterline::` with `leaning over translucent blue 1.65::innertube::` above water and `submerged lower body` below, while blocking **`2koma, split-screen, comic panels, comic border, white border, murky water`** so V5 renders a single continuous optical waterline rather than split comic panels.
- **Outdoor Boardwalk Shower vs. Indoor Bathroom Guard**:
  - Pair `wooden beach boardwalk shower post, chrome 1.6::showerhead:: overhead, sunset water spray, ocean horizon` with **`ceramic tiles, bathroom wall, shower curtain, glass stall, mirror`** in Negative UC to keep the open sunset horizon unobstructed by indoor shower stalls.
- **Changing-Tent Chilled Watermelon Anti-Blood & Shaft Separation**:
  - In close kneeling oral POV inside a striped beach changing tent (`narrow zipper slit, sunlit beach outside`), explicitly isolate the fruit prop from the shaft (`left hand holding 1.65::watermelon:: slice on stick, held away from shaft, right hand on viewer thigh`) and block **`blood, wound, injury, gore, hands on shaft, grabbing penis`** so red watermelon pulp never triggers blood artifacts or tangles with the shaft.
- **Crisp Tag Phrasing (`<= 7` Words per Comma Segment)**:
  - Keep unweighted comma-separated Danbooru phrases concise (`<= 7` words) and lowercase-leading (e.g., `m-pose knees`, `m-spread oiled thighs`) so T5 cleanly separates tag tokens from trailing natural-language prose.

---

## 4. Solo Beach Volleyball Post-Coital Aftermath Physics (Intact Taut Bikini)

- **Intact Taut Bikini Bottom & Athletic Two-Hand Conservation**:
  - Across active solo beach volleyball compositions (mid-air overhead set, baseline overhead toss-and-serve, deep wide-squat forearm bump, airborne prone sand diving save, pure-rear net jump block, bent-over two-hand ball pickup, under-arm ball peace-sign cheer, hands-on-knees breather, sideline bench sport-bottle cool-down), keep the swimwear **fully worn and taut** (`intact blue frilled bikini top, taut wet blue bikini bottom, blue hip ribbon`) and lock:
    ```text
    bikini aside, bottomless, untied bikini, covering crotch, two volleyballs, multiple volleyballs, basketball, soccer ball
    ```
    *(Use `multiple volleyballs` rather than bare `extra balls` in Negative UC so `balls` never collides with anatomy tokens.)*
  - Because both hands are committed to the athletic volleyball motion or sideline recovery, **never attach manual spreading variations to active volleyball poses** — strict 2-hand conservation keeps dynamic sports posture and single-ball tracking sharp.
- **Gravity-Aligned Aftermath Overflow Past Taut Swimwear**:
  - Pair `1.6::after sex::, 1.7::cumdrip::, 1.65::cum on legs::` with `thick white semen leaking from bikini, vertical white streams down inner thighs` (or `vertical cum strings dripping onto sand` on deep squats and bent breathers; `white puddle on bench` when seated wide-legged on a sideline bench) and block **`sideways cum string, diagonal string`** so fluid obeys vertical gravity.
  - When replacing the default bikini with custom attire or nude state, strip `from bikini` from fluid leakage tags alongside swapping the prose outfit phrase so phantom bikini gussets do not reappear.
- **Cross-Gender Intact-Bikini Bulge Routing (Femboy & Futanari)**:
  - On frontal and three-quarter worn-bikini volleyball scenes, represent crossdressing femboy and futanari lower anatomy via **`1.3::bulge::`** / **`1.35::bulge::`** inside the taut wet bikini bottom (omitting bare `small penis` / `small testicles` tags on intact-bottom poses, and omitting `bulge` on rear-facing angles) so the wet bikini fabric stays intact across both ball-free and with-balls modes.
- **Pure-Rear Net Jump Block Anti-180°-Twist Lock (CRITICAL)**:
  - On pure-rear upward net-block shots (`1.7::from below::, 1.65::from behind::, pure rear upward shot, full body, facing away, mid-air jump at net`, `back of head, intact blue frilled bikini back clasp, bare back`), **strip front-facing eye/face style tags, positive face counterweights (`-0.95::nose bridge, ...::`), expression overrides, and front-torso body descriptors (`round face, short face, collarbone, delicate collarbone`)**, and block:
    ```text
    looking back, looking at viewer, face, eyes, eyelashes, mouth, front view, profile, torso twisted 180, navel
    ```
    This prevents V5 from twisting the head or ribcage 180 degrees toward the camera mid-jump.

---

## 5. Solo Beach 3-Stage CG Variations & Multi-Box Gender Routing

### A. Same-Seed 3-Stage Solo Beach Invitations (`Default Invite → Pure Spread → Spread + Overflow`)
1. **Base-Hand Clause Stripping & Prop Conservation**:
   - Anchor Stage 1 with one beach prop in hand (woven picnic basket handle, pink seashell near chest, upright pearl-striped parasol shaft) or held in mouth (`short icy blue 1.65::popsicle::, held 1.6::in mouth::` for two-hand symmetrical M-leg spreading; add `drinking straw, long straw, tube, pole` to UC).
   - On Stage 2 and Stage 3, **strip the Stage 1 bikini-tugging prose clause** before appending the spreading prose suffix so T5 never counts three hand actions, and append:
     ```text
     covering crotch, covering pussy, hand over crotch, holding own penis, grabbing penis, extra arms, 3 arms, 3 hands, extra hands
     ```
2. **Stage-Gated Pure-Spread Anti-Cum Lock**:
   - Inject **`cum, semen, cum in pussy, cum in ass, cum overflow, cumdrip, after sex`** into Negative UC on Stage 1 (default invite) and Stage 2 (pure spread) so arbitrary seeds stay crystal-clear, then remove it on Stage 3 (spread + overflow: pooling onto picnic mats or sun loungers, trailing milky strands into foaming surf, or streaming down inner thighs on sunset boardwalks).
3. **Cross-Gender-Safe Solo Partner Ban**:
   - Use **`2boys, multiple boys, man, hetero, penetration, insertion, 2girls, multiple girls`** in shared solo beach UC — never hardcode `1boy, male, penis, erection, testicles` into cross-gender shared UC.

### B. Multi-Box `[B3]/[D3]` 4-Mode Duo Gender Isolation
- **Hetero (`1girl, 1boy`)**: Single-box POV (`1.5::pov crotch::` + `male head, male back, male face, 3rd person, floating penis` in UC) or 3rd-person (`shirtless 1.5::faceless male::`).
- **Crossdressing Femboy (`2boys, yaoi`)**: Partition `[Base Prompt]` + `[Character 1 (B3)]` (`target#anal`, or `source#fellatio` on oral tent scenes) + `[Character 2 (D3)]` (`source#anal` or `target#fellatio`, suppressing femboy hair/bikini tags locally). Omit female-specific skin tags like `javelin (beach picnic!) (azur lane)` in femboy mode to prevent female-chest regrowth while keeping `high ponytail, mini crown, hair ribbon, wrist scrunchie`.
- **Futanari (`futa_no_balls` / `futa_with_balls`)**: Partition `[Character 1 (B3)]` (`target#vaginal` or `source#fellatio` + futanari anatomy) + `[Character 2 (D3)]` (`source#vaginal` or `target#fellatio` + `-2.5::futanari, breasts::`).
