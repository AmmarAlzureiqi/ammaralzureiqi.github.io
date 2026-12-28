# Design direction (2026-10-22)

## Why the previous version read as amateur
- Everything was a card. A bento grid of same-weight bordered, shadowed boxes means nothing leads; the eye has nowhere to start.
- Tiny uppercase labels, muted text everywhere, pill badges on every block: decoration standing in for hierarchy.
- Effects doing the talking: cursor spotlight, scroll-reveal (content invisible until scrolled), force-directed skills graph.
- Four thin pages, so a recruiter had to click around to get the whole picture.

## Direction: an engineer's technical document
Calm, typographic, warm. It should read like a well-written design doc or a good engineering blog, not a template or a frontend showcase.

- **Typography carries the hierarchy.** Newsreader (serif) for the name and headings, DM Sans for body text, Geist Mono for metadata (dates, labels, stacks).
- **Rules, not boxes.** Sections are separated by a mono label and a hairline rule. Cards are used only for the architecture diagrams.
- **One page.** Everything a recruiter needs in one scroll: intro → experience → projects → learning → skills → education → contact. Old URLs (/experience/, /projects/, /about/) redirect to the matching section.
- **Two-column rows.** Dates and labels sit in a narrow left column (mono); content sits in the right. Collapses to one column on phones.
- **Diagrams are the visual interest.** The architecture diagrams for my own projects are the only "graphics", because they show how I think.
- **Motion is minimal.** A short fade-in on load, link underlines, the typing line. Nothing hides content.

## IA
```mermaid
flowchart TD
  H[Intro + at a glance] --> E[Experience]
  E --> P[Projects with diagrams]
  P --> L[Currently going deeper on]
  L --> S[Skills]
  S --> Ed[Education]
  Ed --> C[Contact]
```
Header anchors: Experience · Projects · About (learning, skills, education) · theme toggle.

## Tokens
Warm paper / warm ink, one accent (burnt sienna). Light: background `hsl(40 33% 97%)`, text `hsl(25 20% 12%)`, muted `hsl(25 8% 38%)`, rule `hsl(30 15% 86%)`, accent `hsl(18 60% 40%)`. Dark: background `hsl(25 15% 7%)`, text `hsl(35 20% 90%)`, muted `hsl(30 8% 64%)`, rule `hsl(25 8% 18%)`, accent `hsl(22 62% 64%)`. Body text ≥ 4.5:1 in both themes.

## Removed in this pass
Skills graph (and d3-force), spotlight cards, clay shadows, scroll-reveal, badge pills, the separate Experience/Projects/About pages.

---

## Revision 2 (2026-10-22): status dashboard
Ammar found the one-page document version bland and asked to try the "status dashboard" direction (other options, "living diagram" and "bold editorial", kept in reserve).

- **Home is a calm ops dashboard:** panels with a mono header strip (label + meta) on a faint dot-grid canvas. Overview, Now, Building, Learning, Focus up top; Experience, Projects, About (skills, education), Contact below.
- **Status dots carry meaning, not decoration:** sage = in role, amber = building / active development, slate = learning. Only the "Now" dot pulses. **No fake data:** no sparklines, gauges, or percentages.
- **Case-study pages** at `/projects/<slug>/` with summary, details, architecture diagram, and what I built. Home project cards link to them.
- Sans (DM Sans) for headings and body, Geist Mono for labels and chips; the serif was dropped.
- Width widened to `max-w-6xl` for the panel grid.
- **Light mode is the default** (toggle choice persists).

---

## Revision 3 (2026-11-30): exploring "Courtyard of geometry" — not approved yet
Ammar wants a revamp inspired by lettra.dev (immersive Three.js scenes with text living in them, via the Lettra library), with akoder.xyz as a reference for compact content. Not a copy of either: lettra.dev's art and brand are JOYCO's.

- **Concept:** one courtyard over one day; scroll moves morning → evening. Islamic geometric patterns generated in shaders (no illustration needed); sunlight through a mashrabiya casts the 8-point-star lattice onto the walls, floor and the name.
- **Scenes (proposed):** 1 Morning: the screen (name in Lettra, role line in HTML) · 2 Noon: the pattern constructs itself (Einstein quote, about, skills) · 3 Afternoon: tiled floor (projects, compact list) · 4 Evening: dusk (Umar's "Learn before you lead" — Arabic in HTML, English below; contact).
- **Quote sourcing:** Einstein, 1935 NYT letter on Emmy Noether; Umar "تفقهوا قبل أن تسودوا" in Sahih al-Bukhari (Book of Knowledge). Lettra cannot render Arabic (no shaping/bidi), so Arabic is always HTML.
- **Spike (2026-11-30):** throwaway prototype of scene 1 built outside the repo (Vite + three 0.186.1 + lettra 0.3.0, Newsreader 500 baked to MSDF). Result: works on WebGPU and the WebGL2 fallback; light patterns, raymarched light shafts, cursor-driven sun, wipe reveal of the name. Open: portrait/mobile framing (name clips), real-device frame rate, scenes 2–4 untested. Next: Ammar's feedback, then a written spec.
- **Verdict (2026-11-30): rejected.** Ammar: lettra.dev is "way better, better vibe, better done". The procedural beige room lacked what makes the reference work: painted art, rich colour, living motion. Courtyard concept dropped; next direction to be chosen.

---

## Revision 4 (2026-12-01): compact profile + one signature hero visual — exploring
After rejecting the illustrated route as overkill, Ammar pointed at rmoon.me, raviraghul.me and akoder.xyz. Direction: akoder's compact column, raviraghul's living profile details (no phone number, no unlock intro), rmoon's single hero visual and floating pill nav.

- **Round 1 (4 hero mockups):** dot portrait, dotted globe, name in dots, ASCII banner. Ammar: "really cool"; liked the ASCII banner most but not the "AA" initials.
- **Round 2 (16 mockups by interest):** ocean, mountains/nature, space, Pandora-style glow, cars, a One Piece–inspired sea chart (mood only, no IP), kinetic type. Detail levels from very low to high.
- **Round 3 (ASCII refined):** finer cells, name as dense solid ASCII (two lines at card width, one line on a wide hero), over soft animated mesh gradients inspired by openai.com/codex (cool lavender, warm dusk, deep night), a message variant ("learn before you lead"), and crisp type over an ASCII stream.
- Mockups live in `.claude-runs/hero-gallery/` (gitignored; moved there 2026-12-02 after the session scratchpad was wiped), served via `.claude/launch.json` → `hero-gallery`. Next: Ammar picks a hero (or combination), then the spec.
- **Round 3 feedback (2026-12-02):** the ASCII effects fell well short of Codex. The name drawn in characters looked ugly, the large glowing cursor circle spoiled the elegance, and the moving diagonal stream band looked bad. Kept: "Ringed planet" (chosen as the hero, but with no cursor tilt) and "Dot swell" (explore further). Saved for other pages or components: bioluminescent garden, rev counter, horizon live time, topographic map. Asked for: actual One Piece references and Japanese-style scenes.
- **Round 4 (2026-12-02, `round4.html`):**
  - **Heroes:** the name is always set as real type over a slowly drifting painterly "silk" gradient (a WebGL domain-warped noise shader; lavender, warm and night palettes). The cursor effect follows Codex: a thin trail of small characters (`> = - _ o`) that fades within about a second. There is no glow circle and no permanent band. The ringed planet appears as a hero on night silk and on light silk, at a fixed tilt.
  - **Dot swell variants:** wave interference (the cursor adds a source), moonlit glitter, concentric rings, etched strokes, sunset palette.
  - **One Piece nods:** original drawings, with no characters or logos — a straw hat adrift on the swell, a glass log-pose compass that points at the cursor, and a wanted poster with the name (placeholder photo).
  - **Japanese style:** sakura and Fuji on washi, ink mountains in mist, a seigaiha wave pattern, a torii at dusk with lanterns, wind and blade (a wandering-swordsman mood, with no game character), and a dojo shoji with bamboo shadows.
- **Round 4 feedback (2026-12-03):**
  - **Heroes:** A/B (silk plus cursor trail) are the favourites, but the colours are too vibrant. Ammar wants a grayscale, minimal version, and a trail that lingers like water. The role line "MLOps / AIOps" may not be the right label; he suggested "AI infra" / "agentic", but it must be accurate. He'd like the ringed planet worked in, maybe in another colour, and possibly a straw hat with the planet.
  - **Sea:** keep moonlit glitter and concentric. Keep interference, but its hover ripple was "disgusting", so the interaction needs replacing; it could serve as a footer. Drop etched and sunset.
  - **One Piece cards:** all dropped.
  - **Japanese:** keep wind & blade (incorporate it somewhere) and ink mountains (more detail). Drop Fuji, torii, seigaiha and shoji.
  - **Components:** wanted for other pages — the bioluminescent garden, the rev counter, and possibly another car piece.
- **Round 5 (2026-12-03, `round5.html`):**
  - **Heroes:** (A) graphite silk; (B) near-black silk with a champagne planet; (C) the planet as a straw hat — a dotted straw crown and brim with a red band, the brim still orbiting; (D) a wind hero in ink on paper, where dragging cuts a slash and the wind parts around it.
  - **Water trail:** the cursor feeds a small wave simulation on the character grid, so ripples spread out and a wake fades over about 2–3 s.
  - **Role-line options shown:** "Software engineer · AI infrastructure", "AI infrastructure & agentic systems", "Software engineer · AI infrastructure & agents". Not decided; it needs to be accurate.
  - **Sea:** interference as a footer, with drifting sources and a cursor that is a soft light instead of a ripple. Moonlit glitter and concentric are unchanged.
  - **Japanese:** ink mountains with brush texture, pines, moon, mist, boat and birds. Wind & blade with mixed stroke weights, leaves, bending grass, and a lingering slash.
  - **Components:** the garden and rev counter unchanged, plus a new "mountain pass, long exposure" (headlight and tail-light streaks on hairpin bends).
- **Round 5 feedback (2026-12-03):** go with the **Wind** hero, in light and dark versions with an easy toggle; light is the default for now. The sea works as a pleasant footer, but should be more dynamic and ripply. Find a fun place for the rev counter.
- **Round 6 (2026-12-03, `round6.html`, a full-page mock):**
  - **Layout:** floating pill nav with a theme toggle (light by default; the choice is remembered in the browser). Full-screen wind hero, then a compact column with About, Work, Off the clock and a quote, then the sea footer.
  - **Content:** copied from `lib/site.ts` and `lib/content.ts`.
  - **Role line:** "Software engineer · ML infrastructure & agentic AI", matching the existing site description.
  - **Rev counter:** in "Off the clock". The needle follows scroll speed, which is honest rather than fake data. Hover revs it, holding it hits the redline, and shift lights blink near the limit.
  - **Sea footer:** slowly drifting interference plus random raindrop ripples. Moving the cursor leaves faint drops; clicking drops a pebble. Distant rows fade to avoid moiré.
- **Round 6 feedback (2026-12-03):** drop the grass under the hero (done). Make the larger pieces look like leaves (done: real leaf shapes with veins, on their own layer so they don't smear). The "Off the clock" section is poor. Question raised: should everything be one scroll, or separate pages? Ammar asked for research into what strong portfolio sites include, by content, not styling.
- **Content research (2026-12-03), 10 sites:** akoder.xyz, rmoon.me, raviraghul.me, eugeneyan.com, huyenchip.com, hamel.dev, leerob.com, brittanychiang.com, rauno.me, antfu.me.
  - **Structure:** 7 are multi-page with a thin home hub; 3 are a single long scroll with optional subpages.
  - **Table stakes:** a one-line identity plus current role, a project list (or writing standing in for it), contact, socials, and an experience history.
  - **Common extras:** one or two genuine personal lines (not a separate section), a stack/tools list, writing or notes, books/reading, education.
  - **Ideas worth borrowing:**
    - A role label per project (Creator / Lead / Contributor) with links to a write-up (hamel).
    - An archive table with a "made at" column (brittanychiang).
    - Stack items linked to the projects that use them (raviraghul).
    - A /uses page with opinions (antfu).
    - A "what I believe" or "how I can help" page (leerob, eugeneyan).
    - Side projects framed as "micro tools" (huyenchip).
  - **Personal content works when it's specific and short:** e.g. Brittany Chiang's single line, Eugene Yan's one paragraph.
- **Proposed structure (not approved):**
  - **Home:** the wind hero, a short intro, Now (role / building / learning), 3 selected projects, latest notes (if any), and the sea footer with contact.
  - **/work:** case studies plus an archive table with a "made at" column.
  - **/about:** a longer bio; an experience timeline (keep the day job to "MLOps / AIOps @ Mobility Global" only); education; stack grouped by layer; the personal paragraph; the quote.
  - **Optional later:** /notes (learning notes on LLMs and agents) and /uses.
  - **"Off the clock":** dissolves into a specific paragraph on /about.
  - **Rev counter:** moves to the 404 page — the needle pinned in the redline, with a "back home" link.
- **v7 (2026-12-03, `.claude-runs/hero-gallery/v7/`):** a multi-page mock of the new edition.
  - **Pages:**
    - **Home:** wind hero, intro, Now, three selected projects, notes.
    - **Work:** own projects, client work, and an archive table.
    - **Notes:** a planned list.
    - **About:** bio, experience, stack, "Off the clock" with the LS1 tach, and the quote.
    - **404:** the tach bouncing off the limiter.
  - **Shared across pages:** nav with a theme toggle, the sea footer, and a short wind band at the top of each inner page.
  - **Content sources:** local project docs, `lib/content.ts` and public GitHub repos.
  - **Rules held:** the day job appears only as the title line; private repos are described but not linked; certifications are not listed (Ammar: corny).
  - **Highlighted in the mock for Ammar to confirm:** the Ironman line, the FR-S/LS1 line, and the tasmi description.
- **v7 feedback (2026-12-04):** too much corny copy.
  - **Removed:** the Now list (Work / Building / Learning / Training), CensusX.ai everywhere, the About stack list, the "Off the clock" section and its tach, and the notes drawn from the learning list.
  - **Moved:** the Einstein quote to the home page.
  - **Replaced:** Atlas takes CensusX's place in Selected work.
  - **Kept:** the tach lives only on the 404 page.
- **v7 feedback (2026-12-22):**
  - **Hero:** the wind hero is out; the hero is now water. One ripple simulation (damped 2D wave equation plus a slow swell) with three looks to choose from: `surface` (lit ripples), `caustics` (light on a pool floor, the default) and `contours` (topographic lines). The cursor leaves a wake and a click drops a stone. Inner-page bands use the same water.
  - **Removed:** tasmi (from Work and Notes), the archive table, and the link and arrow on Arqam (it was the only client card that linked out).
  - **RetailPulse stays,** reframed as edge vision inference (INT8 detector on a Pi, events not video, OTA model rollout, drift alerts). The repo still has to be reworked to match.
  - **Wellness Network card updated** to the current state: self-hosted Canvas live for about 450 students and staff, public site rebuilt, lecture publishing automated, custom SIS being built.
  - **Presentation:** projects are now case-study blocks: a kicker, a pitch, a system diagram, three stats, three engineering highlights, the stack and links. Clients are plain rows.
  - **Target framing:** Ammar asked for the projects to be written the way the industry would want them, and he'll adapt the projects to match. The pitches, diagrams and especially the numbers are targets, not facts yet: Minutes (~50× real time, per-step evals), Atlas (8+ parallel agents, MCP context, per-run traces), NoteFlow (hybrid retrieval, recall@5 eval), RetailPulse (INT8, 15 fps on a Pi 5, canary rollout). **Each claim must be true before the site ships.**
- **Project presentation, redone (2026-12-22):** Ammar rejected the case-study blocks (diagram, stats grid, bullets, stack) on the Work page as overwhelming. The designer agent built three directions (`work-a` Index, `work-b` Plates, `work-c` Ledger).
  - **Chosen:** A for the Work page, with B's drawings moved to the top of each project page.
  - **Work page:** an index. Each project row has a small drawing, its name, the year and one line. Client work is plain text rows.
  - **Project pages:** `case-minutes`, `case-atlas`, `case-noteflow` and `case-retailpulse`. Each has the drawing, an opening paragraph, facts, how it works with the diagram, two numbers and three decisions.
  - **Home:** "Selected work" uses the same rows.
  - **The hero is being redone separately** through the design process.
- **Hero round 7 (2026-12-22), in `v7/`:** after "good start, keep exploring", B (helm) was deleted and three new heroes were added, with C upgraded. All are reachable from the mockbar (`hero-nav.js`).
  - **A2 Foundry** (`hero-a2.html` + `hero-a2.js`): an exploded isometric GPU inference node in SVG line art (chassis with a fan wall, a CPU and memory board, a tray of 8 finned accelerators with NVLink switches, and a ghosted perforated lid), wired by a ribbon cable to a console with READY/SERVE keys. It is built shut, opens up, and the fans spin up. Hovering a layer lifts it; clicking sends a request up the ribbon and lights a card in blue.
  - **D Cluster** (`hero-d.html` + `hero-d.js`, three 0.170.0 from jsdelivr): a clay Kubernetes cluster with a control plane, worker nodes, pods (sage = api, clay = batch, terracotta = model replicas) and an ingress ring. Requests arc to the replicas. A click is a traffic surge: replicas scale up, a node rises when slots run out, and calm scales it back down. The readout shows only the simulation's own state.
  - **E Harbour** (`hero-e.html` + `hero-e.js`): container ships leave harbour past a lighthouse on a headland, under painted cumulus mirrored in the sea. By night the moon is up and the beam turns. A click sends another ship out from behind the headland; hovering the lantern brightens it.
  - **Shared sky** (`hero-sky.js`): one fragment shader for the sky, cumulus built as puff heaps lit by sphere normals, and a sea with reflections and glitter. It also draws C's back sky and the cloud sea in front of the viaduct, replacing the cotton-ball clouds.
- **Hero round 3 (2026-12-22):**
  - **G, the painted valley, is the favourite.** Ammar wants it improved substantially:
    - a more cultured and unique train;
    - 3D depth and detail on the bridge and mountains;
    - more ambience;
    - clouds that are dynamic and better designed, not clumped.
  - **G2** is being built in three.js with a painterly render, with three looks: day, night and paper print.
  - **More concepts:** the four sketches on concepts-a (launch, observatory, orrery, loom) were called lame. A bolder set of six (concepts-b) is in progress, each noting where else on the site it could live.
  - **Third theme, "paper":** warm cream stock (#efe7d6), brown-black ink, a fine grain overlay and sienna as the accent. The nav button cycles light → dark → paper and shows the current theme. The water bands and the sea footer have paper palettes.
- **Water and wind retired (2026-12-22).** Ammar: the water and wind headers "need to go". Every page band, the home hero and the footer now use a shared engraved star chart (`initChart` in site.js):
  - curved declination circles with degree labels, dotted hour lines and engraved star glyphs, with a plate number in the margin;
  - the projects appear as constellations: hover traces and names one, click opens it;
  - the footer is the plate's horizon with a tick scale;
  - supports light, dark and paper.
  The home hero is temporary until the valley (G) is chosen and wired in. A full atlas-themed site test is being built separately in `hero-gallery/atlas/`.
- **Direction reset: "field manual" home (2026-12-22).** Ammar dropped the illustrated hero work (the valley and train, the star-chart vibe "awful and barely apparent") and asked for something straightforward, at the pace of poteto.fyi.
  - **No empty hero.** The first screen has:
    - a top bar with a monogram and Work count;
    - a chip, the serif name plus a mono handle in the accent, and a role line;
    - a dense lede with bold key phrases;
    - two buttons;
    - four stat cards.
  - **Project explorer:** a list on the left, and a detail panel on the right with the lede, flow diagram, two figures, facts and a case-study link.
  - Then a dark "design targets" band (these must be true before ship), client cards and a list of notes in progress.
  - **Look:** faint grid paper, Newsreader headings, Geist Mono labels and one rust accent, in light, dark and paper.
  - The previous home is kept as `v7/index-chart.html`. The other pages still need moving to this shell.
- **Correction (2026-12-22):** the poteto.fyi clone was rejected; the reference was for pacing only.
  - **Home** is back on our core (pill nav, Selected work rows, notes, quote) with a new hero:
    - copy on the left;
    - on the right, a framed engraved star chart (atlas test's `sky.js`), where the four projects are constellations with hover cards linking to them.
  - **Work starts right below**, with no empty full-screen hero.
  - **Inner pages:** each gets a serif title, a plate label, and an inset chart of that page's sky.
  - **Footer:** the northern horizon over Toronto.
  - **Removed:** the quick band chart (`initChart`).
- **Cartography without constellations (2026-12-22).** Ammar: no boxed chart in the hero, no projects as constellations, and the horizon footer was poor.
  - **Hero:** the real sky over Toronto at load time, frameless and full-bleed, fading in behind the copy. It has graticule, stars, Milky Way, ecliptic, in-field degree and hour labels, and an accent "Zenith, Toronto" mark.
  - **Inner pages:** frameless insets fading at the edges, with no figures.
  - **Footer:** a map neatline (graduated tick band) with the name, a north arrow with coordinates, and links. No canvas.
- **Plain again (2026-12-22).** Ammar: "ditch the cartography and other elements, keep things straightforward."
  - **Removed:** the sky chart, insets, plate labels and the neatline footer (`sky.js` and `atlas.css` deleted).
  - **Every page header** is type only: a serif name or title, an italic role line, and on Home the intro and links. Selected work follows directly.
  - **Footer:** one plain line, with the name · Toronto on the left and links on the right.
- **Content changes (2026-12-22):**
  - **NoteFlow removed** everywhere; a replacement project is to be chosen.
  - **The Wellness Network row renamed to IDA (Imam Development Academy).** It was the same platform under a stale name.
  - **Home:**
    - The role line is "Software Engineer, MLOps / AIOps @ Mobility Global" (current role only, per Ammar).
    - A Skills section with five rows, copied from the resume's Technical Skills.
  - **Waves (sea) footer restored** on every page.
  - **Old direction pages archived** to `v7/archive/`: work-a/b/c, hero-*, concepts-*. They held the stale tasmi, wind and client-card copy he kept running into.
  - **Open:** the skills list names tools from the day-job stack (EKS-era AWS, Istio, Triton). Ammar must confirm that's OK publicly before ship.
- **Closebook added (2026-12-22).** It's the first row on Home and Work, labelled "2026 · in progress", with its own case page (`case-closebook.html`) and a new line drawing. The page says "In development", and its numbers are labelled design targets. Per `career/STATUS.md` the repo isn't started, so this must stay labelled in progress until it's built.
- **Home refresh (2026-12-27):**
  - The quote no longer has an attribution.
  - Skills are regrouped around agents first: Agents & LLMs, Model serving, Platform, Observability, Security & policy, Languages. Every item is a public tool name Ammar uses. The site shows no internal cluster names, tenant teams, incidents or ticket IDs.
  - The intro now describes the consulting as hands-on, embedded work. The site doesn't call Ammar an FDE, because that isn't his title.
  - New planned note: "Running agents on Kubernetes".
- **Painted hero on Home (2026-12-27).** Inspired by a painterly landing page Ammar shared; we took the principle, not the layout.
  - A rounded panel holds a brushstroke landscape (sky, hills, treeline, water) drawn in code (`paint.js`). It's static and redraws when the theme changes (light, night, sepia).
  - On top: the large serif name, the role, pill buttons, and a floating Closebook "approval inbox" card that links to the case page. The card is an illustrative preview of an in-progress product.

### 2026-12-28 — Home hero toned down
Ammar: the painted panel and floating Closebook card copied the reference too closely and didn't fit. Removed the card, the full-bleed panel and the pill buttons. Home is back to the plain intro (serif name, italic role, lead, underlined text links). The painting survives only as a small strip under the intro: muted 40% toward the page background, with edges faded into the page so there's no box. Lesson: adapt a reference's mood in a small, quiet way; don't port its layout or components.
Follow-up the same day: the painting now fills the whole hero, edge to edge, behind the intro text. The fades are top and bottom only, and the colours are muted 55% toward the page background so the text stays readable.

### 2026-12-28 — Learning section on Home
Added a "Learning" list under Skills, using the same plain rows as Skills (no card). It has seven topics Ammar picked: serving agents at scale, model serving and optimization, evals and guardrails, agent memory and context, multi-agent orchestration, LLM observability and cost, and agent security. This replaces the old "Currently learning" list from `career/prompts/portfolio-update.md` (fine-tuning, CUDA and so on), which he says he isn't actually studying.
Trimmed the same day:
- **Skills is down to 6 rows.** Delivery and Security & governance are gone; Helm, Argo CD and Docker moved into Platform. Azure OpenAI, AWS WAF, PrivateLink, Grafana Alloy, ClickHouse, Kubecost and "evals and guardrails" are cut. LangChain is added.
- **Learning is a single-column list of 6 topics,** each with one faint line under it. Nothing in it repeats a tool listed in Skills.

### 2026-12-28 — Shipped
The v7 design is live from `site/` as static HTML (see docs/decisions/0001). Before shipping: the Minutes numbers were removed; on Work, the clients are listed as "Education" (an educational institution), "Healthcare" (a healthcare service provider) and "Arqam SIL"; the mockup label is gone; meta and OG tags are added. Old URLs redirect.

### 2026-12-28 — Horizon favicon
Replaced the grey "AA" favicon with the Horizon mark: the Home hero landscape (sky, hills, treeline, water) in a circle. Its colours are fixed and the same in every theme. Ammar picked it from three concepts on Doop (canvas NPDL4h_FtV). The mark is favicon-only; the nav stays text.
Files in `site/`:
- `favicon.svg` (source)
- `favicon.ico` (16/32/48)
- `apple-touch-icon.png` (180, on the light page ground)
- `icon-192.png` and `icon-512.png`
- `site.webmanifest`
