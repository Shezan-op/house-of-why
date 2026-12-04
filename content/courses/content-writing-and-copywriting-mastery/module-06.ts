import type { Module } from '../../types.ts';

export const module06: Module = {
  slug: 'storytelling-mastery',
  moduleNumber: 6,
  title: 'Storytelling Mastery',
  description:
    'Learn narrative craft that communicates ideas, builds trust, and persuades without fabricating or exaggerating reality: arcs, conflict, stakes, founder/brand/customer stories, scene setting, sensory details, metaphors, and micro-storytelling.',
  simulation: {
    id: 'sim-c2-m6',
    title: 'The Brand Storyteller: Turning an Ordinary Operational Moment Into Truthful Narrative',
    personaRole: 'Editorial Storyteller for an Independent Specialty Coffee Roaster',
    scenarioBrief:
      'The founder says: "We don’t have a dramatic rags-to-riches story. Last month we simply noticed customers throwing away half-empty bags because our grind-size instructions on the back label confused beginners, so we stayed late two nights rewriting the bag labels with plain brew icons." Your job is to turn this ordinary, honest moment into compelling brand storytelling without inventing drama.',
    constraints: [
      'Zero fabricated heroes, fake crisis stakes, or invented quotes.',
      'Use concrete scene, sensory details, conflict, and resolution.',
      'Must connect naturally to brand trust without sounding like a cheesy infomercial.',
    ],
    stages: [
      {
        id: 'sim-c2-m6-s1',
        stageTitle: 'Stage 1: Find the Real Conflict & Stakes Inside an Ordinary Event',
        situation:
          'A lazy writer would turn this into: "We overcame the brink of bankruptcy through passion!" Instead, identify the *real* small tension inside throwing away good beans because of bad label copy.',
        prompt:
          'Map the Three-Act Arc (Setup, Confrontation/Tension, Resolution) plus 3 true sensory or physical details you can include from a roastery/kitchen setting.',
        selfCheckPoints: [
          'Did you keep the conflict honest and proportional (wasted beans, embarrassed beginners blaming themselves instead of the label)?',
          'Did you avoid fake melodrama?',
          'Are your sensory details concrete (e.g., bitter smell, tiny 6-point label text, marker sketches on kraft bags)?',
        ],
        debriefNote:
          'Great brand stories rarely hinge on near-death drama. The real conflict here is subtle and deeply human: customers thought they were bad at making coffee, when the brand’s own jargon-heavy bag was actually failing them.',
      },
      {
        id: 'sim-c2-m6-s2',
        stageTitle: 'Stage 2: Write the Story-Based Newsletter or About-Section Draft',
        situation:
          'Now write the 150–200 word story for the brand’s newsletter or packaging insert.',
        prompt:
          'Write the complete 150–200 word story with an immediate scene hook, clear pacing, honest resolution, and a quiet, warm brand takeaway.',
        selfCheckPoints: [
          'Does sentence one drop the reader directly into a scene rather than "Let me tell you a story"?',
          'Is the pacing crisp with zero moralizing sermon at the end?',
          'Does the story build real affinity for how the roaster cares about customers?',
        ],
        debriefNote:
          'Notice how honest humility ("we realized our own back label was the problem") builds far deeper loyalty than bragging about roast awards, and keeps every word 100% truthful.',
      },
    ],
  },
  lessons: [
    {
      slug: 'narrative-arcs-conflict-stakes-and-tension',
      lessonNumber: '6.1',
      title: 'Storytelling Fundamentals: Narrative Arcs, Character, Conflict, Stakes, Tension & Pacing',
      estimatedMinutes: 45,
      objectives: [
        'Separate true storytelling (change under conflict) from flat chronological recaps ("and then... and then...").',
        'Design narrative arcs with clear character desire, obstacle, stakes, tension, curiosity, and resolution.',
        'Control pacing so stories earn every paragraph without dragging.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Many business writers confuse *listing events* ("In 2021 we launched, then in 2022 we hired three people, then in 2023 we grew") with *telling a story*. Chronology alone puts readers to sleep.',
            'A real story requires someone wanting something, hitting a meaningful obstacle, facing real stakes, and changing because of what happened. Here we learn the foundational mechanics of narrative arcs, conflict, tension, pacing, and satisfying resolution.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Facts inform; stories let readers *simulate an experience*. Whether you are opening a keynote, writing a case study, structuring a long-form sales letter, or making an abstract SaaS benefit stick, narrative structure carries emotional weight and long-term memory far better than bullet points alone.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every compelling narrative, from a 90-word anecdote to a 2,000-word customer profile, runs on five gears:',
          ],
          bullets: [
            'Character + Desire: A specific person (never "companies today") trying to achieve a concrete goal.',
            'Conflict / Friction: What blocks them, external hurdles, bad tools, hidden misconceptions, or internal hesitation.',
            'Stakes: What happens if they fail (wasted months, lost trust, embarrassment, money burned), kept strictly proportional and honest.',
            'Tension & Curiosity: Raising an unanswered question early so the reader wants to see how the character navigates the turn.',
            'Resolution & Shift: The decision, insight, or tool that resolves the tension and leaves the character noticeably changed.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Narrative engagement relies heavily on unresolved tension (often discussed alongside the Zeigarnik pattern of remembering incomplete tasks) and perspective-taking: when a reader follows a relatable protagonist weighing a tough trade-off, they lower their persuasive resistance and experience the insight as self-discovered rather than preached.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **Three-Act Business Arc** paired with the **"But / Therefore" Beat Rule**:',
          ],
          bullets: [
            'The "But / Therefore" Test: Connect story beats with "BUT" (complication) and "THEREFORE" (consequence) instead of "AND THEN" (flat timeline). "We launched a free tier, AND THEN we added dark mode" is boring. "We launched a free tier, BUT support tickets tripled overnight, THEREFORE we built interactive onboarding..." is a story.',
            'In Medias Res (Start Inside Action): Drop readers right into the moment friction hits; backfill only the minimum context needed.',
            'Pacing Compression: Expand time around the critical turning choice; summarize routine weeks in one brisk sentence.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four ways of telling the same small-business lesson about changing a confusing checkout flow:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Flat "And Then" Chronology',
              copy: 'In March we reviewed our website. Then we noticed people left checkout. Then our developer edited the page. Then we launched the new form and felt happy about the improvement.',
              analysis:
                'Zero tension, zero stakes, zero insight. Pure "and then" timeline.',
            },
            {
              tier: 'average',
              label: 'Average ,  Summary With Mild Friction',
              copy: 'Our checkout form used to ask for too much information, so customers often gave up halfway. After hearing feedback, we cut unnecessary fields and made the page simpler.',
              analysis:
                'Clear and brief, yet tells us *about* the story instead of letting us witness the realization.',
            },
            {
              tier: 'good',
              label: 'Good ,  "But / Therefore" Arc With Stakes',
              copy: 'Our online courses were getting strong traffic, BUT half of checkout visitors quit right before paying. Watching a live user session showed why: our billing form demanded a company tax ID even from solo hobbyists. THEREFORE we marked tax ID optional, and angry support emails vanished that week.',
              analysis:
                'Immediate conflict, specific culprit ("company tax ID"), honest stakes, and crisp cause-effect resolution.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Scene Hook, Pacing, Curiosity & Quiet Payoff',
              copy: 'Three minutes into watching a customer try to buy our $49 workshop, she sighed and closed the browser tab. I braced for a bug, our payment gateway had no errors. Instead, she had stalled on Field #6: "Company VAT Registration Number." As a high-school art teacher buying on Saturday morning, she assumed the course wasn’t meant for her. One hidden label cost us dozens of quiet walkaways, until we replaced six mandatory boxes with two plain questions.',
              analysis:
                'Opens inside a real human moment, builds curiosity ("no gateway errors, so why did she quit?"), creates genuine empathy through one vivid character detail ("high-school art teacher"), and lands the lesson effortlessly.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Narrative arcs power multiple commercial and editorial formats:',
          ],
          scenarios: [
            {
              context: 'LinkedIn Post',
              situation: 'Sharing a project failure or pivot.',
              application:
                'Open inside the exact moment things broke ("But"), walk through the tough trade-off ("Therefore"), and close cleanly.',
            },
            {
              context: 'Landing Page Intro',
              situation: 'Introducing why a founder built an alternative tool.',
              application:
                'Keep the founder story to 120 tight words focused on the customer pain discovered, never a self-congratulatory biography.',
            },
            {
              context: 'Long-Form Article',
              situation: 'Holding attention across 2,000 words.',
              application:
                'Open an unresolved thread in the intro ("the question that stalled our audit") and close the loop in the final chapter.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these structural story leaks:',
          ],
          bullets: [
            'Starting with 150 words of childhood or company-founding background before conflict ever appears.',
            'Resolving the conflict too easily, if there was no real doubt or obstacle, there is no tension.',
            'Adding a heavy-handed "And the moral of the story is..." lecture when the resolution already made the point clear.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Outline every narrative using this 5-step Story Beat Check:',
          ],
          checklist: [
            'Name the protagonist and what they wanted right before trouble started.',
            'Run the "But / Therefore" check across every beat, delete "and then" filler.',
            'Verify stakes are concrete, human, and 100% honest (zero invented crisis).',
            'Cut the first paragraph if the real tension begins in paragraph two.',
            'Check pacing: linger on the turning point, compress routine setup.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your grasp of conflict, stakes, and narrative pacing.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Information flows on "and then"; stories move on "but" and "therefore." Anchor a real person inside a concrete conflict, keep stakes honest, start near the turn, and let resolution speak cleanly.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m6-l1-arc',
          type: 'process-diagram',
          title: 'The "But / Therefore" Narrative Engine',
          caption:
            'Why conflict and consequence turn flat timelines into memorable stories.',
          textSummary:
            'Four-stage narrative engine: 1. Character + Goal -> 2. Complication ("BUT") raising stakes -> 3. Critical Choice ("THEREFORE") -> 4. Resolution & Changed Reality.',
          stages: [
            {
              id: 'na-1',
              title: '1. Character & Goal',
              summary: 'Specific person pursuing a tangible aim.',
              outputs: ['Reader empathy & orientation'],
            },
            {
              id: 'na-2',
              title: '2. Friction ("BUT...")',
              summary: 'Unexpected obstacle, failure, or hidden truth blocks them.',
              outputs: ['Curiosity & tension'],
            },
            {
              id: 'na-3',
              title: '3. Turning Choice ("THEREFORE...")',
              summary: 'Protagonist tests a different path or insight under pressure.',
              outputs: ['Momentum toward climax'],
            },
            {
              id: 'na-4',
              title: '4. Resolution & Shift',
              summary: 'Concrete outcome + lasting lesson for the reader.',
              outputs: ['Memory & trust'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m6-l1-1',
          question: 'Why does the "But / Therefore" test immediately diagnose weak business stories?',
          selfCheckHint:
            'Chronological "and then" lists lack causal tension; "but" introduces conflict and "therefore" shows consequential choices.',
        },
        {
          id: 'kc-c2-m6-l1-2',
          question: 'What does starting "in medias res" mean for marketing or editorial intros?',
          selfCheckHint:
            'Dropping straight into the moment of friction or surprise instead of wasting three paragraphs on early background.',
        },
        {
          id: 'kc-c2-m6-l1-3',
          question: 'Why must narrative stakes remain proportional to the subject?',
          selfCheckHint:
            'Exaggerating minor annoyances into life-or-death catastrophes destroys credibility and makes the writer sound dishonest.',
        },
      ],
      assignment: {
        id: 'assign-c2-m6-l1',
        title: 'Timeline-to-Narrative Reconstruction',
        instructions:
          'Take a real, ordinary setback or turning point from your work, study, or everyday life (no fabricated drama). First, write it intentionally as a flat 4-sentence "And Then" timeline. Second, rebuild it into a vivid 160–220 word Three-Act Narrative opening *in medias res* with clear "But / Therefore" beats, honest stakes, and sharp pacing.',
        deliverables: [
          '4-sentence flat "And Then" baseline timeline',
          '160–220 word Three-Act Narrative rewrite using "But / Therefore" tension and proportional stakes',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Conflict & "But / Therefore" Momentum',
            weight: 35,
            description: 'Does the rewrite clearly transform a flat sequence into causal tension and choice?',
          },
          {
            criterion: 'Opening Hook & Pacing',
            weight: 30,
            description: 'Does it start near the action and linger on the turning point rather than setup fluff?',
          },
          {
            criterion: 'Honesty & Proportional Stakes',
            weight: 20,
            description: 'Are the stakes believable, grounded, and free of exaggerated melodrama?',
          },
          {
            criterion: 'Prose Clarity & Resolution',
            weight: 15,
            description: 'Does the ending land cleanly without a preachy sermon?',
          },
        ],
      },
    },
    {
      slug: 'brand-founder-customer-and-case-study-storytelling',
      lessonNumber: '6.2',
      title: 'Personal, Founder, Brand, Customer & Case-Study Storytelling Without Fabrication',
      estimatedMinutes: 45,
      objectives: [
        'Write authentic personal, founder, brand, customer, and case-study transformation narratives.',
        'Keep the customer, not the company ego, at the emotional center of brand stories.',
        'Tell compelling stories strictly from true events without fabricating quotes, composite characters, or exaggerated results.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Business storytelling comes in five distinct modes: **Personal** (your direct lesson), **Founder** (why the company exists), **Brand** (shared worldview), **Customer** (lived user transformation), and **Case Study** (structured proof under real constraints).',
            'Equally crucial: how to make true stories compelling *without* inventing fake "rock-bottom" moments, embellishing client outcomes, or slipping composite characters past readers as real people.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Modern audiences have finely tuned detectors for manufactured founder myths ("I wrote the code on a napkin with $4 left in my account!"). Even one caught exaggeration poisons trust across your entire brand.',
            'Honest storytelling, showing real false starts, modest but meaningful customer wins, and transparent constraints, stands out specifically because so much online storytelling is theatrical fiction.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Keep each story mode aligned with its true audience job:',
          ],
          bullets: [
            'Personal & Founder Stories: Connect *your* turning point directly to *the reader’s* problem. Nobody reads an About page for your resume; they read it to know why you care deeply about fixing their headache.',
            'Brand Storytelling: Express the shared belief or tension your brand stands against (using **Sparkline**: what is vs. what could be).',
            'Customer & Transformation Narratives: Show the buyer’s honest skepticism *before* buying, the unglamorous middle week of implementation, and the real practical change afterward.',
            'Case-Study Storytelling: Pair human narrative (Star-Story-Solution) with strict factual discipline, starting baseline, constraints, exact interventions, and only verifiable outcomes.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Why does admitting flaws or constraints make stories *more* persuasive? Social psychologists call the trust effect of small honest admissions the **Pratfall / Credibility Effect** in everyday persuasion: when a brand admits "Our first version failed two test teams because setup took 40 minutes," buyers immediately trust every positive claim that follows.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the **Honest Storyteller’s 4-Gate Guardrail**:',
          ],
          bullets: [
            '1. Never invent quotes, names, or outcomes. If illustrating a pattern hypothetically, label it explicitly ("Consider a typical three-person clinic...").',
            '2. Keep emotion rooted in concrete physical truth rather than melodramatic adjectives ("disastrous", "life-changing", "unbelievable").',
            '3. Always ask: "Where does the customer’s win sit inside this founder/brand story?"',
            '4. Include at least one real constraint or trade-off in every case study.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four versions of a Founder / About section for an independent accounting tool for freelance illustrators:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Ego Bragging & Fabricated Heroics',
              copy: 'Founded by visionary entrepreneurs tired of legacy mediocrity, ArtBooks is revolutionizing global finance with passion, hustle, and world-class innovation.',
              analysis:
                'Pure corporate vanity. Zero human truth, zero empathy for an illustrator’s actual life.',
            },
            {
              tier: 'average',
              label: 'Average ,  Dry Origin Facts',
              copy: 'We started ArtBooks in 2023 to give freelance artists simpler bookkeeping software. Our team loves helping creative professionals stay organized at tax time.',
              analysis:
                'Honest and pleasant, yet emotionally flat, could apply to any software shop.',
            },
            {
              tier: 'good',
              label: 'Good ,  Relatable Real Moment + Customer Focus',
              copy: 'ArtBooks started after our founder, a freelance book cover illustrator, spent an entire sunny Sunday sorting crumpled coffee-shop receipts and trying to remember which license fee belonged to which publisher. Standard accounting tools assumed she ran a warehouse. She built a calmer ledger shaped around client advances, royalties, and quiet tax prep.',
              analysis:
                'Specific, completely plausible, zero fake drama, and shows exact domain empathy ("advances, royalties", not "warehouse").',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Honest Friction, Clear Empathy & Verifiable Restraint',
              copy: 'Most accounting software treats an independent illustrator like a miniature shipping warehouse, asking for "inventory SKUs" and "cost of goods sold" while you just want to know if you can afford two weeks off in August. After watching three studio mates miss quarterly estimates because every spreadsheet felt built for someone else, we spent eight months trimming bookkeeping down to the four numbers creative freelancers actually use: project deposits, licensing royalties, studio gear, and tax set-asides.',
              analysis:
                'Opens with the reader’s exact annoyance ("shipping warehouse" vs "two weeks off in August"), keeps the origin story grounded and believable, and earns instant belonging.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Apply honest storytelling across key assets:',
          ],
          scenarios: [
            {
              context: 'About Page',
              situation: 'Converting skeptical first-time visitors.',
              application:
                'Tell the specific frustration that sparked the business, who you serve, and what belief drives your design decisions.',
            },
            {
              context: 'Customer Case Study',
              situation: 'No huge revenue percentage to brag about yet.',
              application:
                'Document concrete operational shifts honestly (e.g., "cut weekly onboarding calls from 4 back-and-forths to 1 shared doc") using real client words.',
            },
            {
              context: 'Brand Manifesto / Launch Letter',
              situation: 'Defining why a new brand matters.',
              application:
                'Contrast what the industry currently accepts ("what is") with the calmer, fairer standard you are building ("what could be").',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these ethical and craft failures:',
          ],
          bullets: [
            'Creating fake composite customer stories ("Meet Sarah, a composite of 5 users") without disclosing they are illustrative composites.',
            'Hiding the hard work inside a transformation story so results look effortless.',
            'Making the brand the flawless hero while treating the customer as helpless.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 5-step Truthful Narrative Check before publishing any brand or customer story:',
          ],
          checklist: [
            'Verify every factual detail, date, and quote against real notes, cut any invented garnish.',
            'If using a hypothetical scenario, label it transparently ("Picture a 5-person clinic...").',
            'Confirm the customer’s agency and problem sit at the center of the story.',
            'Include at least one honest constraint, trade-off, or failed early attempt.',
            'Check that the closing connects smoothly to reader trust rather than sudden hard-sell whiplash.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your instincts on authentic brand, founder, and case-study storytelling.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'You never need fake drama to tell a compelling story. Real constraints, small honest admissions, and vivid everyday detail build far deeper authority and customer trust than invented heroics ever will.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m6-l2-comp',
          type: 'comparison-diagram',
          title: 'Manufactured Brand Myth vs. Honest Narrative Trust',
          caption:
            'Why restraint and verifiable detail outperform exaggerated rags-to-riches tropes.',
          textSummary:
            'Compares Manufactured Myth (invented crisis, fake composite quotes, ego-centric founder hero) against Honest Narrative (proportional real friction, transparent hypothetical labels, customer-centered Guide voice).',
          leftLabel: 'Manufactured Brand Myth',
          rightLabel: 'Honest Narrative Trust',
          rows: [
            {
              dimension: 'Origin Conflict',
              left: 'Exaggerated "down to last $2" drama',
              right: 'Real, specific industry frustration observed first-hand',
              takeaway: 'Specificity beats melodrama.',
            },
            {
              dimension: 'Who Is the Hero?',
              left: 'The founder’s genius and awards',
              right: 'The customer trying to solve a real problem',
              takeaway: 'Brand plays Guide, never Hero.',
            },
            {
              dimension: 'Case Proof',
              left: 'Cherry-picked or invented % gains',
              right: 'Constraints, trade-offs, and verifiable outcomes',
              takeaway: 'Constraints make results believable.',
            },
            {
              dimension: 'Hypotheticals',
              left: 'Disguised as real people',
              right: 'Explicitly framed ("Imagine a 4-person studio...")',
              takeaway: 'Transparency protects long-term reputation.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m6-l2-1',
          question: 'Why does admitting an early mistake or constraint make a customer case study *more* convincing?',
          selfCheckHint:
            'Perfect frictionless victories feel like marketing fiction; honest obstacles prove the story is real and show how the solution held up under pressure.',
        },
        {
          id: 'kc-c2-m6-l2-2',
          question: 'When writing an illustrative scenario where you don’t have a named customer quote, what ethical rule must you follow?',
          selfCheckHint:
            'Label it transparently as a hypothetical or illustrative example rather than pretending it is a verified real customer.',
        },
        {
          id: 'kc-c2-m6-l2-3',
          question: 'What is the main mistake founders make on About pages?',
          selfCheckHint:
            'Turning the page into a self-focused resume instead of connecting their origin frustration directly to the visitor’s problem.',
        },
      ],
      assignment: {
        id: 'assign-c2-m6-l2',
        title: 'Truthful Founder / Brand Story Rewrite',
        instructions:
          'Write a 180–250 word About-page story for either your own real work/project OR a clearly labeled realistic business (e.g., an independent bicycle repair shop, a quiet study café, or a niche software utility). Include: 1. The specific real-world frustration that inspired it (zero fake rags-to-riches clichés), 2. One honest constraint or early lesson learned, and 3. How that shapes what customers experience today.',
        deliverables: [
          '180–250 word grounded Founder / Brand story',
          'Explicit truth-check note confirming zero invented metrics or fake quotes',
        ],
        minWords: 190,
        rubric: [
          {
            criterion: 'Customer-Centered Relevance',
            weight: 35,
            description: 'Does the origin story clearly serve the visitor’s trust rather than founder ego?',
          },
          {
            criterion: 'Authenticity & Restraint',
            weight: 30,
            description: 'Are conflicts, constraints, and stakes grounded and completely plausible?',
          },
          {
            criterion: 'Concrete Detail & Flow',
            weight: 20,
            description: 'Does the prose use vivid, specific images instead of corporate clichés?',
          },
          {
            criterion: 'Clarity & Cohesion',
            weight: 15,
            description: 'Smooth transitions and tight word economy.',
          },
        ],
      },
    },
    {
      slug: 'scenes-sensory-details-dialogue-metaphors-micro-stories',
      lessonNumber: '6.3',
      title: 'Story Craft Elements: Scenes, Sensory Detail, Dialogue, Metaphors, Analogies & Micro-Stories',
      estimatedMinutes: 45,
      objectives: [
        'Show instead of tell using concrete scenes, sensory anchors, and brief natural dialogue.',
        'Craft original metaphors and analogies that illuminate complex ideas without cliché.',
        'Write punchy 50–120 word micro-stories for hooks, ads, emails, and transitions.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most business writers know *story structure* in theory, yet their stories still read like dry summaries because they stay abstract: "She felt stressed at work." No reader pictures "felt stressed." They picture a cold cup of tea beside 47 unread browser tabs at 6:15 PM.',
            'In this lesson, you will master the granular craft tools that make stories vivid, scene setting, sensory details, crisp dialogue, fresh metaphors and analogies, and compact micro-storytelling.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'In ads, newsletters, and social feeds, you rarely have 1,000 words to warm up an audience. Learning to spark a mental movie in two sentences, or illuminate a dense technical concept with one unforgettable analogy, is what separates vivid human writers from forgettable summarizers.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Deploy five concrete craft tools sparingly and deliberately:',
          ],
          bullets: [
            'Scene Setting (Time + Place + Physical Action): Ground the reader in one physical frame ("Tuesday morning, waiting outside conference room B") instead of floating in nowhere-land.',
            'Sensory Details (Show, Don’t Label): One crisp detail, the hum of a fridge, smudged receipt ink, blinking cursor, does more work than three emotional adjectives ("very nervous and overwhelmed").',
            'Selective Dialogue: Use one short spoken line ("\'Did you send the updated deck?\'") to reveal tension or character instantly. Trim polite greetings ("Hi, how are you? Good, thanks").',
            'Metaphors & Analogies: Map an unfamiliar mechanism onto a familiar physical system (e.g., comparing technical debt to paying minimum credit-card interest, or caching to keeping a mug on your desk instead of walking to the cupboard every sip).',
            'Micro-Storytelling: Compress Character + Tension + Turn + Insight into 50–100 words for hooks, P.S. lines, and email openers.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Concrete sensory nouns activate visual and motor imagination far faster than abstract nouns like "efficiency" or "frustration." Meanwhile, a strong analogy bridges *new* knowledge directly onto *existing* neural schemas, letting a reader grasp a technical concept in seconds without memorizing jargon.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **1-Detail Rule** and the **Analogy Accuracy Check**:',
          ],
          bullets: [
            'The 1-Detail Rule: In marketing and business prose, you don’t need novel-length descriptions of wallpaper. Pick *one* telling physical detail per scene that reinforces the emotional point.',
            'Analogy Accuracy Check: Test any metaphor or analogy on two questions, (1) Is it fresh (not a dead cliché like "level up" or "move the needle")? (2) Does the core logic actually hold up without misleading the reader?',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four micro-stories illustrating why cluttered website navigation hurts conversion:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Abstract Telling + Dead Clichés',
              copy: 'Users today get overwhelmed when websites have bad navigation. It’s like navigating a maze without a map, which creates friction and hurts your bottom line.',
              analysis:
                'Pure abstract summary plus the exhausted "maze without a map" cliché. Reader pictures nothing.',
            },
            {
              tier: 'average',
              label: 'Average ,  Mild Scenario, No Sensory Life',
              copy: 'Imagine walking into a store where none of the aisles have signs. You would probably leave quickly. Your website homepage works the same way.',
              analysis:
                'Clear analogy, though generic ("store without signs") and completely told rather than felt.',
            },
            {
              tier: 'good',
              label: 'Good ,  Concrete Scene + Analogy',
              copy: 'Last week I walked into a hardware shop looking for one brass screw. Three aisles had unlabeled cardboard bins; zero staff sat near the front. After four minutes holding my phone flashlight over dusty boxes, I walked out empty-handed. That is exactly what seven vague dropdown menus do to first-time visitors.',
              analysis:
                'Physical action ("phone flashlight over dusty boxes"), realistic patience limit ("four minutes"), and crisp bridge to site navigation.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Crisp Micro-Story With Dialogue & Sharp Analogy',
              copy: '"Do you carry cedar shoe trees?" I asked at the counter. The clerk pointed vaguely toward the back corner: "Check somewhere past seasonal." Thirty seconds later I was back in my car ordering online. When a website labels its main menu "Solutions," "Platform," and "Ecosystem," you are doing the exact same vague hand-wave, and visitors leave just as fast.',
              analysis:
                'Dialogue opens immediately inside tension, one short spoken line ("Check somewhere past seasonal") nails the frustration, and the final analogy maps effortlessly onto vague SaaS nav bars.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See where micro-craft elevates everyday writing:',
          ],
          scenarios: [
            {
              context: 'Email Newsletter Opener',
              situation: 'Hooking busy subscribers in 4 lines.',
              application:
                'Drop straight into a 50-word sensory micro-story or snippet of real dialogue, then pivot cleanly into the lesson.',
            },
            {
              context: 'Technical Product Explainer',
              situation: 'Making cloud backups or API rate limits intuitive.',
              application:
                'Pair the accurate rule with one physical analogy (e.g., rate limiting as a café bouncer keeping espresso lines moving so the machine doesn’t jam).',
            },
            {
              context: 'Sales Page Transition',
              situation: 'Breaking up long analytical sections.',
              application:
                'Insert an 80-word customer micro-anecdote showing a real Tuesday afternoon win.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid overwriting when adding story craft:',
          ],
          bullets: [
            'Purple prose: Piling five adjectives onto a coffee cup in a B2B blog post.',
            'Mixed metaphors ("We need to plant the seeds so the rocket ships sail smoothly").',
            'Forcing an analogy that breaks down on closer inspection and confuses the mechanism.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step Micro-Craft Pass during revision:',
          ],
          checklist: [
            'Circle abstract emotion labels ("frustrated", "overwhelmed") and replace at least one with a visible physical detail or action.',
            'If using dialogue, cut throat-clearing ("Hey!", "How are you?"), keep only the revealing line.',
            'Audit every metaphor: if you’ve read it 50 times online ("double-edged sword", "tip of the iceberg"), invent a fresh physical comparison.',
            'Test every analogy for factual accuracy, does it clarify or distort?',
            'Keep micro-stories under 110 words when serving as hooks.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your eye for concrete scenes, dialogue trimming, and accurate analogies.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Readers remember what they can *see* and *hear*. One sharp sensory detail, one true line of dialogue, or one fresh physical analogy beats three paragraphs of abstract explanation.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m6-l3-before-after',
          type: 'before-after',
          title: 'Abstract Telling vs. Micro-Story Showing',
          caption:
            'How one physical detail and trimmed dialogue transform flat explanation into a vivid 70-word micro-story.',
          textSummary:
            'Before: abstract summary telling the reader customers dislike vague onboarding emails. After: 68-word micro-story with time anchor, spoken line, and crisp bridge.',
          context: 'Newsletter Opener',
          before: {
            label: 'Before ,  Abstract Summary',
            content:
              'Many software companies send confusing welcome emails that overwhelm new users with too many links. When people feel confused, they stop using the product early.',
            notes: [
              'Zero visual scene or human voice',
              'Relies on generic labels ("confusing", "overwhelm")',
              'Forgettable within 5 seconds',
            ],
          },
          after: {
            label: 'After ,  Micro-Story Craft (68 words)',
            content:
              'Two minutes after signing up for a new calendar tool, I stared at a welcome email containing nine blue links, two webinar invites, and a 400-word founder note. "Which button actually connects my inbox?" I muttered, and closed the tab. New users don’t want a welcome tour of your whole house on the porch, they just want the front door key.',
            notes: [
              'Time + physical anchor ("nine blue links", "stared")',
              'Single revealing line of dialogue',
              'Fresh, accurate closing analogy ("porch vs. front door key")',
            ],
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m6-l3-1',
          question: 'What is the "1-Detail Rule" when adding sensory description to business or marketing stories?',
          selfCheckHint:
            'Choose one telling physical detail rather than overloading business prose with novelistic paragraphs.',
        },
        {
          id: 'kc-c2-m6-l3-2',
          question: 'How should dialogue be edited inside short marketing or editorial micro-stories?',
          selfCheckHint:
            'Strip polite small talk and keep only the crisp line that reveals character, friction, or turning point.',
        },
        {
          id: 'kc-c2-m6-l3-3',
          question: 'What two checks must every analogy pass before staying in your draft?',
          selfCheckHint:
            'Freshness (not a dead cliché) and factual fidelity (clarifies the real mechanism without misleading).',
        },
      ],
      assignment: {
        id: 'assign-c2-m6-l3',
        title: 'Two Craft Pieces: A 90-Word Micro-Story & An Original Analogy',
        instructions:
          'Complete two short craft exercises without AI: 1. Write a 75–100 word Micro-Story (Anecdote -> Insight -> Bridge) built around a real everyday moment you experienced or witnessed, using at least two sensory details and one tight line of dialogue; 2. Invent one completely original physical Analogy (80–120 words, zero cliché metaphors) explaining a marketing or technical concept (e.g., email deliverability, brand positioning, or SEO cannibalization).',
        deliverables: [
          'Part 1: 75–100 word sensory micro-story with 1 line of trimmed dialogue',
          'Part 2: 80–120 word original analogy explaining one complex concept accurately',
        ],
        minWords: 170,
        rubric: [
          {
            criterion: 'Sensory Detail & Scene Showing',
            weight: 35,
            description: 'Does Part 1 replace abstract emotion words with vivid physical moments?',
          },
          {
            criterion: 'Analogy Originality & Accuracy',
            weight: 35,
            description: 'Does Part 2 use a fresh comparison that genuinely illuminates the mechanism?',
          },
          {
            criterion: 'Dialogue & Economy',
            weight: 15,
            description: 'Is dialogue tight and free of small-talk padding?',
          },
          {
            criterion: 'Pacing & Voice',
            weight: 15,
            description: 'Does both prose flow naturally without purple adjectives?',
          },
        ],
      },
    },
  ],
};
