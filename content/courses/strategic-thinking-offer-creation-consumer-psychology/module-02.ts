import type { Module } from '../../types.ts';

export const module02: Module = {
  slug: 'brainstorming-mastery-and-structured-techniques',
  moduleNumber: 2,
  title: 'Brainstorming Mastery & All 24 Structured Techniques',
  description:
    'Move far beyond messy sticky-note sessions. Master the science of individual vs group ideation, divergent and convergent discipline, creative constraints, and all 24 structured brainstorming techniques, including origins, steps, best uses, and honest limitations.',
  simulation: {
    id: 'sim-m2-innovation-challenge',
    title: 'The Innovation Challenge',
    personaRole: 'Product & Offer Innovation Lead',
    scenarioBrief:
      'You advise a regional dental clinic network ("BrightRoot Dental") whose routine check-up bookings are flat, while 68% of local adults delay preventive visits due to anxiety, opaque pricing, and inconvenient weekday hours. You have a tight budget: you cannot buy new medical hardware or slash prices across the board.',
    constraints: [
      'Generate genuinely distinct ideas, not 10 variations of "run Facebook ads."',
      'Apply at least 3 named structured brainstorming techniques from Module 2.',
      'Explain why your constraint-based filter eliminated weak ideas.',
      'Separate idea quantity (divergent) from idea quality (convergent evaluation).',
    ],
    stages: [
      {
        id: 'sim-m2-stage-1',
        stageTitle: 'Stage 1: Breaking Habitual Thinking with Reverse & Assumption Reversal',
        situation:
          'The clinic’s marketing team already brainstormed in an unstructured meeting and came up with: "Post smiling stock photos," "Send reminder postcards," and "Offer 10% off teeth cleaning."',
        prompt:
          'Use Reverse Brainstorming ("How could we guarantee patients NEVER book a preventive visit?") AND Assumption Reversal to uncover 6 non-obvious leverage points.',
        selfCheckPoints: [
          'Did you invert standard clinic assumptions (e.g., surprise billing, clinical waiting rooms, 9-to-5 hours, judgmental lectures)?',
          'Did you translate the reversed "worst habits" into concrete solution directions?',
        ],
        debriefNote:
          'Unstructured group sessions default to safe clichés. Reverse Brainstorming surfaces hidden friction, like fear of surprise upsells and moral lecturing from hygienists, that discounts completely fail to address.',
      },
      {
        id: 'sim-m2-stage-2',
        stageTitle: 'Stage 2: Expanding & Combining via SCAMPER + Constraint-Based Thinking',
        situation:
          'You now have insights around anxiety, price uncertainty, and scheduling friction, plus the hard constraint: zero new hardware and no blanket discounts.',
        prompt:
          'Apply at least 4 SCAMPER lenses (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse) to design 4 distinct service or offer concepts that obey the constraints.',
        selfCheckPoints: [
          'Did each idea strictly respect the zero-new-hardware and no-blanket-discount constraint?',
          'Did you combine or eliminate steps (e.g., flat-fee "No-Surprise Checkup Pass," late-evening quiet hours, upfront digital cost cap)?',
        ],
        debriefNote:
          'Constraints force originality. Eliminating surprise billing ("Guaranteed Flat-Rate First Visit") or adapting hospitality check-in norms costs almost nothing yet directly removes the biggest psychological blockers.',
      },
      {
        id: 'sim-m2-stage-3',
        stageTitle: 'Stage 3: Objective Convergent Evaluation',
        situation:
          'Management can pilot only ONE concept across two clinics for 60 days.',
        prompt:
          'Score your top concepts objectively on Impact, Feasibility under constraint, Speed to test, and Differentiation, and defend which single concept wins and why.',
        selfCheckPoints: [
          'Did you use explicit scoring criteria rather than personal preference?',
          'Did you note any operational risks or limitations of your winning concept?',
        ],
        debriefNote:
          'Generating 30 ideas is easy; selecting the one commercially viable pilot using transparent criteria is where brainstorming becomes business strategy.',
      },
    ],
  },
  lessons: [
    {
      slug: 'science-and-structure-of-effective-brainstorming',
      lessonNumber: '2.1',
      title: 'The Science & Architecture of Effective Brainstorming',
      estimatedMinutes: 35,
      objectives: [
        'Explain what brainstorming actually is, and why traditional unstructured group sessions often underperform.',
        'Coordinate individual brainstorming, brainwriting, and structured group facilitation effectively.',
        'Manage the full ideation lifecycle: generation, expansion, combination, refinement, validation, and prioritisation.',
        'Use creative constraints, curiosity, and observational thinking to produce valuable, not merely numerous, ideas.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most people think brainstorming means sitting in a room or staring at a blank page and shouting out random ideas until something sounds clever. In reality, high-performing brainstorming is a structured process with distinct stages: framing the right problem, generating wide options privately first, expanding and combining raw sparks, and filtering ideas against real constraints.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Research in organisational psychology has repeatedly shown that unstructured group brainstorming often produces fewer and weaker ideas than the same number of individuals working separately first (a phenomenon driven by production blocking, evaluation apprehension, and social loafing).',
            'Even more importantly, generating 100 weak ideas wastes energy unless you know the difference between generating many ideas and generating commercially valuable ideas.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Every strong ideation system rests on these building blocks:'],
          bullets: [
            'Individual vs Group Brainstorming: Individual ideation avoids group conformity and lets people think in parallel; group sessions work best afterward for building on, combining, and stress-testing ideas.',
            'Structured vs Unstructured Brainstorming: Unstructured sessions follow loud voices and obvious clichés; structured sessions use explicit prompts, timeboxes, and lenses to explore unfamiliar territory.',
            'The Five Idea Phases: Generation (raw volume) -> Expansion (pushing a spark further) -> Combination (merging two partial ideas) -> Refinement (making a concept workable) -> Prioritisation & Validation (ranking and testing).',
            'Creative Constraints: Deliberate limits (budget caps, timeboxes, banned channels) that block lazy default answers and force novel combinations.',
            'Observational & Associative Thinking: Gathering raw material from real human friction and linking distant domains together.',
            'Creative Confidence & Habitual Thinking: Building comfort with rough early drafts while actively interrupting your default routines.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Effective brainstorming follows a strict "Diverge Alone -> Combine Together -> Converge on Criteria" rhythm:',
            '1) Frame a sharp question and list constraints. 2) Run silent individual generation for 10–15 minutes so everyone captures independent angles without interruption. 3) Share, cluster, and run structured expansion prompts to combine half-baked sparks into stronger concepts. 4) Pause, cool down, and switch to convergent evaluation using objective criteria (customer impact, feasibility, differentiation, validation speed).',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Three psychological forces silently ruin group sessions: (a) Production Blocking, while one person talks, others forget their thoughts or stop generating; (b) Evaluation Apprehension, people self-censor unusual ideas around bosses or peers; and (c) Anchoring, the very first idea spoken pulls everyone else into narrow variations of it.',
            'At the individual level, the brain also suffers from functional fixedness (seeing a tool or offer only in its traditional use) and creative blocks caused by trying to write polished strategy on the first pass.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Double Diamond Model (popularised by the British Design Council): Two consecutive cycles of diverging and converging, first to define the right problem (Discover -> Define), then to build the right solution (Develop -> Deliver).',
            'The Idea Value Filter: Ideas are scored across two axes, Novelty/Differentiation and Market/Operational Viability, separating "Cute Distractions" from "Strategic Contenders."',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['How structured ideation changes outcomes across contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Planning a healthy weeknight dinner routine when everyone comes home exhausted.',
              application:
                'Instead of vaguely asking "What should we cook?", adding constraints ("15 minutes max, 1 pan, 5 ingredients") quickly yields modular grain-bowl and sheet-pan systems.',
            },
            {
              context: 'Consumer Example',
              situation: 'A gift shopper feels stuck buying for a parent who "needs nothing."',
              application:
                'Using observational thinking (noticing what they complain about weekly, neck stiffness, cluttered photos) plus associative thinking shifts ideas from generic sweaters to a digitised family photo book or ergonomic pillow.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B software team holds a 60-minute open meeting to reduce churn and leaves with only "send more tips emails."',
              application:
                'Switching to 15 minutes of silent brainwriting followed by structured clustering reveals concrete product onboarding triggers, milestone checklists, and concierge setup calls.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A consulting firm wants new revenue streams without hiring senior partners.',
              application:
                'By imposing the constraint "must require zero partner hours after setup," the team combines diagnostic assessment scoring with automated benchmark reports, creating a high-margin pre-retainer product.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three ways of running a new-offer brainstorm:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Loudest-Voice Meeting)',
              copy: '"Hey team, let’s hop on a 30-minute call and throw out ideas for a new Q3 offer. Oh, the VP likes webinars, let’s just plan a webinar."',
              analysis:
                'Falls prey to anchoring, authority bias, and premature convergence; zero silent divergence or objective evaluation.',
            },
            {
              tier: 'average',
              label: 'Average Application (Pure Volume Without Filtering)',
              copy: '"We filled a Miro board with 80 sticky notes! Now let’s vote with three dots each on whatever sounds fun."',
              analysis:
                'Generates volume, yet dot-voting without feasibility or customer-value criteria rewards catchy slogans over commercial viability.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Structured Solo-to-Group + Criteria)',
              copy: '"Prompt: How might we solve [specific bottleneck] under [2 constraints]? Step 1: 12 min silent ideation per person. Step 2: 20 min clustering & combining. Step 3: Score top 6 concepts on Customer Pain, Margin, and 14-day Testability."',
              analysis:
                'Protects independent thought, builds creative combinations, and filters objectively.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Build an Observation Bank in a plain notebook or document: every time you hear a customer hesitate, watch someone struggle with a clunky workaround, or notice a weird gap in a store, write down the friction. Great brainstorms rarely start from empty air, they start from stored observations.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Watch out for these recurring ideation errors:'],
          bullets: [
            'Starting without a clear problem statement or customer constraint.',
            'Measuring success by sticky-note count instead of testable insight.',
            'Never moving from raw ideas into expansion, combination, and refinement.',
            'Facilitating meetings where senior leaders speak first and anchor the room.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The 6-Step Structured Ideation Protocol:'],
          checklist: [
            '1. Frame the sharp prompt + 2–3 real-world constraints.',
            '2. Diverge silently alone (10–15 minutes, zero editing).',
            '3. Expand & Combine sparks using at least one structured lens.',
            '4. Separate ideas from egos before discussing.',
            '5. Converge using explicit scoring criteria (Value, Feasibility, Differentiation, Test Speed).',
            '6. Convert the top 1–2 ideas into testable hypotheses.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of brainstorming mechanics:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Great brainstorming is not chaotic magic. It is the deliberate separation of silent generation, structured expansion, and evidence-based convergence inside clear constraints.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-1-ideation-pipeline',
          type: 'process-diagram',
          title: 'The Valuable-Idea Pipeline',
          caption: 'How raw observations become commercially testable offer concepts.',
          textSummary:
            'Five-stage process from Constraint Framing to Silent Divergence, Structured Combination, Criteria Convergence, and Rapid Market Validation with a feedback loop.',
          feedbackLoopLabel: 'Insights from small tests sharpen future observation & framing',
          stages: [
            {
              id: 's1',
              title: '1. Frame & Constrain',
              summary: 'Define the specific customer friction and set budget/time limits.',
              inputs: ['Customer clues', 'Hard constraints'],
              outputs: ['Sharp prompt'],
            },
            {
              id: 's2',
              title: '2. Diverge Silently',
              summary: 'Generate raw quantity independently to prevent anchoring.',
              inputs: ['Sharp prompt'],
              outputs: ['20–40 raw sparks'],
            },
            {
              id: 's3',
              title: '3. Expand & Combine',
              summary: 'Merge partial ideas and apply structured provocation techniques.',
              inputs: ['Raw sparks'],
              outputs: ['Developed concepts'],
            },
            {
              id: 's4',
              title: '4. Converge on Criteria',
              summary: 'Filter ruthlessly on customer value, margin, and uniqueness.',
              inputs: ['Developed concepts'],
              outputs: ['Top 1–2 contenders'],
            },
            {
              id: 's5',
              title: '5. Validate Early',
              summary: 'Test core assumptions with real buyers before full build.',
              inputs: ['Top contenders'],
              outputs: ['Market evidence'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-1-1',
          question: 'What are production blocking and anchoring, and how does silent individual ideation solve both?',
          selfCheckHint: 'Consider taking turns speaking vs writing simultaneously in private.',
        },
        {
          id: 'kc-2-1-2',
          question: 'Why do creative constraints usually improve idea quality compared to "anything goes"?',
          selfCheckHint: 'Think about how limits block obvious, lazy defaults.',
        },
        {
          id: 'kc-2-1-3',
          question: 'What separates generating many ideas from generating valuable ideas?',
          selfCheckHint: 'Look at customer problem fit, commercial feasibility, and objective filtering.',
        },
      ],
      assignment: {
        id: 'assign-2-1',
        title: 'Constraint-Driven Solo Ideation Sprint',
        instructions:
          'Pick one everyday service business (e.g., neighborhood laundry, pet grooming, exam tutoring, or freelance bookkeeping). Run a timed 15-minute silent divergence sprint under two strict constraints, then refine and filter your ideas.',
        deliverables: [
          '1) Problem prompt and 2 strict operational/budget constraints.',
          '2) Raw list of 20 unedited ideas generated during the sprint.',
          '3) 3 combined/refined concepts built by merging raw sparks.',
          '4) Convergent evaluation table scoring those 3 concepts on Impact, Feasibility, and Differentiation.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Divergent Range',
            weight: 30,
            description: 'Produces genuinely varied angles rather than repeating one idea 20 times.',
          },
          {
            criterion: 'Constraint Discipline',
            weight: 25,
            description: 'Refined concepts strictly obey the stated constraints.',
          },
          {
            criterion: 'Synthesis & Combination Quality',
            weight: 25,
            description: 'Thoughtfully merges partial ideas into coherent offers.',
          },
          {
            criterion: 'Objective Filtering Rigour',
            weight: 20,
            description: 'Uses honest criteria and identifies trade-offs rather than hype.',
          },
        ],
      },
    },
    {
      slug: 'core-ideation-and-reframing-techniques-1-to-8',
      lessonNumber: '2.2',
      title: 'Core Ideation & Problem-Reframing Techniques (Techniques 1–8)',
      estimatedMinutes: 45,
      objectives: [
        'Master Techniques 1–8: Mind Mapping, Brainwriting, SCAMPER, Six Thinking Hats, Reverse Brainstorming, Crazy 8s, 5 Whys, and How Might We.',
        'State the origin (where established), purpose, step-by-step execution, best applications, and honest limitations of each technique.',
        'Avoid forcing one brainstorming tool onto every type of problem.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'In Lessons 2.2, 2.3, and 2.4, you will master all 24 essential brainstorming and ideation techniques. Rather than treating them as party games, we examine where each method comes from (only where historically established), why it works, step-by-step execution, when it shines, and where it breaks down.',
            'This lesson covers the first 8 foundational techniques used for mapping, parallel ideation, structured variation, multi-perspective review, and problem reframing: Mind Mapping, Brainwriting, SCAMPER, Six Thinking Hats, Reverse Brainstorming, Crazy 8s, 5 Whys, and How Might We.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'No single technique works everywhere. Using Crazy 8s when you have not diagnosed the root cause only creates eight slick sketches of the wrong solution. Using 5 Whys when you need fresh product differentiation traps you in backward-looking analysis. Choosing the right technique saves days of wasted effort.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Here are the exact profiles of Techniques 1–8:'],
          bullets: [
            '1. Mind Mapping (popularised by Tony Buzan): Visual radial branching from a central theme into sub-topics and associations. Best for organising scattered thoughts and seeing sub-markets; limited when you need rigorous sequential logic or deep validation.',
            '2. Brainwriting (e.g., 6-3-5 method developed by Bernd Rohrbach): Silent written idea generation passed across participants in rounds before discussion. Best for avoiding groupthink and dominant personalities; limited when deep verbal debate is needed to clarify complex constraints.',
            '3. SCAMPER (checklist developed by Bob Eberle building on Alex Osborn’s questioning prompts): Substitute, Combine, Adapt, Modify/Magnify, Put to another use, Eliminate, Reverse. Best for evolving existing offers, pricing, and delivery; limited for inventing entirely new categories from scratch.',
            '4. Six Thinking Hats (created by Edward de Bono): Separating thinking into six deliberate modes, White (facts), Red (emotions/gut), Black (caution/risk), Yellow (benefits/optimism), Green (creativity), Blue (process control). Best for balanced team evaluation without ego clashes; limited if teams treat hats mechanically or skip factual White-Hat evidence.',
            '5. Reverse Brainstorming: Flipping the question from "How do we solve X?" to "How could we cause or worsen X?", then inverting those answers into solutions. Best for uncovering hidden customer friction and blind spots; limited if you forget to convert inversions into practical fixes.',
            '6. Crazy 8s (popularised in Google Ventures Design Sprints): Folding paper into 8 panels and sketching 8 distinct concepts in 8 minutes (1 minute each). Best for fast visual/layout or offer-angle variety; limited for deep technical or economic architecture.',
            '7. 5 Whys (associated with Sakichi Toyoda and the Toyota Production System): Asking "Why?" iteratively (roughly five times, or until hitting an actionable systemic cause) to move past symptoms. Best for straightforward linear root causes; limited in complex systems with multiple interacting causes where different investigators pick different "Why" branches.',
            '8. How Might We (HMW) (originated in Procter & Gamble innovation work and popularised by IDEO/design thinking): Reframing a problem into an open, non-prescriptive question ("How might we help first-time buyers trust sizing before ordering?"). Best for turning insights into generative prompts; limited if framed too broadly ("HMW make more money?") or too narrowly ("HMW build a chatbot?").',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Notice how these 8 techniques cover three distinct jobs: Exploration & Mapping (Mind Mapping, Brainwriting, Crazy 8s), Problem Diagnosis & Reframing (5 Whys, Reverse Brainstorming, HMW), and Multi-Angle Transformation & Review (SCAMPER, Six Thinking Hats).',
            'In a real workflow, you often pair them: run 5 Whys or Reverse Brainstorming to uncover a real friction -> reframe it into a sharp HMW prompt -> run Brainwriting or SCAMPER to generate options -> run Six Thinking Hats to stress-test the top finalist.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Each technique counters a specific cognitive flaw. Brainwriting eliminates social conformity and production blocking. Six Thinking Hats breaks confirmation bias by forcing an optimist to wear the Black Hat and a cynic to wear the Yellow Hat. Reverse Brainstorming works because humans are often faster at spotting failure modes than inventing perfection.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Technique Pairing Matrix (Techniques 1–8): Use Problem-Framing tools (5 Whys, HMW, Reverse) BEFORE Solution-Variation tools (SCAMPER, Crazy 8s, Brainwriting), and use Six Thinking Hats AFTER options exist to audit risks without killing morale early.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Applying Techniques 1–8 across four scenarios:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'You keep missing evening workouts (5 Whys + Reverse Brainstorming).',
              application:
                '5 Whys reveals you skip workouts because changing clothes at home triggers sitting on the couch. Reverse Brainstorming asks "How do I guarantee I skip?" ("Go home first, keep shoes buried in the closet"). Fix: pack gym bag in the car and go straight after work.',
            },
            {
              context: 'Consumer Example',
              situation: 'Improving a cluttered local bakery menu (SCAMPER + HMW).',
              application:
                'HMW: "How might we make morning coffee + pastry ordering under 45 seconds?" SCAMPER (Eliminate + Combine): remove 12 slow-selling items and create 3 "Commuter Combo" bundles.',
            },
            {
              context: 'Business Example',
              situation: 'An HR software team evaluates launching a free tier (Six Thinking Hats + Brainwriting).',
              application:
                'Brainwriting gathers 18 onboarding ideas silently. Then White Hat checks support cost per free user, Black Hat maps abuse risks, Yellow Hat estimates referral upside, and Green Hat designs a capped 5-employee starter sandbox.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A SaaS onboarding team uses Crazy 8s + Mind Mapping to redesign enterprise activation.',
              application:
                'Mind Mapping organises all stakeholder roles (Admin, Finance, Daily User); Crazy 8s forces 8 distinct Day-1 dashboard experiences, revealing an interactive sample-data mode that cuts setup friction.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Comparing how people apply SCAMPER and 5 Whys:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Rigid & Shallow)',
              copy: '"We asked Why 5 times and stopped at: Because users are lazy. And our HMW is: How might we build an AI app to fix everything?"',
              analysis:
                'Blames the customer instead of finding a controllable cause, and writes an HMW so broad and solution-biased that it shuts down real exploration.',
            },
            {
              tier: 'average',
              label: 'Average Application (Checklist Without Context)',
              copy: '"We ran SCAMPER on our agency retainer and decided to Substitute Zoom with Loom and Magnify our weekly reports."',
              analysis:
                'Mechanical tweaks that do not target an actual customer pain or economic bottleneck.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Targeted Pairing)',
              copy: '"5 Whys traced 40% client churn to slow Week-1 approvals. HMW: How might we give clients a tangible win in 72 hours without extra calls? SCAMPER (Eliminate + Combine) merged intake forms and kickoff into a single 20-minute live audit."',
              analysis:
                'Diagnostic clarity feeds an exact HMW prompt, which then guides focused SCAMPER changes.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Mini-exercises you can run immediately on your own business or a client’s:',
            '• Mind Mapping: Put one customer segment in the centre; branch into Work, Money, Status, Time, and Anxiety.',
            '• Brainwriting: Write 3 offer angles in 5 minutes; wait 1 hour; add 2 improvements to each.',
            '• SCAMPER: Take your core product and generate one change per all 7 letters.',
            '• Six Hats: Review your current landing page wearing ONLY the Black Hat for 5 minutes, then ONLY the White Hat.',
            '• Reverse Brainstorming: List 8 ways to make your onboarding infuriating; invert each.',
            '• Crazy 8s: Sketch 8 different pricing-table layouts or offer structures in 8 minutes.',
            '• 5 Whys: Trace one recent lost sale down to a controllable process gap.',
            '• How Might We: Rewrite 3 customer complaints into non-prescriptive HMW questions.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these missteps when using Techniques 1–8:'],
          bullets: [
            'Treating 5 Whys as proof of a single root cause when multiple branching causes exist.',
            'Sneaking a pet solution inside an HMW question ("How might we get customers to watch our 40-minute video?").',
            'Using Six Thinking Hats to let Black-Hat negativity dominate before Green-Hat ideas are even formed.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Quick Selector for Techniques 1–8:'],
          checklist: [
            'Need to map a messy topic? -> Mind Mapping.',
            'Need equal team participation without loudness bias? -> Brainwriting.',
            'Need to improve an existing product or offer? -> SCAMPER.',
            'Need balanced team debate on a risky decision? -> Six Thinking Hats.',
            'Stuck on hidden friction or blind spots? -> Reverse Brainstorming.',
            'Need fast visual/structural variety in 8 minutes? -> Crazy 8s.',
            'Need to trace a clear linear breakdown? -> 5 Whys.',
            'Need to turn a problem into an open creative brief? -> How Might We.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your mastery of Techniques 1–8:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Each of these 8 foundational tools exists for a specific job, mapping, quiet divergence, structured variation, reframing, or balanced critique. Knowing their limits is what makes you strategic.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-2-mindmap-scamper',
          type: 'mind-map',
          title: 'Techniques 1–8: Functional Grouping Map',
          caption: 'Organising the first eight brainstorming tools by what strategic job they perform.',
          textSummary:
            'Mind map branching from Techniques 1–8 into Problem Diagnosis & Reframing (5 Whys, Reverse Brainstorming, How Might We), Solo & Visual Divergence (Mind Mapping, Brainwriting, Crazy 8s), and Structured Transformation & Review (SCAMPER, Six Thinking Hats).',
          centralTopic: 'Brainstorming Techniques 1–8',
          centralDetail: 'Select by job, not habit',
          branches: [
            {
              id: 'br-diag',
              label: 'Diagnosis & Reframing',
              summary: 'Find real friction before ideating',
              children: [
                { id: 'c1', label: '5 Whys', detail: 'Trace linear cause chains' },
                { id: 'c2', label: 'Reverse Brainstorming', detail: 'Find failure modes & invert' },
                { id: 'c3', label: 'How Might We', detail: 'Open, non-prescriptive prompts' },
              ],
            },
            {
              id: 'br-div',
              label: 'Divergence & Mapping',
              summary: 'Expand options without group bias',
              children: [
                { id: 'c4', label: 'Mind Mapping', detail: 'Radial topic exploration' },
                { id: 'c5', label: 'Brainwriting', detail: 'Silent parallel ideation' },
                { id: 'c6', label: 'Crazy 8s', detail: '8 rapid concepts in 8 minutes' },
              ],
            },
            {
              id: 'br-eval',
              label: 'Variation & Evaluation',
              summary: 'Reshape offers & stress-test',
              children: [
                { id: 'c7', label: 'SCAMPER', detail: '7 transformation verbs' },
                { id: 'c8', label: 'Six Thinking Hats', detail: '6 separated review lenses' },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-2-1',
          question: 'What is the main limitation of the 5 Whys technique in complex business problems?',
          selfCheckHint: 'Think about single linear paths vs branching, interacting causes.',
        },
        {
          id: 'kc-2-2-2',
          question: 'Why does a good "How Might We" question avoid naming a specific feature or tactic?',
          selfCheckHint: 'Consider what happens to creative range if the question already assumes the answer.',
        },
        {
          id: 'kc-2-2-3',
          question: 'When is SCAMPER strong, and when is it the wrong tool?',
          selfCheckHint: 'Compare modifying an existing offer vs inventing a fundamentally new category.',
        },
      ],
      assignment: {
        id: 'assign-2-2',
        title: 'Applied 4-Technique Lab (5 Whys, HMW, Reverse, SCAMPER)',
        instructions:
          'Select a real friction point in a business you know (e.g., low client referrals, abandoned online course modules, or slow restaurant weekday lunches) and run four of today’s techniques in sequence.',
        deliverables: [
          '1) 5 Whys trace (identifying at least one limitation where branching could occur).',
          '2) Reverse Brainstorming list (6 ways to worsen the problem + 6 inversions).',
          '3) Two well-crafted How Might We questions (neither too broad nor solution-biased).',
          '4) Full 7-letter SCAMPER table applied to the core offer, plus your choice of the single strongest concept.',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: 'Technique Execution Accuracy',
            weight: 30,
            description: 'Follows the mechanics of all four tools accurately without shortcuts.',
          },
          {
            criterion: 'HMW & Inversion Quality',
            weight: 25,
            description: 'Produces genuinely insightful reframings rather than disguised feature wishes.',
          },
          {
            criterion: 'SCAMPER Originality & Relevance',
            weight: 25,
            description: 'Every letter yields a concrete, commercially plausible idea tied to the friction.',
          },
          {
            criterion: 'Limitation Awareness',
            weight: 20,
            description: 'Explicitly notes where 5 Whys or SCAMPER could mislead without additional research.',
          },
        ],
      },
    },
    {
      slug: 'associative-combinatorial-and-provocation-techniques-9-to-16',
      lessonNumber: '2.3',
      title: 'Associative, Combinatorial & Provocation Techniques (Techniques 9–16)',
      estimatedMinutes: 45,
      objectives: [
        'Master Techniques 9–16: What If, Worst Possible Idea, Random Word Association, Forced Connections, Morphological Analysis, Analogical Thinking, TRIZ fundamentals, and Design Thinking.',
        'Explain each technique’s origin (where established), steps, ideal uses, and limitations.',
        'Use combinatorial matrices and cross-domain analogies to escape obvious industry clichés.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Once you know the basics, your next barrier is escaping "inside-the-box" industry thinking. Techniques 9–16 intentionally jolt your brain out of familiar patterns using provocation, random stimuli, systematic recombination, engineering contradiction resolution, and human-centred iteration.',
            'This lesson covers: What If, Worst Possible Idea, Random Word Association, Forced Connections, Morphological Analysis, Analogical Thinking, TRIZ fundamentals, and Design Thinking.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When every competitor reads the same blogs and copies the same funnels, offers begin to look identical. Associative and combinatorial methods allow you to import proven mechanics from unrelated industries, and resolve trade-offs that competitors assume are impossible (like high personalisation at low cost).',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Here are Techniques 9–16 with their established origins, mechanics, and boundaries:'],
          bullets: [
            '9. What If: Speculative scenario prompts ("What if customers paid only after hitting a milestone?" or "What if delivery took 1 hour instead of 4 weeks?"). Best for challenging fixed business-model norms; limited if ideas remain sci-fi without an economic bridge.',
            '10. Worst Possible Idea: Deliberately inventing terrible, absurd, or unworkable solutions, then extracting why they are terrible or flipping a surprising kernel inside them. Best for lowering perfectionism in blocked teams; limited as a standalone strategy without serious filtering.',
            '11. Random Word Association (lateral thinking tool associated with Edward de Bono): Picking an unrelated noun/verb and forcing connections between its traits and your problem. Best for snapping out of repetitive ruts; limited when teams need data-grounded precision rather than novelty.',
            '12. Forced Connections: Deliberately pairing two unrelated products, services, or concepts ("Netflix + physical therapy" or "Airport lounge + tax accounting") to invent hybrid offers. Best for value-innovation and packaging; limited if the hybrid pleases nobody deeply.',
            '13. Morphological Analysis (developed by astrophysicist Fritz Zwicky): Breaking a problem into independent dimensions/parameters (e.g., Buyer, Pricing Model, Delivery Format, Speed, Risk Reversal), listing options per dimension, and systematically combining rows. Best for discovering overlooked market/offer configurations; limited when dimensions explode into thousands of combinations without filtering.',
            '14. Analogical Thinking: Importing deep structural mechanics, not surface aesthetics, from another field (e.g., SaaS applying aviation pre-flight checklists to client onboarding). Best for solving operational and trust hurdles; limited by false analogies when underlying constraints differ.',
            '15. TRIZ Fundamentals (Theory of Inventive Problem Solving, developed by Genrich Altshuller): Studying contradictions ("improving X worsens Y") and resolving them instead of settling for weak compromises, using principles such as segmentation, prior action, asymmetry, and self-service. Best for product, service-delivery, and operational trade-offs; limited by a steep learning curve if applied dogmatically to pure branding.',
            '16. Design Thinking (evolved from industrial design and popularised through Stanford d.school and IDEO): Iterative human-centred process, Empathise, Define, Ideate, Prototype, Test. Best for solving poorly defined human needs; limited if teams get stuck endlessly empathising and post-it-noting without unit-economics discipline.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Consider how Morphological Analysis works in offer design: list 4 parameters along columns, Target Buyer, Core Deliverable, Delivery Mechanism, Pricing Structure, and put 4 options under each. Reading across different rows instantly produces 4 × 4 × 4 × 4 = 256 structured offer architectures, many of which no competitor sells.',
            'Meanwhile, TRIZ teaches you to stop accepting compromises: if "faster delivery" normally "reduces quality," TRIZ asks how prior preparation (pre-work templates) or segmentation (modular sprints) delivers speed AND high quality simultaneously.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Psychologically, our memory retrieves ideas through associative networks, thinking of "consulting" instantly activates "hourly billing, proposals, PDFs." Random Word Association, Forced Connections, and Worst Possible Idea work by injecting an unexpected stimulus that forces new neural/semantic pathways instead of replaying stale industry defaults.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Zwicky Morphological Box for Offers: Columns = Audience Niche | Core Outcome | Delivery Mode | Pricing Engine | Guarantee Mechanism.',
            '2) TRIZ Contradiction Bridge: State "We want [Desired Improvement], which normally causes [Unwanted Side Effect]." Ask: Can we separate them in time, in space, or by customer tier?',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Techniques 9–16 in everyday, consumer, business, and advanced contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Making chore sharing fairer in a shared apartment (Worst Possible Idea + Analogy).',
              application:
                'Worst idea: "Wait until everyone is furious and argue." Analogy from restaurant kitchens ("closing shift checklist"): a 10-minute Sunday reset roster removes ambiguity.',
            },
            {
              context: 'Consumer Example',
              situation: 'A dog-food brand designs a better travel solution (Forced Connections).',
              application:
                'Forcing "dog food" + "single-serve pour-over coffee pouches" sparks pre-measured compostable meal sachets for weekend hikers.',
            },
            {
              context: 'Business Example',
              situation: 'A bookkeeping firm wants fast client onboarding without sacrificing accuracy (TRIZ Contradiction).',
              application:
                'Instead of compromising accuracy for speed, they apply TRIZ "Prior Action": clients complete a 10-minute automated bank-read-only link during checkout so data syncs BEFORE the kickoff call.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A B2B UX consultancy uses Morphological Analysis to escape custom project bids.',
              application:
                'Mapping Buyer (Series A SaaS) × Deliverable (Checkout Friction Audit) × Format (Recorded teardown + 2-week sprint) × Pricing (Fixed fee + milestone bonus) yields a productised offer that sells in 1 call.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Look at how Forced Connections and Design Thinking can go wrong, or right:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Gimmick Without Value)',
              copy: '"Let’s combine a tax accounting firm with a TikTok dance studio! And let’s spend 3 months doing Design Thinking empathy interviews with no budget model."',
              analysis:
                'Creates an absurd mashup with zero real customer job, and treats Design Thinking as endless research divorced from commercial viability.',
            },
            {
              tier: 'average',
              label: 'Average Application (Surface Analogy)',
              copy: '"What if we became the ‘Uber of lawn care’?"',
              analysis:
                'Vague buzzword analogy that skips whether on-demand pricing, dispatch economics, and quality control actually fit lawn care.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Structural Analogy + Morphological Box)',
              copy: '"Using aviation pre-flight checklists as a structural analogy, and a 4-column Morphological Box, we designed a 48-hour Pre-Launch Security & Billing Readiness Audit for indie SaaS teams before Product Hunt launches."',
              analysis:
                'Borrows a reliable safety mechanism and lands on a crisp, high-need offer configuration.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Mini-exercises for Techniques 9–16:',
            '• What If: Ask "What if our clients got 80% of the outcome in 20% of the time?"',
            '• Worst Possible Idea: Spend 3 minutes designing the most untrustworthy sales page imaginable; list every red flag to eliminate.',
            '• Random Word: Pick "Bridge," "Thermostat," or "Subscription Box" and force 3 offer ideas.',
            '• Forced Connections: Pair your niche with "Hotel Concierge" or "Gym Trainer."',
            '• Morphological Analysis: Build a 4×4 grid for your service and combine 3 unusual rows.',
            '• Analogical Thinking: Borrow 1 trust-building mechanism from medicine or aviation.',
            '• TRIZ: Name 1 trade-off in your delivery ("custom vs fast") and resolve it via templates + modular human review.',
            '• Design Thinking: Shadow 3 real users doing the task before sketching solutions.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these traps:'],
          bullets: [
            'Mistaking surface metaphor ("Uber for X") for deep structural analogy.',
            'Generating 500 Morphological combinations and failing to apply business constraints.',
            'Treating Design Thinking as anti-analytical or anti-profit.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Contradiction & Recombination Routine:'],
          checklist: [
            '1. Name the industry’s sacred compromise (TRIZ contradiction).',
            '2. Map 4–5 structural dimensions in a Morphological Box.',
            '3. Inject 1 cross-domain structural analogy or What-If provocation.',
            '4. Prototype the smallest testable version (Design Thinking) within 7 days.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of Techniques 9–16:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Originality rarely comes from staring harder at competitors. It comes from systematically recombining offer dimensions, resolving hidden trade-offs, and importing proven mechanics from other domains.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-3-morphological-matrix',
          type: 'matrix-grid',
          title: 'Morphological Analysis Grid for Offer Engineering',
          caption: 'Breaking an offer into independent dimensions reveals overlooked combinations.',
          textSummary:
            'Matrix showing four offer dimensions (Target Scope, Delivery Format, Speed/Cadence, Risk/Pricing) across four options each, highlighting an uncrowded combination.',
          xAxisLabel: 'Option Set',
          yAxisLabel: 'Offer Dimension',
          columns: ['Option A (Traditional)', 'Option B (Compressed)', 'Option C (Guided)', 'Option D (Hybrid)'],
          rows: ['1. Problem Scope', '2. Delivery Format', '3. Pricing Model'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Full End-to-End',
              summary: 'Broad transformation over 6–12 months.',
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Single Bottleneck',
              summary: 'Fix one costly leak (e.g. checkout or onboarding).',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 2,
              title: 'Diagnostic Audit',
              summary: 'Scored teardown + prioritised roadmap.',
            },
            {
              rowIndex: 0,
              colIndex: 3,
              title: 'Ongoing Tune-Up',
              summary: 'Quarterly performance calibration.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: '1-on-1 Custom Calls',
              summary: 'High founder hours, low scalability.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Async Loom + Templates',
              summary: 'Fast turnaround without calendar friction.',
            },
            {
              rowIndex: 1,
              colIndex: 2,
              title: 'Cohort Sprint',
              summary: 'Peer accountability + shared templates.',
              highlight: true,
            },
            {
              rowIndex: 1,
              colIndex: 3,
              title: 'Done-With-You Kit',
              summary: 'Software checklist + 2 review checkpoints.',
            },
            {
              rowIndex: 2,
              colIndex: 0,
              title: 'Hourly / Open Retainer',
              summary: 'Punishes speed; creates scope anxiety.',
            },
            {
              rowIndex: 2,
              colIndex: 1,
              title: 'Fixed-Fee Sprint',
              summary: 'Clear cap on price and timeline.',
              highlight: true,
            },
            {
              rowIndex: 2,
              colIndex: 2,
              title: 'Base + Milestone Bonus',
              summary: 'Aligns upside with measurable progress.',
            },
            {
              rowIndex: 2,
              colIndex: 3,
              title: 'Credit-Toward-Core',
              summary: 'Audit fee credited if client upgrades.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-3-1',
          question: 'How does Morphological Analysis help an offer strategist find differentiated concepts?',
          selfCheckHint: 'Think about decomposing an offer into independent parameters and crossing rows.',
        },
        {
          id: 'kc-2-3-2',
          question: 'What core idea sits at the heart of TRIZ problem solving?',
          selfCheckHint: 'Consider how TRIZ treats trade-offs/contradictions vs passive compromises.',
        },
        {
          id: 'kc-2-3-3',
          question: 'Why do Forced Connections or Random Word exercises sometimes fail commercially?',
          selfCheckHint: 'Think about novelty without customer pain or economic viability.',
        },
      ],
      assignment: {
        id: 'assign-2-3',
        title: 'Morphological Box & TRIZ Contradiction Lab',
        instructions:
          'Choose a service or digital product market where offers feel commoditised. Use Morphological Analysis and TRIZ contradiction thinking to invent two non-obvious offer architectures.',
        deliverables: [
          '1) A 4×4 Morphological Matrix (4 dimensions × 4 options each) relevant to that market.',
          '2) Two distinct offer concepts extracted by crossing unusual cells across the matrix.',
          '3) One core industry contradiction ("Improving X usually worsens Y") and a TRIZ-inspired resolution.',
          '4) One structural analogy imported from an unrelated profession (medicine, aviation, hospitality, software, etc.).',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: 'Morphological Matrix Structure',
            weight: 30,
            description: 'Dimensions are truly independent and yield meaningful strategic combinations.',
          },
          {
            criterion: 'TRIZ Contradiction Resolution',
            weight: 30,
            description: 'Solves a real delivery/value trade-off rather than settling for a weak compromise.',
          },
          {
            criterion: 'Structural Analogy Depth',
            weight: 20,
            description: 'Borrows a causal mechanism rather than a superficial buzzword.',
          },
          {
            criterion: 'Commercial Realism',
            weight: 20,
            description: 'Resulting offers make sense for real buyers and margins.',
          },
        ],
      },
    },
    {
      slug: 'analytical-deconstructive-and-strategic-techniques-17-to-24',
      lessonNumber: '2.4',
      title: 'Analytical, Deconstructive & Strategic Ideation Techniques (Techniques 17–24)',
      estimatedMinutes: 45,
      objectives: [
        'Master Techniques 17–24: First-Principles Deconstruction, Attribute Listing, Lotus Blossom, Question Storming, Assumption Reversal, Constraint-Based Thinking, SWOT Brainstorming, and Opportunity Mapping.',
        'Evaluate and validate raw ideas objectively without attachment or group bias.',
        'Select from all 24 brainstorming techniques strategically based on problem type.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'In this final lesson of Module 2, you will master Techniques 17–24: First-Principles Deconstruction, Attribute Listing, Lotus Blossom Technique, Question Storming, Assumption Reversal, Constraint-Based Thinking, SWOT Brainstorming, and Opportunity Mapping.',
            'We will also complete your brainstorming toolkit with objective idea evaluation, how to score, validate, and kill weak ideas cleanly before investing real resources.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Many creative techniques produce inspiring notebooks that never turn into revenue because nobody systematically decomposed product attributes, challenged hidden industry rules, or mapped where commercial opportunity actually lives. Techniques 17–24 bridge creative ideation and hard strategic analysis.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Here are Techniques 17–24 with their origins (where established), steps, uses, and limits:'],
          bullets: [
            '17. First-Principles Deconstruction: Stripping a product, service, or cost structure down to physical/economic essentials and rebuilding without legacy bloat. Best for cutting bloated steps and inventing radically simpler offers; limited when social/emotional norms (not physics) govern why people buy.',
            '18. Attribute Listing (developed by Robert Platt Crawford): Listing every physical, functional, psychological, and commercial attribute of a product/service, then modifying each attribute one by one. Best for granular product/packaging upgrades; limited for whole-market shifts.',
            '19. Lotus Blossom Technique (developed by Yasuo Matsumura): Starting with a central theme surrounded by 8 sub-themes, then expanding each of those 8 into 8 more ideas (up to 64 structured branches). Best for exhaustive systematic exploration of a rich topic; limited by fatigue and filler ideas if forced to fill every petal blindly.',
            '20. Question Storming (Questorming): Generating only questions, never answers, about a problem or customer for 10–15 minutes, then prioritising the most catalytic questions. Best when teams jump to solutions too early or lack clarity on what they don’t know; limited if never followed by research.',
            '21. Assumption Reversal: Listing every taken-for-granted rule in an industry ("Clients must sign 12-month contracts," "You pay before seeing any result") and deliberately inverting each to test viability. Best for disruptive offer design; limited when an assumption exists for valid legal, safety, or unit-economic reasons.',
            '22. Constraint-Based Thinking: Intentionally removing your favourite resource (no ad spend, 48-hour delivery, under $50 price, zero calls) to force inventive architectures. Best for lean founders and differentiated delivery; limited if artificial constraints eliminate real market demand.',
            '23. SWOT Brainstorming (Strengths, Weaknesses, Opportunities, Threats, commonly traced to 1960s corporate planning work at Stanford Research Institute / Albert Humphrey’s team): Mapping internal capabilities against external shifts, then cross-matching (Strength × Opportunity = Attack; Weakness × Threat = Defend). Best for strategic alignment; limited when reduced to a vague laundry list without prioritisation or causal depth.',
            '24. Opportunity Mapping: Visually charting customer journey pains, underserved segments, and competitor weaknesses onto a shared map to spot high-value, low-competition spaces. Best for deciding where to aim ideation before designing an offer; limited by the accuracy of underlying market data.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Consider Objective Idea Validation after running any of the 24 techniques. Never ask "Do I love this idea?" Instead, pass ideas through three filters: (1) Problem Severity & Frequency, does a real buyer lose time, money, or peace of mind over this often? (2) Structural Advantage, does our team or mechanism deliver it noticeably better or clearer than alternatives? (3) Rapid Falsifiability, can we test real buying intent in under 14 days?',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'We suffer from the IKEA Effect (overvaluing ideas simply because we built or brainstormed them) and confirmation bias (searching only for reasons our favourite idea will win).',
            'Question Storming and Assumption Reversal protect against ego attachment by turning statements ("People want X") into open tests ("Under what condition would someone reject X?").',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The 24-Technique Master Map divides all methods into four clusters: (A) Problem & Assumption Exploration (5 Whys, Reverse, HMW, Question Storming, Assumption Reversal, Opportunity Mapping); (B) Parallel & Visual Expansion (Mind Mapping, Brainwriting, Crazy 8s, Lotus Blossom); (C) Variation & Recombination (SCAMPER, Attribute Listing, Morphological Analysis, Forced Connections, Random Word, What If, Worst Possible Idea); (D) Deep Logic & Strategic Critique (First-Principles, Analogical, TRIZ, Design Thinking, Constraint-Based, Six Thinking Hats, SWOT).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Seeing Techniques 17–24 in action:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Planning a home office setup on a tiny $150 budget (Constraint-Based + Attribute Listing).',
              application:
                'Listing attributes (lighting, chair posture, desk height, sound) under a $150 cap prioritises a $35 laptop riser, task lamp, and external keyboard instead of a flashy desk.',
            },
            {
              context: 'Consumer Example',
              situation: 'Reimagining dry-cleaning pickup (Assumption Reversal).',
              application:
                'Industry assumption: "Customers must drive to the shop during 9–6 hours." Reversal: smart locker drop-boxes in apartment lobbies or 24-hour porch pickup bags.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B software agency struggles with 4-week unpaid sales proposals (Question Storming + First Principles).',
              application:
                'Question Storming asks: "Why do prospects expect free specs? What smaller deliverable proves our skill?" First principles yields a paid 5-day Architecture Blueprint credited toward build fees.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A mid-market logistics SaaS runs SWOT Cross-Matching + Opportunity Mapping before annual planning.',
              application:
                'Combining Strength (instant customs API) × Opportunity (new cross-border EU e-commerce rules) isolates a high-margin compliance add-on rather than generic dashboard updates.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare weak vs strategic execution of SWOT and Assumption Reversal:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Static SWOT + Reckless Reversal)',
              copy: '"SWOT: Strength = passionate team. Weakness = low budget. Opportunity = AI is big. And for Assumption Reversal, let’s make our high-touch coaching 100% free forever!"',
              analysis:
                'Vague SWOT bullets lead to zero decisions, and reversing a rule without checking unit economics destroys viability.',
            },
            {
              tier: 'average',
              label: 'Average Application (Attribute Tweaking)',
              copy: '"We listed attributes of our water bottle and changed the lid colour and added a rubber grip."',
              analysis:
                'Incremental polish without checking whether buyers actually care about grip or want leakproof insulated cap mechanics.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Cross-Matched SWOT + Grounded Reversal)',
              copy: '"Industry rule: B2B training requires 2-day offsites. Reversal: micro-drills inside Slack taking 6 minutes/day. Cross-matching our Strength (behavioural copywriters) × Threat (buyer fatigue with long courses) creates a verifiable 30-day team drill subscription."',
              analysis:
                'Connects inverted industry rules directly to verified market fatigue and company strengths.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Mini-exercises for Techniques 17–24:',
            '• First-Principles Deconstruction: Break down a $3,000 service into raw cost & time blocks.',
            '• Attribute Listing: List 12 attributes of your checkout or onboarding and upgrade 3.',
            '• Lotus Blossom: Expand 1 core customer problem into 4 sub-themes × 4 solutions (16 focused petals).',
            '• Question Storming: Write 25 questions about a stalled product with zero answers allowed.',
            '• Assumption Reversal: Invert 5 unwritten rules in your industry; check which 1 is viable.',
            '• Constraint-Based: Design an offer deliverable in 48 hours for under $200.',
            '• SWOT Brainstorming: Force every Strength × Opportunity pair into one concrete action.',
            '• Opportunity Mapping: Plot competitors on Price vs Onboarding Effort to locate empty space.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these traps across Techniques 17–24:'],
          bullets: [
            'Forcing all 64 petals of a Lotus Blossom when half are repetitive filler.',
            'Doing SWOT as a standalone list without pairing Strengths/Weaknesses to Opportunities/Threats.',
            'Skipping validation after Question Storming, admiring smart questions without answering them through research.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Objective Idea Scoring Gate (Convergence Protocol):'],
          checklist: [
            '1. Rate Pain Urgency (1–5): Are buyers actively seeking or losing money over this?',
            '2. Rate Structural Differentiation (1–5): Does it differ in mechanism, not just adjectives?',
            '3. Rate Unit-Economic Viability (1–5): Does margin survive real support & acquisition costs?',
            '4. Rate Validation Speed (1–5): Can real demand be tested in <= 14 days?',
            '5. Kill or shelve any idea scoring under 14/20 before spending build resources.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Review Techniques 17–24 and objective idea evaluation:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Across all 24 techniques, the winning edge is never memorising names, it is matching the right ideation lens to the exact block in front of you, then evaluating ideas without ego.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-4-24-techniques-tree',
          type: 'hierarchy',
          title: 'The Complete 24-Technique Brainstorming Toolkit',
          caption: 'All 24 mandatory techniques organised by strategic purpose across 4 operational tiers.',
          textSummary:
            'Four-tier hierarchy organising all 24 techniques into Problem & Question Discovery, Parallel & Radial Ideation, Combinatorial & Provocation Lenses, and Strategic Deconstruction & Evaluation.',
          levels: [
            {
              id: 'lvl-1',
              rank: 1,
              label: 'Tier 1: Problem, Question & Opportunity Discovery',
              description: 'Use before generating solutions to aim at high-value friction.',
              items: ['5 Whys', 'How Might We', 'Question Storming', 'Opportunity Mapping', 'Reverse Brainstorming'],
            },
            {
              id: 'lvl-2',
              rank: 2,
              label: 'Tier 2: Individual, Visual & Parallel Expansion',
              description: 'Generate wide range without group conformity or anchoring.',
              items: ['Mind Mapping', 'Brainwriting', 'Crazy 8s', 'Lotus Blossom Technique'],
            },
            {
              id: 'lvl-3',
              rank: 3,
              label: 'Tier 3: Recombination, Provocation & Lateral Jumps',
              description: 'Break industry habits and invent new offer structures.',
              items: [
                'SCAMPER',
                'Attribute Listing',
                'Morphological Analysis',
                'Forced Connections',
                'Random Word Association',
                'What If',
                'Worst Possible Idea',
                'Assumption Reversal',
              ],
            },
            {
              id: 'lvl-4',
              rank: 4,
              label: 'Tier 4: Deconstruction, Systems & Strategic Filtering',
              description: 'Resolve trade-offs, respect constraints, and evaluate rigorously.',
              items: [
                'First-Principles Deconstruction',
                'Analogical Thinking',
                'TRIZ fundamentals',
                'Design Thinking',
                'Constraint-Based Thinking',
                'Six Thinking Hats',
                'SWOT Brainstorming',
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-4-1',
          question: 'When is Question Storming more valuable than traditional answer-first brainstorming?',
          selfCheckHint: 'Consider situations with unclear assumptions or premature jumping to solutions.',
        },
        {
          id: 'kc-2-4-2',
          question: 'How do you make SWOT Brainstorming actionable instead of a passive list?',
          selfCheckHint: 'Think about cross-matching internal traits with external conditions.',
        },
        {
          id: 'kc-2-4-3',
          question: 'Why must Assumption Reversal always be checked against legal, safety, and unit-economic reality?',
          selfCheckHint: 'Some conventions are arbitrary; others exist because breaking them breaks the business.',
        },
      ],
      assignment: {
        id: 'assign-2-4',
        title: 'Question Storming, Assumption Reversal & Opportunity Scoring Dossier',
        instructions:
          'Pick an industry you want to build or consult in. Run Question Storming, Assumption Reversal, and SWOT Cross-Matching, then filter your resulting ideas through an objective scoring matrix.',
        deliverables: [
          '1) Question Storming log: 20 unedited questions about customer buying friction, with the top 3 highlighted.',
          '2) Assumption Reversal table: 5 standard industry rules + their inversions + which 2 survive economic sanity checks.',
          '3) Focused SWOT Cross-Match producing 3 concrete strategic moves.',
          '4) Objective Idea Validation Scorecard ranking 4 candidate ideas and explicitly killing the weakest two with reasoning.',
        ],
        minWords: 340,
        rubric: [
          {
            criterion: 'Question Depth & Non-Bias',
            weight: 25,
            description: 'Questions uncover genuine unknowns rather than disguising pre-baked opinions.',
          },
          {
            criterion: 'Economic Grounding of Reversals',
            weight: 25,
            description: 'Separates viable rule-breaking from operationally impossible ideas.',
          },
          {
            criterion: 'SWOT Cross-Match Rigour',
            weight: 25,
            description: 'Produces concrete strategic pairings rather than generic lists.',
          },
          {
            criterion: 'Objective Filtering Discipline',
            weight: 25,
            description: 'Demonstrates willingness to kill weak ideas using transparent criteria.',
          },
        ],
      },
    },
  ],
};
