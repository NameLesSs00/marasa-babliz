# Plan: Redesign "Why Choose Us" Homepage Section

## Goal
Redesign the "Why Choose Us" section on the homepage to match the reference design in `UIPromit/marsa-alam-ocean-adventure.html` (section `#why`), with a better-looking replacement for one of the current icons that the user dislikes ("coaler leaves").

## Current State
- **File:** `components/UserComp/Home/WhyChooseUsSection.tsx` (145 lines)
- **Layout:** Two-column grid.
  - Left: heading (eyebrow "OUR PROMISE", "Why Choose Us", description) + 2x2 grid of value cards with concentric number badges and icons.
  - Right: `public/home/WhyChooseUs/traveler-pyramids.png` image.
- **Icons (react-icons/lu):** `LuShieldCheck` (safety), `LuStar` (exclusive), `LuUser` (guides), `LuHotel` (hotels).
- **Translations:** `translations/en.json` `whyChooseUs` keys: eyebrow, why, chooseUs, description, safetyTitle/Subtitle, exclusiveTitle/Subtitle, guidesTitle/Subtitle, hotelsTitle/Subtitle.
- **Image:** `public/home/WhyChooseUs/traveler-pyramids.png` (traveler in front of pyramids).

## Reference Design (`UIPromit/marsa-alam-ocean-adventure.html`, section `#why`)
- Section class: `section why`, id `why`.
- Wrapper: `wrap whygrid`.
- Visual side: `whyvisual` div containing an underwater scuba diver image.
- CSS classes present: `.whygrid`, `.whyvisual`, `.whybadge`, `.why-doodle`, `.features`, `.feature` (feature items with SVG icons).
- Color palette from reference: sea `#075666`, deep `#07333e`, mint `#dcefeb`, sand `#f5f5ed`, gold `#f5c978`, ink `#102d38`.
- Section padding: `104px 0` (desktop), responsive down to `64px 0` (mobile).
- Features appear as a list/grid with icons (not number badges).
- Badge + doodle decorative elements present.

## Design Decisions

### 1. Layout direction
**Decision:** Follow the reference — left side = heading + features list/grid with icons; right side = underwater scuba diver image (replacing pyramids traveler). Replace the concentric number-badge cards with feature items similar to the reference's `.feature` items.

### 2. Image
**Decision:** Replace `traveler-pyramids.png` with an underwater/scuba-diver image consistent with the Red Sea / diving context. Need to confirm whether an existing asset is available or a new one should be added to `public/home/WhyChooseUs/`.

### 3. Icon replacement (OPEN — needs confirmation)
**User stated:** "the icon that is used for the coaler leaves does not look nice so that we should use a better looking one."
**Unclear:** Which of the 4 current icons (`LuShieldCheck`, `LuStar`, `LuUser`, `LuHotel`) the user means by "coaler leaves".
**Recommendation:** Replace `LuHotel` with a sea-themed icon (e.g., `LuShell`, `LuFish`, `LuCompass`, `LuAnchor`, or `LuTurtle` from lucide-react) since hotels are less relevant to a diving center. All other icons stay scuba/sea themed.
**To confirm:** Which specific icon to replace, and what should replace it? (Or confirm my recommendation: LuHotel → LuShell/LuFish.)

### 4. Icons overall
**Recommendation:** Make all 4 icons scuba/sea-themed to match the Red Sea / diving context:
- Safety → `LuShieldCheck` (keep) or `LuBadgeCheck`
- Exclusive → `LuStar` (keep) or `LuAward`
- Guides → `LuUser` (keep) or `LuDiving` (if available)
- Hotels → replace with `LuShell` / `LuFish` / `LuCompass`

### 5. Styling / palette
**Recommendation:** Align colors with reference palette:
- Background: white or very light sand `#f5f5ed`
- Headings: ink `#102d38` / deep `#07333e`
- Accent: gold `#f5c978` / sea `#075666`
- Muted text: `#566c73`

## Affected Files
- `components/UserComp/Home/WhyChooseUsSection.tsx` — main component rewrite
- `translations/en.json` (and fr/ru/ro/it) — verify translation keys match new structure (may not need changes if keys stay the same)
- `public/home/WhyChooseUs/` — possibly add new underwater image asset

## Validation Steps
1. Run `npm run typecheck` (tsc --noEmit) — no errors in WhyChooseUsSection.tsx
2. Run `npm run lint` (next lint) — no lint errors
3. Visually verify: heading on left, features with icons on left, underwater image on right, responsive on mobile
4. Confirm icon replacement matches user's intent

## Open Questions (to resolve before implementation)
1. Which specific icon is "coaler leaves" and what should replace it? (Recommended: replace `LuHotel` with `LuShell` or `LuFish`.)
2. Should the right-side image be an underwater scuba diver? Is there an existing asset, or should a new one be added?
3. Should translation keys remain the same (safety, exclusive, guides, hotels) or be renamed to match new feature labels?

## Rollback
Revert `components/UserComp/Home/WhyChooseUsSection.tsx` to previous version if the new design does not meet expectations.
