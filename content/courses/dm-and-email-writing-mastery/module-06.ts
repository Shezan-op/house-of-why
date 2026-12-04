import type { Module } from '../../types.ts';

export const module06: Module = {
  slug: 'cold-email-mastery-and-campaign-thinking',
  moduleNumber: 6,
  title: 'Cold Email Mastery & Campaign Thinking',
  description:
    'Master end-to-end cold email execution: structure, personalisation vs true relevance, proof and low-friction CTAs, multi-touch follow-ups and breakup emails, reply management, and the technical deliverability, authentication, and metrics that decide whether campaigns actually succeed.',
  simulation: {
    id: 'sim-c1-m6',
    title: 'The Silent Cold Email Prospect: Multi-Touch Follow-Up & Reply Handling',
    personaRole: 'Devon, VP of Revenue at a 45-person B2B HR software company',
    scenarioBrief:
      'You sent a strong 80-word cold email to Devon about fixing slow inbound demo routing on their pricing page (no reply after 4 days). Later he replies with a terse objection/deflection. You must run a disciplined multi-touch sequence and handle his reply calmly.',
    constraints: [
      'Never send "Just bumping this to the top of your inbox!" follow-ups.',
      'Each follow-up must bring a fresh angle, proof point, or graceful close.',
      'Keep every email plain-text style (no heavy HTML images or multiple links) to protect deliverability.',
    ],
    stages: [
      {
        id: 'sim-c1-m6-s1',
        stageTitle: 'Stage 1: Day 4 Follow-Up (Fresh Proof, Zero Guilt)',
        situation:
          'Four days after Email #1 ("Subject: your demo routing"), Devon has not replied. You know B2B VPs bury emails accidentally every day.',
        prompt:
          'Write Email #2 (under 65 words) replying in the same thread, adding one concrete observation or peer-sized result rather than nagging.',
        selfCheckPoints: [
          'Did you avoid passive-aggressive guilt ("Just circling back again")?',
          'Does Email #2 give Devon a *new* reason to care instead of repeating Email #1 verbatim?',
          'Is there zero image/tracking-bloat or multi-link clutter?',
        ],
        debriefNote:
          'Great follow-ups earn attention by adding value, such as a second specific detail ("Noticed your Enterprise form asks 9 fields before assigning an AE; trimming that to 3 fields for a similar HR SaaS team cut lead-response lag significantly"), never by begging for a reply.',
      },
      {
        id: 'sim-c1-m6-s2',
        stageTitle: 'Stage 2: Day 14 Breakup Email',
        situation:
          'Email #2 and a brief Day 9 note got no reply. It is Day 14 and time for a respectful breakup email.',
        prompt:
          'Write a calm, confident breakup email (under 45 words) that closes the loop cleanly without fake offence or manipulative guilt.',
        selfCheckPoints: [
          'Did you skip cliché breakup tricks ("Should I assume you’ve been eaten by a bear?")?',
          'Did you leave the door politely open for future timing?',
          'Does it respect Devon’s decision to ignore you?',
        ],
        debriefNote:
          'Respectful breakup emails frequently generate the highest replies in a sequence because removing pressure makes busy executives comfortable giving a straight answer ("Actually, revisit us in October, just froze tools for Q3").',
      },
      {
        id: 'sim-c1-m6-s3',
        stageTitle: 'Stage 3: Manage a Terse Positive-Curious Reply',
        situation:
          'Devon replies to the breakup email: "Sorry, missed these, Q3 was chaos. Send me 3 bullets on how you fix routing without breaking our Salesforce sync, and who else in HR tech uses it."',
        prompt:
          'Write a crisp reply delivering exactly what Devon asked for in plain text, plus a clean low-friction next step.',
        selfCheckPoints: [
          'Did you answer both parts of his question directly (Salesforce sync safety + peer example)?',
          'Did you keep formatting ultra-clean (3 sharp bullets) so he can skim in 15 seconds?',
          'Did you propose an easy next step without forcing a 45-minute pitch?',
        ],
        debriefNote:
          'Fast, structured reply management separates amateurs from pros. Answering the exact two questions directly, without drowning him in a 10-page deck, proves you are easy to work with.',
      },
    ],
  },
  lessons: [
    {
      slug: 'cold-email-structure-personalisation-vs-relevance',
      lessonNumber: '6.1',
      title: 'Cold Email Architecture: Subject Lines, Opening Lines, Personalisation vs Relevance',
      estimatedMinutes: 25,
      objectives: [
        'Structure a high-reply cold email using the 4-part skeleton (Hook -> Problem/Insight -> Value + Proof -> Soft CTA).',
        'Distinguish shallow "fake personalisation" (hobbies, alma mater) from high-converting business relevance.',
        'Write cold opening lines that earn trust inside the inbox preview pane.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most cold emails fail in the first two lines, not because the writer lacked "personalisation", but because they confused **personal trivia** ("Loved your photo from the Denver marathon!") with **business relevance** ("Noticed your team is hiring three account executives right after launching self-serve").',
            'In this lesson, we learn the exact 4-part architecture of an effective cold email and why relevance always beats forced personal compliments.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Decision-makers instantly spot mechanical "first-line personalisation" scraped by bots or VAs ("I saw you graduated from Ohio State, Go Buckeyes! Anyways, buy our SEO..."). Instead of warming up the reader, mismatched trivia highlights how transactional the pivot is.',
            'When your opening line proves you noticed a real business signal tied directly to the problem you solve, the whole email flows naturally from sentence one to your CTA.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Human brains run a strict **relevance heuristic** in work inboxes: "Why does this matter to my role *today*?" Unrelated compliments trigger **bait-and-switch detection**, when the reader sees you praise their marathon and immediately pivot to software, trust drops below zero.',
            'By contrast, **contextual relevance** creates instant coherence: the opener already contains the seed of the problem, lowering cognitive load and signalling genuine competence.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Build every cold email around this crisp 4-part skeleton (60–100 words total):',
          ],
          bullets: [
            '1. Relevant Opener (1 sentence): Name a real business trigger, live site observation, or ICP pain, never irrelevant personal trivia.',
            '2. Problem & Cost (1–2 sentences): Connect that observation to a concrete operational leak or friction.',
            '3. Value + Credibility (1–2 sentences): State plainly how you fix it, without their usual headache, backed by 1 peer-matched example.',
            '4. Low-Friction CTA (1 sentence): Ask an interest question ("Worth sending a 2-minute walkthrough?") rather than grabbing 30 minutes immediately.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four cold emails pitching conversion-focused onboarding copy to a B2B SaaS VP of Product:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Creepy Trivia Personalisation + Bloated Pitch',
              context: 'Cold email to a VP of Product',
              copy: 'Subject: Fellow dog lover!! 🐶\n\nHi Jenna, I saw on your LinkedIn banner that you have a golden retriever, adorable! I hope you’re crushing Q3! Speaking of loyalty, our full-service agency leverages best-in-class retention frameworks to skyrocket SaaS LTV by 300%. Let’s hop on a 30-min call Thursday!',
              analysis:
                'Painful bait-and-switch. Dog trivia has zero connection to SaaS retention, the pivot ("Speaking of loyalty...") feels cringeworthy, and "skyrocket LTV by 300%" is unbelievable hype.',
            },
            {
              tier: 'average',
              label: 'Polite Generic Role Relevance',
              context: 'Cold email to a VP of Product',
              copy: 'Subject: User onboarding\n\nHi Jenna, as VP of Product at LedgerFlow, improving trial-to-paid conversion is probably a priority. We help SaaS teams improve activation emails and onboarding checklists. Open to learning more?',
              analysis:
                'Avoids cringe trivia, so far better than the bad example, yet completely generic, zero proof that the writer ever looked at LedgerFlow’s actual onboarding.',
            },
            {
              tier: 'good',
              label: 'Real Product Observation + Crisp Structure',
              context: 'Cold email to a VP of Product',
              copy: 'Subject: LedgerFlow trial day 1\n\nHi Jenna ,  I tested LedgerFlow’s free trial yesterday. Right after signup, the welcome email links to four different help docs instead of the single 2-minute CSV import step.\n\nWe helped a similar bookkeeping SaaS trim day-one emails to one clear first action so more trialists reached their first report. Want to see the before/after breakdown?',
              analysis:
                'Strong 4-part structure. Proves real effort ("tested free trial -> 4 help docs vs CSV import"), stays concise, cites a matching peer, and offers a low-friction next step.',
            },
            {
              tier: 'excellent',
              label: 'Trigger + Diagnostic Relevance + Effortless Flow',
              context: 'Cold email to a VP of Product',
              copy: 'Subject: your trial welcome email\n\nHi Jenna ,  saw your changelog note about launching self-serve trials last month.\n\nI signed up to check the flow: your first email gives new users four separate help-center links, while the actual 2-minute bank-feed connection isn’t mentioned until email three.\n\nWhen self-serve buyers hit setup confusion on day one, they quietly abandon before ever seeing a live dashboard. We recently rewrote day-one flows for two fintech SaaS teams around a single 3-minute win, happy to send a 2-paragraph teardown of yours?',
              analysis:
                'Flawless execution. Combines a real timing trigger (new self-serve launch) with firsthand product experience, states the exact mechanism behind trial drop-off, shows peer-matched credibility, and asks an easy yes/no question.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply relevance-over-trivia across cold outreach niches:',
          ],
          scenarios: [
            {
              context: 'Cold outreach (Agencies)',
              situation: 'Pitching paid-search management to a regional home-services company.',
              application:
                'Skip praising their "awesome website aesthetic". Open with: "Searched ’emergency roof repair Bristol’ and noticed your Google Ad sends mobile clicks to your general About page instead of a click-to-call quote form."',
            },
            {
              context: 'Cold outreach (Freelancers)',
              situation: 'Pitching video case studies to a B2B logistics tool.',
              application:
                'Open with: "Noticed your site lists six great enterprise logos, yet none have a 90-second story explaining how dispatch time dropped."',
            },
            {
              context: 'Business communication',
              situation: 'Cold-emailing a potential guest speaker for an industry summit.',
              application:
                'Reference the specific talk or article that sparked the invite, not generic praise, and state the exact audience benefit immediately.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these cold email traps:',
          ],
          bullets: [
            'Using "merge-tag personalisation" that looks obviously automated ("I really admire what you’re doing at {{Company_Name_LLC}}!").',
            'Leading with "My name is Alex and I’m the CEO of...", nobody cares who you are until they know why you matter to them.',
            'Writing over 120 words on email #1 when 75 sharper words say more.',
            'Forgetting to read how the first 10 words look in a mobile preview pane alongside the subject line.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Run every cold email through the **4-Line Skeleton Audit**:',
          ],
          checklist: [
            'Line 1 (Relevance Anchor): Could this opening line ONLY be sent to this company/segment? (Zero irrelevant trivia.)',
            'Line 2 (Friction & Cost): Is the specific problem clearly named in plain, non-insulting English?',
            'Line 3 (Mechanism + Peer Proof): Is it clear *how* you solve it without extra headaches, backed by a believable peer example?',
            'Line 4 (Soft CTA): Is the closing ask low-friction (sending a note/teardown/question) rather than demanding a 30-minute meeting?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of cold email structure and relevance.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Relevance beats clever personalisation every time. Anchor line one in a real business clue, name the concrete leak, pair a believable peer example with your fix, and close with an effortless question.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-6-1-annotated',
          type: 'annotated-example',
          title: 'The 4-Part Cold Email Skeleton in Action',
          caption: 'Every sentence performs one clear job in under 90 words.',
          textSummary:
            'Annotated cold email showing Subject Line, Relevance Trigger, Problem Cost, Peer-Matched Value, and Interest-Based CTA.',
          formatLabel: 'Cold Email (83 words)',
          subjectOrHeader: 'Subject: your trial welcome email',
          segments: [
            {
              id: 'ce-s1',
              text: 'Hi Jenna ,  saw your changelog note about launching self-serve trials last month. I signed up and noticed email #1 links four help docs instead of your 2-minute bank-feed setup.',
              annotationLabel: '1. Relevance Anchor',
              explanation: 'Proves real product observation tied to an active company launch, zero fake personal trivia.',
              highlight: true,
            },
            {
              id: 'ce-s2',
              text: ' When self-serve users hit setup confusion on day one, they quietly abandon before seeing a live dashboard.',
              annotationLabel: '2. Problem Cost',
              explanation: 'Connects the small email detail to a real revenue leak (abandoned trials) calmly.',
            },
            {
              id: 'ce-s3',
              text: ' We recently rewrote day-one flows for two fintech SaaS teams around one quick first win.',
              annotationLabel: '3. Peer Proof + Fix',
              explanation: 'Matched-scale proof ("two fintech SaaS teams") + clear mechanism.',
              highlight: true,
            },
            {
              id: 'ce-s4',
              text: ' Happy to send a 2-paragraph teardown of yours, worth a peek?',
              annotationLabel: '4. Low-Friction CTA',
              explanation: 'Interest-based ask requiring a 2-second yes/no reply.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-6-1-1',
          question: 'Why does "business relevance" usually outperform "personal hobby trivia" in cold email opening lines?',
          selfCheckHint: 'Business relevance flows naturally into the problem you solve, whereas hobby trivia feels like a manipulative bait-and-switch.',
        },
        {
          id: 'kc-c1-6-1-2',
          question: 'Why should you almost never start a cold email with "Hi, my name is X and I run Y"?',
          selfCheckHint: 'Recipients triage by asking "why does this matter to me?", not "who are you?", putting your bio first wastes the crucial preview pane.',
        },
        {
          id: 'kc-c1-6-1-3',
          question: 'How does the Subject Line work together with Sentence 1 in a mobile inbox?',
          selfCheckHint: 'Together they form the preview window; they should reinforce each other like a colleague’s note without clickbait.',
        },
      ],
      assignment: {
        id: 'assign-c1-6-1',
        title: 'Write Two Relevance-Driven Cold Emails (Replacing Fake Personalisation)',
        instructions:
          'Pick two different real or realistic B2B businesses (e.g., an online accounting SaaS, a Shopify skincare brand, a regional recruitment agency, or a B2B web design studio). For EACH business:\n1. Identify one concrete, business-relevant trigger or live-site friction point (explicitly avoid hobby/college trivia).\n2. Write a 65–95 word cold email using the 4-Part Skeleton (Relevant Opener -> Problem Cost -> Value + Peer Proof -> Interest CTA), including a crisp 2–5 word subject line.',
        deliverables: [
          '2 complete cold emails (65–95 words each) with subject lines.',
          'Under each email, label the 4 skeleton parts and explain why your opener is genuine business relevance.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'Relevance', weight: 30, description: 'Opening triggers tie seamlessly to the business problem offered.' },
          { criterion: 'Structure', weight: 25, description: 'Clean 4-part skeleton under 95 words.' },
          { criterion: 'Clarity', weight: 20, description: 'Plain, mobile-scannable English.' },
          { criterion: 'CTA effectiveness', weight: 15, description: 'Low-friction interest CTA without premature calendar demands.' },
          { criterion: 'Grammar', weight: 10, description: 'Accurate punctuation and clean flow.' },
        ],
      },
    },
    {
      slug: 'cold-email-proof-offer-positioning-and-ctas',
      lessonNumber: '6.2',
      title: 'Cold Email Proof, Offer Positioning & Low-Friction CTAs',
      estimatedMinutes: 25,
      objectives: [
        'Use believable, specific proof in cold emails without fabricating metrics or exaggerating scope.',
        'Position a cold-outreach "front-door offer" that is far easier to say yes to than a massive retainer.',
        'Match cold email CTA styles (interest, diagnostic, micro-asset, soft time) to prospect warmth.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Even when a cold prospect agrees they have a problem, two blockers stop them from replying: **"Do I believe you can actually fix it?"** (Proof) and **"Is saying yes going to drag me into a risky, expensive hassle?"** (Offer Positioning & CTA Friction).',
            'In this lesson, we learn how to show grounded proof even if you have only a handful of clients, how to package a low-risk "front-door offer" for cold traffic, and how to pick the exact CTA style that matches your prospect.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Asking a total stranger to buy a £3,000/month retainer or sit through a 45-minute discovery pitch asks for massive trust before you have earned an ounce of it.',
            'When you lower the entry threshold, offering a 2-minute custom teardown, a tight fixed-scope audit, or a zero-risk pilot, paired with grounded proof, cold prospects say yes far more often because the downside feels tiny.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Three decision forces interact here:',
          ],
          bullets: [
            'Specificity Credibility: Exact, modest, bounded proof ("helped a 12-person freight SaaS cut onboarding tickets") feels noticeably more believable than round, inflated boasting ("boost revenue by 100%+").',
            'Commitment Calibration (Foot-in-the-Door): People resist giant commitments to strangers, yet willingly accept tiny, sensible first steps. Once they experience small, real competence, larger retainers become a natural progression.',
            'Perceived Risk Reversal: Framing what the buyer does *not* risk ("no long-term contract", "20 minutes of your team’s time total") lowers status-quo resistance immediately.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Strengthen the middle and end of your cold emails in three steps:',
          ],
          bullets: [
            '1. Pick Grounded Proof: Use one of three honest forms, (a) Peer case outcome ("helped two regional clinics fix X"), (b) Diagnostic demonstration (showing 2 real issues on their own site right now), or (c) Relevant mechanism ("we replace 6-step PDF intake with a 90-second web form"). Never invent fake logos or numbers.',
            '2. Package a "Front-Door Offer": Instead of pitching your full ongoing agency retainer on email #1, lead with a clear, easy-to-digest first step ("3-email welcome rewrite", "48-hour speed cleanup", "free 3-bullet teardown").',
            '3. Pick the Right Low-Friction CTA: Choose between (a) Asset Offer ("Want me to send the 2-minute Loom?"), (b) Diagnostic Question ("Are you handling that in-house right now?"), or (c) Soft Meeting Ask ("Open to a 10-minute look Thursday?"), starting with (a) or (b) on cold touch #1.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how proof, offer positioning, and CTA evolve across four versions of a cold email from a B2B copywriter to a cybersecurity startup:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Unbelievable Proof + Heavy Retainer Pitch',
              context: 'Cold email to a cybersecurity CMO',
              copy: 'We guarantee 3X pipeline growth in 60 days using our proprietary growth engine trusted by Fortune 500 leaders! Our monthly retainer starts at $5,000. Book a 45-min strategy session here: [link].',
              analysis:
                'Fails on trust, positioning, and CTA: impossible guarantee, vague giant-logo bluff, premature price/retainer dump, and a heavy 45-minute calendar link.',
            },
            {
              tier: 'average',
              label: 'Vague Proof + Generic Call Ask',
              context: 'Cold email to a cybersecurity CMO',
              copy: 'Hi Dana, I write conversion copy for B2B tech companies and have helped several clients get better demo rates from their websites. Would you be open to a 15-minute intro call next week?',
              analysis:
                'Honest and polite, yet "several clients get better rates" feels thin and pitching an "intro call" gives Dana no concrete reason to spare 15 minutes.',
            },
            {
              tier: 'good',
              label: 'Grounded Mechanism + Micro-Asset CTA',
              context: 'Cold email to a cybersecurity CMO',
              copy: 'Hi Dana ,  noticed your SOC-2 compliance page speaks mostly to developers, even though CISOs sign the check.\n\nWe rewrote two mid-market security sites last quarter to separate technical docs from executive risk proof, lifting qualified demo requests. Happy to send a 3-bullet markup of your current page, useful?',
              analysis:
                'Sharp positioning insight, believable peer proof ("two mid-market security sites"), and an easy yes/no micro-asset CTA.',
            },
            {
              tier: 'excellent',
              label: 'Diagnostic Proof + Packaged Front-Door Offer + Effortless CTA',
              context: 'Cold email to a cybersecurity CMO',
              copy: 'Hi Dana ,  read your Series A press release this morning.\n\nQuick look at your SOC-2 page: the headline and top three sections explain API specs to engineers, while the compliance-risk proof a CISO needs to approve budget sits buried at the bottom.\n\nI specialise in messaging splits for Series A security tools, usually starting with a quick 1-page homepage + demo-flow wireframe before any big retainer. Mind if I send a 2-minute annotated screenshot of the top fold?',
              analysis:
                'Rock-solid credibility: shows real expertise *right in the email* (diagnostic proof), de-risks the working relationship with a small front-door scope ("1-page wireframe before any big retainer"), and asks for permission to send a tiny visual.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Adapt proof and front-door offers to your stage of experience:',
          ],
          scenarios: [
            {
              context: 'Cold outreach (Newer Freelancer)',
              situation: 'You do not have three big client case studies yet.',
              application:
                'Lean on *Diagnostic Proof*: show two concrete, sharp improvements on their actual site/email right now and offer a tiny fixed-scope test project ("just rewrite your 3 abandoned-cart emails first").',
            },
            {
              context: 'Sales situations (Agency)',
              situation: 'Selling £4,000/month SEO retainers to hesitant B2B founders.',
              application:
                'Position a crisp £500 or complimentary 5-page opportunity blueprint first, once they see your thinking on paper, the full retainer becomes an easy yes.',
            },
            {
              context: 'Cold outreach (SaaS)',
              situation: 'Pitching workflow software to busy operations teams.',
              application:
                'Offer a "3-minute interactive sandbox with your own sample CSV" instead of forcing a 30-minute sales qualification call.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these proof and CTA mistakes:',
          ],
          bullets: [
            'Inventing fake percentage claims ("increased conversions by 147%"), experienced buyers smell made-up numbers instantly.',
            'Using "I have no experience, I’ll work for free!" which signals desperation rather than competence, offer a *bounded sample* or *audit* confidently instead.',
            'Asking for 30 minutes of someone’s calendar before proving why 2 minutes of reading is worthwhile.',
            'Describing your full 12-week service roadmap in cold email #1.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Evaluate your cold email’s second half using the **Safe-Yes Audit**:',
          ],
          checklist: [
            'Honest Proof Check: Is every client type, mechanism, or outcome 100% factual and matched to the prospect’s scale?',
            'Front-Door Offer: Are you proposing a small, low-risk starting step rather than a massive commitment?',
            'Zero-Trap CTA: Can the prospect say yes in two seconds without surrendering 30 minutes on a call right away?',
            'Clear Value Preview: Do they know *exactly* what they will receive if they reply "sure"?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check how well you understand grounded proof and front-door positioning.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Cold prospects say yes to small, safe steps backed by grounded proof, never giant blind leaps. Show expertise through sharp diagnosis, package a bounded front-door offer, and make the next reply feel effortless.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-6-2-decision-tree',
          type: 'decision-tree',
          title: 'Choosing the Right Proof & CTA for Cold Email #1',
          caption: 'Pick proof you can honestly stand behind and pair it with a low-friction ask.',
          textSummary:
            'Decision tree helping writers choose between Case-Matched Proof vs Diagnostic Proof and Asset-Offer vs Question CTAs.',
          rootQuestion: 'Do you already have a verifiable case example in the prospect’s exact niche?',
          branches: [
            {
              id: 'pr-yes',
              condition: 'Yes ,  peer-matched client experience',
              followUpQuestion: 'Is the problem visible publicly on their site or product?',
              children: [
                {
                  id: 'pr-yes-vis',
                  condition: 'Yes ,  visible gap + peer proof',
                  outcome: 'Pair 1-line diagnosis + peer proof -> Offer a 2-minute teardown or annotated screenshot.',
                },
                {
                  id: 'pr-yes-hid',
                  condition: 'No ,  internal workflow problem',
                  outcome: 'Cite peer outcome calmly -> Ask 1 diagnostic question to confirm the leak exists.',
                },
              ],
            },
            {
              id: 'pr-no',
              condition: 'No ,  newer specialist or adjacent niche',
              outcome: 'Lead 100% with Diagnostic Proof (spot 1 real, verifiable flaw) -> Offer a no-strings 3-bullet fix or mini sample.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-6-2-1',
          question: 'If you have very few past clients in a niche, how can you still establish credible proof in a cold email without exaggerating?',
          selfCheckHint: 'Use Diagnostic Proof, name one real, sharp problem or missed opportunity directly visible on their own page or flow.',
        },
        {
          id: 'kc-c1-6-2-2',
          question: 'Why does positioning a small "front-door offer" (like a 1-page wireframe or 3-email rewrite) beat pitching a full monthly retainer on touch #1?',
          selfCheckHint: 'It lowers financial, time, and reputational risk so a stranger can test working with you safely.',
        },
        {
          id: 'kc-c1-6-2-3',
          question: 'Why do modest, specific results feel more trustworthy in outreach than huge round claims like "10X growth"?',
          selfCheckHint: 'Experienced buyers know real outcomes are bounded and contextual; extreme claims violate reality and trigger spam scepticism.',
        },
      ],
      assignment: {
        id: 'assign-c1-6-2',
        title: 'Design a Front-Door Offer & Three Low-Friction Cold Email CTAs',
        instructions:
          'Scenario: You provide B2B email marketing or web-conversion services (pick one real service you understand).\n\n1. Define a bounded "Front-Door Offer" (something small, specific, and low-risk a cold prospect could approve in days instead of a massive annual contract).\n2. Write a 75–95 word cold email pitching that front-door offer to a specific ICP using either Peer Proof or Diagnostic Proof (zero fabricated stats).\n3. Write 3 alternative closing CTAs for that same email: (a) a Micro-Asset CTA, (b) a Diagnostic Question CTA, and (c) a Soft Time-Bounded Call CTA.',
        deliverables: [
          'Front-door offer summary (2–3 sentences explaining why it lowers buyer risk).',
          '1 complete 75–95 word cold email.',
          '3 labelled alternative CTAs with 1 sentence explaining when each works best.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'CTA effectiveness', weight: 30, description: 'All three CTAs are crisp, low-friction, and match real cold warmth.' },
          { criterion: 'Persuasiveness', weight: 25, description: 'Front-door offer lowers perceived risk cleanly.' },
          { criterion: 'Clarity', weight: 20, description: 'Proof and scope are specific and believable.' },
          { criterion: 'Naturalness', weight: 15, description: 'Zero hype, fake urgency, or boastful jargon.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean prose and formatting.' },
        ],
      },
    },
    {
      slug: 'multi-touch-follow-ups-breakup-emails-and-reply-management',
      lessonNumber: '6.3',
      title: 'Multi-Touch Follow-Up Sequences, Breakup Emails & Reply Management',
      estimatedMinutes: 25,
      objectives: [
        'Design a 4-touch cold email cadence where every email adds a distinct angle instead of nagging.',
        'Write respectful, effective breakup emails that close loops cleanly and preserve brand reputation.',
        'Respond quickly and skilfully to positive, neutral, "send me info", and referral replies.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most cold outreach replies do not come from email #1, they come from emails #2, #3, or #4. Yet most follow-ups are awful: lazy one-liners ("Bumping this up!", "Did you see my last email?") that annoy prospects and train them to block you.',
            'Today we learn how to build a **multi-touch outreach sequence** where each message earns its spot, how to write a classy **breakup email**, and how to handle every type of **real inbox reply** once prospects write back.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Busy executives miss good emails simply because Tuesday was chaotic. Following up thoughtfully gives your idea a fair chance to be seen. Meanwhile, poor reply management wastes hard-won attention: writing a 500-word essay when a prospect asks "Send me more info" can kill a live opportunity overnight.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Two human realities drive follow-ups and breakups:',
          ],
          bullets: [
            'Timing & Attention Windows: Silence on Day 1 rarely means "I hate your offer"; it usually means "wrong hour". Spaced touches across 2–3 weeks catch different inbox windows without overwhelming the reader.',
            'Loss of Optionality & Guilt Removal: When a polite breakup email removes all obligation ("Won’t keep crowding your inbox, totally fine if this isn’t a priority"), it reduces guilt and prompts honest closure, often surfacing delayed interest or timing cues.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Structure a clean 4-touch cadence across ~14–18 days, plus disciplined reply playbooks:',
          ],
          bullets: [
            'Touch 1 (Day 1 ,  Observation + Value + Soft CTA): The core hook in the same thread.',
            'Touch 2 (Day 4 ,  New Angle or Micro-Proof): Reply in-thread with 2–3 sentences offering a fresh proof point or concrete example, never "just bumping".',
            'Touch 3 (Day 9 ,  Alternative Frame / Quick Question): Approach the same problem from another stakeholder’s perspective (e.g., support tickets or team hours) in ~40 words.',
            'Touch 4 (Day 15 ,  Classy Breakup): ~30–40 words closing the loop respectfully ("Sounds like onboarding isn’t on the Q3 list, I’ll stop bugging you here. Reach out anytime if priorities shift.").',
            'Reply Management Rules: Positive reply -> offer 2 specific times + short agenda. "Send me info" -> send 3 crisp bullets + 1 qualifying question (never a 20-page PDF dump). "Wrong person" -> thank them and ask cleanly who owns it.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four Touch-3 / Breakup follow-ups after two unanswered emails:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Passive-Aggressive Guilt Trip',
              context: 'Day 14 breakup email',
              copy: 'Hi Mark, I’ve emailed you three times now without a response. Guess you don’t care about fixing your broken onboarding leaks! Let me know if you ever decide to prioritise growth, otherwise I’ll cross you off my list.',
              analysis:
                'Childish and hostile. Guarantees Mark blocks your domain and remembers your brand negatively forever.',
            },
            {
              tier: 'average',
              label: 'Empty "Bump" Follow-Up',
              context: 'Day 5 follow-up',
              copy: 'Hi Mark, just floating this back to the top of your inbox in case it got buried! Any thoughts on my email below?',
              analysis:
                'Polite enough, yet adds zero new value or fresh context, forcing Mark to scroll down and re-read an email he already skipped.',
            },
            {
              tier: 'good',
              label: 'Fresh Angle Follow-Up',
              context: 'Day 5 follow-up',
              copy: 'Hi Mark ,  one quick detail I forgot to mention below: fixing those day-one welcome links usually also cuts the "how do I import?" tickets your support inbox gets each week.\n\nStill happy to send that 2-minute markup if useful.',
              analysis:
                'Adds a genuinely new benefit (support-ticket relief) in 38 words, stays calm, and reminds Mark easily of the small offer.',
            },
            {
              tier: 'excellent',
              label: 'Respectful Breakup That Sparks Honest Replies',
              context: 'Day 15 breakup email',
              copy: 'Hi Mark ,  since I haven’t heard back, I’ll assume onboarding emails are working fine or locked until next quarter.\n\nI won’t clutter your inbox further, if Q4 priorities shift and you want a quick outside pair of eyes, feel free to reply here anytime.',
              analysis:
                'Confident, adult, zero manipulation or fake humour. Preserves complete goodwill and invites an honest "actually, try me in October" reply.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Handle the four most common inbox replies smoothly:',
          ],
          scenarios: [
            {
              context: 'Positive reply ("Sure, send the teardown")',
              situation: 'Prospect accepts your micro-asset offer.',
              application:
                'Deliver it within hours, crisp, tailored, zero fluff, and finish with: "If any of those three spots align with what you’re tackling this month, open to a 12-minute chat Thursday at 2 PM or Friday at 10 AM?"',
            },
            {
              context: 'Neutral ("Send me some more info first")',
              situation: 'Prospect wants proof before committing to a call.',
              application:
                'Send 3 tight bullets (who it’s for, how it works in 2 steps, 1 peer example) + ask: "Which of those two bottlenecks is heavier for your team right now?"',
            },
            {
              context: 'Wrong person ("I don’t handle email")',
              situation: 'You reached the wrong executive.',
              application:
                '"Thanks for letting me know, Maya, appreciate it. Would that sit with Sam in Growth, or someone else on your team?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these sequence and reply mistakes:',
          ],
          bullets: [
            'Sending 8–10 aggressive follow-ups after zero engagement, crosses from persistence into spam.',
            'Using cheesy viral breakup lines ("Are you chased by crocodiles?") with serious B2B buyers.',
            'Starting a brand-new subject thread for every follow-up when replying in the original thread keeps context intact (unless testing one final fresh angle).',
            'Waiting 48 hours to reply when a prospect actually says yes, speed and clarity win deals.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Plan every sequence with the **4-Touch Value Cadence**:',
          ],
          checklist: [
            'Touch 1 (Day 1): Specific observation + core problem + micro-offer CTA.',
            'Touch 2 (Day 4–5): Same thread; add a *second* angle, quick example, or concrete consequence (no "just checking in").',
            'Touch 3 (Day 9–10): ~35-word reframe around time, risk, or another stakeholder.',
            'Touch 4 (Day 14–16): ~35-word respectful breakup preserving goodwill and leaving the door open.',
            'Reply SLA: Answer positive or info requests same-day with 3 crisp bullets, not an attachment dump.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of multi-touch sequencing and reply handling.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Good follow-ups never beg; each touch brings a fresh angle or graceful close. And when prospects reply, respond fast with crisp answers rather than drowning momentum in giant decks.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-6-3-timeline',
          type: 'timeline',
          title: 'The 15-Day Value-Driven Cold Email Cadence',
          caption: 'Space touches sensibly and give each email a distinct purpose.',
          textSummary:
            'Timeline covering Day 1 Initial Anchor, Day 4 New Proof/Angle, Day 9 Stakeholder Reframe, and Day 15 Respectful Breakup.',
          unitLabel: 'Outreach Window',
          milestones: [
            {
              id: 'm1',
              marker: 'Day 1',
              title: 'Touch 1: Relevant Opener + Core Fix',
              description: '70–95 words anchored in real context with a low-friction interest CTA.',
              actionNote: 'Plain text, 0–1 link max.',
            },
            {
              id: 'm2',
              marker: 'Day 4',
              title: 'Touch 2: Fresh Proof or Second Angle',
              description: 'In-thread 45-word note introducing a peer example or secondary cost.',
              actionNote: 'Never write "just bumping".',
            },
            {
              id: 'm3',
              marker: 'Day 9',
              title: 'Touch 3: Ultra-Short Reframe',
              description: '35-word note focused on ease of testing or team impact.',
              actionNote: 'Keep effortless to skim on phone.',
            },
            {
              id: 'm4',
              marker: 'Day 15',
              title: 'Touch 4: Classy Breakup',
              description: '35-word respectful close removing pressure and keeping goodwill intact.',
              actionNote: 'Stop automated touches cleanly after Day 15.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-6-3-1',
          question: 'Why do "just circling back / bumping this up" follow-ups waste an opportunity?',
          selfCheckHint: 'They add zero new information or value, forcing the prospect to re-read an email they already passed over.',
        },
        {
          id: 'kc-c1-6-3-2',
          question: 'When a prospect replies "Send me some more info", why should you send 3 short bullets + 1 question instead of a 15-page PDF?',
          selfCheckHint: 'Large PDFs create high cognitive load and stall momentum; 3 tailored bullets keep a dialogue alive.',
        },
        {
          id: 'kc-c1-6-3-3',
          question: 'Why do calm, respectful breakup emails often receive higher reply rates than middle follow-ups?',
          selfCheckHint: 'Removing sales pressure and signalling you are leaving makes busy prospects comfortable sharing an honest status update.',
        },
      ],
      assignment: {
        id: 'assign-c1-6-3',
        title: 'Write a Complete 4-Touch Sequence + Reply Playbook',
        instructions:
          'Scenario: You are pitching a website copy & onboarding cleanup for a 20-person B2B software company.\n\n1. Write a full 4-email sequence (Touch 1 Day 1, Touch 2 Day 4, Touch 3 Day 9, Touch 4 Day 15 Breakup), each email bringing a genuinely new angle or respectful close.\n2. Write two reply responses: (a) responding to "Send me more info on how you work without needing our engineers", and (b) responding to "I’m not the right person, try our Head of Growth".',
        deliverables: [
          '4 complete sequenced emails (clearly dated, plain-text style).',
          '2 tailored reply-management responses.',
        ],
        minWords: 240,
        rubric: [
          { criterion: 'Structure', weight: 25, description: 'Logical multi-touch progression with distinct angles per email.' },
          { criterion: 'Naturalness', weight: 25, description: 'Zero begging, guilt trips, or spammy breakup gimmicks.' },
          { criterion: 'Clarity', weight: 20, description: 'Reply handlers answer the exact questions crisply.' },
          { criterion: 'CTA effectiveness', weight: 20, description: 'Low-friction asks throughout sequence and replies.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'deliverability-authentication-spam-triggers-and-metrics',
      lessonNumber: '6.4',
      title: 'Deliverability, Authentication (SPF/DKIM/DMARC), Spam Triggers & Campaign Metrics',
      estimatedMinutes: 30,
      objectives: [
        'Explain the critical difference between writing a great email and running a healthy cold email campaign.',
        'Understand email authentication basics (SPF, DKIM, DMARC), domain warmup, and common spam triggers.',
        'Interpret campaign metrics accurately, especially why open rates mislead and why positive reply rate + meeting conversion matter most.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'You can write the most thoughtful, well-crafted cold email of your career, and if it lands in the Spam folder, nobody reads a single word.',
            'In this lesson, we pull back the curtain on **cold email infrastructure and measurement**: how inbox providers decide who enters the Primary inbox, what **SPF, DKIM, and DMARC** do in plain English, which writing habits trigger spam filters, and how to measure campaign health without getting fooled by vanity metrics.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Understanding the difference between *writing a good email* and *running a successful campaign* saves you from blaming your copywriting when the real issue is technical deliverability, bad prospect lists, or noisy tracking pixels.',
            'Equally, knowing which metrics lie (like open rates) and which metrics tell the truth (bounce rate, reply rate, positive reply rate, and meeting conversion) helps you run disciplined **A/B tests** that actually improve results.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Inbox providers (Google, Microsoft) act like automated bouncers protecting human attention. They watch two kinds of signals: **technical identity** (can we prove who sent this?) and **human engagement behaviour** (do recipients reply, or do they ignore, delete, and hit Report Spam?).',
            'When cold senders blast 500 unresearched contacts with heavy HTML, tracking pixels, and spammy promises, human recipients stop replying or flag spam, teaching inbox algorithms to bury future sends automatically.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Protect deliverability and measure campaigns cleanly using four pillars:',
          ],
          bullets: [
            '1. Authentication Fundamentals (SPF, DKIM, DMARC): Think of **SPF** as the guest list of servers allowed to send mail for your domain; **DKIM** as a tamper-proof wax seal proving the email wasn’t altered; and **DMARC** as the instruction policy telling receiving servers what to do if SPF/DKIM fail. Without all three configured cleanly, major inbox providers downgrade or block mail.',
            '2. Sender Hygiene & Spam Triggers: Never blast cold campaigns from your primary company domain (use a properly warmed secondary outreach domain); verify email lists beforehand to keep **bounce rates** very low; write plain text; avoid link shorteners, attachments, ALL CAPS, and excessive links or tracking pixels.',
            '3. Real Metrics vs. Vanity Metrics: **Open rates** are unreliable in modern outreach because Apple/corporate security scanners auto-trigger open pixels and image-blocking hides real opens, plus tracking pixels themselves can hurt deliverability. Judge copy by **Deliverability/Low Bounces**, **Total Reply Rate**, **Positive Reply Rate** (interested/curious replies vs "unsubscribe"), and **Meeting Conversion Rate**.',
            '4. Clean A/B Testing: Test ONE major variable at a time (e.g., Angle A vs Angle B, or CTA A vs CTA B) across clean sample sizes before declaring a winner.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare how four senders design and diagnose a cold email campaign:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Spam-Trigger Blast + Vanity Metric Panic',
              context: 'Cold email campaign setup',
              copy: 'Sender uses main company domain with no DMARC, pastes an unverified scraped list (9% bounce rate), attaches a 4MB PDF brochure, adds 4 tracking links + "100% FREE LIMITED OFFER!!!" in the body, and celebrates a "62% open rate" while getting 0 replies.',
              analysis:
                'Classic disaster. High bounces + missing DMARC + PDF attachment + hype words land emails in spam; the "62% open rate" is mostly bot security scanners pre-fetching the pixel.',
            },
            {
              tier: 'average',
              label: 'Authenticated Setup, Misread Metrics',
              context: 'Cold email campaign review',
              copy: 'Sender configures SPF/DKIM/DMARC properly and keeps copy plain text, getting 0.8% bounces and a 6% reply rate, mostly "Please remove me". They call the campaign a success because total replies hit 6%.',
              analysis:
                'Technical setup is sound, yet confusing total reply rate with *positive* reply rate hides that the messaging or targeting is annoying recipients.',
            },
            {
              tier: 'good',
              label: 'Clean Deliverability + Positive-Reply Focus',
              context: 'Cold email campaign review',
              copy: 'Sender verifies addresses before sending (<1% bounce), sends plain text without attachments or open-tracking pixels from a warmed domain, and tracks Positive Reply Rate + Meetings Booked separately from opt-outs.',
              analysis:
                'Smart operational discipline. Eliminates open-pixel noise and measures actual business traction.',
            },
            {
              tier: 'excellent',
              label: 'Full Campaign Thinking + Hypothesis-Driven A/B Test',
              context: 'Cold email campaign optimisation',
              copy: 'Setup: Secondary domain with valid SPF/DKIM/DMARC, verified ICP list, plain-text emails, zero link shorteners.\n\nDiagnostic: Version A (ROI pitch) gets 4% total replies, 0.5% positive replies. Hypothesis: Operations leads distrust ROI claims on touch #1. Test Version B (diagnostic leak observation + micro-asset CTA) on the next clean batch, watching Positive Reply Rate and Booked Calls.',
              analysis:
                'Separates technical infrastructure from messaging hypothesis cleanly. Tests one real psychological angle against another and optimises for positive conversations, not vanity opens.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Diagnose real campaign puzzles cleanly:',
          ],
          scenarios: [
            {
              context: 'Cold outreach (Zero replies on great copy)',
              situation: 'You wrote crisp 75-word emails and got literally 0 replies across 150 sends.',
              application:
                'Before rewriting your hook, check bounce notifications, run an authentication check (SPF/DKIM/DMARC), and send a test email to seed inboxes, you may have a technical spam-folder issue, not a writing problem.',
            },
            {
              context: 'Cold outreach (High negative replies)',
              situation: 'Emails are landing in Primary, yet 4% of recipients reply "Stop emailing me".',
              application:
                'Deliverability is fine, your *ICP list* or *opening tone* feels irrelevant or intrusive. Tighten targeting and check for pushy phrasing.',
            },
            {
              context: 'Marketing emails vs Cold outreach',
              situation: 'Deciding whether to use open rates.',
              application:
                'In warm opt-in newsletters, open rates give rough directional trends alongside clicks/unsubscribes (still noisy due to privacy proxies); in 1-to-1 cold email, turning *off* open tracking often improves inbox placement.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these expensive campaign mistakes:',
          ],
          bullets: [
            'Blasting cold outreach from your primary brand domain, one spam spike can break transactional invoices and team emails.',
            'Ignoring bounce rates, sending to unverified addresses above ~2–3% damages domain reputation quickly.',
            'Testing five variables at once (new subject + new ICP + new offer + new CTA) so you never learn *why* performance changed.',
            'Optimising for open rate using clickbait subjects that cause high spam complaints.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Run this **Pre-Send Campaign & Metric Checklist** before launching any cold sequence:',
          ],
          checklist: [
            'Technical Identity: Are SPF, DKIM, and DMARC verified and passing on the sending domain?',
            'List & Volume Hygiene: Are emails freshly verified and daily sending volume ramped gradually?',
            'Spam-Filter Cleanliness: Plain text, zero attachments, zero link shorteners, zero shouty spam words or fake "Re:" tags?',
            'Truthful Metrics: Are you tracking Bounce Rate, Positive Reply Rate, and Meetings Booked (instead of obsessing over open pixels)?',
            'Single-Variable Test: Are A/B splits isolating one clear hypothesis (Angle A vs Angle B)?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Verify your technical and analytical understanding before completing Module 6.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Great copywriting is half the equation; campaign thinking is the other half. Protect sender reputation with SPF/DKIM/DMARC and clean lists, avoid spam triggers, ignore vanity open rates, and test one clear hypothesis toward positive replies.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-6-4-comparison',
          type: 'comparison-diagram',
          title: 'Writing a Good Email vs. Running a Successful Campaign',
          caption: 'Even brilliant copy fails if technical trust, list fit, or metric tracking breaks down.',
          textSummary:
            'Comparison between isolated message craft and full campaign thinking across infrastructure, list quality, formatting, and measurement.',
          leftLabel: 'Email Writing Only (Incomplete)',
          rightLabel: 'Full Campaign Thinking (Complete)',
          rows: [
            {
              dimension: 'Domain & Auth',
              left: 'Sends from main company inbox with unchecked DNS.',
              right: 'Warmed outreach domain with passing SPF, DKIM, and DMARC.',
              takeaway: 'Authentication proves identity to inbox filters.',
            },
            {
              dimension: 'List & Verification',
              left: 'Scraped contacts with high bounce risk.',
              right: 'ICP-verified list keeping bounces minimal.',
              takeaway: 'High bounces wreck sender reputation fast.',
            },
            {
              dimension: 'Message Payload',
              left: 'Images, multiple links, PDF attachments, open pixels.',
              right: 'Clean plain text, minimal/no links, zero heavy attachments.',
              takeaway: 'Plain text looks like a real 1-to-1 note.',
            },
            {
              dimension: 'Success Metric',
              left: 'Chases open-rate percentages.',
              right: 'Optimises Positive Reply Rate & Meeting Conversion.',
              takeaway: 'Pixels lie; genuine human replies tell the truth.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-6-4-1',
          question: 'In plain English, what distinct jobs do SPF, DKIM, and DMARC perform?',
          selfCheckHint: 'SPF lists approved sending servers; DKIM adds a cryptographic signature proving the email wasn’t tampered with; DMARC sets the policy for handling failures.',
        },
        {
          id: 'kc-c1-6-4-2',
          question: 'Why are cold email open rates unreliable, and why do many practitioners turn open tracking off completely?',
          selfCheckHint: 'Security bots trigger fake opens, privacy features block pixels, and tracking pixels can reduce deliverability into Primary inboxes.',
        },
        {
          id: 'kc-c1-6-4-3',
          question: 'Suppose Campaign A has a 5% reply rate ("Not interested / remove me") and Campaign B has a 3% reply rate ("Sure, send the breakdown"). Which performed better and why?',
          selfCheckHint: 'Campaign B, Positive Reply Rate measures real opportunity, whereas high negative replies signal poor targeting or annoying tone.',
        },
      ],
      assignment: {
        id: 'assign-c1-6-4',
        title: 'Diagnose a Broken Cold Campaign & Design a Clean A/B Test',
        instructions:
          'Read this campaign report and write a structured diagnostic memo:\n\nCampaign Report:\n- Sender sent 400 emails in 2 days from their main company domain (no DMARC configured).\n- Unverified list produced 31 hard bounces (7.75%).\n- Email had an embedded logo image, 3 tracking links, a PDF brochure attachment, and subject "Re: Quick partnership ROI!!".\n- Dashboard showed "58% Open Rate" and 2 replies (both angry: "Stop spamming me").\n\nTasks:\n1. Identify every technical, list, and copywriting failure causing zero positive replies.\n2. Explain why the "58% Open Rate" cannot be trusted.\n3. Propose a step-by-step repair plan (domain/auth, list hygiene, message format) plus ONE clean single-variable A/B test for the next 100 prospects.',
        deliverables: [
          'Structured failure breakdown (Technical, Copy/Spam Triggers, Metrics).',
          'Step-by-step repair checklist.',
          '1 clean single-variable A/B test hypothesis explaining what stays constant and what changes.',
        ],
        minWords: 180,
        rubric: [
          { criterion: 'Clarity', weight: 25, description: 'Correctly separates technical deliverability failures from copywriting errors.' },
          { criterion: 'Relevance', weight: 25, description: 'Accurately diagnoses SPF/DKIM/DMARC, bounce rate, PDF/link triggers, and open-rate illusion.' },
          { criterion: 'Structure', weight: 20, description: 'Logical repair plan and valid single-variable A/B test design.' },
          { criterion: 'Naturalness', weight: 15, description: 'Clear, plain-English explanations.' },
          { criterion: 'Overall effectiveness', weight: 15, description: 'Practical, immediately actionable campaign memo.' },
        ],
      },
    },
  ],
};
