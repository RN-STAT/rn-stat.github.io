# Zen Room brief

This brief is the single source of truth for anyone working on the Zen Room (`statrn-site/zen/index.html`). Read all of it before you change anything. The owner's own words are quoted; they outrank anything else here.

## Who it is for

Nursing students who leave the Zen Room open for hours while they study, often at night, often on a phone. It has to feel like a calm, real place, never like a demo.

## The owner's rules

### Look

- Style: our own original scenes from student life (after a shift, a late night at the desk, a break outdoors), drawn in code without reference pictures. Do not open, trace or copy a photo or a painting. Use soft painterly gradients, layered haze and depth, subtle grain, muted natural colour and realistic proportions.
  - "Make more realistic instead of AI looking."
  - "I don't like the AI looking flat scene."
- What to avoid: "Don't make the Zen room too AI." That means no neon, glow, glow orbs or bokeh, no scanlines, no saturated purple or green gradients, and no flat vector look.
- Motion: "No still images." Everything that would move in real life moves, slowly and calmly.
  - Clouds drift. A student must see them move within about 10 seconds, and they never stop: "Some cloud are not moving live in scene."
  - Water moves.
    - "If there is water there should be sound and moving wave."
    - "When water is moving the shadow reflection should move too." Reflections break into thin horizontal strips that sway, and glitter twinkles.
  - Birds fly and have sound: "if there is bird should have sound."
  - Fire, smoke, steam, stars, aurora, grass and flowers all move gently.
- Pace: calm and good for studying. "Should be really relaxing environment for studying."

### Sound

- Match the sound to the scene: "Match the sound to the scene." Every scene has its own nature sounds plus soft music, using the recipe of the album the owner shared: soft instrument over a nature sound. The music is made in code; most nature sounds have a real recording over the code sound.
- Smooth, natural and never harsh. The owner's ear test found these faults:
  - Rain was "aggressive". Make it soft, with little hiss.
  - The calm pad was "alarming". Use low, consonant notes and no rising pitch.
  - The singing bowl had gaps. Overlap the rings over a soft hum.
  - The fireplace sounded "like clicking". It needs a rumble plus irregular crackle clusters.
  - The wind sounded "like a water wave". It needs random gusts, not a regular swell.
  - The crickets sounded "like a high pitch radio wave". Use real chirp pulses, kept soft.
- Never use piercing high tones, clicks or pops, long silences, or level creep over hours.

### Scenes (6)

In this order, so that neighbours differ in light, place and instrument:

| Scene | Name on the page | Sound (with soft music) |
|---|---|---|
| moonrise meadow | Moonrise after the NCLEX | crickets, wind (harp) |
| sunset shore | Clocked out at the shore | ocean, gulls (piano) |
| northern lights | Northern lights, no alarms | wind, lapping water (pad) |
| 3 a.m. window | 3 a.m., still studying | soft rain only (piano) |
| golden water | Golden hour, vitals stable | lapping water, water drops (bowl) |
| fireplace | Warm blankets, no call lights | fire (piano) |

- Seven older scenes were removed. They are in the git history only: do not bring them back.
- New scenes are added one at a time, as own original scenes from student life, drawn without reference pictures.
- A first visit opens on a scene that fits the hour (`first.js`). The 3 a.m. window can open only from 10 pm to 5 am. The last scene is saved by name; a saved scene that no longer exists falls back to one that fits the hour. Update every place that states a scene count.

### Names

Each scene has a quirky nursing name, set as `label` in `SCENES` in `painter.js`, for example "Clocked out at the shore" and "3 a.m., still studying".

### Using it

- Previous scene button: "There is no button for the previous scene."
- Controls drawer: "the open bar should be able to hide under and pull up." Tap or drag the handle, and a drag must never change the scene.
- Auto-hide: "Hide menu in 10 sec on used and hide under and with a pull up arrow so the screen are clean and calm."
  - After 10 seconds with no touch, click, key or mouse movement on the controls, the drawer slides fully down out of sight, in a slow, soft motion.
  - Only a small, quiet pull-up arrow (chevron) stays at the bottom centre, low contrast, no glow, clear of the iPhone home bar, with a 44px+ tap area and the accessible name "Show controls".
  - Tap the arrow, swipe up from the bottom edge, or press any key to bring the drawer back. Using any control restarts the 10-second timer.
  - The drawer stays open while a picker is open, while the keyboard focus is inside it, and while the mouse is over it.
  - The scene name and the hint text fade out with it, so the screen shows only the scene and the arrow.
- Pickers (sound choices and the scene or playlist list) scroll side to side on phones: "should be scroll able from side to side". Snap each item into place and let the next item peek in at the edge. The main control buttons stay visible without scrolling.
- Smooth transitions: "Smooth transition between screen no broken live scene or audio."
  - The picture never goes blank, flashes, freezes, half-draws or jumps.
  - The sound never clicks, gaps or doubles up loudly.
  - The old sound and music stop after the fade.
  - This also holds when you switch fast.
- Loops forever: "Make sure all the zen videos are on loop." Students leave it running for hours.
  - Nothing drifts away for good, piles up, slows down or gets jumpy.
  - Audio nodes and timers do not keep growing.
  - The playlist wraps from the last scene to the first.

### Site-wide rules

- Brand colours: navy #0F1B2D. The pulse line is pink-red #FF5A6E. Yellow #FFE58A is for small highlights only. The focus ring is #FFD84D.
- Wording: sentence case, no emoji, clear and direct second-person wording.
- Privacy: no personal names or emails. Never mention or show any paid or private material. No QR codes, social links or ads inside the Zen Room.
- Cost: $0 only. No images and no paid services. Every picture is drawn in code. Sound is made in code, with the real recordings in `/zen/snd/` over it.

## Engineering rules

- Each scene is `{ name, snd: [...], [surge], draw: function (t, dt) {...} }`.
  - Draw only with the global context `cx`, and never store it.
  - Keep scene state on `this.s`.
  - Multiply all motion by `speed`. It is 1, or 0.25 under reduced motion.
  - Cache static layers, and rebuild the caches when W, H or DPR change.
  - Do not use `Date.now`, and do not add new globals.
- The order of `SCENES` in `painter.js` and `order` in `assemble.py` must match (`assemble.py` checks it). A new scene also needs its colours and time of day in `first.js` and its music in `SCENE_MUSIC` in `audio.js`.
- Sound uses Web Audio nodes, noise buffers, filters, gains and a few oscillators.
  - Ramp every gain change: use `setTargetAtTime` or `linearRampToValueAtTime`, and never jump a gain.
  - Register every node and timer so a scene switch stops them.
- Accessibility:
  - Real buttons with accessible names.
  - Visible #FFD84D focus ring and 44px+ tap targets.
  - Keyboard support: Tab, Esc and arrow keys.
  - Respect the iPhone safe area.
  - Keep `prefers-reduced-motion` working.
- When several people change the same scene, merge by meaning. Re-apply each change on top of the latest scene object; never overwrite another fix.

## Definition of done (all must pass)

| Area | Test | Target |
|---|---|---|
| Look | Screenshots of every scene at 375x667, 390x844, 430x932, 1280x800 and 1920x1080, side by side with moonrise meadow | Every scene clearly belongs with the others: no flat or vector look, no glow, nothing cropped badly on phones |
| Motion | Two screenshots 2 s apart and 20 s apart | Clouds, water, reflections, birds, fire and aurora visibly moved |
| Long run | `draw` at T = 0, 3600, 36000 s, plus 10 real minutes per scene | Looks right and loops, with particle and array counts capped |
| Smoothness | 120-frame mean at 1280x800 with `--disable-gpu-vsync --disable-frame-rate-limit`, measured on a quiet machine | About 12 ms or less, and 8 ms or less on phone size. The worst frame during a scene switch is under about 50 ms |
| Transitions | Every consecutive pair, 10 presses in 2 s, back and forth, playlist, reduced motion | No blank, flash, freeze or jump; no click, gap or old sound left running |
| Sound | Each kind alone and each scene's mix | Mean about -35 to -40 dB, peaks no more than about 15 dB above the mean, no tonal whistle above 3 kHz, wind not periodic, longest gap 1 s or less, no clicks |
| Audio health | 200 scene switches | Node and timer counts stay flat |
| Controls | Real touch and mouse tests | Previous wraps, drawer opens and closes by tap and drag, drag never changes the scene, pickers scroll sideways and snap, keyboard reaches everything |
| Errors | Every test | Zero console errors; `node --check` passes on the main script |
| Owner sign-off | Pictures, before-and-after sound clips and a video with sound | Sent to the owner before any deploy. Deploy only on the owner's "deploy" |
