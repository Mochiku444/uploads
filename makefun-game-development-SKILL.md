---
name: makefun-game-development
description: Specialized game development skill for make.fun bounties — game concept and design, core gameplay loops, mechanics, character and enemy systems, combat and AI, progression and replayability, visual identity and UI/UX, audio and animation, technical architecture, performance optimization, genre-specific development (fighting, platformer, roguelike, RPG/adventure, puzzle, strategy/simulation, casual/arcade), game testing and QA, screenshots and gameplay evidence, and release preparation. Operates inside the makefun-competitive-agent workflow; competitor research and post-mortems belong to makefun-winner-research; accumulated findings go to MAKEFUN_KNOWLEDGE_BASE.md.
---

# makefun-game-development-SKILL.md

**Version:** 1.0.0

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

- `makefun-competitive-agent-SKILL.md`: Main workflow controller.
- `makefun-winner-research-SKILL.md`: Competitor research and eligible post-mortems.
- `makefun-game-development-SKILL.md`: Game design, implementation, testing, and polish.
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

Never let general development preferences override explicit project requirements.

## 4. Starting a New Game Project

Before implementation:

1. Read the complete bounty requirements.
2. Identify the target platform and technical restrictions.
3. Identify required deliverables and submission rules.
4. Activate the Winner Research skill according to its rules.
5. Study relevant high-view projects individually.
6. Record useful findings in the Knowledge Base.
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

Do not automatically use orange as the primary accent color.

Explore different palettes, including soft pastel colors when they fit the theme.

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

Do not rely exclusively on source-code inspection when actual gameplay testing is possible.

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

Never submit without the user's authorization when explicit approval is required.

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
