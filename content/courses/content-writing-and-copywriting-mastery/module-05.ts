import type { Module } from '../../types.ts';

export const module05: Module = {
  slug: 'copywriting-frameworks-mastery',
  moduleNumber: 5,
  title: 'Copywriting & Persuasion Frameworks Mastery',
  description:
    'Understand, not merely memorize, classic copywriting frameworks, headline/hook structures, long-form architectures, content frameworks, and advanced persuasion systems, knowing when to use each, when NOT to, and how to stop sounding formulaic.',
  simulation: {
    id: 'sim-c2-m5',
    title: 'The Framework Diagnostician: Picking the Right Tool Without Sounding Robotic',
    personaRole: 'Lead Copy Director Reviewing Multi-Channel Campaign Drafts',
    scenarioBrief:
      'Three writers on your team forced the wrong frameworks onto three different assets: (1) a PAS ad that sounded absurdly dramatic for a $14 herbal tea tin, (2) a StoryBrand homepage script pasted onto an urgent SaaS password-reset alert, and (3) a long-form sales letter opening pushed at Most-Aware repeat buyers. You must diagnose and rebuild.',
    constraints: [
      'Refer directly to framework overlaps and selection rules.',
      'Write natural, un-robotic copy, never label the framework steps inside customer-facing prose.',
      'Do not invent framework origins or performance metrics.',
    ],
    stages: [
      {
        id: 'sim-c2-m5-s1',
        stageTitle: 'Stage 1: Diagnose the Framework Mismatches',
        situation:
          'Asset A: $14 chamomile tea using heavy PAS ("Your sleeplessness is ruining your career and relationships!"). Asset B: SaaS password-reset email using StoryBrand ("You are the hero on a quest..."). Asset C: Loyal existing customers getting a 1,200-word Problem-Promise-Proof-Proposal letter for a simple 20% renewal perk.',
        prompt:
          'For each asset (A, B, C), explain precisely why the chosen framework failed, and recommend the right framework or approach instead.',
        selfCheckPoints: [
          'Did you note PAS failed on Asset A because low-stakes sensory/aspirational goods break under melodrama (BAB or sensory storytelling fits better)?',
          'Did you flag Asset B as UX utility where clarity and speed supersede storytelling?',
          'Did you identify Asset C as Most-Aware buyers who need direct offer terms immediately?',
        ],
        debriefNote:
          'Frameworks are diagnostic lenses, not hammers for every nail. Knowing when NOT to use PAS, StoryBrand, or long-form sales letters separates independent copywriters from template addicts.',
      },
      {
        id: 'sim-c2-m5-s2',
        stageTitle: 'Stage 2: Execute One Natural, Un-Robotic Rewrite',
        situation:
          'Now rewrite Asset A (the $14 evening chamomile tea tin) using BAB (Before-After-Bridge) or Sensory Hook-Body-CTA without a shred of template stiffness.',
        prompt:
          'Write a natural 70–100 word product blurb or ad for the tea tin, followed by 2 sentences explaining how you avoided mechanical transitions.',
        selfCheckPoints: [
          'Does the copy read smoothly with zero exaggerated fear?',
          'Are Before, After, and Bridge felt naturally rather than mechanically labeled?',
        ],
        debriefNote:
          'When BAB is done well, readers experience calm contrast, a noisy late-night mind winding down into steam, quiet ceramic, and whole blossoms, without ever sensing a formula beneath the prose.',
      },
    ],
  },
  lessons: [
    {
      slug: 'classic-direct-response-frameworks-and-overlaps',
      lessonNumber: '5.1',
      title: 'Classic Copywriting Frameworks: AIDA, PAS, BAB, FAB, 4Ps, 4Us, QUEST, ACCA, PPPP, PASTOR & Star-Story-Solution',
      estimatedMinutes: 55,
      objectives: [
        'Explain the structure, psychology, and honest origin status of all 11 classic copywriting frameworks.',
        'Compare overlapping frameworks (e.g., PAS vs. BAB, AIDA vs. ACCA, PPPP vs. PASTOR) to pick the sharpest fit.',
        'Recognize when NOT to use a framework and how to mask structural seams naturally.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most writers learn copywriting acronyms like AIDA or PAS as fill-in-the-blank boxes, and end up producing stiff, predictable paragraphs readers smell a mile away. Worse, many articles invent fake histories or apply PAS blindly to every product.',
            'In this lesson, you will examine all 11 classic direct-response frameworks, not as rigid recipes, but as psychological sequences with clear strengths, overlaps, and danger zones. (Every framework is also documented with full examples and practice prompts in the Course Reference Library.)',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Understanding *why* AIDA works differently from ACCA or why BAB beats PAS in aspirational categories gives you strategic range. Instead of forcing every page into one pet formula, you select, or blend, the exact arc that fits the buyer’s awareness, risk level, and emotional temperature.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Think of classic frameworks across four functional families rather than 11 disconnected acronyms:',
          ],
          bullets: [
            'Attention-to-Action Arcs: **AIDA** (Attention-Interest-Desire-Action, attributed to E. St. Elmo Lewis in the late 1890s) leads emotionally from curiosity to desire; **ACCA** (Awareness-Comprehension-Conviction-Action) swaps emotional desire for rational understanding and logical belief, far stronger for B2B, medical, or technical buyers.',
            'Contrast & Pain-Relief Arcs: **PAS** (Problem-Agitate-Solve) sharpens felt pain before relieving it; **BAB** (Before-After-Bridge) contrasts current friction with a hopeful future without heavy negativity.',
            'Proof-Heavy Offer Arcs: **FAB** (Features-Advantages-Benefits) translates specs at the bullet level; **4Ps** (Picture-Promise-Prove-Push) pairs imagination with proof; **PPPP** (Problem-Promise-Proof-Proposal) makes commercial terms explicit for skeptics; **4Us** (Useful-Urgent-Unique-Ultra-Specific, popularized by Mark Ford / Michael Masterson) sharpens headlines and hooks rather than full body copy.',
            'Consultative & Story-Driven Arcs: **QUEST** (Qualify-Understand-Educate-Stimulate-Transition) filters and teaches thoughtful buyers first; **PASTOR** (Problem-Amplify-Story/Solution-Transformation-Offer-Response, created by Ray Edwards) and **Star-Story-Solution** weave human narrative into mid-to-long-form offers.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Why do these patterns keep working across decades? Because human decision-making still follows predictable mental checkpoints: filter relevance -> evaluate pain or aspiration -> verify whether the mechanism makes sense -> check proof -> reduce risk before acting.',
            'When frameworks fail, it is almost always because a writer followed the *labels* mechanically instead of honoring the *psychology*, for example, shouting catastrophic PAS agitation over a minor inconvenience, or rushing AIDA’s Desire step with zero proof.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use these crisp **Selection & Non-Use Rules** to distinguish overlapping frameworks:',
          ],
          bullets: [
            'PAS vs. BAB: Use PAS when delay hurts and the audience ignores an active problem; use BAB for positive lifestyle, creative, or aspirational upgrades where dwelling on fear ruins tone. Never use PAS on trauma-sensitive topics or cheerful impulse gifts.',
            'AIDA vs. ACCA: Use AIDA for consumer/warm products where desire drives clicks; use ACCA when buyers must explain *how it works* to a skeptical partner or committee.',
            '4Ps vs. PPPP vs. PASTOR: Use 4Ps for punchy mid-length sales blocks; use PPPP for concise skeptical offers needing transparent terms; use PASTOR for longer pages where story and transformation carry weight.',
            'QUEST vs. Star-Story-Solution: Use QUEST when qualifying and educating B2B prospects; use Star-Story-Solution when a relatable customer journey carries the persuasion.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Watch how the *exact same offer*, a compact travel espresso maker, changes under poor vs. fluent framework mastery:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Mechanical, Over-Dramatic PAS',
              copy: 'PROBLEM: Hotel coffee is disgusting! AGITATE: Are you tired of starting every business trip in total misery, ruining your mornings and sabotaging your big client meetings?! SOLVE: Buy TravelPress now!',
              analysis:
                'Feels cartoonishly fake, labels steps mechanically, and exaggerates hotel coffee into career ruin.',
            },
            {
              tier: 'average',
              label: 'Average ,  Stiff AIDA',
              copy: 'Attention: Love great espresso? Interest: Most travelers struggle to find good coffee on the road. Desire: TravelPress makes rich espresso anywhere with hot water and zero pods. Action: Order yours today.',
              analysis:
                'Polite and structured, yet predictable and lacking sensory detail or real differentiation.',
            },
            {
              tier: 'good',
              label: 'Good ,  Natural BAB (No Formula Seams)',
              copy: 'Six AM in an unfamiliar hotel shouldn’t mean choosing between burnt lobby drip and a 25-minute hunt for an open café. Imagine pulling a syrupy double shot right at your desk in two minutes, using hot water from the kettle and your own favorite beans. PocketPress packs smaller than a water bottle and brews clean crema anywhere.',
              analysis:
                'Smoothly contrasts current morning annoyance with a vivid sensory After, making the Bridge feel effortless.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Blended FAB + 4Ps Precision',
              copy: 'Skip the sad paper cup beside the hotel ice bucket. PocketPress uses a manual 18-bar piston, no batteries, chargers, or wasteful plastic pods, so hot kettle water and 18 grams of ground coffee turn into thick, nutty espresso before your shower cools down. Machined from stainless steel and backed by a 5-year gasket guarantee. Pack it for your next trip.',
              analysis:
                'Pictures the scene instantly, translates technical spec ("manual 18-bar piston") into practical freedom ("no batteries... or pods"), proves durability, and closes cleanly.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how classic frameworks map cleanly to real deliverables:',
          ],
          scenarios: [
            {
              context: 'B2B Compliance SaaS Page',
              situation: 'Selling to legal & IT reviewers.',
              application:
                'Use ACCA (Awareness -> Comprehension -> Conviction -> Action) so technical clarity earns rational sign-off.',
            },
            {
              context: 'Course Launch Email',
              situation: 'Converting warm newsletter readers.',
              application:
                'Use PASTOR or Star-Story-Solution to connect a relatable learner turning point to the exact offer terms.',
            },
            {
              context: 'E-Commerce Spec Section',
              situation: 'Explaining a backpack’s materials.',
              application:
                'Use FAB bullets so "1000D Cordura nylon" immediately translates into surviving airport baggage carousels.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid becoming a framework-dependent writer:',
          ],
          bullets: [
            'Leaving clunky transition clues ("That brings us to the solution...") that expose the skeleton.',
            'Using 4Us as a body structure (it is for headlines/bullets) or FAB as a brand manifesto.',
            'Forcing every sentence into rigid 1-sentence-per-letter boxes.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Follow this 5-step Framework Selection & Seam-Hiding Routine:',
          ],
          checklist: [
            'Diagnose audience awareness and emotional temperature *before* picking a framework.',
            'Pick the lightest framework that solves the persuasion job (or blend two naturally).',
            'Draft freely inside the structural beats without worrying about polish.',
            'Delete any mechanical signpost phrases during Line Editing so sections flow organically.',
            'Verify proof and offer clarity aren’t sacrificed for cute acronym symmetry.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your ability to choose between overlapping classic frameworks.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Frameworks are maps of human psychology, not paint-by-numbers templates. Choose PAS vs. BAB, AIDA vs. ACCA, or PASTOR vs. PPPP based on awareness and risk, and always polish away the seams.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m5-l1-decision',
          type: 'decision-tree',
          title: 'Classic Framework Overlap Selector',
          caption:
            'Decide quickly between overlapping frameworks based on tone, buyer logic, and copy length.',
          textSummary:
            'Branches by persuasion need: Short pain urgency -> PAS; Positive contrast -> BAB; Rational B2B clarity -> ACCA or QUEST; Emotional consumer arc -> AIDA or 4Ps; Longer story + offer -> PASTOR or Star-Story-Solution; Specs -> FAB; Headlines -> 4Us.',
          rootQuestion: 'What is the main persuasion challenge?',
          branches: [
            {
              id: 'cf-1',
              condition: 'Pain-driven urgency vs. positive aspiration (short/medium copy)',
              children: [
                {
                  id: 'cf-1a',
                  condition: 'Buyer ignores an active, costly friction',
                  outcome: 'Use PAS',
                  recommendation: 'Keep agitation honest; avoid for trauma or cheerful gifts.',
                },
                {
                  id: 'cf-1b',
                  condition: 'Buyer wants a calmer, better everyday state',
                  outcome: 'Use BAB',
                  recommendation: 'Lead with hopeful Before -> After contrast.',
                },
              ],
            },
            {
              id: 'cf-2',
              condition: 'Rational B2B skepticism vs. consumer desire',
              children: [
                {
                  id: 'cf-2a',
                  condition: 'Buyer must understand *how* it works & justify logically',
                  outcome: 'Use ACCA or QUEST',
                  recommendation: 'Prioritize comprehension, education, and proof.',
                },
                {
                  id: 'cf-2b',
                  condition: 'Consumer/warm impulse or lifestyle upgrade',
                  outcome: 'Use AIDA or 4Ps',
                  recommendation: 'Pair vivid Desire/Picture with crisp proof.',
                },
              ],
            },
            {
              id: 'cf-3',
              condition: 'Longer story-backed launch vs. tight skeptical terms',
              children: [
                {
                  id: 'cf-3a',
                  condition: 'Needs human narrative + transformation + full offer',
                  outcome: 'Use PASTOR or Star-Story-Solution',
                },
                {
                  id: 'cf-3b',
                  condition: 'Skeptical buyer wants crisp Promise + Proof + Terms fast',
                  outcome: 'Use PPPP',
                },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m5-l1-1',
          question: 'When should you choose ACCA instead of AIDA?',
          selfCheckHint:
            'Consider technical, regulated, or B2B offers where Comprehension and logical Conviction matter far more than emotional hype.',
        },
        {
          id: 'kc-c2-m5-l1-2',
          question: 'When should you specifically avoid using PAS?',
          selfCheckHint:
            'Think about aspirational luxury, positive celebration gifts, or trauma-sensitive subjects where heavy agitation feels manipulative or off-key.',
        },
        {
          id: 'kc-c2-m5-l1-3',
          question: 'How does the 4Us framework differ in role from FAB or PASTOR?',
          selfCheckHint:
            '4Us is a headline/hook/bullet diagnostic lens, FAB translates product specs, and PASTOR structures a complete sales narrative.',
        },
      ],
      assignment: {
        id: 'assign-c2-m5-l1',
        title: 'Dual-Framework Contrast & Seam Removal',
        instructions:
          'Pick ONE product or service (e.g., a quiet mechanical keyboard, a local bicycle tune-up service, or a meal-planning app). Write two 90–120 word pitches for it: Version 1 using **PAS** (for a frustrated pain-aware reader) and Version 2 using **BAB** or **ACCA** (explain which you chose and why). Do NOT label the framework steps inside the copy itself, make transitions completely natural. Add a 3-sentence note explaining which audience state each version serves better.',
        deliverables: [
          'Version 1: Natural 90–120 word PAS piece (unlabeled inside copy)',
          'Version 2: Natural 90–120 word BAB or ACCA piece (unlabeled inside copy)',
          '3-sentence comparison explaining when to deploy Version 1 vs. Version 2',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Distinct Psychological Execution',
            weight: 35,
            description: 'Do the two versions genuinely feel different in emotional arc rather than rearranged sentences?',
          },
          {
            criterion: 'Invisible Framework Seams',
            weight: 30,
            description: 'Does the prose read smoothly like human writing without mechanical formula clues?',
          },
          {
            criterion: 'Selection Reasoning',
            weight: 20,
            description: 'Does the 3-sentence note accurately match each framework to awareness/tone?',
          },
          {
            criterion: 'Specificity & Credibility',
            weight: 15,
            description: 'Are claims concrete, truthful, and free of melodrama?',
          },
        ],
      },
    },
    {
      slug: 'headline-hook-and-content-frameworks',
      lessonNumber: '5.2',
      title: 'Headline, Hook & Content Frameworks: 10 Hook Types and 11 Editorial Structures',
      estimatedMinutes: 50,
      objectives: [
        'Deploy all 10 major headline and hook archetypes accurately without clickbait.',
        'Select and structure 11 core content frameworks (listicles, how-tos, myth-vs-fact, mistake-based, comparisons, case studies, Claim-Evidence-Reasoning, etc.).',
        'Avoid mismatched headlines that promise one article and deliver another.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'David Ogilvy famously observed that far more people read the headline than read the body copy. If your headline or opening hook fails, the most carefully researched article or sales page dies unread.',
            'In this lesson, we unpack the 10 core headline/hook archetypes alongside 11 high-utility content writing structures so you never stare at a blank outline again.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'AI-generated headlines usually default to bland "Unlocking the Power of X" templates or breathless clickbait ("You Won’t Believe These 7 Hacks"). Real writers match headline mechanics precisely to reader intent, and then deliver an editorial structure inside the body that fulfills the headline’s exact promise.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Master the **10 Headline & Hook Archetypes**: (1) Curiosity-driven ("The quiet clause costing freelancers weeks of pay"), (2) Benefit-driven ("Cut invoicing time in half without changing accountants"), (3) Question ("Is your welcome email losing readers by paragraph two?"), (4) Contrarian ("Why daily posting often weakens B2B trust"), (5) Number-based ("6 line edits that sharpen weak intros"), (6) Problem-based ("Tired of status calls that solve nothing?"), (7) Outcome-driven ("Ship clean product docs in 45 minutes"), (8) News-style ("How new inbox rules change newsletter hygiene"), (9) Emotional hooks ("The 4 PM dread of a blank pipeline"), and (10) Story-based openings ("Three words on a bakery receipt changed how I write CTAs").',
            'Pair those openings with the **11 Core Content Structures**: Listicles, How-To structures, Myth vs. Fact, Mistake-based content, Step-by-step guides, Comparison frameworks, Case study structures, Educational storytelling, Opinion-Argument-Evidence, What-Why-How, and Claim-Evidence-Reasoning (CER).',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Every strong headline creates a miniature contract with the reader: it signals *who* this is for and *what reward* justifies the next 30 seconds. Breaking that contract, by writing a thrilling curiosity headline over a dull, obvious body, destroys long-term trust far faster than a low click-through rate.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **Headline-to-Body Contract Rule**:',
          ],
          bullets: [
            'Match Hook to Intent: Search queries favor Benefit, Number, or How-To clarity; social feeds favor Contrarian, Story, or Specific Curiosity.',
            'Pair the Right Body Engine: Contrarian hook -> Myth vs. Fact or Opinion-Argument-Evidence; Problem hook -> Mistake-Based or How-To; Comparison intent -> Structured Comparison; Proof intent -> Case Study or CER.',
            'Draft 10 Headlines Last (and First): Draft 3 working titles before writing to hold focus, then write 7–10 sharper variations *after* finishing the piece once you know your sharpest line.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four headline + structure pairings for an article teaching B2B teams how to write better product release notes:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Vague Headline + Disjointed Summary Body',
              copy: 'Headline: Mastering Release Notes in the Modern Era. Body: Release notes are important. Here are some random thoughts about communication and software.',
              analysis:
                'Broad, lifeless headline with zero promise, followed by rambling thoughts without a clear content structure.',
            },
            {
              tier: 'average',
              label: 'Average ,  Safe Number Headline + Shallow Listicle',
              copy: 'Headline: 5 Tips for Writing Release Notes. Body: 1. Keep them clear. 2. Mention new features. 3. Include screenshots...',
              analysis:
                'Clear enough, yet indistinguishable from generic templates and missing concrete examples.',
            },
            {
              tier: 'good',
              label: 'Good ,  Problem Headline + Mistake-Based Body',
              copy: 'Headline: Why Customers Ignore Your Product Release Notes (And 4 Fixes). Body: Diagnoses developer-jargon openers, buried benefits, and missing "who this helps" tags with concrete before/after edits.',
              analysis:
                'Speaks directly to an authentic frustration and uses a Mistake-Based structure where every problem gets a fix.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Contrarian/Curiosity Hook + Myth-vs-Fact & CER',
              copy: 'Headline: Stop Writing Release Notes Like Engineering Changelogs, Use This 3-Line Buyer Filter Instead. Body: Opens with a real ticket confusion story, contrasts Myth ("Users want every bug ID") vs. Fact ("Users want to know what changed in their Tuesday workflow"), and proves it via side-by-side rewrites.',
              analysis:
                'Earns immediate curiosity from product teams, avoids clickbait, and delivers an immediately usable 3-line structure inside a disciplined Myth-vs-Fact + CER spine.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how matching hook + content structure pays off across formats:',
          ],
          scenarios: [
            {
              context: 'Educational Blog',
              situation: 'Teaching beginners vs. intermediate readers.',
              application:
                'Beginners respond best to How-To / What-Why-How headlines; seasoned practitioners click Contrarian, Myth-vs-Fact, and Case Study hooks.',
            },
            {
              context: 'Newsletter Subject Line',
              situation: 'Competing in a crowded Tuesday inbox.',
              application:
                'Pair a specific Curiosity or Story-Opening subject line with an Anecdote -> Insight -> Bridge body.',
            },
            {
              context: 'Comparison Landing Article',
              situation: 'Capturing high-intent searchers.',
              application:
                'Use an honest Outcome/Comparison headline ("Notion vs. Linear for 10-Person Product Teams") backed by Structured Comparison criteria.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these recurring headline and structure errors:',
          ],
          bullets: [
            'Bait-and-switch curiosity ("The 1 secret changing marketing!" -> basic bullet list about posting consistently).',
            'Asking vague yes/no Question headlines ("Want to grow your business?"), almost everyone says yes silently and keeps scrolling.',
            'Picking a Listicle when a sequential Step-by-Step or Claim-Evidence-Reasoning flow is actually needed.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step Headline & Structure Pairing Workflow:',
          ],
          checklist: [
            'Write 10 candidate headlines across at least 4 different archetypes (Benefit, Contrarian, Number, Question/Story).',
            'Filter the top 2 using the 4Us (Useful, Urgent, Unique, Ultra-Specific).',
            'Select the single body content framework (How-To, Myth-vs-Fact, Mistake-Based, CER, Comparison, Case Study) that best fulfills that headline.',
            'Check the first 2 paragraphs: do they pay off the headline promise immediately without stalling?',
            'Re-read the headline after editing the body to verify 100% promise-delivery alignment.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your skill at pairing headline archetypes with content frameworks.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'A headline is a promise; the body framework is how you keep it. Draft multiple headline angles, pick the editorial structure that matches the reader’s task, and never break trust with empty clickbait.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m5-l2-matrix',
          type: 'matrix-grid',
          title: 'Headline Archetype to Content Structure Pairing Map',
          caption:
            'How strong openings connect cleanly to the right body framework.',
          textSummary:
            'Matrix showing best pairings across Search Intent vs. Feed/Inbox Discovery and Beginner vs. Practitioner depth.',
          xAxisLabel: 'Discovery Channel',
          yAxisLabel: 'Reader Depth',
          columns: ['Search & High Intent', 'Social Feed & Newsletter'],
          rows: ['Beginner / Task-Focused', 'Experienced / Analytical'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Benefit / Number + How-To',
              summary: '"How to Write Clean Product FAQs in 4 Steps"',
              action: 'Use Step-by-Step or What-Why-How body.',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Problem / Story + Mistake-Based',
              summary: '"The 3-line intro mistake costing new writers replies"',
              action: 'Use Mistake-Based or Educational Storytelling.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Outcome / Comparison + Structured Matrix',
              summary: '"PAS vs. BAB: Which fits SaaS onboarding?"',
              action: 'Use Structured Comparison or Case Study.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Contrarian / Curiosity + CER / Myth-vs-Fact',
              summary: '"Why shorter copy often lowers trust on high-ticket pages"',
              action: 'Use Myth vs. Fact or Claim-Evidence-Reasoning.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m5-l2-1',
          question: 'Why do yes/no Question headlines like "Do you want more customers?" usually fail?',
          selfCheckHint:
            'They trigger a trivial silent answer and offer no curiosity, specificity, or tension.',
        },
        {
          id: 'kc-c2-m5-l2-2',
          question: 'Why should writers draft 7–10 additional headline options *after* finishing the body draft?',
          selfCheckHint:
            'Drafting often reveals sharper contrasts, phrasing, or specifics in paragraph four that make far better headlines than your initial guess.',
        },
        {
          id: 'kc-c2-m5-l2-3',
          question: 'What is the difference between honest Specific Curiosity and cheap Clickbait?',
          selfCheckHint:
            'Specific Curiosity names the exact domain/tension and fulfills the promise rapidly in the body; clickbait exaggerates vaguely and disappoints.',
        },
      ],
      assignment: {
        id: 'assign-c2-m5-l2',
        title: '10-Headline Matrix & Matched Outline',
        instructions:
          'Pick ONE practical writing topic (e.g., "writing clearer job descriptions" or "fixing confusing checkout forms"). Write 10 distinct headlines, one for each of the 10 headline archetypes (Curiosity, Benefit, Question, Contrarian, Number, Problem, Outcome, News-style, Emotional, Story-opening). Then choose your single strongest headline, name the matching Content Framework (e.g., Myth vs. Fact, Mistake-Based, Step-by-Step, CER), and build a 5-section outline that fulfills the headline’s promise completely.',
        deliverables: [
          '10 labeled headlines covering all 10 archetypes',
          'Selected winner + chosen body content framework + 5-point outline with brief thesis notes',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Archetype Diversity & Craft',
            weight: 40,
            description: 'Are all 10 headlines genuinely distinct, specific, and free of clickbait?',
          },
          {
            criterion: 'Headline-to-Body Contract Alignment',
            weight: 30,
            description: 'Does the chosen content framework naturally deliver what the winning headline promises?',
          },
          {
            criterion: 'Outline Depth & Logic',
            weight: 20,
            description: 'Do the 5 sections progress logically with concrete substance?',
          },
          {
            criterion: 'Clarity & Conciseness',
            weight: 10,
            description: 'Are headlines crisp and scannable?',
          },
        ],
      },
    },
    {
      slug: 'long-form-copywriting-architectures',
      lessonNumber: '5.3',
      title: 'Long-Form Copywriting Structures: Sales Letters, Advertorials, Mechanism & Objection-Proof',
      estimatedMinutes: 50,
      objectives: [
        'Structure all 6 major long-form copywriting formats (sales letter, advertorial, problem-solution, story-selling, mechanism-based argument, objection-proof).',
        'Decide when long copy is essential versus when short copy wins.',
        'Maintain pacing, subhead scannability, and structural momentum across 1,500+ words.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Short copy works when the product is familiar, inexpensive, or urgent. The moment you sell a complex workflow, high-ticket service, unfamiliar mechanism, or significant habit change, readers need depth before trusting you.',
            'Here we examine the six long-form copywriting architectures, Sales Letters, Advertorials, Problem-Solution long-form, Story-Selling, Mechanism-Based Arguments, and Objection-Proof structures, and how to keep long pages riveting instead of exhausting.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'A persistent myth claims "nobody reads long copy anymore." In reality, nobody reads *boring, bloated* copy, whether it is 50 words or 3,000. High-consideration buyers read deeply when every paragraph answers a real question, resolves a doubt, or reveals how the product works.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Choose among the six long-form architectures based on traffic temperature and skepticism:',
          ],
          bullets: [
            '1. The Sales Letter Structure: Hook/Lead -> Problem & Failed Alternatives -> Big Idea & Solution -> Proof -> Offer Stack -> Guarantee -> P.S. Built for warm/launch audiences.',
            '2. The Advertorial Structure: Clear Disclosure -> Editorial Story/Investigation Hook -> Why Conventional Habits Fail -> Discovery/Mechanism -> Product Bridge -> Soft CTA. Built for cold native/social traffic.',
            '3. Problem-Solution Structure: Deep diagnostic breakdown of 3–4 interconnected symptoms -> Root Cause -> Unified Solution -> Proof & Action.',
            '4. Story-Selling Structure: Relatable Protagonist -> Escalating Obstacle -> Turning-Point Insight -> How the Product Solved It -> Invitation for Reader.',
            '5. Mechanism-Based Argument: Ideal for Stage 3–4 markets, proves *why* past attempts failed structurally before introducing *how* your unique mechanism bypasses that flaw.',
            '6. Objection-Proof Structure: Built for skeptical analytical buyers, systematically addresses every major doubt ("Too expensive," "Takes too long," "Won’t fit my stack") with hard evidence.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Long-form pages serve two different readers simultaneously on the same URL: **skimmers** (who read headlines, subheads, callouts, and bullets in 45 seconds) and **deep readers** (who inspect every argument and FAQ). Designing strong subheads that tell the entire story on their own satisfies both.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Follow the **Subhead Narrative Spine + Proof Rhythm** rule:',
          ],
          bullets: [
            'Subhead-Only Test: Read only your H2/H3 subheads from top to bottom. If a skimmer cannot grasp the problem, mechanism, proof, and offer from subheads alone, rewrite the subheads.',
            'Proof-Every-Screen Rule: Never run three screens of claims without concrete evidence (demo, quote, calculation, visual example, or logic check).',
            'Ethical Advertorial Rule: Always disclose sponsored/partner status clearly, editorial framing earns trust only when transparent.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four structural openings for a 1,500-word Mechanism-Based page selling a posture-supporting split mechanical keyboard:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Long Padding With Zero Architecture',
              copy: 'Welcome to our keyboard page! Typing is super important in the modern workplace. Here are 25 paragraphs about how much our founders love typing and why keyboards are neat...',
              analysis:
                'Confuses word count with persuasion. Self-indulgent, zero problem diagnosis, and zero mechanism.',
            },
            {
              tier: 'average',
              label: 'Average ,  Feature-Heavy Long Page',
              copy: 'Meet ErgoSplit Pro. Section 1: Aluminum case. Section 2: Hot-swappable switches. Section 3: Custom firmware...',
              analysis:
                'Informative for keyboard hobbyists, yet fails to persuade regular office workers why splitting a board solves shoulder/wrist strain.',
            },
            {
              tier: 'good',
              label: 'Good ,  Mechanism-Based Diagnosis Opening',
              copy: 'Standard keyboards force two wide shoulders to pinch inward toward a 12-inch rectangle, twisting your wrists outward all day. Splitting the keys into two movable halves lets your elbows hang naturally at shoulder width while keeping shortcuts familiar.',
              analysis:
                'Explains *why* standard keyboards hurt (root geometry) and introduces the mechanism cleanly before listing specs.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Subhead Spine + Mechanism + Objection Pre-Emption',
              copy: 'Subhead: Why "Ergonomic" Curved One-Piece Keyboards Still Twist Your Wrists. Body: Walks clearly through ulnar deviation in plain English, proves how a split halves geometry fixes shoulder pinch, pre-empts the learning-curve objection ("Standard staggered key layout, zero weird Dvorak re-learning required"), and transitions smoothly into a 30-day desk trial.',
              analysis:
                'Every section earns its length: subheads tell the whole logic, the mechanism feels undeniable, and the #1 buyer fear (re-learning to type) is neutralized immediately.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Pick the long-form architecture by business context:',
          ],
          scenarios: [
            {
              context: 'Cold Traffic Native Pre-Sell',
              situation: 'Introducing an unfamiliar posture or productivity category.',
              application:
                'Use an explicitly disclosed Advertorial opening with an investigation/discovery hook before linking to the offer.',
            },
            {
              context: 'B2B Annual Contract Page',
              situation: 'Selling a $5,000/yr platform.',
              application:
                'Blend Mechanism-Based Argument + Objection-Proof structure with transparent security, rollout timeline, and FAQ blocks.',
            },
            {
              context: 'Founder Cohort Launch',
              situation: 'Warm email list launching a workshop.',
              application:
                'Use Story-Selling or Sales Letter architecture with a clear P.S. summarizing deadline and guarantee.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these long-form pitfalls:',
          ],
          bullets: [
            'Writing vague teaser subheads ("Why We’re Different", "Step Into the Future") that tell skimmers nothing.',
            'Repeating the same 3 benefits six times just to stretch page height.',
            'Forgetting early and mid-page CTAs on long pages, most-ready buyers shouldn’t have to scroll 2,000 words just to find a link.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Build long-form copy from the skeleton outward:',
          ],
          checklist: [
            'Select the right long-form architecture for traffic awareness and price/risk.',
            'Draft the complete H2/H3 Subhead Spine first and verify skimmers get the full arc.',
            'Assign each section one job (Pain, Mechanism, Proof, Offer, Objection, Close), cut duplicates.',
            'Place concrete proof beside every bold claim.',
            'Read aloud after a break and delete any paragraph that repeats an earlier point without adding new proof.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review long-form architecture selection and subhead design.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Long copy works when length equals *answers, proof, and clarity*, never padding. Lead with the right architecture for buyer readiness, build an unmistakable subhead spine, and earn every extra paragraph.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m5-l3-arch',
          type: 'framework-diagram',
          title: 'Long-Form Copywriting Subhead Spine',
          caption:
            'How the six core sections interlock so skimmers and deep readers both convert comfortably.',
          textSummary:
            'Six-part pillar/layer layout: 1. Awareness-Matched Lead, 2. Root Problem & Failed Fixes, 3. Unique Mechanism, 4. Proof & Demonstrations, 5. Offer Stack & Risk Reversal, 6. Objection FAQs & Choice CTA.',
          frameworkName: 'Long-Form Conversion Spine',
          layout: 'layers',
          parts: [
            {
              id: 'lf-1',
              code: '01',
              label: 'Awareness-Matched Lead',
              purpose: 'Hook cold readers via story/pain or warm readers via direct promise.',
              promptQuestion: 'Why should this exact visitor read line two?',
            },
            {
              id: 'lf-2',
              code: '02',
              label: 'Root Cause & Failed Alternatives',
              purpose: 'Validate why past solutions didn’t stick without blaming the buyer.',
              promptQuestion: 'What flawed assumption kept them stuck?',
            },
            {
              id: 'lf-3',
              code: '03',
              label: 'Unique Mechanism & Solution',
              purpose: 'Explain the truthful, concrete *how* behind your product.',
              promptQuestion: 'What specific process or design changes the outcome?',
            },
            {
              id: 'lf-4',
              code: '04',
              label: 'Layered Proof',
              purpose: 'Show demos, real cases, credentials, and tangible details.',
              promptQuestion: 'Why believe this works outside marketing claims?',
            },
            {
              id: 'lf-5',
              code: '05',
              label: 'Offer, Price & Risk Reversal',
              purpose: 'Lay out exact deliverables, terms, and fair guarantee.',
              promptQuestion: 'How do you make saying yes safe and clear?',
            },
            {
              id: 'lf-6',
              code: '06',
              label: 'Objection FAQs & Final Choice CTA',
              purpose: 'Resolve remaining doubts and state one unmistakable action.',
              promptQuestion: 'What last hesitation stops a smart buyer at the button?',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m5-l3-1',
          question: 'When does long-form copy outperform short copy, and when does it backfire?',
          selfCheckHint:
            'High price, unfamiliar mechanisms, or heavy objections demand long copy; cheap, familiar, low-risk items or Most-Aware promos work better short.',
        },
        {
          id: 'kc-c2-m5-l3-2',
          question: 'What is the "Subhead-Only Test" on a long-form sales page?',
          selfCheckHint:
            'Reading only H2/H3 headings from top to bottom should reveal the complete problem, mechanism, proof, and offer arc for skimmers.',
        },
        {
          id: 'kc-c2-m5-l3-3',
          question: 'What ethical requirement separates a valid Advertorial from deceptive native advertising?',
          selfCheckHint:
            'Clear, honest disclosure ("Sponsored" / "Partner Content") paired with genuinely useful editorial framing.',
        },
      ],
      assignment: {
        id: 'assign-c2-m5-l3',
        title: 'Long-Form Subhead Spine & Mechanism Lead',
        instructions:
          'Design a 1,500-word–style sales page blueprint (using either Mechanism-Based Argument or Sales Letter structure) for an unfamiliar or high-consideration offer (e.g., a $600 home water filtration system, a $2,500 B2B onboarding audit, or a $250 language immersion cohort). Deliverables: 1. Complete 7-section Subhead Spine (written as real persuasive H2s, NOT generic labels like "Benefits"), and 2. Fully drafted Section 1 (Hook/Lead) + Section 3 (Unique Mechanism) totaling 220–300 words.',
        deliverables: [
          '7-section persuasive H2 Subhead Spine passing the Subhead-Only Test',
          'Full written draft of the Lead + Unique Mechanism sections (220–300 words)',
        ],
        minWords: 260,
        rubric: [
          {
            criterion: 'Subhead Spine Narrative Clarity',
            weight: 35,
            description: 'Do the 7 H2s alone communicate the problem, mechanism, proof, and offer cleanly?',
          },
          {
            criterion: 'Mechanism Credibility & Lead Fit',
            weight: 35,
            description: 'Does the drafted Lead hook smoothly and does the Mechanism clearly explain *how* it works without fake buzzwords?',
          },
          {
            criterion: 'Pacing & Scannability',
            weight: 15,
            description: 'Is the prose crisp, well-paced, and free of repetitive padding?',
          },
          {
            criterion: 'Ethical & Factual Discipline',
            weight: 15,
            description: 'Zero invented stats or deceptive promises.',
          },
        ],
      },
    },
    {
      slug: 'advanced-persuasion-systems-and-frameworks-as-tools',
      lessonNumber: '5.4',
      title: 'Advanced Persuasion Systems: Big Idea, Unique Mechanism, Rule of One, Reason Why, JTBD & StoryBrand',
      estimatedMinutes: 50,
      objectives: [
        'Synthesize advanced strategic frameworks: Big Idea, Unique Mechanism, Reason Why, Rule of One, Message-Market Match, JTBD, VoC, and StoryBrand.',
        'Distinguish strategic *thinking* models from tactical *copy* structures.',
        'Use frameworks as flexible diagnostic tools rather than creative crutches.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Acronyms like AIDA or PAS tell you how to arrange sentences on a page. Advanced persuasion frameworks, **The Big Idea**, **Unique Mechanism**, **Reason Why**, **Rule of One**, **Message-Market Match**, **Jobs to Be Done**, **Voice of Customer**, and **StoryBrand**, tell you *what core argument is worth putting on the page in the first place*.',
            'This lesson ties the entire Frameworks Library together and trains you to wield frameworks as diagnostic tools, never crutches.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Polishing weak strategy with a neat acronym just gives you well-formatted mediocrity. When a page lacks a clear Rule of One, an honest Reason Why, or Message-Market Match with the ad that sent the click, no amount of AIDA polish fixes conversion.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Group these eight strategic models by their exact job:',
          ],
          bullets: [
            'Focus & Spine: **Rule of One** (One reader, one core idea, one emotion/promise, one CTA) prevents committee bloat; **The Big Idea** (rooted in Ogilvy and direct-response craft) gives the piece one fresh, memorable thesis.',
            'Belief & Differentiation: **Unique Mechanism** shows *how* your solution delivers the result; **Reason Why** gives a candid explanation for every claim, offer, or discount ("Because we’re retiring last season’s dye batch"), which dramatically increases believability.',
            'Buyer Alignment: **Message-Market Match** ensures your headline echoes the exact expectation set by the ad, search query, or referral; **Jobs to Be Done (JTBD)** uncovers functional, emotional, and social progress plus Push/Pull/Anxiety/Habit; **Voice of Customer (VoC)** supplies real phrasing.',
            'Narrative Framing: **StoryBrand (SB7)** (Donald Miller) places the customer as protagonist and your company as the empathetic Guide offering a clear 3-step plan.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Why does adding a plain **Reason Why** work so reliably? Classic social psychology observations (such as Langer’s well-known copier-line compliance study, without overclaiming universal magic) and everyday human reasoning show people accept requests and offers far more readily when given a transparent, plausible reason, even a modest one.',
            'Similarly, **Rule of One** respects limited human attention: presenting three competing promises forces readers to compare options instead of acting.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the **Strategy-Before-Structure Rule**:',
          ],
          bullets: [
            'Layer 1 (Intelligence): VoC + JTBD + Schwartz Awareness/Sophistication.',
            'Layer 2 (Core Argument): Rule of One + Big Idea + Unique Mechanism + Reason Why + Message-Market Match.',
            'Layer 3 (Page Architecture): StoryBrand / PAS / ACCA / Long-Form Spine.',
            'The Crutch-Breaking Check: After drafting with a framework, strip away the headings and ask: "If I had never heard of this acronym, would a real buyer find this natural, fresh, and convincing?"',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'See how Layer 2 strategic tools transform an ordinary promotional email for a leather bag studio’s sample sale:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Multiple Competing Ideas + Zero Reason Why',
              copy: 'Spring Flash Sale! 30% off backpacks, wallets, AND luggage tags! Also read our new blog post and follow us on Instagram! Hurry!',
              analysis:
                'Violates Rule of One (four competing asks), gives zero Reason Why for the 30% discount (looks like inflated fake pricing), and sounds spammy.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clean Offer, Missing Big Idea or Reason Why',
              copy: 'Save 30% on select leather work totes this weekend. High-quality craftsmanship built to last for years. Shop the sale before Sunday.',
              analysis:
                'Decent Rule of One, yet forgets to explain *why* quality leather totes are suddenly 30% off, triggering slight skepticism.',
            },
            {
              tier: 'good',
              label: 'Good ,  Rule of One + Transparent Reason Why',
              copy: 'Once a year we clear out 42 workshop sample totes used for studio photography and leather-grain testing. Every stitch is identical to full-price bags, with minor natural hide marks, 30% off until these 42 pieces find desks.',
              analysis:
                'Rule of One focused strictly on sample totes; transparent Reason Why makes the discount trustworthy and scarcity genuinely real.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Big Idea + Reason Why + StoryBrand Clarity + Rule of One',
              copy: 'Headline: Perfection Is Overrated When Full-Grain Leather Ages Better Anyway. Body: Every bag in our studio starts stiff until someone carries it for six months, except our 42 photography samples, which already survived studio lighting and handling tests. Rather than shelf-storing them while our autumn run arrives, we’re offering them at 30% off with our lifetime stitch warranty intact. Pick your color before Sunday.',
              analysis:
                'Anchors on a memorable Big Idea ("already broken in"), delivers a believable Reason Why, keeps the buyer’s pride in focus, and points to one clean action.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Strategic frameworks unify multi-touch campaigns:',
          ],
          scenarios: [
            {
              context: 'Ad-to-Landing-Page Funnel',
              situation: 'Fixing high ad clicks with low page signups.',
              application:
                'Audit Message-Market Match: make sure the landing page H1 continues the exact promise and VoC wording from the ad.',
            },
            {
              context: 'Homepage Overhaul',
              situation: 'Founder-centric "About Us" hero.',
              application:
                'Run StoryBrand (customer as hero + 3-step plan) + Rule of One to recenter the page around one clear visitor transformation.',
            },
            {
              context: 'Promotional Campaign',
              situation: 'Running an annual discount without looking cheap.',
              application:
                'Anchor the whole campaign in an honest Reason Why (inventory transition, new version launch, workshop capacity).',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Beware these advanced traps:',
          ],
          bullets: [
            'Inventing a fake "Unique Mechanism™" buzzword for an ordinary commodity instead of finding the real process or care detail.',
            'Building a StoryBrand homepage so rigidly that it sounds identical to every other StoryBrand template site.',
            'Forgetting Message-Market Match between a specific Google search ad and a generic homepage.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Complete this 5-step Strategic Spine Brief before selecting any page template:',
          ],
          checklist: [
            'Rule of One: Define 1 target buyer, 1 core insight/promise, 1 primary emotion, 1 CTA.',
            'Message-Market Match: Write the exact thought/query/ad the reader just came from.',
            'Big Idea & Mechanism: State the fresh perspective and truthful *how* behind your promise.',
            'Reason Why: Write the honest reason behind every major claim, price, or urgency.',
            'Crutch Check: Ensure your chosen framework clarifies your thinking without forcing unnatural phrasing.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Verify how strategic persuasion layers guide framework execution.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Frameworks should sharpen your thinking, never replace it. Ground every campaign in VoC, JTBD, Rule of One, a clear Mechanism, and an honest Reason Why, then pick the structural format that serves the reader naturally.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m5-l4-hierarchy',
          type: 'hierarchy',
          title: 'The 3-Layer Persuasion Architecture (Tools, Not Crutches)',
          caption:
            'Why strategic frameworks must precede structural acronyms.',
          textSummary:
            'Three stacked layers: Layer 1 Audience Intelligence (VoC, JTBD, Schwartz Awareness & Sophistication), Layer 2 Strategic Core (Rule of One, Big Idea, Unique Mechanism, Reason Why, Message-Market Match), Layer 3 Page Execution (PAS, BAB, ACCA, StoryBrand, Long-Form Spine).',
          levels: [
            {
              id: 'l-1',
              rank: 1,
              label: 'Layer 1: Audience & Market Intelligence',
              description: 'Understand buyer reality before writing a word.',
              items: ['VoC Language Mining', 'JTBD Forces', 'Schwartz Awareness & Sophistication'],
            },
            {
              id: 'l-2',
              rank: 2,
              label: 'Layer 2: Strategic Core Argument',
              description: 'Lock one clear spine and believable proof.',
              items: ['Rule of One', 'Big Idea & Unique Mechanism', 'Reason Why & Message-Market Match'],
            },
            {
              id: 'l-3',
              rank: 3,
              label: 'Layer 3: Flexible Structural Execution',
              description: 'Shape sentences naturally for the channel.',
              items: ['PAS / BAB / AIDA / ACCA', 'StoryBrand / PASTOR / Long-Form'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m5-l4-1',
          question: 'How does the "Rule of One" prevent committee-written landing pages from failing?',
          selfCheckHint:
            'By forcing discipline around one reader, one core idea, one primary promise, and one clear CTA instead of pleasing everyone simultaneously.',
        },
        {
          id: 'kc-c2-m5-l4-2',
          question: 'Why does adding an honest "Reason Why" increase trust in promotional offers and discounts?',
          selfCheckHint:
            'Without a clear reason, discounts make buyers wonder whether regular prices were artificially inflated or quality dropped.',
        },
        {
          id: 'kc-c2-m5-l4-3',
          question: 'What is the danger of treating StoryBrand or PAS as a rigid template rather than a diagnostic tool?',
          selfCheckHint:
            'Every piece starts sounding formulaic and interchangeable, and you force a structure onto contexts where it hurts clarity.',
        },
      ],
      assignment: {
        id: 'assign-c2-m5-l4',
        title: 'Full 3-Layer Persuasion Brief & Copy Execution',
        instructions:
          'Choose ONE offer (e.g., an annual independent bookstore membership, a 4-week posture coaching studio pass, or a clean browser-tab manager). Build a compact 3-Layer Strategic Brief covering: Rule of One, Big Idea, truthful Unique Mechanism, honest Reason Why (for the offer/timing), and Message-Market Match note (naming what traffic source sends the click). Then write a 160–220 word landing section executing that strategy seamlessly without naming frameworks inside the copy.',
        deliverables: [
          'Completed Layer 2 Strategic Brief (Rule of One, Big Idea, Mechanism, Reason Why, Message Match)',
          '160–220 word seamless landing copy putting the brief into natural practice',
        ],
        minWords: 240,
        rubric: [
          {
            criterion: 'Strategic Coherence (Rule of One + Match)',
            weight: 35,
            description: 'Do all elements point cleanly to one reader, one Big Idea, and one CTA?',
          },
          {
            criterion: 'Mechanism & Reason Why Believability',
            weight: 30,
            description: 'Are the mechanism and offer rationale grounded in truth rather than buzzwords?',
          },
          {
            criterion: 'Natural, Un-Formulaic Copy Craft',
            weight: 25,
            description: 'Does the final copy sound unmistakably human and engaging?',
          },
          {
            criterion: 'Clarity & Self-Editing',
            weight: 10,
            description: 'Zero filler, smooth transitions, clear CTA.',
          },
        ],
      },
    },
  ],
};
