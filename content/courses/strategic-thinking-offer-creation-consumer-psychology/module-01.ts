import type { Module } from '../../types.ts';

export const module01: Module = {
  slug: 'foundations-of-clear-and-strategic-thinking',
  moduleNumber: 1,
  title: 'Foundations of Clear & Strategic Thinking',
  description:
    'Rebuild your independent thinking operating system from the ground up: master critical, creative, analytical, first-principles, second-order, systems, and logical reasoning modes, and learn how to diagnose root causes instead of chasing surface symptoms.',
  simulation: {
    id: 'sim-m1-root-cause-diagnostician',
    title: 'The Root-Cause Diagnostician',
    personaRole: 'Independent Growth & Strategy Advisor',
    scenarioBrief:
      'A B2B accounting software company ("LedgerFlow") has noticed a 28% drop in trial-to-paid conversion over the past 90 days, alongside a spike in 14-day refund requests. The founder believes they need a cheaper starter tier and flashier landing page copy. You have access only to basic operational clues.',
    constraints: [
      'Do not accept the founder’s initial diagnosis without testing it.',
      'Separate observable symptoms from underlying root causes.',
      'Identify at least two second-order consequences of cutting prices prematurely.',
      'Use deductive, inductive, or abductive reasoning explicitly to justify your diagnostic questions.',
    ],
    stages: [
      {
        id: 'sim-m1-stage-1',
        stageTitle: 'Stage 1: Separating Symptoms from Problems',
        situation:
          'LedgerFlow’s data shows trial signups are actually UP 15% because of a new LinkedIn ad campaign targeting "freelance designers." Meanwhile, onboarding completion fell from 62% to 31%, and support tickets asking "How do I connect PayPal invoices?" tripled.',
        prompt:
          'List what is a symptom versus what might be the root cause. What assumptions in the founder’s "lower the price" idea are contradicted by these clues?',
        selfCheckPoints: [
          'Did you classify the 28% conversion drop and refund spike as symptoms rather than root causes?',
          'Did you notice the audience-product mismatch (freelance designers vs accounting software built for agencies)?',
          'Did you identify the onboarding/activation breakdown (PayPal invoice confusion) as a potential causal factor?',
        ],
        debriefNote:
          'A drop in conversion is rarely a pricing problem by itself; here, a new ad campaign changed the incoming audience mix (freelance designers with simpler needs and different tools) while onboarding stayed calibrated for multi-person agencies. Cutting price would attract even more mismatched signups without fixing activation.',
      },
      {
        id: 'sim-m1-stage-2',
        stageTitle: 'Stage 2: First-Principles & Second-Order Thinking',
        situation:
          'The VP of Sales still insists: "If we offer a $9/month freelancer plan right now, conversion will bounce back this month."',
        prompt:
          'Break down the core requirements of a healthy SaaS business from first principles, then trace the 1st-order and 2nd-order effects of launching a $9/month plan for mismatched users.',
        selfCheckPoints: [
          'Did you trace 1st-order effects (short-term signup/conversion bump) AND 2nd-order effects (support overload, higher churn, product roadmap dilution, brand repositioning)?',
          'Did you use systems thinking to see how Acquisition (ads), Onboarding (activation), and Pricing interact?',
        ],
        debriefNote:
          'First-order thinking asks "What happens right away?" Second-order thinking asks "And then what?" A $9 plan might raise conversion this month while crushing contribution margin, flooding support with PayPal-only freelancers, and starving the core agency roadmap.',
      },
      {
        id: 'sim-m1-stage-3',
        stageTitle: 'Stage 3: Choosing the Thinking Mode & Diagnostic Plan',
        situation:
          'You have one 45-minute meeting with the founder to propose an evidence-based diagnostic plan before any offer or price changes are made.',
        prompt:
          'Recommend the exact sequence of thinking modes (analytical, abductive, systems, critical) and the 3 highest-leverage diagnostic checks you would run first.',
        selfCheckPoints: [
          'Did you segment conversion rates by traffic source (old channels vs new LinkedIn freelance campaign)?',
          'Did you propose interviewing recent refund requesters rather than guessing their motives?',
          'Did you explain why changing one variable in a system requires watching downstream retention?',
        ],
        debriefNote:
          'Strong strategists do not jump straight to solutions. Segmenting conversion by channel immediately tests the audience-mismatch hypothesis (abductive reasoning), and speaking to churned/refunded users validates whether the barrier was price or workflow fit.',
      },
    ],
  },
  lessons: [
    {
      slug: 'what-is-thinking-modes-and-metacognition',
      lessonNumber: '1.1',
      title: 'What Is Thinking? Critical, Creative, Analytical & Reflective Modes',
      estimatedMinutes: 35,
      objectives: [
        'Define what thinking actually is as deliberate information processing and mental modelling.',
        'Distinguish critical, creative, analytical, abstract, divergent, convergent, and reflective thinking.',
        'Apply metacognition and intellectual humility to spot unexamined assumptions in business decisions.',
        'Select the right thinking mode for a given strategic or marketing problem.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Thinking is not simply having thoughts pass through your head while you scroll or work. Deliberate thinking is the skill of taking raw information, noticing what is missing, challenging your first reaction, and building a clear mental map of reality before you act.',
            'In this lesson, you will learn the core thinking modes every strategist uses, critical, creative, analytical, abstract, divergent, convergent, and reflective thinking, along with metacognition (thinking about your own thinking) and intellectual humility (knowing where your certainty stops).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most business and marketing mistakes happen long before anyone writes an ad or builds a landing page. They happen when someone uses the wrong mode of thinking, for example, criticising an early idea before generating options, or brainstorming slogans when they actually need analytical diagnosis.',
            'If you rely on AI or templates to think for you, you inherit hidden assumptions you cannot verify. Mastering thinking modes gives you the independence to inspect any market, customer problem, or offer and know why it works or fails.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: [
            'Different problems demand different mental tools. Understanding each mode prevents you from swinging a hammer at every screw.',
          ],
          bullets: [
            'Critical Thinking: Evaluating claims, evidence, and logic objectively to check whether a conclusion actually follows from facts.',
            'Creative Thinking: Combining existing concepts in novel, useful ways or reframing a situation to see options others miss.',
            'Analytical Thinking: Breaking a complex whole into smaller, measurable parts to examine how each component behaves.',
            'Abstract Thinking: Stepping back from concrete details to spot underlying patterns, principles, and relationships across contexts.',
            'Divergent Thinking: Generating many varied possibilities and directions without premature judgment.',
            'Convergent Thinking: Filtering, comparing, and narrowing options down to the strongest decision using clear criteria.',
            'Reflective Thinking: Reviewing past decisions and outcomes calmly to update your mental models rather than repeating habits.',
            'Metacognition: Observing your own mental state, biases, and reasoning process while you are thinking.',
            'Intellectual Humility: Recognising the limits of your knowledge and treating hypotheses as testable beliefs rather than ego-driven certainties.',
          ],
          callout: {
            label: 'Core Distinction',
            body: 'Divergent thinking expands the option space; convergent thinking selects from it. Mixing them at the same instant, judging while generating, kills creative range.',
            tone: 'principle',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Effective thinkers do not try to do every kind of thinking simultaneously. Instead, they sequence their thinking like gears in a gearbox:',
            'First, you observe and clarify the goal (analytical + reflective). Next, you widen the field of possibilities without filtering (divergent + creative). Third, you step back to ask what principles govern the situation (abstract). Fourth, you stress-test the ideas against evidence, constraints, and hidden assumptions (critical + convergent). Finally, after acting, you review what reality taught you (reflective + metacognitive).',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Human brains conserve energy by defaulting to fast, automatic habits (often described in dual-process psychology as fast, intuitive processing versus slower, deliberate analysis). When a marketer feels pressure to launch quickly, intuitive habit wins: they copy a competitor’s funnel, assume their own preference equals the customer’s preference, and mistake familiarity for truth.',
            'Metacognition acts as a circuit breaker. By pausing to ask, "Am I assuming this, or have I observed evidence for it?" and "Which thinking mode does this moment require?", you shift from reactive imitation to deliberate strategy.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Two practical mental models help structure these thinking modes in daily business work:',
            '1) The Mode-Problem Fit Model: Match the task to the mode, Diagnostic problems need Analytical + Critical thinking; Saturated markets need Divergent + Abstract thinking; Prioritisation needs Convergent thinking; Post-mortems need Reflective thinking.',
            '2) The Assumption Audit Ladder: Separate every strategic statement into three buckets: Observed Fact (verifiable data), Reasonable Inference (logical bridge from data), and Unverified Assumption (guess treated as true).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See how thinking modes show up across four levels of complexity:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Your kitchen sink drains slowly every week.',
              application:
                'Analytical thinking checks the pipe trap, water flow, and usage timing. Critical thinking rejects the guess "the whole city plumbing is broken" without evidence. Creative thinking tests a cheap mesh strainer to prevent hair and food buildup.',
            },
            {
              context: 'Consumer Example',
              situation: 'A shopper compares a $400 espresso machine and a $1,200 model.',
              application:
                'Instead of falling for glossy branding (unexamined impulse), reflective and analytical thinking leads them to track how many coffees they actually make per week, check maintenance time, and calculate cost per cup over two years.',
            },
            {
              context: 'Business Example',
              situation: 'An e-commerce skincare brand sees high cart abandonment at checkout.',
              application:
                'Rather than immediately slashing prices 20%, the founder separates divergent idea generation (shipping clarity, guest checkout, smaller starter sizes, ingredient proof) from convergent testing using checkout drop-off analytics.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A B2B consulting partner notices clients praise workshops but rarely renew retainers.',
              application:
                'Using abstract thinking, they step back from "workshop quality" and realise the client buys internal alignment, not slides. Critical thinking challenges the assumption that more training modules will create renewals, pivoting the offer toward quarterly implementation audits.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three responses to the exact same problem: stagnant sales on an online course.'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Reactive & Unexamined)',
              copy: '"Sales are flat, so people must not want courses anymore. Let’s drop the price by 50% tonight and add five AI-generated bonuses."',
              analysis:
                'Treats an unverified guess as fact, skips analytical diagnosis, and uses discount panic instead of questioning why value perception or audience fit is weak.',
            },
            {
              tier: 'average',
              label: 'Average Application (Partial Analysis)',
              copy: '"Let’s check our landing page click-through rate and ask our existing customers in a survey if they liked the course."',
              analysis:
                'Better, uses basic analytics, but surveys existing buyers (survivorship bias) instead of investigating non-buyers, and mixes no divergent exploration.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Sequenced Thinking Modes)',
              copy: '"First, let’s analytically split traffic-to-page, page-to-checkout, and checkout-to-purchase. Second, let’s interview 10 qualified visitors who did not buy to surface assumptions. Only then will we run a divergent ideation sprint on offer repositioning vs onboarding clarity."',
              analysis:
                'Sequences analytical diagnosis, critical assumption-checking, and disciplined divergent/convergent action.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Before starting any strategy document, campaign, or offer redesign, label your current phase at the top of the page: [DIAGNOSE], [DIVERGE], [CONVERGE], or [REFLECT]. Never allow yourself to criticise ideas during [DIVERGE], and never allow yourself to launch an untested assumption during [CONVERGE].',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Watch out for these recurring traps among beginners and experienced operators alike:'],
          bullets: [
            'Confusing confidence with critical thinking: sounding decisive while skipping evidence.',
            'Premature convergence: picking the first familiar idea because generating 20 options feels uncomfortable.',
            'Analysis paralysis: staying in analytical mode forever to avoid the emotional risk of testing in the market.',
            'Ego protection: defending a failed hypothesis instead of practising intellectual humility.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Use this 5-step Mode-Switching Checklist whenever you face a messy business problem:'],
          checklist: [
            '1. Pause (Metacognition): Name what you feel urged to do right away, and hold it as a hypothesis, not a fact.',
            '2. Map Facts vs Assumptions (Critical): Write two columns: "Verified observations" and "Assumptions I am making."',
            '3. Break It Down (Analytical): Split the problem into stages, segments, or variables.',
            '4. Expand Options (Divergent + Creative): Generate at least 10 distinct explanations or solutions before evaluating any.',
            '5. Filter & Review (Convergent + Reflective): Select the highest-evidence test, run it, and log what surprised you.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your grasp of the thinking modes before moving to Lesson 1.2:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Clear thinking is not an innate personality trait, it is the disciplined habit of choosing the right mental mode for the moment, separating verified observations from assumptions, and staying humble enough to let reality correct your beliefs.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-1-thinking-modes',
          type: 'matrix-grid',
          title: 'The Strategic Thinking Mode Selector',
          caption: 'Match the problem you face to the primary thinking mode and key guardrail.',
          textSummary:
            'A 2x2 strategic grid mapping Situation Type (Ambiguous/Early vs Complex/Broken) against Goal (Expand Options vs Narrow & Decide) across Divergent/Creative, Abstract/Systems, Analytical, and Critical/Convergent modes.',
          xAxisLabel: 'Cognitive Goal',
          yAxisLabel: 'Problem State',
          columns: ['Expand & Explore', 'Filter & Decide'],
          rows: ['Unclear / Novel Situation', 'Broken / Complex Situation'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Divergent + Creative + Abstract',
              summary: 'Generate wide options, reframe assumptions, and spot cross-industry patterns without judging yet.',
              action: 'Use when markets feel saturated or offers sound generic.',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Critical + Convergent',
              summary: 'Challenge hidden assumptions, define evaluation criteria, and pick small testable bets.',
              action: 'Use before committing budget or build time.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Analytical + Reflective',
              summary: 'Decompose the system into stages, inspect past evidence, and isolate where breakdown occurs.',
              action: 'Use when metrics drop or customer complaints rise.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Critical + Diagnostic',
              summary: 'Test competing explanations against data before choosing a targeted fix.',
              action: 'Use to avoid treating symptoms with costly discounts.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-1-1',
          question: 'Why does mixing divergent thinking and critical judgment at the same moment reduce idea quality?',
          selfCheckHint: 'Think about what happens to unconventional or early-stage ideas when they are judged by final-stage standards.',
        },
        {
          id: 'kc-1-1-2',
          question: 'What is the difference between analytical thinking and abstract thinking?',
          selfCheckHint: 'One zooms in to separate parts; the other zooms out to spot shared underlying patterns.',
        },
        {
          id: 'kc-1-1-3',
          question: 'How do metacognition and intellectual humility protect a strategist from costly offer mistakes?',
          selfCheckHint: 'Consider how noticing your own certainty bias turns assumptions into testable hypotheses.',
        },
      ],
      assignment: {
        id: 'assign-1-1',
        title: 'The Assumption Audit & Mode-Switch Memo',
        instructions:
          'Pick a real business, product, or marketing claim you encountered this week (an ad, landing page, or struggling local business). Write an independent diagnostic memo that separates facts from assumptions and selects the right thinking modes for improving it.',
        scenarioContext:
          'Treat this as an internal briefing to a business owner who insists their only problem is "we need more traffic."',
        deliverables: [
          '1) Exact description of the business/offer and the surface claim being made.',
          '2) Two-column Assumption Audit listing at least 5 Verified Facts vs 5 Unverified Assumptions.',
          '3) Explanation of which thinking modes were missing in the current approach (critical, analytical, creative, abstract, reflective).',
          '4) Three targeted questions you would investigate before changing anything.',
        ],
        minWords: 250,
        rubric: [
          {
            criterion: 'Fact vs Assumption Separation',
            weight: 30,
            description: 'Clearly distinguishes verifiable observations from guesses or opinions.',
          },
          {
            criterion: 'Thinking Mode Precision',
            weight: 25,
            description: 'Accurately applies critical, analytical, creative, abstract, and reflective modes to the case.',
          },
          {
            criterion: 'Intellectual Humility & Critical Depth',
            weight: 25,
            description: 'Identifies subtle blind spots rather than repeating surface marketing clichés.',
          },
          {
            criterion: 'Diagnostic Question Quality',
            weight: 20,
            description: 'Questions are specific, non-leading, and capable of changing a strategic decision.',
          },
        ],
      },
    },
    {
      slug: 'first-principles-second-order-systems-lateral',
      lessonNumber: '1.2',
      title: 'First-Principles, Second-Order, Systems & Lateral Thinking',
      estimatedMinutes: 40,
      objectives: [
        'Deconstruct problems to fundamental truths using first-principles thinking rather than reasoning by analogy.',
        'Trace 1st-, 2nd-, and 3rd-order consequences using second-order thinking.',
        'Map feedback loops, bottlenecks, and unintended side effects using systems thinking.',
        'Break linear assumptions using lateral thinking and know when each method fits best.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Average strategists look at what competitors do and tweak it by 10%. Exceptional strategists use four deeper lenses: first-principles thinking (stripping a problem down to its undeniable building blocks), second-order thinking (asking what happens after the immediate result), systems thinking (seeing how parts push and pull on each other), and lateral thinking (approaching the problem from an unexpected angle).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you copy industry habits ("everyone charges a monthly retainer," "everyone runs a 7-day free trial"), you inherit everyone else’s bottlenecks. Worse, quick fixes often create delayed damage, like a discount that boosts today’s revenue while training customers never to pay full price again.',
            'These four thinking disciplines let you design offers and strategies that are structurally smarter, not just louder.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Each of these four methods solves a distinct strategic blind spot:'],
          bullets: [
            'Reasoning by Analogy: Copying or adapting what already exists ("Competitor X charges $99/month, so we will charge $79/month"). Fast, but trapped inside existing assumptions.',
            'First-Principles Thinking: Breaking a problem down to fundamental physical, economic, or human truths that cannot be reduced further, then rebuilding a solution from scratch.',
            'Second-Order Thinking: Tracing consequences across time ("If we do A, B happens immediately, and then C and D happen next quarter").',
            'Systems Thinking: Analysing a business or market as interconnected stocks, flows, feedback loops, delays, and constraints rather than isolated events.',
            'Lateral Thinking: Intentionally disrupting linear logic (a term popularised by Edward de Bono) to uncover indirect, surprising paths to a goal.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'To apply First-Principles Thinking: (1) Write down how a problem is usually solved, (2) Ask "What is actually required for the customer’s outcome to happen, stripped of tradition?", and (3) Rebuild from those base requirements.',
            'To apply Second-Order + Systems Thinking: Draw the chain of effects across 3 horizons (Today, 30 Days, 6 Months) and ask where reinforcing loops (things that compound) or balancing loops (things that push back, like support capacity or buyer fatigue) live.',
            'To apply Lateral Thinking: State the obvious bottleneck, then ask "What if we eliminated the need for this step entirely instead of speeding it up?"',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Our minds prefer reasoning by analogy because it lowers cognitive effort: looking sideways at a peer feels safer than thinking from the ground up. Similarly, present bias makes first-order wins ("more leads today!") feel rewarding while hiding second-order costs ("sales team drowning in unqualified calls next month").',
            'Great offer creation connects systems thinking with consumer psychology: changing your pricing or guarantee does not happen in a vacuum, it shifts who enters your funnel, how credible you look, and how hard delivery becomes.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) The 1st-to-3rd Order Consequence Grid: Evaluate any big move across Immediate Effect (1st order), Ripple Effect on Customers/Team (2nd order), and Structural Market Effect (3rd order).',
            '2) The Iceberg Model of Systems Thinking: Events (what just happened) -> Patterns (trends over time) -> Underlying Structures (incentives, workflows, pricing rules) -> Mental Models (beliefs holding the structure in place).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Notice how the four lenses transform decisions across contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'You are always late leaving the house in the morning.',
              application:
                'First-order fix: set three louder alarms. Systems + Second-order fix: pack bags and lay out clothes at night so morning decision fatigue (and frantic searching) disappears.',
            },
            {
              context: 'Consumer Example',
              situation: 'A commuter spends $6 daily on café coffee and considers buying a cheap pod machine.',
              application:
                'Second-order thinking checks the ongoing pod cost, plastic waste, and taste disappointment that might send them right back to the café within two months.',
            },
            {
              context: 'Business Example',
              situation: 'A local gym wants more members in January.',
              application:
                'First-order move: 80% off first month. Second-order consequence: crowded equipment drives away loyal full-price members in February, raising churn. Systems alternative: sell a structured 6-week small-group onboarding cohort capped at 15 people.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A B2B legal compliance consultancy wants to scale beyond founder billable hours.',
              application:
                'First-principles deconstruction reveals 70% of client hours go to gathering documents and writing standard audit checklists, while only 30% need partner judgment. Lateral + Systems move: separate diagnostic software/self-audit kits (productised entry) from high-margin partner remediation retainers.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Watch how a freelance designer responds to slow client acquisition:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Pure Analogy + First-Order Only)',
              copy: '"Other designers post daily templates on Instagram and charge $500 per website, so I’ll charge $400 to undercut them."',
              analysis:
                'Copies industry pricing without checking unit economics; second-order effect is attracting low-budget, high-revision clients who leave zero time for portfolio growth.',
            },
            {
              tier: 'average',
              label: 'Average Application (Incremental Optimization)',
              copy: '"I’ll keep selling custom websites for $2,500, but polish my portfolio and send 20 more cold emails a day."',
              analysis:
                'Improves effort, yet stays inside the exact same bottlenecked delivery model and undifferentiated positioning.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (First-Principles + Lateral + Second-Order)',
              copy: '"From first principles, SaaS founders don’t want a generic website, they want qualified demo bookings. Instead of competing on custom site builds, I’ll offer a 14-day Homepage & Pricing Page Conversion Overhaul with a before/after user-testing audit."',
              analysis:
                'Strips away the vague "website" convention, isolates the real business outcome, and protects delivery margins.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Whenever you evaluate a new offer idea, run two tests before writing a single word of copy: (1) The Blank-Slate Test, if your industry’s standard format were illegal tomorrow, how would you still deliver the customer’s result? (2) The 90-Day Ripple Test, if 100 people bought this tomorrow, what breaks in delivery, cash flow, or customer trust?',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these misunderstandings:'],
          bullets: [
            'Fake first principles: calling a minor feature tweak "first principles" when you never challenged the core business model.',
            'Ignoring time delays in systems: assuming a policy failed after 5 days when the feedback loop takes 60 days to show up.',
            'Lateral chaos: choosing weird ideas just to feel original even when they fail basic customer economics.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Follow the 4-Lens Strategic Stress Test:'],
          checklist: [
            '1. Strip to Base Truths (First Principles): What must exist for the customer outcome to work?',
            '2. Trace Ripple Effects (Second Order): What happens immediately, at 30 days, and at 6 months?',
            '3. Map Loops & Bottlenecks (Systems): Where does growth strain quality, support, or cash?',
            '4. Ask the Sideways Question (Lateral): What step can we remove, invert, or merge?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of these four strategic lenses:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Reasoning by analogy keeps you stuck in crowded markets. First-principles, second-order, systems, and lateral thinking let you see the whole board, predict hidden consequences, and build offers with structural advantage.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-2-consequence-chain',
          type: 'cause-effect',
          title: 'First-Order vs Second-Order & Systems Effects',
          caption: 'How a seemingly smart short-term tactic triggers delayed systemic damage.',
          textSummary:
            'Cause-and-effect chains comparing deep discounting, unqualified lead generation, and value-aligned onboarding across immediate mechanisms, delayed effects, and strategic interventions.',
          chains: [
            {
              id: 'ce-1',
              cause: 'Launch an aggressive 70%-off promo to hit monthly revenue target',
              mechanism: 'Immediate price sensitivity pull brings bargain-hunters into checkout',
              effect: '2nd-order: Higher support load, lower retention, and anchor damage when full price returns',
              intervention: 'Use time-bound value-added onboarding or starter scope instead of deep price cuts',
            },
            {
              id: 'ce-2',
              cause: 'Broaden ad targeting to get cheap clicks',
              mechanism: 'Algorithm optimises for curiosity clickers rather than high-pain buyers',
              effect: '2nd-order: Sales team burns out on no-fit calls; CAC per closed customer actually rises',
              intervention: 'Qualify by problem severity and minimum readiness before booking calls',
            },
            {
              id: 'ce-3',
              cause: 'Compress delivery from 6 weeks to 7 days on core bottleneck',
              mechanism: 'Customer experiences fast initial win and trusts the process',
              effect: '2nd-order: Lower refund rate, stronger testimonials, and organic referral loop',
              intervention: 'Protect time-to-first-value as a core systems metric',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-2-1',
          question: 'How does reasoning from first principles differ from reasoning by analogy?',
          selfCheckHint: 'Compare copying existing templates with rebuilding from undeniable requirements.',
        },
        {
          id: 'kc-1-2-2',
          question: 'Give an example of a business decision with a positive 1st-order effect and a negative 2nd-order effect.',
          selfCheckHint: 'Consider discounting, loosening qualification, or overpromising timelines.',
        },
        {
          id: 'kc-1-2-3',
          question: 'Why does systems thinking pay special attention to delays and feedback loops?',
          selfCheckHint: 'Think about why cause and effect are often separated in time.',
        },
      ],
      assignment: {
        id: 'assign-1-2',
        title: 'First-Principles & Second-Order Offer Reconstruction',
        instructions:
          'Choose a common business model in your target industry (for example: monthly SEO retainers, hourly personal training, custom logo design, or generic online coaching). Deconstruct it from first principles and trace second-order effects.',
        deliverables: [
          '1) Standard industry convention (how everyone currently packages and prices it).',
          '2) First-principles breakdown: the 3–4 fundamental requirements needed for the customer’s real outcome.',
          '3) Second-order analysis: 2 unintended consequences of the conventional model.',
          '4) One lateral redesign of how the solution could be structured without copying competitors.',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Depth of First-Principles Deconstruction',
            weight: 30,
            description: 'Successfully strips away industry habits to expose core economic and customer truths.',
          },
          {
            criterion: 'Second-Order & Systems Rigour',
            weight: 30,
            description: 'Traces realistic downstream feedback loops rather than stopping at immediate effects.',
          },
          {
            criterion: 'Lateral Originality & Commercial Logic',
            weight: 25,
            description: 'Redesign is genuinely distinct yet economically feasible.',
          },
          {
            criterion: 'Clarity of Reasoning',
            weight: 15,
            description: 'Plain, structured English with explicit causal links.',
          },
        ],
      },
    },
    {
      slug: 'logical-reasoning-and-root-cause-diagnosis',
      lessonNumber: '1.3',
      title: 'Logical Reasoning & Root-Cause Diagnosis',
      estimatedMinutes: 35,
      objectives: [
        'Use deductive, inductive, and abductive reasoning accurately in business analysis.',
        'Apply pattern recognition and analogical reasoning without falling for false analogies.',
        'Separate surface symptoms from underlying root causes using structured cause-and-effect trees.',
        'Make higher-quality strategic decisions under uncertainty.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Good strategy depends on how reliably you move from clues to conclusions. In this lesson, you will learn the three engines of logical reasoning, deductive, inductive, and abductive reasoning, along with pattern recognition, analogical reasoning, and root-cause diagnosis.',
            'Most importantly, you will learn how to tell the difference between a symptom (what hurts on the surface) and a root cause (what keeps creating the pain).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If you confuse a symptom for a root cause, you spend money polishing the wrong part of the business. Fixing a headline when the offer is irrelevant, or firing a salesperson when market positioning is broken, wastes months.',
            'Knowing which kind of logic you are using also keeps you honest: you stop pretending an educated guess (abduction) is mathematical proof (deduction).',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Here are the core reasoning tools every strategist needs:'],
          bullets: [
            'Deductive Reasoning: Moving from a verified general rule to a guaranteed specific conclusion ("All subscribers on Plan A lack feature X; Maria is on Plan A; therefore Maria lacks feature X"). Valid only if the premises are true.',
            'Inductive Reasoning: Moving from repeated specific observations to a probable general pattern ("In 18 of 20 client interviews, buyers cited implementation time as their main hesitation"). Probable, not 100% certain.',
            'Abductive Reasoning: Inference to the best explanation from incomplete clues ("Signups rose 40% while activation plunged 50%; the best working explanation is that the new ad hook attracts curious non-buyers"). Crucial for diagnosis, must be tested.',
            'Pattern Recognition: Noticing recurring signals across customers, industries, or metrics over time.',
            'Analogical Reasoning: Borrowing a structural insight from another domain ("Hospital triage works like software support prioritisation"), useful when the underlying mechanics match, dangerous when only surface features match.',
            'Symptom vs Root Cause: A symptom is a visible effect (low sales, high churn, price objections). A root cause is the upstream mechanism generating that effect.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'In practice, strategic diagnosis combines all three reasoning styles in sequence:',
            'Step 1 (Inductive): Gather concrete observations across customers, support logs, and funnel steps to spot patterns. Step 2 (Abductive): Form 2–3 competing hypotheses for the root cause behind the symptom. Step 3 (Deductive): Predict what else must be true if each hypothesis is right ("If Hypothesis A is true, then Segment X should show higher churn than Segment Y"). Step 4 (Test): Check the data or run a small experiment to falsify weak explanations.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Humans are natural pattern-seekers, we spot faces in clouds and causes in coincidences. That makes us vulnerable to jumping straight from one anecdote to a sweeping business pivot, or confusing correlation with causation.',
            'Structured cause-and-effect mapping forces us to generate multiple competing explanations before falling in love with the first story that feels neat.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) MECE Issue Trees (Mutually Exclusive, Collectively Exhaustive): Break a symptom like "Low Profit" into non-overlapping branches (Revenue vs Cost; Traffic x Conversion x AOV x Retention) so you never miss a causal path.',
            '2) The Symptom-Mechanism-Root Cause Chain: Always write three lines: What is visible (Symptom) -> What behaviour produces it (Mechanism) -> What structural or psychological factor drives that behaviour (Root Cause).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['See logical reasoning and root-cause separation across four contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Your houseplants keep drooping despite daily watering.',
              application:
                'Assumption says "more water." Abductive reasoning checks root rot from poor drainage. Lifting the pot confirms soggy soil, the root cause was overwatering and blocked drainage holes, not thirst.',
            },
            {
              context: 'Consumer Example',
              situation: 'A shopper buys three different productivity apps in a year and abandons each after two weeks.',
              application:
                'Symptom: "The apps aren’t good enough." Root cause: lack of a daily planning habit and trying to manage 40 competing priorities inside software.',
            },
            {
              context: 'Business Example',
              situation: 'A meal-prep delivery company sees 55% of subscribers cancel after Week 2.',
              application:
                'Inductive review of exit notes shows "food got boring" and "delivery timing missed dinner." The root cause wasn’t food quality, it was rigid menu defaults and an evening delivery window that arrived after customers had already cooked.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An enterprise cybersecurity vendor blames "price objections" for losing deals in Month 3 of procurement.',
              application:
                'Abductive + deductive analysis shows deals with a security champion survive, while deals lacking CISO involvement stall regardless of discount. Root cause: lack of executive risk framing and compliance documentation early in the buying committee journey.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Diagnosing why a B2B agency receives constant "Too expensive" pushback:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Treating Symptom as Root Cause)',
              copy: '"Prospects say we’re too expensive, so our price is obviously too high. Let’s cut our retainer by 30%."',
              analysis:
                'Takes a polite surface objection at face value and ignores that "too expensive" often means "I don’t see clear ROI or trust the outcome."',
            },
            {
              tier: 'average',
              label: 'Average Application (Single Hypothesis)',
              copy: '"Maybe our sales pitch isn’t persuasive enough. Let’s add more case studies to the slide deck."',
              analysis:
                'Plausible hypothesis, but skips testing whether the audience, offer scope, or proof type is the actual bottleneck.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Competing Hypotheses + Deductive Check)',
              copy: '"’Too expensive’ is a symptom. Let’s test three root causes: (1) Wrong buyer budget tier, (2) Unclear link between deliverables and financial return, or (3) High perceived implementation risk. We’ll review the last 15 lost-deal transcripts and compare close rates by company size."',
              analysis:
                'Uses MECE branches, abductive hypotheses, and empirical verification before changing pricing.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Whenever a metric falls or customers complain, refuse to write a solution on Day 1. Instead, write a 1-page Diagnostic Brief with: (a) the exact symptom, (b) 3 mutually exclusive causal branches, (c) 1 deductive prediction per branch, and (d) the fastest check to rule out two of them.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these diagnostic traps:'],
          bullets: [
            'Single-cause obsession: assuming complex business outcomes have only one neat explanation.',
            'False analogy: copying a viral consumer brand’s pricing into a high-trust B2B enterprise market.',
            'Stopping at "Why #1": treating "customers didn’t click buy" as an explanation rather than a restatement of the symptom.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Deductive-Inductive-Abductive Diagnostic Loop:'],
          checklist: [
            '1. State the exact Symptom with timeframe and magnitude.',
            '2. Induce Patterns: Check segments, cohorts, and qualitative transcripts.',
            '3. Abduce 3 Explanations: Force at least three distinct root-cause hypotheses.',
            '4. Deduce Predictions: Ask "If hypothesis X is true, what else must we observe?"',
            '5. Verify & Intervene: Fix the upstream root cause, not the downstream symptom.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Review your mastery of logical reasoning and root causes:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Abductive reasoning generates smart explanations, inductive reasoning spots patterns across evidence, and deductive reasoning tests what must follow. Combined with root-cause separation, they prevent you from solving imaginary problems.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-1-3-reasoning-tree',
          type: 'decision-tree',
          title: 'Root-Cause Diagnostic Tree: Symptom vs Mechanism',
          caption: 'A structured tree for diagnosing "Low Offer Conversion" without jumping straight to discounts.',
          textSummary:
            'Decision tree starting from Low Offer Conversion, branching into Traffic/Audience Mismatch, Value & Problem Clarity Gap, Perceived Risk & Trust Deficit, and Genuine Price-Budget Mismatch.',
          rootQuestion: 'Conversion dropped or stalled. Where does the breakdown actually occur?',
          branches: [
            {
              id: 'b1',
              condition: 'Visitors leave within seconds / high bounce on landing page',
              followUpQuestion: 'Do ad/outreach promises match the page headline and target audience?',
              children: [
                {
                  id: 'b1a',
                  condition: 'No ,  traffic source shifted or hook overpromised',
                  outcome: 'Audience / Message Mismatch',
                  recommendation: 'Align acquisition targeting and headline specificity before touching the offer.',
                },
                {
                  id: 'b1b',
                  condition: 'Yes ,  right audience, still leaving immediately',
                  outcome: 'Value Clarity Failure',
                  recommendation: 'Rewrite core outcome and audience callout in plain language.',
                },
              ],
            },
            {
              id: 'b2',
              condition: 'Visitors read the page / take sales calls, then stall or ask for discounts',
              followUpQuestion: 'Do buyers understand the ROI/transformation, or do they doubt it will work for them?',
              children: [
                {
                  id: 'b2a',
                  condition: 'They doubt execution or fear losing money/time',
                  outcome: 'Perceived Risk & Trust Deficit',
                  recommendation: 'Add concrete proof, clearer scope milestones, or conditional risk reversal.',
                },
                {
                  id: 'b2b',
                  condition: 'High trust and clear need, but unit economics cannot support price',
                  outcome: 'Budget / Tier Mismatch',
                  recommendation: 'Redesign scope tiers or target higher-LTV segment rather than blanket discounting.',
                },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-1-3-1',
          question: 'Which type of reasoning, deductive, inductive, or abductive, is a strategist using when forming the best working explanation from messy clues?',
          selfCheckHint: 'This is inference to the best explanation, which still requires empirical testing.',
        },
        {
          id: 'kc-1-3-2',
          question: 'Why is "too expensive" often a symptom rather than a root cause?',
          selfCheckHint: 'Consider perceived value, trust, and audience targeting.',
        },
        {
          id: 'kc-1-3-3',
          question: 'When can analogical reasoning mislead an offer creator?',
          selfCheckHint: 'Think about copying surface tactics across markets with different trust levels or buying committees.',
        },
      ],
      assignment: {
        id: 'assign-1-3',
        title: 'Root-Cause Diagnostic Tree & Reasoning Analysis',
        instructions:
          'Take a real or realistic business symptom (for example: high email unsubscribes, frequent agency client churn at Month 3, or abandoned checkouts on a $180 wellness product). Build a MECE cause-and-effect analysis using all three reasoning modes.',
        deliverables: [
          '1) Clear statement of the observable symptom (with realistic context).',
          '2) At least 3 mutually exclusive root-cause hypotheses formed via abductive reasoning.',
          '3) Inductive evidence you would collect and 1 deductive prediction per hypothesis.',
          '4) Explanation of which fix addresses the root cause vs which "fix" would merely mask a symptom.',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Symptom vs Root Cause Clarity',
            weight: 30,
            description: 'Cleanly isolates surface metrics from upstream structural or behavioural causes.',
          },
          {
            criterion: 'Accurate Use of Reasoning Modes',
            weight: 30,
            description: 'Correctly distinguishes inductive patterns, abductive hypotheses, and deductive predictions.',
          },
          {
            criterion: 'MECE Completeness',
            weight: 20,
            description: 'Hypotheses cover distinct failure points without overlapping sloppily.',
          },
          {
            criterion: 'Actionable Verification Plan',
            weight: 20,
            description: 'Defines clear checks capable of proving or disproving each hypothesis.',
          },
        ],
      },
    },
  ],
};
