import type { Module } from '../../types.ts';

export const module01: Module = {
  slug: 'rebuilding-writing-fundamentals',
  moduleNumber: 1,
  title: 'Rebuilding Writing Fundamentals',
  description:
    'Rebuild the bedrock of independent prose: communication intent, grammatically correct vs. effective writing, sentence rhythm, active voice, transitions, and simplifying complex ideas without filler.',
  simulation: {
    id: 'sim-c2-m1',
    title: 'The Precision Editor: Rescuing Bloated Corporate Copy',
    personaRole: 'Managing Editor at a B2B Productivity Company',
    scenarioBrief:
      'A junior marketer used a generic AI prompt to draft an announcement for a new client-portal feature. The draft is grammatically flawless, and painfully stiff, passive, and vague. Your job is to diagnose and rebuild it from scratch without AI.',
    constraints: [
      'Do not use AI tools to rewrite or suggest phrasing.',
      'Preserve the core facts: clients can now approve invoices and upload files in one shared link, no account password required.',
      'Cut total word count by at least 40% while making the message warmer and clearer.',
    ],
    stages: [
      {
        id: 'sim-c2-m1-s1',
        stageTitle: 'Stage 1: Diagnose Why "Correct" Copy Fails',
        situation:
          'Draft excerpt: "In today’s fast-paced business environment, seamless client collaboration is paramount for operational excellence. Therefore, our innovative new portal solution has been engineered by our team to facilitate effortless invoice approvals and streamlined file submissions via a unified link without the necessity of password creation."',
        prompt:
          'List 4 specific structural or stylistic defects in this 46-word excerpt (beyond "it sounds boring") and identify the single communication intent the writer actually needed to serve.',
        selfCheckPoints: [
          'Did you identify throat-clearing ("In today’s fast-paced business environment")?',
          'Did you catch passive voice ("has been engineered by our team") and nominalizations ("facilitate... approvals", "necessity of password creation")?',
          'Did you state a concrete reader-centered intent ("Tell busy clients/users what changed and why it saves them hassle")?',
        ],
        debriefNote:
          'Notice how every comma and verb conjugation in the draft is grammatically legal, yet the reader has to wade through 26 filler words before learning what actually changed. Throat-clearing, nominalizations (turning strong verbs like "approve" and "create" into heavy nouns like "approvals" and "creation"), and passive constructions hide the human actor and drain energy.',
      },
      {
        id: 'sim-c2-m1-s2',
        stageTitle: 'Stage 2: Rebuild for Active Clarity and Rhythm',
        situation:
          'Now rewrite that excerpt into a crisp, conversational 2–3 sentence update for existing customers.',
        prompt:
          'Write your rewritten version (target: 20–27 words) using active voice, concrete verbs, and natural rhythm.',
        selfCheckPoints: [
          'Is the word count under 28 words?',
          'Are both key facts intact (shared link for approving invoices + uploading files; no password needed)?',
          'Does sentence length vary naturally when read aloud?',
        ],
        debriefNote:
          'A strong revision sounds like a helpful person talking: "Your clients no longer need a password to work with you. Send one shared link so they can upload files and approve invoices in seconds." Notice the contrast: 27 words, active subjects ("Your clients", "Send"), everyday verbs ("need", "upload", "approve"), and varied sentence length.',
      },
    ],
  },
  lessons: [
    {
      slug: 'what-effective-writing-actually-is',
      lessonNumber: '1.1',
      title: 'What Effective Writing Actually Is: Thinking, Intent, and Correct vs. Effective Prose',
      estimatedMinutes: 40,
      objectives: [
        'Distinguish between grammatically correct writing and genuinely effective writing.',
        'Clarify communication intent and reader context before typing a single word.',
        'Use pre-writing thinking habits that prevent aimless AI-dependent drafting.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Writing is not decorating thoughts with impressive vocabulary. Writing is the transfer of a clear thought, feeling, or decision from your mind into a reader’s mind with as little friction as possible.',
            'In this first lesson, we rebuild the starting habit most writers skip when they rely on AI: thinking clearly before drafting, defining exact communication intent, and recognizing why grammatically spotless sentences still fail when they lack purpose.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Heavy AI use trains a subtle bad habit: you prompt first, think second, and mistake smooth grammar for strong communication. Because modern software produces clean syntax effortlessly, weak thinking now hides inside polished paragraphs.',
            'When you skip pre-writing thought, your articles ramble, your emails bury the point in paragraph three, and your marketing copy sounds indistinguishable from every competitor. Regaining independent skill starts by separating surface correctness from real effectiveness.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every effective piece of writing rests on three pre-draft decisions made before you choose words: Who is reading, What changed or matters to them right now, and What should they understand, feel, or do after reading.',
            'Grammatically correct writing obeys school rules (subject-verb agreement, punctuation, clean spelling). Effective writing obeys the reader’s attention, curiosity, and real-world context, sometimes breaking informal textbook habits (like starting with "And" or using a crisp 3-word sentence) specifically to land a point cleanly.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Readers do not read every word like proofreaders; they scan for relevance and mental effort cost. When a sentence forces a reader to hold three abstract clauses in working memory before discovering who did what, cognitive load spikes and attention drops.',
            'Thinking before writing shifts that mental labor onto you, the writer, so the reader experiences effortless clarity. Clarity signals competence and respect; fog signals that the writer either did not finish thinking or does not value the reader’s time.',
          ],
          callout: {
            label: 'Core Principle',
            body: 'Clear writing is clear thinking made visible. If you cannot state your main point in one plain spoken sentence before drafting, no amount of vocabulary polish will rescue the paragraph.',
            tone: 'principle',
          },
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the 3-Question Pre-Draft Compass before writing anything longer than a text message:',
          ],
          bullets: [
            '1. Reader Reality: Who is this specific person, what are they already dealing with today, and how much do they care right now?',
            '2. Single Core Intent: If they remember only one idea or take one action after reading, what is it?',
            '3. Proof or Bridge: Why should they believe or finish reading this instead of closing the tab?',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four ways of announcing a shipping delay to online customers. All four are grammatically correct, yet they perform completely differently:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Grammatically Correct, Practically Useless',
              context: 'Customer delay notice email',
              copy: 'Due to unforeseen logistical circumstances within our regional fulfillment network, please be advised that your recent order has been subjected to a temporary scheduling adjustment.',
              analysis:
                'Zero grammar errors, yet completely hostile to the reader. Passive phrasing ("has been subjected") dodges accountability, and euphemisms ("temporary scheduling adjustment") hide the only facts the customer wants: when it arrives and what happens next.',
            },
            {
              tier: 'average',
              label: 'Average ,  Clearer, Still Robotic',
              context: 'Customer delay notice email',
              copy: 'We are writing to inform you that your order #4821 is delayed by two days due to carrier weather issues. We apologize for the inconvenience and appreciate your patience.',
              analysis:
                'Delivering the facts cleanly, which beats corporate fog. However, "We are writing to inform you" wastes the opening words, and the stock sign-off feels impersonal.',
            },
            {
              tier: 'good',
              label: 'Good ,  Human, Direct, Intent-Driven',
              context: 'Customer delay notice email',
              copy: 'Quick heads-up on order #4821: heavy storms slowed our Midwest carrier hub, so your package will now arrive Thursday instead of Tuesday. Your tracking link is live below, and if Thursday is too late, reply here for an instant refund.',
              analysis:
                'Respects the reader’s anxiety immediately. Opens with the order number, names the concrete reason without excuses, gives the exact revised day, and offers a fair exit.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Empathetic, Calm, Trust-Building',
              context: 'Customer delay notice email',
              copy: 'Order #4821 is running two days behind, now arriving Thursday, May 14. Storm delays hit our carrier hub overnight, and we didn’t want you guessing why tracking paused. Need it before Thursday? Reply "Cancel" and we’ll refund you today, no forms required.',
              analysis:
                'Leads with the exact answer in 12 words, names the unspoken frustration ("didn’t want you guessing"), avoids stiff phrasing, and turns potential anger into visible care.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Intent-first thinking transforms every format immediately:',
          ],
          scenarios: [
            {
              context: 'Website Hero',
              situation: 'Replacing a vague tagline like "Empowering Next-Gen Teams."',
              application:
                'Intent is instant comprehension for a hurried visitor: "Turn client calls into signed scopes in five minutes."',
            },
            {
              context: 'Social Media Post',
              situation: 'Sharing an insight from a client project.',
              application:
                'Instead of summarizing the whole project chronologically, anchor the post on the single surprising lesson the reader can reuse today.',
            },
            {
              context: 'Internal Slack / Email Update',
              situation: 'Asking a busy manager to approve a software budget.',
              application:
                'Put the decision needed, cost, and reason in the first three lines so they can answer in 30 seconds.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch for these three traps when rebuilding your writing instincts:',
          ],
          bullets: [
            'Throat-clearing openers: Starting with "In today’s modern world" or "I wanted to reach out to share" before thinking what you actually mean.',
            'Thesaurus inflation: Choosing "utilize," "facilitate," or "subsequently" to sound smart, which only slows comprehension.',
            'Drafting to discover your point, and leaving the messy warm-up paragraphs inside the final version.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Before opening a blank document for any assignment in this course, spend two minutes with a plain scratchpad using this checklist:',
          ],
          checklist: [
            'Write one messy spoken sentence stating what this piece must achieve.',
            'Name the exact reader and their current mood or skepticism.',
            'List the 2–3 facts or points that carry the weight, cut everything ornamental.',
            'Draft straight through without stopping to polish adjectives.',
            'Cut your first paragraph if your real point actually started in paragraph two.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your grasp of effective writing versus surface correctness using the questions below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Grammar keeps sentences legal; clear intent and reader empathy make them work. Think through who is reading and what single shift you want before touching the keyboard, and never confuse smooth phrasing with effective communication.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m1-l1-comp',
          type: 'comparison-diagram',
          title: 'Grammatically Correct vs. Effective Writing',
          caption:
            'Why prose can pass every grammar checker and still fail its reader.',
          textSummary:
            'Grammatically correct writing focuses on syntax rules, formal completeness, and avoiding errors. Effective writing focuses on reader intent, fast comprehension, emotional accuracy, and earning the next sentence.',
          leftLabel: 'Grammatically Correct Only',
          rightLabel: 'Effective Writing',
          rows: [
            {
              dimension: 'Primary Goal',
              left: 'Avoid breaking syntax or punctuation rules',
              right: 'Transfer a clear idea or prompt a specific decision',
              takeaway: 'Correctness is the floor, never the ceiling.',
            },
            {
              dimension: 'Opening Habit',
              left: 'Formal warm-up or broad background',
              right: 'Immediate relevance to the reader’s reality',
              takeaway: 'Never waste line one on throat-clearing.',
            },
            {
              dimension: 'Word Choice',
              left: 'Often abstract or formal ("facilitate", "utilize")',
              right: 'Concrete, plain, and spoken ("help", "use")',
              takeaway: 'Plain words build faster mental pictures.',
            },
            {
              dimension: 'Accountability',
              left: 'Hides behind passive voice ("mistakes were made")',
              right: 'Names real actors and clear next steps',
              takeaway: 'Clarity creates trust.',
            },
          ],
        },
        {
          id: 'vb-c2-m1-l1-seq',
          type: 'step-sequence',
          title: 'The 3-Question Pre-Draft Compass',
          caption:
            'Run these three thinking steps on paper before drafting a single sentence.',
          textSummary:
            'Step 1 defines Reader Reality, Step 2 locks the Single Core Intent, and Step 3 identifies the Proof or Bridge needed to keep the reader engaged.',
          steps: [
            {
              stepNumber: 1,
              title: 'Reader Reality',
              action: 'Name who is reading, their current problem, and what distracts them right now.',
              why: 'Prevents generic writing aimed at "everyone."',
              example: 'Overworked clinic manager reading on mobile between appointments.',
            },
            {
              stepNumber: 2,
              title: 'Single Core Intent',
              action: 'State the one idea they must understand or action they should take.',
              why: 'Stops paragraph sprawl and competing CTAs.',
              example: 'Show that automated intake forms cut lobby wait lines.',
            },
            {
              stepNumber: 3,
              title: 'Proof & Bridge',
              action: 'Identify the exact fact, example, or empathy signal that makes the point believable.',
              why: 'Turns assertions into persuasive communication.',
              example: 'Walk through how a patient completes a 3-field form via SMS.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m1-l1-1',
          question:
            'Why can a paragraph pass every grammar and spell-check rule and still fail completely as communication?',
          selfCheckHint:
            'Consider where the main point is buried, who is acting in the verbs, and whether the reader’s actual question is answered.',
        },
        {
          id: 'kc-c2-m1-l1-2',
          question:
            'What are the three questions you should answer before drafting any piece of writing?',
          selfCheckHint:
            'Think about audience reality, single core intent, and proof/bridge.',
        },
        {
          id: 'kc-c2-m1-l1-3',
          question:
            'What is "throat-clearing" in an introduction, and how do you spot it during editing?',
          selfCheckHint:
            'Test deleting your first one or two sentences, if the paragraph suddenly starts stronger, those sentences were warm-up fluff.',
        },
      ],
      assignment: {
        id: 'assign-c2-m1-l1',
        title: 'Pre-Draft Intent Audit & Delay-Notice Rewrite',
        instructions:
          'Choose a real or realistic service disruption scenario (e.g., a gym closing its pool for 3 days of pipe repairs, or a software export outage lasting 2 hours). First, write out your 3-Question Pre-Draft Compass. Second, write a stiff, overly formal "Correct-but-Weak" 60-word notice, then rewrite it into an effective, human 40–60 word customer email.',
        deliverables: [
          'Completed 3-Question Pre-Draft Compass (Reader Reality, Single Core Intent, Proof/Next Step)',
          'Version A: Intentionally stiff, grammatically correct draft (~50–60 words)',
          'Version B: Effective, human rewrite (40–60 words) with 2 sentences explaining why Version B works better',
        ],
        minWords: 120,
        rubric: [
          {
            criterion: 'Clarity & Intent Alignment',
            weight: 35,
            description: 'Does Version B put the key impact and next step upfront for the exact reader?',
          },
          {
            criterion: 'Contrast Between Correct vs. Effective',
            weight: 25,
            description: 'Does the comparison clearly demonstrate how tone, voice, and structure change comprehension?',
          },
          {
            criterion: 'Conciseness & Natural Tone',
            weight: 25,
            description: 'Are filler words eliminated while preserving respectful warmth?',
          },
          {
            criterion: 'Accuracy & Completeness',
            weight: 15,
            description: 'Are all required facts and deliverables present without exaggeration?',
          },
        ],
      },
    },
    {
      slug: 'sentence-construction-rhythm-active-voice',
      lessonNumber: '1.2',
      title: 'Sentence Construction, Rhythm, Active Voice, and Paragraph Transitions',
      estimatedMinutes: 45,
      objectives: [
        'Build clear Subject-Verb-Object (SVO) sentences that carry energy without clutter.',
        'Use active and passive voice deliberately based on communication focus.',
        'Control sentence rhythm and paragraph transitions so long prose flows effortlessly.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'If ideas are the architecture of your writing, sentences and paragraphs are the load-bearing beams. Even brilliant insights collapse if every sentence runs 35 words long with buried verbs and disconnected paragraphs.',
            'Here you will master Subject-Verb-Object clarity, intentional punctuation, active versus passive voice, musical sentence rhythm, and smooth paragraph transitions.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'One subtle signature of AI-generated writing is monotonous rhythm: sentence after sentence of medium-length, evenly balanced clauses ("Not only does X do Y, it also ensures Z"). Readers feel the drone within three paragraphs and tune out.',
            'Human writers keep readers awake by varying sentence length, placing strong verbs close to clear subjects, and chaining paragraphs so each line pulls the eye naturally into the next.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Start at the sentence engine: Subject (who acts) + Verb (what happens) + Object (who/what receives the action). Keeping the subject and verb close together prevents readers from losing the thread inside tangled introductory clauses.',
            'Next, distinguish active voice ("Our team shipped the update") from passive voice ("The update was shipped by our team"). Active voice is tighter and clearer by default; passive voice is useful *only* when the receiver matters more than the doer ("Your password was reset at 3:14 PM") or the doer is unknown.',
            'Finally, build paragraph transitions with "bridge words" or conceptual echoes: end paragraph A with an idea or tension that paragraph B immediately picks up, rather than dropping robotic labels like "Furthermore" or "Moreover" on every boundary.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Reading silently still triggers an inner auditory voice. Uniform 18-word sentences feel hypnotic and flat; alternating short punchy statements with longer explanatory sentences creates contrast, emphasis, and breath.',
            'Punctuation acts as musical timing: periods stop cleanly, commas pause briefly, em-dashes spotlight an aside or sharp turn, and colons promise a payoff right ahead. Mastering punctuation lets you control *how fast* a reader moves through your argument.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply these four sentence-craft tools as you draft and revise:',
          ],
          bullets: [
            'The SVO Spine Check: Circle the real actor and real action in any tangled sentence; move them to the front.',
            'Nominalization Rescue: Turn heavy "-tion / -ment / -ance" nouns back into verbs ("make a decision" -> "decide"; "perform an analysis" -> "analyze").',
            'The Rhythm Staircase: Follow two medium/long explanatory sentences with one crisp 3-to-7-word punch line.',
            'Echo Transitions: Repeat or reframe a key noun/question from the last line of Paragraph 1 in the first line of Paragraph 2.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Notice how sentence structure, active verbs, and rhythm transform a mundane productivity paragraph:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Tangled Passive & Nominalizations',
              copy: 'In order for an improvement in weekly team productivity to be achieved by managers, the reduction of unnecessary status meetings must be prioritized, and the implementation of asynchronous written updates should be considered as an alternative.',
              analysis:
                'Every strong verb is trapped inside a noun ("improvement", "reduction", "implementation") and buried under passive phrasing ("to be achieved", "must be prioritized"). The reader finishes exhausted.',
            },
            {
              tier: 'average',
              label: 'Average ,  Active, But Monotonous Rhythm',
              copy: 'Managers can improve weekly team productivity by reducing unnecessary status meetings. They should consider implementing asynchronous written updates instead. Written updates save time and help teams focus on deeper project work.',
              analysis:
                'Clearer and active, yet all three sentences have nearly identical length and flat pacing. It reads like a textbook summary.',
            },
            {
              tier: 'good',
              label: 'Good ,  Crisp SVO & Better Flow',
              copy: 'Want a more productive week? Cut half your live status meetings and replace them with short written updates. When people write down blockers instead of reading them aloud on Zoom, everyone reclaims hours for real work.',
              analysis:
                'Opens with a direct question, uses concrete verbs ("Cut", "replace", "write down", "reclaims"), and links cause to effect cleanly.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Varied Cadence, Strong Transition, Zero Fat',
              copy: 'Live status meetings rarely fix slow projects, they just broadcast the slowness in real time. Swap a 45-minute Monday call for a five-line written check-in. People think sharper on paper, blockers surface faster, and your team gets Monday morning back.',
              analysis:
                'Em-dash contrast hooks attention, the second sentence gives a tight directive, and the final three-part cadence lands with a crisp short ending.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Sentence rhythm shapes reader endurance across every medium:',
          ],
          scenarios: [
            {
              context: 'Landing Page',
              situation: 'Explaining a multi-step software workflow.',
              application:
                'Pair a 16-word benefit subhead with crisp 4–6 word scannable step headers so eyes never stall.',
            },
            {
              context: 'Blog / Editorial Essay',
              situation: 'Moving from an anecdote into data or principle.',
              application:
                'Use an echo transition ("That single hesitation revealed a larger pattern...") instead of clunky "In addition to this..."',
            },
            {
              context: 'Social Media (LinkedIn / X)',
              situation: 'Holding attention on mobile screens.',
              application:
                'Keep paragraphs to 1–3 lines and earn each line break with a deliberate shift in rhythm.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these frequent structural missteps:',
          ],
          bullets: [
            'Overusing "There is / There are / It is" openers ("There are many writers who struggle" -> "Many writers struggle").',
            'Banning passive voice blindly, when writing security notices or UX messages ("Your file was saved"), passive keeps focus where the user expects it.',
            'Stringing four short 5-word sentences together nonstop until prose sounds breathless and gimmicky.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this five-step Sentence & Flow Polish after finishing a rough draft:',
          ],
          checklist: [
            'Read the draft aloud, mark every spot where you run out of breath or stumble.',
            'Highlight passive verbs ("was/were/been + participle") and flip to active unless the receiver is the real focus.',
            'Hunt "-tion/-ment" nominalizations and restore strong verbs.',
            'Check consecutive sentence lengths, break up three long sentences in a row with one short anchor line.',
            'Read only the last sentence of each paragraph + first sentence of the next to verify smooth transitions.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review the rhythm, voice, and transition concepts below before practicing.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Strong prose moves on clean Subject-Verb-Object bones, active verbs, deliberate rhythm contrast, and organic paragraph bridges. Read your work aloud, your ear catches stiffness faster than your eyes.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m1-l2-before-after',
          type: 'before-after',
          title: 'Rescuing Tangled Sentences Through SVO & Active Verbs',
          caption:
            'How stripping nominalizations and passive phrasing restores speed and clarity.',
          textSummary:
            'Before: 36-word passive draft relying on abstract nouns ("facilitation", "achievement"). After: 22-word active sequence with varied sentence cadence.',
          context: 'B2B Operations Memo',
          before: {
            label: 'Before (36 words, passive & nominalized)',
            content:
              'The facilitation of faster customer onboarding can be achieved by support teams through the utilization of standardized intake checklists prior to the kickoff meeting.',
            notes: [
              'Buried subject: "support teams" hidden mid-sentence',
              'Nominalizations: "facilitation", "utilization"',
              'One flat 26-word clause chain',
            ],
          },
          after: {
            label: 'After (21 words, active & rhythmic)',
            content:
              'Support teams onboard customers faster with one simple habit: send a standard intake checklist before the kickoff call.',
            notes: [
              'Clear actor first: "Support teams"',
              'Direct verb: "onboard", "send"',
              'Colon creates natural pause and focus',
            ],
          },
        },
        {
          id: 'vb-c2-m1-l2-demo',
          type: 'interactive-demo',
          title: 'Active vs. Passive Voice Decision Lab',
          caption:
            'Explore when active voice is stronger, and the rare moments passive voice is actually better.',
          textSummary:
            'Interactive comparison showing Active Default for clarity and accountability, Strategic Passive when the receiver matters most, and Weak Passive to avoid.',
          prompt: 'Select a sentence scenario to see how voice shifts focus and trust:',
          controlLabel: 'Voice Mode',
          controls: [
            {
              id: 'active-default',
              label: 'Active Default (Clear Accountability)',
              summary: 'Use whenever the doer matters and you want energy.',
              outputTitle: '"Maya reviewed every client contract before Friday."',
              outputBody:
                'Reader immediately sees who acted (Maya), what happened (reviewed), and the scope.',
              breakdown: [
                { label: 'Structure', detail: 'Subject (Maya) -> Verb (reviewed) -> Object (contracts)' },
                { label: 'Effect', detail: 'Crisp, accountable, zero wasted words' },
              ],
              takeaway: 'Make active voice your default for 85–90% of business and persuasive prose.',
            },
            {
              id: 'strategic-passive',
              label: 'Strategic Passive (Receiver Focus)',
              summary: 'Use when the user/object matters more than the system actor.',
              outputTitle: '"Your invoice was paid on Tuesday at 9:14 AM."',
              outputBody:
                'Putting "Your invoice" first reassures the reader instantly; naming "Our payment processor marked..." slows them down.',
              breakdown: [
                { label: 'Focus', detail: 'Foregrounds the thing the reader cares about most' },
                { label: 'Best For', detail: 'UX alerts, scientific methods, unknown actors' },
              ],
              takeaway: 'Passive voice is a scalpel, not a crime, use it deliberately when the receiver is the star.',
            },
            {
              id: 'evasive-passive',
              label: 'Evasive Passive (Avoid)',
              summary: 'Never use passive voice to dodge responsibility or sound "official."',
              outputTitle: '"Errors were experienced during the rollout process."',
              outputBody:
                'Sounds evasive and bureaucratic; readers feel talked around rather than respected.',
              breakdown: [
                { label: 'Fix', detail: '"Our update broke checkout for 18 minutes, here is what we fixed."' },
                { label: 'Effect', detail: 'Direct ownership restores trust far faster than hedging.' },
              ],
              takeaway: 'If you broke something, own the verb.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m1-l2-1',
          question: 'What is a nominalization, and why does overusing them make writing feel heavy?',
          selfCheckHint:
            'Think about turning crisp verbs ("decide", "approve") into abstract nouns ("make a decision", "give approval").',
        },
        {
          id: 'kc-c2-m1-l2-2',
          question: 'Name one legitimate situation where passive voice is better than active voice.',
          selfCheckHint:
            'Consider UX notifications or situations where the receiver of the action matters more to the reader than who performed it.',
        },
        {
          id: 'kc-c2-m1-l2-3',
          question:
            'How do "echo transitions" connect paragraphs more naturally than stock transition words like "Moreover" or "Furthermore"?',
          selfCheckHint:
            'Look at picking up a concrete concept, tension, or question from the end of one paragraph inside the opening of the next.',
        },
      ],
      assignment: {
        id: 'assign-c2-m1-l2',
        title: 'Sentence Rhythm & Flow Reconstruction',
        instructions:
          'Take a flat, passive 150-word paragraph (either write a deliberately stiff corporate blurb about remote work policies or adapt an anonymous policy paragraph) and rewrite it into a vivid, readable 2-paragraph piece (90–120 words total) using active verbs, at least one intentional short 4–6 word punch sentence, an em-dash or colon pause, and a clean echo transition between the two paragraphs.',
        deliverables: [
          'Original stiff/passive draft (~130–160 words)',
          'Rewritten 2-paragraph version (90–120 words) applying active voice, varied cadence, and echo transition',
          'Short annotation listing 3 specific structural edits you made and why',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Active Voice & Verb Strength',
            weight: 30,
            description: 'Are nominalizations and weak passive constructions converted into clear SVO action?',
          },
          {
            criterion: 'Sentence Rhythm & Pacing',
            weight: 30,
            description: 'Does sentence length vary deliberately with natural spoken cadence?',
          },
          {
            criterion: 'Paragraph Transition Quality',
            weight: 20,
            description: 'Do the two paragraphs connect seamlessly through an idea/echo bridge rather than canned connectors?',
          },
          {
            criterion: 'Diagnostic Self-Awareness',
            weight: 20,
            description: 'Do the annotations accurately explain *why* each edit improved clarity or flow?',
          },
        ],
      },
    },
    {
      slug: 'tone-simplification-personal-style',
      lessonNumber: '1.3',
      title: 'Tone Control, Simplifying Complex Ideas, Cutting Clutter, and Personal Style',
      estimatedMinutes: 45,
      objectives: [
        'Adapt register cleanly across conversational, informal, formal, and professional tones.',
        'Simplify complex or technical ideas accurately without dumbing them down.',
        'Eliminate repetition and empty modifiers to uncover an authentic personal writing voice.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Many writers think "professional" means stiff, and "simple" means childish. Both assumptions ruin great writing. True mastery means translating complex ideas into plain, confident human language while adjusting your tone to fit the audience and moment.',
            'In this lesson, we tackle register control (conversational vs. formal), simplification mechanics, cutting repetition, and developing a personal style that sounds unmistakably human.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you write for executives, beginners, or customers without calibrating tone, you lose trust immediately, too casual in a legal/compliance update feels reckless; too academic in a product email feels cold.',
            'Even more importantly, generic AI writing suffers from "average corporate voice": polite, padded, cautious, and utterly forgettable. Learning to simplify ruthlessly and speak with natural confidence is how your real voice returns.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Start with tone calibration along two axes: Warmth (distant <-> human) and Formality (casual <-> structured). "Conversational professional" sits comfortably in the middle for most marketing and business writing: clear contractions ("don’t", "you’ll"), direct "you" address, zero slang clutter, and calm authority.',
            'To simplify complex ideas without distortion, apply the Ladder of Abstraction: move rapidly between the general rule and a concrete, tangible instance. Never replace an exact technical term with a vague lie; keep the core truth and illustrate it with an everyday anchor.',
            'To cut clutter and repetition, hunt doublets ("each and every", "true and accurate"), redundant modifiers ("completely eliminate", "past history"), and ideas repeated across consecutive sentences without adding new information.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Complex jargon triggers status anxiety and mental fatigue: readers assume either the product is unnecessarily hard or the writer is hiding shallow understanding behind big words. Plain language increases processing fluency, and research in cognitive psychology consistently links higher processing fluency with stronger perceptions of clarity and credibility.',
            'Writing with confidence does not mean shouting absolutes ("100% guaranteed!"). Quiet confidence comes from specificity, direct verbs, and dropping nervous qualifiers ("kind of", "sort of", "we feel that perhaps").',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use these four practical levers to simplify and sharpen voice:',
          ],
          bullets: [
            'The Feynman Translation Check: Explain the idea as if to an intelligent friend outside your industry, spot every word that makes them squint.',
            'Register Slider: Adjust three dials, Contractions (yes/no), Sentence Length (tight/measured), and Technical Vocabulary (translated/preserved).',
            'The Qualifier Audit: Cut hedging fillers ("actually", "very", "basically", "in order to", "just") unless removing them changes factual accuracy.',
            'Voice Fingerprint Test: Read your piece alongside a competitor’s, if your sentences sound interchangeable, inject concrete observations or sharper phrasing.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'See how four drafts explain "API webhooks" to a non-technical small-business owner:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Unfiltered Jargon & Padding',
              copy: 'Webhooks represent an automated event-driven HTTP callback mechanism that facilitates real-time asynchronous data transmission between disparate software architectures whenever a predefined trigger condition is satisfied.',
              analysis:
                'Technically accurate for an engineer, completely opaque to a shop owner. Zero human anchor or everyday picture.',
            },
            {
              tier: 'average',
              label: 'Average ,  Simplified, Still Abstract',
              copy: 'A webhook is a way for two apps to talk to each other automatically. Instead of checking for updates manually, one app sends information to another app right when something happens.',
              analysis:
                'Easy to read, though slightly vague ("something happens") and lacking a vivid picture.',
            },
            {
              tier: 'good',
              label: 'Good ,  Concrete Everyday Analogy',
              copy: 'Think of a webhook like a doorbell instead of checking the porch every ten minutes. When a customer pays an invoice in Stripe, a webhook immediately pings your accounting sheet with the receipt, no manual refreshing needed.',
              analysis:
                'Accurate, immediate, and grounded in two real tools the reader already recognizes.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Confident, Memorable, Zero Clutter',
              copy: 'Without webhooks, your apps keep knocking on each other’s doors asking, "Any news yet?" A webhook flips that: the moment a customer buys, your store texts your warehouse directly, instantly, automatically, and without polling.',
              analysis:
                'Captures the technical contrast ("polling vs. push") accurately in 36 memorable words, with crisp spoken rhythm and genuine personal style.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Audience calibration shows up differently across channels:',
          ],
          scenarios: [
            {
              context: 'Executive Brief vs. Customer Blog',
              situation: 'Reporting the same security patch.',
              application:
                'Executive brief leads with scope, downtime risk, and sign-off status in tight bullets; customer blog uses warm, plain English explaining what users need (or don’t need) to do.',
            },
            {
              context: 'Technical SaaS Onboarding',
              situation: 'Helping beginners configure DNS records.',
              application:
                'Keep exact terms users must click ("TXT record") in quotes, but translate *why* it matters in everyday language.',
            },
            {
              context: 'Personal Newsletter',
              situation: 'Developing a recognizable style.',
              application:
                'Keep spoken idioms you genuinely use in real conversation and drop stiff transitions you would never say aloud.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these common pitfalls:',
          ],
          bullets: [
            'Confusing "simple" with "condescending" ("Now, boys and girls, let’s learn what money is!"). Treat readers as smart adults who simply lack this one piece of context.',
            'Keeping redundant pairs ("first and foremost", "each and every", "future plans").',
            'Trying to force a quirky "brand personality" with exclamation marks and slang when clarity isn’t solved yet.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Follow this 5-step Clutter & Voice Pass on every draft:',
          ],
          checklist: [
            'Check tone against your audience: too stiff, too casual, or calm and direct?',
            'Spot any abstract concept without an immediate concrete example or analogy.',
            'Delete doublets, filler adverbs ("very", "really", "actually"), and nervous hedges ("sort of", "maybe").',
            'Check whether two neighboring sentences say the same thing in slightly different words, merge or cut one.',
            'Ask: "Would I actually say this sentence out loud to a smart colleague over coffee?"',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your instincts on tone, simplification, and clutter removal.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great style isn’t ornament, it is precision plus natural human rhythm. Simplify complex ideas through concrete reality, strip away timid filler words, and calibrate tone to respect who is reading.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m1-l3-matrix',
          type: 'matrix-grid',
          title: 'Tone & Register Calibration Grid',
          caption:
            'How warmth and formality shift vocabulary, punctuation, and sentence shape across audiences.',
          textSummary:
            'A 2x2 grid contrasting Low/High Formality against Low/High Warmth across Casual Community, Conversational Professional, Crisp Reference/UX, and Formal Executive/Legal writing.',
          xAxisLabel: 'Warmth (Human Connection)',
          yAxisLabel: 'Formality (Structure)',
          columns: ['Low Warmth (Neutral/Crisp)', 'High Warmth (Conversational/Human)'],
          rows: ['Lower Formality (Everyday)', 'Higher Formality (Structured)'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Crisp Utility / UX Microcopy',
              summary: 'Ultra-short, direct verbs, zero fluff. Built for speed.',
              action: 'Use in buttons, error tooltips, and system checklists.',
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Conversational Professional (Sweet Spot)',
              summary: 'Uses contractions, "you", vivid examples, and calm confidence.',
              action: 'Use in blogs, newsletters, landing pages, and LinkedIn.',
              highlight: true,
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Formal / Technical / Compliance',
              summary: 'Zero slang, strict precision, unambiguous terms and caveats.',
              action: 'Use in contracts, policy notices, and technical specs.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Elevated Editorial / Executive Letter',
              summary: 'Measured cadence, rich vocabulary used sparingly, respectful poise.',
              action: 'Use in annual letters, manifestos, and whitepaper intros.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m1-l3-1',
          question: 'How do you simplify a technical topic without losing factual accuracy or sounding condescending?',
          selfCheckHint:
            'Keep the true mechanism accurate, translate abstract terms into an everyday analogy, and treat the reader as an intelligent non-specialist.',
        },
        {
          id: 'kc-c2-m1-l3-2',
          question: 'Give two examples of nervous hedging words or redundant pairs that weaken confident writing.',
          selfCheckHint:
            'Look for modifiers like "very/basically/kind of" and doublets like "each and every" or "past history."',
        },
        {
          id: 'kc-c2-m1-l3-3',
          question: 'Why does "Conversational Professional" work well across most content and copywriting formats?',
          selfCheckHint:
            'Consider how it balances human warmth and spoken rhythm with clear competence and zero slang distraction.',
        },
      ],
      assignment: {
        id: 'assign-c2-m1-l3',
        title: 'Complex Idea Simplification & Register Shift',
        instructions:
          'Pick ONE complex concept (e.g., compound interest, SSL encryption, supply-chain safety stock, or search intent) and explain it twice without AI: first in a 100–130 word plain-English explanation for an intelligent beginner using one concrete analogy; second as a 70–90 word formal executive summary.',
        deliverables: [
          'Version 1: Beginner-friendly explanation with concrete analogy (100–130 words)',
          'Version 2: Formal executive summary of the same concept (70–90 words)',
          '3 clutter words/phrases you intentionally caught and removed while editing',
        ],
        minWords: 190,
        rubric: [
          {
            criterion: 'Simplification & Analogy Accuracy',
            weight: 35,
            description: 'Does Version 1 make the mechanism clear to a non-expert without distorting the truth?',
          },
          {
            criterion: 'Tone & Register Control',
            weight: 30,
            description: 'Are the two versions unmistakably calibrated for their two different audiences?',
          },
          {
            criterion: 'Conciseness & Zero Filler',
            weight: 20,
            description: 'Is the prose free of hedging fillers, doublets, and repetition?',
          },
          {
            criterion: 'Personal Style & Flow',
            weight: 15,
            description: 'Does the writing sound human, confident, and natural when read aloud?',
          },
        ],
      },
    },
  ],
};
