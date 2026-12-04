import type { Module } from '../../types.ts';

export const module03: Module = {
  slug: 'consumer-behaviour-research-and-audience-language',
  moduleNumber: 3,
  title: 'Consumer Behaviour, Research & Audience Language',
  description:
    'Learn how buyers actually think and decide: customer awareness stages, ICPs and personas, B2B vs B2C dynamics, prospect research, and Voice-of-Customer (VoC) language extraction.',
  simulation: {
    id: 'sim-c1-m3',
    title: 'Turning Raw Research into Audience-Matched Outreach',
    personaRole: 'Hannah, Head of People at a 90-person remote healthcare tech company',
    scenarioBrief:
      'You want to pitch an employee onboarding newsletter/playbook service. Before messaging Hannah, you read her recent LinkedIn post ("Our new hires are drowning in Slack channels during week one") and noticed 40 open roles on her careers page, plus Glassdoor reviews mentioning "great culture, chaotic first 14 days".',
    constraints: [
      'Mirror Hannah’s own phrasing rather than stiff HR buzzwords.',
      'Match her awareness stage, she knows the symptom ("drowning in Slack"), not your service yet.',
      'Do not mention creeping on Glassdoor awkwardly; use insights tactfully.',
    ],
    stages: [
      {
        id: 'sim-c1-m3-s1',
        stageTitle: 'Stage 1: Diagnose Awareness Stage & Real Motivation',
        situation:
          'Before writing a single word of copy, you need to identify Hannah’s awareness level, primary pain point, and hidden professional aspiration.',
        prompt:
          'Write a 4-bullet research brief diagnosing: (1) her awareness stage, (2) the surface symptom vs deeper pain, (3) her internal aspiration, and (4) 3 exact Voice-of-Customer phrases to use.',
        selfCheckPoints: [
          'Did you distinguish Problem-Aware from Solution-Aware correctly?',
          'Did you separate the visible symptom ("drowning in Slack") from the operational cost (managers wasting hours repeating basics, slow ramp time)?',
          'Are your chosen VoC phrases plain spoken words rather than vendor jargon?',
        ],
        debriefNote:
          'Hannah is Problem-Aware: she openly named the week-one Slack overwhelm, which means pitching a "structured asynchronous onboarding curriculum" too early sounds abstract. Mirroring "drowning in Slack channels during week one" earns instant recognition.',
      },
      {
        id: 'sim-c1-m3-s2',
        stageTitle: 'Stage 2: Draft the Research-Anchored DM',
        situation:
          'You decide to message Hannah on LinkedIn while hiring is active across 40 roles.',
        prompt:
          'Write a 45–65 word LinkedIn DM connecting her public post and hiring surge to one specific onboarding insight, using her vocabulary, not yours.',
        selfCheckPoints: [
          'Did you reference her actual post naturally without sycophantic flattery?',
          'Did you avoid creepy phrasing ("I read your Glassdoor reviews") while still addressing the chaotic first 14 days?',
          'Did you stay focused on her problem rather than launching into your resume?',
        ],
        debriefNote:
          'Great prospect research stays mostly invisible like an iceberg, it shapes *what* problem you highlight ("helping new hires navigate week one without pinging ten Slack channels") without reciting a dossier of everything you stalked.',
      },
      {
        id: 'sim-c1-m3-s3',
        stageTitle: 'Stage 3: Adapt the Message for a Different Stakeholder',
        situation:
          'Hannah replies: "Interesting timing, our COO actually asked me to fix week-one ramp time before next month’s cohort. Can you send something I can forward to him?"',
        prompt:
          'Write a short forwardable email blurb (under 85 words) tailored for a B2B COO, shifting from people-experience empathy to operational ramp speed and manager time.',
        selfCheckPoints: [
          'Did you shift motivation from HR day-one comfort to COO priorities (faster productivity, fewer manager interruptions across 40 hires)?',
          'Is it written in third-person friendly or easily forwardable format?',
          'Did you keep one low-friction next step?',
        ],
        debriefNote:
          'B2B decisions involve buying committees where each role cares about a different side of the same problem. Hannah feels the day-one overwhelm; the COO cares about ramp speed and engineering/ops hours lost answering repeated questions.',
      },
    ],
  },
  lessons: [
    {
      slug: 'needs-pain-points-aspirations-and-awareness-stages',
      lessonNumber: '3.1',
      title: 'Needs, Pain Points, Aspirations & Customer Awareness Stages',
      estimatedMinutes: 25,
      objectives: [
        'Separate surface complaints from underlying functional, emotional, and status pain points.',
        'Map the five customer awareness stages (from Unaware to Most Aware) and choose the right opening for each.',
        'Avoid pitching a product before the recipient even agrees the problem exists.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most bad outreach makes the same mistake: it treats every reader as if they are already shopping for what you sell. In reality, people sit at very different mental starting points, and they experience problems at different depths.',
            'Today we learn how to uncover what buyers actually care about (pain points and aspirations) and how to match your message to their exact **awareness stage** so you meet them where their mind already is.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If someone does not yet realise they have a leaky signup flow, emailing them "Get 20% off our CRO audit!" feels irrelevant and pushy. Conversely, if someone is actively comparing three vendors today, sending them a basic 101 essay about why conversion matters wastes their time.',
            'Matching your message to the recipient’s awareness stage is one of the fastest ways to make strangers feel understood instead of sold to.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Human motivation moves along two tracks: **moving away from pain** (friction, embarrassment, wasted hours, risk) and **moving toward aspiration** (calm control, growth, recognition, speed).',
            'In classic direct-response copywriting practice (popularised by Eugene Schwartz’s five stages of market awareness), a prospect’s mental readiness moves through five clear stages: **Unaware**, **Problem-Aware**, **Solution-Aware**, **Product-Aware**, and **Most Aware**. The further a reader is from Most Aware, the more context and problem-clarity they need before any offer makes sense.',
          ],
          callout: {
            label: 'Origin Note',
            body: 'The five customer awareness stages are a foundational commercial copywriting framework rather than a laboratory psychological law, yet they align cleanly with how people allocate attention based on perceived problem relevance.',
            tone: 'insight',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Match your opening message to the recipient’s stage:',
          ],
          bullets: [
            '1. Unaware (does not know a problem exists): Lead with a concrete observation or surprising pattern from their own world, never your product.',
            '2. Problem-Aware (feels the frustration, does not know the fix): Name the exact pain clearly and show why it happens before introducing a path forward.',
            '3. Solution-Aware (knows fixes exist, exploring types): Show why your specific approach solves the flaw in common alternatives.',
            '4. Product-Aware (knows you, unsure if right for them): Focus on specific proof, risk reduction, and fit for their exact case.',
            '5. Most Aware (ready to buy/book): Make the offer, timing, and next step crystal clear and friction-free.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four emails sent to a **Problem-Aware** SaaS founder (who posted about churn but has never heard of you):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Wrong Stage: Treating Cold Prospect as Most Aware',
              context: 'Cold email to a Problem-Aware founder',
              copy: 'Hi Devon, book a 30-minute demo of RetainBot today! We’re offering 15% off our annual Growth Plan if you sign up before Friday. Click here to pick a slot!',
              analysis:
                'Total mismatch. Devon knows churn hurts, but he has zero clue what RetainBot does or why it fits his product. Jumping straight to a 15% discount triggers instant spam delete.',
            },
            {
              tier: 'average',
              label: 'Solution-Aware Pitch Too Early',
              context: 'Cold email to a Problem-Aware founder',
              copy: 'Hi Devon, automated cancellation flows and dunning emails are the best way to reduce SaaS churn. RetainBot automates both in one dashboard. Want to take a look?',
              analysis:
                'Closer, because it relates to churn, yet still assumes Devon already believes automated cancellation flows are the root fix for *his* churn.',
            },
            {
              tier: 'good',
              label: 'Matched to Problem-Aware',
              context: 'Cold email to a Problem-Aware founder',
              copy: 'Hi Devon ,  saw your note about month-two churn creeping up.\n\nA lot of B2B tools lose silent customers simply because failed card retries stop after day three without telling the account owner. Have you checked how much of last month’s churn was passive payment failure vs actual cancellations?',
              analysis:
                'Hits the bullseye for Problem-Aware. Starts right inside the problem Devon already feels, reframes a hidden cause, and asks a smart diagnostic question before pitching any software.',
            },
            {
              tier: 'excellent',
              label: 'Problem-Aware + Deep Empathy & Aspiration Bridge',
              context: 'Cold email to a Problem-Aware founder',
              copy: 'Hi Devon ,  your post about watching month-two churn eat into new signups resonated.\n\nBefore touching onboarding or pricing, one quiet leak we keep seeing in self-serve SaaS is involuntary churn: expired cards silently cancelling active teams who never meant to leave.\n\nIf you haven’t split involuntary vs voluntary churn yet, I wrote a 4-line SQL/Stripe check you can run in two minutes, want me to send it over?',
              analysis:
                'Exceptional stage alignment. Validates the founder’s real pain ("eating into new signups"), isolates a concrete mechanism, and gives a zero-pitch diagnostic tool that moves him smoothly toward Solution-Aware.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'See how awareness stages guide different message formats:',
          ],
          scenarios: [
            {
              context: 'Marketing emails',
              situation: 'Sending a welcome email to someone who downloaded a free template (Solution-Aware).',
              application:
                'Do not hard-pitch a $2,000 service in email #1. Help them succeed with the template first, point out the next bottleneck they will hit, and introduce your offer as the natural next step.',
            },
            {
              context: 'Sales situations',
              situation: 'Following up with a warm prospect who attended your webinar and visited your pricing page twice (Product-Aware).',
              application:
                'Skip basic problem education, they already care. Address specific fit questions, implementation timeline, and relevant case proof.',
            },
            {
              context: 'Cold outreach',
              situation: 'Messaging a local clinic whose website has no mobile click-to-call button (Unaware).',
              application:
                'Open with a factual observation ("When I tapped your phone number on iPhone Safari, it didn’t dial, patients have to copy-paste it") so they see the problem first.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these frequent awareness mismatches:',
          ],
          bullets: [
            'Sending "Most Aware" discount pitches to cold prospects who do not know your brand exists.',
            'Explaining basic industry definitions ("Email marketing has high ROI!") to experienced buyers who are already Solution- or Product-Aware.',
            'Stopping at surface pain ("needs more leads") instead of uncovering the concrete operational headache ("spending weekends writing proposals for unqualified tyre-kickers").',
            'Ignoring aspiration, people buy relief from pain AND progress toward a calmer, stronger state.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Before drafting any campaign or DM, complete the **Stage-Match Check**:',
          ],
          checklist: [
            'Identify the recipient’s stage right now (Unaware, Problem-Aware, Solution-Aware, Product-Aware, or Most Aware).',
            'Write down their surface pain AND the deeper emotional/operational cost behind it.',
            'Choose an opening line calibrated strictly to that stage (Observation -> Problem -> Mechanism -> Proof -> Offer).',
            'Ask only for the *next* stage shift, not a 5-stage leap in a single message.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Verify that you can diagnose awareness stages accurately.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Great messaging meets the reader inside the conversation already happening in their head. Diagnose their pain depth and awareness stage first, then guide them one natural step forward.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-3-1-funnel',
          type: 'funnel',
          title: 'Matching Your Message to Customer Awareness Stages',
          caption: 'Each awareness stage requires a different message job, never skip stages on cold prospects.',
          textSummary:
            'Five-stage awareness funnel from Unaware to Most Aware showing audience mental state, message goal, and drop-off risk.',
          stages: [
            {
              id: 'aw-1',
              label: '1. Unaware',
              audienceState: 'Does not notice any issue or gap yet.',
              goal: 'Surface a specific, verifiable observation from their world.',
              dropOffRisk: 'Pitching any product here feels completely irrelevant.',
            },
            {
              id: 'aw-2',
              label: '2. Problem-Aware',
              audienceState: 'Feels frustration or bottleneck; unsure of root cause.',
              goal: 'Validate the symptom and isolate the real mechanism causing it.',
              dropOffRisk: 'Jumping to pricing before diagnosing the root cause.',
            },
            {
              id: 'aw-3',
              label: '3. Solution-Aware',
              audienceState: 'Knows fixes exist; comparing approaches.',
              goal: 'Explain why your approach avoids common downsides.',
              dropOffRisk: 'Over-explaining beginner problem basics they already know.',
            },
            {
              id: 'aw-4',
              label: '4. Product-Aware',
              audienceState: 'Knows your offer; weighing risk, effort, and fit.',
              goal: 'Provide peer proof, clear scope, and risk reversal.',
              dropOffRisk: 'Vague claims without specifics or next-step clarity.',
            },
            {
              id: 'aw-5',
              label: '5. Most Aware',
              audienceState: 'Ready to buy or book; needs a clean path.',
              goal: 'State clear terms, timeline, and a friction-free CTA.',
              dropOffRisk: 'Over-complicating the final step with long essays.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-3-1-1',
          question: 'Why does sending a "20% off our service" cold email to an Unaware prospect fail almost every time?',
          selfCheckHint: 'A discount only has value once the buyer already wants the product and recognises the problem.',
        },
        {
          id: 'kc-c1-3-1-2',
          question: 'What is the difference between a surface pain point and a deeper operational/emotional pain point?',
          selfCheckHint: '"Low email open rates" is surface; "spending 6 hours writing weekly campaigns nobody reads before Friday’s board update" is deeper.',
        },
        {
          id: 'kc-c1-3-1-3',
          question: 'If a prospect visited your pricing page twice after attending your webinar, which awareness stage are they in, and what should your email focus on?',
          selfCheckHint: 'Product-Aware: focus on fit, peer proof, risk reduction, and answering practical questions.',
        },
      ],
      assignment: {
        id: 'assign-c1-3-1',
        title: 'Write Three Stage-Matched Messages for One Offer',
        instructions:
          'Pick ONE clear service or product (for example: mobile checkout speed optimisation for Shopify stores, or ghostwriting LinkedIn posts for B2B founders). Write three separate opening emails (60–90 words each) for prospects at three different awareness stages:\n1. Unaware prospect.\n2. Problem-Aware prospect.\n3. Product-Aware prospect (they downloaded your guide and visited pricing).\n\nFor each email, state the specific pain + aspiration you are targeting.',
        deliverables: [
          '3 distinct 60–90 word emails with subject lines, clearly labelled by awareness stage.',
          '2 sentences under each email identifying the exact pain, aspiration, and why your opening fits that stage.',
        ],
        minWords: 200,
        rubric: [
          { criterion: 'Relevance', weight: 30, description: 'Each email unmistakably matches its assigned awareness stage.' },
          { criterion: 'Psychology', weight: 25, description: 'Connects surface friction to real motivation without skipping stages.' },
          { criterion: 'Clarity', weight: 20, description: 'Plain English, sharp focus, easy to scan.' },
          { criterion: 'Naturalness', weight: 15, description: 'Sounds authentic and human across all three stages.' },
          { criterion: 'CTA effectiveness', weight: 10, description: 'Each ask fits the prospect’s current readiness.' },
        ],
      },
    },
    {
      slug: 'icp-personas-b2b-vs-b2c-and-decision-journeys',
      lessonNumber: '3.2',
      title: 'ICP Identification, Buyer Personas, B2B vs B2C & Decision Journeys',
      estimatedMinutes: 25,
      objectives: [
        'Define a sharp Ideal Customer Profile (ICP) using company/buyer triggers rather than vague demographics.',
        'Adapt tone, proof, and risk framing between B2C emotional/personal buying and B2B multi-stakeholder buying.',
        'Map where hesitation and trust barriers appear along a buyer’s real decision journey.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Writing to "small business owners" or "busy professionals" is a recipe for bland messages. When you write to everyone, nobody feels spoken to.',
            'This lesson teaches you how to define a precise **Ideal Customer Profile (ICP)** and practical **buyer persona**, why **B2B** and **B2C** messages follow different decision rules, and how to spot the exact friction points along a customer’s journey.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'A message that works brilliantly for a solo consumer buying a £45 skincare serum will flop completely with an operations director buying a £15,000 software contract. One buys mostly for personal identity, speed, and low risk; the other has to defend the purchase to a finance lead and worry about implementation failure.',
            'Knowing *who* is actually reading and *how* they decide keeps you from sending the wrong proof, the wrong tone, and the wrong ask.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'In **B2C** decisions, the buyer and the end-user are usually the same person. Purchase hesitation centres on personal budget, product trust ("will this actually work for me?"), and buyer’s remorse.',
            'In **B2B** decisions, the buyer often risks *professional reputation* and *team workflow disruption* on top of company money. Multiple people may influence the yes: a champion (feels the daily pain), a technical evaluator (checks risk/integration), and a budget holder (checks ROI and payback). Your email to a champion often gets forwarded, so it has to survive scrutiny from people who were never on your first call.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Build usable audience clarity in three steps:',
          ],
          bullets: [
            '1. Sharp ICP Criteria: Define size, model, tools used, and *timing triggers* ("B2B SaaS teams of 15–60 people hiring their first customer success lead") instead of generic labels ("tech companies").',
            '2. Role-Specific Persona Drivers: For each decision-maker, list what gets them promoted or praised, what wastes their week, and what makes them look foolish if a vendor fails.',
            '3. Journey Friction Mapping: Trace the steps from initial notice -> evaluation -> internal discussion -> purchase -> onboarding, and write specifically to remove the biggest barrier at the current step.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how pitching a productivity/reporting tool shifts from bad generic copy to sharp B2B persona-matched copy:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Vague "Anyone" Persona',
              context: 'Cold email targeting "business leaders"',
              copy: 'Hi there, our all-in-one productivity platform helps businesses save time, boost collaboration, and achieve their goals faster. Let’s schedule a demo!',
              analysis:
                'No ICP, no role trigger, no distinction between a 2-person cafe and a 200-person engineering firm. Completely ignorable.',
            },
            {
              tier: 'average',
              label: 'Industry Named, Role Ignored',
              context: 'Cold email to an e-commerce Head of Operations',
              copy: 'Hi Sam, we help Shopify Plus brands increase profits and streamline operations. Would you like to see how our tool saves your team hours every week?',
              analysis:
                'Narrows down to Shopify Plus, yet speaks in broad CEO terms ("increase profits") rather than the Head of Ops’s actual weekly headaches.',
            },
            {
              tier: 'good',
              label: 'Role-Matched B2B Trigger',
              context: 'Cold email to an e-commerce Head of Operations',
              copy: 'Hi Sam ,  noticed you run three regional warehouses alongside your Shopify Plus store. When teams expand past two warehouses, reconciling split-shipment refunds in spreadsheets usually eats Friday afternoons.\n\nHappy to share how two multi-warehouse brands automated that reconciliation, worth a quick look?',
              analysis:
                'Strong ICP precision ("three regional warehouses + Shopify Plus") and speaks directly to the Ops lead’s concrete weekly pain.',
            },
            {
              tier: 'excellent',
              label: 'Persona + Committee-Ready B2B Precision',
              context: 'Cold email to an e-commerce Head of Operations',
              copy: 'Hi Sam ,  saw your ops team added a third warehouse in Leeds this quarter.\n\nUsually that’s the exact moment split-shipment inventory mismatches start creeping into weekly finance closes and causing back-and-forth with customer support.\n\nIf reconciling those across warehouses is already taking hours each Friday, I can send a 2-minute breakdown you can also share with finance showing how similar 3PL setups fix it without changing ERPs. Useful?',
              analysis:
                'Masterful. Uses a real growth trigger (new Leeds warehouse), names the exact cross-team friction (ops + finance + support), removes implementation fear ("without changing ERPs"), and makes the asset forwardable to the CFO.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Notice how B2B and B2C decision journeys call for completely different writing:',
          ],
          scenarios: [
            {
              context: 'Marketing emails (B2C)',
              situation: 'Abandoned cart email for a £68 ergonomic travel pillow.',
              application:
                'Address personal comfort and low-risk reassurance ("Worried it won’t fit your neck? 30-night home trial + free returns") rather than technical foam density specs.',
            },
            {
              context: 'Sales situations (B2B)',
              situation: 'Follow-up after a demo with a Marketing Manager who loves your tool, but needs CFO approval.',
              application:
                'Send a 4-bullet "CFO Summary" inside your email covering payback logic, zero IT burden, and cancellation terms so your champion does not have to build the business case alone.',
            },
            {
              context: 'Cold outreach (B2B)',
              situation: 'Selling compliance training to a 50-person fintech.',
              application:
                'Write differently to the Head of Engineering (minimising developer distraction) than to the Head of Compliance (audit readiness and clean records).',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these common ICP and persona traps:',
          ],
          bullets: [
            'Building fictional fluff personas ("Marketing Mary, age 34, likes oat lattes") instead of operational personas ("Series A PMM measured on trial-to-paid activation, terrified of shipping off-brand copy").',
            'Writing to a B2B middle manager using founder-ego hype, or writing to a founder using granular tool-admin jargon.',
            'Forgetting the hidden committee, writing an email that convinces your reader, but gives them zero ammunition to convince their partner or boss.',
            'Treating B2C buyers as purely irrational or B2B buyers as purely robotic, both feel emotion and want logical justification.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Fill out this **4-Box Persona & Journey Card** before writing outreach to a new segment:',
          ],
          checklist: [
            'Trigger & Fit (ICP): What observable event or setup signals they need help *now*?',
            'Daily Pain & Personal Risk: What annoys this specific role every week, and what bad outcome do they fear?',
            'Other Voices in the Room: Who else (partner, CFO, dev lead) must say yes or not block this?',
            'Biggest Journey Barrier: At this exact step, is their doubt about trust, effort to switch, timing, or budget?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Test your ability to separate B2B, B2C, and ICP thinking.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Sharp messaging starts with sharp targeting. Define an ICP anchored in real triggers, understand what your specific reader risks personally and professionally, and remove the next friction point on their actual decision journey.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-3-2-comparison',
          type: 'comparison-diagram',
          title: 'B2C vs. B2B Message Psychology',
          caption: 'How buying dynamics change what your email or DM must prove.',
          textSummary:
            'Side-by-side comparison of B2C vs B2B messaging across decision makers, primary risk, tone, proof needed, and CTA friction.',
          leftLabel: 'B2C (Direct Consumer)',
          rightLabel: 'B2B (Business Buyer)',
          rows: [
            {
              dimension: 'Who Decides',
              left: 'Usually the individual (or household).',
              right: 'Often a champion plus finance, ops, or executive sign-off.',
              takeaway: 'B2B emails often get forwarded; make them easy to defend.',
            },
            {
              dimension: 'Core Risk Feared',
              left: 'Wasting money or feeling foolish after buying.',
              right: 'Wasting budget, breaking team workflow, or damaging reputation.',
              takeaway: 'B2B buyers need implementation safety, not just upside.',
            },
            {
              dimension: 'Primary Motivation',
              left: 'Personal relief, convenience, enjoyment, or identity.',
              right: 'Time saved, predictable revenue, risk reduction, or career win.',
              takeaway: 'Connect personal relief to measurable business impact.',
            },
            {
              dimension: 'Best Proof',
              left: 'Relatable reviews, before/after feel, easy guarantee.',
              right: 'Peer-sized case examples, clear workflow fit, pilot option.',
              takeaway: 'Match proof scale to the buyer’s exact reality.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-3-2-1',
          question: 'Why is "Series B fintechs with 40–100 staff hiring a Head of Compliance" a much stronger ICP than "fintech companies"?',
          selfCheckHint: 'It pairs size/stage constraints with a concrete timing trigger that creates immediate need.',
        },
        {
          id: 'kc-c1-3-2-2',
          question: 'How should your email to a B2B Operations Manager differ from an email pitching the exact same tool to their CFO?',
          selfCheckHint: 'Think about daily workflow pain and switching effort vs budget payback and risk control.',
        },
        {
          id: 'kc-c1-3-2-3',
          question: 'What is missing from traditional demographic personas like "32-year-old urban professional who drinks espresso"?',
          selfCheckHint: 'They describe lifestyle trivia instead of actual pains, triggers, objections, and decision criteria.',
        },
      ],
      assignment: {
        id: 'assign-c1-3-2',
        title: 'Adapt One Product Pitch Across Two B2B Stakeholders and One B2C Buyer',
        instructions:
          'Imagine an ergonomic standing-desk & posture-coaching company sells both direct-to-consumer (home office workers) and B2B (remote tech companies equipping staff).\n\nWrite three short messages (60–90 words each):\n1. A B2C promotional email to a remote freelancer who browsed the standing desk page twice without buying.\n2. A B2B cold email to a People Ops Lead at a 60-person remote startup.\n3. A forwardable 4-bullet summary note aimed at that startup’s Finance Lead.\n\nMake sure each message shifts pain, proof, and risk reduction to match the reader.',
        deliverables: [
          '3 labelled messages (B2C email, B2B People Ops email, B2B Finance Lead summary).',
          'A brief comparison note (3–4 sentences) explaining how risk and motivation changed across the three readers.',
        ],
        minWords: 200,
        rubric: [
          { criterion: 'Relevance', weight: 30, description: 'Clear distinction in pain points, proof, and risk framing for each buyer role.' },
          { criterion: 'Psychology', weight: 25, description: 'Addresses personal vs professional/reputational risks accurately.' },
          { criterion: 'Clarity', weight: 20, description: 'Crisp, scannable prose with zero filler.' },
          { criterion: 'Persuasiveness', weight: 15, description: 'Compelling, believable logic tailored to each persona.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics and formatting.' },
        ],
      },
    },
    {
      slug: 'prospect-research-voc-and-what-customers-actually-want',
      lessonNumber: '3.3',
      title: 'Prospect Research, Voice-of-Customer (VoC) & What Customers Actually Want',
      estimatedMinutes: 30,
      objectives: [
        'Run a fast 5-minute prospect research routine that finds real hooks without stalling in analysis paralysis.',
        'Extract exact Voice-of-Customer (VoC) phrases from reviews, forums, sales calls, and social comments.',
        'Spot the gap between what customers politely say they want and what actually drives them to act.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Great writers rarely invent brilliant wording out of thin air, they listen carefully and borrow the exact words their audience already uses when frustrated or excited. That practice is called **Voice-of-Customer (VoC) research**.',
            'In this lesson, you will learn how to research an individual prospect in under five minutes, how to mine public reviews and interviews for authentic buyer language, and how to look past polite surface answers to spot what customers truly want.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you describe a prospect’s problem using *vendor words* ("streamline cross-functional alignment"), they skim right past it. When you describe it using *their words* ("stop chasing three Slack threads just to approve one invoice"), they pause and think, "Wait, how did you know that’s happening here?"',
            'Furthermore, customers often tell surveys polite answers ("We want better analytics") when their real motive is emotional or practical ("I want to stop spending Sunday night building Monday’s slide deck"). Writing to the real motive doubles your message’s punch.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Two human tendencies make VoC and deep research extraordinarily effective:',
          ],
          bullets: [
            'In-Group Fluency & Recognition: Hearing your own everyday phrasing signals that the speaker truly lives in your world. It triggers instant familiarity and lowers the feeling of being pitched by an outsider.',
            'Stated vs. Revealed Preferences: In interviews and polite surveys, people often state socially respectable goals ("efficiency", "innovation", "fair pricing"). In unfiltered reviews, complaints, and actual buying behaviour, they reveal the raw emotional drivers (avoiding embarrassment, saving evenings, distrust of pushy upsells, fear of looking incompetent).',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Combine a rapid prospect check with VoC mining:',
          ],
          bullets: [
            'Step 1 ,  The 5-Minute Prospect Scan (1-to-1 Outreach): Check three fast places, (a) their recent posts/interviews, (b) company changelog/careers/pricing page, and (c) the product experience itself (signup, checkout, onboarding). Look for ONE real observation.',
            'Step 2 ,  Mine Public VoC (1-to-Many Messaging): Read 1-star to 4-star reviews of competitors (G2, Trustpilot, Reddit, app stores, Amazon). Highlight the exact verbs and adjectives angry or delighted customers repeat.',
            'Step 3 ,  Ask "Why Does That Matter on Tuesday Morning?": Whenever a customer says an abstract goal ("I want better reporting"), translate it into a concrete moment ("so I can answer my CEO’s question in 30 seconds without exporting four CSVs").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how raw VoC research transforms an email marketing campaign for a project-management tool:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Vendor Buzzwords + Zero Research',
              context: 'Marketing email to agency owners',
              copy: 'Unlock next-generation project visibility! Our comprehensive solution empowers your team to optimize resource utilization and drive seamless client deliverables.',
              analysis:
                'Pure internal brochure talk. No agency owner sits at their desk thinking, "I wish I could optimize resource utilization."',
            },
            {
              tier: 'average',
              label: 'Right Topic, Still Generic',
              context: 'Marketing email to agency owners',
              copy: 'Tired of messy spreadsheets and missed deadlines? Track all your client projects and team tasks in one easy place with FlowBoard.',
              analysis:
                'Clearer than the bad version, yet "messy spreadsheets and missed deadlines" is a tired cliché every PM tool uses.',
            },
            {
              tier: 'good',
              label: 'Uses Specific VoC Language',
              context: 'Marketing email to agency owners',
              copy: 'If starting Monday means asking three designers "Wait, is the client deck in Figma, Slack, or Drive?", you don’t have a talent problem, you have a handoff problem.\n\nFlowBoard keeps every client feedback thread tied to the exact task.',
              analysis:
                'Quotes an authentic daily frustration straight from real agency complaints, making the reader nod before the product is even named.',
            },
            {
              tier: 'excellent',
              label: 'VoC + Hidden Motive ("What They Actually Want")',
              context: 'Marketing email to agency owners',
              copy: 'Most agency owners tell us they want "better project tracking."\n\nWhat they usually mean, once we talk, is simpler: they want to take a Friday afternoon off without their phone buzzing because someone lost the latest client approval.\n\nHere’s how 14-person studio Northline cut "where is that file?" Slack pings in half using one shared approval view.',
              analysis:
                'Brilliant. Calls out the gap between stated want ("better project tracking") and real human want (peace of mind on Friday afternoon), anchored with believable peer context.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Put research and VoC to work across channels:',
          ],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Pitching conversion copywriting to an online course creator.',
              application:
                'Read 10 comments on their YouTube videos or sales page FAQ, notice repeated confusion ("Is this for complete beginners or working freelancers?"), and open your DM by quoting that exact recurring buyer question.',
            },
            {
              context: 'Marketing emails',
              situation: 'Writing a customer win-back email for a meal-delivery brand.',
              application:
                'Instead of guessing why people cancelled, pull the top exit-survey phrasing ("too much packaging waste" or "repetitive lunches") and address that exact objection directly.',
            },
            {
              context: 'Sales situations',
              situation: 'Writing a follow-up email after a discovery call.',
              application:
                'Repeat the prospect’s *exact words* back in quotation marks ("Since you mentioned Q3 audit prep feels like herding cats across four spreadsheets..."), people trust summaries written in their own vocabulary.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these research traps:',
          ],
          bullets: [
            'Spending 45 minutes researching one cold prospect when 5 focused minutes yields the same actionable hook.',
            'Doing "creepy personalisation" ("Congrats on your 2019 college marathon!") that has zero connection to the business problem.',
            'Sanitising customer quotes into corporate jargon, if a customer said "I feel dumb asking dev for every tiny text change", keep that human punch rather than rewriting it as "dependency bottlenecks".',
            'Taking stated survey wishes ("make it cheaper") at face value without checking whether the real barrier is unclear value or perceived switching pain.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Use the **5-Minute Research & VoC Sheet** before writing outreach:',
          ],
          checklist: [
            'Spot 1 Concrete Trigger: Recent post, hiring role, product change, or live user-flow friction (max 5 minutes).',
            'Pull 3 Exact Customer Phrases: Copy real words buyers use in reviews, forums, or interviews, keep their verbs and frustrations.',
            'Translate Stated -> Real Motive: Ask "Why does this bother them personally on a normal Tuesday?"',
            'Bridge Naturally: Mention only the 1 research point that directly justifies why you are messaging now.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of VoC and prospect research before the Module 3 assignment.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'The best copywriters are great listeners first. Five minutes of focused prospect research plus real Voice-of-Customer language lets you stop guessing what sounds clever, and start echoing what your reader already feels.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-3-3-process',
          type: 'process-diagram',
          title: 'The 5-Minute Research-to-Message Pipeline',
          caption: 'Turn raw public clues and customer language into natural outreach without falling into research rabbit holes.',
          textSummary:
            'Four-stage process diagram: Scan Public Signals, Extract VoC Language, Uncover Underlying Motive, and Write One Relevant Bridge.',
          stages: [
            {
              id: 'st-1',
              title: '1. Scan Public Signals (2 min)',
              summary: 'Check recent posts, careers page, pricing, or signup flow.',
              inputs: ['LinkedIn post', 'Live site flow', 'Job listings'],
              outputs: ['1 specific current observation'],
            },
            {
              id: 'st-2',
              title: '2. Extract VoC Language (2 min)',
              summary: 'Collect exact spoken frustrations from reviews, forums, or calls.',
              inputs: ['G2/Trustpilot reviews', 'Reddit/community threads'],
              outputs: ['3 verbatim buyer phrases'],
            },
            {
              id: 'st-3',
              title: '3. Uncover Real Motive (1 min)',
              summary: 'Look past polite labels to Tuesday-morning reality.',
              inputs: ['Stated goal', 'Daily emotional cost'],
              outputs: ['Core human reason to care'],
            },
            {
              id: 'st-4',
              title: '4. Bridge Into Message',
              summary: 'Use the 1 cleanest observation + buyer phrasing, leave the rest invisible.',
              inputs: ['Observation', 'VoC phrase'],
              outputs: ['Natural, relevant opening lines'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-3-3-1',
          question: 'Why should you avoid rewriting raw Voice-of-Customer complaints into polished corporate phrases?',
          selfCheckHint: 'Polished corporate words remove the emotional sting and recognition that make the reader feel understood.',
        },
        {
          id: 'kc-c1-3-3-2',
          question: 'What is the difference between a relevant research hook and "creepy personalisation"?',
          selfCheckHint: 'A relevant hook connects directly to the business problem you help solve; creepy trivia (old hobbies, family photos) feels invasive and disconnected.',
        },
        {
          id: 'kc-c1-3-3-3',
          question: 'Why do stated survey preferences sometimes mislead message writers?',
          selfCheckHint: 'People often report socially neat answers ("better analytics") while making actual decisions around hidden emotional costs (fear of looking unprepared, losing weekends).',
        },
      ],
      assignment: {
        id: 'assign-c1-3-3',
        title: 'Mine Real VoC Language & Draft a Research-Backed Cold Email',
        instructions:
          'Choose a real product category you know (e.g., invoicing software for freelancers, CRM tools, email marketing platforms, or project management apps). Go read 5–10 real public user reviews (1-star to 4-star) or imagine/recall realistic verbatim customer frustrations you have directly observed, label clearly if you observed real public reviews.\n\n1. List 5 raw Voice-of-Customer quotes/phrases showing exact everyday frustrations.\n2. Translate each quote from "Stated want" to "Real underlying motive".\n3. Write one 75–95 word cold email or marketing email built directly around two of those raw VoC phrases (without sounding creepy or buzzword-heavy).',
        deliverables: [
          '5 raw VoC phrases + 5 "Stated -> Real Motive" translations.',
          '1 polished 75–95 word email weaving in two of those exact phrases naturally.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'Personalisation', weight: 30, description: 'Language feels unmistakably drawn from real buyer experience, not generic templates.' },
          { criterion: 'Psychology', weight: 25, description: 'Accurately uncovers deeper emotional/operational motives beneath surface complaints.' },
          { criterion: 'Naturalness', weight: 20, description: 'Zero vendor jargon; VoC phrases blend seamlessly into spoken cadence.' },
          { criterion: 'Clarity', weight: 15, description: 'Clean structure and concise flow.' },
          { criterion: 'CTA effectiveness', weight: 10, description: 'Logical, low-friction closing ask.' },
        ],
      },
    },
  ],
};
