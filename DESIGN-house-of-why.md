---
colors:
  accent: "#D5E878"
  background: "#203B35"
  text: "#F5EEDC"
motion:
  duration-base: 0.3s
  duration-fast: 0.2s
  easing-standard: cubic-bezier(0.2, 0, 0, 1)
name: House of Why
purpose: Learning platform
radius:
  full: 9999px
  lg: 16px
  md: 12px
  sm: 8px
  xl: 20px
short_name: HOW
spacing:
  base: 4px
  scale:
  - 4
  - 8
  - 12
  - 16
  - 24
  - 32
  - 40
  - 48
  - 64
typography:
  body:
    family: DM Sans
    line-height: 1.6
    size: 16px
    weight: 400
  button:
    family: Manrope
    line-height: 1.4
    size: 14px
    weight: 700
  heading:
    family: Manrope
    line-height: 1.2
    size: 32px
    weight: 700
  numbers:
    family: IBM Plex Mono
    line-height: 1.5
    size: 14px
    weight: 500
  subheading:
    family: Manrope
    line-height: 1.3
    size: 20px
    weight: 600
  supportive:
    family: DM Sans
    line-height: 1.5
    size: 13px
    weight: 400
  title:
    family: Manrope
    line-height: 1.1
    size: 64px
    weight: 800
---

# House of Why (HOW) Design System

## 1. Brand Identity

House of Why is a learning platform built around curiosity, deep
understanding, and continuous growth. Its visual identity should feel
thoughtful, welcoming, intelligent, and distinctive.

**Brand idea:** Never stop asking why.

**Design direction:** An editorial learning environment with the warmth
of a thoughtful journal and the clarity of a focused digital learning
product. Avoid generic education-platform visuals, childish
illustrations, loud gradients, and unnecessary decoration.

## 2. Color Palette

HOW uses exactly three core brand colors:

  -----------------------------------------------------------------------
  Role              Color             HEX               Usage
  ----------------- ----------------- ----------------- -----------------
  Background        Evergreen         `#203B35`         Main page and
                                                        dominant brand
                                                        background

  Accent            Fresh Lime        `#D5E878`         Primary actions,
                                                        active states,
                                                        progress and key
                                                        highlights

  Text              Soft Ivory        `#F5EEDC`         Main headings,
                                                        body copy and
                                                        readable content
  -----------------------------------------------------------------------

**Visual usage ratio:** Background 70%, Text 20%, Accent 10%. Treat this
as a visual guide, not a rigid per-screen rule.

**Color rules:** - Keep the three colors consistent across the entire
platform. - Use the accent selectively. It should signal importance, not
decorate everything. - Use the background and text colors as the primary
reading combination. - For cards, dividers, borders and subtle surfaces,
use restrained tints, shades, opacity, or transparency derived from
these same three colors. Do not introduce additional brand colors. -
Never use the accent for long paragraphs or large blocks of text. -
Check contrast for every text and interactive state. Do not assume the
palette automatically passes accessibility requirements.

## 3. Typography

Use three typefaces with clear roles:

  ------------------------------------------------------------------------
  Role             Font                            Weight Usage
  ---------------- ---------------- --------------------- ----------------
  Titles           Manrope                            800 Hero titles and
                                                          major page
                                                          titles

  Headings         Manrope                            700 Sections and
                                                          content headings

  Subheadings      Manrope                            600 Card titles and
                                                          smaller section
                                                          titles

  Body             DM Sans                            400 Lessons,
                                                          descriptions and
                                                          paragraphs

  Emphasis         DM Sans                       500--600 Important
                                                          phrases and body
                                                          emphasis

  Supportive text  DM Sans                            400 Hints, captions
                                                          and helper text

  Numbers          IBM Plex Mono                      500 Progress,
                                                          durations,
                                                          counts and
                                                          statistics

  Metadata /       IBM Plex Mono                 400--500 Lesson numbers,
  labels                                                  dates, tags and
                                                          compact data

  Buttons          Manrope                            700 Primary and
                                                          secondary
                                                          actions
  ------------------------------------------------------------------------

### Type scale

  Element             Desktop   Mobile
  ----------------- --------- --------
  Hero title             64px     40px
  Page title             48px     32px
  Section heading        32px     26px
  Card heading           22px     19px
  Subheading             20px     17px
  Body                   16px     15px
  Supportive text        13px     12px
  Metadata               12px     11px
  Statistics             32px     26px

**Typography rules:** - Use tight line-height for headings (1.1--1.2). -
Use 1.6 line-height for body text and long-form lessons. - Use tabular
numerals for aligned statistics and progress values. - Avoid using
all-caps for long labels or paragraphs. - Keep lesson content
comfortable to read across long sessions.

## 4. Interface Principles

-   **Learning first:** Content clarity and reading comfort take
    priority over decoration.
-   **Curiosity-led:** Use thoughtful prompts, questions and clear
    content discovery.
-   **Calm hierarchy:** Make the next useful action obvious without
    overwhelming the learner.
-   **Consistent patterns:** Reuse the same visual language for courses,
    lessons, progress, assessments and navigation.
-   **Accessible interaction:** Provide visible focus states, clear
    labels, keyboard support and sufficient contrast.
-   **Responsive by default:** Design for mobile learning first, then
    expand layouts for larger screens.

## 5. Components

### Buttons

-   Primary button: Fresh Lime background with Evergreen text.
-   Secondary button: Transparent or subtle Evergreen-derived surface
    with Soft Ivory text and a restrained border.
-   Keep button typography in Manrope, 14px, weight 700.
-   Use 12px 24px padding and 16px radius.
-   Provide clear hover, focus, pressed and disabled states.
-   Do not rely on color alone to communicate a button's state.

### Cards

-   Use restrained Evergreen-derived surfaces or transparent surfaces.
-   Use 16px--20px radius and consistent internal spacing.
-   Keep course title, level, duration and progress easy to scan.
-   Use the accent for meaningful progress or active indicators, not as
    a permanent card decoration.
-   Avoid heavy shadows and excessive glass effects.

### Inputs and forms

-   Keep labels visible and persistent.
-   Use clear focus and error states with text or icons in addition to
    color.
-   Maintain comfortable input height and spacing.
-   Keep form layouts simple and distraction-free.

### Navigation

-   Keep primary navigation predictable and easy to scan.
-   Make the current location unmistakable.
-   Use the accent sparingly for active navigation and key actions.
-   On mobile, prioritize the most important learning actions.

### Learning progress

-   Use IBM Plex Mono for lesson counts, durations and numeric progress.
-   Use the accent for progress indicators.
-   Always pair visual progress with a readable value or label.
-   Make completed, current and upcoming lessons distinguishable without
    color alone.

## 6. Spacing, Radius and Motion

**Spacing:** Use a 4px base scale: `4, 8, 12, 16, 24, 32, 40, 48, 64px`.

**Radius:** - Small: 8px - Medium: 12px - Large: 16px - Extra-large:
20px - Pill: 9999px

**Motion:** - Fast: 0.2s - Standard: 0.3s - Easing:
`cubic-bezier(0.2, 0, 0, 1)`

Keep motion subtle and purposeful. Respect reduced-motion preferences.
Never make animation necessary to understand content or complete a task.

## 7. Responsive Rules

-   Mobile: Single-column learning layouts, readable lesson text,
    compact navigation and full-width primary actions where useful.
-   Tablet: Use two-column layouts when they improve scanning and
    discovery.
-   Desktop: Use wider content layouts while keeping long-form lesson
    line lengths controlled.
-   Maintain at least 44px touch targets for interactive controls.
-   Reduce display typography and section spacing on smaller screens
    without making body text cramped.

## 8. Do's and Don'ts

### Do

-   Use Evergreen as the dominant visual foundation.
-   Use Fresh Lime to highlight meaningful actions and learning
    progress.
-   Use Soft Ivory for clear, comfortable reading.
-   Use Manrope for hierarchy, DM Sans for reading, and IBM Plex Mono
    for numeric information.
-   Keep lessons focused, readable and distraction-free.
-   Make progress, navigation and next steps easy to understand.

### Don't

-   Don't add extra brand colors.
-   Don't turn every button, badge or card into an accent-colored
    element.
-   Don't use decorative gradients as a substitute for hierarchy.
-   Don't use tiny text for lesson content or essential controls.
-   Don't overuse animations, shadows, borders or rounded pills.
-   Don't sacrifice accessibility for visual consistency.

## 9. Agent / Developer Quick Reference

1.  Product: House of Why (HOW), a learning platform.
2.  Brand idea: Never stop asking why.
3.  Background: `#203B35`.
4.  Accent: `#D5E878`.
5.  Text: `#F5EEDC`.
6.  Color usage guide: 70% Background, 20% Text, 10% Accent.
7.  Titles and headings: Manrope.
8.  Body and supportive text: DM Sans.
9.  Numbers and metadata: IBM Plex Mono.
10. Base spacing: 4px.
11. Radius scale: 8px, 12px, 16px, 20px, 9999px.
12. Design for learning clarity, accessibility, responsive behavior and
    long-session readability.
13. Do not introduce additional brand colors or unrelated visual styles.
