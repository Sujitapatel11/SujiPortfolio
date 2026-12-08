# SujiPortfolio visual upgrade and duplicate audit

Date: 2026-12-08
Audit base: `audit/recruiter-first-portfolio-20261207` (PR #37 head)
Implementation branch: `feat/sujiportfolio-premium-motion-20261208`

## Scope and safety

This audit targets the public React portfolio only. Existing content, project facts, routes, Ask Suji, admin access, backend APIs, database, deployment configuration, and project business logic must remain unchanged. Visual enhancements are additive. No production deployment or merge is part of this work.

## Existing foundations to reuse

- React 18, Tailwind CSS, Framer Motion, GSAP, Three.js, React Three Fiber, Drei, and postprocessing are already dependencies in `frontend/package.json`.
- The public page is assembled in `frontend/src/App.jsx`.
- The current hero is `Hero.jsx`, with the portrait / workspace switch and `WorkspaceScene.jsx`.
- The current muted-plum / lavender design tokens and reduced-motion rules live in `frontend/src/index.css`.
- Projects already use animated cards, preview tabs, case-study content, expandable notes, and project-specific preview components.
- Skills already has a draggable 3D-style carousel.
- Stats and Experience already use Framer Motion reveal animations.

The implementation should enhance these existing elements instead of creating parallel sections or installing more animation packages.

## Duplicate / redundancy findings

### Resolved: duplicated skills data model

- `skillsData.js` is now the canonical source for category metadata and the detailed `skillsList` records.
- `skillOverviewCategories` is derived from those same records for the About overview; it is not separately maintained data.
- `portfolio.js` no longer exports a second `skillCategories` array.
- `Skills.jsx` retains the interactive filter / carousel; `About.jsx` now renders the same canonical technologies with their existing icon and brand colour.
- The About overview now reflects all seven canonical categories. Skills that previously existed only in the About-only list (for example generic NLP / LLM Integration labels) are no longer independently asserted; add them to the canonical list only when they represent concrete, supportable skills.

This is a data-model cleanup, not a deletion of the Skills section or a visual redesign.

### Likely orphaned 3D prototype group — verify before deletion

The active public `App.jsx` on the audit base imports `Hero`, `Stats`, `About`, `Skills`, `Projects`, `Experience`, `Contact`, and `Footer`. It does not import the old immersive scene components.

Potentially orphaned files / group:
- `components/HeroCanvas.jsx`
- `components/SceneCanvas.jsx`
- `components/UIOverlay.jsx`
- `components/AvatarCore.jsx`
- `lib/JourneyController.jsx`
- `lib/cameraPath.js`
- `data/zones.js`
- `scenes/*`
- `lib/faceMesh.js` (used by AvatarCore)

The group has internal dependencies (for example, AvatarCore is used by the older scene prototype), so treat it as one legacy experiment. It is not safe to delete individual files based only on the public App entry point. Check dynamic imports, tests, routes, and any alternate entry points first.

### Likely inactive public section

- `components/EngineeringLab.jsx` uses `engineeringTopics` from `portfolio.js`.
- The PR #37 public `App.jsx` does not import EngineeringLab.
- The component contains an architecture overview diagram, but the recruiter-first PR intentionally removed this section from the public landing flow.

Do not reinsert the section automatically. If the diagram is desired later, place a project-specific, source-accurate architecture visual inside the relevant case study rather than restoring the entire old section.

### Styling overlap to review

- `.glow-card` and `.surface-card` both provide card surfaces, borders, shadows, and hover treatment. They are similar but not identical; inspect usages before merging.
- `.section-label` is declared in more than one CSS layer / block. The later declaration appears to refine letter spacing, so consolidate carefully.
- There are two reduced-motion media blocks: one global rule and one hero-cube-specific rule. These have different scopes and should not be removed as duplicates without combining their declarations.
- `.text-gradient` and `.text-gradient-purple` intentionally share a compatibility selector; preserve compatibility unless all usages are migrated.

### Not considered duplicates

- `react-icons` and `lucide-react` serve different existing icon usages. Removing either would be a broad refactor.
- Project preview components are intentionally project-specific and should not be collapsed into one generic preview.
- `WorkspaceScene.jsx` is the active 2D workspace illustration; it is not interchangeable with the legacy WebGL avatar.

## Functional / privacy issue spotted

On the audited PR #37 base, `Navbar.jsx` contains hard-coded phone-number text in WhatsApp / Call title attributes, while the current `personalInfo` object in `portfolio.js` does not define the referenced `whatsapp` and `phoneCall` fields. This can expose a number in the DOM and leave those links without valid destinations. Fix this separately with a privacy-preserving contact-link approach; do not expose the number in visible text, title, or aria-label.

### Active portfolio versus legacy 3D prototype

The distinction is about which code is actually rendered by the public website—not which files look newer.

**Active public portfolio**
- `frontend/src/App.jsx` defines the live route `/` and renders `Navbar`, `Hero`, `Stats`, `About`, `Skills`, `Projects`, `Experience`, `Contact`, and `Footer`.
- The active hero is `components/Hero.jsx`, which uses the workspace / portrait presentation and CSS depth treatment.
- `components/WorkspaceScene.jsx` is the current workspace illustration. It is an SVG / DOM visual, not the old full-screen WebGL world.
- This is the implementation that should be enhanced and preserved.

**Legacy immersive prototype**
- `components/SceneCanvas.jsx` is a separate full-screen Three.js / React Three Fiber experience with six zones: Origin, Workshop, AI Lab, Gallery, Office, and Contact.
- `components/UIOverlay.jsx`, `lib/JourneyController.jsx`, `lib/cameraPath.js`, `data/zones.js`, and `scenes/*` support that separate six-zone experience.
- Repository code-reference search shows the SceneCanvas / UIOverlay / JourneyController / cameraPath group only references itself internally and is not imported by the active `App.jsx` route. README references to the old zones are documentation, not runtime usage.
- `components/HeroCanvas.jsx` is another separate avatar Canvas. Its only code-search reference is its own file; it is not the active hero. It imports `AvatarCore.jsx`.
- `AvatarCore.jsx` is also imported by `scenes/Origin.jsx`, so it belongs to the legacy prototype dependency group.

**Recommendation**
Treat the immersive world and standalone avatar canvas as archived experiments, not as active portfolio features. Do not mix their old navigation, global wheel/touch handlers, styling, or scene code into the public page. For now, keep the files in the repository and mark them as legacy; deleting them is a separate cleanup after a full dependency and history review. The new premium hero should be a small optional visual integrated into the existing `Hero.jsx`, not a revival of the six-zone world.

## Visual enhancement plan

Add / refine the following in the public portfolio while preserving all existing copy and behavior:
1. Optional lazy-loaded 3D hero view (do not replace portrait or workspace views).
2. Low-poly / metallic plum 3D object with slow motion and pointer response.
3. Floating orbital ring accents.
4. Sparse particle field.
5. Hero pointer parallax.
6. Hero spotlight.
7. Headline reveal while retaining the original text and heading semantics.
8. Desktop-only custom cursor follower.
9. Contextual cursor labels on project previews.
10. Magnetic primary CTA interaction.
11. Project-card spotlight.
12. Subtle 3D project-card hover depth.
13. Project preview mask / image reveal.
14. Refine the existing Skills carousel rather than adding another carousel.
15. Keep existing scroll reveals and refine their stagger only where needed.
16. Animate numeric stats without changing their values or inventing metrics.
17. Draw the existing Experience timeline line on reveal.
18. Maintain responsive, touch, keyboard, and reduced-motion fallbacks.

## Validation required before merge

- Frontend production build.
- Existing backend / companion tests remain unaffected.
- Browser QA on desktop and mobile.
- Verify light and dark themes.
- Verify keyboard navigation and focus visibility.
- Verify reduced-motion mode and no-hover / touch behavior.
- Verify no WebGL failure breaks the hero; the original portrait and workspace views must remain available.
- Verify no new external asset request is required for the 3D fallback.
- Confirm no changes to backend, database, admin, Ask Suji, Hey Suji, deployment, or project facts.
- Review all suspected duplicate files before any deletion.
