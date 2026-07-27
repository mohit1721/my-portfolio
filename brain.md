# brain.md — Project Memory (read this before doing anything)

> Purpose: this file IS the project's long-term memory. Any AI tool (Cursor, Codex, Gemini,
> Claude Code) should read this FIRST instead of asking the user to re-explain the project.
> Update the `## STATUS` section at the end of every work session — that's what keeps
> future sessions cheap (fewer tokens, no re-discovery).

---

## 1. PROJECT SUMMARY (do not ask about this again)

A MERN + Tailwind personal portfolio with:
- A public site rendering Projects / About / Skills / Experience / Contact
- A theme engine supporting 8 preset visual styles: retro, threeD, paper, liquidGlass,
  neumorphism, cyberpunk, minimalSwiss, brutalist
- An admin panel (JWT-protected, single admin user) for editing content and managing themes
- An "AI Design Studio" inside admin: admin types a prompt → server calls an LLM →
  returns a validated JSON theme object → live preview in an iframe → admin can save it
  to MongoDB as a reusable theme (type: 'ai-generated')

## 2. STACK (fixed — do not suggest alternatives unless asked)

- Frontend: React (Vite), Tailwind CSS, Zustand, Framer Motion, GSAP, React Three Fiber
- Backend: Node.js, Express, MongoDB + Mongoose, JWT (httpOnly cookie auth) ,Cloudinary, 
- AI calls happen server-side only (never expose API key to client)
- Validation: zod (server-side, validates AI-generated theme JSON before saving)

## 3. THEME ENGINE CONTRACT (critical — never break this shape)

Two layers. Never merge them or hardcode colors outside tokens.

```ts
Theme.tokens = {
  colors: { primary, secondary, bg, surface, text, accent },
  font: { heading, body },
  radius: "sharp" | "soft" | "pill",
  shadow: "none" | "soft" | "hard" | "neon",
}
```
- Tokens are injected as CSS custom properties on `:root` (`--color-primary` etc.)
- Tailwind config MUST reference `var(--color-primary)` etc. — never hardcode hex in
  component classes when a token exists for it.
- Structural differences (3D canvas, liquid blobs, paper texture) live in
  `themes/registry.js` as per-theme component overrides (Hero/Nav/ProjectCard/Contact),
  NOT as extra token fields.

AI-generated themes MUST return:
```json
{
  "tokens": { ...same shape as above... },
  "animationConfig": { },
  "baseComponentSet": "retro | threeD | paper | liquidGlass | neumorphism | cyberpunk | minimalSwiss | brutalist | hybrid:X+Y",
  "cssSnippet": "optional, scoped under .theme-ai-<id>, no <script>, no @import"
}
```
Server MUST validate this with zod before writing to Mongo. Reject anything that doesn't
match. Auto-retry once with the validation error appended to the prompt, then fail loudly.

## 4. FOLDER MAP (don't re-derive — just use this)

```
client/src/themes/registry.js       theme -> {tokens, componentSet} map
client/src/themes/ThemeProvider.jsx applies active theme's CSS vars + components
client/src/admin/AiDesignStudio.jsx prompt UI + live preview + save
server/services/aiThemeGenerator.js prompt -> LLM -> validated JSON
server/services/themeValidator.js   zod schema check
server/models/Theme.js              schema per section 3 above
```

## 5. CONVENTIONS

- Components are theme-agnostic wrappers; they read active theme from Zustand and render
  `registry[activeTheme].ComponentName`. Never branch on theme name inside a shared
  component with if/else — that defeats the registry pattern.
- No inline styles except dynamic theme CSS-var injection at the root.
- One admin user only — don't build multi-user roles unless asked.
- Presets (8 themes) are seeded via `server/seed.js`, `type: 'preset'`, never editable from
  the UI (only duplicable). AI themes are `type: 'ai-generated'`, fully editable/deletable.

## 6. NON-NEGOTIABLE PRODUCT REQUIREMENTS (must never be compromised)

These are mandatory across the entire project regardless of feature additions.

### UI / UX

- Mobile-first responsive design.
- Must work consistently on mobile, tablet, laptop and desktop.
- No broken layouts, horizontal scrolling or overlapping elements.
- Maintain consistent spacing throughout the application using the theme spacing scale.
- Consistent typography hierarchy (H1 → H6 → body → caption).
- Font sizes should scale appropriately across screen sizes.
- Consistent border radius, shadows and component styling according to the active theme.
- Components should maintain visual consistency across all pages.
- All animations should feel smooth and never reduce usability.
- Every page should have proper loading, empty and error states.
- Navigation should remain intuitive regardless of active theme.

### Design System

- Never hardcode colors when a design token exists.
- Never hardcode fonts outside theme tokens.
- Use CSS variables provided by ThemeProvider.
- Maintain proper contrast for accessibility.
- Buttons, inputs, cards and modals should follow the same design language.
- Icons should have consistent sizing and stroke weight.
- Theme switching should never break layout or readability.

### Accessibility

- Keyboard navigable.
- Visible focus states.
- Semantic HTML whenever possible.
- Proper aria labels where required.
- Images should include meaningful alt text.
- Color should never be the only indicator of state.

### Performance

- Lazy load heavy components.
- Optimize images.
- Avoid unnecessary re-renders.
- Code split admin routes where appropriate.
- Maintain fast initial page load.

### Code Quality

- Components should remain reusable and modular.
- No duplicate logic.
- Keep files focused on a single responsibility.
- Follow existing project architecture.
- Avoid premature optimization.
- Maintain readable and self-documenting code.

### Consistency

Every newly added feature must match the existing:

- spacing
- typography
- color usage
- animation style
- component behavior
- naming conventions
- folder structure
- API response patterns
- error handling
- form validation

The project should feel like it was designed and developed by a single engineer from start to finish.

### AI Generated Code Rules

Any AI-generated code must:

- Respect existing architecture.
- Avoid introducing new patterns unless requested.
- Reuse existing components before creating new ones.
- Never duplicate functionality.
- Keep changes minimal and localized.
- Preserve backward compatibility.
- Update this `brain.md` whenever architecture or project conventions change.