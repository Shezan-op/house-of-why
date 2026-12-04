import type { Module } from '../../types';

export const module11: Module = {
  slug: 'advanced-advertising-strategy',
  moduleNumber: 11,
  title: 'Advanced Advertising Strategy',
  description:
    'Connect copy to business strategy: lock in message-market fit, align offers with messaging, architect funnel-stage and retargeting campaigns, write objection-crushing ads, and build repeatable creative research systems.',
  simulation: {
    id: 'sim-ad-m11',
    title: 'Architecting a 3-Stage Full-Funnel Ad Campaign',
    personaRole: 'Senior Creative Strategist Designing Campaign Architecture',
    scenarioBrief:
      'You are launching a $450 live 6-week UI Typography & Systems Cohort for working product designers. Cold audiences do not know the instructor yet, warm visitors often hesitate on the 6-week time commitment and $450 price, and competitors push cheap $19 pre-recorded courses.',
    constraints: [
      'Architect three coordinated funnel layers: Top-of-Funnel (Cold Discovery), Middle-of-Funnel (Consideration/Differentiation), and Bottom-of-Funnel (Retargeting/Objection Handling).',
      'Differentiate cleanly against cheap $19 passive courses without bashing competitors.',
      'Ensure strict offer-message alignment across every stage.',
    ],
    stages: [
      {
        id: 'sim-ad-m11-s1',
        stageTitle: 'Map the 3-Stage Campaign Architecture',
        situation:
          'Showing the exact same cold ad to someone who already visited your syllabus page three times wastes retargeting budget.',
        prompt:
          'Define for Cold (TOF), Warm (MOF), and Hot Retargeting (BOF): (1) the exact audience state, (2) the strategic angle/differentiator, and (3) the objective + CTA.',
        selfCheckPoints: [
          'Does TOF earn cold attention via an educational or contrarian typography insight?',
          'Does MOF differentiate live critique/systems against $19 passive video libraries?',
          'Does BOF directly attack the $450 price and 6-week time objections?',
        ],
        debriefNote:
          'Campaign architecture treats advertising as a sequential conversation: earn curiosity first, prove differentiation second, and remove final objections third.',
      },
      {
        id: 'sim-ad-m11-s2',
        stageTitle: 'Write the Objection-Handling Retargeting Ad (BOF)',
        situation:
          'Designers visited the checkout/syllabus page and left without enrolling.',
        prompt:
          'Write one complete BOF Retargeting ad (Hook + 4–5 sentence Body + Headline <= 40 chars + Direct CTA) specifically dismantling the time-commitment and $450-vs-$19-course objections.',
        selfCheckPoints: [
          'Does it acknowledge why $19 courses stay unfinished on hard drives without sounding preachy?',
          'Does it quantify realistic weekly hours and offer clear risk reversal or peer feedback value?',
        ],
        debriefNote:
          'Great retargeting copy never screams "DID YOU FORGET TO BUY?!", it calmly answers the silent doubt that paused the checkout.',
      },
    ],
  },
  lessons: [
    {
      slug: 'message-market-fit-offer-alignment-and-creative-research-systems',
      lessonNumber: '11.1',
      title: 'Message-Market Fit, Offer-Message Alignment & Creative Research Systems',
      estimatedMinutes: 35,
      objectives: [
        'Diagnose when a failing campaign suffers from weak copy vs. broken message-market fit or weak offer design.',
        'Align ad promises directly with offer structure, pricing, and delivery reality.',
        'Build a repeatable weekly creative research system so ideas never run dry.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Message-market fit occurs when the problem, promise, and language in your ad resonate so accurately with a hungry segment of buyers that acquisition becomes repeatable rather than a constant uphill push.',
            'Offer-message alignment ensures the ad sells the *real* core value and constraints of the offer (price, format, timeline, guarantee) rather than overpromising. A creative research system is a weekly habit for capturing VoC, competitor shifts, and test learnings into a structured bank of angles.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Even elite copywriting cannot save an unattractive offer or a message aimed at a lukewarm market. Similarly, an ad that promises "effortless 1-click setup" for a tool that requires a 3-week onboarding call creates angry leads and refund spikes.',
            'Without a creative research system, teams burn out writing recycled hooks every Friday afternoon.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Check alignment across four links: **Audience Pain -> Ad Angle -> Offer Mechanism -> Delivery Reality**. If leads click excitedly yet refuse to buy on calls or pages, inspect whether the ad attracted bargain hunters while the offer is premium, or promised speed when the product requires depth.',
            'To keep creative strategy sharp, run a weekly 45-minute research loop: collect 5 fresh support/sales objections, 5 review quotes, and 3 competitor shifts, then log 2 new angle briefs into your swipe vault.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Buyers evaluate **expectation vs. perceived reality** continuously. When ad messaging and offer structure reinforce each other seamlessly, cognitive dissonance stays near zero, driving higher conversion and healthier retention.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Run the 4-Link Message-Offer Alignment Check + Weekly Creative System:',
          ],
          bullets: [
            'Link 1 (Market): Does this segment urgently pay to solve this problem today?',
            'Link 2 (Message): Does line 1 speak to their highest-priority trigger?',
            'Link 3 (Offer): Does the pricing, guarantee, and entry step match their risk tolerance?',
            'Link 4 (Research Loop): Weekly bank of VoC quotes + Ad Comments + Competitor Blind Spots -> 2 fresh briefs.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: High-touch $3,000 bespoke architecture/interior design consultation.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Broken Offer-Message Alignment)',
              copy: 'Transform your home fast with quick, budget-friendly room tips! Book your call today!',
              analysis:
                'Attracts DIY bargain-hunters expecting free/cheap tips, who immediately experience sticker shock when quoted $3,000.',
            },
            {
              tier: 'good',
              label: 'Good Example (Aligned Premium Message)',
              copy: 'Planning a full living-space renovation over $40k? Avoid costly layout mistakes before contractors start swinging hammers. Book a $3,000 Full-Space Blueprint & Material Plan, creditable toward full build management.',
              analysis:
                'Pre-qualifies renovation scale upfront, frames the consultation around protecting a $40k+ investment, and positions price honestly.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how a weekly creative research system uncovers a stronger message-market fit:',
          ],
          scenarios: [
            {
              context: 'Support-Ticket Discovery for a Pet Insurance Brand',
              situation:
                'Marketing initially pushed "Lowest Monthly Plans," pulling price-shoppers who churned fast. Reviewing sales & support transcripts revealed loyal customers bought because "emergency vet bills over $4,000 don’t wait for payday."',
              application:
                'Shifting creative strategy to unexpected emergency protection aligned the message with high-retention buyers.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these strategic disconnects:',
          ],
          bullets: [
            'Writing discount-heavy ads for a luxury or high-touch service, poisoning lead quality.',
            'Trying to fix a weak offer (high friction, vague deliverable, no risk reversal) purely by rewriting ad adjectives.',
            'Relying on ad-hoc "brainstorming Fridays" instead of a structured VoC & comment-mining system.',
            'Ignoring sales-team feedback on why ad leads fail to close.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Audit a misaligned ad/offer scenario, rebuild message-market fit and offer alignment, and outline a repeatable weekly creative research system.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-11-1-rel',
          type: 'relationship-diagram',
          title: 'The 4-Link Message-Offer-Market Loop',
          caption: 'How market truth, ad messaging, offer design, and research feed one another.',
          textSummary:
            'Market Truth informs Ad Messaging; Ad Messaging sets expectations for Offer Structure; Post-Click & Sales Feedback flows back into Creative Research.',
          pattern: 'loop',
          entities: [
            { id: 'e-mkt', label: 'Market & VoC Truth', role: 'Urgent pains & buyer language', isPrimary: true },
            { id: 'e-msg', label: 'Ad Messaging & Angle', role: 'Hooks, qualifies & frames value' },
            { id: 'e-off', label: 'Offer & Landing Experience', role: 'Price, scope & risk reversal' },
            { id: 'e-sys', label: 'Research & Feedback Loop', role: 'Sales calls, comments & CVR data' },
          ],
          connections: [
            { from: 'e-mkt', to: 'e-msg', label: 'Supplies authentic angles', direction: 'one-way' },
            { from: 'e-msg', to: 'e-off', label: 'Sets exact expectations', direction: 'one-way' },
            { from: 'e-off', to: 'e-sys', label: 'Reveals close & drop-off reasons', direction: 'one-way' },
            { from: 'e-sys', to: 'e-mkt', label: 'Refines targeting & positioning', direction: 'one-way' },
          ],
        },
        {
          id: 'vb-ad-11-1-concept',
          type: 'concept-map',
          title: 'Components of a Weekly Creative Research System',
          caption: 'Never start from a blank page again.',
          textSummary:
            'A creative research system pulls insights from VoC reviews, ad comment sections, sales objections, and competitor libraries into a tagged angle backlog.',
          concepts: [
            { id: 'r-voc', label: 'Reviews & Forums', category: 'Input', summary: '1–3 star pain & 5-star payoff quotes' },
            { id: 'r-com', label: 'Ad Comment Mining', category: 'Input', summary: 'Live skepticism on own & rival ads' },
            { id: 'r-sal', label: 'Sales / Support Logs', category: 'Input', summary: 'Real pre-buy & post-buy friction' },
            { id: 'r-bank', label: 'Tagged Angle Vault', category: 'Synthesis', summary: 'Organised by awareness & objection' },
            { id: 'r-brief', label: 'Weekly Test Briefs', category: 'Output', summary: '2–3 hypotheses ready for production' },
          ],
          links: [
            { from: 'r-voc', to: 'r-bank', relationship: 'feeds verbatim phrases' },
            { from: 'r-com', to: 'r-bank', relationship: 'feeds live objections' },
            { from: 'r-sal', to: 'r-bank', relationship: 'feeds close blockers' },
            { from: 'r-bank', to: 'r-brief', relationship: 'generates weekly tests' },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-11-1',
        title: 'Message-Offer Realignment & Creative Research System',
        instructions:
          'Imagine a $1,800/year cybersecurity compliance SaaS currently running ads saying "Cheap, Easy Security for Any Business, Click to Buy!" Sales calls complain leads expect a $20 antivirus tool. Write: (1) a 4-sentence diagnosis of the message-market and offer alignment failure, (2) a realigned ad (Hook + Body + Headline + CTA) tailored for operations/IT leads at 20–100 person firms, and (3) a 4-step weekly creative research workflow tailored to this SaaS.',
        deliverables: [
          'Alignment failure diagnosis (4 sentences)',
          'Realigned B2B ad copy (Hook, Body, Headline, CTA)',
          '4-step weekly creative research routine naming exact data sources',
        ],
        minWords: 170,
        rubric: [
          {
            criterion: 'Alignment Diagnosis',
            weight: 30,
            description: 'Clearly links cheap/vague ad framing to unqualified, sticker-shocked leads.',
          },
          {
            criterion: 'Realigned Ad Precision',
            weight: 35,
            description: 'Pre-qualifies the right firm size, frames $1,800 value logically, and uses an aligned CTA.',
          },
          {
            criterion: 'Practical Research System',
            weight: 20,
            description: 'Names concrete recurring inputs (sales calls, tickets, competitor ads) and outputs.',
          },
          {
            criterion: 'Clarity & Conciseness',
            weight: 15,
            description: 'Zero fluff; strategic and immediately usable.',
          },
        ],
      },
    },
    {
      slug: 'funnel-stage-retargeting-objection-ads-and-campaign-architecture',
      lessonNumber: '11.2',
      title: 'Funnel-Stage Messaging, Retargeting Copy, Objection Ads & Campaign Architecture',
      estimatedMinutes: 35,
      objectives: [
        'Build full-funnel campaign architecture separating Cold Discovery, Warm Consideration, and Hot Retargeting.',
        'Write retargeting ads that advance the conversation rather than nagging visitors.',
        'Turn top buyer objections into dedicated, high-converting objection-crushing ads.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Advertising campaign architecture organises ads intentionally by funnel stage so prospects hear the right argument at the right moment, instead of seeing random disconnected creatives.',
            'Retargeting copy addresses people who already clicked, watched a video, or visited a pricing/checkout page. Objection-based ads isolate one specific barrier (price, switching hassle, time, trust) and dismantle it head-on.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most advertisers waste retargeting budgets running either (a) the exact same cold ad they already showed the prospect, or (b) lazy "Still thinking about it? Come back!" copy that adds zero new information.',
            'Warm visitors did not fail to buy because they forgot your logo, they paused because a specific question went unanswered.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Structure a 3-layer campaign conversation:',
          ],
          bullets: [
            'Layer 1 ,  Top of Funnel (Cold / Discovery): Earn attention through Pain, Educational, Contrarian, or Demo angles.',
            'Layer 2 ,  Middle of Funnel (Warm / Consideration): Differentiate against competitors, deepen mechanism trust, and show detailed peer testimonials.',
            'Layer 3 ,  Bottom of Funnel (Hot Retargeting / Cart & Pricing Visitors): Run dedicated Objection Ads ("What if it doesn’t fit?"), Risk Reversal ("Try 45 days"), and Offer Reminders.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'As prospects move down-funnel, **uncertainty shifts from "Do I need this?" to "Is this safe and worth it for me?"**',
            'Repeating top-of-funnel hype to a warm prospect creates annoyance, whereas directly validating and resolving their remaining objection builds immediate relief and reciprocity.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 3-Objection Retargeting Stack:',
          ],
          bullets: [
            'Ad R1 (Time / Effort Objection): Show exact setup minutes or beginner walkthrough.',
            'Ad R2 (Trust / Fit Objection): Share a candid peer testimonial addressing initial doubt.',
            'Ad R3 (Price / Risk Objection): Anchor value clearly + highlight guarantee or trial policy.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Retargeting ad for visitors who viewed a $220 standing-desk converter pricing page and left:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Lazy Nagging Retargeting)',
              copy: 'Hey! You left something behind! Don’t miss out, come finish your order today!',
              analysis:
                'Zero new value, zero objection resolution, sounds needy and automated.',
            },
            {
              tier: 'good',
              label: 'Good Example (Dedicated Objection-Crushing Retargeting)',
              copy: 'Wondering if our desk riser wobbles when you type fast, or takes an hour to assemble? It arrives pre-built out of the box (30-second setup) with a dual steel scissor frame tested to stay rock-steady under two 27-inch monitors. Test it at your desk for 45 days, free return pickup if it moves a millimetre.',
              analysis:
                'Attacks the two exact physical objections keeping visitors from buying a desk riser online, and pairs them with zero-risk return pickup.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Notice how a B2B accounting SaaS sequences its 3-stage campaign architecture cleanly:',
          ],
          scenarios: [
            {
              context: 'TOF -> MOF -> BOF Sequence',
              situation:
                'TOF runs an educational video on why spreadsheet reconciliation breaks at 20+ monthly invoices. MOF serves video-viewers a side-by-side comparison carousel ("Manual CSVs vs. Auto-Sync"). BOF serves pricing-page visitors an objection ad focused on "15-minute migration from spreadsheets with zero historical data loss."',
              application:
                'Each stage moves the buyer one honest psychological step forward without repeating itself.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these architectural errors:',
          ],
          bullets: [
            'Running "Come back!" retargeting copy with zero proof or objection handling.',
            'Bombarding small retargeting pools with 15 impressions a day until prospects hate your brand.',
            'Using heavy discounts as the *only* retargeting strategy (training smart shoppers to abandon carts on purpose).',
            'Letting cold traffic and warm retargeting ads compete with identical messaging.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Architect a complete 3-layer campaign plan (Cold TOF, Warm MOF, Hot BOF) and write two dedicated objection-crushing retargeting ads.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-11-2-funnel',
          type: 'funnel',
          title: '3-Layer Advertising Campaign Architecture',
          caption: 'Align angle, proof, and objection handling to each stage of buyer familiarity.',
          textSummary:
            'Cold TOF earns attention via pain or education; Warm MOF builds differentiation via comparison and testimonials; Hot BOF closes sales with objection ads and risk reversal.',
          stages: [
            {
              id: 'ca-tof',
              label: '1. Cold Discovery (TOF)',
              audienceState: 'Unaware or Problem-Aware strangers',
              goal: 'Stop scroll with Pain, Demo, Educational, or Contrarian angle',
              dropOffRisk: 'Pitching discounts or jargon too early',
            },
            {
              id: 'ca-mof',
              label: '2. Warm Consideration (MOF)',
              audienceState: 'Engaged viewers & site visitors comparing options',
              goal: 'Prove differentiation with Comparison, Testimonial & Mechanism depth',
              dropOffRisk: 'Repeating identical cold hook again',
            },
            {
              id: 'ca-bof',
              label: '3. Hot Retargeting (BOF)',
              audienceState: 'Pricing/cart/demo visitors held back by 1–2 doubts',
              goal: 'Crush specific objections (time, fit, price) + clear risk reversal',
              dropOffRisk: 'Lazy "Come back!" copy or premature margin-killing discounts',
            },
          ],
        },
        {
          id: 'vb-ad-11-2-journey',
          type: 'customer-journey-map',
          title: 'Retargeting Without Annoying Your Buyer',
          caption: 'Map silent post-click doubts directly to BOF objection-crushing ads.',
          textSummary:
            'Identifying the exact friction behind pricing-page exits lets retargeting copy answer setup time, reliability, and refund questions calmly.',
          personaLabel: 'Pricing-Page Abandoner',
          stages: [
            {
              id: 'rj1',
              stageName: 'Clicks Cold Ad',
              customerThought: 'This looks useful, let me check pricing and specs.',
              emotion: 'Curious',
              frictionPoint: 'Skims page quickly between meetings',
              opportunity: 'MOF ad reinforces core differentiation',
            },
            {
              id: 'rj2',
              stageName: 'Hesitates at Checkout / Form',
              customerThought: 'What if migrating our old files breaks everything?',
              emotion: 'Risk-averse',
              frictionPoint: 'Unanswered switching fear stalls action',
              opportunity: 'BOF Objection Ad 1: 15-min guided migration guarantee',
            },
            {
              id: 'rj3',
              stageName: 'Final Decision Nudge',
              customerThought: 'Can we exit cleanly if my team hates it?',
              emotion: 'Cautious',
              frictionPoint: 'Fear of getting locked in',
              opportunity: 'BOF Objection Ad 2: 30-day unconditional exit + peer review',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-11-2',
        title: 'Full-Funnel Campaign Architecture & Objection Retargeting Pack',
        instructions:
          'Pick a $180 ergonomic travel backpack OR a $79/month team knowledge-base SaaS. Build: (1) a 3-stage campaign architecture outline (TOF Cold, MOF Warm, BOF Hot ,  specifying angle, creative format, and objective for each), and (2) write TWO complete BOF Objection-Based Retargeting Ads targeting two distinct hesitations (e.g., durability/fit or migration effort/price), each with Hook, Body, Headline <= 40 chars, and CTA.',
        deliverables: [
          '3-stage Campaign Architecture outline (TOF, MOF, BOF)',
          'BOF Objection Retargeting Ad 1 (complete anatomy)',
          'BOF Objection Retargeting Ad 2 (complete anatomy)',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Funnel Progression Logic',
            weight: 30,
            description: 'TOF, MOF, and BOF clearly advance the conversation instead of repeating one ad.',
          },
          {
            criterion: 'Objection Precision',
            weight: 35,
            description: 'BOF ads pinpoint realistic post-click doubts and resolve them credibly.',
          },
          {
            criterion: 'Differentiation & Risk Reversal',
            weight: 20,
            description: 'Avoids lazy nagging or pure discounting; builds confident safety.',
          },
          {
            criterion: 'Copy Craft & Brevity',
            weight: 15,
            description: 'Clean headlines, sharp opening lines, and strong CTAs.',
          },
        ],
      },
    },
  ],
};
