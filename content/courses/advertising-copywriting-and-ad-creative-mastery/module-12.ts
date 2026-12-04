import type { Module } from '../../types';

export const module12: Module = {
  slug: 'final-practical-project',
  moduleNumber: 12,
  title: 'Final Practical Project',
  description:
    'Put every advertising discipline together in an end-to-end independent campaign capstone, researching an audience, crafting 10 distinct angles, 20 hooks, 5 headlines, 5 short-form ads, 3 long-form ads, 3 video scripts, 3 CTA variations, and a structured testing plan without relying on AI.',
  simulation: {
    id: 'sim-ad-m12',
    title: 'Creative Director Pre-Submission Stress Test',
    personaRole: 'Tough Creative Director & Strategy Challenger Reviewing Your Capstone Draft',
    scenarioBrief:
      'Before locking in your final capstone submission for DeskFlow Pro, bring your strongest draft angle, top 3 hooks, and one short-form ad into a brutal pre-flight review. The Creative Director is hunting for generic AI-style clichés, unsupported claims, weak positioning, and platform mismatches.',
    constraints: [
      'Zero vague filler ("unlock productivity," "next-level workflow," "save time today").',
      'Every hook must target a verifiable buyer moment or tension.',
      'No fabricated metrics, testimonials, or impossible guarantees.',
    ],
    stages: [
      {
        id: 'sim-ad-m12-s1',
        stageTitle: 'Challenge Your Weakest Hooks & Unsupported Claims',
        situation:
          'Half of first-draft hooks fail because they sound clever internally yet mean nothing to a distracted stranger.',
        prompt:
          'Paste or draft 3 candidate hooks and 1 short-form ad for your capstone brief, then critique them ruthlessly: flag any generic phrasing, hidden jargon, or missing mechanism, and rewrite the weakest one immediately.',
        selfCheckPoints: [
          'Did you cut every hollow adjective ("innovative," "revolutionary," "best-in-class")?',
          'Could a competitor swap their logo onto your draft unchanged? If yes, did you sharpen differentiation?',
          'Does the opening line fit cleanly inside a ~125-char mobile feed fold?',
        ],
        debriefNote:
          'Independent copywriters edit harder than they draft. Catching your own generic claims before launch is what separates craft from templates.',
      },
      {
        id: 'sim-ad-m12-s2',
        stageTitle: 'Verify Angle Diversity & Test Isolation',
        situation:
          'Writing 10 angles often accidentally produces 3 angles repeated in slightly different words.',
        prompt:
          'Audit your planned 10 angles and testing plan: confirm at least 6 distinct angle families are represented (e.g., problem, comparison, contrarian, testimonial, demo, offer-led) and state the single isolated variable in Round 1 of your testing plan.',
        selfCheckPoints: [
          'Are your 10 angles genuinely distinct arguments rather than 10 synonyms for the same benefit?',
          'Does your testing plan isolate one clear variable per round and tie success to CPA/CVR, not CTR alone?',
        ],
        debriefNote:
          'When research, angle variety, native platform copy, and clean test isolation work together, you can generate winning campaigns repeatedly from a blank page.',
      },
    ],
  },
  lessons: [
    {
      slug: 'final-practical-campaign-capstone',
      lessonNumber: '12.1',
      title: 'Final Practical Campaign Capstone: End-to-End Campaign Creation',
      estimatedMinutes: 60,
      isCapstone: true,
      objectives: [
        'Execute an entire paid advertising campaign pack independently from research to testing roadmap.',
        'Demonstrate mastery across 10 creative angles, 20 hooks, short-form and long-form copy, video scripts, CTAs, and platform specs.',
        'Apply rigorous self-editing and epistemic discipline with zero AI generation and zero fabricated metrics.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'This Final Practical Project is your complete, blank-page advertising capstone. Instead of isolated exercises, you will build a cohesive, launch-ready multi-format campaign package for one concrete business, product, audience, and commercial objective.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Real performance copywriters and creative strategists are rarely hired to write one isolated headline. Clients and growth teams expect you to research an audience, generate diverse creative angles, write across short, long, and video formats, and structure a logical testing plan.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Work strictly in sequence from your campaign brief, never jump straight to writing headlines:',
          ],
          bullets: [
            'Step 1 (Audience & VoC Research): Map pains, triggers, desires, objections, and awareness stage.',
            'Step 2 (10 Distinct Angles): Cover problem, benefit, emotional, offer-led, comparison, testimonial, demo, educational, contrarian, and story angles.',
            'Step 3 (20 Hooks & 5 Headlines): Front-load scroll-stop power inside platform folds.',
            'Step 4 (Multi-Format Execution): Draft 5 short-form ads, 3 long-form ads, 3 dual-column video scripts, and 3 CTA variations.',
            'Step 5 (Testing Plan): Define Round 1–3 tests, isolated variables, and metric diagnostics (what each metric will and won’t prove).',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'A full campaign works because different buyers in the same ICP respond to different psychological doorways, some stop for loss aversion, some for visual demonstration, some for contrarian truth, and some for low-risk offer guarantees.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Your Capstone Campaign Brief (Design Every Deliverable For This Exact Business):',
          ],
          bullets: [
            'Business & Product: **DeskFlow Pro** ,  an all-in-one client portal, proposal, e-signature, and automated milestone-invoicing SaaS built specifically for solo freelance designers, developers, and consultants ($29/month or $290/year; 14-day free trial with no credit card required).',
            'Target Audience: Independent freelancers & solo studio owners earning $4k–$15k/month who currently duct-tape together Google Docs proposals, email attachments, manual PDF invoices, and awkward payment follow-ups.',
            'Campaign Objective: Acquire qualified 14-day free trial sign-ups via cold & warm Meta Ads, LinkedIn Ads, and short-form vertical video (TikTok/Reels), optimising for trial-to-paid conversion rather than cheap clickbait clicks.',
          ],
          callout: {
            label: 'Independent Writing & Epistemic Rule',
            body: 'Draft every word independently without AI copy generation. Do not invent fake customer statistics, percentages, or fabricated case-study numbers.',
            tone: 'warning',
          },
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Contrast weak, generic capstone thinking against disciplined strategic execution on DeskFlow Pro:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Shallow, Repetitive & Unsupported)',
              copy: 'Angle 1: Save time with DeskFlow. Angle 2: Be more productive with DeskFlow. Hook: "Freelancers love DeskFlow, join 50,000 users boosting revenue 300%!"',
              analysis:
                'Angles 1 and 2 are identical, the hook invents fake stats ("50,000 users," "300%"), and nothing speaks to real freelance invoice/proposal friction.',
            },
            {
              tier: 'good',
              label: 'Good Example (Sharp VoC & Distinct Strategic Lanes)',
              copy: 'Comparison Angle Hook: "Sending a Google Doc proposal, a separate PDF invoice, and three email threads makes a $5,000 project look amateur."\nOffer-Led Hook: "Run your next 2 client projects inside one clean portal, 14 days free, no card needed."',
              analysis:
                'Each angle opens a genuinely different buyer motivation rooted in real freelance reality and exact offer terms.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Treat your submission like a real creative handoff packet you would present to a founder or media buyer on Monday morning:',
          ],
          scenarios: [
            {
              context: 'Launch Packet Coherence',
              situation:
                'Every short-form ad, long-form ad, and video script aligns tightly with DeskFlow Pro’s actual product scope ($29/month, 14-day no-card trial) and hands off cleanly to a message-matched trial page.',
              application:
                'A media buyer could immediately take your 20 hooks, 5 headlines, 3 video scripts, and testing roadmap straight into Ads Manager.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Check your entire capstone packet against these failure patterns before submitting:',
          ],
          bullets: [
            'Submitting 10 "angles" that are really 10 rewordings of "save time invoicing."',
            'Exceeding Meta’s 40-char headline limit or ignoring ~125-char opening folds.',
            'Writing video scripts without dual-column visual/on-screen direction or running far over 30-second spoken pace.',
            'Describing a vague testing plan ("test everything and see what wins") instead of isolating variables and diagnostic metrics.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Complete all nine required deliverables in the Final Practical Project assignment below. Your complete campaign pack is evaluated out of 100 across research depth, angle diversity, hook/headline punch, multi-format copy craft, and testing rigour.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-12-1-steps',
          type: 'step-sequence',
          title: 'Capstone Assembly Workflow',
          caption: 'Build the complete campaign packet in disciplined strategic order.',
          textSummary:
            'Start with Audience Research, expand into 10 Angles and 20 Hooks, craft 5 Headlines, 5 Short-Form Ads, 3 Long-Form Ads, 3 Video Scripts, and 3 CTAs, then close with a structured Testing Plan.',
          steps: [
            {
              stepNumber: 1,
              title: 'Research Foundation',
              action: 'Map DeskFlow Pro’s ICP triggers, pains, desires, objections, and awareness levels.',
            },
            {
              stepNumber: 2,
              title: '10 Angles + 20 Hooks + 5 Headlines',
              action: 'Span all 10 angle families, write 20 distinct scroll-stoppers, and lock 5 sub-40-char headlines.',
            },
            {
              stepNumber: 3,
              title: '5 Short + 3 Long + 3 Video + 3 CTAs',
              action: 'Execute across formats with dual-column video scripts and varied CTA commitment.',
            },
            {
              stepNumber: 4,
              title: 'Testing & Diagnosis Plan',
              action: 'Specify Round 1–3 hypotheses, isolated variables, and metric diagnosis rules.',
            },
          ],
        },
        {
          id: 'vb-ad-12-1-model',
          type: 'decision-model',
          title: 'Capstone Self-Audit Gate (100-Point Readiness)',
          caption: 'Run every deliverable through these four quality checks before submitting.',
          textSummary:
            'Evaluate your campaign packet on strategic differentiation, VoC authenticity, platform/format discipline, and epistemic honesty.',
          decisionQuestion: 'Would a senior Creative Director approve this packet for paid spend?',
          decisionRule: 'Cut any generic line, inflated metric, or redundant angle before final submission.',
          factors: [
            {
              id: 'cap-1',
              name: 'Angle Diversity',
              weightLabel: '20%',
              questionToAsk: 'Are all 10 angles genuinely distinct arguments?',
              strongSignal: 'Covers problem, benefit, emotional, comparison, contrarian, proof, story, and offer lenses',
              weakSignal: 'Repeats the same benefit in different words',
            },
            {
              id: 'cap-2',
              name: 'Hook & Headline Pull',
              weightLabel: '25%',
              questionToAsk: 'Do the 20 hooks stop scrolling inside visible folds?',
              strongSignal: 'Specific freelance tension, zero greetings, headlines <= 40 chars',
              weakSignal: 'Vague SaaS slogans or clickbait',
            },
            {
              id: 'cap-3',
              name: 'Multi-Format Craft',
              weightLabel: '35%',
              questionToAsk: 'Do short, long, video, and CTA pieces read naturally and persuasively?',
              strongSignal: 'Dual-column video pacing, objection handling, zero invented numbers',
              weakSignal: 'Robotic templates or rushed 120-word 30s scripts',
            },
            {
              id: 'cap-4',
              name: 'Testing Rigour',
              weightLabel: '20%',
              questionToAsk: 'Are tests isolated and metrics interpreted accurately?',
              strongSignal: 'Clear hypotheses + distinguishes CTR vanity from CVR/CPA truth',
              weakSignal: 'Tests multiple variables at once with no diagnosis rules',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-12-1',
        title: 'Final Practical Project: Complete DeskFlow Pro Campaign Packet',
        isCapstone: true,
        scenarioContext:
          'Business/Product: DeskFlow Pro (all-in-one client portal, proposal, e-signature, and automated milestone invoicing for solo freelance designers, developers, and consultants ,  $29/mo or $290/yr, 14-day free trial with no credit card). Objective: Drive qualified 14-day free trial sign-ups that convert to paid.',
        instructions:
          'Write the complete campaign packet independently (no AI copy generation, no invented metrics or fake statistics). Organise your submission clearly under all 9 numbered deliverables below.',
        deliverables: [
          '1. Audience Research: ICP triggers, top 5 pains, 3 desires, 4 objections, and primary awareness stage',
          '2. 10 Advertising Angles (Problem, Benefit, Emotional, Offer-Led, Comparison, Testimonial, Demonstration, Educational, Contrarian, Story-Based)',
          '3. 20 Hooks (labelled by angle/formula, fit for ~125-char feed folds)',
          '4. 5 Headlines (strictly <= 40 characters each with character counts)',
          '5. 5 Short-Form Ads (30–55 words each, complete with headline & CTA)',
          '6. 3 Long-Form Ads (120–170 words each, applying distinct frameworks such as PAS/PASTOR/QUEST/Story-Solution-Offer)',
          '7. 3 Dual-Column Video Scripts (30s each: Visual/On-Screen Text + 60–80 spoken words, e.g., UGC, Demo, Founder/Problem-Solution)',
          '8. 3 CTA Variations (low, medium, and direct trial commitment)',
          '9. Structured Testing Plan (3 rounds: Offer/Angle -> Hook/Creative -> Copy/CTA, isolated variables + metric diagnosis rules)',
        ],
        minWords: 900,
        rubric: [
          {
            criterion: 'Audience Research & Message Fit',
            weight: 15,
            description: 'Sharp VoC-style insight, realistic freelance pains/objections, and accurate awareness alignment.',
          },
          {
            criterion: '10 Distinct Angles & 20 Hooks',
            weight: 25,
            description: 'True strategic variety across all 10 angle families and 20 scroll-stopping, non-clickbait hooks.',
          },
          {
            criterion: 'Headlines, Short-Form & Long-Form Copy',
            weight: 25,
            description: 'Spec-compliant headlines (<=40 chars), tight short-form punch, and persuasive objection-handling long-form copy.',
          },
          {
            criterion: 'Video Scripts & CTA Variations',
            weight: 20,
            description: 'Three realistic 30-second dual-column scripts with 3-second visual/audio sync plus 3 calibrated CTAs.',
          },
          {
            criterion: 'Testing Plan & Epistemic Discipline',
            weight: 15,
            description: 'Clean variable isolation, accurate CTR/CVR/CPA/ROAS diagnosis rules, and zero fabricated statistics.',
          },
        ],
      },
    },
  ],
};
