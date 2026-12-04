import type { Module } from '../../types.ts';

export const module04: Module = {
  slug: 'market-research-and-audience-intelligence',
  moduleNumber: 4,
  title: 'Market Research & Audience Intelligence',
  description:
    'Learn how to research any market independently using primary, secondary, observational, and ethnographic methods, while eliminating sampling and interview bias, sizing TAM/SAM/SOM bottom-up, mapping B2B buying committees, and segmenting customers by real motivation and unit economics.',
  simulation: {
    id: 'sim-m4-market-researcher',
    title: 'The Market Researcher & Segmenter',
    personaRole: 'Principal Market & Customer Intelligence Lead',
    scenarioBrief:
      'A workflow automation tool ("FlowPilot") currently serves 180 paying accounts across three very different segments: (1) solo Etsy/Shopify sellers, (2) 15-person marketing agencies, and (3) 80-person accounting firms. Growth has stalled because marketing speaks generically to "small businesses." Churn is 9%/month among solo sellers, 4%/month among agencies, and 1.2%/month among accounting firms.',
    constraints: [
      'Spot research biases in the founder’s past survey before relying on it.',
      'Calculate and compare segment attractiveness using LTV, CAC, retention, and buying-committee friction.',
      'Select ONE priority segment and justify why different customers buy the exact same software for entirely different reasons.',
    ],
    stages: [
      {
        id: 'sim-m4-stage-1',
        stageTitle: 'Stage 1: Detecting Research & Sampling Bias',
        situation:
          'The founder shows you a survey of 400 newsletter readers asking: "Would you pay for an AI dashboard that saves 5 hours a week?" 78% said "Yes!" Additionally, the founder mostly interviewed three friendly solo sellers on Twitter.',
        prompt:
          'Diagnose every research, sampling, interview, and leading-question bias in that survey, and design 4 unbiased primary research questions focused on past behaviour rather than hypothetical future promises.',
        selfCheckPoints: [
          'Did you flag the leading question ("saves 5 hours/week") and hypothetical willingness-to-pay bias?',
          'Did you identify sampling bias (newsletter readers and friendly Twitter contacts ≠ accounting firm partners)?',
          'Did your new interview questions ask about past actions, current spend, and real workflows?',
        ],
        debriefNote:
          'Hypothetical "Would you buy X?" questions with embedded benefits always produce false positives. Real primary research asks what buyers actually did last week, what tools they already pay for, and where workflows broke.',
      },
      {
        id: 'sim-m4-stage-2',
        stageTitle: 'Stage 2: Segment Economics (CAC, LTV, Retention & Buying Committees)',
        situation:
          'Data shows: Solo Sellers pay $29/mo, CAC = $110, monthly churn = 9% (~11-month avg life). Agencies pay $149/mo, CAC = $450, monthly churn = 4% (25-month avg life). Accounting Firms pay $490/mo, CAC = $1,800, monthly churn = 1.2% (~83-month avg life, though sales require both a Managing Partner and an IT/Compliance reviewer).',
        prompt:
          'Compare LTV:CAC and segment attractiveness across all three groups, and explain the B2B buying-committee dynamics you must respect if prioritising Accounting Firms vs Agencies.',
        selfCheckPoints: [
          'Did you calculate rough LTV (ARPU / monthly churn) vs CAC rather than picking the cheapest CAC?',
          'Did you factor in sales-cycle length and buying-committee complexity (Partner + Compliance vs Agency Founder)?',
        ],
        debriefNote:
          'Solo sellers look cheap to acquire ($110 CAC) yet yield only ~$319 gross LTV, barely surviving support costs. Agencies yield ~$3,725 LTV (8.3x CAC) with fast single-founder decisions. Accounting firms yield ~$40k+ LTV (~22x CAC) but demand security proof and multi-stakeholder alignment.',
      },
      {
        id: 'sim-m4-stage-3',
        stageTitle: 'Stage 3: Needs-Based Positioning & TAM/SAM/SOM',
        situation:
          'You must recommend which single segment FlowPilot should focus on for the next 6 months and sketch a credible bottom-up SOM target.',
        prompt:
          'Defend your chosen segment (Agencies or Accounting Firms), contrast why they buy the SAME product for totally different reasons than solo sellers, and outline a realistic bottom-up TAM -> SAM -> SOM plan.',
        selfCheckPoints: [
          'Did you clearly explain differing buying motivations across segments using the same software?',
          'Did you use bottom-up SOM math rather than vague industry percentages?',
        ],
        debriefNote:
          'Solo sellers buy FlowPilot to save personal evening time; agencies buy it to protect client retainer margins; accounting firms buy it for error reduction and audit compliance. Aligning messaging, proof, and pricing to one segment unlocks immediate clarity.',
      },
    ],
  },
  lessons: [
    {
      slug: 'primary-secondary-and-ethnographic-market-research',
      lessonNumber: '4.1',
      title: 'Primary, Secondary & Ethnographic Market Research',
      estimatedMinutes: 35,
      objectives: [
        'Distinguish primary vs secondary, qualitative vs quantitative, and exploratory, descriptive, and causal research.',
        'Choose appropriately between customer interviews, surveys, focus groups, observational research, and ethnography.',
        'Assess industry trends, competitive landscapes, market maturity, and market sophistication.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Before designing an offer, you need ground truth about how the market actually behaves, not how you wish it behaved. Market research is the structured gathering of clues from existing sources (secondary research) and directly from buyers in the wild (primary research).',
            'In this lesson, you will learn how qualitative, quantitative, observational, and ethnographic methods work together, and how to read market maturity and sophistication.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Skipping research forces you to guess what customers value, what words they use, and how crowded their inbox already is. Worse, entering a mature, high-sophistication market with a beginner-level promise ("Lose 10 pounds fast!") makes you sound naive and untrustworthy.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Every market researcher should distinguish these dimensions clearly:'],
          bullets: [
            'Primary vs Secondary Research: Primary = data you collect firsthand (interviews, live tests, direct observation). Secondary = existing reports, filings, public reviews, competitor pages, and industry benchmarks.',
            'Qualitative vs Quantitative Research: Qualitative explores the "why" and language behind behaviour (interviews, open-ended reviews, shadowing); Quantitative measures "how much" and "how often" (conversion data, retention cohorts, large surveys).',
            'Exploratory, Descriptive & Causal Research: Exploratory uncovers unknown pains; Descriptive maps current traits/segments; Causal tests whether changing X actually causes Y.',
            'Customer Interviews, Surveys & Focus Groups: 1-on-1 interviews dig deep into real stories; surveys measure structured patterns at scale; focus groups often suffer from group conformity and loud voices unless carefully moderated.',
            'Observational & Ethnographic Research: Watching what people actually do in their natural environment, recording screen workflows, watching shoppers in aisles, or shadowing clinic reception, because people frequently misreport their own habits.',
            'Market Maturity & Market Sophistication: Maturity reflects industry lifecycle (emerging, growing, mature, declining); Market Sophistication (a concept popularised by Eugene Schwartz) reflects how many competing promises buyers have already heard, moving from first-to-market simplicity to skepticism requiring distinct mechanisms.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Run research in a deliberate funnel: Start with Secondary Research (competitor messaging, pricing pages, 1–3 star public reviews, job listings) to understand expectations and vocabulary. Next, run Exploratory Qualitative Interviews and Observation (8–15 target buyers) to uncover motivations, barriers, and triggers. Finally, use Quantitative Surveys or Smoke Tests to verify how widespread those patterns are.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'What people say, what they think they do, and what they actually do are three different things. In focus groups or polite interviews, social desirability pushes people to sound rational and forward-looking. Observational and ethnographic clues cut through self-storytelling by capturing real friction in real time.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Eugene Schwartz’s 5 Stages of Market Sophistication: Stage 1 (Be First: state simple claim) -> Stage 2 (Enlarge Claim) -> Stage 3 (Introduce Unique Mechanism, how it works) -> Stage 4 (Amplify Mechanism) -> Stage 5 (Identification & Experience, when buyers are numb to claims).',
            '2) The Voice-of-Customer (VoC) Extraction Grid: Pull raw quotes into four columns: Desired Outcomes | Specific Pains | Trigger Events | Exact Words Used.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Applying research methods across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Checking why family members never use a new shared calendar board.',
              application:
                'Asking "Do you like the calendar?" gets polite "Sure." Observing their morning routine shows nobody walks near the hallway wall before leaving, moving it next to the coffee maker solves adoption.',
            },
            {
              context: 'Consumer Example',
              situation: 'A luggage brand researches business travellers.',
              application:
                'Ethnographic observation at airport security gates spots travellers frantically digging for laptops and chargers on the floor, inspiring an exterior quick-access tech pocket.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B project tool reads 200 G2/Capterra reviews of top competitors (Secondary VoC).',
              application:
                'Finds recurring complaints: "Great features, took 3 months for our team to adopt." That signals an opportunity for a pre-configured 48-hour setup offer.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A fintech startup entering a Stage 4–5 sophisticated market ("automated expense tracking").',
              application:
                'Instead of shouting "Save 10 hours a month!" (which buyers ignore after seeing 20 rivals say it), research identifies an underserved audit-reconciliation mechanism for multi-currency contractors.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Comparing shallow vs disciplined market research:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Echo-Chamber Validation)',
              copy: '"I posted a poll on my personal Instagram asking friends if they’d use a meal-planning app and 85% voted Yes!"',
              analysis:
                'Uses friends instead of target buyers, asks a hypothetical preference question, and captures zero behavioural evidence.',
            },
            {
              tier: 'average',
              label: 'Average Application (Competitor Copying)',
              copy: '"I looked at the top 3 competitors’ websites and listed all their features in a spreadsheet."',
              analysis:
                'Solid secondary baseline, yet reveals nothing about why customers still feel frustrated or leave competitors.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Triangulated Research)',
              copy: '"We analysed 150 competitor 2–3 star reviews to map unmet workflow gaps, shadowed 6 operations managers closing monthly books on screen-share, and built a VoC dictionary of their exact phrasing before drafting offer angles."',
              analysis:
                'Combines secondary review mining, observational ethnography, and structured VoC synthesis.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Before launching any offer, spend half a day doing "Digital Ethnography": audit 5 competitors’ positioning + pricing pages, read 50 critical customer reviews, and talk to 5–8 real buyers about the last time they tried to solve the problem. Never write copy before you have real customer quotes in front of you.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these research errors:'],
          bullets: [
            'Relying solely on secondary trend articles instead of talking to or observing actual buyers.',
            'Using focus groups to test pricing or personal insecurities where group pressure distorts answers.',
            'Ignoring market sophistication and repeating tired Stage-2 claims in a skeptical Stage-4 market.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The 4-Step Independent Market Research Loop:'],
          checklist: [
            '1. Secondary Baseline: Audit 5 competitors (pricing, guarantees, positioning, review complaints) + maturity/sophistication stage.',
            '2. Observational / Ethnographic Check: Watch real workflows, forums, or shopping behaviour.',
            '3. Exploratory Interviews: Conduct 8–12 non-leading past-behaviour interviews.',
            '4. Synthesise VoC Matrix: Group exact quotes by Pain, Trigger, Workaround, and Desired Outcome.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your command of market research methods:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Strong strategy combines what markets show publicly (secondary), what buyers do silently (observation), and why they act (qualitative interviews), calibrated to how mature and skeptical the market already is.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-1-research-matrix',
          type: 'comparison-diagram',
          title: 'Primary vs Secondary & Qualitative vs Quantitative Roles',
          caption: 'Each research mode answers a different strategic question.',
          textSummary:
            'Comparison diagram contrasting Exploratory/Qualitative methods (Interviews, Observation, Ethnography) against Quantitative/Descriptive/Causal methods (Surveys, Analytics, Experiments).',
          leftLabel: 'Qualitative / Exploratory ("Why & How")',
          rightLabel: 'Quantitative / Causal ("How Much & Whether")',
          rows: [
            {
              dimension: 'Core Purpose',
              left: 'Uncover hidden motives, workarounds, exact language, and unexpected friction.',
              right: 'Measure prevalence, segment size, price sensitivity, and causal lift.',
              takeaway: 'Use Qualitative first so you know WHAT to measure quantitatively.',
            },
            {
              dimension: 'Primary Tools',
              left: '1-on-1 past-behaviour interviews, user shadowing, ethnographic observation.',
              right: 'Structured surveys, cohort analytics, smoke tests, A/B pricing experiments.',
              takeaway: 'Never rely on a single method in isolation.',
            },
            {
              dimension: 'Secondary Sources',
              left: '1–3 star reviews, support forums, community threads, sales call notes.',
              right: 'Industry benchmarks, census/firmographic counts, search volume trends.',
              takeaway: 'Secondary guides focus; primary verifies reality.',
            },
            {
              dimension: 'Main Risk',
              left: 'Over-generalising from 3 vivid anecdotes or leading the interviewee.',
              right: 'Measuring the wrong question accurately with biased samples.',
              takeaway: 'Triangulate across both columns before committing.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-1-1',
          question: 'Why does observational or ethnographic research often reveal truths that interviews or surveys miss?',
          selfCheckHint: 'Consider unconscious habits and social desirability in self-reporting.',
        },
        {
          id: 'kc-4-1-2',
          question: 'How does Market Sophistication change the kind of claim an offer needs to make?',
          selfCheckHint: 'Compare Stage 1 ("first to promise") with Stage 3–4 ("skeptical buyers who heard every claim").',
        },
        {
          id: 'kc-4-1-3',
          question: 'When are focus groups risky for offer creation?',
          selfCheckHint: 'Think about conformity bias and dominant voices distorting genuine preferences.',
        },
      ],
      assignment: {
        id: 'assign-4-1',
        title: 'Secondary VoC Mining & Market Sophistication Audit',
        instructions:
          'Pick a real product or service category (e.g., project management SaaS, teeth aligners, local accounting, or fitness coaching). Conduct a structured secondary + observational audit using publicly visible reviews and competitor sites.',
        deliverables: [
          '1) Competitor snapshot across 4 real alternatives (core promise, pricing structure, positioning angle).',
          '2) VoC Matrix built from at least 15 real public customer complaints/praise snippets (broken into Pains, Workarounds, Desired Outcomes, Exact Language).',
          '3) Assessment of the market’s Maturity and Stage of Market Sophistication with evidence.',
          '4) 3 hypotheses worth testing in primary interviews next.',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: 'Voice-of-Customer Authenticity',
            weight: 30,
            description: 'Captures concrete buyer phrasing and workarounds rather than generic summaries.',
          },
          {
            criterion: 'Competitor & Sophistication Analysis',
            weight: 30,
            description: 'Accurately diagnoses how crowded and skeptical the category’s claims are.',
          },
          {
            criterion: 'Pattern Synthesis',
            weight: 25,
            description: 'Connects scattered reviews into clear strategic themes.',
          },
          {
            criterion: 'Follow-Up Hypothesis Quality',
            weight: 15,
            description: 'Proposes sharp questions for primary validation.',
          },
        ],
      },
    },
    {
      slug: 'avoiding-research-bias-sizing-markets-and-synthesis',
      lessonNumber: '4.2',
      title: 'Avoiding Research Bias, Sizing Markets & Synthesising Insights',
      estimatedMinutes: 35,
      objectives: [
        'Eliminate research bias, sampling bias, interview bias, and leading questions from primary research.',
        'Calculate TAM, SAM, and SOM rigorously using bottom-up logic and demand analysis.',
        'Validate and synthesise raw research notes into clear strategic decisions.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Bad research is worse than no research because it gives you false confidence. If you ask leading questions to the wrong sample of people, you will walk away convinced you have a winner, until launch day proves otherwise.',
            'Today you will learn how to spot and prevent sampling bias, interview bias, and leading questions, how to size markets cleanly with TAM, SAM, and SOM, and how to turn messy notes into validated insight.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Investors, executives, and smart founders immediately distrust inflated TAM slides and biased customer surveys. More importantly, your own capital and months of work depend on separating real demand from polite encouragement.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Master these research hygiene and market-sizing concepts:'],
          bullets: [
            'Sampling Bias: Surveying or interviewing people who are convenient (friends, Twitter followers, power users) rather than representative of your actual target buyers, or ignoring churned/non-buyers (survivorship bias).',
            'Interview Bias: Signalling what answer you hope to hear through tone, body language, pitching your idea mid-interview, or defending your product.',
            'Leading Questions: Questions that bake an assumption or flattering outcome inside ("Don’t you hate wasting hours on manual invoices?" or "How much would you love an AI assistant?").',
            'Research Validation & Synthesis: Cross-checking spoken claims against observed behaviour, clustering findings by frequency and intensity, and distinguishing outliers from core patterns.',
            'TAM (Total Addressable Market): Total annual revenue demand if 100% of every relevant buyer globally used the category.',
            'SAM (Serviceable Available Market): The slice of TAM your business model, geography, language, regulations, and product scope can actually serve.',
            'SOM (Serviceable Obtainable Market): The realistic share of SAM you can capture in 1–3 years given your channels, budget, team capacity, and competitive landscape.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'To interview without bias (inspired by Rob Fitzpatrick’s "The Mom Test" principles): never mention your idea in the first half of the conversation. Ask strictly about the buyer’s past reality: "Walk me through the last time you dealt with [X]," "What did you try?," "How much time or money did that cost?," and "What happened when you tried existing tools?"',
            'For TAM/SAM/SOM, build from the bottom up: Count verified buyers in your reachable niche (from directories, NAICS/industry registries, LinkedIn Sales Navigator, local maps) × realistic annual price. Narrow by geography/fit for SAM, then narrow by realistic channel reach and win rate for SOM.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Humans naturally seek social harmony: if an enthusiastic founder pitches their baby ("I quit my job to build this, what do you think?"), polite interviewees give supportive lies ("Sounds awesome, I’d totally buy that!"). Simultaneously, confirmation bias tempts the researcher to remember the two positive comments and dismiss eight lukewarm ones.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) The Past-Behaviour Interview Rule: Future hypotheticals ("Would you...?") = Low Signal. Past specific actions ("Last month I spent $400 on...") = High Signal.',
            '2) The Bottom-Up Market Sizing Funnel: Universe of Target Entities (TAM) -> Eligible & Reachable Fit (SAM) -> Realistic 12–36 Month Acquisition Capacity (SOM).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Bias control and market sizing across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Asking dinner guests "Was the new spicy pasta recipe good?"',
              application:
                'Polite bias guarantees "Yes, delicious!" Behavioural observation: three guests left half on their plates and reached for extra bread. Watch actions, not politeness.',
            },
            {
              context: 'Consumer Example',
              situation: 'A fitness studio polls only its 6 a.m. regular members about adding weekend classes.',
              application:
                'Sampling bias misses non-members and evening commuters who represent the actual growth opportunity.',
            },
            {
              context: 'Business Example',
              situation: 'A SaaS founder replaces "Would you pay $49/mo for automated compliance alerts?" with non-leading questions.',
              application:
                'Asks: "How did your team handle last quarter’s compliance audit? Who built the checklist, how many hours did it take, and what software budget did you approve?"',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'Sizing a B2B cybersecurity audit offer for independent US dental groups (5–20 clinics).',
              application:
                'TAM: all dental practices (~180k). SAM: ~8,500 mid-sized multi-site groups needing HIPAA/network audits at $4,500/yr (~$38M). SOM (Year 1–2): 1,200 directly reachable groups × 3% close rate = 36 clients = $162k–$324k realistic wedge.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare biased vs clean research questions and sizing:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Leading Question + Top-Down TAM)',
              copy: '"Wouldn’t you agree that manual HR spreadsheets are a nightmare and you’d happily pay $50/mo to automate them? Global HR tech is $35B, so our SOM is easily $35M."',
              analysis:
                'Forces agreement through loaded words, asks a hypothetical, and guesses SOM from an arbitrary percentage.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Open Question)',
              copy: '"What are your biggest challenges with HR spreadsheets right now?"',
              analysis:
                'Non-leading, which helps, yet still invites vague complaints unless followed up with specific past events and real spending.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Fact-Based Past Inquiry + Bottom-Up SOM)',
              copy: '"Walk me through the last payroll or onboarding cycle where a spreadsheet broke or caused rework. What did you do to fix it, and did you look for any paid tool? (Bottom-up SOM: 1,500 regional 20–100 person firms × 4% outbound/partner conversion = 60 accounts at $3,600/yr = $216k ARR)."',
              analysis:
                'Extracts verified operational pain and pairs it with grounded acquisition math.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Write a 6-question Non-Leading Interview Guide before every customer call, and highlight any question containing words like "would you," "usually," "love," or "hate", rewrite them into "When was the last time..." and "What did you actually spend/do?"',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Watch out for these errors:'],
          bullets: [
            'Pitching your solution during a discovery interview and calling the polite nods "validation."',
            'Interviewing only current fans while ignoring churned customers or prospects who chose a rival.',
            'Calculating SOM without checking whether your sales channel and budget can physically reach that many buyers.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Bias-Proof Synthesis & Sizing Checklist:'],
          checklist: [
            '1. Audit Sample: Did we include non-buyers, churned users, and unprompted target buyers?',
            '2. Scrub Questions: Zero leading adjectives, zero pitching, focus on past specific incidents.',
            '3. Separate Fact from Opinion in notes: tag [Observed Behaviour] vs [Hypothetical Claim].',
            '4. Build Bottom-Up TAM -> SAM -> SOM with verifiable unit counts and channel capacity.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify your ability to prevent bias and size markets cleanly:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Honest market intelligence comes from studying past behaviour among representative buyers and sizing your obtainable wedge from the bottom up, never from flattering leading questions or top-down fantasies.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-2-tam-sam-som',
          type: 'funnel',
          title: 'Bottom-Up Market Sizing & Reality Filter (TAM → SAM → SOM)',
          caption: 'Moving from theoretical category demand to a defensible, reachable 12–24 month commercial target.',
          textSummary:
            'Funnel showing TAM (Total Addressable Universe), SAM (Serviceable Fit after geography/model filters), and SOM (Obtainable Share grounded in channel reach and conversion capacity).',
          stages: [
            {
              id: 'tam',
              label: 'TAM ,  Total Addressable Market',
              audienceState: 'Every entity worldwide experiencing the broad category need',
              goal: 'Understand theoretical ceiling and long-term category scale',
              dropOffRisk: 'Mistaking TAM for an actual sales forecast',
              metricHint: 'Total category units × average annual spend',
            },
            {
              id: 'sam',
              label: 'SAM ,  Serviceable Available Market',
              audienceState: 'Buyers matching your exact language, regulations, budget tier, and product scope',
              goal: 'Define the genuine territory your current business model can serve',
              dropOffRisk: 'Ignoring compliance, language, or minimum-size exclusions',
              metricHint: 'Qualified reachable firms/consumers in active geographies',
            },
            {
              id: 'som',
              label: 'SOM ,  Serviceable Obtainable Market',
              audienceState: 'Buyers your team can realistically reach, educate, and close in 12–24 months',
              goal: 'Ground revenue targets in actual channel volume and close rates',
              dropOffRisk: 'Assuming 5% market share with zero distribution budget',
              metricHint: 'Channel reach × qualified rate × realistic close rate × ACV',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-2-1',
          question: 'Why do hypothetical questions ("Would you pay $30/month for this?") produce unreliable market research?',
          selfCheckHint: 'Think about politeness bias and zero-cost promises vs parting with real money.',
        },
        {
          id: 'kc-4-2-2',
          question: 'What is survivorship bias in customer research, and how do you fix it?',
          selfCheckHint: 'Consider interviewing only loyal active users vs churned users and lost deals.',
        },
        {
          id: 'kc-4-2-3',
          question: 'What differentiates SAM from SOM?',
          selfCheckHint: 'Look at theoretical model fit vs realistic channel reach, competition, and execution capacity.',
        },
      ],
      assignment: {
        id: 'assign-4-2',
        title: 'Bias-Scrubbed Interview Guide & Bottom-Up TAM/SAM/SOM Model',
        instructions:
          'Design a clean primary research interview guide and a bottom-up market sizing calculation for an offer concept of your choice.',
        deliverables: [
          '1) Identify 3 flawed, biased interview questions someone might ask, and rewrite each into a neutral, past-behaviour question.',
          '2) Complete 8-question unbiased interview guide plus sampling plan (who you must include to avoid survivorship/convenience bias).',
          '3) Bottom-up TAM, SAM, and 18-month SOM calculation showing explicit counts, assumptions, and channel constraints.',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: 'Question Neutrality & Past-Action Focus',
            weight: 35,
            description: 'Completely removes leading phrasing, pitching, and hypotheticals.',
          },
          {
            criterion: 'Sampling Bias Prevention',
            weight: 25,
            description: 'Includes skeptical prospects, non-buyers, or churned segments.',
          },
          {
            criterion: 'Bottom-Up Market Sizing Logic',
            weight: 25,
            description: 'Uses traceable unit counts and realistic channel capacity.',
          },
          {
            criterion: 'Clarity & Precision',
            weight: 15,
            description: 'Clean presentation with transparent assumptions.',
          },
        ],
      },
    },
    {
      slug: 'segmentation-personas-buying-committees-and-unit-economics',
      lessonNumber: '4.3',
      title: 'Segmentation, Personas, Buying Committees & Unit Economics',
      estimatedMinutes: 40,
      objectives: [
        'Segment markets across demographic, geographic, psychographic, behavioural, firmographic, needs-based, value-based, intent-based, and lifecycle lenses.',
        'Build practical Ideal Customer Profiles (ICPs) and Buyer Personas, and map B2B buying committees (users, champions, decision-makers, blockers).',
        'Prioritise segments by Customer Lifetime Value (LTV), Customer Acquisition Cost (CAC), retention, awareness, and sophistication.',
        'Explain why different customers purchase the exact same product for completely different reasons.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Calling everyone "small business owners" or "women 25–45" is not segmentation, it is demographic labelling that leaves your messaging blurry. Real segmentation groups buyers by how they think, what triggers them to act, what they value, and how profitable they are to serve.',
            'In this lesson, you will master all nine major segmentation lenses, practical ICPs and B2B buying committees, and the unit-economic math (CAC, LTV, retention) that determines which segment deserves your focus.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Two customers can buy the exact same notebook, CRM, or gym membership for completely different psychological and economic reasons. When you try to speak to both at once, your offer resonates deeply with neither, and worse, you may spend expensive ad budget acquiring low-retention segments that lose money.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Organise audience intelligence across these pillars:'],
          bullets: [
            'Nine Segmentation Lenses: Demographic (age, income, role), Geographic (region, city density), Psychographic (values, attitudes, lifestyle), Behavioural (usage rate, loyalty, buying habits), Firmographic (company size, industry, revenue), Needs-Based (specific problem solved), Value-Based (profitability/LTV tier), Intent-Based (active search or trigger readiness), and Lifecycle (prospect, new user, repeat, at-risk).',
            'Ideal Customer Profile (ICP) vs Buyer Persona: ICP defines the ideal account/company or buyer type with highest fit, retention, and margin; Buyer Personas capture the goals, fears, objections, and criteria of the real humans involved in choosing.',
            'B2B Buying Committees: In B2B sales, the End User, Internal Champion, Economic Decision-Maker (budget holder), Influencer, and Technical/Legal Blocker are often different people with conflicting fears.',
            'Audience Sophistication, Awareness & Maturity: How familiar the segment is with the problem, available solutions, and your category.',
            'Unit Economics of Segments: Customer Acquisition Cost (CAC = sales + marketing spend to win 1 customer), Customer Retention, and Customer Lifetime Value (LTV = gross margin earned per customer over their retention lifespan). Segment attractiveness requires healthy LTV:CAC plus fast payback.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Do not invent "Marketing Mary, 34, loves lattes" personas. Build Actionable Personas anchored in Needs, Intent, and Behaviour: what triggers their search, what existing habit they must break, what risk scares them most, and who else must approve the buy.',
            'Then overlay Value-Based Segmentation: compute rough LTV and CAC by cohort. Often 20% of customer segments generate 70%+ of net profit because they stay longer, need less hand-holding, and refer peers.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Why do different buyers buy the same product for totally different reasons? Because people buy outcomes and risk-relief tied to their own identity and incentives. A junior analyst buys an analytics tool to avoid looking slow in Monday meetings; a CFO buys the same tool to catch margin leaks before board review; a freelance consultant buys it to impress clients.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) STP Framework (Segmentation -> Targeting -> Positioning): Slice the market cleanly -> Score and select the most attractive segment(s) -> Tailor offer and message specifically to them.',
            '2) RFM Analysis (Recency, Frequency, Monetary): Behavioural segmentation of existing buyers to spot champions, loyalists, and high-value churn risks.',
            '3) B2B Buying Committee Map: List Champion | Economic Buyer | End User | Risk Blocker (Legal/IT/Finance), noting each person’s Win and Fear.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Segmentation and buying committees across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Two neighbours buy the exact same $1,200 electric bike.',
              application:
                'Buyer A (needs/intent): replaces a painful 45-minute car commute and parking fees. Buyer B (psychographic/identity): wants low-impact weekend trail rides with friends. Same bike, opposite value drivers.',
            },
            {
              context: 'Consumer Example',
              situation: 'A language learning app segments by Intent & Lifecycle rather than age.',
              application:
                'Casual hobbyists churn fast and stay on free tiers; upcoming international relocators have urgent deadlines and gladly pay for 90-day intensive coaching bundles.',
            },
            {
              context: 'Business Example',
              situation: 'A commercial cleaning company compares residential condos vs medical clinics.',
              application:
                'Condos negotiate aggressively on hourly price (low margin, high churn). Medical clinics need strict sanitisation compliance logs (high LTV, stable 24-month contracts).',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'Selling a $24,000/yr data governance platform into 300-person companies.',
              application:
                'The Data Lead (Champion) wants fewer broken pipelines; the VP Engineering (Decision-Maker) wants low integration lift; InfoSec (Blocker) wants SOC-2 proof. One generic pitch deck fails all three unless each role’s objection is explicitly addressed.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare generic vs strategic segmentation:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Fluff Demographic Persona)',
              copy: '"Our persona is ‘Tech Tim,’ aged 28–40, lives in a major city, drinks oat milk, and likes innovation."',
              analysis:
                'Includes irrelevant lifestyle trivia with zero link to problem urgency, buying triggers, willingness to pay, or unit economics.',
            },
            {
              tier: 'average',
              label: 'Average Application (Single-Dimension Firmographics)',
              copy: '"We target US SaaS companies with 10–50 employees."',
              analysis:
                'Useful starting boundary, yet mixes bootstrap profitable teams with VC-funded hyper-growth teams that buy very differently.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Needs + Intent + Economics + Committee)',
              copy: '"Priority ICP: Bootstrapped B2B SaaS firms ($1M–$5M ARR) experiencing >5% monthly churn after a recent pricing change. Economic Buyer: Founder; Champion: Head of CS. Expected LTV $14,400 vs $1,900 CAC, prioritised over early pre-revenue startups whose churn exceeds 15%/mo."',
              analysis:
                'Combines firmographic, intent-trigger, buying-committee, and LTV:CAC clarity.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Take your current or planned product and map TWO completely different buyer segments who could buy it. For each, write: Trigger Event, Primary Job, Top Fear, Key Influencer/Blocker, and Estimated LTV vs CAC. Notice how sharply your headline, proof, and pricing tier must shift between them.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these segmentation mistakes:'],
          bullets: [
            'Creating fictional "cute" personas with zero interview data or economic metrics.',
            'Trying to please 4 distinct segments on a single homepage.',
            'Ignoring B2B blockers (procurement, IT, finance) while pitching only the enthusiastic end user.',
            'Chasing high-volume, low-CAC segments whose rapid churn destroys LTV.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The STP + Unit-Economics Prioritisation Protocol:'],
          checklist: [
            '1. Slice candidates across Needs, Behavioural Intent, and Firmographic/Demographic fit.',
            '2. Map Buying Roles (Decision-Maker, Champion, User, Blocker).',
            '3. Estimate segment LTV (Margin × Lifespan) vs CAC + Payback Period.',
            '4. Score Segment Attractiveness (Urgency × Ability to Pay × Reachability × Defensibility).',
            '5. Pick ONE beachhead segment first; tailor offer, proof, and pricing strictly for them.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your audience intelligence and segmentation mastery:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Effective segmentation is not demographics for a slide deck, it is identifying which specific buyers experience urgent pain, how their buying committee decides, and whether their lifetime value comfortably funds acquiring and delighting them.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-4-3-buying-committee',
          type: 'relationship-diagram',
          title: 'B2B Buying Committee Dynamics & Segment Motivations',
          caption: 'Even when one champion loves your offer, invisible stakeholders can veto or stall the deal.',
          textSummary:
            'Network relationship diagram linking Economic Decision-Maker, Internal Champion, Daily End User, and Legal/IT Blocker around the Proposed Offer with distinct win criteria and fears.',
          pattern: 'hub-spoke',
          entities: [
            { id: 'offer', label: 'Proposed Offer', role: 'Core Solution & Terms', isPrimary: true },
            { id: 'champ', label: 'Internal Champion', role: 'Feels pain daily; pushes deal internally' },
            { id: 'econ', label: 'Economic Buyer', role: 'Approves budget; demands ROI & payback' },
            { id: 'user', label: 'End Users', role: 'Fear learning curve & extra busywork' },
            { id: 'block', label: 'Risk / Compliance Blocker', role: 'Legal, IT, Finance checking downside' },
          ],
          connections: [
            { from: 'champ', to: 'offer', label: 'Evaluates mechanism & fast win', direction: 'two-way' },
            { from: 'econ', to: 'offer', label: 'Judges LTV, margin impact & risk', direction: 'two-way' },
            { from: 'user', to: 'offer', label: 'Accepts or resists daily workflow', direction: 'two-way' },
            { from: 'block', to: 'offer', label: 'Audits privacy, contract & lock-in', direction: 'one-way' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-4-3-1',
          question: 'Why might two customers buy the exact same product for completely opposite reasons?',
          selfCheckHint: 'Consider differing needs, intent triggers, social status, and risk tolerances.',
        },
        {
          id: 'kc-4-3-2',
          question: 'What is the danger of choosing a segment purely because its Customer Acquisition Cost (CAC) is low?',
          selfCheckHint: 'Look at churn, support burden, and Lifetime Value (LTV).',
        },
        {
          id: 'kc-4-3-3',
          question: 'Who belongs in a typical B2B buying committee besides the primary user?',
          selfCheckHint: 'Think budget holder, champion, influencers, and compliance/security blockers.',
        },
      ],
      assignment: {
        id: 'assign-4-3',
        title: 'Multi-Segment Contrast, Buying Committee & LTV:CAC Prioritisation',
        instructions:
          'Take one real or realistic product/service and compare three distinct customer segments that could buy it. Build an actionable ICP, map the buying roles, and pick the winning beachhead using unit economics.',
        deliverables: [
          '1) Comparison of 3 distinct segments showing WHY each would buy the exact same offer for different reasons (using Needs, Intent, and Psychographic/Firmographic lenses).',
          '2) Buying Committee or Influencer map for your highest-value segment.',
          '3) Estimated LTV, CAC, retention assumptions, and Attractiveness Score across all 3 segments.',
          '4) Clear selection of #1 Priority Segment and explicit rejection rationale for the other two.',
        ],
        minWords: 340,
        rubric: [
          {
            criterion: 'Cross-Segment Motivational Contrast',
            weight: 30,
            description: 'Clearly demonstrates differing reasons for buying the same core product.',
          },
          {
            criterion: 'ICP & Buying Committee Depth',
            weight: 25,
            description: 'Identifies realistic decision-makers, influencers, and blockers.',
          },
          {
            criterion: 'Unit Economics & LTV:CAC Logic',
            weight: 25,
            description: 'Grounds prioritisation in plausible retention, margin, and acquisition cost math.',
          },
          {
            criterion: 'Strategic Focus',
            weight: 20,
            description: 'Commits decisively to one segment with clear messaging implications.',
          },
        ],
      },
    },
  ],
};
