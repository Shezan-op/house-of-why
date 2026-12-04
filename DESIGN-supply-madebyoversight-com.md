---
name: Oversight Supply
url: https://supply.madebyoversight.com/
colors:
  primary: '#1f9d55'
  primary-hover: '#1f5a33' # Inferred from text-accent-green or a darker shade
  background: '#ffffff'
  background-light: '#f3f3f2'
  background-surface: '#ececeb'
  text-primary: '#111111'
  text-secondary: '#5c5c5c'
  text-tertiary: '#8a8a8a'
  text-inverse: '#ffffff'
  text-inverse-accent: '#f5d98a'
  border: '#e6e6e4'
  border-strong: '#d4d4d1'
  accent-green: '#1f9d55'
  accent-blue: '#146ef5'
  accent-orange: '#d97757'
  accent-red: '#d81e14'
  accent-focus: 'rgb(255, 59, 46)' # From :focus-visible outline-color
  dark-background: '#111111'
  dark-surface: '#000000'
  dark-text: '#ffffff'
  dark-border: '#e6e6e4' # Reused from light mode
typography:
  display:
    family: 'Tasa Orbiter'
    size: 66px
    weight: 400
    line-height: 1.2
  heading-xl:
    family: 'Tasa Orbiter'
    size: 36px
    weight: 400
    line-height: 1.2
  heading-lg:
    family: 'Tasa Orbiter'
    size: 28px
    weight: 400
    line-height: 1.2
  body:
    family: 'Inter'
    size: 16px
    weight: 400
    line-height: 1.625
  caption:
    family: 'Inter'
    size: 13px
    weight: 400
    line-height: 1.5
  small-text:
    family: 'Inter'
    size: 11px
    weight: 400
    line-height: 1.5
  code:
    family: 'ui-monospace'
    size: 13px
    weight: 400
    line-height: 1.5
spacing:
  base: 4px
  scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48]
radius:
  sm: 7px
  md: 12px
  lg: 20px
  full: 9999px
elevation:
  card-default: 'rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.16) 0px 6px 14px -6px, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset'
  card-hover: 'rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset, rgb(230, 230, 228) 0px 0px 0px 1px, rgba(0, 0, 0, 0.25) 0px 6px 16px -10px'
  button-dark-hover: 'rgba(255, 255, 255, 0.18) 0px 1px inset, rgba(0, 0, 0, 0.5) 0px -1px inset, rgba(0, 0, 0, 0.22) 0px 2px 4px, rgba(0, 0, 0, 0.35) 0px 14px 30px -18px'
  button-light-hover: 'rgb(255, 255, 255) 0px 1px inset, rgba(31, 157, 85, 0.5) 0px 0px 0px 1px, rgba(31, 157, 85, 0.6) 0px 10px 22px -10px'
  raised: '0 0 0 1px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.06), 0 6px 14px -6px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.9)'
  dark: '0 2px 4px rgba(0,0,0,0.12), 0 30px 60px -28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.07)'
motion:
  duration-fast: '0.14s'
  duration-base: '0.2s'
  duration-slow: '0.42s'
  easing-standard: 'cubic-bezier(0.4, 0, 0.2, 1)'
  easing-ease-out: 'cubic-bezier(0, 0, 0.2, 1)'
  easing-spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
components:
  button-primary:
    bg: '{colors.dark-background}'
    text: '{colors.text-inverse}'
    radius: '{radius.full}'
    padding: '0px 24px'
  button-secondary:
    bg: '{colors.background}'
    text: '{colors.text-primary}'
    radius: '{radius.full}'
    padding: '0px 24px'
  button-ghost:
    bg: 'transparent'
    text: '{colors.text-primary}'
    border: '1px solid {colors.border}'
    radius: '{radius.full}'
    padding: '0px 16px'
  card:
    bg: '{colors.background-light}'
    radius: '{radius.md}'
    shadow: '{elevation.card-default}'
  input:
    bg: '{colors.background}'
    text: '{colors.text-primary}'
    border: '1px solid {colors.border}'
    radius: '{radius.sm}'
    padding: '10px 14px'
---

# Design System Inspired by Oversight Supply

## 1. Visual Theme & Atmosphere

Oversight Supply presents a refined, digital-first aesthetic characterized by a clean interplay of dark charcoal (`#111111`) and crisp white (`#ffffff`) backgrounds, softened by a subtle light gray (`#f3f3f2`) for secondary surfaces. The brand leverages a sophisticated typographic pairing of the expressive `Tasa Orbiter` for display headings (e.g., 66px, 400 weight) and the highly legible `Inter` for body text (16px, 400 weight). Accents of vibrant green (`#1f9d55`), blue (`#146ef5`), and orange (`#d97757`) are used sparingly to highlight interactive elements and key information.

The visual experience is enhanced by meticulously crafted micro-interactions and subtle depth. Components feature soft, layered shadows (e.g., `rgba(0,0,0,0.16) 0px 6px 14px -6px`) and generous border radii (e.g., 12px for cards, 9999px for buttons), contributing to an approachable yet professional feel. The site incorporates CSS keyframe animations and video elements, adding dynamic visual interest without distracting from content. A consistent use of 16px base spacing ensures a balanced and breathable layout.

**Key Characteristics:**
*   **Color Palette**: Dominant `#111111` and `#ffffff` with vibrant `#1f9d55` accents.
*   **Typography**: `Tasa Orbiter` for display, `Inter` for body.
*   **Rounded Forms**: Extensive use of 12px card radii and 9999px button radii.
*   **Subtle Depth**: Layered shadows like `elevation.card-default` for UI elements.
*   **Generous Whitespace**: A base spacing of 16px for comfortable content separation.
*   **Dynamic Interactions**: CSS keyframe animations and `transform` transitions on hover.
*   **Minimalist Iconography**: Simple, monochrome line icons for navigation.

## 2. Color Palette & Roles

Oversight Supply utilizes a focused color palette to establish clear hierarchy and brand identity, balancing strong neutrals with strategic, vibrant accents.

-   **Primary**: `#1f9d55` (Accent Green) — Used for primary calls-to-action, success states, and key interactive elements, signifying positive action or availability.
-   **Primary Hover**: `#1f5a33` — A darker shade of green, used for `:hover` states on primary interactive elements, providing clear feedback.
-   **Accent Blue**: `#146ef5` — A secondary accent color, used for specific interactive elements or to draw attention to unique features, such as the "Remix in Framer" button.
-   **Accent Orange**: `#d97757` — Another secondary accent, used for specific highlights or complementary information, like the "Apply" button in the header.
-   **Accent Focus**: `rgb(255, 59, 46)` — A vibrant red used exclusively for `:focus-visible` outlines, ensuring high visibility for keyboard navigation.
-   **Accent Yellow**: `#f5d98a` — A light yellow used for text on dark backgrounds, often for specific labels or highlights in dark contexts.

-   **Background**: `#ffffff` — The dominant background color for most page sections and light UI elements, providing a clean canvas.
-   **Background Light**: `#f3f3f2` — A very subtle light gray, used for secondary background sections and card surfaces, adding gentle visual separation.
-   **Background Surface**: `#ececeb` — A slightly darker light gray, used for subtle surface variations, like the canvas color in `cssVariables`.

-   **Text Primary**: `#111111` — The primary color for all main headings and body text, ensuring high readability on light backgrounds.
-   **Text Secondary**: `#5c5c5c` — Used for secondary information, descriptions, and less prominent text, offering a softer contrast.
-   **Text Tertiary**: `#8a8a8a` — A lighter gray for tertiary text, such as timestamps, helper text, or muted details, often used in conjunction with smaller font sizes.
-   **Text Inverse**: `#ffffff` — Used for text placed on dark backgrounds or primary colored elements, ensuring legibility.

-   **Border**: `#e6e6e4` — A light gray used for subtle dividers, input borders, and outlines, maintaining a clean aesthetic.
-   **Border Strong**: `#d4d4d1` — A slightly darker border color, used for more prominent separators or structural lines.

-   **Dark Background**: `#111111` — Used for sections with a dark theme, providing a strong contrast to light text.
-   **Dark Surface**: `#000000` — Pure black, used for specific interactive elements or backgrounds within dark sections, such as the "Get prompt + code" buttons.
-   **Dark Text**: `#ffffff` — The default text color for elements on dark backgrounds.

## 3. Typography Rules

-   **Font Family**:
    -   Primary Headings: `'Tasa Orbiter', serif`
    -   Body Text: `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif`
    -   Monospace: `'ui-monospace', SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`

-   **Hierarchy**:
    -   **Display**: `Tasa Orbiter` `66px` `400` · line-height `1.2` · tracking `none` · Used for prominent hero headlines.
    -   **H1**: `Tasa Orbiter` `36px` `400` · line-height `1.2` · tracking `none` · Used for major section titles.
    -   **H2**: `Tasa Orbiter` `28px` `400` · line-height `1.2` · tracking `none` · Used for sub-section headings.
    -   **Body**: `Inter` `16px` `400` · line-height `1.625` · tracking `none` · Standard text for paragraphs and detailed content.
    -   **Caption**: `Inter` `13px` `400` · line-height `1.5` · tracking `none` · Used for metadata, small descriptions, and form labels.
    -   **Small Text**: `Inter` `11px` `400` · line-height `1.5` · tracking `none` · Used for very fine print, badges, or supplementary information.
    -   **Code/Mono**: `ui-monospace` `13px` `400` · line-height `1.5` · tracking `0.025em` · Used for code snippets and technical displays.

-   **Principles**:
    -   **Distinctive Pairing**: `Tasa Orbiter` provides a unique, editorial feel for large headlines, contrasting with the utilitarian `Inter` for body copy.
    -   **Legibility First**: `Inter` is consistently used for all functional text, ensuring optimal readability across various sizes.
    -   **Purposeful Hierarchy**: Font sizes and weights are carefully chosen to establish a clear visual hierarchy, from the dominant display text to subtle captions.
    -   **Ample Line Height**: Body text maintains a `1.625` line height for comfortable reading, preventing dense blocks of text.
    -   **Minimal Tracking**: Letter spacing is generally tight or normal, with `0.025em` for monospace to enhance code readability.

## 4. Component Stylings

### Buttons

Buttons feature generous border radii and subtle hover effects, with distinct styles for primary, secondary, and ghost actions. All buttons include a `transform` on active state for tactile feedback.

#### Primary Button

A dark, prominent button for primary actions, with white text.

```css
.button-primary {
  background-color: var(--color-dark-background, #111111);
  color: var(--color-text-inverse, #ffffff);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 14px; /* From "Browse Templates" button */
  font-weight: 500;
  padding: 0px 24px;
  height: 40px; /* Inferred from screenshot */
  border: none;
  border-radius: var(--radius-full, 9999px);
  transition: background-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              box-shadow var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              transform var(--motion-duration-fast, 0.14s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.button-primary:hover {
  background-color: var(--color-dark-background, #111111); /* (inferred from screenshot) */
  box-shadow: var(--elevation-button-dark-hover, rgba(255, 255, 255, 0.18) 0px 1px inset, rgba(0, 0, 0, 0.5) 0px -1px inset, rgba(0, 0, 0, 0.22) 0px 2px 4px, rgba(0, 0, 0, 0.35) 0px 14px 30px -18px);
  transform: translateY(-1px); /* (inferred from screenshot) */
}

.button-primary:active {
  transform: translateY(0px) scale(0.985);
  transition-duration: var(--motion-duration-fast, 0.08s); /* From sec-cta:active */
}

.button-primary:disabled {
  color: var(--color-text-tertiary, #8a8a8a);
  cursor: not-allowed;
  background-color: var(--color-background-light, #f3f3f2); /* (inferred from screenshot) */
  box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 0px 1px inset;
  transform: none;
}
```

#### Secondary Button

A light button with dark text, used for secondary calls-to-action.

```css
.button-secondary {
  background-color: var(--color-background, #ffffff);
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 14px; /* From "See Plans" button */
  font-weight: 500;
  padding: 0px 24px;
  height: 40px; /* Inferred from screenshot */
  border: none;
  border-radius: var(--radius-full, 9999px);
  transition: background-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              box-shadow var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              transform var(--motion-duration-fast, 0.14s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.button-secondary:hover {
  background-color: var(--color-background, #ffffff); /* (inferred from screenshot) */
  box-shadow: var(--elevation-button-light-hover, rgb(255, 255, 255) 0px 1px inset, rgba(31, 157, 85, 0.5) 0px 0px 0px 1px, rgba(31, 157, 85, 0.6) 0px 10px 22px -10px);
  transform: translateY(-1px); /* (inferred from screenshot) */
}

.button-secondary:active {
  transform: translateY(0px) scale(0.985);
  transition-duration: var(--motion-duration-fast, 0.08s); /* From sec-cta:active */
}

.button-secondary:disabled {
  color: var(--color-text-tertiary, #8a8a8a);
  cursor: not-allowed;
  background-color: var(--color-background-light, #f3f3f2); /* (inferred from screenshot) */
  box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 0px 1px inset;
  transform: none;
}
```

#### Ghost Button

A border-only button for less prominent actions, often seen in navigation or utility areas.

```css
.button-ghost {
  background-color: transparent;
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 12px; /* From "Sign in" button */
  font-weight: 500;
  padding: 0px 16px;
  height: 40px; /* Inferred from screenshot */
  border: 1px solid var(--color-border, #e6e6e4);
  border-radius: var(--radius-full, 9999px);
  transition: background-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              border-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              transform var(--motion-duration-fast, 0.14s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.button-ghost:hover {
  background-color: rgba(0, 0, 0, 0.04); /* From hover:bg-black/[0.04] */
  border-color: var(--color-border-strong, #d4d4d1); /* (inferred from screenshot) */
  transform: translateY(-1px); /* (inferred from screenshot) */
}

.button-ghost:active {
  transform: translateY(1px); /* From os-button:active:not(:disabled) */
  filter: brightness(0.98);
}

.button-ghost:disabled {
  color: var(--color-text-tertiary, #8a8a8a);
  cursor: not-allowed;
  border-color: var(--color-border, #e6e6e4);
  background-color: transparent;
  transform: none;
}
```

### Cards & Containers

Cards are used extensively for template and section previews, featuring a light background, rounded corners, and subtle shadows that lift on hover.

#### Standard Card

A versatile container for content, featuring a light background and a subtle raised shadow.

```css
.card {
  background-color: var(--color-background-light, #f3f3f2);
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  border: none;
  border-radius: var(--radius-md, 12px);
  box-shadow: var(--elevation-card-default, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.16) 0px 6px 14px -6px, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset);
  transition: box-shadow var(--motion-duration-base, 0.2s) var(--motion-easing-ease-out, cubic-bezier(0, 0, 0.2, 1)),
              transform var(--motion-duration-base, 0.2s) var(--motion-easing-ease-out, cubic-bezier(0, 0, 0.2, 1));
  overflow: hidden; /* Ensures content respects border-radius */
}

.card:hover {
  box-shadow: var(--elevation-card-hover, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset, rgb(230, 230, 228) 0px 0px 0px 1px, rgba(0, 0, 0, 0.25) 0px 6px 16px -10px);
  transform: translateY(-2px); /* (inferred from screenshot) */
}
```

### Inputs & Forms

Form elements are clean and minimal, with clear focus states for accessibility.

#### Text Input

A standard text input field with a light background and a subtle border.

```css
.input-text {
  background-color: var(--color-background, #ffffff);
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 16px; /* (inferred from screenshot) */
  font-weight: 400;
  padding: 10px 14px; /* (inferred from screenshot) */
  border: 1px solid var(--color-border, #e6e6e4);
  border-radius: var(--radius-sm, 7px);
  transition: border-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              box-shadow var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
}

.input-text:focus {
  outline: 2px solid var(--color-accent-focus, rgb(255, 59, 46)); /* From bf-code-btn:focus-visible */
  outline-offset: 3px; /* From bf-code-btn:focus-visible */
  border-color: var(--color-accent-focus, rgb(255, 59, 46)); /* (inferred from screenshot) */
  box-shadow: 0 0 0 1px var(--color-accent-focus, rgb(255, 59, 46)); /* (inferred from screenshot) */
}

.input-text:disabled {
  background-color: var(--color-background-light, #f3f3f2);
  color: var(--color-text-tertiary, #8a8a8a);
  cursor: not-allowed;
}
```

#### Form Label

Standard label styling for form fields.

```css
.form-label {
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-caption-family, 'Inter');
  font-size: 13px; /* From typography.caption */
  font-weight: 500; /* (inferred from screenshot) */
  line-height: var(--typography-caption-line-height, 1.5);
  display: block;
  margin-bottom: var(--spacing-4, 4px); /* (inferred from screenshot) */
}
```

### Navigation

The main navigation is a fixed left sidebar with clear, interactive links.

#### Top Navigation Bar (Sidebar)

A fixed left sidebar providing primary navigation, with a light background and subtle border.

```css
.nav-sidebar {
  background-color: var(--color-background, #ffffff);
  border-right: 1px solid var(--color-border, #e6e6e4);
  border-radius: var(--radius-lg, 20px); /* From cssVariables.--r-panel */
  padding: var(--spacing-24, 24px) var(--spacing-16, 16px);
  position: fixed;
  top: var(--spacing-24, 24px); /* (inferred from screenshot) */
  left: var(--spacing-24, 24px); /* (inferred from screenshot) */
  bottom: var(--spacing-24, 24px); /* (inferred from screenshot) */
  width: 240px; /* From cssVariables.--sidebar-w */
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8, 8px); /* (inferred from screenshot) */
  box-shadow: var(--elevation-card-default, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.16) 0px 6px 14px -6px, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset); /* (inferred from screenshot) */
}
```

#### Navigation Link

Individual links within the sidebar navigation, with clear hover and active states.

```css
.nav-link {
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 16px; /* From typography.body */
  font-weight: 400;
  padding: var(--spacing-8, 8px) var(--spacing-12, 12px);
  border-radius: var(--radius-sm, 7px); /* (inferred from screenshot) */
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--spacing-8, 8px);
  transition: background-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              border-right var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
}

.nav-link:hover {
  background-color: var(--color-background-light, #f3f3f2);
  color: var(--color-text-primary, #111111);
}

.nav-link.active,
.nav-link[aria-current="page"] {
  background-color: var(--color-background-light, #f3f3f2);
  font-weight: 500; /* (inferred from screenshot) */
  border-right: 2px solid var(--cssVariables-accent, #ff5206); /* From cssVariables.--accent */
  color: var(--color-text-primary, #111111);
}
```

#### Dropdown Menu
(none observed in source)

### Links

Standard text links and secondary links for details or supplementary information.

#### Standard Link

A default text link, typically underlined, for navigating within or outside the site.

```css
.link-standard {
  color: var(--color-text-primary, #111111);
  font-family: var(--typography-body-family, 'Inter');
  font-size: 16px; /* From typography.body */
  font-weight: 400;
  text-decoration: underline;
  transition: color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
  cursor: pointer;
}

.link-standard:hover {
  color: var(--color-accent-blue, #146ef5); /* (inferred from screenshot) */
}

.link-standard:visited {
  color: var(--color-text-tertiary, #8a8a8a); /* (inferred from screenshot) */
}
```

#### Secondary Link

Smaller, muted links used for details or less critical navigation.

```css
.link-secondary {
  color: var(--color-text-tertiary, #8a8a8a);
  font-family: var(--typography-small-text-family, 'Inter');
  font-size: 11px; /* From text-[11px] in componentFamilies */
  font-weight: 400;
  text-decoration: none;
  padding: 1px 4px; /* (inferred from screenshot) */
  border-radius: var(--radius-full, 9999px); /* From rounded-full in componentFamilies */
  transition: color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1)),
              background-color var(--motion-duration-base, 0.2s) var(--motion-easing-standard, cubic-bezier(0.4, 0, 0.2, 1));
  cursor: pointer;
}

.link-secondary:hover {
  color: var(--color-text-primary, #111111);
  background-color: rgba(0, 0, 0, 0.04); /* From hover:bg-black/[0.04] */
}

.link-secondary:visited {
  color: var(--color-text-tertiary, #8a8a8a); /* (inferred from screenshot) */
}
```

### Badges

Badges are used to indicate status or categories, often with a small icon and rounded corners.

#### Status Badge - Blue

Used for categories like "Framer" or "Webflow".

```css
.badge-blue {
  background-color: var(--color-accent-blue, #146ef5);
  color: var(--color-text-inverse, #ffffff);
  font-family: var(--typography-small-text-family, 'Inter');
  font-size: 11px; /* (inferred from screenshot) */
  font-weight: 500; /* (inferred from screenshot) */
  padding: 4px 8px; /* (inferred from screenshot) */
  border-radius: var(--radius-sm, 7px); /* From fmt-chip sampleHtml */
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4, 4px);
}
```

#### Status Badge - Green

Used for "Free" or "AI-ready" indicators.

```css
.badge-green {
  background-color: var(--color-accent-green, #1f9d55);
  color: var(--color-text-inverse, #ffffff);
  font-family: var(--typography-small-text-family, 'Inter');
  font-size: 11px; /* (inferred from screenshot) */
  font-weight: 500; /* (inferred from screenshot) */
  padding: 4px 8px; /* (inferred from screenshot) */
  border-radius: var(--radius-sm, 7px); /* (inferred from screenshot) */
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4, 4px);
}
```

#### Status Badge - Pro

Used for "Pro" features or templates.

```css
.badge-pro {
  background-color: var(--color-dark-surface, #000000); /* (inferred from screenshot) */
  color: var(--color-text-inverse, #ffffff);
  font-family: var(--typography-small-text-family, 'Inter');
  font-size: 11px; /* (inferred from screenshot) */
  font-weight: 500; /* (inferred from screenshot) */
  padding: 4px 8px; /* (inferred from screenshot) */
  border-radius: var(--radius-sm, 7px); /* (inferred from screenshot) */
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4, 4px);
}
```

## 5. Layout Principles

-   **Spacing System**: Oversight Supply uses a `4px` base unit for its spacing system, creating a consistent and harmonious layout.
    -   Base: `4px`
    -   Scale: `[0, 4, 8, 12, 16, 20, 24, 32, 40, 48]`
    -   **Usage Context**:
        -   `4px`: Smallest gaps, icon-to-text spacing.
        -   `8px`: Inline element spacing, small vertical gaps.
        -   `12px`: Padding within smaller components, list item spacing.
        -   `16px`: Default paragraph margins, button horizontal padding.
        -   `20px`: Moderate component spacing, form field vertical gaps.
        -   `24px`: Section padding, major component separation.
        -   `32px`: Larger vertical content breaks.
        -   `40px`: Significant content separation, card-to-card spacing.
        -   `48px`: Hero section padding, major layout divisions.

-   **Grid & Container** *(Suggested — not measured)*: _Note: container widths and column counts are not extracted from the source. The values below are reasonable defaults inferred from the visible layout density._
    -   Max Width: `1152px` (corresponds to `72rem` from `--container-6xl`)
    -   Columns: `12` (inferred)
    -   Gutter: `24px` (inferred)
    -   Section Padding: `48px` vertical, `32px` horizontal (inferred)
    -   Container Sizes (from `cssVariables`):
        -   `--container-md`: `28rem` (448px)
        -   `--container-3xl`: `48rem` (768px)
        -   `--container-4xl`: `56rem` (896px)
        -   `--container-5xl`: `64rem` (1024px)
        -   `--container-6xl`: `72rem` (1152px)

-   **Whitespace Philosophy**: The design embraces generous whitespace to create a sense of calm and clarity, allowing content to breathe and preventing visual clutter. Ample padding around sections and between components emphasizes a premium, uncluttered experience. This deliberate use of negative space guides the user's eye and highlights key information effectively.

-   **Border Radius Scale**:
    -   `sm`: `7px` — Used for input fields and smaller interactive elements.
    -   `md`: `12px` — Applied to cards, badges, and most UI containers.
    -   `lg`: `20px` — Used for larger structural elements like the sidebar navigation panel.
    -   `full`: `9999px` — Reserved for pill-shaped buttons and chips, providing a distinct soft edge.

## 6. Depth & Elevation

Oversight Supply employs a subtle, layered approach to depth, using carefully crafted shadows and z-index values to indicate hierarchy and interactivity.

-   **Flat (z-0)**: `none` — Default state for background elements and non-interactive surfaces.
-   **Raised (z-1)**: `rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.16) 0px 6px 14px -6px, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset` — Used for standard cards and the sidebar navigation.
-   **Hover (z-2)**: `rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset, rgb(230, 230, 228) 0px 0px 0px 1px, rgba(0, 0, 0, 0.25) 0px 6px 16px -10px` — Applied to cards on hover, indicating interactivity and slight elevation.
-   **Dropdown/Overlay (z-20)**: `rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.35) 0px 14px 30px -18px` — Used for dropdown menus or tooltips that appear above content.
-   **Modal (z-30)**: `rgba(255, 255, 255, 0.28) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.12) 0px 1px 2px 0px, rgba(0, 0, 0, 0.3) 0px 4px 10px -5px` — Reserved for full-screen modals or critical alerts.
-   **Deep (z-70)**: `0 2px 4px rgba(0,0,0,0.12), 0 30px 60px -28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.07)` — Used for elements requiring the highest visual prominence, like a sticky header or a critical floating action button (not explicitly visible but highest z-index found).

**Shadow Philosophy**: Shadows are used subtly to provide depth and delineate interactive elements without being overly dramatic. They are typically soft, diffused, and layered, often with an inner shadow component to create a subtle inset effect. Hover states introduce a slightly more pronounced shadow and a subtle `translateY` transform, offering clear visual feedback.

## 7. Do's and Don'ts

### Do's

-   **Prioritize Readability**: Do use `#111111` for body text on `#ffffff` backgrounds; measured ratio 18.88 passes AAA.
-   **Emphasize Actions**: Do use the `Primary Button` with `#111111` background and `#ffffff` text for main calls-to-action.
-   **Maintain Hierarchy**: Do pair `Tasa Orbiter` 66px 400 for display with `Inter` 16px 400 for body text.
-   **Consistent Spacing**: Do use only the `4px`, `8px`, `16px`, `24px`, `32px` values from the spacing scale for layout.
-   **Clear Interactivity**: Do apply a `translateY(-1px)` and a `box-shadow` change on `Card` hover states.
-   **Accessible Focus**: Do ensure all interactive elements have a `2px` `rgb(255, 59, 46)` outline on `:focus-visible`.
-   **Rounded Aesthetics**: Do apply `12px` border-radius to `Card` components and `9999px` to `Button` components.
-   **Accent Usage**: Do use `#1f9d55` for success indicators and `#146ef5` for specific interactive highlights.
-   **Muted Details**: Do use `Inter` 13px 400 with `#8a8a8a` for captions and secondary information.
-   **Dark Mode Contrast**: Do use `#ffffff` text on `#111111` dark backgrounds for optimal contrast.

### Don'ts

-   **Avoid Low Contrast Text**: Don't use `#8a8a8a` text on `#ffffff` backgrounds for body text; measured ratio 3.45 fails AA for small text.
-   **No White on Light Gray**: Don't place `#ffffff` text on `#f3f3f2` backgrounds; measured ratio 1.11 fails WCAG AA.
-   **Inconsistent Radii**: Don't introduce `5px` or `10px` border-radii; stick to the `7px`, `12px`, `20px`, `9999px` scale.
-   **Overly Bold Text**: Don't use `Tasa Orbiter` with `700` weight for any body text; it is reserved for specific display headlines.
-   **Unmarked Inferences**: Don't present custom hex codes or pixel values without marking them `(inferred from screenshot)` if not in tokens.
-   **Generic Shadows**: Don't use standard `box-shadow: 0 2px 4px rgba(0,0,0,0.1)`; always use the specific layered `elevation` tokens.
-   **Disruptive Transitions**: Don't use `transition` durations longer than `0.42s` or non-standard easing functions without explicit brand approval.
-   **Overuse of Accents**: Don't apply `#d97757` or `#146ef5` to large blocks of text or non-interactive elements.
-   **Unlabeled Forms**: Don't use input fields without a corresponding `.form-label` to ensure accessibility.
-   **Unclear Disabled States**: Don't omit the `color: #8a8a8a` and `cursor: not-allowed` for disabled buttons.

## 8. Responsive Behavior *(Suggested — not measured)*

_Note: breakpoints below are industry-standard recommendations, not measurements from the source. Adjust to the brand's actual media queries when implementing. The source includes max-width: 639px and max-width: 640px media queries._

-   **Suggested Breakpoints**:
    -   **Mobile Small** (~375px): Content stacks vertically; primary navigation collapses to a hamburger menu.
    -   **Mobile Large** (~640px): Cards transition to a single-column layout; typography scales down.
    -   **Tablet** (~768px): Layouts may introduce two-column sections; sidebar navigation might become a top bar.
    -   **Desktop** (~1024px): Standard desktop layout with multi-column content.
    -   **Desktop Large** (~1440px): Content adheres to max-width containers, with increased side padding.

-   **Touch Targets**:
    -   Minimum touch target size for interactive elements is `44px` by `44px` (inferred).
    -   Ensure a minimum `8px` spacing between adjacent touch targets (inferred).

-   **Collapsing Strategy**:
    -   **Navigation**: The fixed left sidebar (`.nav-sidebar`) should collapse into a full-width overlay or hamburger menu on screens below `768px`.
    -   **Cards**: `.card` grids should transition from multiple columns to a single-column stack on screens below `640px`.
    -   **Typography**: Display and H1 headings should scale down by approximately `20-30%` on mobile to fit screen width.
    -   **Padding**: Section padding (`48px` vertical, `32px` horizontal) should reduce to `24px` vertical and `16px` horizontal on mobile.
    -   **Forms**: Multi-column form layouts should stack vertically on screens below `768px`.
    -   **Spacing**: Larger spacing values (`32px`, `40px`, `48px`) should be proportionally reduced on smaller screens.

## 9. Agent Prompt Guide

-   **Quick Color Reference**:
    -   primary: `#1f9d55`
    -   primary-hover: `#1f5a33`
    -   background: `#ffffff`
    -   background-light: `#f3f3f2`
    -   background-surface: `#ececeb`
    -   text-primary: `#111111`
    -   text-secondary: `#5c5c5c`
    -   text-tertiary: `#8a8a8a`
    -   text-inverse: `#ffffff`
    -   text-inverse-accent: `#f5d98a`
    -   border: `#e6e6e4`
    -   border-strong: `#d4d4d1`
    -   accent-green: `#1f9d55`
    -   accent-blue: `#146ef5`
    -   accent-orange: `#d97757`
    -   accent-red: `#d81e14`
    -   accent-focus: `rgb(255, 59, 46)`
    -   dark-background: `#111111`
    -   dark-surface: `#000000`
    -   dark-text: `#ffffff`

-   **Iteration Guide**:
    1.  Always use `Inter` for body text at `16px` with `400` weight and `1.625` line-height.
    2.  All buttons must use `9999px` border-radius and `0.2s cubic-bezier(0.4, 0, 0.2, 1)` transition.
    3.  Primary CTAs should have a `#111111` background with `#ffffff` text, hovering to `box-shadow: {elevation.button-dark-hover}`.
    4.  Cards should default to `background-color: #f3f3f2` and `border-radius: 12px`, lifting with `box-shadow: {elevation.card-hover}` on hover.
    5.  Input fields require a `1px solid #e6e6e4` border and a `7px` border-radius.
    6.  Focus states for inputs and buttons must include a `2px solid rgb(255, 59, 46)` outline with `3px` offset.
    7.  Maintain `16px` vertical spacing between paragraphs and `24px` between major sections.
    8.  Use `#111111` text on `#ffffff` backgrounds for body text to pass AAA contrast.
    9.  The sidebar navigation should have a `20px` border-radius and `box-shadow: {elevation.card-default}`.
    10. Badges should use `7px` border-radius and `11px` `Inter` 500 text, with colors like `#146ef5` or `#1f9d55`.
    11. Implement `transform: translateY(-1px)` on hover for interactive elements like buttons and cards.
    12. Ensure all disabled states clearly indicate non-interactivity with `color: #8a8a8a` and `cursor: not-allowed`.