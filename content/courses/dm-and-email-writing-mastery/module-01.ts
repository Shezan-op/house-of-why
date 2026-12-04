import type { Module } from '../../types.ts';

export const module01: Module = {
  slug: 'rebuilding-writing-fundamentals-for-messages',
  moduleNumber: 1,
  title: 'Rebuilding Writing Fundamentals for Messages',
  description:
    'Rebuild core sentence construction, Subject-Verb-Object clarity, concise editing, natural conversational tone, and self-editing habits so your DMs and emails sound unmistakably human and clear.',
  simulation: {
    id: 'sim-dm-m1',
    title: 'Rescuing a Cluttered, Robotic Outreach Draft',
    personaRole: 'Nadia Patel ,  Operations Director at a 45-person logistics software company',
    scenarioBrief:
      'You want to start a conversation with Nadia about a messy spreadsheet handoff problem you noticed in a recent operations job post her team published. Before hitting send, you notice your first draft sounds bloated, passive, and AI-generated. You must rebuild the message cleanly from scratch across three progressive steps.',
    constraints: [
      'Use plain, everyday English ,  zero corporate buzzwords (no "synergy", "leverage", "circle back", or "streamline").',
      'Keep every sentence anchored in clear Subject-Verb-Object order.',
      'Do not pitch a full call in the first line; earn attention through clarity.',
    ],
    stages: [
      {
        id: 'sim-dm-m1-s1',
        stageTitle: 'Stage 1: Strip the Jargon and Passive Voice',
        situation:
          'Here is the bloated draft you inherited: "Hope this finds you well! I wanted to reach out because it was noticed by our team that your organization is currently scaling operations and might benefit from having your manual spreadsheet workflows optimized by our solution. Would love to hop on a quick 15-minute call to explore potential synergies."',
        prompt:
          'Rewrite this opening into 2–3 crisp, active-voice sentences (under 55 words total) addressed to Nadia, without sounding pushy or robotic.',
        selfCheckPoints: [
          'Did you remove empty greetings like "Hope this finds you well"?',
          'Does every sentence start with a clear actor ("I" or "your team") doing a concrete action?',
          'Did you replace vague nouns ("workflows", "synergies") with the specific spreadsheet handoff observation?',
        ],
        debriefNote:
          'When you cut passive constructions ("it was noticed by our team") and buzzwords ("explore potential synergies"), the reader stops decoding your grammar and immediately sees why you wrote. Active Subject-Verb-Object sentences feel direct without feeling rude.',
      },
      {
        id: 'sim-dm-m1-s2',
        stageTitle: 'Stage 2: Match Tone to Channel (Email vs LinkedIn DM)',
        situation:
          'Suppose Nadia did not open the email, and two days later you see she liked a post on LinkedIn about warehouse reporting delays. You decide to send a short LinkedIn DM instead.',
        prompt:
          'Adapt your message for a LinkedIn DM (under 35 words). Keep the same core observation, but adjust punctuation, rhythm, and greeting so it reads like a real person typing on LinkedIn.',
        selfCheckPoints: [
          'Is the DM short enough to read on a phone screen without scrolling?',
          'Does it avoid formal email sign-offs ("Best regards", "Warmly") that feel out of place in chat?',
          'Does it end with one light, easy-to-answer observation or question?',
        ],
        debriefNote:
          'Email tolerates a brief context line plus a clear question; a DM is a chat thread. If a DM looks like a pasted email ,  formal greeting, three paragraphs, signature block ,  the recipient immediately tags it as automated spam.',
      },
      {
        id: 'sim-dm-m1-s3',
        stageTitle: 'Stage 3: Line-by-Line Self-Edit Under Time Pressure',
        situation:
          'Nadia replies on LinkedIn: "Fair point, the weekly warehouse reconciliation still takes our coordinators way too long. Why do you ask?" Now you must explain what you do in plain language without slipping back into stiff sales prose.',
        prompt:
          'Write a 3-sentence reply that explains your role clearly, connects directly to her "weekly warehouse reconciliation" phrase, and suggests one low-pressure next step.',
        selfCheckPoints: [
          'Did you mirror her exact words ("weekly warehouse reconciliation") instead of translating them into jargon?',
          'Can a 12-year-old understand what you actually fix in one reading?',
          'Did you read the reply aloud to catch clunky rhythm or repeated words?',
        ],
        debriefNote:
          'Mirroring the prospect’s exact language proves you are listening, not reciting a script. Reading your draft aloud exposes stiff phrasing that looks fine on screen but sounds unnatural in conversation.',
      },
    ],
  },
  lessons: [
    {
      slug: 'sentence-construction-svo-and-punctuation',
      lessonNumber: '1.1',
      title: 'Sentence Construction, Subject-Verb-Object Clarity & Punctuation',
      estimatedMinutes: 35,
      objectives: [
        'Build crisp Subject-Verb-Object (SVO) sentences that readers understand in a single glance.',
        'Replace passive, buried, and abstract phrasing with concrete actors and verbs.',
        'Use punctuation ,  periods, commas, colons, and em dashes ,  to control reading speed and emphasis.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Every message you send ,  whether a two-line LinkedIn DM or a cold email to a CEO ,  is built out of individual sentences. When a sentence is messy, the reader has to stop, reread, and guess what you mean. Most readers will not do that work; they simply close the message.',
            'In this lesson, we rebuild the single most reliable engine of clear English: Subject-Verb-Object (SVO) sentence construction, paired with purposeful punctuation that guides the reader’s eye smoothly from the first word to the last.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When people rely heavily on AI tools or corporate templates, their sentences quietly drift toward long openings, passive verbs, and stacked clauses. Instead of saying "We fixed your checkout bug," they write "An optimisation of your checkout experience has been identified as an opportunity by our specialists."',
            'In real-world messaging, clarity signals competence. A prospect scanning 40 emails on a train decides in two seconds whether you think clearly. Clean sentences make you look sharp, trustworthy, and respectful of the reader’s time.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Human working memory can only hold a small number of unfinished ideas at once. When you delay the subject or verb ,  for example, starting a sentence with a 15-word qualifying clause ,  the reader has to hold all those words in suspense while waiting to learn who did what.',
            'Research in psycholinguistics on processing fluency shows that sentences with simpler, predictable word order feel more effortless to read, and people routinely mistake ease of reading for truthfulness and credibility. Clear grammar is not about sounding academic; it is about lowering mental friction so your idea lands cleanly.',
          ],
          callout: {
            label: 'Key Principle',
            body: 'Who did what to whom? Put the answer right at the front of the sentence. Never make a busy reader hunt for the verb.',
            tone: 'principle',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Think of a strong sentence like a train track with three clear cars: the Subject (who is acting), the Verb (the physical or concrete action), and the Object (who or what receives the action).',
          ],
          bullets: [
            'Step 1 ,  Name the real actor early: Put "I", "we", "your team", or the customer at the start instead of hiding behind "there is" or "it was".',
            'Step 2 ,  Pick a muscle verb: Replace weak helper combos ("made an improvement to", "conducted an analysis of") with direct verbs ("improved", "analysed").',
            'Step 3 ,  Keep modifiers close to what they describe: Put extra details after the core SVO pair or in a separate short sentence.',
            'Step 4 ,  Use punctuation as breathing marks: Periods create certainty; commas separate a brief lead-in; colons introduce a list or payoff; em dashes spotlight a sharp aside (use sparingly, at most once per short message).',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how the exact same outreach point changes across four levels of sentence craft:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Buried subject, passive voice, run-on clauses',
              context: 'Cold email opening to an e-commerce founder',
              copy: 'In light of the recent growth that has been experienced by your skincare store, it was felt by me that reaching out regarding the optimisation of abandoned cart recovery rates could be beneficial for your revenue.',
              analysis:
                'The reader endures 20 words before finding any personal action ("it was felt by me"). Passive verbs ("has been experienced", "was felt") erase human energy, and nominalisations ("the optimisation of") turn actions into heavy nouns.',
            },
            {
              tier: 'average',
              label: 'Average ,  Grammatical, but wordy and stiff',
              context: 'Cold email opening to an e-commerce founder',
              copy: 'Because your skincare store has been growing quickly recently, I am reaching out to share how we help brands improve their abandoned cart recovery rates and increase revenue.',
              analysis:
                'Grammatically correct and easy enough to follow, yet still padded ("I am reaching out to share how we"). It sounds like a polite template rather than an alert human.',
            },
            {
              tier: 'good',
              label: 'Good ,  Clean SVO structure, active verbs',
              context: 'Cold email opening to an e-commerce founder',
              copy: 'I noticed your skincare store added three new bundles this month. We help growing DTC brands recover more abandoned carts using plain-text follow-up emails.',
              analysis:
                'Clear actors ("I", "We") and concrete verbs ("noticed", "added", "recover") right up front, with zero inflated or invented statistics.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Crisp SVO, rhythmic punctuation, zero filler',
              context: 'Cold email opening to an e-commerce founder',
              copy: 'I tested your checkout flow after seeing your new serum bundle, your cart reminder arrived 14 hours later and landed in Promotions. We rewrite abandoned-cart sequences so they land in Primary and convert silent browsers into repeat buyers.',
              analysis:
                'Every clause follows SVO order ("I tested", "your cart reminder arrived", "We rewrite"). The em dash creates a clean beat before the specific observation, and every verb carries visible meaning.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Here is how SVO clarity transforms everyday business messages:'],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Pitching a B2B SaaS VP of Sales after seeing open SDR job listings.',
              application:
                'Instead of "Given your current hiring expansion...", write: "You are hiring four SDRs in Austin this quarter. New reps usually take weeks to ramp, our onboarding playbook cuts manual call prep so they book meetings sooner."',
            },
            {
              context: 'Business communication',
              situation: 'Updating an internal stakeholder about a delayed deliverable.',
              application:
                'Instead of "There has been a delay in the Q3 deck due to data issues...", write: "Finance sent updated Q3 numbers this morning. I am rebuilding slides 4–7 now and will send the final deck by 3:00 PM."',
            },
            {
              context: 'Client conversations',
              situation: 'Explaining a scope boundary to a demanding retainer client.',
              application:
                'Instead of "Additional revisions are not something that is included in the current agreement...", write: "This retainer covers two revision rounds per campaign. For the third round, I can send a quick add-on quote or roll those edits into next month’s batch."',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Even experienced writers fall into these sentence traps when typing fast or mimicking formal prose:'],
          bullets: [
            'Starting three sentences in a row with "I" or "We" (makes the message feel self-centred).',
            'Turning strong verbs into weak nouns ("make a decision" instead of "decide", "conduct a review" instead of "review").',
            'Comma splices: joining two complete thoughts with only a comma ("I saw your post, we do that too.") instead of a period or dash.',
            'Overusing exclamation marks to fake warmth when the sentence itself is stiff.',
            'Stacking two or three qualifying clauses before the main point ("As someone who... and given that... I wanted to...").',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Run the 4-Step SVO Check before you send any important DM or email:'],
          checklist: [
            'Circle the grammatical subject and main verb of every sentence, are they within the first 6 words?',
            'Convert every passive verb ("was sent", "is handled") into an active verb unless you intentionally want to soften blame.',
            'Replace any "verb + noun" pair ("give assistance", "reach a conclusion") with one crisp verb ("help", "conclude").',
            'Break any sentence longer than 22 words into two sentences, or trim one clause completely.',
            'Check punctuation: one idea per sentence, one em dash max per short message, zero comma splices.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Test your understanding of sentence construction and punctuation before moving to the assignment.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Strong messaging starts at the sentence level. When you put the real actor first, choose a concrete verb, and use punctuation to control rhythm, your reader grasps your point effortlessly, and effortlessly clear writing instantly separates you from automated noise.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-1-before-after',
          type: 'before-after',
          title: 'Active SVO vs. Buried Passive Construction',
          caption: 'Moving the actor and action to the front cuts word count by nearly half while raising clarity.',
          textSummary:
            'Shows how rewriting a 34-word passive sentence into two active Subject-Verb-Object sentences removes ambiguity and makes the sender sound direct.',
          context: 'Cold email opening to a SaaS marketing lead',
          before: {
            label: 'Before (Buried & Passive)',
            content:
              'After reviewing the blog content that has been published by your team over the last quarter, it was noticed that strong organic traffic is being generated without any clear email capture.',
            notes: [
              '14-word delay before the reader learns who noticed anything.',
              'Three passive verb phrases ("has been published", "was noticed", "is being generated").',
              'Heavy rhythm that feels copied from a template.',
            ],
          },
          after: {
            label: 'After (Clean SVO)',
            content:
              'Your team published twelve strong guides last quarter. Right now, those posts attract steady readers, yet none of them invite visitors onto your email list.',
            notes: [
              'Concrete actors ("Your team", "those posts") start every sentence.',
              'Active verbs ("published", "attract", "invite") create momentum.',
              'Punctuation (em dash) highlights the gap cleanly.',
            ],
          },
        },
        {
          id: 'vb-1-1-annotated',
          type: 'annotated-example',
          title: 'Anatomy of a High-Clarity 3-Sentence Message',
          caption: 'Every segment plays one grammatical and conversational role.',
          textSummary:
            'Breaks a three-sentence message into Subject-Verb-Object observation, concise gap statement, and low-friction question.',
          formatLabel: 'Cold DM',
          segments: [
            {
              id: 'seg-1',
              text: 'Your onboarding emails walk new users through setup cleanly.',
              annotationLabel: 'SVO Observation',
              explanation: 'Actor ("Your onboarding emails") + active verb ("walk") + concrete object ("new users"). Proves real attention in 9 words.',
              highlight: true,
            },
            {
              id: 'seg-2',
              text: 'One gap stood out: users who stall on Day 2 never get a nudge back into the dashboard.',
              annotationLabel: 'Colon for Payoff',
              explanation: 'A colon sets up the exact problem cleanly without needing a transition phrase like "Additionally, I noticed that".',
            },
            {
              id: 'seg-3',
              text: 'Are you testing any behaviour-triggered follow-ups there yet?',
              annotationLabel: 'Direct Question',
              explanation: 'Simple 9-word question. Easy to read on mobile and easy to answer in one line.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-1-1',
          question: 'Why does delaying the subject and verb for 12+ words hurt a cold message?',
          selfCheckHint: 'Think about working memory: what does the reader have to hold in mind while waiting for the main verb?',
        },
        {
          id: 'kc-1-1-2',
          question: 'Turn this nominalisation into a direct muscle verb: "We conducted an evaluation of your checkout flow."',
          selfCheckHint: 'What single verb replaces "conducted an evaluation of"?',
        },
        {
          id: 'kc-1-1-3',
          question: 'When might passive voice actually be the right choice in business communication?',
          selfCheckHint: 'Consider sensitive client or internal moments where naming the actor aggressively creates defensiveness.',
        },
      ],
      assignment: {
        id: 'assign-dm-1-1',
        title: 'Rebuild 4 Bloated Sentences into Active SVO Messages',
        instructions:
          'Below are four stiff, passive, or run-on outreach sentences. Rewrite each one into clean, active Subject-Verb-Object English (1–2 short sentences each, no buzzwords). Then write one original 3-sentence cold email opening for a real or realistic business you know, marking the Subject, Verb, and Object of each sentence.',
        scenarioContext:
          'Drafts to rewrite: (1) "It has come to our attention that your agency is currently seeking to expand its client roster." (2) "A reduction in customer churn is something our platform enables SaaS teams to achieve." (3) "Hoping to connect with you regarding the possibility of improving your newsletter open rates, as your content is great." (4) "There are several gaps in your mobile product page that could be fixed by our design sprint."',
        deliverables: [
          'Four active-voice SVO rewrites (1–2 sentences each).',
          'One original 3-sentence outreach opening with SVO labels noted underneath.',
          'A 2-sentence reflection explaining which grammar habit you caught yourself slipping into most.',
        ],
        minWords: 120,
        rubric: [
          { criterion: 'Clarity', weight: 30, description: 'Every sentence has an unmistakable actor and action on first reading.' },
          { criterion: 'Structure', weight: 25, description: 'Consistent Subject-Verb-Object order with disciplined punctuation.' },
          { criterion: 'Naturalness', weight: 20, description: 'Reads like a real person talking, free of stiff nominalisations.' },
          { criterion: 'Relevance', weight: 15, description: 'Rewrites preserve and sharpen the practical point of each prompt.' },
          { criterion: 'Grammar', weight: 10, description: 'Zero comma splices, run-ons, or punctuation errors.' },
        ],
      },
    },
    {
      slug: 'cutting-fluff-conciseness-and-word-economy',
      lessonNumber: '1.2',
      title: 'Cutting Fluff, Writing Concisely & Removing Unnecessary Words',
      estimatedMinutes: 35,
      objectives: [
        'Spot and delete throat-clearing openers, filler adverbs, and redundant word pairs.',
        'Distinguish between being brief and being vague, cutting fat without cutting meaning.',
        'Build a sharper message vocabulary where specific concrete words replace bloated phrases.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Concise writing does not mean writing tiny, robotic fragments. It means making every single word earn its seat in the message. If a word adds no new information, emotion, or clarity, it is clutter, and clutter slows the reader down.',
            'Today you will learn how to strip away "throat-clearing" sentences, bloated filler phrases, and vague adjectives while keeping, and actually sharpening, your message’s personality and warmth.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most professionals do not lose replies because their offer is terrible. They lose replies because the reader opens the message, sees a dense wall of polite warm-up text, and postpones reading it until "later", which means never.',
            'In DMs and cold emails, length is a tax. Every unnecessary line you force a stranger to read makes your message feel heavier and less urgent. When you cut a 180-word email down to 75 sharp words, your main point stands up in the middle of the room with nowhere to hide.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Before anyone reads your message for meaning, their brain performs a fast visual scan: "How much effort will this take me?" Psychologists call this effort-cost evaluation. A dense paragraph triggers an immediate sense of workload, especially on a phone screen.',
            'At the same time, filler words like "just", "actually", "basically", and "wanted to quickly" subconsciously signal low status or hesitation, as if you are apologising for taking up space in their inbox. Clean, confident word economy respects their time and raises your perceived authority.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Editing for conciseness is a subtraction game, not a summarising game. Follow this four-pass trim on every draft:',
          ],
          bullets: [
            'Pass 1 ,  Cut throat-clearing: Delete the first sentence if it only says why you are writing ("I hope this finds you well", "My name is Alex and I work at...", "I am reaching out because"). Start directly with the observation or point.',
            'Pass 2 ,  Collapse bloated phrases into single words: "In order to" -> "to"; "at this point in time" -> "now"; "due to the fact that" -> "because"; "a large number of" -> "many".',
            'Pass 3 ,  Delete weak intensifiers and hedging: Cut "very", "really", "just", "quickly", "honestly", and "actually" unless removing them breaks the tone.',
            'Pass 4 ,  Swap vague nouns for concrete specifics: Replace "help businesses grow" with "help B2B newsletters turn free readers into paid subscribers".',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Watch how a networking/client-acquisition email transforms when fluff is removed without losing warmth:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Throat-clearing, apologetic hedging, padded phrases',
              context: 'Freelance UX writer pitching a SaaS founder',
              copy: 'Hi Sam, I really hope you are having an awesome week so far! My name is Jordan and I am a freelance UX writer. I just wanted to quickly reach out to you in order to say that I was looking at your app onboarding today and basically noticed a few areas where your microcopy could potentially be improved in order to help you get better activation.',
              analysis:
                '67 words and zero concrete value yet. Starts with three empty pleasantries ("hope you are having an awesome week", "My name is Jordan", "just wanted to quickly reach out") and weakens every point with hedges ("just", "basically", "potentially").',
            },
            {
              tier: 'average',
              label: 'Average ,  Shorter, still hides behind generic summary',
              context: 'Freelance UX writer pitching a SaaS founder',
              copy: 'Hi Sam, I noticed a few areas in your app onboarding where clearer microcopy could improve user activation. I help SaaS teams simplify their onboarding flows. Would you be open to chatting about this?',
              analysis:
                'Much cleaner than the bad draft, at 34 words. However, "a few areas" and "simplify their onboarding flows" are still vague, anyone could copy-paste this to 500 apps.',
            },
            {
              tier: 'good',
              label: 'Good ,  Tight word economy with one real detail',
              context: 'Freelance UX writer pitching a SaaS founder',
              copy: 'Hi Sam ,  signed up for FlowDesk today. On step 3, the "Connect Workspace" button stalls because it does not explain what permissions get shared. I rewrite onboarding screens like that for B2B SaaS teams. Worth sharing two quick notes I wrote down?',
              analysis:
                '44 words, zero filler. Names the exact screen ("step 3", "Connect Workspace"), states the user friction, and asks a low-pressure question.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Every word does two jobs (clarity + proof of thought)',
              context: 'Freelance UX writer pitching a SaaS founder',
              copy: 'Sam ,  tested FlowDesk’s signup today. Step 3 asks for Slack permissions without explaining what stays private, which is usually where cautious teams pause. I fix drop-off moments like that in SaaS onboarding copy, happy to send a 60-second Loom showing how I would reword that screen?',
              analysis:
                'Notice the precision: zero wasted words, zero apologies ("just", "quickly"), zero generic adjectives ("awesome", "great"). Even the punctuation earns space, the opening beats get straight to a helpful insight.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['How concise editing improves different communication contexts:'],
          scenarios: [
            {
              context: 'Marketing emails',
              situation: 'Announcing a new feature to busy product subscribers.',
              application:
                'Cut the 3-paragraph backstory about "our engineering journey" and open with what changes for the user today in two sentences, followed by one concrete example.',
            },
            {
              context: 'Business communication',
              situation: 'Asking a busy manager to approve a budget change.',
              application:
                'Lead with the decision needed ("Approve $1,200 for Q4 search testing"), give 3 bullet facts (cost, expected outcome, deadline), and avoid narrative paragraphs.',
            },
            {
              context: 'Sales situations',
              situation: 'Sending a recap email after a 30-minute discovery call.',
              application:
                'Replace a 500-word transcript dump with 4 tight bullets: What you shared, What we agreed to test, Price/Timeline, Next step on Thursday.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Cutting words the wrong way creates a new set of errors:'],
          bullets: [
            'Confusing "short" with "rude": Cutting polite human cues altogether leaves messages sounding cold ("Fix your cart. Call me."). Keep human warmth; cut empty filler.',
            'Cutting specifics instead of fluff: Deleting the real detail ("Step 3 Slack permissions") while keeping the generic claim ("I help SaaS teams scale") makes messages shorter but weaker.',
            'Relying on robotic shorthand ("Pls revert ASAP", "Thoughts?") that signals laziness.',
            'Using two synonyms side-by-side ("fast and quick", "clear and transparent", "each and every"). Pick the stronger single word.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use the **30% Cut Rule** on every message before sending:'],
          checklist: [
            'Write your full natural thought first, do not self-censor while drafting.',
            'Delete the entire first sentence and test if the second sentence makes a stronger opener.',
            'Highlight every "just", "really", "very", "quickly", "in order to", and "that" ,  cut at least 80% of them.',
            'Check every claim: replace one vague adjective ("better", "effective") with one concrete detail.',
            'Aim to trim at least 30% of your original word count while keeping every meaningful fact intact.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Verify that you can spot the difference between true conciseness and empty brevity.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Conciseness is not about shrinking your ideas, it is about removing everything that hides them. Cut throat-clearing, hedging, and padded phrases first, and spend your saved words on concrete, specific details.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-2-comparison',
          type: 'comparison-diagram',
          title: 'Bloat Phrases vs. Direct Single-Word Replacements',
          caption: 'Swap multi-word filler phrases for crisp everyday words to cut message weight immediately.',
          textSummary:
            'Side-by-side table comparing common padded business phrases ("in order to", "at this point in time", "reach out to") with concise single-word alternatives.',
          leftLabel: 'Padded / AI-Sounding Phrase',
          rightLabel: 'Direct Plain English',
          rows: [
            { dimension: 'Purpose', left: 'In order to improve', right: 'To improve', takeaway: 'Saves two dead words every time.' },
            { dimension: 'Time', left: 'At this point in time', right: 'Now / Currently', takeaway: 'Direct and natural in speech.' },
            { dimension: 'Cause', left: 'Due to the fact that', right: 'Because', takeaway: 'Three words cut with zero meaning lost.' },
            { dimension: 'Action', left: 'Wanted to quickly reach out', right: 'Writing because / Noticed', takeaway: 'Drops apologetic hedging.' },
            { dimension: 'Possibility', left: 'Has the potential to increase', right: 'Can increase', takeaway: 'Stronger modal verb.' },
          ],
        },
        {
          id: 'vb-1-2-formula',
          type: 'formula',
          title: 'The Message Signal-to-Noise Ratio',
          caption: 'A practical heuristic for judging whether a draft feels light or heavy to read.',
          textSummary:
            'Practitioner heuristic formula showing Message Impact equals Specific Relevance divided by Word Count plus Mental Effort.',
          expression: 'Message Impact = (Specific Relevance × Clarity) / (Word Count + Decoding Effort)',
          attribution: 'Practitioner editing heuristic (House of Why)',
          variables: [
            {
              symbol: 'Specific Relevance',
              name: 'Reader-Specific Detail',
              role: 'numerator',
              meaning: 'Concrete observations tied directly to the recipient’s situation.',
              leverHint: 'Swap generic compliments for one exact detail you noticed.',
            },
            {
              symbol: 'Clarity',
              name: 'Instant Comprehension',
              role: 'multiplier',
              meaning: 'Plain words and active SVO phrasing that work on one scan.',
              leverHint: 'Replace jargon and abstract nouns with everyday verbs.',
            },
            {
              symbol: 'Word Count',
              name: 'Visual Length',
              role: 'denominator',
              meaning: 'Total words the recipient must scan on desktop or mobile.',
              leverHint: 'Delete throat-clearing openers and redundant word pairs.',
            },
            {
              symbol: 'Decoding Effort',
              name: 'Mental Friction',
              role: 'denominator',
              meaning: 'Confusion caused by buried verbs, hedges, or vague claims.',
              leverHint: 'Cut "just", "basically", and passive constructions.',
            },
          ],
          workedExample: {
            scenario: 'A 140-word cold email gets ignored despite a useful offer.',
            application: 'Cutting 65 filler words while adding one specific observation about the prospect’s pricing page raises the numerator and shrinks the denominator at once.',
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-2-1',
          question: 'Why does deleting "I just wanted to quickly reach out" improve both conciseness and perceived confidence?',
          selfCheckHint: 'Look at what "just" and "quickly" signal about your status, and what information the opener actually gives the reader.',
        },
        {
          id: 'kc-1-2-2',
          question: 'What is the danger of cutting a message down by deleting specific details instead of filler words?',
          selfCheckHint: 'Consider how a short vague message differs from a short specific message.',
        },
        {
          id: 'kc-1-2-3',
          question: 'Identify the two filler problems in: "We basically help very busy founders actually save a large amount of time."',
          selfCheckHint: 'Spot the hedging adverbs ("basically", "actually", "very") and the padded phrase ("a large amount of").',
        },
      ],
      assignment: {
        id: 'assign-dm-1-2',
        title: 'Apply the 30% Cut Rule to a Bloated Sales Email',
        instructions:
          'Take the 145-word bloated email below and cut it down to 70–85 words WITHOUT losing a single concrete fact or sounding rude. Keep human warmth, remove all throat-clearing and hedges, and replace vague phrases with sharper verbs.',
        scenarioContext:
          'Bloated Email: "Hi Maya, I genuinely hope that your week is going really well so far! My name is Devon and I am the founder of a small email retention studio called CrispSend. I just wanted to quickly reach out to you today due to the fact that I was looking at your coffee subscription website earlier this morning and basically noticed that when someone signs up for your newsletter popup, they do not seem to receive a welcome email with a story or a first-order offer. At this point in time, a large number of specialty coffee brands are losing repeat buyers simply because they wait too long to follow up. In order to help with this, we build simple 4-email welcome sequences. Would you perhaps be open to a quick 15-minute chat next week to explore if this might be a fit?"',
        deliverables: [
          'Your edited 70–85 word version (include exact word count).',
          'A list of 5 specific phrases you cut or replaced and why each cut improved the email.',
        ],
        minWords: 110,
        rubric: [
          { criterion: 'Clarity', weight: 30, description: 'Meaning comes through faster with zero lost facts.' },
          { criterion: 'Structure', weight: 20, description: 'Clean opening, logical middle, crisp closing question.' },
          { criterion: 'Naturalness', weight: 25, description: 'Warm and human, short without feeling abrupt or robotic.' },
          { criterion: 'Relevance', weight: 15, description: 'Preserves all specific coffee-brand details from the scenario.' },
          { criterion: 'Overall effectiveness', weight: 10, description: 'Meets the 70–85 word range and thoughtfully explains each cut.' },
        ],
      },
    },
    {
      slug: 'natural-conversational-tone-flow-and-self-editing',
      lessonNumber: '1.3',
      title: 'Natural Conversational Tone, Flow & Self-Editing',
      estimatedMinutes: 40,
      objectives: [
        'Write messages that sound like an intelligent human speaking cleanly, not a brochure or AI model.',
        'Use transitions, paragraph rhythm, and varied sentence lengths to create effortless flow.',
        'Build a repeatable personal self-editing routine and start cultivating your own natural voice.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Even when grammar is clean and word count is low, a message can still feel stiff, artificial, or strangely "off". That usually happens when tone, rhythm, and transitions feel mechanical.',
            'In this lesson, you will learn how to blend professional credibility with natural conversational flow, and how to edit your own drafts so your authentic voice comes back online without AI crutches.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Modern inboxes are flooded with messages generated by the same prompts. Readers now recognise AI-style symmetry immediately: overly balanced adjectives ("seamless, scalable, and impactful"), dramatic one-line hype, and fake enthusiasm ("Thrilled to connect!").',
            'When your writing sounds like a real, thoughtful person talking to another person across a coffee table, readers lower their guard. Natural tone does not mean sloppy slang; it means human rhythm, honest phrasing, and smooth flow between thoughts.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Humans evolved to detect social authenticity through subtle cues in rhythm and word choice. When a message uses uniform sentence lengths, polished buzzwords, or unnatural transitions ("Furthermore, it is worth noting..."), the reader’s brain files it under "broadcast" or "automated pitch" rather than "personal conversation."',
            'Conversational writing activates a one-to-one mental frame. Short contractions ("I’m", "don’t", "you’ll"), varied sentence cadence, and logical bridge words ("That’s why...", "Even better...") mimic real speech, helping the recipient read your message in a calm, human inner voice.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Natural flow comes from three craft levers you control intentionally:',
          ],
          bullets: [
            'Varied sentence length: Mix a 14-word explanation with a 5-word punch. Never write four identical-length sentences in a row.',
            'Invisible transitions: Connect ideas using logic ("Which is why...", "The catch is...", "Here’s what changed:"), not essay transitions ("Moreover", "In conclusion").',
            'Spoken-word register: Read your draft out loud. If you would feel silly saying a phrase ("elevate your digital footprint") out loud to a friend, cut it and write what you would actually say ("bring in more qualified leads from search").',
            'Paragraph breathing room: Keep paragraphs to 1–3 lines in outreach and marketing emails so every transition feels light on mobile.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare four versions of a warm follow-up message after meeting someone at an industry event:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  AI-brochure tone, stiff transitions, fake enthusiasm',
              context: 'Follow-up email after a brief panel chat',
              copy: 'Dear Elena, It was an absolute pleasure and privilege connecting with you at the summit! I am deeply inspired by your visionary leadership in B2B fintech. Furthermore, I would love to leverage our synergistic solutions to drive impactful growth for your esteemed organization. Let us schedule a call at your earliest convenience!',
              analysis:
                'Overflowing with flattery ("visionary leadership", "esteemed organization"), essay transitions ("Furthermore"), and robotic phrasing ("leverage our synergistic solutions"). Zero specific memory of what they actually talked about.',
            },
            {
              tier: 'average',
              label: 'Average ,  Polite and accurate, yet stiff and forgettable',
              context: 'Follow-up email after a brief panel chat',
              copy: 'Hi Elena, It was nice meeting you at the fintech summit yesterday. I enjoyed our conversation about customer onboarding challenges. I work with fintech teams on onboarding copy and would be glad to share some ideas if you are interested. Let me know when you are free.',
              analysis:
                'Safe and polite, but flat. Every sentence starts with "I" and follows the same rhythm. Nothing feels alive or memorable.',
            },
            {
              tier: 'good',
              label: 'Good ,  Warm, natural, and connected by real logic',
              context: 'Follow-up email after a brief panel chat',
              copy: 'Hi Elena ,  great chatting after your panel yesterday. Your point about users dropping off during identity verification stuck with me, mostly because we see that exact bottleneck in almost every fintech signup flow. I put together two quick rewrite ideas for that step. Want me to send them over?',
              analysis:
                'Uses natural contractions and casual dash rhythm. Recalls a real detail ("identity verification"), explains why it mattered ("stuck with me"), and ends with a relaxed offer.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Distinct human voice, crisp rhythm, effortless flow',
              context: 'Follow-up email after a brief panel chat',
              copy: 'Elena ,  thanks again for sticking around after the panel yesterday.\n\nWhat you said about users quitting mid-verification hit home. Most teams treat that screen like a legal form, when really it’s the moment a nervous customer decides whether to trust you.\n\nI sketched two ways to soften that step without touching your compliance text. Happy to email the mockup over if you’re curious, no call needed.',
              analysis:
                'Notice the cadence: short thank-you line, 2-sentence insight that reframes the problem cleanly, and an ultra-low-pressure finish ("no call needed"). Reads like a smart peer, not a salesperson.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['How conversational tone and flow adapt across professional formats:'],
          scenarios: [
            {
              context: 'Business communication',
              situation: 'Sending an internal update to an engineering team about changing client deadlines.',
              application:
                'Stay direct and respectful without stiff corporate phrasing: "Heads up: the client moved their launch to May 18, which buys us four extra days for QA. Here is what changes in this week’s sprint..."',
            },
            {
              context: 'Marketing emails',
              situation: 'Writing a founder newsletter about a pricing lesson.',
              application:
                'Use spoken transitions ("Here is the part I got wrong...", "Sounds small, right?") so readers feel like they are hearing a candid story rather than reading a press release.',
            },
            {
              context: 'Cold outreach',
              situation: 'Messaging a small business owner on Instagram DM.',
              application:
                'Match the platform’s natural register: contractions, short sentences, zero formal sign-offs. Respect the casual space while staying clear and helpful.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Watch out for these tone and editing blind spots:'],
          bullets: [
            'Confusing "conversational" with "sloppy": Dropping punctuation, overusing emojis, or rambling like a voice note destroys credibility.',
            'Writing three sentences in a row that all start the exact same way ("I noticed...", "I also saw...", "I help...").',
            'Editing right while you write: Stopping to polish every word in the first draft kills flow. Draft ugly first, edit cleanly second.',
            'Using textbook transitions ("Additionally", "Consequently", "Therefore") in DMs or short emails.',
            'Ignoring contractions ("do not", "I am", "it is") in casual outreach, which subtly makes you sound stiff or translated.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use the **Draft-Aloud-Tighten** self-editing loop on every key message:'],
          checklist: [
            'Draft fast without judging: Put your natural spoken thought on the page in plain English.',
            'Read it aloud at normal speaking speed: Mark every spot where you stumble, run out of breath, or sound like a brochure.',
            'Vary the beat: Check that no two consecutive paragraphs start with the same word and mix short + medium sentences.',
            'Replace textbook transitions with conversational bridges ("The catch:", "That’s why...", "Here’s the shift:").',
            'Check tone calibration: Does this match how a calm, smart professional talks on this exact channel?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Check your ability to diagnose robotic tone and refine conversational flow.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'People trust messages that sound like they came from a real, attentive mind. When you write in a spoken register, vary sentence rhythm, use natural transitions, and edit aloud, your voice becomes unmistakable, and impossible to confuse with automated spam.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-3-steps',
          type: 'step-sequence',
          title: 'The 4-Pass Personal Self-Editing Loop',
          caption: 'A repeatable routine to turn stiff first drafts into natural, confident messages without AI.',
          textSummary:
            'Four-step editing sequence: 1) Draft in plain spoken English, 2) Cut throat-clearing and passive voice, 3) Read aloud for rhythm and tone, 4) Verify one clear point and next step.',
          steps: [
            {
              stepNumber: 1,
              title: 'Draft Ugly in Spoken English',
              action: 'Write what you would actually tell the person over coffee, ignoring polish.',
              why: 'Protects natural voice and stops robotic phrasing from forming early.',
              example: '"Hey, I saw your checkout asks for phone numbers too early, people probably bounce."',
            },
            {
              stepNumber: 2,
              title: 'Trim & Flip to Active SVO',
              action: 'Cut filler openers and turn passive or vague verbs into concrete actions.',
              why: 'Removes mental friction so the main point lands in seconds.',
              example: '"Your checkout asks for a phone number on step 1, before buyers see shipping costs."',
            },
            {
              stepNumber: 3,
              title: 'Read Aloud for Rhythm & Transitions',
              action: 'Speak the draft out loud; break monotonous sentences and replace stiff transitions.',
              why: 'Your ear catches robotic symmetry and unnatural words faster than your eyes.',
              example: 'Mix a 14-word observation with a 6-word observation.',
            },
            {
              stepNumber: 4,
              title: 'Tone & Channel Calibration Check',
              action: 'Confirm formality fits the recipient and platform (DM vs email vs executive memo).',
              why: 'Right words in the wrong register still feel awkward.',
              example: 'Drop formal greetings in LinkedIn DMs; keep crisp paragraph breaks in email.',
            },
          ],
        },
        {
          id: 'vb-1-3-cause-effect',
          type: 'cause-effect',
          title: 'Why AI-Like Habits Trigger Reader Skepticism',
          caption: 'How subtle writing patterns signal automation, and how natural craft reverses the effect.',
          textSummary:
            'Three cause-effect chains linking symmetrical adjectives, formal transitions, and generic praise to reader skepticism, alongside practical fixes.',
          chains: [
            {
              id: 'ce-1',
              cause: 'Tripled buzzword adjectives ("seamless, scalable, impactful growth")',
              mechanism: 'Readers recognise common LLM symmetry and template marketing phrasing.',
              effect: 'Message is mentally tagged as automated outreach before line two finishes.',
              intervention: 'Replace three adjectives with one concrete observable outcome.',
            },
            {
              id: 'ce-2',
              cause: 'Formal essay transitions ("Furthermore", "Moreover", "In light of")',
              mechanism: 'Creates an academic/broadcast register instead of a one-to-one human frame.',
              effect: 'Feels distant and rehearsed; lowers warmth and reply willingness.',
              intervention: 'Use spoken connectors ("That’s why", "One catch:", "Even simpler:").',
            },
            {
              id: 'ce-3',
              cause: 'Uniform 18-word sentences with zero contractions',
              mechanism: 'Monotonous cadence flattens vocal emphasis and feels synthetic.',
              effect: 'Reader skims and misses your core distinction.',
              intervention: 'Use natural contractions ("I’m", "don’t") and vary sentence lengths.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-3-1',
          question: 'Why does reading a draft aloud catch problems that silent reading misses?',
          selfCheckHint: 'Think about breath, rhythm, and phrases you would feel awkward saying face-to-face.',
        },
        {
          id: 'kc-1-3-2',
          question: 'What is the difference between a conversational tone and an unprofessional/sloppy tone?',
          selfCheckHint: 'Compare contractions and simple words versus missing punctuation, slang, or rambling structure.',
        },
        {
          id: 'kc-1-3-3',
          question: 'Why do three consecutive sentences of the exact same length feel robotic?',
          selfCheckHint: 'Consider how human speech naturally varies between short punches and longer explanations.',
        },
      ],
      assignment: {
        id: 'assign-dm-1-3',
        title: 'Humanise an AI-Sounding Outreach Sequence & Build Your Editing Checklist',
        instructions:
          'Rewrite the stiff, robotic email below so it sounds like a sharp, grounded human speaking naturally, while keeping all professional credibility. Write two versions: (A) an email to a B2B founder, and (B) a short LinkedIn DM to the same founder. Read both aloud, refine the rhythm, and include a brief breakdown of 4 edits you made.',
        scenarioContext:
          'Robotic Draft: "Greetings Marcus, I hope this message finds you thriving! I recently had the opportunity to explore your podcast production agency, EchoCraft, and I am thoroughly impressed by your commitment to audio excellence. Furthermore, I noticed that your case study page lacks detailed client testimonials. Leveraging compelling social proof can seamlessly elevate your brand authority and drive transformative inbound conversions. I would be delighted to collaborate with you to optimize your website messaging. Please let me know when you might be available for a brief discovery discussion."',
        deliverables: [
          'Version A: Natural, concise cold email to Marcus (60–90 words).',
          'Version B: Natural LinkedIn DM to Marcus (25–45 words).',
          '4 specific edits explaining how you fixed tone, rhythm, or transitions.',
        ],
        minWords: 140,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'Zero AI clichés; reads smoothly aloud like a smart human peer.' },
          { criterion: 'Clarity', weight: 25, description: 'Core observation and value land immediately on first scan.' },
          { criterion: 'Structure', weight: 20, description: 'Appropriate cadence and length for both Email and DM channels.' },
          { criterion: 'CTA effectiveness', weight: 15, description: 'Low-pressure, natural closing question.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean punctuation and intentional contractions.' },
        ],
      },
    },
  ],
};
