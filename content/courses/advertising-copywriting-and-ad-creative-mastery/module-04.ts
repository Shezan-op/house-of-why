import type { Module } from '../../types';

export const module04: Module = {
  slug: 'advertising-angles-and-creative-strategy',
  moduleNumber: 4,
  title: 'Advertising Angles and Creative Strategy',
  description:
    'Understand what an advertising angle actually is, master all 10 core creative angles (problem, benefit, emotional, offer-led, comparison, testimonial, demo, educational, contrarian, story), and build true market differentiation.',
  simulation: {
    id: 'sim-ad-m04',
    title: 'Pitching 4 Distinct Angles for a Crowded SaaS Market',
    personaRole: 'Creative Strategist for TaskPulse (Project Management Software)',
    scenarioBrief:
      'TaskPulse is a $19/seat/month project tracker competing against massive incumbents. Right now, every ad in the account says "Manage Projects Faster with TaskPulse" and performance has stalled. Your goal is to unlock fresh creative territory.',
    constraints: [
      'Create 4 genuinely different angles, not 4 rewordings of "save time".',
      'Include at least one proof/logic angle and one pattern-interrupt angle.',
      'Explain which buyer motivation each angle targets.',
    ],
    stages: [
      {
        id: 'sim-ad-m04-s1',
        stageTitle: 'Break Out of Single-Angle Fatigue',
        situation:
          'Writing 10 headlines about the same angle ("manage projects faster") will not save a fatigued campaign.',
        prompt:
          'Define 4 distinct angle directions for TaskPulse using: (1) Problem-based, (2) Comparison, (3) Contrarian, and (4) Offer-led.',
        selfCheckPoints: [
          'Does each angle change the underlying argument, not just swap synonyms?',
          'Does the contrarian angle challenge a common industry assumption fairly?',
          'Does the offer-led angle make the entry step feel uniquely low-risk?',
        ],
        debriefNote:
          'Angles are distinct strategic lenses on the same product. Changing the angle lets you reach new pockets of buyers inside the exact same audience pool.',
      },
      {
        id: 'sim-ad-m04-s2',
        stageTitle: 'Write the Opening Hook for Each Angle',
        situation:
          'Creative teams need crisp, test-ready opening lines before producing visuals.',
        prompt:
          'Write one scroll-stopping opening line (max 15 words each) for each of your 4 angles, plus a 1-sentence visual direction.',
        selfCheckPoints: [
          'Can a stranger tell the 4 ads apart instantly from line 1?',
          'Does each visual reinforce the exact angle rather than showing generic UI screenshots?',
        ],
        debriefNote:
          'True creative testing tests distinct angles paired with matching visuals, not minor punctuation tweaks.',
      },
    ],
  },
  lessons: [
    {
      slug: 'problem-benefit-emotional-and-offer-led-angles',
      lessonNumber: '4.1',
      title: 'What Advertising Angles Are: Problem, Benefit, Emotional & Offer-Led',
      estimatedMinutes: 30,
      objectives: [
        'Distinguish an advertising angle from a headline, format, or surface variation.',
        'Build problem-based, benefit-based, emotional, and offer-led angles intentionally.',
        'Select the right foundational angle based on buyer urgency and offer strength.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'An advertising angle is the central persuasive premise, the specific lens, entry point, or reason why a particular buyer should care about your product right now.',
            'Whereas a hook is the opening line and a format is the wrapper (static image, video, carousel), the angle is the core argument underneath.',
          ],
          bullets: [
            'Problem-based angle: Leads with a sharp, recognizable frustration the prospect wants gone.',
            'Benefit-based angle: Leads with the tangible positive outcome or gain the buyer wants.',
            'Emotional angle: Leads with how the situation feels, relief, pride, calm, confidence, or freedom.',
            'Offer-led angle: Leads with an irresistible deal structure, guarantee, bundle, or entry mechanism.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most campaigns hit a ceiling because copywriters write 20 slight variations of the same single idea. Only one slice of your market responds to "save 2 hours a week"; another slice responds to avoiding embarrassment with clients, and another responds to a zero-risk bundle.',
            'Developing multiple distinct angles unlocks new segments inside the exact same audience without changing the product.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Start with one product and list its core triggers: What hurts? What improves? What does it feel like? What makes trying it feel safe? Each answer forms a separate creative lane.',
            'Once you pick an angle, every part of the ad, visual, hook, body, and CTA, commits 100% to that single argument instead of cramming four competing angles into one messy paragraph.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Different buyers within the same demographic hold different dominant motivations. Some move away from pain (problem-led), some move toward ambition (benefit-led), and some only act when perceived downside is removed (offer-led).',
            'Focusing one ad on one clear angle keeps cognitive load low so the argument lands cleanly.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 4-Lens Angle Matrix on any product:',
          ],
          bullets: [
            'Problem Lens: "Stop [specific daily friction] without [annoying compromise]."',
            'Benefit Lens: "Get [concrete measurable outcome] in [realistic timeframe]."',
            'Emotional Lens: "Finally feel [relief/confidence] when [high-stakes moment happens]."',
            'Offer-Led Lens: "Try [product] with [standout bundle, trial, or guarantee] before paying full price."',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Noise-reducing studio earbuds for commuters and remote workers.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Muddy Multi-Angle Mashup)',
              copy: 'Tired of loud trains? Hear crystal-clear audio, feel confident on Zoom, and get 20% off our ergonomic battery case today!',
              analysis:
                'Tries to squeeze problem, audio quality, Zoom confidence, battery, and discount into one breathless sentence. Nothing lands deeply.',
            },
            {
              tier: 'good',
              label: 'Good Example (Committed Problem Angle)',
              copy: 'Trying to take a client call from a loud café shouldn’t sound like you’re standing inside a blender. CalmBuds isolate your voice cleanly from background chatter, so you sound like you’re in a quiet office anywhere.',
              analysis:
                'Commits cleanly to one vivid commuter/café frustration and resolves it with a concrete auditory outcome.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Watch how a mattress-in-a-box company separates angles for different buyers:',
          ],
          scenarios: [
            {
              context: 'Same Mattress, Two Distinct Angles',
              situation:
                'Ad A runs a Problem angle for couples ("Waking up every time your partner rolls over?"), while Ad B runs an Offer-Led angle ("Sleep on it for 100 nights, if your back isn’t happier, we pick it up free").',
              application:
                'Ad A wins light sleepers experiencing partner disturbance; Ad B wins cautious buyers comparing brands who fear buying the wrong firmness online.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these early creative strategy errors:',
          ],
          bullets: [
            'Confusing "changing three adjectives in the headline" with testing a new angle.',
            'Using offer-led angles exclusively until cold audiences perceive the brand as perpetually discounted.',
            'Writing benefit angles filled with vague fluff ("unlock your potential") instead of tangible outcomes.',
            'Mixing two unrelated angles inside one short ad.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Take one everyday consumer product and write four focused mini-ads, one Problem, one Benefit, one Emotional, and one Offer-Led, each committed strictly to its own lane.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-4-1-mindmap',
          type: 'mind-map',
          title: 'The 10 Core Advertising Angle Families',
          caption: 'How one product spawns ten distinct strategic arguments.',
          textSummary:
            'Advertising angles branch into foundational motivators (problem, benefit, emotional, offer-led), proof & logic lenses (comparison, testimonial, demo, educational), and pattern interrupts (contrarian, story).',
          centralTopic: 'Advertising Angles',
          centralDetail: 'One product, multiple strategic entry points',
          branches: [
            {
              id: 'core',
              label: 'Foundational Angles',
              children: [
                { id: 'c1', label: 'Problem-based' },
                { id: 'c2', label: 'Benefit-based' },
                { id: 'c3', label: 'Emotional' },
                { id: 'c4', label: 'Offer-led' },
              ],
            },
            {
              id: 'proof',
              label: 'Proof & Logic Angles',
              children: [
                { id: 'p1', label: 'Comparison' },
                { id: 'p2', label: 'Testimonial' },
                { id: 'p3', label: 'Demonstration' },
                { id: 'p4', label: 'Educational' },
              ],
            },
            {
              id: 'interrupt',
              label: 'Pattern-Interrupt Angles',
              children: [
                { id: 'i1', label: 'Contrarian' },
                { id: 'i2', label: 'Story-based' },
              ],
            },
          ],
        },
        {
          id: 'vb-ad-4-1-matrix',
          type: 'matrix-grid',
          title: 'Matching Foundational Angles to Buyer State',
          caption: 'When to deploy Problem, Benefit, Emotional, or Offer-Led angles.',
          textSummary:
            'Problem angles fit urgent daily pain; Benefit fits aspirational upgrades; Emotional fits identity/peace-of-mind buys; Offer-Led fits high-comparison or hesitant buyers.',
          xAxisLabel: 'Buyer Awareness',
          yAxisLabel: 'Angle Family',
          columns: ['Cold / Problem-Aware', 'Warm / Product-Aware'],
          rows: ['Pain-Driven Buyer', 'Value-Driven Buyer'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Problem-Based Angle',
              summary: 'Name the exact daily pain and show relief.',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Emotional / Reassurance Angle',
              summary: 'Show calm, relief, and certainty after switching.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Benefit-Based Angle',
              summary: 'Lead with a tangible, desirable outcome.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Offer-Led Angle',
              summary: 'Highlight trial, guarantee, or bundle value.',
              highlight: true,
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-4-1',
        title: 'Four Foundational Angles for One Product',
        instructions:
          'Choose a language-tutoring platform, ergonomic office chair, or meal-prep service. Write 4 distinct 2–3 sentence ad concepts, one Problem-based, one Benefit-based, one Emotional, and one Offer-led. Each concept must stay strictly loyal to its own angle without blending the others.',
        deliverables: [
          'Product and target audience summary',
          'Problem-based ad concept (2–3 sentences)',
          'Benefit-based ad concept (2–3 sentences)',
          'Emotional ad concept (2–3 sentences)',
          'Offer-led ad concept (2–3 sentences)',
        ],
        minWords: 140,
        rubric: [
          {
            criterion: 'Angle Separation',
            weight: 35,
            description: 'All 4 ads clearly execute distinct arguments rather than repeating one idea.',
          },
          {
            criterion: 'Emotional & Practical Specificity',
            weight: 30,
            description: 'Each ad uses vivid, concrete detail suited to its angle.',
          },
          {
            criterion: 'Offer Credibility',
            weight: 20,
            description: 'Offer-led concept structures a realistic, compelling reason to act.',
          },
          {
            criterion: 'Clarity & Punchiness',
            weight: 15,
            description: 'Clean, conversational phrasing free of generic filler.',
          },
        ],
      },
    },
    {
      slug: 'comparison-testimonial-demo-and-educational-angles',
      lessonNumber: '4.2',
      title: 'Proof & Logic Angles: Comparison, Testimonial, Demonstration & Educational',
      estimatedMinutes: 30,
      objectives: [
        'Use comparison, testimonial, demonstration, and educational angles to overcome buyer skepticism.',
        'Build "Us vs. Old Way" comparisons without sounding petty or risking legal backlash.',
        'Turn dry product education into curiosity-driven buying momentum.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Proof and logic angles earn conversions from skeptical buyers who have heard promises before and want to *see* why your product works.',
          ],
          bullets: [
            'Comparison angle: Contrasts your solution against the "old manual way" or category flaws (e.g., Us vs. Spreadsheets).',
            'Testimonial angle: Anchors the ad in a real customer’s voice, transformation, and before/after experience.',
            'Demonstration angle: Shows the product solving the problem live in seconds ("show, don’t just tell").',
            'Educational angle: Teaches a genuinely useful insight that reframes the problem and naturally points to your mechanism.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'In mature markets, buyers assume ad claims are exaggerated. Proof and logic angles bypass claim fatigue by letting mechanisms, visual demonstrations, side-by-side comparisons, and peer stories carry the persuasion load.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Comparison ads work cleanly when comparing *approaches* rather than slandering competitors by name unless strictly verifiable. Testimonial ads work when you spotlight a relatable starting skepticism ("I thought it would be another gimmick until...").',
            'Demonstration ads remove guesswork in 5–10 seconds by showing raw speed, ease, or texture. Educational ads earn attention from cold readers by solving a misconception first, then introducing the tool.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Visual and concrete proof lowers performance risk, the fear that "this looks good in an ad, but won’t work in real life."',
            'Meanwhile, educational framing triggers reciprocity and builds earned authority before an offer is even presented.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Choose your Proof & Logic lens based on the buyer’s main doubt:',
          ],
          bullets: [
            'If they doubt *effort/complexity* -> Use a Demonstration angle.',
            'If they doubt *whether it works for people like them* -> Use a Testimonial angle.',
            'If they are stuck in *an inferior habit* -> Use an Us vs. Old Way Comparison angle.',
            'If they *misunderstand the root cause* -> Use an Educational angle.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Stain-removing sneaker foam cleaner.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Empty Claim Instead of Demo/Comparison)',
              copy: 'SoleFresh is the best sneaker cleaner on the market! Our advanced formula cleans better than any other brand!',
              analysis:
                'Pure assertion. Anyone can say "advanced formula," and shoppers scrolling past will never believe it without visual or structural proof.',
            },
            {
              tier: 'good',
              label: 'Good Example (Demonstration + Comparison Angle)',
              copy: 'Stop tossing white canvas shoes into the washing machine and warping the soles. Watch 15 seconds of dry foam lift three-month-old coffee and mud stains, zero soaking, ready to wear in 10 minutes.',
              analysis:
                'Contrasts against a common destructive habit (washing machine) and sets up an undeniable visual demonstration.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Look at how B2B and consumer brands apply Educational and Testimonial angles:',
          ],
          scenarios: [
            {
              context: 'Educational Angle for a Sunscreen Brand',
              situation:
                'Instead of saying "Buy our SPF 50," the ad explains why people skip reapplying thick white-cast sunscreens, and how UV protection drops when you apply half the recommended amount.',
              application:
                'Teaching the "two-finger rule" problem naturally positions a lightweight, zero-cast formula as the practical fix.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these proof-angle pitfalls:',
          ],
          bullets: [
            'Using overly polished, robotic customer quotes ("This innovative solution exceeded my expectations!").',
            'Writing educational ads that read like Wikipedia lectures with no bridge back to the product.',
            'Making unfair or inaccurate competitor comparisons that invite complaints or ad rejections.',
            'Showing a 30-second demo that hides the actual messy step buyers want to see.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write an Educational ad and an Us-vs.-Old-Way Comparison ad for the same product, making sure the insight connects directly to the buying decision.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-4-2-framework',
          type: 'framework-diagram',
          title: 'Selecting the Right Proof & Logic Angle',
          caption: 'Match the creative angle to the exact skepticism blocking conversion.',
          textSummary:
            'Use Comparison when buyers tolerate an inferior habit, Testimonial when they doubt peer fit, Demonstration when they question usability, and Educational when they misunderstand the root cause.',
          frameworkName: '4-Way Skepticism Matcher',
          layout: 'quadrant',
          parts: [
            {
              id: 'comp',
              code: 'COMP',
              label: 'Comparison Angle',
              purpose: 'Expose hidden flaws in the status quo or old method.',
              promptQuestion: 'What clunky habit are buyers putting up with today?',
              example: '2-column checklist: Spreadsheets vs. Automated Forecast.',
            },
            {
              id: 'test',
              code: 'TEST',
              label: 'Testimonial Angle',
              purpose: 'Borrow peer credibility and trace a believable shift.',
              promptQuestion: 'What doubt did a real customer have before buying?',
              example: '"I nearly skipped trying it because..."',
            },
            {
              id: 'demo',
              code: 'DEMO',
              label: 'Demonstration Angle',
              purpose: 'Prove speed, ease, or result visually in seconds.',
              promptQuestion: 'What 5-second visual makes words unnecessary?',
              example: 'Uncut time-lapse of stain lifting off suede.',
            },
            {
              id: 'edu',
              code: 'EDU',
              label: 'Educational Angle',
              purpose: 'Teach a true insight that re-anchors buying criteria.',
              promptQuestion: 'What misconception causes buyers to choose poorly?',
              example: 'Why high protein bars still spike afternoon hunger.',
            },
          ],
        },
        {
          id: 'vb-ad-4-2-annotated',
          type: 'annotated-example',
          title: 'Anatomy of an Authentic Testimonial Ad',
          caption: 'Why starting with skepticism makes customer proof believable.',
          textSummary:
            'Strong testimonial ads lead with the buyer’s initial hesitation, describe a concrete turning point, and state a grounded outcome.',
          formatLabel: 'Testimonial Static / Video Hook',
          segments: [
            {
              id: 't1',
              text: '"Honestly, I thought another posture brace would sit in my drawer after three days."',
              annotationLabel: 'Mirrors Reader Skepticism',
              explanation: 'Disarms the reader because the customer voices the exact objection they feel.',
              highlight: true,
            },
            {
              id: 't2',
              text: '"Unlike rigid straps that dig under your arms, this gentle collar buzzes softly only when I slouch past 15 degrees."',
              annotationLabel: 'Mechanism Contrast',
              explanation: 'Explains *why* this worked when past products failed.',
            },
            {
              id: 't3',
              text: '"Two weeks in, I’m catching myself sitting tall before the reminder even goes off."',
              annotationLabel: 'Realistic Outcome',
              explanation: 'Specific, modest, and believable, not an overnight miracle claim.',
              highlight: true,
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-4-2',
        title: 'Write Comparison & Educational Ad Concepts',
        instructions:
          'Pick a smart water bottle, AI-free study planner, or standing desk converter. Write: (1) an Us vs. Old Way Comparison ad (including a 4-row side-by-side table or contrast copy + CTA), and (2) an Educational ad that teaches one surprising, accurate insight before introducing the product.',
        deliverables: [
          'Product and target buyer',
          'Comparison ad concept (Headline + 4-point contrast + CTA)',
          'Educational ad concept (Insight hook + explanation + product bridge + CTA)',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: 'Fair, Sharp Comparison',
            weight: 30,
            description: 'Contrasts concrete criteria buyers care about rather than cheap insults.',
          },
          {
            criterion: 'Genuine Educational Value',
            weight: 30,
            description: 'Teaches a real, accurate insight that logically leads to the product.',
          },
          {
            criterion: 'Natural Bridge to Offer',
            weight: 25,
            description: 'Transition from education or contrast to the CTA feels seamless.',
          },
          {
            criterion: 'Concise Copy Craft',
            weight: 15,
            description: 'Zero filler; every sentence earns its place.',
          },
        ],
      },
    },
    {
      slug: 'contrarian-story-based-angles-and-differentiation',
      lessonNumber: '4.3',
      title: 'Pattern-Interrupt Angles: Contrarian, Story-Based & Differentiation',
      estimatedMinutes: 30,
      objectives: [
        'Write contrarian angles that challenge lazy category consensus without trolling.',
        'Craft compact story-based ad angles built around conflict, turning point, and takeaway.',
        'Create genuine market differentiation when competitors offer similar features.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Contrarian and story-based angles break the visual and verbal monotony of an ad feed where every competitor repeats the same promises.',
            'Differentiation is the deliberate positioning choice that gives buyers a clear reason to pick you instead of defaulting to the cheapest or biggest brand.',
          ],
          bullets: [
            'Contrarian angle: Challenges an accepted industry belief or "common wisdom" with a grounded counter-argument.',
            'Story-based angle: Uses a brief narrative arc, a relatable mistake, moment of discovery, or founder/customer journey, to carry the sales point.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When ten competitors in the same auction all claim "fast, easy, affordable," buyers become blind to every single ad. Differentiation is not a luxury; it is survival for your click-through rate and margin.',
            'Contrarian hooks wake up experienced buyers who feel burned by conventional advice, while story angles lower sales resistance because humans naturally lean into narratives.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'For a contrarian angle, find a sacred cow in your niche, an expensive habit, bloated software norm, or bad advice everyone repeats, and explain calmly why it fails buyers, then position your product as the alternative.',
            'For a story angle, start *in media res* (right inside a tense or awkward moment), keep backstory under two lines, reveal the turning point, and link straight to the offer.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Pattern interrupts exploit expectancy violation: when everyone expects a polished sales pitch and instead hears "Stop buying 12-step skincare routines," the brain pauses to check why.',
            'Storytelling reduces counter-arguing (narrative transportation): readers temporarily step inside the protagonist’s dilemma instead of putting up immediate ad defenses.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use two sharp structures for differentiated pattern interrupts:',
          ],
          bullets: [
            'Contrarian Formula: [Common Industry Advice] is why [frustrating result happens]. Instead, [your distinct mechanism].',
            'Micro-Story Formula: [Specific moment of trouble] -> [Realisation / turning point] -> [How it changed after switching] -> [Invitation to try].',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Minimalist 3-ingredient moisturiser competing against 10-step skincare kits.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Fake Contrarian Shock)',
              copy: 'EVERY skincare brand is LYING to you!! Throw away all your products right now and buy ours!',
              analysis:
                'Sounds aggressive and unhinged without offering any intelligent explanation. Readers scroll past outrage bait.',
            },
            {
              tier: 'good',
              label: 'Good Example (Grounded Contrarian Differentiation)',
              copy: 'Layering six active serums before bed is often why sensitive skin stays irritated, not a lack of products. BareBarrier replaces four cluttered bottles with three calm, fragrance-free barrier ingredients.',
              analysis:
                'Challenges over-complex routines rationally, gives a believable mechanism, and clearly differentiates the brand.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how a boutique B2B copywriting agency differentiates from cheap volume retainers:',
          ],
          scenarios: [
            {
              context: 'Contrarian Founder-Story Ad',
              situation:
                'Competitors promise "50 AI blog posts a month for $499." The founder writes a story ad about auditing a prospect’s site with 200 unread, generic posts that generated zero sales calls.',
              application:
                'Angle: "Why we refuse to publish 20 posts a month, and write 4 buyer-interviewed pages instead." Differentiates instantly on conviction and craft.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these traps:',
          ],
          bullets: [
            'Being contrarian just to sound edgy with zero logical proof behind the claim.',
            'Spending four paragraphs setting up childhood backstory in a story ad before reaching the problem.',
            'Claiming "we’re different" without naming one concrete trade-off you actually make.',
            'Telling fictional "real customer stories" that invent fake names or outcomes.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Develop one Contrarian ad and one Micro-Story ad for a competitive category, making sure both carve out unmistakable positioning.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-4-3-compare',
          type: 'comparison-diagram',
          title: 'Commodity Positioning vs. Angle Differentiation',
          caption: 'Why differentiated angles protect click-through rates and pricing power.',
          textSummary:
            'Commodity ads repeat category clichés and compete on price, while differentiated ads take a clear stand, challenge broken norms, or own a specific buyer narrative.',
          leftLabel: 'Commodity Ad Copy',
          rightLabel: 'Differentiated Ad Copy',
          rows: [
            {
              dimension: 'Core Claim',
              left: '"Faster, easier, smarter solution for everyone"',
              right: 'Challenges a specific broken norm for a defined buyer',
            },
            {
              dimension: 'Competitive Moat',
              left: 'Easily copied by swapping the brand logo',
              right: 'Rooted in clear trade-offs, mechanism, or story',
            },
            {
              dimension: 'Price Pressure',
              left: 'Forces discounting to stand out',
              right: 'Justifies value through distinct positioning',
            },
          ],
        },
        {
          id: 'vb-ad-4-3-before-after',
          type: 'before-after',
          title: 'Upgrading a Generic Ad into a Contrarian Differentiator',
          caption: 'Shifting from "me-too" benefits to a memorable point of view.',
          textSummary:
            'Replacing vague time-management promises with a contrarian critique of over-engineered apps creates immediate differentiation.',
          context: 'Cold feed ad for a minimalist daily paper/digital planner',
          before: {
            label: 'Generic Category Copy',
            content: 'Stay organised and crush your goals! Plan your week, track habits, and boost productivity with SimpleDay.',
            notes: ['Indistinguishable from 50 other planner ads', 'Triggers instant banner blindness'],
          },
          after: {
            label: 'Contrarian Differentiated Copy',
            content: 'Colour-coding 47 tasks every Sunday doesn’t make you productive, it just makes procrastination look organised. SimpleDay limits you to 3 non-negotiable priorities per day so important work actually ships.',
            notes: ['Calls out a guilty, relatable habit', 'Turns a limitation (only 3 tasks) into a sharp differentiator'],
          },
        },
      ],
      assignment: {
        id: 'assign-ad-4-3',
        title: 'Contrarian & Micro-Story Differentiation Drill',
        instructions:
          'Pick a crowded niche (such as coffee brands, CRM tools, fitness coaching, or web design). Write: (1) a Contrarian ad that challenges one lazy industry norm fairly and introduces a distinct mechanism, and (2) a realistic Micro-Story ad (no fabricated statistics, frame clearly as a realistic customer/founder scenario) that opens in the middle of a relatable conflict and bridges cleanly to the CTA.',
        deliverables: [
          'Niche and common industry cliché being challenged',
          'Contrarian ad (Hook + argument + CTA)',
          'Micro-Story ad (Conflict + turning point + outcome + CTA)',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: 'Credible Contrarian Thesis',
            weight: 30,
            description: 'Challenges a real, recognizable habit with sound logic rather than hollow outrage.',
          },
          {
            criterion: 'Story Economy & Tension',
            weight: 30,
            description: 'Micro-story hooks fast without bloated backstory and lands a clear point.',
          },
          {
            criterion: 'True Differentiation',
            weight: 25,
            description: 'Copy cannot easily have a competitor’s logo slapped onto it.',
          },
          {
            criterion: 'Writing Discipline',
            weight: 15,
            description: 'Tight phrasing, zero AI-sounding clichés.',
          },
        ],
      },
    },
  ],
};
