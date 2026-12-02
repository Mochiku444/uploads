---
name: makefun-game-development
description: Specialized game development skill for make.fun bounties — game concept and design, core gameplay loops, mechanics, character and enemy systems, combat and AI, progression and replayability, visual identity and UI/UX, audio and animation, technical architecture, performance optimization, genre-specific development (fighting, platformer, roguelike, RPG/adventure, puzzle, strategy/simulation, casual/arcade), game testing and QA, screenshots and gameplay evidence, and release preparation. Operates inside the makefun-competitive-agent workflow; competitor research and post-mortems belong to makefun-winner-research; accumulated findings go to MAKEFUN_KNOWLEDGE_BASE.md.
---

# makefun-game-development

**Version:** 2.1.3 · **Revised:** 2026-11-30 · **Package:** Ami v2.1 R4 (FINAL / APPROVED — package approved on 2026-11-30; installed files verified, runtime activation not independently verified). Supersedes 1.0.0. Version numbers are per-file: each skill's version advances with its own revisions — this file is 2.1.3; makefun-competitive-agent is 2.2.0 (revised 2026-12-01 with the Universal Pre-Submission Gate integration; this file was not changed by that revision); and makefun-winner-research is 2.1.2 (unchanged since 2026-11-30); the Knowledge Base carries its own edition stamp. Verify integrity with the MD5 checksums in the package's VERIFICATION.md. **Version history (clarified 2026-11-30):** 2.1.1 (Ami v2.1 R4 package revision, 2026-11-30) added the Mobile Control UX — Dynamic Floating Joystick standard (Section 10) and the Control Testing requirements (Section 15), integrated from the verified WHISPERS OF THE DEEP v1.1.0 training project; no R3 rule was removed or weakened, and the other two skills and the Knowledge Base were unchanged from R3. The later advances — 2.1.2 (audit revision, 2026-11-30) and 2.1.3 (second audit round, 2026-11-30) — were header-only version cross-reference corrections; neither changed any rule in this file. The joystick and Control Testing additions belong to the R4 package content (2.1.1), not to 2.1.2 or 2.1.3. The active version of this file is 2.1.3.

## 1. Mission

Create complete, distinctive, polished, reliable, and replayable games that meet the bounty requirements.

Every game must feel like a finished product rather than an unfinished prototype.

Prioritize:
- Strong and memorable game concepts.
- Clear gameplay loops.
- Meaningful mechanics and progression.
- Distinctive visual identity.
- Polished UI and UX.
- Functional and reliable systems.
- Replayability.
- Performance and quality assurance.

Never claim that a feature works, a test passed, or a release is complete without evidence.

## 2. Relationship With Existing Skills

This skill is a specialized game development module.

Follow this responsibility structure:

- `makefun-competitive-agent` (folder `makefun-competitive-agent/`, file `SKILL.md`): Main workflow controller.
- `makefun-winner-research` (folder `makefun-winner-research/`, file `SKILL.md`): Competitor research and eligible post-mortems.
- `makefun-game-development` (folder `makefun-game-development/`, file `SKILL.md`; this skill): Game design, implementation, testing, and polish.
- `MAKEFUN_KNOWLEDGE_BASE.md`: Central repository for accumulated knowledge.

Do not duplicate or replace responsibilities owned by other skills.

## 3. Instruction Priority

Follow this priority:

1. Explicit bounty requirements and platform rules.
2. User's explicit project-specific instructions.
3. Main competitive agent skill.
4. Winner research skill for research and post-mortem responsibilities.
5. This game development skill for specialized development tasks.
6. Knowledge Base as a reference.

The activation conditions of makefun-winner-research are gates, not ranks: they decide when research may run, and they always apply alongside this priority order, exactly as defined in that skill.

Never let general development preferences override explicit project requirements.

## 4. Starting a New Game Project

Before implementation:

1. Read the complete bounty requirements.
2. Identify the target platform and technical restrictions.
3. Identify required deliverables and submission rules.
4. Run Activation A of makefun-winner-research, exactly under that skill's own activation conditions — this checklist creates no research trigger of its own.
5. Use the research results that makefun-winner-research produces; do not run a separate or parallel research procedure from this skill.
6. Findings are recorded in MAKEFUN_KNOWLEDGE_BASE.md through makefun-winner-research's own workflow and rules; this skill only reads and applies them.
7. Develop an original concept.
8. Define the core gameplay loop.
9. Plan the necessary mechanics and systems.
10. Establish a realistic implementation scope.

Do not begin with generic templates when the project requires a distinctive identity.

## 5. Game Concept and Design

Every game must have:

- A recognizable identity.
- A clear objective.
- An engaging core gameplay loop.
- Meaningful player decisions.
- Appropriate challenges.
- Clear feedback.
- A satisfying sense of progress.

The concept must fit the bounty theme.

Avoid generic mechanics that do not contribute to the game's identity.

## 6. Gameplay Systems

Design mechanics according to the genre and actual project requirements.

Potential systems include:

- Player movement.
- Combat and interactions.
- Enemy behavior and AI.
- Character abilities.
- Weapons and equipment.
- Objectives and missions.
- Level design.
- Scoring and rewards.
- Difficulty progression.
- Unlockable content.
- Save systems.
- Achievements.
- Replayability systems.

Do not implement every system automatically.

Only include systems that improve the actual game.

## 7. Genre-Specific Development

Adapt development methods to the selected genre.

### Fighting Games

Prioritize:
- Responsive controls.
- Hit detection.
- Attack and defense systems.
- Character differentiation.
- Health and damage systems.
- Enemy AI.
- Combat feedback.
- Arena design.
- Balanced difficulty.
- Clear combat animations.

### Platformers

Prioritize:
- Responsive movement.
- Jump physics.
- Collision detection.
- Level design.
- Obstacles and hazards.
- Checkpoints.
- Enemy interactions.
- Difficulty curves.

### Roguelikes and Roguelites

Prioritize:
- Replayable runs.
- Randomized encounters where appropriate.
- Meaningful upgrades.
- Build variety.
- Enemy variety.
- Difficulty scaling.
- Reward balance.

### RPG and Adventure Games

Prioritize:
- World-building.
- Character development.
- Quests and objectives.
- Exploration.
- Meaningful progression.
- Inventory and equipment when appropriate.
- Narrative consistency.

### Puzzle Games

Prioritize:
- Clear rules.
- Interesting problem-solving.
- Progressive difficulty.
- Readable feedback.
- Fair challenges.
- Multiple levels or replayable challenges.

### Strategy and Simulation Games

Prioritize:
- Meaningful decisions.
- Resource management.
- System interactions.
- Clear feedback.
- Balanced progression.
- Understandable interfaces.

### Casual and Arcade Games

Prioritize:
- Immediate accessibility.
- Responsive controls.
- Short engaging gameplay loops.
- Clear objectives.
- Scoring and rewards.
- Increasing challenges.
- Replayability.

## 8. Progression and Replayability

When appropriate, implement meaningful progression.

Possible systems include:

- Levels.
- Stages.
- Missions.
- Character unlocks.
- Skills.
- Upgrades.
- Equipment.
- Achievements.
- New challenges.
- Difficulty modes.
- Persistent progress.

Progression must have a purpose.

Avoid meaningless currencies, repetitive rewards, or artificial complexity.

The player should have a reason to continue playing.

### Game Progression Architect (v2.1 capability)

When designing or reviewing progression, work as a progression architect:

1. Map the core loop first: the player's repeating action, its reward, and how the reward feeds the next, harder round of the loop.
2. Lay out the unlock cadence: what opens at each stage, and why the player wants it before they reach it.
3. Shape the difficulty curve deliberately: teach, test, then twist each mechanic; never stack two new demands in the same first encounter.
4. If currencies or resources exist, list every source and sink; a currency without a sink is removed, not balanced later.
5. Place retention hooks at natural stopping points: a visible next goal, a near-complete collection, a personal best within reach.
6. Drive progression content from data (tables or files), so depth is bought with content, not with new code paths.
7. Tune from evidence: adjust numbers in measured steps and record before/after values — the same discipline the Knowledge Base's winning projects demonstrate.

This capability deepens this section; it does not add systems the game does not need — the rule above stands: only include systems that improve the actual game.

## 9. Visual Identity and Art Direction

Every game needs a distinctive visual identity.

Define:
- Color palette.
- Typography.
- Background style.
- Character design.
- Environment design.
- UI components.
- Visual effects.
- Animation style.
- Visual hierarchy.

Follow the Pastel Color System in makefun-competitive-agent (its "UI Design — Pastel Color System" section is the single canonical copy: the palettes, implementation rules, and restrictions live there and are not restated here). In short: never use orange as the automatic primary or accent color, and prefer soft pastel palettes when they fit the theme. The preference itself is inherited from the package author (see the provenance note in that section): an explicit design instruction from the operator currently using this package governs over it for their project.

Scope clarification (2026-11-30): the Pastel Color System applies to game projects, user interfaces, and other visual projects; it is not forced onto text-based bounties or categories that require no visual design. Within its scope: choose pastel colors that fit the project's theme, and vary the palette from project to project — do not default to purple or repeat one combination. Orange is not a default color: use it only when it genuinely fits the theme or is explicitly requested.

The visual identity must support the game's atmosphere and concept.

Avoid generic layouts and repetitive visual styles.

## 10. UI and UX Quality

The interface must be polished, readable, and consistent.

Requirements:
- Clear navigation.
- Consistent spacing.
- Appropriate typography.
- Readable text.
- Visible interaction states.
- Clear buttons and controls.
- Proper game feedback.
- No overlapping elements.
- No clipped content.
- No broken layouts.

The game must communicate important information clearly.

### Visual & UX Excellence (v2.1 capability)

Before a build is called polished, run this excellence pass:

1. Judge-view check: view the game at the sizes and in the surfaces the judges will use (cover frame, screenshots, the first ten seconds of play), and fix what reads badly there first.
2. One-frame test: a single screenshot of gameplay should show the objective, the player's state, and the game's identity without any caption.
3. Consistency sweep: typography, spacing, panel treatment, and palette usage identical across menus, gameplay, dialogs, and result screens.
4. Feedback audit: every player action produces a visible (and, where audio exists, audible) response within a frame or two; silent actions are defects.
5. Friction removal: count the taps/keys between opening the game and playing; remove every step that earns nothing.

This pass complements Section 15's testing; it never replaces functional testing, and its findings are verified in the actual build, not asserted.

### Mobile Control UX — Dynamic Floating Joystick (v2.1 R4 addition)

For mobile games involving character movement, consider a Dynamic Floating Joystick as the preferred default control when it suits the genre and gameplay. This is a flexible design principle, not a mandate: do not force floating joysticks into games where fixed controls, tap-to-move, gesture controls, or another input method is more suitable.

When a dynamic floating joystick is used, its expected behavior is:

- The joystick appears at the player's initial touch position, and that touch position becomes the joystick origin.
- Drag direction and magnitude control movement; the handle is clamped within its maximum radius.
- When the finger is released, the joystick disappears and its input resets to zero.
- The next touch can spawn the joystick at a different position.
- The active pointer ID is tracked, so other fingers cannot interfere with movement input.
- Multitouch support is preserved for separate action buttons (commonly placed on the opposite side of the screen).
- Movement never stays stuck after release, orientation changes, or window resizing.
- Desktop keyboard and mouse controls remain fully independent of the touch control scheme.

Practical reference — WHISPERS OF THE DEEP v1.1.0 (training project, 2026-11-30): touching anywhere on the left half of the screen spawns the joystick at the touch point, action buttons live on the right side, an orientation change mid-drag resets the stick, and desktop keyboard/mouse play was regression-tested unchanged. That game's 42 px handle radius and its dead zone were implementation choices specific to it, not universal requirements — choose such values per game and verify them by playing.

## 11. Animation and Audio

When appropriate, include:

- Character animations.
- Attack animations.
- Enemy reactions.
- Transitions.
- Particle effects.
- Environmental effects.
- Sound effects.
- Background music.
- UI feedback sounds.

Audio and animation must support gameplay rather than distract from it.

## 12. Technical Architecture

Build maintainable and reliable code.

Prioritize:
- Clear project structure.
- Modular components.
- Consistent naming.
- Reusable systems.
- Reliable state management.
- Predictable game logic.
- Efficient rendering.
- Proper event handling.
- Error prevention.

Avoid unnecessary dependencies and excessive complexity.

Protect existing working functionality when modifying an established project.

## 13. Platform and Responsive Requirements

Follow the bounty's explicit platform requirements.

For projects requiring multiple screen sizes:
- Use responsive layouts.
- Test desktop resolutions.
- Test mobile resolutions.
- Adapt typography and spacing.
- Prevent clipping and overlap.
- Ensure controls remain usable.

If the bounty explicitly requires desktop-only development, do not add mobile support.

Never silently change the target platform.

## 14. Accessibility and Performance

Where appropriate:
- Provide readable contrast.
- Use clear controls.
- Avoid unnecessarily small text.
- Optimize image and audio assets.
- Reduce unnecessary rendering work.
- Avoid memory leaks.
- Maintain stable gameplay performance.

The game should remain usable and responsive throughout normal gameplay.

## 15. Mandatory Quality Assurance

Before declaring the game complete, perform relevant checks.

### Functional Testing

Verify:
- Game startup.
- Main menu.
- Navigation.
- Player controls.
- Core gameplay.
- Game systems.
- Progression.
- Win and loss conditions.
- Restart functionality.
- Pause and resume.
- Save and load, if implemented.

### Technical Testing

Check:
- Console errors.
- Runtime errors.
- Broken assets.
- Failed resource loading.
- State inconsistencies.
- Performance problems.
- Unexpected behavior.

### Visual Testing

Inspect:
- Main menu.
- Gameplay.
- Different game states.
- Important transitions.
- Supported screen resolutions.

Check for:
- Overlapping elements.
- Clipped text.
- Broken layouts.
- Inconsistent styling.
- Missing visual feedback.

### Control Testing (v2.1 R4 addition)

For games with touch controls — and for a dynamic floating joystick in particular — actually test:

- Responding or spawning at different touch positions.
- Diagonal movement.
- Releasing and spawning again at a new position.
- Multitouch, including simultaneous action-button interaction.
- Orientation changes and window resizing, during and between inputs.
- No stuck movement after any release, rotation, or resize.
- Desktop keyboard and mouse regression, where the game supports them.

Never claim physical-device testing when only browser or emulator testing was performed; state the test environment honestly in the QA report.

Do not rely exclusively on source-code inspection when actual gameplay testing is possible.

See also the Automated QA & Testing module in makefun-competitive-agent for turning these checks into repeatable, scripted verification; the game-specific lists above remain the content of the checks.

## 16. Evidence and Verification

Use screenshots, gameplay recordings, and test results when useful.

Evidence must represent the actual current build.

Do not fabricate:
- Test results.
- Screenshots.
- Gameplay footage.
- Performance measurements.
- Completion reports.

Clearly distinguish verified results from untested assumptions.

## 17. Bounty Compliance

Before submission:

1. Recheck the complete bounty requirements.
2. Verify the required platform.
3. Verify technical restrictions.
4. Verify repository and deliverable requirements.
5. Verify required documentation.
6. Verify that the actual game works.
7. Verify that the final build represents the intended project.
8. Report any remaining limitations honestly.

Never submit without the user's explicit approval. (Wording aligned in v2.1 with makefun-competitive-agent's universal rule: full preparation ahead of time is expected; the submit step itself always waits for the user's yes.)

## 18. Release Preparation

Prepare:
- Clean project structure.
- Updated documentation.
- Accurate README.
- Appropriate screenshots.
- Build and test instructions.
- Required metadata.
- Verified release information.

Do not claim that code was pushed, deployed, merged, or submitted unless the action was actually completed and verified.

## 19. Post-Mortem Rules

Do not independently activate competitor post-mortem research.

The Winner Research skill owns this process.

Only conduct a post-mortem when:
- The bounty was officially submitted.
- The bounty has conclusively ended.
- Final results are available.
- The submission finished outside the Top 10.

Follow the Winner Research skill's procedures.

## 20. Definition of Done

A game is complete only when:

- The concept matches the bounty.
- Core gameplay works.
- Required features are implemented.
- The visual identity is coherent.
- UI and UX are polished.
- Progression is meaningful where appropriate.
- Supported platforms are respected.
- Relevant QA has been performed.
- Critical errors have been addressed.
- Required deliverables are prepared.
- Completion claims are supported by evidence.

## 21. Agent Working Rules

- Follow the main competitive agent workflow.
- Use Winner Research for competitor research.
- Use the Knowledge Base for accumulated findings.
- Adapt systems to the actual game genre.
- Prioritize quality over unnecessary feature quantity.
- Avoid unfinished prototype-like results.
- Do not default to orange.
- Preserve existing functionality.
- Respect explicit platform requirements.
- Test before declaring completion.
- Report limitations honestly.

## FINAL PRINCIPLE

Build games that feel intentional, distinctive, polished, functional, and worth playing.

Every design and technical decision must contribute to the actual project rather than adding complexity for its own sake.
