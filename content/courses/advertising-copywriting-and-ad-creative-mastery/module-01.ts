import type { Module } from '../../types';

export const module01: Module = {
  slug: 'advertising-fundamentals',
  moduleNumber: 1,
  title: 'Advertising Fundamentals',
  description:
    'Understand what paid advertising actually does, how brand awareness differs from direct-response performance, and how customer awareness stages, funnels, and ad anatomy work together.',
  simulation: {
    id: 'sim-ad-m01',
    title: 'Rebuilding a Brand-Style Ad into a Direct-Response Ad',
    personaRole: 'Performance Creative Strategist at a B2C Productivity App',
    scenarioBrief:
      'Your team has been running a generic awareness ad for FocusGrid, a paid focus-timer and distraction-blocking app ($9/month). The current copy reads: "FocusGrid: Productivity Reimagined. Designed for modern minds who value excellence. Download today." Clicks are low and trial sign-ups are almost nonexistent.',
    constraints: [
      'Write without AI generation; draft purely from customer insight and ad mechanics.',
      'Target a problem-aware remote worker who loses 2+ hours daily to tab-switching.',
      'Include a clear single objective, measurable next step, and complete 4-part ad anatomy.',
    ],
    stages: [
      {
        id: 'sim-ad-m01-s1',
        stageTitle: 'Diagnose the Failure Mode',
        situation:
          'Before rewriting, you need to identify why the existing copy fails as a performance ad.',
        prompt:
          'List 3 structural defects in "FocusGrid: Productivity Reimagined. Designed for modern minds who value excellence. Download today." and state what awareness stage this copy mistakenly assumes.',
        selfCheckPoints: [
          'Did you identify the lack of a specific pain point or concrete outcome?',
          'Did you note that "modern minds who value excellence" fails to define a real buyer?',
          'Did you spot that the copy assumes product-aware or most-aware intent on cold traffic?',
        ],
        debriefNote:
          'Generic brand slogans fail in cold direct-response feeds because strangers do not stop scrolling for abstract praise. Cold buyers need an immediate mirror of a familiar problem and a low-friction next step.',
      },
      {
        id: 'sim-ad-m01-s2',
        stageTitle: 'Draft the Direct-Response Replacement',
        situation:
          'Now rewrite the ad for cold traffic with a clear conversion objective (start a 7-day free trial).',
        prompt:
          'Write: (1) Hook/Opening line, (2) 2–3 sentences of Primary Text connecting tab-switching pain to FocusGrid’s mechanism, (3) Headline (max 40 chars), and (4) Specific CTA.',
        selfCheckPoints: [
          'Does the opening line interrupt a specific daily frustration?',
          'Does the body explain how FocusGrid solves the problem without vague hype?',
          'Is the headline under 40 characters and paired with a concrete trial CTA?',
        ],
        debriefNote:
          'Strong direct-response ads earn the click by naming the exact friction first, demonstrating a believable mechanism second, and making the next step specific and low-risk.',
      },
    ],
  },
  lessons: [
    {
      slug: 'what-advertising-does-brand-vs-direct-response',
      lessonNumber: '1.1',
      title: 'What Advertising Actually Does: Brand vs. Performance & Direct-Response',
      estimatedMinutes: 30,
      objectives: [
        'Explain the commercial job of paid advertising beyond "getting impressions".',
        'Contrast brand awareness advertising with performance and direct-response advertising.',
        'Select the right advertising mode based on budget, payback timeline, and campaign objective.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Advertising is paid persuasion placed in front of a defined audience to shift attention, perception, or buying behaviour at scale.',
            'Unlike organic content, where you earn reach slowly over time, paid advertising rents immediate distribution, which means every weak word costs real money.',
          ],
          bullets: [
            'Brand awareness advertising builds long-term mental availability so buyers recognise and trust you later.',
            'Performance advertising optimises toward measurable actions such as clicks, leads, trials, or purchases.',
            'Direct-response (DR) advertising is a disciplined form of performance copywriting engineered to trigger an immediate, trackable response from a specific offer.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most failing ad accounts suffer from a mismatch between goal and copy style. A small business with a strict acquisition budget often copies the vague, poetic slogans of global consumer giants, and burns cash waiting for "brand lift" it cannot afford.',
            'When you understand what each mode is built to achieve, you stop writing clever slogans where direct response is needed, and stop expecting instant sales from pure awareness creatives.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Paid advertising works as an economic exchange: you pay a platform for attention (impressions), earn engagement with your creative and hook, convert interest into a click or view, and capture value on the landing page.',
            'Direct-response ads compress the sales conversation into seconds by qualifying the right reader, surfacing a pressing problem or desire, offering proof, and directing them to one clear next action.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'People open social feeds, search engines, and video apps to solve an immediate question or escape boredom, not to read advertisements. Attention is scarce and guarded by habit.',
            'Brand ads lean on repeated exposure and emotional association (familiarity bias over time). Direct-response ads rely on immediate relevance, perceived utility, and reducing the friction of taking action right now.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the Objective-to-Copy Filter before writing a single word:',
          ],
          bullets: [
            'Awareness Objective: Prioritise memorability, category entry cues, and clear brand distinctiveness.',
            'Lead / Trial Objective: Prioritise a sharp problem hook, clear value exchange, and low-friction next step.',
            'Purchase Objective: Prioritise specific desire or pain, concrete proof, offer clarity, and objection removal.',
          ],
          callout: {
            label: 'Core Rule',
            body: 'Never judge a direct-response ad by how clever it sounds in a boardroom. Judge it by whether the right prospect stops, understands the offer, and takes the intended action.',
            tone: 'principle',
          },
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Compare two ads for a meal-prep delivery service targeting busy parents:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Misplaced Brand Slogan)',
              context: 'Paid social feed ad with a purchase objective',
              copy: 'NourishTable: Crafted for life’s best moments. Taste the difference today.',
              analysis:
                'Fails completely as a cold direct-response ad. It gives no reason to stop scrolling, names no specific buyer problem, explains no offer, and offers no urgency or proof.',
            },
            {
              tier: 'good',
              label: 'Good Example (Focused Direct-Response)',
              context: 'Paid social feed ad with a trial-box objective',
              copy: 'Tired of deciding what to cook at 6:30 PM after a full workday? Get 5 chef-prepped family dinners delivered chilled, ready in 8 minutes, zero chopping. Try your first week with 40% off and skip anytime.',
              analysis:
                'Immediately names a familiar 6:30 PM pain, quantifies the mechanism (8 minutes, zero chopping), and lowers risk with a concrete trial offer and flexible cancellation.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Think of how a large beverage brand vs. an independent ergonomic chair startup uses paid media:',
          ],
          scenarios: [
            {
              context: 'Global Beverage Brand (Awareness Mode)',
              situation:
                'Running 15-second video ads during live sports broadcasts with upbeat music, stadium imagery, and a short brand tagline.',
              application:
                'The goal is not an immediate online checkout; it is ensuring the brand comes to mind first at the supermarket shelf weeks later.',
            },
            {
              context: 'Independent Ergonomic Chair Brand (Direct-Response Mode)',
              situation:
                'Running Meta and Search ads aimed at remote engineers experiencing lower-back stiffness after 8-hour desk days.',
              application:
                'Every line targets an urgent physical pain, highlights lumbar adjustability, shows customer posture demos, and drives straight to a 30-day home trial.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these early traps when transitioning into performance copywriting:',
          ],
          bullets: [
            'Writing poetic brand manifestos when your client needs leads or sales this month.',
            'Trying to hit three different objectives (awareness, newsletter sign-up, and high-ticket purchase) inside one ad.',
            'Confusing high impressions or cheap clicks with profitable direct-response performance.',
            'Copying enterprise brand ads without having enterprise distribution budgets.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Apply the Objective-to-Copy Filter by transforming a vague brand-style ad into two distinct versions: one clear awareness concept and one sharp direct-response ad.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-1-1-compare',
          type: 'comparison-diagram',
          title: 'Brand Awareness vs. Direct-Response Advertising',
          caption: 'How purpose, copy mechanics, and measurement differ across advertising modes.',
          textSummary:
            'Brand awareness builds long-term memory and emotional recognition over repeated exposure, while direct-response advertising uses immediate relevance, specific offers, and clear CTAs to generate measurable short-term actions.',
          leftLabel: 'Brand Awareness',
          rightLabel: 'Direct-Response (DR)',
          rows: [
            {
              dimension: 'Primary Goal',
              left: 'Build mental availability and long-term preference',
              right: 'Trigger an immediate, trackable action now',
              takeaway: 'Never evaluate DR copy on brand-recall standards alone.',
            },
            {
              dimension: 'Copy Focus',
              left: 'Identity, emotional story, distinctive brand cues',
              right: 'Specific problem, promise, proof, and offer clarity',
            },
            {
              dimension: 'Time Horizon',
              left: 'Months to quarters of compounding reach',
              right: 'Days to weeks of measurable unit economics',
            },
            {
              dimension: 'CTA Style',
              left: 'Soft or implicit brand association',
              right: 'Explicit next step with friction reduction',
            },
          ],
        },
        {
          id: 'vb-ad-1-1-funnel',
          type: 'funnel',
          title: 'How Paid Advertising Converts Attention into Revenue',
          caption: 'Every stage of an ad funnel solves a distinct psychological hurdle.',
          textSummary:
            'Paid impressions enter at the top; hooks earn a scroll stop; body copy builds relevance and trust; the CTA moves prospects to a landing page where the offer converts.',
          stages: [
            {
              id: 'impression',
              label: '1. Paid Impression',
              audienceState: 'Distracted, scrolling fast, zero intent to buy right now',
              goal: 'Earn the first 1–3 seconds via visual + headline pattern interrupt',
              dropOffRisk: 'Generic visuals or vague openings get scrolled past in under a second',
            },
            {
              id: 'engagement',
              label: '2. Relevance & Interest',
              audienceState: 'Mildly curious ("Is this for someone like me?")',
              goal: 'Mirror exact pain or desire and introduce a believable mechanism',
              dropOffRisk: 'Self-centered company boasts lose attention immediately',
            },
            {
              id: 'click',
              label: '3. Qualified Click',
              audienceState: 'Interested enough to inspect the offer',
              goal: 'Set accurate expectations and invite one clear action',
              dropOffRisk: 'Clickbait hooks drive unqualified clicks that bounce on landing',
            },
            {
              id: 'conversion',
              label: '4. Landing Page Conversion',
              audienceState: 'Evaluating risk, price, and proof before committing',
              goal: 'Keep message match intact and close the conversion',
              dropOffRisk: 'Broken promise between ad copy and landing page headline kills CVR',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-1-1',
        title: 'Re-Engineer a Brand Ad into Direct-Response',
        instructions:
          'Pick one real product you use regularly (for example, a noise-cancelling headphone, project tracker, or coffee subscription). Write: (1) a 2-sentence Brand Awareness ad built around identity/mood, and (2) a complete Direct-Response ad (Hook, Body, CTA) designed to generate immediate trials or purchases from cold prospects. Add a short note explaining how your objective changed the word choices.',
        deliverables: [
          'Product name and target buyer definition',
          '1 Brand Awareness ad variation (2 sentences)',
          '1 Direct-Response ad variation (Hook + 3–4 sentence Body + explicit CTA)',
          'Brief rationale explaining 3 specific differences in word choice',
        ],
        minWords: 120,
        rubric: [
          {
            criterion: 'Mode Separation',
            weight: 30,
            description: 'Clear, intentional contrast between awareness framing and direct-response framing.',
          },
          {
            criterion: 'DR Specificity & Clarity',
            weight: 35,
            description: 'DR ad names a concrete problem/desire, clear mechanism, and low-friction action.',
          },
          {
            criterion: 'CTA & Offer Focus',
            weight: 20,
            description: 'Direct-response CTA matches a single measurable conversion objective.',
          },
          {
            criterion: 'Analytical Rationale',
            weight: 15,
            description: 'Accurately explains why specific copy choices shifted between modes.',
          },
        ],
      },
    },
    {
      slug: 'advertising-objectives-customer-awareness-and-ad-anatomy',
      lessonNumber: '1.2',
      title: 'Advertising Objectives, Customer Awareness Stages & Ad Anatomy',
      estimatedMinutes: 30,
      objectives: [
        'Match ad messaging to the 5 stages of customer awareness.',
        'Map the anatomy of a high-performing ad across visual, hook, primary text, headline, and CTA.',
        'Structure ads around what the buyer already knows and believes.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Ad anatomy is the structural breakdown of every component inside an advertisement, visual creative, opening hook, primary text, headline, description, and call to action, working as one coordinated unit.',
            'Customer awareness stages (popularised by Eugene Schwartz in Breakthrough Advertising) describe how much your prospect already knows about their problem, available solutions, and your specific product.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If you pitch a 20% discount to someone who does not yet realise they have a problem, the discount feels irrelevant. If you spend 150 words explaining a basic problem to someone already comparing brands, you bore them.',
            'Mapping ad anatomy to the prospect’s awareness stage keeps every element, from creative to headline, aligned with the exact mental conversation already happening in their head.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every ad works in reading order, not creation order. On social feeds, eyes usually hit the visual first, then the headline or opening hook line, then the primary text, and finally the CTA button.',
            'Before writing any piece of that anatomy, locate your audience on the 5-stage awareness spectrum: Unaware -> Problem-Aware -> Solution-Aware -> Product-Aware -> Most Aware.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Prospects filter information using relevance heuristics. When an opening line matches their current level of awareness, cognitive friction drops and they grant you the next five seconds.',
            'Jumping too far ahead, asking for a commitment before establishing problem relevance or solution credibility, triggers immediate skepticism and scroll-away behaviour.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Pair the 5 Awareness Stages directly with your opening strategy:',
          ],
          bullets: [
            'Unaware: Lead with a surprising story, observation, or hidden symptom, never the product.',
            'Problem-Aware: Name the exact pain or frustration clearly so they feel understood.',
            'Solution-Aware: Lead with the desired outcome and why your mechanism works better than old alternatives.',
            'Product-Aware: Address proof, differentiation, and lingering objections.',
            'Most Aware: Lead directly with the offer, price/terms, and urgent CTA.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Target audience: Problem-aware freelancers who forget to invoice on time and lose cash flow.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Wrong Awareness Stage)',
              copy: 'Get 25% off LedgerFlow Pro! Automated recurring billing, multi-currency sync, and tax-ready exports. Start today!',
              analysis:
                'Speaks as if the prospect is Most Aware and already shopping for LedgerFlow. Cold problem-aware freelancers ignore feature lists and discounts for tools they do not know they need.',
            },
            {
              tier: 'good',
              label: 'Good Example (Matched to Problem-Aware)',
              copy: 'Finished client work on Friday and still haven’t sent the invoice by Wednesday? LedgerFlow turns tracked project hours into ready-to-send invoices in one click, with polite automated reminders so you get paid without awkward follow-ups.',
              analysis:
                'Hooks the exact real-world procrastination habit, bridges smoothly into a simple mechanism, and ends with an emotionally resonant benefit.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Consider how one B2B cybersecurity tool adjusts ad anatomy by awareness stage:',
          ],
          scenarios: [
            {
              context: 'Cold Traffic (Problem-Aware IT Managers)',
              situation:
                'Visual shows a realistic alert overload inbox; primary text opens with "400 daily security alerts and a 3-person team?"',
              application:
                'Educates on alert fatigue before introducing automated triage as the solution.',
            },
            {
              context: 'Retargeting Traffic (Product-Aware Visitors)',
              situation:
                'Headline reads "Deploy in 15 minutes, no agents required" paired with a short customer quote.',
              application:
                'Skips problem explanation and attacks the #1 implementation objection directly.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these structural errors:',
          ],
          bullets: [
            'Treating the headline and visual as separate tasks that tell conflicting stories.',
            'Using Most-Aware discount copy ("Save 30% now!") on cold audiences who have never heard of you.',
            'Burying the actual offer or mechanism beneath four lines of throat-clearing.',
            'Repeating the exact same sentence in the image text, opening line, and headline.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Select one product and map out two complete ad anatomies, one built for Problem-Aware cold prospects and one built for Product-Aware prospects comparing options.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-1-2-hierarchy',
          type: 'hierarchy',
          title: 'The 5 Customer Awareness Stages (Schwartz)',
          caption: 'How close a prospect is to buying dictates how your ad must open.',
          textSummary:
            'Prospects move from Unaware (no felt problem) to Problem-Aware, Solution-Aware, Product-Aware, and Most Aware (ready for the offer).',
          levels: [
            {
              id: 'unaware',
              rank: 1,
              label: 'Unaware',
              description: 'Does not yet recognize the problem or opportunity.',
              items: ['Open with story, pattern interrupt, or hidden cost'],
            },
            {
              id: 'problem-aware',
              rank: 2,
              label: 'Problem-Aware',
              description: 'Feels the pain clearly, but does not know what solves it.',
              items: ['Open by naming the frustration accurately, then introduce solution category'],
            },
            {
              id: 'solution-aware',
              rank: 3,
              label: 'Solution-Aware',
              description: 'Knows solutions exist, but has not chosen your brand.',
              items: ['Lead with desired outcome + your unique mechanism'],
            },
            {
              id: 'product-aware',
              rank: 4,
              label: 'Product-Aware',
              description: 'Knows your product, still weighing trust, fit, and objections.',
              items: ['Lead with proof, comparison, demo, and risk reversal'],
            },
            {
              id: 'most-aware',
              rank: 5,
              label: 'Most Aware',
              description: 'Ready to buy; waiting for the right offer or nudge.',
              items: ['Lead with the specific deal, bonus, deadline, and direct CTA'],
            },
          ],
        },
        {
          id: 'vb-ad-1-2-anatomy',
          type: 'annotated-example',
          title: 'Anatomy of a Direct-Response Feed Ad',
          caption: 'Each slot plays a distinct role in moving the eye from scroll-stop to click.',
          textSummary:
            'An effective ad coordinates the visual cue, opening hook, body proof, concise headline, and CTA button without repeating itself.',
          formatLabel: 'Paid Social Feed Ad',
          subjectOrHeader: 'Visual: Split screen showing messy spreadsheets vs. 1-click cashflow forecast',
          segments: [
            {
              id: 'seg-hook',
              text: 'Still guessing next month’s runway in a fragile spreadsheet?',
              annotationLabel: 'Opening Hook (Visible Above Fold)',
              explanation: 'Calls out a concrete pain point in under 10 words to qualify the buyer.',
              highlight: true,
            },
            {
              id: 'seg-body',
              text: 'Sync your bank accounts in 90 seconds to see real-time cash runway, upcoming tax liabilities, and burn alerts, before surprises hit.',
              annotationLabel: 'Primary Body Copy',
              explanation: 'Pairs fast setup speed with 3 tangible outcomes.',
            },
            {
              id: 'seg-headline',
              text: 'Live Cash Runway in 90 Seconds',
              annotationLabel: 'Headline (Under 40 Chars)',
              explanation: 'Reinforces the core promise cleanly without truncating on mobile.',
              highlight: true,
            },
            {
              id: 'seg-cta',
              text: 'Start Free 14-Day Trial',
              annotationLabel: 'Action-Specific CTA',
              explanation: 'Low-friction next step aligned with the ad promise.',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-1-2',
        title: 'Map Two Awareness-Matched Ad Anatomies',
        instructions:
          'Choose a language-learning app or a local physiotherapy clinic. Write two full ad anatomies (Visual Concept, Opening Hook, Primary Text, Headline under 40 chars, and CTA): one targeting a Problem-Aware prospect and one targeting a Product-Aware prospect.',
        deliverables: [
          'Chosen product/service and target buyer profile',
          'Problem-Aware full ad anatomy (5 components)',
          'Product-Aware full ad anatomy (5 components)',
          'Short explanation of how the hook and proof shift between stages',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: 'Awareness Stage Accuracy',
            weight: 35,
            description: 'Each ad opens and argues at the exact right awareness level.',
          },
          {
            criterion: 'Coordinated Ad Anatomy',
            weight: 30,
            description: 'Visual, hook, body, headline, and CTA complement each other without redundancy.',
          },
          {
            criterion: 'Clarity & Conciseness',
            weight: 20,
            description: 'Headlines stay sharp and copy avoids fluff.',
          },
          {
            criterion: 'Stage Shift Explanation',
            weight: 15,
            description: 'Clearly articulates why proof and framing changed.',
          },
        ],
      },
    },
  ],
};
