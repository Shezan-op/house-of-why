import type { Module } from '../../types';

export const module06: Module = {
  slug: 'applied-ad-copywriting-frameworks',
  moduleNumber: 6,
  title: 'Applied Ad Copywriting Frameworks',
  description:
    'Apply proven advertising copy structures, AIDA, PAS, BAB, FAB, 4Ps, 4Us, QUEST, PASTOR, Problem-Solution-Proof, and Story-Solution-Offer, knowing exactly when to deploy each without robotic templates.',
  simulation: {
    id: 'sim-ad-m06',
    title: 'Framework Selection & Execution Under Brief Constraints',
    personaRole: 'Performance Copywriter Solving Three Distinct Ad Briefs',
    scenarioBrief:
      'Your creative director gives you three separate ad briefs in one afternoon: (Brief 1) Cold feed ad for a migraine-relief cold cap targeting exhausted desk workers; (Brief 2) Bold headline + short promo for a 48-hour SaaS launch discount; (Brief 3) Warm long-form ad for a $1,200 career-coaching cohort.',
    constraints: [
      'Pick a different primary framework for each brief, and justify why.',
      'Do not include robotic bracket labels inside the final consumer-facing copy.',
      'Keep every ad natural, human, and free of AI clichés.',
    ],
    stages: [
      {
        id: 'sim-ad-m06-s1',
        stageTitle: 'Select the Right Tool for Each Brief',
        situation:
          'Great copywriters match the structure to the buyer’s mindset rather than forcing PAS onto everything.',
        prompt:
          'Name the framework you choose for Brief 1, Brief 2, and Brief 3 (choosing from PAS, BAB, 4Us, PASTOR, AIDA, QUEST, Story-Solution-Offer) and give a 1-sentence reason for each choice.',
        selfCheckPoints: [
          'Did you pick a fast pain-driven structure (like PAS or Problem-Solution-Proof) for the migraine cap?',
          'Did you pick a fast headline/promo structure (like 4Us or AIDA) for the 48-hour launch?',
          'Did you pick a high-trust deep structure (like PASTOR or Story-Solution-Offer) for the $1,200 cohort?',
        ],
        debriefNote:
          'Frameworks are diagnostic scaffolds, not magic spells. Matching structure to emotional urgency and ticket size solves half the blank-page problem.',
      },
      {
        id: 'sim-ad-m06-s2',
        stageTitle: 'Write Two Finished Ads Without Showing the Scaffolding',
        situation:
          'Readers should feel effortless momentum, never a fill-in-the-blanks formula.',
        prompt:
          'Draft the finished consumer-ready ad copy for Brief 1 (migraine cap) and Brief 3 ($1,200 coaching cohort), including a headline and CTA for each.',
        selfCheckPoints: [
          'Are transitions between framework stages smooth and conversational?',
          'Does Brief 3 address transformation and proof before asking for a high-ticket step?',
        ],
        debriefNote:
          'When a framework is executed well, another marketer can dissect it, but a buyer simply feels understood.',
      },
    ],
  },
  lessons: [
    {
      slug: 'fast-action-frameworks-aida-pas-bab-and-fab',
      lessonNumber: '6.1',
      title: 'Fast-Action Structures: AIDA, PAS, BAB & FAB',
      estimatedMinutes: 30,
      objectives: [
        'Deploy AIDA, PAS, BAB (Before-After-Bridge), and FAB cleanly inside paid social and display ads.',
        'Pick between pain-first (PAS), contrast-first (BAB), product-first (FAB), and journey-first (AIDA) structures.',
        'Keep short frameworks natural instead of choppy and formulaic.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'AIDA, PAS, BAB, and FAB are the four core short-to-medium direct-response structures used across paid social, search, and video ads.',
          ],
          bullets: [
            'AIDA (Attention -> Interest -> Desire -> Action): Moves a cold reader step by step from hook to CTA.',
            'PAS (Problem -> Agitate -> Solution): Names a sharp pain, deepens its real-world cost, and presents the fix.',
            'BAB (Before -> After -> Bridge): Shows life with the problem, paints life after solving it, and bridges with your product.',
            'FAB (Features -> Advantages -> Benefits): Translates concrete product specs directly into what they make possible and why the buyer wins.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Staring at a blank page leads either to rambling or writer’s block. Knowing when to reach for PAS vs. BAB vs. FAB lets you assemble clean, logically sound ad variations in minutes without waiting for inspiration.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Each framework orders persuasion differently: PAS starts in friction (best when pain is urgent); BAB starts in contrast (best for visible or lifestyle transformations); AIDA starts with intriguing promise (best for general cold interest); FAB starts with a tangible mechanism (best for product-aware shoppers comparing specs).',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'PAS leverages loss aversion by sharpening the cost of doing nothing. BAB leverages mental simulation, letting the buyer contrast their current frustration with a vivid improved state.',
            'AIDA mirrors natural attention progression, while FAB satisfies rational feature-checking before closing with emotional payoff.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Quick Selection Rule for Feed Ads:',
          ],
          bullets: [
            'Use PAS when the buyer feels an acute, annoying problem right now.',
            'Use BAB (Before-After-Bridge) when the transformation is visual, emotional, or lifestyle-driven.',
            'Use AIDA when introducing a novel product that needs curiosity + structured buildup.',
            'Use FAB when the buyer already knows the product type and asks "What makes yours better?"',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Compact standing-desk walking pad (PAS vs. mechanical template).',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Robotic, Over-Agitated PAS)',
              copy: 'Do you sit all day? Sitting is ruining your life and destroying your health slowly! Buy StepLite Pro today to save yourself!',
              analysis:
                'Feels exaggerated and cliché. Over-agitating with melodrama ("destroying your health") breaks credibility instead of building resonance.',
            },
            {
              tier: 'good',
              label: 'Good Example (Natural, Grounded PAS)',
              copy: 'Six straight hours of video calls leave your legs stiff and your brain foggy by 3 PM. Yet finding an hour for the gym after work rarely happens. Slide StepLite under your desk during status meetings, quiet enough for open mics, slim enough to tuck under the sofa afterward.',
              analysis:
                'Follows Problem (3 PM stiffness) -> Agitate (no time after work) -> Solution (quiet walking pad + easy storage) with calm, believable detail.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how one project-timeline tool looks across BAB and FAB:',
          ],
          scenarios: [
            {
              context: 'BAB vs. FAB for a Client Portal App',
              situation:
                'BAB opens with "Monday morning: 14 emails asking ‘Where’s the file?’ -> Friday: clients check one live link themselves -> Bridge: ClientDock." FAB opens with "One shared link (Feature) replaces buried email attachments (Advantage) so clients approve deliverables twice as fast without nagging (Benefit)."',
              application:
                'BAB sells the emotional relief of the new workflow; FAB wins pragmatic buyers comparing tools.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these structural mistakes:',
          ],
          bullets: [
            'Turning "Agitate" in PAS into cartoonish fear-mongering.',
            'Spending 80% of a BAB ad in the "Before" state and rushing the "Bridge."',
            'Writing FAB copy that stops at Advantage without landing on the real human Benefit.',
            'Forgetting the Action step in AIDA.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write one product as both a PAS ad and a BAB ad, making each transition invisible to a normal reader.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-6-1-framework',
          type: 'framework-diagram',
          title: 'Fast-Action Ad Structures at a Glance',
          caption: 'AIDA, PAS, BAB, and FAB side by side.',
          textSummary:
            'AIDA builds curiosity to action; PAS deepens an urgent problem before solving it; BAB contrasts current frustration with future relief; FAB turns specs into personal gains.',
          frameworkName: '4 Core Fast-Action Frameworks',
          layout: 'pillars',
          parts: [
            {
              id: 'aida',
              code: 'AIDA',
              label: 'Attention · Interest · Desire · Action',
              purpose: 'Guide cold readers smoothly from curiosity to click.',
              example: 'New ergonomic travel pillow launch.',
            },
            {
              id: 'pas',
              code: 'PAS',
              label: 'Problem · Agitate · Solution',
              purpose: 'Convert acute daily pain into urgent relief.',
              example: 'Neck stiffness or leaky lunchbox ads.',
            },
            {
              id: 'bab',
              code: 'BAB',
              label: 'Before · After · Bridge',
              purpose: 'Highlight visible or emotional transformation.',
              example: 'Before: messy desk -> After: 1-cable setup.',
            },
            {
              id: 'fab',
              code: 'FAB',
              label: 'Features · Advantages · Benefits',
              purpose: 'Translate product specs for comparison shoppers.',
              example: 'Titanium blade -> stays sharp -> clean 2-min shave.',
            },
          ],
        },
        {
          id: 'vb-ad-6-1-demo',
          type: 'interactive-demo',
          title: 'Switch the Framework on One Product',
          caption: 'See how one portable espresso maker shifts across AIDA, PAS, BAB, and FAB.',
          textSummary:
            'Interactive comparison showing how the exact same portable espresso maker opens and persuades differently under AIDA, PAS, BAB, and FAB.',
          prompt: 'Select a framework to inspect how it structures a portable espresso maker ad:',
          controlLabel: 'Framework Structure',
          controls: [
            {
              id: 'ctrl-pas',
              label: 'PAS (Pain-Led)',
              summary: 'Leads with bitter hotel/airport coffee frustration.',
              outputTitle: 'PAS Execution',
              outputBody:
                'Paying $7 for burnt airport coffee just to survive a morning trip gets old fast, especially when hotel pods taste like warm cardboard. Brew real 18-bar crema from ground beans anywhere in 90 seconds with PressGo.',
              breakdown: [
                { label: 'Problem', detail: '$7 burnt airport coffee' },
                { label: 'Agitate', detail: 'Cardboard hotel pods on every trip' },
                { label: 'Solution', detail: '18-bar crema anywhere in 90s' },
              ],
              takeaway: 'Best when targeting frequent travellers annoyed by bad coffee.',
            },
            {
              id: 'ctrl-bab',
              label: 'BAB (Contrast-Led)',
              summary: 'Contrasts camping mornings before vs. after.',
              outputTitle: 'BAB Execution',
              outputBody:
                'Before: shivering in a campsite hoping instant coffee dissolves. After: sipping rich espresso watching the sunrise over the ridge. PressGo heats water via USB-C and pulls café crema in your palm.',
              breakdown: [
                { label: 'Before', detail: 'Instant coffee in the cold' },
                { label: 'After', detail: 'Rich espresso at sunrise' },
                { label: 'Bridge', detail: 'USB-C heated portable brewer' },
              ],
              takeaway: 'Best for lifestyle and outdoor visual creatives.',
            },
            {
              id: 'ctrl-fab',
              label: 'FAB (Spec-Led)',
              summary: 'Translates 18-bar pressure & USB-C heating into benefits.',
              outputTitle: 'FAB Execution',
              outputBody:
                'A self-heating 18-bar pump (Feature) means you don’t need a kettle or stove (Advantage), just fresh café-strength espresso in your backpack on flights, road trips, or early shoots (Benefit).',
              breakdown: [
                { label: 'Feature', detail: 'Self-heating 18-bar pump' },
                { label: 'Advantage', detail: 'No kettle or stove needed' },
                { label: 'Benefit', detail: 'Real espresso anywhere you travel' },
              ],
              takeaway: 'Best for warm retargeting or gear-focused buyers.',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-6-1',
        title: 'PAS vs. BAB vs. FAB Execution Drill',
        instructions:
          'Choose one product (e.g., an anti-glare monitor light bar, automated expense tracker, or dog-hair vacuum attachment). Write 3 separate short ads (45–75 words each): one using PAS, one using BAB (Before-After-Bridge), and one using FAB. Do not include labels inside the ad copy itself, make each read like a finished live ad.',
        deliverables: [
          'PAS ad (45–75 words, complete with headline & CTA)',
          'BAB ad (45–75 words, complete with headline & CTA)',
          'FAB ad (45–75 words, complete with headline & CTA)',
        ],
        minWords: 160,
        rubric: [
          {
            criterion: 'Structural Fidelity',
            weight: 35,
            description: 'Each ad follows its chosen framework accurately without bleeding into another.',
          },
          {
            criterion: 'Natural Flow',
            weight: 30,
            description: 'Reads smoothly like real advertising copy, not robotic Mad Libs.',
          },
          {
            criterion: 'Feature-to-Benefit Clarity',
            weight: 20,
            description: 'FAB and PAS land clearly on tangible human outcomes.',
          },
          {
            criterion: 'Headline & CTA Alignment',
            weight: 15,
            description: 'Every variation finishes with a sharp headline and logical CTA.',
          },
        ],
      },
    },
    {
      slug: 'persuasion-and-qualification-4ps-4us-quest-and-pastor',
      lessonNumber: '6.2',
      title: 'Persuasion & Qualification Structures: 4Ps, 4Us, QUEST & PASTOR',
      estimatedMinutes: 30,
      objectives: [
        'Use the 4Us to sharpen headlines and hooks immediately.',
        'Apply the 4Ps (Picture, Promise, Prove, Push) for high-velocity offer ads.',
        'Deploy QUEST and PASTOR for longer, higher-consideration and B2B/service ads.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'These four frameworks govern two critical jobs: tightening headlines (4Us) and structuring complete persuasive arguments with built-in proof and qualification (4Ps, QUEST, PASTOR).',
          ],
          bullets: [
            '4Us (Useful, Urgent, Unique, Ultra-specific): A 4-point filter for headlines and hooks.',
            '4Ps (Picture, Promise, Prove, Push): Visualise the outcome, make a clear promise, back it with proof, and push to action.',
            'QUEST (Qualify, Understand, Educate, Stimulate, Transition): Filters the right buyer early, validates their struggle, teaches, builds desire, and transitions cleanly.',
            'PASTOR (Problem, Amplify, Story/Solution, Transformation, Offer, Response): Built for higher-ticket, empathy-led persuasion.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Short frameworks like PAS work well for $30 gadgets, but struggle when you need to sell a $2,000 service, qualify out bad leads, or build deep emotional resonance in long-form copy.',
            'Meanwhile, the 4Us gives you an instant editing scalpel for weak, generic headlines before your ad ever goes live.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Use 4Us to score every headline: Is it Useful? Urgent? Unique? Ultra-specific? Aim for at least 3 of 4 in every primary hook.',
            'Use 4Ps when you have strong visual proof ("Picture this -> Promise -> Proof -> Push"). Use QUEST when lead quality matters (B2B/agencies) so unqualified clickers opt out on line 1. Use PASTOR when the buyer needs story, transformation, and explicit offer breakdown.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Qualification (the Q in QUEST) triggers selective identity ("Yes, I run a 10-person agency"), which increases commitment among the right readers while saving ad spend on wrong ones.',
            'PASTOR mirrors empathetic counselling: you articulate the buyer’s inner story and desired transformation before ever mentioning the offer.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Keep this selection cheat-sheet handy:',
          ],
          bullets: [
            'Headlines weak? -> Run the 4Us audit.',
            'Visual D2C or promo offer with strong proof? -> Write 4Ps.',
            'B2B service suffering from junk leads? -> Open with QUEST.',
            'Coaching, healthcare, education, or high-ticket offer? -> Write PASTOR.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Headline check using the 4Us for a bookkeeping service for e-commerce brands:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (0/4 on the 4Us)',
              copy: 'Better Accounting for Your Business',
              analysis:
                'Not urgent, not unique, not ultra-specific, and barely useful. Gives zero reason to click today.',
            },
            {
              tier: 'good',
              label: 'Good Example (4/4 on the 4Us)',
              copy: 'Fix Shopify Inventory & COGS Books Before Q4 Tax Filing',
              analysis:
                'Useful (clean books), Urgent (before Q4 tax filing), Unique (Shopify inventory & COGS focus), Ultra-specific (names platform and accounting pain).',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Look at how QUEST filters leads cleanly for a commercial roofing contractor:',
          ],
          scenarios: [
            {
              context: 'QUEST Ad for B2B Facility Managers',
              situation:
                'Qualify: "Managing a 20,000+ sq ft warehouse roof?" Understand: "One winter leak can stall inventory for days." Educate: "Silicone restoration coatings often extend roof life without a full tear-off." Stimulate: "Save up to half the downtime of replacement." Transition: "Book a 15-minute drone thermal scan."',
              application:
                'Homeowners scroll past immediately (saving ad clicks), while warehouse managers feel specifically addressed.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these errors:',
          ],
          bullets: [
            'Forcing all 6 steps of PASTOR into a 40-word retargeting ad where it becomes cramped.',
            'Skipping the "Prove" step in 4Ps and jumping straight from a big promise to a pushy CTA.',
            'Making a 4Us headline ultra-specific at the cost of becoming unreadable jargon.',
            'Forgetting to actually qualify out wrong buyers in QUEST.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Upgrade a weak headline using the 4Us, then draft one QUEST ad for a B2B offer and one PASTOR ad for a higher-consideration transformation offer.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-6-2-compare',
          type: 'comparison-diagram',
          title: 'Comparing 4Ps, QUEST, and PASTOR',
          caption: 'Pick the structure that fits ticket size, lead-quality needs, and proof type.',
          textSummary:
            '4Ps excels at fast proof-backed promos; QUEST excels at B2B lead qualification and education; PASTOR excels at high-ticket transformation offers.',
          leftLabel: '4Ps / QUEST',
          rightLabel: 'PASTOR',
          rows: [
            {
              dimension: 'Core Sequence',
              left: '4Ps: Picture-Promise-Prove-Push | QUEST: Qualify-Understand-Educate-Stimulate-Transition',
              right: 'Problem-Amplify-Story/Solution-Transformation-Offer-Response',
            },
            {
              dimension: 'Ideal Ticket / Context',
              left: '4Ps: D2C & fast promos | QUEST: B2B services & lead gen',
              right: 'Coaching, education, high-ticket programmes, long-form ads',
            },
            {
              dimension: 'Lead Filter Power',
              left: 'QUEST explicitly filters audience on line 1',
              right: 'Relies on emotional resonance and problem depth to self-select',
            },
          ],
        },
        {
          id: 'vb-ad-6-2-annotated',
          type: 'annotated-example',
          title: 'Dissecting a 4Ps Ad in the Wild',
          caption: 'How Picture, Promise, Prove, and Push fit inside 4 crisp sentences.',
          textSummary:
            'A compact 4Ps ad paints a vivid scene, states the core promise, offers concrete proof, and gives a clear push to act.',
          formatLabel: '4Ps Feed Ad (Water Filtration Pitcher)',
          segments: [
            {
              id: 'p1',
              text: 'Imagine pouring cold tap water that tastes crisp and clean, without hauling heavy plastic packs up the stairs every week.',
              annotationLabel: 'Picture',
              explanation: 'Paints an immediate sensory scene + effortless relief.',
            },
            {
              id: 'p2',
              text: 'PureFlow filters out lead, microplastics, and chlorine taste in half the time of standard pitchers.',
              annotationLabel: 'Promise',
              explanation: 'Clear functional payoff with comparative speed.',
              highlight: true,
            },
            {
              id: 'p3',
              text: 'NSF-certified carbon-ion filters tested across municipal tap supplies, backed by a 60-day taste guarantee.',
              annotationLabel: 'Prove',
              explanation: 'Pairs third-party certification with risk reversal.',
            },
            {
              id: 'p4',
              text: 'Claim $15 off your starter pitcher + 2 extra filters before Sunday.',
              annotationLabel: 'Push',
              explanation: 'Concrete offer + realistic boundary.',
              highlight: true,
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-6-2',
        title: '4Us Headline Audit + QUEST & PASTOR Drafts',
        instructions:
          'Part 1: Take the weak headline "Upgrade Your Marketing Today" and rewrite it into 3 sharp headlines scoring at least 3/4 on the 4Us (Useful, Urgent, Unique, Ultra-specific) for a B2B email deliverability audit. Part 2: Write one complete QUEST ad (90–130 words) for that B2B deliverability audit, and one PASTOR ad (130–170 words) for an online public-speaking bootcamp for shy engineers.',
        deliverables: [
          '3 upgraded 4Us headlines with brief 4Us check notes',
          '1 complete QUEST ad for B2B email deliverability (90–130 words)',
          '1 complete PASTOR ad for public-speaking bootcamp (130–170 words)',
        ],
        minWords: 240,
        rubric: [
          {
            criterion: '4Us Headline Precision',
            weight: 25,
            description: 'Headlines genuinely achieve usefulness, urgency, uniqueness, and specificity.',
          },
          {
            criterion: 'QUEST Lead Qualification',
            weight: 35,
            description: 'Explicitly filters the right B2B buyer, educates cleanly, and transitions smoothly.',
          },
          {
            criterion: 'PASTOR Empathy & Offer Arc',
            weight: 30,
            description: 'Moves naturally from problem and story to transformation, offer, and response.',
          },
          {
            criterion: 'Polish & Natural Tone',
            weight: 10,
            description: 'Zero template stiffness or inflated promises.',
          },
        ],
      },
    },
    {
      slug: 'narrative-and-proof-problem-solution-proof-and-story-solution-offer',
      lessonNumber: '6.3',
      title: 'Narrative & Proof Structures: Problem-Solution-Proof & Story-Solution-Offer',
      estimatedMinutes: 30,
      objectives: [
        'Execute Problem-Solution-Proof for skeptical performance audiences.',
        'Execute Story-Solution-Offer for founder-led, personal-brand, and high-trust ads.',
        'Build an instinct for choosing among all 10 course frameworks in seconds.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Problem-Solution-Proof and Story-Solution-Offer are two lean, battle-tested direct-response structures built specifically for modern paid social feeds and short-form video.',
          ],
          bullets: [
            'Problem-Solution-Proof: Names the problem fast, states the clear solution, and immediately backs it with undeniable proof (demo, certification, peer review, or guarantee).',
            'Story-Solution-Offer: Opens with a brief, gripping micro-story, reveals the solution uncovered through that story, and pivots cleanly to a concrete offer.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Modern social users hate long windups. Problem-Solution-Proof gives skeptical buyers what they want in three tight beats, without wasting space on fluff. Story-Solution-Offer gives founder and creator brands human warmth without turning into rambling diary entries.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'In Problem-Solution-Proof, spend 1 line on the pain, 1–2 lines on the mechanism, and 2 lines on specific proof (never let proof come after the CTA, proof belongs right before the ask).',
            'In Story-Solution-Offer, keep the story concrete and directly relevant to the product’s birth or breakthrough, then transition directly into what the reader gets today.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Problem-Solution-Proof mirrors the skeptical buyer’s exact mental sequence: "Do you get my issue? -> How do you fix it? -> Why should I believe you?"',
            'Story-Solution-Offer disarms ad resistance through relatable human vulnerability before presenting a commercial offer.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 3-Beat Proof & Story Templates:',
          ],
          bullets: [
            'Problem-Solution-Proof: [Exact Pain] -> [Mechanism That Fixes It] -> [Specific Peer/Demo/Guarantee Proof] -> [CTA].',
            'Story-Solution-Offer: [Specific Struggle Moment] -> [What We Built/Changed] -> [What You Get + Risk Reversal CTA].',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Reusable magnetic cable organiser for messy desks.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Weak Story with No Proof or Link)',
              copy: 'Ever since I was young I loved neat spaces. That’s why we started DeskSnap! Check out our store today.',
              analysis:
                'Irrelevant childhood backstory, zero problem tension, zero product mechanism, and zero proof.',
            },
            {
              tier: 'good',
              label: 'Good Example (Tight Problem-Solution-Proof)',
              copy: 'Every time you unplug your laptop, your USB-C cord disappears behind the desk, forcing you under the table with a flashlight. SnapDock’s weighted magnetic block anchors up to four cables right at your fingertips without sticky tape that ruins wood. Tested through 10,000+ pulls and backed by a 5-year replacement guarantee.',
              analysis:
                'Starts on an instantly relatable annoyance, highlights a smart non-damaging mechanism, and closes on concrete durability + guarantee proof.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Look at how Story-Solution-Offer works cleanly for a specialty footwear brand:',
          ],
          scenarios: [
            {
              context: 'Founder-Led Nurse Footwear Ad',
              situation:
                'Story: "After three 12-hour hospital shifts left my heels throbbing in ‘athletic’ sneakers, I partnered with podiatrists to build a wipe-clean shoe with heel-lock arch support." Solution + Offer: "Try StepShift on your next three shifts, return them scuffed within 30 days for a full refund if your feet don’t feel fresher."',
              application:
                'Every line of the story earns trust specifically with nurses and hospitality workers.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these execution flaws:',
          ],
          bullets: [
            'Writing Problem-Solution-Claim instead of Problem-Solution-Proof ("Trust us, it’s amazing!" is not proof).',
            'Writing a Story-Solution-Offer ad where the story takes 180 words and the offer gets 10.',
            'Using fabricated "founder origin stories" invented out of thin air.',
            'Treating frameworks as rigid cages instead of adapting pace to the medium.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write one Problem-Solution-Proof ad and one Story-Solution-Offer ad, plus a quick framework selection note showing you can pick across all 10 frameworks deliberately.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-6-3-steps',
          type: 'step-sequence',
          title: 'Story-Solution-Offer in 3 Tight Beats',
          caption: 'Keep story ads commercial and fast-paced on paid feeds.',
          textSummary:
            'Open directly in a relatable struggle, pivot quickly to the solution/breakthrough, and land on a concrete, low-risk offer.',
          steps: [
            {
              stepNumber: 1,
              title: 'Beat 1: Relatable Conflict Story (2–3 lines)',
              action: 'Open inside a specific failed moment the buyer recognizes.',
              example: '"After my third client ghosted on an unclear PDF proposal..."',
            },
            {
              stepNumber: 2,
              title: 'Beat 2: The Solution Breakthrough (2 lines)',
              action: 'Show what changed and the exact mechanism.',
              example: '"We switched to 1-page interactive scope sheets with built-in sign-off."',
            },
            {
              stepNumber: 3,
              title: 'Beat 3: Concrete Offer + CTA (2 lines)',
              action: 'Invite the buyer to test the solution with low friction.',
              example: '"Try 3 client proposals free on ScopeKit, no watermark."',
            },
          ],
        },
        {
          id: 'vb-ad-6-3-decision',
          type: 'decision-tree',
          title: 'Master Framework Selector (All 10 Applied Frameworks)',
          caption: 'Choose the best copy structure in 10 seconds based on the campaign brief.',
          textSummary:
            'Route fast pain ads to PAS or Problem-Solution-Proof, visual transformations to BAB or 4Ps, spec comparisons to FAB, B2B filtering to QUEST, high-ticket depth to PASTOR, and founder narratives to Story-Solution-Offer.',
          rootQuestion: 'What is the primary job of this ad?',
          branches: [
            {
              id: 'm1',
              condition: 'Hook acute pain fast on social',
              recommendation: 'Use PAS or Problem-Solution-Proof',
            },
            {
              id: 'm2',
              condition: 'Show visual lifestyle shift or promo proof',
              recommendation: 'Use BAB or 4Ps',
            },
            {
              id: 'm3',
              condition: 'Convert spec-comparing shoppers or write crisp headlines',
              recommendation: 'Use FAB (body) + 4Us (headlines)',
            },
            {
              id: 'm4',
              condition: 'Qualify B2B leads or close high-ticket coaching/services',
              recommendation: 'Use QUEST (B2B filter) or PASTOR (high-ticket depth)',
            },
            {
              id: 'm5',
              condition: 'Build founder or human trust before the pitch',
              recommendation: 'Use Story-Solution-Offer or AIDA',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-6-3',
        title: 'Problem-Solution-Proof & Story-Solution-Offer Pair',
        instructions:
          'Choose a commuter rain jacket, B2B proposal tool, or posture pillow. Write: (1) a tight Problem-Solution-Proof ad (55–80 words) using concrete, verifiable proof framing (demo/material/guarantee, no invented metrics), and (2) a Story-Solution-Offer ad (80–120 words) grounded in a realistic founder or customer moment. Finish with a 2-sentence explanation of when you would run each.',
        deliverables: [
          'Problem-Solution-Proof ad (55–80 words + headline & CTA)',
          'Story-Solution-Offer ad (80–120 words + headline & CTA)',
          'Brief deployment rationale comparing the two',
        ],
        minWords: 170,
        rubric: [
          {
            criterion: 'Proof Quality',
            weight: 30,
            description: 'Problem-Solution-Proof delivers real evidence or risk reversal rather than empty assertions.',
          },
          {
            criterion: 'Story Economy & Offer Pivot',
            weight: 30,
            description: 'Story hooks quickly without rambling and bridges cleanly into a clear offer.',
          },
          {
            criterion: 'Framework Discipline',
            weight: 25,
            description: 'Both ads clearly embody their structure without looking mechanical.',
          },
          {
            criterion: 'Deployment Judgement',
            weight: 15,
            description: 'Accurately explains which audience/stage suits each structure.',
          },
        ],
      },
    },
  ],
};
