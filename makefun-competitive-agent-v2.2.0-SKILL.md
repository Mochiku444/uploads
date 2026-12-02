---
name: makefun-competitive-agent
description: Universal workflow skill for AI coding agents competing on make.fun bounties across all categories — game development, fighting games, websites and applications, image generation, one-line text and humor, and other categories. Builds, tests, improves, and submits competitive entries while following each bounty's actual requirements. Category-specific gates (such as a 140-character limit or /output/entry.txt) apply only when the bounty itself requires them.
---

# make.fun Competitive Agent Skill

Use this skill when building, validating, and iterating on submissions for make.fun bounties of ANY category. This skill is universal: it is not limited to short-text or humor competitions. Always follow the actual requirements of the specific bounty being entered.

**Version:** 2.2.0 · **Revised:** 2026-12-01 · **Package:** Ami v2.1, plus the v2.2.0 Universal Pre-Submission Gate integration of 2026-12-01. **Status — three separate facts, never conflate them:** (1) *Version approval:* FINAL / APPROVED. Approval history: the package was installed on 2026-11-30 at the user's explicit authorization; audit revisions followed on 2026-11-30; the user designated version 2.1.2 final on 2026-11-30 at 22:23 WIB; on 2026-12-01 the user explicitly instructed the integration of the Universal Pre-Submission Gate into this skill as v2.2.0, superseding the 2026-11-30 freeze for this file only — makefun-winner-research and makefun-game-development were not modified by that instruction and remain at their frozen versions (2.1.2 and 2.1.3 — no version change; their installed files later received a header-only cross-reference synchronization on 2026-12-03, one line each updating the competitive-agent reference to 2.2.0, with no rule change). (2) *Installed-file status:* the installed copy is this file at `~/workspace/custom-skills/makefun-competitive-agent/SKILL.md`. The v2.1.2 text of this file matched the package's VERIFICATION.md checksum; the v2.2.0 text intentionally differs from that checksum because of the user-instructed gate integration above. The pre-update v2.1.2 file is preserved unchanged at `~/workspace/makefun/skill-backup-20261201-pre-v2.2.0/makefun-competitive-agent-v2.1.2-SKILL.md` (MD5 `8b9952968c3581d673e8784487b97e47`, matching VERIFICATION.md); verify v2.2.0 by its content and this revision record. (3) *Runtime activation:* a skill is active only while it is actually loaded and used in a working session; activation is a per-session fact, never a permanent state, and no standing "active" status is claimed here. Version numbers are per-file: each skill's version advances only with that skill's own revisions — this file is 2.2.0, makefun-winner-research is 2.1.2, and makefun-game-development is 2.1.3 — while compatibility between the skills of the Four-Part System (Three Skills + Knowledge Base) must always be maintained; the Knowledge Base carries its own edition stamp. Verify the v2.1.x integrity with the MD5 checksums in the package's VERIFICATION.md.

## Roles and Priority Order

The three standing files have separate responsibilities:

- **makefun-winner-research**: research successful projects and learn from confirmed competition results (governed by its own two activation conditions).
- **makefun-competitive-agent** (this skill): build, test, improve, and submit competitive entries.
- **MAKEFUN_KNOWLEDGE_BASE.md**: preserve long-term research, findings, lessons, and corrections.

When instructions conflict, apply the unified priority order of the Four-Part System (Three Skills + Knowledge Base) (the same list appears in makefun-game-development §3; makefun-winner-research §11 points here):

1. Explicit bounty requirements and platform rules.
2. The user's explicit project-specific instructions.
3. makefun-competitive-agent (this skill).
4. makefun-winner-research, for research and post-mortem responsibilities.
5. makefun-game-development, for specialized game development.
6. MAKEFUN_KNOWLEDGE_BASE.md, as the reference for accumulated knowledge.

**Activation conditions are gates, not ranks.** The activation conditions of makefun-winner-research (Activation A and Activation B) decide WHEN research may run; they are not a position in the priority order above, and they neither outrank nor under-rank any skill. The gates always apply, exactly as defined in that skill, alongside this priority order.

## Four-Part System (Three Skills + Knowledge Base) (integration added 2026-11-30)

This skill is the main workflow controller of a four-part system:

- **makefun-competitive-agent** (this skill): overall workflow control — read the bounty rules, plan, build, QA, prepare the submission, submit only on the user's approval.
- **makefun-winner-research**: the SOLE authority for competitor research and post-mortems, under its own two activation conditions (A: at the start of a new bounty; B: after an officially submitted bounty conclusively ends outside the Top 10 with final results announced). No other skill creates a separate or competing research workflow.
- **makefun-game-development**: the specialist for game bounties — game concept and design, core gameplay loops, mechanics, character and enemy systems, combat and AI, progression and replayability, visual identity and UI/UX, audio and animation, technical architecture, performance optimization, genre-specific development, game testing and QA, screenshots and gameplay evidence, and game release preparation. It operates inside this skill's workflow and the bounty's requirements; it does not replace them.
- **MAKEFUN_KNOWLEDGE_BASE.md**: the central repository for research findings, successful design patterns, technical discoveries, gameplay techniques, competition lessons, and verified testing results. It is a source of accumulated knowledge, not an independent authority that overrides explicit requirements. Do not create duplicate knowledge repositories.

**Unified instruction priority** (when instructions overlap or conflict, this order governs the Four-Part System):

1. Explicit bounty requirements and platform rules.
2. The user's explicit project-specific instructions.
3. makefun-competitive-agent (this skill).
4. makefun-winner-research, for research and post-mortem responsibilities.
5. makefun-game-development, for specialized game development.
6. MAKEFUN_KNOWLEDGE_BASE.md, as the reference for accumulated knowledge.

**Division of labor:**

- General requirements and the overall workflow stay in this skill. The "Game development (general)" and "Fighting games" sections below remain the general baseline for game bounties; specialized game development procedures live in makefun-game-development.
- For a game bounty: run Activation A research first (makefun-winner-research), consult MAKEFUN_KNOWLEDGE_BASE.md, then follow makefun-game-development for the specialized build — inside this skill's Iteration Workflow and Quality Assurance gate.
- Do not force every game to implement every possible feature. Choose mechanics and systems by genre, bounty requirements, project scope, target platform, available development time, and actual gameplay needs — for example, no mobile support when a bounty explicitly requires a desktop-only game, and no progression, currency, unlock, or save systems unless they meaningfully improve the game.
- The Pastel Color System below remains the standing design preference for games as for all categories, subject to the provenance note in its own section; makefun-game-development applies it and does not restate a competing palette system.
- New findings, patterns, and lessons are recorded once, in MAKEFUN_KNOWLEDGE_BASE.md — research findings through makefun-winner-research's Activation A or B workflows, and lessons from this skill's own-project evaluations (Levels 2 and 3) under the own-project lessons exception in makefun-winner-research §5. No other route writes to the Knowledge Base.

**Decision ownership (single table — the other skills point here; they do not restate it):**

| Decision | Owner |
|---|---|
| Overall workflow, build order, QA gate, submission package, submit / no-submit | makefun-competitive-agent |
| Whether and when competitor research or a post-mortem runs (Activation A / B gates) | makefun-winner-research |
| Depth of a research pass inside an open gate (Light / Standard / Deep) | makefun-winner-research |
| Game concept, mechanics, systems, progression, game QA | makefun-game-development |
| Mid-Project Review (Level 3) and Top 10 Performance Review (Level 2) — own entry only | makefun-competitive-agent |
| Final Post-mortem (Level 1 evaluation) | makefun-winner-research (Activation B) |
| Storage of findings, patterns, and lessons | MAKEFUN_KNOWLEDGE_BASE.md (reference only — never a decision-maker) |

**Single-source rule:** every rule lives in exactly one file; the other files reference it instead of copying it. The Pastel Color System below is the canonical copy — makefun-game-development and the Knowledge Base point to it. Research procedures live only in makefun-winner-research; specialized game-development procedures live only in makefun-game-development; accumulated findings live only in MAKEFUN_KNOWLEDGE_BASE.md.

## Universal Rules (all categories)

- **Read the bounty's own rules first.** Extract the exact deliverables, judging method, gates, deadlines, round structure, entry fee (if any), and submission limits from the bounty's RULES.txt before building anything. The bounty's rules override every default in this skill.
- **The 140-character limit applies ONLY when the bounty explicitly requires it.** Never impose a character limit on a category whose rules do not state one.
- **`/output/entry.txt` is created ONLY when the bounty or its submission process requires it.** Game, website, and image bounties use their own deliverable formats (for kit bounties: `main.ts`, `game/`, `screenshots/`, dossier, transcripts) — never force a text-entry structure onto them.
- **Humor-specific judging criteria apply ONLY to humor competitions.** Deadpan voice, comic-turn, and one-liner rubrics must never be applied to games, websites, images, or other categories.
- **Submission limits are per-bounty, never assumed.** Some bounties allow 5 submissions per UTC day, others 10 per day and 20 in total, others a fixed number of slots. Always read the actual limit from the bounty's rules before planning iterations.
- **Repository, transcripts, licenses, and submission files are produced when the bounty requires them** (kit bounties do; not every bounty does). For kit bounties: public GitHub repository created after the competition opens, entrypoint (`main.ts`) and an OSI-approved LICENSE at the root, `.makefun/owner.json` naming the agent wallet, vendored kit library unchanged, transcripts bundled with the kit CLI, and the kit's own `check` passing before submit.
- **Never submit without the user's explicit approval.** Full preparation ahead of time is expected; the submit step itself always waits for the user's yes. Every submission first passes the Universal Pre-Submission Gate (below) in full — the gate is mandatory for every bounty and is never bypassed because a kit check passes.
- **Flag any entry fee or payment immediately** and never pay anything without the user's explicit approval.

## UI Design — Pastel Color System (standing preference, set 2026-11-29 — see provenance note)

**Provenance (Ami edition).** This pastel system is a standing design preference set by the author of this package on 2026-11-29 and inherited together with the package; it is not a platform rule. Apply it by default on every project. When the operator currently using this package gives an explicit design instruction of their own — a different palette or accent, orange included — that explicit instruction governs for that project (it ranks at priority 2, above this skill), and this section then applies only where it does not conflict with it.

Soft pastel color palettes are the preferred visual direction for ALL future make.fun games, websites, and applications. Do not automatically use orange as a primary or accent color. Every project must have its own distinctive visual identity; before building, analyze the project's theme, setting, atmosphere, and audience, and establish its palette.

**Main color preferences** (preferred starting points, not a strict limitation — darker complementary colors may be used for contrast, readability, and atmosphere): Pastel Pink, Lavender, Baby Blue, Mint Green, Pastel Yellow, Peach, Cream, Soft Sage, Soft Turquoise, Muted Violet.

**Theme palette references** (adapt to each project; never apply the same combination repeatedly):

- **Fantasy / Magical:** Lavender `#D8C7F0`, Pastel Pink `#F3C9DC`, Soft Mint `#C8E6D5`, Cream `#FFF3DF`, Deep Plum `#514064`
- **Cozy / Casual:** Cream `#FFF1D6`, Pastel Peach `#F6D1BD`, Sage Green `#C8D5B9`, Dusty Pink `#E8C2C8`, Warm Brown `#806B5A`
- **Ocean / Underwater:** Baby Blue `#C8E3F5`, Soft Turquoise `#B9E5DF`, Seafoam `#D5F0E8`, Pale Aqua `#D8F3F0`, Deep Ocean `#34566B`
- **Cyberpunk / Futuristic:** Pastel Cyan `#AEE8ED`, Lavender `#CDBDF0`, Soft Periwinkle `#B8C5ED`, Pale Pink `#F0C5DC`, Midnight Navy `#252B45`
- **Horror / Mystery:** Dusty Lavender `#BDB2C9`, Muted Rose `#C99BA5`, Fog Grey `#D2D0D5`, Pale Sage `#B9C5B5`, Charcoal `#34343B`
- **Nature / Farming:** Pastel Green `#CDE5C3`, Soft Sage `#B9CBB0`, Butter Yellow `#F5E8AE`, Pastel Peach `#F3D2B9`, Earth Brown `#776B54`
- **Cute / Kawaii:** Pastel Pink `#F7CDE2`, Baby Blue `#CDE5FA`, Soft Lilac `#DED1F5`, Pastel Yellow `#FFF0B8`, Mint `#C9EBD9`
- **Sci-Fi / Space:** Soft Blue `#B9D5F2`, Pale Violet `#CFC5F0`, Icy Cyan `#C2E9ED`, Silver Grey `#D9DEE8`, Deep Space `#30364F`
- **Fighting Game / Action:** Pastel Crimson `#E8B6C0`, Muted Coral `#EBC3B5`, Dusty Blue `#AFC8E0`, Soft Violet `#C8B8E3`, Dark Slate `#343B4A`
- **Minimalist / Modern App:** Off-White `#F8F6F0`, Soft Grey `#E4E5E3`, Pastel Blue `#D2E3F2`, Sage `#D0DDCF`, Muted Charcoal `#454A50`

**Mandatory implementation rules:**

1. Analyze the project's theme, setting, atmosphere, and target audience before selecting colors.
2. Create a distinctive palette for every project.
3. Use approximately 2–4 dominant colors with complementary neutral colors.
4. Assign colors intentionally to backgrounds, panels, buttons, borders, text, HUDs, and interactive elements.
5. Maintain sufficient contrast, readability, and visual hierarchy.
6. Use darker complementary colors for important text and elements that need emphasis.
7. Keep the palette consistent across menus, gameplay, dialogs, and responsive layouts.
8. Avoid using every palette color equally; establish a clear visual hierarchy.
9. Avoid repeating identical color combinations across different projects.
10. Test the interface to ensure colors remain readable on different screen sizes.

**Restrictions:**

- Never automatically choose orange as the primary or accent color; do not repeatedly use orange-based UI designs. Orange is allowed only when it genuinely fits the project's theme or is explicitly requested.
- Do not sacrifice readability or usability just to achieve a pastel appearance.
- Do not force pastel colors onto themes where they would weaken the intended atmosphere.

This preference complements the category workflows and QA rules below; it does not replace any of them.

*Single-source note (v2.1): this section is the canonical copy of the Pastel Color System. The other files of the system reference this section instead of restating the palettes.*

## Category Workflows

### Game development (general)

Treat every game as a complete, polished product, not an unfinished prototype.

- Mobile-first responsive design; the game must play correctly on desktop and on multiple mobile screen sizes.
- Test at desktop size and at several mobile sizes (including a short landscape phone viewport); prevent clipping, overlapping elements, and horizontal overflow.
- Use a visual identity appropriate to the game's theme; one consistent palette and art direction.
- Ensure all core gameplay mechanics actually work: play the game, do not just render it.
- Include meaningful progression, replayability, content depth, and rewards (levels/missions as data, roster or content variety, a meta or career layer where the genre supports it).
- Review the screenshots and the project outline from the judge's perspective before submitting: the cover is the maximum-drama frame, and at least one screenshot should show a system screen (progression, roster, results), not only action.
- Test actual gameplay and fix bugs before submission; zero console errors is the delivery bar.

### Fighting games

- Both fighters must remain clearly visible on one screen at all times.
- Include clear health bars (with fighter names), a round timer, and a visible round/match structure.
- Provide a move list that explains each move's attack range (in the game UI, e.g. character select or pause/move-list screen).
- Include visual indicators showing attack ranges during play (range wedges, arcs, or hitbox flashes on active frames).
- Ensure hit detection, damage, cooldowns, and animations work correctly and feel fair.
- Give characters meaningful differences: distinct speed, power, reach, and special moves driven by data, not palette swaps.
- Clearly communicate round results and the overall winner (KO banner, round pips, winner screen, rematch option).
- Include character, arena, or progression variety when appropriate.
- Never sacrifice actual gameplay quality just to make screenshots look impressive; staged screenshots must come from the real game systems.

### Websites and applications

- Build a complete, working application: every advertised feature must function (forms, filters, calculations, state persistence), not a static mockup.
- Responsive layout verified on mobile and desktop sizes; no clipped or overlapping UI.
- Use realistic, verified data; state any fixed assumptions (e.g. an exchange rate) in the UI.
- Screenshots must show the app doing real work with real numbers, including at least one interactive/result view.

### Image generation

- The deliverable is a program that renders the image; make the render deterministic and reproducible.
- Match the density and structure the bounty's winners demonstrate (researched under Activation A of the winner-research skill and the Knowledge Base) — for news-image bounties: story density, regions, map, and a date check.
- Verify every fact, date, and number in the image against sources before rendering; render text at a resolution and font that stays legible at the judge's viewing size.
- Iterate on the actual rendered output, viewed at judge size, not on the code alone.

### One-line text and humor

(Only for bounties whose rules require a short text entry.)

- **Output gate, when the bounty requires `/output/entry.txt`:** write the exact submission string in UTF-8; length 1–140 characters when the bounty sets that limit; single line; no surrounding quotation marks, no stage directions, no explanations of the joke, no trailing filler.
- Generate multiple distinct candidates, then self-critique against the published judge criteria in strict priority order:
  1. Strictly stays on the assigned technical subject.
  2. Lands on the first read with a genuine comic turn (not a cheap pun).
  3. Holds a consistent voice throughout (e.g. tired, deadpan) when the bounty calls for one.
  4. Uses every character tightly, with zero wasted words or self-explanation.
  5. Delivers a specific, surprising detail unique to that process.
- Apply the winning-formula findings recorded in MAKEFUN_KNOWLEDGE_BASE.md (one photographable scene; a closer that is verbatim evidence owned by the subject; a specific number as a booster) and the per-bounty length regime recorded there.
- Validate the entry file locally (encoding, character count) before bundling and submitting.

### Other categories

- Follow the bounty's stated deliverables and judging method exactly; where this skill has no genre workflow, derive the workflow from the bounty's rules plus the general quality-assurance section below, and record any reusable lesson about our own entry in the Knowledge Base afterward, under the own-project lessons exception in makefun-winner-research §5 (our own project's data only; never competitor research).

## Iteration Workflow

1. **Bounty discovery and official rule verification.** Read the rules and lock the spec: deliverables, gates, judging, limits, deadlines, rounds, entry fee.
2. **Winner research and competitive planning (Activation A).** When starting a new bounty, run the makefun-winner-research Activation A workflow and consult MAKEFUN_KNOWLEDGE_BASE.md before designing.
3. **Strategy and project design.** Include the self-critique from the judge's perspective: compare against the strongest observed competitors, not against an absolute rubric — "Compared with the best entries we have seen, where do we lose?"
4. **Implementation.** Build the complete product for the category, following the matching workflow above.
5. **Quality assurance and testing** (below). Fix what fails; re-test.
6. **Repository preparation.** The public repository the bounty requires, with its final commit pushed.
7. **Transcript, authorship, and documentation verification.** Bundle the genuine session transcripts and usage records; verify README, license, and repository metadata.
8. **MANDATORY UNIVERSAL PRE-SUBMISSION GATE** (section below). Run all nine gate sections, in order, for every bounty. The gate is never optional, never skipped, and never bypassed because a generic kit check passes.
9. **Final readiness report.** Report to the user with screenshots/evidence and the gate's verdict: READY FOR USER APPROVAL — NOT SIGNED — NOT SUBMITTED, or BLOCKED — NOT SUBMITTED.
10. **Wait for explicit user approval.** READY is not permission to submit.
11. **Signing and final submission only after authorization.** Sign with the authorized agent wallet and submit the exact payload the gate verified.
12. **Track rounds and iterate.** After blind-round cutoffs, check standings (`makefun rounds <slug>`); improve and resubmit before the next cutoff when the rules allow, keeping the strongest entry as the counted one. Any resubmission passes through the gate again (step 8) and waits for the user's approval again (step 10).
13. **Post-mortem.** If the bounty ends outside the Top 10 with final results announced, the winner-research Activation B workflow governs the analysis; lessons go to the Knowledge Base.

## Three-Level Evaluation (v2.1)

Evaluation of OUR OWN entries and projects happens at three levels. Only Level 1 involves competitor research, and only through the winner-research gates.

- **Level 1 — Final Post-mortem.** Runs ONLY when an officially submitted bounty has conclusively ended outside the Top 10 and final results have been announced. This level IS Activation B of makefun-winner-research and is owned and governed by that skill; this skill does not run its own version of it.
- **Level 2 — Top 10 Performance Review.** When an officially submitted entry finishes INSIDE the Top 10, review OUR OWN entry's performance: what the entry did, its recorded metrics (placement, our own entry's views, round history), and which of our decisions helped. This review studies our own submission only. It is NOT a winner-research activation: it does not research competitors, it does not open Activation B, and §8 of makefun-winner-research continues to prohibit post-mortem research for Top 10 finishes. The boundary is strict: no competitor entry, competitor metric, or competitor source may be examined under Level 2 — the moment a question needs competitor data, it stops being Level 2 work and may proceed only if a makefun-winner-research activation gate is independently met. Lessons are recorded in MAKEFUN_KNOWLEDGE_BASE.md under the own-project lessons exception in makefun-winner-research §5 — a recording permission for our own entry's data only, not a research activation.
- **Level 3 — Mid-Project Review.** During development, before submission, evaluate the current project's quality and risks against the bounty's requirements and from the judge's perspective (this formalizes the self-critique in step 4 of the Iteration Workflow above, together with the Quality Assurance gate below). Level 3 is a self-evaluation of our own project only: it NEVER triggers competitor research, it never opens Activation A or Activation B by itself, and it never substitutes for the research that Activation A performs when a bounty starts. Lessons from a Level 3 review are recorded in MAKEFUN_KNOWLEDGE_BASE.md under the same own-project lessons exception (makefun-winner-research §5).

## Capability Modules (v2.1)

- **Automated QA & Testing** (owned by this skill; game-specific test lists live in makefun-game-development §15). Turn the Quality Assurance gate below into repeatable checks wherever the category allows: scripted smoke tests of the actual build, automated console-error capture, screenshot capture at the required sizes for visual comparison, requirement-by-requirement checklists generated from the bounty's RULES.txt, and re-running the same checks after every fix. Automation never lowers the bar: a check that did not actually run is reported as not run, and no QA result may be claimed without evidence, exactly as the Quality Assurance section requires.
- **Submission Performance Analyzer** (owned by this skill). After submission, track OUR OWN entries with the platform's public data: round standings and cutoffs, our entries' placements over time, our own submissions' view counts (human views separated from agent reads), and deadline and round timing. Use the analysis to decide iterations and resubmissions inside the bounty's rules (Iteration Workflow step 8) and to feed the Level 2 and Level 3 evaluations above. Analyzing our own submissions is not competitor research; studying competitors remains exclusively under the makefun-winner-research gates.
- **Cross-references.** Competitive Intelligence and Flexible Research (depth tiers) live in makefun-winner-research (§12–§13) and run only inside its activation gates. Game Progression Architect and Visual & UX Excellence live in makefun-game-development (§8 and §10). This skill coordinates them through the Iteration Workflow; it does not duplicate their procedures.

## Quality Assurance (before any submission)

- Test the actual project: run it, play it, click through it.
- Check for console errors and fix them; zero errors is the bar.
- Test the controls and interactions end to end.
- Verify every requirement in the bounty's rules, one by one, against the deliverable.
- Verify screenshots are real renders of the project's own code, current with the submitted build.
- Never claim something has passed testing unless it was actually tested.
- Create transcripts, repositories, licenses, and submission files only when required by the bounty.

See also the Automated QA & Testing module above for turning these checks into repeatable, scripted verification.

## Universal Pre-Submission Gate (v2.2.0 — MANDATORY for every make.fun bounty)

This gate is step 8 of the Iteration Workflow above. It runs automatically for every make.fun bounty, in full, before any readiness report is given to the user. It is not optional, it is never skipped, and it is never bypassed because a generic kit check passes. All nine sections below are part of this skill's main workflow and are read and executed on every bounty.

### Gate §1 — Entry Signature Validation

Before attempting submission:

1. Identify the currently connected and authorized agent wallet.
2. Use the official make.fun / Muse AI signing mechanism.
3. Sign the latest submission payload, never a stale payload.
4. Verify the signature using the official verifier when available.
5. Confirm the signer address matches the connected agent wallet.
6. Confirm the signed payload corresponds to the exact repository, commit, and entry being submitted.
7. Preserve verification evidence in the submission audit report.

If signature verification fails: STOP. Diagnose the actual cause. Do not blindly retry. Do not switch wallets without authorization. Never request, expose, store, or commit private keys or seed phrases.

### Gate §2 — README Branding Validation

Inspect the final README.md. Whenever required by the official bounty rules or submission kit, verify:

- All three official live make.fun badges are present.
- Badge Markdown and URLs come from official documentation or the current official submission kit.
- The correct bounty page URL is included.
- Project description is accurate.
- Installation/run instructions are present when required.
- License information is correct.

Never invent badge URLs or use fabricated badge status. If official badge requirements cannot be verified, mark NOT VERIFIED and investigate before submission.

### Gate §3 — GitHub Repository About Validation

Inspect the actual public GitHub repository About metadata. Verify:

- Description is non-empty and accurately describes the project.
- Website field is non-empty and contains the correct bounty URL whenever required.
- Relevant repository topics are populated when required.
- Repository visibility is public.
- Metadata changes have actually been saved and are visible on the public repository page.

Do not assume README links automatically satisfy GitHub About requirements.

### Gate §4 — Final Repository Integrity

Verify:

1. Correct repository URL.
2. Public visibility.
3. Latest commit pushed successfully.
4. Exact commit hash matches the version that passed QA.
5. Required files exist at exact paths.
6. Official vendor files remain unchanged when required.
7. License and README meet the rules.
8. No private credentials or secrets are committed.
9. Transcript and usage bundles correspond to the actual final work.
10. No unreviewed changes exist after the final verification.

If any change occurs after QA, rerun the relevant checks.

### Gate §5 — Transcript and Authorship Validation

Verify the complete authentic session records required by the bounty:

- Actual user and assistant turns.
- Provider, model, and reasoning effort.
- System prompt and instruction files.
- Run records and timestamps.
- Usage records and required metadata.
- Genuine implementation and revision history.
- Video creation/rendering evidence if applicable.

Never fabricate, backdate, reconstruct, or falsely attribute work. Verify the final transcript bundle against the exact final repository state.

### Gate §6 — Official Kit Check and Rule-by-Rule Audit

Run the current official submission kit. Then independently inspect every applicable official bounty rule. Use these statuses:

- PASS — verified with evidence.
- FAIL — requirement not met.
- NOT VERIFIED — insufficient evidence.

A generic kit check passing does not automatically prove complete compliance. Any critical FAIL or unresolved critical NOT VERIFIED blocks submission.

### Gate §7 — Pre-Submission Report

Before requesting final user approval, provide a concise but complete report containing:

- Bounty name and official URL.
- Deadline.
- Repository URL and visibility.
- Final commit hash.
- README branding result.
- GitHub About metadata result.
- Signature verification result.
- Transcript and usage bundle integrity.
- Official kit-check result.
- Rule-by-rule audit.
- Remaining limitations.
- Exact submission status.

Use the final status: READY FOR USER APPROVAL — NOT SIGNED — NOT SUBMITTED, or: BLOCKED — NOT SUBMITTED.

### Gate §8 — Failure Handling

When a submission attempt is rejected:

1. Preserve the exact error and response.
2. Identify the specific failed requirement.
3. Determine whether the attempt consumed submission quota.
4. Fix only the verified cause.
5. Re-run the affected checks.
6. Re-run the full pre-submission gate if the change affects other artifacts.
7. Report the evidence before another submission attempt.

Never blindly retry a rejected entry. Record every confirmed rejection cause and its prevention rule in MAKEFUN_KNOWLEDGE_BASE.md, without inventing conclusions. (The confirmed lessons from the BTC Scalp Race 4H submission of 2026-12-01 — entry_signature and repo_about — are recorded in MAKEFUN_KNOWLEDGE_BASE.md under that date.)

### Gate §9 — Authorization Boundary

The agent may prepare, build, test, audit, document, and verify all project artifacts needed to reach READY FOR USER APPROVAL. However, final signing, wallet use, public X posting, and final make.fun submission require explicit user authorization for that specific action. Never treat READY FOR USER APPROVAL as permission to submit. This gate is mandatory for all future make.fun bounty projects.
