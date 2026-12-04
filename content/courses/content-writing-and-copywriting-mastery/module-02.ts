import type { Module } from '../../types.ts';

export const module02: Module = {
  slug: 'thinking-research-and-idea-generation',
  moduleNumber: 2,
  title: 'Thinking, Research & Idea Generation',
  description:
    'Break AI brainstorming dependency by rebuilding independent thinking modes, structured ideation systems, primary/secondary & VoC research, fact-checking, and separating facts from assumptions and opinions.',
  simulation: {
    id: 'sim-c2-m2',
    title: 'The Content Strategist: Finding Original Angles Without AI',
    personaRole: 'Lead Content Strategist for an Independent Ergonomic Furniture Brand',
    scenarioBrief:
      'Your client sells mid-priced ergonomic office chairs to remote workers. Competitors already publish endless generic posts titled "5 Benefits of Ergonomic Chairs" and "How to Fix Back Pain at Work." You must generate fresh, grounded angles from raw customer observations and research, with zero AI prompts.',
    constraints: [
      'Ban generic tips ("sit up straight", "take breaks every hour") unless reframed around a specific hidden insight.',
      'Separate observed customer facts from unverified assumptions.',
      'Build one complete research-backed content brief.',
    ],
    stages: [
      {
        id: 'sim-c2-m2-s1',
        stageTitle: 'Stage 1: Mine Raw Customer Notes for Non-Generic Angles',
        situation:
          'You read 25 real support emails and reviews. Three recurring patterns appear: (1) buyers measure desk height wrong and blame the chair when armrests hit the keyboard tray; (2) short buyers complain standard seat pans cut into the back of their knees; (3) buyers say "I spent $600 and still slouch after 3 PM."',
        prompt:
          'Using lateral thinking and question-based ideation, turn these three raw observations into 3 original, specific article/post angles that competitors are ignoring.',
        selfCheckPoints: [
          'Does each angle speak to a specific person or friction instead of "everyone with back pain"?',
          'Do the angles avoid generic textbook slogans?',
          'Can you see the clear practical takeaway inside each angle?',
        ],
        debriefNote:
          'Notice how real research beats AI brainstorming instantly: instead of "Top 5 Ergonomic Tips," real VoC patterns hand you hyper-specific hooks like "Why buying a better chair won’t fix your back if your desk is 2 inches too tall" or "The hidden seat-depth mistake shorter buyers make when ordering chairs online."',
      },
      {
        id: 'sim-c2-m2-s2',
        stageTitle: 'Stage 2: Separate Facts, Assumptions & Build a Research Brief',
        situation:
          'A teammate drafts a claim for one of those angles: "70% of remote workers sit in kitchen chairs that cause permanent spinal damage, and our mesh back solves 3 PM fatigue."',
        prompt:
          'Flag every fabricated/unverified element in that sentence, classify what is Fact vs. Assumption vs. Opinion, and outline a 5-part clean Research Brief for the writer.',
        selfCheckPoints: [
          'Did you flag the invented "70%" stat and medical claim ("permanent spinal damage")?',
          'Did you note that "mesh back solves 3 PM fatigue" is an untested assumption/claim rather than an established fact?',
          'Does your Research Brief list target audience, angle, verified sources needed, and key questions to answer?',
        ],
        debriefNote:
          'Independent credibility starts by killing unverified numbers on sight. A professional research brief explicitly marks "[NEED VERIFIED SOURCE OR REWRITE QUALITATIVELY]" and keeps medical claims out of furniture copy, focusing instead on adjustable support, posture cues, and desk-height geometry.',
      },
    ],
  },
  lessons: [
    {
      slug: 'independent-thinking-and-idea-generation-systems',
      lessonNumber: '2.1',
      title: 'Independent Thinking & Idea Generation Systems Without AI',
      estimatedMinutes: 45,
      objectives: [
        'Use creative, critical, lateral, and analytical thinking intentionally during ideation.',
        'Apply mind mapping, classic brainstorming, reverse brainstorming, and question-based ideation on paper.',
        'Train daily observation and curiosity habits that generate original topics before opening any tool.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Asking AI for "20 blog post ideas about X" feels fast, and produces the exact same 20 predictable topics your competitors already published last month. When you outsource idea generation, your curiosity muscle atrophies.',
            'This lesson rebuilds your independent ideation engine using four distinct thinking modes and four structured, zero-AI brainstorming systems.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'The ceiling of any piece of writing is set before the first sentence: an average topic written brilliantly still reads like polished wallpaper, while a genuinely sharp, timely idea holds attention even in plain prose.',
            'Clients, editors, and audiences do not reward writers who repeat consensus summaries. They value writers who spot overlooked questions, connect unexpected dots, and notice what others walk right past.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Great ideation separates divergent generation (producing volume without judgment) from convergent filtering (evaluating with sharp criteria). Most writers stall at a blank page because they try to invent AND critique in the same second.',
            'Switch deliberately across four thinking lenses:',
          ],
          bullets: [
            'Creative / Divergent Thinking: Suspend judgment for 10 minutes and chase raw associations, odd metaphors, and "what if" scenarios.',
            'Lateral Thinking: Jump sideways into an unrelated domain (e.g., comparing software onboarding to how a hotel concierge welcomes guests) to escape stale category patterns.',
            'Critical Thinking: Interrogate conventional wisdom ("When does this popular advice actually fail? Who loses if everyone follows it?").',
            'Analytical Thinking: Break a broad subject into sub-components, stages, user roles, or failure points to uncover dozens of concrete sub-topics.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Your first 3–5 ideas on any topic are almost always retrieved from shallow surface memory, the clichés everyone else already absorbed. Original ideas live deeper, usually appearing around idea #8 to #15 once the obvious answers are emptied onto paper.',
            'Writing by hand or typing freely under a strict timer quiets your inner critic ("This sounds stupid") long enough for non-obvious connections to surface.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Master these four zero-AI ideation systems on paper:',
          ],
          bullets: [
            '1. Radial Mind Mapping: Put one topic in the center; branch outward by Audience, Friction, Myths, Tools, and Adjacent Worlds until remote leaves spark unexpected intersections.',
            '2. Quantitative Brainstorming (The Rule of 15): Force yourself to list 15 raw angles without editing. Ideas 1–5 clear out the obvious; ideas 10–15 hold the gold.',
            '3. Reverse Brainstorming: Ask "How could someone guarantee failure at this goal?" Flip every sabotage step into a vivid, mistake-based content angle.',
            '4. Question-Based Ideation (5W+1H + "What happens if..."): Ask Who hates this? Where does it break at 10x scale? Why did smart people get this wrong? What happens the day after purchase?',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four levels of content ideas around the same broad subject: "Email Marketing for Local Coffee Roasters."',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Generic AI-Style Topic',
              context: 'Blog ideation list',
              copy: '5 Reasons Email Marketing Is Important for Coffee Brands.',
              analysis:
                'Vague, dated, and answers a question nobody asks anymore. Zero curiosity, zero specificity.',
            },
            {
              tier: 'average',
              label: 'Average ,  Useful, Still Predictable',
              context: 'Blog ideation list',
              copy: 'How to Build an Email Welcome Sequence for Your Coffee Subscription.',
              analysis:
                'Practical and search-friendly, yet identical to dozens of generic e-commerce templates.',
            },
            {
              tier: 'good',
              label: 'Good ,  Analytical & Situation-Specific',
              context: 'Blog ideation list',
              copy: 'Why First-Time Coffee Subscribers Cancel Before Bag #2 (And the Day-10 Brew Check Email That Helps)',
              analysis:
                'Zooms into one exact failure point (day 10 before the second bag ships) and connects email copy directly to how the customer actually brews at home.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Lateral, Observational & High-Utility',
              context: 'Blog ideation list',
              copy: 'What Neighbourhood Baristas Know About Regulars That Most E-Commerce Emails Forget',
              analysis:
                'Connects physical café hospitality (remembering how someone takes their drink without hovering) to email segmentation, fresh, human, and memorable.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Use these ideation systems differently depending on your deadline:',
          ],
          scenarios: [
            {
              context: 'Weekly Newsletter',
              situation: 'Staring at Monday morning with no theme.',
              application:
                'Run an Observation Capture check: scan three notes from client calls, irritating ads, or confusing signs you noticed this week and pick the one with the clearest lesson.',
            },
            {
              context: 'SEO Content Calendar',
              situation: 'Planning 12 articles for a technical B2B tool.',
              application:
                'Use Analytical Decomposition + Reverse Brainstorming to map every setup bottleneck and "how to break your integration" warning.',
            },
            {
              context: 'Ad Creative Angles',
              situation: 'Ad fatigue hitting a skincare brand.',
              application:
                'Run Question-Based Ideation around hidden triggers ("When do people finally throw away half-used bottles?") to discover fresh hooks.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Stop sabotaging your own ideation sessions with these habits:',
          ],
          bullets: [
            'Stopping at Idea #3 because it seems "good enough."',
            'Editing and criticizing while brainstorming, which freezes lateral leaps.',
            'Confusing a broad topic ("Brand Voice") with an actual angle ("Why mimicking your biggest competitor’s voice costs you trust").',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Follow this 15-Minute Zero-AI Ideation Routine whenever you start fresh:',
          ],
          checklist: [
            'Close AI tabs and pick one clear target audience + domain.',
            'Run 4 minutes of Reverse Brainstorming ("How do people mess this up?").',
            'Run 4 minutes of Question-Based Ideation ("What do beginners misunderstand? What changes at advanced scale?").',
            'Force 15 raw angles on paper without judging quality.',
            'Apply Critical Filtering: circle the 2 ideas that are specific, surprising, and genuinely useful.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your mastery of independent thinking modes and structured ideation.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Originality is rarely a lightning bolt, it is what emerges when you push past your first five predictable thoughts using reverse brainstorming, lateral leaps, and sharp questions without an AI safety net.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m2-l1-mindmap',
          type: 'mind-map',
          title: 'Zero-AI Ideation Toolkit Around One Core Topic',
          caption:
            'Four independent thinking angles radiating from a single subject to produce non-generic topics.',
          textSummary:
            'Central topic: Generating Original Angles. Four branches: Reverse Brainstorming (how to fail), Lateral Connection (unrelated domain), Critical Interrogation (where common advice breaks), and Analytical Slicing (by role/stage).',
          centralTopic: 'Original Angles Without AI',
          centralDetail: 'Push past Ideas 1–5 into specific, human insights',
          branches: [
            {
              id: 'b-reverse',
              label: 'Reverse Brainstorming',
              summary: 'Flip failure modes into practical lessons',
              children: [
                { id: 'r1', label: 'How to guarantee worst results', detail: 'Spot hidden traps' },
                { id: 'r2', label: 'Why common advice backfires', detail: 'Condition-based fixes' },
              ],
            },
            {
              id: 'b-lateral',
              label: 'Lateral Thinking',
              summary: 'Borrow patterns from distant worlds',
              children: [
                { id: 'l1', label: 'Adjacent domain analogies', detail: 'Hospitality, architecture, sports' },
                { id: 'l2', label: 'Everyday observations', detail: 'Menus, signage, waiting rooms' },
              ],
            },
            {
              id: 'b-critical',
              label: 'Critical Interrogation',
              summary: 'Question standard assumptions',
              children: [
                { id: 'c1', label: 'Who does this rule ignore?', detail: 'Edge-case audiences' },
                { id: 'c2', label: 'What changes at 10x scale?', detail: 'Growth inflection points' },
              ],
            },
            {
              id: 'b-analytical',
              label: 'Analytical Slicing',
              summary: 'Break broad themes into tight units',
              children: [
                { id: 'a1', label: 'By exact journey stage', detail: 'Day 1 vs. Day 90' },
                { id: 'a2', label: 'By constraint', detail: 'Solo vs. 50-person team' },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m2-l1-1',
          question: 'Why do writers usually find stronger, more original ideas around #10–15 than #1–3?',
          selfCheckHint:
            'Think about surface memory retrieval versus deeper associative thinking once obvious clichés are cleared out.',
        },
        {
          id: 'kc-c2-m2-l1-2',
          question: 'How does Reverse Brainstorming turn negativity into constructive content ideas?',
          selfCheckHint:
            'Ask how to cause the exact opposite outcome, then flip each failure driver into a preventative insight.',
        },
        {
          id: 'kc-c2-m2-l1-3',
          question: 'What is the difference between a broad "topic" and a specific "angle"?',
          selfCheckHint:
            'A topic is a label ("Time Management"); an angle takes a clear stance, constraint, or surprising lens.',
        },
      ],
      assignment: {
        id: 'assign-c2-m2-l1',
        title: '15-Idea Zero-AI Sprint & Angle Selection',
        instructions:
          'Pick ONE everyday professional subject (e.g., "client onboarding," "freelance invoicing," or "remote team meetings"). Without using AI, run a 15-minute sprint on paper/editor: generate 15 raw ideas using at least three methods (Rule of 15, Reverse Brainstorming, Lateral Connection, Question-Based). Then select your top 2 ideas and write a 4-sentence pitch for each explaining the exact angle and target reader.',
        deliverables: [
          'All 15 raw, unedited ideas labeled by which ideation technique sparked them',
          'Top 2 selected angles with working titles and 4-sentence angle briefs',
          'Brief note on which ideas (early vs. late in the list) ended up strongest',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Ideation Volume & Technique Diversity',
            weight: 30,
            description: 'Are all 15 ideas genuinely distinct and generated across multiple thinking modes?',
          },
          {
            criterion: 'Angle Originality & Specificity',
            weight: 35,
            description: 'Do the top 2 selections escape generic clichés with a clear point of view?',
          },
          {
            criterion: 'Audience Fit',
            weight: 20,
            description: 'Is each selected angle tied to a real reader friction or curiosity?',
          },
          {
            criterion: 'Process Reflection',
            weight: 15,
            description: 'Did the writer honestly observe where shallow vs. deep ideas appeared?',
          },
        ],
      },
    },
    {
      slug: 'finding-unique-angles-and-developing-arguments',
      lessonNumber: '2.2',
      title: 'Unique Angles, Information Gaps, and Building Original Arguments',
      estimatedMinutes: 40,
      objectives: [
        'Turn ordinary daily observations into compelling, relatable writing angles.',
        'Spot information gaps left unaddressed by competitors and surface-level articles.',
        'Build original, defensible opinions backed by logical reasoning rather than hot-take volume.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Knowing how to brainstorm is step one. Step two is spotting which ideas deserve a reader’s time, finding information gaps where existing content stops short, turning ordinary observations into sharp insights, and constructing original arguments that hold up under scrutiny.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most digital content repeats the exact same five bullet points rewritten in slightly different words. Readers feel that emptiness immediately and bounce.',
            'When you learn to spot what other writers glossed over, the messy middle step, the hidden trade-off, the real-world edge case, your writing becomes genuinely useful and impossible to replicate with a prompt.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every strong angle emerges from one of three sources: an Information Gap (what top search results or peers left vague or unanswered), an Observation-to-Principle Bridge (noticing a friction in everyday life and diagnosing the structural rule behind it), or a Conditioned Argument (challenging an "always do X" rule by showing when X breaks).',
            'Developing an original opinion does not mean inventing controversy. It means asking: "What have I noticed in actual practice that textbooks skip?" and then testing your claim against exceptions before publishing.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Information gaps create natural cognitive tension: when a reader realizes "Wait, every guide tells me to build trust, yet none show what to write when a client ghosts after pricing," they immediately value the writer who addresses that exact gap.',
            'Balanced, nuanced arguments trigger epistemic trust, readers respect writers who concede trade-offs instead of pretending every tactic works unconditionally.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the 3-Lens Gap & Argument Finder:',
          ],
          bullets: [
            'Gap Scan ("Where Does Everyone Stop Explaining?"): Read 3 existing pieces on your topic and highlight every sentence that waves its hands ("just stay consistent", "optimize your funnel") without showing how.',
            'The Observation Notebook: Record concrete oddities, a confusing checkout form, a brilliant waiter response, a customer objection, then ask "What underlying rule made this work or fail?"',
            'Thesis Tension Test: Write your core opinion in one sentence, then test whether a smart practitioner could reasonably disagree. If nobody could disagree ("Good communication matters"), your thesis is not an argument yet, it is a platitude.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Watch how an ordinary topic, "writing FAQ sections on pricing pages", evolves from platitude to sharp original argument:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Unarguable Platitude',
              copy: 'Every business should add an FAQ section to its pricing page because customers have questions and answering them builds trust.',
              analysis:
                'Nobody disagrees with this, and it teaches nothing. Pure filler.',
            },
            {
              tier: 'average',
              label: 'Average ,  Standard Advice Without Edge',
              copy: 'Include 5–7 FAQs covering billing, refunds, and cancellation so prospects feel comfortable buying.',
              analysis:
                'Helpful checklist, yet stops short of why many FAQ blocks still fail to calm skeptical buyers.',
            },
            {
              tier: 'good',
              label: 'Good ,  Gap-Focused Observation',
              copy: 'Most pricing FAQs only answer easy logistical questions ("Do you take Visa?") while dodging the awkward doubts buyers actually hesitate over ("Will migration break my existing data?").',
              analysis:
                'Spots an authentic gap in competitor pages and names the real psychological friction.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Testable Thesis + Practical Rule',
              copy: 'If your pricing FAQ reads like a polite manual instead of a candid conversation about what goes wrong in week one, it is not removing risk, it is hiding it. Pull your last 20 pre-sale objection emails; every question a prospect asked twice belongs on the page word-for-word.',
              analysis:
                'Clear, specific, slightly contrarian yet totally grounded, and pairs the argument with an exact, repeatable method.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Gap-hunting and sharp theses power multiple content formats:',
          ],
          scenarios: [
            {
              context: 'SEO / Pillar Guide',
              situation: 'Competing against giant sites on a crowded how-to keyword.',
              application:
                'Include the edge-case troubleshooting steps and honest trade-offs that surface guides skip.',
            },
            {
              context: 'LinkedIn Thought Leadership',
              situation: 'Building authority as a consultant or founder.',
              application:
                'Pass every draft hook through the Thesis Tension Test so you share earned judgment rather than recycled quotes.',
            },
            {
              context: 'Sales Enablement / Case Study',
              situation: 'Turning routine client work into persuasive proof.',
              application:
                'Lead with the unexpected constraint or false start you observed rather than pretending everything went smoothly.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid confusing originality with noise:',
          ],
          bullets: [
            'Contrarian cosplay: Disliking popular practices just to sound edgy without offering a better alternative.',
            'Mistaking an anecdote for universal proof ("It worked once for me, so everyone else is wrong").',
            'Leaving your thesis hidden until the final paragraph instead of staking your claim early.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Before outlining an opinion piece, guide, or campaign angle, pass your idea through this 5-point Argument Check:',
          ],
          checklist: [
            'Does this address an actual gap, overlooked step, or lived observation?',
            'Can I state the central thesis in one bold, falsifiable sentence?',
            'Could an intelligent peer reasonably debate it (meaning it is NOT a platitude)?',
            'What are the top two exceptions or conditions where my thesis would NOT apply?',
            'What concrete examples or reasoning support it without inventing statistics?',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Verify how well you distinguish platitudes, information gaps, and defensible arguments.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Strong writers look where everyone else waves their hands. Spot the missing step, ground your insight in real observation, state a falsifiable thesis, and respect exceptions.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m2-l2-flowchart',
          type: 'flowchart',
          title: 'Platitude vs. Genuine Argument Filter',
          caption:
            'Run any draft opinion through this filter before building an article or post around it.',
          textSummary:
            'Start with Draft Claim -> Ask if anyone smart could disagree -> If no, it is a platitude (narrow with a condition or specific gap) -> If yes, ask if you have real evidence/reasoning -> If no, research or soften to hypothesis -> If yes, state honest limits and write.',
          direction: 'vertical',
          nodes: [
            { id: 'n1', label: 'Draft Claim / Angle', kind: 'start' },
            {
              id: 'n2',
              label: 'Could a smart peer reasonably disagree?',
              kind: 'decision',
            },
            {
              id: 'n3',
              label: 'Platitude Alert: Narrow to a specific gap or condition ("When X fails...")',
              kind: 'process',
            },
            {
              id: 'n4',
              label: 'Do you have real examples, logic, or primary evidence?',
              kind: 'decision',
            },
            {
              id: 'n5',
              label: 'Pause & research, never bluff or invent proof',
              kind: 'process',
            },
            {
              id: 'n6',
              label: 'State thesis + honest boundaries -> Ready to Outline',
              kind: 'outcome',
            },
          ],
          edges: [
            { from: 'n1', to: 'n2' },
            { from: 'n2', to: 'n3', label: 'No (Everyone agrees)' },
            { from: 'n3', to: 'n2', label: 'Re-test' },
            { from: 'n2', to: 'n4', label: 'Yes (Has tension)' },
            { from: 'n4', to: 'n5', label: 'No' },
            { from: 'n4', to: 'n6', label: 'Yes' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m2-l2-1',
          question: 'Why does the Thesis Tension Test reject claims like "Clear copy converts better"?',
          selfCheckHint:
            'Ask whether any serious practitioner would argue for confusing copy, if not, it states a truism, not an instructive angle.',
        },
        {
          id: 'kc-c2-m2-l2-2',
          question: 'How do you find an "Information Gap" inside an already crowded topic?',
          selfCheckHint:
            'Look for places where existing guides give high-level advice ("optimize", "be consistent") without showing real mechanics or edge cases.',
        },
        {
          id: 'kc-c2-m2-l2-3',
          question: 'Why does naming exceptions or conditions make an argument more persuasive rather than weaker?',
          selfCheckHint:
            'Consider how experienced readers react to sweeping absolutes versus calibrated honesty.',
        },
      ],
      assignment: {
        id: 'assign-c2-m2-l2',
        title: 'Observation-to-Argument Brief',
        instructions:
          'Recall one real, ordinary communication friction you noticed recently (a confusing sign, an annoying checkout step, a misleading product claim, or an unclear work email). Turn it into an original, nuanced argument (200–280 words) containing: 1. The concrete observation, 2. The underlying principle or information gap it reveals, 3. A falsifiable thesis sentence, and 4. At least one fair exception or boundary condition.',
        deliverables: [
          'Concrete observation (no invented facts)',
          'Falsifiable thesis statement highlighted cleanly',
          'Full 200–280 word reasoned argument including one honest boundary/exception',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Thesis Sharpness & Originality',
            weight: 35,
            description: 'Does the piece take a clear, debatable stance rather than repeating a platitude?',
          },
          {
            criterion: 'Observation-to-Insight Bridge',
            weight: 25,
            description: 'Does the underlying lesson grow naturally from the observed detail?',
          },
          {
            criterion: 'Reasoning & Fair Boundaries',
            weight: 25,
            description: 'Are claims backed by clear logic and calibrated with real exceptions?',
          },
          {
            criterion: 'Clarity & Prose Flow',
            weight: 15,
            description: 'Is the argument clean, engaging, and free of filler?',
          },
        ],
      },
    },
    {
      slug: 'professional-research-voc-and-synthesis',
      lessonNumber: '2.3',
      title: 'Professional Research, Voice of Customer, Fact-Checking & Synthesis',
      estimatedMinutes: 50,
      objectives: [
        'Run structured primary, secondary, desk, audience, competitor, and Voice-of-Customer research.',
        'Evaluate sources, verify facts, avoid plagiarism, and attribute properly.',
        'Separate facts, assumptions, and opinions cleanly inside a practical Research Brief.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Weak writers stare at a blank cursor trying to squeeze ideas out of an empty head. Professional writers rarely start from zero, they start by gathering real raw material through primary research, desk investigation, competitor audits, and Voice-of-Customer (VoC) language mining.',
            'In this lesson, you will learn how to research unfamiliar or technical subjects responsibly, separate verified facts from guesses, and synthesize notes into clean Research Briefs without copying anyone else’s words.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Relying on AI summaries for research introduces two quiet dangers: hallucinated facts you end up putting your name on, and recycled consensus phrasing that sounds identical to every AI-written blog online.',
            'Real research gives you two unfair advantages: true specificity (exact phrasing customers actually use, concrete edge cases from real interviews) and unshakeable credibility (every number, origin, and claim traces to a real primary source).',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Effective writing research moves across three layers:',
          ],
          bullets: [
            'Primary Research: First-hand evidence you gather or inspect directly, customer interviews, support tickets, sales call transcripts, product testing, and raw user reviews.',
            'Secondary / Desk Research: Credible published reports, peer-reviewed studies, official documentation, primary legal/regulatory text, and specialist interviews, always tracing claims back to the original study rather than quoting a blog that quoted a blog.',
            'Competitor & Gap Research: Auditing how alternatives position themselves, what promises buyers have heard to death, and what questions remain unanswered in comment sections and forums.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Voice-of-Customer (VoC) research works through linguistic mirroring. Buyers experience immediate trust when your headline echoes the exact mental phrasing they used in a 3-star review or support chat, not stiff internal jargon your product team invented.',
            'Equally vital is intellectual honesty: separating Facts (documented, verifiable reality), Assumptions (plausible inferences that still need testing), and Opinions (reasoned editorial judgment). Blurring those three destroys reader trust the moment an informed reader checks one claim.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Build every complex piece from a 1-page Research Brief using two core tools:',
          ],
          bullets: [
            'VoC 4-Bucket Tagging: Collect verbatim buyer quotes under Triggers ("What finally made them look?"), Pains ("What felt frustrating?"), Objections ("What made them hesitate?"), and Desired Outcomes ("How did they describe success?").',
            '3-Layer Source & Claim Check: (1) Trace stats to the primary source, never cite secondary roundups blindly; (2) Check publication date, sample size, and incentives/bias; (3) Tag every line in your brief as [FACT], [ASSUMPTION], or [OPINION].',
            'Anti-Plagiarism Synthesis Rule: Take notes in short bullet fragments in your own words (except short attributed verbatim quotes in quotation marks), close source tabs before drafting, and cite original creators cleanly.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four ways writers use "research" when writing about employee onboarding software:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fabricated Stat + Paraphrased Fluff',
              copy: 'Studies show 87% of new hires quit within 60 days because of bad onboarding. Companies everywhere need seamless digital workflows to retain top talent.',
              analysis:
                'Invents or blindly echoes an unverified percentage with zero named source, followed by empty corporate fluff.',
            },
            {
              tier: 'average',
              label: 'Average ,  Accurate, Unspecific Desk Summary',
              copy: 'Research from HR associations notes that structured onboarding improves new-hire retention and productivity. Good software keeps checklists and training docs organized in one place.',
              analysis:
                'Safer than fabricating numbers, yet vague ("HR associations", "good software") and lacking genuine buyer texture.',
            },
            {
              tier: 'good',
              label: 'Good ,  Grounded VoC + Clear Distinction',
              copy: 'In HR community threads, new managers rarely complain about lacking PDFs, they complain that IT access, payroll forms, and day-one intros live across four disconnected spreadsheets. When a new hire waits three days for login credentials, enthusiasm cools fast.',
              analysis:
                'Captures authentic operational detail without inventing fake stats, separating observed friction from editorial diagnosis.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Verified Attribution + Verbatim VoC + Precision',
              copy: 'When interviewing operations leads about remote onboarding bottlenecks, the same frustration surfaced repeatedly: "I spend my first Tuesday chasing three departments just to give one designer a Slack login." Fixing onboarding rarely starts with culture slides, it starts with unifying pre-day-one provisioning checklists before paperwork falls through the cracks.',
              analysis:
                'Uses concrete attributed evidence (and clearly labels interview insights), avoids unsupported percentage claims, and turns synthesis into an actionable editorial insight.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how research transforms unfamiliar or technical assignments:',
          ],
          scenarios: [
            {
              context: 'Unfamiliar Industry (e.g., Commercial HVAC)',
              situation: 'Writing service pages for a trade you have never worked in.',
              application:
                'Interview one technician for 20 minutes, read 30 real homeowner reviews to capture plain-English anxieties ("loud rattling at night", "surprise diagnostic fees"), and verify technical specs directly against manufacturer manuals.',
            },
            {
              context: 'Landing Page Rewrite',
              situation: 'Rewriting vague SaaS messaging.',
              application:
                'Audit 25 support tickets and 15 customer reviews using VoC 4-Bucket Tagging to pull headlines directly from buyer language.',
            },
            {
              context: 'Data-Driven Industry Report',
              situation: 'Summarizing a public industry survey.',
              application:
                'Inspect the methodology section (sample size, geography, survey framing) before summarizing findings, and state limitations honestly.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these major research failures:',
          ],
          bullets: [
            'Telephone-game citing: Quoting a statistic from Blog C that misquoted Blog B that misread Report A.',
            'Patchwriting (accidental plagiarism): Swapping a few synonyms inside someone else’s sentence structure instead of synthesizing from scratch.',
            'Treating customer assumptions ("Users want X because...") as verified facts without checking real behavior or primary evidence.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 6-step Research-to-Brief Workflow before drafting any serious piece:',
          ],
          checklist: [
            'Define 3–5 specific questions your reader needs answered (not "learn everything about X").',
            'Gather primary evidence first (reviews, interviews, transcripts, official docs) before reading competitor blogs.',
            'Tag every note as [FACT + Source], [ASSUMPTION], or [OPINION].',
            'Run VoC language extraction, keep exact vivid buyer phrases in quotes.',
            'Verify every number, date, quote, and framework origin directly at its primary source.',
            'Close source tabs and write a 1-page Research Brief in your own words before outlining.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review source verification, VoC tagging, and epistemic separation below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great writing is 70% preparation on paper before sentence one. Mine real customer words, trace facts to primary sources, separate facts from assumptions and opinions, and synthesize with original clarity.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m2-l3-process',
          type: 'process-diagram',
          title: 'From Raw Sources to Original Research Brief',
          caption:
            'How professional writers turn messy primary and secondary inputs into verified, plagiarism-free insight.',
          textSummary:
            'Four stages: 1. Collect Primary & Desk Inputs -> 2. Tag Fact / Assumption / Opinion & VoC Buckets -> 3. Primary Source & Attribution Audit -> 4. Synthesize Original Brief with Source Tabs Closed.',
          stages: [
            {
              id: 'st-1',
              title: '1. Gather Raw Inputs',
              summary: 'Collect VoC reviews, transcripts, primary docs, and competitor gaps.',
              inputs: ['Customer reviews', 'Support logs', 'Official reports'],
              outputs: ['Raw tagged notes'],
            },
            {
              id: 'st-2',
              title: '2. Separate & Classify',
              summary: 'Tag every note as Verified Fact, Assumption, or Opinion; sort VoC buckets.',
              inputs: ['Raw tagged notes'],
              outputs: ['VoC language bank', 'Claim classifications'],
            },
            {
              id: 'st-3',
              title: '3. Verify & Attribute',
              summary: 'Trace numbers/origins to primary sources; drop anything unverified.',
              inputs: ['Claim classifications'],
              outputs: ['Verified fact sheet'],
            },
            {
              id: 'st-4',
              title: '4. Synthesize Brief',
              summary: 'Close source tabs and write core thesis + outline in your own words.',
              inputs: ['Verified fact sheet', 'VoC language bank'],
              outputs: ['Original 1-page Research Brief'],
            },
          ],
          feedbackLoopLabel: 'Missing proof? Return to Stage 1 before drafting.',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m2-l3-1',
          question: 'Why must writers trace statistics back to the primary study or report rather than citing a secondary blog summary?',
          selfCheckHint:
            'Secondary blogs frequently drop sample context, misread percentages, or repeat unverified numbers ("telephone-game citing").',
        },
        {
          id: 'kc-c2-m2-l3-2',
          question: 'What are the four Voice-of-Customer (VoC) buckets you should tag when reading real reviews or interviews?',
          selfCheckHint:
            'Think chronologically through the buyer journey: Triggers, Pains, Objections/Hesitations, and Desired Outcomes.',
        },
        {
          id: 'kc-c2-m2-l3-3',
          question: 'How does closing source tabs before writing prevent accidental plagiarism ("patchwriting")?',
          selfCheckHint:
            'Forces your brain to synthesize ideas into your own natural syntax rather than rearranging someone else’s sentence skeleton.',
        },
      ],
      assignment: {
        id: 'assign-c2-m2-l3',
        title: 'VoC & Fact-Checked Research Brief',
        instructions:
          'Choose a familiar everyday product or service category (e.g., noise-canceling headphones, meal-kit subscriptions, or project management apps). Read at least 8 real public user reviews or official product docs (state clearly which source type you inspected, never invent quotes or stats). Build a structured Research Brief containing: 1. VoC Language Bank (at least 4 real or clearly marked observational insights across Trigger, Pain, Objection, Outcome), 2. Six claims classified strictly as [FACT], [ASSUMPTION], or [OPINION], and 3. A 100-word synthesis paragraph turning those findings into a clear content direction.',
        deliverables: [
          'Source log stating what primary/public sources were examined',
          'VoC 4-Bucket breakdown with observed wording (explicitly labeled)',
          '6 statements clearly tagged and justified as Fact, Assumption, or Opinion',
          '100-word original synthesis paragraph with zero fabricated statistics',
        ],
        minWords: 250,
        rubric: [
          {
            criterion: 'Epistemic Rigor (Fact vs. Assumption vs. Opinion)',
            weight: 35,
            description: 'Are claims accurately separated with zero invented statistics or unverified certainties?',
          },
          {
            criterion: 'VoC Depth & Specificity',
            weight: 30,
            description: 'Does the VoC log capture concrete human phrasing rather than sterile summaries?',
          },
          {
            criterion: 'Synthesis Quality & Originality',
            weight: 25,
            description: 'Does the synthesis convert raw notes into a sharp, actionable writing direction?',
          },
          {
            criterion: 'Attribution Hygiene',
            weight: 10,
            description: 'Are sources and observations documented transparently?',
          },
        ],
      },
    },
  ],
};
