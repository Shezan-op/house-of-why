import type { Module } from '../../types';

export const module09: Module = {
  slug: 'industry-specific-ad-copywriting',
  moduleNumber: 9,
  title: 'Industry-Specific Ad Copywriting',
  description:
    'Adapt ad copy across real commercial realities: E-commerce, Healthcare, Education, Local Businesses, Personal Brands, SaaS, Marketing Agencies, Freelancers, Technology Services, and B2B vs. B2C buying dynamics.',
  simulation: {
    id: 'sim-ad-m09',
    title: 'Adapting Copy Across Compliance, Local, and B2B Realities',
    personaRole: 'Versatile Performance Copywriter Switching Industry Briefs',
    scenarioBrief:
      'You are writing cold ads for two wildly different clients in one day: (Client A) a local dental & Invisalign clinic in Austin targeting adults nervous about cost and pain; (Client B) a B2B DevOps/cloud-security consulting agency selling $6,000/month retainers to Series A–B CTOs.',
    constraints: [
      'Client A (Healthcare/Local) must stay strictly compliant, no guaranteed medical outcomes, no "you have ugly teeth" personal-attribute callouts.',
      'Client B (B2B Tech Services) must avoid vague hype and address buying-committee risk, speed, and ROI logic.',
      'Deliver complete Hook + Body + Headline + CTA for both.',
    ],
    stages: [
      {
        id: 'sim-ad-m09-s1',
        stageTitle: 'Navigate Healthcare & Local Trust (Client A)',
        situation:
          'Healthcare ads face strict platform rules against shaming personal attributes ("Got crooked teeth?") or promising guaranteed medical outcomes.',
        prompt:
          'Write a compliant, warm, trust-building local Meta ad for the Austin dental clinic (Hook + 3–4 sentence Body + Headline <= 40 chars + Local CTA).',
        selfCheckPoints: [
          'Did you avoid "you/your" body-shaming phrasing that triggers Meta personal-attribute rejections?',
          'Did you include local relevance (Austin) and reduce financial/fear friction (e.g., transparent scan or payment plan)?',
        ],
        debriefNote:
          'Healthcare and local ads convert on safety, neighborhood familiarity, transparent pricing/consultation expectations, and zero-shame empathy.',
      },
      {
        id: 'sim-ad-m09-s2',
        stageTitle: 'Write High-Ticket B2B Tech Services Copy (Client B)',
        situation:
          'CTOs ignore generic "we scale your cloud!" agency pitches because bad retainers waste months of engineering time.',
        prompt:
          'Write a LinkedIn or cold-search-ready ad for the $6,000/month DevOps consulting retainer targeting Series A–B CTOs (Hook + 4–5 sentence Body + Headline < 70 chars + Low-friction B2B CTA).',
        selfCheckPoints: [
          'Does the hook name a concrete CTO bottleneck (e.g., hiring a full-time senior DevOps engineer takes 4 months, or release pipelines slowing sprints)?',
          'Is the CTA an easy first step (architecture audit / teardown) rather than "Buy $6k retainer now"?',
        ],
        debriefNote:
          'High-ticket B2B copy sells de-risked operational competence and earns a diagnostic conversation, not an impulse checkout.',
      },
    ],
  },
  lessons: [
    {
      slug: 'ecommerce-healthcare-education-local-and-personal-brands',
      lessonNumber: '9.1',
      title: 'Consumer & Local Growth: E-Commerce, Healthcare, Education, Local & Personal Brands',
      estimatedMinutes: 35,
      objectives: [
        'Write sensory, offer-sharp E-commerce ads built around desire, proof, and shipping/return clarity.',
        'Keep Healthcare and Education ads compliant, empathetic, and free of exaggerated promises.',
        'Use hyper-local specificity for Local Businesses and authentic voice for Personal Brands.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Different consumer industries succeed with completely different persuasion levers. What sells a $38 insulated tumbler in e-commerce will get a healthcare clinic’s ad account suspended or make an education programme look scammy.',
          ],
          bullets: [
            'E-Commerce: Visual/sensory desire, social proof, unboxing/demo, bundle & shipping clarity.',
            'Healthcare: Compliance-first empathy, credentialed trust, zero-shame phrasing, transparent consultation steps.',
            'Education: Specific skill transformation, realistic curriculum clarity, credible outcomes without fake "get rich" promises.',
            'Local Businesses: Neighborhood callouts, convenience/parking/hours, local reviews, simple walk-in or booking offers.',
            'Personal Brands: Distinct worldview, earned lessons, authentic voice, story-to-offer continuity.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Copywriters who apply one generic "D2C hype" voice to every client fail fast when hired by a clinic, university bootcamp, local gym, or solo creator. Industry fluency keeps ads compliant, believable, and commercially tailored.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Before drafting, identify the industry’s **primary buyer fear** and **platform compliance boundary**: e-commerce buyers fear cheap quality and return hassle; healthcare patients fear pain, judgment, and surprise bills; education buyers fear wasting months on outdated theory; local buyers want proximity and reliability; personal-brand followers buy trust in the person.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Perceived risk shifts dramatically by category: physical goods carry low-to-moderate financial risk (solved by demos and guarantees), whereas healthcare touches bodily vulnerability and education touches time/career hope, requiring higher trust signals and calmer proof.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Match each consumer industry to its highest-leverage opening lever:',
          ],
          bullets: [
            'E-Commerce: Sensory relief + visual demo + frictionless trial/shipping.',
            'Healthcare: Focus on desired comfort or clinic process ("3D gentle scan, transparent quote"), never "Do YOU suffer from [condition]?"',
            'Education: Concrete before/after capability ("Build 3 deployable APIs") + honest time requirement.',
            'Local: City/neighborhood name in line 1 + specific local landmark/convenience + clear booking offer.',
            'Personal Brand: Sharp contrarian observation or candid lesson -> invite into newsletter, workshop, or offer.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Compare compliant vs. non-compliant Healthcare/Local ad copy for a dermatology clinic:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Policy Risk + Shaming)',
              copy: 'Tired of YOUR embarrassing adult acne ruining your confidence?! Cure bad skin in 7 days guaranteed at ClearDerm!',
              analysis:
                'Violates major ad platform policies against calling out personal health attributes ("YOUR acne") and makes an unsubstantiated "cure in 7 days" medical promise.',
            },
            {
              tier: 'good',
              label: 'Good Example (Compliant, Local & Calm)',
              copy: 'Clearer skin starts with knowing what’s actually triggering stubborn breakouts. Board-certified dermatologists at ClearDerm Austin offer 20-minute skin diagnostics with tailored routines and upfront visit pricing, no surprise lab bills. Evening slots open this week in South Congress.',
              analysis:
                'Speaks objectively about the diagnostic process, avoids "you/your" health shaming, builds local Austin specificity, and removes pricing fear.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Contrast E-Commerce vs. Local Business copy craft:',
          ],
          scenarios: [
            {
              context: 'E-Commerce Footwear vs. Local Auto Detailing',
              situation:
                'E-Commerce focuses on tactile material + risk reversal ("Water-repellent knit upper + 30-day wear-outside trial"). Local detailing focuses on geography + convenience ("Mobile interior detailing at your driveway anywhere in North Seattle, done in 90 minutes while you work from home").',
              application:
                'Local ads sell saved driving time and neighborhood trust; e-commerce sells product feel and return safety.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these industry-specific traps:',
          ],
          bullets: [
            'Using "Are you struggling with [medical/financial condition]?" in regulated verticals where platforms ban personal-attribute targeting.',
            'Promising guaranteed income or job placement in education ads.',
            'Forgetting to mention the city or neighborhood until the bottom of a local ad.',
            'Making a personal-brand ad sound like a faceless corporate press release.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write three distinct ads across three different consumer verticals (E-commerce, Healthcare or Education, and Local Business or Personal Brand) honoring each sector’s trust levers and boundaries.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-9-1-matrix',
          type: 'matrix-grid',
          title: 'Consumer & Local Industry Copy Matrix',
          caption: 'Primary trust levers and compliance watchouts across five consumer sectors.',
          textSummary:
            'E-commerce relies on demos and return clarity; Healthcare relies on credentialed empathy and strict policy compliance; Education relies on concrete skill proof; Local relies on proximity; Personal Brands rely on distinct point of view.',
          xAxisLabel: 'Strategic Focus',
          yAxisLabel: 'Industry',
          columns: ['Primary Conversion Lever', 'Critical Watchout'],
          rows: ['E-Commerce', 'Healthcare', 'Education', 'Local Business', 'Personal Brand'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Demo + Offer + Return Safety',
              summary: 'Show product in use and remove shipping/fit anxiety.',
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Generic Feature Lists',
              summary: 'Specs without everyday lifestyle payoff.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Process Clarity + Credentials',
              summary: 'Explain assessment step calmly with transparent pricing.',
              highlight: true,
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Policy Violations',
              summary: 'Never imply "you have [condition]" or promise cures.',
            },
            {
              rowIndex: 2,
              colIndex: 0,
              title: 'Concrete Skill Outcomes',
              summary: 'Show realistic projects and honest time investment.',
            },
            {
              rowIndex: 2,
              colIndex: 1,
              title: 'Hype / Income Guarantees',
              summary: 'Avoid unrealistic salary or instant-mastery claims.',
            },
            {
              rowIndex: 3,
              colIndex: 0,
              title: 'City Callout + Convenience',
              summary: 'Name neighborhood in line 1 + hours/booking ease.',
              highlight: true,
            },
            {
              rowIndex: 3,
              colIndex: 1,
              title: 'Missing Location Context',
              summary: 'Wastes clicks from people outside service radius.',
            },
            {
              rowIndex: 4,
              colIndex: 0,
              title: 'Point of View + Story',
              summary: 'Distinct voice, lived lesson, direct invitation.',
            },
            {
              rowIndex: 4,
              colIndex: 1,
              title: 'Corporate Stiffness',
              summary: 'Sounds ghostwritten by a committee.',
            },
          ],
        },
        {
          id: 'vb-ad-9-1-compare',
          type: 'comparison-diagram',
          title: 'Compliance-Safe vs. High-Risk Regulated Ad Copy',
          caption: 'How to address sensitive healthcare and education pains without triggering ad rejections.',
          textSummary:
            'High-risk copy points accusatory "you" language at personal conditions or guarantees results, while compliant copy focuses on the process, symptom education, and transparent consultation.',
          leftLabel: 'High-Risk / Rejected Copy',
          rightLabel: 'Compliant High-Converting Copy',
          rows: [
            {
              dimension: 'Framing',
              left: '"Struggling with your anxiety or knee pain?"',
              right: '"Understand what causes recurring knee stiffness during runs"',
            },
            {
              dimension: 'Outcome Claim',
              left: '"Guaranteed 100% pain relief / Double your salary!"',
              right: '"Structured 6-week rehab protocol / Build 4 portfolio systems"',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-9-1',
        title: 'Three-Vertical Consumer Ad Sprint',
        instructions:
          'Write 3 complete short-to-medium feed ads (Hook, Body, Headline <= 40 chars, CTA) for: (1) an E-Commerce kitchen or apparel product, (2) a compliant Healthcare clinic OR realistic Education cohort, and (3) a Local Service business (naming a real city/neighborhood) OR a Personal Brand newsletter/workshop.',
        deliverables: [
          'Ad 1: E-Commerce ad (complete anatomy)',
          'Ad 2: Healthcare or Education ad (complete anatomy + compliance note)',
          'Ad 3: Local Business or Personal Brand ad (complete anatomy)',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Industry-Fit & Authenticity',
            weight: 35,
            description: 'Each ad uses the natural voice, offer style, and trust cues of its sector.',
          },
          {
            criterion: 'Compliance & Credibility',
            weight: 30,
            description: 'Zero exaggerated outcome claims or policy-violating personal-attribute framing.',
          },
          {
            criterion: 'Specificity & Hook Craft',
            weight: 20,
            description: 'Local cues, product demos, and hooks feel crisp and distinct.',
          },
          {
            criterion: 'CTA Alignment',
            weight: 15,
            description: 'Next step fits the vertical (checkout vs. consultation vs. booking).',
          },
        ],
      },
    },
    {
      slug: 'saas-agencies-freelancers-tech-services-and-b2b-vs-b2c',
      lessonNumber: '9.2',
      title: 'High-Consideration & B2B: SaaS, Agencies, Freelancers, Tech Services & B2B vs. B2C',
      estimatedMinutes: 40,
      objectives: [
        'Write high-clarity SaaS, Marketing Agency, Freelancer, and Technology Services ads that avoid buzzword bloat.',
        'Adjust persuasion from B2C individual emotion to B2B multi-stakeholder ROI, risk, and workflow fit.',
        'Use low-friction diagnostic CTAs (audits, sandboxes, case teardowns) for high-ticket services.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'B2B and high-consideration service ads (SaaS, marketing agencies, solo freelancers, and technology services) rarely close a purchase inside one ad click. Their job is to earn a qualified trial, demo, audit, or discovery conversation.',
            'B2B vs. B2C differs fundamentally in stakes: B2C buyers spend their own money on personal utility or emotion, while B2B buyers risk budget, implementation time, team adoption, and internal reputation.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most agency, SaaS, and tech-service ads drown in empty buzzwords ("unlock AI-powered synergies to scale exponentially"). Decision-makers scroll right past because every vendor sounds identical and hides what they actually *do*.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Anchor each B2B/service vertical in tangible scope and concrete workflow relief:',
          ],
          bullets: [
            'SaaS: Lead with the painful workflow bottleneck -> show setup speed -> offer a low-friction trial or interactive sandbox.',
            'Marketing Agencies: Name your exact niche + deliverable scope -> diagnose a common funnel leak -> offer a specific teardown/audit.',
            'Freelancers: Position around a focused, productised outcome ("4 conversion-tested landing pages in 10 days") instead of vague "hire me for copy."',
            'Tech Services (Cloud, IT, Security, Custom Dev): Address reliability, handover clarity, and avoiding full-time hiring overhead.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'B2B buyers are heavily loss-averse regarding **career and operational risk** ("If this software fails to integrate or this agency wastes Q3 budget, it’s on me").',
            'Concrete deliverables, transparent timelines, and low-commitment diagnostic steps lower perceived switching risk dramatically.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the B2B Anti-Buzzword Formula:',
          ],
          bullets: [
            'Who + Painful Workflow: "For [specific role/company stage] stuck doing [slow manual process]..."',
            'Concrete Scope: "We deliver [exact asset/system] in [realistic timeline] without [hated industry friction like 12-month lock-ins]."',
            'Diagnostic CTA: "See 2 sample teardowns / Book a 15-min architecture review."',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Advertiser: Independent conversion designer / freelancer targeting SaaS founders.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Vague Freelancer Pitch)',
              copy: 'Looking for a passionate UX/UI designer? I create stunning digital experiences that elevate your brand to the next level. DM me for rates!',
              analysis:
                'Sounds like 10,000 generic portfolios. Forces the busy founder to figure out what you actually fix and why it drives revenue.',
            },
            {
              tier: 'good',
              label: 'Good Example (Sharp Productised B2B Offer)',
              copy: 'SaaS founders: getting trial sign-ups who drop off before activating? I redesign your 5-step onboarding flow in 10 business days, fixed $2,400 sprint, Figma-ready for your engineers, zero hourly billing surprises. Review 3 before/after onboarding breakdowns before booking.',
              analysis:
                'Calls out an exact SaaS revenue leak, states fixed scope/timeline/price upfront, removes hourly-billing fear, and offers proof before a call.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Compare how B2C vs. B2B frames the same underlying category (task/productivity software):',
          ],
          scenarios: [
            {
              context: 'B2C Solo Planner vs. B2B Team Workflow SaaS',
              situation:
                'B2C sells personal peace of mind ("Finish work by 5:30 PM without carrying mental to-do lists into dinner"). B2B sells cross-team accountability and risk reduction ("See which client deliverables are blocked before Friday’s status call, SOC-2 compliant with SSO included").',
              application:
                'B2C speaks to individual relief; B2B speaks to team visibility, security compliance, and manager reputation.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these B2B and service-ad mistakes:',
          ],
          bullets: [
            'Using buzzword soup ("holistic growth partner," "next-gen digital transformation") instead of plain deliverables.',
            'Asking cold executives to "Buy Now" or "Book a 60-minute sales call" with zero sample proof first.',
            'Hiding who the service is actually for, attracting unqualified tiny-budget leads.',
            'Forgetting implementation/switching friction ("how long will onboarding take my team?").',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write B2B-ready ads for two distinct models (such as SaaS vs. Agency/Freelancer) and translate a B2C emotional angle into a B2B risk/ROI argument.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-9-2-decision',
          type: 'decision-model',
          title: 'B2B vs. B2C Ad Calibration Model',
          caption: 'Adjust copy tone, proof requirements, and CTA commitment when switching between B2C and B2B.',
          textSummary:
            'B2C ads optimise for immediate personal desire and fast checkout, while B2B ads optimise for operational clarity, team risk reduction, and diagnostic next steps.',
          decisionQuestion: 'How must the ad argument shift for a B2B buying committee vs. a B2C individual?',
          decisionRule: 'Always match proof depth and CTA friction to who pays and how many people must approve.',
          factors: [
            {
              id: 'bf1',
              name: 'Primary Motivation',
              questionToAsk: 'Is this personal comfort/identity or operational ROI/risk?',
              strongSignal: 'B2B names time, margin, compliance, or team friction',
              weakSignal: 'B2B uses fluffy personal-happiness slogans',
            },
            {
              id: 'bf2',
              name: 'Proof Standard',
              questionToAsk: 'Does the proof satisfy a skeptical manager or CFO?',
              strongSignal: 'Architecture details, security fit, realistic workflow before/after',
              weakSignal: 'Emoji-heavy hype or vague 5-star claims',
            },
            {
              id: 'bf3',
              name: 'CTA Friction',
              questionToAsk: 'What is the lightest valuable next step?',
              strongSignal: 'Sample audit, sandbox trial, or 15-min scope check',
              weakSignal: 'Hard push to a $5,000 checkout or 60-min pitch',
            },
          ],
        },
        {
          id: 'vb-ad-9-2-before-after',
          type: 'before-after',
          title: 'De-Buzzwording a Tech Services / Agency Ad',
          caption: 'Replacing hollow corporate jargon with concrete operational scope.',
          textSummary:
            'Cutting buzzwords in favor of exact audience callouts, concrete deliverables, and low-friction CTAs immediately sharpens B2B ad relevance.',
          context: 'LinkedIn ad for a B2B Marketing Agency / Tech Consultancy',
          before: {
            label: 'Buzzword Soup',
            content: 'We empower forward-thinking enterprises with bespoke omnichannel growth engines and cutting-edge AI optimisation. Partner with us today!',
            notes: ['Zero clarity on what is actually delivered', 'Indistinguishable from spam inbox pitches'],
          },
          after: {
            label: 'Concrete Scope & Diagnostic CTA',
            content: 'B2B SaaS teams spending $15k+/month on LinkedIn Ads with flat demo volume: we rebuild your landing-page message match and qualification sequence in 21 days, month-to-month, no annual lock-in. Request a 5-minute Loom teardown of your current funnel.',
            notes: ['Filters by exact spend and stage', 'States timeline, terms, and zero-pressure diagnostic CTA'],
          },
        },
      ],
      assignment: {
        id: 'assign-ad-9-2',
        title: 'SaaS, Agency/Freelancer & B2B-vs-B2C Adaptation',
        instructions:
          'Write: (1) a SaaS ad targeting operations leads (Hook, Body addressing setup/switching friction, Headline, Trial/Sandbox CTA), (2) a Freelancer OR Tech Services ad packaged as a clear fixed-scope sprint (no buzzwords), and (3) a short comparison note explaining how your B2B proof and CTA differ from a B2C consumer ad.',
        deliverables: [
          'SaaS B2B ad (full anatomy)',
          'Freelancer or Tech Services ad with concrete scope & diagnostic CTA',
          'B2B vs. B2C adaptation note (3–4 sentences)',
        ],
        minWords: 180,
        rubric: [
          {
            criterion: 'Zero-Buzzword Clarity',
            weight: 35,
            description: 'Copy states concrete problems, deliverables, and timelines in plain English.',
          },
          {
            criterion: 'B2B Risk & Friction Reduction',
            weight: 30,
            description: 'Addresses implementation, lock-in, or stakeholder skepticism effectively.',
          },
          {
            criterion: 'Diagnostic CTA Quality',
            weight: 20,
            description: 'Offers an appealing, low-pressure first step rather than pushing prematurely.',
          },
          {
            criterion: 'B2B vs. B2C Reasoning',
            weight: 15,
            description: 'Articulates clearly how buying dynamics shaped the copy.',
          },
        ],
      },
    },
  ],
};
