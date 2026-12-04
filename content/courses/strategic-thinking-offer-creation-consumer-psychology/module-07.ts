import type { Module } from '../../types.ts';

export const module07: Module = {
  slug: 'buying-behaviour-customer-journeys-and-jtbd',
  moduleNumber: 7,
  title: 'Buying Behaviour, Customer Journeys & Jobs to Be Done',
  description:
    'Map how buyers move from first noticing a problem to post-purchase dissonance or loyalty. Contrast impulse vs high-involvement and B2C vs B2B buying, diagnose cart abandonment and decision fatigue, and uncover Functional, Emotional, and Social jobs using Forces of Progress and the Value Proposition Canvas.',
  simulation: {
    id: 'sim-m7-journey-diagnostician',
    title: 'The Journey & Switching Diagnostician',
    personaRole: 'Customer Journey & JTBD Strategist',
    scenarioBrief:
      'A mid-market corporate wellness platform ("PulseBridge", $18/employee/month) notices strong initial interest from HR Directors at 100–400 person companies, yet 65% of qualified prospects ghost right after receiving the proposal, and among those who buy, employee participation collapses by Month 2.',
    constraints: [
      'Map the customer awareness stage and high-involvement B2B decision journey separately.',
      'Identify Functional, Emotional, and Social jobs for the HR Director AND the Employee.',
      'Use Forces of Progress (Push, Pull, Anxiety, Habit) to diagnose why 65% ghost.',
    ],
    stages: [
      {
        id: 'sim-m7-stage-1',
        stageTitle: 'Stage 1: Diagnosing Awareness & High-Involvement Stall',
        situation:
          'The sales deck jumps straight into "120 Yoga Videos + Step Challenges!" right after a 15-minute intro call. Meanwhile, HR Directors tell colleagues privately: "Last year’s wellness app had 8% usage and finance grilled me on wasted budget."',
        prompt:
          'Diagnose the awareness stage, involvement level, and buying friction causing the 65% proposal ghosting.',
        selfCheckPoints: [
          'Did you note that this is a high-involvement, extended B2B decision, not an impulse buy?',
          'Did you identify the HR Director’s past failure embarrassment (Social/Emotional risk) and Finance scrutiny?',
        ],
        debriefNote:
          'Pitching features ("120 videos!") speaks to a low-involvement B2C shopper, not a burned HR Director facing extended B2B scrutiny. Her real block isn’t video count, it is fear of repeating another low-adoption embarrassment.',
      },
      {
        id: 'sim-m7-stage-2',
        stageTitle: 'Stage 2: Mapping Jobs to Be Done & Forces of Progress',
        situation:
          'Interviews with 6 recent buyers reveal employees stopped using old apps because logging steps felt cheesy and required another password.',
        prompt:
          'Write a crisp Job Statement plus Functional, Emotional, and Social jobs for the HR Director, and map all four Forces of Progress (Push of current pain, Pull of new solution, Anxiety of switching, Habit of current status quo).',
        selfCheckPoints: [
          'Did you separate Functional (reduce sick/burnout friction, measurable adoption), Emotional (peace of mind at budget review), and Social (looking credible to CEO & staff) jobs?',
          'Did you see how Habit (doing nothing / simple stipend) + Anxiety ("nobody will log in") overpower generic Pull?',
        ],
        debriefNote:
          'An HR Director hires a wellness platform not for yoga videos, but to visibly improve morale without becoming the "nagging HR person" or defending wasted spend to Finance.',
      },
      {
        id: 'sim-m7-stage-3',
        stageTitle: 'Stage 3: Value Proposition Canvas & Journey Repair',
        situation:
          'You can redesign both the proposal experience and Month-1 onboarding.',
        prompt:
          'Use the Value Proposition Canvas (Customer Jobs, Pains, Gains <-> Products/Services, Pain Relievers, Gain Creators) to propose 2 concrete journey fixes that shrink Anxiety and prevent post-purchase cognitive dissonance.',
        selfCheckPoints: [
          'Did your Pain Relievers directly answer Finance scrutiny and low login friction (e.g., Slack/Teams native 2-minute nudges + 60-day adoption pilot)?',
          'Did you include post-purchase reinforcement to cure early buyer regret?',
        ],
        debriefNote:
          'Connecting a Frictionless Slack/Teams launch (Pain Reliever) with an Executive 45-Day Engagement Report (Gain Creator) directly addresses both the HR Director’s Social job and post-purchase reassurance.',
      },
    ],
  },
  lessons: [
    {
      slug: 'customer-decision-journey-and-awareness-stages',
      lessonNumber: '7.1',
      title: 'The End-to-End Decision Journey & Awareness Stages',
      estimatedMinutes: 35,
      objectives: [
        'Trace the five classic buying phases from Need Recognition through Information Search, Alternative Evaluation, Purchase Decision, and Post-Purchase Behaviour.',
        'Calibrate strategy across Eugene Schwartz’s 5 Awareness Stages (Unaware to Most-Aware).',
        'Contrast impulse vs planned, emotional vs rational, high vs low involvement, high vs low intent, and B2B vs B2C buying.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Buyers rarely jump from seeing an offer for the first time to handing over money in one leap. Instead, they move through distinct mental stages, from first realising something is off, to searching for options, comparing alternatives, deciding, and second-guessing after they pay.',
            'In this lesson, you will map the five-stage buying decision journey, the five levels of customer awareness, and how purchase involvement changes everything about how an offer must be built and communicated.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Presenting a "Buy Now ,  $4,000 Retainer" pitch to a Problem-Aware visitor who hasn’t even chosen a solution category yet fails almost every time. Conversely, lecturing a Most-Aware buyer on basic beginner definitions wastes their patience. Matching your offer entry point to the buyer’s exact stage eliminates massive friction.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Understand how buying journeys shift across intent, awareness, and stakes:'],
          bullets: [
            'The 5 Decision Stages: Need Recognition -> Information Search -> Alternative Evaluation -> Purchase Decision -> Post-Purchase Behaviour.',
            'Customer Awareness Stages (Schwartz): Unaware -> Problem-Aware (feels pain, doesn’t know fixes) -> Solution-Aware (knows categories, doesn’t know you) -> Product-Aware (knows your offer, evaluating trust/fit) -> Most-Aware (ready for clear terms/offer).',
            'High-Intent vs Low-Intent Buyers: High-intent buyers have an active trigger or deadline ("My audit is in 3 weeks"); low-intent buyers are browsing passively.',
            'Impulse vs Planned Buying: Impulse buys have low downside and fast emotional pull; planned buys involve budgeting, research, and timing.',
            'High-Involvement vs Low-Involvement Purchases: Low-involvement ($8 toothpaste) relies on habit, availability, and visual familiarity; High-involvement ($8,000 software or medical procedure) triggers extended decision-making, risk scrutiny, and comparison.',
            'B2B vs B2C Buying Behaviour: B2C typically involves 1–2 personal/family deciders driven by personal utility or identity; B2B involves multi-stakeholder committees, career risk, procurement/compliance rules, and longer cycles.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Think of the buying journey as a sequence of questions inside the buyer’s head: Stage 1 ("Wait, is this broken enough to fix?") -> Stage 2 ("What kinds of ways exist to solve this?") -> Stage 3 ("Why this method or vendor instead of doing nothing or hiring someone else?") -> Stage 4 ("Is it safe to commit right now?") -> Stage 5 ("Did I make a smart choice?").',
            'Your offer strategy must supply the exact bridge needed at the stage where prospects currently stall.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'In low-involvement purchases, people use fast mental shortcuts (mere familiarity, attractive packaging, default convenience). In high-involvement or extended decision-making, cognitive vigilance spikes: buyers actively search for reasons NOT to trust a risky claim. Treating a $5,000 service like an impulse $19 gadget ignores that vigilance.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Awareness-to-Offer Match Matrix: Unaware/Problem-Aware -> lead with diagnostic education or problem framing; Solution-Aware -> lead with mechanism & differentiation; Product-Aware -> lead with proof, comparison, and risk reversal; Most-Aware -> lead with clean offer terms and effortless next step.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Seeing awareness and involvement differences across four contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Buying a $3 pack of batteries at the supermarket checkout vs researching a $1,400 washing machine.',
              application:
                'Low-involvement impulse/habit vs high-involvement extended search across reviews, warranty, and noise ratings.',
            },
            {
              context: 'Consumer Example',
              situation: 'A parent notices their teen’s posture worsening during exam prep (Need Recognition -> Solution-Aware).',
              application:
                'Searches "ergonomic desk chair vs posture coaching vs physio", comparing entire solution categories before comparing specific brands.',
            },
            {
              context: 'Business Example',
              situation: 'A Shopify brand noticing slow email revenue hires an agency (Product-Aware vs Most-Aware).',
              application:
                'Once Solution-Aware ("we need Klaviyo lifecycle flows"), they compare 3 agencies primarily on verified apparel case studies and contract flexibility.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'Enterprise ERP replacement across 6 regional warehouses (High-Involvement B2B).',
              application:
                '9-month extended decision-making with formal RFP, IT security review, finance payback signoff, and phased pilot, requiring multi-stage proof packs tailored to each awareness milestone.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare stage-blind vs stage-matched offer strategy:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Stage Mismatch)',
              copy: 'Targeting cold Problem-Aware LinkedIn readers with a direct "Book a 45-minute $15,000 retainer closing call today!"',
              analysis:
                'Skips solution awareness, alternative evaluation, and trust building; treats high-involvement B2B buyers like impulse shoppers.',
            },
            {
              tier: 'average',
              label: 'Average Application (One-Size Landing Page)',
              copy: 'Sending both warm referral leads and cold search visitors to the exact same generic overview page.',
              analysis:
                'Bores Most-Aware referrals with basics while rushing cold visitors.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Stage-Matched Entry Architecture)',
              copy: 'Cold Problem-Aware traffic gets a 5-minute Operational Leak Self-Check; Solution-Aware comparers get a Category Comparison Guide; Product-Aware prospects book a 20-minute Fixed-Scope Diagnostic.',
              analysis:
                'Respects where each buyer stands in awareness and involvement.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Map your last 10 customers backward: where were they 30 days before buying? What triggered Need Recognition? Which 2 alternatives did they evaluate right before choosing you? Build content and entry offers specifically for the exact step where most leads currently stall.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these journey traps:'],
          bullets: [
            'Forcing a single CTA ("Buy Now") across every awareness stage.',
            'Treating B2B committee decisions like solo B2C impulse buys.',
            'Ignoring Alternative Evaluation, pretending buyers aren’t comparing you to doing nothing or cheaper substitutes.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The 5-Stage Journey Calibration Checklist:'],
          checklist: [
            '1. Diagnose Involvement & Cycle Length (Low/Impulse vs High/Extended B2B).',
            '2. Identify Buyer Awareness Stage at primary traffic entry.',
            '3. Name the Top 2 Alternatives evaluated during Alternative Evaluation.',
            '4. Match Entry Offer to Stage (Diagnostic -> Mechanism Proof -> Risk-Reversed Core Offer).',
            '5. Plan Post-Purchase Reinforcement immediately after checkout.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Review buying stages and awareness alignment:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Great offers meet buyers at their actual awareness level and involvement stakes, guiding them cleanly from problem recognition through confident evaluation instead of demanding an impulse leap on a high-risk decision.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-7-1-journey-map',
          type: 'customer-journey-map',
          title: 'High-Involvement Buying Journey & Awareness Progression',
          caption: 'Tracking customer thoughts, emotions, friction points, and offer opportunities across all five stages.',
          textSummary:
            'Customer journey map across Need Recognition, Information Search, Alternative Evaluation, Purchase Decision, and Post-Purchase Behaviour for a B2B/high-consideration buyer.',
          personaLabel: 'High-Involvement Service / SaaS Buyer',
          stages: [
            {
              id: 'j1',
              stageName: '1. Need Recognition',
              customerThought: '"Something is costing us time or revenue, can we keep ignoring it?"',
              emotion: 'Frustrated / Mildly Alert',
              frictionPoint: 'Status quo inertia says "deal with it next quarter"',
              opportunity: 'Quantify silent cost of inaction cleanly',
              touchpoint: 'Diagnostic benchmark or trigger alert',
            },
            {
              id: 'j2',
              stageName: '2. Information Search',
              customerThought: '"What kinds of approaches actually solve this without huge disruption?"',
              emotion: 'Curious / Overwhelmed',
              frictionPoint: 'Jargon and noisy generic claims',
              opportunity: 'Plain-English category & mechanism breakdown',
              touchpoint: 'Guides, comparison frameworks',
            },
            {
              id: 'j3',
              stageName: '3. Alternative Evaluation',
              customerThought: '"How does Option A compare to spreadsheets, agencies, or competitors?"',
              emotion: 'Skeptical / Analytical',
              frictionPoint: 'Hidden pricing, vague deliverables, mismatching proof',
              opportunity: 'Side-by-side criteria & high-similarity case proof',
              touchpoint: 'Pricing clarity, peer case studies',
            },
            {
              id: 'j4',
              stageName: '4. Purchase Decision',
              customerThought: '"What if this fails and I look foolish or waste budget?"',
              emotion: 'Anxious / Cautious',
              frictionPoint: 'Long lock-in, unclear onboarding, approval friction',
              opportunity: 'Conditional risk reversal & crystal-clear Day-1 plan',
              touchpoint: 'Proposal, checkout, guarantee terms',
            },
            {
              id: 'j5',
              stageName: '5. Post-Purchase',
              customerThought: '"Did I make the right call, is this actually working?"',
              emotion: 'Sensitive to regret / Hopeful',
              frictionPoint: 'Silence after payment or steep setup wall',
              opportunity: 'Immediate confirmation + fast Day-1/Week-1 win',
              touchpoint: 'Welcome sequence & onboarding milestone',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-7-1-1',
          question: 'How does selling to a Problem-Aware buyer differ from selling to a Product-Aware buyer?',
          selfCheckHint: 'One is still clarifying the pain/category; the other is weighing your specific offer and proof.',
        },
        {
          id: 'kc-7-1-2',
          question: 'What distinguishes High-Involvement extended decision-making from Low-Involvement purchasing?',
          selfCheckHint: 'Consider perceived financial/social risk, research depth, and comparison effort.',
        },
        {
          id: 'kc-7-1-3',
          question: 'Why does B2B buying behaviour often stall even when one user loves your product?',
          selfCheckHint: 'Think committee signoff, compliance, and career risk.',
        },
      ],
      assignment: {
        id: 'assign-7-1',
        title: 'Awareness-Matched Journey & Entry-Offer Map',
        instructions:
          'Pick a high-involvement B2B or B2C offer (price >= $500). Map all 5 decision stages and design distinct entry points for Problem-Aware, Solution-Aware, and Product-Aware buyers.',
        deliverables: [
          '1) Complete 5-stage journey table (Thoughts, Emotions, Friction Points, Touchpoints).',
          '2) Clear contrast of how your messaging changes across Problem-Aware vs Solution-Aware vs Product-Aware prospects.',
          '3) Identification of the #1 stage where buyers currently drop off, and a targeted bridge fix.',
        ],
        minWords: 310,
        rubric: [
          {
            criterion: 'Journey Completeness',
            weight: 30,
            description: 'Captures all 5 stages including post-purchase psychology.',
          },
          {
            criterion: 'Awareness Stage Precision',
            weight: 35,
            description: 'Tailors claims, proof, and CTAs accurately to each awareness stage.',
          },
          {
            criterion: 'Friction & Bridge Design',
            weight: 20,
            description: 'Targets a real drop-off bottleneck practically.',
          },
          {
            criterion: 'Clarity & Structure',
            weight: 15,
            description: 'Crisp, usable documentation.',
          },
        ],
      },
    },
    {
      slug: 'buying-friction-hesitation-and-post-purchase-dissonance',
      lessonNumber: '7.2',
      title: 'Buying Friction, Hesitation & Post-Purchase Dissonance',
      estimatedMinutes: 35,
      objectives: [
        'Diagnose buying friction, purchase anxiety, hesitation, decision fatigue, and cart abandonment.',
        'Understand switching behaviour, repeat purchases, and genuine customer loyalty vs trapped inertia.',
        'Prevent post-purchase regret and cognitive dissonance through structured post-sale reinforcement.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Winning a buyer’s interest does not win the sale, and winning the sale does not secure the relationship. Between "I like this" and "I paid" sit friction, hesitation, and decision fatigue. And right after paying sits a dangerous window: post-purchase cognitive dissonance (buyer’s remorse).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most businesses leak 30%–60% of warm demand right at the finish line, not because people hate the core product, but because tiny unaddressed frictions accumulate until decision fatigue says "I’ll do this later" (which usually means never). Meanwhile, ignoring post-purchase dissonance fuels refunds, chargebacks, and silent churn.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Learn to diagnose every stall and post-sale drop:'],
          bullets: [
            'Buying Friction: Any unnecessary step, unclear term, slow form, surprise fee, or effort standing between intent and completion.',
            'Purchase Anxiety & Hesitation: Emotional tension when the buyer fears overpaying, failing to use the product, or facing hidden traps.',
            'Decision Fatigue: Mental exhaustion after making too many micro-choices (shipping tiers, custom add-ons, long questionnaires), causing default deferral.',
            'Cart Abandonment: Leaving checkout due to surprise costs (shipping/taxes), forced account creation, payment friction, or sudden last-second doubt.',
            'Switching Behaviour vs Customer Loyalty & Repeat Purchases: True loyalty stems from repeated positive outcomes and emotional trust; fragile "inertia loyalty" vanishes the moment switching becomes easy.',
            'Post-Purchase Regret & Cognitive Dissonance (Leon Festinger): Psychological discomfort right after making a significant commitment ("Did I spend too much? Did I pick the wrong option?"), leading buyers to hunt either for reassurance or for exit excuses.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Every extra micro-friction compounds multiplicatively: if a buyer starts with mild purchase anxiety, then hits a surprise $18 fee, then is forced to create a complex password, then sees 4 confusing upsell popups, decision fatigue tips them into abandoning the cart.',
            'After checkout, cognitive dissonance peaks in the silent gap between paying and experiencing value. If all they receive is a cold automated invoice receipt, regret festers. Immediate confirmation + clarity on what happens next + a fast Day-1 win dissolves dissonance fast.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Cognitive Dissonance Theory shows that buyers actively seek post-decision validation to feel smart about committing. Giving them clear confirmation ("Here is exactly what happens in the next 48 hours, plus your quick-start checklist") helps their brain resolve doubt positively rather than requesting a refund.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Friction-vs-Fuel Checkout Audit: List every step from "Add to Cart / Sign Proposal" to "First Value Delivered." Tag each step as High Fuel (builds confidence) or Friction/Fatigue (demands effort without immediate clarity).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Friction, fatigue, and dissonance across four contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Walking out of a store when the self-checkout machine glitches three times.',
              application:
                'Tiny operational friction wipes out minutes of shopping intent.',
            },
            {
              context: 'Consumer Example',
              situation: 'Online mattress shoppers abandoning checkout until transparent trial/return pickup terms appear clearly next to the Pay button.',
              application:
                'Purchase anxiety ("How on earth do I return a giant foam mattress?") freezes payment until explicitly relieved.',
            },
            {
              context: 'Business Example',
              situation: 'An online SaaS cuts 7 required onboarding form fields down to 2 + guest social login.',
              application:
                'Eliminating premature configuration choices prevents decision fatigue.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A $12,000 B2B implementation partner eliminates Month-1 client cold feet.',
              application:
                'Within 2 hours of contract signature, the client receives a personalised 3-minute welcome Loom from their actual lead strategist + exact calendar milestones, crushing post-purchase cognitive dissonance.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare friction-heavy vs friction-clean checkout and post-sale design:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Surprise Fees + Cold Silence)',
              copy: 'Checkout hides a mandatory 15% "platform fee" until final payment, forces 12-field registration, fires 3 aggressive pop-up upsells, and sends only a sterile Stripe receipt.',
              analysis:
                'Maximises cart abandonment, decision fatigue, and immediate post-purchase regret.',
            },
            {
              tier: 'average',
              label: 'Average Application (Clean Checkout, Weak Follow-Through)',
              copy: 'Clean transparent checkout, followed by "Thanks for your order! We’ll be in touch within 5 business days."',
              analysis:
                'Lowers checkout friction, yet leaves a 5-day anxious silence where buyer’s remorse grows.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Zero-Surprise Checkout + Anti-Dissonance Welcome)',
              copy: 'Upfront all-in pricing, 2-step guest/express checkout, clear risk-reversal summary beside the button, and an immediate post-purchase confirmation with Day-1 Quick-Start Step + exact delivery timeline.',
              analysis:
                'Protects momentum all the way through checkout and turns post-sale anxiety into confident momentum.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Buy your own product or go through your own booking flow on mobile using a fresh private browser. Count every tap, surprise fee, confusing dropdown, and silent delay after paying. Eliminate at least 3 frictions this week.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these conversion and retention errors:'],
          bullets: [
            'Blaming "low quality leads" when a clunky checkout or confusing form is causing cart abandonment.',
            'Adding aggressive multi-page upsell gauntlets that exhaust decision fatigue before the buyer finishes enjoying their main purchase.',
            'Confusing silent hostage retention (hard-to-cancel contracts) with genuine customer loyalty.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Anti-Friction & Anti-Dissonance Protocol:'],
          checklist: [
            '1. Strip Surprise Costs: Show total price, taxes, or fees early.',
            '2. Cut Micro-Decisions: Remove unnecessary optional fields at checkout.',
            '3. Answer Last-Second Anxiety: Place concise guarantee, timeline, and support clarity next to the CTA.',
            '4. Bridge the First 24 Hours: Send immediate clarity on next steps + 1 quick win.',
            '5. Earn Repeat Loyalty: Track genuine satisfaction rather than relying on cancellation friction.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your diagnosis of friction, fatigue, and cognitive dissonance:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Warm buyers leave when hidden friction and decision fatigue pile up, and new buyers refund when post-sale silence feeds cognitive dissonance. Smooth the final mile and validate their smart decision immediately after payment.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-7-2-friction-dissonance',
          type: 'cause-effect',
          title: 'How Micro-Frictions & Post-Sale Silence Kill Conversion & Retention',
          caption: 'Tracing checkout leaks and buyer’s remorse back to controllable psychological triggers.',
          textSummary:
            'Cause-and-effect chains showing how surprise checkout fees, excessive configuration choices, and cold post-purchase silence cause cart abandonment, decision fatigue, and cognitive dissonance.',
          chains: [
            {
              id: 'cf1',
              cause: 'Reveal shipping, onboarding, or admin fees only on final checkout screen',
              mechanism: 'Violates reference price expectation & triggers sudden mistrust',
              effect: 'Immediate cart abandonment despite prior purchase intent',
              intervention: 'Display all-in pricing or shipping thresholds transparently upfront',
            },
            {
              id: 'cf2',
              cause: 'Force 10+ setup choices & mandatory account creation before checkout',
              mechanism: 'Triggers decision fatigue and extraneous effort',
              effect: '"I will finish this later" deferral (never returns)',
              intervention: 'Use guest checkout and move non-essential setup after purchase',
            },
            {
              id: 'cf3',
              cause: 'Send only a cold payment receipt with 5-day silence before onboarding',
              mechanism: 'Feeds post-purchase cognitive dissonance & anticipated regret',
              effect: 'Early refund requests, buyer’s remorse, and low engagement',
              intervention: 'Deliver immediate warm confirmation, timeline clarity, and a 5-minute Day-1 win',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-7-2-1',
          question: 'Why does decision fatigue frequently result in "no decision" rather than picking an average option?',
          selfCheckHint: 'Think about cognitive energy depletion and default deferral.',
        },
        {
          id: 'kc-7-2-2',
          question: 'What is post-purchase cognitive dissonance, and what triggers it right after checkout?',
          selfCheckHint: 'Consider Festinger’s tension between commitment and doubt during post-sale silence.',
        },
        {
          id: 'kc-7-2-3',
          question: 'How does genuine customer loyalty differ from switching-cost inertia?',
          selfCheckHint: 'Consider what happens the instant a low-friction competitor appears.',
        },
      ],
      assignment: {
        id: 'assign-7-2',
        title: 'Checkout Friction & Post-Purchase Dissonance Walkthrough',
        instructions:
          'Walk step-by-step through a real online checkout or service-booking flow (e-commerce, SaaS, or service inquiry) and evaluate every friction point plus the first 48 hours after purchase.',
        deliverables: [
          '1) Step-by-step friction log identifying at least 4 sources of Buying Friction, Decision Fatigue, or Purchase Anxiety.',
          '2) Audit of the first 48 hours post-purchase for Cognitive Dissonance risks.',
          '3) Concrete redesign of the final checkout screen and the Day-0/Day-1 welcome message.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Diagnostic Precision',
            weight: 35,
            description: 'Spots subtle cognitive, emotional, and UX friction beyond obvious broken links.',
          },
          {
            criterion: 'Anti-Dissonance Design',
            weight: 30,
            description: 'Builds immediate reassurance, clear expectations, and early momentum.',
          },
          {
            criterion: 'Loyalty vs Inertia Distinction',
            weight: 20,
            description: 'Avoids trapping buyers and focuses on earned repeat value.',
          },
          {
            criterion: 'Clarity of Recommendations',
            weight: 15,
            description: 'Specific, actionable improvements.',
          },
        ],
      },
    },
    {
      slug: 'jobs-to-be-done-forces-of-progress-and-value-proposition-canvas',
      lessonNumber: '7.3',
      title: 'Jobs to Be Done, Forces of Progress & Value Proposition Canvas',
      estimatedMinutes: 45,
      objectives: [
        'Uncover Functional, Emotional, and Social jobs behind every purchase using Jobs to Be Done (JTBD) interviews and job statements.',
        'Map desired outcomes, pain points, gain creators, barriers, anxieties, habits, existing solutions, workarounds, and switching triggers.',
        'Apply the Forces of Progress diagram, Outcome-Driven Innovation principles, and Value Proposition Canvas cleanly.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'People do not buy quarter-inch drill bits because they love metal cylinders, and they do not hire accountants solely for spreadsheets. As Clayton Christensen, Bob Moesta, and Anthony Ulwick popularised through Jobs to Be Done (JTBD), customers "hire" products and services to make specific progress in a struggling situation.',
            'In this lesson, you will master Functional, Emotional, and Social jobs, Forces of Progress (what pushes and pulls people to switch), and the Value Proposition Canvas.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you only study product categories ("we compete against other agencies"), you miss your true competition, which might be an intern, a template pack, or procrastinating for six months. JTBD reveals what progress buyers are truly hiring you for, what emotional/social anxieties hold them back, and what switching trigger finally tips them into action.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Master the full JTBD and Value Proposition architecture:'],
          bullets: [
            'Three Job Dimensions: Functional Job (practical task/outcome to accomplish), Emotional Job (how they want to feel, calm, confident, in control), and Social Job (how they want peers, clients, or family to perceive them).',
            'Job Statements: Structured phrasing, "When [struggling situation/trigger], I want to [progress/functional action], so I can [desired outcome & emotional/social payoff]."',
            'Workarounds & Existing Solutions: What clumsy patchwork customers currently "hire" before switching to you.',
            'Switching Triggers: Specific life or business events ("hired 5th employee," "lost big client," "failed audit") that suddenly turn latent pain into active search.',
            'Forces of Progress (Bob Moesta & Chris Spiek): Four competing forces during switching, Push of the current situation + Pull of the new solution MUST overpower Anxiety of the new + Habit/Allegiance to the current way.',
            'Outcome-Driven Innovation (Anthony Ulwick): Breaking a job into measurable desired outcome metrics (speed, accuracy, predictability) to spot underserved steps.',
            'JTBD Switch Interviews: Reconstructing the real timeline ("first thought -> passive looking -> active comparing -> purchase trigger") of recent buyers.',
            'Value Proposition Canvas (Alexander Osterwalder): Matching Customer Profile (Customer Jobs, Pains, Gains) tightly against your Value Map (Products & Services, Pain Relievers, Gain Creators).',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'To run a JTBD Switch Interview, ask a buyer who switched within the past 60–90 days to walk backward like a movie documentary: "Where were you when you first thought you needed something different? What happened that week? What else did you consider? What almost stopped you right before paying?"',
            'You will almost always discover two truths: (1) a concrete Switching Trigger broke their old habit, and (2) reducing Anxiety + breaking Habit matters just as much as polishing your Pull promises.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Look at why most marketing fails: marketers spend 95% of their energy cranking up Pull ("Look how amazing our future is!") while ignoring Anxiety ("Will setup break my workflow?") and Habit ("My ugly spreadsheet is annoying, yet predictable"). Often, halving Anxiety and lowering Habit friction doubles conversion faster than exaggerating Pull.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Forces of Progress Formula (Conceptual): Switch happens when (Push + Pull) > (Anxiety + Habit).',
            '2) Value Proposition Canvas Fit Check: Every Pain Reliever must map directly to a real Customer Pain; every Gain Creator must map directly to a real Customer Gain, never build orphaned features nobody asked for.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['JTBD and Forces of Progress across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Hiring a fast-casual salad bowl at lunch vs packing lunch from home.',
              application:
                'Functional job: fast filling lunch under 12 minutes. Emotional job: avoid afternoon sluggishness and guilt. Social job: feel health-conscious around coworkers.',
            },
            {
              context: 'Consumer Example',
              situation: 'Buying a $350 carry-on suitcase with smooth spinner wheels and lifetime warranty.',
              application:
                'Trigger: handle snapped mid-sprint at an airport gate (Push). Pull: effortless glide and zero future embarrassment. Anxiety: high price. Reliever: lifetime repair guarantee.',
            },
            {
              context: 'Business Example',
              situation: 'A boutique accounting firm discovers founders don’t hire them for "tax filings."',
              application:
                'Functional job: clean monthly cash clarity. Emotional job: sleep without dread of tax surprises. Social job: look financially mature to investors and co-founders.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An enterprise DevOps security platform maps Forces of Progress.',
              application:
                'Trigger (Push): failed SOC-2 readiness check before a $400k deal. Anxiety: breaking production deploys. Solution: read-only audit mode during Week 1 neutralises Anxiety completely.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare product-centric thinking vs true JTBD clarity:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Product-Centric Delusion)',
              copy: '"Customers hire our project management app because they want Kanban boards, colour tags, and Gantt dependencies."',
              analysis:
                'Confuses software widgets with the customer’s real job (shipping client work on time without constant status meetings).',
            },
            {
              tier: 'average',
              label: 'Average Application (Functional Job Only)',
              copy: '"Teams hire us to track tasks and hit deadlines."',
              analysis:
                'Captures the functional layer, yet ignores emotional relief (ending Sunday night anxiety) and social reputation (never surprising a client with missed dates).',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Full 3-Layer JTBD + Forces Map)',
              copy: '"Job Statement: When an agency grows past 8 people and client deadlines start slipping (Trigger/Push), the founder hires us to spot bottlenecks early (Functional) so they stop babysitting Slack at 9 PM (Emotional) and deliver reliably like a mature firm (Social), without forcing staff to learn a 40-hour tool (Anxiety cure)."',
              analysis:
                'Integrates trigger, functional/emotional/social layers, and anxiety reduction seamlessly.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Interview 3–5 recent buyers (or inspect detailed customer stories) using the JTBD Documentary Method, then fill out a Value Proposition Canvas where you draw literal arrows from each Pain Reliever and Gain Creator to a verified customer job. Delete any feature or bonus that connects to nothing.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these JTBD traps:'],
          bullets: [
            'Writing fake JTBD statements that just reword your product ("When I want to buy CRM software, I hire a CRM").',
            'Ignoring Emotional and Social jobs in B2B markets, B2B buyers are humans protecting careers and reputations.',
            'Trying to overcome huge Anxiety + Habit solely by shouting louder Pull promises.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The JTBD & Value Fit Method:'],
          checklist: [
            '1. Identify the Switching Trigger (what changed right before they searched?).',
            '2. Write the 3-part Job Statement (Functional + Emotional + Social).',
            '3. Map all 4 Forces of Progress (Push, Pull, Anxiety, Habit).',
            '4. Build the Value Proposition Canvas linking real Pains/Gains to specific Pain Relievers/Gain Creators.',
            '5. Design 1 specific Anxiety-Reducer and 1 Habit-Bridge before touching ad copy.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your grasp of JTBD, Forces of Progress, and Value Proposition Canvas:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Customers do not want your product, they want progress in a stressful situation across functional, emotional, and social dimensions. Switching happens only when Push and Pull clearly outmuscle Habit and Anxiety.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-7-3-forces-progress',
          type: 'relationship-diagram',
          title: 'Forces of Progress in Customer Switching (JTBD)',
          caption: 'Switching occurs only when Push + Pull outweigh Habit + Anxiety.',
          textSummary:
            'Tension relationship diagram opposing Drive-to-Change forces (Push of Current Pain, Pull of New Outcome) against Resistance forces (Habit of Current Way, Anxiety of Switching) around the Switching Decision.',
          pattern: 'tension',
          entities: [
            { id: 'switch', label: 'Switching Decision', role: 'Customer Hires New Offer', isPrimary: true },
            { id: 'push', label: 'Push of Situation', role: 'Pain, bottleneck, trigger event (+)' },
            { id: 'pull', label: 'Pull of New Offer', role: 'Desired outcome & emotional relief (+)' },
            { id: 'habit', label: 'Habit & Workarounds', role: 'Comfort of spreadsheets / inertia (-)' },
            { id: 'anx', label: 'Anxiety of New Way', role: 'Fear of cost, setup, or failure (-)' },
          ],
          connections: [
            { from: 'push', to: 'switch', label: 'accelerates urgency to leave status quo', direction: 'one-way' },
            { from: 'pull', to: 'switch', label: 'attracts toward better future state', direction: 'one-way' },
            { from: 'habit', to: 'switch', label: 'pulls back toward familiar routine', direction: 'one-way' },
            { from: 'anx', to: 'switch', label: 'freezes action with doubt & risk', direction: 'one-way' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-7-3-1',
          question: 'Why must a complete JTBD analysis capture Functional, Emotional, AND Social jobs?',
          selfCheckHint: 'Consider why purely functional improvements still fail when buyers fear looking foolish or stressed.',
        },
        {
          id: 'kc-7-3-2',
          question: 'In the Forces of Progress model, why does increasing Pull promises often fail when Anxiety is high?',
          selfCheckHint: 'Think about adding hype vs lowering perceived risk and setup fear.',
        },
        {
          id: 'kc-7-3-3',
          question: 'What does a Value Proposition Canvas require for genuine "Fit"?',
          selfCheckHint: 'Match Pain Relievers and Gain Creators directly to verified customer Pains, Gains, and Jobs.',
        },
      ],
      assignment: {
        id: 'assign-7-3',
        title: 'JTBD Switch Analysis, Forces of Progress & Value Proposition Canvas',
        instructions:
          'Choose a specific product or service purchase (either interview someone who switched within 90 days or reconstruct a realistic documented B2B/B2C switch). Build the complete JTBD and Value Proposition map.',
        deliverables: [
          '1) Exact Switching Trigger and Current Workaround abandoned.',
          '2) Formal Job Statement plus distinct Functional, Emotional, and Social jobs.',
          '3) Four Forces of Progress inventory (Push, Pull, Anxiety, Habit).',
          '4) Mapped Value Proposition Canvas showing exact links between Customer Pains/Gains and Pain Relievers/Gain Creators.',
        ],
        minWords: 340,
        rubric: [
          {
            criterion: 'JTBD 3-Layer Depth',
            weight: 30,
            description: 'Separates functional, emotional, and social jobs sharply without circular product wording.',
          },
          {
            criterion: 'Forces of Progress Balance',
            weight: 30,
            description: 'Honestly surfaces real Habits and Anxieties rather than focusing only on Pull.',
          },
          {
            criterion: 'Value Proposition Canvas Fit',
            weight: 25,
            description: 'Draws direct, non-generic matches from Pains/Gains to Relievers/Creators.',
          },
          {
            criterion: 'Clarity & Insight',
            weight: 15,
            description: 'Clear, grounded reasoning.',
          },
        ],
      },
    },
  ],
};
