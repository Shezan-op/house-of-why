import type { Module } from '../../types';

export const module02: Module = {
  slug: 'audience-and-consumer-research',
  moduleNumber: 2,
  title: 'Audience and Consumer Research',
  description:
    'Extract real Voice-of-Customer language, identify deep pain points and desires, catalogue buying objections, analyse competitor ads systematically, and lock in audience-message match.',
  simulation: {
    id: 'sim-ad-m02',
    title: 'Turning Raw Reviews & Competitor Ads into Ad Messaging',
    personaRole: 'Junior Performance Copywriter on a D2C Sleep Supplement Launch',
    scenarioBrief:
      'You are launching Magnesium Calm, a non-melatonin evening drink mix. You have three real review snippets from competitors: (A) "Melatonin leaves me groggy until noon." (B) "I don’t have trouble falling asleep, I wake up at 3 AM staring at the ceiling." (C) "Tastes like chalky medicine, couldn’t finish the tub." Competitor ads all say "Deep Sleep Guaranteed. Clinically Formulated."',
    constraints: [
      'Use only actual buyer words and pains from the brief, no invented statistics.',
      'Differentiate directly against the generic competitor positioning.',
      'Ensure strict message match between ad hook and landing promise.',
    ],
    stages: [
      {
        id: 'sim-ad-m02-s1',
        stageTitle: 'Mine Pain Points, Objections & Competitor Gaps',
        situation:
          'Raw customer complaints contain better hooks than any brainstorming session.',
        prompt:
          'Extract: (1) the core pain point, (2) the hidden desire, (3) two specific objections implied by reviews A–C, and (4) the blind spot in competitor ads.',
        selfCheckPoints: [
          'Did you separate "3 AM wake-ups" from generic "trouble sleeping"?',
          'Did you capture both morning grogginess and chalky taste as active objections?',
          'Did you note that competitors rely on vague, identical claims ("clinically formulated")?',
        ],
        debriefNote:
          'Specific pains ("waking up at 3 AM" and "morning grogginess") instantly separate informed copy from generic wellness clichés.',
      },
      {
        id: 'sim-ad-m02-s2',
        stageTitle: 'Write Message-Matched Ad Copy',
        situation:
          'Now translate that research into a cold ad and matching landing page headline.',
        prompt:
          'Write: (1) one ad hook using exact VoC phrasing, (2) 2–3 body sentences addressing the grogginess and taste objections naturally, and (3) a matching landing page hero headline.',
        selfCheckPoints: [
          'Does the ad hook mirror the 3 AM wake-up or melatonin grogginess directly?',
          'Are taste and morning clarity handled without sounding defensive?',
          'Does the landing page headline repeat the exact core promise of the ad?',
        ],
        debriefNote:
          'Message match is simply keeping the exact promise, tone, and problem alive from the ad click through the first screen of the landing page.',
      },
    ],
  },
  lessons: [
    {
      slug: 'icp-pain-points-desires-and-voice-of-customer',
      lessonNumber: '2.1',
      title: 'Ideal Customer Profiles, Pain Points, Desires & Voice of Customer',
      estimatedMinutes: 30,
      objectives: [
        'Build an actionable Ideal Customer Profile (ICP) focused on buying triggers, not superficial demographics.',
        'Separate surface symptoms from deeper emotional desires and motivations.',
        'Mine Voice of Customer (VoC) language from reviews, forums, and sales calls.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'An Ideal Customer Profile (ICP) defines the exact person or company most likely to feel an urgent need for your offer, afford it, and get strong value from it.',
            'Voice of Customer (VoC) research is the practice of collecting the exact words, phrases, frustrations, and desired outcomes buyers already use when talking about their problem.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Copywriters rarely run out of talent; they run out of research. When you invent customer problems from a blank desk, your ads sound polished, stiff, and slightly off-key.',
            'Using real VoC phrasing creates instant recognition, the reader thinks, "How did they describe my Tuesday morning so accurately?"',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Instead of stopping at age, job title, or income, dig for three commercial layers: the trigger event (what happened this week that made them look?), the daily friction (what annoys them repeatedly?), and the transformation (what does life look like after buying?).',
            'Collect raw phrases from 1-star and 5-star competitor reviews, Reddit or community threads, customer support tickets, and sales call recordings.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Buyers rarely purchase features in isolation; they buy relief from friction, protection of status, or movement toward a desired identity.',
            'When an ad uses the buyer’s own vocabulary rather than internal company jargon, fluency increases, the brain processes the message effortlessly and feels a stronger sense of personal fit.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 4-Column VoC Extraction Grid before drafting any campaign:',
          ],
          bullets: [
            'Trigger Moment: "I finally looked for a solution when..."',
            'Exact Pain Phrase: Verbatim complaint from reviews or calls.',
            'Failed Past Attempt: What they already tried and hated.',
            'Desired Outcome Phrase: How they describe success in plain English.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Accounting software for independent tradespeople and contractors.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Demographic Guessing)',
              copy: 'Males aged 28–50 working in construction need streamlined cloud financial workflows and automated ledger reconciliation.',
              analysis:
                'Sounds like a software brochure. No contractor sits in their van thinking, "I need automated ledger reconciliation."',
            },
            {
              tier: 'good',
              label: 'Good Example (VoC-Driven ICP)',
              copy: 'Trigger: Losing paper fuel receipts in the truck and spending Sunday night sorting bank statements. Exact VoC: "I hate doing paperwork at 9 PM after being on site all day."',
              analysis:
                'Captures the real setting, time of day, and emotional frustration, giving the copywriter immediate hooks and visuals.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Notice how VoC mining reshapes an ad for a dog-training app:',
          ],
          scenarios: [
            {
              context: 'Review Mining Discovery',
              situation:
                'Dog owners rarely search for "canine behavioural conditioning." Reviews repeatedly say: "I’m embarrassed to walk him past other dogs because he lunges on the leash."',
              application:
                'The ad opens with "Dreading walks whenever another dog turns the corner?" instead of "Master canine obedience." Relevance jumps immediately.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these research shortcuts:',
          ],
          bullets: [
            'Writing an ICP that only lists age, gender, and city without buying triggers.',
            'Polishing raw customer language into corporate jargon until it loses its emotional bite.',
            'Researching only 5-star reviews and ignoring 2-star and 3-star reviews where real objections live.',
            'Assuming what motivates you personally also motivates the target buyer.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Conduct a mini VoC audit on a real product category using public customer reviews, and translate the raw quotes into an actionable 4-column brief.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-2-1-mindmap',
          type: 'mind-map',
          title: 'What Makes an Actionable Ad ICP',
          caption: 'Go beyond demographics into triggers, pains, failed alternatives, and desired states.',
          textSummary:
            'An actionable ICP connects who the buyer is with their buying trigger, verbatim pain phrases, failed past tools, and emotional desired outcome.',
          centralTopic: 'Actionable Ad ICP',
          centralDetail: 'Built for copywriting, not just media targeting',
          branches: [
            {
              id: 'triggers',
              label: 'Buying Triggers',
              children: [
                { id: 't1', label: 'Breaking point moment' },
                { id: 't2', label: 'Deadline or life event' },
              ],
            },
            {
              id: 'pains',
              label: 'Pain & Friction',
              children: [
                { id: 'p1', label: 'Daily annoyance (verbatim)' },
                { id: 'p2', label: 'Hidden emotional cost' },
              ],
            },
            {
              id: 'alternatives',
              label: 'Failed Attempts',
              children: [
                { id: 'a1', label: 'What they already tried' },
                { id: 'a2', label: 'Why it disappointed them' },
              ],
            },
            {
              id: 'desires',
              label: 'Desired State',
              children: [
                { id: 'd1', label: 'Practical outcome' },
                { id: 'd2', label: 'Identity or status shift' },
              ],
            },
          ],
        },
        {
          id: 'vb-ad-2-1-journey',
          type: 'customer-journey-map',
          title: 'From Everyday Friction to Ad Click',
          caption: 'How VoC moments map directly onto ad messaging opportunities.',
          textSummary:
            'Tracking thoughts and emotions across Trigger, Search/Scroll, and Evaluation reveals the exact phrasing needed in ad copy.',
          personaLabel: 'Busy Solo Contractor',
          stages: [
            {
              id: 's1',
              stageName: 'Sunday Night Paperwork',
              customerThought: 'Why am I chasing crumpled receipts at 9 PM?',
              emotion: 'Exhausted & frustrated',
              frictionPoint: 'Manual spreadsheets feel tedious and error-prone',
              opportunity: 'Hook directly on "Sunday night receipt pile"',
            },
            {
              id: 's2',
              stageName: 'Feed Scroll Break',
              customerThought: 'Most accounting apps look built for CPAs, not me.',
              emotion: 'Skeptical',
              frictionPoint: 'Fears steep learning curve and setup time',
              opportunity: 'Show 10-second phone snap demo in ad body',
            },
            {
              id: 's3',
              stageName: 'Click Decision',
              customerThought: 'Can I test this without entering a credit card?',
              emotion: 'Cautious interest',
              frictionPoint: 'Fear of getting locked into another subscription',
              opportunity: 'Pair CTA with "Try 14 days free, no card needed"',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-2-1',
        title: 'Build a 4-Column VoC Research Brief',
        instructions:
          'Pick one real product category (for example: standing desks, project management tools, meal kits, or skincare). Read 10–15 real public customer reviews (mix of 2-star, 3-star, and 5-star) and compile a 4-column VoC brief: Trigger Moment, Exact Pain Phrases (at least 4 verbatim quotes), Failed Alternatives, and Desired Outcome Phrases. Then write 2 ad opening lines lifted directly from those quotes.',
        deliverables: [
          'Product category and target buyer definition',
          '4-column VoC table with at least 4 verbatim customer quotes',
          '2 ad opening lines using natural buyer vocabulary',
        ],
        minWords: 140,
        rubric: [
          {
            criterion: 'Authenticity of VoC Quotes',
            weight: 35,
            description: 'Captures natural, specific customer language rather than corporate summaries.',
          },
          {
            criterion: 'Depth of Triggers & Failed Attempts',
            weight: 25,
            description: 'Identifies concrete moments and why existing alternatives frustrated buyers.',
          },
          {
            criterion: 'Hook Translation',
            weight: 25,
            description: 'Opening lines convert research seamlessly into scroll-stopping copy.',
          },
          {
            criterion: 'Clarity of Structure',
            weight: 15,
            description: 'Organised cleanly and easy for a creative team to act on.',
          },
        ],
      },
    },
    {
      slug: 'objections-competitor-research-and-message-match',
      lessonNumber: '2.2',
      title: 'Buying Objections, Competitor Ad Research & Message Match',
      estimatedMinutes: 30,
      objectives: [
        'Categorise and pre-empt the core buying objections holding back ad conversions.',
        'Analyse competitor ad libraries systematically for angles, longevity, and gaps.',
        'Maintain tight message match between ad copy, creative, and landing page.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Buying objections are the specific doubts, around price, trust, timing, effort, or personal fit, that stop an interested reader from clicking or buying.',
            'Competitor ad research examines active ads in tools like the Meta Ad Library, TikTok Creative Center, and Google Ads Transparency Center to see what promises, formats, and hooks competitors repeat over months.',
            'Message match is the alignment between what your ad promises and what your landing page immediately confirms above the fold.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If you ignore objections, prospects bounce silently. If you copy competitors blindly without spotting their blind spots, you sound identical in a crowded auction and drive up your own acquisition cost.',
            'Even brilliant ad copy fails if the visitor clicks expecting one specific solution and lands on a generic homepage talking about something else.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'When researching competitor ads, look at longevity first: ads running for 60+ days usually survive because they clear performance benchmarks. Catalog their main hook types, visual formats, and landing pages, then note what they leave unsaid.',
            'Next, list the top 4 objections your audience raises and build answers right into your primary text, visual proof, and landing page hero.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Online buyers operate in a default state of skepticism because clicking an ad takes effort and switching tools or spending money carries perceived risk.',
            'Expectation consistency (message match) preserves cognitive trust: when the landing page echoes the exact words, tone, and offer of the ad, the buyer feels oriented and safe to continue.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Apply the 3-Lens Competitor & Objection Audit:',
          ],
          bullets: [
            'What Competitors Over-Claim: Spot repetitive clichés everyone uses so you can stand apart.',
            'Unanswered Objections: Note fears around setup time, hidden fees, learning curve, or suitability.',
            'Ad-to-Page Mirror Check: Confirm your landing page H1 repeats the ad’s core promise within 3 seconds.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Scenario: An ad promises a 5-minute setup for a customer-support widget.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Broken Message Match)',
              copy: 'Ad Headline: "Install Our Support Widget in 5 Minutes." -> Landing Page H1: "The Next-Generation Enterprise Customer Experience Platform."',
              analysis:
                'Causes immediate disorientation. The buyer clicked for speed and simplicity, and landed on bloated enterprise jargon.',
            },
            {
              tier: 'good',
              label: 'Good Example (Tight Message Match)',
              copy: 'Ad Headline: "Install Live Support in 5 Minutes." -> Landing Page H1: "Add Live Support to Your Site in 5 Minutes, No Developer Required."',
              analysis:
                'Confirms the promise immediately, reinforces the "no developer" objection handler, and keeps momentum intact.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Suppose three competing online bookkeeping services all run ads promising "Stress-Free Taxes" with smiling stock photos.',
          ],
          scenarios: [
            {
              context: 'Differentiation via Objection Gap',
              situation:
                'By reading competitor comment sections and reviews, you notice prospects complain that "you only talk to bots until tax week."',
              application:
                'Instead of copying "Stress-Free Taxes," you build an angle around "A dedicated human bookkeeper you can message by name, not a ticket queue."',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these common research and alignment errors:',
          ],
          bullets: [
            'Copying competitor hooks word-for-word instead of diagnosing why the underlying angle works.',
            'Sending every paid ad campaign straight to a generic homepage instead of a message-matched landing page.',
            'Assuming "too expensive" is the only objection when "too hard to switch" is actually blocking conversions.',
            'Ignoring ad comments where prospects publicly voice their real skepticism.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Inspect three active competitor ads in a public ad library, identify their recurring angle and missed objections, and write a differentiated ad paired with a message-matched landing page hero.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-2-2-process',
          type: 'process-diagram',
          title: 'Systematic Competitor Ad Research Workflow',
          caption: 'Turn public ad libraries into differentiated creative intelligence.',
          textSummary:
            'Collect long-running competitor ads, decode their hooks and landing pages, identify repeated clichés and ignored objections, then formulate differentiated angles.',
          stages: [
            {
              id: 'collect',
              title: '1. Collect Active Ads',
              summary: 'Filter ad libraries for ads running 30–90+ days.',
              outputs: ['10–15 surviving competitor creatives'],
            },
            {
              id: 'decode',
              title: '2. Decode Structure',
              summary: 'Log hook pattern, format, angle, and landing URL.',
              outputs: ['Pattern map of dominant claims'],
            },
            {
              id: 'spot-gaps',
              title: '3. Spot Blind Spots',
              summary: 'Identify ignored objections and overused clichés.',
              outputs: ['List of differentiated angles'],
            },
            {
              id: 'match',
              title: '4. Lock Message Match',
              summary: 'Pair your ad promise directly with the landing hero.',
              outputs: ['Cohesive ad + page brief'],
            },
          ],
        },
        {
          id: 'vb-ad-2-2-before-after',
          type: 'before-after',
          title: 'Fixing Broken Message Match',
          caption: 'Why continuity between the ad click and landing hero protects conversion rate.',
          textSummary:
            'Replacing a generic homepage destination with a promise-matched landing headline removes buyer doubt immediately after the click.',
          context: 'Cold search ad for an automated podcast-editing tool',
          before: {
            label: 'Broken Match',
            content: 'Ad: "Remove filler words from your podcast in 1 click" -> Page H1: "The All-in-One Creator Studio for Modern Media Teams"',
            notes: ['Shifts from specific task to vague suite', 'Forces visitor to hunt for the promised feature'],
          },
          after: {
            label: 'Locked Match',
            content: 'Ad: "Remove filler words from your podcast in 1 click" -> Page H1: "Cut Every ‘Um’ and Awkward Pause in 1 Click, Upload a Sample Track"',
            notes: ['Echoes exact ad promise', 'Includes immediate, low-friction next step'],
          },
        },
      ],
      assignment: {
        id: 'assign-ad-2-2',
        title: 'Competitor Ad Audit & Message-Matched Concept',
        instructions:
          'Choose any competitive niche (e.g., mattress brands, CRM software, online fitness coaching). Review 3 real active ads in the Meta Ad Library or Google Ads Transparency Center. Document: (1) what angle and hook each competitor uses, (2) 2 objections none of them address clearly, and (3) write 1 differentiated ad plus a matching landing page H1 + subheadline.',
        deliverables: [
          'Summary of 3 real competitor ads (hook, angle, creative format)',
          '2 unanswered buyer objections or category clichés',
          '1 differentiated ad (Hook + Body + CTA) + matching Landing Page H1 & subheadline',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: 'Quality of Competitor Diagnosis',
            weight: 30,
            description: 'Accurately identifies patterns and clichés rather than merely summarizing ads.',
          },
          {
            criterion: 'Differentiation & Objection Handling',
            weight: 30,
            description: 'New ad targets a real gap or unaddressed doubt in the market.',
          },
          {
            criterion: 'Message Match Discipline',
            weight: 25,
            description: 'Landing page hero directly mirrors the ad promise and tone.',
          },
          {
            criterion: 'Copy Clarity',
            weight: 15,
            description: 'Concise, specific, and free of inflated hype.',
          },
        ],
      },
    },
  ],
};
