import type { Module } from '../../types.ts';

export const module09: Module = {
  slug: 'website-landing-page-advertising-and-ecommerce-copy',
  moduleNumber: 9,
  title: 'Website, Landing Page, Advertising & E-Commerce Copywriting',
  description:
    'Design conversion-focused website architecture, landing/sales pages, pricing & FAQ objection handling, UX microcopy, paid-ad message alignment, and persuasive e-commerce product & retention copy.',
  simulation: {
    id: 'sim-c2-m9',
    title: 'The Full-Funnel Conversion Writer: Fixing a Leaky Storefront & Ad Flow',
    personaRole: 'Conversion Copywriter for an Independent Minimalist Desk-Gear Brand',
    scenarioBrief:
      'The client sells a $145 solid-walnut modular desk shelf. Traffic comes from search/social ads, yet visitors bounce off the product page because the hero says "Elevate Your Workspace Aesthetic," navigation is vague ("Solutions / Stories"), specs lack human benefits, and checkout throws a hostile error ("INVALID INPUT 402"). You must rebuild the key conversion surfaces.',
    constraints: [
      'Maintain strict message-market match from ad angle to landing hero to product page.',
      'Write helpful, human UX microcopy.',
      'Zero fake review scores or invented metrics.',
    ],
    stages: [
      {
        id: 'sim-c2-m9-s1',
        stageTitle: 'Stage 1: Ad Hook + Hero Value Prop + Navigation Clarity',
        situation:
          'Target buyers are remote professionals with neck stiffness and cluttered 48-inch desks where laptops sit too low.',
        prompt:
          'Write: (1) One social/search ad hook + primary text (50–80 words), (2) a matching Website Hero Headline + Subhead + CTA that fulfills Message-Market Match, and (3) clean 4-item Website Navigation labels replacing vague buzzwords.',
        selfCheckPoints: [
          'Does the hero headline immediately continue the exact promise from the ad?',
          'Are navigation labels instantly clear ("Shop Shelves", "Desk Sizing Guide", "Reviews", "Support")?',
          'Does the hero state what it is, who it helps, and why it matters in under 5 seconds?',
        ],
        debriefNote:
          'Notice how stripping "Elevate Your Aesthetic" for clear ergonomic/desk-space utility ("Raise Your Screen 4 Inches, And Reclaim Half Your Desk") satisfies both cold ad clicks and hurried skimmers immediately.',
      },
      {
        id: 'sim-c2-m9-s2',
        stageTitle: 'Stage 2: E-Commerce Product Description + Checkout UX Microcopy',
        situation:
          'Visitors reach the product page wondering if a 27-inch iMac fits safely and worry about scratching their desk.',
        prompt:
          'Write: (1) a 90–120 word FAB-driven Product Description + 1 FAQ resolving weight/scratch anxiety, and (2) a calm, clear checkout UX form helper + error message replacing "INVALID INPUT 402."',
        selfCheckPoints: [
          'Does the product description turn dimensions/cork feet/steel legs into real desk moments?',
          'Does the error message tell the user *what* happened and *how* to fix it in plain, non-blaming English?',
        ],
        debriefNote:
          'Great e-commerce conversion isn’t separate from UX microcopy. Reassuring buyers about monitor weight + cork padding on the page, and turning robotic error codes into "Please enter a 5-digit ZIP code so we can calculate shipping", removes silent abandonments.',
      },
    ],
  },
  lessons: [
    {
      slug: 'website-architecture-message-hierarchy-and-ux-microcopy',
      lessonNumber: '9.1',
      title: 'Website Copywriting: Page Architecture, Message Hierarchy, Navigation & UX Microcopy',
      estimatedMinutes: 45,
      objectives: [
        'Plan cohesive copy across Homepage, About, Service, Feature, Pricing, and Contact pages.',
        'Apply Message Hierarchy so visitors grasp value within 5 seconds of landing.',
        'Write crystal-clear UX microcopy for navigation labels, forms, tooltips, and error messages.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Visitors do not read websites top-to-bottom like novels. They land, scan headings in an F- or Z-pattern for 5 seconds, check navigation labels, click around Pricing or About, and leave the moment they feel confused or distrustful.',
            'In this lesson, you will learn how to architect an entire website’s messaging, Homepage, About, Services, Features, Pricing, Contact, and master the tiny, crucial words of **UX Microcopy** (navigation, form fields, buttons, and error states).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Many companies spend fortunes redesigning website visuals while leaving vague copy in the hero ("Reimagining Future Workflows"), clever-but-cryptic menu items ("Explore / Universe"), and hostile form errors ("Field invalid"). Confused visitors never convert, no matter how sleek the typography.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Build **Website Content Architecture** by assigning each core page one unmistakable job:',
          ],
          bullets: [
            'Homepage: Instant orientation, Who is this for, what problem does it solve, why trust you, and where should they click next? Routes visitors cleanly by intent.',
            'Services / Features Pages: Translate capabilities into buyer workflows and outcomes rather than listing internal org-chart capabilities.',
            'About Page: Connect origin story, core philosophy, and real team faces directly to why buyers can trust your judgment.',
            'Contact Page: Remove friction, state who replies, typical response window, and simple form fields (never a 14-field interrogation for a basic inquiry).',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Use **Message Hierarchy**: order information strictly by visitor priority, not company pride. Priority 1: What is it & why does it matter to *me*? Priority 2: How does it work & what proof backs it? Priority 3: What does it cost & what happens if it’s not a fit?',
            'In **UX Microcopy**, clarity beats cleverness 100% of the time. Navigation labels should be obvious nouns ("Pricing", "Templates", "Help"); error messages should calmly state *what went wrong* and *how to fix it* without blaming the user ("That email looks missing an @ symbol" rather than "ERROR: Invalid Email").',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the **5-Second Clarity Check** and **3-Part Error Formula**:',
          ],
          bullets: [
            '5-Second Clarity Check: Show your Homepage hero to someone unfamiliar for 5 seconds, hide it, and ask: "What do we sell, who is it for, and what should you click?"',
            'Navigation Label Rule: Descriptive > Clever ("Client Work" beats "Crafted Magic"; "Book a Consult" beats "Start the Journey").',
            '3-Part UX Error Formula: (1) Plain explanation of what stalled, (2) Exact fix instruction, (3) Calm, non-blaming tone.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four Homepage Hero + Microcopy sets for a bookkeeping consultancy serving independent architecture studios:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Vague Slogan, Cryptic Nav, Hostile Form',
              copy: 'Nav: Vision | Ecosystem | Connect. Hero: Empowering Creative Excellence Through Financial Synergy. Contact Form Error: SUBMISSION FAILED ,  REQUIRED DATA MISSING.',
              analysis:
                'Zero clue what the business actually does, pretentious menu labels, and an intimidating red error message.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clearer, Still Generic',
              copy: 'Nav: Home | Services | About | Contact. Hero: Bookkeeping Services for Small Businesses. Helping you manage taxes and payroll smoothly. Button: Submit.',
              analysis:
                'Easy to understand, yet misses industry specialization and uses a generic "Submit" button.',
            },
            {
              tier: 'good',
              label: 'Good ,  Targeted Value Prop + Helpful Labels',
              copy: 'Nav: Services | Who We Help | Pricing | Contact. Hero: Calm Monthly Bookkeeping for Architecture & Design Studios. Track project retainers, contractor payouts, and quarterly taxes without drowning in spreadsheets. Button: Book a 20-Minute Intro Call.',
              analysis:
                'Instant niche recognition, concrete deliverables, clear menu labels, and expectation-setting CTA.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Sharp Hierarchy + Reassuring Contact Microcopy',
              copy: 'Nav: Studio Bookkeeping | How It Works | Pricing | Book a Call. Hero H1: Clear Project Margins for 2–20 Person Architecture Studios. Subhead: We reconcile retainers, sub-consultant bills, and cash flow every Friday, so you know which projects actually make money before bidding the next one. CTA: [See Transparent Pricing] / [Book 20-Min Fit Call]. Form Helper: "Share your firm size and software (e.g., QuickBooks or Xero). We reply within one business day, no pushy sales sequence."',
              analysis:
                'Every element works in strict priority order: exact buyer + size, real Friday workflow, concrete outcome, calm dual-path CTA, and anxiety-reducing form microcopy.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how website microcopy and hierarchy clean up daily friction:',
          ],
          scenarios: [
            {
              context: 'Contact Page',
              situation: 'Prospects hesitate to fill out "Request a Quote."',
              application:
                'Add 1-line helper microcopy right above the button: "No instant quote pressure, Maya reviews every note personally and replies within 24 hours."',
            },
            {
              context: 'SaaS Navigation',
              situation: 'Sixteen links crammed into the top bar.',
              application:
                'Reduce top-level nav to 4–5 clear buckets; move secondary resources cleanly to the footer.',
            },
            {
              context: 'Form Validation',
              situation: 'User enters a weak password or mismatched field.',
              application:
                'State exact requirements upfront beside the box ("At least 10 characters") instead of waiting until they hit Submit to scold them.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these common site-wide writing errors:',
          ],
          bullets: [
            'Writing clever nav labels ("Manifesto", "Playground", "Alchemy") that force visitors to guess what’s behind the click.',
            'Hiding pricing or service scope completely behind "Contact Us" when simple ranges or starting anchors would qualify leads.',
            'Using robot-speak microcopy ("Invalid input", "Click here", "Submit form").',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step Website Architecture & Microcopy Pass:',
          ],
          checklist: [
            'Map each site page’s single core job before drafting.',
            'Pass the Homepage Hero through the 5-Second Clarity Check with an outsider.',
            'Test every nav label: would a distracted visitor know exactly where it leads?',
            'Audit every form field: cut unnecessary fields and explain *why* sensitive fields (like phone number) are asked.',
            'Rewrite all error states and empty states using the 3-Part Calm Error Formula.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Verify your command of website hierarchy, navigation clarity, and UX microcopy.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great website copy guides visitors effortlessly from orientation to action. Rank messages by what the buyer needs first, make navigation obvious, and write every button, label, and error message like a calm, helpful human.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m9-l1-hierarchy',
          type: 'hierarchy',
          title: 'Website Message Hierarchy Stack',
          caption:
            'How visitors scan pages in priority order, never bury Tier 1 clarity under Tier 3 company details.',
          textSummary:
            'Four-level message hierarchy: Level 1 Instant Orientation (Hero: who + what + outcome), Level 2 Mechanism & Benefits (how it solves friction), Level 3 Proof & Risk Reduction (cases, specs, transparent pricing), Level 4 Decision & Support Microcopy (CTAs, FAQs, Contact expectations).',
          levels: [
            {
              id: 'mh-1',
              rank: 1,
              label: 'Tier 1: 5-Second Orientation (Hero)',
              description: 'What it is, who it fits, primary outcome, and primary CTA.',
              items: ['Clear H1 + Outcome Subhead', 'Obvious top-bar navigation'],
            },
            {
              id: 'mh-2',
              rank: 2,
              label: 'Tier 2: Mechanism & Workflow Benefits',
              description: 'How it works in the buyer’s real Tuesday routine.',
              items: ['3–4 scannable workflow blocks', 'Feature -> Benefit clarity'],
            },
            {
              id: 'mh-3',
              rank: 3,
              label: 'Tier 3: Proof & Risk Reversal',
              description: 'Specific customer evidence, transparent pricing, and guarantees.',
              items: ['Matched testimonials/cases', 'Clear pricing/terms'],
            },
            {
              id: 'mh-4',
              rank: 4,
              label: 'Tier 4: Action & UX Microcopy',
              description: 'Frictionless forms, honest error help, and clear response promises.',
              items: ['Click-trigger helpers', 'Human error messages'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m9-l1-1',
          question: 'How does the "5-Second Clarity Check" expose weak homepage copy immediately?',
          selfCheckHint:
            'If an outsider cannot state what you offer, who it’s for, and the next step after 5 seconds, hierarchy or headline clarity failed.',
        },
        {
          id: 'kc-c2-m9-l1-2',
          question: 'Why should website navigation labels almost always choose obvious clarity over clever brand puns?',
          selfCheckHint:
            'Users click menus to locate answers fast; forcing them to decode clever metaphors spikes friction and bounce rates.',
        },
        {
          id: 'kc-c2-m9-l1-3',
          question: 'What are the three components of a well-written UX error message?',
          selfCheckHint:
            'Plain explanation of what went wrong, clear step to fix it, and calm non-blaming tone.',
        },
      ],
      assignment: {
        id: 'assign-c2-m9-l1',
        title: 'Homepage Hierarchy & UX Microcopy Kit',
        instructions:
          'Pick ONE real or realistic service business (e.g., a mobile bicycle repair workshop, a freelance tax accountant, or an independent web-accessibility auditor). Write: 1. Clean 4-item Top Navigation labels, 2. Full Homepage Hero (H1, Subheadline, Primary CTA, Secondary CTA), 3. A 60-word Contact Page intro + Form Helper line, and 4. Three friendly, specific UX Error Messages (e.g., invalid email, missing date slot, file too large).',
        deliverables: [
          '4-item navigation bar labels',
          'Homepage Hero (H1 + Subhead + dual CTAs)',
          'Contact Page intro + form expectation microcopy',
          '3 rewritten calm, actionable UX error messages',
        ],
        minWords: 180,
        rubric: [
          {
            criterion: '5-Second Hero Clarity & Hierarchy',
            weight: 35,
            description: 'Does the hero instantly communicate target buyer, core value, and clear action?',
          },
          {
            criterion: 'UX Microcopy Quality',
            weight: 30,
            description: 'Are nav labels obvious, form helpers reassuring, and errors non-blaming and actionable?',
          },
          {
            criterion: 'Voice Consistency',
            weight: 20,
            description: 'Does the microcopy match the calm human voice of the main hero?',
          },
          {
            criterion: 'Conciseness',
            weight: 15,
            description: 'Zero filler words.',
          },
        ],
      },
    },
    {
      slug: 'high-converting-landing-and-sales-pages',
      lessonNumber: '9.2',
      title: 'Landing Pages, Sales Pages, Pricing Pages & FAQ Objection Handling',
      estimatedMinutes: 50,
      objectives: [
        'Separate focused single-goal Landing Pages from multi-path Homepages.',
        'Structure Hero headlines, subheadlines, benefits blocks, trust sections, testimonials, Pricing framing, and FAQs.',
        'Design conversion-focused messaging that honors Message-Market Match.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'A Homepage is a welcoming hotel lobby routing visitors to different rooms. A **Landing Page** or **Sales Page** is a single-purpose conversation engineered around *one audience, one promise, and one conversion goal*, with distracting exit paths stripped away.',
            'In this lesson, you will learn how to assemble every core conversion block: Hero, Subheadline, Benefits sections, Trust & Testimonial architecture, Pricing pages, and high-impact FAQs.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Sending paid ad clicks or email subscribers to a busy generic homepage leaks attention across ten menu links. Conversely, dumping visitors onto a poorly structured landing page that repeats the same vague boast five times leaves core pricing and trust questions unanswered.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Assemble a focused Landing or Sales Page through five modular zones:',
          ],
          bullets: [
            'Zone 1 ,  Hero & Message Match: Headline echoes the exact promise from the ad/email that sent the click; Subheadline explains *how* it works and *for whom*; Primary CTA sets clear expectations.',
            'Zone 2 ,  Problem Validation & Mechanism: Briefly mirror the status-quo headache and show the truthful mechanism fixing it.',
            'Zone 3 ,  Scannable Benefits & Visual Proof: Pair short outcome headings ("Export tax-ready logs in 30 seconds") with screenshots/examples and 2–3 lines of concrete detail.',
            'Zone 4 ,  Trust Sections & Curated Testimonials: Avoid "John D. ,  Great product!" fluff. Select quotes that highlight *before skepticism -> specific experience -> concrete result*, placed near relevant claims.',
            'Zone 5 ,  Pricing Transparency, Guarantee & Objection FAQs: Lay out plans cleanly, reverse risk plainly, and turn the FAQ into an objection-clearing powerhouse rather than an afterthought.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'When a visitor clicks an ad promising "A 5-minute invoice checklist for contractors" and lands on a page titled "All-in-One Enterprise Financial Cloud," **cognitive dissonance** spikes and they hit Back within three seconds. Maintaining seamless **Message-Market Match** keeps momentum unbroken.',
            'On **Pricing and FAQ sections**, buyers look closely for hidden catches. Plain-English answers to uncomfortable questions ("What happens if I cancel mid-month?", "Does this integrate with legacy X?") paradoxically *boost* confidence because transparency signals you have nothing to hide.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Combine **Message-Match Hero Framing** with the **Objection-Targeted FAQ Rule**:',
          ],
          bullets: [
            'Headline-Subhead Tag Team: Let H1 carry the clear Outcome/Differentiator (6–12 words); let the Subheadline carry Target Audience + Mechanism + Objection Buffer (15–25 words).',
            'Testimonial Upgrade Method: Never invent quotes; when interviewing real customers, ask "What almost stopped you from buying?" and "What changed in week two?" so their real words become conversion gold.',
            'FAQ Rule: Include at least 4–6 questions drawn from real buyer hesitation (Migration, Time Commitment, Compatibility, Refund/Cancel, Support), never waste FAQ slots on filler like "How do I contact you?"',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four FAQ + Testimonial pairings on a B2B landing page for a team wiki/documentation tool:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fluff Testimonials & Filler FAQ',
              copy: 'Testimonial: "Awesome software! 5 stars!" ,  Alex. FAQ: "Q: Why choose us? A: Because we are passionate about empowering seamless collaboration!"',
              analysis:
                'Zero credibility in the quote and an embarrassing self-promotional ad disguised as an FAQ.',
            },
            {
              tier: 'average',
              label: 'Average ,  Polite Quote, Logistical FAQ Only',
              copy: 'Testimonial: "Our team likes using WikiClean for our SOPs." ,  Dana, Ops Lead. FAQ: "Q: What payment methods do you accept? A: Major credit cards and wire transfers."',
              analysis:
                'Real-sounding, yet too vague to move an undecided buyer.',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Skepticism Quote + Real Objection FAQ',
              copy: 'Testimonial: "We failed to maintain Notion twice because folders grew wild. WikiClean’s stale-doc alerts kept our 14-person support handbook accurate all quarter." ,  Dana R., Support Ops. FAQ: "Q: How painful is importing 200 Google Docs? A: Paste a folder link, formatting and headings import in about 5 minutes with a preview check."',
              analysis:
                'Quote directly mirrors a buyer’s fear ("we already failed at wikis twice"), and the FAQ solves migration anxiety cleanly.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Matched Objection Proof + Honest Boundary FAQ',
              copy: 'Testimonial: "I refused to buy another wiki until I saw the 90-day auto-archive check. Now outdated policies don’t linger silently, every doc has one owner who gets one gentle Slack ping." ,  Dana R., Head of Support (18-person team). FAQ: "Q: What if our team already uses Google Drive heavily? A: Keep Drive for raw spreadsheets and client files. WikiClean is specifically for living team playbooks and onboarding steps, if you only need passive file storage, Drive alone is cheaper and plenty."',
              analysis:
                'Quote validates the exact Unique Mechanism; the FAQ honestly tells buyers when *not* to buy, creating extraordinary buyer confidence.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Apply these landing principles across funnel stages:',
          ],
          scenarios: [
            {
              context: 'Lead-Magnet Opt-In Landing Page',
              situation: 'Converting cold social traffic to a free guide.',
              application:
                'Keep to 1 screen: clear outcome H1, 3 specific bullet takeaways inside the guide, preview visual, 1-field email form, and zero distraction nav.',
            },
            {
              context: 'High-Ticket Service Sales Page',
              situation: 'Pitching a $4,000 messaging sprint.',
              application:
                'Walk cleanly through Hero -> Who It Fits/Doesn’t -> Exact 5-Day Deliverables -> Case Proof -> Pricing & Fit Call FAQ.',
            },
            {
              context: 'Pricing Page',
              situation: 'Helping buyers justify budget internally.',
              application:
                'Include a transparent FAQ answering procurement, annual vs. monthly flexibility, and seat changes.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these landing page conversion leaks:',
          ],
          bullets: [
            'Putting a full top navigation bar with 8 links ("Blog", "Careers", "About") on a paid-ad landing page.',
            'Writing clever pun headlines instead of matching the ad promise clearly.',
            'Faking testimonials or leaving out real customer context (role, team size, specific hurdle).',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Follow this 5-step Landing Page Assembly Workflow:',
          ],
          checklist: [
            'Write down the exact traffic source promise first to lock Message-Market Match.',
            'Draft H1 + Subhead + CTA before designing any lower section.',
            'Map 3–4 scannable Benefit blocks pairing concrete screenshots/demos with outcomes.',
            'Place objection-matched proof near pricing and signup sections.',
            'Write 4–6 candid Objection FAQs, including one honest "Who shouldn’t buy" or "When another tool fits better" note.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your grasp of landing page zones, testimonials, and objection FAQs.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'A great landing page keeps one promise unbroken from click to close. Deliver immediate message match in the hero, prove benefits with real peer context, and turn Pricing and FAQs into candid, risk-removing conversations.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m9-l2-journey',
          type: 'customer-journey-map',
          title: 'Landing Page Visitor Emotional & Decision Journey',
          caption:
            'How copy blocks respond sequentially to what a visitor is silently thinking as they scroll.',
          textSummary:
            'Four-stage scroll map: Arrival (Hero checks relevance), Evaluation (Mechanism & Benefits clarify how), Skepticism (Proof & Trust verify credibility), Decision (Pricing & FAQs remove risk before CTA).',
          personaLabel: 'Skeptical Mid-Market Buyer Arriving From Paid Link',
          stages: [
            {
              id: 'lp-1',
              stageName: '1. Above the Fold (0–5s)',
              customerThought: '"Is this actually what the ad promised?"',
              emotion: 'Impatient, scanning',
              frictionPoint: 'Vague tagline or mismatched promise',
              opportunity: 'Match ad wording cleanly in H1 + Subhead + CTA',
              touchpoint: 'Hero Section',
            },
            {
              id: 'lp-2',
              stageName: '2. Mechanism & Value (5–30s)',
              customerThought: '"Okay, how is this different from what I tried?"',
              emotion: 'Curious, analytical',
              frictionPoint: 'Generic buzzword features',
              opportunity: 'Show concrete workflow + FAB outcomes',
              touchpoint: 'Benefits & Demo Blocks',
            },
            {
              id: 'lp-3',
              stageName: '3. Proof Check (30–60s)',
              customerThought: '"Did it actually work for someone with my constraints?"',
              emotion: 'Skeptical',
              frictionPoint: 'Fake-looking 5-star praise without context',
              opportunity: 'Before-hesitation -> outcome quotes + real cases',
              touchpoint: 'Trust & Proof Zone',
            },
            {
              id: 'lp-4',
              stageName: '4. Close & Risk Check',
              customerThought: '"What’s the catch if we try this?"',
              emotion: 'Cautious',
              frictionPoint: 'Hidden fees or silent migration worries',
              opportunity: 'Transparent pricing + honest FAQs + risk reversal',
              touchpoint: 'Pricing & FAQ Close',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m9-l2-1',
          question: 'Why should a paid-traffic Landing Page omit a busy 8-link website navigation bar?',
          selfCheckHint:
            'Extra links leak focused intent away from the single conversion path and break momentum.',
        },
        {
          id: 'kc-c2-m9-l2-2',
          question: 'What makes a customer testimonial persuasive on a sales page versus generic wallpaper?',
          selfCheckHint:
            'Showing specific initial skepticism, concrete role/context, and a believable practical change.',
        },
        {
          id: 'kc-c2-m9-l2-3',
          question: 'How should you decide which questions belong in a Pricing or Sales Page FAQ?',
          selfCheckHint:
            'Mine real pre-sale objections (migration effort, fit boundaries, billing/refund terms) rather than writing softball self-promo questions.',
        },
      ],
      assignment: {
        id: 'assign-c2-m9-l2',
        title: 'Landing Page Conversion Skeleton & Objection FAQ',
        instructions:
          'Write a complete mid-length Landing Page copy wireframe (300–400 words total) for a focused single-offer service or SaaS tool (e.g., an automated podcast transcript cleaner, or a 1-day Shopify speed audit). Include: 1. Traffic source note (to prove Message-Market Match), 2. Hero (H1 + Subhead + CTA), 3. Three Benefit/Mechanism blocks, 4. One structured Case/Testimonial prompt showing what real proof should highlight (marked clearly as proof placeholder, never invent a fake person), and 5. Three candid Objection FAQs.',
        deliverables: [
          'Message-Match traffic note + Hero section',
          '3 scannable Benefit/Mechanism blocks + proof placement note',
          '3 realistic, candid Objection FAQs + Risk-Reversal CTA',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Hero & Message-Market Match',
            weight: 30,
            description: 'Does the hero align sharply with the traffic source and explain value in 5 seconds?',
          },
          {
            criterion: 'Benefit & Mechanism Clarity',
            weight: 25,
            description: 'Are features translated into concrete, scannable outcomes?',
          },
          {
            criterion: 'Objection FAQ Candor & Depth',
            weight: 30,
            description: 'Do the FAQs dismantle real buyer hesitations honestly rather than pitching fluff?',
          },
          {
            criterion: 'Ethical Restraint & Flow',
            weight: 15,
            description: 'Zero invented testimonials or fake urgency.',
          },
        ],
      },
    },
    {
      slug: 'advertising-copywriting-foundations',
      lessonNumber: '9.3',
      title: 'Advertising Copywriting Foundations: Search, Social, Display, Video & Creative-Message Alignment',
      estimatedMinutes: 45,
      objectives: [
        'Understand the distinct copy mechanics of Paid Social (Meta/LinkedIn), Search (Google Ads), Display, and Video Ad scripts.',
        'Align Audience, Creative Angle, Offer, and Message seamlessly across awareness vs. retargeting ads.',
        'Design disciplined A/B ad copy variations without guessing fake performance metrics.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Writing an ad is completely different from writing a website page: on a website, the visitor already came to you. In an ad, you are interrupting someone mid-scroll or competing beside four rivals inside a search results page.',
            'In this lesson, you will learn the core mechanics of advertising copywriting, Meta, Google Search, LinkedIn, Display, and Video scripts, across brand awareness, lead generation, direct-response, and retargeting. *(Note: Course 4 covers platform ad specs, full media-testing frameworks, and industry ad playbooks in deep intensive detail; here we anchor the copywriting essentials.)*',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Weak ad copy wastes paid budget in two ways: either nobody stops to click because the hook is generic, or the wrong people click an exaggerated promise and bounce instantly off the landing page.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Match ad copy structure strictly to how each ad format meets the user:',
          ],
          bullets: [
            'Search Ads (Google Search): High existing intent, users typed a problem or tool category. Headlines must mirror exact search intent, state key differentiator/qualifier clearly, and fit tight character limits without awkward truncation.',
            'Paid Social (Meta & LinkedIn): Interruption feed, Line 1 of Primary Text + Visual Creative must stop the exact buyer before "See more." LinkedIn favors crisp B2B role relevance and tangible pain/ROI logic; Meta favors vivid everyday scenarios, demonstrations, and relatable hooks.',
            'Display Ads: Ultra-minimal real estate, one bold visual idea, 4–7 word headline, and clear brand/CTA.',
            'Video Ad Scripts (Short & Long Direct-Response): Seconds 0–3 decide everything (Visual pattern interrupt + spoken/text hook). Follow with Problem/Demonstration -> Mechanism & Proof -> Offer & Clear CTA.',
            'Retargeting vs. Cold Awareness Ads: Cold ads educate, hook pain, or introduce a fresh creative angle; Retargeting ads answer objections, share peer proof, and remove trial/purchase risk.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Every successful ad obeys the **Four-Part Alignment Rule**: **Audience x Creative x Offer x Message**. If your visual shows a clean minimalist workspace while your copy screams urgent red-alert panic, the brain spots dissonance and scrolls past. Worse, if the Primary Text repeats the exact same sentence printed on the image, you wasted half your persuasion space.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use **Creative Angle Variation** rather than swapping random synonyms when writing ad tests:',
          ],
          bullets: [
            'Test Distinct Angles First: Angle 1 (Pain/Friction), Angle 2 (Unique Mechanism/Demo), Angle 3 (Social Proof/Case), Angle 4 (Contrarian Myth-Bust).',
            'Complement Creative & Copy: Let the image/video show the visceral problem or outcome; let Primary Text unpack the mechanism/proof; let the Headline state the clean Offer + CTA.',
            'Ad Performance Analysis Restraint: Watch CTR/hook hold together with downstream conversion quality, a clickbait hook with high clicks and zero landing-page action is a losing ad.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four Paid Social ads for a compact electric standing desk aimed at apartment remote workers:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Generic Slogan + Image/Text Redundancy',
              copy: 'Image Text: "Work Better Today!" | Primary Text: "Work better today with our amazing innovative standing desk! Best quality and great prices. Click Shop Now!" | Headline: "Buy Standing Desks."',
              analysis:
                'Repeats the same empty phrase three times, gives zero angle for apartment space constraints, and sounds like generic spam.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clear Specs, Cold Feed Friction',
              copy: 'Primary Text: "Our 42-inch electric standing desk adjusts quietly from 28 to 47 inches and fits small home offices. Shop our seasonal collection today." | Headline: "42-Inch Electric Desk."',
              analysis:
                'Informative, yet misses a hook to stop a scrolling apartment worker.',
            },
            {
              tier: 'good',
              label: 'Good ,  Sharp Pain Angle + Complementary Creative',
              copy: 'Visual: Photo of a tight studio corner with clean cable tray. | Primary Text: "Most standing desks swallow half a small bedroom. TinyDesk gives you full sit-stand height in a 38-inch footprint, with a hidden power strip tray underneath so your living room doesn’t look like an IT closet." | Headline: "Compact Sit-Stand Desk ,  30-Day Home Trial."',
              analysis:
                'Speaks to an exact apartment problem ("looks like an IT closet"), lets the photo prove compactness, and puts trial risk reversal in the headline.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Modular Hook Test + Retargeting Alignment',
              copy: 'Cold Hook Variation A (Pain): "Trying to fit a 60-inch office desk into a studio apartment shouldn’t mean dining beside your printer." | Cold Hook Variation B (Contrarian): "A smaller desk isn’t a compromise if you stop wasting 6 inches on tangled power bricks." | Shared Body: "TinyDesk packs dual-motor sit-stand height into a slim 38x22 walnut top, with one hidden cable channel underneath. Free home shipping and 30-day returns." | Retargeting Follow-Up Headline: "Still measuring your corner? Fit guarantee + free return pickup."',
              analysis:
                'Cleanly separates testable hooks from core proof, aligns visual/copy/offer, and shifts angle intelligently for retargeting hesitation ("still measuring your corner?").',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Apply ad-copy mechanics by channel:',
          ],
          scenarios: [
            {
              context: 'Google Search Ad',
              situation: 'User searches "quiet standing desk small apartment."',
              application:
                'Headline 1: "38-Inch Quiet Standing Desk" | Headline 2: "Fits Small Rooms • Dual Motor" | Description: "Hidden cable tray keeps living spaces tidy. 30-day home trial & free returns."',
            },
            {
              context: 'LinkedIn Lead Gen Ad',
              situation: 'Promoting a B2B benchmark guide to HR directors.',
              application:
                'Lead with a sharp role pain, name 2 concrete insights inside the guide, and clarify "Zero sales call required to download."',
            },
            {
              context: '15–30s Video Ad Script',
              situation: 'Launching a stain-resistant work shirt.',
              application:
                'Second 0–2 shows coffee splashing harmlessly off sleeve (visual hook) while voice says "This isn’t a raincoat, it’s breathable cotton" before showing mechanism and offer.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these paid-ad writing blunders:',
          ],
          bullets: [
            'Repeating the exact same 5 words on the ad image, primary text line 1, and link headline.',
            'Writing cold awareness copy for retargeting audiences who already visited Checkout.',
            'Optimizing solely for outrageous clicks when the landing page cannot deliver on the hook.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Follow this 5-step Ad Copy Drafting Routine:',
          ],
          checklist: [
            'Lock the 4-Part Alignment brief first: Audience, Creative Visual, Offer, Message.',
            'Check channel constraints (character caps for Search; mobile truncation for Social; 3-second mute hook for Video).',
            'Ensure Image/Video and Text play complementary roles, no dead repetition.',
            'Draft 3 distinct Creative Angles (not tiny synonym swaps) for testing.',
            'Verify the landing page H1 matches the ad’s exact promise.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review ad alignment, creative angles, and channel differences.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Effective ad copy never works alone, it locks Audience, Creative, Offer, and Message into one clean arrow. Stop scrolls with distinct angles, match intent by channel, and protect landing-page continuity.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m9-l3-rel',
          type: 'relationship-diagram',
          title: 'The Four-Way Ad Alignment Engine',
          caption:
            'When any one of Audience, Creative, Offer, or Message drifts out of alignment, ad performance drops.',
          textSummary:
            'Network diagram connecting Audience Awareness, Visual/Video Creative, Offer Terms, and Written Message, showing complementary roles rather than duplication.',
          pattern: 'network',
          entities: [
            { id: 'e-aud', label: 'Audience', role: 'Awareness level & urgent pain', isPrimary: true },
            { id: 'e-cre', label: 'Creative Visual', role: 'Stops scroll & shows tension/demo' },
            { id: 'e-msg', label: 'Written Message', role: 'Explains mechanism & frames proof' },
            { id: 'e-off', label: 'Offer & Landing', role: 'Low-friction next step matching promise' },
          ],
          connections: [
            { from: 'e-aud', to: 'e-cre', label: 'Signals self-relevance in 2s', direction: 'two-way' },
            { from: 'e-cre', to: 'e-msg', label: 'Complements without repeating', direction: 'two-way' },
            { from: 'e-msg', to: 'e-off', label: 'Justifies action & sets expectations', direction: 'one-way' },
            { from: 'e-off', to: 'e-aud', label: 'Matches readiness (cold vs. retarget)', direction: 'two-way' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m9-l3-1',
          question: 'Why should an ad’s Primary Text complement the visual creative instead of repeating the image headline word-for-word?',
          selfCheckHint:
            'Visual + text occupy distinct mental channels; repeating wastes precious real estate you need for proof, mechanism, or offer.',
        },
        {
          id: 'kc-c2-m9-l3-2',
          question: 'How should a Retargeting ad differ in angle from a Cold Awareness ad?',
          selfCheckHint:
            'Cold ads hook pain or curiosity; retargeting ads resolve hesitations (sizing, setup, price, guarantee) for someone who already looked.',
        },
        {
          id: 'kc-c2-m9-l3-3',
          question: 'Why is testing two genuinely different Creative Angles (e.g., Pain vs. Contrarian Mechanism) more informative than testing two synonyms?',
          selfCheckHint:
            'Angle tests reveal what buyers actually care about; tiny word swaps rarely change fundamental conversion dynamics.',
        },
      ],
      assignment: {
        id: 'assign-c2-m9-l3',
        title: 'Multi-Channel Ad Alignment Pack',
        instructions:
          'Choose ONE tangible product or focused service (e.g., noise-canceling sleep earbuds, a weekend leather tote, or a 1-hour website speed checkup). Write: 1. A 4-Part Alignment Brief (Audience, Visual Idea, Offer, Message), 2. Two Paid Social Ad variations testing genuinely different angles (Pain vs. Mechanism/Contrarian, 50–80 words each + headline), 3. One Google Search Ad (3 tight Headlines under 30 chars each + 2 Descriptions under 90 chars each), and 4. One Retargeting Ad addressing the #1 hesitation.',
        deliverables: [
          '4-Part Alignment Brief',
          '2 distinct Cold Social Ad angles + headlines',
          '1 Google Search Ad obeying character limits',
          '1 Objection-focused Retargeting Ad',
        ],
        minWords: 250,
        rubric: [
          {
            criterion: 'Creative-Message-Offer Alignment',
            weight: 35,
            description: 'Do visual cues, text, and offer reinforce one coherent promise without repetition?',
          },
          {
            criterion: 'Channel Fit & Format Discipline',
            weight: 30,
            description: 'Do Social, Search, and Retargeting ads genuinely reflect channel intent and character limits?',
          },
          {
            criterion: 'Angle Differentiation',
            weight: 20,
            description: 'Are the two cold angles genuinely distinct strategically?',
          },
          {
            criterion: 'Clarity & Persuasive Craft',
            weight: 15,
            description: 'Crisp hooks, zero fluff or fake claims.',
          },
        ],
      },
    },
    {
      slug: 'product-and-ecommerce-copywriting',
      lessonNumber: '9.4',
      title: 'Product & E-Commerce Copywriting: Titles, Descriptions, Category Pages, Upsells & Cart Recovery',
      estimatedMinutes: 45,
      objectives: [
        'Write high-clarity Product Titles, Descriptions, Story snippets, and Review-driven benefit copy.',
        'Structure Category/Collection pages, Comparison blocks, Launch promos, Upsells, Cross-sells, and Abandoned Cart messages.',
        'Reduce product returns and hesitation by setting accurate sensory and sizing expectations.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'In a physical store, customers pick up a jacket, feel the zipper weight, check fabric thickness, and ask a clerk how it washes. Online, **your copy IS their hands and eyes**.',
            'In this lesson, you will learn how to write every key e-commerce asset: product titles, descriptions, product storytelling, category/collection copy, comparison copy, upsells/cross-sells, abandoned cart reminders, product FAQs, and marketplace listings.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Generic manufacturer spec dumps ("100% Cotton, Imported, Machine Wash") leave buyers guessing about fit, weight, warmth, and durability, which depresses add-to-cart rates *and* inflates costly returns when reality disappoints.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Master the core e-commerce writing surfaces:',
          ],
          bullets: [
            'Product Titles & Marketplace Listings: Front-load searchable clarity (Brand/Item + Material/Key Spec + Use Case) without keyword-stuffed gibberish.',
            'Product Descriptions (Sensory + FAB + Fit): Open with a 2-sentence lifestyle/problem summary, pair 3–5 scannable FAB bullets translating material specs into daily moments, and state exact sizing/care honestly.',
            'Category & Collection Pages: Write 40–70 crisp intro words at the top helping shoppers orient ("Lightweight linen for humid commutes vs. heavy twill for crisp mornings"), saving deeper SEO context for below the product grid.',
            'Product Comparisons: Compare your own tiers honestly ("Model A for daily city carry; Model B for 4-day flights") so buyers pick right the first time.',
            'Upsells & Cross-Sells: Keep helpful, never pushy, frame around *protecting or completing* the primary item ("Add cedar shoe trees to hold toe shape" rather than random junk).',
            'Abandoned Cart Messaging: Email 1 (2–4 hrs): helpful reminder + direct cart link (no instant panic discount); Email 2 (24–48 hrs): answer top hesitation (shipping, returns, sizing) + review proof; Email 3: final calm check-in.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Online shoppers experience **tactile uncertainty** ("Will this fabric feel scratchy? Will it fit my 16-inch laptop?"). Review-based messaging, borrowing the exact words past buyers used in 4- and 5-star reviews ("Heavy enough to drape nicely, light enough for May evenings"), anchors physical expectations and lowers return anxiety.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **3-Part Product Page Formula**:',
          ],
          bullets: [
            '1. Human Hook & Use-Case Frame (2 sentences): When and why someone reaches for this item.',
            '2. FAB Bullet Stack (3–5 scannable lines): Material/Feature -> Practical Advantage -> Everyday Payoff.',
            '3. Tactile Truth & Fit/Care Block: Honest weight, texture, dimensions, compatibility, and care, drawn directly from product truth and customer reviews.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four product descriptions for an insulated stainless-steel travel tumbler ($34):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Factory Spec Dump + Empty Buzzwords',
              copy: '20oz Insulated Tumbler. Double-wall vacuum stainless steel. BPA free. Great for hot or cold drinks! Elevate your hydration lifestyle today!',
              analysis:
                'Says nothing a $9 knockoff doesn’t say. Doesn’t answer whether it leaks in a backpack or fits a car cupholder.',
            },
            {
              tier: 'average',
              label: 'Average ,  Pleasant, Missing Key Buyer Doubts',
              copy: 'Keep your coffee hot for hours with our 20oz insulated tumbler. Built from durable stainless steel with a sleek matte finish that’s easy to clean.',
              analysis:
                'Readable, yet leaves practical questions unanswered (lid leak resistance, cupholder fit, dishwasher safety).',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Daily Moments + FAB Clarity',
              copy: 'Built for bumpy morning commutes, not just desk coasters. Double-wall vacuum steel keeps pour-over hot through noon meetings without sweating onto paperwork, while a tapered base drops cleanly into standard car cupholders and a locking gasket lid stops bag spills.',
              analysis:
                'Translates every feature into commuter scenes and answers leak/cupholder worries directly.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Sensory Detail + Review-Grounded Fit + Honest Limits',
              copy: 'Skip lukewarm drive-thru coffee and messy backpack lids. Our 20oz Commuter Tumbler pairs 18/8 vacuum-insulated steel with a tapered 2.75-inch base that slides straight into tight car cupholders, and a quarter-turn silicone lock lid you can toss beside a laptop without leaks. Powder-coated matte grip never sweats on summer desks.\n\nSpecs & Honest Care: Dishwasher-safe lid (hand-wash brushed copper finish to preserve sheen). Fits espresso machines up to 6.8" clearance. Backed by a 5-year gasket replacement guarantee.',
              analysis:
                'Answers every tactile/compatibility question ("tapered 2.75-inch base", "6.8-inch espresso clearance"), gives an honest care caveat, and avoids bloated hype.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Apply e-commerce craft across supporting assets:',
          ],
          scenarios: [
            {
              context: 'Abandoned Cart Email',
              situation: 'Shopper left a $120 backpack in cart.',
              application:
                'Lead with a helpful question ("Still deciding if the 15L fits a 16-inch MacBook?"), answer sizing plainly, include a 2-line peer quote, and link straight back to cart.',
            },
            {
              context: 'Cross-Sell Box at Cart',
              situation: 'Customer is buying leather boots.',
              application:
                'Offer waterproofing wax with 1 clear sentence ("3-minute coat protects seams from first-week salt stains") instead of unrelated impulse trinkets.',
            },
            {
              context: 'Collection Page Intro',
              situation: 'Selling four models of running socks.',
              application:
                'Write a 45-word top guide separating Cushioning vs. Breathability so shoppers click the right SKU fast.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these e-commerce copy traps:',
          ],
          bullets: [
            'Sending an immediate "20% OFF!" coupon 30 minutes into every abandoned cart, trains shoppers to abandon carts deliberately.',
            'Hiding sizing or material limitations, which boosts short-term clicks and wrecks net profit via returns.',
            'Writing identical descriptions across 8 slightly different models so comparison shoppers can’t decide.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 5-step E-Commerce Copy Checklist:',
          ],
          checklist: [
            'Read 10 real 2-star to 4-star customer reviews to spot recurring sizing, smell, weight, or compatibility questions.',
            'Front-load searchable Product Title clarity without spammy repetition.',
            'Translate every technical spec into a concrete physical moment via FAB.',
            'Include honest care/compatibility limits to lower returns.',
            'Make upsells/cross-sells genuinely protective or complementary.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Verify your mastery of e-commerce descriptions, comparisons, and cart recovery.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great e-commerce copy replaces physical touch with vivid sensory certainty. Translate specs into everyday scenes, answer sizing and compatibility doubts honestly, and make cart reminders helpful rather than desperate.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m9-l4-before-after',
          type: 'before-after',
          title: 'Factory Spec Dump vs. Sensory FAB Product Copy',
          caption:
            'How translating measurements into daily scenes answers unspoken buyer questions.',
          textSummary:
            'Before: generic manufacturer bullet specs leaving leak and cupholder worries unanswered. After: sensory FAB copy giving exact base width, lock lid reassurance, and honest care guidance.',
          context: 'E-Commerce Product Description',
          before: {
            label: 'Before (Manufacturer Spec Dump)',
            content:
              '20oz Stainless Steel Tumbler. Double-wall insulated. BPA-free lid. Modern matte finish. Perfect for coffee or tea on the go!',
            notes: [
              'Answers zero tactile or compatibility doubts',
              'Could belong to any generic $8 import',
              'Zero differentiation or return prevention',
            ],
          },
          after: {
            label: 'After (Sensory FAB + Tactile Certainty)',
            content:
              'Tapered 2.75" base slides cleanly into tight car cupholders; quarter-turn locking lid sits beside your laptop without bag leaks. Double-wall 18/8 steel keeps morning coffee hot past noon without desk rings. Top-rack dishwasher-safe lid; hand-wash matte body to keep finish crisp.',
            notes: [
              'Turns 2.75" spec into instant car-cupholder relief',
              'Removes bag-leak fear next to electronics',
              'Sets honest care expectations to prevent complaints',
            ],
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m9-l4-1',
          question: 'Why should e-commerce writers read 2-star to 4-star reviews before writing product descriptions?',
          selfCheckHint:
            'Mid-rating reviews reveal the exact sizing surprises, compatibility doubts, and unmet expectations that stop hesitant buyers, or drive returns.',
        },
        {
          id: 'kc-c2-m9-l4-2',
          question: 'Why is offering an instant 20% discount in Abandoned Cart Email #1 often a bad habit?',
          selfCheckHint:
            'It shrinks margin unnecessarily and trains repeat customers to abandon carts on purpose to farm coupons, helpful reminders and objection answers work first.',
        },
        {
          id: 'kc-c2-m9-l4-3',
          question: 'What makes a cross-sell feel helpful rather than spammy at checkout?',
          selfCheckHint:
            'It directly protects, maintains, or completes the item already in the cart (e.g., lens cloth for glasses, wax for leather boots).',
        },
      ],
      assignment: {
        id: 'assign-c2-m9-l4',
        title: 'Complete E-Commerce Product Page & Cart Recovery Trio',
        instructions:
          'Pick ONE physical consumer product (e.g., a ceramic pour-over kettle, a canvas weekender bag, or a desk lamp). Write: 1. Clean searchable Product Title, 2. Full Product Description (120–160 words using sensory FAB + honest fit/care/compatibility block), 3. One helpful Cross-Sell line (25–40 words), and 4. Abandoned Cart Email #1 (60–90 words, no discount bribe, helpful objection-aware tone).',
        deliverables: [
          'Search-friendly Product Title',
          '120–160 word sensory FAB Product Description with honest limits/care',
          'Helpful Cross-Sell suggestion + 60–90 word Abandoned Cart Email #1',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Sensory & FAB Translation',
            weight: 35,
            description: 'Are materials and specs translated vividly into real physical moments?',
          },
          {
            criterion: 'Tactile Certainty & Honesty',
            weight: 25,
            description: 'Does the copy set clear sizing, compatibility, or care expectations to prevent returns?',
          },
          {
            criterion: 'Cross-Sell & Cart Recovery Tone',
            weight: 25,
            description: 'Are both genuinely helpful and free of pushy gimmicks?',
          },
          {
            criterion: 'Scannability & Economy',
            weight: 15,
            description: 'Clean hierarchy and crisp wording.',
          },
        ],
      },
    },
  ],
};
