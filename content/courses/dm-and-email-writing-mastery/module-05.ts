import type { Module } from '../../types.ts';

export const module05: Module = {
  slug: 'direct-message-mastery',
  moduleNumber: 5,
  title: 'Direct Message (DM) Mastery',
  description:
    'Master real conversations in crowded DM inboxes: natural cold and warm openings, LinkedIn vs Instagram outreach, networking and partnerships, meaningful questions, handling silence, and turning chats into meetings without sounding spammy.',
  simulation: {
    id: 'sim-c1-m5',
    title: 'The Uninterested Prospect: Continuing a Cold DM Naturally',
    personaRole: 'Kieran, Founder of a boutique 8-person web design studio on LinkedIn',
    scenarioBrief:
      'You want to explore becoming Kieran’s go-to freelance email copywriter for his client retainers. He replies to your first DM with minimal energy: "Thanks, we mostly handle copy in-house right now." Most writers either give up instantly or pitch aggressively, your job is to continue naturally without being pushy.',
    constraints: [
      'Keep every DM under 55 words, write like a real LinkedIn chat, not an email.',
      'Acknowledge his reply gracefully; never argue with "we handle it in-house".',
      'Ask one thoughtful, low-pressure question or leave a helpful door open.',
    ],
    stages: [
      {
        id: 'sim-c1-m5-s1',
        stageTitle: 'Stage 1: Respond to "We Handle It In-House"',
        situation:
          'Kieran wrote: "Thanks, we mostly handle copy in-house right now." He isn’t hostile, just busy and guarded against persistent salespeople.',
        prompt:
          'Write a natural 2–3 sentence DM reply that validates his setup, avoids pitching, and opens an easy curiosity door.',
        selfCheckPoints: [
          'Did you avoid defensive pitching ("Actually, agencies save 40% when...")?',
          'Did you keep it under 45 words and conversational?',
          'Is your question easy to answer or easy to ignore respectfully?',
        ],
        debriefNote:
          'When someone says "we handle it in-house", pushing back breaks rapport immediately. Saying "Makes total sense, having copy close to design keeps projects tight. Out of curiosity, do client welcome/post-launch email flows ever bottleneck your designers when launches stack up?" respects their model while exploring real overflow triggers.',
      },
      {
        id: 'sim-c1-m5-s2',
        stageTitle: 'Stage 2: Handle a Lukewarm Opening + Silence',
        situation:
          'Kieran replies: "Occasionally when three launches land the same week, yeah. Not right now though." Four weeks pass with zero message from him.',
        prompt:
          'Write a natural 4-week follow-up DM that adds small relevant value or context without sounding like a needy "just checking in" bot.',
        selfCheckPoints: [
          'Did you skip "Just checking in / bumping this up"?',
          'Did you reference something real (e.g., his studio’s recent launch post or a compact resource)?',
          'Is there zero demand for a call right now?',
        ],
        debriefNote:
          'Silence after "not right now" simply means timing wasn’t active. A short note commenting on a real studio launch ("Saw the RoastCo site go live, clean mobile nav. If overflow email flows hit next month, happy to send two sample flows anytime.") keeps you top-of-mind with class.',
      },
      {
        id: 'sim-c1-m5-s3',
        stageTitle: 'Stage 3: Convert Warm Curiosity into a Meeting',
        situation:
          'Two weeks later Kieran messages: "Hey, actually we have a skincare client launch in 10 days and our writer is swamped. Can you share what working together looks like?"',
        prompt:
          'Write a crisp, confident DM reply explaining how a test project works in 2 sentences and proposing a quick 15-minute chat cleanly.',
        selfCheckPoints: [
          'Did you avoid dumping a 400-word pricing essay into a chat box?',
          'Did you give a brief scope preview so the call feels worthwhile?',
          'Did you offer two concrete time windows instead of just dropping a cold calendar link?',
        ],
        debriefNote:
          'Once a prospect expresses active timing, keep momentum smooth: give a 2-sentence overview of your process, then offer two convenient time slots (plus a calendar link as backup if helpful) so scheduling takes one tap.',
      },
    ],
  },
  lessons: [
    {
      slug: 'purpose-of-a-dm-research-and-natural-openers',
      lessonNumber: '5.1',
      title: 'Purpose of a DM, Research Before Messaging & Natural Opening Lines',
      estimatedMinutes: 25,
      objectives: [
        'Explain why the goal of a first DM is starting a real conversation, not closing a deal inside message #1.',
        'Distinguish cold DMs from warm DMs (commenters, mutuals, profile viewers) and match tone accordingly.',
        'Write natural 1–3 line opening DMs that avoid the "pitch slap" and read like real chat.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'A Direct Message is not a miniature cold email. Emails live in a formal inbox designed for structured proposals; DMs live inside social apps designed for quick, back-and-forth human conversation.',
            'Today we learn the true job of a DM, how to use 3 minutes of pre-DM research so your first line feels natural, and how to open both **cold DMs** and **warm DMs** without triggering the instant "pitch slap" reaction.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Almost everyone hates receiving a 180-word sales pitch disguised as a friendly DM right after accepting a connection request. People delete or mute those senders instantly because they violated an unspoken social rule: chat spaces are for humans talking *with* each other, not broadcasting *at* each other.',
            'When you treat a DM as a low-pressure human conversation starter, reply rates soar, and even people who do not need you today remember you fondly.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Social platforms carry strong **interpersonal norms**. When someone opens LinkedIn, Instagram, or X messages, their brain expects short, reciprocal turns, like bumping into someone at an industry meetup. Sending a four-paragraph sales brochure breaks conversational turn-taking norms and triggers immediate defensive rejection.',
            'Conversely, **low-commitment conversational openings**, referencing shared context or a real detail from their recent post, feel socially normal and cost almost zero effort to answer.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Build great DMs using four simple rules:',
          ],
          bullets: [
            '1. Goal of DM #1 = One Reply, Not a Sale: Never pitch services, link calendars, or drop case-study PDFs in message #1 unless someone explicitly asked.',
            '2. Warm DMs (they liked, commented, viewed, or followed): Reference the exact trigger immediately ("Saw your comment on Priya’s pricing post...") and ask a light follow-up question.',
            '3. Cold DMs (no prior contact): Anchor in one specific recent observation from their feed, profile, or site, then ask a genuine peer-level question.',
            '4. Match Chat Length: Keep DM #1 between 15 and 45 words. Use 1–2 short lines.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four LinkedIn DMs sent to a B2B founder who posted yesterday about hiring their first product marketer:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'The Classic "Pitch Slap"',
              context: 'Cold LinkedIn DM after connecting',
              copy: 'Thanks for connecting, Rahul! At GrowthForge Digital, we help B2B SaaS brands scale pipeline through AI-powered outbound and conversion copywriting. We’ve generated millions for clients! Would love to hop on a quick 15-min intro call this week, here’s my calendar: [link].',
              analysis:
                'Violates every DM rule: fake gratitude ("Thanks for connecting!"), immediate canned pitch, unverifiable hype, and a calendar link shoved in message #1.',
            },
            {
              tier: 'average',
              label: 'Polite Fake-Casual Question',
              context: 'Cold LinkedIn DM',
              copy: 'Hi Rahul, congrats on the new role posting! Quick question, how is your outbound lead generation going right now?',
              analysis:
                'Short, which helps, yet "Quick question, how is your X going right now?" is a worn-out setter script every founder spots instantly.',
            },
            {
              tier: 'good',
              label: 'Natural Observation + Real Question',
              context: 'Cold LinkedIn DM',
              copy: 'Hey Rahul ,  saw you’re hiring your first PMM. Curious: are they taking over onboarding emails first, or mostly homepage positioning?',
              analysis:
                '22 words, zero pitch, reads like a real person curious about their setup. Easy to answer in five seconds.',
            },
            {
              tier: 'excellent',
              label: 'Warm Peer Resonance + Effortless Reply',
              context: 'Warm LinkedIn DM (after Rahul replied to your comment)',
              copy: 'Rahul ,  loved your point in the comments about first-time PMMs getting pulled into sales decks on week one. When you bring yours on, is launch messaging or onboarding activation the bigger fire right now?',
              analysis:
                'Seamless continuation from a public comment, shows genuine domain understanding without lecturing, and invites a candid 1-sentence answer.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Adapt DM openings smoothly to context:',
          ],
          scenarios: [
            {
              context: 'Warm DM (Newsletter / Post Engagement)',
              situation: 'Someone liked two of your posts about e-commerce retention.',
              application:
                '"Hey Maya ,  noticed you’ve been checking out the retention breakdowns. Are you running Klaviyo flows in-house for your store right now?"',
            },
            {
              context: 'Cold outreach',
              situation: 'Messaging a SaaS podcast host.',
              application:
                '"Hey Ben ,  your episode with Sara on churn interviews was sharp, especially the exit-survey bit. Quick question: are you booking founder/operator guests for Q3 yet?"',
            },
            {
              context: 'Business communication',
              situation: 'DMing a peer designer about collaborating on overflow projects.',
              application:
                '"Hey Nina ,  really admired the clean checkout work you shared for PeakRoast. Do you ever need an extra copywriter when client timelines overlap, or are you covered in-house?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these common DM opening mistakes:',
          ],
          bullets: [
            'Sending "Hey [First Name], how’s your week going?" with zero context, forcing the recipient to ask "What do you want?"',
            'Writing a mini-essay in DM #1 so the preview turns into a terrifying wall of mobile bubbles.',
            'Using hollow flattery ("I’m inspired by your incredible journey!") instead of referencing one specific detail.',
            'Faking curiosity when you have zero real interest in their answer, people spot bait questions immediately.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Check every opening DM against the **3-Rule Chat Filter**:',
          ],
          checklist: [
            'Word Count Under 45 Words: Fits comfortably in a single mobile chat screen without scrolling.',
            'Real Anchor Named: References one true, recent detail (post, role, product flow, comment), no vague compliments.',
            'Zero Premature Pitch: Saves case studies, calendar links, and service descriptions until after a real reply.',
            '5-Second Answerability: Can they reply naturally with one line between meetings?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Verify your DM opening instincts before moving to platform-specific outreach.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'A DM is a human conversation starter, not an email blast in a chat box. Research one real detail, write 15–45 natural words, skip the premature pitch, and earn a genuine first reply.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-5-1-comparison',
          type: 'comparison-diagram',
          title: 'DM vs. Cold Email: Different Rules for Different Spaces',
          caption: 'Pasting a cold email into LinkedIn or Instagram chat breaks social norms immediately.',
          textSummary:
            'Comparison between Direct Messages and Cold Emails across ideal length, opening goal, formatting, and CTA placement.',
          leftLabel: 'Direct Message (Chat)',
          rightLabel: 'Cold Email (Inbox)',
          rows: [
            {
              dimension: 'Ideal First-Touch Length',
              left: '15–45 words (1–3 crisp lines).',
              right: '60–110 words (short structured paragraphs).',
              takeaway: 'Chat bubbles magnify length; keep DMs tight.',
            },
            {
              dimension: 'Primary Goal of Message #1',
              left: 'Start a natural back-and-forth reply.',
              right: 'Deliver complete context + value prop + clear micro-ask.',
              takeaway: 'Never dump full case studies into DM #1.',
            },
            {
              dimension: 'Tone & Formatting',
              left: 'Conversational, peer-to-peer, no formal sign-offs.',
              right: 'Warm-professional, subject line + clean paragraphs.',
              takeaway: 'Drop "Dear / Best regards" inside DMs.',
            },
            {
              dimension: 'Links & Calendars',
              left: 'Only after they express interest.',
              right: 'Rarely in email #1; prefer permission-based ask first.',
              takeaway: 'Earn curiosity before sharing links.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-5-1-1',
          question: 'Why does pasting an 80-word cold email into LinkedIn chat usually get ignored or muted?',
          selfCheckHint: 'Chat platforms follow rapid conversational turn-taking norms; long monologues scream automated spam.',
        },
        {
          id: 'kc-c1-5-1-2',
          question: 'What makes a warm DM opener stronger than a cold DM opener?',
          selfCheckHint: 'You can directly reference a shared public interaction (comment, like, event) so the recipient remembers why you appeared.',
        },
        {
          id: 'kc-c1-5-1-3',
          question: 'Why is "Hey Sarah, how’s your Tuesday going?" a weak DM opener?',
          selfCheckHint: 'It withholds your real reason for messaging, forcing the busy recipient to guess what sales pitch is coming next.',
        },
      ],
      assignment: {
        id: 'assign-c1-5-1',
        title: 'Write Five Natural DM Openers (Cold, Warm & Referral)',
        instructions:
          'Write five distinct opening DMs (each strictly 15–45 words, zero calendar links or premature pitches) for these situations:\n1. Cold LinkedIn DM to a SaaS founder who posted about slow customer onboarding.\n2. Warm LinkedIn DM to a Marketing Director who left a thoughtful comment on your post.\n3. Cold Instagram DM to a specialty skincare brand whose packaging/story caught your eye.\n4. Cold DM to an agency owner asking about freelance overflow support.\n5. Warm DM to an old client or colleague reconnecting naturally after 6 months.',
        deliverables: [
          '5 labelled DMs (each 15–45 words with exact word count noted).',
          '1 sentence under each explaining why it avoids the "pitch slap".',
        ],
        minWords: 150,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'Sounds completely human, peer-to-peer, and free of setter clichés.' },
          { criterion: 'Relevance', weight: 25, description: 'Each opener anchors in a plausible, specific context.' },
          { criterion: 'Personalisation', weight: 20, description: 'Tailored to cold vs warm triggers and platform feel.' },
          { criterion: 'Clarity', weight: 15, description: 'Reason for reaching out is clear without guessing games.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean, natural chat punctuation.' },
        ],
      },
    },
    {
      slug: 'linkedin-instagram-networking-and-partnership-dms',
      lessonNumber: '5.2',
      title: 'LinkedIn, Instagram, Networking, Client & Partnership DMs Without Spam',
      estimatedMinutes: 25,
      objectives: [
        'Adapt DM etiquette, tone, and structure between LinkedIn, Instagram, and professional peer communities.',
        'Write high-trust networking and business partnership DMs centred on mutual fit rather than vague favours.',
        'Keep client-acquisition and lead-generation DMs natural while steering cleanly toward business value.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Not every DM inbox has the same culture. A message that feels natural on **Instagram** can look slightly casual on **LinkedIn**, and a stiff LinkedIn note feels completely out of place in an Instagram creator’s DM requests.',
            'In this lesson, we learn how to adapt your DMs across platforms and goals, from **networking** and **business partnerships** to **client acquisition** and **lead generation**, without ever drifting into spam.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you send messages that clash with a platform’s natural culture, you look like an outsider running an automation tool. Worse, partnership and networking DMs often fail because the sender asks for "a quick coffee chat to pick your brain" with zero clarity on why it benefits the other person.',
            'Learning platform fluency plus clear mutual-value framing opens doors to agencies, creators, clients, and collaborators who ignore standard cold pitches.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Two social dynamics govern networking and platform DMs:',
          ],
          bullets: [
            'Context & Norm Matching: Just as you dress differently for a workshop versus a boardroom, matching a platform’s conversational register signals social intelligence and belonging.',
            'Equity in Exchange (Social Exchange Theory): Busy professionals avoid vague networking requests because the time cost is certain while the upside is invisible. Naming a clear shared audience, concrete insight, or low-effort mutual win restores balance immediately.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Tailor your approach by platform and objective:',
          ],
          bullets: [
            'LinkedIn Outreach (Professionals, B2B Founders, Agency Leads): Crisp, peer-to-peer business tone; anchor in company posts, role changes, hiring signals, or shared industry problems; avoid emojis overload.',
            'Instagram Outreach (E-commerce Founders, Creators, Local Brands, Coaches): Slightly warmer, visual/story-aware; react naturally to a Story, product drop, or Reel; avoid corporate stiffness ("Dear Founder").',
            'Networking DMs: Lead with *why* you respect a specific piece of their work + a sharp question or shared insight, never ask "can I pick your brain for 30 minutes?".',
            'Partnership DMs (Agencies, Newsletters, Co-Marketing): Define the overlap in one line ("Your clients need X; we handle Y without competing") and suggest one concrete low-risk test.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four partnership/client-acquisition DMs across LinkedIn and Instagram:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Spammy Mass Partnership Blast',
              context: 'Instagram DM to a boutique fitness studio owner',
              copy: 'Hey boss!! 🔥🔥 Love your page! We scale fitness brands to $50k/mo using proven DM funnels! Let’s collab, drop your email so my team can send over a deck!! 🚀',
              analysis:
                'Pure spam caricature: hype emojis, generic flattery ("Love your page!"), income claims, and zero understanding of the owner’s actual business.',
            },
            {
              tier: 'average',
              label: 'Vague "Pick Your Brain / Collab" DM',
              context: 'LinkedIn DM to a Webflow agency founder',
              copy: 'Hi Ben, I’m a copywriter and really admire your agency’s sites. Would love to connect and maybe jump on a quick virtual coffee to explore partnering up sometime!',
              analysis:
                'Friendly, yet places 100% of the thinking burden on Ben: what kind of copy? why would a coffee help his agency? busy founders decline vague coffee chats.',
            },
            {
              tier: 'good',
              label: 'Clear Platform Match + Specific Partnership Angle',
              context: 'LinkedIn DM to a Webflow agency founder',
              copy: 'Hi Ben ,  your recent Webflow build for OakLine looked super clean. When clients arrive without finished landing copy, do you handle writing in-house or bring in freelance conversion writers?\n\nI work with two dev studios on those exact sprint bottlenecks.',
              analysis:
                'Crisp LinkedIn tone, specific compliment, zero pressure, and names the exact agency bottleneck ("clients arriving without copy") cleanly.',
            },
            {
              tier: 'excellent',
              label: 'Native Instagram Story Reply -> Mutual Business Opportunity',
              context: 'Instagram DM to a ceramic cookware brand founder',
              copy: 'Saw your Story about packing 400 restock orders by hand this weekend, awesome problem to have. Quick thought: noticed your post-purchase box didn’t mention your care-guide email or referral code.\n\nI write retention flows for small homeware brands, happy to sketch 2 quick post-purchase email ideas tailored to your clay pans if you want to peek?',
              analysis:
                'Feels 100% native to Instagram (replies directly to a real Story detail), offers sharp domain insight without sounding salesy, and proposes an effortless micro-deliverable.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'See how platform + purpose guides each DM:',
          ],
          scenarios: [
            {
              context: 'Networking (LinkedIn)',
              situation: 'Connecting with a senior strategist whose writing you follow.',
              application:
                '"Your breakdown on B2B pricing tiers changed how I structure proposals, especially the anchoring section. No ask here, just wanted to say thanks and follow your work." (Zero hidden pitch builds lasting goodwill.)',
            },
            {
              context: 'Partnership (Instagram / Email)',
              situation: 'Proposing a guest workshop to an online community owner.',
              application:
                '"Your members keep asking about cold email deliverability in Friday threads. Happy to run a free 25-minute Q&A next month with zero sales pitch, just practical checklists. Useful for the group?"',
            },
            {
              context: 'Client acquisition (LinkedIn)',
              situation: 'Spotting a startup hiring a part-time content lead.',
              application:
                '"Saw the contract content role post. Until you fill that seat, I write 2–3 founder-led technical posts/week for DevTools teams, open to sharing two relevant samples in case you need bridge coverage?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these platform and networking mistakes:',
          ],
          bullets: [
            'Sending formal "Dear [Name]" emails inside Instagram DMs or ultra-casual emojis ("yo!! 🔥") to corporate LinkedIn directors.',
            'Asking to "pick your brain" or "hop on a quick intro call" with zero mutual benefit.',
            'Offering a "partnership" that is actually 100% one-sided ("Send me your clients and I’ll charge them").',
            'Pretending to be interested in networking purely as a trap to pitch two messages later.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Use the **Platform–Fit–Exchange Check** before hitting send:',
          ],
          checklist: [
            'Platform Register: Does this read like a native user of LinkedIn (crisp peer) or Instagram (warm story-aware human)?',
            'Clear Mutual Fit: Is the benefit to *them* (saved bottleneck, useful content for their audience, missing revenue fix) obvious in line two?',
            'Anti-Spam Audit: Zero fire/rocket emojis, zero fake praise, zero mass-template placeholders.',
            'Bounded Next Step: Suggest a tiny step (a question, a 2-bullet idea, a bridge sample) rather than an open-ended 30-minute call.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of platform nuance and partnership framing.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Great DMs blend into the platform’s natural culture and make the value exchange effortless to see. Respect people’s time, skip vague networking asks, and lead with real relevance.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-5-2-matrix',
          type: 'matrix-grid',
          title: 'DM Tone & Strategy Across Platforms and Goals',
          caption: 'Calibrate voice, anchor, and ask to fit both the platform and your relationship goal.',
          textSummary:
            'Grid mapping LinkedIn vs Instagram DMs across Client Acquisition, Partnerships, and Genuine Networking.',
          xAxisLabel: 'Goal',
          yAxisLabel: 'Platform',
          columns: ['Client Acquisition', 'Business Partnership', 'Pure Networking'],
          rows: ['LinkedIn', 'Instagram'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Role & Bottleneck Anchor',
              summary: 'Reference hiring/post -> ask about exact workflow gap.',
              action: 'Crisp, zero emojis, peer tone.',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Overflow / Non-Competing Fit',
              summary: 'Show how you solve a bottleneck for their existing clients.',
              action: 'Keep terms simple and low-risk.',
            },
            {
              rowIndex: 0,
              colIndex: 2,
              title: 'Zero-Ask Appreciation',
              summary: 'Name the specific insight you applied from their post.',
              action: 'Do not tack a pitch onto the end.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Story / Product-Experience Hook',
              summary: 'React to a Story or checkout experience naturally.',
              action: 'Warm, concise, 2-sentence chat.',
              highlight: true,
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Audience Overlap Micro-Test',
              summary: 'Propose a concrete shared Live, swap, or bundle.',
              action: 'Show why their followers win first.',
            },
            {
              rowIndex: 1,
              colIndex: 2,
              title: 'Genuine Craft Resonance',
              summary: 'Short genuine reply to behind-the-scenes Stories.',
              action: 'Build rapport slowly over weeks.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-5-2-1',
          question: 'Why does "Let’s grab a virtual coffee to explore synergies!" fail in partnership DMs?',
          selfCheckHint: 'It forces the recipient to spend 30 minutes guessing what you do, who you serve, and whether there is any mutual upside.',
        },
        {
          id: 'kc-c1-5-2-2',
          question: 'How should an Instagram outreach DM to an e-commerce founder differ in tone and hook from a LinkedIn DM to a SaaS VP?',
          selfCheckHint: 'Instagram favours warmer, Story- or product-anchored conversational notes; LinkedIn favours crisp role/workflow context.',
        },
        {
          id: 'kc-c1-5-2-3',
          question: 'When sending a pure networking DM, what happens if you sneak a soft pitch into the PS?',
          selfCheckHint: 'The recipient realises the compliment was just a wrapper for a pitch, erasing goodwill.',
        },
      ],
      assignment: {
        id: 'assign-c1-5-2',
        title: 'Write Three Platform-Matched Networking, Partnership & Client DMs',
        instructions:
          'Write three realistic DMs (30–55 words each):\n1. A **LinkedIn Partnership DM** to a web design studio owner offering overflow email or copy support without competing on design.\n2. An **Instagram Client-Acquisition DM** reacting to a boutique candle brand’s Story about launching a holiday gift box.\n3. A **Pure Networking DM** (LinkedIn or X) to a senior operator whose recent breakdown actually taught you something useful, with zero hidden pitch.',
        deliverables: [
          '3 labelled DMs (each 30–55 words).',
          '2 sentences beneath each explaining platform tone, mutual exchange, and why it avoids spam signals.',
        ],
        minWords: 160,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'Sounds native to LinkedIn vs Instagram without spam clichés.' },
          { criterion: 'Relevance', weight: 25, description: 'Clear mutual fit in partnership DM and authentic context in all three.' },
          { criterion: 'Personalisation', weight: 20, description: 'Grounded in concrete details rather than generic flattery.' },
          { criterion: 'Clarity', weight: 15, description: 'Crisp, effortless reading on mobile.' },
          { criterion: 'Grammar', weight: 10, description: 'Natural punctuation and clean syntax.' },
        ],
      },
    },
    {
      slug: 'meaningful-questions-handling-silence-and-booking-meetings',
      lessonNumber: '5.3',
      title: 'Asking Meaningful Questions, Building Rapport, Handling Silence & Moving DMs to Meetings',
      estimatedMinutes: 30,
      objectives: [
        'Keep DM conversations alive naturally with diagnostic questions instead of robotic interrogation.',
        'Handle silence ("Seen" / no reply) and polite brush-offs gracefully without sounding needy.',
        'Transition smoothly from chat rapport to a booked call or business opportunity at the right moment.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Many writers can send a decent opening DM, and then panic the moment the prospect replies. They either fire five rapid-fire sales qualification questions ("What’s your budget? Who’s the decision-maker?") or freeze when a prospect leaves them on "Seen".',
            'In this lesson, you will learn how to guide a DM thread from first reply to genuine rapport, how to handle silence or minimal replies without desperation, and how to move a warm chat into a calendar booking smoothly.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Deals and opportunities rarely happen in DM #1; they happen in messages #2 through #5. If you turn message #2 into an interrogation, people stop replying. If you vanish after one unanswered nudge, or keep spamming "Any thoughts??", you leave good relationships on the table.',
            'Mastering conversational pacing lets you build genuine trust in short turns and recognise the exact moment a prospect is ready for a call.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Healthy DM threads follow **conversational reciprocity and pacing**: each turn shares a small piece of insight or validation before asking one proportionate question. When you ask three heavy qualification questions in a row without giving anything back, it feels like an interrogation rather than a dialogue.',
            'Meanwhile, **silence in DMs** is usually noise, not rejection: people read a chat on a train, intend to reply at their desk, and forget. Interpreting silence calmly, rather than emotionally, prevents passive-aggressive follow-ups ("Guess you’re too busy!") that burn bridges.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Follow this four-stage conversational arc in DMs:',
          ],
          bullets: [
            '1. Reflect Before Asking (Message #2): Acknowledge what they just said ("Got it, handing onboarding docs inside Notion makes sense at 15 people") + add 1 tiny helpful observation + ask 1 natural follow-up question.',
            '2. Handle Silence Calmly (2–3 Light Touches Max): Wait 4–5 business days, then reply with a short context-bump or fresh angle ("Saw you launched the new tier this week, still tinkering with onboarding, or shelved for now?"). After 2–3 calm tries, close gracefully.',
            '3. Handle Polite Rejection with Class: ("Not a priority right now" -> "Totally fair, appreciate the straight answer. Shout if Q4 gets busy.") Staying warm turns many "not nows" into future referrals.',
            '4. Bridge to a Meeting Only After Shared Problem Clarity: Once they confirm a real gap AND timing, offer a bounded next step ("Worth spending 12 minutes comparing how two similar teams fixed this? I have Thu 2 PM or Fri 10 AM free, or happy to keep chatting here.").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Watch how four sellers handle the exact same moment, a prospect replies to DM #1 with: "Yeah, our trial-to-paid drop-off has been bugging me lately."',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Instant Interrogation + Premature Calendar Grab',
              context: 'DM #2 reply',
              copy: 'Awesome!! What’s your current monthly traffic, MRR, and trial conversion rate? Also are you the sole decision maker? Grab 30 mins on my link here so I can pitch you our growth package: [link].',
              analysis:
                'Feels like an aggressive BDR script. Demands sensitive numbers from a stranger and shoves a 30-minute sales link immediately.',
            },
            {
              tier: 'average',
              label: 'Jump Straight to "Let’s Hop on a Call"',
              context: 'DM #2 reply',
              copy: 'Gotcha, we fix trial-to-paid drop-off all the time! Want to jump on a quick 15-minute call this week so I can show you how we work?',
              analysis:
                'Polite, yet skips building any shared understanding first. The prospect has no reason yet to believe a call with you is worth 15 minutes.',
            },
            {
              tier: 'good',
              label: 'Reflect + One Meaningful Diagnostic Question',
              context: 'DM #2 reply',
              copy: 'Tough spot, getting signups in the door only to watch them stall in week one is frustrating. Are most people dropping off before connecting data, or after seeing the first dashboard?',
              analysis:
                'Validates the emotion, shows real domain knowledge by naming the two most common drop-off points, and asks one easy question.',
            },
            {
              tier: 'excellent',
              label: 'Insight-Led Rapport -> Natural Meeting Bridge (2-Turn Flow)',
              context: 'DM #2 -> Prospect answers "Before connecting data" -> DM #3',
              copy: 'DM #2: Makes total sense, watching good signups stall early is exhausting. Are most dropping before connecting their data source, or after?\n\n[Prospect: "Before connecting data, setup takes 20 mins."]\n\nDM #3: Ah, that 20-minute empty-state wall is brutal. Adding a dummy sample workspace usually lets people feel the payoff before doing setup work. If you want, happy to walk through two real examples in 12 mins Thursday afternoon, or I can just send screenshots here. Which is easier?',
              analysis:
                'Superb conversational craft. Reflects + diagnoses first, drops one genuinely helpful insight without holding it hostage, and offers a low-pressure choice between a 12-minute call or screenshots in chat.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply these conversation-management skills across common DM hurdles:',
          ],
          scenarios: [
            {
              context: 'Cold outreach (Silence)',
              situation: 'Your thoughtful DM got marked "Seen" 5 days ago with no reply.',
              application:
                'Send a zero-guilt nudge: "Know weeks get noisy, just wanted to check if onboarding flow fixes are even on your Q3 radar right now, or totally back-burnered?"',
            },
            {
              context: 'Sales situations (Objection/Brush-off)',
              situation: 'Prospect replies: "Too swamped to look at anything new this month."',
              application:
                '"Totally understand, launch sprints eat every spare hour. Mind if I check back in early next month once the dust settles?"',
            },
            {
              context: 'Client conversations',
              situation: 'Turning an informal Instagram chat with a founder into a formal discovery call.',
              application:
                '"To keep from spamming your DMs, want to do a quick 15-minute screen-share tomorrow at 11 AM or Thursday at 3 PM to map out the sequence? I can send a calendar invite if you drop your email."',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these rapport-killing habits:',
          ],
          bullets: [
            'Passive-aggressive silence nudges ("Thoughts??", "Just making sure you saw this!", "I know you’re busy BUT...").',
            'Never moving toward an ask, chatting aimlessly for 14 messages as a "friend" until the pivot feels sneaky.',
            'Ignoring what the prospect just said and pasting your pre-written script line anyway.',
            'Offering *only* a cold scheduling link instead of giving 1–2 concrete time options alongside it.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Guide every active DM thread with the **Reflect–Diagnose–Bridge Loop**:',
          ],
          checklist: [
            'Reflect: Prove you read their reply using their own words or key detail.',
            'Diagnose (Give Before Taking): Offer 1 small insight or distinction, then ask 1 proportionate question.',
            'Read Readiness: Wait until they confirm both a real problem AND active annoyance/timing before suggesting a call.',
            'Low-Friction Bridge: Offer a short, specific call ("12 mins to compare two examples") plus an async alternative ("or happy to drop screenshots here").',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Review your DM conversation and follow-up skills before completing Module 5.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'DM mastery is calm conversational pacing. Reflect what the other person said, diagnose with genuine curiosity, treat silence without ego, and propose a meeting only when shared clarity makes a call genuinely useful.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-5-3-flowchart',
          type: 'flowchart',
          title: 'Navigating a DM Conversation from Reply to Meeting',
          caption: 'Handle replies, minimal energy, and silence cleanly without breaking rapport.',
          textSummary:
            'Flowchart mapping DM #1 -> Reply branches (Engaged, Minimal/Guarded, Silent, Not Now) -> Diagnostic Turn -> Clean Meeting Bridge.',
          direction: 'vertical',
          nodes: [
            { id: 'd1', label: 'Send 15-45 Word Context DM #1', kind: 'start' },
            { id: 'd2', label: 'How did they respond?', kind: 'decision' },
            { id: 'd3', label: 'Engaged Reply -> Reflect + 1 Diagnostic Question', kind: 'process' },
            { id: 'd4', label: 'Guarded / Minimal -> Validate + Low-Pressure Curiosity', kind: 'process' },
            { id: 'd5', label: 'Silence (4-5 days) -> Calm Context Follow-Up (Max 2-3)', kind: 'process' },
            { id: 'd6', label: '"Not Now" -> Graceful Exit + Future Door Open', kind: 'outcome' },
            { id: 'd7', label: 'Problem & Timing Confirmed -> Offer 12-15m Call or Async Option', kind: 'outcome' },
          ],
          edges: [
            { from: 'd1', to: 'd2' },
            { from: 'd2', to: 'd3', label: 'Shares real pain' },
            { from: 'd2', to: 'd4', label: 'Short / guarded' },
            { from: 'd2', to: 'd5', label: 'No reply / Seen' },
            { from: 'd2', to: 'd6', label: 'Clear no / bad timing' },
            { from: 'd3', to: 'd7', label: 'Fit clear' },
            { from: 'd4', to: 'd3', label: 'Opens up' },
            { from: 'd5', to: 'd6', label: 'Still quiet after 3 touches' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-5-3-1',
          question: 'Why does reflecting what the prospect just said before asking your next question build instant trust?',
          selfCheckHint: 'It proves you are actively listening rather than running a rigid copy-paste chatbot sequence.',
        },
        {
          id: 'kc-c1-5-3-2',
          question: 'Why is giving a prospect a choice ("happy to walk through it in 12 mins Thursday, or I can send screenshots here") so effective for booking calls?',
          selfCheckHint: 'Offering a safe async escape reduces pressure and autonomy threat, which ironically makes people *more* comfortable saying yes to the call.',
        },
        {
          id: 'kc-c1-5-3-3',
          question: 'What is the healthiest way to interpret being left on "Seen" after a good DM?',
          selfCheckHint: 'Assume distraction and busyness first, never personal hostility; follow up calmly with fresh context after several days.',
        },
      ],
      assignment: {
        id: 'assign-c1-5-3',
        title: 'Write a Complete 4-Turn DM Thread + Silence Recovery Sequence',
        instructions:
          'Scenario: You help B2B service agencies turn messy client intake forms into smooth onboarding portals.\n\nPart A: Write a realistic 4-message progression showing *your* side of a DM thread (and write realistic 1-line prospect replies in brackets between your turns):\n- Turn 1: Your cold DM opener.\n- [Prospect gives a guarded/short reply]\n- Turn 2: Your Reflect + Diagnostic Question.\n- [Prospect confirms a real pain]\n- Turn 3: Your mini-insight + low-pressure meeting bridge.\n\nPart B: Separately, write 2 calm silence-recovery DMs (Day 5 and Day 14) for a different prospect who left Turn 1 on "Seen", ending with a graceful exit.',
        deliverables: [
          'Part A: Complete 4-turn DM dialogue (under 55 words per your turn).',
          'Part B: Day 5 nudge + Day 14 graceful close DMs.',
        ],
        minWords: 180,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'Reads like real human chat at every turn, zero robotic transitions.' },
          { criterion: 'CTA effectiveness', weight: 25, description: 'Smooth, unforced transition from dialogue to meeting bridge.' },
          { criterion: 'Psychology', weight: 20, description: 'Respects autonomy, handles silence calmly, avoids interrogation.' },
          { criterion: 'Clarity', weight: 15, description: 'Concise turns under 55 words.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean chat mechanics.' },
        ],
      },
    },
  ],
};
