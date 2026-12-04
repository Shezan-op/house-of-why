import type { Module } from '../../types.ts';

export const module06: Module = {
  slug: 'behavioural-economics-and-choice-architecture',
  moduleNumber: 6,
  title: 'Behavioural Economics & Choice Architecture',
  description:
    'Master all 30 core behavioural economics principles, from Prospect Theory, Loss Aversion, Anchoring, Framing, and Decoy Effects to Hyperbolic Discounting, Mental Accounting, Choice Overload, Zero Price, Peak-End Rule, and Nudge Theory, with clear distinctions between robust empirical evidence, boundary conditions, and pop-marketing myths.',
  simulation: {
    id: 'sim-m6-choice-architect',
    title: 'The Ethical Choice Architect',
    personaRole: 'Behavioural Product & Pricing Strategist',
    scenarioBrief:
      'You are auditing a mid-sized SaaS analytics platform ("MetricBeam") whose pricing and checkout page suffers 64% drop-off. Currently, the page displays 6 cluttered tiers, pre-checks a hidden $49/mo "Priority Add-on" dark pattern, uses a fake countdown timer that resets on refresh, and buries annual vs monthly savings inside dense footnotes.',
    constraints: [
      'Eliminate every deceptive dark pattern (pre-checked add-ons, fake timers) immediately.',
      'Use Choice Architecture, Default Ethics, Reference Framing, and Cognitive Fluency legitimately.',
      'Explicitly explain which behavioural principles are strong here and which pop simplifications you avoided.',
    ],
    stages: [
      {
        id: 'sim-m6-stage-1',
        stageTitle: 'Stage 1: Auditing Manipulation vs Choice Friction',
        situation:
          'MetricBeam’s Growth Lead argues: "The pre-checked $49 add-on and countdown timer boosted short-term ARPU, so keep them! Just maybe tweak the colours." Meanwhile, support refunds and angry tweets about surprise charges doubled.',
        prompt:
          'Diagnose the damage using Choice Overload, Ambiguity Aversion, Peak-End Rule, and Ethical Limits of Default/Scarcity nudges.',
        selfCheckPoints: [
          'Did you diagnose 6 tiers as triggering choice overload and comparison fatigue?',
          'Did you explain how deceptive defaults and fake scarcity create a terrible Peak-End memory and destroy long-term trust?',
        ],
        debriefNote:
          'Sneaky defaults and fake timers trade short-term checkout tricks for chargebacks, negative word of mouth, and broken Peak-End trust. Meanwhile, 6 near-identical tiers paralyse honest buyers.',
      },
      {
        id: 'sim-m6-stage-2',
        stageTitle: 'Stage 2: Redesigning the Tier & Framing Architecture',
        situation:
          'Analytics show 82% of retained customers actually need one of three clear setups: Starter ($39/mo), Growth ($99/mo), or Team ($249/mo).',
        prompt:
          'Rebuild the pricing page using clean Anchoring/Reference Framing, Mental Accounting (monthly vs annual clarity), and transparent Default selection, without creating manipulative Decoy tricks.',
        selfCheckPoints: [
          'Did you consolidate from 6 cluttered tiers down to 3 distinct, clearly labelled tiers?',
          'Did you frame the value against clear operational references rather than inflated fake "crossed-out $999" anchors?',
        ],
        debriefNote:
          'Three distinct tiers aligned to real customer sizes cure Choice Overload. Clean annual-save framing leverages Mental Accounting honestly while keeping billing switches explicit and reversible.',
      },
      {
        id: 'sim-m6-stage-3',
        stageTitle: 'Stage 3: Post-Purchase Peak-End & Ethical Nudge Verification',
        situation:
          'The Growth Lead asks how to lift upgrades from Starter ($39) to Growth ($99) ethically after signup.',
        prompt:
          'Design a behaviourally informed upgrade path using Endowment/Ownership psychology (earned value inside a trial), Present Bias relief (fast Day-1 win), and transparent Nudge design.',
        selfCheckPoints: [
          'Did you build genuine ownership through saved dashboards/wins rather than holding user data hostage?',
          'Did you distinguish empirical support from oversimplified pop rules?',
        ],
        debriefNote:
          'Ethical choice architecture helps buyers choose what genuinely fits them, earns ownership through real value delivered during trial, and treats reversibility and clarity as non-negotiable.',
      },
    ],
  },
  lessons: [
    {
      slug: 'prospect-theory-loss-aversion-and-ownership-biases',
      lessonNumber: '6.1',
      title: 'Prospect Theory, Loss Aversion, Reference Dependence & Ownership',
      estimatedMinutes: 45,
      objectives: [
        'Explain Prospect Theory, Loss Aversion, Endowment Effect (and ownership psychology), Default Effect, Status Quo Bias, Risk Aversion, and Ambiguity Aversion.',
        'For each concept, map definition, psychological mechanism, real-world & marketing/offer applications, ethical limits, misconceptions, and practical exercises.',
        'Separate robust empirical research (Kahneman & Tversky) from exaggerated "loss aversion is always 2x" pop-marketing myths.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Classical economics assumed people evaluate options purely by final wealth or objective utility. Behavioural economics, pioneered by Daniel Kahneman, Amos Tversky, and Richard Thaler, showed that humans actually judge outcomes relative to a reference point, feel potential losses sharply, cling to what they already own or know, and dislike vague uncertainty.',
            'This lesson covers 7 foundational behavioural concepts: Prospect Theory, Loss Aversion, Endowment Effect (and ownership psychology), Default Effect, Status Quo Bias, Risk Aversion, and Ambiguity Aversion.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you launch a brand-new offer, buyers are not comparing your price to zero, they are comparing switching to you against their comfortable status quo, fearing the risk of losing money or wasting effort, and hesitating whenever terms feel ambiguous. Understanding these forces lets you design safer offers without resorting to coercive fear tactics.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Each concept below includes Definition, Mechanism, Applications, Limits, and Misconceptions:'],
          bullets: [
            '1. Prospect Theory (Kahneman & Tversky, 1979): Definition: People evaluate gains and losses relative to a neutral reference point rather than total wealth, showing diminishing sensitivity and asymmetric pain for losses. Mechanism: Changes from a baseline register faster than absolute totals. Misconception: Assuming it guarantees irrational chaos everywhere; in well-understood routine trades people behave more consistently. Ethical limit: Never distort the reference point with fabricated baseline prices.',
            '2. Loss Aversion: Definition: Losses often weigh more heavily than equivalent gains relative to a reference point. Mechanism: Avoiding downside protects survival and status. Marketing/Offer use: Frame what buyers currently lose to inefficiency, or let users experience value via trials before paying. Misconception: Treating "losses hurt 2x as much as gains" as a rigid universal law; later empirical reviews show loss aversion varies strongly by stakes, framing, and emotional context, and disappears for routine small monetary exchanges.',
            '3. Endowment Effect & Ownership Psychology (Thaler): Definition: People often value items higher once they own or feel psychological ownership over them. Mechanism: Parting with an owned item registers as a loss, plus personal attachment builds. Offer use: Personalised onboarding, interactive trial workspaces, custom previews. Misconception: Thinking merely touching a website button creates permanent endowment. Ethical limit: Never trap users’ own exported data behind surprise paywalls.',
            '4. Default Effect: Definition: People disproportionately stick with pre-selected options. Mechanism: Lower cognitive effort + implied recommendation + status quo inertia. Offer use: Selecting the most common, genuinely helpful plan or billing default clearly, or setting smart safety defaults inside SaaS onboarding. Ethical limit: Pre-checking hidden paid add-ons or auto-renewals buried in fine print is an unethical dark pattern.',
            '5. Status Quo Bias (Samuelson & Zeckhauser): Definition: Preference for keeping current habits/vendors even when better alternatives exist. Mechanism: Transition costs + loss aversion + regret fear. Offer use: Zero-downtime migration and "keep your existing workflow while adding X" wedges. Misconception: Assuming buyers hate innovation; they hate painful transitions.',
            '6. Risk Aversion: Definition: Preferring a sure moderate outcome over a risky gamble with equal or slightly higher expected average value. Mechanism: Downside protection in uncertain stakes. Offer use: Milestone-based billing, clear deliverables, warranties. Misconception: Confusing risk aversion with stinginess; high-income buyers will still reject risky unverified offers.',
            '7. Ambiguity Aversion (Ellsberg Paradox): Definition: Disliking unknown odds even more than known unfavourable odds ("unknown unknowns feel scarier than clear risks"). Mechanism: Unclear terms signal hidden traps. Offer use: Radical scope, timeline, cancellation, and deliverable transparency. Misconception: Leaving pricing "custom/contact us" creates prestige; often it just triggers ambiguity aversion.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Across all seven principles, the common thread is Reference Dependence + Uncertainty Protection. When a prospect visits your page, their current habit is the Reference Point (Status Quo). Asking them to pay $1,000 upfront for an unfamiliar method triggers Risk Aversion and Ambiguity Aversion simultaneously. Removing ambiguity (exact deliverables, exact timeline) and letting them test-drive or own an early win (Endowment + safe Default) shifts the reference point naturally.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Be strictly honest about empirical boundaries: Kahneman & Tversky’s Prospect Theory is one of the best-replicated foundations in decision science, yet popular marketing blogs wildly overstate it, claiming any "Don’t lose X!" headline automatically doubles conversion. In practice, heavy loss-framing can backfire by triggering defensive skepticism or anxiety if the offer feels pushy or unverified.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Reference-Shift & Risk-Relief Matrix: Step 1: Identify Current Reference Point -> Step 2: Eliminate Ambiguity (crystal-clear terms) -> Step 3: Lower Transition Risk (safe pilot/guarantee) -> Step 4: Build Ethical Ownership (working asset during trial).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Applying all seven concepts across contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Keeping an old cluttered desk for 4 years instead of buying a cleaner $150 one (Status Quo + Endowment).',
              application:
                'Moving everything off the desk feels like guaranteed Saturday hassle (loss), while the nicer desk feels abstract until experienced.',
            },
            {
              context: 'Consumer Example',
              situation: 'Eyewear home try-on boxes (Endowment + Risk/Ambiguity Aversion).',
              application:
                'Shipping 5 frames home removes fit ambiguity; wearing the best pair in your own mirror builds genuine ownership psychology before charging.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B cybersecurity tool replaces vague "Enterprise Custom Pricing" with transparent tiered scope (Ambiguity Aversion).',
              application:
                'Publishing clear onboarding steps, exclusions, and SLA timelines removes unknown-unknown fear and speeds procurement.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A SaaS payroll platform removes Status Quo Bias for 40-person companies.',
              application:
                'Instead of asking HR to re-enter 40 tax profiles, the vendor defaults to a free parallel "shadow payroll run" for one cycle, letting teams see exact accuracy without risking live paydays.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare manipulative vs ethical use of defaults and loss framing:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Dark-Pattern Default + Scare Framing)',
              copy: '"Warning: Your business is bleeding $10,000 a month! Start your $1 trial (auto-bills $299/mo unless you call between 2–4 PM on Tuesdays)."',
              analysis:
                'Exploits fake loss claims and deceptive default cancellation friction; breeds chargebacks and brand destruction.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Gain Promise)',
              copy: '"Upgrade your team workflow today with our 14-day free trial."',
              analysis:
                'Honest, yet fails to lower status-quo setup hassle or clarify what happens at Day 14.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Ambiguity Elimination + Ethical Ownership)',
              copy: '"Import your last 30 invoices in 2 minutes, see unbilled hours automatically before you pay a cent. We email you 3 days before any trial ends, and you keep every exported report even if you cancel."',
              analysis:
                'Eliminates ambiguity, creates genuine ownership inside the trial, and removes fear of lock-in.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Practical Exercise across the 7 Concepts: Inspect your own offer page and mark every spot that leaves scope, timeline, or cancellation ambiguous. Replace vague claims with concrete deliverables, and design one zero-risk way for buyers to experience ownership before full commitment.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these misunderstandings:'],
          bullets: [
            'Assuming Loss Aversion means aggressive fear-mongering always beats hopeful framing.',
            'Using hidden pre-checked defaults and calling it "choice architecture."',
            'Ignoring Ambiguity Aversion by hiding prices, timelines, and exact exclusions.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The 7-Concept Friction-Removal Audit:'],
          checklist: [
            '1. Reference Point: What baseline is the buyer comparing us against?',
            '2. Loss Frame Check: Are real costs of inaction stated honestly without panic?',
            '3. Ownership Build: Can the buyer configure or test value before full payment?',
            '4. Default Ethics: Are all defaults helpful, visible, and one-click reversible?',
            '5. Status Quo Bridge: Did we shrink migration/learning effort?',
            '6. Risk & Ambiguity Strip: Are scope, price, and cancellation terms 100% explicit?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your grasp of Prospect Theory and ownership psychology:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Buyers protect their baseline, fear unknown traps, and cling to familiar habits. Clearing away ambiguity, easing status-quo transitions, and earning genuine ownership wins trust far more reliably than dark-pattern defaults.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-6-1-prospect-reference',
          type: 'comparison-diagram',
          title: 'Empirical Findings vs Pop-Marketing Myths (Reference & Loss Psychology)',
          caption: 'Distinguishing robust behavioural economics from oversimplified internet folklore.',
          textSummary:
            'Comparison rows contrasting Empirical Reality against Pop Oversimplification for Loss Aversion, Default Effects, Endowment Effect, and Ambiguity Aversion.',
          leftLabel: 'Empirical Reality (Boundary Conditions)',
          rightLabel: 'Pop-Marketing Oversimplification',
          rows: [
            {
              dimension: 'Loss Aversion',
              left: 'Context-dependent asymmetry relative to a reference point; disappears in routine low-stakes trades.',
              right: '"Losses ALWAYS hurt exactly 2x, use fear headlines on every product!"',
              takeaway: 'Use honest cost-of-inaction framing where stakes are real, not panic.',
            },
            {
              dimension: 'Default Effect',
              left: 'Strong when options are complex, effortful, or signal implied guidance; backfires if deceptive.',
              right: '"Pre-check paid add-ons and hide cancel links for free revenue."',
              takeaway: 'Defaults must serve the user’s likely interest transparently.',
            },
            {
              dimension: 'Endowment Effect',
              left: 'Driven by genuine psychological ownership and loss of a valued item, not mere clicks.',
              right: '"Put a generic preview box and buyers become obsessed."',
              takeaway: 'Create real personalised progress or test assets.',
            },
            {
              dimension: 'Ambiguity Aversion',
              left: 'Unclear odds/terms consistently trigger avoidance over clear moderate risks.',
              right: '"Hide prices until the sales call to look premium."',
              takeaway: 'Clear pricing ranges and exact scope reduce hesitation.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-1-1',
          question: 'How does Ambiguity Aversion differ from Risk Aversion?',
          selfCheckHint: 'Compare known odds/terms vs unknown, unclear outcomes.',
        },
        {
          id: 'kc-6-1-2',
          question: 'Why is treating "Loss Aversion = 2x gains universally" scientifically inaccurate?',
          selfCheckHint: 'Consider stakes, context, and routine transactions.',
        },
        {
          id: 'kc-6-1-3',
          question: 'What separates an ethical Default from a manipulative dark pattern?',
          selfCheckHint: 'Think visibility, user alignment, and ease of reversal.',
        },
      ],
      assignment: {
        id: 'assign-6-1',
        title: 'Reference-Point, Ownership & Ambiguity Audit',
        instructions:
          'Select a real subscription or service checkout flow you know. Audit it across Prospect Theory, Loss Aversion, Endowment/Ownership, Default Ethics, Status Quo Bias, Risk Aversion, and Ambiguity Aversion.',
        deliverables: [
          '1) Diagnosis of every hidden ambiguity, status-quo barrier, or ethically questionable default present.',
          '2) Redesign of the offer summary and trial/onboarding step to build ethical ownership and strip ambiguity.',
          '3) Explicit note explaining one pop-marketing oversimplification you intentionally rejected.',
        ],
        minWords: 310,
        rubric: [
          {
            criterion: 'Conceptual Precision',
            weight: 35,
            description: 'Accurately distinguishes all 7 concepts including Risk vs Ambiguity Aversion.',
          },
          {
            criterion: 'Ethical Default & Framing Design',
            weight: 30,
            description: 'Replaces pressure/obscurity with transparent ownership and safety.',
          },
          {
            criterion: 'Scientific Nuance',
            weight: 20,
            description: 'Honours boundary conditions rather than claiming universal bias laws.',
          },
          {
            criterion: 'Clarity of Execution',
            weight: 15,
            description: 'Concrete, usable rewrite.',
          },
        ],
      },
    },
    {
      slug: 'heuristics-framing-decoy-and-social-shortcuts',
      lessonNumber: '6.2',
      title: 'Heuristics, Framing & Context Effects in Evaluation',
      estimatedMinutes: 45,
      objectives: [
        'Master Anchoring, Framing Effect, Decoy Effect, Confirmation Bias, Availability Heuristic, Representativeness Heuristic, Halo Effect, Bandwagon Effect, and Scarcity Effect.',
        'Evaluate definition, psychological mechanism, real-world/marketing/offer uses, ethical limits, and common misconceptions for all 9 concepts.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Because human attention and time are scarce, buyers rely on mental shortcuts, heuristics, and context clues to judge whether an offer is fair, credible, or urgent. This lesson examines 9 heavily cited evaluation shortcuts: Anchoring, Framing Effect, Decoy Effect, Confirmation Bias, Availability Heuristic, Representativeness Heuristic, Halo Effect, Bandwagon Effect, and Scarcity Effect.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'These nine concepts are the most abused tools in internet marketing, often reduced to fake "$9,999 value for $27!" stacks and phony countdown timers. Understanding how they genuinely work, and where empirical evidence shows limits or backfire, lets you communicate true value clearly without eroding brand credibility.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Review all 9 concepts across mechanism, application, limits, and misconceptions:'],
          bullets: [
            '1. Anchoring: Definition: Initial numerical or qualitative references pull subsequent value judgments toward them. Mechanism: Insufficient adjustment from an initial reference. Offer use: Showing an enterprise tier or true cost of the unsolved problem before presenting your core price. Misconception/Limit: Absurdly inflated fake anchors ("$25,000 value for $19!") fail among informed buyers and destroy trust.',
            '2. Framing Effect: Definition: Equivalent facts produce different choices depending on how they are presented (e.g., "95% success rate" vs "5% failure rate"; "$1.50/day" vs "$548/year"). Mechanism: Salience of positive vs negative attributes. Ethical limit: Never conceal total financial obligations behind daily pennies.',
            '3. Decoy Effect (Asymmetric Dominance): Definition: Adding an obviously inferior third option (the decoy) makes one target option look comparatively superior. Mechanism: Relative comparison beats isolated evaluation. Misconception/Limit: Often fragile outside side-by-side menus, and if buyers notice a contrived useless tier, it feels manipulative. Better to build genuinely functional tiers.',
            '4. Confirmation Bias: Definition: Seeking, noticing, and interpreting evidence that supports existing beliefs while discounting contrary facts. Offer use: Align with true customer beliefs first, and use unbiased proof to help buyers test assumptions safely. Misconception: Assuming you can force-argue a buyer out of deeply held identity beliefs.',
            '5. Availability Heuristic: Definition: Judging likelihood or importance by how easily vivid examples come to mind. Offer use: Concrete, memorable real-world case stories beat dry abstract statistics. Misconception: Assuming rare dramatic horror stories persuade rational B2B buyers; vividness without relevance feels sensational.',
            '6. Representativeness Heuristic: Definition: Judging category fit by surface similarity to a mental prototype ("looks like a serious financial firm"). Mechanism: Pattern-matching over base-rate statistics. Offer use: Match professional polish, vocabulary, and proof format to buyer expectations, while avoiding stereotyping.',
            '7. Halo Effect: Definition: One strong positive impression (clarity, design craft, credible partner) colours perception of unrelated qualities (reliability, support). Offer use: Sweat onboarding and visual clarity; sloppy typos leak distrust onto product quality. Misconception: Pretty design cannot rescue a broken core offer after Day 1.',
            '8. Bandwagon Effect: Definition: Tendency to adopt behaviours or offers because many visible others are doing so. Offer use: Honest adoption benchmarks and active community momentum. Limit: Fails in exclusivity/luxury segments where crowds dilute status.',
            '9. Scarcity Effect: Definition: Genuine limits in quantity, capacity, or time raise perceived urgency and value. Mechanism: Reactance to losing freedom of choice + signal of demand. Ethical limit: Fake scarcity (resetting timers, imaginary "only 2 spots left" on automated courses) violates consumer protection norms and permanently ruins trust.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Context shapes every evaluation. Buyers rarely know in a vacuum whether "$2,400" is cheap or expensive; they anchor it against the cost of hiring a contractor, the lost monthly revenue from the problem, or your higher-scope tier. Similarly, Availability and Halo Effects operate immediately on first glance, clear typography and one vivid, relevant case story make your entire mechanism easier to believe.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Empirical research shows important boundary conditions: the Decoy Effect weakens when options have ambiguous attributes or strong prior brand preferences; implausible Anchors trigger skepticism rather than compliance; and artificial Scarcity increasingly backfires with modern, ad-literate audiences.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Ethical Context Architecture: (1) Honest Anchor (real operational alternative or higher-scope tier) -> (2) Clear Frame (total price + cost-per-outcome clarity) -> (3) Representativeness & Halo Polish -> (4) Vivid, Relevant Proof (Availability) -> (5) Genuine Capacity Limits only when real.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Seeing these 9 evaluation effects across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Checking apartment rent in a new city (Anchoring + Availability).',
              application:
                'Touring one overpriced $3,200 apartment makes a $2,400 unit look reasonable, and hearing one vivid story from a friend about bad landlords makes checking maintenance reviews top priority.',
            },
            {
              context: 'Consumer Example',
              situation: 'Choosing a neighborhood dentist whose website is broken vs one with crisp photos, transparent fees, and 180 local reviews (Halo + Representativeness + Bandwagon).',
              application:
                'Clean presentation creates a Halo of clinical care, while matching what "trustworthy clinic" looks like.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B cybersecurity consultancy presents Audit ($3,500) alongside Full Remediation Retainer ($18,000/yr).',
              application:
                'The $18,000 anchor is real and useful for larger teams, while framing the $3,500 diagnostic against an average breach cost makes the audit easy to approve.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A boutique cohort training provider caps intake at 16 teams per quarter (Genuine Scarcity).',
              application:
                'Because senior instructors review every team’s deliverables live, the 16-seat cap is operationally true, boosting urgency without a single fake timer.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare gimmicky vs credible framing and anchoring:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Inflated Anchor + Fake Scarcity)',
              copy: '"Total Value: $19,497!! Yours today for $47 ONLY if you buy before this 14-minute timer hits zero!"',
              analysis:
                'Absurd anchor destroys Halo trust immediately; fake countdown violates ethical standards and trains skepticism.',
            },
            {
              tier: 'average',
              label: 'Average Application (Unframed Price Dump)',
              copy: '"Our advisory package is $3,000."',
              analysis:
                'Honest, yet gives the buyer no helpful cost-of-alternative anchor or vivid outcome example.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (True Alternative Anchor + Honest Capacity Limit)',
              copy: '"Hiring a full-time ops analyst costs ~$75k+/yr plus 3 months of onboarding. Our 6-week Revenue Ops Sprint fixes your CRM reporting for a flat $3,800, and we take 4 sprint clients per month so every build gets senior review."',
              analysis:
                'Anchors against a real economic substitute, frames clearly, and states a genuine operational cap.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Practical Exercise: Take your core offer and write: (a) 1 honest cost-of-alternative anchor, (b) 2 ethical ways to frame the price (e.g., total fee + per-outcome/per-team breakdown), (c) 1 vivid Availability case story, and (d) audit your page for any Halo-breaking visual clutter or fake scarcity.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these errors:'],
          bullets: [
            'Inventing absurd "bonus values" to artificially inflate an anchor.',
            'Using contrived Decoy tiers that confuse honest buyers.',
            'Ignoring Halo damage from typos, broken mobile layouts, or evasive FAQ answers.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Evaluation-Shortcut Integrity Check:'],
          checklist: [
            '1. Anchor Reality: Is our reference anchor grounded in real market cost or real tier scope?',
            '2. Frame Transparency: Are total obligations clear alongside daily/unit framing?',
            '3. Halo & Representativeness: Does presentation match the quality our buyer expects?',
            '4. Availability Proof: Do we provide 1 vivid, concrete case story rather than dry generalities?',
            '5. Scarcity Honesty: Is every deadline or seat limit operationally real?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your command of these 9 evaluation concepts:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Anchoring, framing, vividness, and polish strongly influence how buyers judge value, but they amplify credibility only when backed by real benchmarks, real limits, and genuine substance.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-6-2-framing-before-after',
          type: 'before-after',
          title: 'Manipulative vs Credible Anchoring & Framing',
          caption: 'How replacing inflated internet-marketing tricks with real operational context builds durable conversion.',
          textSummary:
            'Before-and-after panel contrasting an inflated $14,000 fake value stack with fake timer against a grounded operational anchor, transparent total fee, and real capacity cap.',
          context: 'B2B Conversion & Retention Advisory Offer',
          before: {
            label: 'Manipulative Pop-Marketing Frame',
            content: 'Total Value $14,997 -> Today Only $97! Timer: 00:08:42 remaining ,  1 spot left!',
            notes: [
              'Fabricated bonus values ruin Halo credibility',
              'Resetting timer insults returning visitors',
              'Zero link to buyer’s real operational reference',
            ],
          },
          after: {
            label: 'Credible Value & Reference Frame',
            content: '$2,400 Fixed 3-Week Sprint (vs $8k+/mo agency retainer). Intake capped at 5 clients/month for direct partner audit.',
            notes: [
              'Anchors against a genuine market substitute',
              'States total price transparently without trickery',
              'Capacity limit reflects real senior-time constraint',
            ],
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-2-1',
          question: 'When does an Anchoring number lose effectiveness or backfire?',
          selfCheckHint: 'Consider plausibility among informed buyers and fake "value stack" inflation.',
        },
        {
          id: 'kc-6-2-2',
          question: 'What is the difference between the Availability Heuristic and Representativeness Heuristic?',
          selfCheckHint: 'Compare how easily examples come to mind vs matching a mental stereotype/prototype.',
        },
        {
          id: 'kc-6-2-3',
          question: 'Why does false scarcity damage long-term business economics even if it sparks a temporary click?',
          selfCheckHint: 'Think about repeat visitors, Halo Effect, and brand trust.',
        },
      ],
      assignment: {
        id: 'assign-6-2',
        title: 'Anchoring, Framing & Proof Architecture Redesign',
        instructions:
          'Choose an offer (yours or a public landing page) and redesign how its value, price, and proof are framed using at least 5 of the 9 concepts from this lesson.',
        deliverables: [
          '1) Diagnosis of current Anchoring, Framing, Halo, Availability, and Scarcity flaws.',
          '2) Credible Anchor + Honest Frame rewrite showing total cost and true substitute comparison.',
          '3) One vivid Availability case vignette plus Representativeness improvements.',
          '4) Ethical limit check confirming zero manipulative decoys or false urgency.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Concept Accuracy',
            weight: 30,
            description: 'Uses Anchoring, Framing, Availability, Halo, and Scarcity accurately.',
          },
          {
            criterion: 'Credibility of Anchor & Frame',
            weight: 30,
            description: 'Grounds references in realistic alternatives rather than invented numbers.',
          },
          {
            criterion: 'Proof & Presentation Craft',
            weight: 25,
            description: 'Produces vivid, relevant evidence and strong Halo clarity.',
          },
          {
            criterion: 'Ethical Integrity',
            weight: 15,
            description: 'Strictly excludes fake scarcity and deceptive pricing.',
          },
        ],
      },
    },
    {
      slug: 'time-money-and-effort-biases-in-purchasing',
      lessonNumber: '6.3',
      title: 'Time, Money & Effort Biases in Purchasing',
      estimatedMinutes: 40,
      objectives: [
        'Master Sunk Cost Fallacy, Present Bias, Hyperbolic Discounting, Temporal Discounting, Mental Accounting, Zero Price Effect, and Peak-End Rule.',
        'Explain definition, mechanism, real-world/marketing/offer uses, ethical limits, misconceptions, and practical exercises for all 7 concepts.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Humans do not treat every dollar, every hour, or every minute of an experience equally. $100 out of a "fun budget" feels different from $100 out of a "tax bill." Getting a reward today feels dramatically sweeter than getting a slightly larger reward in six months. And people judge an entire two-week experience largely by its sharpest moment and how it ended.',
            'This lesson covers 7 crucial time, money, and experience patterns: Sunk Cost Fallacy, Present Bias, Hyperbolic Discounting, Temporal Discounting, Mental Accounting, Zero Price Effect, and Peak-End Rule.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most offers fail not because buyers deny the long-term benefit, but because the pain of setup effort happens RIGHT NOW while the reward arrives months later. Simultaneously, understanding Mental Accounting and the Peak-End Rule transforms how you frame budgets, structure free bonuses, and design onboarding/offboarding.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Examine all 7 concepts carefully:'],
          bullets: [
            '1. Sunk Cost Fallacy: Definition: Continuing a failing course of action because of past time, money, or effort already spent, even though those past costs cannot be recovered. Mechanism: Loss aversion + desire not to admit past waste. Offer/Business use: Recognise when YOUR buyers are stuck in a bad rival vendor due to sunk costs (help them reframe future ROI), and never fall for sunk costs yourself when killing a weak offer. Ethical limit: Do not exploit sunk-cost traps to lock unhappy customers into predatory contracts.',
            '2. Present Bias: Definition: Overweighting immediate costs or immediate rewards relative to future ones. Offer use: Deliver an instant micro-win in Hour 1 and remove Day-1 friction so the future benefit doesn’t lose to today’s hassle.',
            '3. Hyperbolic Discounting & 4. Temporal Discounting: Definition: Temporal discounting means future rewards lose subjective value as delay grows; Hyperbolic Discounting describes steep, inconsistent drops right at the immediate vs delayed boundary (preferring $50 today over $70 next week, yet choosing $70 in 53 weeks over $50 in 52 weeks). Offer use: Shorten Time-to-First-Value; use phased onboarding instead of "wait 90 days to see anything." Ethical limit: High-interest "buy now, pay wildly later" traps exploit present bias.',
            '5. Mental Accounting (Richard Thaler): Definition: People mentally sort money into separate buckets ("groceries," "business growth," "education," "windfall") with different willingness to spend rather than treating all money identically. Offer use: Position a B2B offer inside an existing approved budget bucket (e.g., "compliance protection" vs "discretionary software") or break big projects into familiar operational buckets. Misconception: Assuming buyers have a fixed total ceiling regardless of which mental bucket you occupy.',
            '6. Zero Price Effect (documented by Shampanier, Mazar & Ariely): Definition: A price of $0 creates a disproportionate emotional pull compared to a tiny positive price (like $0.05 or $1) beyond the simple economic savings. Mechanism: Zero removes transaction friction and downside evaluation pain. Offer use: Free diagnostic tools, free shipping thresholds, or $0 risk audits. Misconception: Thinking "free" always converts to paid, free tiers often attract non-buyers with zero urgency unless bridged carefully to real outcomes.',
            '7. Peak-End Rule (Kahneman, Fredrickson & colleagues): Definition: People judge an overall past experience disproportionately by its most intense emotional peak (good or bad) and its ending, rather than averaging every minute equally. Offer use: Engineer a memorable Day-1 "Aha!" peak AND a gracious, clean ending (even when someone cancels or finishes a project). Misconception: Thinking a great ending excuses a broken core product.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Look at how Present Bias and Hyperbolic Discounting sabotage high-value offers: a fitness programme or SaaS platform promises huge benefits in 6 months, yet demands 2 hours of tedious setup tonight. Tonight’s effort sits at t = 0 (maximum present pain), while the reward sits far out on the discounted tail. Moving one small win to t = 0, and shifting the purchase into an eager Mental Account, flips conversion.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Notice the nuance on Zero Price and Peak-End: Zero Price lifts clicks and trial volume, yet often lowers perceived quality or attracts freebie-seekers in services (where a small qualifying fee or deposit filters commitment). Meanwhile, Peak-End Rule is well-documented for retrospective memory of episodes, so never end a client engagement or cancellation flow with bitter friction.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) The Present-Value Offer Shift: Front-load a tangible Day-1 Deliverable (countering Present Bias/Temporal Discounting) + Map to an Active Budget Bucket (Mental Accounting) + End Every Phase with a Clean Celebration/Summary (Peak-End Rule).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Applying these 7 principles across contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Refusing to leave a boring 2-hour movie because you already paid $18 for the ticket (Sunk Cost Fallacy).',
              application:
                'The $18 is gone either way; staying costs you an extra 90 minutes of boredom.',
            },
            {
              context: 'Consumer Example',
              situation: 'An e-commerce checkout charges $59 + $10 shipping vs $69 with Free Shipping (Zero Price Effect + Mental Accounting).',
              application:
                'Buyers disproportionately resent paid shipping buckets while feeling delighted by "$0 shipping" even at the same total spend.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B consulting offer reframed from "Strategy Consulting" to "Sales Enablement & Onboarding Kit."',
              application:
                'Moves the purchase out of a frozen "general consulting" mental account into an active revenue-enablement budget.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A 12-week enterprise analytics implementation designs Day-1 and Week-12 deliberately (Present Bias + Peak-End).',
              application:
                'Day 1 delivers one clean automated executive report in 30 minutes (immediate win), and Week 12 finishes with a polished Executive ROI Briefing + recorded team handoff.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare poor vs smart handling of time, money, and endings:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Delayed Reward + Hostile Ending)',
              copy: '"Complete our 18-module video setup before seeing results in Month 4. Cancel anytime by mailing a notarised letter."',
              analysis:
                'Triggers severe Present Bias abandonment on Day 1 and guarantees a venomous Peak-End memory.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Free Trial)',
              copy: '"Try it free for 14 days, all features unlocked."',
              analysis:
                'Uses Zero Price, yet leaves users facing an empty dashboard with immediate effort and zero early peak.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Fast Day-1 Peak + Clean Mental Account + Respectful Exit)',
              copy: '"Connect one data source in 3 minutes for an instant Margin Leak Snapshot (Day-1 win). Billed cleanly under Software/Ops, and one-click pause or export anytime."',
              analysis:
                'Neutralises present bias, uses Zero Price ethically for the diagnostic, and protects Peak-End goodwill.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Practical Exercise: Inspect your own business or a client’s offer for Sunk Costs ("What are we only keeping because we spent money building it?"), test which Mental Account your buyer allocates you to, and design one concrete 15-minute Quick Win to beat Temporal Discounting.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Watch out for these errors:'],
          bullets: [
            'Expecting customers to endure 4 weeks of tedious setup for a distant reward.',
            'Using "Free!" on core high-touch services and getting flooded with low-intent leads.',
            'Ignoring the ending of a customer journey, creating bitter cancellation memories that stop referrals.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Time-Money-Experience Calibration Method:'],
          checklist: [
            '1. Kill Sunk Costs: Evaluate every feature/offer on future return, not past effort.',
            '2. Shrink Delay: Engineer a real, felt win in the first 15 minutes to 48 hours.',
            '3. Align Mental Account: Frame price inside the buyer’s highest-priority budget bucket.',
            '4. Audit Free vs Paid: Use $0 only where lead-filtering and quality stay protected.',
            '5. Script Peak & End: Design the signature "Aha" moment and a dignified offboarding/completion.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your grasp of time, money, and experience biases:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Time shrinks the perceived value of distant rewards, mental buckets govern willingness to pay, and peaks plus endings write the memory buyers share with others. Engineer early wins, clear budget fit, and gracious endings.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-6-3-peak-end-timeline',
          type: 'timeline',
          title: 'Beating Temporal Discounting & Shaping the Peak-End Curve',
          caption: 'How structuring early wins, clear mental-account value, and clean endings transforms retention.',
          textSummary:
            'Four-milestone timeline from Hour 1 (Quick Win beating Present Bias), Week 2 (Peak Milestone), Month 3 (Value Reinforcement), to Renewal/Offboarding (Clean Peak-End Memory).',
          unitLabel: 'Customer Lifecycle',
          milestones: [
            {
              id: 'm1',
              marker: 'Hour 1',
              title: 'Immediate Micro-Win (Counter Present Bias)',
              description: 'Deliver one fast diagnostic or pre-loaded win before heavy setup.',
              actionNote: 'Cut Day-1 setup effort under 10 minutes.',
            },
            {
              id: 'm2',
              marker: 'Week 2',
              title: 'Signature Peak Moment',
              description: 'Highlight measurable progress clearly so competence feels unmistakable.',
              actionNote: 'Send automated or human "Before vs Now" milestone snapshot.',
            },
            {
              id: 'm3',
              marker: 'Renewal',
              title: 'Mental Account Reinforcement',
              description: 'Connect results directly to the buyer’s saved budget or revenue bucket.',
              actionNote: 'Show clear ROI summary ahead of renewal.',
            },
            {
              id: 'm4',
              marker: 'End / Exit',
              title: 'Dignified Peak-End Finish',
              description: 'Provide clean summary, data export, and zero hostility if a client wraps up.',
              actionNote: 'Gracious endings drive referrals and future boomerangs.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-3-1',
          question: 'How do Present Bias and Hyperbolic Discounting hurt offers whose main payoff arrives after 90 days?',
          selfCheckHint: 'Compare immediate setup pain against heavily discounted future benefits.',
        },
        {
          id: 'kc-6-3-2',
          question: 'Give an example of how Mental Accounting changes a buyer’s willingness to pay for the exact same dollar amount.',
          selfCheckHint: 'Consider separate shipping vs bundled price, or "entertainment" vs "safety/compliance" budgets.',
        },
        {
          id: 'kc-6-3-3',
          question: 'When can the Zero Price Effect hurt a service business?',
          selfCheckHint: 'Think about lead quality, perceived expertise, and commitment.',
        },
      ],
      assignment: {
        id: 'assign-6-3',
        title: 'Time-to-Value, Mental Accounting & Peak-End Redesign',
        instructions:
          'Take an offer where results take weeks or months to mature (e.g., SEO agency, coaching, SaaS onboarding, or fitness membership). Redesign its delivery and budget framing using this lesson’s 7 concepts.',
        deliverables: [
          '1) Identify where Present Bias and Temporal Discounting cause early drop-off today.',
          '2) Design a Day-1 Quick Win (under 30 minutes) that delivers real, honest progress.',
          '3) Propose a Mental Accounting reframe shifting the offer into a higher-priority budget bucket.',
          '4) Script the signature Peak moment and the End/Offboarding experience using the Peak-End Rule.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Present Bias & Delay Mitigation',
            weight: 30,
            description: 'Produces a genuinely valuable Day-1 win without fake hype.',
          },
          {
            criterion: 'Mental Accounting Insight',
            weight: 25,
            description: 'Repositions spend into a believable, higher-value mental bucket.',
          },
          {
            criterion: 'Peak-End Engineering',
            weight: 25,
            description: 'Designs concrete peak and exit moments that protect advocacy.',
          },
          {
            criterion: 'Practicality & Clarity',
            weight: 20,
            description: 'Operationally feasible and cleanly explained.',
          },
        ],
      },
    },
    {
      slug: 'choice-overload-social-principles-and-ethical-nudges',
      lessonNumber: '6.4',
      title: 'Choice Overload, Social Principles & Ethical Choice Architecture',
      estimatedMinutes: 45,
      objectives: [
        'Master Choice Overload, Paradox of Choice, Reciprocity, Commitment and Consistency, Choice Architecture, and Nudge Theory.',
        'Explain empirical nuances (including meta-analytic findings on when Choice Overload appears vs disappears).',
        'Design respectful choice environments that guide informed decisions without dark-pattern coercion.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'In our final lesson of Module 6, we bring behavioural economics into the environment where decisions happen: Choice Architecture. You will master Choice Overload, the Paradox of Choice, Reciprocity, Commitment and Consistency, Choice Architecture, and Nudge Theory, completing all 30 concepts from Module Category H.',
            'Crucially, you will learn where popular claims oversimplify the science and how to draw a sharp ethical line between helping buyers choose cleanly and manipulating them.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Offering 14 packages, 9 add-ons, and 30 payment variations feels generous to the business owner, yet often paralyses the customer. Meanwhile, manipulative "nudges" and forced micro-commitments have triggered widespread buyer backlash and stricter consumer regulations. Good choice architecture wins conversions by making the right fit effortless to spot.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Review the final 6 concepts with full depth and empirical caveats:'],
          bullets: [
            '1. Choice Overload & 2. Paradox of Choice (Iyengar & Lepper; Barry Schwartz): Definition: Too many unorganised options can raise decision effort, anxiety, deferral, and post-purchase regret. Empirical nuance & Misconception: Meta-analyses (such as Scheibehenne, Greifeneder & Todd, 2010; Chernev et al., 2015) show Choice Overload is NOT universal, it appears most strongly when options are complex/hard to compare, buyers lack clear prior preferences, or time/effort constraints are high. Experts who know what they want still like deep selection if well-categorised! Offer use: Group options into 3 clear "who this is for" paths rather than dumping 12 raw SKUs.',
            '3. Reciprocity: Definition: People often feel inclined to return goodwill or value when given something genuinely useful first without strings attached. Offer use: Free, truly helpful calculators, diagnostic audits, or practical guides that demonstrate skill. Misconception/Ethical limit: Cheap low-value PDFs labeled "$997 Free Gift!" or pushy guilt-tripping ("I gave you a free call, now you owe me a yes") backfire.',
            '4. Commitment & Consistency: Definition: Once people make a small voluntary, active stance or choice, they tend to align later behaviour with that identity/commitment. Offer use: Interactive self-assessments, goal-setting onboarding, or clear micro-agreements ("Which bottleneck do you want to fix first?"). Ethical limit: Foot-in-the-door tricks that lock people into unwanted billing violate autonomy.',
            '5. Choice Architecture (Thaler & Sunstein): Definition: Every way options are ordered, named, defaulted, and compared shapes decisions, there is no neutral layout. Offer use: Name tiers by buyer identity ("Solo," "Agency," "Enterprise"), highlight key differences, and place recommendations clearly.',
            '6. Nudge Theory (Thaler & Sunstein): Definition: Designing choice architecture to steer behaviour predictably WITHOUT forbidding any options or dramatically changing economic incentives (e.g., clear reminders, simple defaults, salient nutrition labels). Misconception & Limit: Nudges are not magic mind-control; effect sizes are often modest outside structural defaults, and "sludge" (making good choices/cancellations artificially hard) is unethical.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Good Choice Architecture follows four principles (often summarised in frameworks like EAST, Easy, Attractive, Social, Timely): (1) Make the best-fit path Easy to identify by limiting top-level tiers to 3–4; (2) Label options by Customer Situation rather than internal SKU codes; (3) Provide generous, genuine value upfront (Reciprocity) and let buyers articulate their own goal (Voluntary Commitment); (4) Keep alternatives and exits 100% accessible.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Notice how Choice Overload depends on Categorisation and Expertise: Amazon offers millions of products without freezing buyers because search filters, reviews, and categories reduce comparison load. Your job as an offer strategist is never to blindly delete choices, it is to organise choices around clear buyer goals so comparison takes seconds, not twenty minutes.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Ethical Nudge vs Dark-Pattern Litmus Test: Ask three questions, (1) Transparency: Would the customer still approve if I explained why this layout is designed this way? (2) Autonomy: Can they easily pick another option or say no? (3) Welfare: Does this choice genuinely help the buyer, not just our short-term margin?',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Choice architecture and social consistency across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Placing a bowl of washed fruit at eye level in the fridge while moving snacks to an opaque high shelf.',
              application:
                'Classic personal Nudge / Choice Architecture: snacks are still available (autonomy preserved), yet the healthier default wins effortlessly.',
            },
            {
              context: 'Consumer Example',
              situation: 'A specialty coffee roaster replacing 22 cryptic bean origins with a 3-choice taste finder ("Bright & Fruity," "Balanced Daily," "Rich Chocolatey").',
              application:
                'Solves Choice Overload for non-expert buyers while keeping full single-origin specs in a secondary filter for coffee nerds.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B legal-ops consultant starts sales calls with a free 10-minute Contract Bottleneck Scorecard (Reciprocity + Voluntary Commitment).',
              application:
                'Prospects self-diagnose their #1 gap in their own words, making the follow-up proposal feel tailored and earned, not pushed.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An HR benefits platform redesigns employee retirement enrollment.',
              application:
                'Clean Choice Architecture pairs transparent auto-enrollment (with one-click opt-out), 3 risk-labelled portfolio paths, and plain-English fee summaries, lifting participation without hiding costs.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare "sludge" vs ethical Choice Architecture:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Sludge & Guilt Reciprocity)',
              copy: '"I spent 40 minutes building this free audit so you really should sign up today. Opt out of our $99 VIP pass by clicking tiny grey text: No thanks, I hate growing my business."',
              analysis:
                'Combines confirm-shaming, guilt-tripping reciprocity, and deceptive opt-out friction, classic dark patterns.',
            },
            {
              tier: 'average',
              label: 'Average Application (Unstructured Options)',
              copy: '"Pick any of our 9 coaching modules individually or in 6 different custom bundles, email us to calculate."',
              analysis:
                'Overwhelms buyers without prior preferences and adds calculation friction.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Categorised Architecture + Honest Reciprocity)',
              copy: '"Not sure where to start? Take our 2-minute Offer Clarity Check, you’ll get a tailored 1-page action brief free with zero obligation. Ready to implement? Choose Starter (Self-Guided), Cohort (Feedback), or Advisory (Done-With-You)."',
              analysis:
                'Delivers real upfront value, organises tiers cleanly around buyer readiness, and respects full autonomy.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Practical Exercise: Audit a cluttered menu, SaaS pricing table, or service brochure with 6+ options. Re-architect it into 3 clear Situation-Based paths plus 1 interactive self-selection question, and run the 3-part Ethical Nudge Litmus Test on every default and prompt.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these traps:'],
          bullets: [
            'Claiming "3 options is a universal rule" even for expert buyers who want configurable specs, categorisation solves overload as well as fewer SKUs.',
            'Confusing "sludge" (friction blocking exits/refunds) with Nudge Theory.',
            'Giving away hollow clickbait and expecting Reciprocity to drive high-ticket sales.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Choice Architecture Design Protocol:'],
          checklist: [
            '1. Check Buyer Expertise: High uncertainty -> group into 3 clear goal-based paths.',
            '2. Name by Buyer Situation: Label tiers after who they fit, not vague adjectives ("Gold/Platinum").',
            '3. Lead with Genuine Reciprocity: Offer a standalone useful diagnostic or tool first.',
            '4. Invite Voluntary Commitment: Let buyers pick their own priority before proposing scope.',
            '5. Pass the Transparency & Exit Test: No confirm-shaming, no hidden defaults, no cancel traps.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify your mastery of Choice Overload, Social Principles, and Nudge Ethics:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Choice architecture is unavoidable: every menu, pricing page, and onboarding step steers attention. The strongest strategists replace confusing clutter and dark-pattern sludge with clear categorisation, genuine upfront help, and transparent autonomy.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-6-4-choice-arch-tree',
          type: 'decision-tree',
          title: 'Designing Ethical Choice Architecture (Nudge vs Sludge Check)',
          caption: 'A decision path for structuring options cleanly without crossing into manipulation.',
          textSummary:
            'Decision tree diagnosing buyer expertise and option count to choose Goal-Based Tiers vs Filterable Catalogs, followed by a mandatory Nudge vs Dark-Pattern Sludge ethical gate.',
          rootQuestion: 'How do buyers experience your current options, and is your layout ethical?',
          branches: [
            {
              id: 'ca1',
              condition: 'Novice/uncertain buyers facing 5+ complex options',
              recommendation: 'Group into 3 Goal-Based Paths ("Best for X") to prevent Choice Overload.',
              followUpQuestion: 'Does any default or framing hide cost or block easy reversal?',
              children: [
                {
                  id: 'ca1a',
                  condition: 'Yes ,  hidden fee, confirm-shaming, or hard cancel',
                  outcome: 'Unethical Sludge / Dark Pattern',
                  recommendation: 'Remove immediately; replace with transparent opt-in and clear terms.',
                },
                {
                  id: 'ca1b',
                  condition: 'No ,  fully transparent, helpful, and one-click reversible',
                  outcome: 'Ethical Choice Architecture',
                  recommendation: 'Test clarity with 5 unfamiliar buyers and measure completion.',
                },
              ],
            },
            {
              id: 'ca2',
              condition: 'Expert buyers with clear preferences seeking exact specs',
              recommendation: 'Keep full variety, but add smart filters, side-by-side comparison, and clear defaults.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-6-4-1',
          question: 'Under what conditions is Choice Overload most likely to occur, and when can deep choice actually help?',
          selfCheckHint: 'Consider buyer expertise, option comparability, and clear categorisation.',
        },
        {
          id: 'kc-6-4-2',
          question: 'How does ethical Choice Architecture differ from "sludge" or dark patterns?',
          selfCheckHint: 'Look at transparency, buyer welfare, and ease of opting out.',
        },
        {
          id: 'kc-6-4-3',
          question: 'Why does genuine Reciprocity require giving real standalone value without guilt strings attached?',
          selfCheckHint: 'Think about how buyers react to disguised sales bait vs sincere help.',
        },
      ],
      assignment: {
        id: 'assign-6-4',
        title: 'Ethical Choice Architecture & Overload Redesign',
        instructions:
          'Take a confusing multi-option pricing page, service menu, or subscription funnel (real or clearly described) and re-engineer its Choice Architecture from scratch.',
        deliverables: [
          '1) Diagnosis of Choice Overload conditions, missing categorisation, or potential "sludge"/dark patterns.',
          '2) Redesigned 3-tier or filterable structure named by buyer situation.',
          '3) Genuine Reciprocity + Voluntary Commitment mechanism placed ahead of the purchase decision.',
          '4) Explicit 3-part Ethical Litmus Test verifying transparency, autonomy, and buyer welfare.',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: 'Choice Overload & Nuance Accuracy',
            weight: 30,
            description: 'Demonstrates when simplifying vs categorising works based on buyer expertise.',
          },
          {
            criterion: 'Choice Architecture Clarity',
            weight: 30,
            description: 'Makes comparing and self-selecting effortless.',
          },
          {
            criterion: 'Reciprocity & Commitment Fit',
            weight: 20,
            description: 'Uses non-pushy upfront value and buyer-owned micro-steps.',
          },
          {
            criterion: 'Ethical Integrity',
            weight: 20,
            description: 'Zero confirm-shaming, hidden defaults, or manipulation.',
          },
        ],
      },
    },
  ],
};
