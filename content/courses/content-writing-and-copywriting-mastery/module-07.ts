import type { Module } from '../../types.ts';

export const module07: Module = {
  slug: 'consumer-psychology-and-human-behaviour',
  moduleNumber: 7,
  title: 'Consumer Psychology & Human Behaviour in Writing',
  description:
    'Understand how human readers notice, remember, feel risk, weigh options, and protect identity, and apply behavioral economics and persuasion psychology ethically rather than manipulatively.',
  simulation: {
    id: 'sim-c2-m7',
    title: 'The Behavioural Copy Auditor: Removing Friction Without Manipulation',
    personaRole: 'Conversion & Behavioural Strategist Reviewing an Annual Plan Page',
    scenarioBrief:
      'A B2B project-tracking SaaS has a technically accurate pricing and onboarding page, yet trial users freeze and abandon. The page stacks 5 equal-looking tiers, uses confusing jargon labels, anchors against nothing, hides what happens after trial day 14, and flashes a fake "Ends in 02:14:00!" red banner. You must audit and rewrite using sound consumer psychology.',
    constraints: [
      'Do not invent psychological studies or fake empirical percentages.',
      'Strip out every manipulative dark pattern (fake countdowns, guilt-tripping opt-outs).',
      'Apply choice architecture, loss/risk reduction, and identity framing cleanly.',
    ],
    stages: [
      {
        id: 'sim-c2-m7-s1',
        stageTitle: 'Stage 1: Diagnose Psychological Friction & Ethical Violations',
        situation:
          'Page snapshot: 5 nearly identical plan columns ("Starter, Plus, Pro, Business, Enterprise"), no default highlight, button copy "Commit Now," fine-print auto-billing notice, and a resetting red countdown banner.',
        prompt:
          'Identify 4 distinct psychological breakdowns on this page (naming the principle behind each: e.g., decision fatigue/choice overload, risk perception, cognitive load, psychological reactance from fake urgency).',
        selfCheckPoints: [
          'Did you diagnose choice overload across 5 indistinguishable columns?',
          'Did you flag how "Commit Now" + hidden auto-billing spikes perceived risk and loss aversion?',
          'Did you call out the fake countdown banner as manipulative and trust-eroding?',
        ],
        debriefNote:
          'When buyers face five near-identical tiers, decision fatigue drives them to postpone choosing altogether ("I’ll look at this next week"). Worse, pairing high-commitment button text ("Commit Now") with fine-print billing triggers defensive risk aversion.',
      },
      {
        id: 'sim-c2-m7-s2',
        stageTitle: 'Stage 2: Redesign the Copy Architecture Ethically',
        situation:
          'You collapse the tiers cleanly to 3 clear roles (Solo, Growing Studio, Organization) and rewrite the primary plan framing and post-trial reassurance.',
        prompt:
          'Write the new 110–150 word Pricing Header, 3-Tier Identity Labels (1–2 lines each), and Ethical Risk-Reversal Note below the CTA.',
        selfCheckPoints: [
          'Does each tier use identity/use-case framing so buyers self-select in 3 seconds?',
          'Does the copy use honest anchoring or contrast without trickery?',
          'Is trial-end billing explained calmly upfront?',
        ],
        debriefNote:
          'Notice how identity-matched labels ("For solo consultants billing 1–5 clients" vs. "For 5–25 person delivery teams") dissolve choice paralysis instantly, while a calm reminder ("We’ll email you 3 days before day 14, no surprise charges") replaces fake urgency with real trust.',
      },
    ],
  },
  lessons: [
    {
      slug: 'attention-perception-memory-emotion-and-cognitive-load',
      lessonNumber: '7.1',
      title: 'Attention, Perception, Memory, Emotion, Curiosity & Cognitive Load in Writing',
      estimatedMinutes: 45,
      objectives: [
        'Design copy that earns selective attention and stays inside working-memory limits.',
        'Use processing fluency, emotional relevance, and information-gap curiosity cleanly.',
        'Explain how perception and memory shape what readers actually recall hours after closing a page.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Readers do not absorb your words like a hard drive copying a file. Human attention is fiercely selective, working memory holds only a handful of fresh ideas at once, and perception filters everything through immediate self-interest.',
            'In this lesson, you will learn how attention, perception, memory, emotion, motivation, desire, curiosity, and cognitive load govern whether someone finishes your sentence, and remembers it tomorrow.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most writing fails silently before persuasion even starts: dense walls of text overload working memory, abstract phrasing blurs perception, and flat openings trigger zero curiosity. Understanding cognitive limits turns your prose into an effortless mental glide.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Track the four early mental gates every piece of writing must pass:',
          ],
          bullets: [
            '1. Selective Attention: The brain ignores predictable sameness and perks up at relevance, contrast, motion, or unfinished questions.',
            '2. Perception & Framing Filter: Readers instantly categorize what kind of thing this is ("ad fluff", "helpful peer advice", "risky pitch") within seconds from tone and layout.',
            '3. Cognitive Load: Every vague pronoun, nested clause, and wall of 8-line paragraphs taxes working memory. Lowering extraneous load frees energy for your actual argument.',
            '4. Memory & Recall: People forget abstract lists fast; they remember vivid images, sharp contrasts, emotional moments, and repeated core phrases (consistency across headline, subhead, and close).',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'George Miller’s classic cognitive psychology work on short-term memory limits (often summarized as chunking related items into a few clear groups) reminds writers why piling nine ungrouped benefits into one paragraph fails: chunking into 3–4 clear groups dramatically improves recall.',
            'Meanwhile, George Loewenstein’s information-gap perspective on curiosity explains why total mystery ("You won’t believe this!") bores smart readers while *partial specific context* ("Why removing one field stopped trial dropouts") pulls them straight into paragraph two.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply these four cognitive writing levers:',
          ],
          bullets: [
            'Chunking & Visual Breathing Room: Group related points into 3–4 clear buckets with descriptive subheads; keep web paragraphs 1–3 sentences.',
            'Concrete Anchor Words: Pair abstract outcomes ("better security") with visual anchors ("lock lost laptops remotely in two clicks").',
            'Information-Gap Lead: Give enough context to establish relevance while opening one sharp unanswered "why" or "how" question.',
            'Single Echo Phrase: Repeat one clean central phrase twice or three times across a longer piece so readers remember what you stood for.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four openings for an article explaining why remote teams burn out on chat apps:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  High Cognitive Load, Zero Curiosity',
              copy: 'Asynchronous communication optimization in modern distributed organizational environments requires leadership alignment around notification governance protocols to mitigate cognitive fragmentation and maximize deep-work throughput.',
              analysis:
                'Every word drains working memory. Zero emotional spark, zero concrete picture, instant fatigue.',
            },
            {
              tier: 'average',
              label: 'Average ,  Readable, Low Memory Hook',
              copy: 'Many remote teams spend too much time on Slack and Teams. Constant messages make it hard to focus on important work. Here are a few ways to improve team communication.',
              analysis:
                'Clear and low load, yet predictable, nothing triggers curiosity or sticks in memory.',
            },
            {
              tier: 'good',
              label: 'Good ,  Felt Emotion + Sharp Curiosity Gap',
              copy: 'Ever notice how a team can answer 90 Slack messages by noon and still feel like nothing real got finished? That exhaustion isn’t caused by working too hard, it comes from mistaking "fast replies" for actual progress.',
              analysis:
                'Immediate shared recognition, sharp contrast ("90 replies vs. nothing finished"), and clear curiosity hook.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Low Load, Sensory Anchor & Unforgettable Contrast',
              copy: 'Every time your laptop chimes with a "quick question," your brain pays a hidden 15-minute reset tax, even if the message takes ten seconds to answer. Most remote teams aren’t overwhelmed by big projects; they’re dying of a thousand polite interruptions. Changing one rule, "urgent goes by call, everything else waits for noon", gives your mornings back.',
              analysis:
                'Sensory anchor ("laptop chimes"), memorable core phrase ("hidden reset tax"), rhythmic contrast, and low-load chunking.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See cognitive ergonomics in daily practice:',
          ],
          scenarios: [
            {
              context: 'Landing Page Hero',
              situation: 'First 5 seconds on mobile.',
              application:
                'Limit hero text to one clear 8–12 word headline, one 15-word subhead, and one CTA, never three badges and two paragraphs above the fold.',
            },
            {
              context: 'Long-Form Blog',
              situation: 'Explaining a 7-step framework.',
              application:
                'Group 7 steps into 2 or 3 natural phases ("Prepare -> Draft -> Polish") so working memory stores the map cleanly.',
            },
            {
              context: 'Newsletter Hook',
              situation: 'Earning the scroll past line one.',
              application:
                'Use specific curiosity + emotional recognition instead of abstract thesis statements.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid overloading reader attention:',
          ],
          bullets: [
            'Starting sentences with long dependent clauses ("Although many companies across various sectors have recently attempted to...").',
            'Trying to pack five unrelated messages into one screen so nothing stands out in memory.',
            'Using clickbait mystery with zero relevant context.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-point Cognitive Load & Memory Check:',
          ],
          checklist: [
            'Check your first 2 lines: do they earn attention via relevance, contrast, or a specific curiosity gap?',
            'Break any block over 4 lines on mobile or desktop into cleaner chunks.',
            'Spot nested clauses, split overly long sentences into two crisp moves.',
            'Verify at least one concrete visual anchor exists in every major section.',
            'Ask: "Twenty-four hours after reading this, what one crisp phrase or image will the reader still recall?"',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review attention, cognitive load, chunking, and curiosity mechanics.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Readers guard their mental energy tightly. Lower cognitive load through chunking and concrete words, open specific curiosity gaps, and anchor core insights in vivid images memory actually keeps.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m7-l1-cause-effect',
          type: 'cause-effect',
          title: 'How Writing Choices Affect Reader Cognitive Load & Memory',
          caption:
            'Tracing the exact mechanism from prose structure to reader drop-off or recall.',
          textSummary:
            'Four cause-effect chains: Nested abstract clauses -> working memory overload -> early bounce; Unchunked 10-item lists -> recall failure; Vague mystery hooks -> clickbait skepticism; Specific curiosity + concrete anchors -> sustained attention and memory.',
          chains: [
            {
              id: 'ce-1',
              cause: 'Dense jargon & nested clauses',
              mechanism: 'Forces working memory to hold multiple unresolved ideas simultaneously',
              effect: 'Mental fatigue and tab-closing within 10 seconds',
              intervention: 'Use SVO order and concrete nouns',
            },
            {
              id: 'ce-2',
              cause: 'Ungrouped 10-bullet feature dumps',
              mechanism: 'Exceeds rapid chunking limits; nothing feels prioritized',
              effect: 'Zero recall of main differentiator',
              intervention: 'Group into 3 clear themes with bold outcomes',
            },
            {
              id: 'ce-3',
              cause: 'Specific curiosity gap + sensory anchor',
              mechanism: 'Activates partial knowledge tension and mental imagery',
              effect: 'Effortless scroll and durable 24-hour memory',
              intervention: 'Pair concrete detail with a crisp unanswered "why"',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m7-l1-1',
          question: 'What is "extraneous cognitive load" in writing, and what sentence habits cause it?',
          selfCheckHint:
            'Unnecessary mental effort forced on the reader by jargon, buried subjects, nested clauses, and wall-of-text formatting.',
        },
        {
          id: 'kc-c2-m7-l1-2',
          question: 'How does chunking improve reader comprehension and memory?',
          selfCheckHint:
            'Grouping scattered points into 3–4 meaningful clusters lets working memory store the big picture cleanly.',
        },
        {
          id: 'kc-c2-m7-l1-3',
          question: 'Why does partial specific context create stronger curiosity than total mystery?',
          selfCheckHint:
            'Curiosity peaks when readers recognize the familiar domain and see a crisp missing puzzle piece, not when everything is vague.',
        },
      ],
      assignment: {
        id: 'assign-c2-m7-l1',
        title: 'Cognitive Load Detox & Memory Anchor Rewrite',
        instructions:
          'Write a deliberately dense, jargon-heavy 100–130 word paragraph explaining a workplace habit or software benefit (high cognitive load, nested clauses, unchunked points). Then rewrite it into a low-load, high-recall version (100–130 words) using chunking (3 crisp groups or beats), concrete visual anchors, and a specific curiosity-gap opener.',
        deliverables: [
          'Version A: Dense high-cognitive-load draft (100–130 words)',
          'Version B: Chunked, concrete, low-load rewrite (100–130 words)',
          '2 sentences identifying the exact memory anchor and curiosity gap used in Version B',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Cognitive Load Reduction',
            weight: 35,
            description: 'Does Version B dramatically lower reading friction through chunking and clean syntax?',
          },
          {
            criterion: 'Curiosity & Attention Hook',
            weight: 25,
            description: 'Does Version B open with specific relevance rather than clickbait or dull abstraction?',
          },
          {
            criterion: 'Concrete Memory Anchor',
            weight: 25,
            description: 'Is there an unforgettable image or phrase readers can recall easily?',
          },
          {
            criterion: 'Clarity & Honesty',
            weight: 15,
            description: 'Meaning preserved faithfully with zero fluff.',
          },
        ],
      },
    },
    {
      slug: 'trust-social-proof-authority-reciprocity-loss-aversion-framing',
      lessonNumber: '7.2',
      title: 'Trust, Social Proof, Authority, Reciprocity, Scarcity, Loss Aversion, Anchoring & Framing',
      estimatedMinutes: 50,
      objectives: [
        'Apply core influence principles (trust, social proof, authority, reciprocity, scarcity) honestly in copy.',
        'Use behavioral economics concepts (loss aversion, anchoring, framing, risk perception) accurately without overclaiming pop-science myths.',
        'Spot how subtle framing shifts buyer evaluation of the exact same offer.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Readers rarely evaluate prices, claims, or risks in an objective vacuum. They compare against reference points (**anchoring**), react differently to gains versus losses (**framing** and **loss aversion**), look at what peers chose (**social proof**), and respond to earned goodwill (**reciprocity**) and verified expertise (**authority**).',
            'Here we examine how these behavioral mechanisms show up in real writing, and how to keep them accurate and honest.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Two descriptions of the exact same $120 consulting audit can leave one prospect thinking "Overpriced!" and another thinking "That’s reasonable protection." The difference isn’t trickery, it is context, framing, reference anchors, and credible proof.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'See how each behavioral driver operates directly inside sentences:',
          ],
          bullets: [
            'Social Proof: Works strongest when the proof resembles the reader ("Written for 5-person design studios, just like Priya’s in Austin"), not vague mass claims ("Loved globally!").',
            'Authority: Earned by demonstrating deep diagnosis, clear qualifications, and transparent caveats, not bragging about self-awarded titles.',
            'Reciprocity: Teaching something genuinely useful *before* asking for an email or sale builds goodwill, provided the free value isn’t a thinly disguised teaser trap.',
            'Scarcity: Real capacity or seasonal limits motivate decisive buyers; artificial scarcity destroys credibility.',
            'Loss Aversion & Risk Perception: Grounded in Kahneman and Tversky’s Prospect Theory research, people frequently feel potential losses more intensely than equivalent gains. Framing what a broken process quietly costs them ("3 hours every Friday chasing missing receipts") often clarifies urgency better than abstract gain promises, as long as the loss is real, never fearmongered.',
            'Anchoring & Framing: Providing a fair comparison anchor ("Compare $49/month against 4 hours of manual billing at your hourly rate") helps buyers evaluate value concretely; framing "97% uptime" vs. "3% downtime" shifts emotional reaction to identical math.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Be careful not to treat behavioral economics as hypnosis. Loss aversion, anchoring, and Cialdini’s influence principles are *general tendencies* observed across psychology and economics, not magic switches that force people to buy bad products. If a reader senses you are weaponizing loss fear or fake scarcity, **psychological reactance** kicks in immediately and kills trust.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **Honest Framing & Proof Matrix**:',
          ],
          bullets: [
            'Peer-Matched Proof: Pair every claim with proof from the reader’s specific role/context.',
            'Grounded Anchor: Anchor prices only against real alternatives (hourly labor saved, replacement cost, agency fee), never inflated fake "original $999 now $19!" strikethroughs.',
            'Balanced Gain/Loss Frame: State both the concrete gain ("finish payroll before lunch") and the real friction avoided ("no Friday afternoon error hunts").',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four ways of framing a $79/month automated invoice-chasing tool for solo tradespeople (plumbers, electricians):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fake Anchoring & Aggressive Fearmongering',
              copy: 'Normally $499/mo, today ONLY $79! Without automated billing your business could go bankrupt and lose clients overnight! 9 out of 10 contractors agree!',
              analysis:
                'Fake $499 anchor, melodramatic bankruptcy fearmongering, and an invented "9 out of 10" stat.',
            },
            {
              tier: 'average',
              label: 'Average ,  Gain-Only Framing, Weak Anchor',
              copy: 'PayFlow is $79 per month and helps tradespeople send invoices faster and look more professional to homeowners.',
              analysis:
                'Honest and clear, yet leaves $79/month floating unanchored, making cost feel heavier than value.',
            },
            {
              tier: 'good',
              label: 'Good ,  Grounded Value Anchor + Honest Friction Frame',
              copy: 'For $79/month, less than half an hour of a standard service call, PayFlow sends polite automatic invoice reminders so one forgotten $400 job doesn’t slip past month-end.',
              analysis:
                'Anchors $79 cleanly against real service-call economics and uses realistic loss framing ("one forgotten invoice").',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Peer Social Proof + Fair Anchor + Reciprocal Value',
              copy: 'Most solo electricians don’t lose money on workmanship, they lose it on Tuesday evenings when tired invoices go out two weeks late. At $79/month (roughly what one late-paid service fee costs in wasted admin), PayFlow texts polite payment links right from your truck before you pull out of the driveway. Built with feedback from solo residential trades, and you can test our free Late-Payment Message Template kit even before starting a trial.',
              analysis:
                'Combines vivid peer identity, grounded anchoring, realistic loss framing, authentic reciprocity (useful free template), and zero invented numbers.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Apply behavioral framing responsibly across assets:',
          ],
          scenarios: [
            {
              context: 'Pricing Page',
              situation: 'Explaining a $199 annual fee.',
              application:
                'Frame alongside true monthly breakdown ($16.58/mo) or honest time/cost alternative without hiding annual billing terms.',
            },
            {
              context: 'Lead Magnet / Content Upgrade',
              situation: 'Earning trust before pitching services.',
              application:
                'Deliver a genuinely complete, immediately usable checklist (Reciprocity) so readers experience your competence firsthand.',
            },
            {
              context: 'Testimonial Placement',
              situation: 'Replacing a generic "Testimonials" footer carousel.',
              application:
                'Place specific peer quotes directly next to the exact objection or claim they reinforce.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid turning behavioral science into cheap tricks:',
          ],
          bullets: [
            'Inflating fake "Was $997 -> Now $47!" strike-through prices nobody ever paid.',
            'Using vague authority boasts ("Featured in top publications!") without specifics.',
            'Scaring readers excessively with worst-case loss framing until they associate your brand with anxiety.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-point Behavioural Ethics & Framing Pass:',
          ],
          checklist: [
            'Verify every price anchor reflects a real, defensible comparison.',
            'Check that social proof highlights peers matching the reader’s actual constraints.',
            'Ensure any loss framing names real everyday friction, never catastrophic exaggeration.',
            'Confirm scarcity/urgency statements are 100% factually true.',
            'Ask: "Does this framing clarify real value, or trick someone into misreading the terms?"',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your command of anchoring, framing, loss aversion, and ethical proof.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Behavioral psychology explains *how* readers weigh risk, cost, and trust. Use fair anchors, relatable peer proof, grounded loss/gain framing, and genuine reciprocity to help buyers see true value clearly.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m7-l2-concept',
          type: 'concept-map',
          title: 'Behavioral Drivers in Persuasive Writing',
          caption:
            'How psychological tendencies connect to concrete, ethical copywriting choices.',
          textSummary:
            'Concept map linking Loss Aversion, Anchoring, Framing, Social Proof, Authority, and Reciprocity to honest copy mechanisms and manipulation warnings.',
          concepts: [
            { id: 'c-loss', label: 'Loss Aversion', category: 'Risk', summary: 'Losses loom larger than gains' },
            { id: 'c-anchor', label: 'Anchoring', category: 'Evaluation', summary: 'First reference sets value scale' },
            { id: 'c-frame', label: 'Framing', category: 'Evaluation', summary: 'Identical facts shift by context' },
            { id: 'c-proof', label: 'Social Proof', category: 'Trust', summary: 'Peers reduce uncertainty' },
            { id: 'c-recip', label: 'Reciprocity', category: 'Trust', summary: 'Real free value earns goodwill' },
            { id: 'c-copy', label: 'Ethical Copy Choice', category: 'Execution', summary: 'Clarifies fit without trickery' },
          ],
          links: [
            { from: 'c-loss', to: 'c-copy', relationship: 'Name real friction + add risk reversal' },
            { from: 'c-anchor', to: 'c-copy', relationship: 'Compare against honest alternatives' },
            { from: 'c-frame', to: 'c-copy', relationship: 'Show practical outcome clearly' },
            { from: 'c-proof', to: 'c-copy', relationship: 'Match peer stories to objections' },
            { from: 'c-recip', to: 'c-copy', relationship: 'Give useful insight before pitching' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m7-l2-1',
          question: 'Why does peer-matched social proof outperform generic bragging like "10,000+ happy users"?',
          selfCheckHint:
            'Readers want evidence that your product worked for someone facing their exact constraints, budget, and role.',
        },
        {
          id: 'kc-c2-m7-l2-2',
          question: 'What is the difference between honest price anchoring and manipulative anchoring?',
          selfCheckHint:
            'Honest anchoring compares against real alternatives (time spent, agency fees); manipulative anchoring invents fake original strikethrough prices.',
        },
        {
          id: 'kc-c2-m7-l2-3',
          question: 'What happens psychologically when readers detect forced scarcity or exaggerated fear framing?',
          selfCheckHint:
            'Psychological reactance triggers skepticism, irritation, and distrust across the rest of the message.',
        },
      ],
      assignment: {
        id: 'assign-c2-m7-l2',
        title: 'Ethical Framing & Anchoring Rewrite',
        instructions:
          'Take a $149/year software or service offer (choose a specific tool such as a tax-receipt tracker for drivers, a meal-prep planner, or a client-proposal tool). Write TWO short 90–120 word value/pricing explanations: 1. Gain-Framed + Honest Anchor version, and 2. Grounded Loss-Framed + Risk-Reversal version. Keep every number, anchor, and claim completely realistic, zero fake discounts or invented stats.',
        deliverables: [
          'Version 1: Gain-framed + honest anchor copy (90–120 words)',
          'Version 2: Grounded loss-framed + risk-reversal copy (90–120 words)',
          '2-sentence reflection on which buyer segment responds more clearly to each frame',
        ],
        minWords: 210,
        rubric: [
          {
            criterion: 'Framing Distinction & Accuracy',
            weight: 35,
            description: 'Do the two versions genuinely demonstrate Gain vs. Loss framing without distorting facts?',
          },
          {
            criterion: 'Ethical Anchoring & Risk Reversal',
            weight: 30,
            description: 'Are price anchors grounded in real everyday trade-offs with zero fake strikethroughs?',
          },
          {
            criterion: 'Persuasive Clarity & Tone',
            weight: 20,
            description: 'Does the copy feel helpful and human rather than pushy?',
          },
          {
            criterion: 'Strategic Reflection',
            weight: 15,
            description: 'Thoughtful evaluation of buyer segment fit.',
          },
        ],
      },
    },
    {
      slug: 'choice-architecture-identity-messaging-and-ethical-persuasion',
      lessonNumber: '7.3',
      title: 'Choice Architecture, Decision Fatigue, Identity Messaging & Psychology vs. Manipulation',
      estimatedMinutes: 45,
      objectives: [
        'Prevent decision fatigue and choice overload using clear choice architecture in copy.',
        'Use identity-based messaging respectfully to create belonging without stereotyping.',
        'Articulate and apply a strict boundary between psychological clarity and manipulation.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Even when a reader trusts you and wants the outcome, **too many options or unclear paths freeze action**. Meanwhile, buyers don’t only ask "What does this do?", they quietly ask "Is this for people like me?"',
            'In this lesson, you will master choice architecture, fighting decision fatigue, identity-based messaging, managing resistance, and drawing the bright moral line between understanding human psychology and manipulating people.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'A confused mind almost always says "not right now." Presenting six pricing tiers, four CTAs, or vague persona messaging makes readers abandon decisions simply because choosing feels exhausting.',
            'And ethically: writers who treat psychology as a dark bag of mind-control tricks destroy brand equity and hurt real customers. Long-term careers are built on helping buyers make decisions they stay glad they made.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Apply three architectural tools directly in copy:',
          ],
          bullets: [
            'Choice Architecture & Reducing Decision Fatigue: Limit primary options to 2–3 clearly differentiated paths, name each option by *who it fits* ("Solo", "Growing Team"), highlight one sensible default ("Most common for 3–10 person teams"), and give a simple tie-breaker rule ("Not sure? Start Monthly, upgrade anytime without losing history").',
            'Identity-Based Messaging: Speak to shared values, craft pride, or role identity ("Written for independent editors who refuse to ship sloppy prose") rather than crude demographic clichés.',
            'Resistance & Objection Management: Acknowledge unspoken hesitation calmly instead of pretending downsides don’t exist ("If you need multi-warehouse ERP automation, we’re probably too simple, here is who thrives with us").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Choice overload (popularized through research on consumer assortment sizes, though context-dependent, complex or poorly differentiated options trigger overload faster than familiar ones) slows commitment because comparing subtle attributes drains executive energy. Clear labels and tie-breakers restore confidence.',
            '**Understanding Psychology vs. Manipulation:** Understanding psychology means removing friction for someone who genuinely benefits, speaking their language, and letting them decide freely with full information. Manipulation exploits cognitive blind spots, sneaking in pre-checked add-ons, hiding cancellation paths, fabricating urgency, or stoking shame, to extract a click the buyer would reject if fully informed.',
          ],
          callout: {
            label: 'The Informed-Regret Test',
            body: 'Ask of any persuasive tactic: "If I explained this exact psychological technique to the customer right after they bought, would they nod and respect the clarity, or feel tricked?" That single question separates ethical craft from manipulation.',
            tone: 'warning',
          },
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Build **Decision-Friendly Pages** with the **3-Rule Choice Filter**:',
          ],
          bullets: [
            'Rule 1 ,  Role-Based Naming: Replace cute tier names ("Bronze/Silver/Gold" or "Starter/Pro/Max") with descriptive situation labels ("Solo Freelancer", "2–10 Person Studio").',
            'Rule 2 ,  Explicit "Who This Is NOT For": Disqualifying bad fits builds enormous trust with the right identity group.',
            'Rule 3 ,  Reversible Next Step: Always state clearly how the user can downgrade, pause, or cancel.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four ways of helping visitors choose a membership tier for a writing community/workspace:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Choice Overload + Dark Patterns',
              copy: 'Choose from 6 plans: Basic, Plus, Pro, Elite, VIP, or Platinum! Annual billing pre-selected! "No thanks, I prefer staying an amateur writer" (dismiss link).',
              analysis:
                'Six blurry tiers trigger decision paralysis, pre-checked annual billing tricks careless clickers, and confirm-shaming ("staying an amateur") is pure manipulation.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clean 3 Tiers, Generic Labels',
              copy: 'Choose Basic ($15), Standard ($29), or Pro ($59). Standard includes extra templates and weekly office hours.',
              analysis:
                'Better number of choices, yet buyers still have to compare tiny bullet lists to figure out which one matches their stage.',
            },
            {
              tier: 'good',
              label: 'Good ,  Role-Based Framing + Tie-Breaker',
              copy: 'Two clear paths: Self-Paced Library ($15/mo ,  for independent writers wanting drills and guides) or Feedback Cohort ($49/mo ,  for writers wanting weekly line edits from peers). Not sure? Start Self-Paced and switch anytime.',
              analysis:
                'Collapses confusion to two vivid identities with an effortless reversible tie-breaker.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Identity Resonance + Honest Disqualification + Zero Pressure',
              copy: 'Built for writers rebuilding independent craft, not agencies hunting automated AI bulk-generators. Pick the rhythm that fits your week: Solo Practice ($15/mo) gives you the full drill archive and teardown library; Studio Cohort ($49/mo) adds weekly human line-edits on your drafts. If you’re on the fence, start Solo, your unused balance rolls smoothly if you upgrade later, and canceling takes two clicks.',
              analysis:
                'Strong identity boundary ("not agencies hunting AI bulk-generators"), crisp 2-choice architecture, transparent flexibility, and zero manipulative guilt.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See choice architecture and ethical persuasion in action:',
          ],
          scenarios: [
            {
              context: 'E-Commerce Product Lines',
              situation: 'Shoppers overwhelmed by 14 skincare serums.',
              application:
                'Group into 3 skin goals with a 1-sentence tie-breaker rule ("Pick B if your skin feels tight after washing") instead of 14 identical chemical titles.',
            },
            {
              context: 'Consulting Service Tiers',
              situation: 'Sending a client proposal.',
              application:
                'Present 2–3 clear scope options (Audit Only vs. Audit + Rewrite) with explicit trade-offs so the client chooses *how* to work with you rather than yes/no in a vacuum.',
            },
            {
              context: 'Opt-Out / Cancellation Flows',
              situation: 'Confirming newsletter or app cancellation.',
              application:
                'Never confirm-shame; use respectful neutral buttons ("Keep Subscription" / "Cancel Plan"), trust leaves the door open for them to return.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these subtle failures:',
          ],
          bullets: [
            'Confirm-shaming ("No, I hate saving money"), it damages brand perception permanently.',
            'Trying to use identity messaging with lazy stereotypes instead of shared craft values or behaviors.',
            'Highlighting a "Recommended" plan without explaining *for whom* it is recommended.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step Choice & Ethics Audit before shipping:',
          ],
          checklist: [
            'Count active decision options on the screen, can you simplify to 2–3 clearly distinct paths?',
            'Give every option a descriptive identity/situation subtitle rather than vague tier names.',
            'Add a 1-line tie-breaker ("If unsure between A and B...") to prevent decision stall.',
            'State clearly who the offer is NOT meant for.',
            'Run the Informed-Regret Test across every button, checkbox, and urgency line.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your grasp of choice architecture, identity framing, and ethical boundaries.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Psychology in writing should illuminate choices, never trap readers. Organize options cleanly around buyer identity, eliminate decision fatigue with clear tie-breakers, and reject every dark pattern that relies on confusion or shame.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m7-l3-decision-model',
          type: 'decision-model',
          title: 'Ethical Persuasion vs. Dark-Pattern Manipulation Filter',
          caption:
            'Evaluate any persuasive choice or UX copy line across four human-respect criteria.',
          textSummary:
            'Decision model asking four questions: Transparency of Terms, Authenticity of Scarcity/Urgency, Clarity of Choice Architecture, and Freedom of Opt-Out, comparing strong ethical signals against manipulative red flags.',
          decisionQuestion: 'Is this copy persuading ethically or manipulating?',
          factors: [
            {
              id: 'df-1',
              name: 'Transparency of Terms',
              weightLabel: 'Critical',
              questionToAsk: 'Are price, billing frequency, and drawbacks stated plainly before the click?',
              strongSignal: 'Clear renewal dates and plain cancellation rules right beside CTA',
              weakSignal: 'Tiny footnotes or pre-checked upsells',
            },
            {
              id: 'df-2',
              name: 'Authenticity of Urgency',
              weightLabel: 'Critical',
              questionToAsk: 'Is any deadline or scarcity tied to a real physical/calendar limit?',
              strongSignal: 'True cohort capacity or shipping cutoff explained with Reason Why',
              weakSignal: 'Evergreen resetting countdown timers',
            },
            {
              id: 'df-3',
              name: 'Choice Clarity',
              weightLabel: 'High',
              questionToAsk: 'Can a tired buyer tell options apart in 5 seconds?',
              strongSignal: '2–3 role-labeled paths plus honest tie-breaker',
              weakSignal: '6 near-identical tiers inducing paralysis',
            },
            {
              id: 'df-4',
              name: 'Respectful Opt-Out',
              weightLabel: 'High',
              questionToAsk: 'Are "No thanks" and cancel paths polite and friction-free?',
              strongSignal: 'Neutral, calm wording that preserves goodwill',
              weakSignal: 'Confirm-shaming ("No, I prefer failing")',
            },
          ],
          decisionRule:
            'If ANY factor triggers a weak signal, rewrite immediately, no conversion lift justifies eroding buyer trust.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m7-l3-1',
          question: 'How do role-based tier labels and a 1-line tie-breaker reduce decision fatigue?',
          selfCheckHint:
            'Buyers recognize their situation instantly instead of decoding subtle feature matrices.',
        },
        {
          id: 'kc-c2-m7-l3-2',
          question: 'Why does saying "Who this is NOT for" strengthen identity-based messaging?',
          selfCheckHint:
            'Clear boundaries prove you are honest and make the right-fit audience feel specifically seen.',
        },
        {
          id: 'kc-c2-m7-l3-3',
          question: 'Apply the Informed-Regret Test: why do dark patterns like confirm-shaming or pre-checked add-ons backfire long term?',
          selfCheckHint:
            'Buyers realize they were nudged against their intent, causing refunds, chargebacks, and negative word-of-mouth.',
        },
      ],
      assignment: {
        id: 'assign-c2-m7-l3',
        title: 'Choice Architecture & Identity-Led Plan Selector',
        instructions:
          'Design the complete copy for a 3-tier service or membership selector (e.g., an independent design studio’s maintenance plans, a local coworking space’s passes, or a newsletter membership). Include: 1. Identity-led intro line naming who this is AND isn’t for, 2. Three cleanly differentiated tier descriptions with situation-based names (no Bronze/Silver/Gold), 3. A 1-line tie-breaker rule, and 4. A polite, dark-pattern-free opt-out/cancellation note.',
        deliverables: [
          'Identity intro + explicit "Not for" boundary',
          '3 role-named tiers with clear differentiation (180–260 words total)',
          '1-line tie-breaker + respectful cancellation/trial policy line',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Choice Architecture Clarity',
            weight: 35,
            description: 'Can a reader pick their tier in under 10 seconds with zero paralysis?',
          },
          {
            criterion: 'Identity Resonance & Boundaries',
            weight: 25,
            description: 'Does the messaging attract ideal-fit buyers cleanly without stereotypes?',
          },
          {
            criterion: 'Ethical Integrity',
            weight: 25,
            description: 'Zero confirm-shaming, hidden fees, or manipulative pressure.',
          },
          {
            criterion: 'Prose Economy & Tone',
            weight: 15,
            description: 'Crisp, scannable, confident writing.',
          },
        ],
      },
    },
  ],
};
