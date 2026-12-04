import type { Module } from '../../types.ts';

export const module08: Module = {
  slug: 'sales-psychology-and-objection-handling',
  moduleNumber: 8,
  title: 'Sales Psychology & Objection Handling',
  description:
    'Master written sales conversations: why buyers hesitate, uncovering hidden objections beneath polite excuses, handling price/trust/timing/need/authority pushback, asking diagnostic questions, ethical negotiation, and moving deals forward without pressure.',
  simulation: {
    id: 'sim-c1-m8',
    title: 'Handling Price & Timing Pushback Without Discounting',
    personaRole: 'Owen, Managing Partner at a 14-person B2B architecture consultancy',
    scenarioBrief:
      'You had a good discovery call with Owen about rebuilding their client onboarding and proposal email system (£4,500 fixed project). You sent the recap and proposal yesterday. Owen emails back: "Thanks for sending this over. Honestly £4,500 feels steeper than we planned right now, and with two big bids due next week, maybe we should revisit this next quarter."',
    constraints: [
      'Do NOT immediately slash your price or beg for a discount call.',
      'Separate the real underlying objection (price vs risk vs immediate bandwidth) using diagnostic questions.',
      'Offer calm value framing and risk-reducing structure rather than pressure.',
    ],
    stages: [
      {
        id: 'sim-c1-m8-s1',
        stageTitle: 'Stage 1: Diagnose Before Defending',
        situation:
          'Owen raised two shields at once: "£4,500 feels steeper than planned" (Price) AND "two big bids due next week -> next quarter" (Timing). Responding with a defensive breakdown of your hourly rate, or instantly cutting £1,000 off, will weaken your position.',
        prompt:
          'Write a calm 4-sentence email reply acknowledging his busy bid week and asking 1–2 gentle diagnostic questions to find out whether the real blocker is price, bandwidth, or confidence in payoff.',
        selfCheckPoints: [
          'Did you validate his immediate pressure ("two big bids due next week") without arguing?',
          'Did you avoid dumping a defensive justification essay or immediate discount?',
          'Does your question cleanly separate bandwidth ("don’t have time to manage a vendor") from budget/ROI doubt?',
        ],
        debriefNote:
          'Combined "price + timing" objections often hide perceived *effort* or *risk* ("I can’t babysit a £4,500 project while juggling bids"). Isolating the real blocker calmly ("Totally get the bid crunch, is the hesitation mainly your team’s bandwidth over the next 10 days, or wanting clearer certainty on whether £4,500 pays back?") unlocks an honest answer.',
      },
      {
        id: 'sim-c1-m8-s2',
        stageTitle: 'Stage 2: Owen Reveals the Hidden Objection',
        situation:
          'Owen replies: "Fair question. Honestly, we hired an agency last year for £5k and spent 15 hours on calls with nothing usable to show for it. I don’t have 15 hours to babysit another project, and my partners are sceptical."',
        prompt:
          'Write a thoughtful reply addressing the hidden Trust + Authority/Partner Risk objection, reducing perceived risk and effort without discounting.',
        selfCheckPoints: [
          'Did you empathise with getting burned by the £5k agency without trash-talking competitors?',
          'Did you address his *partners’* scepticism AND his *time* worry ("no 15 hours of calls")?',
          'Did you propose a risk-reducing milestone or phased Phase-1 step cleanly?',
        ],
        debriefNote:
          'Once the true objection surfaces (past agency burn + partner scepticism + zero spare hours), discounting wouldn’t have solved it anyway! Framing a low-bandwidth Phase 1 ("one 25-minute kickoff + draft sequence ready for partner review before paying Phase 2") directly neutralises the real fear.',
      },
      {
        id: 'sim-c1-m8-s3',
        stageTitle: 'Stage 3: Agree on One Clear Next Step',
        situation:
          'Owen writes back: "Splitting it into a low-time Phase 1 sounds much safer. What would Phase 1 cost and require from me next week?"',
        prompt:
          'Write a crisp, confident closing email outlining Phase 1 scope, his exact 25-minute time requirement, clear terms, and a friction-free go-ahead question.',
        selfCheckPoints: [
          'Are numbers, deliverables, and time demands crystal clear?',
          'Is there zero pushy scarcity or rushed urgency?',
          'Is the closing yes/no or scheduling step effortless?',
        ],
        debriefNote:
          'When an objection turns into a practical "how would that work?", keep terms crisp and transparent. Clear structure builds the exact confidence his partners need to sign off.',
      },
    ],
  },
  lessons: [
    {
      slug: 'why-buyers-hesitate-risk-perception-and-hidden-objections',
      lessonNumber: '8.1',
      title: 'Why People Hesitate: Risk Perception & Diagnosing Hidden Objections',
      estimatedMinutes: 25,
      objectives: [
        'Explain why polite buyer stalls ("Send me info", "Check back next quarter") rarely show the real objection.',
        'Break down the four dimensions of perceived buyer risk (financial, time/effort, workflow disruption, reputational).',
        'Use calm diagnostic questions to surface the true blocker before trying to overcome it.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'When a buyer says "It’s too expensive" or "Let’s circle back next month", amateur sellers argue immediately with what the buyer *said*. Seasoned communicators pause first, because polite surface objections frequently hide a deeper unspoken worry.',
            'Today we learn **why people hesitate**, how **perceived risk** quietly stalls deals, and how to diagnose **hidden objections** in writing without making the prospect feel interrogated.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If a buyer secretly fears "My boss will blame me if this rollout fails" and you respond to their "Check back in Q3" stall by offering a 15% discount, you miss the real problem completely. The deal dies anyway, and you looked eager to slash your prices.',
            'Diagnosing the real barrier first lets you answer the actual fear cleanly, build genuine trust, and protect your value.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Buying hesitation is rarely pure stubbornness, it is **risk protection**. When a person considers changing tools, hiring a consultant, or approving a new vendor, their brain weighs four distinct risks:',
          ],
          bullets: [
            '1. Financial Risk: "Will this money feel wasted if it doesn’t work?"',
            '2. Time & Effort Risk: "Will I get stuck managing a complicated onboarding or endless calls?"',
            '3. Performance / Disruption Risk: "Could this break our current workflow or upset existing clients?"',
            '4. Social / Reputational Risk: "Will I look foolish to my partners, team, or spouse if this flops?"',
          ],
          callout: {
            label: 'Why Polite Excuses Happen',
            body: 'Because saying "I’m worried I’ll look bad in front of my partners" feels awkward, buyers default to socially safe exits like "too expensive" or "bad timing".',
            tone: 'insight',
          },
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Never fight a surface stall blindly. Run the **3-Step Diagnostic Response**:',
          ],
          bullets: [
            'Step 1 ,  Disarm (Agree with their right to be cautious): Remove adversarial tension ("Totally fair, taking on a new project right before quarter-end is a lot").',
            'Step 2 ,  Isolate (Offer a safe multiple-choice check): Give them permission to name the real worry ("Usually when teams pause here, it’s either budget timing, concern about how much internal time setup takes, or wanting more proof before showing partners. Which is closest?").',
            'Step 3 ,  Listen & Tailor: Address only the blocker they actually point to.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Watch how four writers respond when a warm prospect emails: "Thanks for the proposal, we’re going to hold off until next quarter."',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Pushy Combat + Fake Urgency',
              context: 'Post-proposal follow-up email',
              copy: 'Hold on, waiting until next quarter will cost you 3 months of lost leads! If you sign by Friday I can knock 20% off, otherwise rates go up next month!',
              analysis:
                'Combative, manipulative, and ignores why they paused. Training prospects that stalling earns instant 20% discounts ruins credibility.',
            },
            {
              tier: 'average',
              label: 'Passive Surrender',
              context: 'Post-proposal follow-up email',
              copy: 'No problem at all! Totally understand. I’ll set a reminder to reach back out in three months. Have a great quarter!',
              analysis:
                'Polite and non-pushy, yet misses an ethical chance to ask one calm question, and often masks a small fixable misunderstanding ("Wait, we thought setup took 6 weeks, not 3 days").',
            },
            {
              tier: 'good',
              label: 'Calm Curiosity Question',
              context: 'Post-proposal follow-up email',
              copy: 'Totally fair, Sam, appreciate the straight heads-up.\n\nJust so I don’t misread things for next quarter: is holding off mostly about bandwidth right now, or did something in the scope or pricing feel off?',
              analysis:
                'Warm, respects their decision completely, and asks a clean low-pressure diagnostic question that often surfaces real fixable questions.',
            },
            {
              tier: 'excellent',
              label: 'De-Escalated Safe Isolation',
              context: 'Post-proposal follow-up email',
              copy: 'Totally understand, Sam, thanks for letting me know directly.\n\nNo pressure to change course at all. Purely so I know how to be useful later: when teams hit pause here, is it usually (a) timing/bandwidth this month, (b) budget fit, or (c) wanting lower upfront risk before committing?\n\nEither way, happy to check in next quarter, or clear up anything quick if it’s (c).',
              analysis:
                'Brilliant psychological safety. Explicitly removes sales pressure first ("No pressure to change course"), normalises the three common worries so none feel embarrassing, and keeps the door effortlessly open.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'See hidden risk and diagnostic framing across situations:',
          ],
          scenarios: [
            {
              context: 'Client conversations',
              situation: 'An existing client hesitates to approve a website copy refresh.',
              application:
                'Notice reputational/disruption fear: "Are you worried changing the messaging might temporarily confuse repeat buyers, or mainly unsure about the time needed for reviews?"',
            },
            {
              context: 'Sales situations (B2C high-ticket)',
              situation: 'A coaching lead says "I need to think about it" after reading your program outline.',
              application:
                'Respond calmly: "Of course, it’s a real commitment. Usually ’thinking it over’ comes down to either weekly time available or wondering if it works for beginners. Which feels heavier on your mind?"',
            },
            {
              context: 'Cold outreach',
              situation: 'Prospect replies "We already have a vendor."',
              application:
                '"Good to hear you’re covered, always smart not to fix what isn’t broken. Out of curiosity, does your current team handle post-purchase retention flows too, or mostly weekly promos?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these objection-diagnosis mistakes:',
          ],
          bullets: [
            'Treating every objection as a price problem and offering discounts before anyone asked for one.',
            'Using manipulative "isolation closes" ("If I fixed X today, would you sign right now?!") that feel like a cheesy car-lot trick.',
            'Writing a defensive 400-word rebuttal answering five objections they didn’t even raise.',
            'Taking a polite stall personally and turning cold or passive-aggressive.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Follow the **Disarm–Surface–Solve Sequence** whenever a buyer hesitates:',
          ],
          checklist: [
            'Disarm: Acknowledge their caution as smart and normal, zero argument.',
            'Offer Safe Choices: List 2–3 plausible underlying worries (bandwidth, budget, proof/risk, stakeholder sign-off) so admitting the real one feels easy.',
            'Listen for the Risk Type: Identify whether the true fear is Financial, Time/Effort, Workflow Disruption, or Reputational.',
            'Address Only That Risk: Propose a calm adjustment (phased scope, done-for-you onboarding, partner summary) rather than a blind discount.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your ability to spot risk types and hidden objections.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Surface stalls protect buyers from uncomfortable truths about risk. Disarm tension first, give safe diagnostic options to surface the real fear, and solve that exact risk calmly.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-8-1-mindmap',
          type: 'mind-map',
          title: 'What Lies Beneath "Let’s Think About It"',
          caption: 'Polite surface stalls usually map to one of four real buyer risk fears.',
          textSummary:
            'Mind map branching from Buyer Hesitation into Financial Risk, Time/Effort Risk, Workflow Disruption Risk, and Reputational Risk, showing typical surface excuses for each.',
          centralTopic: 'Buyer Hesitation',
          centralDetail: 'Surface excuses hide concrete perceived risks',
          branches: [
            {
              id: 'rk-1',
              label: 'Financial Risk',
              summary: 'Fear of wasting money without clear payback.',
              children: [
                { id: 'rk-1a', label: 'Surface clue: "Too expensive right now"' },
                { id: 'rk-1b', label: 'Diagnostic check: Payback clarity vs cashflow timing' },
              ],
            },
            {
              id: 'rk-2',
              label: 'Time & Effort Risk',
              summary: 'Fear of endless calls or team overload.',
              children: [
                { id: 'rk-2a', label: 'Surface clue: "Swamped until next quarter"' },
                { id: 'rk-2b', label: 'Diagnostic check: Show exact client minutes required' },
              ],
            },
            {
              id: 'rk-3',
              label: 'Workflow Disruption Risk',
              summary: 'Fear of breaking existing systems or confusing users.',
              children: [
                { id: 'rk-3a', label: 'Surface clue: "We already have a tool/process"' },
                { id: 'rk-3b', label: 'Diagnostic check: Parallel pilot or zero-downtime setup' },
              ],
            },
            {
              id: 'rk-4',
              label: 'Reputational Risk',
              summary: 'Fear of looking foolish to partners or boss.',
              children: [
                { id: 'rk-4a', label: 'Surface clue: "Need to run this by my team"' },
                { id: 'rk-4b', label: 'Diagnostic check: Forwardable peer proof + safe exit clause' },
              ],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-8-1-1',
          question: 'Why is offering an immediate 20% discount when a prospect says "Let’s wait till next quarter" usually a mistake?',
          selfCheckHint: 'You haven’t verified whether budget is the real blocker, often the stall hides time fear or partner scepticism, and discounting hurts credibility.',
        },
        {
          id: 'kc-c1-8-1-2',
          question: 'Name the four primary dimensions of perceived buyer risk.',
          selfCheckHint: 'Financial risk, time/effort risk, workflow disruption risk, and social/reputational risk.',
        },
        {
          id: 'kc-c1-8-1-3',
          question: 'Why does offering 2–3 plausible reasons ("is it usually timing, budget, or wanting smaller upfront risk?") work better than asking "Why are you saying no?"',
          selfCheckHint: '"Why?" puts people on trial; normalising common worries lowers defensiveness and makes honesty easy.',
        },
      ],
      assignment: {
        id: 'assign-c1-8-1',
        title: 'Diagnose Three Polite Stalls with Zero Pressure',
        instructions:
          'Write calm, 3–4 sentence diagnostic email replies to each of these three polite stalls from warm B2B prospects:\n1. "Thanks for the demo, looks great, we’ll probably revisit this in Q4."\n2. "Appreciate the proposal. Let me think it over for a couple weeks."\n3. "Interesting idea, though we’re pretty happy with our current agency right now."\n\nFor each reply, state which of the 4 risk dimensions you suspect and how your diagnostic question surfaces it gently without arguing or discounting.',
        deliverables: [
          '3 complete diagnostic email replies (3–4 sentences each).',
          '1–2 sentences beneath each naming the suspected risk and why your wording lowers defensiveness.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'Psychology', weight: 30, description: 'Correctly diagnoses hidden risk without combative or needy phrasing.' },
          { criterion: 'Naturalness', weight: 25, description: 'Calm, peer-level tone free of manipulative "isolation closes".' },
          { criterion: 'CTA effectiveness', weight: 20, description: 'Safe, easy-to-answer multiple-choice or diagnostic questions.' },
          { criterion: 'Clarity', weight: 15, description: 'Concise and scannable.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'handling-price-timing-trust-need-and-authority-objections',
      lessonNumber: '8.2',
      title: 'Handling Price, Timing, Trust, Need & Authority Objections in Writing',
      estimatedMinutes: 30,
      objectives: [
        'Respond effectively in writing to the five classic buying objections: Price, Timing, Trust, Need, and Authority.',
        'Use value comparison, scope adjustment, and champion enablement rather than knee-jerk discounting.',
        'Know when an objection is a genuine disqualification, and exit gracefully.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Once you diagnose what is truly stopping a buyer, you will almost always face one (or a blend) of five classic objections: **Price**, **Timing**, **Trust**, **Need**, or **Authority**.',
            'In this lesson, you get clear, ethical playbooks for answering each of the five in emails and DMs, plus how to tell the difference between a solvable concern and an honest "not a fit".',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'In written sales, you do not have facial expressions or vocal tone to soften an awkward answer. One defensive sentence about your price, or one pushy push past "I need to check with my co-founder", can freeze a deal instantly.',
            'Having calm, clear written responses for all five objections lets you protect your margins, equip internal champions, and keep conversations constructive.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Each of the five objections signals a different mental imbalance:',
          ],
          bullets: [
            'Price Objection ("Too expensive"): Either value hasn’t been anchored against the cost of the problem, or cashflow/budget cap is genuinely tight.',
            'Timing Objection ("Not right now"): The perceived pain of acting *this month* feels larger than the pain of waiting.',
            'Trust Objection ("How do I know this works for us?"): Proof feels too distant, abstract, or risky.',
            'Need Objection ("We’re fine / already have something"): They don’t yet feel the gap between their status quo and a better alternative.',
            'Authority Objection ("My boss / co-founder decides"): Your reader cannot, or feels unsafe to, make the pitch internally alone.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Match each objection with its clean written playbook:',
          ],
          bullets: [
            '1. Price -> Anchor Value or Adjust Scope (Never Blindly Discount): Compare cost calmly to the existing leak ("£2,500 once vs losing ~15 trial signups a month") OR trim deliverables cleanly ("We can remove the 4-week newsletter build and do just the core 3-email onboarding fix for £1,400").',
            '2. Timing -> Separate Effort from Delay Cost: Show how little time they need to invest ("Just 20 minutes from you; we draft the rest") OR agree cleanly on a concrete future trigger date ("If Q3 ends Sept 30, okay if I send a 2-line check-in Oct 7?").',
            '3. Trust -> Lower Risk + Peer Proof: Offer a bounded Phase 1 test, clear milestone sign-off, or a direct peer example matching their size.',
            '4. Need -> Gentle Gap Question: Ask one respectful comparison question ("Makes sense, are your current welcome emails already driving repeat orders, or mainly acting as receipts?"), if they truly don’t need it, walk away cleanly.',
            '5. Authority -> Equip the Champion: Never bypass your contact aggressively. Write a 4-bullet forwardable summary (Problem, Solution, Investment, Risk Control) they can paste straight to their co-founder/CFO.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four written responses to an **Authority + Trust** objection ("My co-founder thinks agencies just burn cash and wants us to keep trying in-house"):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Dismissing the Co-Founder + Arrogant Push',
              context: 'Email reply to a Head of Growth',
              copy: 'Honestly most founders say that until they fall behind competitors! Put your co-founder on a call with me tomorrow so I can show him why in-house won’t work.',
              analysis:
                'Insults the co-founder, undermines your champion internally, and demands a confrontational call.',
            },
            {
              tier: 'average',
              label: 'Weak Sympathy Without Tools',
              context: 'Email reply to a Head of Growth',
              copy: 'I totally understand, a lot of founders feel burned by agencies. We’re really different though and care deeply about results! Let me know if he changes his mind.',
              analysis:
                'Friendly, yet gives your champion zero logical evidence or low-risk structure to take back into the room.',
            },
            {
              tier: 'good',
              label: 'Validates Co-Founder + Offers Phased Risk Control',
              context: 'Email reply to a Head of Growth',
              copy: 'Honestly, your co-founder’s scepticism makes complete sense, plenty of agencies overpromise on retainers.\n\nInstead of a 6-month retainer, would he feel safer starting with just the single welcome sequence audit for £900? If the drafts don’t beat what you have, we stop there.',
              analysis:
                'Smart move: aligns with the co-founder’s caution and shrinks risk into a small, verifiable Phase 1.',
            },
            {
              tier: 'excellent',
              label: 'Aligns + Equips Champion with Forwardable Summary',
              context: 'Email reply to a Head of Growth',
              copy: 'Your co-founder is right to be cautious, bad agency retainers are a real tax.\n\nRather than asking him to trust a big pitch, here are 3 bullets you can forward him directly:\n• Zero retainer: fixed £900 pilot rewriting just the 3-email trial welcome flow.\n• Zero heavy calls: 20 minutes from your team total; all assets yours to keep.\n• Clear benchmark: judge the live rewrite after 30 days before discussing anything ongoing.\n\nIf you’d like, I’m also happy to record a 2-minute Loom walking through our plan so he doesn’t have to sit on a sales call. Would that help?',
              analysis:
                'Text-book mastery. Respects the sceptical co-founder, packages a concrete risk-free pilot, writes copy ready to forward verbatim, and respects the co-founder’s calendar.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'See all five objection playbooks in action:',
          ],
          scenarios: [
            {
              context: 'Price objection (Freelance / Agency)',
              situation: 'Client says "We only budgeted £1,800, not £3,000."',
              application:
                'Keep value intact by adjusting scope: "Got it, respect your £1,800 cap. To hit that cleanly without cutting quality, we can deliver the Homepage + Pricing Page now for £1,800 and leave the 5-email nurture sequence for Q4. Does that fit better?"',
            },
            {
              context: 'Timing objection (SaaS)',
              situation: 'Prospect says "We’re migrating CRMs until next month."',
              application:
                '"Smart not to layer tools mid-migration. Since migrations usually wrap around the 15th, want me to ping you on the 18th with a 2-minute setup checklist?"',
            },
            {
              context: 'Need objection (Service)',
              situation: 'Prospect says "Our intern already writes our newsletters."',
              application:
                'Test gently once ("Awesome having in-house help, do they mostly handle updates, or lifecycle/cart flows too?"). If they are genuinely satisfied, wish them well cleanly.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these common objection-handling errors:',
          ],
          bullets: [
            'Cutting price while keeping full scope ("Fine, I’ll do the £3,000 package for £1,800"), teaches buyers your original price was inflated.',
            'Arguing against a genuine Need disqualification, trying to convince someone with zero problem wastes everyone’s time.',
            'Trying to go around your contact straight to their boss behind their back.',
            'Writing walls of defensive proof when a simple 3-bullet scope pilot solves the worry cleanly.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Keep the **5-Objection Quick Matrix** handy during live negotiations:',
          ],
          checklist: [
            'Price -> Compare to ongoing cost of inaction OR trim scope proportionally, never discount blindly.',
            'Timing -> Check if "busy" = fear of setup effort (solve with done-for-you) OR real freeze (lock a clean follow-up date).',
            'Trust -> Shrink commitment into a bounded pilot / Phase 1 with clear ownership of deliverables.',
            'Need -> Ask 1 gentle gap question; accept true "not needed" gracefully.',
            'Authority -> Give your contact a 3-bullet forwardable summary + async Loom so they look smart internally.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Test how cleanly you can match each objection to its proper playbook.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Every objection is just an unanswered question about value, timing, trust, fit, or internal support. Answer the exact concern calmly, using scope flexibility, low-risk pilots, and forwardable clarity, without ever slipping into defensive pressure.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-8-2-matrix',
          type: 'matrix-grid',
          title: 'The 5 Classic Objections: Weak Reflex vs. Strong Response',
          caption: 'Stop defaulting to discounts or arguments, respond to the underlying imbalance.',
          textSummary:
            'Grid contrasting weak reflexes vs strong written responses across Price, Timing, Trust, Need, and Authority objections.',
          xAxisLabel: 'Response Approach',
          yAxisLabel: 'Objection Type',
          columns: ['Weak Reflex (Hurts Deals)', 'Strong Written Playbook'],
          rows: ['Price', 'Timing', 'Trust', 'Need', 'Authority'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'Instant Discount for Same Scope',
              summary: '"Okay, 25% off if you sign today!"',
              action: 'Signals inflated pricing and erodes margin.',
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'Value Anchor or Scope Trim',
              summary: 'Trim deliverables to fit budget or anchor against leak cost.',
              action: 'Protects rate integrity cleanly.',
              highlight: true,
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Guilt-Trip Urgency',
              summary: '"Waiting will cost you thousands!"',
              action: 'Triggers instant distrust.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Low-Effort Setup or Locked Date',
              summary: 'Show minimal hours needed, or agree on exact future check-in.',
              action: 'Respects real calendar constraints.',
              highlight: true,
            },
            {
              rowIndex: 2,
              colIndex: 0,
              title: 'Boastful Guarantees',
              summary: '"Trust us, we’re #1!"',
              action: 'Empty noise.',
            },
            {
              rowIndex: 2,
              colIndex: 1,
              title: 'Bounded Phase-1 Pilot',
              summary: 'Propose a small fixed test + relevant peer proof.',
              action: 'Lets competence prove itself safely.',
              highlight: true,
            },
            {
              rowIndex: 3,
              colIndex: 0,
              title: 'Attack Current Setup',
              summary: '"Your current system is broken."',
              action: 'Insults buyer’s own past choice.',
            },
            {
              rowIndex: 3,
              colIndex: 1,
              title: 'Respectful Gap Question',
              summary: 'Ask 1 calm question about an unaddressed gap; exit if fine.',
              action: 'Qualifies honestly.',
              highlight: true,
            },
            {
              rowIndex: 4,
              colIndex: 0,
              title: 'Bypass Contact / Demand Boss Call',
              summary: '"Put your CEO on the phone with me."',
              action: 'Alienates your champion.',
            },
            {
              rowIndex: 4,
              colIndex: 1,
              title: '3-Bullet Forwardable Summary',
              summary: 'Write concise ROI/risk summary for them to share.',
              action: 'Makes your champion look sharp internally.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-8-2-1',
          question: 'When a client has a genuinely smaller budget (£1,800 vs £3,000), how should you meet their budget without devaluing your work?',
          selfCheckHint: 'Reduce scope proportionally (e.g., Phase 1 deliverables only) rather than cutting price for the exact same scope.',
        },
        {
          id: 'kc-c1-8-2-2',
          question: 'What is the most helpful thing you can include inside an email when a prospect says "I need to run this past my co-founder / CFO"?',
          selfCheckHint: 'A tight 3–4 bullet forwardable summary covering problem, bounded scope, cost/payback, and risk control.',
        },
        {
          id: 'kc-c1-8-2-3',
          question: 'Why does "I’m happy to start with a small £900 Phase-1 welcome sequence" solve a Trust objection better than sending 10 more testimonial quotes?',
          selfCheckHint: 'Shrinking the initial financial and workflow risk lets the buyer test your real reliability firsthand.',
        },
      ],
      assignment: {
        id: 'assign-c1-8-2',
        title: 'Write Complete Written Responses to Three Classic Objections',
        instructions:
          'Scenario: You pitched a £3,200 4-week email & landing page retention overhaul to a 20-person software company.\n\nWrite three separate calm, persuasive email replies (70–110 words each) handling:\n1. **Price Objection**: "£3,200 is above what we budgeted for Q3, can you do it for £2,000?" (Protect rate via scope trade-off or Phase 1, no blind discounting.)\n2. **Authority Objection**: "I like the plan, though our CEO hates outside consultants and wants to review this." (Write a forwardable champion-enabling email.)\n3. **Trust + Timing Objection**: "We got burned by a freelancer earlier this year and don’t have hours to manage someone right now."',
        deliverables: [
          '3 complete objection-handling emails (70–110 words each).',
          '1–2 sentences below each explaining the psychological principle applied.',
        ],
        minWords: 240,
        rubric: [
          { criterion: 'Persuasiveness', weight: 30, description: 'Calm, confident value protection without aggressive pushing or weak caving.' },
          { criterion: 'Psychology', weight: 25, description: 'Addresses risk, internal authority, and scope logic cleanly.' },
          { criterion: 'Naturalness', weight: 20, description: 'Sounds collaborative, peer-level, and trustworthy.' },
          { criterion: 'Clarity', weight: 15, description: 'Clear options and scannable bullets.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'diagnostic-questions-negotiation-and-next-steps',
      lessonNumber: '8.3',
      title: 'Diagnostic Discovery, Ethical Negotiation, Rejection & Moving Prospects Forward',
      estimatedMinutes: 25,
      objectives: [
        'Run sharp written discovery using diagnostic questions that help buyers clarify their own priority.',
        'Negotiate calmly in writing using clear trade-offs ("If-Then" concessions) instead of one-sided givebacks.',
        'Handle blunt rejection gracefully and close active threads into concrete next steps.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Good sales communication never feels like arm-wrestling. It feels like two adults looking honestly at a problem, checking whether the fit and numbers make sense, and agreeing on clear next steps.',
            'In this lesson, we learn how to ask **diagnostic questions** in writing, how to run **ethical negotiation** using balanced trade-offs, how to respond cleanly to **rejection**, and how to move warm prospects across the finish line without pressure.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Many deals stall right after a friendly call because nobody defines a clear mutual next step, the email ends with "Let me know what you think!" and drifts into limbo for weeks. Meanwhile, unskilled negotiators make one-sided concessions ("Okay, I’ll throw in extra deliverables for free") that destroy both profit and respect.',
            'Clear diagnostic writing, balanced negotiation, and decisive next-step framing close the gap between "good conversation" and "signed project".',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Three dynamics govern discovery, negotiation, and closing:',
          ],
          bullets: [
            'Self-Persuasion via Diagnostic Questions: People trust conclusions they articulate themselves far more than claims forced on them. A sharp diagnostic question ("What happens to Q4 trial numbers if onboarding stays unchanged until November?") lets the buyer calculate urgency internally.',
            'Reciprocal Fairness in Negotiation ("If–Then"): Giving away price or terms for nothing signals weak boundaries; pairing every concession with a fair return ("If we start by Friday and keep reviews to 48 hours, we can lock the Q3 rate") feels respectful and fair.',
            'Ambiguity Kills Momentum: Vague endings ("Keep me posted!") leave the prospect with zero mental cue on what happens next; clear, bounded next steps reduce decision paralysis.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Put four practical habits into every sales email thread:',
          ],
          bullets: [
            '1. Diagnostic Question Pairs: Ask 1 current-state question + 1 impact question ("How are follow-ups handled after demos today?" + "Roughly how many good leads go quiet because reps run out of time?"). Keep it to 1–2 questions per email so replying stays light.',
            '2. "Give–Get" Negotiation Rule: Never grant a concession (lower price, faster rush delivery, split payment) without a clear, reasonable condition ("If we move kickoff to Monday and split payment 50/50, I can hold the pilot rate / deliver by the 20th").',
            '3. Handling Hard Rejection with Class: ("We chose another vendor / passing completely") -> "Thanks for letting me know straight up, Maya, glad you found a good fit for the launch. Wishing the team a strong Q4, and shout anytime if priorities ever cross again." Dignity keeps future doors open.',
            '4. Concrete Next-Step Framing: Replace "Let me know what you think" with a specific step + date ("If the Phase-1 scope looks solid, reply ’Go’ and I’ll send the 1-page agreement + Thursday kickoff link, or tell me which line needs tweaking.").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four post-call / negotiation emails trying to move a warm client toward kickoff:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Vague "Let Me Know" + One-Sided Desperation',
              context: 'Proposal & negotiation email',
              copy: 'Hi Alex, attached is the proposal! Let me know your thoughts whenever you get a chance! Also if the £4,000 is too much I can do £3,200 and throw in four extra newsletters for free just to earn your business!',
              analysis:
                'Undercuts own pricing before Alex even objected, gives away extra work for zero reason, and ends with "whenever you get a chance" limbo.',
            },
            {
              tier: 'average',
              label: 'Polite Summary, Weak Next Step',
              context: 'Proposal email',
              copy: 'Hi Alex, great chatting today. Here’s the summary of what we discussed and the pricing PDF. Please review with your team and let me know how you’d like to proceed.',
              analysis:
                'Professional, yet puts 100% of momentum back on Alex with no clear date or simple reply trigger.',
            },
            {
              tier: 'good',
              label: 'Clear Recap + Balanced Trade-Off + Defined Next Step',
              context: 'Negotiation reply after Alex asks for faster delivery',
              copy: 'Hi Alex ,  glad the scope aligns.\n\nWe can definitely hit your October 18 launch date instead of the 28th. To make that compressed timeline work without cutting quality, we’d just need your team’s feedback on Draft 1 within 48 hours and signed kickoff by Thursday 2 PM.\n\nDoes that review turnaround feel realistic on your end?',
              analysis:
                'Text-book "Give–Get" negotiation: says yes warmly to the rush request while locking the exact client input needed to keep quality safe.',
            },
            {
              tier: 'excellent',
              label: 'Diagnostic Recap + Zero-Friction Close',
              context: 'Post-discovery recap email',
              copy: 'Hi Alex ,  thanks for walking through your trial funnel today.\n\nFrom what you shared, two leaks stood out: ~35% of signups stall before importing data, and fixing that before November’s campaign is top priority so ad spend doesn’t leak.\n\nAttached is the 1-page plan (£2,800 fixed, live in 14 days, 20 mins of your time total). If you’re happy with the scope, just reply "Approved" and I’ll send the invoice and Thursday kickoff slot, or let me know which detail to adjust.',
              analysis:
                'Combines client-stated pain and urgency, tiny effort framing, transparent fixed terms, and an effortless 1-word approval trigger ("Approved") with a safe tweak option.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply these closing and negotiation habits across settings:',
          ],
          scenarios: [
            {
              context: 'Sales situations (Negotiation)',
              situation: 'Client asks for net-60 payment terms instead of 50% upfront.',
              application:
                '"Usually we keep 50/50 on fixed sprints, though if net-30 on Phase 2 helps finance, we can do 50% upfront + net-30 on completion for a signed SOW this week."',
            },
            {
              context: 'Client conversations (Scope Creep)',
              situation: 'A retainer client asks in Slack/email for two extra landing pages outside scope.',
              application:
                '"Happy to take those two pages on, to keep Friday’s launch email on schedule, we can either swap out next week’s newsletter slot for them, or add them as a quick £650 sprint. Which works better?"',
            },
            {
              context: 'Sales situations (Graceful Rejection)',
              situation: 'Prospect chooses a cheaper competitor.',
              application:
                '"Appreciate you closing the loop directly, Jordan, hope the rollout goes smoothly. If you ever want a second pair of eyes after launch, my inbox is always open." (Often brings boomerang clients back 4 months later.)',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these negotiation and closing blunders:',
          ],
          bullets: [
            'Pre-emptively discounting before the client even raises an objection.',
            'Ending proposals with "Let me know your thoughts!" instead of proposing a concrete decision trigger.',
            'Accepting rush timelines or extra deliverables without asking for faster feedback or adjusted terms in return.',
            'Getting snippy or ghosting when a prospect says no, professional exits protect your long-term reputation.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Check every late-stage sales email against the **Fair-Momentum Checklist**:',
          ],
          checklist: [
            'Buyer’s Own Words: Did you recap the problem and urgency using what *they* told you?',
            'Diagnostic Clarity: If urgency feels fuzzy, did you ask 1 gentle impact question?',
            'Give–Get Rule: Does every concession (price, speed, terms) come with a clear, fair client commitment?',
            'One-Tap Next Step: Is there an unmistakable way to say yes ("Reply Approved") or ask for an edit, without vague limbo?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Review discovery, negotiation, and graceful exits before completing Module 8.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Confidence in written sales means staying calm, transparent, and structured. Help buyers diagnose their own priority, negotiate with fair "If–Then" trade-offs, accept rejection with dignity, and always end with one crystal-clear next step.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-8-3-steps',
          type: 'step-sequence',
          title: 'The "Give–Get" Written Negotiation Sequence',
          caption: 'Protect margins and mutual respect whenever a prospect requests changes to price, speed, or terms.',
          textSummary:
            'Four-step negotiation sequence: Validate Request, Define Needed Return Commitment, State Clear If-Then Option, and Confirm Next Step.',
          steps: [
            {
              stepNumber: 1,
              title: 'Validate Without Caving',
              action: 'Acknowledge why the client asked (cashflow, deadline, finance rule) calmly.',
              why: 'Keeps tone collaborative rather than adversarial.',
              example: '"Totally understand needing a faster launch before the trade show."',
            },
            {
              stepNumber: 2,
              title: 'Identify Your Fair Condition',
              action: 'Decide what you need in exchange (faster feedback, upfront payment, trimmed scope, referral/case right).',
              why: 'One-sided concessions erode trust and profitability.',
              example: '48-hour copy sign-off and signed SOW by Thursday.',
            },
            {
              stepNumber: 3,
              title: 'Frame the "If–Then" Trade-Off',
              action: 'Present the conditional yes clearly in plain English.',
              why: 'Shows clear operational logic rather than arbitrary rules.',
              example: '"If we lock Thursday kickoff and 48h reviews, we can hit Oct 18 with no rush fee."',
            },
            {
              stepNumber: 4,
              title: 'Lock One Clear Confirmation',
              action: 'End with a quick confirmation question so momentum never stalls.',
              why: 'Prevents "let me think" drift.',
              example: '"Does that 48-hour review cadence work on your team’s side?"',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-8-3-1',
          question: 'Why do diagnostic questions create stronger urgency than telling a prospect "You’re losing money every day"?',
          selfCheckHint: 'Self-persuasion: buyers trust calculations and priorities they arrive at themselves far more than seller fear claims.',
        },
        {
          id: 'kc-c1-8-3-2',
          question: 'What is the "Give–Get" rule in written negotiation?',
          selfCheckHint: 'Never grant a price, timeline, or terms concession unilaterally, pair every "give" with a fair, clear "get" (like trimmed scope, faster review, or upfront payment).',
        },
        {
          id: 'kc-c1-8-3-3',
          question: 'Why is "Let me know what you think!" a weak closing line on a proposal email?',
          selfCheckHint: 'It creates ambiguity and invites postponement; replacing it with a specific approval trigger or edit check keeps momentum clear.',
        },
      ],
      assignment: {
        id: 'assign-c1-8-3',
        title: 'Write a Proposal Recap, a Give–Get Negotiation Reply & a Classy Rejection Exit',
        instructions:
          'Write three short, realistic sales emails (70–105 words each):\n1. **Post-Discovery Proposal Recap**: Summary using the prospect’s own stated pain, bounded terms, and a clear 1-word/easy next-step close.\n2. **Give–Get Negotiation Reply**: Prospect asks to cut the timeline in half OR split payments into 3 months, say yes conditionally using a fair "If–Then" trade-off.\n3. **Graceful Rejection Reply**: Prospect emails "We decided to go with another option this quarter." Write a dignified 3-sentence response that preserves long-term goodwill.',
        deliverables: [
          '3 complete emails clearly labelled.',
          'Brief note identifying the "Give" and the "Get" in Email #2.',
        ],
        minWords: 220,
        rubric: [
          { criterion: 'Persuasiveness', weight: 25, description: 'Clear value recap and firm, respectful Give–Get boundary.' },
          { criterion: 'CTA effectiveness', weight: 25, description: 'Unambiguous next steps with zero "let me know" limbo.' },
          { criterion: 'Naturalness', weight: 20, description: 'Calm, confident, emotionally mature tone across all three emails.' },
          { criterion: 'Clarity', weight: 20, description: 'Terms and conditions are unmistakable.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
  ],
};
