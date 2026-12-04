---
name: muse-3d-art-craft
version: 1.1.0
description: Commercial-quality 3D visual direction, modeling, procedural PBR materials, shaders, visual effects and polish, audio and sound design quality, audio-visual polish, an evidence-based quality benchmark, mobile-safe rendering, and honest visual verification for 3D web/engine games.
---

# Muse 3D Art & World Craft (`muse-3d-art-craft`)

## Core Mandate

Build finished, cohesive, commercial-grade 3D worlds and assets—never grayboxes, unmodeled primitives, empty terrains, flat untextured surfaces, or unverified claims of completion.

Prioritize **quality over quantity**: craft fewer, richer, well-integrated assets with real visual variety rather than scattering low-effort clones.

## Skill Boundaries & Non-Destruction Rule

- **Do not overwrite or alter existing skills** (`makefun-competitive-agent`, `makefun-game-development`, `makefun-winner-research`, or any other user/system skill) without explicit user approval.
- **Respect ownership:**
  - `makefun-competitive-agent` owns bounty requirements, compliance and judging criteria, submission preparation and repository requirements, and archive/submission structure.
  - `muse-3d-art-craft` owns **3D visual craftsmanship**: 3D modeling and geometry, silhouettes, UVs/normals, procedural PBR materials and shaders, environment composition, world/prop composition, character rigs/animation, 3D lighting, 3D graphics preset scaling, visual effects (VFX), animation polish, visual quality assurance, audio and sound design quality standards, the visual side of audio-visual synchronization, and quality benchmarking.
  - `makefun-game-development` owns game concept and gameplay loops, mechanics and progression, general game logic, UI implementation, audio implementation and sound systems, and overall game testing.
  - `muse-context-game-craft` is **not installed** in this workspace (verified 2026-12-02) and must not be claimed as installed or relied on for any capability. Earlier drafts attributed general game loop pacing, HUD/responsive layout rules, Web Audio systems, and cross-device state architecture to it; in the actual installed arrangement those areas are covered by `makefun-game-development` (game logic, UI implementation, audio implementation and systems, platform/responsive requirements, and overall testing) together with this skill's visual and quality gates.
  - When a task crosses both areas, coordinate the skills instead of duplicating ownership. Game feel, camera polish, and audio-visual synchronization are coordinated with `makefun-game-development`: this skill owns their visual side and the audio quality/design standards (Gate 8), the game-development skill owns the underlying gameplay, UI, and audio implementation and systems.

## Gate 1: Modeling, Silhouettes & Primitive Policy

- **Primitives as foundations only:** Primitive geometries (boxes, spheres, cylinders, cones, planes) may be used as structural starting blocks, base volumes, or procedural building blocks, but raw, unmodified primitive shapes must never be presented as finished production assets.
- **Finish every asset:** Refine proportions, taper/extrude/lathe/bevel profiles, merge sub-parts into coherent assemblies, apply organic displacement where natural forms demand it, orient forward/up axes consistently, and compute clean vertex normals (`computeVertexNormals()` or smooth/hard edge groups as appropriate).
- **Quality over quantity:** Invest modeling detail where the player looks closely (hero props, architecture, landmarks, characters, foliage clusters) rather than inflating asset counts with repetitive low-effort filler.

## Gate 2: Procedural PBR Materials & Shaders

- **Multi-map PBR surfaces:** Where procedural textures are used, generate paired offscreen `<canvas>` / data maps rather than single flat colors—specifically:
  - Albedo/base color with subtle grain, micro-variation, and edge/wear cues.
  - Roughness matching surface physics (glossy wet stone/water vs. matte soil/fabric/thatch).
  - Bump/normal detail.
  - Ambient occlusion or cavity shading where helpful.
- **Surface authenticity:** Give wood, stone, rock, soil, sand, foliage, water, metal, and fabric distinct tactile responses and harmonious palette cohesion.
- **Living shaders:** Implement custom or shader-hooked motion for wind-responsive vegetation and animated water (depth/color transitions, surface ripples, shoreline foam, reflections), while keeping shader complexity scalable across quality tiers.

## Gate 3: Environment Composition & Asset Variety

- **Connected worlds, not prop dumps:** Sculpt continuous landscapes (elevation changes, shorelines, paths, focal landmarks, spatial framing) with environmental storytelling through intentional placement.
- **Avoid monotonous repetition:** Vary scale, rotation, tilt, color tint/hue shifts, sub-parts, and placement context across repeated elements (trees, rocks, foliage, props). Never rely on rigid grid layouts or identical clones.
- **Gameplay-camera first:** Judge composition and lighting from real gameplay camera angles, not only isolated top-down or beauty-angle inspection views.

## Gate 4: Characters, Creatures & Secondary Motion

- **Cohesive character craft:** Maintain consistent proportions, clear silhouettes, expressive features/details, and proper hierarchical rigging/pivots for animated characters and creatures.
- **Believable motion:** Provide smooth idle, movement, and interaction animations plus secondary motion (e.g., swaying foliage, bobbing watercraft, hanging signs/lanterns, drifting particles) suited to the world's tone.

## Gate 5: Lighting & Mobile-First Compatibility

- **Cohesive lighting & tone:** Pair primary directional lighting/shadows and ambient/hemisphere sky-ground bounce with atmospheric depth and tone mapping so scenes feel grounded rather than flat or blown out.
- **Mobile-first (Android Chrome) discipline:**
  - Support responsive touch controls and smooth camera behavior that works reliably on touchscreens and desktop.
  - Keep texture resolutions, polygon budgets, draw calls, and shader cost tuned for mobile GPUs.
  - Integrate `Low`, `Medium`, and `High` graphics presets (e.g., scaling pixel ratio, shadow resolution, foliage density, and post/shader detail).
  - Dispose unused geometries, materials, and textures cleanly when rebuilding or switching scenes.

## Gate 6: Mandatory Visual QA & Honest Verification

- **Run and inspect when tools allow:** Code review alone is insufficient. Whenever browser, headless render, or workspace tools are available, run the actual build, capture gameplay screenshots from multiple viewpoints, inspect visual quality and integration, identify flaws (clipping, floating objects, missing textures, harsh lighting, mobile layout/touch issues), and iterate before finishing.
- **Never fabricate or overstate verification:** Every status claim must accurately classify features as:
  - **Verified:** Executed, inspected visually or tested in the target runtime/environment with observed results.
  - **Partially Verified:** Tested in a subset of conditions (e.g., desktop headless/browser or code/unit check, but not yet on physical Android Chrome or all camera angles/presets).
  - **Unverified:** Not yet executed or visually inspected in the live environment. Explicitly state this whenever browser/device tools are unavailable or blocked.
- Never claim an asset, shader, or scene is complete or visually confirmed if it has not been built, integrated, and actually checked.

## Gate 7: Visual Polish, VFX & Sensory Feedback

**Core mandate:** Every finished game environment and gameplay experience must receive intentional visual, animation, interaction, and sensory polish. Effects must strengthen the art direction, improve readability, and make gameplay feel responsive. Never add effects merely for visual noise.

### A. Atmospheric and Environmental Effects

- Atmospheric fog, depth, subtle volumetric-style lighting, and environmental particles.
- God rays and light shafts where technically appropriate.
- Floating dust, fireflies, falling leaves, pollen, and environmental ambience.
- Dynamic environmental effects that respond to weather, time of day, and location.
- Wind-driven foliage, grass, vegetation, and secondary environmental motion.

### B. Particle and Interaction VFX

- Water splashes, shoreline foam, ripples, and environmental reactions.
- Footstep dust, grass reactions, landing effects, and movement feedback.
- Pickup effects, interaction highlights, discovery effects, and world-event feedback.
- Context-sensitive particles with controlled density, lifetime, and motion.
- Effects must match the game's art direction and material style.

### C. Lighting and Cinematic Polish

- Carefully controlled bloom and emissive accents.
- Cohesive color grading and exposure.
- Selective depth of field, vignette, and lens flare only when appropriate.
- Smooth day/night transitions and atmospheric lighting changes.
- Avoid excessive post-processing that obscures gameplay or damages mobile performance.

### D. Game Feel and Camera Polish

- Smooth and responsive camera movement.
- Camera follow smoothing and controlled camera transitions.
- Appropriate animation blending and transition timing.
- Subtle camera feedback for important interactions and events.
- Responsive character movement and interaction timing.
- Effects must never make controls feel delayed or unresponsive.

### E. UI Micro-interactions and Feedback

- Button press and release animations.
- Smooth menu and inventory transitions.
- Clear selection, confirmation, and interaction feedback.
- Responsive visual states for important player actions.
- Coordinate UI ownership with the game-development skill.

### F. Audio-Visual Synchronization

- Synchronize relevant sound effects with visual events.
- Footsteps, splashes, pickups, impacts, environmental ambience, and interaction sounds should feel temporally consistent.
- Coordinate audio implementation with the game-development skill instead of duplicating its responsibilities.
- Never add audio merely to fill silence.

### G. Performance and Scalability

- Provide Low, Medium, and High effect-quality settings.
- Scale particle counts, shadow quality, shader complexity, and post-processing.
- Avoid unnecessary full-screen effects and excessive overdraw.
- Reuse particle resources where appropriate.
- Clean up completed effects and dispose of unused resources.
- Prioritize stable performance on Android Chrome and touch devices.

### H. Polish Quality Rules

- Effects must have a clear purpose.
- Visual hierarchy and gameplay readability take priority over spectacle.
- Avoid excessive bloom, noisy particles, random glowing objects, generic effects, and distracting screen movement.
- Avoid inconsistent visual styles between effects and the environment.
- Use restraint: polished effects should feel integrated rather than layered on top of the game.

### I. Mandatory Polish QA

- Inspect effects in the actual gameplay camera.
- Test effects during movement, interaction, and environmental transitions.
- Check visual consistency at different quality settings.
- Check performance on the target mobile device when available.
- Verify that effects do not obstruct controls, important objects, or gameplay information.
- Report each result as Verified, Partially Verified, or Unverified.
- Never claim an effect is complete without actual runtime inspection.

## Gate 8: Audio & Sound Design Quality

**Core mandate:** Audio must contribute to immersion, environmental identity, gameplay feedback, and emotional atmosphere. Sound must feel intentional, coherent, well-mixed, and synchronized with the game world. Audio implementation and sound systems are owned by `makefun-game-development`; this gate owns the audio quality and design standards that implementation must meet.

### A. Environmental Ambience

- Create layered environmental ambience appropriate to each location.
- Include wind, vegetation, water, wildlife, weather, and environmental activity where appropriate.
- Use subtle variation to prevent repetitive audio loops.
- Support transitions between different areas and environmental conditions.

### B. Spatial and Positional Audio

- Use positional audio when it improves immersion.
- Ensure sound direction and distance feel consistent with the source.
- Apply appropriate attenuation and spatial mixing.
- Avoid unnecessary spatial processing on devices where it causes performance or compatibility problems.

### C. Gameplay Sound Effects

- Synchronize footsteps with actual movement and surface types.
- Provide appropriate sounds for interactions, pickups, impacts, movement, and environmental reactions.
- Avoid repetitive or excessively loud feedback.
- Ensure important gameplay sounds remain distinguishable.

### D. Music and Emotional Atmosphere

- Use music that complements the environment and gameplay.
- Support smooth transitions between exploration, events, locations, and time of day.
- Avoid abrupt or distracting music changes.
- Preserve appropriate space for important gameplay sounds.

### E. Audio Mixing and Technical Quality

- Maintain consistent volume levels.
- Avoid clipping and unwanted distortion.
- Use appropriate audio compression and resource formats.
- Avoid excessive simultaneous sound sources.
- Prevent duplicate playback and uncontrolled audio stacking.

### F. Audio-Visual Synchronization

- Synchronize sound with animations, particles, interactions, impacts, footsteps, and environmental events.
- Ensure timing remains consistent during different frame rates.
- Avoid sound effects triggering before or after their corresponding visual events.

### G. Mobile Audio Optimization

- Provide appropriate audio quality and concurrency limits.
- Handle mobile browser audio restrictions and user-initiated audio activation.
- Avoid unnecessary decoding and excessive memory usage.
- Support mute and volume controls.
- Test audio behavior on Android Chrome where available.

### H. Audio Quality Rules

- Avoid generic, repetitive, excessively loud, or unrelated sounds.
- Audio must match the art direction and environment.
- Use original or properly licensed audio assets.
- Never assume an audio asset is licensed merely because it is publicly accessible.

### I. Mandatory Audio QA

- Test ambience, music, and gameplay effects in the actual runtime.
- Check synchronization with visual events.
- Test volume controls and mute behavior.
- Check for clipping, duplicate sounds, and audio loading errors.
- Test on the target mobile device when available.
- Report Verified, Partially Verified, or Unverified honestly.

## Quality Benchmark (Internal Project Acceptance)

This benchmark is an **internal project acceptance standard** for work produced under this skill. It is not a claim of equivalence to Coral Island or any other commercial game.

### Scoring rubric

| Category | Weight |
| --- | --- |
| Modeling and Silhouette | 20 |
| Materials and Textures | 15 |
| Lighting and Atmosphere | 15 |
| Environment Composition | 15 |
| Animation and VFX | 15 |
| Audio-Visual Polish | 10 |
| Optimization | 10 |
| **TOTAL** | **100** |

### Passing requirements

- Minimum overall score: 80/100.
- No critical stability, gameplay-control, or performance failure.
- All categories must have evidence-based assessments.
- Unverified categories must not receive invented scores.
- Missing evidence must be reported transparently.
- A high average score must never conceal a critical failure.

### Evidence required

Scores must rest on evidence such as:

- Actual runtime screenshots.
- Multiple gameplay-camera viewpoints.
- Animation and VFX observations.
- Audio testing results.
- Performance measurements on target hardware when available.

### Three levels of compliance — never conflate them

- **Design compliance:** the plan or specification follows this skill's gates on paper. This alone earns no score.
- **Implementation compliance:** the code or assets implement the gates as written, confirmed by inspection. This supports a provisional assessment, clearly labeled as such.
- **Runtime verification:** the running project was actually executed, observed, listened to, and measured in the target environment. Only runtime verification supports a confirmed benchmark score.
