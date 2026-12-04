import type { Module } from '../../types';

export const module10: Module = {
  slug: 'ad-testing-and-optimisation',
  moduleNumber: 10,
  title: 'Ad Testing and Optimisation',
  description:
    'Design disciplined A/B tests across hooks, angles, offers, creatives, and copy variations, and diagnose campaign performance accurately using CTR, CPC, CPM, CVR, CPA, ROAS, and ad fatigue signals without misreading vanity numbers.',
  simulation: {
    id: 'sim-ad-m10',
    title: 'Live Campaign Metric Diagnosis & Prescriptive Fix',
    personaRole: 'Performance Creative Lead Diagnosing Three Underperforming Ad Sets',
    scenarioBrief:
      'You are reviewing three live ad sets for a $65 posture pillow on Meta: (Ad Set 1) High CTR, low CPC, very low landing-page CVR, rising CPA; (Ad Set 2) Strong CVR and strong ROAS last month, now frequency jumped from 1.6 to 4.1, CTR dropped by half, and CPM climbed; (Ad Set 3) Low CTR, high CPM, decent CVR among the few who click.',
    constraints: [
      'Do not blame "the algorithm" blindly, pinpoint the exact copy, creative, or landing-page break in each ad set.',
      'Explain what the metrics CAN and CANNOT prove in each case.',
      'Prescribe one concrete next test (hook, angle, offer, or message match) per ad set.',
    ],
    stages: [
      {
        id: 'sim-ad-m10-s1',
        stageTitle: 'Diagnose Ad Sets 1, 2, and 3',
        situation:
          'Each metric pattern points to a completely different bottleneck in the persuasion chain.',
        prompt:
          'For each of the three ad sets, state: (a) what is actually broken, (b) what the numbers cannot tell you alone (e.g., CTR doesn’t prove buyer quality), and (c) whether the next fix belongs in the hook, creative refresh, or landing page.',
        selfCheckPoints: [
          'Ad Set 1: Did you spot clickbait / curiosity-overpromise or broken landing-page message match?',
          'Ad Set 2: Did you diagnose classic ad fatigue (high frequency + dropping CTR + rising CPM)?',
          'Ad Set 3: Did you recognize that the body/page converts well once people arrive, meaning the 3-second hook/visual needs work?',
        ],
        debriefNote:
          'Diagnosing before rewriting stops you from throwing away a converting body or landing page just because a hook underperformed, or vice versa.',
      },
      {
        id: 'sim-ad-m10-s2',
        stageTitle: 'Design the Next Iterative Test',
        situation:
          'Your media buyer wants clean A/B isolation rather than changing five variables at once.',
        prompt:
          'Write one specific test hypothesis and two isolated test variations for Ad Set 2 (fatigued winner) or Ad Set 3 (weak scroll-stop hook).',
        selfCheckPoints: [
          'Did you isolate one primary variable (e.g., keep winning body/offer, test 2 new visual hooks or angles)?',
          'Does your hypothesis name the metric that will verify success (e.g., thumb-stop/CTR + stable CPA)?',
        ],
        debriefNote:
          'Iterative creative refresh keeps a winning angle alive longer by rotating fresh hooks and visual wrappers before changing the core offer.',
      },
    ],
  },
  lessons: [
    {
      slug: 'structured-testing-ab-hook-angle-offer-creative-and-copy',
      lessonNumber: '10.1',
      title: 'Structured Ad Testing: A/B, Hook, Angle, Offer, Creative & Copy Variations',
      estimatedMinutes: 35,
      objectives: [
        'Run clean A/B tests by isolating one meaningful variable at a time.',
        'Prioritise high-leverage tests (Offer -> Angle -> Creative/Hook -> Micro-copy) instead of wasting budget on tiny word swaps.',
        'Distinguish creative variations (different format/visuals) from copy variations (different arguments or hooks).',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Ad testing is the disciplined process of comparing controlled variations, across offers, angles, creatives, hooks, and copy, to learn *why* one message converts cheaper or better than another.',
          ],
          bullets: [
            'A/B testing: Comparing Variant A (control) against Variant B where ideally one clear variable changes.',
            'Offer testing: Testing distinct value packages (e.g., 20% off vs. Free Starter Kit + Guarantee).',
            'Angle testing: Testing distinct persuasive premises (Problem vs. Comparison vs. Contrarian).',
            'Hook testing: Keeping the same ad body/video middle while swapping the first 3 seconds or opening 125 chars.',
            'Creative vs. Copy variations: Swapping visual format (static vs. UGC vs. demo) vs. swapping written headline, CTA, or body pacing.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Testing random things, like changing "Start Today" to "Begin Today" while also changing the video, angle, and landing page, teaches you nothing and burns media budget.',
            'High-leverage testing tackles big swings first (offer and angle), then sharpens hooks and creatives around proven winners.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Follow a strict hierarchy of impact: first validate **Offer & Angle** (big conceptual shifts that move conversion rates substantially), then iterate **Creative Format & Hooks** around winning angles, and only fine-tune **Micro-copy & CTAs** once volume justifies it.',
            'Every test begins with a written hypothesis: "Testing [Angle B] against [Control Angle A] because [VoC insight] suggests [target doubt] blocks clicks; success = higher CTR at equal or lower CPA."',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Humans spot sharp contrast easily, yet barely register trivial phrasing differences. Changing a button word rarely alters buyer risk perception, whereas changing the core angle or risk reversal alters how the entire offer feels.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 4-Tier Testing Priority Ladder:',
          ],
          bullets: [
            'Tier 1 (Highest Impact): Offer Testing ,  structure, guarantee, bundle, trial length.',
            'Tier 2: Angle Testing ,  problem vs. comparison vs. contrarian vs. testimonial.',
            'Tier 3: Hook & Creative Testing ,  3-second video openings, static vs. UGC, line-1 fold.',
            'Tier 4 (Polish): Headline & CTA micro-copy variations.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Testing plan for a meal-delivery ad account with $1,500 monthly test budget:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Confounded Micro-Test)',
              copy: 'Test 1: Swap "Get 40% Off" for "Save 40% Now" AND simultaneously switch from a static photo to a 45-sec UGC video AND send traffic to a new landing page.',
              analysis:
                'Two sins at once: tiny synonym swap ("Get" vs "Save") has almost zero leverage, while changing creative and landing page together makes it impossible to tell what caused any difference.',
            },
            {
              tier: 'good',
              label: 'Good Example (Clean High-Leverage Variable Isolation)',
              copy: 'Round 1 (Angle Test, same static template & landing page): Concept A = Time-Saving Angle ("Dinner in 8 mins") vs. Concept B = Takeout-Cost Comparison ("$7.90 vs. $24 delivery").\nRound 2 (Hook Test on winning Angle B): Keep body identical; test 3 opening lines.',
              analysis:
                'Tests meaningful psychological differences first, isolates one layer per round, and produces reusable lessons.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how a SaaS team runs an iterative hook test without re-shooting an entire video:',
          ],
          scenarios: [
            {
              context: 'Modular Hook Sprint on a Proven Demo Ad',
              situation:
                'A 30-second product demo already converts well on the landing page, but click-through rate is sluggish.',
              application:
                'Instead of scrapping the ad, the team keeps seconds 0:04–0:30 identical and shoots 3 new 3-second openings (pain callout, visual speed test, contrarian line) to isolate purely whether scroll-stop rate improves.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these testing errors:',
          ],
          bullets: [
            'Changing 4 variables simultaneously so nobody knows why Variant B won or lost.',
            'Calling a test winner after 15 clicks or 12 hours before statistical noise settles.',
            'Testing 10 shades of button colour instead of testing genuinely distinct angles and offers.',
            'Deleting winning ads prematurely instead of iterating fresh hooks onto proven angles.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Build a structured 3-round testing roadmap (Offer/Angle -> Hook/Creative -> Copy/CTA) with clear hypotheses and isolated variables for a chosen product.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-10-1-process',
          type: 'process-diagram',
          title: 'The High-Leverage Ad Testing Hierarchy',
          caption: 'Test big strategic levers before polishing small phrasing tweaks.',
          textSummary:
            'Progress sequentially from Offer Testing to Angle Testing, Hook & Creative Format Testing, and finally Copy & CTA Iteration.',
          feedbackLoopLabel: 'Feed winning insights back into research',
          stages: [
            {
              id: 't-offer',
              title: '1. Offer Tests',
              summary: 'Test trial vs. discount vs. bundle + guarantee.',
              outputs: ['Winning commercial hook'],
            },
            {
              id: 't-angle',
              title: '2. Angle Tests',
              summary: 'Test 3–4 genuinely different buyer motivations.',
              outputs: ['Top-converting argument'],
            },
            {
              id: 't-hook',
              title: '3. Hook & Creative Tests',
              summary: 'Keep winning body; test 3–5 opening hooks/visuals.',
              outputs: ['Higher thumb-stop & CTR'],
            },
            {
              id: 't-copy',
              title: '4. Copy & CTA Polish',
              summary: 'Refine headlines, objection lines, and CTA friction.',
              outputs: ['Incrementally lower CPA'],
            },
          ],
        },
        {
          id: 'vb-ad-10-1-tree',
          type: 'decision-tree',
          title: 'What Should You Test Next?',
          caption: 'Pick the right testing variable based on where your current ads stand.',
          textSummary:
            'If conversion is weak across all traffic, test the Offer; if clicks are low, test Angles and Hooks; if a winner is slowing down, refresh Hooks and Visuals.',
          rootQuestion: 'Where is your campaign currently stuck?',
          branches: [
            {
              id: 'q1',
              condition: 'No angle is converting well yet',
              recommendation: 'Run Tier 1–2 Offer & Angle tests (big swings)',
            },
            {
              id: 'q2',
              condition: 'Landing page converts well, but too few people click',
              recommendation: 'Run Tier 3 Hook & Creative format tests',
            },
            {
              id: 'q3',
              condition: 'A proven winner is losing efficiency over time',
              recommendation: 'Keep offer & core body; ship 3 fresh 3-second hooks/visuals',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-10-1',
        title: '3-Round Structured Testing Roadmap',
        instructions:
          'Choose a product or service (e.g., posture brace, B2B invoicing SaaS, or online coding cohort). Design a 3-round testing plan: Round 1 (Angle Test: 2 distinct angles with control variables held constant), Round 2 (Hook Test: 3 opening hooks for the presumed winning angle), and Round 3 (Offer or CTA Test: 2 distinct offer/CTA structures). Include a clear written hypothesis and exact isolated variable for every round.',
        deliverables: [
          'Product and baseline control summary',
          'Round 1 Angle Test (hypothesis, 2 variants, held constants)',
          'Round 2 Hook Test (hypothesis, 3 opening hooks)',
          'Round 3 Offer or CTA Test (hypothesis, 2 variants)',
        ],
        minWords: 170,
        rubric: [
          {
            criterion: 'Variable Isolation Discipline',
            weight: 35,
            description: 'Each round changes one clear variable cleanly while holding others constant.',
          },
          {
            criterion: 'Testing Priority Logic',
            weight: 30,
            description: 'Focuses on high-impact levers (angles, hooks, offers) rather than trivial word swaps.',
          },
          {
            criterion: 'Hypothesis Clarity',
            weight: 20,
            description: 'Explains *why* each test is run and what metric evaluates it.',
          },
          {
            criterion: 'Copy Readiness',
            weight: 15,
            description: 'All hooks, angles, and CTAs are written clearly enough to launch immediately.',
          },
        ],
      },
    },
    {
      slug: 'ad-metrics-fatigue-and-performance-diagnosis',
      lessonNumber: '10.2',
      title: 'Reading Ad Metrics & Diagnosing Fatigue: CTR, CPC, CPM, CPA, ROAS & CVR',
      estimatedMinutes: 40,
      objectives: [
        'Define CTR, CPC, CPM, CVR, CPA, and ROAS accurately, and state what each metric CAN and CANNOT tell you.',
        'Diagnose ad fatigue vs. clickbait hooks vs. landing-page leaks systematically.',
        'Turn performance diagnostics into targeted copy and creative rewrites.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Ad performance diagnosis is reading campaign metrics as diagnostic clues along the buyer journey, rather than chasing single vanity numbers, to pinpoint exactly where persuasion broke down.',
            'Key metrics measure distinct steps: **CPM** (Cost per 1,000 impressions), **CTR** (Click-Through Rate), **CPC** (Cost per Click), **CVR** (Conversion Rate on the page), **CPA** (Cost per Acquisition), and **ROAS** (Return on Ad Spend). **Ad fatigue** occurs when the same audience sees an ad repeatedly (rising frequency), causing engagement to drop and costs to climb.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Misreading metrics causes destructive edits. A copywriter who celebrates a soaring CTR without noticing terrible CVR may scale clickbait that burns money. Conversely, someone who panics over rising CPA and scraps a great landing page when the real culprit was a fatigued ad hook fixes the wrong half of the funnel.',
          ],
        },
        {
          heading: '3. How does it work? (What Each Metric CAN & CANNOT Tell Us)',
          paragraphs: [
            'Every metric illuminates one slice of the system, and hides everything else:',
          ],
          bullets: [
            'CPM (Cost per 1,000 Impressions): CAN tell you auction competitiveness, seasonal pressure, or negative audience engagement signals. CANNOT tell you whether your offer or copy is persuasive.',
            'CTR (Clicks / Impressions): CAN tell you whether the creative + hook + headline earned curiosity and clicks. CANNOT tell you if those clicks came from real buyers, clickbait drives high CTR with terrible sales.',
            'CPC (Spend / Clicks): CAN tell you how efficiently you buy traffic (driven by CPM and CTR). CANNOT tell you click quality or profitability.',
            'CVR (Conversions / Clicks or Landing Views): CAN tell you how well the landing page + offer + message match convert the traffic sent to them. CANNOT separate a weak landing page from misaligned clickbait ad traffic on its own.',
            'CPA (Spend / Acquisitions): CAN tell you the true acquisition cost per customer or lead. CANNOT tell you customer lifetime value, profit margin after fulfillment, or *which* stage (ad vs. page) caused the cost.',
            'ROAS (Attributed Revenue / Ad Spend): CAN tell you top-line revenue efficiency relative to ad spend. CANNOT tell you net profit margin (COGS, refunds, overhead), incremental lift vs. organic buyers, or attribution blind spots.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Ad fatigue happens through **habituation**: once prospects recognize an ad’s visual and opening line, their brain filters it out automatically, and repeated exposure without fresh value creates mild irritation, driving down CTR and pushing CPM up.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Apply the 3-Symptom Funnel Triage Rules:',
          ],
          bullets: [
            'Low CTR + Healthy CVR: Traffic buys when it lands, so fix the **Ad Hook / Visual Scroll-Stop**.',
            'High CTR + Low CVR: Ad earns clicks that don’t buy, check for **Clickbait / Wrong Audience Qualification / Broken Message Match / Weak Landing Offer**.',
            'Rising Frequency + Falling CTR + Rising CPM/CPA on an old winner: **Ad Fatigue**, keep the winning angle/offer and rotate fresh visuals and 3-second hooks.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Scenario: A cold Meta ad gets lots of clicks with a catchy hook ("You won’t believe this desk trick!"), high CTR, low CPC, but almost zero sales.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Diagnosis',
              copy: '"Our CTR is awesome, so the ad copy is working! Let’s rebuild the checkout page and cut the product price in half."',
              analysis:
                'Trusts CTR blindly. The ad tricked curious non-buyers into clicking without qualifying them or stating what the product costs or does.',
            },
            {
              tier: 'good',
              label: 'Good Diagnosis',
              copy: '"High CTR + terrible CVR points to unqualified clicks or broken message match. Rewrite the hook and headline to pre-qualify real buyers and state the product mechanism clearly before the click."',
              analysis:
                'Trades empty clickbait CTR for slightly fewer, much higher-intent clicks that actually convert on the landing page.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how iterative diagnosis rescues a fatiguing SaaS campaign without rebuilding from scratch:',
          ],
          scenarios: [
            {
              context: 'Month-3 Fatigue in a Project-Tool Campaign',
              situation:
                'A static comparison ad performed profitably for 10 weeks, then frequency climbed, CTR slid steadily, and CPA crept above target.',
              application:
                'Instead of abandoning the proven Comparison angle, the team produces two new visual layouts (dark-mode checklist + short 15-sec screen clip) with fresh opening lines on the same winning argument.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these analytical blunders:',
          ],
          bullets: [
            'Optimising purely for cheapest CPC or highest CTR while ignoring CPA and real buyer quality.',
            'Confusing high ROAS with net profit when product margins, shipping, or refunds are high.',
            'Rewriting the landing page when CTR is the real bottleneck, or rewriting the ad hook when the landing page has broken checkout UX.',
            'Making knee-jerk edits every 24 hours on tiny sample sizes.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Diagnose two contrasting underperforming campaign snapshots using exact metric limits (what each metric can and cannot prove) and write the corrective ad rewrite.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-10-2-formula',
          type: 'formula',
          title: 'How Ad Funnel Metrics Connect (And Where Each Stops)',
          caption: 'See how impression cost, click efficiency, and conversion rate combine into CPA and ROAS.',
          textSummary:
            'CPC rises with CPM and falls with CTR; CPA rises with CPC and falls with landing-page CVR; ROAS multiplies CVR efficiency by order value relative to spend, but still ignores net margin.',
          expression: 'CPA = (CPM ÷ (1000 × CTR)) ÷ CVR   |   ROAS = Attributed Revenue ÷ Ad Spend',
          variables: [
            {
              symbol: 'CPM',
              name: 'Cost per 1,000 Impressions',
              role: 'numerator',
              meaning: 'Measures media auction cost, not persuasive power.',
              leverHint: 'Watch for rising CPM paired with high frequency (fatigue).',
            },
            {
              symbol: 'CTR',
              name: 'Click-Through Rate',
              role: 'denominator',
              meaning: 'Measures hook/creative pull, not click intent or buyer quality.',
              leverHint: 'Pair CTR with CVR so you never mistake clickbait for sales.',
            },
            {
              symbol: 'CVR',
              name: 'Conversion Rate',
              role: 'denominator',
              meaning: 'Measures page + offer + message match conversion.',
              leverHint: 'Low CVR despite high CTR flags overpromising or page friction.',
            },
            {
              symbol: 'ROAS',
              name: 'Return on Ad Spend',
              role: 'term',
              meaning: 'Top-line revenue per ad dollar, ignores COGS and attribution noise.',
              leverHint: 'Always judge ROAS alongside gross margin and true contribution.',
            },
          ],
        },
        {
          id: 'vb-ad-10-2-cause',
          type: 'cause-effect',
          title: 'Symptom-to-Root-Cause Performance Triage',
          caption: 'Match metric symptoms to the exact creative, copy, or landing-page intervention.',
          textSummary:
            'High CTR with low CVR indicates clickbait or broken message match; low CTR with strong CVR indicates weak hooks; rising frequency with sliding CTR indicates ad fatigue.',
          chains: [
            {
              id: 'm-diag-1',
              cause: 'Curiosity Clickbait / Weak Qualification',
              mechanism: 'Curious non-buyers click cheaply, then bounce upon seeing real offer/price',
              effect: 'High CTR + Low CPC + Very Low CVR',
              intervention: 'Qualify buyer and clarify mechanism/price range in ad copy',
            },
            {
              id: 'm-diag-2',
              cause: 'Weak Scroll-Stop Visual or Buried Line 1',
              mechanism: 'Great product/page never gets seen because feed users scroll past',
              effect: 'Low CTR + High CPC + Solid CVR on clicks that do arrive',
              intervention: 'Keep landing page; test 3–5 bold new hooks and visuals',
            },
            {
              id: 'm-diag-3',
              cause: 'Audience Habituation (Ad Fatigue)',
              mechanism: 'Same prospects see identical creative repeatedly and tune it out',
              effect: 'Rising Frequency + Dropping CTR + Rising CPM & CPA',
              intervention: 'Preserve winning angle; refresh creative wrapper & opening 3 seconds',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-10-2',
        title: 'Performance Diagnosis & Corrective Copy Rewrite',
        instructions:
          'Diagnose these two scenarios for a $99/year B2B proposal tool: Scenario A has high CTR and low CPC, yet landing-page CVR is weak and CPA is far too high (the current ad reads: "You’ll never believe how fast agencies are closing deals now!"). Scenario B had great ROAS for 6 weeks, now frequency is high, CTR dropped sharply, and CPM rose. For both: (1) explain what the metrics CAN and CANNOT tell us, (2) diagnose the root cause, and (3) write a corrective ad copy rewrite or refresh brief.',
        deliverables: [
          'Scenario A metric analysis (can/cannot tell us) + root cause + rewritten qualifying ad',
          'Scenario B metric analysis + fatigue diagnosis + 2 fresh hook/creative refresh concepts',
        ],
        minWords: 180,
        rubric: [
          {
            criterion: 'Metric Epistemic Accuracy',
            weight: 35,
            description: 'Accurately explains what CTR, CPC, CPM, CVR, CPA, and ROAS can and cannot prove.',
          },
          {
            criterion: 'Root-Cause Diagnosis',
            weight: 30,
            description: 'Pinpoints clickbait/qualification break in Scenario A and creative fatigue in Scenario B.',
          },
          {
            criterion: 'Corrective Copy Execution',
            weight: 25,
            description: 'Rewrite pre-qualifies buyers cleanly; refresh hooks protect the winning angle.',
          },
          {
            criterion: 'Clarity & Practicality',
            weight: 10,
            description: 'Concise, actionable diagnosis suitable for a live growth team.',
          },
        ],
      },
    },
  ],
};
