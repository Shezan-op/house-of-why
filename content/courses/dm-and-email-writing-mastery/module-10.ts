import type { Module } from '../../types.ts';

export const module10: Module = {
  slug: 'message-optimisation-ai-independence-and-capstone',
  moduleNumber: 10,
  title: 'Message Optimisation, AI-Independence & Final Capstone',
  description:
    'Synthesise everything into independent professional mastery: diagnosing and rewriting weak outreach, reverse-engineering high-performing messages, using AI strictly as a research and critique assistant without dependency, and completing the 11-part Final Capstone Project.',
  simulation: {
    id: 'sim-c1-m10',
    title: 'Live Diagnostic Overhaul of an Underperforming Campaign',
    personaRole: 'Founder of "FieldNote" (a B2B field-service scheduling SaaS for plumbing & HVAC companies)',
    scenarioBrief:
      'FieldNote’s previous marketer used an AI prompt to generate a 3-email cold sequence and a launch newsletter. Replies are 0.3% (mostly unsubscribes), and newsletter clicks are near zero. You are brought in to diagnose the exact friction points, critique what AI missed, and rewrite the lead message completely using your own brain.',
    constraints: [
      'Identify structural, psychological, and VoC flaws before rewriting a word.',
      'Do not rely on generic AI adjectives or inflated claims.',
      'Write in plain, vivid HVAC/field-service owner English.',
    ],
    stages: [
      {
        id: 'sim-c1-m10-s1',
        stageTitle: 'Stage 1: Diagnose the Weak AI-Generated Draft',
        situation:
          'Here is FieldNote’s failing Cold Email #1:\n"Subject: Transform Your Field Operations Today!\nHi there, I hope this email finds you thriving! Are you ready to revolutionize your HVAC business with cutting-edge AI-powered scheduling synergy? FieldNote empowers service leaders to maximize technician utilization and elevate customer delight seamlessly. Click here to book a 30-min demo today!"',
        prompt:
          'Write a crisp 5-point diagnostic teardown naming the exact structural, psychological, VoC, and deliverability flaws in that draft.',
        selfCheckPoints: [
          'Did you spot the spam-trigger/hype subject line and throat-clearing greeting?',
          'Did you call out the mismatch between "synergy/empower/delight" and how a real HVAC owner talks?',
          'Did you flag the missing relevance hook, missing proof, and high-friction 30-min demo link?',
        ],
        debriefNote:
          'An AI generator writing without deep ICP grounding defaults to abstract corporate gloss ("maximize technician utilization"). Real HVAC owners worry about dispatchers drowning in morning phone calls and techs driving across town twice for missed parts.',
      },
      {
        id: 'sim-c1-m10-s2',
        stageTitle: 'Stage 2: Reverse-Engineer & Rewrite From Scratch',
        situation:
          'You checked public reviews of FieldNote’s competitors and found HVAC owners complaining: "Office staff waste an hour every morning texting job updates" and "Whiteboard scheduling breaks the second an emergency call comes in."',
        prompt:
          'Write a fresh 70–95 word plain-text cold email for FieldNote anchored in that real VoC pain, using clean SVO sentences and a low-friction CTA.',
        selfCheckPoints: [
          'Does the subject line sound like an internal work note rather than a banner ad?',
          'Did you replace abstract SaaS buzzwords with concrete HVAC reality (morning texts, emergency call reshuffles)?',
          'Is the closing ask effortless (no cold calendar grab)?',
        ],
        debriefNote:
          'When you anchor in real VoC ("whiteboard breaks the second an emergency call lands at 8 AM") and close with a modest, helpful step, busy trade founders recognise their exact morning, and actually reply.',
      },
      {
        id: 'sim-c1-m10-s3',
        stageTitle: 'Stage 3: Use AI Strictly as a Tough Critic (Without Letting It Write)',
        situation:
          'Your rewrite is done. Suppose you want to stress-test your draft before sending 100 emails, using AI only as a diagnostic critic, never as a ghostwriter.',
        prompt:
          'Write the exact 3 critical questions you would ask an AI reviewer (or human peer) to expose logical gaps, friction, or unbelievability in *your* draft, plus how you would decide what feedback to reject.',
        selfCheckPoints: [
          'Do your review questions ask for weaknesses and buyer scepticism rather than "rewrite this better"?',
          'Did you explain why you must reject AI suggestions that re-introduce corporate polish or fake urgency?',
          'Is your independent editorial judgment clearly in charge?',
        ],
        debriefNote:
          'Using AI as a hostile buyer simulator ("Read this as a sceptical 50-year-old HVAC owner with 12 trucks: which sentence makes you roll your eyes?") sharpens your own thinking, whereas hitting "Make it punchier" hands your voice back to robotic clichés.',
      },
    ],
  },
  lessons: [
    {
      slug: 'diagnosing-weak-messages-friction-and-reverse-engineering',
      lessonNumber: '10.1',
      title: 'Diagnosing Weak Messages, Removing Friction & Reverse-Engineering Winners',
      estimatedMinutes: 25,
      objectives: [
        'Run a systematic 6-point diagnostic audit on any underperforming DM, cold email, or marketing email.',
        'Spot hidden reading, belief, and action friction that quietly kills conversions.',
        'Reverse-engineer strong real-world messages to extract repeatable principles rather than blindly copying templates.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most writers try to fix a failing email by swapping a few adjectives or changing the subject line randomly. True mastery comes from **diagnosis**: looking at a weak message like a mechanic looks under a bonnet and spotting the exact broken part.',
            'In this lesson, you learn a repeatable framework to **diagnose weak messages**, strip out hidden **friction**, and **reverse-engineer strong messages** so you build your own lasting editing instinct.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Copying viral templates blindly fails the moment your audience, price point, or product differs from the template’s original context. When you know *why* a winner works, and *where* a weak draft breaks, you can repair any message in any industry independently.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Every ignored message fails at one of three friction walls:',
          ],
          bullets: [
            'Reading Friction (Effort): Dense sentences, jargon, or buried structure tire working memory out before the point lands.',
            'Belief Friction (Scepticism): Generic claims, missing relevance, or inflated promises trigger spam-pattern distrust.',
            'Action Friction (Risk/Cost): Heavy CTAs ("30-min call"), unclear next steps, or unanswered objections make doing nothing feel safer than replying.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Practise two complementary habits, **Diagnose & Strip** on weak drafts, and **Reverse-Engineer** on winners:',
          ],
          bullets: [
            'Part A ,  The 6-Point Diagnostic Audit: Check (1) Hook/Relevance (why me, why now?), (2) Clarity/SVO (any buried actors or bloat?), (3) VoC Language (buyer words or vendor jargon?), (4) Value & Proof (concrete outcome + believable mechanism?), (5) Friction/Objection Check (what silent doubt remains unanswered?), (6) CTA Effort (how tiny is the next step?).',
            'Part B ,  Reverse-Engineering Winners: Whenever you read an email or DM that genuinely made *you* reply or click, break it down into four questions: What pattern did the first line break? What specific tension did it name? How did it earn trust without bragging? Why did the CTA feel safe?',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Watch a weak newsletter promo go through diagnosis and full optimisation across tiers:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'High Friction on All Three Levels',
              context: 'Promotional email for a B2B proposal workshop',
              copy: 'Subject: Improve Your Sales Pipeline Now\n\nHi! Are you struggling to close enterprise deals consistently? Our comprehensive 4-week Proposal Excellence Masterclass equips consultants with proven frameworks to optimize win rates and maximize deal velocity! Register today for $499 before doors close!',
              analysis:
                'Fails every diagnostic check: generic subject, stale rhetorical opener, vendor buzzwords ("optimize win rates", "maximize deal velocity"), zero concrete proof, and an unexplained $499 demand.',
            },
            {
              tier: 'average',
              label: 'Cleaner Words, Missing Tension & Specificity',
              context: 'Promotional email for a B2B proposal workshop',
              copy: 'Subject: Write better client proposals\n\nHi, if clients keep asking for discounts after reading your proposals, our 4-week Proposal Workshop teaches you how to structure clearer pricing tiers and handle objections. Click here to join for $499.',
              analysis:
                'Plain English, which cuts Reading Friction, yet Belief and Action Friction remain high because there is zero mechanism, proof, or breakdown of what happens inside the workshop.',
            },
            {
              tier: 'good',
              label: 'Sharp Diagnosis Applied (VoC + Mechanism + Proof)',
              context: 'Promotional email for a B2B proposal workshop',
              copy: 'Subject: Why good discovery calls go quiet after you send the PDF\n\nEver wrap up an amazing discovery call, send a 10-page PDF proposal, and suddenly hear crickets for two weeks?\n\nUsually it isn’t your price, it’s burying a single flat price on page 9 with no clear comparison options or champion summary.\n\nIn Tuesday’s live 90-minute Proposal Tear-Down Workshop (£149), we rebuild your actual proposal page-by-page using our 3-tier structure. See the syllabus here.',
              analysis:
                'Diagnoses the exact painful gap ("amazing call -> 10-page PDF -> crickets"), reveals a sharp mechanism, and lowers action friction ("See the syllabus here").',
            },
            {
              tier: 'excellent',
              label: 'Zero-Friction Architecture (Reverse-Engineered Winner)',
              context: 'Promotional email for a B2B proposal workshop',
              copy: 'Subject: The page-9 mistake killing warm proposals\nPreview: Why "great discovery call -> radio silence" happens.\n\nYou leave a 40-minute call thinking "They’re basically ready to sign."\n\nYou spend Sunday polishing a 12-page PDF. You hit send. And then... two weeks of polite silence.\n\nMost consultants assume the price was too high. Nine times out of ten, the buyer simply forwarded your PDF to a busy partner who couldn’t tell what made option A different from doing nothing, in under 60 seconds.\n\nNext Thursday I’m running a small hands-on workshop (£149, 15 seats max so we edit live) where you bring one real proposal and leave with a 1-page decision summary + 3 clean scope tiers ready to send.\n\nWant to check the full breakdown and see two before/after sample pages? Look here.',
              analysis:
                'Every piece of friction removed: visceral VoC scene (Reading Friction zero), surprising relatable insight (Belief Friction zero), bounded seat limit explained honestly + safe "see two sample pages" click (Action Friction zero).',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply diagnostic auditing in practice:',
          ],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Your open/delivery health is clean, yet replies sit under 0.5%.',
              application:
                'Audit lines 1–2 for Belief Friction: are you proving real relevance, or could this email be pasted to 1,000 random companies?',
            },
            {
              context: 'Marketing emails',
              situation: 'High opens, decent clicks, near-zero purchases.',
              application:
                'Check message-to-page match and Action Friction: does the landing page repeat the email’s exact promise and answer price/risk doubts cleanly?',
            },
            {
              context: 'Client conversations',
              situation: 'A client asks "Why didn’t this email perform?"',
              application:
                'Never guess blindly ("Maybe Tuesday was bad"). Present a calm 6-point teardown separating Hook, Clarity, VoC, Proof, Objections, and CTA.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these optimisation mistakes:',
          ],
          bullets: [
            'Fixing punctuation when the core offer or relevance angle is broken.',
            'Copying a famous copywriter’s phrasing word-for-word without understanding *why* it worked for their specific audience.',
            'Adding *more* paragraphs to "explain harder" instead of removing what confuses or bores the reader.',
            'Changing five things simultaneously without logging what failed first.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Keep this **Personal 6-Point Editing & Reverse-Engineering Framework**:',
          ],
          checklist: [
            '1. Hook & Relevance: Does sentence 1 prove why this reader should care *today*?',
            '2. Clarity & SVO: Can every sentence be understood in one effortless pass?',
            '3. Audience Language (VoC): Would the buyer actually say these exact pain words aloud?',
            '4. Value & Mechanism: Is the concrete outcome clear, and backed by *how* it works without headaches?',
            '5. Silent Objection Check: Did we disarm the #1 doubt (risk, time, price, trust)?',
            '6. Friction-Free CTA: Is the next step tiny, specific, and crystal clear?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Test your diagnostic instincts before learning how to collaborate with AI without losing independence.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Strong writers do not rely on luck or rigid templates, they diagnose Reading, Belief, and Action friction systematically, strip away everything unnecessary, and extract enduring principles from real-world winners.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-10-1-process',
          type: 'process-diagram',
          title: 'The 6-Point Message Diagnostic & Rewrite Loop',
          caption: 'Never rewrite blindly, diagnose which friction wall broke first.',
          textSummary:
            'Three-stage diagnostic loop: Audit Reading Friction, Audit Belief Friction, Audit Action Friction -> Targeted Rewrite -> Real-World Signal Feedback.',
          stages: [
            {
              id: 'dg-1',
              title: '1. Audit Reading Friction',
              summary: 'Check SVO clarity, paragraph thickness, throat-clearing, and jargon.',
              inputs: ['Raw draft'],
              outputs: ['Clean scannable text'],
            },
            {
              id: 'dg-2',
              title: '2. Audit Belief Friction',
              summary: 'Check relevance hook, VoC phrasing, peer proof, and hype levels.',
              inputs: ['Clean text', 'ICP VoC notes'],
              outputs: ['Credible, resonant angle'],
            },
            {
              id: 'dg-3',
              title: '3. Audit Action Friction',
              summary: 'Check silent objections, risk control, and CTA effort.',
              inputs: ['Resonant draft'],
              outputs: ['Safe, low-friction next step'],
            },
          ],
          feedbackLoopLabel: 'Compare real replies/clicks to isolate which friction point remains',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-10-1-1',
          question: 'What are the three types of friction that cause an email or DM to underperform?',
          selfCheckHint: 'Reading Friction (effort to parse), Belief Friction (scepticism/irrelevance), and Action Friction (perceived risk or effort of the CTA).',
        },
        {
          id: 'kc-c1-10-1-2',
          question: 'Why is reverse-engineering a winning email’s *psychological job per sentence* far better than copying its exact words as a fill-in-the-blank template?',
          selfCheckHint: 'Surface phrases quickly become stale spam patterns; understanding the underlying job lets you adapt freshly to any audience.',
        },
        {
          id: 'kc-c1-10-1-3',
          question: 'If an educational newsletter gets high opens and clicks on a link, yet almost zero checkout completions, where is the friction most likely sitting?',
          selfCheckHint: 'Message-to-landing-page mismatch or unaddressed buyer risk/objections on the destination page.',
        },
      ],
      assignment: {
        id: 'assign-c1-10-1',
        title: 'Diagnose & Overhaul Two Weak Messages',
        instructions:
          'Diagnose and completely rewrite these two weak messages using the 6-Point Diagnostic Framework:\n\nWeak Message A (Cold Email to an HR Director):\n"Subject: Next-Gen Hiring Solutions!\nDear HR Leader, I hope your week is great! Our revolutionary AI platform leverages predictive talent analytics to supercharge employee retention and optimize onboarding workflows effortlessly. Let’s book a 45-minute demo Tuesday!"\n\nWeak Message B (Marketing Email for a Time-Management App):\n"Subject: Monthly Newsletter #9\nHey subscriber, here are 5 generic tips to be productive: make a to-do list, wake up early, avoid distractions, drink water, and use our app TaskPulse for $19/month. Buy now!"\n\nFor each: (1) list 4 specific friction flaws before rewriting, and (2) write a grounded, human 75–110 word replacement.',
        deliverables: [
          'Weak Message A: 4-point diagnosis + rewritten cold email with subject.',
          'Weak Message B: 4-point diagnosis + rewritten marketing email with subject & preview text.',
        ],
        minWords: 220,
        rubric: [
          { criterion: 'Clarity', weight: 25, description: 'Sharp diagnosis distinguishing Reading, Belief, and Action friction.' },
          { criterion: 'Naturalness', weight: 25, description: 'Rewrites read freshly and humanly with zero AI clichés.' },
          { criterion: 'Persuasiveness', weight: 20, description: 'Replaces vague fluff with concrete scenarios, VoC, and believable mechanisms.' },
          { criterion: 'CTA effectiveness', weight: 20, description: 'Low-friction, well-matched closing asks.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'ai-assisted-research-and-feedback-without-ai-dependency',
      lessonNumber: '10.2',
      title: 'AI-Assisted Research & Feedback Without Losing Independent Thinking',
      estimatedMinutes: 25,
      objectives: [
        'Use AI safely as a research organiser, devil’s advocate, and logic critic, never as your primary voice or brain.',
        'Spot subtle signs of generic, lifeless AI copy immediately during editing.',
        'Protect your independent thinking with a strict "Human First, AI Last (Optional)" workflow.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'The whole point of this course is making *you* an independent, sharp communicator who can think through any audience and write natural, persuasive messages from scratch. That does not mean pretending AI tools do not exist, it means putting AI firmly in its proper place as a **junior research assistant and critical sounding board**, never the writer.',
            'In this lesson, you learn exact rules for using AI to speed up research, test logic, and challenge blind spots, while keeping 100% ownership of thinking, structure, and final words.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Whenever a writer prompts AI to "write a cold email for X" and accepts the first polished output, two things happen: first, the email sounds indistinguishable from thousands of other AI blasts flooding the exact same inbox; second, the writer’s own mental muscles slowly atrophy from disuse.',
            'Knowing how to stay the strategist and writer, while leveraging tools only for raw synthesis and adversarial critique, gives you speed *without* surrendering craft or voice.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Cognitive science notes **cognitive offloading** and **fluency illusion**: when a tool hands us smooth, confident paragraphs instantaneously, our brain mistakes *reading fluent text* for *having thought deeply*. Because we skipped the productive struggle of choosing the angle, pruning words, and testing objections, we fail to build genuine intuition, and fail immediately in live back-and-forth conversations where no prompt box can rescue us.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Follow the **Human-First, Critique-Only AI Workflow**:',
          ],
          bullets: [
            '1. Think & Research First (Human Only): Define the ICP, pain, awareness stage, and VoC phrasing yourself, or at most ask AI to summarise *raw reviews you pasted* into pain clusters (always verifying against the source text).',
            '2. Outline & Draft From Scratch (Human Only): Write your full first draft without any AI generation so your brain builds real sentence instincts and authentic human cadence.',
            '3. Spot Generic AI Tells (If Evaluating Outside Drafts): Watch for symmetrical triads ("clarity, efficiency, and impact"), breathless verbs ("unlock, elevate, supercharge, empower"), "In today’s fast-paced world", hollow openings ("I hope this finds you well"), and tidy cliché endings ("Let’s elevate together").',
            '4. Use AI Only as a Hostile Buyer Critic: Paste *your own finished draft* and ask: "Act as a sceptical CFO receiving 30 pitches a day. Where did you lose trust, where did you get bored, and what hidden objection went unanswered? Do NOT rewrite my email."',
            '5. Decide & Edit Independently: Keep valid logical critiques; reject any suggestion that makes your voice stiffer or more promotional.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how four practitioners handle AI in their outreach workflow:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Full Outsourced Prompting (First Output Sent)',
              context: 'Drafting a cold email campaign',
              copy: 'Prompt: "Write a persuasive cold email selling SEO to dentists."\nResult: "Dear Dr. Smith, I hope this email finds you thriving! In today’s competitive digital landscape, unlocking top Google rankings is crucial to elevating patient acquisition..." -> Sent as-is.',
              analysis:
                'Total dependency. Produces generic brochure fluff indistinguishable from spam, and teaches the writer zero judgment.',
            },
            {
              tier: 'average',
              label: 'AI Writes Draft -> Human Lightly Tweaks Words',
              context: 'Drafting a cold email campaign',
              copy: 'Writer generates an AI draft, swaps "thriving" for "well", cuts one adjective, and sends: "Hi Dr. Smith, I hope your week is going well. We help dental practices boost local visibility and attract more high-value patients..."',
              analysis:
                'Slightly less obvious, yet the underlying structure, generic benefit claims, and flat voice are still synthetic.',
            },
            {
              tier: 'good',
              label: 'Human Writes Draft -> AI Checks for Logical Gaps',
              context: 'Drafting a cold email campaign',
              copy: 'Writer researches a clinic’s broken mobile booking PDF, writes a 75-word draft from scratch, and asks AI: "Where could a busy dentist misunderstand sentence 2, or doubt my credibility?" Writer reviews the critique and trims 8 words themselves.',
              analysis:
                'Strong discipline: human owns research, angle, structure, and final wording; AI serves strictly as a quick logic mirror.',
            },
            {
              tier: 'excellent',
              label: 'AI Used Strictly for VoC Clustering + Adversarial Buyer Critique',
              context: 'Drafting a cold email campaign',
              copy: '1. Human collects 25 real patient & dentist forum complaints.\n2. Uses AI only to group raw quotes by theme ("front-desk phone bottlenecks", "printed PDF forms") while keeping exact quotes.\n3. Human drafts 3 competing angles by hand, chooses PAS, writes 70 words aloud.\n4. Asks AI: "Play a grumpy 55-year-old clinic owner: flag any buzzword, weak assumption, or pushy ask, do not rewrite."\n5. Human edits manually using the 4-pass ear test.',
              analysis:
                'Peak independent craftsmanship: accelerates raw synthesis, stress-tests weak logic, preserves 100% human thinking and natural voice.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Put healthy AI boundaries to work daily:',
          ],
          scenarios: [
            {
              context: 'Cold outreach (Research)',
              situation: 'Preparing outreach for an unfamiliar industry like freight brokerage.',
              application:
                'Ask AI to explain basic industry vocabulary and daily workflow bottlenecks ("Explain what a freight broker’s dispatchers do between 7 AM and 10 AM in plain English"), then verify with real forums/LinkedIn posts before writing your own message.',
            },
            {
              context: 'Business communication (Tone Check)',
              situation: 'About to send a tense boundary email to a client.',
              application:
                'Draft it yourself, then ask: "Does any sentence here sound defensive or passive-aggressive to a stressed reader? Quote only the risky phrases, don’t rewrite."',
            },
            {
              context: 'Marketing emails (Comparison)',
              situation: 'Testing whether your angle is obvious.',
              application:
                'Brainstorm 10 raw angles yourself *before* ever asking a tool for 5 contrasting perspectives, rejecting weak clichés immediately.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid slipping back into dependency:',
          ],
          bullets: [
            'Asking AI to "make my draft sound more professional", this almost always injects stiff corporate jargon and ruins natural voice.',
            'Accepting the first brainstormed subject lines or hooks instead of pushing past generic answers.',
            'Trusting AI-invented statistics, quotes, or prospect claims without verifying every fact yourself.',
            'Skipping manual drafting on "easy" emails, easy emails are where your daily writing instincts stay sharp.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Follow the **AI-As-Assistant Boundary Rules**:',
          ],
          checklist: [
            'Rule 1 ,  Never Generate First Drafts: Always outline and draft your core message yourself first.',
            'Rule 2 ,  Research & Verify: Use tools to explain unfamiliar industries or cluster raw VoC quotes you supply, never trust unverified facts.',
            'Rule 3 ,  Critique, Never Rewrite: Prompt for "logical flaws, scepticism triggers, and vagueness, do NOT rewrite".',
            'Rule 4 ,  Final Ear Test Is Yours: Delete any suggestion that sounds like a brochure, triad list, or polished robot.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Verify your independent workflow rules before tackling the Final Capstone Project.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Your brain, not a prompt, is the strategist and writer. Think, research, outline, and draft independently first; if you use AI at all, use it only to organise raw research or play a sceptical reader who spots blind spots you can fix yourself.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-10-2-decision-tree',
          type: 'decision-tree',
          title: 'When and How to Use AI Without Losing Writing Independence',
          caption: 'Keep thinking, structure, and voice 100% yours.',
          textSummary:
            'Decision tree governing when AI is helpful (summarising supplied VoC, adversarial logic critique) versus harmful (writing first drafts, polishing voice into corporate gloss).',
          rootQuestion: 'What task are you about to do right now?',
          branches: [
            {
              id: 'ai-1',
              condition: 'Understanding an unfamiliar industry or grouping raw VoC quotes you collected',
              outcome: 'Permitted: Ask for plain-English workflow summaries or theme clustering, then verify facts against real sources.',
            },
            {
              id: 'ai-2',
              condition: 'Writing the outline, opening hook, or first draft',
              outcome: 'Human Only: Draft completely by hand/voice so your instincts stay sharp and natural.',
            },
            {
              id: 'ai-3',
              condition: 'Stress-testing your completed human draft',
              followUpQuestion: 'Are you asking for a rewrite or a hostile buyer critique?',
              children: [
                {
                  id: 'ai-3a',
                  condition: 'Asking it to rewrite / "sound professional"',
                  outcome: 'Stop ,  that injects generic AI phrasing and erodes your voice.',
                },
                {
                  id: 'ai-3b',
                  condition: 'Asking for sceptical buyer flaws (no rewrites)',
                  outcome: 'Permitted: Spot blind spots, then fix them yourself in plain human English.',
                },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-10-2-1',
          question: 'Why does asking AI to "make my draft sound more professional" almost always make DMs and cold emails perform worse?',
          selfCheckHint: 'It replaces natural human cadence with symmetrical, abstract brochure phrasing that triggers spam/template detection.',
        },
        {
          id: 'kc-c1-10-2-2',
          question: 'What is "fluency illusion" when using AI for writing?',
          selfCheckHint: 'Mistaking the ease of reading smooth generated text for having actually done the hard strategic thinking yourself.',
        },
        {
          id: 'kc-c1-10-2-3',
          question: 'How can you use AI productively *after* writing your own draft without letting it replace your voice?',
          selfCheckHint: 'Instruct it to role-play a sceptical recipient and list only weak logic, vague claims, or tone risks, explicitly forbidding rewrites.',
        },
      ],
      assignment: {
        id: 'assign-c1-10-2',
        title: 'Human-First Draft + Critical Red-Team Audit',
        instructions:
          'Choose a real or realistic B2B service pitch and complete this 3-step independence drill WITHOUT letting any AI generate your prose:\n1. Write a 4-bullet Audience & VoC brief yourself.\n2. Write a 75–95 word cold email completely from scratch using your own voice.\n3. Act as your own toughest sceptical buyer (or write a 3-question critique prompt you *would* run without asking for rewrites), list 3 potential weaknesses in your v1 draft, and produce a sharper v2 manual edit showing what you improved.',
        deliverables: [
          '4-bullet Audience & VoC brief.',
          'v1 human draft + 3 self-critique flaws + v2 improved human draft.',
          'Short reflection comparing how your v2 improved via deliberate critique.',
        ],
        minWords: 200,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'v1 and v2 sound distinctly human, grounded, and free of AI clichés.' },
          { criterion: 'Clarity', weight: 25, description: 'Sharp critique identifies genuine weaknesses (not fake nitpicks).' },
          { criterion: 'Overall effectiveness', weight: 20, description: 'Clear measurable jump in relevance and sharpness from v1 to v2.' },
          { criterion: 'Structure', weight: 15, description: 'Clean progression from brief -> v1 -> critique -> v2.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'final-capstone-end-to-end-dm-email-and-sales-communication',
      lessonNumber: '10.3',
      title: 'Final Capstone Project: End-to-End DM, Cold Email, Marketing & Objection Mastery',
      estimatedMinutes: 90,
      isCapstone: true,
      objectives: [
        'Synthesise all 10 modules into a complete, cohesive communication system for a real or realistic business without relying on AI to write for you.',
        'Connect customer research, VoC language, awareness stages, and psychological principles directly into cold DMs, cold emails, follow-ups, marketing emails, and objection replies.',
        'Analyse campaign risks and diagnose improvements like a senior communication strategist.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'This Final Capstone Project is not a memory test of definitions, it is a full professional simulation. You will take one real or clearly defined business from zero to a complete, multi-channel communication system entirely through your own thinking and writing.',
            'Everything you rebuilt across Modules 1–10 comes together here: clean SVO sentences, low cognitive load, authentic trust signals, VoC research, awareness matching, DM flow, cold email sequences, lifecycle marketing, objection handling, and diagnostic optimisation.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'In the real world, nobody pays you to recite what PAS stands for. Clients and employers need someone who can look at a business, understand who its buyers really are, figure out what actually motivates them, write sharp outreach and lifecycle campaigns, handle sceptical replies calmly, and diagnose why results stall.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'A unified communication system works when every channel reinforces the same human truth rather than contradicting itself: the pain you diagnose in a cold DM aligns with the landing/welcome experience, the stories inside marketing emails echo real customer frustrations, and objection responses reduce the exact perceived risks holding buyers back.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Your Final Capstone covers all 11 integrated deliverables required for graduation:',
          ],
          bullets: [
            '1. Business Profile & Offer Clarity: Understand the business, core offer, pricing/front-door entry, and real differentiator.',
            '2. Target Audience & ICP: Define the exact Ideal Customer Profile and buying-committee roles.',
            '3. Customer Research Plan & Findings: Document realistic primary/secondary VoC insights (zero fabricated quotes presented as real if fictional, label fictional case clearly).',
            '4. Problems, Awareness & Motivations: Map surface vs deeper pain points, aspirations, and awareness stages.',
            '5. Communication Strategy: Define tone, channel roles (DM vs Cold Email vs Marketing Email), framing approach, and proof strategy.',
            '6. Cold DM Sequence: 3-message progression (Opener -> Diagnostic Follow-Up -> Bridge/Silence Exit).',
            '7. Cold Email Sequence: Initial cold email + technical deliverability/auth plan (SPF/DKIM/DMARC, list verification, metrics).',
            '8. Follow-Up Sequence: Multi-touch cold follow-ups + breakup email.',
            '9. Marketing Email Campaign: 2-email warm sequence (e.g., Story/Value Email + Launch/Conversion Email with subject + preview text).',
            '10. Simulated Objection Handling: Calm written responses to Price, Trust, and Timing/Authority pushback.',
            '11. Performance Analysis & Optimisation Plan: Hypothesise likely failure points, define success metrics beyond open rates, and propose 2 concrete improvements/A/B tests.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'To calibrate your standard, compare four approaches to planning a capstone campaign for a B2B bookkeeping SaaS:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Disconnected, AI-Sounding Templates',
              context: 'Capstone strategy & outreach sample',
              copy: 'Audience: Small businesses. Strategy: Use PAS to maximize ROI. DM: "Hey! Unlock seamless bookkeeping synergy today!" Email: "Book a demo now for 20% off!"',
              analysis:
                'Generic audience, buzzword copy, mismatched awareness stages, and zero continuity between research and writing.',
            },
            {
              tier: 'average',
              label: 'Clear Format, Shallow Thinking',
              context: 'Capstone strategy & outreach sample',
              copy: 'Audience: Freelance designers. Pain: Hate doing taxes. DM asks about invoicing; cold email pitches full annual subscription; objection reply offers 15% discount.',
              analysis:
                'Hits the basic checklist items mechanically, yet skips deep VoC phrasing, front-door de-risking, and non-discount objection strategy.',
            },
            {
              tier: 'good',
              label: 'Cohesive Strategy & Grounded Writing',
              context: 'Capstone strategy & outreach sample',
              copy: 'ICP: 5–15 person design studios on Xero losing Fridays to receipt chasing. VoC pulled directly from studio owner complaints. DM opens on a real hiring/tax-season trigger; Cold Email offers a 2-minute receipt-audit checklist; Marketing Email tells a relatable Friday-afternoon story.',
              analysis:
                'Strong thread running from research -> strategy -> multi-channel writing with clean low-friction CTAs.',
            },
            {
              tier: 'excellent',
              label: 'Executive-Grade Integrated Communication System',
              context: 'Capstone strategy & outreach sample',
              copy: 'Tight ICP + committee map (Studio Founder cares about Friday freedom; Ops Manager cares about chase fatigue) -> authentic VoC woven identically across DM, Cold Email, and Warm Story Email -> plain-text deliverability + SPF/DKIM/DMARC plan -> Give-Get objection handling -> sharp A/B test isolating angle vs diagnostic CTA on Positive Reply Rate.',
              analysis:
                'Demonstrates true independent mastery: every word reflects deep audience empathy, clean SVO craft, honest psychology, and practical commercial sense.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'This exact 11-step blueprint mirrors real client engagements and in-house growth roles:',
          ],
          scenarios: [
            {
              context: 'Freelance / Agency Retainer Kickoff',
              situation: 'Onboarding a new B2B or e-commerce client who has no structured messaging system.',
              application:
                'Walk them through steps 1–5 as a Week-1 Strategy Brief, then deliver steps 6–10 as your core outreach and lifecycle assets.',
            },
            {
              context: 'In-House Growth / Lifecycle Role',
              situation: 'Leading outbound and email retention for an early-stage product.',
              application:
                'Use step 11’s metric discipline (Positive Reply Rate, click/conversion match, deliverability health) to review and iterate campaigns monthly.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Before submitting your capstone, guard against these final traps:',
          ],
          bullets: [
            'Writing generic "everyone" ICPs instead of narrowing to a specific, trigger-ready segment.',
            'Changing your tone and value prop awkwardly between DM, Cold Email, and Marketing Email.',
            'Using AI to write the drafts for you, defeating the entire purpose of rebuilding your own skill.',
            'Forgetting to run the 4-Pass Independent Self-Editing Routine and 30% Scalpel Pass across every deliverable.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Verify your finished Capstone submission against this **11-Point Graduation Gate**:',
          ],
          checklist: [
            '1–4 (Research & Mind): Specific business, narrow ICP, authentic VoC phrasing, clear pain/aspiration/awareness stage.',
            '5 (Strategy): Clear tone, ethical persuasion logic, and channel roles defined.',
            '6–8 (Outreach): Natural DM thread (15–45w opener), plain-text Cold Email + deliverability/auth plan, multi-touch value follow-ups + classy breakup.',
            '9 (Marketing): 2 cohesive warm emails with strong Subject + Preview Text + single clear CTA.',
            '10 (Objections): Calm Price, Trust, and Timing/Authority replies using value/scope/risk logic (no knee-jerk discounting).',
            '11 (Optimisation): Honest campaign diagnosis, real metrics (no open-rate worship), and 2 testable improvements.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Run a final readiness check on your end-to-end thinking before submitting the Capstone.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'You are ready. Writing clearly is thinking clearly, and when you combine genuine curiosity about people, honest psychology, crisp plain English, and disciplined self-editing, you will never depend on an AI prompt to communicate effectively in any room or inbox.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-10-3-capstone-map',
          type: 'process-diagram',
          title: 'The 11-Part Final Capstone System',
          caption: 'How your research, strategy, outreach, marketing, objection handling, and optimisation connect into one cohesive system.',
          textSummary:
            'Four-stage end-to-end capstone map linking Stage 1 Business & Research (Steps 1-4), Stage 2 Communication Strategy (Step 5), Stage 3 Multi-Channel Execution (Steps 6-10), and Stage 4 Analysis & Iteration (Step 11).',
          stages: [
            {
              id: 'cap-1',
              title: 'Phase 1: Research & Diagnosis (Steps 1–4)',
              summary: 'Understand the business, narrow ICP, extract VoC, and map pains + awareness.',
              outputs: ['ICP Card', 'VoC Quotes', 'Awareness & Motive Map'],
            },
            {
              id: 'cap-2',
              title: 'Phase 2: Strategy & Voice (Step 5)',
              summary: 'Set channel roles, tone, front-door offer, and proof/framing plan.',
              inputs: ['Phase 1 Insights'],
              outputs: ['Cohesive Messaging Strategy'],
            },
            {
              id: 'cap-3',
              title: 'Phase 3: Execution Across Channels (Steps 6–10)',
              summary: 'Write Cold DM thread, Cold Email + Deliverability plan, Follow-Ups/Breakup, Marketing Campaign, and 3 Objection Replies.',
              inputs: ['Strategy', '4-Pass Self-Edit'],
              outputs: ['Complete Ready-to-Send Sequences'],
            },
            {
              id: 'cap-4',
              title: 'Phase 4: Performance & Optimisation (Step 11)',
              summary: 'Diagnose likely drop-off risks, track true metrics, and design A/B improvements.',
              inputs: ['Drafted Campaign'],
              outputs: ['Optimisation & Test Plan'],
            },
          ],
          feedbackLoopLabel: 'Insights from Phase 4 feed directly back into Phase 1 VoC & Phase 3 messaging',
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-10-3-1',
          question: 'Why must Steps 1–5 (Business, ICP, VoC Research, Pain/Awareness, Strategy) be written *before* drafting a single DM or email in Steps 6–10?',
          selfCheckHint: 'Without sharp ICP, awareness, and VoC grounding, outreach drifts into generic guessing that sounds like mass templates.',
        },
        {
          id: 'kc-c1-10-3-2',
          question: 'How should your Cold DM sequence (Step 6) differ in length, tone, and goal from your Cold Email sequence (Step 7) for the exact same business?',
          selfCheckHint: 'DMs stay 15–45 word conversational chat turns aiming for a back-and-forth reply; cold emails carry structured context, proof, and a bounded micro-ask.',
        },
        {
          id: 'kc-c1-10-3-3',
          question: 'In Step 11, if your cold emails have <1% bounce rate yet 0.2% positive replies and 3% negative replies, what should you test changing first?',
          selfCheckHint: 'Deliverability is healthy, the issue sits in ICP targeting, opening relevance, or pushy/generic framing.',
        },
      ],
      assignment: {
        id: 'assign-c1-10-3-capstone',
        title: 'Final Capstone Project: Complete 11-Part Communication System',
        isCapstone: true,
        instructions:
          'Choose ONE real business you know well OR clearly label a realistic fictional business (SaaS, agency, freelance service, e-commerce brand, or B2B consultancy). Independently, with zero AI-generated copy, complete all 11 deliverables below in one structured submission:\n\n1. **Business & Offer Overview**: Explain what the business sells, its core promise, and its bounded front-door entry offer.\n2. **Target Audience & ICP**: Define the exact Ideal Customer Profile, timing triggers, and key decision-makers.\n3. **Customer Research & VoC Insights**: Document 5 realistic buyer frustrations in plain Voice-of-Customer phrasing (note clearly if drawn from real public reviews or realistic persona synthesis).\n4. **Problems, Motivations & Awareness**: Separate surface pains, deeper operational/emotional costs, aspirations, and target awareness stage.\n5. **Communication Strategy**: Define tone, framing logic, proof approach, and how DM, Cold Email, and Marketing Email work together.\n6. **Cold DM Sequence**: Write a 3-message progression (Opening DM 15–45w -> Reflect/Diagnostic Turn 2 -> Low-Friction Meeting/Asset Bridge).\n7. **Cold Email Sequence + Deliverability Plan**: Write Cold Email #1 (65–95w + subject) PLUS a concise technical setup note (SPF/DKIM/DMARC, list verification, plain-text rules).\n8. **Follow-Up & Breakup Sequence**: Write Touch 2 (Day 4 fresh angle), Touch 3 (Day 9 reframe), and Touch 4 (Day 15 respectful breakup).\n9. **Marketing Email Campaign**: Write 2 warm campaign emails (1 Story/Educational email + 1 Offer/Conversion email, each with Subject Line, Preview Text, and single clear CTA).\n10. **Objection Handling Playbook**: Write calm replies to (a) a Price objection, (b) a Trust/Past-Burn objection, and (c) an Authority/Timing stall.\n11. **Performance Analysis & Optimisation Plan**: Identify the 2 biggest risks where this campaign could lose attention or trust, define the true metrics you will track (beyond open rates), and design 1 clean A/B test to improve results.',
        scenarioContext:
          'This Final Capstone tests your real-world capability to think clearly, research buyers, write naturally, persuade ethically, and diagnose communication performance independently.',
        deliverables: [
          '1. Business & Front-Door Offer Summary',
          '2. Target Audience & Trigger-Based ICP',
          '3. Customer Research & 5 VoC Phrases',
          '4. Pain Depth, Aspirations & Awareness Map',
          '5. Cohesive Multi-Channel Communication Strategy',
          '6. 3-Turn Cold DM Sequence',
          '7. Cold Email #1 + Deliverability & Authentication Plan',
          '8. 3-Touch Follow-Up & Breakup Sequence',
          '9. 2-Email Warm Marketing Campaign (Story + Conversion)',
          '10. 3 Written Objection Replies (Price, Trust, Timing/Authority)',
          '11. Campaign Risk Diagnosis, True Metrics & Single-Variable A/B Test',
        ],
        minWords: 900,
        rubric: [
          { criterion: 'Clarity', weight: 10, description: 'Clean SVO syntax, zero fluff, crisp mobile scannability across all 11 parts.' },
          { criterion: 'Relevance', weight: 10, description: 'Tight ICP alignment, stage matching, and concrete business triggers.' },
          { criterion: 'Psychology', weight: 10, description: 'Ethical application of cognitive load, trust, framing, and risk reduction.' },
          { criterion: 'Personalisation', weight: 10, description: 'Authentic VoC language and tailored angles rather than generic templates.' },
          { criterion: 'Structure', weight: 10, description: 'All 11 deliverables organised logically with strong transitions and BLUF clarity.' },
          { criterion: 'Naturalness', weight: 10, description: 'Human, conversational, zero AI-isms or stiff brochure phrasing.' },
          { criterion: 'Persuasiveness', weight: 10, description: 'Compelling benefit translation, grounded proof, and calm objection handling.' },
          { criterion: 'CTA effectiveness', weight: 10, description: 'Low-friction, well-calibrated asks across DMs, cold emails, and promos.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean punctuation, active voice, and zero careless errors.' },
          { criterion: 'Overall effectiveness', weight: 10, description: 'Cohesive end-to-end commercial readiness and sharp optimisation thinking.' },
        ],
      },
    },
  ],
};
