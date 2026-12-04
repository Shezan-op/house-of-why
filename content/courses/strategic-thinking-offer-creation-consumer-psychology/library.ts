import type {
  CaseStudyEntry,
  DrillEntry,
  FrameworkCategoryGroup,
  FrameworkSelectionRule,
  GlossaryTerm,
} from '../../types.ts';

export const course3FrameworkCategories: FrameworkCategoryGroup[] = [
  {
    category: 'Thinking and Brainstorming',
    description:
      'Structured methods for breaking habitual thinking, diagnosing root causes, generating non-obvious ideas, and making clear strategic decisions.',
    frameworks: [
      {
        id: 'fw-first-principles',
        name: 'First-Principles Thinking',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'Philosophical tradition traced to Aristotle (arche); modern business usage popularised across engineering and strategy',
        purpose: 'Strip away inherited industry assumptions and rebuild solutions from irreducible verified truths.',
        definition:
          'A reasoning approach that breaks a complex problem down into its most basic, indisputable parts—physical facts, human constraints, or unit costs—and builds new solutions upward from those parts.',
        psychologyOrFoundation:
          'Counters functional fixedness and reasoning by analogy, where people copy existing market conventions without checking whether those conventions are actually necessary.',
        structure: [
          '1. Identify the current assumption or standard way something is done.',
          '2. Break the problem down into fundamental truths (costs, physics, human time, legal rules, core needs).',
          '3. Ask: What is strictly required versus merely customary?',
          '4. Reassemble a new solution directly from those fundamental truths.',
        ],
        howItWorks:
          'Instead of asking how competitors price or deliver a service and tweaking it by 10%, you ask what the customer outcome physically and economically requires, then design the simplest path to deliver it.',
        whenToUse: [
          'When an industry feels stagnant and everyone sells identical offers.',
          'When costs seem artificially high or timelines seem unnecessarily slow.',
          'When copying competitors produces low margins and weak differentiation.',
        ],
        whenNotToUse: [
          'For routine, low-stakes operational tasks where proven templates already work well.',
          'When you lack basic domain facts and need initial exploratory research first.',
        ],
        simpleExample:
          'Instead of copying other tutors who charge by the hour, you ask: What does a student actually need? Passing an exam in 6 weeks—which leads to a fixed-outcome bootcamp.',
        professionalExample:
          'A B2B software consultancy stops selling 6-month custom discovery retainers because the true bottleneck is 3 core data integrations that can be templated into a 14-day fixed-scope sprint.',
        realWorldApplications: [
          'Redesigning service delivery timelines.',
          'Eliminating unnecessary features from an MVP.',
          'Challenging legacy pricing models like hourly billing.',
        ],
        badApplication:
          'Calling a minor branding tweak "first-principles thinking" while keeping the exact same delivery structure and pricing model as every competitor.',
        howToImprove:
          'Write down at least five things your industry treats as mandatory, then test which ones are legal or physical laws versus mere habits.',
        commonMistake: 'Confusing first principles with ignoring customer habits and switching costs.',
        limitations: [
          'Time-intensive and mentally demanding.',
          'Can produce logically sound ideas that customers resist if switching feels unfamiliar.',
        ],
        overlapsWith: ['Five Whys', 'Assumption Reversal', 'TRIZ'],
        practicePrompt:
          'Pick one service in your industry, list 5 conventions it follows (e.g. hourly billing, long contracts), and design an offer that removes 3 of them.',
      },
      {
        id: 'fw-five-whys',
        name: 'Five Whys',
        category: 'Thinking and Brainstorming',
        classification: 'management-tool',
        origin: 'Sakichi Toyoda; core problem-solving practice in the Toyota Production System',
        purpose: 'Trace a visible surface symptom backward to its underlying operational or behavioural root cause.',
        definition:
          'An iterative interrogative method that asks "Why?" repeatedly (typically five times, or until an actionable root cause is reached) to separate symptoms from systemic causes.',
        psychologyOrFoundation:
          'Prevents premature solutioning caused by availability bias, where teams fix the most visible symptom instead of the hidden driver.',
        structure: [
          '1. State the observed problem concretely.',
          '2. Ask why that problem occurred based on observable evidence.',
          '3. Turn the answer into the next question and ask why again.',
          '4. Repeat until you reach a broken process, incentive, or assumption you can change.',
        ],
        whenToUse: [
          'Diagnosing high churn, low conversion, or repeated delivery errors.',
          'Uncovering why customers abandon a purchase despite showing initial interest.',
        ],
        whenNotToUse: [
          'Complex adaptive problems with multiple simultaneous, interacting causes where a single linear chain oversimplifies reality.',
        ],
        simpleExample:
          'Sales dropped -> Fewer people booked calls -> Visitors left the pricing page -> Prices looked risky -> No proof or milestone clarity was shown near the price.',
        professionalExample:
          'An agency notices clients cancel at month three. Five Whys reveals onboarding asks clients for 14 assets in week one, delaying launch by 6 weeks so clients never see early ROI before invoice three.',
        commonMistake: 'Stopping at human blame ("customers are cheap") instead of tracing the structural cause.',
        limitations: ['Single-branch chains can miss parallel root causes; rely on evidence, not guesses at each "why".'],
        overlapsWith: ['Issue Trees', 'Systems Thinking', 'Root Cause Analysis'],
        practicePrompt:
          'Take a recent lost sale or abandoned project and trace 5 evidence-backed Whys without blaming "the market" or "lack of budget."',
      },
      {
        id: 'fw-scamper',
        name: 'SCAMPER',
        category: 'Thinking and Brainstorming',
        classification: 'creative-technique',
        origin: 'Bob Eberle (1971), adapting Alex Osborn’s earlier brainstorming checklist',
        purpose: 'Systematically generate product, service, and offer variations from an existing starting point.',
        definition:
          'A seven-lens ideation checklist: Substitute, Combine, Adapt, Modify/Magnify/Minify, Put to another use, Eliminate, and Reverse/Rearrange.',
        psychologyOrFoundation:
          'Structured prompts reduce blank-page paralysis by giving working memory concrete transformation operators.',
        structure: [
          'S — Substitute: Swap a component, material, delivery channel, or buyer.',
          'C — Combine: Bundle two services, steps, or outcomes together.',
          'A — Adapt: Borrow a mechanism from another industry.',
          'M — Modify: Shrink or expand scope, speed, or intensity.',
          'P — Put to another use: Serve a new segment with the same capability.',
          'E — Eliminate: Strip features or steps customers dislike.',
          'R — Reverse: Flip the sequence, payment timing, or risk ownership.',
        ],
        whenToUse: [
          'Improving an existing product or service offer.',
          'Creating tiered packages or differentiation in a crowded category.',
        ],
        whenNotToUse: ['When you have not yet validated that the underlying customer problem exists.'],
        simpleExample:
          'Eliminate long-term gym contracts and Reverse payment so beginners only pay if they attend 8 sessions, or Substitute group classes for 15-minute home check-ins.',
        professionalExample:
          'A bookkeeping firm uses Eliminate (no monthly PDF reports clients never read) + Combine (pairs monthly close with a 10-minute cash-flow Loom brief) to justify a higher retainer.',
        commonMistake: 'Generating silly variations without checking whether the change solves a real customer friction.',
        limitations: ['Tends toward incremental or recombinative innovation rather than deep scientific breakthroughs.'],
        overlapsWith: ['Attribute Listing', 'Morphological Analysis'],
        practicePrompt:
          'Apply all 7 SCAMPER lenses to a standard 1-hour consulting call to create 7 distinct offer formats.',
      },
      {
        id: 'fw-six-thinking-hats',
        name: 'Six Thinking Hats',
        category: 'Thinking and Brainstorming',
        classification: 'creative-technique',
        origin: 'Edward de Bono (1985)',
        purpose: 'Separate emotional, critical, creative, factual, and optimistic modes of thinking so they do not collide.',
        definition:
          'A parallel-thinking method where an individual or group intentionally adopts six distinct cognitive perspectives one at a time.',
        psychologyOrFoundation:
          'Reduces ego defence and confirmation bias by turning criticism and optimism into deliberate roles rather than personality clashes.',
        structure: [
          'White Hat: Verified facts, data, and missing information.',
          'Red Hat: Gut feelings, emotions, and customer intuitions without needing justification.',
          'Black Hat: Risks, failure modes, and logical objections.',
          'Yellow Hat: Value, upside, and best-case commercial potential.',
          'Green Hat: New ideas, alternatives, and creative modifications.',
          'Blue Hat: Process control, agenda, and synthesis.',
        ],
        whenToUse: [
          'Evaluating a risky new offer or pricing change without letting early pessimism kill ideas prematurely.',
        ],
        whenNotToUse: ['Quick everyday decisions where six separate passes add unnecessary bureaucracy.'],
        simpleExample:
          'Before launching a $2,000 workshop, spend 5 minutes listing only facts (White), 5 minutes on excitement/fear (Red), 5 minutes on what could go wrong (Black), then 5 minutes on fixes (Green).',
        commonMistake: 'Using Black Hat thinking during Green Hat idea generation.',
        limitations: ['Feels artificial at first and still depends on the quality of facts under the White Hat.'],
        overlapsWith: ['Pre-mortem', 'Decision Trees'],
        practicePrompt:
          'Evaluate an offer idea you currently like using 3 minutes per hat in sequence: White -> Yellow -> Black -> Green -> Blue.',
      },
      {
        id: 'fw-mind-mapping',
        name: 'Mind Mapping',
        category: 'Thinking and Brainstorming',
        classification: 'creative-technique',
        origin: 'Visual radial note-taking popularised by Tony Buzan in the 1970s',
        purpose: 'Explore associative links around a central problem, audience, or offer concept.',
        definition:
          'A radial diagram placing a core subject at the centre and branching outward into themes, sub-themes, and concrete details.',
        psychologyOrFoundation:
          'Mirrors spreading activation in associative memory, helping surface non-linear connections faster than rigid outlines.',
        structure: [
          '1. Place the central problem or offer question in the middle.',
          '2. Draw primary branches for major dimensions (audience, pains, channels, formats).',
          '3. Expand secondary and tertiary leaves for concrete ideas.',
          '4. Circle patterns and clusters worth testing.',
        ],
        whenToUse: ['Early-stage exploration when mapping an unfamiliar market or audience pains.'],
        whenNotToUse: ['When you need strict MECE prioritisation or quantitative financial comparison.'],
        simpleExample:
          'Central node: "Busy parents dinner problem" -> Branches: time, picky kids, cleanup, cost, nutrition -> Leaves: 15-minute kits, zero-dish trays.',
        commonMistake: 'Stopping at neat categories instead of pushing outward to specific, actionable leaves.',
        limitations: ['Weak at showing causal sequence, trade-offs, or prioritisation scores.'],
        overlapsWith: ['Lotus Blossom', 'Concept Mapping'],
        practicePrompt:
          'Build a 3-level mind map around "Why freelancers undercharge" with at least 20 leaf nodes.',
      },
      {
        id: 'fw-lotus-blossom',
        name: 'Lotus Blossom Technique',
        category: 'Thinking and Brainstorming',
        classification: 'creative-technique',
        origin: 'Yasuo Matsumura (Clover Management Research, Japan)',
        purpose: 'Force deep structured expansion when initial brainstorming stops at obvious ideas.',
        definition:
          'An 8-around-1 grid expansion technique where a central theme generates 8 sub-themes, and each sub-theme becomes the centre of its own 8-idea petal.',
        psychologyOrFoundation:
          'Overcomes early satisficing by requiring 64 structured slots to be explored before convergence.',
        structure: [
          '1. Write the core challenge in the centre cell of a 3x3 grid.',
          '2. Fill the 8 surrounding cells with core themes or leverage points.',
          '3. Copy each of those 8 themes into the centre of 8 outer 3x3 grids.',
          '4. Generate 8 concrete ideas around each outer theme.',
        ],
        whenToUse: ['When you need breadth across multiple dimensions of an offer (delivery, proof, pricing, onboarding, retention).'],
        whenNotToUse: ['Under tight 5-minute time pressure or when only 1 narrow technical constraint matters.'],
        simpleExample:
          'Core: "Increase gym retention" -> 8 themes (onboarding, community, tracking, convenience, accountability, rewards, content, recovery) -> 8 concrete mechanisms each.',
        commonMistake: 'Repeating similar ideas across petals just to fill squares.',
        limitations: ['Produces up to 64 ideas, so it must be paired with strict convergent filtering afterward.'],
        overlapsWith: ['Mind Mapping', 'Morphological Analysis'],
        practicePrompt:
          'Run a half-Lotus (1 centre + 4 petals = 32 ideas) for reducing customer hesitation on a high-ticket service.',
      },
      {
        id: 'fw-reverse-brainstorming',
        name: 'Reverse Brainstorming',
        category: 'Thinking and Brainstorming',
        classification: 'creative-technique',
        origin: 'Established creative problem-solving variation of Osborn-style brainstorming',
        purpose: 'Expose hidden failure drivers and friction by intentionally trying to make the outcome worse.',
        definition:
          'A technique where you ask how to guarantee failure or maximise customer frustration, then invert those failure mechanisms into protective offer features.',
        psychologyOrFoundation:
          'Humans spot flaws and threats more readily than abstract ideals; reversing the prompt bypasses polite blind spots.',
        structure: [
          '1. Invert the goal ("How could we make buyers distrust this offer immediately?").',
          '2. List every realistic way to cause that failure.',
          '3. Invert each failure point into a concrete design requirement or safeguard.',
        ],
        whenToUse: ['Reducing churn, eliminating onboarding friction, and auditing offer trust.'],
        whenNotToUse: ['When the team lacks basic knowledge of how customers currently interact with the product.'],
        simpleExample:
          'To ruin an online course: hide the syllabus, give 4-hour lectures with no exercises, and offer zero refund clarity -> Invert into transparent preview, 12-minute action modules, and clear milestone criteria.',
        commonMistake: 'Listing absurd jokes ("burn the building down") instead of realistic operational failure modes.',
        limitations: ['Better at preventing failure and friction than inventing wholly new value propositions.'],
        overlapsWith: ['Worst Possible Idea', 'Pre-mortem'],
        practicePrompt:
          'List 8 realistic ways to guarantee a B2B client regrets hiring an agency in the first 30 days, then invert each into an offer guarantee or process rule.',
      },
      {
        id: 'fw-design-thinking',
        name: 'Design Thinking',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'Rooted in design methodology; codified for business and education by IDEO and Stanford d.school',
        purpose: 'Solve ambiguous human problems through empathy, reframing, rapid prototyping, and iterative testing.',
        definition:
          'A human-centred, non-linear innovation process typically structured as Empathise, Define, Ideate, Prototype, and Test.',
        psychologyOrFoundation:
          'Counters founder projection bias by grounding problem definition in real user observation before investing in full build-out.',
        structure: [
          '1. Empathise: Observe real behaviour, interviews, and context.',
          '2. Define: Synthesise insights into a sharp human problem statement.',
          '3. Ideate: Generate diverse solution paths.',
          '4. Prototype: Build cheap, tangible representations.',
          '5. Test: Watch real users interact and revise assumptions.',
        ],
        whenToUse: ['High-uncertainty problems involving human friction, workflow confusion, or new service design.'],
        whenNotToUse: ['Well-understood technical optimisation problems or unit-economic pricing math.'],
        simpleExample:
          'Observing patients struggle with complex prescription labels, prototyping colour-coded morning/evening pouches, and testing comprehension with 10 older adults.',
        commonMistake: 'Treating Design Thinking as a sticky-note workshop without doing real user observation or commercial viability math.',
        limitations: ['Does not automatically ensure unit economics, distribution, or defensibility.'],
        overlapsWith: ['Double Diamond', 'Lean Startup', 'Jobs to Be Done'],
        practicePrompt:
          'Observe someone completing a frustrating chore for 15 minutes, define the exact friction point, and sketch a 1-page prototype fix.',
      },
      {
        id: 'fw-double-diamond',
        name: 'Double Diamond',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'British Design Council (2005)',
        purpose: 'Prevent teams from solving the wrong problem by enforcing two distinct diverge-converge cycles.',
        definition:
          'A four-phase innovation model: Discover (diverge on problem) -> Define (converge on true problem) -> Develop (diverge on solutions) -> Deliver (converge on viable solution).',
        psychologyOrFoundation:
          'Disciplines premature convergence—the common error of jumping straight from a vague complaint to building the first solution that comes to mind.',
        structure: [
          'Diamond 1 — Discover & Define: Explore user reality broadly, then narrow to the validated core problem.',
          'Diamond 2 — Develop & Deliver: Explore multiple solution mechanisms, then narrow to one tested offer.',
        ],
        whenToUse: ['Kicking off new product, service, or market-entry initiatives.'],
        whenNotToUse: ['Minor copy edits or urgent operational incidents requiring immediate containment.'],
        simpleExample:
          'Discover why restaurant diners leave early (noise + slow bill), Define "speeding up bill settlement," Develop 5 checkout concepts, Deliver QR table-pay.',
        commonMistake: 'Skipping Diamond 1 entirely and spending all energy inside Diamond 2.',
        limitations: ['Visualises a clean sequence even though real projects often loop back between phases.'],
        overlapsWith: ['Design Thinking', 'Divergent-Convergent Thinking'],
        practicePrompt:
          'Write down a business problem you are facing and force yourself through Discover (5 root hypotheses) and Define (1 testable problem statement) before listing any solutions.',
      },
      {
        id: 'fw-triz',
        name: 'TRIZ Fundamentals',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'Genrich Altshuller and colleagues (USSR, beginning 1946) from patent analysis',
        purpose: 'Resolve apparent trade-offs without compromising one desired feature for another.',
        definition:
          'Theory of Inventive Problem Solving: a systematic approach built around identifying technical or commercial contradictions and resolving them using structural principles such as segmentation, prior action, or inversion.',
        psychologyOrFoundation:
          'Fights compromise bias—assuming that higher quality must always mean slower delivery or higher customer effort.',
        structure: [
          '1. State the contradiction ("We want customisation, which requires senior staff time, which makes the price unaffordable").',
          '2. Formulate the Ideal Final Result (the benefit arrives without the cost or harm).',
          '3. Apply inventive separation principles (separate in time, space, condition, or parts) to break the trade-off.',
        ],
        whenToUse: [
          'When an offer seems trapped between two competing demands (e.g. personalised vs scalable, thorough vs fast).',
        ],
        whenNotToUse: ['Simple branding or messaging tasks with no structural trade-off.'],
        simpleExample:
          'Contradiction: A meal plan must be personalised to allergies yet cheap to produce. Resolution via segmentation: modular base components combined at the final step.',
        commonMistake: 'Accepting the trade-off ("premium always takes 6 months") instead of redesigning the system boundary.',
        limitations: ['Full 40-principle patent matrices can feel over-engineered for non-engineering offers; stick to contradiction framing and separation principles.'],
        overlapsWith: ['First-Principles Thinking', 'Blue Ocean Value Innovation'],
        practicePrompt:
          'Identify one "impossible trade-off" in your offer (e.g. fast vs thorough) and apply segmentation or prior action to resolve it.',
      },
      {
        id: 'fw-systems-thinking',
        name: 'Systems Thinking',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'Interdisciplinary systems science (Ludwig von Bertalanffy, Jay Forrester, Donella Meadows)',
        purpose: 'Understand how reinforcing loops, balancing loops, delays, and incentives shape outcomes over time.',
        definition:
          'An analytical lens focused on the relationships, feedback loops, stocks, flows, and delayed consequences connecting parts of a business or market.',
        psychologyOrFoundation:
          'Corrects linear, short-term cause-and-effect thinking that overlooks second-order side effects.',
        structure: [
          '1. Map key stocks (customers, trust, cash, capacity) and flows (acquisition, churn, delivery hours).',
          '2. Identify reinforcing loops (referrals, word of mouth) and balancing loops (support overload, ad fatigue).',
          '3. Locate time delays between action and consequence.',
          '4. Intervene at high-leverage points rather than fighting symptoms.',
        ],
        whenToUse: ['Diagnosing churn, scaling bottlenecks, incentive mismatches, and multi-channel growth.'],
        whenNotToUse: ['Isolated micro-decisions with negligible downstream ripple effects.'],
        simpleExample:
          'Aggressive 50% flash discounts spike short-term sales (flow), train buyers to wait for sales (delay), and erode reference price and margin (reinforcing downward loop).',
        commonMistake: 'Optimising one metric (e.g. cheap leads) while breaking a downstream stock (sales team trust and close rate).',
        limitations: ['Easy to over-complicate diagrams until they become unreadable; keep maps focused on 5–8 decisive variables.'],
        overlapsWith: ['Second-Order Thinking', 'Five Whys'],
        practicePrompt:
          'Draw a 5-variable feedback loop showing how discounting affects acquisition, customer quality, support load, and repeat purchase.',
      },
      {
        id: 'fw-cynefin',
        name: 'Cynefin Framework',
        category: 'Thinking and Brainstorming',
        classification: 'management-tool',
        origin: 'Dave Snowden (1999)',
        purpose: 'Match your decision-making and validation style to the predictability of the situation.',
        definition:
          'A sense-making framework categorising contexts into Clear (best practice), Complicated (expert analysis), Complex (probe-sense-respond), Chaotic (act immediately to stabilise), and Confused.',
        psychologyOrFoundation:
          'Stops leaders from applying rigid "best practices" to unpredictable consumer or innovation problems where cause and effect are only visible in hindsight.',
        structure: [
          'Clear: Sense -> Categorise -> Respond (standard checklists).',
          'Complicated: Sense -> Analyse -> Respond (expert diagnosis, financial modeling).',
          'Complex: Probe -> Sense -> Respond (small experiments, MVPs, smoke tests).',
          'Chaotic: Act -> Sense -> Respond (crisis containment).',
        ],
        whenToUse: ['Deciding whether to follow a playbook, hire an expert, or run small market experiments.'],
        whenNotToUse: ['When you use it as an excuse to avoid basic arithmetic in Complicated financial problems.'],
        simpleExample:
          'Setting up invoice tax rules is Clear/Complicated (analyse and comply); launching a new consumer habit app is Complex (run small probes and watch real behaviour).',
        commonMistake: 'Treating a Complex new-market launch like a Complicated spreadsheet exercise.',
        limitations: ['Diagnostic guide only—it tells you how to approach the problem, not what the solution is.'],
        overlapsWith: ['Lean Startup', 'OODA Loop'],
        practicePrompt:
          'Classify three current business tasks into Clear, Complicated, or Complex and adjust your next step accordingly.',
      },
      {
        id: 'fw-ooda-loop',
        name: 'OODA Loop',
        category: 'Thinking and Brainstorming',
        classification: 'management-tool',
        origin: 'Military strategist John Boyd',
        purpose: 'Accelerate learning and strategic adaptation in fast-moving competitive environments.',
        definition:
          'A continuous decision cycle: Observe (gather raw market signals), Orient (update mental models against context and bias), Decide (choose hypothesis), Act (execute test).',
        psychologyOrFoundation:
          'Highlights that Orientation—how you interpret signals without self-deception—governs decision speed and accuracy.',
        structure: ['Observe -> Orient -> Decide -> Act -> feedback into Observe.'],
        whenToUse: ['Competitive launches, live campaign iteration, and early offer validation.'],
        whenNotToUse: ['Long-cycle irreversible infrastructure commitments requiring deep pre-build verification.'],
        simpleExample:
          'Observe buyers stalling at checkout -> Orient around shipping surprise -> Decide to test all-in pricing -> Act for 7 days -> Observe checkout completion.',
        commonMistake: 'Rushing from Observe straight to Act without updating mental models in Orient.',
        limitations: ['Rapid cycling without clear hypotheses can turn into reactive thrashing.'],
        overlapsWith: ['Build-Measure-Learn', 'Cynefin Framework'],
        practicePrompt:
          'Audit your last failed launch through OODA: where did Orientation fail because of an unexamined assumption?',
      },
      {
        id: 'fw-mece-issue-trees',
        name: 'MECE Principle & Issue Trees',
        category: 'Thinking and Brainstorming',
        classification: 'management-tool',
        origin: 'Barbara Minto (Minto Pyramid Principle / McKinsey consulting practice)',
        purpose: 'Break broad business problems into complete, non-overlapping branches so nothing critical is missed.',
        definition:
          'Mutually Exclusive, Collectively Exhaustive (MECE) structuring combined with branching Issue Trees that decompose a root question into testable sub-questions.',
        psychologyOrFoundation:
          'Prevents tunnel vision and double-counting in diagnostic analysis.',
        structure: [
          '1. Define the top-level question clearly (e.g., "Why did monthly profit fall?").',
          '2. Split into non-overlapping branches covering 100% of possibilities (Revenue vs Cost; Volume vs Price).',
          '3. Split each branch until leaves can be tested with data.',
        ],
        whenToUse: ['Diagnosing conversion drops, pricing gaps, and segment sizing.'],
        whenNotToUse: ['Divergent blue-sky ideation where deliberate overlap sparks creative combinations.'],
        simpleExample:
          'Revenue = New Customers + Retained Customers. Each branch splits cleanly into traffic, conversion rate, average order value, and repeat frequency.',
        commonMistake: 'Mixing overlapping categories like "Marketing, Social Media, and Sales" on the same tree level.',
        limitations: ['Analytical structure only; does not generate creative value propositions on its own.'],
        overlapsWith: ['Decision Trees', 'Five Whys'],
        practicePrompt:
          'Build a 3-level MECE issue tree for "Why are qualified prospects not accepting our proposal?"',
      },
      {
        id: 'fw-swot-pestle',
        name: 'SWOT & PESTLE Analysis',
        category: 'Thinking and Brainstorming',
        classification: 'management-tool',
        origin: 'SWOT emerged in 1960s corporate planning (often linked to Albert Humphrey / Stanford Research Institute, though exact single attribution varies); PESTLE evolved from Francis Aguilar’s ETPS scanning (1967)',
        purpose: 'Scan internal capabilities alongside external market and macro forces.',
        definition:
          'SWOT maps internal Strengths/Weaknesses against external Opportunities/Threats; PESTLE scans Political, Economic, Social, Technological, Legal, and Environmental forces.',
        psychologyOrFoundation:
          'Forces outward environmental scanning so teams do not evaluate an offer solely on internal pride.',
        structure: [
          'SWOT: Internal (Strengths, Weaknesses) x External (Opportunities, Threats) -> paired action strategies.',
          'PESTLE: Six macro lenses filtering how regulation, macroeconomics, tech shifts, and norms reshape demand.',
        ],
        whenToUse: ['Market entry evaluation, annual strategic reviews, and risk scanning.'],
        whenNotToUse: ['When filled with vague nouns ("good team", "bad economy") instead of concrete evidence and implications.'],
        simpleExample:
          'An AI healthcare scribe startup checks Legal/Regulatory privacy rules (PESTLE) before assuming hospitals can adopt a consumer-style SaaS signup.',
        commonMistake: 'Confusing internal Weaknesses with external Threats, or stopping at lists without deriving strategic choices.',
        limitations: ['Static snapshot; lists carry equal visual weight unless prioritised by impact and likelihood.'],
        overlapsWith: ['Porter’s Five Forces', 'Risk Assessment'],
        practicePrompt:
          'Run a PESTLE scan on an industry you want to enter and identify 2 Legal or Technological shifts creating new offer opportunities.',
      },
      {
        id: 'fw-decision-trees',
        name: 'Decision Trees & Expected Value',
        category: 'Thinking and Brainstorming',
        classification: 'established-framework',
        origin: 'Decision theory and operations research',
        purpose: 'Compare uncertain strategic paths explicitly using probabilities, payoffs, and downside limits.',
        definition:
          'A branching diagram mapping available choices, uncertain market events, estimated probabilities, and commercial outcomes.',
        psychologyOrFoundation:
          'Counters optimism bias and framing distortion by making downside risks and base rates explicit.',
        structure: [
          '1. Decision node: list mutually exclusive choices.',
          '2. Chance nodes: list plausible outcomes with realistic probability ranges.',
          '3. Payoffs: estimate net cash, time, and reputational impact at each leaf.',
          '4. Check downside survivability before chasing highest average upside.',
        ],
        whenToUse: ['Evaluating pricing model shifts, market launches, or pilot investments under uncertainty.'],
        whenNotToUse: ['When probabilities are fabricated to justify a decision you already made emotionally.'],
        simpleExample:
          'Comparing a $3k custom build with 70% close probability vs a $15k custom pitch with 20% probability and 40 hours of unpaid proposal prep.',
        commonMistake: 'Treating rough subjective probability guesses as mathematical certainty.',
        limitations: ['Output quality cannot exceed the honesty of your input estimates.'],
        overlapsWith: ['Scenario Planning', 'MECE Issue Trees'],
        practicePrompt:
          'Map a two-branch decision tree comparing launching a pre-sale pilot vs building a full product first.',
      },
    ],
  },
  {
    category: 'Market and Customer Research',
    description:
      'Tools for sizing real demand, mapping industry power, dissecting customer segments, and turning messy field evidence into strategic clarity.',
    frameworks: [
      {
        id: 'fw-tam-sam-som',
        name: 'TAM / SAM / SOM Market Sizing',
        category: 'Market and Customer Research',
        classification: 'management-tool',
        origin: 'Venture capital and strategic market planning standard',
        purpose: 'Separate theoretical global market size from the realistic revenue segment you can actually reach and win.',
        definition:
          'Total Addressable Market (all potential demand), Serviceable Available Market (the segment matching your model, geography, and constraints), and Serviceable Obtainable Market (realistic near-term share given distribution and budget).',
        psychologyOrFoundation:
          'Protects founders from top-down fantasy math ("if we get just 1% of a $100B industry...").',
        structure: [
          'TAM: Total annual spend if 100% of potential buyers used a solution.',
          'SAM: Buyers whose language, budget, compliance, and channel fit your specific offer.',
          'SOM: Realistic 12–36 month capture based on acquisition channels, capacity, and conversion math.',
        ],
        whenToUse: ['Evaluating whether a niche is large enough to sustain your revenue goals and pricing.'],
        whenNotToUse: ['When you lack basic pricing or customer count assumptions; do bottom-up counting first.'],
        simpleExample:
          'TAM: all restaurants globally. SAM: independent 20–80 seat restaurants in English-speaking cities without an in-house marketer. SOM: 150 restaurants reachable via local partner referrals in year one.',
        commonMistake: 'Using top-down analyst reports instead of bottom-up customer counts x realistic annual contract value.',
        limitations: ['Static estimates ignore market growth, price elasticity, and competitive reactions.'],
        overlapsWith: ['STP Framework', 'Demand Analysis'],
        practicePrompt:
          'Calculate bottom-up SAM and SOM for a specific B2B or local service you know using real customer counts and annual contract value.',
      },
      {
        id: 'fw-bmc-lean-canvas',
        name: 'Business Model Canvas & Lean Canvas',
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'Business Model Canvas by Alexander Osterwalder & Yves Pigneur (2010); Lean Canvas adapted by Ash Maurya (2010)',
        purpose: 'Map how an offer creates, delivers, and captures value on a single page—and pinpoint riskiest assumptions early.',
        definition:
          'Nine-block visual architectures linking customer segments, value propositions, channels, revenue, and costs (BMC), or problem, solution, unfair advantage, and key metrics (Lean Canvas).',
        psychologyOrFoundation:
          'Prevents isolated "offer daydreaming" by forcing alignment between customer desirability, channel reach, delivery cost, and pricing.',
        structure: [
          'BMC: Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, Cost Structure.',
          'Lean Canvas swaps Key Partners/Activities/Resources/Relationships for Problem, Solution, Key Metrics, and Unfair Advantage.',
        ],
        whenToUse: ['Use Lean Canvas for early-stage uncertain concepts; use Business Model Canvas for established or complex multi-partner businesses.'],
        whenNotToUse: ['As a substitute for talking to real buyers; canvases hold hypotheses, not proof.'],
        simpleExample:
          'Mapping a mobile car-detailing subscription shows that driving time between suburbs destroys gross margin unless route density is grouped by zip code.',
        commonMistake: 'Filling every box with buzzwords and never flagging the riskiest unproven assumption.',
        limitations: ['Does not score competitive intensity or macro regulatory shifts.'],
        overlapsWith: ['Value Proposition Canvas', 'Lean Startup'],
        practicePrompt:
          'Draft a Lean Canvas in 15 minutes and circle the single box whose failure would kill the entire model.',
      },
      {
        id: 'fw-empathy-journey-map',
        name: 'Empathy Mapping & Customer Journey Mapping',
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'Empathy Map originally created by Dave Gray (XPLANE); Journey Mapping evolved across service design',
        purpose: 'Capture what customers see, feel, hear, say, and struggle with across every stage before, during, and after purchase.',
        definition:
          'Empathy Mapping synthesises qualitative buyer perception into sensory and emotional quadrants; Journey Mapping tracks stages, actions, emotions, friction points, and opportunities over time.',
        psychologyOrFoundation:
          'Reveals gaps between what buyers say publicly and the quiet anxieties or workarounds guiding their real decisions.',
        structure: [
          'Empathy Map: Says, Thinks, Does, Feels + Pains & Gains.',
          'Journey Map: Trigger -> Search -> Evaluation -> Purchase -> Onboarding -> Usage -> Renewal/Referral.',
        ],
        whenToUse: ['After 5–15 customer interviews or support ticket audits to spot hidden friction.'],
        whenNotToUse: ['Purely from imagination inside a conference room without customer evidence.'],
        simpleExample:
          'A software buyer "Says" price is fine, "Feels" scared of migrating 4 years of client data, and "Does" delay signing for 4 months.',
        commonMistake: 'Mapping the ideal journey your company wishes happened rather than the messy journey buyers actually experience.',
        limitations: ['Qualitative synthesis tools that still require conversion metrics to prioritise high-impact fixes.'],
        overlapsWith: ['Jobs to Be Done', 'Value Proposition Canvas'],
        practicePrompt:
          'Map the 6 stages of buying a service you purchased recently, noting your sharpest point of anxiety and what relieved it.',
      },
      {
        id: 'fw-kano-model',
        name: 'Kano Model',
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'Noriaki Kano (1984)',
        purpose: 'Distinguish baseline expectations from features that drive satisfaction or delight—and notice features that waste effort.',
        definition:
          'A product and offer prioritisation model classifying attributes into Must-be (basic expectations), One-dimensional (more is better), Attractive (delighters), Indifferent, and Reverse.',
        psychologyOrFoundation:
          'Satisfaction is non-linear: failing a Must-be feature causes immediate rejection, while over-investing in Must-be features yields zero extra willingness to pay.',
        structure: [
          'Must-be: Expected silently (e.g. clean hotel room, working login); absence kills trust.',
          'Performance (One-dimensional): Linearly lifts satisfaction (e.g. faster turnaround, clearer ROI).',
          'Attractive (Delighters): Unexpected value that creates differentiation until competitors copy it.',
          'Indifferent / Reverse: Features buyers ignore or actively dislike (e.g. mandatory bloat).',
        ],
        whenToUse: ['Deciding what belongs in a core offer, what becomes a bonus, and what should be cut.'],
        whenNotToUse: ['When you guess categories instead of asking functional/dysfunctional Kano survey pairs.'],
        simpleExample:
          'In food delivery, warm sealed packaging is Must-be; faster delivery is Performance; a surprise handwritten dietary check-in is Attractive; forced app pop-ups are Reverse.',
        commonMistake: 'Adding Indifferent features to justify a higher price while neglecting a broken Must-be standard.',
        limitations: ['Today’s Attractive feature decays into tomorrow’s Must-be expectation as markets mature.'],
        overlapsWith: ['Value Proposition Canvas', 'Blue Ocean ERRC Grid'],
        practicePrompt:
          'Sort 10 features of your current or target offer into Must-be, Performance, Attractive, and Indifferent.',
      },
      {
        id: 'fw-porters-five-forces',
        name: "Porter's Five Forces",
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'Michael E. Porter (1979, Harvard Business Review)',
        purpose: 'Assess the structural profitability and competitive pressure of an industry before entering or pricing.',
        definition:
          'An industry-structure model evaluating five forces that erode or protect margins: Threat of New Entrants, Bargaining Power of Buyers, Bargaining Power of Suppliers, Threat of Substitutes, and Competitive Rivalry.',
        psychologyOrFoundation:
          'Shows why great execution inside a structurally brutal industry still yields thin margins if buyers or platforms capture all surplus.',
        structure: [
          '1. Rivalry among existing competitors.',
          '2. Threat of new entrants (barriers to entry).',
          '3. Threat of substitutes (different categories solving the same job).',
          '4. Bargaining power of buyers.',
          '5. Bargaining power of suppliers / key platforms.',
        ],
        whenToUse: ['Choosing which market or niche to target and understanding margin ceilings.'],
        whenNotToUse: ['Micro-level ad copy or single-landing-page conversion debugging.'],
        simpleExample:
          'Generic social-media caption freelancers face low barriers to entry, abundant AI substitutes, and high buyer power—forcing differentiation through outcome accountability or niche specialisation.',
        commonMistake: 'Looking only at direct competitors while ignoring substitutes (e.g. spreadsheets, doing nothing, hiring in-house).',
        limitations: ['Under-emphasises complementary ecosystems and rapid business-model innovation.'],
        overlapsWith: ['Blue Ocean Strategy', 'Competitive Positioning'],
        practicePrompt:
          'Score all five forces (Low/Medium/High) for an industry you serve and identify which force most threatens your pricing power.',
      },
      {
        id: 'fw-blue-ocean',
        name: 'Blue Ocean Strategy & Value Innovation',
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'W. Chan Kim & Renée Mauborgne (2004/2005)',
        purpose: 'Escape bloody price wars by simultaneously raising buyer value and lowering or eliminating industry cost drivers.',
        definition:
          'A strategic framework built around Value Innovation and the Eliminate-Reduce-Raise-Create (ERRC) Grid to redefine market boundaries rather than outspend rivals on identical metrics.',
        psychologyOrFoundation:
          'Most competitors compete on the same inherited dimensions (Red Ocean), training buyers to compare only on price.',
        structure: [
          'Eliminate: Which factors the industry takes for granted should be removed?',
          'Reduce: Which factors should be reduced well below industry standard?',
          'Raise: Which factors should be raised well above industry standard?',
          'Create: Which factors should be created that the industry has never offered?',
        ],
        whenToUse: ['When every competitor sounds identical and margins are compressing.'],
        whenNotToUse: ['Eliminating factors buyers genuinely consider non-negotiable Must-bes.'],
        simpleExample:
          'A dental studio eliminates clinical waiting-room chaos, reduces unnecessary multi-visit scheduling, raises transparent upfront pricing, and creates evening express hygiene slots.',
        commonMistake: 'Only doing "Raise and Create" without "Eliminate and Reduce," which creates an unprofitable bloated offer.',
        limitations: ['Successful blue oceans eventually attract imitators; requires ongoing operational discipline.'],
        overlapsWith: ['TRIZ', 'Category Positioning'],
        practicePrompt:
          'Build an ERRC Grid for an overcrowded service category with at least 2 concrete items in every quadrant.',
      },
      {
        id: 'fw-stp-rfm-voc',
        name: 'STP, RFM & Voice of Customer (VoC)',
        category: 'Market and Customer Research',
        classification: 'established-framework',
        origin: 'STP (Wendell Smith / Philip Kotler); RFM (direct-marketing database analytics); VoC (Griffin & Hauser, 1993)',
        purpose: 'Segment markets accurately, prioritise highest-value customer cohorts, and capture exact buyer language.',
        definition:
          'STP (Segmentation, Targeting, Positioning) selects whom to serve and how to stand apart; RFM scores Recency, Frequency, and Monetary value; VoC systematically harvests verbatim customer pains and outcomes.',
        psychologyOrFoundation:
          'Grounds offer messaging and retention priorities in observed purchase history and actual customer vocabulary rather than founder jargon.',
        structure: [
          'STP: Divide market by needs/behaviour -> Evaluate segment profitability -> Craft positioning.',
          'RFM: Score customers on Recency, Frequency, Monetary spend to tailor retention offers.',
          'VoC: Capture verbatim quotes from interviews, reviews, lost-deal notes, and support logs.',
        ],
        whenToUse: ['Preparing offer positioning, prioritising retention campaigns, and writing value propositions.'],
        whenNotToUse: ['Treating tiny convenience samples of friends as representative VoC data.'],
        simpleExample:
          'RFM flags loyal quarterly buyers who stopped ordering 90 days ago; VoC reveals they switched because refill sizes ran out mid-month.',
        commonMistake: 'Segmenting solely by age or job title when buying motivation varies within the same demographic.',
        limitations: ['RFM is backward-looking and works poorly for one-time or long-cycle purchases.'],
        overlapsWith: ['ICP & Buyer Personas', 'Jobs to Be Done'],
        practicePrompt:
          'Collect 15 real customer reviews of a competitor and tag every pain, desired outcome, and hesitation verbatim.',
      },
    ],
  },
  {
    category: 'Consumer Psychology',
    description:
      'Evidence-grounded models of human motivation, attention, memory, emotion, social identity, and behavioural decision-making—separating empirical findings from marketing myths.',
    frameworks: [
      {
        id: 'fw-sdt',
        name: 'Self-Determination Theory (SDT)',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'Edward L. Deci & Richard M. Ryan (1985, 2000)',
        purpose: 'Explain sustainable intrinsic vs extrinsic motivation through three universal psychological needs.',
        definition:
          'An empirically backed macro-theory of human motivation proposing that engagement and well-being thrive when Autonomy (choice/volition), Competence (mastery/capability), and Relatedness (connection/belonging) are supported.',
        psychologyOrFoundation:
          'Peer-reviewed empirical psychology across education, health, work, and consumer engagement.',
        structure: [
          'Autonomy: Feeling in control of one’s choices rather than coerced.',
          'Competence: Feeling capable of succeeding with the product or skill.',
          'Relatedness: Feeling understood, respected, and connected to others.',
        ],
        whenToUse: ['Designing onboarding, coaching, SaaS products, memberships, and persuasive copy that respects buyer agency.'],
        whenNotToUse: ['Assuming external cash rewards will fix a product that makes users feel incompetent or trapped.'],
        simpleExample:
          'A language app loses users when streaks feel punitive (hurts Autonomy) or lessons jump too fast (hurts Competence). Fixing first-week quick wins restores Competence.',
        commonMistake: 'Overusing extrinsic bribes (points, discounts) that crowd out intrinsic interest.',
        limitations: ['Explains motivation quality well, though short-term impulse buys may still be driven by situational cues.'],
        overlapsWith: ['Fogg Behaviour Model', 'Perceived Likelihood of Achievement'],
        practicePrompt:
          'Audit a product onboarding flow for Autonomy, Competence, and Relatedness—where does the user feel controlled or confused?',
      },
      {
        id: 'fw-prospect-theory',
        name: 'Prospect Theory & Loss Aversion',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'Daniel Kahneman & Amos Tversky (1979, Econometrica)',
        purpose: 'Explain how people evaluate gains and losses relative to a reference point rather than absolute wealth.',
        definition:
          'A behavioural decision theory showing that people value outcomes relative to a subjective reference point, exhibit diminishing sensitivity away from that point, weigh losses more heavily than equivalent gains (often around ~2x in classic risky gambles, though context-dependent), and overweight small probabilities.',
        psychologyOrFoundation:
          'Landmark empirical cognitive psychology and behavioural economics research.',
        structure: [
          '1. Reference dependence: Buyers compare offers against what they expect or already hold.',
          '2. Asymmetric value curve: Losing $100 feels sharper than gaining $100 feels pleasurable.',
          '3. Certainty effect & reflection effect: Risk aversion in gains, risk seeking to avoid sure losses.',
        ],
        whenToUse: ['Understanding why buyers cling to inferior status-quo tools, why guarantees reduce fear, and how price framing shifts perception.'],
        whenNotToUse: ['Blindly claiming "losses always hurt exactly twice as much in every retail checkout"—real-world loss aversion depends on attachment, framing, and stakes.'],
        simpleExample:
          'A clinic frames check-ups around protecting the mobility you already enjoy rather than abstract future percentages.',
        commonMistake: 'Using fear-mongering scare tactics instead of addressing legitimate perceived downside risk.',
        limitations: ['Empirical magnitudes vary significantly across consumer goods, routine purchases, and cultures; not a universal cheat code.'],
        overlapsWith: ['Status Quo Bias', 'Endowment Effect', 'Risk Reversal'],
        practicePrompt:
          'Identify the customer’s current reference point before seeing your offer, and show how your guarantee neutralises the felt loss of switching.',
      },
      {
        id: 'fw-dual-process-elm',
        name: 'Dual Process Theory & Elaboration Likelihood Model (ELM)',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'Dual Process (Wason & Evans; Kahneman Popularisation System 1/2); ELM by Richard Petty & John Cacioppo (1986)',
        purpose: 'Understand when buyers rely on fast mental shortcuts versus careful logical scrutiny.',
        definition:
          'Dual Process accounts contrast fast, automatic, low-effort processing with slow, deliberate, analytical evaluation; ELM explains persuasion via a Central Route (careful argument evaluation when motivation and ability are high) versus a Peripheral Route (cues like aesthetics, authority, or familiarity when involvement is low).',
        psychologyOrFoundation:
          'Foundational empirical research in cognitive and social psychology.',
        structure: [
          'High motivation + high ability -> Central Route: buyers demand specs, proof, unit logic, and clear terms.',
          'Low motivation or low ability -> Peripheral Route: buyers lean on brand familiarity, design clarity, and social cues.',
        ],
        whenToUse: ['Tailoring offer pages and sales decks for high-involvement B2B deals versus low-involvement everyday purchases.'],
        whenNotToUse: ['Treating "System 1 vs System 2" as two separate physical brain regions—they are functional processing modes, not two little brains inside the skull.'],
        simpleExample:
          'Buying a $4 toothbrush uses peripheral cues (familiar brand, clean packaging); choosing a $40,000 ERP platform triggers central scrutiny (security audits, case evidence, ROI math).',
        commonMistake: 'Writing hype-heavy peripheral slogans for sceptical high-involvement buyers who need concrete evidence.',
        limitations: ['Real buying journeys weave fast intuitive impressions and deliberate checks together continuously.'],
        overlapsWith: ['Cognitive Load Theory', 'High vs Low Involvement Buying'],
        practicePrompt:
          'Compare a $15 consumer offer and a $5,000 B2B offer: list the peripheral cues and central-route evidence each buyer requires.',
      },
      {
        id: 'fw-fogg-comb',
        name: 'Fogg Behaviour Model (B=MAP) & COM-B Model',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'B.J. Fogg (2009); COM-B by Susan Michie, Maartje van Stralen & Robert West (2011)',
        purpose: 'Diagnose why buyers fail to act—even when they claim they want the outcome.',
        definition:
          'Fogg states Behaviour occurs when Motivation, Ability, and a Prompt converge simultaneously (B=MAP); COM-B models Behaviour as an interaction of Capability (physical/psychological), Opportunity (physical/social), and Motivation (reflective/automatic).',
        psychologyOrFoundation:
          'COM-B is widely validated in implementation and behavioural science; Fogg’s B=MAP is a widely taught applied behaviour-design model.',
        structure: [
          'Fogg: Increase Motivation, simplify Ability (reduce time/money/effort/brain cycles), deliver a timely Prompt.',
          'COM-B: Capability + Opportunity + Motivation -> Behaviour.',
        ],
        whenToUse: ['Diagnosing abandoned signups, uncompleted onboarding, and low trial-to-paid conversion.'],
        whenNotToUse: ['Trying to shout louder with hype Prompts when Ability or Opportunity is blocked.'],
        simpleExample:
          'Users want to log expenses (Motivation) and get a daily reminder (Prompt), but uploading paper receipts takes 6 steps (low Ability/Capability) -> simplify to one-tap photo capture.',
        commonMistake: 'Trying to boost motivation with pep talks instead of removing a 2-minute friction barrier.',
        limitations: ['Strong diagnostic tools, though they do not determine commercial pricing or competitive differentiation.'],
        overlapsWith: ['EAST Framework', 'Buying Friction'],
        practicePrompt:
          'Audit a step where users drop off in an offer using COM-B: is the block Capability, Opportunity, or Motivation?',
      },
      {
        id: 'fw-east-mindspace',
        name: 'EAST Framework & MINDSPACE',
        category: 'Consumer Psychology',
        classification: 'established-framework',
        origin: 'Behavioural Insights Team (UK) — MINDSPACE (Dolan et al., 2010) and EAST (2014)',
        purpose: 'Design ethical choice architecture that makes helpful decisions effortless and transparent.',
        definition:
          'EAST recommends making target actions Easy, Attractive, Social, and Timely; MINDSPACE summarises nine contextual influences (Messenger, Incentives, Norms, Defaults, Salience, Priming, Affect, Commitments, Ego).',
        psychologyOrFoundation:
          'Synthesised from field trials and behavioural economics literature in public policy and consumer contexts.',
        structure: [
          'Easy: Defaults, friction reduction, plain language.',
          'Attractive: Clear salience, relevant framing, fair incentives.',
          'Social: Honest norms and peer proof.',
          'Timely: Prompting when buyers are naturally receptive (life transitions, immediate need).',
        ],
        whenToUse: ['Improving onboarding completion, renewal flows, and clear plan selection.'],
        whenNotToUse: ['Building "sludge"—hidden cancellation steps, pre-checked unwanted add-ons, or deceptive defaults.'],
        simpleExample:
          'Sending a tax-prep checklist 14 days before tax filing deadline (Timely) with pre-filled last-year categories (Easy).',
        commonMistake: 'Using defaults to trap users into unwanted subscriptions, which destroys long-term trust and triggers chargebacks.',
        limitations: ['Nudges produce modest shifts when underlying value is weak; they cannot rescue a bad product.'],
        overlapsWith: ['Choice Architecture', 'Nudge Theory'],
        practicePrompt:
          'Apply Easy, Attractive, Social, and Timely to redesign a clunky free-trial onboarding flow.',
      },
      {
        id: 'fw-cognitive-load-dissonance',
        name: 'Cognitive Load Theory & Cognitive Dissonance Theory',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'Cognitive Load Theory by John Sweller (1988); Cognitive Dissonance Theory by Leon Festinger (1957)',
        purpose: 'Prevent mental overload during evaluation and reduce post-purchase regret after buying.',
        definition:
          'Cognitive Load Theory describes working-memory limits across intrinsic, extraneous, and germane load; Cognitive Dissonance describes the mental discomfort when beliefs or choices conflict with outcomes or self-image.',
        psychologyOrFoundation:
          'Decades of replicated experimental cognitive and social psychology.',
        structure: [
          'Cognitive Load: Strip extraneous clutter (confusing tiers, jargon, dense forms) so working memory grasps core value effortlessly.',
          'Cognitive Dissonance: After big purchases, buyers hunt for reassurance ("Did I overpay?"). Immediate confirmation and early wins resolve dissonance.',
        ],
        whenToUse: ['Simplifying pricing tables, checkout flows, and Day-1 post-purchase emails/onboarding.'],
        whenNotToUse: ['Removing essential legal or risk disclosures under the excuse of "reducing cognitive load."'],
        simpleExample:
          'Trimming 7 overlapping SaaS plans down to 3 clear tiers (Load) and sending a welcome checklist delivering one quick win in 10 minutes (Dissonance).',
        commonMistake: 'Going silent immediately after taking payment, leaving high-ticket buyers alone with buyer’s remorse.',
        limitations: ['Reducing cognitive load helps comprehension, not necessarily desirability if the core benefit is weak.'],
        overlapsWith: ['Choice Overload', 'Peak-End Rule'],
        practicePrompt:
          'Inspect a confusing pricing page and cut 40% of extraneous load without hiding critical terms.',
      },
      {
        id: 'fw-social-identity-diffusion',
        name: 'Social Identity Theory & Diffusion of Innovations',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'Social Identity Theory by Henri Tajfel & John Turner (1979); Diffusion of Innovations by Everett Rogers (1962)',
        purpose: 'Understand how group identity shapes product adoption and why early adopters differ dramatically from mainstream buyers.',
        definition:
          'Social Identity Theory explains how group membership shapes self-concept and in-group preferences; Diffusion of Innovations segments adoption across Innovators, Early Adopters, Early Majority, Late Majority, and Laggards.',
        psychologyOrFoundation:
          'Established sociological and psychological research traditions.',
        structure: [
          'Social Identity: Buyers ask "Do people like me use this?" and signal belonging or values through brands.',
          'Diffusion: Early Adopters buy vision and edge; Early Majority demands proven peer proof, reliability, and low switching risk.',
        ],
        whenToUse: ['Positioning new categories and crossing from enthusiastic early users to cautious mainstream buyers.'],
        whenNotToUse: ['Assuming early-adopter hype guarantees mainstream demand without building mainstream trust signals.'],
        simpleExample:
          'An electric bike brand shifts messaging from hobbyist battery specs (Early Adopters) to school-run safety, local service centres, and neighbour reviews (Early Majority).',
        commonMistake: 'Using bleeding-edge hype messaging when trying to sell to conservative enterprise or mainstream buyers.',
        limitations: ['Diffusion curves describe aggregate patterns, not guaranteed timelines for any single product.'],
        overlapsWith: ['Market Sophistication', 'Status Signalling'],
        practicePrompt:
          'Write two versions of the same offer pitch: one for Early Adopters and one for cautious Early Majority buyers.',
      },
      {
        id: 'fw-tpb-hook',
        name: 'Theory of Planned Behaviour & Hook Model',
        category: 'Consumer Psychology',
        classification: 'scientific-theory',
        origin: 'TPB by Icek Ajzen (1985/1991); Hook Model by Nir Eyal (2014, commercial/practitioner habit framework)',
        purpose: 'Contrast attitude/norm/control predictors of intention (TPB) with habit-loop product mechanics (Hook).',
        definition:
          'TPB (scientific theory) models behavioural intention via Attitude, Subjective Norms, and Perceived Behavioural Control; the Hook Model (practitioner framework) maps Trigger -> Action -> Variable Reward -> Investment.',
        psychologyOrFoundation:
          'TPB is extensively studied in empirical psychology; the Hook Model synthesises operant conditioning and product design practice and must be applied with strict ethical boundaries.',
        structure: [
          'TPB: Attitude toward outcome + Social norm pressure + Perceived control -> Intention -> Behaviour.',
          'Hook: External/Internal Trigger -> Simple Action -> Variable Reward -> User Investment.',
        ],
        whenToUse: ['Use TPB to diagnose intention-action gaps; use Hook responsibly only for products that genuinely improve user life (fitness, learning, productivity).'],
        whenNotToUse: ['Do NOT use variable rewards to manufacture compulsive gambling-like loops or exploit vulnerable users.'],
        simpleExample:
          'A budgeting app uses TPB insights to build Perceived Control ("5-minute setup") and a benign Hook investment (custom savings goals users return to check).',
        commonMistake: 'Confusing Nir Eyal’s commercial Hook loop with a standalone psychological law, or building manipulative notification spam.',
        limitations: ['TPB shows an intention-behaviour gap when habits or friction intervene; Hook does not create value where utility is absent.'],
        overlapsWith: ['Habit Formation', 'SDT'],
        practicePrompt:
          'Explain the ethical line between helpful habit design (e.g. physical therapy adherence) and manipulative compulsion loops.',
      },
    ],
  },
  {
    category: 'Offer and Value Creation',
    description:
      'Commercial engineering models that convert raw skills, products, or insights into structured, high-clarity, low-friction offers.',
    frameworks: [
      {
        id: 'fw-value-proposition-canvas',
        name: 'Value Proposition Canvas',
        category: 'Offer and Value Creation',
        classification: 'established-framework',
        origin: 'Alexander Osterwalder, Yves Pigneur, Greg Bernarda & Alan Smith (2014)',
        purpose: 'Achieve direct fit between what customers struggle to accomplish and what your offer actually delivers.',
        definition:
          'A two-sided map pairing a Customer Profile (Jobs, Pains, Gains) with a Value Map (Products & Services, Pain Relievers, Gain Creators).',
        psychologyOrFoundation:
          'Grounds offer design in concrete relief of ranked customer pains rather than feature checklists.',
        structure: [
          'Customer Profile: Functional/social/emotional Jobs + ranked Pains + desired Gains.',
          'Value Map: Specific deliverables + Pain Relievers (how you remove top pains) + Gain Creators (how you deliver top gains).',
          'Fit Check: Does each major pain/gain have a verified mechanism?',
        ],
        whenToUse: ['Before writing sales copy or bundling bonuses, to verify real problem-solution fit.'],
        whenNotToUse: ['With unranked laundry lists where mild inconveniences sit beside existential pains.'],
        simpleExample:
          'Pain: "I lose receipts and panic at tax time." Pain Reliever: "Auto-forward inbox receipt sorter with quarterly accountant-ready summary."',
        commonMistake: 'Filling the Value Map first, then inventing customer pains backward to match your features.',
        limitations: ['Focuses on value fit, not pricing power or acquisition economics.'],
        overlapsWith: ['Jobs to Be Done', 'Business Model Canvas'],
        practicePrompt:
          'Map 3 ranked customer pains for your offer and write 1 concrete Pain Reliever mechanism for each.',
      },
      {
        id: 'fw-jtbd',
        name: 'Jobs to Be Done (JTBD) & Forces of Progress',
        category: 'Offer and Value Creation',
        classification: 'established-framework',
        origin: 'Popularised by Clayton Christensen, Anthony Ulwick (Outcome-Driven Innovation), Bob Moesta & Chris Spiek',
        purpose: 'Uncover the deeper progress customers hire a product to make—and the forces blocking them from switching.',
        definition:
          'A lens treating customers as "hiring" solutions to make progress in a specific situation across Functional, Emotional, and Social jobs, shaped by four switching forces: Push, Pull, Anxiety, and Habit.',
        psychologyOrFoundation:
          'Explains why demographic peers buy differently and why non-consumption or spreadsheets are often your largest competitor.',
        structure: [
          'Job Dimensions: Functional (task), Emotional (how I want to feel), Social (how I want to be seen).',
          'Forces of Progress: Push of current pain + Pull of new outcome vs Anxiety of switching + Habit of current routine.',
        ],
        whenToUse: ['Diagnosing why buyers agree your offer is good yet fail to switch from their messy workaround.'],
        whenNotToUse: ['Relying on hypothetical future questions ("Would you buy X?") instead of interviewing recent switchers.'],
        simpleExample:
          'A commuter hires a podcast not for "audio files," but to feel productive and calm during a 45-minute traffic jam.',
        commonMistake: 'Writing job statements that sneak your product feature inside ("Customer wants to buy a CRM").',
        limitations: ['Requires skilled retrospective interviewing; superficial surveys miss anxiety and habit forces.'],
        overlapsWith: ['Value Proposition Canvas', 'Status Quo Bias'],
        practicePrompt:
          'Interview yourself or a buyer on a recent switch and map Push, Pull, Anxiety, and Habit.',
      },
      {
        id: 'fw-value-equation',
        name: 'The Value Equation',
        category: 'Offer and Value Creation',
        classification: 'practitioner-heuristic',
        origin: 'Popularised in modern direct-response and offer strategy by Alex Hormozi ($100M Offers, 2021)',
        purpose: 'Provide a memorable strategic checklist for increasing perceived and real offer value without defaulting to discounts.',
        definition:
          'A practitioner heuristic expressing perceived value as: (Desired Outcome × Perceived Likelihood of Achievement) ÷ (Time Delay × Effort & Sacrifice). Clearly NOT a literal mathematical or scientific law, but a practical lever check.',
        psychologyOrFoundation:
          'Aligns with psychological principles of expectancy, temporal discounting (delay), and cognitive/physical effort friction.',
        structure: [
          'Numerator 1 — Desired Outcome: Make the end result concrete and meaningful.',
          'Numerator 2 — Perceived Likelihood: Increase credible proof, track record, and clear delivery mechanism.',
          'Denominator 1 — Time Delay: Deliver meaningful early wins quickly.',
          'Denominator 2 — Effort & Sacrifice: Remove setup chores, confusion, and disruption.',
        ],
        whenToUse: ['Upgrading a commodity service into a compelling, differentiated offer stack.'],
        whenNotToUse: [
          'Treating it as a scientific formula with plug-in numbers, or using fake claims to inflate "Perceived Likelihood" without real delivery capability.',
        ],
        simpleExample:
          'Instead of selling "6 months of accounting cleanup" (high delay, high effort), deliver a "48-Hour Bookkeeping Reset" with one-click bank connect (low delay, low effort).',
        commonMistake: 'Exaggerating the Desired Outcome ("make millions overnight") which actually crashes Perceived Likelihood among smart buyers.',
        limitations: [
          'Practitioner heuristic—does not model price elasticity, competitive substitutes, brand equity, or operational gross margin.',
        ],
        overlapsWith: ['Value Proposition Canvas', 'Risk Reversal'],
        practicePrompt:
          'Take a slow, high-effort service and redesign one component in each of the four Value Equation levers without making any unrealistic promises.',
      },
      {
        id: 'fw-offer-stack-bundles',
        name: 'Offer Stack & Bundle Architecture',
        category: 'Offer and Value Creation',
        classification: 'practitioner-heuristic',
        origin: 'Direct-response marketing and packaging strategy',
        purpose: 'Package core delivery together with targeted bonuses and tools that solve downstream obstacles.',
        definition:
          'Structuring an offer as a Core Deliverable plus high-relevance Bonuses, Accelerators, and Safeguards where every piece resolves a real objection or next-step bottleneck.',
        psychologyOrFoundation:
          'Leverages mental accounting and perceived completeness—buyers pay more confidently when downstream implementation hurdles are already handled.',
        structure: [
          '1. Core Offer: Solves the primary problem.',
          '2. Friction-Removing Bonus: Solves the next immediate obstacle caused by using the core offer.',
          '3. Speed/Proof Asset: Templates, checklists, or setup support reducing effort.',
          '4. Risk Reversal: Clear terms reducing downside fear.',
        ],
        whenToUse: ['Turning bare-bones services or digital products into complete transformation packages.'],
        whenNotToUse: ['Stuffing unrelated "valued at $997" filler PDFs that insult buyer intelligence.'],
        simpleExample:
          'Selling a standing desk (Core) + cable management tray (next obstacle) + 10-minute posture setup guide (Speed/Ease).',
        commonMistake: 'Inflating fake retail values on low-quality bonuses, which destroys credibility.',
        limitations: ['Too many stacked items can raise cognitive load and make the core promise blurry.'],
        overlapsWith: ['Value Equation', 'Good-Better-Best Pricing'],
        practicePrompt:
          'Audit a bundle you have seen: cut every filler item and design 2 genuinely useful obstacle-removing bonuses.',
      },
      {
        id: 'fw-productised-service',
        name: 'Productised Service & Tiered Offer Architecture (Good-Better-Best)',
        category: 'Offer and Value Creation',
        classification: 'practitioner-heuristic',
        origin: 'Consulting/agency productisation practice and classic Good-Better-Best retail/SaaS pricing design',
        purpose: 'Replace unpredictable custom hourly quotes with clear, repeatable scopes and self-selecting price tiers.',
        definition:
          'Productised services package expertise into a fixed scope, timeline, and price; Good-Better-Best structures three distinct tiers matching entry, core target, and premium buyer needs.',
        psychologyOrFoundation:
          'Reduces ambiguity aversion (buyers know exact price and scope upfront) and uses reference anchoring across tiers to clarify value differences.',
        structure: [
          'Productised Service: Fixed Problem + Fixed Process + Fixed Deliverables + Fixed Price + Clear Exclusion List.',
          'Good-Better-Best: Entry (essential outcome) / Best-Fit Core (most customers) / Premium (speed, done-for-you, or priority access).',
        ],
        whenToUse: ['Agencies, freelancers, B2B services, and SaaS plans wanting faster sales cycles and predictable margins.'],
        whenNotToUse: ['Truly bespoke enterprise crises where scope cannot be standardised safely without discovery.'],
        simpleExample:
          'A copywriter replaces "$150/hr" with "Landing Page Conversion Rewrite: 10-day sprint, wireframe + copy + 2 revisions, $2,800 flat."',
        commonMistake: 'Forgetting to state exclusions, leading to silent scope creep that kills margin.',
        limitations: ['Requires strict discipline to say no to out-of-scope custom requests—or price them as separate add-ons.'],
        overlapsWith: ['Value-Based Pricing', 'Price Anchoring'],
        practicePrompt:
          'Turn an hourly service into a 3-tier Good-Better-Best offer with explicit deliverables and exclusions.',
      },
      {
        id: 'fw-risk-reversal-pricing',
        name: 'Value-Based Pricing, Price Anchoring & Risk Reversal',
        category: 'Offer and Value Creation',
        classification: 'established-framework',
        origin: 'Pricing economics and behavioural pricing research (Monroe, Nagle, Thaler)',
        purpose: 'Align price with delivered economic/emotional value while lowering perceived downside for honest buyers.',
        definition:
          'Value-based pricing sets price relative to customer alternatives and outcome value rather than cost-plus markup; Price Anchoring shapes the reference benchmark; Risk Reversal shifts performance uncertainty via clear conditional or satisfaction guarantees.',
        psychologyOrFoundation:
          'Grounded in reference-price theory, willingness-to-pay variance, and perceived risk reduction.',
        structure: [
          '1. Quantify cost of inaction and next-best alternative.',
          '2. Set price to capture a fair fraction of created value while preserving healthy contribution margin.',
          '3. Frame against an honest relevant benchmark (anchor).',
          '4. Pair with an economically sustainable guarantee tied to clear conditions.',
        ],
        whenToUse: ['When your solution creates measurable financial, time, or risk-reduction value far above delivery cost.'],
        whenNotToUse: ['Unconditional "double your money back" guarantees on outcomes you do not control (e.g., client never implements).'],
        simpleExample:
          'A conditional guarantee: "Complete the 3 setup steps in 14 days; if your team does not save at least 5 hours in month one, we refund 100%."',
        commonMistake: 'Pricing purely by adding 20% onto hours worked, leaving massive value uncaptured or ignoring low-margin segments.',
        limitations: ['Value-based pricing fails if buyers cannot verify or believe the claimed value before buying.'],
        overlapsWith: ['Prospect Theory', 'Guarantee Economics'],
        practicePrompt:
          'Design a conditional guarantee that protects honest buyers while preventing lazy abuse.',
      },
    ],
  },
  {
    category: 'Business and Validation',
    description:
      'Disciplined experimentation frameworks for testing hypotheses, prioritising high-leverage moves, and separating genuine market demand from polite compliments.',
    frameworks: [
      {
        id: 'fw-lean-bml',
        name: 'Lean Startup & Build-Measure-Learn',
        category: 'Business and Validation',
        classification: 'established-framework',
        origin: 'Eric Ries (2011), building on Steve Blank’s Customer Development',
        purpose: 'Minimise wasted months building products nobody wants by running fast validated-learning loops.',
        definition:
          'An iterative venture methodology testing core business hypotheses through Minimal Viable Products (MVPs), real customer behaviour metrics, and structured pivot-or-persevere decisions.',
        psychologyOrFoundation:
          'Counters sunk-cost attachment and founder confirmation bias by forcing early external reality checks.',
        structure: [
          '1. State riskiest assumption as a falsifiable hypothesis.',
          '2. Build the smallest test (MVP / concierge / pre-sale) that measures real action.',
          '3. Measure behaviour (payments, deposits, usage), not compliments.',
          '4. Learn and decide: iterate, pivot, or stop.',
        ],
        whenToUse: ['New offers, untested niches, unproven pricing, and new business models.'],
        whenNotToUse: ['Safety-critical medical, aviation, or regulated financial products where "move fast and break things" harms users.'],
        simpleExample:
          'Before building an automated meal-planning app, manually build 10 weekly PDF plans via WhatsApp for $19/month to verify people renew.',
        commonMistake: 'Releasing a buggy, unusable product and excusing poor quality as "just an MVP."',
        limitations: ['Small early tests can under-predict scaling bottlenecks or enterprise procurement rules.'],
        overlapsWith: ['Pretotyping', 'Experiment Design'],
        practicePrompt:
          'Take an offer you want to build over 3 months and design a 7-day concierge MVP test.',
      },
      {
        id: 'fw-pretotyping',
        name: 'Pretotyping',
        category: 'Business and Validation',
        classification: 'management-tool',
        origin: 'Alberto Savoia (Stanford / Google, 2009–2011)',
        purpose: 'Verify "Would people actually buy or use this?" before writing software or manufacturing inventory.',
        definition:
          'Testing market demand using ultra-low-cost simulations (Fake Door, Pinocchio, Mechanical Turk, Infiltrator) to collect Your Own Data (YODA) rather than opinions.',
        psychologyOrFoundation:
          'Bridges the gap between stated hypothetical intent ("I would totally buy that!") and real skin-in-the-game behaviour.',
        structure: [
          '1. Define a concrete Market Engagement Hypothesis (e.g. "At least 10% of visitors click Buy Now / leave a refundable deposit").',
          '2. Run a tiny real-world test (pop-up booth, landing page checkout intent, manual backend).',
          '3. Measure real action rate against a pre-set pass/fail threshold.',
        ],
        whenToUse: ['Early demand validation before spending capital on tooling, inventory, or engineering.'],
        whenNotToUse: ['Deceiving customers into thinking an unavailable regulated service is live without transparent communication.'],
        simpleExample:
          'Before printing 1,000 planners, put a clear pre-order page up with a 30-day delivery date and refund promise if minimum orders are not met.',
        commonMistake: 'Running a Fake Door test without setting a numeric success threshold beforehand, then moving goalposts afterward.',
        limitations: ['Tests initial interest better than long-term retention or operational delivery cost.'],
        overlapsWith: ['Smoke Tests', 'Pre-selling'],
        practicePrompt:
          'Design an ethical smoke test for a new offer with a clear numeric pass/fail rule.',
      },
      {
        id: 'fw-prioritisation-ice-rice',
        name: 'ICE Scoring, RICE Scoring & Impact-Effort Matrix',
        category: 'Business and Validation',
        classification: 'management-tool',
        origin: 'ICE popularised by Sean Ellis; RICE developed at Intercom (Sean McBride); Impact-Effort is classic portfolio triage',
        purpose: 'Rank competing ideas, problems, and experiments objectively instead of chasing the loudest voice.',
        definition:
          'Scoring tools ranking options by Impact, Confidence, and Ease (ICE), adding Reach (RICE = Reach × Impact × Confidence ÷ Effort), or plotting 2×2 Impact vs Effort.',
        psychologyOrFoundation:
          'Forces explicit Confidence penalties on unverified guesses so shiny unproven ideas do not outrank evidence-backed fixes.',
        structure: [
          'ICE: (Impact + Confidence + Ease) / 3 or product.',
          'RICE: (Reach × Impact × Confidence) / Person-Months of Effort.',
          'Matrix: Quick Wins (High Impact/Low Effort), Strategic Bets (High/High), Fill-ins (Low/Low), Time Sinks (Low/High).',
        ],
        whenToUse: ['Choosing which of 20 brainstormed ideas or experiments to run first.'],
        whenNotToUse: ['Pretending subjective 1–10 scores are exact science; use scores to spark rigorous debate.'],
        simpleExample:
          'Fixing a confusing checkout button beats building an entire referral portal because Reach, Confidence, and Ease are all dramatically higher.',
        commonMistake: 'Giving every favourite idea a Confidence of 9/10 with zero customer data.',
        limitations: ['Ignores strategic sequencing—sometimes a lower-score foundational fix unlocks three bigger wins later.'],
        overlapsWith: ['Decision Trees', 'Experiment Design'],
        practicePrompt:
          'Score 5 current project ideas using RICE, tying Confidence strictly to observed evidence.',
      },
      {
        id: 'fw-ab-experiment-design',
        name: 'Experiment Design & A/B Testing Discipline',
        category: 'Business and Validation',
        classification: 'established-framework',
        origin: 'Statistical experimental design (Ronald Fisher) adapted to digital product and pricing experimentation',
        purpose: 'Test cause-and-effect changes cleanly without fooling yourself with random noise.',
        definition:
          'Structured hypothesis testing comparing a control against a single isolated variation (or controlled pricing/offer test) with pre-specified sample size, primary metric, and duration.',
        psychologyOrFoundation:
          'Guards against false positives, peeking bias, seasonality illusions, and post-hoc storytelling.',
        structure: [
          '1. Hypothesis: Changing [X] for [Segment] will improve [Metric] because [Mechanism].',
          '2. Pre-register primary metric, secondary guardrail metric (e.g. refund rate), and minimum sample size.',
          '3. Randomise cleanly and wait until full runtime completes.',
          '4. Interpret both statistical confidence and practical commercial significance.',
        ],
        whenToUse: ['High-traffic landing pages, pricing tier tests, email sequences, and onboarding variants.'],
        whenNotToUse: ['Low-traffic businesses with 40 visitors a week—use qualitative interviews and concierge sales instead of tiny underpowered A/B splits.'],
        simpleExample:
          'Testing a 30-day conditional guarantee vs no guarantee while watching BOTH checkout rate and 60-day refund rate as a guardrail.',
        commonMistake: 'Stopping an A/B test after 18 conversions because Variant B happens to be ahead on Tuesday.',
        limitations: ['A/B tests measure local incremental improvements well, but cannot tell you whether an entirely different business model exists.'],
        overlapsWith: ['Lean Startup', 'Conversion Measurement'],
        practicePrompt:
          'Write a complete experiment brief—including one guardrail metric—for testing a new price or guarantee.',
      },
    ],
  },
];

export const course3FrameworkSelectionGuide: FrameworkSelectionRule[] = [
  {
    goal: 'I need to understand why a metric or customer metric is failing at its root.',
    recommendedFramework: 'Five Whys + MECE Issue Tree',
    why: 'Issue Trees prevent blind spots across revenue/cost branches, while Five Whys drills down past surface symptoms to operational or psychological causes.',
  },
  {
    goal: 'Everyone in my market sells the exact same offer and competes on price.',
    recommendedFramework: 'First-Principles Thinking + Blue Ocean ERRC Grid',
    why: 'First-principles strips inherited conventions; ERRC forces you to Eliminate and Reduce industry bloat while raising unique value.',
  },
  {
    goal: 'I have a raw skill or product and need to package it into a compelling offer.',
    recommendedFramework: 'Jobs to Be Done + Value Proposition Canvas + Value Equation (Heuristic)',
    why: 'JTBD uncovers functional/emotional/social progress, VPC aligns pain relievers, and the Value Equation audits outcome, proof, speed, and effort.',
  },
  {
    goal: 'Buyers say they like my idea, yet nobody pulls out a credit card.',
    recommendedFramework: 'Forces of Progress + 5 Perceived Risks + Pretotyping',
    why: 'Separates polite compliments from real willingness to pay by diagnosing Switching Anxiety, Habit, and Risk barriers.',
  },
  {
    goal: 'I need to generate 30+ non-obvious offer variations quickly.',
    recommendedFramework: 'SCAMPER + Reverse Brainstorming + Lotus Blossom',
    why: 'SCAMPER systematically transforms features, Reverse exposes hidden friction, and Lotus Blossom forces deep multi-angle expansion.',
  },
  {
    goal: 'I want to raise prices without losing good customers.',
    recommendedFramework: 'Good-Better-Best Tiering + Value-Based Pricing + Conditional Risk Reversal',
    why: 'Reframes the benchmark anchor, aligns price with measurable outcomes, and reduces buyer downside without cheapening the brand.',
  },
];

export const course3CaseStudies: CaseStudyEntry[] = [
  {
    id: 'cs-slack-pivot',
    title: 'Slack: Internal Communication Tool Pivoted Into Workplace SaaS',
    companyOrSubject: 'Slack (Tiny Speck)',
    industry: 'SaaS / B2B Collaboration',
    outcome: 'success',
    isDocumentedCase: true,
    sourceNote: 'Based on publicly documented company history (Stewart Butterfield / Tiny Speck’s pivot from Glitch in 2013–2014).',
    marketContext:
      'In 2012–2013, distributed teams relied on fragmented email threads, Skype chats, and IRC channels. Tiny Speck originally built a browser game (Glitch) that failed to achieve sustainable commercial traction.',
    customerProblem:
      'Knowledge workers wasted hours hunting across siloed email threads and chat logs for decisions, files, and project context.',
    targetAudience: 'Tech-forward startups, engineering teams, and collaborative agencies frustrated by internal email overload.',
    consumerMotivation:
      'Competence and relief from communication anxiety—wanting fast searchable context without endless CC chains.',
    existingAlternatives: 'Email, HipChat, Campfire, IRC, Skype, and in-person desk interruptions.',
    offerDesign:
      'Freemium team messaging organised into searchable topic channels with deep third-party tool integrations and fast onboarding.',
    valueProposition:
      'All team communication and searchable history in one place, replacing fragmented internal email.',
    pricing:
      'Free tier capped by searchable message history (10,000 messages in early model) transitioning smoothly into per-active-user monthly paid plans.',
    positioning:
      'Positioned not as "another chat app," but as an email-killing central operating layer for teams.',
    buyingFriction:
      'Low initial friction via self-serve freemium adoption; enterprise adoption later faced IT security and procurement scrutiny.',
    competitiveAdvantage:
      'Bottom-up viral team adoption paired with integrations and far cleaner UX than legacy enterprise suites.',
    businessModel: 'Self-serve freemium SaaS expanding into enterprise per-seat subscriptions.',
    risks: [
      'Notification overload and always-on workplace burnout.',
      'Bundling pressure from massive incumbent suites (e.g. Microsoft Teams).',
    ],
    lessons: [
      'Valuable offers often hide inside internal workarounds built to solve your own painful problem.',
      'A free tier aligned around natural usage limits reduces adoption friction while creating organic upgrade triggers.',
    ],
  },
  {
    id: 'cs-juicero-failed',
    title: 'Juicero: Over-Engineered Hardware Solving a Non-Existent Pain',
    companyOrSubject: 'Juicero',
    industry: 'Consumer Technology / Consumer Goods',
    outcome: 'failed-offer',
    isDocumentedCase: true,
    sourceNote: 'Based on widely documented public reporting (Bloomberg 2017 teardown and company shutdown in September 2017).',
    marketContext:
      'Cold-pressed juice popularity surged in urban US wellness markets, backed by heavy venture capital enthusiasm for connected home hardware.',
    customerProblem:
      'The company pitched fresh cold-pressed juice without messy juicer cleanup—yet pre-filled packs still required proprietary hardware.',
    targetAudience: 'Affluent health-conscious households and boutique offices.',
    consumerMotivation: 'Health aspiration, convenience, and clean kitchen routines.',
    existingAlternatives: 'Hand-squeezing packs, conventional blenders/juicers, or buying bottled cold-pressed juice at grocery stores.',
    offerDesign:
      'Wi-Fi-connected countertop press (initially $699, later cut to $399) paired with QR-locked single-use produce packs ($5–$8 each).',
    valueProposition: 'Effortless café-grade cold-pressed juice at home with zero cleanup.',
    pricing: 'High upfront hardware cost plus recurring proprietary consumables.',
    positioning: 'Premium connected kitchen appliance ("Keurig for cold-pressed juice").',
    buyingFriction:
      'Extreme upfront cost, mandatory Wi-Fi DRM lock-in, and acute fragility once journalists showed packs could be squeezed faster by hand.',
    competitiveAdvantage: 'Attempted proprietary hardware-consumable lock-in—which collapsed once functional necessity was disproven.',
    businessModel: 'Razor-and-blade hardware plus subscription consumables.',
    risks: [
      'Building complex engineering around an assumption never tested against simple hand-squeezing.',
      'Public credibility collapse when actual functional value diverged from marketing claims.',
    ],
    lessons: [
      'Never engineer $400 hardware before testing whether a simpler alternative accomplishes 90% of the job.',
      'True value innovation removes customer effort; artificial lock-in creates resentment.',
    ],
  },
  {
    id: 'cs-quibi-failed',
    title: 'Quibi: High-Budget Content Built Without Observing Real Mobile Habits',
    companyOrSubject: 'Quibi',
    industry: 'Consumer Technology / Subscription Media',
    outcome: 'failed-offer',
    isDocumentedCase: true,
    sourceNote: 'Based on publicly documented launch and 2020 shutdown disclosures.',
    marketContext:
      'Mobile video consumption was exploding in 2019–2020, led by YouTube, TikTok, and streaming giants.',
    customerProblem:
      'Assumed commuters wanted Hollywood-budget 7–10 minute scripted episodes exclusively on phones.',
    targetAudience: 'Younger mobile commuters and entertainment consumers.',
    consumerMotivation: 'Entertainment, boredom relief, and social conversation.',
    existingAlternatives: 'TikTok, YouTube, Netflix, Instagram Reels, podcasts—mostly free or already paid.',
    offerDesign:
      'Mobile-only app featuring 10-minute "quick bites" with vertical/horizontal "Turnstyle" viewing, initially blocking screenshots and TV casting.',
    valueProposition: 'Prestige studio shows formatted for quick mobile breaks.',
    pricing: '$4.99/month with ads or $7.99/month ad-free.',
    positioning: 'Premium short-form Hollywood streaming.',
    buyingFriction:
      'Paid subscription competing against free social video, inability to share clips or screenshots socially, and lockdown collapsing daily commutes in 2020.',
    competitiveAdvantage: 'Star-studded content deals—insufficient when sharing and distribution mechanics were restricted.',
    businessModel: 'Paid B2C streaming subscription.',
    risks: [
      'Raising ~$1.75B before validating willingness to pay for mobile-locked scripted shorts.',
      'Blocking screenshot sharing killed organic word-of-mouth loops.',
    ],
    lessons: [
      'Validate demand and behavioural habits with small experiments before committing massive fixed production budgets.',
      'Social sharing is a distribution engine; restricting it creates self-inflicted growth friction.',
    ],
  },
  {
    id: 'cs-moviepass-failed',
    title: 'MoviePass: Unsustainable Unit Economics Masked as Consumer Growth',
    companyOrSubject: 'MoviePass ($9.95 Unlimited Era)',
    industry: 'Subscription / Hospitality & Entertainment',
    outcome: 'failed-offer',
    isDocumentedCase: true,
    sourceNote: 'Based on publicly documented SEC filings and Helios & Matheson reporting (2017–2019).',
    marketContext:
      'US cinema attendance faced pressure from home streaming while average ticket prices hovered well above $9.',
    customerProblem: 'Frequent moviegoers felt single tickets plus concessions were too expensive for casual weekly visits.',
    targetAudience: 'Avid cinema-goers.',
    consumerMotivation: 'High perceived bargain value and guilt-free entertainment.',
    existingAlternatives: 'Standard cinema tickets, matinee discounts, home streaming.',
    offerDesign: 'In 2017, offered one cinema ticket per day at almost any theatre for $9.95/month.',
    valueProposition: 'See up to 30 theatre movies a month for less than the price of one ticket.',
    pricing: '$9.95/month flat subscription while paying theatres full retail ticket price on the backend.',
    positioning: 'Disruptive all-you-can-watch cinema pass.',
    buyingFriction: 'Near-zero upfront friction—followed by severe reliability friction once surge pricing, blackouts, and ticket limits were forced in.',
    competitiveAdvantage: 'Subsidised below-cost pricing—not a defensible structural advantage.',
    businessModel: 'Negative-margin subscription hoping future theatre discounts and data monetisation would cover cash burn.',
    risks: [
      'Adverse selection: heaviest moviegoers joined fastest, guaranteeing massive loss per subscriber.',
      'Erratic emergency rule changes destroyed subscriber trust.',
    ],
    lessons: [
      'An irresistible offer with broken unit economics accelerates bankruptcy rather than solving it.',
      'Never rely on hypothetical future data monetisation to rescue negative gross margin on every transaction.',
    ],
  },
  {
    id: 'cs-dollar-shave-club',
    title: 'Dollar Shave Club: Reframing Commodity Blades Into Frictionless Convenience',
    companyOrSubject: 'Dollar Shave Club (Early DTC Launch)',
    industry: 'E-commerce / Consumer Goods / Subscription',
    outcome: 'success',
    isDocumentedCase: true,
    sourceNote: 'Based on publicly documented DTC launch positioning and Unilever acquisition context.',
    marketContext:
      'Incumbent razor brands competed on multi-blade complexity and high-markup locked retail shelves.',
    customerProblem:
      'Shoppers resented paying $20+ for replacement cartridges kept behind anti-theft pharmacy glass.',
    targetAudience: 'Cost- and convenience-conscious everyday shavers.',
    consumerMotivation: 'Convenience, fair pricing, and resentment against over-engineered retail markups.',
    existingAlternatives: 'Pharmacy retail multi-blade packs, electric shavers, generic store blades.',
    offerDesign:
      'Simple 3-tier monthly blade subscription ($1, $6, $9 tiers in early launch) delivered directly to mailboxes.',
    valueProposition: 'Reliable blades delivered on autopilot at a fraction of pharmacy prices.',
    pricing: 'Low-friction tiered monthly recurring subscription.',
    positioning: 'Anti-bloat, honest, humorous challenger against overpriced blade gimmicks.',
    buyingFriction: 'Low commitment, simple 3-option tier choice, easy cancel messaging.',
    competitiveAdvantage: 'Distinct brand voice, clear tiered pricing, and direct recurring logistics.',
    businessModel: 'Direct-to-consumer recurring subscription with add-on grooming cross-sells.',
    risks: ['Rising paid acquisition costs as DTC competitors copied the model.'],
    lessons: [
      'You do not need a radically new invention when retail friction and complexity are the true customer pain.',
      'Eliminating unwanted complexity (Blue Ocean Reduce/Eliminate) can outperform feature inflation.',
    ],
  },
  {
    id: 'cs-b2b-audit-agency',
    title: 'Illustrative Case: Converting a Generalist Agency Into a Productised Conversion Audit',
    companyOrSubject: 'Northstar Funnel Studio (Illustrative Scenario)',
    industry: 'Marketing Agencies / B2B Services',
    outcome: 'success',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative business scenario designed for course analysis; not a claim about an external company.',
    marketContext:
      'Generalist digital agencies face intense price pressure, slow custom proposal cycles, and high buyer scepticism after past agency disappointments.',
    customerProblem:
      'Mid-market e-commerce founders suspect their checkout leaks revenue but refuse to sign a $6,000/month 6-month retainer blind.',
    targetAudience: 'DTC e-commerce brands doing $1M–$10M annually with paid traffic already running.',
    consumerMotivation: 'Performance risk reduction—wanting proof of competence before committing to ongoing retainers.',
    existingAlternatives: 'Hiring another generalist retainer agency, internal guesswork, or cheap freelance audits.',
    offerDesign:
      '14-Day Checkout & Cart Leak Sprint ($2,400 flat): heatmaps, 15 exit-intent interviews, top-5 prioritised fixes with Loom walkthroughs, credited 100% if upgrading to implementation.',
    valueProposition: 'Diagnose and prioritise your highest-ROI checkout leaks in 14 days with zero long-term lock-in.',
    pricing: 'Fixed $2,400 diagnostic sprint with full credit toward month-one implementation.',
    positioning: 'Low-risk diagnostic entry offer instead of blind retainer pitching.',
    buyingFriction: 'Low financial and lock-in risk compared to $36,000 annual retainer commitments.',
    competitiveAdvantage: 'Fixed scope, fast time-to-value, and structured proof-first entry wedge.',
    businessModel: 'Paid productised diagnostic feeding high-trust retainer or sprint upgrades.',
    risks: [
      'Delivering vague generic advice during the sprint kills upgrade trust.',
      'Under-scoping interviews consumes senior strategist hours.',
    ],
    lessons: [
      'When perceived risk is high, sell the diagnosis as a standalone low-risk entry offer.',
      'Crediting the diagnostic toward implementation lowers switching friction ethically.',
    ],
  },
  {
    id: 'cs-freelance-pricing-pivot',
    title: 'Illustrative Case: Freelance UX Writer Moving From Hourly Billing to Onboarding Packages',
    companyOrSubject: 'Maya Lin — Freelance UX & Onboarding Specialist (Illustrative Scenario)',
    industry: 'Freelancing / Professional Services',
    outcome: 'success',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative scenario modeling freelance offer restructuring.',
    marketContext:
      'Generalist copywriters charging $60–$90/hour face comparison shopping against global marketplaces and AI drafting tools.',
    customerProblem:
      'Early-stage B2B SaaS teams lose 50%+ of free trial users between signup and first workflow setup.',
    targetAudience: 'Seed-to-Series-A SaaS founders with active signups and weak trial-to-paid conversion.',
    consumerMotivation: 'Competence and speed—wanting activation fixed without managing a freelancer hour by hour.',
    existingAlternatives: 'Hourly freelance writers, internal founder rewrites, ignoring empty-state UX copy.',
    offerDesign:
      'First-7-Days Activation Rewrite ($4,200 fixed): user session review, signup-to-first-value copy + email triggers + 2 developer-ready Figma passes.',
    valueProposition: 'Turn confusing trial onboarding into a clear guided path to first user value in 3 weeks.',
    pricing: 'Value-aligned fixed project fee replacing hourly billing.',
    positioning: 'Specialised SaaS activation writer rather than "general copywriter."',
    buyingFriction: 'Clear 3-week timeline and concrete deliverable list remove ambiguity.',
    competitiveAdvantage: 'Narrow problem focus tied directly to a visible revenue leak.',
    businessModel: 'High-margin solo productised consulting.',
    risks: ['Client engineering delays stalling implementation and proof collection.'],
    lessons: [
      'Specialising around an expensive bottleneck escapes hourly rate ceilings.',
      'Buyers prefer paying for a defined outcome than subsidising slow hours.',
    ],
  },
  {
    id: 'cs-healthcare-membership',
    title: 'Illustrative Case: Direct Primary Care Clinic Transparent Membership Offer',
    companyOrSubject: 'Harbourside Family Care (Illustrative Scenario)',
    industry: 'Healthcare Services / Local Business',
    outcome: 'success',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative scenario modeling direct primary care offer economics.',
    marketContext:
      'Busy families face rushed 8-minute insurance appointments, surprise bills, and multi-week wait times.',
    customerProblem: 'Patients want predictable access and unhurried clinician time without opaque billing anxiety.',
    targetAudience: 'Self-employed professionals and families with high-deductible health plans.',
    consumerMotivation: 'Security, autonomy, reduced anxiety, and human relatedness with a trusted doctor.',
    existingAlternatives: 'Traditional fee-for-service clinics, urgent care chains, fragmented telehealth apps.',
    offerDesign:
      '$89/month adult membership: same/next-day 30-minute visits, direct messaging for non-urgent questions, wholesale lab pricing, transparent exclusion list (hospitalisation/specialists not included).',
    valueProposition: 'Predictable monthly primary care with unhurried visits and zero surprise clinic co-pays.',
    pricing: 'Transparent monthly subscription + clear catastrophic insurance pairing explanation.',
    positioning: 'Relationship-first neighbourhood clinic rather than volume-driven urgent care.',
    buyingFriction: 'Confusion over whether membership replaces major medical insurance—resolved via clear FAQ and onboarding call.',
    competitiveAdvantage: 'Capped patient panel size protecting visit quality and same-day availability.',
    businessModel: 'Recurring local healthcare membership with capped capacity.',
    risks: ['Over-promising 24/7 response expectations causing clinician burnout unless boundaries are explicit.'],
    lessons: [
      'In healthcare, transparency around what is NOT included builds stronger trust than broad claims.',
      'Capping capacity makes real scarcity genuine and protects service quality.',
    ],
  },
  {
    id: 'cs-ai-automation-failed',
    title: 'Illustrative Case: Failed "AI Agent For Everything" Consulting Offer',
    companyOrSubject: 'PromptFlow Automations (Illustrative Scenario)',
    industry: 'AI and Automation Services',
    outcome: 'failed-offer',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative failure scenario highlighting common AI-service offer mistakes.',
    marketContext:
      'Rapid AI hype flooded B2B inboxes with vague promises to "automate your entire business with AI agents."',
    customerProblem:
      'Operations managers actually feared data leaks, hallucinated customer emails, and broken workflows nobody knew how to maintain.',
    targetAudience: 'Mid-sized logistics and wholesale firms.',
    consumerMotivation: 'High privacy risk and performance anxiety—not novelty excitement.',
    existingAlternatives: 'Manual staff checklists, deterministic ERP rules, doing nothing.',
    offerDesign:
      'Sold custom "$12,000 AI Agent Suite" covering support, sales outreach, and invoicing simultaneously with zero human-in-the-loop guardrails.',
    valueProposition: '"Save 80% of payroll using autonomous AI."',
    pricing: '$12,000 upfront setup + $1,500/month.',
    positioning: 'Hype-driven futuristic replacement rather than reliable workflow improvement.',
    buyingFriction: 'Massive privacy, financial, and operational risk; buyers had no trust in unverified autonomy.',
    competitiveAdvantage: 'None—sounded identical to hundreds of cold-email AI pitches.',
    businessModel: 'Custom project + retainer that collapsed under support failures and refund disputes.',
    risks: ['Over-promising autonomy caused catastrophic errors and damaged client relationships.'],
    lessons: [
      'Start with one narrow, measurable, human-reviewed workflow (e.g. invoice PDF extraction) rather than promising full autonomy.',
      'Addressing privacy and error-handling upfront unlocks B2B trust.',
    ],
  },
  {
    id: 'cs-edtech-cohort-pivot',
    title: 'Illustrative Case: Self-Paced Course Pivoted Into Accountability Cohort Offer',
    companyOrSubject: 'LedgerCraft Finance Academy (Illustrative Scenario)',
    industry: 'Education / Digital Products',
    outcome: 'mixed-pivot',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative scenario modeling digital education completion and pricing.',
    marketContext:
      'Self-paced video courses suffer notoriously low completion rates, eroding word-of-mouth and refund satisfaction.',
    customerProblem:
      'Small agency owners bought a $199 financial modeling course, watched 2 videos, and never finished building their cash-flow forecast.',
    targetAudience: 'Agency founders earning $250k–$1M lacking formal finance training.',
    consumerMotivation: 'Competence and confidence—wanting a working spreadsheet they trust, not 18 hours of lectures.',
    existingAlternatives: 'Self-paced courses, YouTube tutorials, hiring an expensive fractional CFO.',
    offerDesign:
      'Pivoted to a 4-week live build-along cohort ($790): 60-minute weekly working labs, pre-built spreadsheet template, and peer/instructor review of their actual P&L.',
    valueProposition: 'Leave in 4 weeks with a working, audited 12-month cash forecast for your agency.',
    pricing: 'Moved from $199 passive info product to $790 outcome-focused guided implementation.',
    positioning: 'Hands-on financial implementation workshop rather than passive video library.',
    buyingFriction: 'Scheduling fixed weekly times—solved by recording labs and keeping cohorts small (20 seats).',
    competitiveAdvantage: 'Real completion accountability and feedback on the buyer’s actual numbers.',
    businessModel: 'Quarterly capped-seat cohorts plus optional fractional review upsell.',
    risks: ['Instructor time bottleneck if cohort size grows without teaching assistants.'],
    lessons: [
      'Lowering customer effort and increasing likelihood of completion often justifies a 4x higher price.',
      'People rarely lack information; they lack structured execution and feedback.',
    ],
  },
  {
    id: 'cs-fintech-transparent-tier',
    title: 'Illustrative Case: Regional Accounting Software Removing Per-Invoice Friction',
    companyOrSubject: 'ClearBooks Pro (Illustrative Scenario)',
    industry: 'Financial Services / Consulting & SaaS',
    outcome: 'success',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative scenario modeling financial SaaS pricing alignment.',
    marketContext:
      'Small contractors resented accounting tools that charged surprise fees every time they added a team member or crossed an arbitrary invoice cap.',
    customerProblem: 'Unpredictable software bills penalized business growth.',
    targetAudience: 'Trade contractors and 3–15 person service businesses.',
    consumerMotivation: 'Control, fairness, and avoiding penalty surprises.',
    existingAlternatives: 'Legacy desktop accounting, spreadsheets, per-user tiered cloud suites.',
    offerDesign:
      'Flat team pricing including unlimited invoices and up to 10 staff seats, monetising optional payroll and automated tax-prep add-ons.',
    valueProposition: 'Predictable monthly bookkeeping software that never punishes you for growing.',
    pricing: 'Flat $39/month core + transparent usage-aligned payroll add-on.',
    positioning: 'Anti-surprise-fee financial tool built for growing trades.',
    buyingFriction: 'Migration anxiety from old software—solved via complimentary 48-hour CSV data import concierge.',
    competitiveAdvantage: 'Switching-cost removal (free data import) + fair pricing structure.',
    businessModel: 'Core SaaS subscription with high-margin embedded payroll expansion.',
    risks: ['Heavy concierge migration support costs if not semi-automated.'],
    lessons: [
      'Eliminating a hated industry pricing penalty can become your strongest positioning wedge.',
      'Subsidising data migration directly neutralises Status Quo Bias.',
    ],
  },
  {
    id: 'cs-local-hospitality-bundle',
    title: 'Illustrative Case: Neighbourhood Coffee Roastery Off-Peak Subscription & Tasting Club',
    companyOrSubject: 'Roast & Rhythm Local Roastery (Illustrative Scenario)',
    industry: 'Hospitality / Local Business',
    outcome: 'success',
    isDocumentedCase: false,
    sourceNote: 'Realistic illustrative scenario modeling local retail unit economics and offer stacking.',
    marketContext:
      'Independent cafés face intense morning rush congestion followed by dead afternoon hours and thin per-cup margins.',
    customerProblem: 'Remote workers wanted quiet afternoon workspace and freshly roasted beans without feeling awkward nursing one $4 coffee for 3 hours.',
    targetAudience: 'Neighbourhood remote workers and home espresso enthusiasts within 2 km.',
    consumerMotivation: 'Belonging, guilt-free workspace comfort, and craft identity.',
    existingAlternatives: 'Co-working passes, noisy chain cafés, supermarket coffee bags.',
    offerDesign:
      'Afternoon Work & Roast Club ($49/month): unlimited filter coffee Tue–Fri 1pm–5pm, reserved power-outlet table zone, plus one 250g fresh-roast bean bag monthly.',
    valueProposition: 'Your calm neighbourhood afternoon desk plus monthly fresh-roasted beans.',
    pricing: 'Monthly membership monetising empty afternoon seating and high-margin bean bags.',
    positioning: 'Third-place neighbourhood club rather than discounting morning drinks.',
    buyingFriction: 'Fear of crowding—managed by capping club seats to 25 members.',
    competitiveAdvantage: 'Monetises perishable unused afternoon capacity at near-zero marginal coffee cost.',
    businessModel: 'Local hybrid retail + recurring membership.',
    risks: ['Morning customers demanding the same flat pass during peak hours unless time windows are strictly enforced.'],
    lessons: [
      'Great offers often monetise existing idle capacity rather than adding expensive new inventory.',
      'Time-bound offers turn dead hours into predictable recurring cash flow.',
    ],
  },
];

export const course3Drills: DrillEntry[] = [
  {
    id: 'drill-obs-friction-hunt',
    title: 'The 10-Friction Observation Walk',
    category: 'Observation',
    difficulty: 'foundational',
    suggestedMinutes: 15,
    prompt:
      'Spend 15 minutes watching people buy or use a product in a real setting (a café queue, grocery checkout, software signup, or clinic waiting area). Log 10 tiny points of hesitation, confusion, sighing, or manual workarounds.',
    constraints: [
      'Write only observable behaviours first—no guessing motives yet.',
      'For the top 3 frictions, propose one commercial offer or process change that removes each.',
    ],
    selfReviewChecklist: [
      'Did I separate raw observation from interpretation?',
      'Are at least 3 frictions tied to recurring wasted time, money, or anxiety?',
      'Would a buyer realistically pay to remove any of these?',
    ],
    whyThisTrainsYourBrain:
      'Sharpens observational thinking so you spot real commercial opportunities in everyday annoyance instead of inventing abstract ideas.',
  },
  {
    id: 'drill-five-whys-churn',
    title: 'Root Cause Drill: Why Did They Quit at Month 2?',
    category: 'Root-Cause Analysis',
    difficulty: 'foundational',
    suggestedMinutes: 10,
    limitedInfoMode: true,
    prompt:
      'A $79/month online fitness coaching app gets plenty of signups on January 1, yet 65% cancel before March 1. You have no survey data yet. Build two distinct 5-Why causal chains explaining why this happens—one operational/ability chain and one psychological/expectation chain.',
    constraints: [
      'No blaming "users are lazy."',
      'Every step in the chain must point to something an offer or product designer can verify and alter.',
    ],
    selfReviewChecklist: [
      'Do both chains avoid generic personality insults?',
      'Did I identify concrete verification questions to test which chain is true?',
      'Does each root cause suggest a specific offer or onboarding fix?',
    ],
    whyThisTrainsYourBrain:
      'Trains disciplined causal decomposition under incomplete information instead of jumping to surface fixes like "send more reminder emails."',
  },
  {
    id: 'drill-assumption-reversal',
    title: 'Sacred Cow Inversion (Assumption Reversal)',
    category: 'Reverse Thinking',
    difficulty: 'intermediate',
    suggestedMinutes: 12,
    prompt:
      'Pick a traditional service business (law firm, house painting, wedding photography, or accounting). List 6 things customers and providers assume are unchangeable rules, then reverse all 6 to invent 3 non-obvious offers.',
    constraints: [
      'At least one reversal must touch pricing timing or risk ownership.',
      'Every resulting offer must remain legally and economically plausible.',
    ],
    selfReviewChecklist: [
      'Did I challenge genuine structural assumptions rather than superficial colours or slogans?',
      'Do the reversed offers preserve positive gross margin?',
    ],
    whyThisTrainsYourBrain:
      'Breaks functional fixedness by exposing which industry rules are physics versus habits.',
  },
  {
    id: 'drill-limited-info-b2b',
    title: 'Limited-Information Decision: The Silent Enterprise Prospect',
    category: 'Limited-Info Decision-Making',
    difficulty: 'advanced',
    suggestedMinutes: 15,
    limitedInfoMode: true,
    prompt:
      'You are pitched to help a 120-person logistics company cut warehouse errors. You only know three facts: (1) their current software is 11 years old, (2) the Operations VP loved your demo, and (3) procurement suddenly asked for a 90-day delay. Diagnose the three most likely hidden buying-committee dynamics and decide your next move.',
    constraints: [
      'No inventing convenient facts that contradict the prompt.',
      'Distinguish clearly between what you know, what you infer, and what single question verifies your top hypothesis.',
    ],
    selfReviewChecklist: [
      'Did I account for non-champion stakeholders (IT, Finance, floor supervisors)?',
      'Did I separate Status Quo anxiety from price objections?',
      'Is my next step diagnostic rather than pushy discounting?',
    ],
    whyThisTrainsYourBrain:
      'Builds executive judgment under ambiguity—separating facts from testable hypotheses.',
  },
  {
    id: 'drill-scamper-600s',
    title: 'Timed Challenge: 10-Minute Offer Stack Rebuild',
    category: 'Offer Creation',
    difficulty: 'intermediate',
    suggestedMinutes: 10,
    prompt:
      'Start with a weak generic offer: "Logo design for $300, 3 concepts, 7 days." Using a 10-minute timer, rebuild this into a high-clarity, differentiated B2B brand-launch offer priced above $1,800 for funded local clinics or hospitality venues.',
    constraints: [
      'You may NOT just raise the price on 3 logos.',
      'Must define target segment, core deliverable, 2 obstacle-removing bonuses, 1 exclusion, and 1 ethical guarantee.',
    ],
    selfReviewChecklist: [
      'Does the higher price match higher real business value?',
      'Are the bonuses practical tools rather than filler PDFs?',
      'Is delivery feasible within healthy hourly margins?',
    ],
    whyThisTrainsYourBrain:
      'Trains rapid value engineering under time pressure, connecting segmentation directly to offer structure.',
  },
  {
    id: 'drill-pricing-elasticity-gbb',
    title: 'Pricing Drill: Rebuilding a Broken 1-Tier Price',
    category: 'Pricing Exercises',
    difficulty: 'intermediate',
    suggestedMinutes: 15,
    prompt:
      'A SaaS tool currently sells one flat plan at $29/month. Power teams using 100k API calls cost $24/month in compute; solo hobbyists use almost zero compute but churn after 6 weeks. Design a 3-tier Good-Better-Best pricing model that protects margin and raises ARPU.',
    constraints: [
      'Identify the exact value metric that scales with customer value and compute cost.',
      'Explain the anchoring role of each tier without using deceptive decoy junk.',
    ],
    selfReviewChecklist: [
      'Does the top tier keep gross margin healthy under heavy usage?',
      'Is the middle tier clearly differentiated for the core ICP?',
      'Can a buyer understand tier differences in under 15 seconds?',
    ],
    whyThisTrainsYourBrain:
      'Connects psychological tier anchoring directly to unit economics and cost structure.',
  },
  {
    id: 'drill-consumer-detective',
    title: 'Consumer Behaviour Diagnosis: The Abandoned Cart Mystery',
    category: 'Consumer Behaviour Analysis',
    difficulty: 'foundational',
    suggestedMinutes: 12,
    prompt:
      'An ergonomic office chair brand ($540) gets heavy add-to-cart clicks from remote workers, yet 78% abandon on the shipping and warranty page. List 5 distinct psychological or perceived-risk drivers (not just "too expensive") and design one test for each.',
    constraints: [
      'Cover at least 3 of the 5 perceived risk types (financial, performance, social, psychological, privacy).',
      'No fabricated statistics.',
    ],
    selfReviewChecklist: [
      'Did I address performance fit ("Will this hurt my back?") and return logistics?',
      'Is each proposed test measurable and ethical?',
    ],
    whyThisTrainsYourBrain:
      'Trains precision diagnosis of purchase resistance instead of reflexively slashing prices.',
  },
  {
    id: 'drill-constrained-ideation',
    title: 'Creative Constraint: Zero-Ad-Spend Validation',
    category: 'Creative Constraints',
    difficulty: 'advanced',
    suggestedMinutes: 15,
    prompt:
      'You must validate willingness to pay for a new B2B employee onboarding service within 10 days using $0 in paid ads, no finished website, and no coding. Design a complete pretotype and outreach experiment.',
    constraints: [
      'Success requires real commitments (paid pilot deposit or signed paid LOI), never polite compliments.',
      'Define exact pass/fail numeric criteria before starting.',
    ],
    selfReviewChecklist: [
      'Does my test measure real money or time commitment?',
      'Can it honestly be run inside 10 days?',
      'Did I avoid validation bias and leading interview questions?',
    ],
    whyThisTrainsYourBrain:
      'Forces resourcefulness and prevents hiding behind logos, websites, and months of premature building.',
  },
  {
    id: 'drill-question-storming',
    title: 'Question Storming: 20 Questions Before Any Answer',
    category: 'Question Generation',
    difficulty: 'foundational',
    suggestedMinutes: 10,
    prompt:
      'A local bookstore’s revenue dropped 22% over 18 months. Write 20 sharp, non-leading diagnostic questions you must answer before proposing a single marketing tactic.',
    constraints: [
      'Zero disguised advice ("Have you tried TikTok?").',
      'Include questions on customer mix, basket size, repeat frequency, foot traffic, and local alternatives.',
    ],
    selfReviewChecklist: [
      'Did I resist sneaking solutions into question marks?',
      'Do the 20 questions cover demand, product mix, pricing, and operations?',
    ],
    whyThisTrainsYourBrain:
      'Rebuilds diagnostic patience—the discipline that separates senior strategists from tactical guessers.',
  },
  {
    id: 'drill-scenario-second-order',
    title: 'Second-Order Consequence Drill: The 50% Launch Discount',
    category: 'Scenario Analysis',
    difficulty: 'intermediate',
    suggestedMinutes: 12,
    prompt:
      'A premium skincare brand is tempted to run a 50% site-wide flash sale to hit quarterly revenue targets. Map 1st-order effects (Week 1), 2nd-order effects (Month 2–4), and 3rd-order effects (Year 1) on brand positioning, customer mix, and cash flow.',
    constraints: [
      'Analyse both upside and structural damage.',
      'Propose a non-discount alternative promotion that preserves reference price.',
    ],
    selfReviewChecklist: [
      'Did I trace how buyer reference prices shift after a 50% slash?',
      'Did I account for full-price buyers feeling cheated (anticipated regret / fairness)?',
    ],
    whyThisTrainsYourBrain:
      'Trains systems and second-order thinking so short-term revenue spikes do not silently hollow out long-term equity.',
  },
];

export const course3Glossary: GlossaryTerm[] = [
  {
    id: 'gl-first-principles',
    term: 'First-Principles Thinking',
    category: 'Strategic Thinking',
    plainEnglishDefinition:
      'Breaking a problem down to its undeniable basic facts and building a solution up from there instead of copying what others already do.',
    whyItMatters:
      'Helps you spot unnecessary costs, outdated rules, and fresh offer designs competitors miss.',
    example:
      'Realising clients need a working tax filing rather than 10 hours of consulting calls, then packaging a fixed-fee filing sprint.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Assumption Reversal', 'Second-Order Thinking'],
  },
  {
    id: 'gl-second-order',
    term: 'Second-Order Thinking',
    category: 'Strategic Thinking',
    plainEnglishDefinition:
      'Asking "And then what happens next?" to trace the delayed ripple effects of a decision beyond its immediate result.',
    whyItMatters:
      'Prevents short-term wins (like heavy discounting or sloppy guarantees) from causing long-term margin or trust damage.',
    example:
      'Lowering prices spikes Week-1 orders, then attracts high-churn bargain hunters who overload support in Month 2.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Systems Thinking'],
  },
  {
    id: 'gl-abductive-reasoning',
    term: 'Abductive Reasoning',
    category: 'Strategic Thinking',
    plainEnglishDefinition:
      'Inferring the most plausible explanation from incomplete clues, then testing that explanation against new evidence.',
    whyItMatters:
      'Market and buyer data are rarely 100% complete; strategists use abduction to form smart hypotheses before testing.',
    example:
      'Seeing high cart adds and zero checkouts after shipping appears, inferring shipping shock is the culprit, and testing flat-rate shipping.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Hypothesis Testing', 'Root Cause Analysis'],
  },
  {
    id: 'gl-tam-sam-som',
    term: 'TAM / SAM / SOM',
    category: 'Market Research',
    plainEnglishDefinition:
      'Three nested market sizes: Total potential demand (TAM), the segment your model can actually serve (SAM), and the realistic share you can win soon (SOM).',
    whyItMatters:
      'Stops you from building business plans on fantasy global totals instead of reachable customers.',
    example:
      'A local dental marketer sizes SOM by counting independent clinics within 3 hours driving distance rather than all healthcare worldwide.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Market Segmentation', 'Bottom-Up Sizing'],
  },
  {
    id: 'gl-sdt',
    term: 'Self-Determination Theory (SDT)',
    category: 'Consumer Psychology',
    plainEnglishDefinition:
      'A psychological theory showing humans stay motivated when they feel choice (Autonomy), capability (Competence), and connection (Relatedness).',
    whyItMatters:
      'Offers and onboarding flows that respect choice and give fast early wins keep customers engaged far longer than pressure tactics.',
    example:
      'Letting trial users pick their first goal and finish a 5-minute win on Day 1.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Intrinsic Motivation', 'Time to First Value'],
  },
  {
    id: 'gl-prospect-theory',
    term: 'Prospect Theory',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'A theory by Kahneman and Tversky showing people judge gains and losses relative to a starting reference point, and typically dislike losses more than they enjoy equal gains.',
    whyItMatters:
      'Explains why switching away from a familiar habit feels risky and why clear guarantees unlock hesitant buyers.',
    example:
      'A buyer refuses a better tool because losing 2 days of migration effort feels sharper than saving 20 minutes next week.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Loss Aversion', 'Status Quo Bias', 'Endowment Effect'],
  },
  {
    id: 'gl-loss-aversion',
    term: 'Loss Aversion',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'The tendency for potential losses to weigh heavier in decisions than equivalent gains, depending on context and framing.',
    whyItMatters:
      'Reducing perceived downside (trials, guarantees, clear exits) often boosts conversion more than piling on extra promises.',
    example:
      'Offering a 14-day hassle-free return policy on ergonomic chairs reduces fear of wasting $500.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Prospect Theory', 'Risk Reversal'],
  },
  {
    id: 'gl-anchoring',
    term: 'Anchoring',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'Relying heavily on an initial number or benchmark (the anchor) when judging whether a subsequent price feels high or fair.',
    whyItMatters:
      'Presenting the cost of the problem or a higher premium tier first gives buyers context before evaluating your core option.',
    example:
      'Showing a $4,500 full-service option beside a $1,500 self-guided option makes $1,500 easier to contextualise.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Reference Price', 'Good-Better-Best'],
  },
  {
    id: 'gl-decoy-effect',
    term: 'Decoy Effect (Asymmetric Dominance)',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'Adding a third option that is clearly inferior to one target option makes that target option look measurably more attractive by comparison.',
    whyItMatters:
      'Shows how menu structure shapes choice—though obvious artificial decoys feel manipulative to sharp B2B buyers.',
    example:
      'Print-only $59, Digital-only $59? Wait: Print+Digital $125 vs Digital-only $59 vs Print-only $125 makes Print+Digital dominate Print-only.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Choice Architecture', 'Tiered Pricing'],
  },
  {
    id: 'gl-choice-overload',
    term: 'Choice Overload',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'When presenting too many hard-to-compare options causes confusion, decision fatigue, and lower purchase completion.',
    whyItMatters:
      'Simplifying 9 confusing plans into 3 clearly differentiated tiers reduces hesitation (especially when buyers lack strong prior preferences).',
    example:
      'Cutting 12 overlapping consulting add-ons down to 3 clear packages lifts proposal acceptance.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Cognitive Load', 'Decision Fatigue'],
  },
  {
    id: 'gl-peak-end',
    term: 'Peak-End Rule',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'People remember an experience largely by its most intense emotional moment (the peak) and how it felt at the finish (the end), rather than an even average.',
    whyItMatters:
      'Finishing onboarding or project offboarding cleanly shapes referrals and repeat buying more than minor mid-process friction.',
    example:
      'Ending a 6-week consultancy with a crisp executive wins recap and handoff playbook leaves lasting loyalty.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Customer Experience', 'Post-Purchase Dissonance'],
  },
  {
    id: 'gl-jtbd',
    term: 'Jobs to Be Done (JTBD)',
    category: 'Offer & Customer Strategy',
    plainEnglishDefinition:
      'Viewing a product as something customers "hire" to get a practical, emotional, or social job done in a specific life or work situation.',
    whyItMatters:
      'Reveals who your real competitors are—often spreadsheets, habits, or doing nothing—and sharpens value propositions.',
    example:
      'Buyers hire an overnight courier not for "transport," but for peace of mind before a morning client presentation.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Forces of Progress', 'Value Proposition Canvas'],
  },
  {
    id: 'gl-value-equation',
    term: 'Value Equation (Hormozi Heuristic)',
    category: 'Offer Engineering',
    plainEnglishDefinition:
      'A practical rule of thumb stating perceived value rises with bigger desired outcomes and higher confidence, and drops when time delay or effort is high.',
    whyItMatters:
      'Gives offer designers four concrete levers to improve real customer experience instead of cutting prices.',
    example:
      'Turning a 6-week DIY guide into a 7-day guided setup cuts time delay and effort while raising confidence.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Time to First Value', 'Offer Stack'],
  },
  {
    id: 'gl-product-vs-offer',
    term: 'Product vs. Offer',
    category: 'Offer Engineering',
    plainEnglishDefinition:
      'A product is the raw item or service you deliver; an offer is the complete commercial package—outcome, scope, bonuses, price, terms, positioning, and risk reversal.',
    whyItMatters:
      'Identical core products sell at wildly different margins depending on how the surrounding offer resolves buyer risk and effort.',
    example:
      'Raw product: 1-hour tax review. Offer: 2026 Freelancer Tax-Leak Audit with checklist, filing review, and flat-fee guarantee.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Offer Stack', 'Value Proposition'],
  },
  {
    id: 'gl-perceived-risk',
    term: 'Perceived Risk (5 Dimensions)',
    category: 'Consumer Psychology',
    plainEnglishDefinition:
      'The buyer’s felt chance of losing money (Financial), getting poor results (Performance), looking foolish (Social), feeling stressed (Psychological), or exposing data (Privacy).',
    whyItMatters:
      'Most "price objections" are actually unaddressed performance, social, or psychological risks in disguise.',
    example:
      'An enterprise IT lead stalls not over $10k price, but over Privacy risk and Social career risk if deployment fails.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Risk Reversal', 'Trust Signals'],
  },
  {
    id: 'gl-cac-ltv',
    term: 'CAC & LTV (Unit Economics)',
    category: 'Pricing & Economics',
    plainEnglishDefinition:
      'Customer Acquisition Cost (total marketing and sales cost to win one customer) versus Customer Lifetime Value (gross profit earned from that customer before they churn).',
    whyItMatters:
      'If CAC exceeds gross-margin LTV, scaling your offer simply accelerates cash loss.',
    example:
      'Spending $180 in ads for a subscription earning $30 gross profit per month requires at least 6 months retention just to break even.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Contribution Margin', 'Churn'],
  },
  {
    id: 'gl-pretotyping',
    term: 'Pretotyping / Smoke Testing',
    category: 'Validation & Testing',
    plainEnglishDefinition:
      'Running tiny, low-cost real-world demand tests (like pre-orders or manual concierge versions) before building the full product.',
    whyItMatters:
      'Separates real paying demand from polite compliments before you waste months building.',
    example:
      'Selling 5 paid pilot spots on a 1-page summary before coding an automated SaaS dashboard.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Minimum Viable Product', 'Validation Bias'],
  },
  {
    id: 'gl-ttv',
    term: 'Time to First Value (TTFV)',
    category: 'Retention & Experience',
    plainEnglishDefinition:
      'How quickly a new customer experiences a concrete, meaningful win after paying or signing up.',
    whyItMatters:
      'Fast first wins crush buyer’s remorse and sharply lower early-month churn.',
    example:
      'Pre-loading one ready-to-use report template in onboarding so a user sees useful data in 4 minutes instead of 4 days.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Onboarding', 'Cognitive Dissonance'],
  },
  {
    id: 'gl-cognitive-dissonance',
    term: 'Post-Purchase Cognitive Dissonance',
    category: 'Consumer Psychology',
    plainEnglishDefinition:
      'The uneasy second-guessing buyers feel right after spending significant money or making an irreversible commitment.',
    whyItMatters:
      'Unresolved buyer’s remorse drives immediate refund requests and silent disengagement.',
    example:
      'Sending an instant confirmation email restating clear milestones and next steps calms regret after a $3,000 deposit.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Buyer Hesitation', 'Onboarding'],
  },
  {
    id: 'gl-present-bias',
    term: 'Present Bias & Hyperbolic Discounting',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'Humans value rewards or effort happening right now far more heavily than rewards or effort waiting in the future.',
    whyItMatters:
      'Explains why offers requiring 3 hours of immediate setup struggle even when long-term ROI is high.',
    example:
      'Done-with-you 20-minute kickoff call beats sending a 40-page setup manual.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Temporal Discounting', 'Time Delay'],
  },
  {
    id: 'gl-nudge-sludge',
    term: 'Choice Architecture, Nudges & Sludge',
    category: 'Behavioural Economics',
    plainEnglishDefinition:
      'Designing how options are presented (Choice Architecture) to guide helpful action transparently (Nudge), versus adding friction or tricks to trap people (Sludge).',
    whyItMatters:
      'Ethical choice architecture builds long-term retention; sludge triggers chargebacks, complaints, and brand decay.',
    example:
      'Highlighting the best-fit plan for a 10-person team is a Nudge; hiding the Cancel button inside 6 screens is Sludge.',
    evidenceStatus: 'empirical-research',
    relatedTerms: ['Default Effect', 'EAST Framework'],
  },
  {
    id: 'gl-unique-mechanism',
    term: 'Unique Mechanism',
    category: 'Positioning',
    plainEnglishDefinition:
      'The specific, verifiable method or system inside your offer that explains WHY your solution delivers the result where competitors fail.',
    whyItMatters:
      'Sceptical mature markets ignore generic outcome claims; explaining a credible mechanism restores belief.',
    example:
      'Instead of "Better sleep guaranteed," explaining a temperature-regulated breathable weave that prevents 3am overheating.',
    evidenceStatus: 'practitioner-heuristic',
    relatedTerms: ['Market Sophistication', 'Proof-Based Positioning'],
  },
];
