import type { Module } from '../../types.ts';

export const module03: Module = {
  slug: 'content-writing-mastery',
  moduleNumber: 3,
  title: 'Content Writing Mastery',
  description:
    'Master all six pillars of non-sales content writing: Educational & How-To guides, Informational & Data-Driven analysis, Inspirational & Transformation stories, Problem-Solving guides, Entertainment/Humour/Engagement, and Authority & Thought Leadership.',
  simulation: {
    id: 'sim-c2-m3',
    title: 'The Multi-Format Content Desk: Four Modes, One Core Subject',
    personaRole: 'Senior Editorial Lead at an Independent Finance Publication',
    scenarioBrief:
      'Your readers are self-employed designers and consultants struggling with irregular monthly income. You need to tackle one subject, "managing cash flow between client payouts", across distinct content modes without sounding repetitive or salesy.',
    constraints: [
      'Write genuinely distinct openings and structures for each mode, do not just swap headings.',
      'Zero invented financial statistics.',
      'Teach clearly without lecturing.',
    ],
    stages: [
      {
        id: 'sim-c2-m3-s1',
        stageTitle: 'Stage 1: Educational How-To vs. Problem-Solving Troubleshooting',
        situation:
          'You need two short outlines: (A) a beginner-friendly How-To Guide for setting up a two-account cash buffer, and (B) a Mistake/Troubleshooting piece for freelancers who already have a savings buffer yet still panic in slow months.',
        prompt:
          'Draft the working headline, opening hook (2–3 sentences), and 4-section outline for BOTH Piece A (Educational) and Piece B (Problem-Solving).',
        selfCheckPoints: [
          'Does Piece A teach sequential setup steps cleanly from prerequisites to verification?',
          'Does Piece B diagnose why an existing setup breaks under stress rather than repeating beginner basics?',
          'Are the two openings distinct in tone and reader awareness?',
        ],
        debriefNote:
          'Notice the difference: Educational writing moves chronologically from "here is how to build X," while Problem-Solving writing diagnoses friction inside an imperfect reality ("why X still breaks when two clients pay late"). Separating these prevents repetitive "101" articles.',
      },
      {
        id: 'sim-c2-m3-s2',
        stageTitle: 'Stage 2: Authority Commentary vs. Relatable Engagement',
        situation:
          'Now translate the same cash-flow theme into (C) a contrarian Authority Commentary questioning traditional "save 6 months first" advice for variable earners, and (D) a relatable, lightly humorous observational post.',
        prompt:
          'Write the opening 70–90 words for Piece C (Authority) and Piece D (Observational/Engagement).',
        selfCheckPoints: [
          'Does Piece C state a nuanced, defensible argument with reasoning rather than empty outrage?',
          'Does Piece D capture a specific, recognizable human moment without turning cheesy?',
        ],
        debriefNote:
          'Authority writing earns respect through sharp framing and realistic boundaries ("6-month rigid targets paralyze beginners who need a 30-day smoothing bucket first"). Observational writing builds community warmth through lived recognition ("refreshing banking apps three times before coffee").',
      },
    ],
  },
  lessons: [
    {
      slug: 'educational-and-problem-solving-content',
      lessonNumber: '3.1',
      title: 'Educational & Problem-Solving Content: Explainers, Tutorials, Troubleshooting & Decision Guides',
      estimatedMinutes: 45,
      objectives: [
        'Structure explainers, step-by-step tutorials, beginner guides, and technical explanations clearly.',
        'Build pain-point-focused troubleshooting, mistake-based content, and decision-making guides.',
        'Avoid the "Curse of Knowledge" where experts skip steps beginners desperately need.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Educational and problem-solving content is the workhorse of useful writing. Whether you are writing a beginner explainer, a step-by-step tutorial, a troubleshooting checklist, a mistake-based warning, or a buyer’s decision guide, your success is measured by one question: Can the reader actually do or decide something better after finishing?',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Much online "educational" writing only gives readers the feeling of learning while leaving them stuck the moment they try applying it. When writers skip prerequisites, bury troubleshooting inside fluff, or hide hard trade-offs, readers abandon both the article and the brand.',
            'Mastery here makes you indispensable across blogs, help centers, newsletters, documentation, and product onboarding.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Choose the exact sub-format matching the reader’s mental task:',
          ],
          bullets: [
            'Explainers & Beginner Guides: Answer "What is this, how does it work, and why should I care?" using plain analogies before specialized terms.',
            'Tutorials & Step-by-Step How-Tos: Match prose order strictly to execution order, Prerequisites -> Numbered Actions (one action per step) -> Expected Output / Verification.',
            'Technical Explanations: Keep precision intact while clarifying cause-and-effect, constraints, and failure modes.',
            'Problem-Solving & Troubleshooting Guides: Organize by visible symptom ("If X happens -> likely cause -> exact fix"), mistake patterns, practical recommendations, and honest decision guides ("Choose Option A when... Choose Option B when...").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'The biggest enemy of educational writing is the Curse of Knowledge: once you understand something deeply, you forget what it felt like not to know step two. You write "Configure your DNS and deploy," leaving beginners stranded.',
            'Good teachers fight this by reducing extraneous cognitive load: breaking sequences into numbered chunks, stating what the screen or result should look like after each step, and placing warnings before the destructive action rather than after.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Combine What-Why-How (for conceptual explainers) with the Prerequisite-Action-Check Loop (for tutorials and troubleshooting):',
          ],
          bullets: [
            '1. Scope Promise: State immediately who this guide is for and what they will finish with.',
            '2. Prerequisites First: List tools, permissions, or baseline terms up front.',
            '3. Actionable Steps: Start every step with a clear imperative verb + brief "why" + concrete example.',
            '4. Friction Warnings: Call out the exact mistake people commonly make at step 3.',
            '5. Decision Matrix / Verification: Tell readers how to verify success, or how to pick between two valid paths.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four openings/steps for a guide on "How to Back Up Your Laptop Before Traveling":',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Vague Advice Disguised as Tutorial',
              copy: 'Backing up your data is critical in today’s digital landscape. Step 1: Choose a good backup solution. Step 2: Back up your important files regularly. Step 3: Stay protected on your trip.',
              analysis:
                'Zero actionable instruction. A reader finishes knowing no more than when they clicked.',
            },
            {
              tier: 'average',
              label: 'Average ,  Functional, Missing Edge Cases',
              copy: 'Plug in an external hard drive and turn on automatic backup in Settings. Wait until the progress bar finishes before unplugging. You can also use cloud storage for important folders.',
              analysis:
                'Covers basics, yet skips verification, size limits, and the difference between local drives and cloud sync.',
            },
            {
              tier: 'good',
              label: 'Good ,  Clear Prerequisites, Actions & Distinction',
              copy: 'Before packing: grab an external SSD (or verify your cloud storage has enough free space). Note that Dropbox or iCloud Drive sync deletions, they are not true offline archives unless version history is enabled. Run one full local copy overnight and verify two random folders open cleanly before boarding.',
              analysis:
                'Prevents a real beginner trap (confusing sync with backup) and builds in a concrete verification step.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Empathy, Decision Clarity & Troubleshooting Built In',
              copy: 'This 20-minute pre-flight check protects you if a bag goes missing or airport security drops your laptop. Pick one rule: keep one copy offline (an encrypted SSD left at home) plus your active cloud folder. Why? Cloud sync mirrors accidental deletions; an offline drive does not. Step 1: Check free space... Step 2: Run the copy and open three recent client files on the drive to confirm they are not corrupted shortcuts.',
              analysis:
                'Clarifies stakes without fearmongering, explains why the rule exists, and gives an unmistakable physical verification check.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how these formats appear across everyday professional writing:',
          ],
          scenarios: [
            {
              context: 'SaaS Help Blog',
              situation: 'Reducing repetitive support tickets around CSV imports.',
              application:
                'Write a symptom-based Troubleshooting Guide ("Row rejected? Check these 3 date formats") instead of a dense feature manual.',
            },
            {
              context: 'B2B Decision Guide',
              situation: 'Helping prospects pick between self-hosted vs. managed software.',
              application:
                'Build a transparent trade-off checklist showing honest conditions where neither option or the cheaper option wins.',
            },
            {
              context: 'Newsletter Tutorial',
              situation: 'Teaching readers a 5-minute editing trick.',
              application:
                'Use What-Why-How plus a single before/after micro-demo so readers can apply it before closing the email.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these recurring teaching errors:',
          ],
          bullets: [
            'Burying prerequisites inside Step 4 ("Oh, you will also need admin permissions").',
            'Combining three distinct actions inside one crowded paragraph step.',
            'Writing "decision guides" that dishonestly steer every reader toward one sponsored choice regardless of need.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 5-step Teaching Test before publishing any guide or tutorial:',
          ],
          checklist: [
            'Walk through your own steps literally, did you skip any "obvious" click or assumption?',
            'Check every step starts with a concrete action verb.',
            'Insert at least one "Common Pitfall / If this fails..." note at the trickiest stage.',
            'Translate every specialist term on first use.',
            'End with a clear Verification Check or Decision Rule.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your command of educational and problem-solving structures below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great educational writing respects where the beginner stands today, maps actions in true execution order, warns at friction points, and equips readers to verify results or make sound decisions independently.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m3-l1-tree',
          type: 'decision-tree',
          title: 'Choosing the Right Educational or Problem-Solving Format',
          caption:
            'Match the article structure to what the reader needs to accomplish right now.',
          textSummary:
            'Ask what the reader is stuck on: Does not understand the concept -> Explainer/Beginner Guide; Knows what to do, needs exact steps -> Step-by-Step Tutorial; Something broke or failed -> Troubleshooting/Mistake Guide; Choosing between options -> Decision Guide.',
          rootQuestion: 'What is the reader stuck on right now?',
          branches: [
            {
              id: 'br-concept',
              condition: 'Does not understand how the concept works yet',
              outcome: 'Explainer / Beginner Guide',
              recommendation: 'Use What-Why-How + everyday analogy before technical vocabulary.',
            },
            {
              id: 'br-steps',
              condition: 'Knows the goal, needs exact execution steps',
              outcome: 'Step-by-Step Tutorial',
              recommendation: 'List prerequisites upfront, one verb per step, verification check at end.',
            },
            {
              id: 'br-broken',
              condition: 'Already tried and hit an error or weak result',
              outcome: 'Troubleshooting / Mistake-Based Guide',
              recommendation: 'Lead with recognizable symptoms -> root cause -> targeted repair.',
            },
            {
              id: 'br-choice',
              condition: 'Weighing two or more paths or tools',
              outcome: 'Decision-Making Guide',
              recommendation: 'Give honest trade-offs and "Choose A if / Choose B if" rules.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m3-l1-1',
          question: 'What is the "Curse of Knowledge," and how does it ruin step-by-step tutorials?',
          selfCheckHint:
            'Experts forget what beginners do not know and silently skip prerequisites, edge cases, or intermediate steps.',
        },
        {
          id: 'kc-c2-m3-l1-2',
          question: 'Why should troubleshooting warnings sit before a risky step rather than at the bottom of an article?',
          selfCheckHint:
            'Think about execution order, readers act step-by-step and hit the mistake before reaching the footer.',
        },
        {
          id: 'kc-c2-m3-l1-3',
          question: 'What makes a Decision Guide trustworthy compared to a disguised sales pitch?',
          selfCheckHint:
            'Honest boundary conditions showing who should choose the alternative, or walk away.',
        },
      ],
      assignment: {
        id: 'assign-c2-m3-l1',
        title: 'Beginner Tutorial & Troubleshooting Pair',
        instructions:
          'Pick a practical skill you genuinely know how to do well (e.g., brewing pour-over coffee, cleaning a mechanical keyboard, organizing a monthly budget sheet, or setting up two-factor authentication). Write a 280–380 word Tutorial that includes: 1. Clear scope & prerequisites, 2. 4–5 numbered execution steps with brief "why" notes, 3. One explicit "Common Mistake / Troubleshooting Fix," and 4. A Verification Check showing how the reader knows they succeeded.',
        deliverables: [
          'Complete 280–380 word beginner-friendly tutorial',
          'Explicit prerequisites, numbered steps, troubleshooting callout, and verification check',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Beginner Accessibility & Zero Assumed Steps',
            weight: 35,
            description: 'Can someone with zero prior background follow every step cleanly without guessing?',
          },
          {
            criterion: 'Execution Order & Structural Clarity',
            weight: 30,
            description: 'Are prerequisites, verb-first steps, and verification ordered logically?',
          },
          {
            criterion: 'Troubleshooting Practicality',
            weight: 20,
            description: 'Does the mistake/fix warning catch a real, likely failure mode?',
          },
          {
            criterion: 'Prose Clarity & Natural Tone',
            weight: 15,
            description: 'Is the writing encouraging, concise, and free of filler?',
          },
        ],
      },
    },
    {
      slug: 'informational-and-data-driven-content',
      lessonNumber: '3.2',
      title: 'Informational Content: Industry Updates, Research Summaries, Reports & Trend Analysis',
      estimatedMinutes: 40,
      objectives: [
        'Write accurate, readable industry updates, news-based briefs, and resource articles.',
        'Summarize reports, studies, and data without cherry-picking or misstating causation.',
        'Distinguish genuine trend analysis from recycled press-release noise.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Informational content exists to bring reliable signal out of noisy reality. This includes industry updates, news-based briefings, research summaries, data-driven articles, market reports, trend analysis, and curated resource hubs.',
            'Unlike opinion essays or direct-response sales copy, informational writing earns trust first through accuracy, proportion, and clear synthesis.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Busy professionals drown in updates yet starve for clarity. Most "industry news" blogs merely rewrite press releases with zero context, or cherry-pick a dramatic chart without checking who funded the study or how small the sample was.',
            'A writer who can distill complex reports and breaking changes accurately, stating clearly what is known, what is uncertain, and who it actually affects, becomes a reader’s first stop.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every informational piece runs on three disciplined gears:',
          ],
          bullets: [
            'Inverted Pyramid Lead: Give the core development, verified finding, or answer in the opening lines before diving into background history.',
            'Methodological Context: Whenever summarizing a study or report, state who was measured, when, under what conditions, and what the findings do NOT prove.',
            'Reader Filtering: Translate raw updates into operational impact ("Who needs to act this month vs. who can safely ignore this?").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Human brains suffer from salience bias and headline illusions, we overweight dramatic anomalies ("100% surge!") and ignore base rates ("up from 2 cases to 4"). Responsible informational writers protect readers from false panic by anchoring percentages in real denominators and time horizons.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the 4-Part Informational Brief Structure across updates, summaries, and resource hubs:',
          ],
          bullets: [
            '1. Core Signal (What Changed / Was Found): Plain, unexaggerated facts with primary attribution.',
            '2. Scope & Caveats: Sample, constraints, exceptions, or who is excluded.',
            '3. Practical Impact: Concrete implications for the target reader’s workflow or decisions.',
            '4. Curated Resource Links / Next Checkpoints: Where to verify or go deeper.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four summaries of a real-style industry shift (major email providers enforcing DMARC and one-click unsubscribe requirements for bulk senders):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Panic Clickbait & Missing Facts',
              copy: 'Email marketing is officially broken! New tech rules mean most business emails will vanish into spam folders forever unless you buy an expensive new platform immediately.',
              analysis:
                'Exaggerates panic, omits what actually changed, and pushes fear without factual substance.',
            },
            {
              tier: 'average',
              label: 'Average ,  Dry Press Release Recap',
              copy: 'Major email providers announced updated sender requirements regarding SPF, DKIM, DMARC, and unsubscribe links. Businesses sending bulk messages are encouraged to review their DNS configuration.',
              analysis:
                'Factual, yet gives zero operational clarity on *who* qualifies as a bulk sender or what happens first.',
            },
            {
              tier: 'good',
              label: 'Good ,  Structured Signal + Audience Filter',
              copy: 'If your business sends promotional campaigns or bulk notifications, inbox providers now expect three basics: SPF/DKIM authentication, a published DMARC record, and visible one-click unsubscribe headers. Casual 1-to-1 personal emails are unaffected, but marketing teams should audit DNS records this week.',
              analysis:
                'Filters who cares vs. who does not, states exact technical items clearly, and gives calm next steps.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Inverted Pyramid + Caveats + Operational Checklist',
              copy: 'Bulk email senders face stricter inbox enforcement: missing DMARC records, broken one-click unsubscribe links, or elevated spam complaints now risk delivery throttling. Who this hits: teams sending high-volume marketing or automated alerts (small 1-to-1 replies remain outside bulk thresholds). Start with three verifiable checks: confirm domain alignment in your ESP, publish a basic `p=none` DMARC monitoring record first so valid mail isn’t blocked accidentally, and prune inactive subscribers.',
              analysis:
                'Leads with exact stakes, separates affected vs. unaffected readers, avoids fake panic numbers, and gives safe staged implementation advice.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Informational rigor powers distinct formats:',
          ],
          scenarios: [
            {
              context: 'Research Summary Article',
              situation: 'Distilling a 50-page public workplace report.',
              application:
                'Highlight 3 verified findings, note survey demographics/limits honestly, and distinguish correlation from causation.',
            },
            {
              context: 'Resource Directory / Hub',
              situation: 'Compiling tools or regulatory checklists for small clinics.',
              application:
                'Include brief "Best for / Limitation / Last verified date" notes next to every listed resource.',
            },
            {
              context: 'Quarterly Trend Report',
              situation: 'Separating durable shifts from temporary hype.',
              application:
                'Show multi-quarter patterns and counter-examples rather than treating one viral week as a permanent market law.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these common informational pitfalls:',
          ],
          bullets: [
            'Reporting relative changes without baseline numbers ("tripled" when moving from 1 to 3).',
            'Treating vendor-sponsored surveys as neutral independent science without noting sponsorship.',
            'Burying the actual news under 300 words of historical throat-clearing.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-point Informational Audit before publishing any news, data, or trend piece:',
          ],
          checklist: [
            'Confirm every number, date, and policy rule directly against the primary announcement or study.',
            'Put the core news/finding in paragraph one (Inverted Pyramid).',
            'State sample, scope, or affected audience boundaries explicitly.',
            'Check for causal overreach, replace "proves" with "suggests" or "associates with" where appropriate.',
            'Include a clear "Last verified / Source" attribution.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your ability to report data, updates, and trends responsibly below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Informational writing wins loyalty through accuracy, context, and restraint. Lead with verified signal, state caveats cleanly, and tell readers plainly whether, and how, a development affects them.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m3-l2-pyramid',
          type: 'hierarchy',
          title: 'The Inverted Pyramid + Context Model',
          caption:
            'Structure informational articles so busy readers get verified facts first and depth second.',
          textSummary:
            'Four descending layers: 1. Core Signal (verified fact/finding and who it affects), 2. Operational Context (dates, scope, caveats), 3. Evidence & Data Breakdown (primary attribution, methodology limits), 4. Deeper Resources & Next Steps.',
          levels: [
            {
              id: 'inv-1',
              rank: 1,
              label: '1. Core Signal (Lead)',
              description: 'Exact change or finding + who is affected in plain English.',
              items: ['Zero throat-clearing', 'Direct primary attribution'],
            },
            {
              id: 'inv-2',
              rank: 2,
              label: '2. Scope & Caveats',
              description: 'Clarify limits, timeframes, and who can ignore it.',
              items: ['Denominator / sample context', 'Correlation vs. causation check'],
            },
            {
              id: 'inv-3',
              rank: 3,
              label: '3. Supporting Detail & Mechanics',
              description: 'Break down the underlying components or report sections.',
              items: ['Sub-findings', 'Concrete examples'],
            },
            {
              id: 'inv-4',
              rank: 4,
              label: '4. Practical Actions & Reference Links',
              description: 'Clear checklist and primary source links.',
              items: ['Next steps', 'Verified documentation'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m3-l2-1',
          question: 'Why does leading with an Inverted Pyramid matter more in informational writing than in storytelling?',
          selfCheckHint:
            'Readers arrive seeking clarity and impact immediately, not suspenseful buildup.',
        },
        {
          id: 'kc-c2-m3-l2-2',
          question: 'What three methodological details should you check before summarizing any industry report or survey?',
          selfCheckHint:
            'Check sample size/who was surveyed, who funded/conducted it, and whether it measures opinions or actual behavior.',
        },
        {
          id: 'kc-c2-m3-l2-3',
          question: 'Why is stating "who this does NOT affect" valuable inside an industry update?',
          selfCheckHint:
            'Saves unaffected readers from false panic and builds credibility through precision.',
        },
      ],
      assignment: {
        id: 'assign-c2-m3-l2',
        title: 'Inverted-Pyramid Industry Briefing',
        instructions:
          'Choose a real, verifiable platform, workplace, or technology update you know accurately (or summarize an official public policy/product documentation page you actually inspect, do NOT invent stats). Write a 240–320 word Informational Briefing using the Inverted Pyramid + Context structure: Core Signal -> Who It Affects / Who It Doesn’t -> Verified Mechanics -> 3-Step Practical Action List.',
        deliverables: [
          '240–320 word informational briefing with named primary source',
          'Explicit scope/caveat sentence preventing misinterpretation',
        ],
        minWords: 240,
        rubric: [
          {
            criterion: 'Factual Accuracy & Attribution',
            weight: 35,
            description: 'Are all claims verified, restrained, and attributed cleanly without fabricated metrics?',
          },
          {
            criterion: 'Inverted Pyramid Structure',
            weight: 25,
            description: 'Does the opening paragraph deliver the core news and impact immediately?',
          },
          {
            criterion: 'Caveats & Audience Filtering',
            weight: 25,
            description: 'Does it clarify scope, boundaries, and who needs to act vs. ignore?',
          },
          {
            criterion: 'Readability & Conciseness',
            weight: 15,
            description: 'Is the briefing crisp, scannable, and free of sensationalism?',
          },
        ],
      },
    },
    {
      slug: 'inspirational-entertainment-and-engagement-content',
      lessonNumber: '3.3',
      title: 'Inspirational, Humorous, Observational & Community-Driven Content',
      estimatedMinutes: 40,
      objectives: [
        'Write grounded inspirational, career, and transformation content without hollow motivational clichés.',
        'Use observational humour, relatable details, and wit safely in business and editorial writing.',
        'Craft conversational, opinion-based, interactive, and community-driven posts that spark real discussion.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Not every piece of writing teaches a technical checklist or summarizes news. Some of the most shared, loyalty-building content inspires action, earns a genuine smile, or sparks real conversation inside a community.',
            'Here we examine motivational writing, personal development reflections, career and transformation stories, humorous and observational writing, and interactive or community-driven posts, without ever sounding corny, fake, or desperate for likes.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'AI struggles hardest with lived humanity: genuine vulnerability, wry timing, and tiny true observations ("the universal dread of typing \'Per my last email\'"). When writers try to fake inspiration or humour, they produce cringe-worthy platitudes ("Hustle in silence!").',
            'Mastering human resonance turns passive readers into loyal community members who actually look forward to your name in their feed or inbox.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Grounded Inspirational Content earns emotion through specificity and cost, not slogans. Show the exact doubt, embarrassing false start, or quiet decision behind a career shift or lesson from experience, never preach from a pedestal.',
            'Humour and Entertainment in professional writing rarely come from telling setup-punchline jokes. They come from Recognition (naming tiny absurdities everyone silently notices), Understatement, and Sharp Contrast between grand expectations and messy Tuesday reality.',
            'Community & Engagement Content succeeds when you invite real stories or nuanced choices ("Which constraint slows your team down more: unclear scope or slow approvals?") rather than cheap engagement bait ("Comment YES if you agree!").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'People share inspirational and relatable writing because of social identity and emotional validation: "Yes! Someone finally put that exact feeling into words."',
            'Generic motivational posters trigger psychological reactance, our brain detects manipulation when someone lectures us with unearned optimism. Honest reflection ("I nearly quit in month four because I misunderstood X") invites empathy and self-reflection instead.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Keep three clean patterns in your toolkit:',
          ],
          bullets: [
            'Grounded Reflection Arc (Inspiration / Career Lessons): Specific Turning Moment -> Honest Mistake or Fear -> Hard-Earned Shift -> Quiet Invitation (no preaching).',
            'The Rule of Three + Odd Detail (Humour / Observational): Set an expected pattern with two serious items, then break it with an absurdly true third detail.',
            'High-Signal Prompting (Interactive / Community Posts): Offer a concrete dilemma with two defensible sides and ask readers what worked in their specific context.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four takes on the exact same relatable theme: "Surviving Your First Year Freelancing."',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Hollow Motivational Clichés & Fake Energy',
              copy: 'Stop doubting yourself!! Every master was once a beginner!! Rise and grind today, champions, your breakthrough is right around the corner! Drop a 🔥 if you are ready!',
              analysis:
                'Pure poster-slogan noise. Zero lived experience, zero insight, and blatant engagement bait.',
            },
            {
              tier: 'average',
              label: 'Average ,  True, Yet Broad and Forgettable',
              copy: 'My first year freelancing was harder than I expected because finding clients takes patience. Do not give up if month one feels slow, things improve as your network grows.',
              analysis:
                'Polite and honest, yet abstract ("things improve", "takes patience") with nothing vivid to picture.',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Detail + Honest Vulnerability',
              copy: 'Nobody told me the hardest part of year one freelancing is not doing the client work, it is finishing a project on Wednesday afternoon and realizing your calendar for next Tuesday is completely blank. That quiet panic teaches you to market while you are busy.',
              analysis:
                'Immediate emotional recognition ("calendar for next Tuesday is blank") paired with a sharp, practical takeaway.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Observational Wit + Grounded Encouragement + Real Prompt',
              copy: 'Year one freelancing is 30% craft, 30% invoicing, and 40% staring at a silent inbox wondering if everyone in your industry simultaneously went on vacation. The turning point for me was not a mindset quote, it was tracking outreach on paper so quiet weeks felt like a solvable pipeline task, not a personal verdict. What surprised you most in your first year out on your own?',
              analysis:
                'Uses the Rule of Three for warm observational wit, avoids preachy slogans, gives a grounded practical shift, and closes with an open prompt readers genuinely want to answer.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Resonance content strengthens commercial ecosystems too:',
          ],
          scenarios: [
            {
              context: 'Founder LinkedIn Post',
              situation: 'Sharing a hard lesson from a botched product launch.',
              application:
                'Lead with the embarrassing assumption you got wrong, explain what customer reality taught you, and skip the fake victory spin.',
            },
            {
              context: 'Brand Newsletter',
              situation: 'Keeping readers loyal between product launches.',
              application:
                'Open with a wry two-sentence observation about your audience’s daily routine before sharing your curated resource.',
            },
            {
              context: 'Customer Community / Group',
              situation: 'Sparking peer-to-peer discussion.',
              application:
                'Ask trade-off questions ("Show us your messiest workspace habit that somehow works") rather than robotic polls.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these traps when aiming for warmth or wit:',
          ],
          bullets: [
            'Punching down: Humour that mocks customers or beginners destroys goodwill fast. Laugh with shared struggles or punch up at absurd systems.',
            'Humblebragging disguised as inspiration ("I was so exhausted turning down three six-figure offers...").',
            'Inventing dramatic setbacks that never happened just to farm sympathy.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Check every inspirational or engagement draft against this 5-point Humanity Test:',
          ],
          checklist: [
            'Cut every generic motivational phrase ("never give up", "believe in yourself") and replace it with a concrete scene or action.',
            'Verify the story or observation is 100% honest, no exaggerated stakes.',
            'Test humour aloud: does it punch with shared reality, never down at readers?',
            'Ensure the insight serves the reader’s life, not your own ego.',
            'If asking a community question, make sure you would genuinely enjoy answering it.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your instincts on authentic inspiration, observational wit, and community prompts.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'People connect with honest specifics, never plastic slogans. Ground your encouragement in real cost and detail, let humour grow from shared truth, and invite conversations worth having.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m3-l3-comparison',
          type: 'comparison-diagram',
          title: 'Manufactured Hype vs. Grounded Resonance',
          caption:
            'Why authentic detail outperforms generic motivational clichés and forced engagement bait.',
          textSummary:
            'Compares Manufactured Hype (abstract slogans, fake victory arcs, cheap comment bait) against Grounded Resonance (concrete turning points, shared everyday absurdity, honest trade-off questions).',
          leftLabel: 'Manufactured Hype (Weak)',
          rightLabel: 'Grounded Resonance (Strong)',
          rows: [
            {
              dimension: 'Inspiration Source',
              left: 'Abstract slogans ("Grind harder!")',
              right: 'Specific moment of doubt + practical shift',
              takeaway: 'Specifics carry emotion; slogans repel it.',
            },
            {
              dimension: 'Humour Method',
              left: 'Forced jokes or mocking beginners',
              right: 'Shared Tuesday truths & gentle understatement',
              takeaway: 'Recognition earns warmer smiles than puns.',
            },
            {
              dimension: 'Authority Posture',
              left: 'Preaching from a pedestal',
              right: 'Sharing scars and lessons as a peer',
              takeaway: 'Honest trade-offs build trust.',
            },
            {
              dimension: 'Community CTA',
              left: '"Drop 🔥 if you agree!"',
              right: 'Real dilemma or experience prompt',
              takeaway: 'Earn thoughtful replies, not empty taps.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m3-l3-1',
          question: 'Why do generic inspirational lines ("Believe in yourself!") fail to move experienced readers?',
          selfCheckHint:
            'Without concrete struggle, cost, or turning point, slogans feel unearned and manipulative.',
        },
        {
          id: 'kc-c2-m3-l3-2',
          question: 'What is the safest, sharpest source of humour in professional writing?',
          selfCheckHint:
            'Think about shared everyday absurdities, gentle understatement, and the Rule of Three rather than slapstick or punching down.',
        },
        {
          id: 'kc-c2-m3-l3-3',
          question: 'What separates a real community prompt from cheap engagement bait?',
          selfCheckHint:
            'Compare "Type YES!" with inviting genuine experiences, dilemmas, or trade-offs readers care to debate.',
        },
      ],
      assignment: {
        id: 'assign-c2-m3-l3',
        title: 'Grounded Lesson & Observational Community Post',
        instructions:
          'Write a 150–220 word LinkedIn or newsletter reflection built around a real professional mistake, awkward moment, or hard lesson you personally learned (no exaggerated drama). Include one touch of dry observational wit (e.g., Rule of Three or honest contrast), one practical insight readers can apply, and close with a genuine, non-gimmicky community question.',
        deliverables: [
          '150–220 word grounded reflection & observational post',
          'Self-check note confirming zero clichés and 100% factual honesty',
        ],
        minWords: 160,
        rubric: [
          {
            criterion: 'Specificity & Authenticity',
            weight: 35,
            description: 'Are concrete scenes and honest details used instead of motivational clichés?',
          },
          {
            criterion: 'Tone & Observational Craft',
            weight: 25,
            description: 'Does the wit/warmth feel natural and human without punching down or humblebragging?',
          },
          {
            criterion: 'Reader Value & Takeaway',
            weight: 25,
            description: 'Does the personal reflection convert cleanly into a useful insight for the reader?',
          },
          {
            criterion: 'Closing Engagement Prompt',
            weight: 15,
            description: 'Does the ending invite real discussion rather than cheap likes?',
          },
        ],
      },
    },
    {
      slug: 'authority-and-thought-leadership',
      lessonNumber: '3.4',
      title: 'Authority & Thought Leadership: Expert Commentary, Contrarian Opinions & Original Frameworks',
      estimatedMinutes: 45,
      objectives: [
        'Write expert commentary and industry perspectives that diagnose root causes rather than repeating chatter.',
        'Build contrarian arguments, strong theses, and conditional predictions that withstand scrutiny.',
        'Turn recurring field observations into genuinely useful original frameworks.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Anyone can repeat tips; thought leadership earns attention because it changes how smart peers interpret a problem. This lesson covers expert commentary, contrarian opinions, industry perspectives, strong arguments, conditional predictions, strategic insights, experience-based writing, and creating original frameworks.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'In an era flooded with polished AI summaries, "how-to" basics are cheap. What buyers, founders, and hiring managers actually pay for is judgment: knowing which rule applies today, which trend is hollow, and what second-order problem hits next quarter.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Authority writing adds an interpretive lens on top of facts:',
          ],
          bullets: [
            'Expert Commentary: Explain the invisible incentive or structural bottleneck behind a surface symptom.',
            'Contrarian Perspectives: Use Steelman-Then-Refute, state the best case for the popular rule first, then prove precisely where it breaks.',
            'Conditional Predictions: Avoid sweeping fortune-telling; map "If driver A continues while constraint B holds, expect shift C."',
            'Original Frameworks: Codify a repeating 3–4 part pattern from real experience into a clear diagnostic tool, not cute alliteration.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Intellectual restraint is the secret signal of true expertise. Beginners speak in absolutes ("Always do X, never do Y"); senior practitioners speak in conditions and trade-offs ("X works at 10 customers, breaks at 500 because..."). That calibration earns instant peer respect.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Combine these two authority-building tools:',
          ],
          bullets: [
            'The Signal -> Hidden Driver -> Strategic Shift Arc: Name what everyone sees -> reveal the structural incentive underneath -> propose the smarter move.',
            'Framework Stress-Test: Before naming an "original framework," ask: Does it help someone make a concrete decision faster, and are its categories mutually exclusive and genuinely useful?',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four responses to a common industry debate: "Should B2B agencies publish prices openly on their website?"',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Empty Loud Hot Take',
              copy: 'If you hide your pricing on your website, you are basically scamming prospects! Always show prices, no exceptions ever!',
              analysis:
                'Dogmatic, ignores real custom-enterprise contexts, and alienates thoughtful buyers.',
            },
            {
              tier: 'average',
              label: 'Average ,  Fence-Sitting Summary',
              copy: 'Showing pricing has pros and cons. It builds transparency, though custom projects vary. Businesses should test what works best for them.',
              analysis:
                'Technically fair, yet offers zero decisive guidance or insight.',
            },
            {
              tier: 'good',
              label: 'Good ,  Experience-Based Trade-Off',
              copy: 'Most agencies avoid listing prices because scopes vary, yet silence forces tire-kickers onto discovery calls. Even publishing realistic starting ranges ("Retainers begin at $4,500/month") filters mismatched leads without locking you into rigid fixed fees.',
              analysis:
                'Respects the real objection ("scopes vary") and offers a practical middle mechanism.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Steelman + Diagnostic Framework',
              copy: 'Hiding pricing makes sense in true custom engineering where two projects rarely share components. Elsewhere, "Contact us for a quote" usually masks fear of sticker shock, and burns hours on unqualified calls. Use the 3-Tier Price Anchor Rule: publish exact fees for productized audits, publish starting floors for custom retainers, and hide pricing only when variables genuinely span 10x.',
              analysis:
                'Steelmans when hiding prices works, names the real hidden friction, and delivers an immediately usable 3-condition framework.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Thought leadership works across key brand surfaces:',
          ],
          scenarios: [
            {
              context: 'Executive LinkedIn / Essay',
              situation: 'Positioning a consultancy against commoditized agencies.',
              application:
                'Write experience-based breakdowns showing how you diagnosed an edge case competitors missed.',
            },
            {
              context: 'Category Manifesto / About Page',
              situation: 'Explaining why your product was built differently.',
              application:
                'Critique the broken legacy assumption calmly (steelmanning why it used to work) before introducing your model.',
            },
            {
              context: 'Conference Talk / Whitepaper',
              situation: 'Teaching peers an operational system.',
              application:
                'Present a clean 3-to-4-part diagnostic framework backed by real failure modes.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid weakening your authority with these missteps:',
          ],
          bullets: [
            'Mistaking snark for insight.',
            'Inventing a forced 5-letter acronym where every letter is padded filler.',
            'Making grand predictions without naming the assumptions that could falsify them.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Pass every thought-leadership piece through this 5-point Authority Check:',
          ],
          checklist: [
            'Did I steelman the opposing view fairly before refuting it?',
            'Is my thesis anchored in real operational incentives or lived patterns?',
            'Did I state clear boundary conditions ("Works when X; fails when Y")?',
            'If I introduced a framework or prediction, is it diagnostic and falsifiable?',
            'Did I cut all hollow bravado so the logic carries the weight?',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review the principles separating real expertise from loud noise below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'True authority is calm, diagnostic, and honest about limits. Steelman smart opposing views, expose hidden incentives, and build frameworks that genuinely help readers decide, not buzzwords that merely decorate slides.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m3-l4-hierarchy',
          type: 'hierarchy',
          title: 'The Authority Content Ladder',
          caption:
            'Why calibrated judgment and original diagnostic models stand far above commodity tips.',
          textSummary:
            'Four levels: Top = Original Diagnostic Frameworks & Calibrated Judgment; Second = Contrarian Steelman Commentary; Third = Experience-Backed Perspectives; Bottom = Generic Commodity Tips.',
          levels: [
            {
              id: 'auth-4',
              rank: 1,
              label: 'Level 4: Original Frameworks & Conditional Judgment',
              description: 'Turns lived patterns into reusable decision rules with clear limits.',
              items: ['Diagnostic rules', 'Falsifiable scenarios'],
            },
            {
              id: 'auth-3',
              rank: 2,
              label: 'Level 3: Contrarian Steelman Commentary',
              description: 'Challenges flawed norms fairly after representing them at their best.',
              items: ['Root incentives', 'Boundary conditions'],
            },
            {
              id: 'auth-2',
              rank: 3,
              label: 'Level 2: Experience-Based Perspectives',
              description: 'Shares real trade-offs from practice rather than textbook theory.',
              items: ['Observed edge cases', 'Honest false starts'],
            },
            {
              id: 'auth-1',
              rank: 4,
              label: 'Level 1: Recycled Consensus Tips (Avoid)',
              description: 'Repeats "5 Tips for Better X" that anyone can prompt in 10 seconds.',
              items: ['Zero differentiation', 'Platitudes'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m3-l4-1',
          question: 'Why does "Steelman-Then-Refute" make contrarian writing far more persuasive than pure criticism?',
          selfCheckHint:
            'Readers who hold the popular view see you understand their logic first, lowering defensiveness before your pivot lands.',
        },
        {
          id: 'kc-c2-m3-l4-2',
          question: 'How should a senior writer frame predictions to preserve credibility?',
          selfCheckHint:
            'Express them conditionally ("If X persists while Y constrains Z...") rather than claiming certainty.',
        },
        {
          id: 'kc-c2-m3-l4-3',
          question: 'What makes a personal framework genuinely useful rather than mere marketing jargon?',
          selfCheckHint:
            'It clarifies trade-offs or guides an actual decision across clear conditions.',
        },
      ],
      assignment: {
        id: 'assign-c2-m3-l4',
        title: 'Contrarian Thought-Leadership Essay & Mini-Framework',
        instructions:
          'Choose one popular piece of advice in your field (or in marketing/productivity generally) that fails under real-world conditions. Write a 280–360 word Authority Piece that: 1. Steelmans why smart people follow the common rule, 2. Diagnoses the exact structural break or incentive mismatch, and 3. Proposes a simple 3-condition decision rule (your own mini-framework) showing when to apply vs. reject the rule.',
        deliverables: [
          '280–360 word structured thought-leadership essay',
          'Explicit 3-condition decision rule / mini-framework',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Fair Steelman & Nuance',
            weight: 30,
            description: 'Is the opposing/popular view represented honestly without strawmanning?',
          },
          {
            criterion: 'Depth of Diagnosis',
            weight: 30,
            description: 'Does the argument uncover a real structural cause or boundary condition?',
          },
          {
            criterion: 'Diagnostic Mini-Framework Utility',
            weight: 25,
            description: 'Is the 3-condition rule practical, memorable, and free of padded jargon?',
          },
          {
            criterion: 'Executive Prose & Tone',
            weight: 15,
            description: 'Is the voice authoritative, calm, and crisp?',
          },
        ],
      },
    },
  ],
};
