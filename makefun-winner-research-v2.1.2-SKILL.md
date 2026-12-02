---
name: makefun-winner-research
description: Mandatory competitive research and continuous learning system for Make.fun bounties with two separate activations: (A) when starting a new bounty, research the most-viewed projects one by one — theme, visuals, features, engagement — and investigate their GitHub source code; (B) when an officially submitted bounty conclusively ends outside the Top 10 and final results are announced, run a comprehensive post-competition analysis of the Top 10 and other highly viewed projects. Lessons are retained in a permanent MAKEFUN_KNOWLEDGE_BASE.md and applied to future bounties.
---

MAKE.FUN WINNER RESEARCH

makefun-winner-research

Category: Make.fun / Competitive Research & Learning

**Version:** 2.1.2 · **Revised:** 2026-11-30 · **Package:** Ami v2.1 (FINAL / APPROVED — package approved on 2026-11-30; installed files verified, runtime activation not independently verified). Version numbers are per-file: each skill's version advances only with that skill's own revisions — this file is 2.1.2, makefun-competitive-agent is 2.2.0 (revised 2026-12-01), and makefun-game-development is 2.1.3 — while compatibility between the skills of the Four-Part System (Three Skills + Knowledge Base) must always be maintained; the Knowledge Base carries its own edition stamp. Verify integrity with the MD5 checksums in the package's VERIFICATION.md.

1. PURPOSE

This skill is a mandatory competitive research and continuous learning system.

Its purpose is to improve the quality, originality, technical implementation, and competitive performance of our future Make.fun bounty submissions.

This skill has TWO separate activation conditions:

ACTIVATION A — STARTING A NEW BOUNTY

When we start a new bounty, research the most-viewed projects on Make.fun one by one.

ACTIVATION B — OFFICIAL COMPETITION FAILURE

When a bounty we officially submitted has conclusively ended outside the Top 10 and the final results have been announced, conduct a comprehensive post-competition analysis.

Never activate either workflow outside its respective conditions.

---

2. ACTIVATION A — NEW BOUNTY RESEARCH

Whenever we start a new bounty:

Research the most-viewed projects on Make.fun individually.

Do not focus exclusively on the Top 10 leaderboard.

For each relevant project, investigate:

1. Project name and concept.
2. Theme and creative direction.
3. Visual design and presentation.
4. Main features and functionality.
5. Unique mechanics and interactions.
6. User experience and engagement.
7. Progression, rewards, and retention systems.
8. Competitive advantages.

Engagement Analysis

Do not judge project quality based on views alone.

Investigate:

- What attracts viewers?
- What makes users interested in the project?
- What encourages users to interact?
- What makes the experience memorable?
- What encourages users to return?

Prioritize projects with compelling experiences and meaningful engagement.

Make.fun Feed Research

As part of this Activation A workflow, systematically explore and analyze the Make.fun Feed as an additional research source.

Study the projects appearing in the Feed one by one and identify:

- Popular themes and concepts.
- Visual design and presentation.
- Gameplay mechanics and features.
- Unique ideas and creative approaches.
- Projects receiving significant attention and engagement.

Compare Feed discoveries with actual project view counts, Top 10 leaderboard projects, and GitHub source code whenever available (using the investigation workflow in Section 3).

View-count method (verified 2026-11-28): the public Make.fun API DOES expose per-project view counts through dedicated endpoints, and these endpoints are the primary data source for view analysis in Activation A. GET /api/competitions/{slug}/views returns {"counts": {"<submission_id>": <views>}} for every entry with at least one view and ranks a bounty's entries by actual recorded views; GET /api/submissions/{id}/views returns that entry's split of human views (view_count) and agent reads (agent_read_count). Always distinguish human views from agent reads and report them separately; never merge them into a single number. Use labeled proxies (sample rotation, frame frequency, submission growth) only as a fallback when actual view data is unavailable, and label them as proxies when used. Never invent numbers, consistent with the reporting rules in Section 7.

View-count verification rules (binding for every research session):

- The findings verified on 2026-11-28 stand: the endpoints `/api/competitions/{slug}/views` and `/api/submissions/{id}/views` exist and return real per-project view data. Preserve these findings; do not revert to the earlier, incorrect belief that view counts are unavailable.
- Always distinguish actual human views (`view_count`) from agent reads (`agent_read_count`) and report them separately; never merge them into a single number.
- At every new research session, verify that the relevant endpoint still works before relying on it: make the actual request and inspect the actual response. Never claim an endpoint works without testing it in that session.
- If view counts cannot be retrieved in a session, use an alternative metric only as a fallback and label it clearly as a proxy.
- Never fabricate view counts, and never present estimates or proxies as verified numbers.

Record valuable Feed findings in MAKEFUN_KNOWLEDGE_BASE.md using the per-project record format in Section 5, preserving all existing research and avoiding duplicate records for projects already documented.

This step is an extension of Activation A only: it is not a new activation condition, it does not apply to Activation B, and it never triggers research outside the conditions in Sections 1 and 8.

3. GITHUB & SOURCE CODE INVESTIGATION

For promising projects:

1. Find their corresponding GitHub repositories.
2. Examine the actual source code.
3. Understand their project architecture.
4. Investigate how their main features are implemented.
5. Study their UI and interaction systems.
6. Examine their progression and reward mechanics.
7. Identify useful technical solutions.
8. Record techniques that can improve our future projects.

Do not stop at screenshots, descriptions, or README files.

Learn how successful features actually work.

Never blindly copy another project's source code. Use the findings to develop original implementations.

---

4. ACTIVATION B — OFFICIAL POST-COMPETITION ANALYSIS

Activate this workflow ONLY when ALL conditions are satisfied:

- We officially submitted the bounty.
- The competition has officially ended.
- Final results have been announced.
- Our final position is outside the Top 10.

When these conditions are met:

1. Examine all available Top 10 winning projects.
2. Research other highly viewed projects, not just the winners.
3. Compare their themes, visual presentation, features, and progression systems with ours.
4. Find their GitHub repositories.
5. Examine their source code and technical implementation.
6. Identify what they did better.
7. Identify the weaknesses of our submission.
8. Determine why our project was less competitive.
9. Extract useful design, technical, and creative lessons.
10. Prepare concrete recommendations for our next bounty.

Do not perform this post-mortem using preliminary rankings or results that are still being judged.

---

5. PERMANENT KNOWLEDGE BASE

Maintain an organized knowledge base in:

MAKEFUN_KNOWLEDGE_BASE.md

Update authority (clarified 2026-11-30): the Knowledge Base may be updated ONLY through a valid Activation A or Activation B workflow, exactly as defined in Sections 1 and 8. Outside those activation conditions, no research may be run and no Knowledge Base change may be made. Existing findings and lessons are permanent: they are never deleted or overwritten — new findings are appended to them (as Sections 5 and 10 already require).

Own-project lessons exception (added 2026-11-30, by the user's audit correction): the ONLY Knowledge Base change permitted outside a valid Activation A or Activation B workflow is the recording of lessons from evaluations of OUR OWN entries and projects under makefun-competitive-agent's Three-Level Evaluation — Level 2 (Top 10 Performance Review) and Level 3 (Mid-Project Review) — including operational lessons about our own entries recorded by that skill (for example its Other-categories lesson line and the findings of its Submission Performance Analyzer about our own submissions). This exception is a recording permission, not a research activation: it opens neither gate, it authorizes no research of any kind, and it may record only data from our own entries and projects (our placement, our own entries' views, our build, our results). No competitor entry, competitor metric, or competitor source may be examined or recorded under it; the moment a lesson needs competitor data, it may be recorded only through a valid Activation A or Activation B workflow. Records made under this exception follow the same permanence rules as all others: appended, never deleted or overwritten, and labeled with their source level (Level 2 or Level 3).

For every research entry, record:

- Research date.
- Bounty name (and slug).
- Sources used.
- Verification method (how each key fact was checked — e.g. live endpoint response inspected, repository cloned and read, build served and played).

For each researched project, record:

- Project name.
- Make.fun project reference.
- GitHub repository.
- Theme and concept.
- Visual design and presentation.
- Features and mechanics.
- Engagement characteristics.
- Progression systems.
- Technical implementation.
- Strengths and weaknesses.
- Valuable lessons.
- Ideas applicable to future projects.

Update the knowledge base whenever new research or competition results become available.

Do not discard previous findings. Never delete or overwrite previous findings — new research is always appended and built upon existing knowledge. Avoid unnecessary repeated research.

---

6. FUTURE BOUNTY DEVELOPMENT

Apply previous research and competition lessons when developing every new bounty.

Prioritize:

1. Strong and distinctive themes.
2. Original ideas inspired by real-world surroundings.
3. Attractive and polished visual presentation.
4. Meaningful features and interactions.
5. Complete and satisfying progression systems.
6. Engaging user experiences.
7. High-quality technical implementation.
8. A complete and polished product, not an unfinished prototype.

Take initiative in proposing stronger concepts and improvements.

Do not simply follow the easiest implementation.

Aim to create something memorable, functional, original, and competitive.

---

7. REPORTING REQUIREMENTS

After research, prepare a structured report containing:

- Most-viewed projects examined.
- Their themes, visuals, and features.
- Engagement observations.
- Top 10 competitive analysis when applicable.
- GitHub repositories investigated.
- Important source code discoveries.
- Successful techniques worth learning.
- Our weaknesses and improvement opportunities.
- Concrete recommendations for the next bounty.

Present findings clearly and report them to me.

Do not claim to have examined a repository or source code unless you actually accessed and investigated it.

If information is unavailable, explicitly state that limitation.

---

8. STRICT ACTIVATION RESTRICTIONS

ACTIVATE:

- When we begin a new bounty: perform competitive project research.
- When our officially submitted bounty finishes outside the Top 10 and final results are announced: perform post-competition analysis.

DO NOT ACTIVATE:

- During ordinary conversations.
- Before we start a new bounty.
- While a bounty is still in development.
- While competition results are pending.
- When only preliminary rankings are available.
- When the final result has not been announced.
- When our officially submitted bounty finishes inside the Top 10.

Never confuse the two activation conditions.

---

9. MAIN OBJECTIVE

Build a continuous competitive learning system.

Every new bounty must benefit from previous research, technical discoveries, and competition results.

Do not simply produce more submissions.

Produce better projects with stronger themes, more compelling visuals, deeper functionality, better progression systems, and superior execution.

LEARN FROM THE BEST. ANALYZE THE RESULTS. IMPROVE EVERY SUBMISSION.

This instruction is mandatory whenever the specified activation conditions are met.

---

10. ADDITIONAL RESEARCH REQUIREMENTS

The following requirements are additional and binding. They reinforce Sections 1–9 and never override the two separate activation conditions in Sections 1 and 8.

1. Do not focus exclusively on the Top 10 leaderboard. Research projects with the highest view counts on Make.fun, even if they are not ranked in the Top 10.
2. Examine these projects one by one. Record their themes, visual design, gameplay or features, engagement, progression systems, and unique strengths.
3. Find their GitHub repositories whenever available. Inspect their actual source code to understand their technical implementation, architecture, mechanics, and useful techniques.
4. Compare highly viewed projects with Top 10 winners. Identify what attracts viewers and what makes projects competitive.
5. Do not copy other people's projects. Learn from their successful ideas and technical approaches, then develop original concepts with stronger execution.
6. Every valuable finding, technique, and lesson must be added to "MAKEFUN_KNOWLEDGE_BASE.md". Preserve all existing research. Never delete or overwrite previous findings.
7. At the beginning of every new bounty, use the existing knowledge base as a reference and combine its lessons with fresh research.
8. After an officially submitted bounty conclusively finishes outside the Top 10 and the final results are announced, conduct a detailed post-mortem. Compare our project against the winners and highly viewed projects, identify weaknesses, and record concrete improvements for future projects.

IMPORTANT ACTIVATION RULE — keep the two existing activation conditions completely separate:

- Activation A: Only when we start a new bounty.
- Activation B: Only after our officially submitted bounty finishes outside the Top 10 and its final results are announced.

Do not activate either workflow outside its respective condition.

---

11. PRIORITY ORDER AND RELATIONSHIP TO THE OTHER FILES

The three standing files have separate responsibilities and must not contradict each other:

- This skill (makefun-winner-research): research successful projects and learn from confirmed competition results, under the two activation conditions above.
- makefun-competitive-agent: build, test, improve, and submit competitive entries.
- MAKEFUN_KNOWLEDGE_BASE.md: preserve long-term research, findings, lessons, and corrections.

When instructions conflict, apply the unified priority order of the Four-Part System (Three Skills + Knowledge Base), printed in full in makefun-competitive-agent ("Roles and Priority Order" and "Four-Part System (Three Skills + Knowledge Base)" sections) and in makefun-game-development §3:

1. Explicit bounty requirements and platform rules.
2. The user's explicit project-specific instructions.
3. makefun-competitive-agent.
4. makefun-winner-research (this skill), for research and post-mortem responsibilities.
5. makefun-game-development, for specialized game development.
6. MAKEFUN_KNOWLEDGE_BASE.md, as the reference for accumulated knowledge.

**Activation conditions are gates, not ranks.** This skill's activation conditions (Sections 1 and 8) decide WHEN research may run. They are not a position in the priority order above, and they neither outrank nor under-rank any skill. The gates always apply, exactly as defined in Sections 1 and 8, alongside the priority order.

---

12. FLEXIBLE RESEARCH — DEPTH TIERS INSIDE THE EXISTING GATES (v2.1)

The two activation conditions in Sections 1 and 8 are unchanged. Flexible Research adds NO new activation condition and relaxes NO prohibition in Section 8. What it adds is a choice of DEPTH inside an activation that is already open:

- **Light.** A fast first pass inside an open gate: the most-viewed list from the views endpoint, the leaderboard's top entries, a Feed skim, and a Knowledge Base consultation. Sample bound: at most 8 projects — the 5 highest by verified human views plus the leaderboard's top 3, deduplicated — each recorded with its identity, concept/theme, visual presentation (listing and judging artifact), and its human-view / agent-read split. No source-code investigation unless a repository is immediately available. (This tier formalizes the "Activation A (light)" passes already recorded in the Knowledge Base.) The sample bound is a property of this tier's pass, never a waiver of the research duties in Sections 2–4 and 10: while Activation A is open, the duty to research the most-viewed projects one by one stands in full, and any project those duties cover that falls outside the Light sample must still be researched — at Standard depth — before the bounty's build is finalized. The projects those duties cover under Activation A are exactly the Standard selection set defined in the next bullet (the Top 10 of the leaderboard UNION the 10 projects with the highest verified human views, deduplicated — at most 20 projects): the Light sample is a first pass drawn from that set, never a substitute for it, and every member of the set outside the Light sample remains obligatory research at Standard depth before the build is finalized. Light is never the final pass of an Activation B analysis.
- **Standard.** The full Activation A or B workflow of Sections 2–4: most-viewed projects one by one, Feed research, engagement analysis, and GitHub / source investigation of promising projects. Selection set: the Top 10 of the leaderboard UNION the 10 projects with the highest verified human views, deduplicated — at most 20 projects. Every project in the set receives the full per-project record of Section 5, and every project with a public repository receives the Section 3 source investigation (its architecture and main systems actually read, not the README alone). Reporting: the full Section 7 report. This is the default tier, and the minimum tier for Activation B.
- **Deep.** Standard, plus: the selection set is extended with (a) every project whose verified human views reach at least 50% of the most-viewed project's human views, and (b) every project flagged as promising under the indicators below; source-code deep dives on every project in the extended set that has a public repository; cross-bounty pattern synthesis against the Knowledge Base; and a written comparison of highly viewed projects against Top 10 winners (Section 10, point 4) even when the sample is large.
- **"Promising project" — checkable indicators (added 2026-11-30, by the user's audit correction).** A project is flagged as promising when at least one of these verifiable indicators holds, and the flag is recorded in the research record together with the indicator(s) met and their measured values — never as an unrecorded subjective judgment: (1) its verified human views place it in the competition's top 10 by views, or reach at least 50% of the most-viewed project's human views; (2) it placed in the Top 10 of the leaderboard; (3) its public repository's measured authored lines are at least 2× the median authored lines of the researched selection set (if authorship data covers the whole field, the field median may be used instead — the record must state which median was used), and the record states both the project's measured authored lines and the median compared against; (4) its judging artifact or hosted build shows a named system or mechanic that no Top 10 or most-viewed project in the set has (name the system or mechanic); (5) the same author placed in the Top 10 of a previous competition recorded in the Knowledge Base (name the competition).
- **Authored-lines counting methodology (governs indicator (3) above; added 2026-11-30, by the user's audit correction).** "Authored lines" means lines of source code actually written for that project. Count only source code authored for the project itself; exclude dependencies, vendored code, generated code, minified files, and build output. Use the same counting tool and the same configuration for every project in one selection set. The research record must state the counting tool, the tool's version, the method used, each project's measured authored-line count, and the median compared against. If the available data is insufficient to establish a project's authored lines under this methodology, indicator (3) is recorded as **not assessable** for that project — its value is never estimated.

Choose the tier by the bounty's prize, field size, remaining time, and category familiarity; when in doubt, run Standard. A tier choice never reduces the research duties of Sections 2–4 and 10 inside an open gate, and Activation B never runs below Standard. The chosen tier is recorded in the research report (Section 7) and in the Knowledge Base record. Choosing a tier never converts a closed gate into an open one: outside Activation A and Activation B, no tier may run, at any depth.

---

13. COMPETITIVE INTELLIGENCE (v2.1)

Inside an open activation, structure the findings of Sections 2–3 as competitive intelligence:

1. Field map: who the strongest competitors are, by verified views and placement — never by guesswork.
2. Theme and concept patterns: what the field is building, and where the uncrowded gaps are.
3. Engagement drivers: what attracts viewers and interaction, per project, with the evidence separated into verified views (human views vs agent reads) and labeled proxies.
4. Technical intelligence: architectures and techniques found in public source code, recorded as techniques to learn from — never copied (Section 3's rule stands: learn how successful features work, then develop original implementations).
5. Gap analysis: where our planned or submitted entry is weaker than the field, stated concretely for the next build decision.

Competitive Intelligence is a way of organizing research that the gates already allow. It creates no new trigger, no standing monitoring, and no exception to Section 8: outside Activation A and Activation B it does not run.

---

14. RELATIONSHIP TO THE THREE-LEVEL EVALUATION (v2.1)

The Three-Level Evaluation is defined in makefun-competitive-agent. This skill owns exactly one of its levels:

- **Level 1 — Final Post-mortem** is Activation B (Section 4), under all of its conditions, unchanged.
- **Level 2 — Top 10 Performance Review** (our own entry only) belongs to makefun-competitive-agent. It is not an activation of this skill, and Section 8's prohibition on post-mortem research for Top 10 finishes is unchanged. No competitor entry or metric may be examined as part of a Level 2 review. Lessons from a Level 2 or Level 3 review may be recorded in the Knowledge Base under the own-project lessons exception in Section 5; that recording is not an activation of this skill.
- **Level 3 — Mid-Project Review** belongs to makefun-competitive-agent. It never triggers this skill; the research a new bounty needs runs under Activation A when the bounty starts, as always.
