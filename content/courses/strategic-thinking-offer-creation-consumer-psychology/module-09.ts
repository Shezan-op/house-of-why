import type { Module } from '../../types.ts';

export const module09: Module = {
  slug: 'offer-creation-and-value-engineering',
  moduleNumber: 9,
  title: 'Offer Creation & Value Engineering',
  description:
    'Cross into the second major pillar: distinguish a bare product or skill from a structured commercial offer, engineer core offers alongside bonuses, bundles, tiers, and productised retainers, and apply the Value Equation as a disciplined strategic heuristic to boost real customer value.',
  simulation: {
    id: 'sim-m9-offer-architect',
    title: 'The Offer Architect: Turning Commodity Nutrition Coaching Into a Compelling Offer',
    personaRole: 'Offer Strategist advising a certified nutritionist stuck selling $75/hour sessions',
    scenarioBrief:
      'Elena is an experienced registered nutritionist charging $75/hour for "1-on-1 Nutrition Advice." Clients book 1–2 sporadic sessions, receive generic meal handouts, complain that grocery shopping takes too long, and vanish by week 3. She earns barely enough to cover rent while working scattered hours.',
    constraints: [
      'Do NOT invent fake "$10,000 bonus stacks" or unrealistic weight-loss guarantees.',
      'Separate the raw service ("talking for 60 minutes") from a structured transformation offer.',
      'Use the Value Equation as a practical diagnostic heuristic while preserving Elena’s real delivery capacity.',
    ],
    stages: [
      {
        id: 'sim-m9-s1',
        stageTitle: 'Stage 1: Product vs. Offer & Segment Focus',
        situation:
          'Elena currently serves "anyone wanting to eat healthier" by selling loose hours.',
        prompt:
          'Pick ONE high-urgency segment (e.g., busy postpartum parents, pre-diabetic desk professionals, or endurance amateur runners) and define the Core Value Proposition, Desired Transformation, and why hourly selling kills Perceived Value and Feasibility.',
        selfCheckPoints: [
          'Did you pick a clear, high-urgency segment rather than "everyone"?',
          'Did you shift from selling raw minutes to selling a concrete 6–8 week outcome?',
        ],
        debriefNote:
          'Hourly nutrition calls reward slowness and dump all execution effort (recipes, grocery lists, restaurant swaps) onto an exhausted client. Picking one specific segment lets Elena pre-build repeatable assets that multiply real value.',
      },
      {
        id: 'sim-m9-s2',
        stageTitle: 'Stage 2: Engineering the Offer Stack & Value Equation Levers',
        situation:
          'Clients quit because Sunday grocery planning and Monday cravings derail them between appointments.',
        prompt:
          'Architect a Core Offer + 2–3 obstacle-removing Bonuses/Tools + Tiered/Hybrid Packaging, explicitly addressing all four Value Equation levers (Desired Outcome, Perceived Likelihood, Time Delay, Effort & Sacrifice) without sacrificing simplicity.',
        selfCheckPoints: [
          'Does every bonus directly remove a real execution obstacle (like grocery lists or mid-week restaurant swaps) instead of filler e-books?',
          'Did you cut Time Delay (quick Week-1 win) and Effort without overloading Elena’s calendar?',
        ],
        debriefNote:
          'Pairing a 6-Week Reset Core Program with a 15-Minute Supermarket Map, 5-Minute Takeout Rescue Guide, and async Friday voice-check-ins cuts Effort and Time Delay dramatically while keeping Elena’s live hours tightly capped.',
      },
      {
        id: 'sim-m9-s3',
        stageTitle: 'Stage 3: Offer Feasibility & Continuity Architecture',
        situation:
          'Elena fears burning out if 15 clients message her nonstop.',
        prompt:
          'Define explicit delivery boundaries, exclusions, and an optional low-effort recurring Continuity/Membership tier after the 6-week core sprint.',
        selfCheckPoints: [
          'Did you protect gross margin and clinician sanity with clear async windows and exclusions?',
          'Does the post-sprint recurring tier feel naturally helpful rather than forced lock-in?',
        ],
        debriefNote:
          'Capping async check-ins to Tue/Fri batch hours and offering a $49/month Seasonal Menu & Monthly Q&A Club turns one-off hourly appointments into healthy, predictable recurring revenue.',
      },
    ],
  },
  lessons: [
    {
      slug: '9-1-offer-fundamentals-product-vs-offer-and-value-propositions',
      lessonNumber: '9.1',
      title: 'Offer Fundamentals: Product vs. Offer & Core Value Propositions',
      estimatedMinutes: 45,
      objectives: [
        'Explain clearly how an Offer differs from a bare Product, Service, Feature, or Discount Promotion.',
        'Craft sharp Core Value Propositions (UVP/USP) grounded in desired customer outcomes and transformations.',
        'Balance Offer Attractiveness, Perceived vs. Actual Value, Operational Feasibility, and Commercial Profitability.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most beginners think "building a good product" or "having a useful skill" is enough, and if it does not sell, they slap a 20% discount coupon on top and call that an offer. In reality, a Product is only the raw engine. An Offer is the entire vehicle, steering wheel, warranty, fuel guide, and price tag wrapped around that engine so a real human can use it safely.',
            'In this lesson, you will learn the exact difference between a product, a service, a feature, a promotion, and a true commercial Offer, and how to build offers that balance buyer desire with delivery feasibility and profit.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Two coaches or two software companies can deliver the exact same underlying skill or tool, yet one scrapes by at commodity pricing while the other commands 3x margins with a waitlist. Almost always, the difference lives in the Offer architecture, how clearly the outcome is framed, how smoothly friction is removed, and how fairly risk is handled.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Distinguish every foundational building block cleanly:'],
          bullets: [
            'Product vs. Service vs. Feature vs. Promotion vs. Offer: A Product/Service is what you make or perform; a Feature is a technical attribute; a Promotion is a temporary price/perk incentive; an Offer is the complete commercial promise, Who it is for, Desired Outcome, Deliverables, Terms, Price, and Risk Reversal.',
            'Core Value Proposition (UVP / USP): The clear, credible reason a specific buyer chooses your solution over alternatives and "doing nothing", combining Outcome + Differentiation + Proof.',
            'Customer Outcome & Desired Transformation: Where the buyer starts (painful messy Before) -> Where they arrive (measurable, calmer After).',
            'Problem-Solution Fit vs. Offer-Market Fit: Problem-Solution Fit proves the mechanism works; Offer-Market Fit proves buyers willingly accept your specific price, terms, messaging, and delivery packaging at profitable acquisition costs.',
            'Offer Clarity & Relevance: Can the right prospect grasp what they get, what it replaces, and why it fits them in under 10 seconds?',
            'Perceived Value vs. Actual Value: Perceived value drives the purchase decision; Actual delivered value drives retention, referrals, and ethics. Both must stay high.',
            'The Three Commercial Pillars: Attractiveness (buyers say yes) × Feasibility (you can deliver reliably) × Profitability (healthy contribution margin after CAC).',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Build a core offer from the outside in, never from raw features outward. Start with the Target Segment + Urgent Pain discovered in Modules 3–7. Define the exact Desired Transformation in plain concrete words ("From chaotic manual client onboarding -> repeatable 15-minute portal live in 14 days"). Next, wrap the raw product/service with the exact support, timeline, terms, and proof required for a cautious buyer to trust it.',
            'Finally, stress-test against Feasibility and Profitability: if an attractive offer requires 40 hours of senior staff time at a price buyers only pay $1,200 for, the offer is attractive yet commercially broken.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Notice how a bare product forces buyers to do hard mental translation: "Okay, I get 4 hours of accounting, does that include fixing last year’s messy receipts, or will they charge surprise hourly fees? Will my staff need to manage it?" Every unanswered question lowers Perceived Value and inflates Perceived Effort.',
            'A well-engineered Offer answers those silent doubts before they turn into "I will think about it."',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the 4-Check Offer Viability Triangle: Desirable Outcome (Willingness to Pay) + Crystal Clarity (Offer Messaging) + Delivery Feasibility (Repeatable Operations) + Profitable Unit Math (Margin after CAC).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See Product vs. Offer transformation across four levels:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Selling a loose $18 bag of coffee beans vs. a "Weekend Pour-Over Starter Kit."',
              application:
                'Kit pairs pre-weighed fresh beans + 20 paper filters + 3-step brew temperature card for $28, higher margin and vastly better morning outcome for beginners.',
            },
            {
              context: 'Consumer example',
              situation: 'Guitar lessons at $50/hour vs. "Play Your First 3 Songs Smoothly in 21 Days" beginner package.',
              application:
                'Same instructor skill, packaged around a concrete milestone, tuning guide, and 5-minute daily practice video tracker.',
            },
            {
              context: 'Business example',
              situation: '"Freelance Webflow development ($85/hr)" vs. "14-Day SaaS Pricing-Page Rebuild ($3,800 flat)."',
              application:
                'Replaces open-ended hourly fear with fixed timeline, conversion wireframe, mobile QA, and clean launch handoff.',
            },
            {
              context: 'Advanced professional example',
              situation: 'An enterprise AI search API competing on raw token latency vs. "SOC2-Ready Internal Support Copilot Launch Package."',
              application:
                'Bundles API access with pre-built connector templates, PII redaction guardrails, and 30-day pilot governance, unlocking enterprise procurement fast.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three ways of presenting a B2B copywriting service:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Bare Skill + Random Discount',
              context: 'Freelance copywriter outreach.',
              copy: '"I write blogs, emails, and landing pages for $60/hour. Book this week for 25% off!"',
              analysis:
                'No target segment, no outcome clarity, hourly conflict of interest, and cheapening discount.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Vague Benefit Slogan',
              context: 'Copywriting agency homepage.',
              copy: '"High-converting copywriting that grows your brand and boosts sales fast!"',
              analysis:
                'States a generic wish ("grows your brand") without specific scope, audience fit, mechanism, or risk clarity.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Complete Outcome-Anchored Offer',
              context: 'B2B SaaS conversion specialist.',
              copy: '"10-Day Trial-to-Paid Onboarding Email & Empty-State Rewrite for Seed/Series-A SaaS ($3,200 flat). Includes session-drop audit, 7 lifecycle emails, in-app Day-1 prompts, and 2 revision passes, zero ongoing retainer required."',
              analysis:
                'Crisp ICP, sharp outcome, exact deliverables, clear timeline, and clean zero-lock-in terms.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Take one raw skill or product you know and fill out a 6-Line Offer Card: (1) Exact Buyer, (2) Painful Before State, (3) Concrete After Outcome, (4) Exact Scope & Timeline, (5) Price & Terms, (6) One Honest Safeguard.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Watch for these foundational offer traps:'],
          bullets: [
            'Equating "Offer" with "Discount Coupon", discounts are promotions, not value architecture.',
            'Promising vague transformations ("10x your life") instead of concrete, believable milestones.',
            'Ignoring Actual Value: slick packaging that disappoints during delivery poisons repeat business permanently.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the Product-to-Offer Upgrade Checklist:'],
          checklist: [
            '1. Name the specific segment and starting pain (no "for everyone").',
            '2. Define the concrete Before -> After transformation in plain measurable terms.',
            '3. Wrap the bare product/skill with clear timeline, scope boundaries, and onboarding simplicity.',
            '4. Write a 1-sentence UVP contrasting your mechanism against existing alternatives.',
            '5. Check both sides: Perceived Value earns the yes; Actual Value + Feasibility + Profit Margin earn renewals.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your command of Product vs. Offer and Offer-Market Fit.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Customers rarely buy raw features or loose hours, they buy clear, believable, low-friction outcomes. Turn products into structured offers that align perceived clarity, actual delivery excellence, and sustainable margins.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-9-1-product-vs-offer',
          type: 'comparison-diagram',
          title: 'Bare Product / Skill vs. Engineered Commercial Offer',
          caption: 'The exact same underlying expertise commands dramatically higher trust and margins when packaged as an offer.',
          textSummary:
            'Compares a bare skill or product (hourly/commodity features, unclear timeline, buyer bears all risk) against an engineered offer (specific buyer outcome, bounded scope, friction-relieving tools, fair risk terms).',
          leftLabel: 'Bare Product / Loose Skill',
          rightLabel: 'Engineered Commercial Offer',
          rows: [
            {
              dimension: 'Core Framing',
              left: '"1-hour design consultation" or "500GB cloud storage"',
              right: '"14-Day Checkout Redesign Sprint" or "Zero-Stress Team Backup"',
              takeaway: 'Outcomes sell clearer than units.',
            },
            {
              dimension: 'Buyer Ambiguity',
              left: 'Buyer guesses how many hours/steps it will take.',
              right: 'Fixed timeline, exact deliverables, clear exclusions.',
              takeaway: 'Eliminates Ambiguity Aversion.',
            },
            {
              dimension: 'Execution Friction',
              left: 'Buyer handles prep, templates, and cleanup alone.',
              right: 'Includes kickoff guide, templates, or setup concierge.',
              takeaway: 'Lowers Effort & Sacrifice.',
            },
            {
              dimension: 'Commercial Positioning',
              left: 'Compared purely on hourly rate or lowest SKU price.',
              right: 'Evaluated against ROI of solved problem and risk safety.',
              takeaway: 'Protects gross margin.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-9-1-1',
          question: 'Explain in plain English the difference between a Product, a Promotion, and an Offer.',
          selfCheckHint:
            'A Product is the core item or skill; a Promotion is a temporary discount or perk; an Offer is the complete package of outcome, deliverables, pricing, terms, support, and risk reversal.',
        },
        {
          id: 'kc-9-1-2',
          question: 'How does Offer-Market Fit go beyond Problem-Solution Fit?',
          selfCheckHint:
            'Problem-Solution Fit means your solution works technically for the pain; Offer-Market Fit proves real buyers accept your specific price, packaging, and terms profitably at scale.',
        },
        {
          id: 'kc-9-1-3',
          question: 'Why must Perceived Value and Actual Value both stay high?',
          selfCheckHint:
            'Without Perceived Value, buyers never try the offer; without Actual Value, buyers churn, request refunds, and damage reputation.',
        },
      ],
      assignment: {
        id: 'assign-9-1',
        title: 'Product-to-Offer Transformation Card',
        instructions:
          'Pick a raw commodity skill or bare product (e.g., hourly bookkeeping, basic website hosting, guitar lessons, or standalone collagen powder). Transform it into a complete, non-discounted Offer by specifying: (1) Narrow Target Segment & Urgent Pain, (2) Concrete Before -> After Transformation, (3) 1-Sentence UVP, (4) Fixed Scope & Timeline with 2 explicit Exclusions, and (5) Feasibility & Margin Check explaining why you can deliver Actual Value profitably.',
        deliverables: [
          '6-part Offer Card transforming bare product into structured outcome.',
          '2 explicit scope exclusions protecting margin.',
          'Feasibility & Actual Value check.',
        ],
        minWords: 250,
        rubric: [
          {
            criterion: 'Transformation Clarity',
            weight: 35,
            description: 'Moves cleanly from raw features/hours to specific concrete customer outcome.',
          },
          {
            criterion: 'Offer Completeness & Boundaries',
            weight: 35,
            description: 'Specifies scope, timeline, exclusions, and UVP clearly without discount reliance.',
          },
          {
            criterion: 'Feasibility & Profitability Realism',
            weight: 30,
            description: 'Demonstrates honest delivery math and high Actual Value.',
          },
        ],
      },
    },
    {
      slug: '9-2-offer-engineering-components-stacks-and-packaging',
      lessonNumber: '9.2',
      title: 'Offer Engineering: Components, Stacks, Tiers & Packaging Architectures',
      estimatedMinutes: 50,
      objectives: [
        'Combine Core Offers, Bonuses, Bundles, Add-ons, Upsells, Downsells, and Cross-sells into coherent offer systems.',
        'Select wisely across Subscriptions, Retainers, Tiered, Productised, Custom, Outcome-Based, Membership, and Hybrid offer models.',
        'Structure multi-component offers so every piece increases clarity rather than creating bloat.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Great offers are engineered like modular architecture, not thrown together randomly. Once you have a clear Core Offer, you can surround it with smart Components (relevant bonuses, thoughtful bundles, optional add-ons, logical upsells/downsells/cross-sells) and pick the right Packaging Model (productised sprint, tiered plans, retainer, subscription, membership, digital product, or hybrid).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most businesses either leave huge value on the table by selling only one rigid price tag (losing both smaller buyers and big spenders), OR they bolt random junk onto their core service until buyers feel confused and overwhelmed. Learning clean Offer Engineering lets you serve multiple readiness levels while boosting revenue per customer ethically.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Understand every engineering lever and package type:'],
          bullets: [
            'Core Offer (Core Product / Core Service): The central engine delivering the main promised result.',
            'Bonuses vs. Bundles vs. Add-Ons: Bonuses are included tools/accelerators removing the next obstacle; Bundles group complementary items together at better combined value; Add-ons are paid optional upgrades buyers choose only if needed (keeping core clean and affordable).',
            'Upsells, Downsells & Cross-Sells: Upsell upgrades capacity/speed/done-for-you support for high-intent buyers; Downsell offers a smaller, lower-risk entry point (e.g., self-serve or diagnostic sprint) when someone cannot commit to flagship pricing; Cross-sell solves an adjacent need created by the first win.',
            'Entry-Level / Low-Ticket vs. High-Ticket / Premium: Low-ticket entry offers build trust and prove competence quickly; High-ticket premium offers deliver deep done-for-you speed, custom judgment, or high-stakes transformation.',
            'Productised Services vs. Custom Services: Productised fixes scope/timeline/price for repeatability and high margin; Custom tailors architecture for complex, non-standard enterprise needs.',
            'Recurring Models (Subscriptions, Retainers, Memberships): Subscriptions grant ongoing tool/content access; Retainers reserve ongoing capacity/advisory; Memberships combine curated resources, peers, and continuity.',
            'Outcome-Based & Hybrid Offers: Outcome-based ties part of compensation to verified milestones (use ONLY when you control key levers and measurement is crystal clear!); Hybrid blends scalable digital assets with targeted live coaching or service.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Engineer an Offer Ecosystem rather than a single dead-end SKU: Start with the Core Offer solving Problem #1. Ask: "Once a customer buys this, what immediate friction stops them from succeeding?" Turn that answer into 1–2 tightly focused Bonuses (e.g., kickoff checklist, template library). Next, ask: "Who loves the core result yet needs either a lighter entry step or faster hands-free execution?" That defines your Downsell (diagnostic sprint / DIY kit) and your Upsell (Done-For-You implementation or ongoing Retainer).',
            'Keep every component visible and uncluttered: buyers should immediately grasp what the Core does, why each Bonus matters, and why Tier B differs from Tier A.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'A smart Downsell saves relationships that hard-selling would lose: instead of pressuring a cautious $1,000-budget prospect into a $6,000 retainer, offering a $1,200 Productised Audit delivers real value today and builds the trust that converts them into a $6,000 client next quarter.',
            'Meanwhile, separating optional Add-ons prevents bloating the Core price for buyers who do not want extras, protecting both simplicity and gross margin.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Map your Offer Ecosystem Ladder: Entry / Diagnostic Wedge -> Core Productised or Tiered Offer -> Implementation / Speed Upsell -> Ongoing Retention Continuity (Subscription / Retainer / Membership) + Ethical Downsell.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See offer packaging and engineering across four contexts:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'A neighbourhood bike mechanic offering a "Spring Commuter Safety Tune-Up."',
              application:
                'Core: full safety tune-up ($95). Cross-sell: rain-chain lube + rechargeable rear light ($30). Membership: annual commuter flat-repair pass ($120/yr).',
            },
            {
              context: 'Consumer example',
              situation: 'An e-commerce standing-desk brand.',
              application:
                'Core: Desk frame + top. Optional Add-on: dual monitor arm (keeps base price crisp). Bonus: cable-routing clips + posture height guide. Upsell: white-glove in-room assembly.',
            },
            {
              context: 'Business example',
              situation: 'A B2B SEO agency restructuring messy custom retainers.',
              application:
                'Entry Offer: $1,800 Technical & Content Opportunity Audit (credited if upgrading). Core Tiered Retainer: Growth vs. Authority productised sprints. Hybrid Bonus: internal team Loom SOP library.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A SaaS workflow platform layering Enterprise Hybrid packaging.',
              application:
                'Core: per-seat SaaS subscription. Paid Onboarding Add-on: 14-day Guided Migration Sprint (beats Status Quo friction). Premium Tier: dedicated SLA + quarterly workflow review.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three offer architectures for a B2B video production firm:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Kitchen-Sink Bloat + Pushy Upsell',
              context: 'Video studio pitch.',
              copy: '"$8,000 Custom Video Package + 12 unrelated stock-music packs + mystery e-book! Say no? Okay here is a chaotic 5-popup discount downsell!"',
              analysis:
                'Bloated irrelevant bonuses lower perceived seriousness; aggressive popup downsells erode prestige.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Single Rigid Quote',
              context: 'Video studio pitch.',
              copy: '"We shoot custom brand videos starting at $7,500. Let us know if you want a custom proposal."',
              analysis:
                'High ambiguity, zero entry wedge for cautious new clients, and zero recurring continuity path.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Modular Productised Ecosystem',
              context: 'Video studio serving B2B SaaS & Healthcare.',
              copy: '"Entry Sprint ($1,900): 1-Day Customer Proof Filming (delivers 1 flagship testimonial + 4 vertical clips in 10 days). Core Tier ($4,800): Full Product Walkthrough + 3 Case Clips. Continuity Retainer ($1,600/mo): Monthly 2-video release & ad cutdowns. Bonus included in all tiers: Pre-Interview Script Builder so busy clients prep in 10 minutes."',
              analysis:
                'Clean entry wedge, clear productised tiers, recurring retention path, and a truly useful obstacle-removing bonus.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Audit your current offer map: do you have (a) a low-risk Entry/Downsell path for sceptical newcomers, (b) a crystal-clear Core Offer, (c) 1–2 relevant obstacle-removing Bonuses, and (d) a natural Continuity or Cross-sell path for happy customers?',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these engineering mistakes:'],
          bullets: [
            'Offering Outcome-Based pricing when the client controls 70% of execution, you end up working free when clients skip homework.',
            'Stuffing unrelated bonuses into an offer just to pad a stack.',
            'Letting Productised Services morph quietly back into Custom work without add-on fees.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Use the Offer Engineering Blueprint:'],
          checklist: [
            '1. Define Core Offer: 1 clear problem + 1 reliable delivery engine (Productised, Tiered, SaaS, or Hybrid).',
            '2. Add 1–2 Friction Bonuses: Solve the exact next obstacle (templates, setup, checklists), cut irrelevant filler.',
            '3. Separate Paid Add-Ons: Keep optional high-effort extras modular so base price stays attractive.',
            '4. Design Entry / Downsell: Lower initial trust barrier for cautious buyers without cheapening core value.',
            '5. Build Continuity / Cross-Sell: Give satisfied buyers an obvious next step.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your grasp of offer components and packaging models.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Offer engineering turns a single fragile pitch into a thoughtful ecosystem, matching buyer readiness with clear entry points, obstacle-removing bonuses, focused tiers, and natural recurring paths.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-9-2-offer-architecture',
          type: 'hierarchy',
          title: 'Modular Offer Ecosystem Architecture',
          caption: 'Strong businesses separate Entry Wedges, Core Offers, Friction Bonuses, Optional Add-Ons, and Continuity.',
          textSummary:
            'Level 1: Low-risk Entry/Diagnostic Offer (or ethical Downsell); Level 2: Core Productised or Tiered Offer + relevant obstacle-removing bonuses; Level 3: Paid Add-Ons & Speed Upsells; Level 4: Recurring Retention Continuity (Subscription, Retainer, or Membership).',
          levels: [
            {
              id: 'oe-1',
              rank: 1,
              label: 'Entry / Diagnostic Wedge (or Downsell)',
              description: 'Proves competence fast at bounded cost and low buyer risk.',
              items: ['14-Day Paid Audit', 'Starter Trial Kit', 'Self-Guided Playbook'],
            },
            {
              id: 'oe-2',
              rank: 2,
              label: 'Core Offer + Friction-Removing Bonuses',
              description: 'Primary transformation engine paired with tools removing execution barriers.',
              items: ['Core Productised Sprint / Tier', 'Kickoff Templates', 'Quick-Win Guide'],
            },
            {
              id: 'oe-3',
              rank: 3,
              label: 'Paid Add-Ons & Speed Upsells',
              description: 'Optional upgrades for buyers wanting hands-free speed or extra volume.',
              items: ['Done-For-You Migration', 'Priority SLA', 'Extra Seats/Locations'],
            },
            {
              id: 'oe-4',
              rank: 4,
              label: 'Continuity & Cross-Sell Engine',
              description: 'Sustains ongoing value and lifts healthy LTV.',
              items: ['Monthly Retainer', 'Refill Subscription', 'Peer/Advisory Membership'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-9-2-1',
          question: 'When should a feature sit inside an included Bonus versus a Paid Add-On?',
          selfCheckHint:
            'Include it as a Bonus when almost every buyer needs it to avoid stalling on the Core Offer (low marginal cost, removes obstacle); make it a Paid Add-On when only some buyers want it or it carries heavy custom labour.',
        },
        {
          id: 'kc-9-2-2',
          question: 'Why does a Productised Service often convert faster and yield higher margins than Custom Hourly Consulting?',
          selfCheckHint:
            'Fixed scope, timeline, and deliverables remove buyer ambiguity while repeatable templates let your team deliver faster without reducing quality.',
        },
        {
          id: 'kc-9-2-3',
          question: 'When is an Outcome-Based Offer dangerous for a service provider?',
          selfCheckHint:
            'When the final outcome depends heavily on client follow-through, product quality, or external market variables outside your direct control, or when measurement is ambiguous.',
        },
      ],
      assignment: {
        id: 'assign-9-2',
        title: 'Complete Modular Offer Ecosystem Design',
        instructions:
          'Design a 4-layer Offer Ecosystem for a business model of your choice (e.g., B2B agency, solo consultant, SaaS tool, e-commerce brand, or local clinic): (1) Low-Risk Entry/Diagnostic Offer, (2) Core Offer + 2 obstacle-removing Bonuses (explain why each is NOT filler), (3) 1 Paid Add-On or Speed Upsell + 1 ethical Downsell, and (4) 1 Recurring Continuity or Cross-Sell model, stating how simplicity and delivery margins are preserved.',
        deliverables: [
          'Entry Offer, Core Offer + 2 Bonuses, Add-On/Upsell/Downsell, Continuity.',
          'Margin and operational feasibility check.',
        ],
        minWords: 290,
        rubric: [
          {
            criterion: 'Strategic Coherence Across Layers',
            weight: 35,
            description: 'Every layer connects naturally along the buyer’s real maturity and needs.',
          },
          {
            criterion: 'Bonus Relevance & Anti-Bloat',
            weight: 35,
            description: 'Bonuses solve genuine downstream obstacles without diluting Core clarity.',
          },
          {
            criterion: 'Margin & Delivery Discipline',
            weight: 30,
            description: 'Protects staff capacity and gross profit across tiers.',
          },
        ],
      },
    },
    {
      slug: '9-3-the-value-equation-and-increasing-real-customer-value',
      lessonNumber: '9.3',
      title: 'The Value Equation & Increasing Real Customer Value',
      estimatedMinutes: 50,
      objectives: [
        'Use the Value Equation popularised by Alex Hormozi accurately as a strategic heuristic, explicitly distinguishing it from a literal scientific law.',
        'Improve all four levers: Desired Outcome, Perceived Likelihood of Achievement, Time Delay, and Effort & Sacrifice.',
        'Increase ACTUAL customer value and simplify offers instead of inflating superficial hype.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Why will customers gladly pay $2,500 for one solution while hesitating at $250 for another that promises the exact same end result? One widely taught practitioner tool for thinking through that gap is the Value Equation, popularised by Alex Hormozi.',
            'Notice our scientific precision rule upfront: the Value Equation is a **strategic practitioner heuristic**, NOT a scientifically proven universal mathematical law! You cannot plug literal numbers into it like physics. Used wisely, however, its four levers give you a remarkably sharp checklist for making your offer genuinely easier, faster, safer, and far more valuable in real life.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most amateurs try to raise sales by shouting bigger outcomes ("Get rich! Lose 30 lbs! Double revenue!") while leaving time delay slow, effort exhausting, and proof weak. The Value Equation teaches a smarter truth: cutting Time Delay and Customer Effort, and raising real Delivery Confidence, often multiplies value far more ethically and credibly than exaggerating the headline dream.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Examine all four levers plus the crucial distinction between appearance and reality:'],
          bullets: [
            'The Value Equation (Practitioner Heuristic): Perceived Value ~ (Desired Outcome × Perceived Likelihood of Achievement) ÷ (Time Delay × Effort & Sacrifice).',
            '1. Desired Outcome (Numerator): Outcome clarity and emotional/economic significance, what meaningful transformation happens?',
            '2. Perceived Likelihood of Achievement (Numerator): Proof strength, track record, transparent mechanism, and risk reduction, does the buyer truly believe IT WILL WORK FOR THEM?',
            '3. Time Delay (Denominator): How long between paying and feeling meaningful progress (Time to First Value + total finish time)? Smaller denominator = higher value.',
            '4. Effort & Sacrifice (Denominator): How much chore work, confusion, lifestyle pain, or team disruption the buyer must endure. Smaller denominator = dramatically higher value.',
            'Value Creation vs. Value Communication: Value Creation upgrades actual delivery (templates, concierge setup, faster turnaround); Value Communication expresses that real value clearly without confusing jargon.',
            'Value Stacking vs. Offer Simplicity: Stacking complementary tools works only when every piece reduces Effort or boosts Likelihood; bloated confusing stacks kill comprehension.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Walk through an existing offer lever by lever, starting with the DENOMINATOR first, because that is where competitors are laziest. Ask: "How long does the buyer wait before seeing their very first tangible win (Time Delay)?" Can you shrink a 6-week blank period into a Day-2 milestone? Next ask: "Where does the customer groan, procrastinate, or get stuck doing homework (Effort & Sacrifice)?" Replace a blank spreadsheet with pre-filled templates or a 20-minute done-with-you setup.',
            'Then upgrade the NUMERATOR honestly: replace vague outcomes with crisp measurable milestones, and lift Perceived Likelihood through verifiable mechanism clarity, live demos, and fair conditional guarantees, never through inflated fake claims.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Notice how each lever of the Value Equation maps back to real empirical psychology you already learned: Time Delay connects to Present Bias and Hyperbolic Discounting; Effort & Sacrifice connects to Cognitive Load, Ability (Fogg), and Psychological Risk; Perceived Likelihood connects to Competence (SDT), Performance Risk, and Evidence.',
            'That is why the heuristic works so well as a thinking check, and also why pushing Desired Outcome into absurd fantasy backfires: extreme unbelievable claims crash Perceived Likelihood toward zero among smart buyers.',
          ],
          callout: {
            label: 'Epistemic Guardrail',
            body: 'Treat the Value Equation as a structured practitioner heuristic (popularised by Alex Hormozi in $100M Offers), never as an empirical scientific formula. It omits price elasticity, competitive substitutes, brand equity, and gross-margin constraints, all of which we cover in Module 10.',
            tone: 'warning',
          },
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the 4-Lever Upgrade Loop alongside a Reality Check: Desired Outcome (Clear & Believable) + Likelihood (Real Proof & Mechanism) ÷ Time Delay (Fast First Value) ÷ Effort (Low Friction & Done-With-You) ,  bounded strictly by Gross Margin and Operational Simplicity.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Compare bare offers vs. Value-Equation upgraded offers across four tiers:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Assembling flat-pack furniture yourself vs. pre-assembled delivery with packaging removed.',
              application:
                'Exact same bookcase (Desired Outcome), yet slashing 3 hours of Saturday confusion and cardboard cleanup (Effort & Time Delay) justifies a meaningful delivery premium.',
            },
            {
              context: 'Consumer example',
              situation: 'A $49 DIY home-whitening strip kit vs. a guided sensitivity-safe dental tray kit.',
              application:
                'Includes custom fit tray + sensitivity gel (reduces Sacrifice/discomfort) and dentist video check-in (lifts Likelihood).',
            },
            {
              context: 'Business example',
              situation: 'An ERP data-migration guide PDF ($300) vs. a "48-Hour Done-With-You Clean Data Import ($3,000)."',
              application:
                'Buyers happily pay 10x more to eliminate 4 weeks of terrifying team effort and raise confidence that payroll won’t break.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A B2B AI compliance startup pitching regulated banks.',
              application:
                'Instead of promising a vague "6-month custom deployment," ships pre-mapped regulatory templates + 10-day read-only pilot (cuts Time Delay & Effort) plus independent security attestation (lifts Perceived Likelihood).',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three attempts to improve a B2B social-media offer using the Value Equation:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Hyperbole & Fake Value Padding',
              context: 'Social media agency offer.',
              copy: '"GET 100,000 VIRAL LEADS IN 7 DAYS! Includes 19 secret swipe-files valued at $14,997, just 10 minutes of your time!"',
              analysis:
                'Impossible outcome claim destroys Perceived Likelihood; fake $14,997 swipe-file padding looks cheap and scammy.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Better Copy Without Better Delivery',
              context: 'Social media agency offer.',
              copy: '"We help B2B founders build thought leadership fast with minimal effort! Book our monthly content package."',
              analysis:
                'Communicates nice words without engineering actual Time-to-First-Value or reducing interview/approval chores.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Genuine Denominator Compression & Proof',
              context: 'Executive ghostwriting agency for B2B SaaS founders.',
              copy: '"Publish 12 founder-grade LinkedIn posts/month in just ONE 25-minute monthly voice interview (slashes Effort). First 4 posts go live within 5 business days (cuts Time Delay). Every draft passes a 3-point Technical Accuracy Check with matched SaaS founder examples attached (lifts Likelihood) and zero long-term lock-in."',
              analysis:
                'Upgrades actual delivery workflow so time, effort, and confidence improve measurably without hype.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Take your main offer and build a "Denominator Surgery" table: list every single chore the customer currently has to do (data gathering, reading manuals, waiting 3 weeks for draft 1, coordinating staff). Eliminate or automate at least two chores this week, real value climbs instantly.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these classic Value Equation abuses:'],
          bullets: [
            'Confusing "Value Communication" with "Value Creation", polishing sales bullets while keeping slow, painful delivery.',
            'Treating the equation as literal math ("Our value score is 42!") instead of a qualitative lever check.',
            'Over-promising Effortless Magic ("Zero work needed!") when honest buyer input is actually required, leading to angry refunds later.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the 4-Lever + Reality Value Audit:'],
          checklist: [
            '1. Outcome Clarity: Is the end result concrete, specific, and believable without fairy-tale promises?',
            '2. Proof & Likelihood: Have we backed the promise with clear mechanism, demos, and matched cases?',
            '3. Time-to-First-Value: Can the buyer experience a meaningful win in days rather than months?',
            '4. Effort & Sacrifice Cut: Which annoying prep steps, waiting, or confusion did we eliminate for real?',
            '5. Simplicity & Margin Check: Does the upgraded offer stay easy to explain in 30 seconds and profitable to deliver?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify your understanding of the Value Equation as a practical heuristic.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'The Value Equation is a powerful practitioner checklist, not a magic scientific formula. Real offer breakthroughs come from improving actual delivery: clarifying the outcome, proving the mechanism, accelerating first wins, and removing painful customer effort.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-9-3-value-equation',
          type: 'formula',
          title: 'The Value Equation (Strategic Practitioner Heuristic)',
          caption: 'Increase real and perceived value by raising outcome clarity and credible likelihood while shrinking time delay and customer effort.',
          textSummary:
            'Value ~ (Desired Outcome × Perceived Likelihood of Achievement) ÷ (Time Delay × Effort & Sacrifice). Framed explicitly as a strategic heuristic popularised by Alex Hormozi, not a universal scientific law.',
          expression: 'Perceived Value ≈ (Desired Outcome × Perceived Likelihood) ÷ (Time Delay × Effort & Sacrifice)',
          attribution: 'Practitioner heuristic popularised by Alex Hormozi ($100M Offers) ,  strategic lever checklist, not an empirical scientific equation.',
          variables: [
            {
              symbol: 'DO',
              name: 'Desired Outcome',
              role: 'numerator',
              meaning: 'Concrete transformation or measurable economic/emotional goal the buyer cares about.',
              leverHint: 'Specify the exact end state clearly without fairy-tale exaggeration.',
            },
            {
              symbol: 'PL',
              name: 'Perceived Likelihood',
              role: 'numerator',
              meaning: 'How strongly the buyer believes the promise will actually work in THEIR situation.',
              leverHint: 'Strengthen via live demos, transparent mechanism, matched peer proof, and fair guarantees.',
            },
            {
              symbol: 'TD',
              name: 'Time Delay',
              role: 'denominator',
              meaning: 'Wait time between paying and seeing first meaningful value + final transformation.',
              leverHint: 'Deliver a clear Day-1 to Day-7 quick win before big long-term milestones.',
            },
            {
              symbol: 'ES',
              name: 'Effort & Sacrifice',
              role: 'denominator',
              meaning: 'Chores, setup confusion, team disruption, or lifestyle discomfort required from the buyer.',
              leverHint: 'Replace blank DIY worksheets with pre-built templates, concierge setup, and simplicity.',
            },
          ],
          workedExample: {
            scenario: 'Upgrading a $400 "DIY Tax Prep Video Course" with 40% completion.',
            application:
              'Keep Desired Outcome ("Stress-free accurate freelancer filing"), lift PL with CPA-checked deduction checklists, cut Time Delay with a 30-min Sunday Receipt Sort sprint, and slash Effort with a pre-built category importer, supporting a $950 guided sprint.',
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-9-3-1',
          question: 'Why must the Value Equation be treated as a practitioner heuristic rather than a universal scientific law?',
          selfCheckHint:
            'Its four variables are qualitative strategic reminders, not measurable physical units, and the heuristic omits price elasticity, competitive substitutes, brand trust, and gross margin constraints.',
        },
        {
          id: 'kc-9-3-2',
          question: 'Why does exaggerating "Desired Outcome" often LOWER total perceived value instead of raising it?',
          selfCheckHint:
            'Implausible claims ("10x revenue in 10 days") crash Perceived Likelihood of Achievement toward zero among realistic buyers.',
        },
        {
          id: 'kc-9-3-3',
          question: 'What is the difference between Value Creation and Value Communication?',
          selfCheckHint:
            'Value Creation changes actual product/service delivery (faster setup, templates, better reliability); Value Communication explains that real value clearly.',
        },
      ],
      assignment: {
        id: 'assign-9-3',
        title: 'Denominator Surgery: Upgrading Real Value Without Discounts',
        instructions:
          'Take a slow, high-effort service or product (e.g., 6-month website build, self-paced online course, fitness coaching, or B2B software onboarding). Apply all 4 Value Equation levers to create an upgraded Offer Version 2.0, putting special focus on real Value Creation (cutting Time Delay and Effort & Sacrifice without fabricating claims). Explain clearly how you preserve simplicity and delivery profitability.',
        deliverables: [
          'Current baseline audit across all 4 Value Equation levers.',
          'Offer 2.0 redesign showing concrete reductions in Time Delay and Effort.',
          'Margin and honesty check (avoiding unrealistic promises).',
        ],
        minWords: 270,
        rubric: [
          {
            criterion: 'Real Value Creation vs. Hype',
            weight: 40,
            description: 'Upgrades actual workflow, speed, and ease rather than merely rewriting slogans.',
          },
          {
            criterion: 'Balanced 4-Lever Application',
            weight: 30,
            description: 'Addresses Outcome, Likelihood, Time Delay, and Effort thoughtfully.',
          },
          {
            criterion: 'Simplicity & Profitability',
            weight: 30,
            description: 'Keeps offer crisp and economically feasible to deliver.',
          },
        ],
      },
    },
  ],
};
