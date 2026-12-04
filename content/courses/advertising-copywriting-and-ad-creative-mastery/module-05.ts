import type { Module } from '../../types';

export const module05: Module = {
  slug: 'ad-copywriting-fundamentals',
  moduleNumber: 5,
  title: 'Ad Copywriting Fundamentals',
  description:
    'Master every building block of persuasive ad copy: headlines, scroll-stopping hooks, opening lines, primary text, body copy, features-to-benefits translation, value propositions, USPs, objection handling, CTAs, and short vs. long-form calibration.',
  simulation: {
    id: 'sim-ad-m05',
    title: 'Rebuilding a Feature-Heavy SaaS Ad from Hook to CTA',
    personaRole: 'Senior Copy Editor Reviewing a Cloud Backup App Draft',
    scenarioBrief:
      'A founder sends you this ad draft for VaultSync ($12/month automatic photo & file backup for freelancers): "VaultSync offers 256-bit AES encryption, incremental cloud syncing, cross-OS architecture, and 2TB storage tiers. Best-in-class reliability. Click Learn More to sign up!"',
    constraints: [
      'Translate every technical feature into a human outcome or risk avoided.',
      'Write both a punchy short-form version (under 45 words) and a persuasive long-form version (110–150 words).',
      'Replace "Click Learn More" with a specific, value-driven CTA.',
    ],
    stages: [
      {
        id: 'sim-ad-m05-s1',
        stageTitle: 'Short-Form Precision Version',
        situation:
          'First, build a tight mobile-first version where every word works above the fold.',
        prompt:
          'Write a short-form ad (Headline <= 40 chars, Opening Hook + Primary Text <= 45 words total, and a specific CTA) focused on a freelancer losing client files.',
        selfCheckPoints: [
          'Did you translate "256-bit encryption" and "incremental syncing" into real-world safety/speed?',
          'Does the opening line hook before truncation (~125 chars)?',
          'Is the CTA concrete and free of generic "Learn More" laziness?',
        ],
        debriefNote:
          'Short-form copy thrives on compression: one vivid risk, one clear benefit, one clean next step.',
      },
      {
        id: 'sim-ad-m05-s2',
        stageTitle: 'Long-Form Persuasion Version',
        situation:
          'Now write the expanded version for prospects who need USP clarity and objection handling before clicking.',
        prompt:
          'Write a 110–150 word long-form ad keeping a sharp opening line, translating features into benefits, stating a clear USP vs. clunky external hard drives, handling one setup/cost objection, and ending with a strong CTA.',
        selfCheckPoints: [
          'Do short paragraphs and line breaks keep the long ad easy to scan on mobile?',
          'Is the USP genuinely differentiated from free consumer drives or external USBs?',
          'Is the objection handled naturally before the CTA?',
        ],
        debriefNote:
          'Long-form copy does not mean wordy copy, it means earning extra reading time by answering every real buyer question in logical order.',
      },
    ],
  },
  lessons: [
    {
      slug: 'headlines-hooks-and-opening-lines',
      lessonNumber: '5.1',
      title: 'Headlines, Hooks & Opening Lines That Stop the Scroll',
      estimatedMinutes: 30,
      objectives: [
        'Distinguish the job of an opening hook line from the job of a bold ad headline.',
        'Write five repeatable hook archetypes without resorting to clickbait.',
        'Keep the core promise visible before feed truncation cuts off your text.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'The hook is the first 1–2 lines of primary text (or the first 3 seconds of a video) engineered to interrupt autopilot scrolling.',
            'The headline is the bold, scannable promise positioned beneath or alongside the creative that summarises the offer and earns the click.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'On mobile feeds, most users see only the visual, the first 125 characters of primary text, and roughly 27–40 characters of your headline before deciding whether to keep reading or swipe away.',
            'If your opening line fails to earn attention, the sharpest body copy in the world goes unread.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Strong hooks and headlines do two things simultaneously: they signal *who* the ad is for (audience callout) and surface *tension or payoff* (why stop right now).',
            'Never waste line 1 on warm-up greetings ("Hey everyone! Happy Tuesday!") or company announcements ("We are excited to announce..."). Start directly on the tension, contrast, or specific outcome.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'The brain runs an unconscious relevance filter on every scroll: "Is this about me, and does it matter today?"',
            'Specific nouns, numbers, time-of-day cues, and unexpected contrasts pass that filter far faster than abstract praise.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Master these 5 high-utility Hook & Headline formulas:',
          ],
          bullets: [
            'Audience + Pain Callout: "Freelance designers: still chasing deposits on Friday afternoon?"',
            'Time-Bound Outcome: "Audit your site’s slow pages in 4 minutes."',
            'Counterintuitive Truth: "Why adding more reps isn’t fixing your shoulder stiffness."',
            'Direct "How To Without" Headline: "Cook high-protein dinners without 9 PM dish piles."',
            'If-Then Qualifier: "If you spend over $2k/month on Meta ads, read this before duplicating another ad set."',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Online portfolio builder for architectural photographers.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Vague & Self-Focused)',
              copy: 'Opening Line: Welcome to FrameSpace! We’re passionate about helping creatives shine online.\nHeadline: Build Your Dream Website Today',
              analysis:
                'Generic greeting + empty promise. Could apply to a bakery, wedding DJ, or yoga studio.',
            },
            {
              tier: 'good',
              label: 'Good Example (Specific Qualifier + Outcome)',
              copy: 'Opening Line: Still compressing your full-res architectural shots just so your portfolio loads under 10 seconds?\nHeadline: Crisp 4K Portfolios in 20 Minutes',
              analysis:
                'Calls out an exact technical pain architectural photographers recognize immediately and pairs it with a clean, under-40-char headline.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Look at how headlines and opening lines work together without echoing each other verbatim:',
          ],
          scenarios: [
            {
              context: 'Meal-Delivery Ad on Mobile Feed',
              situation:
                'Opening line targets the evening dilemma ("It’s 7:15 PM and takeout is about to cost another $45"), while the bold headline locks in the offer ("5 High-Protein Meals for $39").',
              application:
                'The hook creates emotional recognition; the headline delivers concrete economic clarity.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these hook and headline killers:',
          ],
          bullets: [
            'Writing clever puns that leave the reader guessing what the product actually is.',
            'Putting the exact same words in the image overlay, opening line, and headline.',
            'Exceeding 40 characters in a feed headline so the key payoff gets cut off as "..."',
            'Starting with "Are you tired of..." clichés that sound like late-night infomercials.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Draft 10 distinct opening lines and 5 crisp headlines (under 40 characters each) across all five hook formulas for one product.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-5-1-decision',
          type: 'decision-tree',
          title: 'Choosing the Right Opening Hook Type',
          caption: 'Select your line-1 formula based on audience awareness and feed friction.',
          textSummary:
            'Use Audience + Pain for problem-aware buyers, Counterintuitive Truth for saturated niches, If-Then Qualifiers for narrow niches, and Outcome + Speed for solution-aware buyers.',
          rootQuestion: 'What is stopping your target buyer from caring right now?',
          branches: [
            {
              id: 'b1',
              condition: 'They feel a sharp daily annoyance',
              recommendation: 'Use Audience + Specific Moment Callout',
              outcome: 'Immediate "that’s me" recognition',
            },
            {
              id: 'b2',
              condition: 'They are numb to common promises in your niche',
              recommendation: 'Use Counterintuitive / Myth-Busting Hook',
              outcome: 'Breaks category pattern cleanly',
            },
            {
              id: 'b3',
              condition: 'Your product serves a narrow B2B or specialty buyer',
              recommendation: 'Use "If [Role/Situation]..." Qualifier Hook',
              outcome: 'Filters out wrong clicks and improves lead quality',
            },
            {
              id: 'b4',
              condition: 'They already want the category outcome',
              recommendation: 'Use Outcome + Timeframe Without Friction',
              outcome: 'Captures active demand fast',
            },
          ],
        },
        {
          id: 'vb-ad-5-1-annotated',
          type: 'annotated-example',
          title: 'Hook + Headline Coordination Above the Fold',
          caption: 'How line 1 and the bold headline split the workload cleanly.',
          textSummary:
            'The opening hook qualifies the buyer via tension before the 125-character fold, while the short headline anchors the concrete promise.',
          formatLabel: 'Mobile Feed Preview',
          segments: [
            {
              id: 'h1',
              text: 'Spending Sunday afternoons resizing product photos one by one for three marketplaces?',
              annotationLabel: 'Opening Hook (91 chars)',
              explanation: 'Fits comfortably above "See more" and names a tedious weekly task.',
              highlight: true,
            },
            {
              id: 'h2',
              text: 'Batch-Crop 100 SKUs in 1 Click',
              annotationLabel: 'Headline (29 chars)',
              explanation: 'Fits cleanly without truncation and quantifies speed.',
              highlight: true,
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-5-1',
        title: '10 Hooks & 5 Sub-40-Char Headlines Drill',
        instructions:
          'Pick a standing desk, cold-brew coffee maker, or invoicing app for freelancers. Write 10 distinct opening hook lines (2 using each of the 5 formulas taught in Section 5) plus 5 bold headlines strictly under 40 characters each (include character counts).',
        deliverables: [
          'Selected product and target buyer',
          '10 numbered opening hook lines labelled by formula',
          '5 headlines strictly <= 40 characters with exact char counts',
        ],
        minWords: 130,
        rubric: [
          {
            criterion: 'Formula Range & Variety',
            weight: 30,
            description: 'Demonstrates all 5 hook formulas cleanly without repeating one phrasing pattern.',
          },
          {
            criterion: 'Scroll-Stopping Specificity',
            weight: 35,
            description: 'Hooks name real moments, roles, or numbers rather than generic slogans.',
          },
          {
            criterion: 'Headline Brevity Discipline',
            weight: 20,
            description: 'All 5 headlines stay <= 40 characters while keeping full clarity.',
          },
          {
            criterion: 'Non-Redundancy',
            weight: 15,
            description: 'Headlines complement hooks rather than repeating identical text.',
          },
        ],
      },
    },
    {
      slug: 'primary-text-body-features-benefits-and-usp',
      lessonNumber: '5.2',
      title: 'Primary Text, Body Copy, Features vs. Benefits, Value Props & USPs',
      estimatedMinutes: 35,
      objectives: [
        'Translate technical product features into concrete buyer benefits using the "So What?" bridge.',
        'Craft a sharp Value Proposition and Unique Selling Proposition (USP) that competitors cannot easily copy.',
        'Write scannable primary text and body copy that hold momentum from hook to offer.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Primary text / body copy is the persuasive middle section of an ad that connects the hook to the CTA by explaining *how* the product solves the problem and *why* it is credible.',
            'A feature is what a product *has or does*; a benefit is what the buyer *gets or avoids*; a Value Proposition states the total net value delivered; and a Unique Selling Proposition (USP) states the single clear advantage that separates you from alternatives.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Listing raw features forces the prospect to do mental homework ("Okay, it has dual-band Wi-Fi, so what does that fix for me?"). Most buyers simply scroll away rather than figure it out.',
            'Without a clear USP, your ad merely educates the market on the category, and prospects end up buying from a cheaper or better-known competitor.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Use the Feature -> Mechanism -> Benefit chain: state the concrete feature as proof, explain briefly how it works, and land on the lived buyer benefit.',
            'Structure body copy in 1–2 sentence paragraphs with rhythmic variety and occasional scannable bullets so mobile readers never hit a dense wall of grey text.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Buyers purchase outcomes and relief, yet they still want tangible features to justify their decision rationally ("means-end" reasoning).',
            'Features provide *believability* ("oh, that’s *why* it works"), while benefits provide *desire* ("that’s what I actually want"). You need both working together.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Apply the "So What?" Bridge + USP Lock:',
          ],
          bullets: [
            'Feature: "Merino wool lining." -> So what? -> "Regulates heat without trapping sweat." -> Benefit: "Stay warm on cold commutes without overheating indoors."',
            'USP Lock Formula: "Unlike [common alternative] which [flaw], [Product] uses [distinct feature/mechanism] so you get [unique outcome]."',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Insulated stainless travel coffee tumbler.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Pure Feature Dump)',
              copy: 'Featuring double-wall vacuum-sealed 18/8 stainless steel, a leak-lock silicone gasket, and a tapered 2.9-inch base.',
              analysis:
                'Reads like a factory spec sheet. Buyers have to translate every measurement into real life themselves.',
            },
            {
              tier: 'good',
              label: 'Good Example (Feature-to-Benefit + USP)',
              copy: 'Toss it sideways into your backpack next to your laptop without a second thought. Our locking silicone lid won’t leak a drop, double-wall steel keeps coffee hot past lunchtime, and the slim base still fits any car cupholder.',
              analysis:
                'Every feature (locking gasket, double-wall steel, slim base) turns instantly into a vivid everyday relief.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Notice how a B2B payroll tool sharpens its USP in primary text:',
          ],
          scenarios: [
            {
              context: 'Global Remote Hiring Payroll Ad',
              situation:
                'Every competitor claims "Easy global payroll." The ad anchors on one clear USP: "Pay contractors in 120 currencies from one invoice, with local tax forms generated automatically before payday."',
              application:
                'Pairs the concrete mechanism (one consolidated invoice + automated local forms) directly with the finance lead’s biggest fear (compliance errors).',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these body-copy mistakes:',
          ],
          bullets: [
            'Writing pure benefit fluff ("live your best life!") with zero features to prove how it works.',
            'Writing dense 8-line paragraphs without line breaks on mobile.',
            'Claiming a USP that every competitor also has ("great customer service and high quality").',
            'Listing 12 minor features inside one ad instead of spotlighting the 2–3 that close the sale.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Take five dry technical features of a product, translate each through the "So What?" bridge, craft a sharp USP statement, and weave the top three into clean primary ad text.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-5-2-before-after',
          type: 'before-after',
          title: 'Translating Features into Persuasive Body Copy',
          caption: 'Why pairing tangible features with lived benefits outperforms spec lists.',
          textSummary:
            'Converting raw specs into concrete everyday outcomes turns passive brochure copy into persuasive primary text.',
          context: 'Noise-cancelling headphones for open-office teams',
          before: {
            label: 'Feature-Only Spec List',
            content: '40dB hybrid active noise cancellation, 45-hour battery life, memory-foam earcups, multipoint Bluetooth 5.3.',
            notes: ['Zero human context', 'Buyer must guess how 40dB feels in an office'],
          },
          after: {
            label: 'Feature-to-Benefit Primary Text',
            content: 'Turn a noisy open office into a private library in one tap. Hybrid 40dB cancellation quiets nearby calls, soft memory-foam cups stay comfortable through 4-hour sprints, and a 45-hour battery lasts a full workweek on one charge.',
            notes: ['Every spec serves an immediate buyer payoff', 'Easy to scan and visualize'],
          },
        },
        {
          id: 'vb-ad-5-2-formula',
          type: 'formula',
          title: 'The USP Value Bridge Formula',
          caption: 'How to turn a distinct mechanism into an ownable ad argument.',
          textSummary:
            'A strong USP pairs a distinct mechanism with a tangible outcome while contrasting against the hidden flaw of standard alternatives.',
          expression: 'USP = Distinct Mechanism + Tangible Outcome − Common Alternative Flaw',
          variables: [
            {
              symbol: 'M',
              name: 'Distinct Mechanism',
              role: 'term',
              meaning: 'The specific feature, process, or constraint that makes it work.',
              leverHint: 'Be concrete, name how it works, not vague magic.',
            },
            {
              symbol: 'O',
              name: 'Tangible Outcome',
              role: 'numerator',
              meaning: 'The measurable relief or gain the buyer cares about.',
              leverHint: 'Tie to time saved, friction removed, or money protected.',
            },
            {
              symbol: 'F',
              name: 'Alternative Flaw',
              role: 'denominator',
              meaning: 'The exact compromise buyers hate in current options.',
              leverHint: 'Contrast cleanly without naming competitors unfairly.',
            },
          ],
          workedExample: {
            scenario: 'Compact CRM for solo consultants',
            application:
              'Logs client emails automatically (M) so follow-ups never slip (O) without forcing 20 minutes of manual data entry like enterprise CRMs (F).',
          },
        },
      ],
      assignment: {
        id: 'assign-ad-5-2',
        title: 'Feature-to-Benefit & USP Primary Text Rewrite',
        instructions:
          'Pick any tech gadget, software app, or physical consumer product with 5 listed features. Create: (1) a 5-row "Feature -> So What? -> Human Benefit" translation table, (2) a 1-sentence USP using the Distinct Mechanism + Outcome − Alternative Flaw formula, and (3) a 70–95 word primary ad body weaving the top 3 benefits cleanly.',
        deliverables: [
          '5-row Feature -> So What? -> Benefit translation table',
          '1 sharp USP statement',
          '70–95 word mobile-scannable primary ad text',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: 'Feature-to-Benefit Translation',
            weight: 35,
            description: 'Every feature converts into a concrete human outcome rather than vague adjectives.',
          },
          {
            criterion: 'USP Sharpness',
            weight: 30,
            description: 'USP isolates a genuinely distinct advantage over common alternatives.',
          },
          {
            criterion: 'Primary Text Readability',
            weight: 20,
            description: 'Short paragraphs, clear pacing, and strong flow.',
          },
          {
            criterion: 'Evidence Balance',
            weight: 15,
            description: 'Retains enough concrete mechanism detail to make benefits believable.',
          },
        ],
      },
    },
    {
      slug: 'objection-handling-ctas-and-short-vs-long-form',
      lessonNumber: '5.3',
      title: 'Objection Handling, Conversion CTAs & Short-Form vs. Long-Form Copy',
      estimatedMinutes: 30,
      objectives: [
        'Handle top purchase objections directly inside ad copy without sounding defensive.',
        'Write conversion-focused CTAs that clarify the next step and lower action friction.',
        'Decide when short-form punchy copy beats long-form story/explanation copy, and vice versa.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Objection handling in ad copy neutralises the biggest doubts, price, setup effort, time, or skepticism, before the prospect clicks away.',
            'A Call to Action (CTA) tells the reader exactly what to do next and what they get on the other side of the click. Short-form vs. long-form copy is the strategic choice between 20–50 words of fast punch and 120–300+ words of deeper persuasion.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Even when a prospect wants your outcome, one unanswered question ("Do I have to enter a card?" or "Will this work on Mac?") silently kills the click.',
            'Meanwhile, weak CTAs like "Click here" or "Learn more" ask for effort without reinforcing value, and picking the wrong copy length wastes either attention (too long for impulse buys) or trust (too short for high-ticket offers).',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Handle objections in one of three ways: parenthetical reassurance ("Setup takes 4 minutes, no coding"), direct contrast ("Less than $1/day"), or risk reversal ("30-day full refund").',
            'Choose copy length based on **price, complexity, and awareness**: low-cost impulse items or warm retargeting respond well to short-form; unfamiliar mechanisms, B2B services, and higher-ticket offers often reward long-form explanation.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Friction theory in conversion design shows that every click carries perceived cost (effort, spam fear, commitment anxiety). Specific value-framed CTAs ("Get My Free Audit" vs. "Submit") shift attention from cost to reward.',
            'Length itself is rarely the enemy; *boredom* and *irrelevance* are. Highly motivated high-consideration buyers actually read long copy carefully when every line resolves real uncertainty.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 3-Part Conversion CTA + Length Rule:',
          ],
          bullets: [
            'Value-First CTA Formula: [Action Verb] + [Specific Deliverable] + [Friction Reducer] ,  e.g., "Start Your 14-Day Free Trial (No Card Needed)."',
            'Short-Form Rule (Under 50 words): Low ticket, visually obvious product, or warm retargeting.',
            'Long-Form Rule (120–250+ words): High ticket, unfamiliar mechanism, B2B buying committees, or cold skepticism.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Offer: $1,500/month SEO & content sprint for B2B SaaS startups.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Under-Explained Short Copy + Weak CTA)',
              copy: 'Need more organic traffic? We grow SaaS companies fast. Click below to learn more!',
              analysis:
                'Far too brief and vague for a $1,500/month service. Leaves every real objection (deliverables, contracts, proof) unanswered and ends with a lazy "learn more."',
            },
            {
              tier: 'good',
              label: 'Good Example (Longer Clarity + Objection Pre-Emption + Specific CTA)',
              copy: 'Most SaaS blogs publish 12 generic articles a month and wonder why pipeline stays flat. We interview your sales team, build bottom-of-funnel comparison and use-case pages, and ship 4 revenue-focused assets a month on a rolling 30-day plan, no 12-month lock-in. See 3 live client teardown samples before booking a call.',
              analysis:
                'Diagnoses why past agencies failed, clarifies deliverables, kills the long-contract objection, and uses a zero-pressure "See 3 samples" CTA.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Compare how copy length shifts cleanly inside one skincare brand’s funnel:',
          ],
          scenarios: [
            {
              context: 'Cold Novel Serum vs. Warm Cart Abandoner',
              situation:
                'On cold traffic, a 160-word educational ad explains why niacinamide + zinc calms redness without stripping moisture. On warm retargeting, a 22-word ad says: "Still thinking it over? Try our Barrier Serum risk-free for 45 days, free shipping on your first bottle."',
              application:
                'Length expands when education is needed and compresses once the buyer already knows the product.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these closing and sizing errors:',
          ],
          bullets: [
            'Using "Buy Now" on cold B2B prospects who only want a demo, audit, or sample first.',
            'Raising an objection defensively ("We know you think we’re expensive, BUT...") instead of framing value naturally.',
            'Writing 250 words for a $15 phone grip that just needs a 10-second demo and 25 words.',
            'Forgetting to repeat or anchor the CTA clearly at the end of a long-form ad.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write both a short-form and long-form ad for a chosen offer, explicitly matching copy length, objection handling, and CTA friction to two different price/awareness situations.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-5-3-compare',
          type: 'comparison-diagram',
          title: 'Short-Form vs. Long-Form Ad Copy Calibration',
          caption: 'Choose copy length based on buyer friction, ticket size, and awareness.',
          textSummary:
            'Short-form copy excels for simple, visual, low-ticket, or warm offers, while long-form copy excels for complex, high-ticket, B2B, or skeptical cold audiences.',
          leftLabel: 'Short-Form Copy (20–55 words)',
          rightLabel: 'Long-Form Copy (120–250+ words)',
          rows: [
            {
              dimension: 'Best For',
              left: 'Impulse D2C, obvious visual products, warm retargeting',
              right: 'High-ticket services, B2B SaaS, new mechanisms, cold skeptics',
            },
            {
              dimension: 'Primary Job',
              left: 'Spark immediate desire and hand off fast to the landing page',
              right: 'Educate, prove, handle 2–3 objections, and pre-qualify clicks',
            },
            {
              dimension: 'Biggest Risk',
              left: 'Leaving key doubts unanswered so clicks bounce on landing',
              right: 'Meandering paragraphs that lose attention before the offer',
            },
          ],
        },
        {
          id: 'vb-ad-5-3-steps',
          type: 'step-sequence',
          title: 'The Friction-Free CTA Upgrade Sequence',
          caption: 'Turn generic button/text prompts into action-driving CTAs.',
          textSummary:
            'Upgrade generic CTAs by specifying the exact deliverable, attaching the core benefit, and removing the top hesitation.',
          steps: [
            {
              stepNumber: 1,
              title: 'Drop Generic Verbs',
              action: 'Replace "Submit," "Click Here," or vague "Learn More."',
              example: 'Before: "Learn More"',
            },
            {
              stepNumber: 2,
              title: 'Name the Immediate Payoff',
              action: 'Tell them exactly what opens after the click.',
              example: 'Step 2: "Get Your Free Site Speed Audit"',
            },
            {
              stepNumber: 3,
              title: 'Attach a Friction Reducer',
              action: 'Remove card, call, or commitment anxiety in 3–5 words.',
              example: 'After: "Get Your Free 2-Minute Speed Audit, No Login Required"',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-5-3',
        title: 'Short-Form vs. Long-Form & CTA Calibration',
        instructions:
          'Use a $2,000/month fractional CFO service for startups (or a $499 ergonomic office chair). Write: (1) a 130–170 word long-form cold ad that handles at least 2 concrete objections and ends with a low-friction value CTA, (2) a 30–45 word short-form warm retargeting ad with a direct conversion CTA, and (3) 3 distinct CTA variations ranked from lowest to highest commitment.',
        deliverables: [
          'Chosen offer and top 2 buyer objections',
          'Long-form cold ad (130–170 words)',
          'Short-form warm retargeting ad (30–45 words)',
          '3 CTA variations (low, medium, direct commitment)',
        ],
        minWords: 190,
        rubric: [
          {
            criterion: 'Length-to-Context Calibration',
            weight: 30,
            description: 'Long-form builds full conviction for cold buyers; short-form compresses cleanly for warm buyers.',
          },
          {
            criterion: 'Natural Objection Handling',
            weight: 30,
            description: 'Pre-empts real doubts smoothly without sounding defensive.',
          },
          {
            criterion: 'CTA Specificity & Friction Removal',
            weight: 25,
            description: 'CTAs state exact next steps and lower perceived commitment risk.',
          },
          {
            criterion: 'Formatting & Flow',
            weight: 15,
            description: 'Scannable rhythm and crisp prose.',
          },
        ],
      },
    },
  ],
};
