---
name: nai-hospital-stealth
description: >-
  NovelAI V4.5 / V5 craft guide for hospital stealth, clinical instrument exams,
  B-ultrasound clinic scenes, and night-shift compositions (医院暗影 /
  护士·女医·病号服特诊·B超暗室荧屏·放射科灯箱·救护车·单人三态). Covers 9 scene-bound hospital
  lighting archetypes (non-daylight, dark-pocket/spotlight/monitor no-backlight,
  and radiology lightbox & ultrasound monitor x-ray/skeleton UC unmask rules),
  always-on anti-mask vs. optional toggleable anti-gore UC separation,
  nurse/female-doctor/patient-gown wardrobes & open-vs.-covered chest hygiene,
  clinical instruments (flush speculum, console-mounted ultrasound internal
  monitor scan, clear breast gel, sheathed transvaginal probe, ECG + soft wrist
  restraints, blunt needleless lube syringe), unbuttoned paizuri/stockinged
  footjob/mutual-69 craft, Multi-Box [B3]/[D3] 4-mode gender isolation,
  same-seed 3-stage solo clinical variations, aftermath drips, and solo insect
  endurance compatibility.
---

# NovelAI V4.5 / V5 Hospital Stealth & Clinical Craft Guide

Use this skill when composing hospital stealth encounters, patient-gown clinical instrument exams, unbuttoned duty-room service, high-drama medical venues (radiology darkrooms, empty operating prep rooms, midnight ambulances, accessible restrooms, fire-exit stairwells), and solo clinical self-inspection scenes on NovelAI V4.5 / V5 without surgical-mask face occlusion, unwanted horror/gore bleed, bedroom drift, extra-hand prop tangles, or lighting/X-ray UC collisions.

---

## 1. Nine Scene-Bound Hospital Lighting Archetypes

- **Indoor, Non-Daylight & No-Backlight Rules**:
  - Keep all hospital scenes strictly **indoor** (never strip `indoors`).
  - On all seven dim/nocturnal/specialty archetypes (**Night-Shift Desk Amber**, **Corridor Frost Cool**, **Pharmacy Shelf Shadow**, **Radiology Lightbox Blue**, **Operating/Exam Lamp Sterile**, **Ambulance Strobe Night**, **Ultrasound Dark Glow**), strip external daylight cues (`sunlight, daylight, clear blue sky, light rays`) from Positive style headers.
  - Omit `backlighting` on the five enclosed dark-pocket, spotlight, or monitor-lit modes (**Night-Shift Desk Amber**, **Pharmacy Shelf Shadow**, **Operating/Exam Lamp Sterile**, **Ambulance Strobe Night**, **Ultrasound Dark Glow**) so lamp pools, strobe glare, monitor glow, and tight shelf shadows stay deep and never collide with `backlighting` in Negative UC.
  - On **Pharmacy Shelf Shadow**, use `deep shadow depth` rather than `high contrast` so it never collides with soft/pastel style Negative UCs that block `high contrast`.
  - **Radiology Lightbox & Ultrasound Monitor X-Ray UC Unmask (CRITICAL)**:
    - On **Radiology Lightbox Blue**, never put bare `x-ray` in Negative UC (it negates `1.6::x-ray lightbox::` itself) — use **`internal x-ray, womb x-ray, cross-section, cutaway, uterus`** when internal anatomical cutaways are off, and omit **`skeleton, bones, ribcage`** from cutaway UC so luminous skeletal chest films stay crisp on the wall.
    - On **Ultrasound Dark Glow** scenes displaying a live monochrome internal scan inside a bedside/console monitor, omit **`x-ray, cross-section, cutaway, uterus`** from default anti-cutaway UC (and do not stack an external belly cutaway overlay on top), while keeping `floating x-ray on belly, body cutaway, translucent belly` blocked in Negative UC so the scan stays strictly inside the monitor bezel.

1. **Ward Curtain Daylight (Backlit)**:
   - `soft hospital ward daylight, diffused window blinds, pale blue privacy curtain glow, clean sterile white`
   - **UC Guard**: `night, pitch dark, neon lights, home bedroom`
2. **Night-Shift Desk Amber (Non-Daylight · No Backlight)**:
   - `dark night-shift hospital room, warm amber desk lamp pool, dim monitor glow, deep room shadows`
   - **UC Guard**: `daylight, bright sun, clear blue sky, backlighting`
3. **Corridor Frost Cool (Non-Daylight · Backlit)**:
   - `dim clinic interior, cool white corridor fluorescent spill, ajar frosted glass door, sharp rim light`
   - **UC Guard**: `warm sunset, outdoor, beach, home bedroom`
4. **Pharmacy Shelf Shadow (Non-Daylight · No Backlight)**:
   - `dim shadowed hospital storage aisle, muted overhead utility fluorescent, tight shelf shadows, deep shadow depth`
   - **UC Guard**: `daylight, bright sun, window sunlight, backlighting, home bedroom`
5. **Morning-Rounds Sunlit (Backlit)**:
   - `bright sunlit morning hospital corridor, clean window glare, glossy linoleum reflections, crisp daylight`
   - **UC Guard**: `night, pitch dark, dark room, neon lights`
6. **Radiology Lightbox Blue (Non-Daylight · Backlit)**:
   - `dark radiology reading room, glowing cyan-white 1.6::x-ray lightbox:: wall, dramatic blue rim light, cool silhouette shadows`
   - **UC Guard**: `daylight, bright sun, clear blue sky, warm sunset, home bedroom` *(keep bare `x-ray` and `skeleton, bones, ribcage` unblocked)*
7. **Operating / Examination Lamp Sterile (Non-Daylight · No Backlight)**:
   - `dim sterile clinic room, focused circular overhead 1.6::medical examination lamp:: pool, glossy skin highlights, deep clinical shadows`
   - **UC Guard**: `daylight, bright sun, clear blue sky, backlighting, home bedroom`
8. **Ambulance Strobe Night (Non-Daylight · No Backlight)**:
   - `dark night ambulance interior, pulsing red-blue emergency beacon glare, frosted rear windows, warm cabin ceiling strip`
   - **UC Guard**: `daylight, bright sun, clear blue sky, backlighting, home bedroom`
9. **Ultrasound Dark Glow (Non-Daylight · No Backlight)**:
   - `dark ultrasound room, dim greyscale screen light, soft cool screen reflection, deep dim shadows`
   - **UC Guard**: `daylight, bright sun, clear blue sky, backlighting, home bedroom, cyan monochrome, blue skin, cyan skin`
   - **Anti-Cyan-Wash & Anti-Belly-Monitor Lighting Rule (CRITICAL)**: Never put `pale-cyan`, a duplicate `1.6::ultrasound monitor::`, or `on glossy gel` inside the shared lighting phrase. Heavy cyan tint floods skin and uniforms into neon monochrome cyan, repeating `ultrasound monitor` in both lighting and environment spawns duplicate screens, and placing `ultrasound monitor glow on glossy gel` right ahead of belly gel tags (especially if a trailing `deep shadows` tag deduplicates against a style header) fuses a glowing monitor box directly onto the subject's belly or crotch. Keep a dedup-safe trailing buffer (`deep dim shadows`), anchor the monitor only once in the environment, and block `cyan monochrome, blue skin, cyan skin` in UC.

---

## 2. Always-On Anti-Mask vs. Optional Anti-Gore UC Separation & Venue Hygiene

- **Always-On Anti-Mask Lock (CRITICAL)**:
  - Clinical keywords (`nurse`, `doctor`, `hospital ward`, `operating prep room`) aggressively spawn blue surgical masks over the lower face. Keep the mask lock always active so expressions remain unobstructed:
    ```text
    surgical mask, face mask, medical mask
    ```
- **Decoupled Optional Anti-Gore / Anti-Horror Block (CRITICAL)**:
  - Keep blood, wounds, sharp needles, scalpels, and horror-asylum decay strictly inside a **separate toggleable UC block** rather than hardcoding them into per-scene negative tags:
    ```text
    blood, gore, injury, wound, bruise, scar, bandage on face, needle, hypodermic needle, sharp needle, IV needle piercing skin, scalpel, horror, creepy, abandoned hospital, dirty tiles, rusty
    ```
  - Leave this block **ON by default** for clean clinical aesthetics; toggle it **OFF** cleanly whenever intentionally depicting darker needle or horror hospital concepts without hidden per-scene UC conflicts.
- **Anti-Bedroom, Venue-Specific & Anti-Voyeur Crowd Guards**:
  - Block residential and non-clinical drift:
    ```text
    home bedroom, wooden double bed, patterned duvet, living room, couch, kitchen, classroom, beach, park
    ```
    Add targeted venue guards where needed: `supermarket, grocery food, liquor bottles` (pharmacy aisles); `operating room surgery, bright surgical lamp` (quiet exam rooms); `surgery patient, multiple doctors` (empty operating prep rooms); `car steering wheel, dashboard, passenger sedan` (ambulance rear cabins); `bathtub, shower, smartphone, holding phone, camera` (accessible/staff restroom mirrors); `outdoor stairs, daylight` (fire-exit stairwells); `laundry washing machine` (linen closets); `school gym locker` (staff locker rooms); `classroom desk` / `office cubicle` (nurses' stations).
  - Block public voyeur drift with:
    ```text
    crowd watching, onlookers looking, voyeur, group sex, gangbang, 3boys, doctor watching, nurse watching, multiple people staring
    ```
    Use **`blurred nurse silhouette outside curtain`** or **`blurred passing silhouette outside`** in Positive for stealth tension without triggering crowd/voyeur collisions.

---

## 3. Clinical Wardrobes, Chest-Coverage Hygiene & Instrument Archetypes

- **Three Clinical Wardrobe Archetypes**:
  - **Nurse Uniform**: `1.55::nurse::, white 1.55::nurse cap::`, crisp white or pink-trimmed nurse dress (`skirt lift` / `back skirt lifted over hips` or front-zipped open), `white thighhighs` (with optional `garter straps` / `garter belt`), and white nursing shoes.
  - **Female Doctor Lab Coat**: `1.55::doctor::, open white 1.6::lab coat::`, fitted white blouse, dark pencil skirt (`pushed-up dark pencil skirt`), sheer black or white thighhighs, `1.55::stethoscope::`, optional thin eyeglasses or ID badge.
  - **Patient Hospital Gown**: `loose pale-blue 1.6::hospital gown::` (untied, slipped off one shoulder, or pushed above belly/waist), white hospital socks, `no panties`.
- **Role-Aware Uniform Ban, Open-vs.-Covered Chest & Footwear Hygiene**:
  - Block non-medical canonical outfits (`serafuku, neckerchief, plaid, pleated skirt, sailor collar, kimono, yukata, swimsuit, bikini`); on **patient-gown** scenes, extend the ban with **`jeans, jacket, nurse cap`** so patients do not sprout nurse caps or street clothes.
  - **Covered-Chest vs. Open-Chest UC Rule (CRITICAL)**: Add **`nipples, areolae, bare breasts`** to UC **only** on covered-top female/futanari scenes (`intact top` / `buttoned white nurse dress`); **omit** those tags on intentionally unzipped, unbuttoned, slipped-shoulder, or untied-gown scenes (`1.45::bare breasts::, 1.35::nipples::`) so bare chests and cleavage render cleanly.
  - Keep clinical stockings, socks, and nursing shoes intact — **never** apply barefoot UC bans (`thighhighs, stockings, socks`) on hospital scenes.
- **Clinical Instrument & B-Ultrasound Exam Archetypes**:
  1. **Flush Transparent Thumbscrew Speculum**: Anchor `2.0::speculum::, 1.6::object insertion::, smooth transparent plastic speculum, inserted flush inside pussy, hinged squeeze-lever handle, thumbscrew angled to side` (+ `1.65::cervix::` visible inside; rewrite `inserted flush inside pussy` → `inserted flush inside anus` on femboy subjects). Strip `gaping, speculum` from UC, omit `insertion` from solo partner-ban UC on solo exam-chair scenes, omit partner `penis` / `source#vaginal` on instrument-only duo exams, and add anti-kitchenware hardware UC:
     ```text
     strainer, colander, pot, funnel, bowl, spoon, scoop, shovel, wrench, claw, prongs, fork, two side handles, tongs
     ```
  2. **Console-Mounted Ultrasound Monitor Monochrome Internal Scan (3rd-Person & Doctor POV)**:
     - **Single Monitor Anchor**: Anchor the display once to grounded hardware (`floor-standing 1.65::ultrasound machine:: beside bed, tilted 1.7::computer monitor:: on console arm` or `bedside 1.65::ultrasound machine:: beside pillow, tilted 1.7::computer monitor:: on console arm`) without duplicating `ultrasound monitor` in lighting or environment; pair standard monochrome anatomical cross-section phrasing (`screen displaying monochrome 1.65::x-ray:: 1.65::cross-section:: of 1.6::penis:: inside 1.65::uterus::, 1.55::internal cumshot::, 1.55::cum in uterus::`) with `monochrome womb scan on monitor`, and explicitly attribute the probe hand (`doctor pressing white 1.6::ultrasound probe:: onto belly` / `pressing ultrasound probe`) so the probe never drops.
     - **Wardrobe-After-Scan Slot Order & Period-Separated Monitor Prose (CRITICAL)**: Order Positive slots as **character identity → camera framing → ultrasound machine & monitor scan → darkroom lighting → clear gel & belly probe → lifted-gown wardrobe → partner → expression → action**, followed by a **period-separated** scene sentence plus darkroom monitor-glow sentence (`lit only by the cool pale glow of the live greyscale ultrasound monitor in the darkened exam room.`). Placing lifted-gown / `bare belly` wardrobe tags *after* the monitor scan and belly probe prevents T5 from gluing `x-ray` / `cross-section` directly onto the subject's bare belly.
     - **Front-Loaded Containment & Anti-Pink-X-Ray UC (CRITICAL)**: Unblock `x-ray, cross-section, cutaway, uterus` from default anti-cutaway UC (without stacking an external belly cutaway overlay), and **front-load** the containment UC block right after gender/anti-mask locks (ahead of long anti-gore, uniform, venue, and quality-tail walls): **`pink x-ray, pink cross-section, floating monitor, detached screen, monitor in front of doctor, monitor on belly, monitor on crotch, second monitor, floating x-ray on belly, body cutaway, translucent belly, scary face on screen, eyes on screen, skull`** so the monochrome scan stays strictly inside the monitor bezel without pink belly-cutaway bleed or horror-face artifacts.
     - On **femboy** subjects, rewrite `inside 1.65::uterus::` → `inside 1.65::intestines::` and `1.55::cum in uterus::` → `1.55::cum in ass::` (`monochrome anal scan on monitor`) so zero `uterus` tokens collide with femboy UC.
  3. **Belly-Flat Probe Placement & Crystal-Clear Breast Gel vs. Sheathed Transvaginal Probe**:
     - **Belly-Flat Transducer (Including Role-Reversal Doctor Exams)**: Anchor the monitor once in the background (`glowing greyscale ultrasound monitor behind bed`), pair `glossy clear 1.6::ultrasound gel::` with explicit actor ownership (`doctor right hand holding 1.6::ultrasound probe::, flat against upper belly` + `right hand gripping probe on belly`, plus `nurse cap` in UC on doctor scenes), and block **`floating probe, disembodied probe, probe in crotch, showerhead, monitor on belly, second monitor`** so the probe stays firmly on the upper belly and never spawns a chest/belly monitor.
     - **Breast Ultrasound Clear Gel (Instrument-Only POV)**: Pair `abundant glossy 1.65::clear gel:: on bare breasts, dripping gel trails, gloved hand gliding white 1.6::ultrasound probe:: on left breast` with `1.55::skirt lift::` and spread stockinged legs in `1.55::full body::` overhead POV; omit partner `penis`, condoms, and belly-cum cutaways, and block **`white cream, cum`** in UC so the coupling gel renders genuinely translucent rather than milky white (on femboy subjects, rewrite `on bare breasts` / `on left breast` → `on bare flat chest` / `on flat left chest`).
     - **Sheathed Transvaginal Ultrasound Probe (Instrument-Only Stirrups POV)**: Anchor `sleek slender white 1.7::transvaginal ultrasound probe::, clear lubricated sheath, trailing white probe cable, doctor gloved hand, inserting wand tip` (rewriting `transvaginal ultrasound probe` → `rectal ultrasound probe` on femboy subjects), omit partner `penis` and condoms, and block **`dildo, vibrator, neon toy`** in UC to preserve clinical medical-device realism.
  4. **Night ECG Monitor & Soft Padded Wrist Restraints**: Combine `bedside 1.65::heart rate monitor:: glowing green rapid waveform`, `ECG patch on collarbone`, and `soft white padded 1.55::wrist restraints::` tied to the upper bed rail, blocking `metal handcuffs, chains, ropes, shibari`.
  5. **Blunt Needleless Graduated Lube Syringe**: Anchor `thick clear blunt 1.65::plastic syringe:: with graduated markings filled with glossy translucent lube, needleless blunt tip` (omitting partner `penis` and condoms on instrument-only exams and blocking `graduated cylinder, beaker, test tube, arm injection` while keeping sharp-needle terms strictly inside the optional toggleable anti-gore block).
- **Strict Two-Hand Prop Accounting & Crisp Tag Segments (`<= 7` Words)**:
  - Assign both hands explicitly to clinical props and stealth surfaces (`shushing` finger + bedsheet brace; `clipboard` hugged to chest + bed footboard or elevator handrail; nurses'-station `mouse` + desk brace; frosted doorframe + skirt hem; hand hovering inches from a red bedside `call button` + mattress brace; or `thermometer` held `in mouth`).
  - Split long clinical runs into concise `<= 7`-word comma segments so T5 attention stays sharp within the 512-token ceiling, and guard rear stealth poses against front-flipping (`man in front, facing male, standing face to face` or `front view, torso twisted 180`).

---

## 4. Unbuttoned Specialty Service Craft & Multi-Box `[B3]/[D3]` 4-Mode Isolation

- **Continuous-Shaft Unzipped Nurse Paizuri (POV)**:
  - Anchor `pov crotch at bottom edge, 1.6::penis:: rising continuously from bottom`, `1.65::paizuri::, 1.6::penis between breasts::, shaft gripped snugly along cleavage, glans peeking out top of breasts`, keep the `stethoscope` resting outside over the shoulders so it never tangles with cleavage, and block **`glasses, eyeglasses, floating penis, disembodied glans, severed penis, clothes covering breasts, buttoned shirt`** in UC.
- **Swivel-Chair Stockinged Footjob (POV)**:
  - Show kicked-off pumps on the clinic floor, pair `1.6::sheer black thighhighs::, stockinged feet` with `1.65::footjob::, 1.55::stockinged soles:: pressing both sides of shaft, curled toes gripping smoothly`, and apply foot-anatomy UC (`bad feet, mutated feet, extra toes, 6 toes, missing toes, fused toes, deformed feet, ugly feet`) plus `wearing shoes, wearing high heels, boots, sandals` **without** banning `thighhighs` or `stockings`.
- **Mutual 69 Duty-Cot Framing & Anti-Lips Counterweight Hygiene**:
  - On mutual 69 scenes, strip `69, sixty-nine, upside-down, inverted` from global UC and assign `mutual#sixty-nine` across Multi-Box `[Character 1 (B3)]` / `[Character 2 (D3)]`.
  - On oral/facial prose paired with fine-tuned anime face counterweights (which negate bare `lips`), avoid comma-isolated `lips` (`across her cheeks and lips down to her unbuttoned nurse collar` rather than `cheeks, lips, and collar`).
- **Single-Box POV vs. Multi-Box `[B3]/[D3]` 4-Mode Gender Isolation**:
  - Use flat single-box prompts for 1st-person POV scenes (blocking `male back, male head, male face`); use Multi-Box `[Character 1 (B3)]` / `[Character 2 (D3)]` on 3rd-person duo encounters (omitting partner `penis`, condoms, belly-cum cutaways, and `source#vaginal`/`source#anal` on instrument-only speculum, syringe, breast-ultrasound, or transvaginal-probe exams).
  - **Crossdressing Femboy (`2boys, yaoi` / Solo `1boy, otoko no ko`)**: Rewrite object pronouns (`behind her` → `behind him`, `pressing her` → `pressing him`, `into her` → `into him`) **before** possessive pronouns (`her` → `his`); rewrite gendered role nouns (`a female doctor` → `a crossdressing boy doctor`, `a nurse` → `a crossdressing nurse boy`) and framing/prop/scan cues (`girl on top` → `boy on top`, `bare cleavage` → `bare flat chest`, `against her bare left breast` → `against his flat left chest`, `on bare breasts` / `on left breast` → `on bare flat chest` / `on flat left chest`, `pressing breasts inward around shaft` → `gripping shaft against flat chest`, `inserted flush inside pussy` → `inserted flush inside anus`, `transvaginal ultrasound probe` → `rectal ultrasound probe`, `inside 1.65::uterus::` → `inside 1.65::intestines::`, `1.55::cum in uterus::` → `1.55::cum in ass::`), and omit female-chest UC locks.
  - **Futanari (`futa_no_balls` / `futa_with_balls`)**: Preserve role separation on Multi-Box duos; on solo spreading variations keep hands off the shaft (`holding own penis, grabbing penis` in UC) while retaining `spread pussy` on speculum scenes.

---

## 5. Solo Clinical 3-Stage Variations, Aftermath Drips & Solo Insect Endurance

1. **Same-Seed 3-Stage Solo Variations (`Default → Pure Spread → Spread + Overflow`)**:
   - Conserve both hands cleanly across stages without spawning a third arm:
     - **Ward Bedside**: Hold the clinical glass `thermometer` `in mouth` so the left hand keeps holding the lifted nurse skirt hem while the right hand transitions from bracing on the mattress to spreading.
     - **Exam Chair Stirrups (Doctor)**: Right hand holds removed `eyeglasses` near the lips while the left hand transitions from bunching the pencil skirt to spreading in metal stirrups.
     - **Exam Chair Flush Speculum (Patient)**: Both hands grip armrests on default; right hand twists the side thumbscrew handle wider while left hand braces inner thigh on spread; white cum brims and spills out through the open speculum on Stage 3.
     - **Radiology Lightbox Open Lab Coat**: Let the `stethoscope` hang over bare collarbone so both hands spread symmetrically against the glowing blue X-ray wall.
     - **Staff Restroom Mirror Half-Unzipped**: Left hand holds the lifted nurse skirt hem while the right hand spreads before the mirror (blocking `smartphone, holding phone, camera`).
     - **Locker Bench Rear Lookback**: Left forearm stays braced on the wooden bench while the right hand transitions from lifting the white skirt hem to reaching back beneath the hiked skirt.
     - **Midnight Duty Cot / Night ECG Ward M-Spread**: Keep small props passive (`stethoscope` on collarbone or small white gauze tape on back of left hand) so both hands spread symmetrically between M-spread thighs.
     - **Post-Ultrasound Dark Room Gel & Cum Wipe (Aftermath + 3-Stage)**: Layer distinct translucent belly coupling gel (`glossy clear gel, glistening across lower belly`) over opaque inner-thigh post-coital trails (`1.55::after sex::, 1.55::cumdrip::, 1.5::cum on thighs::, clear sticky gel, mixed with white cum`); on default the right hand holds a crumpled white `1.55::paper tissue::` while the left braces on the bed edge, and on spread stages the left hand holds the crumpled tissue while the right hand spreads cleanly (Stage 2) or with thick gel-and-cum overflow (Stage 3).
   - Pair spread stages with `covering crotch, covering pussy, hand over crotch, holding own penis, grabbing penis, extra arms, 3 arms, 3 hands, extra hands`, isolate Stage 2 (pure spread) via `cum, semen, cum in pussy, cum in ass, cum overflow, cumdrip, after sex`, and use a cross-gender-safe solo partner ban (`2boys, multiple boys, man, hetero, penetration, insertion, 2girls, multiple girls` — omitting `insertion` on solo speculum scenes).
2. **Aftermath Drip Solo Archetypes (Both Hands Occupied)**:
   - **Morning-Rounds Med-Cart Walk** (right hand pushing stainless `medical cart`, left hand holding `clipboard`) and **Locker-Alcove Damp Stocking** (right hand rolling one `half-removed white thighhigh` down, left hand holding skirt hem) keep both hands busy on duty/wardrobe while showcasing understated vertical trails (`1.55::after sex::, 1.55::cumdrip::, 1.5::cum on legs::, 1.45::cum on stockings::`), blocking `spilled puddle covering entire floor`.
3. **Solo Insect Endurance Compatibility**:
   - Solo clinical scenes pair directly with a single clinging winged giant insect (see `nai-pose-taxonomy` Section 6B):
     - Skip pure-spread anti-cum and solo-spread hand locks, strip solo penetration bans from UC, and route frontal/seated/standing scenes to `1.45::clinging between thighs::` and rear poses to `1.45::clinging to back::, gripping hips`.
     - **Rear Solo POV Strip (CRITICAL)**: On rear-view solo poses (such as locker-bench kneeling lookback), **strip `pov`** from framing tags when layering a back-clinging giant insect so the camera stays 3rd-person rear and the winged fly renders visibly on the subject's back rather than collapsing into a disembodied POV shaft.
     - **Solo Speculum Strip**: On solo speculum exam-chair scenes, strip speculum/insertion tags (`speculum, object insertion, smooth transparent plastic speculum, inserted flush inside pussy/anus, hinged squeeze-lever handle, thumbscrew angled to side, spread pussy/anus, cervix`) and skip speculum hardware UC so the clinging insect shaft never clips through a plastic speculum.
     - **Aftermath Drip Compatibility**: On med-cart corridor, locker-alcove damp-stocking, or post-ultrasound gel+cum wipe scenes, strip contradictory `after sex` while retaining `cumdrip`, `cum on legs`/`cum on thighs`, `cum on stockings`, and `clear sticky gel`.
