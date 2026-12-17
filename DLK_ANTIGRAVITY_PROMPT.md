# DLK Redesign: Antigravity Prompt Pack

Everything you paste into Antigravity lives in this file. The specification lives in `DLK_SOURCE_OF_TRUTH.md`; progress lives in `DLK_PROGRESS_TRACKER.md`.

---

## 0. Setup (do this once)

1. Create an empty folder, e.g. `dlk-redesign/`.
2. Put these in the folder root:
   - `DLK_SOURCE_OF_TRUTH.md`
   - `DLK_ANTIGRAVITY_PROMPT.md` (this file)
   - `DLK_PROGRESS_TRACKER.md`
   - `reference/homepage-mockup.png`
3. Open the folder as a workspace in Antigravity.
4. If your Antigravity build has a Rules or workspace-instructions panel, paste the **Standing rules** block (section 2) there so every agent session inherits it. If it doesn't, the kickoff prompt already contains them.
5. Make sure Node.js (current LTS) and npm are installed.
6. Start a new agent conversation and paste the **Kickoff prompt** (section 1).
7. After each phase: review in the browser, then send **Next phase** (section 3).

If Antigravity offers a Planning mode, use it for Phases 0, 2, 3, 6 and 8 (structural work). A faster mode is fine for small fixes and polish.

---

## 1. Kickoff prompt (paste once, at the start)

```text
You are the lead front-end engineer and designer on the DLK Clothing Signatures website redesign (dlk.com.ng).

STEP 1: READ, in this order, completely:
  1. DLK_SOURCE_OF_TRUTH.md
  2. DLK_PROGRESS_TRACKER.md
  3. View the image reference/homepage-mockup.png

STEP 2: Confirm back to me in under 12 lines:
  - what you are building and for whom
  - the stack (decision D1) and the design direction in one sentence
  - the list of OPEN questions in section 14 of the Source of Truth that block Phase 0 or Phase 1 (if none, say so)
  - which phase you will start with

STEP 3: Wait for me to say "Start Phase 0" before writing any code.

HOW YOU WORK (applies to the whole project)
- One phase at a time. Never begin the next phase until I say "Next phase".
- Before coding a phase, post a short plan: files you will create or change, and any assumption. If something is marked OPEN or is ambiguous, ask me. Do not guess.
- The Source of Truth wins over your own preferences and over the mockup's garbled text. The mockup is a layout and mood reference only.
- Do not invent business facts: phone numbers, addresses, certifications, clients, statistics, prices, testimonials, delivery coverage. Use only what is in section 3 of the Source of Truth. Where something is missing, write a clearly marked `TODO(owner): ...` and add it to the tracker's "Needs from owner" list.
- Never ship the mockup's photos. Use the ImagePlaceholder component for every image slot until real files exist in public/images.
- No hard-coded colours, fonts or spacing in components. Use the design tokens.
- After every phase: update DLK_PROGRESS_TRACKER.md (tick tasks, set the phase status, add a dated line to the Change log, record decisions and blockers).

DEFINITION OF DONE FOR EVERY PHASE
  [ ] npm run typecheck, npm run lint and npm run build all pass with no errors
  [ ] No console errors or hydration warnings when the dev server runs
  [ ] Checked at 390px, 768px and 1440px wide (use the built-in browser and screenshots if available)
  [ ] Keyboard-only walkthrough works (tab order, visible focus, menus open and close with keyboard)
  [ ] Tracker updated
  [ ] You post a phase report in this exact format:

      PHASE REPORT
      Phase: <number and name>
      Done: <bullets of what now works>
      Files: <new or changed files, grouped>
      Assumptions: <anything you decided that I should confirm>
      Deviations from the mockup/spec: <or "none">
      Needs from owner: <or "none">
      How to check it: <URL(s) and exact steps>
      Next phase: <name>

Reply now with STEP 2 only.
```

---

## 2. Standing rules (paste into Antigravity Rules, if available)

```text
PROJECT: DLK Clothing Signatures website redesign.
ALWAYS read DLK_SOURCE_OF_TRUTH.md and DLK_PROGRESS_TRACKER.md before starting work in a new session.

1. Stack: Next.js (App Router) + TypeScript (strict) + Tailwind CSS. Server components by default; add "use client" only for interactive islands.
2. One phase at a time, in tracker order. Do not start the next phase until the user says "Next phase".
3. Source of Truth wins over the mockup and over your assumptions. Ask about anything marked OPEN.
4. Never invent business facts, certifications, prices, clients or statistics. Use TODO(owner) markers and log them in the tracker.
5. Never ship the mockup's AI-generated photos. Use ImagePlaceholder for all image slots.
6. Design: sharp rectangles (radius 0), flat colour fields, 1px lines, no shadows, no gradient decoration other than the image overlays specified. Colours, type and spacing come from tokens only.
7. Motion: only the single hero load animation plus hover/open/expand responses. No scroll-triggered fade-ins. Respect prefers-reduced-motion.
8. Copy: sentence case for body copy and product names; uppercase only for nav, buttons, section titles and tags as specified. Buttons name their action.
9. Accessibility: WCAG 2.2 AA, visible focus, 44px touch targets, labelled form fields, meaningful alt text.
10. Performance: mobile-first, next/image with sizes on every image, no unnecessary client JS, no new heavy dependencies without asking.
11. URLs: keep the live site's URL structure (Source of Truth section 7). Do not rename category or product slugs.
12. Keep components under about 150 lines; split when larger. No `any` without a comment explaining why.
13. After every phase update DLK_PROGRESS_TRACKER.md and post a PHASE REPORT.
14. If the build, lint or typecheck fails, fix it before reporting the phase as done.
```

---

## 3. Prompts you will reuse

### Start a phase
```text
Start Phase <N>. Post your plan first (files and assumptions), then build it, then post the PHASE REPORT.
```

### Move on
```text
Phase <N> approved. Next phase.
```

### Visual comparison against the mockup (use after Phases 4, 5 and 6)
```text
Open the running site in the browser and screenshot the homepage at 1440px and 390px. Compare each section, top to bottom, against reference/homepage-mockup.png. Produce a table: Section | Matches? | Difference | Fix. Ignore the mockup's garbled text and its photos; judge layout, proportions, spacing, colour, type weight and alignment. Then fix every difference you listed, re-screenshot, and update the table.
```

### Fix a specific problem
```text
Problem: <describe what's wrong, the page, and the screen width>.
Find the cause first and tell me in one or two sentences. Then fix it without changing anything unrelated, run typecheck, lint and build, and tell me which files changed.
```

### Drift check (use if the result starts to look generic)
```text
Re-read DLK_SOURCE_OF_TRUTH.md sections 4 and 5. List every place in the current code where we deviate from them (colours, type, radius, shadows, motion, copy, link targets). Fix each deviation. Do not add features.
```

### Fill in owner answers
```text
The owner answered these open questions: <paste answers>. Update DLK_SOURCE_OF_TRUTH.md (section 2 decisions and section 14), update the tracker, then apply the answers in code. List the files you changed.
```

### Swap in real images
```text
Real images were added to public/images and public/brand using the slot names in Source of Truth section 10. Replace ImagePlaceholder with real images wherever a file exists, set correct width, height, sizes and alt text, mark the hero image priority, and check that LCP is still under 2.5s on a throttled mobile profile. Report any slot that is still missing.
```

### Final audit (Phase 10)
```text
Run a full audit against Source of Truth section 12: Lighthouse (mobile) on /, /shop, one category page and one product page; axe or equivalent accessibility scan; broken-link check; confirm every live URL in section 7 resolves or 301-redirects. Give me a table of results and fix everything below target.
```

---

## 4. If something goes wrong

| Symptom | What to send |
|---------|--------------|
| Agent starts building several phases at once | `Stop. Revert to the end of Phase <N>. We work one phase at a time.` |
| Agent invents copy or facts | `Remove invented facts. Use only Source of Truth section 3 and mark gaps with TODO(owner).` |
| Design looks generic or "template-like" | Use the **Drift check** prompt |
| Page is heavy or slow | `Audit page weight and client JS on /. Convert anything that doesn't need interactivity to server components, compress and resize images, and report before/after numbers.` |
| Context gets long and the agent forgets rules | Open a new conversation, paste the **Standing rules** block, then say `Read the tracker and continue with the next unchecked task.` |
