import type { Module } from '../../types.ts';

export const module02: Module = {
  slug: 'communication-psychology-and-recipient-perception',
  moduleNumber: 2,
  title: 'Communication Psychology & Recipient Perception',
  description:
    'Understand how busy brains filter messages in seconds, using cognitive load management, trust signals, ethical reciprocity, social proof, framing, loss aversion, and diagnostic questions.',
  simulation: {
    id: 'sim-dm-m2',
    title: 'Winning Attention from a Skeptical, Time-Poor Buyer',
    personaRole: 'David Okafor ,  Head of Growth at a mid-stage B2B SaaS tool',
    scenarioBrief:
      'David receives 60+ cold pitches a week and deletes anything that feels manipulative, vague, or demanding. You want to start a genuine conversation about a leaky trial-to-paid email handoff you observed while testing his product.',
    constraints: [
      'Lower cognitive load, never ask David to read a wall of text or think hard just to understand what you mean.',
      'Build trust through specific observation and restraint, not hype or fake urgency.',
      'Use ethical framing and one well-crafted diagnostic question.',
    ],
    stages: [
      {
        id: 'sim-dm-m2-s1',
        stageTitle: 'Stage 1: Earn the First 5 Seconds (Attention & Cognitive Load)',
        situation:
          'David opens his inbox on mobile between two meetings. He sees your subject line and the first two lines of preview text. If his brain senses effort or a generic sales script, he archives it without scrolling.',
        prompt:
          'Write a plain, non-clickbait subject line (3–6 words) and the opening 2 sentences of your email so David’s brain immediately classifies it as relevant and low-effort.',
        selfCheckPoints: [
          'Does the subject line sound like an internal or peer note rather than a newsletter blast?',
          'Do the first two sentences prove you noticed something specific about David’s trial flow?',
          'Is there zero cognitive overload (no multi-part questions, no jargon, no bragging)?',
        ],
        debriefNote:
          'Attention is guarded by a simple filter: "Is this about my world right now, and can I understand it effortlessly?" A plain, specific subject plus a concrete product observation beats clever wordplay because it reduces suspicion and cognitive load simultaneously.',
      },
      {
        id: 'sim-dm-m2-s2',
        stageTitle: 'Stage 2: Add Credibility Without Sounding Pushy',
        situation:
          'David reads your opening and replies briefly: "Interesting, what makes you say our trial handoff is leaking? We already send 4 onboarding emails." He is slightly defensive but curious.',
        prompt:
          'Write a 3–4 sentence reply that validates his current setup, offers one piece of grounded evidence (or peer context) without bragging, and frames the hidden cost of the leak calmly.',
        selfCheckPoints: [
          'Did you avoid making him feel foolish for his current 4 emails?',
          'Did you frame the issue around what trial users feel or miss (loss framing) without exaggerating?',
          'Did you establish credibility through insight rather than empty claims ("we are the #1 agency")?',
        ],
        debriefNote:
          'When someone defends their current work, arguing directly triggers resistance. Validating what already works ("Your Day 1 and Day 3 emails are crisp") lowers ego threat, allowing them to hear the gap ("the silence between Day 4 and trial expiry").',
      },
      {
        id: 'sim-dm-m2-s3',
        stageTitle: 'Stage 3: Ask a Diagnostic Question That Sparks Self-Discovery',
        situation:
          'David replies: "Fair, Day 4 to Day 14 is pretty quiet unless they book a demo." Now you want him to see the gap himself and agree to a concrete next step.',
        prompt:
          'Write a 2–3 sentence reply ending with one thoughtful diagnostic question that helps David think about the silent majority of trial signups, plus a zero-pressure next step.',
        selfCheckPoints: [
          'Is your question open enough to make him think, yet specific enough to answer in 15 seconds?',
          'Did you avoid jumping straight to "Let’s hop on a 30-min demo" before he feels the problem matters?',
          'Does your tone remain peer-to-peer and calm?',
        ],
        debriefNote:
          'Diagnostic questions beat assertive lecturing because people trust conclusions they reach themselves. Asking "Roughly what share of those silent Day 4–14 users ever touch the integration step before expiring?" invites him to notice the leak firsthand.',
      },
    ],
  },
  lessons: [
    {
      slug: 'message-processing-attention-first-impressions-and-cognitive-load',
      lessonNumber: '2.1',
      title: 'How People Process Messages: First Impressions, Attention & Cognitive Load',
      estimatedMinutes: 35,
      objectives: [
        'Explain the two-stage way readers scan and filter incoming DMs and emails.',
        'Reduce intrinsic and extraneous cognitive load in your message layout and phrasing.',
        'Design first impressions that pass the recipient’s mental "threat vs relevance" filter.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'People do not read messages the way you write them. You write from word one to the final period; your reader glances at the sender name, subject line, paragraph shape, and first sentence, all in a couple of seconds, before deciding whether to actually read.',
            'In this lesson, you will learn what happens inside a recipient’s brain during those first moments, why "cognitive load" silently kills replies, and how to structure messages so busy minds welcome them.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'You can have the best offer or smartest insight in your industry, and still get ignored if your message triggers mental fatigue on sight. Every unread wall of text in your outbox is usually a cognitive-load failure, not a product failure.',
            'Once you understand how attention and working memory filter incoming messages, you stop blaming "cold outreach doesn’t work" and start designing messages people genuinely enjoy opening.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Psychologists distinguish between fast, automatic pattern-matching (often called System 1 in dual-process models) and slower, deliberate analytical reading (System 2). When an inbox notification pops up, automatic pattern-matching handles the triage: "Friend or stranger? Safe or spam? Easy or exhausting?"',
            'Cognitive Load Theory (originally developed in educational psychology by John Sweller) explains that working memory has a strict capacity limit. Visual clutter, unfamiliar jargon, dense paragraphs, and multiple asks inside one message create extraneous cognitive load, mental friction that burns up attention before your actual idea even gets evaluated.',
          ],
          callout: {
            label: 'Psychological Mechanism vs. Heuristic',
            body: 'Working-memory limits and processing fluency are well-documented cognitive mechanisms. The "3-second inbox scan" is a practical practitioner heuristic capturing how fast recipients apply that filter in real life.',
            tone: 'insight',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Every incoming message passes through three rapid gates before a person decides to reply:',
          ],
          bullets: [
            'Gate 1 ,  Pattern & Safety Check: Does the sender name, subject, and opening line look like an authentic person or a mass broadcast?',
            'Gate 2 ,  Visual Effort Check: When the email opens, does whitespace make it look effortless, or does a 12-line block of text scream "homework"?',
            'Gate 3 ,  Relevance & Clarity Check: Within 10 words, can the reader tell why you chose THEM and what single point you are making?',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['See how attention and cognitive load play out across four versions of an outreach email to a SaaS Product Manager:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Dense wall of text, heavy jargon, triple ask',
              context: 'Cold email to a Product Manager',
              copy: 'Subject: Revolutionizing Your Cross-Functional Product Feedback Ecosystem!\nHi Priya, I wanted to introduce our all-in-one AI-enabled customer intelligence platform that aggregates multi-channel user sentiment across Intercom, Zendesk, Slack, and app store reviews so product teams can align roadmaps, eliminate silos, and maximize retention KPIs. Could you let me know who handles product operations, whether you are evaluating tools for Q3, and if Thursday at 2 PM works for a quick demo?',
              analysis:
                'Fails all three gates. Gate 1 sees hype punctuation and "Revolutionizing"; Gate 2 sees a dense 75-word block; Gate 3 asks three separate questions at once, overloading working memory.',
            },
            {
              tier: 'average',
              label: 'Average ,  Spaced better, still demands effort to connect the dots',
              context: 'Cold email to a Product Manager',
              copy: 'Subject: Quick question about user feedback\nHi Priya,\n\nWe help B2B SaaS product teams organize user feedback from support tickets and reviews into one clear roadmap view.\n\nAre you currently using a dedicated tool for sorting feature requests, or tracking them manually? Happy to share how similar teams handle this.',
              analysis:
                'Easier on the eyes because of line breaks, and asks one clear question. Yet the opening is generic, Priya has no idea why you picked her specifically.',
            },
            {
              tier: 'good',
              label: 'Good ,  Low load, clear context, single focus',
              context: 'Cold email to a Product Manager',
              copy: 'Subject: Feature requests in your support portal\nHi Priya ,  noticed your public roadmap has 40+ active comments from power users this month.\n\nWhen feedback piles up across both Zendesk and that board, PMs usually spend Monday mornings tagging duplicates by hand.\n\nHow are you keeping those two lists synced right now?',
              analysis:
                'Plain subject line passes the spam filter. Short 1–2 line paragraphs drop visual load to near zero. Connects to her actual public roadmap immediately.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Instant recognition, minimal friction, effortless reply',
              context: 'Cold email to a Product Manager',
              copy: 'Subject: Your public roadmap + Zendesk tags\nHi Priya ,  saw your post about cleaning up Q3 feature requests.\n\nYour public board already gets great user detail, though three top requests there look nearly identical to complaints in your G2 reviews.\n\nAre you merging those channels manually right now, or do you already have a clean system for it?',
              analysis:
                'Passes Gate 1 like a colleague’s note, Gate 2 with airy spacing, and Gate 3 with specific proof (public board + G2 reviews). One binary-style question makes replying effortless.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Applying cognitive-load design across channels:'],
          scenarios: [
            {
              context: 'Cold outreach',
              situation: 'Messaging a busy restaurant owner on Instagram DM.',
              application:
                'Keep the first DM under 25 words on two short lines. A wall of text on Instagram mobile creates instant scroll fatigue.',
            },
            {
              context: 'Business communication',
              situation: 'Sending project options to an overwhelmed client.',
              application:
                'Never bury 4 options inside one paragraph. Give a 1-sentence recommendation first, then 2–3 cleanly labelled bullet choices.',
            },
            {
              context: 'Marketing emails',
              situation: 'Writing a promotional product email.',
              application:
                'Focus each email on ONE core idea and ONE primary CTA. Competing banners, sidebars, and three different offers split attention and reduce clicks.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Common ways writers accidentally spike cognitive load:'],
          bullets: [
            'Asking two or three different questions at the end of one email ("Do you handle this, or someone else, and are you free Tuesday?").',
            'Writing 5–7 line paragraphs that turn into 15-line walls on a smartphone screen.',
            'Using clever, mysterious subject lines ("Quick favor?") that feel like a trick once opened, destroying first-impression trust.',
            'Listing five unrelated benefits in one bullet-free paragraph.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use the **3-Gate Mobile Scan Test** before hitting send:'],
          checklist: [
            'Preview Check: Does the subject + first 8 words look like a real peer message, not a marketing blast?',
            'Squint Test: Shrink the message to phone width, is every paragraph 1–3 lines with clear whitespace?',
            'One-Idea Rule: Can a tired reader state your single main point in 5 words after one glance?',
            'Single-Ask Rule: Is there only ONE clear question or action at the end?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Test your grasp of attention filters and cognitive load.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Attention is earned by lowering effort, not raising volume. When your message looks light, reads cleanly, and sticks to one clear point, the reader’s brain stays open long enough to hear what you have to say.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-1-flowchart',
          type: 'flowchart',
          title: 'The 3-Gate Inbox Filter',
          caption: 'How a recipient’s mind evaluates an incoming message before giving it full attention.',
          textSummary:
            'Flowchart showing Gate 1 (Pattern & Safety Check -> Spam/Delete vs Continue), Gate 2 (Visual Effort Check -> Archive for Later vs Scan), and Gate 3 (Relevance & Clarity -> Ignore vs Read & Reply).',
          direction: 'vertical',
          nodes: [
            { id: 'n1', label: 'Message Arrives (Subject + Preview)', kind: 'start' },
            { id: 'n2', label: 'Gate 1: Human Peer or Mass Pitch?', detail: 'Triggered by fake familiarity, hype, or template openers', kind: 'decision' },
            { id: 'n3', label: 'Delete / Mark Spam', kind: 'outcome' },
            { id: 'n4', label: 'Gate 2: Low or High Visual Effort?', detail: 'Dense 8-line block triggers "read later" avoidance', kind: 'decision' },
            { id: 'n5', label: 'Archive "For Later" (Never)', kind: 'outcome' },
            { id: 'n6', label: 'Gate 3: Specific Relevance + 1 Easy Ask?', detail: 'Clear connection to their world right now', kind: 'decision' },
            { id: 'n7', label: 'Careful Read & Reply', kind: 'outcome' },
          ],
          edges: [
            { from: 'n1', to: 'n2' },
            { from: 'n2', to: 'n3', label: 'Looks automated' },
            { from: 'n2', to: 'n4', label: 'Looks human' },
            { from: 'n4', to: 'n5', label: 'Wall of text' },
            { from: 'n4', to: 'n6', label: 'Airy & scannable' },
            { from: 'n6', to: 'n7', label: 'Clear & specific' },
          ],
        },
        {
          id: 'vb-2-1-comparison',
          type: 'comparison-diagram',
          title: 'Sources of Cognitive Load in Messages',
          caption: 'Separating useful complexity from needless mental friction.',
          textSummary:
            'Compares Extraneous Load (jargon, walls of text, multiple CTAs) that you should eliminate with Intrinsic Relevance (clear product context) that you should keep.',
          leftLabel: 'Extraneous Friction (Eliminate)',
          rightLabel: 'Helpful Signal (Keep)',
          rows: [
            { dimension: 'Paragraphs', left: '6–10 line blocks without breaks', right: '1–3 line conversational chunks' },
            { dimension: 'Vocabulary', left: 'Abstract buzzwords ("synergistic ecosystem")', right: 'Concrete everyday nouns ("checkout page")' },
            { dimension: 'Questions', left: 'Three unrelated asks at the end', right: 'One simple, easy-to-answer question' },
            { dimension: 'Subject Line', left: 'Vague clickbait ("Quick question!!")', right: 'Calm, literal topic ("Your Q3 roadmap board")' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-1-1',
          question: 'Why does a 10-line single paragraph often fail even if every sentence inside it is well written?',
          selfCheckHint: 'Think about Gate 2 (Visual Effort Check) on a mobile screen before a person starts reading.',
        },
        {
          id: 'kc-2-1-2',
          question: 'What is extraneous cognitive load in an email, and give two examples of it?',
          selfCheckHint: 'Anything that forces the reader to spend mental energy decoding formatting, jargon, or competing asks rather than your core idea.',
        },
        {
          id: 'kc-2-1-3',
          question: 'Why do trick subject lines like "Re: our call" backfire psychologically?',
          selfCheckHint: 'What happens to first-impression trust the instant the reader realises they were misled?',
        },
      ],
      assignment: {
        id: 'assign-dm-2-1',
        title: 'Redesign a High-Load Email to Pass All Three Inbox Gates',
        instructions:
          'Diagnose the cognitive-load failures in the email below across all 3 gates, then rewrite it so a busy recipient on mobile can scan, understand, and answer it effortlessly in under 15 seconds.',
        scenarioContext:
          'High-Load Draft:\nSubject: Unlocking Next-Gen Operational Scalability for Your Remote Team!!\n"Hi Chris, Hope all is great! We are a cutting-edge productivity partner helping fast-paced remote organizations streamline asynchronous documentation, eliminate meeting bloat, and empower cross-departmental visibility using intuitive knowledge workflows. Given your rapid hiring across engineering and product, I wanted to see if you are currently experiencing documentation bottlenecks, who oversees internal ops tools at your company, and whether you might have 20 minutes next Tuesday or Wednesday to review a customized walkthrough?"',
        deliverables: [
          'A short diagnosis (3 bullet points) naming what fails at Gate 1, Gate 2, and Gate 3.',
          'A redesigned subject line + email (under 75 words) formatted for mobile readability with one clear ask.',
        ],
        minWords: 110,
        rubric: [
          { criterion: 'Psychology', weight: 30, description: 'Correctly diagnoses and eliminates extraneous cognitive load.' },
          { criterion: 'Clarity', weight: 25, description: 'Single clear point and plain vocabulary.' },
          { criterion: 'Structure', weight: 20, description: 'Clean whitespace, short chunks, realistic peer subject line.' },
          { criterion: 'CTA effectiveness', weight: 15, description: 'Single low-friction ask instead of three competing questions.' },
          { criterion: 'Naturalness', weight: 10, description: 'Reads calmly without hype or AI phrasing.' },
        ],
      },
    },
    {
      slug: 'trust-reciprocity-social-proof-and-authority',
      lessonNumber: '2.2',
      title: 'Trust, Reciprocity, Social Proof & Authority in Written Messages',
      estimatedMinutes: 40,
      objectives: [
        'Build genuine trust signals in short messages without empty bragging or name-dropping.',
        'Apply ethical reciprocity, giving real value first, without creating strings-attached sleaze.',
        'Use grounded social proof and earned authority carefully without inventing numbers or fake urgency.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'When a stranger reads your DM or email, their default setting is skepticism. Why? Because most cold messages exaggerate, flatter, or ask for a favour without earning it.',
            'In this lesson, you will learn how four classic psychological levers, Trust, Reciprocity, Social Proof, and Authority, actually work in written messages, and how to use them honestly without sounding desperate or manipulative.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Without trust, even a crystal-clear message gets ignored. Readers ask silently: "Do you actually understand my world? Are you credible? What is the catch?"',
            'Understanding these mechanisms keeps you from using cheap tricks, like sending a fake "free audit" PDF that is really a sales brochure, or dropping vague claims like "we helped brands 10x revenue", and shows you how real credibility is built in two sentences.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'In persuasion psychology (popularised by Robert Cialdini’s research on influence), people rely on mental shortcuts when deciding whom to trust under uncertainty:',
          ],
          bullets: [
            'Reciprocity: Humans feel a natural pull to respond when someone gives them something genuinely useful first, provided it feels freely given, not like bait.',
            'Social Proof: When unsure, people look at what peers in a similar situation already did or experienced. Relevance matters more than fame: a tiny story about a peer like them beats a logo from an unrelated giant.',
            'Authority: People defer to demonstrated expertise. In writing, authority comes from sharp diagnosis ("I noticed X happens because of Y"), not from self-praise ("I am a leading expert").',
            'Trust Calibration: Trust grows when your claims are specific, bounded, and honest about trade-offs, even admitting who something is NOT for.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Here is how each lever translates into honest, low-friction sentences:',
          ],
          bullets: [
            'Reciprocity without strings: Offer one concrete observation, micro-fix, or tailored insight right inside the message, not gated behind "book a call to get your free audit".',
            'Relevant Social Proof: Name the peer situation and the tangible shift ("When we rewrote the onboarding checklist for a 20-person accounting SaaS, support tickets about setup dropped noticeably"), and never invent fake percentages.',
            'Demonstrated Authority: Explain the mechanism behind a problem in one calm sentence so the reader thinks, "This person clearly knows their craft."',
            'Trust through restraint: Avoid absolute promises ("guaranteed results", "100% boost") and allow an easy exit ("No pressure if this isn’t a priority this quarter").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare how four senders try to establish trust and authority in a B2B outreach message:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fake authority, vague social proof, strings-attached "gift"',
              context: 'Cold email to a dental clinic owner',
              copy: 'Hi Dr. Nair, As an award-winning top-1% growth agency trusted by thousands of businesses worldwide, we would love to gift you a FREE $2,000 marketing audit! Reply YES to schedule your mandatory strategy session before spots fill up!',
              analysis:
                'Triggers every distrust alarm: unverified bragging ("top-1%", "thousands of businesses"), fake gift pricing ("$2,000 audit"), and manipulative urgency ("mandatory", "before spots fill up").',
            },
            {
              tier: 'average',
              label: 'Average ,  Claims expertise, asks before giving',
              context: 'Cold email to a dental clinic owner',
              copy: 'Hi Dr. Nair, We specialize in helping local dental clinics get more patient bookings through Google Ads and follow-up emails. We have worked with several clinics across the region. Can we set up a quick 15-minute call so I can show you our process?',
              analysis:
                'Polite and believable, yet weak on authority and reciprocity. Anyone can claim "we have worked with several clinics". Nothing in the email proves real insight.',
            },
            {
              tier: 'good',
              label: 'Good ,  Demonstrated observation + peer relevance',
              context: 'Cold email to a dental clinic owner',
              copy: 'Hi Dr. Nair ,  I checked your clinic’s booking page on mobile today. Right now, new patients have to fill out an 11-field form before seeing available times, which usually causes mobile visitors to quit midway.\n\nWe helped two family practices shorten that flow to a 2-step time picker first, then details. Happy to send over a 3-bullet sketch of how that looks on your page?',
              analysis:
                'Builds authority by spotting an exact friction point (11-field form before times) and uses grounded, relatable social proof ("two family practices"). Gives value up front with zero call pressure.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Honest reciprocity, sharp mechanism, calm restraint',
              context: 'Cold email to a dental clinic owner',
              copy: 'Hi Dr. Nair ,  looked up SmileCare’s mobile booking page after seeing your local ads.\n\nTwo details stood out: the page asks for insurance ID before showing open slots, and clicking "Call Now" opens a desktop-style number rather than tap-to-call on Android. Fixing just those two usually stops paid clicks from leaking.\n\nNo pitch attached, feel free to pass that to your web person. If you ever test a shorter mobile booking flow like the ones we built for two clinics in Austin, I’m happy to share notes.',
              analysis:
                'Masterclass in trust. Gives two immediately usable fixes for free (real reciprocity), demonstrates diagnostic authority without bragging, cites relevant peers, and removes sales pressure ("feel free to pass that to your web person").',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Using psychological trust levers across different contexts:'],
          scenarios: [
            {
              context: 'Marketing emails',
              situation: 'Sending a product recommendation email to subscribers.',
              application:
                'Instead of saying "Everyone loves this!", include one honest customer quote explaining what problem they struggled with before buying and who the product is NOT ideal for. Balanced honesty raises trust.',
            },
            {
              context: 'Client conversations',
              situation: 'Proposing a strategy change to a cautious retainer client.',
              application:
                'Lead with authority by explaining the mechanism ("Because repeat buyers already know our brand, sending a long intro hurts clicks"), backed by one specific observation from their past campaign.',
            },
            {
              context: 'Sales situations',
              situation: 'Following up with a lead who went quiet after seeing pricing.',
              application:
                'Send a genuinely helpful resource tied to their stated goal, without asking for a meeting, to restart goodwill cleanly.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Avoid these trust-destroying shortcuts:'],
          bullets: [
            'Inventing or inflating numbers ("helped 500+ clients", "guaranteed 3x ROI"), one skeptical question destroys credibility.',
            'Using "Trojan horse reciprocity": calling a 15-minute sales pitch a "free consultation" or "free audit".',
            'Mismatching social proof: bragging about a Fortune 500 logo when pitching a 6-person local bakery (they assume you are too expensive and irrelevant).',
            'Explaining your authority with adjectives ("expert", "guru", "world-class") instead of sharp observations.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Check your outreach against the **4-Pillar Trust Filter**:'],
          checklist: [
            'Observation Check: Did I prove I looked closely at THIS person’s real situation?',
            'Gift Check: Does the recipient get one clear, usable insight even if they never reply?',
            'Peer-Match Check: Is any proof I mention from someone similar in size and situation to the reader?',
            'Restraint Check: Did I remove all exaggerated claims, fake numbers, and forced urgency?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Test how well you can separate authentic trust signals from manipulative tricks.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Trust in writing is built by showing, not claiming. A small real observation, a freely shared insight, and peer-matched proof quietly demonstrate competence, while exaggerated hype does the exact opposite.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-2-matrix',
          type: 'matrix-grid',
          title: 'Ethical Influence vs. Cheap Manipulation',
          caption: 'How the exact same psychological principle lands depending on honesty and intent.',
          textSummary:
            '2x4 matrix comparing Ethical Application versus Manipulative Misuse across Reciprocity, Social Proof, Authority, and Restraint.',
          xAxisLabel: 'Application Style',
          yAxisLabel: 'Psychological Lever',
          columns: ['Ethical & Effective', 'Manipulative & Backfires'],
          rows: ['Reciprocity', 'Social Proof', 'Authority', 'Trust Calibration'],
          cells: [
            { rowIndex: 0, colIndex: 0, title: 'Real Micro-Insight', summary: 'Share one usable fix right in the message with no strings.', highlight: true },
            { rowIndex: 0, colIndex: 1, title: 'Bait "Free Audit"', summary: 'Hides a generic sales deck behind a 30-minute call.' },
            { rowIndex: 1, colIndex: 0, title: 'Peer-Matched Story', summary: 'Names a similar company type and real shift.' },
            { rowIndex: 1, colIndex: 1, title: 'Inflated Logo Drop', summary: 'Unrelated giant logos or invented percentages.' },
            { rowIndex: 2, colIndex: 0, title: 'Sharp Diagnosis', summary: 'Explains why a bottleneck is happening clearly.', highlight: true },
            { rowIndex: 2, colIndex: 1, title: 'Self-Titled Hype', summary: '"Award-winning top-1% industry guru."' },
            { rowIndex: 3, colIndex: 0, title: 'Honest Trade-Offs', summary: 'Admits boundaries and offers an easy opt-out.' },
            { rowIndex: 3, colIndex: 1, title: 'Fake Scarcity', summary: '"Only 2 spots left today!" on an automated blast.' },
          ],
        },
        {
          id: 'vb-2-2-relationship',
          type: 'relationship-diagram',
          title: 'How Trust Compounds in Early Outreach',
          caption: 'Specific observation earns authority; honest reciprocity earns a reply.',
          textSummary:
            'Hub-and-spoke relationship diagram linking Specific Observation, Diagnostic Authority, Unconditional Reciprocity, and Peer Social Proof to Recipient Trust.',
          pattern: 'hub-spoke',
          entities: [
            { id: 'trust', label: 'Recipient Trust', role: 'Central outcome enabling honest dialogue', isPrimary: true },
            { id: 'obs', label: 'Specific Observation', role: 'Proves real effort and attention' },
            { id: 'auth', label: 'Diagnostic Authority', role: 'Shows why the issue occurs' },
            { id: 'recip', label: 'Free Micro-Value', role: 'Lowers guard via goodwill' },
            { id: 'proof', label: 'Peer Social Proof', role: 'Reduces perceived risk' },
          ],
          connections: [
            { from: 'obs', to: 'trust', label: 'Proves you are not a bot', direction: 'one-way' },
            { from: 'auth', to: 'trust', label: 'Demonstrates craft', direction: 'one-way' },
            { from: 'recip', to: 'trust', label: 'Shifts frame from take to give', direction: 'one-way' },
            { from: 'proof', to: 'trust', label: 'Shows similar peers succeeded', direction: 'one-way' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-2-1',
          question: 'Why does offering a "free 30-minute audit call" fail to trigger genuine reciprocity?',
          selfCheckHint: 'Who pays the time cost first, and does the offer feel freely given or like a sales trap?',
        },
        {
          id: 'kc-2-2-2',
          question: 'When pitching a 12-person regional accounting firm, why might bragging about working with a global tech giant actually hurt?',
          selfCheckHint: 'Consider peer relevance, budget fears, and "is this built for someone like me?"',
        },
        {
          id: 'kc-2-2-3',
          question: 'How do you demonstrate authority in two sentences without calling yourself an expert?',
          selfCheckHint: 'Diagnose a specific cause-and-effect problem in their work accurately.',
        },
      ],
      assignment: {
        id: 'assign-dm-2-2',
        title: 'Write a Value-First Outreach Email Using Honest Trust Levers',
        instructions:
          'Pick a real or realistic small-to-mid-sized business (e-commerce store, SaaS tool, local clinic, or agency). Imagine one specific flaw on their public website, checkout, or content. Write a 75–100 word cold email that demonstrates authority through diagnosis, gives one free usable fix (reciprocity), includes realistic peer-matched social proof (no invented stats), and closes without pressure.',
        deliverables: [
          'The 75–100 word cold email.',
          '4 short annotations labelling where you applied Observation, Reciprocity, Authority, and Peer Proof.',
        ],
        minWords: 130,
        rubric: [
          { criterion: 'Psychology', weight: 30, description: 'Applies reciprocity, authority, and peer proof naturally and ethically.' },
          { criterion: 'Personalisation', weight: 25, description: 'Grounded in a concrete, believable observation of the target business.' },
          { criterion: 'Clarity', weight: 20, description: 'Simple plain English; no hype or fabricated statistics.' },
          { criterion: 'Naturalness', weight: 15, description: 'Calm peer tone without pushy sales language.' },
          { criterion: 'CTA effectiveness', weight: 10, description: 'Respectful, low-friction closing.' },
        ],
      },
    },
    {
      slug: 'framing-loss-aversion-emotion-logic-and-asking-questions',
      lessonNumber: '2.3',
      title: 'Framing Effects, Loss Aversion, Emotional vs Rational Decisions & Asking Questions',
      estimatedMinutes: 40,
      objectives: [
        'Use gain framing and loss framing deliberately without manufacturing fear.',
        'Balance emotional resonance (why someone cares) with rational justification (why it makes sense).',
        'Ask crisp, low-friction questions that invite thoughtful replies rather than yes/no dead ends.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Two messages can carry the exact same factual information and get completely different reactions, purely because of how the situation is framed, which feeling it touches first, and what kind of question sits at the end.',
            'In this lesson, we connect four powerful communication tools: Framing Effects, Loss Aversion, the balance between Emotion and Logic, and the Psychology of Asking Questions.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most mediocre outreach describes a service in neutral, forgettable terms ("We offer email copywriting services"). Neutral descriptions fail to move anyone because human beings rarely change habits unless staying the same feels uncomfortable or the new path feels unmistakably appealing.',
            'At the same time, pushing fake fear ("Your business will fail if you ignore this!") destroys trust. Knowing how to frame real stakes calmly, and follow up with the right question, turns passive readers into active conversational partners.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'In behavioural economics and Prospect Theory (pioneered by Daniel Kahneman and Amos Tversky), two findings matter deeply for everyday communicators:',
          ],
          bullets: [
            'Framing Effects: People react differently to identical facts depending on whether they are presented as a gain ("keep 90% of leads") or a loss ("lose 10% of leads").',
            'Loss Aversion: Under uncertainty, people generally feel the sting of losing something they already have (or wasting effort already spent) more sharply than the pleasure of an equivalent new gain. Note: Loss framing works best when pointing out real waste already happening, not inventing scary threats.',
            'Emotion Starts, Logic Justifies: People rarely act on spreadsheets alone; frustration, relief, pride, or worry creates the impulse to move, while clear facts and ROI logic give them permission to say yes (and defend the choice to a boss or partner).',
            'The Psychology of Questions: A closed demand ("Can we book 30 minutes?") triggers a defensive reflex ("I’m busy -> No"). An open, curious, specific question ("How are you handling X right now?") triggers an active mental search for the answer.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Put these four concepts together in a clean sequence inside your messages:',
          ],
          bullets: [
            '1. Frame the real stakes: Highlight what the recipient is quietly leaking right now (wasted ad spend, slow manual hours, lost warm replies) rather than only promising vague future upside.',
            '2. Touch the human feeling first: Name the frustration or relief in plain language ("spending Sunday nights fixing broken invoices").',
            '3. Back it with simple logic: Give one concrete reason the fix works ("one template with auto-reminders").',
            '4. End with a calibrated question: Use interest-check questions for cold outreach ("Worth sharing how we fixed that?"), and diagnostic questions once engaged ("Where do most leads drop off after the quote?").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: ['Compare four approaches to framing an offer and asking a question to an agency founder:'],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fear-mongering hype + demanding closed CTA',
              context: 'Cold DM to a digital agency owner',
              copy: 'You are bleeding thousands of dollars every single week by not automating your client reporting! Competitors are crushing you while your team wastes hours! Book a call on my Calendly link today before you fall further behind!',
              analysis:
                'Weaponises loss aversion with wild assumptions ("bleeding thousands", "competitors are crushing you"). Sounds aggressive and manipulative, and drops a naked calendar link as a demand.',
            },
            {
              tier: 'average',
              label: 'Average ,  Purely rational gain frame, weak emotional pull',
              context: 'Cold DM to a digital agency owner',
              copy: 'Hey Leo, I help agencies automate their monthly client reports so their account managers save time and increase efficiency. Would you like to jump on a 15-minute call this week to learn more?',
              analysis:
                'Safe and logical, yet flat. "Save time and increase efficiency" has zero emotional picture, and "jump on a 15-minute call" asks for high commitment too early.',
            },
            {
              tier: 'good',
              label: 'Good ,  Relatable waste frame + simple logic + soft question',
              context: 'Cold DM to a digital agency owner',
              copy: 'Hey Leo ,  saw your agency manages 20+ retainer clients now. Usually around that stage, account managers end up spending the first three days of every month screenshotting dashboards instead of doing client strategy. We build automated client reports that pull cleanly from your existing tools. Is reporting still mostly manual on your team?',
              analysis:
                'Touches a real operational headache (first 3 days lost to screenshots = loss frame + emotion), gives logical grounding ("from your existing tools"), and ends with a low-effort diagnostic question.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Vivid human relief + clear framing + effortless question',
              context: 'Cold DM to a digital agency owner',
              copy: 'Hey Leo ,  noticed you just hired another account manager.\n\nMost agencies at your size pay senior people to spend the first 48 hours of every month copying metrics into slide decks, when clients really only skim the top three numbers anyway.\n\nWe turn those dashboards into a clean 1-page automated summary so your team gets those two days back. Are your AMs still building month-end decks by hand?',
              analysis:
                'Balances emotion (paying senior staff for grunt work), real loss framing (48 hours wasted every month), rational insight (clients skim top 3 numbers), and a conversational yes/no-plus-context question.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: ['Framing, emotion/logic balance, and questions in action:'],
          scenarios: [
            {
              context: 'Marketing emails',
              situation: 'Re-engaging trial users who never finished setup.',
              application:
                'Frame around the effort they already invested ("Your workspace is already 70% built, don’t let your imported contacts sit unused") rather than starting from zero.',
            },
            {
              context: 'Business communication',
              situation: 'Convincing leadership to pay for better customer onboarding documentation.',
              application:
                'Pair human pain (support reps answering the same 5 questions daily) with rational math (hours saved per week across the team).',
            },
            {
              context: 'Sales situations',
              situation: 'A prospect says "We’ll probably wait until next quarter."',
              application:
                'Ask a calm diagnostic question instead of pushing: "Totally fair, just so I understand, is next quarter about budget timing, or does this problem feel small enough to wait?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: ['Avoid these framing and questioning missteps:'],
          bullets: [
            'Fake doom-and-gloom loss framing ("Your store is dying!"): exaggerating creates instant distrust.',
            'All emotion, zero logic: inspiring or frustrating the reader without explaining how the fix actually works leaves them skeptical.',
            'All logic, zero emotion: throwing raw stats without connecting to a frustration the person feels daily.',
            'Asking vague open questions in a cold first touch ("What are your biggest Q4 goals?"), strangers will not write you an essay.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: ['Use the **Frame-Feel-Fix-Ask** pattern when writing persuasive messages:'],
          checklist: [
            'Frame: Identify what is silently being lost or wasted right now (time, warm traffic, good leads), truthfully, without drama.',
            'Feel: Describe that friction in everyday human terms the reader recognises instantly.',
            'Fix: State the logical, practical solution in one plain sentence.',
            'Ask: Match the question to the relationship stage, tiny interest-check for cold contacts; diagnostic question for warm contacts.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: ['Check your grasp of framing, emotion-logic balance, and question design.'],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Facts alone rarely move people, and hype makes people run. When you frame real everyday waste honestly, pair human feeling with simple logic, and end with a thoughtful low-friction question, you invite genuine dialogue instead of resistance.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-2-3-interactive',
          type: 'interactive-demo',
          title: 'Same Offer, Three Psychological Frames',
          caption: 'Compare how identical facts land when framed as Neutral Feature, Pure Gain, or Grounded Loss/Waste.',
          textSummary:
            'Interactive comparison allowing learners to toggle between Neutral Feature Frame, Gain Frame, and Grounded Loss Frame for a B2B calendar-booking tool.',
          prompt: 'Select a framing angle for pitching a faster lead-routing tool to a sales manager:',
          controlLabel: 'Framing Mode',
          controls: [
            {
              id: 'neutral',
              label: 'Neutral Feature',
              summary: 'States what the tool does without emotional or risk framing.',
              outputTitle: 'Neutral Feature Framing',
              outputBody: '"Our software routes inbound demo requests to sales reps automatically based on territory and availability."',
              breakdown: [
                { label: 'Emotion', detail: 'Near zero, reads like a manual entry.' },
                { label: 'Urgency', detail: 'None; reader thinks "good for you" and moves on.' },
              ],
              takeaway: 'Feature statements inform; they rarely motivate action on their own.',
            },
            {
              id: 'gain',
              label: 'Gain Frame',
              summary: 'Highlights positive upside of adopting the tool.',
              outputTitle: 'Gain Framing',
              outputBody: '"Instant lead routing lets your reps call warm inbound signups in under 2 minutes, helping you book more qualified demos from your existing ads."',
              breakdown: [
                { label: 'Emotion', detail: 'Aspiration and momentum ("book more qualified demos").' },
                { label: 'Best Use', detail: 'Works well when the buyer is already actively shopping for growth.' },
              ],
              takeaway: 'Gain framing feels optimistic and clear when buyers already want improvement.',
            },
            {
              id: 'loss',
              label: 'Grounded Loss / Waste Frame',
              summary: 'Highlights real silent waste already happening today.',
              outputTitle: 'Grounded Loss / Waste Framing',
              outputBody: '"When inbound demo forms wait 4 hours in a shared inbox, high-intent buyers you already paid to attract often cool off or book a competitor before lunch."',
              breakdown: [
                { label: 'Emotion', detail: 'Mild frustration at paying for ads that go cold.' },
                { label: 'Logic', detail: 'Ties speed directly to wasted acquisition effort, without fake panic.' },
              ],
              takeaway: 'Pointing out quiet waste in effort already spent often motivates faster than abstract future gains.',
            },
          ],
        },
        {
          id: 'vb-2-3-decision-tree',
          type: 'decision-tree',
          title: 'Choosing the Right Closing Question by Stage',
          caption: 'Never ask a cold stranger an essay question, and never waste a warm reply on a generic CTA.',
          textSummary:
            'Decision tree routing cold outreach, warm reply, and stalled thread to Interest-Check Question, Diagnostic Question, or Gentle Exit Question.',
          rootQuestion: 'What is your current relationship with the recipient?',
          branches: [
            {
              id: 'b1',
              condition: 'Cold first touch (never spoken before)',
              recommendation: 'Ask a 1-second relevance or interest check.',
              outcome: 'e.g., "Worth sending over a 2-minute breakdown?" or "Are you handling X manually right now?"',
            },
            {
              id: 'b2',
              condition: 'Warm reply (they expressed curiosity or mild pushback)',
              recommendation: 'Ask a specific diagnostic question to uncover root friction.',
              outcome: 'e.g., "Where do most signups stall, before connecting data or after the first report?"',
            },
            {
              id: 'b3',
              condition: 'Post-proposal / stalled decision',
              recommendation: 'Ask a no-pressure clarity check.',
              outcome: 'e.g., "Is the main pause around timing this month, or something in the scope itself?"',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-2-3-1',
          question: 'Why does pointing out "wasted effort you already paid for" often feel more compelling than promising a brand-new bonus?',
          selfCheckHint: 'Recall loss aversion: people dislike losing existing value or sunk effort more than missing an abstract new gain.',
        },
        {
          id: 'kc-2-3-2',
          question: 'Why is asking "What are your top three marketing challenges this year?" a bad closing question for a cold email?',
          selfCheckHint: 'Consider the mental effort required from a stranger who does not know or trust you yet.',
        },
        {
          id: 'kc-2-3-3',
          question: 'What happens if a message is 100% emotional frustration with zero logical explanation?',
          selfCheckHint: 'Think about how buyers justify decisions, both to themselves and to colleagues.',
        },
      ],
      assignment: {
        id: 'assign-dm-2-3',
        title: 'Reframe One Offer Three Ways & Craft Calibrated Questions',
        instructions:
          'Imagine you are writing to an e-commerce apparel brand whose product pages look great, but whose post-purchase emails only send a plain payment receipt, missing a chance to educate buyers on fabric care and cross-sell matching items. Write: (1) a Gain-Framed paragraph, (2) an Ethical Loss/Waste-Framed paragraph, and (3) three different closing questions (one for a cold first touch, one for a warm curious reply, one for a stalled thread).',
        deliverables: [
          'Gain-framed pitch snippet (40–60 words).',
          'Grounded loss/waste-framed pitch snippet (40–60 words, zero exaggeration).',
          '3 stage-calibrated questions (Cold, Warm, Stalled) with a 1-sentence reason each fits its stage.',
        ],
        minWords: 150,
        rubric: [
          { criterion: 'Psychology', weight: 30, description: 'Accurately applies gain vs loss framing and emotion/logic balance.' },
          { criterion: 'CTA effectiveness', weight: 25, description: 'Each question matches its relationship stage with low friction.' },
          { criterion: 'Clarity', weight: 20, description: 'Plain, vivid phrasing with zero exaggerated fear-mongering.' },
          { criterion: 'Naturalness', weight: 15, description: 'Reads like a calm human advisor.' },
          { criterion: 'Relevance', weight: 10, description: 'Grounded in the apparel post-purchase scenario.' },
        ],
      },
    },
  ],
};
