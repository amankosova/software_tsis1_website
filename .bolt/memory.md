# Project memory

## Product intent & audience

- Personal portfolio for Dilyara Amankossova, Information Systems student at KBTU (SITE, 3rd year, '28), Almaty.
- Audience: employers and internship recruiters — open to Backend & QA internships.
- Static, frontend-only; no backend or persistence.
- Full trilingual support (kk, ru, en) — all strings in `src/content.ts` with context in `src/i18n.tsx`; languages kept 100% synchronized.
- Strict PII privacy: no phone numbers, home address, national IDs, or academic grades anywhere.

## Brand personality & voice

- Professional, technical, aspirational; terminal/code-inspired touches (e.g. `$ git log --featured` section eyebrows).
- Now pairs that with a vibrant, modern tech-blue aesthetic — energetic yet executive.
- Privacy statement retained in footer; only real user-provided facts.

## Visual design & UX direction

- **Theme (latest direction)**: vibrant tech-blue — soft cool sky/ice-blue gradient canvas with fixed radial glow highlights (sky, cobalt, cyan) behind content; primary accents around #1d4ed8 / #2563eb / #0284c7.
- **Cards**: glass-style blue-tinted elevated panels, subtle sky-blue borders, backdrop blur, blue-tinted shadows deepening on hover.
- **Navbar**: glassy blue-tinted bar; active link as cobalt-sky gradient pill; glowing gradient logo mark; collapsible grid menu on mobile.
- **Buttons/badges**: cobalt/sapphire gradients with white-on-blue contrast; language switcher on gradient; hero status badge royal blue with pulsing sky dot; icons, pills, tech badges, timeline dots/line use cobalt→sky and sky→cyan gradients.
- **Footer**: deep sapphire night panel (royal-950/900 gradient) with cyan glow and bright cyan-sky LinkedIn button.
- **Typography**: Space Grotesk (headings), Inter (body), JetBrains Mono (code/terminal accents).
- **Images**: `/avatar.jpg` (hero, "DA" initials fallback), `/tour.jpg`, `/kbtu-building.jpg`, `/school-building.png`, `/school-11.jpg`, `/hobby.jpg` — object-cover, rounded, subtle shadows, graceful fallback on load failure.
- **Sections & nav order**: Home, Stack, Projects, Volunteering, Education, Subjects, Hobbies, Plans, Contact; shared reusable image and section-heading components; smooth hover micro-interactions; responsive mobile/desktop.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, Lucide React icons, `@/` path alias; no extra packages installed.
- Custom lightweight i18n (no library); dictionaries in `src/content.ts`, context in `src/i18n.tsx`.
- Code clean and modular without inline comments (explicit user requirement).
- Content preservation explicitly requested during retheme: all sections, six photos, volunteering story (campus tour for 35 prospective students, Game Lab, SITE labs, Indep Hall, student clubs talk), math→IT education journey, stack, projects.
- Full visual retheme to blue completed; typecheck and production build verified passing.
- `.bolt/prompt` global instructions (JSX/Tailwind/Lucide defaults, alias) apply as usual.

## Open questions & assumptions

- LinkedIn URL: verify the real URL is correct in the footer.
- Local photos in `/public/`: actual file existence/quality unconfirmed; fallbacks in place.
- Language persistence (localStorage) and `<html lang>` behavior: carried over from prior build, not re-confirmed.
- Mermaid system docs cited as a portfolio project feature — no Mermaid package installed (per no-extra-packages rule); clarify rendering if it comes up.