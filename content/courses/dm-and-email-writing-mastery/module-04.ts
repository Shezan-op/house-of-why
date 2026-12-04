import type { Module } from '../../types.ts';

export const module04: Module = {
  slug: 'persuasive-message-architecture',
  moduleNumber: 4,
  title: 'Persuasive Message Architecture',
  description:
    'Turn dry product features into compelling value propositions, write curiosity-sparking hooks and micro-stories, choose between AIDA, PAS, BAB, 4Ps, and FAB deliberately, and craft ethical urgency with friction-free CTAs.',
  simulation: {
    id: 'sim-dm-m4',
    title: 'Rebuilding a Feature-Heavy Launch Pitch into Ethical Persuasion',
    personaRole: 'Tariq Mansoor ,  Owner of a 3-location physiotherapy & sports recovery clinic',
    scenarioBrief:
      'A B2B software startup sells patient intake & auto-reminder software. Their marketing manager wrote an announcement email stuffed with 9 technical features ("256-bit encryption, drag-and-drop form builder, bidirectional SMS webhooks"), a clickbait subject line, and fake countdown urgency. You must rebuild the persuasive architecture for Tariq across three stages.',
    constraints: [
      'Translate technical features into tangible clinic relief using Feature -> Benefit -> Deeper Outcome.',
      'Choose one clear persuasion framework (PAS or BAB) and stick to its flow cleanly.',
      'Use only honest, natural urgency and a friction-free CTA, never desperation or fake scarcity.',
    ],
    stages: [
      {
        id: 'sim-dm-m4-s1',
        stageTitle: 'Stage 1: Translate Features into a Crisp Value Proposition',
        situation:
          'You are given three raw specs: (1) Automated 24-hour SMS appointment reminders, (2) Digital intake forms signed on mobile before arrival, (3) Auto-rebook link when a patient cancels. Tariq hates administrative chaos at the front desk.',
        prompt:
          'Write a 2-sentence value proposition + one-line subject line for Tariq that turns those three specs into real clinic outcomes without listing software jargon.',
        selfCheckPoints: [
          'Did you drop jargon like "bidirectional webhooks" and focus on empty therapy slots or front-desk chaos?',
          'Can Tariq picture the benefit on a busy Monday morning?',
          'Is the subject line honest, specific, and curiosity-earning without clickbait?',
        ],
        debriefNote:
          'Clinic owners do not buy "digital forms"; they buy 15 extra minutes of treatment time instead of clipboards in the lobby, and fewer empty chairs from forgotten appointments. Features explain how it works; benefits explain why life gets easier.',
      },
      {
        id: 'sim-dm-m4-s2',
        stageTitle: 'Stage 2: Structure the Body Using PAS or BAB',
        situation:
          'Tariq opens the email because the subject hit home. Now the body must carry him smoothly from recognition to interest in under 85 words.',
        prompt:
          'Write the full short email body using either PAS (Problem-Agitation-Solution) or BAB (Before-After-Bridge). Keep agitation calm and real, never theatrical.',
        selfCheckPoints: [
          'Are all three beats of your chosen framework (PAS or BAB) easy to spot in sequence?',
          'Did you avoid dramatic doom ("losing thousands daily!") while still making the status quo feel worth fixing?',
          'Does the bridge/solution stay concrete and believable?',
        ],
        debriefNote:
          'In short B2B messages, BAB feels lighter and more aspirational, while PAS works well when a hidden daily annoyance (like two empty afternoon slots from no-shows) needs crisp spotlighting before presenting the fix.',
      },
      {
        id: 'sim-dm-m4-s3',
        stageTitle: 'Stage 3: Close with Ethical Urgency & Low-Friction CTA',
        situation:
          'Your software team genuinely only onboards 5 clinics per month because a live specialist migrates their existing patient templates for free. You want to close the email with a strong CTA without sounding pushy.',
        prompt:
          'Write the closing 2 sentences of the email, stating the honest onboarding capacity without hype, and ending with a clear, confident, low-pressure CTA.',
        selfCheckPoints: [
          'Is the reason for the limit ("live specialist migrates your forms") stated clearly so it feels real, not invented?',
          'Did you avoid desperate phrases ("Please reply ASAP", "Spots disappearing fast!")?',
          'Is the requested next step tiny and concrete?',
        ],
        debriefNote:
          'Ethical urgency always explains the real operational reason behind a deadline or cap. Pairing a real reason ("live form migration") with a calm exit ("Happy to send a 2-minute walkthrough if helpful for next month") builds trust instead of sales pressure.',
      },
    ],
  },
  lessons: [
    {
      slug: 'features-vs-benefits-value-props-and-offer-positioning',
      lessonNumber: '4.1',
      title: 'Features vs Benefits, Value Propositions & Offer Positioning',
      estimatedMinutes: 35,
      objectives: [
        'Convert any technical feature into a functional benefit and deeper emotional/financial outcome.',
        'Write clear, specific value propositions without generic slogans.',
        'Position an offer by clarifying who it is for, what changes, and why it beats doing nothing.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Creators and business owners fall in love with what they built ("20 modules, 4K video, automated sync"). Buyers, however, only care about what changes in their own day after they say yes.',
            'In this lesson, you will learn how to bridge Features to Benefits, craft crystal-clear Value Propositions, and position an offer so its value feels obvious without hype.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If you list features in a DM or email, you force the busy reader to do mental math: "Okay, you have automated syncing, so why should I care right now?" Most readers simply will not finish that calculation.',
            'Strong value propositions and clear offer positioning do that work for the reader in one clean sentence, making your message feel immediately worth their attention.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'People evaluate offers using **means-end reasoning**: a product attribute (the feature) is only a "means"; the personal or business result (the benefit) is the "end" they actually buy. Meanwhile, **mental simulation** plays a huge role, vividly concrete outcomes ("stop spending Friday afternoon chasing late invoices") help the buyer picture relief immediately, whereas abstract labels ("financial automation") create zero mental picture.',
            'Positioning works by contrast: the brain judges value relative to existing alternatives, including the most common competitor of all, "doing nothing and staying as we are."',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Use the **So-That Chain** to turn any boring feature into persuasive value:',
          ],
          bullets: [
            '1. Feature (What it is): "One-click calendar rescheduling inside reminder texts."',
            '2. Functional Benefit (What it lets them do): "Patients move appointments themselves in 10 seconds without calling reception."',
            '3. Deeper Outcome / Value Prop (Why life gets better): "Your front desk stops playing phone tag and empty same-day slots get filled before lunch."',
            '4. Offer Positioning Formula: "For [specific audience] dealing with [specific bottleneck], [offer] delivers [tangible outcome] without [the usual hated trade-off or hassle]."',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare four ways a freelance email strategist positions their service to an online course creator:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Pure feature list and empty slogan',
              context: 'Cold email value proposition to a course creator',
              copy: 'We provide end-to-end email marketing management, weekly newsletter copywriting, Klaviyo flow architecture, and A/B testing dashboards to unlock your brand’s full potential.',
              analysis:
                'Lists four technical tasks and finishes with a meaningless slogan ("unlock your brand’s full potential"). Zero clarity on what changes for the creator.',
            },
            {
              tier: 'average',
              label: 'Average ,  Mentions a broad benefit, lacks positioning contrast',
              context: 'Cold email value proposition to a course creator',
              copy: 'We write welcome sequences and weekly newsletters for online educators so you can build stronger relationships with subscribers and sell more courses.',
              analysis:
                'Clearer than the bad version, yet interchangeable with 1,000 other agencies. Does not specify what pain it removes or how it avoids usual frustrations.',
            },
            {
              tier: 'good',
              label: 'Good ,  Connects concrete deliverable to tangible relief',
              context: 'Cold email value proposition to a course creator',
              copy: 'We turn your existing YouTube tutorials into weekly educational emails and a 5-part welcome flow, so new subscribers actually buy your flagship course without you staring at a blank Google Doc every Sunday.',
              analysis:
                'Uses the "without [hated hassle]" contrast cleanly ("without staring at a blank Google Doc every Sunday") and anchors the deliverable in assets they already own.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Sharp positioning, vivid outcome, zero effort fear',
              context: 'Cold email value proposition to a course creator',
              copy: 'Most educators spend 20 hours filming a great course, then let new email subscribers go cold after a single generic welcome receipt.\n\nWe build a story-driven 7-day welcome flow using clips and notes you already recorded, turning fresh subscribers into steady course buyers while you stay focused on teaching, not writing copy every week.',
              analysis:
                'Positions cleanly against the status quo ("single generic welcome receipt"), eliminates effort fear ("using clips you already recorded"), and speaks directly to the creator’s identity ("focused on teaching").',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Value propositions and positioning across formats:'],
          scenarios: [
            {
              context: 'Marketing emails',
              situation: 'Promoting a modular desk organiser to remote engineers.',
              application:
                'Do not lead with "anodised aluminium tray". Lead with: "Keep your charger, notebook, and earbuds in one clean zone so your desk resets in 10 seconds before Monday morning standup."',
            },
            {
              context: 'Cold outreach',
              situation: 'Pitching a B2B accounting firm.',
              application:
                'Position against the hated alternative: "Monthly close delivered by the 5th business day with plain-English cash notes, without chasing your team for missing receipts five times a week."',
            },
            {
              context: 'Sales situations',
              situation: 'Explaining why a higher-priced consulting sprint beats a cheaper template pack.',
              application:
                'Position around risk removal: "Templates give you homework; our 10-day sprint leaves you with tested emails already live in your account."',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Avoid these value-proposition traps:'],
          bullets: [
            'Writing clever taglines ("Think Smarter. Grow Faster.") instead of clear value propositions.',
            'Promising vague money multipliers ("10x your sales") instead of believable operational outcomes.',
            'Forgetting the "without X" clause, leaving buyers assuming they will have to spend 20 hours onboarding you.',
            'Hiding all features completely in B2B/technical sales: explain the benefit FIRST, then give the concrete mechanism/feature that proves it is real.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Run every offer statement through the **FAB-to-Positioning Check**:'],
          checklist: [
            'List the concrete Feature (what you actually deliver or build).',
            'Ask "So that..." twice until you land on a real Tuesday-morning benefit.',
            'Add the "Without [hated hassle]" contrast (no extra meetings, no engineering work, no steep discounts).',
            'Test clarity: Could a smart friend outside your industry repeat your offer back in one sentence?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Verify that you can convert dry features into crisp positioning.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'People do not buy ingredients; they buy what those ingredients change in their day. Lead with the human benefit, prove it with the concrete mechanism, and position your offer against the exact hassle your buyer wants to avoid.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-1-step',
          type: 'step-sequence',
          title: 'The "So That" Feature-to-Outcome Ladder',
          caption: 'Never stop at step 1 when writing outreach or marketing emails.',
          textSummary:
            'Three-step ladder converting Feature ("Automated weekly digest email") into Functional Benefit ("Team sees overdue tasks in one place") and Positioned Outcome ("Founders stop chasing updates in Slack every Friday").',
          steps: [
            {
              stepNumber: 1,
              title: 'Feature (The What)',
              action: 'State the literal capability or deliverable.',
              why: 'Proves the mechanism is real and concrete.',
              example: '"24-hour SMS appointment reminder with 1-tap reschedule."',
            },
            {
              stepNumber: 2,
              title: 'Functional Benefit (The So-That)',
              action: 'Explain what the buyer or user can now do.',
              why: 'Connects the capability to daily workflow.',
              example: '"Patients confirm or move slots in 10 seconds without calling."',
            },
            {
              stepNumber: 3,
              title: 'Positioned Outcome (Why They Buy)',
              action: 'Name the financial, emotional, or time relief, plus what hassle disappears.',
              why: 'Creates motivation to act.',
              example: '"Cuts empty afternoon slots and stops front-desk phone tag."',
            },
          ],
        },
        {
          id: 'vb-4-1-formula',
          type: 'formula',
          title: 'The Plain-English Offer Positioning Template',
          caption: 'A practical structure for stating value clearly in 1–2 sentences without buzzwords.',
          textSummary:
            'Positioning formula combining Target Audience, Acute Bottleneck, Tangible Outcome, Mechanism, and Avoided Hassle.',
          expression: 'We help [Specific Audience] fix [Costly Bottleneck] via [Concrete Mechanism] ,  without [Hated Trade-Off]',
          attribution: 'Practitioner positioning heuristic',
          variables: [
            { symbol: 'Specific Audience', name: 'Who It Fits', role: 'term', meaning: 'Exact role or business type.', leverHint: 'Narrow enough that the reader thinks "that is me".' },
            { symbol: 'Costly Bottleneck', name: 'Visible Friction', role: 'term', meaning: 'Daily waste or frustration.', leverHint: 'Use VoC language instead of abstract goals.' },
            { symbol: 'Concrete Mechanism', name: 'How It Works', role: 'term', meaning: 'Believable deliverable.', leverHint: 'Avoid magic claims; state what actually happens.' },
            { symbol: 'Hated Trade-Off', name: 'Objection Pre-emption', role: 'term', meaning: 'Effort, cost, or risk they fear.', leverHint: 'Name the #1 reason people normally hesitate.' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-1-1',
          question: 'Why does "automated CRM syncing" fail as an email hook while "never re-typing call notes at 6 PM" works?',
          selfCheckHint: 'Compare abstract technical features versus concrete mental simulation of daily relief.',
        },
        {
          id: 'kc-4-1-2',
          question: 'Why does adding "without [hated trade-off]" strengthen a value proposition?',
          selfCheckHint: 'Think about what hidden hesitation pops into a reader’s head the moment they hear a promising claim.',
        },
        {
          id: 'kc-4-1-3',
          question: 'Should features ever appear in persuasive B2B emails, or only emotional benefits?',
          selfCheckHint: 'Remember Module 2: benefits create desire, while concrete features/mechanisms provide rational proof that the promise is real.',
        },
      ],
      assignment: {
        id: 'assign-dm-4-1',
        title: 'Translate 3 Features into Benefits & Build a Positioned Offer Paragraph',
        instructions:
          'Take a fictional project-management tool built for small 5–15 person video editing agencies. Features: (1) Frame-accurate timestamp comments on video drafts, (2) Automatic invoice unlock upon final client approval, (3) Shared client portal requiring no client password. Run all 3 features through the "So That" ladder, then combine them into one crisp 60–80 word offer-positioning email paragraph using the "without [hated trade-off]" contrast.',
        deliverables: [
          'Three Feature -> Functional Benefit -> Deeper Outcome chains.',
          'One 60–80 word offer-positioning paragraph for an agency founder.',
        ],
        minWords: 140,
        rubric: [
          { criterion: 'Persuasiveness', weight: 30, description: 'Clear transition from dry specs to tangible agency relief.' },
          { criterion: 'Clarity', weight: 25, description: 'Plain language with zero software buzzwords.' },
          { criterion: 'Relevance', weight: 20, description: 'Speaks directly to real video agency bottlenecks.' },
          { criterion: 'Structure', weight: 15, description: 'Includes all 3 ladders plus the positioned paragraph.' },
          { criterion: 'Naturalness', weight: 10, description: 'Sounds like a sharp peer, not a brochure.' },
        ],
      },
    },
    {
      slug: 'subject-lines-opening-hooks-curiosity-and-micro-storytelling',
      lessonNumber: '4.2',
      title: 'Subject Lines, Opening Hooks, Curiosity & Storytelling in Short Messages',
      estimatedMinutes: 40,
      objectives: [
        'Write high-open, high-trust subject lines tailored separately to cold email vs marketing newsletters.',
        'Craft opening hooks that spark genuine curiosity without misleading clickbait.',
        'Tell tight 3–5 sentence micro-stories inside DMs and emails that illustrate value vividly.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'The best body copy in the world is useless if nobody opens the email, or if they quit reading after sentence one. Your subject line buys the open; your opening hook buys the next three lines; and a crisp micro-story makes your point unforgettable.',
            'In this lesson, you will learn how to write honest subject lines, open messages with immediate pull, trigger curiosity cleanly, and weave tiny stories into everyday outreach and marketing emails.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most writers reuse tired formulas ("Quick question", "Following up", "Big news inside!"). Inboxes are immune to them, or worse, mark them mentally as bulk marketing before opening.',
            'Knowing how to create an honest **information gap** and ground abstract ideas inside a tiny concrete moment keeps readers gliding down the page effortlessly.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Curiosity operates through what psychologist George Loewenstein described as the **Information-Gap Theory**: people feel a mild itch when they notice a gap between what they currently know and what they want to know, provided the gap feels relevant and small enough to close quickly.',
            'Meanwhile, stories bypass analytical skepticism temporarily because concrete characters, moments, and tension engage mental imagery. Even a 40-word micro-story ("Last Tuesday a client asked me...") feels warmer and more memorable than a 40-word lecture.',
          ],
          callout: {
            label: 'Clickbait vs. Earned Curiosity',
            body: 'Clickbait tricks the reader by hiding the topic ("You won’t believe what happened..."). Earned curiosity names the relevant topic clearly while leaving an intriguing specific detail to uncover ("Why our highest-rated blog post brought zero signups").',
            tone: 'warning',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Keep cold email subject lines different from marketing newsletter subject lines:',
          ],
          bullets: [
            'Cold Email Subject Lines (2–5 words, lowercase/sentence case, literal): Sound like a colleague or client note ("checkout mobile bug", "your Austin SDR role", "q3 welcome sequence"). Zero hype punctuation.',
            'Marketing Email Subject Lines (curiosity + relevance): Pair a familiar topic with an unexpected angle ("The 4-word line that cut refunds", "Why I paused our best ad").',
            'Four Reliable Opening Hooks: (1) Specific Observation Hook, (2) Counter-Intuitive Truth Hook, (3) Tiny Scene / Micro-Story Hook, (4) Direct Question Hook.',
            'The 3-Beat Micro-Story: Beat 1 ,  Specific moment ("Last month a Shopify founder sent me..."); Beat 2 ,  Surprising friction or mistake; Beat 3 ,  One clean insight that bridges to the reader.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare four subject + opening combinations for a newsletter email teaching customer retention:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Clickbait subject + generic throat-clearing hook',
              context: 'Educational marketing email to SaaS subscribers',
              copy: 'Subject: URGENT!! You are losing customers RIGHT NOW!!\nHappy Thursday! Today I want to talk to you about the importance of customer retention in today’s fast-paced digital landscape. Retention is super important because keeping customers is cheaper than acquiring new ones.',
              analysis:
                'All-caps panic subject feels like spam. Then the opening states an obvious cliché ("keeping customers is cheaper than acquiring new ones") everyone has heard 50 times.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clear topic, dull textbook opener',
              context: 'Educational marketing email to SaaS subscribers',
              copy: 'Subject: 3 ways to improve customer retention\nHi Maya, In this week’s newsletter, we are going to look at three strategies that can help your SaaS business reduce churn during the first 30 days of onboarding.',
              analysis:
                'Honest and organised, yet completely flat. Sounds like a college syllabus rather than an email you cannot wait to read.',
            },
            {
              tier: 'good',
              label: 'Good ,  Curiosity angle + specific scene opener',
              context: 'Educational marketing email to SaaS subscribers',
              copy: 'Subject: The Day-4 silence problem\nHi Maya ,  Last week I reviewed onboarding emails for a 30-person SaaS team. Their Day 1 welcome email had a 62% open rate, yet almost nobody finished setting up their first project.\n\nThe culprit wasn’t their product. It was what happened on Day 4.',
              analysis:
                'Specific curiosity subject ("The Day-4 silence problem"), opens right inside a concrete scene, and uses a tiny gap ("what happened on Day 4") to pull the reader smoothly into the lesson.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Irresistible specific curiosity + tight 45-word micro-story',
              context: 'Educational marketing email to SaaS subscribers',
              copy: 'Subject: Why their best welcome email stalled signups\nHi Maya ,  Two weeks ago a founder showed me his proudest email: a gorgeous 600-word Day-1 welcome guide listing every feature in his app.\n\nUsers loved opening it. Almost none of them logged back in.\n\nHere’s why too much helpfulness on Day 1 quietly kills activation, and the 4-line email we replaced it with.',
              analysis:
                'Pairs a counter-intuitive curiosity subject ("best welcome email stalled signups") with a vivid mini-story that reverses expectations in 45 words. No hype, no exclamation marks, massive forward pull.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Applying hooks and micro-stories in everyday channels:'],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Reaching out to a podcast host or agency partner.',
              application:
                'Subject: "episode 142 pricing note". Hook: "Listened to your chat with Sam while driving yesterday, your point about retainers vs sprints matched a pattern we just saw across three studios."',
            },
            {
              context: 'Marketing emails',
              situation: 'Selling a comfort-focused travel backpack.',
              application:
                'Open with a 3-sentence airport gate micro-story (digging for a laptop at security) instead of listing litre capacity and zipper specs.',
            },
            {
              context: 'Client conversations',
              situation: 'Explaining why a client’s previous campaign underperformed without blaming them.',
              application:
                'Share a quick neutral story ("Last year we tested a similar bright banner for another store...") so the lesson lands gently without ego threat.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Hooks and stories lose power when writers do these things:'],
          bullets: [
            'Deceptive "Re:" or "Fwd:" subject lines on cold first touches, destroys trust on arrival.',
            'Writing a 250-word warm-up story before connecting it to the reader’s problem. In emails, keep micro-stories to 3–6 crisp sentences.',
            'Inventing fake "a friend just texted me" stories, always ground stories in real, honest observations or hypothetical scenarios clearly framed as examples.',
            'Using curiosity subjects with zero payoff inside the email (leaving the reader annoyed).',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use the **Gap + Anchor Checklist** for every subject line and opener:'],
          checklist: [
            'Channel Check: Is this a cold email (literal, lowercase, 2–5 words) or a marketing email (curiosity + clear topic)?',
            'Payoff Check: Does the email actually answer the curiosity raised by the subject line?',
            'First-Line Drop: Read your first sentence alone, does it pull the reader into line two immediately?',
            'Micro-Story Trim: If telling a story, state only Scene -> Tension -> Insight in under 60 words.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Test your ability to distinguish earned curiosity from cheap clickbait.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'A great subject line earns the click through honest relevance, and a strong hook earns the scroll by opening a small, compelling gap. Ground your points inside crisp micro-stories so readers feel the insight instead of just skimming facts.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-2-matrix',
          type: 'matrix-grid',
          title: 'Subject Line Calibration: Cold Email vs. Marketing Email',
          caption: 'A subject line that wins opens on a newsletter often triggers spam suspicion in cold outreach.',
          textSummary:
            '2x3 matrix contrasting Cold Email vs Marketing Email across Tone/Casing, Curiosity Level, and Ideal Examples.',
          xAxisLabel: 'Email Type',
          yAxisLabel: 'Design Dimension',
          columns: ['Cold 1-to-1 Email', 'Marketing / Newsletter Email'],
          rows: ['Tone & Casing', 'Curiosity Strategy', 'Strong Example'],
          cells: [
            { rowIndex: 0, colIndex: 0, title: 'Colleague Register', summary: 'Sentence case or lowercase; looks like an internal note.', highlight: true },
            { rowIndex: 0, colIndex: 1, title: 'Editorial Register', summary: 'Crisp headline rhythm; matches brand voice.' },
            { rowIndex: 1, colIndex: 0, title: 'Literal Topic', summary: 'Names exact shared context ("your checkout step 2").' },
            { rowIndex: 1, colIndex: 1, title: 'Earned Information Gap', summary: 'Pairs familiar topic with surprising contrast.', highlight: true },
            { rowIndex: 2, colIndex: 0, title: '"austin sdr onboarding"', summary: '2–5 words, zero punctuation tricks.' },
            { rowIndex: 2, colIndex: 1, title: '"Why our clearest CTA got fewer clicks"', summary: 'Invites curiosity with guaranteed payoff.' },
          ],
        },
        {
          id: 'vb-4-2-annotated',
          type: 'annotated-example',
          title: 'The 3-Beat Micro-Story Hook',
          caption: 'How 45 words of concrete narrative replace 150 words of dry explanation.',
          textSummary:
            'Annotated email snippet showing Scene, Surprising Friction, and Bridge to Reader in 3 short paragraphs.',
          formatLabel: 'Newsletter Opening',
          subjectOrHeader: 'Subject: The 1-line fix on our pricing FAQ',
          segments: [
            { id: 's1', text: 'Last month I watched a prospect hover over our checkout button for four minutes without clicking.', annotationLabel: 'Beat 1: Concrete Scene', explanation: 'Drops the reader straight into an observable human moment, zero throat-clearing.' },
            { id: 's2', text: 'They didn’t hate the price. They simply didn’t know if they could pause during a quiet summer.', annotationLabel: 'Beat 2: Surprising Friction', explanation: 'Reframes the obvious guess ("price") into a subtle real objection.', highlight: true },
            { id: 's3', text: 'Adding one plain sentence under the button solved it. Here’s how to check your own page for silent doubts:', annotationLabel: 'Beat 3: Bridge to Value', explanation: 'Delivers the insight fast and turns attention straight to the reader’s work.' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-2-1',
          question: 'Why should a cold email subject line avoid clever marketing hooks like "The secret to 2x retention"?',
          selfCheckHint: 'What mental category does a polished headline trigger in a cold inbox?',
        },
        {
          id: 'kc-4-2-2',
          question: 'What makes an information gap effective rather than annoying clickbait?',
          selfCheckHint: 'Look at topic clarity upfront and whether the body delivers an honest, useful payoff.',
        },
        {
          id: 'kc-4-2-3',
          question: 'What are the three essential beats of an email micro-story?',
          selfCheckHint: 'Think: concrete moment -> unexpected friction/contrast -> bridge to the reader.',
        },
      ],
      assignment: {
        id: 'assign-dm-4-2',
        title: 'Write 6 Calibrated Subject Lines & 2 Micro-Story Openings',
        instructions:
          'Imagine you run an email newsletter and a consulting service helping independent Shopify stores improve post-purchase repeat orders. Create: (1) 3 cold email subject lines (literal, 2–5 words each), (2) 3 marketing newsletter subject lines (earned curiosity, zero clickbait), and (3) two different 45–65 word micro-story opening hooks for an educational newsletter, one grounded in a founder observation, one in a customer checkout moment.',
        deliverables: [
          '3 literal cold email subject lines + 3 curiosity-driven newsletter subject lines.',
          '2 distinct 45–65 word micro-story opening hooks.',
          'A 2-sentence note explaining why your cold subjects differ from your newsletter subjects.',
        ],
        minWords: 150,
        rubric: [
          { criterion: 'Clarity', weight: 25, description: 'Sharp contrast between literal cold subjects and curiosity marketing subjects.' },
          { criterion: 'Psychology', weight: 25, description: 'Uses genuine information gaps without misleading clickbait.' },
          { criterion: 'Naturalness', weight: 20, description: 'Micro-stories read effortlessly in plain English.' },
          { criterion: 'Persuasiveness', weight: 20, description: 'Strong forward pull from subject to line one to line two.' },
          { criterion: 'Structure', weight: 10, description: 'Follows Scene -> Friction -> Bridge cleanly within word range.' },
        ],
      },
    },
    {
      slug: 'copywriting-frameworks-ethical-urgency-and-ctas',
      lessonNumber: '4.3',
      title: 'AIDA, PAS, BAB, 4Ps & FAB in Messages ,  Ethical Urgency & CTAs',
      estimatedMinutes: 45,
      objectives: [
        'Apply AIDA, PAS, BAB, 4Ps, and FAB cleanly inside compact DMs and emails, and know when NOT to use each.',
        'Create honest urgency and scarcity without desperation, pushiness, or fabricated countdowns.',
        'Write high-response, low-friction Calls to Action (CTAs) matched to the reader’s commitment level.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Copywriting frameworks, like AIDA, PAS, BAB, 4Ps, and FAB, are not magic spells. Think of them as architectural blueprints that organise human attention in a logical emotional order.',
            'In this lesson, you will learn how five classic persuasive frameworks behave inside short messages, exactly when each one shines (and backfires), how to create ethical urgency without sounding pushy, and how to write CTAs people actually click or answer.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Beginners either ignore structure completely, rambling from point to point, or force every email into the exact same formula (usually over-dramatic PAS agitation on a cold stranger who gets annoyed).',
            'When you know which framework fits which situation, and pair it with a respectful, low-friction CTA, your messages persuade smoothly without ever sounding desperate.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Why do structured sequences work better than jumbled facts? Because persuasion follows an emotional sequence: **Notice -> Care -> Picture Change -> Trust -> Act**. Skipping straight to "Act" before someone cares triggers resistance; creating desire without giving a tiny concrete next step wastes the momentum.',
            'Note on evidence: Frameworks like AIDA, PAS, BAB, 4Ps, and FAB are established commercial copywriting heuristics developed by advertising practitioners, not rigid laws of brain science. They work because they pace attention and emotion cleanly.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Here are the five frameworks in compact message form, plus when to use, and avoid, each:',
          ],
          bullets: [
            'PAS (Problem -> Agitation -> Solution): Spotlight an active headache, show its quiet daily cost, present your fix. Best for: Problem-Aware cold emails, cart recovery, B2B pain points. Avoid when: talking to busy executives who hate drama (keep agitation calm and factual) or purely aspirational luxury/lifestyle offers.',
            'BAB (Before -> After -> Bridge): Show current frustration -> paint the calmer future state -> show the simple bridge between them. Best for: transformation emails, onboarding, DMs where harsh pain feels rude. Avoid when: the buyer faces an urgent crisis needing immediate problem diagnosis.',
            'AIDA (Attention -> Interest -> Desire -> Action): Hook -> interesting angle/story -> vivid outcome -> clear CTA. Best for: promotional marketing emails, launches, newsletters. Avoid when: writing 3-sentence cold DMs (too many steps for a tiny chat).',
            'FAB (Feature -> Advantage -> Benefit): What it is -> why that helps -> personal payoff. Best for: product updates, SaaS feature announcements, comparison emails. Avoid when: the prospect does not yet care about the category at all.',
            '4Ps (Promise -> Picture -> Proof -> Push): Bold honest promise -> help them picture it -> grounded proof -> clear CTA. Best for: Product-Aware sales emails and warm pitches. Avoid when: emailing cold strangers without earned trust (the upfront "Promise" feels like hype).',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare four ways to close a persuasive launch/sales email with urgency and a CTA:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Desperate fake urgency + pushy multi-CTA',
              context: 'Closing paragraph of a 5-day workshop email',
              copy: 'ONLY 2 SPOTS LEFT!! If you don’t act before midnight TONIGHT you will miss out forever and stay stuck! Click here to buy now OR reply to book a call OR check our pricing page before it’s too late!!',
              analysis:
                'Manufactured panic ("stay stuck forever!"), all-caps shouting, and three competing CTAs. Screams desperation and triggers immediate skepticism.',
            },
            {
              tier: 'average',
              label: 'Average ,  Polite, weak CTA and zero timing reason',
              context: 'Closing paragraph of a 5-day workshop email',
              copy: 'If this workshop sounds interesting to you, feel free to check out our website whenever you have some free time and let me know if you have any questions. Thanks!',
              analysis:
                'Pleasant, yet gives zero reason to act now rather than "someday" (which becomes never). "Whenever you have free time" creates passive procrastination.',
            },
            {
              tier: 'good',
              label: 'Good ,  Honest deadline + single specific CTA',
              context: 'Closing paragraph of a 5-day workshop email',
              copy: 'We cap each workshop cohort at 15 writers so everyone gets live line-by-line feedback, and registration closes Friday at 5 PM before Monday’s kickoff.\n\nIf you want one of the remaining seats, grab your spot and pre-work checklist here: [Join the May Cohort].',
              analysis:
                'States a believable operational reason for both cap (15 writers for live feedback) and deadline (Monday kickoff). Single clear CTA button/link.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  BAB clarity + honest urgency + zero-pressure confidence',
              context: 'Closing paragraph of a 5-day workshop email',
              copy: 'Right now, blank-page mornings probably eat an hour before you even start writing. Five days from Monday, you’ll have a tested editing checklist and three real outreach templates built in your own voice.\n\nBecause I review every participant’s drafts personally, I keep cohorts to 15 people and close doors Friday at 5 PM so Monday’s group starts together.\n\nReserve your seat here -> [Claim a May Workshop Seat]\n\n(Not the right month? Totally fine, next cohort opens in July.)',
              analysis:
                'Compact BAB contrast in two crisp sentences, authentic capacity reason, specific action-oriented CTA label, and calm confidence ("Not the right month? Totally fine") that eliminates pushiness.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Matching frameworks and CTAs to real communication moments:'],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Sending a 65-word cold email to an operations director.',
              application:
                'Use ultra-light PAS (1 sentence problem + 1 sentence quiet cost + 1 sentence fix) and an Interest-Check CTA ("Worth sending a 2-minute example?") instead of pushing a calendar link.',
            },
            {
              context: 'Marketing emails',
              situation: 'Launching a seasonal bundle in an e-commerce store.',
              application:
                'Use AIDA or 4Ps, paired with real inventory or shipping cutoff urgency ("Order by Thursday 3 PM for guaranteed weekend delivery").',
            },
            {
              context: 'Sales situations',
              situation: 'Following up after sending a custom proposal.',
              application:
                'Use gentle BAB ("Once we clear these two edits, your team goes live by June 1") and a specific low-friction CTA ("Should we lock the June 1 start, or adjust anything in section 2?").',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Framework and CTA mistakes that hurt response rates:'],
          bullets: [
            'Over-agitating in PAS until you sound cruel or melodramatic ("Is your failing business keeping you awake crying at 3 AM?").',
            'Using "Click here" or "Submit" as CTA labels instead of stating what happens next ("See the 3-step checklist", "Pick a Tuesday slot").',
            'Putting two or three different CTAs in one short message (Reply + Book a call + Read our blog), split choices freeze action.',
            'Faking scarcity ("Doors closing forever!") and reopening the exact same offer 48 hours later.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use this **Framework & CTA Selection Check** before every persuasive message:'],
          checklist: [
            'Select 1 blueprint: Cold problem -> light PAS; Warm transformation -> BAB; Newsletter promo -> AIDA; Feature update -> FAB; High-trust pitch -> 4Ps.',
            'Audit urgency: If you mention a deadline or limit, can you state the genuine operational reason behind it?',
            'Audit pushiness: Remove "ASAP", "don’t miss out", and fake flattery; add an easy graceful exit when appropriate.',
            'Audit CTA friction: Does the ask match current trust (e.g., "Worth a look?" for cold; "Book Tuesday" for warm)?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Test your judgment on framework selection, ethical urgency, and CTA design.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Frameworks exist to serve human clarity, never to turn you into a template robot. Pick the single blueprint that fits the reader’s awareness, state honest reasons for timing, and ask for one clear, proportionate next step.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-3-decision-tree',
          type: 'decision-tree',
          title: 'Which Persuasion Framework Fits This Message?',
          caption: 'Pick the right architecture based on audience awareness and message length, never force one formula everywhere.',
          textSummary:
            'Decision tree matching Cold Problem -> Light PAS, Warm Transformation -> BAB, Promotional Newsletter -> AIDA, Product Update -> FAB, and High-Trust Launch -> 4Ps.',
          rootQuestion: 'What is the primary goal and context of your message?',
          branches: [
            {
              id: 'f1',
              condition: 'Cold outreach highlighting a clear daily bottleneck',
              recommendation: 'Use Light PAS (Problem -> Calm Cost -> Fix)',
              outcome: 'Keep agitation factual and short; close with an interest check.',
            },
            {
              id: 'f2',
              condition: 'Warm DM, onboarding, or coaching offer focused on positive shift',
              recommendation: 'Use BAB (Before -> After -> Bridge)',
              outcome: 'Feels encouraging rather than negative; ideal when pointing out pain directly feels blunt.',
            },
            {
              id: 'f3',
              condition: 'Marketing newsletter or product launch email',
              recommendation: 'Use AIDA (Attention -> Interest -> Desire -> Action)',
              outcome: 'Gives space for a hook, story/angle, vivid payoff, and single CTA.',
            },
            {
              id: 'f4',
              condition: 'Feature release or technical product update',
              recommendation: 'Use FAB (Feature -> Advantage -> Benefit)',
              outcome: 'Explains what shipped and immediately translates it into daily user relief.',
            },
            {
              id: 'f5',
              condition: 'Product-Aware buyer weighing proof before buying',
              recommendation: 'Use 4Ps (Promise -> Picture -> Proof -> Push)',
              outcome: 'Pairs clear outcome with grounded evidence and honest deadline.',
            },
          ],
        },
        {
          id: 'vb-4-3-before-after',
          type: 'before-after',
          title: 'Pushy Scarcity vs. Confident Ethical Urgency',
          caption: 'Why explaining a real operational boundary converts better than fake countdown panic.',
          textSummary:
            'Compares a desperate, caps-locked closing CTA against a calm, boundary-based ethical urgency close.',
          context: 'Closing CTA for a consulting audit offer',
          before: {
            label: 'Before (Pushy & Desperate)',
            content:
              'ACT NOW! Only 1 spot left this week! If you wait, your competitors will steal your leads! Click my calendar link ASAP before I close this offer tonight!!',
            notes: [
              'No believable reason why only 1 spot exists.',
              'Threatening tone ("competitors will steal") signals sales desperation.',
              'High-friction calendar demand without warmth.',
            ],
          },
          after: {
            label: 'After (Confident & Honest)',
            content:
              'I only take two teardown sprints a month so I can write every sequence myself, and June has one slot open starting the 10th. Want me to send the 1-page scope? Totally fine if Q3 fits better.',
            notes: [
              'Transparent operational reason for limit ("write every sequence myself").',
              'Calm, low-friction CTA ("send the 1-page scope").',
              'Easy opt-out signals genuine confidence.',
            ],
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-3-1',
          question: 'When does PAS (Problem-Agitation-Solution) backfire in cold outreach or executive emails?',
          selfCheckHint: 'Think about what happens when "Agitation" becomes melodramatic or insults the reader’s current work.',
        },
        {
          id: 'kc-4-3-2',
          question: 'Why is 4Ps (Promise-Picture-Proof-Push) risky on an Unaware cold stranger?',
          selfCheckHint: 'How does an upfront bold "Promise" land when the recipient has zero trust in you yet?',
        },
        {
          id: 'kc-4-3-3',
          question: 'What is the #1 test separating ethical urgency from manipulative scarcity?',
          selfCheckHint: 'Can you state an honest, verifiable operational reason for the deadline or seat cap?',
        },
      ],
      assignment: {
        id: 'assign-dm-4-3',
        title: 'Write Two Contrasting Messages (PAS vs. BAB) with Ethical Urgency & CTAs',
        instructions:
          'Imagine you offer a 7-day "Inbox Detox & Email Template Sprint" for overwhelmed solo consultants who write client proposals from scratch every week. Write TWO short emails (75–100 words each) for this exact offer: (A) using Light PAS for a cold Problem-Aware consultant, and (B) using BAB for a warm newsletter subscriber who downloaded your free proposal checklist last month. End each with a calibrated CTA and honest timing note.',
        deliverables: [
          'Email A (Light PAS, 75–100 words, cold interest-check CTA).',
          'Email B (BAB, 75–100 words, warm cohort/slot CTA with honest operational limit).',
          'A 2-sentence explanation of why you changed the CTA friction between A and B.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'Structure', weight: 25, description: 'Clean execution of PAS in Email A and BAB in Email B.' },
          { criterion: 'Persuasiveness', weight: 25, description: 'Ethical urgency and strong benefit clarity without pushiness.' },
          { criterion: 'CTA effectiveness', weight: 25, description: 'CTAs accurately match Cold vs Warm commitment levels.' },
          { criterion: 'Naturalness', weight: 15, description: 'Conversational, peer-like confidence.' },
          { criterion: 'Clarity', weight: 10, description: 'Tight word count and plain English.' },
        ],
      },
    },
  ],
};
