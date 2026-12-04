import type { Module } from '../../types.ts';

export const module03: Module = {
  slug: 'problem-discovery-opportunity-sizing-and-innovation',
  moduleNumber: 3,
  title: 'Problem Discovery, Opportunity Sizing & Innovation',
  description:
    'Learn to separate merely interesting problems from commercially valuable ones, uncover latent needs and switching bottlenecks, apply Blue Ocean Value Innovation, and test ideas quickly with prototypes and MVPs instead of polishing assumptions in secret.',
  simulation: {
    id: 'sim-m3-opportunity-hunter',
    title: 'The Opportunity Hunter: Independent Florists & Perishable Supply Chains',
    personaRole: 'Venture & Product Strategist exploring opportunities in local floral and gift retail',
    scenarioBrief:
      'You are investigating independent neighbourhood flower shops. Owners complain about 25–30% weekly stem spoilage, last-minute courier chaos on holidays, and razor-thin margins on low-priced bouquets. Meanwhile, corporate offices in the same district buy sterile lobby plants once a year and forget about them.',
    constraints: [
      'Do not propose a generic "AI marketplace app" without proving frequency, severity, and willingness to pay.',
      'Account for switching costs and existing messy workarounds.',
      'Recommend one testable MVP probe achievable in 10 days.',
    ],
    stages: [
      {
        id: 'sim-m3-s1',
        stageTitle: 'Stage 1: Interesting Problem vs. Commercially Valuable Problem',
        situation:
          'You spot three raw frustrations: (A) Florists dislike hand-typing invoice spreadsheets; (B) Florists lose 25% of unsold perishable stems every Thursday; (C) Corporate receptionists dislike arranging dull lobby plants.',
        prompt:
          'Score Problems A, B, and C across Frequency, Severity, Existing Alternatives, Switching Costs, and Willingness to Pay. Which single problem represents the strongest commercial opportunity, and why?',
        selfCheckPoints: [
          'Did you evaluate whether buyers already pay or lose hard cash on each problem?',
          'Did you check switching friction (e.g., changing core accounting spreadsheets carries high anxiety compared to monetising Thursday stem waste)?',
        ],
        debriefNote:
          'Problem A is mild annoyance with high switching friction; Problem B hits gross margin directly every single week (high frequency + direct cash loss) and pairs cleanly with Problem C as an off-peak corporate subscription outlet for Thursday surplus stems.',
      },
      {
        id: 'sim-m3-s2',
        stageTitle: 'Stage 2: Blue Ocean Value Innovation (ERRC)',
        situation:
          'Traditional florists compete on holiday rush discounts and expensive custom arrangements.',
        prompt:
          'Build an Eliminate-Reduce-Raise-Create (ERRC) blueprint turning Thursday surplus stems + nearby offices into a differentiated B2B or B2C offer without inflating delivery labour.',
        selfCheckPoints: [
          'Did you actively Eliminate or Reduce high-cost elements (custom bouquet requests, scattered single-address deliveries)?',
          'Did you pair value creation with lower operational cost?',
        ],
        debriefNote:
          'True Value Innovation drops expensive custom requests and scattered delivery routes (Eliminate/Reduce) while Creating fixed-route Friday Lobby Refresh Subscriptions using stems that would otherwise spoil.',
      },
      {
        id: 'sim-m3-s3',
        stageTitle: 'Stage 3: Lean Concierge MVP',
        situation:
          'You want to test this before building software or signing delivery van leases.',
        prompt:
          'Design a 10-day manual Concierge MVP test with zero software build, specifying exact pass/fail metrics.',
        selfCheckPoints: [
          'Does your MVP test real paid behaviour rather than friendly compliments?',
          'Is there a numeric threshold deciding pivot vs persevere?',
        ],
        debriefNote:
          'Walking into 15 nearby offices with a sample arrangement and pitching a 4-week paid Friday Lobby Refresh trial tests real willingness to pay inside 10 days for under $150 in stems.',
      },
    ],
  },
  lessons: [
    {
      slug: '3-1-problem-discovery-and-commercially-valuable-opportunities',
      lessonNumber: '3.1',
      title: 'Problem Discovery & Commercially Valuable vs. Interesting Problems',
      estimatedMinutes: 45,
      objectives: [
        'Spot latent needs, unspoken desires, operational bottlenecks, behavioural friction, and underserved gaps.',
        'Evaluate opportunities by Frequency, Severity, Willingness to Pay, Alternatives, Switching Costs, and Opportunity Cost.',
        'Distinguish intellectually interesting problems from commercially valuable problems with real Problem-Solution Fit.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Many bright founders build clever solutions to problems nobody actually cares enough to pay to fix. They mistake an "interesting" inconvenience for a commercially valuable opportunity.',
            'In this lesson, you will learn how to hunt for genuine friction in the wild, customer frustrations, unmet and latent needs, messy workarounds, and underserved groups, and score them ruthlessly so you only build offers where demand, urgency, and willingness to pay already exist.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'The hardest lesson in business is that great execution on a weak problem still fails. Solving a painful, frequent, expensive problem for buyers who have money and weak alternatives makes offer creation and sales ten times easier.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Every strong opportunity sits at the intersection of these core factors:'],
          bullets: [
            'Problem Discovery, Definition & Framing: Observing raw friction, narrowing exactly WHO suffers it and WHEN, and framing it around the underlying bottleneck rather than a pet feature.',
            'Unmet vs. Latent Needs & Unspoken Desires: Unmet needs are pains people openly complain about; Latent needs are frictions people accept as "just how life works" until shown a better path; Unspoken desires include status, peace of mind, or avoiding embarrassment.',
            'Inefficiencies, Bottlenecks & Behavioural Friction: Wasted wait time, manual re-typing, confusing handoffs, or steps that trigger procrastination.',
            'Problem Frequency & Severity: Mild rare annoyances rarely trigger purchases; frequent OR high-severity pains drive real budgets.',
            'Willingness to Pay & Existing Alternatives: What buyers currently spend in cash, staff hours, or headaches, including "doing nothing" or spreadsheets.',
            'Switching Costs & Opportunity Cost: Financial penalties, data migration effort, learning curve, and political risk of leaving an old habit, plus what else you give up by chasing this problem.',
            'Problem-Solution Fit: Verified proof that your specific mechanism relieves a high-priority pain better than existing alternatives.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Problem discovery works best through friction hunting, not desk speculation. Watch where customers build ugly workarounds (sticky notes on monitors, double spreadsheets, hiring temp assistants for manual checks), read 2-star and 3-star reviews of incumbents, and track complaints inside customer support logs.',
            'Next, test commercial viability with five filters: (1) Is it urgent or frequent? (2) Does solving it save money, make money, save meaningful time, or eliminate acute anxiety? (3) Do sufferers actually control budget? (4) How painful is switching from their current workaround? (5) Are they already paying for imperfect substitutes?',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'People regularly tell interviewers "Oh, I hate that!" about mild inconveniences (parking, messy inboxes, small fees) yet spend zero dollars fixing them. Why? Because switching costs feel immediate while mild discomfort stays tolerable, status quo wins by default.',
            'Commercially valuable problems cross an "action threshold": either cumulative frequency wears people down or an acute trigger event (a lost client, an audit warning, a wedding deadline, a medical scare) forces action right now.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the Commercial Problem Scorecard (Frequency × Severity × Willingness to Pay ÷ Switching Friction) alongside Demand Signals (existing spend, active workarounds, and search/complaint volume).',
            'If buyers spend $0 today on workarounds or alternatives, treat the market cautiously: you may face expensive category education rather than ready demand.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Compare interesting vs. commercially valuable problems across four contexts:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Forgetting which groceries sit at the back of the fridge versus avoiding urgent dinner chaos at 6:30pm.',
              application:
                'Smart fridge barcode scanners sound interesting (high effort to scan every apple); 15-minute prepped weeknight meal kits hit high-frequency evening stress.',
            },
            {
              context: 'Consumer example',
              situation: 'Language learners say they want "cultural fluency" (vague) versus passing a mandatory visa/job language exam in 60 days (urgent, severe, deadline-driven).',
              application:
                'Exam prep carries clear urgency, measurable pass/fail stakes, and much higher willingness to pay.',
            },
            {
              context: 'Business example',
              situation: 'Small plumbing contractors dislike ugly PDF invoices versus losing $40,000/year in missed follow-up quotes and slow collections.',
              application:
                'Pretty invoice templates are an interesting cosmetic problem; automated quote follow-up + instant deposit links directly unlock trapped revenue.',
            },
            {
              context: 'Advanced professional example',
              situation: 'An AI startup debates building meeting summaries for everyone vs. automated regulatory adverse-event triage for clinical trial teams.',
              application:
                'Generic meeting summaries face brutal free substitutes and low switching urgency; clinical triage eliminates severe compliance penalties and expensive manual medical-writer bottlenecks.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Contrast three problem-selection decisions:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Vitamin Without Pain or Budget',
              context: 'Validating a new B2C app idea.',
              copy: '"Friends say an app that tracks how many nice compliments you gave this week sounds adorable! Everyone needs kindness, so the market is billions."',
              analysis:
                'Interesting idea with zero acute pain, zero existing spend, and high manual logging effort.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Real Pain, Wrong Buyer Economics',
              context: 'Validating a productivity tool.',
              copy: '"College students complain nonstop about messy group-project scheduling, let us charge $29/month for a student collaboration suite."',
              analysis:
                'Identifies genuine frustration, yet targets a budget-constrained segment with free substitutes (WhatsApp/Google Docs) and high churn.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Pain + Existing Spend + Clear Switching Edge',
              context: 'Validating a scheduling workflow tool.',
              copy: '"Independent physical therapy clinics pay receptionists 12 hours/week manually chasing missed appointment reschedules, losing ~$300 per empty slot. Our automated SMS backfill + waitlist offer costs $149/month and integrates without changing their core EHR."',
              analysis:
                'Pins down high frequency, quantifiable lost cash, existing budget, and low switching friction.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Before writing a single landing-page word, complete a Problem Evidence Sheet: list 5 verbatim complaints, 3 current workarounds costing time or money, switching costs buyers fear, and why your target segment has active budget.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these classic opportunity errors:'],
          bullets: [
            'Assuming "everyone has this problem" equals "anyone will pay to solve it."',
            'Ignoring Opportunity Cost: picking a $2k/month side-problem instead of focusing on a $50k bottleneck.',
            'Underestimating Switching Costs: expecting busy teams to abandon familiar spreadsheets overnight.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the 6-Filter Problem Worthiness Gate:'],
          checklist: [
            '1. Observable Pain: Can you cite 5+ real examples or workarounds (not your opinion)?',
            '2. Frequency or Severity: Does it hurt weekly OR carry severe stakes when it hits?',
            '3. Existing Spend: Are buyers already paying money or staff hours on imperfect alternatives?',
            '4. Buyer Authority & Budget: Can the sufferer actually approve payment?',
            '5. Manageable Switching Cost: Can they adopt your fix without tearing up core workflows?',
            '6. Opportunity Cost Check: Is this the highest-value problem your skills can solve right now?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify how well you separate interesting puzzles from profitable problems.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Interesting problems win applause; commercially valuable problems, frequent or severe pains paired with budget, weak alternatives, and manageable switching costs, build durable businesses.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-3-1-matrix',
          type: 'matrix-grid',
          title: 'Interesting vs. Commercially Valuable Problem Matrix',
          caption: 'High severity/frequency paired with active willingness to pay separates real opportunities from polite distractions.',
          textSummary:
            'Problems with low urgency and low willingness to pay are hobby distractions; frequent mild annoyances face switching inertia; high-severity problems with existing budgets and weak substitutes represent prime commercial opportunities.',
          xAxisLabel: 'Willingness to Pay & Budget Control',
          yAxisLabel: 'Pain Frequency / Severity',
          columns: ['Low WTP / Free Substitutes', 'High WTP / Existing Spend'],
          rows: ['Low Severity / Rare', 'High Frequency or High Severity'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Polite Mirage',
              summary: 'Cute concepts people praise verbally yet ignore in real life.',
              action: 'Reject early.',
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Gift / Impulse Niche',
              summary: 'Occasional nice-to-have bought seasonally or as a status treat.',
              action: 'Requires low CAC & strong emotional framing.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Frustrating Trap',
              summary: 'Real complaints (e.g. students, casual hobbyists) but thin budgets & free workarounds.',
              action: 'Re-target a higher-stakes buyer or monetise via B2B.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Prime Commercial Opportunity',
              summary: 'Urgent bottleneck costing real money, time, or compliance risk with active spend.',
              action: 'Prioritise for Problem-Solution Fit testing.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-1-1',
          question: 'Why are ugly customer workarounds (like messy manual spreadsheets) often stronger demand signals than enthusiastic interview compliments?',
          selfCheckHint:
            'Workarounds prove people are already investing real time and energy trying to solve the pain today, whereas compliments cost zero effort.',
        },
        {
          id: 'kc-3-1-2',
          question: 'How can a real, painful problem still fail commercially?',
          selfCheckHint:
            'If sufferers lack budget/authority, have acceptable free substitutes, or face prohibitive switching costs (data migration, retraining, social risk).',
        },
        {
          id: 'kc-3-1-3',
          question: 'What is the difference between an unmet need and a latent need?',
          selfCheckHint:
            'An unmet need is consciously felt and complained about; a latent need is a hidden friction people tolerate without realising a better way is possible.',
        },
      ],
      assignment: {
        id: 'assign-3-1',
        title: '10-Problem Industry Friction Audit & Viability Scoring',
        instructions:
          'Select one specific industry (e.g., independent cafés, dental clinics, remote software teams, residential contractors). Identify 10 real operational bottlenecks, customer complaints, or latent frictions. Score the top 4 across Frequency, Severity, Existing Alternatives, Switching Costs, and Willingness to Pay, then explain clearly which 1 is commercially strongest and which 1 is an "interesting trap" to avoid.',
        deliverables: [
          '10 concrete industry frictions grounded in realistic workflows.',
          'Structured 5-factor comparison of top 4 candidates.',
          'Winner selection + explicit critique of one attractive-sounding commercial trap.',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Specificity of Friction Discovery',
            weight: 30,
            description: 'Captures concrete bottlenecks and workarounds rather than broad generic clichés.',
          },
          {
            criterion: 'Commercial Scoring Rigour',
            weight: 40,
            description: 'Accurately weighs WTP, alternatives, switching cost, and opportunity cost.',
          },
          {
            criterion: 'Trap Detection',
            weight: 30,
            description: 'Explains clearly why an interesting-looking problem fails commercial filters.',
          },
        ],
      },
    },
    {
      slug: '3-2-innovation-types-blue-ocean-and-value-innovation',
      lessonNumber: '3.2',
      title: 'Innovation Types, Blue Ocean Strategy & Value Innovation',
      estimatedMinutes: 45,
      objectives: [
        'Distinguish incremental, disruptive, business-model, product, service, process, and experience innovation.',
        'Apply Blue Ocean Strategy and Value Innovation (ERRC Grid) to create genuine competitive differentiation.',
        'Diagnose adoption barriers before assuming a technically superior innovation will automatically sell.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most people hear "innovation" and picture lab coats or inventing a brand-new gadget. In business, inventing technology is only one type, and often the riskiest. Often the biggest breakthroughs come from changing how an existing product is packaged, priced, delivered, or experienced.',
            'In this lesson, you will explore the major types of innovation, learn how Blue Ocean Strategy creates uncontested market space through Value Innovation, and see why real adoption barriers trip up even brilliant concepts.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Compete head-to-head on the exact same metrics as massive incumbents, same features, same pricing model, same sales pitch, and you end up bleeding cash in a Red Ocean price war. Understanding different innovation levers lets a smaller or sharper business differentiate meaningfully without needing billions in R&D.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Recognise the full palette of commercial innovation:'],
          bullets: [
            'Incremental vs. Disruptive Innovation: Incremental improves performance along existing metrics for current customers; Disruptive (Clayton Christensen’s specific theory) typically enters with simpler, cheaper, or more accessible solutions for overlooked/low-end buyers before climbing upmarket, not just any noisy startup.',
            'Product vs. Service vs. Process vs. Experience vs. Business-Model Innovation: Innovating WHAT you sell, HOW you serve, HOW operations cut waste, HOW buying/usage feels, or HOW you charge and capture margin.',
            'Creative Recombination & Idea Synthesis: Combining proven elements from two domains into a superior concept.',
            'Blue Ocean Strategy & Value Innovation (Kim & Mauborgne): Breaking the value-cost trade-off, simultaneously lowering costs on over-served bloat while raising value on neglected buyer priorities.',
            'Competitive Differentiation: Meaningful structural difference buyers notice and value, not cosmetic slogan swaps.',
            'Adoption Barriers: Habit, switching effort, regulatory uncertainty, compatibility fears, and social proof gaps slowing uptake even for objectively better ideas.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'To run Blue Ocean Value Innovation, sketch the Strategy Canvas of your industry: list the 6–8 factors every competitor boasts about (e.g., for traditional gyms: annual contracts, huge machine floors, juice bars, 50 class times). Ask buyers which factors they actually resent paying for versus what silently stresses them out.',
            'Then apply the Four Actions Framework (ERRC): Eliminate factors competitors compete on that buyers ignore; Reduce bloated features below standard; Raise core pain-relieving quality; Create an unoffered element that solves hidden friction. Notice the discipline: if you only Raise and Create, costs skyrocket and you build an overpriced luxury toy.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Incumbents stay trapped in Red Oceans because of institutional habit and Status Quo Bias: their sales teams, dashboards, and bonuses are calibrated around existing metrics ("more features, bigger retainers"). Meanwhile, customers suffer from "overshoot", paying for complexity they never use.',
            'Value Innovation succeeds psychologically because removing unwanted complexity lowers buyer Cognitive Load and anxiety at the exact same moment it lowers your delivery cost.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Pair the ERRC Grid (Eliminate–Reduce–Raise–Create) with Doblin’s broader view of multi-lever innovation (Configuration/Business Model, Offering/Product, Experience/Channel) so you never assume innovation means "build new software."',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See multi-type innovation and Value Innovation across four tiers:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Public libraries adding seed libraries and tool-lending lockers.',
              application:
                'Experience and service innovation using existing physical space and check-out systems to serve new neighbourhood needs without huge capital cost.',
            },
            {
              context: 'Consumer example',
              situation: 'Budget boutique fitness studios vs. mega-gyms.',
              application:
                'Eliminated pools, childcare, and unused free-weight rows; Raised lighting/music coaching energy or hyper-focused 30-minute circuit efficiency.',
            },
            {
              context: 'Business example',
              situation: 'A traditional graphic design agency shifting to flat-rate async request subscriptions.',
              application:
                'Business-model & process innovation: Eliminated endless status meetings and custom scoping proposals; Created predictable 48-hour queue turnaround.',
            },
            {
              context: 'Advanced professional example',
              situation: 'An industrial air-compressor manufacturer selling "compressed air per cubic foot delivered" instead of selling heavy $80,000 machines.',
              application:
                'Business-model innovation removes client capital-expenditure friction and aligns manufacturer incentives around uptime and energy efficiency.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three attempts at differentiating an online accounting service:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Cosmetic Wordplay',
              context: 'Bookkeeping firm entering a crowded city market.',
              copy: '"We are not accountants, we are Financial Prosperity Architects! Same hourly billing, just cooler branding."',
              analysis:
                'Pure wording cosmetics with zero process, pricing, or buyer-experience innovation.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Bloated Feature Stacking',
              context: 'Bookkeeping firm entering a crowded city market.',
              copy: '"We include everything competitors offer PLUS weekly coaching calls, custom AI dashboards, and 24/7 WhatsApp access for the same price."',
              analysis:
                'Only Raises and Creates without Eliminating or Reducing, crushes delivery margins and burns out staff.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Disciplined ERRC Value Innovation',
              context: 'Bookkeeping firm serving e-commerce Shopify brands.',
              copy: '"Eliminate: generic quarterly meetings and confusing multi-page PDF packs. Reduce: manual receipt chasing via automated rules. Raise: inventory-COGS accuracy and payout reconciliation. Create: a 5-minute weekly Cash & Margin Pulse Loom every Monday morning."',
              analysis:
                'Cuts low-value legacy labour while elevating the exact clarity e-commerce founders crave.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Before designing any new product or service, pick at least two non-product innovation levers (pricing model, onboarding speed, delivery workflow, or customer experience) where competitors are lazy. Often process + business-model tweaks beat expensive product rebuilds.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these innovation traps:'],
          bullets: [
            'Calling any flashy startup "disruptive" when it actually targets luxury buyers at higher prices (sustaining upmarket, not disruption).',
            'Forgetting Eliminate and Reduce inside ERRC, creating an unsustainable kitchen-sink offer.',
            'Ignoring adoption barriers, even great innovations fail if buyers must learn complex new habits overnight.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the Value Innovation & Adoption Check:'],
          checklist: [
            '1. List 6 standard factors every competitor in your category competes on.',
            '2. Identify 2 factors buyers barely value (Eliminate/Reduce) to free up margin and focus.',
            '3. Identify 2 painful neglected frictions (Raise/Create) where a clear shift delights buyers.',
            '4. Name the top 2 adoption barriers (habit, trust, switching) and add a bridge to lower them.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of innovation categories and Value Innovation.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Real innovation rarely requires inventing sci-fi technology. By eliminating industry bloat and redesigning business models, processes, or experiences around neglected buyer frictions, you create meaningful differentiation with healthier margins.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-3-2-errc',
          type: 'framework-diagram',
          title: 'Blue Ocean ERRC Grid: Breaking the Value-Cost Trade-Off',
          caption: 'Value Innovation works only when Eliminate and Reduce pay for Raise and Create.',
          textSummary:
            'Eliminate over-served industry habits; Reduce bloated delivery steps; Raise clarity and speed on high-pain drivers; Create new friction-free mechanisms never offered together before.',
          frameworkName: 'ERRC Four Actions Framework',
          layout: 'quadrant',
          parts: [
            {
              id: 'errc-e',
              code: 'E',
              label: 'Eliminate',
              purpose: 'Drop industry-standard elements buyers ignore or secretly resent.',
              promptQuestion: 'What do rivals spend time/money on that delivers near-zero buyer value?',
              example: 'Eliminate bloated 40-page strategy decks nobody reads.',
            },
            {
              id: 'errc-r',
              code: 'R',
              label: 'Reduce',
              purpose: 'Scale down over-engineered features well below industry norm.',
              promptQuestion: 'Where are competitors over-delivering complexity?',
              example: 'Reduce multi-hour kickoff calls to a 15-min async intake.',
            },
            {
              id: 'errc-ra',
              code: 'R+',
              label: 'Raise',
              purpose: 'Push key buyer value drivers clearly above market norms.',
              promptQuestion: 'Which 1–2 pains directly drive switching and referrals?',
              example: 'Raise turnaround speed and transparent milestone visibility.',
            },
            {
              id: 'errc-c',
              code: 'C',
              label: 'Create',
              purpose: 'Introduce a mechanism solving an ignored latent friction.',
              promptQuestion: 'What helpful element has the category never packaged cleanly?',
              example: 'Create a 48-hour diagnostic sprint credited toward full implementation.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-2-1',
          question: 'Why does Blue Ocean Strategy fail if a team fills out "Raise" and "Create" while leaving "Eliminate" and "Reduce" empty?',
          selfCheckHint:
            'Raising and creating without eliminating/reducing balloons cost and complexity, ruining margins and inflating buyer price instead of achieving Value Innovation.',
        },
        {
          id: 'kc-3-2-2',
          question: 'How does Business-Model Innovation differ from Product Innovation?',
          selfCheckHint:
            'Product innovation changes what the item does; business-model innovation changes how value is packaged, delivered, or monetised (e.g., usage/outcome pricing instead of upfront hardware purchase).',
        },
        {
          id: 'kc-3-2-3',
          question: 'Why do technically superior innovations still stall when facing Adoption Barriers?',
          selfCheckHint:
            'Buyers weigh switching effort, retraining time, compatibility with current habits, and performance risk, if those exceed perceived near-term benefit, status quo wins.',
        },
      ],
      assignment: {
        id: 'assign-3-2',
        title: 'ERRC Value Innovation Blueprint & Adoption Barrier Plan',
        instructions:
          'Choose a crowded Red-Ocean category (e.g., local gyms, SEO agencies, pet grooming, SaaS project management, or wedding planning). Map 6 standard factors competitors fight over, build a full 4-quadrant ERRC Grid (at least 2 concrete changes per quadrant), specify which innovation types you are combining (process, business model, experience, service), and identify the 2 biggest adoption barriers your new offer would face plus how to lower them.',
        deliverables: [
          '6 standard Red-Ocean competitor assumptions.',
          'Complete ERRC Grid with margin-protecting cuts and high-value additions.',
          'Adoption barrier analysis and mitigation steps.',
        ],
        minWords: 270,
        rubric: [
          {
            criterion: 'ERRC Discipline (Value + Cost Balance)',
            weight: 40,
            description: 'Genuinely eliminates/reduces costly habits rather than merely piling on extra features.',
          },
          {
            criterion: 'Differentiation Strength',
            weight: 30,
            description: 'Produces structural differentiation rather than cosmetic slogan changes.',
          },
          {
            criterion: 'Adoption Realism',
            weight: 30,
            description: 'Anticipates habit/switching barriers and designs credible entry bridges.',
          },
        ],
      },
    },
    {
      slug: '3-3-lean-startup-prototypes-and-testable-mvps',
      lessonNumber: '3.3',
      title: 'Lean Startup, Prototypes & Testable MVPs',
      estimatedMinutes: 40,
      objectives: [
        'Apply Lean Startup Build–Measure–Learn cycles and human-centred prototyping to test assumptions quickly.',
        'Distinguish a genuine Minimum Viable Product (MVP) from a sloppy, broken half-product.',
        'Manage innovation risks and test Product-Market Fit signals before spending months building.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'One of the costliest mistakes in business is spending four months perfecting logos, websites, software code, or studio setups before finding out whether real people will pay for the core promise. The Lean Startup approach flips that around: treat every part of a new offer as an unproven guess, and test the riskiest guess as cheaply and honestly as possible first.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Polishing an unvalidated assumption feels productive, it keeps you busy and safe from rejection. Yet market silence after a big launch hurts far worse. Testing rough concepts and manual MVPs early saves months of wasted cash and lets real customer friction shape the final offer.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Keep these validation concepts sharp:'],
          bullets: [
            'Lean Startup & Build–Measure–Learn (Eric Ries): Turning risky business ideas into testable hypotheses, building the smallest experiment to learn, measuring real action, and deciding whether to iterate or pivot.',
            'Minimum Viable Product (MVP): The smallest version of an offer that delivers genuine core value to early adopters while testing demand, NOT a broken, buggy product.',
            'Concierge & Wizard-of-Oz Prototypes: Delivering the promised outcome manually behind the scenes first (concierge) to learn what customers actually need before automating anything.',
            'Concept Testing: Showing target buyers concrete offer sheets, mockups, or clickable wireframes to spot confusion and objection triggers early.',
            'Innovation Risks (Desirability, Feasibility, Viability, Trust): Will they want it? Can we deliver it? Does unit math work? Will they trust us enough to try?',
            'Product-Market Fit Fundamentals: When a specific market segment consistently buys, uses, renews, and pulls the product out of your hands without artificial bribes.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Start by ranking your riskiest assumptions: usually Desirability ("Do people care enough to act?") comes before technical automation. Next, pick the lightest prototype that still tests real behaviour: a 1-page offer summary sent to 15 prospects, a clickable Figma screen, or a manual concierge pilot for 5 paying beta users.',
            'Measure real commitment, calendar bookings, deposits, repeat usage, not polite praise. After 10–14 days, compare results against your pre-set learning goal and decide: tweak positioning, fix delivery friction, or pivot segment/problem.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Why do founders resist rough prototypes? Ego protection and Sunk Cost attachment. Showing an early rough 1-page offer risks hearing "No" today, whereas hiding in Figma or code for three months protects the comforting fantasy that everyone will love it.',
            'Paradoxically, buyers respect simple clarity far more than bloated polish: if a 1-page manual version cannot excite 5 buyers, adding custom animations will not rescue it.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the Assumption-First Test Ladder: List 4 Risk Dimensions (Desirability, Viability, Feasibility, Trust) -> Pick the single riskiest assumption -> Choose cheapest test format (Concept Sheet -> Pretotype/Pre-sale -> Concierge MVP -> Automated Build).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See lean prototyping and MVP testing across four contexts:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Thinking about starting a weekend sourdough micro-bakery.',
              application:
                'Instead of leasing a commercial kitchen, bake 12 loaves in your home/shared kitchen and sell pre-orders to neighbours via a simple order sheet for 3 Saturdays to measure repeat re-orders.',
            },
            {
              context: 'Consumer example',
              situation: 'Designing a guided physical recovery kit for desk workers.',
              application:
                'Test a hand-assembled box of existing tools plus printed QR video links with 15 paying buyers before commissioning custom injection-molded hardware.',
            },
            {
              context: 'Business example',
              situation: 'An agency considering building an automated reporting SaaS.',
              application:
                'Deliver the exact report manually every Friday via Notion + Loom to 8 paying clients at $149/month first, discovering which 3 metrics clients actually open before writing software.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A logistics firm testing an AI freight-claim recovery workflow.',
              application:
                'Runs a human-in-the-loop Concierge MVP on 200 real historic invoices for 2 enterprise pilots on a contingent recovery fee, proving accuracy and payout timing before investing $300k in API integrations.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three approaches to launching a new nutrition meal-planning offer:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  6-Month Blind Build',
              context: 'New personalised meal-planning service.',
              copy: '"We hired developers for $45,000 to build an iOS app, meal database, and grocery API before talking to a single paying user."',
              analysis:
                'Tests zero Desirability or Viability assumptions upfront; huge cash burn before validating retention.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Broken "MVP" Excuse',
              context: 'New personalised meal-planning service.',
              copy: '"We launched an app quickly, half the buttons crash and recipes mismatch allergies, because it is just an MVP!"',
              analysis:
                'Confuses "minimum viable" with broken and unsafe; destroys early trust.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Concierge MVP Delivering Real Outcome',
              context: 'New personalised meal-planning service.',
              copy: '"Sold a 4-week WhatsApp + PDF Concierge Pilot for $49 to 15 busy parents: every Sunday we personally send a 5-meal plan + consolidated grocery list and check Friday completion. Proves willingness to pay AND uncovers which recipes kids actually eat before building any app."',
              analysis:
                'Delivers real, high-quality value manually while validating pricing, retention, and hidden workflow realities in weeks.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'For any new offer idea you generate, write down a "7-Day Concierge Version": how could you deliver the exact promised outcome manually to 3–5 paying buyers next week using tools you already own (Google Docs, Loom, Stripe link, email)?',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these MVP and testing mistakes:'],
          bullets: [
            'Shipping sloppy, untrustworthy quality and calling it "lean."',
            'Testing with friends or free users who never reveal true willingness to pay.',
            'Building automated dashboards before manually confirming what insights customers actually use.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the 5-Step Assumption-to-MVP Protocol:'],
          checklist: [
            '1. Name the single assumption that would kill the offer if false (usually Desirability or WTP).',
            '2. Strip away automation, branding, and custom tech, keep only the core outcome delivery.',
            '3. Pick a clean Concierge or Concept test deliverable inside 7–14 days.',
            '4. Set a concrete success threshold BEFORE launching (e.g., 5 paid pilots or 35% Week-4 retention).',
            '5. Review evidence honestly: Persevere, Refine Scope, or Pivot.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your understanding of prototypes, MVPs, and risk testing.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'An MVP is not a broken version of your final product, it is the fastest, cleanest way to deliver real core value and test your riskiest commercial assumption before spending months polishing guesses.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-3-3-bml',
          type: 'flowchart',
          title: 'Assumption-Led Build–Measure–Learn Loop',
          caption: 'Start from the riskiest unproven assumption, not from whatever is easiest to build.',
          textSummary:
            'Identify riskiest assumption -> Design smallest honest test (Concept sheet, Pretotype, or Concierge MVP) -> Measure real buyer action against pre-set criteria -> Decide whether to Persevere, Iterate, or Pivot.',
          direction: 'horizontal',
          nodes: [
            { id: 'n1', label: '1. Riskiest Assumption', detail: 'Desirability, WTP, or Retention', kind: 'start' },
            { id: 'n2', label: '2. Concierge / Prototype', detail: 'Manual delivery or 1-page offer', kind: 'process' },
            { id: 'n3', label: '3. Real Behaviour Metric', detail: 'Deposits, usage, renewals', kind: 'decision' },
            { id: 'n4', label: '4. Persevere or Pivot', detail: 'Keep, refine, or change path', kind: 'outcome' },
          ],
          edges: [
            { from: 'n1', to: 'n2', label: 'Smallest test' },
            { from: 'n2', to: 'n3', label: '7–14 days' },
            { from: 'n3', to: 'n4', label: 'Compare vs threshold' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-3-3-1',
          question: 'Why is a manual Concierge MVP often better than building a rough software beta first?',
          selfCheckHint:
            'A concierge test validates willingness to pay and lets you observe hidden customer nuances firsthand in days, before sinking money into code.',
        },
        {
          id: 'kc-3-3-2',
          question: 'What separates a legitimate MVP from releasing a sloppy, frustrating product?',
          selfCheckHint:
            'A true MVP narrows SCOPE to one core outcome while keeping reliability and trust intact; a sloppy product keeps bloated scope with broken execution.',
        },
        {
          id: 'kc-3-3-3',
          question: 'What are the four core innovation risks you must balance before scaling?',
          selfCheckHint:
            'Desirability (do buyers want it?), Feasibility (can we deliver it?), Viability (do margins/economics work?), and Trust (do buyers believe us safely?).',
        },
      ],
      assignment: {
        id: 'assign-3-3',
        title: '7-Day Concierge MVP & Risk Test Plan',
        instructions:
          'Take one product or service idea (yours or an existing concept like an AI study coach, B2B payroll audit, or local meal-prep box). Identify the single riskiest assumption across Desirability, Feasibility, Viability, and Trust. Design a 7-day zero-code Concierge MVP delivering the core promise manually to 5–10 real buyers, including pricing, exact delivery steps, and an explicit numeric pass/fail rule.',
        deliverables: [
          'Risk audit ranking all 4 risk types.',
          '7-day Concierge MVP blueprint (manual delivery, tools, pricing).',
          'Pre-committed numeric pass/fail decision rule.',
        ],
        minWords: 260,
        rubric: [
          {
            criterion: 'Risk Isolation',
            weight: 30,
            description: 'Correctly pinpoints the riskiest unproven commercial assumption.',
          },
          {
            criterion: 'Concierge Simplicity & Quality',
            weight: 40,
            description: 'Delivers genuine core outcome manually inside 7 days without sacrificing buyer trust.',
          },
          {
            criterion: 'Decision Discipline',
            weight: 30,
            description: 'Sets clear behaviour-based pass/fail metrics rather than vague compliments.',
          },
        ],
      },
    },
  ],
};
