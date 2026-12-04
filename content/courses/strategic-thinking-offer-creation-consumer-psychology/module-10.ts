import type { Module } from '../../types.ts';

export const module10: Module = {
  slug: 'pricing-psychology-economics-and-risk-reversal',
  moduleNumber: 10,
  title: 'Pricing Psychology, Economics & Risk Reversal',
  description:
    'Set prices that make rigorous commercial sense: master pricing models and contribution margins, design Good-Better-Best tiers with honest price anchoring, understand price elasticity and testing, and craft guarantees and genuine urgency that lift conversions without eroding trust.',
  simulation: {
    id: 'sim-m10-pricing-strategist',
    title: 'The Pricing Strategist: Repricing a Boutique Architectural Drafting Studio',
    personaRole: 'Pricing & Commercial Strategist advising a 4-person architectural drafting & permit studio',
    scenarioBrief:
      'LineCraft Studio prepares residential remodel drawings and city permit packets. Currently they charge strictly cost-plus ($85/hour), netting roughly $2,400 per project with unpredictable 28–55 hour swings, zero margin buffer when clients ask for 6 extra revisions, and frequent haggling over hourly timesheets. Clients spend $150k–$400k on the actual construction.',
    constraints: [
      'Preserve healthy contribution margins (>55% gross margin after drafter payroll).',
      'Design a Good-Better-Best tiered price architecture anchored in buyer value and risk.',
      'Include one abuse-resistant guarantee and zero fake urgency.',
    ],
    stages: [
      {
        id: 'sim-m10-s1',
        stageTitle: 'Stage 1: Cost-Plus Trap & Unit-Economic Diagnosis',
        situation:
          'Senior drafters spend 12 hours fixing city permit rejections and unlimited client layout tweaks for free or at low hourly rates, while homeowners compare $85/hour against cheap overseas freelancers.',
        prompt:
          'Diagnose why cost-based hourly pricing destroys LineCraft’s margins and positioning, identifying reference-price traps, contribution margin swings, and value-vs-price misalignment relative to a $200k remodel.',
        selfCheckPoints: [
          'Did you note how hourly billing penalises speed/expertise and invites timesheet haggling?',
          'Did you calculate value-based context (avoiding a 6-week permit delay or contractor rework on a $200k build)?',
        ],
        debriefNote:
          'Hourly billing puts LineCraft in the wrong mental bucket (commodity labour hours) rather than permit-certainty and build-budget protection. Worse, faster experienced drafters earn LESS per project!',
      },
      {
        id: 'sim-m10-s2',
        stageTitle: 'Stage 2: Good-Better-Best Value-Based Tier Design',
        situation:
          'You have three natural homeowner sub-segments: simple interior layout permit, full addition drawings + builder-ready specs, and rush/turnkey city-liaison + 3D walkthrough.',
        prompt:
          'Build a 3-tier Good-Better-Best fixed-fee menu (exact names, flat prices, included revision caps, clear exclusions, and honest tier anchoring) plus check gross margin assuming drafter cost averages $45/hour.',
        selfCheckPoints: [
          'Do revision caps and square-footage bands protect contribution margin cleanly?',
          'Does Tier 2 serve the target core buyer while Tier 3 anchors premium speed/convenience honestly?',
        ],
        debriefNote:
          'For example: Permit Essentials ($3,400, 2 revisions), Builder-Ready Full Set ($5,800, 3D views + contractor handoff), and Priority Concierge ($8,900, city-comment liaison + expedited 12-day draft). Even at 40 drafter hours ($1,800 direct cost), Tier 2 clears ~69% contribution margin.',
      },
      {
        id: 'sim-m10-s3',
        stageTitle: 'Stage 3: Abuse-Resistant Guarantee & Genuine Availability Urgency',
        situation:
          'Homeowners still worry: "What if the city rejects the drawings?" and drag their feet for months before starting.',
        prompt:
          'Design a specific Service/Conditional Guarantee covering city permit revisions without exposing LineCraft to endless client mind-changes, plus one ethical availability-based urgency mechanism.',
        selfCheckPoints: [
          'Does the guarantee distinguish city-code corrections (covered) from client scope changes (excluded/extra fee)?',
          'Is urgency tied strictly to real studio drafting-slot capacity and permit queue calendars?',
        ],
        debriefNote:
          'Guaranteeing "Free unlimited revisions for any city building-code comment until approved, provided floorplan footprint stays unchanged" removes buyer fear without inviting free layout redesigns. Monthly drafting-slot caps ("4 new full sets per month") reflect real capacity.',
      },
    ],
  },
  lessons: [
    {
      slug: '10-1-pricing-strategy-models-and-unit-economics',
      lessonNumber: '10.1',
      title: 'Pricing Models & Commercial Unit Economics',
      estimatedMinutes: 50,
      objectives: [
        'Compare Cost-Based, Value-Based, Competitor-Based, Penetration, Skimming, Freemium, Subscription, Tiered, Bundled, Usage-Based, and Dynamic pricing.',
        'Calculate Gross Margin, Contribution Margin, CAC, LTV, and Payback Period to prove a price is commercially viable.',
        'Select pricing architectures aligned with delivery costs, buyer value metrics, and growth stage.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Pricing is the fastest lever in business, and one of the most misunderstood. Many entrepreneurs either copy whatever their closest competitor charges, add 25% onto costs without asking what the outcome is worth, or underprice so severely that every new sale pushes them closer to burnout and bankruptcy.',
            'In this lesson, you will learn the full landscape of pricing models and how to run clear Contribution Margin and Unit-Economics arithmetic so every price you set makes sound commercial sense.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'You can fix weak marketing faster than you can fix broken pricing math. A 10% price improvement on a healthy-margin offer flows straight to operating profit, whereas a careless 20% discount can wipe out 60% or more of your net margin, forcing you to sell double or triple the volume just to break even.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Master the strategic pricing toolkit and commercial math:'],
          bullets: [
            'Cost-Based Pricing: Cost + markup. Simple floor check, yet ignores buyer value and caps upside, never price solely cost-up without checking value ceiling.',
            'Competitor-Based Pricing: Setting price relative to market rivals. Useful guardrail in mature commodities, dangerous when rivals are losing money or offering weaker outcomes.',
            'Value-Based Pricing: Pricing according to economic, time, or emotional value created relative to the customer’s next-best alternative, the gold standard when differentiation is clear.',
            'Penetration vs. Premium vs. Skimming: Penetration enters low to win rapid adoption/scale; Premium prices high alongside superior craft/status; Skimming starts high for eager early adopters before stepping down over time.',
            'Freemium, Subscription, Tiered, Bundled & Usage-Based: Freemium uses free tier for viral distribution (works ONLY when free users cost pennies and upgrade triggers are natural); Usage-Based scales price with consumption (API calls, seats, revenue); Dynamic adjusts with real-time demand/capacity (airlines, hotels).',
            'Profit Margin vs. Contribution Margin: Gross/Contribution Margin = (Price − Direct Variable Cost of Delivering 1 Unit) ÷ Price. Must leave enough room to pay fixed overhead AND Customer Acquisition Cost (CAC).',
            'Unit Economics (CAC, LTV, Payback): Does 1 customer’s gross-profit Contribution Margin pay back CAC quickly enough so cash flow survives?',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Smart pricing always sets TWO boundaries first: a Hard Economic Floor (direct variable delivery cost + CAC + target margin) and a Credible Value Ceiling (what the outcome saves, earns, or prevents relative to the buyer’s next-best alternative). Your sustainable price lives cleanly inside that band.',
            'Next, pick a Value Metric, the unit your price scales with (per seat, per active location, per project sprint, per monthly outcome tier). Good value metrics rise naturally as the customer gets more value AND match your underlying delivery cost so heavy power users never turn unprofitable.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Never forget the MoviePass lesson from real business history: an irresistible low price with negative variable contribution margin guarantees that growth accelerates collapse. Every pricing brainstorm must start with Contribution Margin arithmetic before testing buyer enthusiasm.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the Floor-Ceiling-Metric Model: (1) Economic Floor (Variable Cost + CAC Payback Target) -> (2) Value Ceiling (Economic/Emotional Worth vs. Alternatives) -> (3) Value Metric Alignment (Fair scaling unit).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Observe pricing models and unit economics across four levels:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'Pricing handmade candles at a weekend market.',
              application:
                'Wax + jar + wick = $5 variable cost; booth fee + time = fixed/CAC. Selling at $12 yields thin $7 contribution; bundling a seasonal 3-pack at $48 lifts basket profit per customer without extra booth cost.',
            },
            {
              context: 'Consumer example',
              situation: 'Cloud photo storage using Freemium + Tiered storage.',
              application:
                'First 5GB costs pennies (low marginal cost) and builds Endowment attachment; families happily upgrade to $3–$10/mo tiers as photo libraries grow.',
            },
            {
              context: 'Business example',
              situation: 'An AI transcription SaaS switching from flat "$15/mo unlimited" to Usage-Based tiers.',
              application:
                'Heavy podcast studios uploading 400 hours/month cost $38/mo in GPU inference, flat $15 lost cash on top users! Hour-based tiers align compute cost with customer value.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A B2B enterprise workflow vendor selling at $40k ACV with $14k CAC (sales team + implementation).',
              application:
                'At 80% gross margin ($32k annual contribution), CAC payback sits near 5.2 months, healthy for enterprise SaaS provided annual net churn stays low.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three approaches to pricing a new B2B reporting service:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Below-Cost "Growth Hack"',
              context: 'New manual concierge analytics service.',
              copy: '"Let us charge $29/month unlimited custom reports to grab market share fast! Each report takes 3 analyst hours ($90 cost), we will figure out profit later."',
              analysis:
                'Negative contribution margin on every customer, growth burns cash exponentially.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Blind Competitor Copying',
              context: 'B2B analytics service.',
              copy: '"Competitor X charges $99/month, so let us charge $89/month to be slightly cheaper."',
              analysis:
                'Ignores your own CAC, ignores differentiation, and invites a race to the bottom.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Value-Metric & Margin-Grounded Pricing',
              context: 'B2B analytics service for multi-location clinics.',
              copy: '"Variable delivery cost = $65/clinic/mo after template automation; paid ad + outbound CAC = $450. Priced per active clinic location ($249/mo core, $199/mo per extra site). Contribution margin ~74% ($184/mo), yielding ~2.5-month CAC payback while saving clinic directors 10 hours/month."',
              analysis:
                'Aligns value metric with clinic scale, preserves >70% margin, and ensures rapid CAC payback.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Build a 6-line Unit Economics Check for your offer today: Price − Direct Variable Delivery Cost = Contribution Margin ($) -> ÷ Price = Margin % -> CAC ÷ Monthly Contribution = Payback Months. If Payback exceeds 6–12 months without massive funding, redesign price, tiering, or acquisition channel.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these commercial pricing errors:'],
          bullets: [
            'Forgetting founder or senior-staff delivery hours inside Variable Cost ("My time is free!", it is not scalable).',
            'Launching Freemium when free users consume expensive human support or heavy AI compute.',
            'Picking a flat unlimited price when customer cost varies 100x between small and heavy users.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the Commercial Pricing Viability Protocol:'],
          checklist: [
            '1. Calculate true Variable Delivery Cost (including labour/compute/support per unit).',
            '2. Measure realistic CAC across your actual marketing/sales channel.',
            '3. Estimate Value Ceiling from alternatives and buyer ROI/relief.',
            '4. Choose a Value Metric that scales fairly with both buyer value and delivery cost.',
            '5. Verify healthy Contribution Margin (>50–70% for digital/services) and sensible CAC payback.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify your command of pricing strategies and contribution margin math.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Good pricing balances two realities simultaneously: what the transformation is genuinely worth to the customer (Value Ceiling) and what the delivery + acquisition math requires for durable profit (Economic Floor).',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-10-1-floor-ceiling',
          type: 'process-diagram',
          title: 'Setting Viable Price Between Economic Floor & Value Ceiling',
          caption: 'Sustainable pricing never relies on guessing, it sits cleanly above delivery + CAC costs and below credible buyer value.',
          textSummary:
            'Stage 1: Calculate Variable Delivery Cost + CAC Payback (Economic Floor); Stage 2: Quantify Alternative Cost & Outcome Value (Value Ceiling); Stage 3: Select Value Metric; Stage 4: Structure Price Tier within the viable corridor.',
          stages: [
            {
              id: 'p1',
              title: '1. Economic Floor',
              summary: 'Direct variable delivery cost + support + target CAC payback.',
              outputs: ['Minimum break-even price'],
            },
            {
              id: 'p2',
              title: '2. Value Ceiling',
              summary: 'Economic/emotional worth vs. next-best alternative or cost of inaction.',
              outputs: ['Maximum credible willingness to pay'],
            },
            {
              id: 'p3',
              title: '3. Value Metric',
              summary: 'Pick fair scaling unit (per seat, location, sprint, or usage tier).',
              outputs: ['Protects margin across small & heavy users'],
            },
            {
              id: 'p4',
              title: '4. Viable Price Corridor',
              summary: 'Capture fair value share while keeping strong buyer ROI.',
              outputs: ['Profitable & attractive price'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-10-1-1',
          question: 'Why does Cost-Based Pricing often underprice great services while leaving heavy-support segments vulnerable?',
          selfCheckHint:
            'It ignores how much value the buyer receives (capping upside on high-impact offers) and treats slow labour as rewardable while ignoring CAC payback.',
        },
        {
          id: 'kc-10-1-2',
          question: 'When does a Freemium pricing model make structural sense versus failing financially?',
          selfCheckHint:
            'Freemium works when serving free users costs near zero, free usage creates organic referrals/word-of-mouth, and clear upgrade limits emerge naturally as value grows; it fails when free users consume expensive human/AI costs.',
        },
        {
          id: 'kc-10-1-3',
          question: 'Suppose a subscription earns $100/mo with $30/mo direct compute/support cost, and CAC is $350. How many months to pay back CAC?',
          selfCheckHint:
            'Contribution margin is $70/month ($100 − $30), so $350 ÷ $70 = 5 months to break even on acquisition cost, meaning Month-2 churn loses money.',
        },
      ],
      assignment: {
        id: 'assign-10-1',
        title: 'Unit Economics & Pricing Model Diagnostic',
        instructions:
          'Choose a service, SaaS, AI tool, or e-commerce subscription. Compute an explicit Economic Floor (variable labour/COGS/compute + estimated CAC + target payback months), estimate a Value Ceiling based on real alternatives, pick the best Pricing Model + Value Metric (e.g., tiered, usage-based, productised sprint, or hybrid), and explain why two alternative models (e.g., flat unlimited or freemium) would break your margins.',
        deliverables: [
          'Explicit Contribution Margin & CAC Payback math.',
          'Value Ceiling vs. next-best alternatives.',
          'Chosen Pricing Model + Value Metric and rejection of 2 weak models.',
        ],
        minWords: 270,
        rubric: [
          {
            criterion: 'Contribution Margin & Payback Accuracy',
            weight: 40,
            description: 'Computes gross/contribution profit and CAC payback cleanly without hiding labour or variable costs.',
          },
          {
            criterion: 'Value Metric Alignment',
            weight: 30,
            description: 'Picks a scaling metric aligned with both buyer value and delivery cost.',
          },
          {
            criterion: 'Model Comparison Reasoning',
            weight: 30,
            description: 'Explains cleanly why alternative models fail economically here.',
          },
        ],
      },
    },
    {
      slug: '10-2-pricing-psychology-good-better-best-and-price-testing',
      lessonNumber: '10.2',
      title: 'Pricing Psychology, Good-Better-Best Tiering, Elasticity & Price Testing',
      estimatedMinutes: 45,
      objectives: [
        'Use Reference Prices, Price Anchoring, and Good-Better-Best tiering transparently to serve varied willingness to pay.',
        'Understand Price Sensitivity, Price Elasticity, and why lowering prices can hurt Premium Positioning.',
        'Design disciplined Discount/Promotional strategies and honest Price Tests without wrecking customer trust.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Two identical $900 offers can feel wildly different depending on context: next to a $2,800 flagship package, $900 feels accessible; standing alone next to a $150 DIY template, $900 feels steep. Buyers rarely hold an exact internal calculator for what a service "should" cost, they rely heavily on Reference Prices, tier comparisons, and perceived quality cues.',
            'In this lesson, you will master psychological pricing, Good-Better-Best tier design, price elasticity, premium positioning, smart vs. destructive discounting, and safe real-world price testing.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Offering only one flat price forces two losses at once: budget-conscious buyers walk away because there is no smaller entry option, while high-value buyers who gladly would have paid 2x for faster done-for-you support only pay your single rate. Smart tiering and disciplined price testing capture both cleanly while protecting your brand’s reference price.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Master the behavioural and economic dynamics of price perception:'],
          bullets: [
            'Reference Prices & Price Anchoring: Buyers compare your tag against past prices paid, category norms, cost of the problem, or higher/lower tiers shown beside it.',
            'Good-Better-Best (Tiered Architecture): Offering 3 meaningfully distinct levels, Essential (accessible entry), Recommended Core (highest value-per-dollar for ICP), and Premium/VIP (speed, hands-free support, priority access).',
            'Price Sensitivity & Price Elasticity: How steeply demand drops when price rises. Elastic commodities (generic water bottles) lose volume fast on hikes; Inelastic differentiated solutions (urgent specialist medical/compliance fixes) hold steady or even gain perceived quality.',
            'Premium Positioning & Price-Quality Signal: When buyers cannot inspect invisible expertise beforehand (consulting, skincare, advisory), suspiciously cheap pricing signals low competence.',
            'Discount Strategy vs. Promotional Abuse: Frequent blanket discounts erode Reference Price and train buyers to wait; strategic seasonal, annual-prepay, or bundle bonuses preserve base price integrity.',
            'Price Testing: Measuring real conversion × contribution profit across different price points (cohort-by-cohort or clean split tests, avoiding showing two people the exact same identical offer at different random prices simultaneously where resentment occurs).',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Design Good-Better-Best tiers using genuine differentiation, never hollow fillers. Space prices clearly (for example, 1x / 2x / 3.5x or clear value steps) so the middle tier delivers obvious breadth for the core segment while the top tier adds high-margin convenience, speed, or custom access for the 15–20% who value time over money.',
            'To test prices ethically without alienating existing buyers: test higher prices on NEW incoming cohorts or newly upgraded V2 packages rather than silently charging two identical checkout visitors different fees on the same page. Track total Contribution Profit (Conversions × Margin), NOT just conversion rate, a slightly lower conversion rate at a 40% higher price often produces much higher net profit and happier clients!',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Notice the crucial metric trap in price testing: optimising solely for Conversion Rate tricks you into underpricing! Dropping price from $1,000 to $400 might raise conversion from 3% to 5%, yet if delivery cost is $250, your profit per 100 visitors collapses from (3 × $750 = $2,250) down to (5 × $150 = $750). Always multiply Conversion × Contribution Margin.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Use the 3-Tier Good-Better-Best Grid (Who It Fits / Core Deliverables / Speed & Access / Anchor Role) + Profit-Per-100-Visitors Testing Formula: Total Contribution = (Visitors × Conversion Rate) × (Price − Variable Cost).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Observe pricing psychology and testing across four contexts:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'A local car wash offering Basic Wash ($12), Wash + Wax + Interior ($24), and Full Ceramic Detail ($55).',
              application:
                'Most drivers pick $24 (Better) because $12 feels bare and $55 anchors the $24 jump as great value.',
            },
            {
              context: 'Consumer example',
              situation: 'A luggage brand testing $189 vs. $229 with free matching packing cubes.',
              application:
                'Value-added bundle preserves $229 reference price and yields higher contribution margin than cutting price to $169.',
            },
            {
              context: 'Business example',
              situation: 'A fractional operations consultant moves from one $2,500 option to 3 tiers ($1,500 DIY Audit / $3,500 Guided Sprint / $7,500 Done-With-Team).',
              application:
                'Budget buyers still enter at $1,500, core clients pick $3,500 comfortably, and 20% choose $7,500, raising average deal size sharply.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A B2B SaaS testing raising base price from $49/mo to $79/mo on new signups after major feature upgrades.',
              application:
                'Grandfathers loyal existing users at $49 (zero backlash), tests $79 on new cohorts, finds conversion dips only 8% while net LTV/CAC jumps 45%.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three approaches to handling price sensitivity and discounts:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Constant Flash-Sale Training',
              context: 'Online education brand.',
              copy: 'Runs "50% OFF LAST CHANCE" every two weeks year-round.',
              analysis:
                'Destroys reference price permanently; smart buyers never pay full price and trust erodes.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Arbitrarily Guessing ".99" Charm Pricing',
              context: 'High-ticket B2B consulting.',
              copy: '"Enterprise Security Audit: $14,999.99!"',
              analysis:
                'Charm ".99" endings signal retail bargain bins, clashing with premium B2B authority where clean rounded numbers ($15,000) signal confidence.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Clean 3-Tier Anchoring + Value-Preserving Incentives',
              context: 'B2B productised design & research studio.',
              copy: '"Three clear options: Audit ($2,200), Full Redesign Sprint ($5,500 ,  Core), Priority Embedded Sprint ($9,800). Need faster launch? Prepay annual quarterly cadence to include usability testing bonus rather than slashing base rates."',
              analysis:
                'Uses honest tier anchoring, clean prestige pricing, and bonus-based incentives that protect reference price.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Check your promotional habits: replace your next planned "% off" discount with either (a) an annual-prepay reward, (b) an added high-margin bonus tool, or (c) an entry-tier Good option so your core reference price stays unscarred.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these pricing-psychology errors:'],
          bullets: [
            'Using bargain-bin ".99" endings on high-trust luxury or B2B advisory offers.',
            'Running A/B price tests simultaneously on the exact same audience page, when buyers compare screenshots, trust collapses.',
            'Evaluating price changes by conversion rate alone instead of Contribution Profit per visitor.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Apply the Good-Better-Best & Price Testing Checklist:'],
          checklist: [
            '1. Build 3 genuine tiers: Essential (low barrier), Core Target (clear sweet spot), Premium (speed/access).',
            '2. Verify spacing: Clear value jump between tiers so Core never feels like a rip-off or cramped.',
            '3. Match price aesthetics: Rounded numbers for premium/B2B trust; charm endings only where appropriate for mass retail.',
            '4. Protect Reference Price: Reward upfront commitment with added value or annual savings rather than random flash slashes.',
            '5. Measure Profit Yield: Track (Conversions × Contribution Margin) across new cohorts.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of anchoring, Good-Better-Best, elasticity, and price testing.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Price communicates quality, anchors comparisons, and protects profit. Structure clear Good-Better-Best tiers, avoid destroying your reference price with constant discounts, and always test price changes by total contribution profit, not raw conversion rate alone.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-10-2-gbb',
          type: 'comparison-diagram',
          title: 'Good–Better–Best Tiered Pricing Architecture',
          caption: 'Three clearly distinct tiers serve varied willingness to pay while anchoring value transparently.',
          textSummary:
            'Compares Good (Essential Entry), Better (Recommended Core Target), and Best (Premium Speed/Hands-Free) across buyer fit, scope differentiation, margin profile, and strategic pricing role.',
          leftLabel: 'Structure & Target Buyer',
          rightLabel: 'Strategic & Margin Role',
          rows: [
            {
              dimension: 'GOOD ,  Essential ($1x)',
              left: 'Budget-conscious or cautious newcomers wanting core DIY/diagnostic outcome.',
              right: 'Lowers entry barrier without discounting core brand; captures price-elastic segment.',
            },
            {
              dimension: 'BETTER ,  Core Target (~2x–2.5x)',
              left: 'Primary ICP wanting full guided outcome, key templates, and clear proof.',
              right: 'Highest volume & clearest value-per-dollar anchor; drives primary profit engine.',
              takeaway: 'Design around your core ICP first.',
            },
            {
              dimension: 'BEST ,  Premium (~3.5x–5x)',
              left: 'Time-starved or high-stakes buyers wanting speed, priority access, or Done-For-You.',
              right: 'High-margin upside capture + lifts reference anchor making Better look fair.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-10-2-1',
          question: 'Why is measuring only Conversion Rate during a price increase test misleading?',
          selfCheckHint:
            'Higher prices almost always trim conversion slightly yet can dramatically raise total Contribution Profit (Conversions × Gross Margin per sale) while attracting lower-churn buyers.',
        },
        {
          id: 'kc-10-2-2',
          question: 'How do frequent 40% flash sales damage long-term pricing power?',
          selfCheckHint:
            'They reset buyer Reference Prices downward, train customers to wait for coupons, and make full-price buyers feel foolish.',
        },
        {
          id: 'kc-10-2-3',
          question: 'What is the safest, most ethical way to price-test a service or SaaS upward?',
          selfCheckHint:
            'Grandfather existing loyal customers, pair the higher price with real V2 offer improvements, and measure Conversion × Margin across consecutive incoming cohorts rather than showing random prices side by side.',
        },
      ],
      assignment: {
        id: 'assign-10-2',
        title: 'Good–Better–Best Tiered Menu & Profit-Yield Calculation',
        instructions:
          'Take a single-price product or service you know and redesign it into a 3-tier Good-Better-Best menu (naming each tier by buyer fit, defining exact deliverables, exclusions, and pricing). Then show a brief Profit-Per-100-Prospects calculation comparing the old single price against the new 3-tier mix using explicit plausible conversion and variable-cost estimates.',
        deliverables: [
          '3-tier Good-Better-Best specification table.',
          'Value anchor & reference-price rationale.',
          'Profit-per-100-prospects comparison math.',
        ],
        minWords: 270,
        rubric: [
          {
            criterion: 'Genuine Tier Differentiation',
            weight: 35,
            description: 'Each tier serves a real distinct buyer preference without fake decoy fillers.',
          },
          {
            criterion: 'Anchoring & Brand Consistency',
            weight: 30,
            description: 'Uses coherent price formatting and clean reference logic.',
          },
          {
            criterion: 'Profit-Yield Math',
            weight: 35,
            description: 'Accurately computes total contribution profit across realistic conversion shares.',
          },
        ],
      },
    },
    {
      slug: '10-3-guarantees-bonuses-scarcity-and-ethical-urgency',
      lessonNumber: '10.3',
      title: 'Guarantees, Bonuses, Scarcity & Ethical Urgency',
      estimatedMinutes: 45,
      objectives: [
        'Choose and structure Money-Back, Conditional, Performance, Service, and Satisfaction guarantees cleanly.',
        'Model guarantee economics, abuse prevention, and operational feasibility before promising risk reversal.',
        'Apply real scarcity, genuine availability/deadline urgency, and relevant bonus stacking while rejecting false urgency and fake scarcity.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Even when a buyer loves your offer and understands the price, two silent brakes still hold their hand off the checkout button: fear of making a costly mistake ("What if this fails?") and lazy procrastination ("I will deal with this next month"). Guarantees and bonuses release the first brake; honest scarcity and urgency release the second.',
            'Yet done dishonestly, fake timers, impossible promises, inflated bonus junk, these exact mechanisms turn customers cynical fast. In this lesson, you will learn when guarantees, bonuses, scarcity, and urgency elevate trust AND when they backfire.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'A smart risk-reversal guarantee can lift conversion far more than a 20% discount while preserving 100% of your full price. Meanwhile, poorly designed unconditional guarantees on high-effort services attract freeloaders and trigger operational losses.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Distinguish every mechanism carefully:'],
          bullets: [
            'Money-Back & Satisfaction Guarantees: Unconditional full/partial refund inside X days. Best for digital/e-commerce/low-variable-cost items where simple trial comfort lifts sales far above modest refund rates.',
            'Conditional Guarantees: Refund or free extra work applies ONLY if the buyer completes clearly stated effort milestones ("Attend all 4 labs and submit your draft"). Protects against lazy non-implementers while reassuring serious buyers!',
            'Performance & Service Guarantees: Tied to measurable deliverables or SLA ("Draft delivered in 10 business days or 25% fee waived"; "Fix any city code comment free"). Note: never guarantee financial revenue outcomes you cannot control independently.',
            'Guarantee Economics & Abuse Prevention: Verify Net Impact = (Lift in Gross Profit from Extra Sales) − (Refund/Redo Delivery Cost). Exclude custom sunk third-party expenses (ad spend, printing) cleanly.',
            'Bonus Selection, Stacking & Relevance: Bonuses must solve concrete adjacent friction and remain believable, never inflate fake retail tags.',
            'Real Scarcity vs. False Scarcity: Real = actual finite cohort seats, physical batch inventory, or team hours; False = fake "only 3 left" on unlimited PDFs.',
            'Genuine Urgency vs. False Urgency: Genuine = cohort start date, seasonal tax deadline, or scheduled annual price rise; False = evergreen timers resetting on page refresh.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Match the guarantee type to your cost structure and buyer risk: Low variable cost (digital course, SaaS) -> clean 14- or 30-day unconditional refund works nicely because refund friction is cheap and trust boost is large. High labour or custom B2B service -> NEVER use broad "refund anytime if you change your mind" unconditionally; use a Milestone Exit ("Love Phase-1 audit or pay $0 for Phase 2"), Service SLA Guarantee ("On-time or discounted"), or Conditional Action Guarantee.',
            'Pair urgency strictly with real operational truth: "Cohort 4 closes Friday at 5pm because live group labs begin Monday morning" or "We onboard 3 new agency clients per month to protect senior strategist bandwidth."',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Guarantees work paradoxically: when buyers see fair, clear, adult conditions ("Do steps A and B; if you do not save 4 hours/week, get 100% back"), they trust you MORE than when they see cartoon hype ("1000% RISK-FREE LIFETIME MONEY-BACK NO MATTER WHAT!"). Clear conditions signal real confidence AND respect.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'Run the Guarantee & Urgency Integrity Gate: (1) Control Check (do we control what we guarantee?), (2) Economics Check (do extra conversions out-earn refund/redo cost?), (3) Abuse Guardrail (clear simple milestone rules), (4) Factual Scarcity Check (is the limit 100% true in real life?).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Observe ethical guarantees, bonuses, and urgency across four levels:'],
          scenarios: [
            {
              context: 'Everyday example',
              situation: 'A local tyre shop promising "Free flat repair & rotation for the life of the tread, provided you keep 6-month pressure checks."',
              application:
                'Conditional service guarantee builds huge neighbourhood loyalty while preventing abuse from neglected bald tyres.',
            },
            {
              context: 'Consumer example',
              situation: 'An online specialty jacket brand launching small-batch waxed coats.',
              application:
                'Real Scarcity ("200 numbered coats sewn this autumn; next batch ships February") + 30-day unworn return guarantee.',
            },
            {
              context: 'Business example',
              situation: 'A B2B copywriter offering a $3,500 landing-page sprint.',
              application:
                'Milestone Risk Reversal: pay 50% to start Research & Wireframe; approve the wireframe before paying the remaining 50% for final copy. Zero wasted $3,500 gamble.',
            },
            {
              context: 'Advanced professional example',
              situation: 'A SaaS enterprise implementation partner.',
              application:
                'Service Guarantee: "Go-live in 30 days or our team works additional configuration weeks at $0 fee, conditional on your IT lead supplying sandbox credentials by Day 3."',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare three uses of guarantees, bonuses, and urgency:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application ,  Fake Scarcity + Uncontrolled Revenue Promise',
              context: 'B2B lead-gen agency pitch.',
              copy: '"GUARANTEED $100K IN 60 DAYS OR FULL REFUND! HURRY: Only 1 spot left, timer ends in 12 minutes!"',
              analysis:
                'Promises sales revenue the agency does not fully control (client sales team/product quality), uses fake urgency, and attracts predatory refund-chasers.',
            },
            {
              tier: 'average',
              label: 'Average Application ,  Generic Unconditional Refund on Heavy Labour',
              context: 'Custom branding studio.',
              copy: '"100% money-back guarantee if you are not satisfied at the end of our 6-week brand build."',
              analysis:
                'Subjective "satisfaction" after 50 hours of custom design exposes the studio to costly scope disputes and zero abuse guardrails.',
            },
            {
              tier: 'effective',
              label: 'Effective Application ,  Conditional/Milestone Guarantee + Honest Cohort Cap',
              context: '6-week B2B Financial Forecasting Cohort ($890).',
              copy: '"Work-With-Us Guarantee: Attend the first 2 weekly live labs and build your draft P&L template; if you do not find the framework immediately practical, email before Week 3 for a full 100% refund. Cohort capped at 18 founders so every spreadsheet gets live instructor feedback, enrollment closes Thursday 6pm before Monday kickoff."',
              analysis:
                'Zero ambiguity, rewards serious action, blocks lazy freeloaders, and grounds urgency in real coaching bandwidth.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Audit every guarantee or urgency line on your current sales assets: delete any timer or seat-cap that is automated fiction, and rewrite vague "100% satisfaction" blurbs into concrete Service SLAs, Milestone Gates, or fair Conditional terms.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these trust and margin killers:'],
          bullets: [
            'Guaranteeing outcomes you cannot control (like guaranteeing client revenue when their product or close rate stinks).',
            'Writing 800-word legalese refund exclusions that feel like a trap, keep conditions short, plain, and fair.',
            'Using fake urgency once, customers remember betrayal far longer than any temporary sales lift.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['Run the Ethical Risk-Reversal & Urgency Checklist:'],
          checklist: [
            '1. Match Guarantee to Cost Structure: Unconditional for low marginal cost; Milestone/Service/Conditional for high-labour services.',
            '2. Verify Control: Guarantee only deliverables, turnaround speed, or milestone quality you directly control.',
            '3. Add Fair Anti-Abuse Clarity: State 1–2 plain, respectful action conditions.',
            '4. Check Guarantee Economics: Verify incremental profit exceeds expected refund/redo cost.',
            '5. Enforce Factual Scarcity: Never fake countdowns, stock limits, or seat caps.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your grasp of guarantee design, economics, and honest urgency.'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Guarantees, relevant bonuses, and genuine urgency close the gap between trust and action, when built on real operational limits, fair shared responsibility, and sound unit economics.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-10-3-guarantee-tree',
          type: 'decision-tree',
          title: 'Selecting the Right Guarantee Without Hurting Margins',
          caption: 'Match your risk-reversal structure to delivery cost and how much control you hold over the final outcome.',
          textSummary:
            'Low marginal cost digital/e-commerce offers fit simple 14–30 day Money-Back guarantees; high-labour custom services fit Milestone Exit or Service SLA guarantees; coaching/education fits Conditional Action guarantees.',
          rootQuestion: 'What is your marginal cost per customer and control over the outcome?',
          branches: [
            {
              id: 'gt-1',
              condition: 'Low marginal cost (SaaS, digital tools, standard e-commerce)',
              recommendation: 'Use clean 14-to-30 day Money-Back / Easy-Return Guarantee to crush trial hesitation.',
            },
            {
              id: 'gt-2',
              condition: 'High labour or custom B2B service (agency, consulting, drafting)',
              recommendation: 'Use Milestone-Gated Exit (approve Phase 1 before Phase 2) + Service SLA Guarantee (on-time delivery or fee credit).',
            },
            {
              id: 'gt-3',
              condition: 'Outcome depends on buyer participation (coaching, cohort, training)',
              recommendation: 'Use Conditional Guarantee ("Complete steps 1–3; if value falls short, 100% refund").',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-10-3-1',
          question: 'Why is a Conditional Guarantee often better for both buyer trust and seller margin than a broad "no-questions-asked" guarantee on a coaching program?',
          selfCheckHint:
            'It encourages buyers to actually take the initial action needed for results, blocks habitual refund-abusers, and signals serious confidence rather than desperation.',
        },
        {
          id: 'kc-10-3-2',
          question: 'How do you check Guarantee Economics mathematically before rolling out a bolder guarantee?',
          selfCheckHint:
            'Compare the incremental gross profit from extra conversions against the direct delivery + refund/redo cost of the claims rate.',
        },
        {
          id: 'kc-10-3-3',
          question: 'Give two examples of genuine, non-deceptive urgency in a service or education business.',
          selfCheckHint:
            'Cohort enrollment closing before Week-1 live session kickoff, or monthly client capacity capping when senior onboarding slots fill.',
        },
      ],
      assignment: {
        id: 'assign-10-3',
        title: 'Guarantee Economics & Ethical Urgency Redesign',
        instructions:
          'Pick a high-consideration service or product (e.g., B2B agency sprint, fitness coaching, dental implant clinic, or SaaS onboarding). (1) Design an abuse-resistant Conditional, Milestone, or Service Guarantee in plain English (under 80 words), (2) write a short Guarantee Economics check explaining what refund/redo rate stays profitable, and (3) pair it with 2 relevant obstacle-removing bonuses and 1 100%-factual Scarcity or Urgency mechanism.',
        deliverables: [
          'Plain-English Guarantee clause (<80 words).',
          'Guarantee Economics break-even check.',
          '2 relevant bonuses + 1 factual scarcity/urgency trigger.',
        ],
        minWords: 250,
        rubric: [
          {
            criterion: 'Abuse-Resistance & Fairness',
            weight: 35,
            description: 'Protects honest buyers while preventing predatory refund abuse or uncontrolled claims.',
          },
          {
            criterion: 'Economic Soundness',
            weight: 35,
            description: 'Demonstrates clear break-even logic between conversion lift and claim cost.',
          },
          {
            criterion: 'Ethical Scarcity & Bonus Relevance',
            weight: 30,
            description: 'Zero fake timers or filler stacks; strictly factual operational limits.',
          },
        ],
      },
    },
  ],
};
