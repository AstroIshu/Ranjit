# Reference site audit: Phare + Heron AI

Prepared for Ranjit’s mechanical-engineering / chartered-engineer portfolio direction.

## Scope and evidence

- `https://phare.io/` was inspected with REA controlled browser capture at a 1440×1000 viewport, including rendered DOM, accessibility structure, and interaction-ready HTML.
- `https://heronaiapp.com/` initially returned a Cloudflare verification page to REA’s clean browser context. The public page then became available in the user-facing browser context, where its DOM/accessibility tree, navigation, content hierarchy, and asset metadata were inspected. REA’s direct Heron capture therefore remains limited to the challenge page; the component notes below are based on the visible public page after the challenge cleared.
- This is a design/interaction audit, not a recommendation to copy branding, text, illustrations, or proprietary assets literally. The useful output is the component behavior and visual language to reinterpret for Ranjit.

## Phare: what makes the site work

### Visual system

- Light, almost-paper background (`gray-50`), black text, restrained gray surfaces, and small pastel accents for categories and hover states.
- A compact, high-contrast type system: Schibsted Grotesk for the main UI/body and Instrument Serif for editorial/expressive moments. The home page uses a very large headline with italic/emphasized words rather than a dense hero illustration.
- Rounded geometry is used consistently: pill navigation, rounded controls, rounded media frames, and soft shadows only where a layer needs to float.
- The design is clean but not sterile: small colored highlights, animated product windows, iconography, and playful microcopy keep the SaaS page human.

### Header and menus

- Sticky header with a centered max-width container and a pill-shaped nav that gains a translucent gray background and shadow after scrolling.
- Desktop nav is split into brand / centered menu / auth actions. Main menu items are `Product`, `Solutions`, `Resources`, and `Pricing`, followed by `Log in` and a filled `Get started` CTA.
- `Product`, `Solutions`, and `Resources` are native disclosure menus (`details`/`summary` in the captured HTML), so they are keyboard-friendly and do not require a heavy modal system.
- Product and Solutions open as floating cards with icon + title + one-line explanation. Resources opens as a wider two-column panel with category labels such as Developers and Business.
- Menu item hover uses a colored underline/highlight that expands horizontally instead of changing the whole card.
- Mobile collapses the centered nav into a compact menu trigger while preserving the sticky pill treatment.

### Hero and interactive demo cluster

- Hero hierarchy: small eyebrow → oversized statement → short explanatory paragraph → primary and secondary CTAs.
- The key differentiator is a “ways to use it” interactive cluster: several fake-but-functional product windows (Vim, n8n, Phare dashboard, Mistral Vibe) sit in one composition. Tabs/buttons switch the active window; each window has minimize/maximize/close chrome.
- This is an excellent pattern for Ranjit: replace the SaaS windows with CAD viewport, drawing review, calculation sheet, inspection checklist, and report-preview tabs.
- A trusted-by logo strip follows the hero, providing a low-friction proof band without interrupting the narrative.

### Page choreography and reusable sections

1. Hero with CTA pair and interactive multi-window demo.
2. Trust/logo strip.
3. Uptime product section: heading, explanatory paragraph, CTA, dashboard window, then a list of capability links.
4. AI-assistant/MCP section: a large heading plus prompt-like actions such as “Move from another tool”, “Design a status page”, and “Write an incident update”.
5. Cron monitoring section with a product visual and operational details.
6. Incident management section emphasizing collaborative comments, timelines, AI summaries, and postmortems.
7. Testimonials / customer proof.
8. Status pages section with feature bullets and changelog-like updates.
9. Maintenance windows and alerting sections.
10. Principles section: “Proudly European”, privacy positioning, and an A+ carbon rating.
11. Blog cards, FAQ disclosure list, then a broad footer with product/company/solutions/legal groupings.

### Interaction patterns worth reusing

- Sticky header state changes on scroll.
- Native disclosure menus and FAQ accordions.
- Product-window tabs with minimize/maximize/close affordances.
- Embedded dashboard screenshots with a “play demo video” action.
- Inline links that animate a colored marker/underline on hover.
- Repeated capability rows where the entire row is clickable, not just a tiny text link.
- Strong section rhythm: large heading, short paragraph, visual proof, then concise feature list.
- Motion is supportive rather than ornamental: fades, subtle transforms, and state changes. The page remains understandable with reduced motion.

### Implementation cues

- Captured markup is utility-class driven and component-oriented; the public page loads a small static JS bundle, a stylesheet, an SVG sprite, and local WOFF2 fonts.
- The SVG sprite is used for compact line icons rather than individual icon libraries in every component.
- The design is compatible with a normal React/Next/Vite implementation: a shared `SiteHeader`, `DisclosureMenu`, `ProductWindow`, `FeatureRows`, `LogoStrip`, `FaqList`, and `SiteFooter` would cover most of the system.

## Heron AI: what makes the site work

### Visual system

- Maximalist, art-directed, monochrome visual language: black/white architectural sketches, floor plans, code-rule cards, red violation overlays, and sparse accent colors.
- Display typography is uppercase, condensed/technical, and often broken across lines. Supporting copy is quieter and more readable. The inspected page uses a `BT Grotesk` family for the main text.
- The site behaves like an interactive presentation or product film rather than a conventional SaaS landing page. Many elements begin hidden/transparent and are revealed or transformed by scroll.
- Coordinates, labels, system messages, canvas cursor states, and “initializing system” copy create a controlled CAD/diagnostic atmosphere.

### Navigation

- Minimal top navigation with a wordmark, `Product` and `Resources` dropdown buttons, direct `Pricing`, `About`, and `Contact us` links.
- Product exposes `Heron Chat Widget` and `Heron Dashboard`.
- Resources exposes `Insights`, `AI Practices`, and `Design Workflows`.
- Menu panels are initially visually hidden and appear as the navigation state changes; the structure remains accessible in the DOM.

### Page narrative

1. Intro / loading sequence: “Welcome to Heron AI”, technical metadata, progress-like initialization steps, and award/design-credit signal.
2. Hero: architectural sketch plus the proposition “An AI agent that works inside your design tools.” A short paragraph explains model review, issue detection, proposed solutions, and edits after approval.
3. Benefit strip: faster iterations, fewer mistakes, less busywork.
4. Large statement: repetitive modelling work should not consume the day; client/tool compatibility follows, naming Revit, Rhino, Archicad, and SketchUp.
5. Problems section: four sharply framed pain points—Manual, Disjointed, Blind, Slow—with numbered cards and short explanations.
6. Scroll-driven “right there with you” sequence: floor plans, clocks, dimensions, and code violations move through an introduction → observe → advise → act → learn logic.
7. Native-model section: explains that Heron reads the model, understands the work, suggests fixes, and edits after user approval.
8. Product modules: Heron Chat Widget and Heron Dashboard.
9. “Why us” section: the product fits the existing process, watches quietly, speaks up when needed, and keeps the user in control.
10. Use-case gallery for architects, interior designers, landscape architects, engineers, BIM managers, drafters, design leads, and small firms.
11. CTA: book a demo using one of the user’s own projects.
12. Footer with newsletter, company/product/resources columns, address, business/general contacts, social links, and policy links.

### CAD / technical visual grammar

- Floor-plan images are not decorative backgrounds only; they are the content surface on which the product’s intelligence is demonstrated.
- Violations are presented as discrete cards/overlays such as `IBC 1015.2`, `IBC 1011.11`, `IBC 1017.2`, and `ICC A117.1 §604.3.1`.
- The interaction model is “inspect → explain → approve → edit”: a user sees a highlighted issue, reads a plain-language explanation, then authorizes the change.
- Image assets include floor plans, dashboards, code labels, a checking interface, and use-case title cards. Many are animated/revealed in sequence instead of appearing as a conventional grid.
- The client/tool strip works as a carousel, with previous/next controls and a looping group of nine slides.

### Interaction patterns worth reusing

- Scroll-controlled section progression with pinned or staged visual panels.
- Canvas-like cursor/coordinate readouts that make an image feel inspectable.
- Hover/click violation markers that expose code explanations.
- Horizontal client carousel.
- Nav dropdowns with duplicated/animated text layers.
- Repeated image/text transitions where the image changes state as the user moves through the narrative.
- Long-form sections that can be read linearly but reward scrolling with additional states.

### What to borrow for Ranjit

- Keep the technical artifact central: CAD assemblies, section views, tolerance callouts, calculations, inspection photos, or certification documents should be treated as first-class interface objects.
- Use Heron’s “model-aware assistant” narrative as inspiration for a “design review / engineering judgement” narrative, not as a claim that Ranjit offers AI.
- Turn the approval loop into an engineering workflow: detect issue → explain the standard/constraint → show proposed correction → show the checked result.
- Keep the maximalism selective. One or two cinematic sequences will feel intentional; applying this treatment to every portfolio section would make the work difficult to scan.

## Short write-up: what Heron AI is

Heron AI is an in-context assistant for architecture and building design. It is positioned as an agent that works inside design tools rather than beside them: it reads the model, checks geometry and building-code conditions, flags issues in plain language, suggests a fix, and—after the designer approves—makes the change directly in the model. Its product story is aimed at removing repetitive modelling, coordination, cleanup, and compliance-checking work while leaving the designer in control. The public site names Revit, Rhino, Archicad, and SketchUp as the surrounding tools, and presents the chat widget and dashboard as the two main product surfaces. The broader concept is “model-aware automation”: the assistant has the project context that generic chat tools lack. See the [Heron AI home page](https://heronaiapp.com/) and [About page](https://heronaiapp.com/about-us) for the product’s own positioning.

## Recommended Ranjit design direction

Combine Phare’s clarity with Heron’s technical drama:

- Phare supplies the system: sticky pill header, structured menus, strong typography, compact cards, repeatable feature rows, and clean footer architecture.
- Heron supplies the atmosphere: CAD/callout imagery, inspection overlays, scroll-led storytelling, diagnostic labels, and a clear inspect → explain → approve → result sequence.
- Ranjit’s homepage can open with a large identity statement, then a selectable “workbench” of CAD, calculations, certification, and site/inspection views. Each portfolio project can reuse the same product-window and violation/callout primitives.
- A practical first build would include: `SiteHeader`, `MenuPanel`, `WorkbenchTabs`, `CadViewport`, `CalloutOverlay`, `ProjectSection`, `CredentialStrip`, `ProcessTimeline`, `ContactCta`, and `SiteFooter`.

## Boundaries and unknowns

- REA could fully inspect Phare’s public page in a clean controlled browser context.
- REA’s clean Heron context was stopped at Cloudflare verification, so REA cannot be used to claim a complete static/runtime capture of Heron’s scripts or network behavior. The Heron component inventory came from the public page once it cleared in the user-facing browser context.
- Exact animation timings, hidden breakpoint behavior, and internal JavaScript implementation should be treated as unknown until a dedicated implementation pass tests them in the target portfolio project.
