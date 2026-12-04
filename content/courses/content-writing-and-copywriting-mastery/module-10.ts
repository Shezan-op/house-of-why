import type { Module } from '../../../content/types.ts';

export const module10: Module = {
  slug: 'email-newsletters-and-content-led-retention',
  moduleNumber: 10,
  title: 'Email Newsletters & Content-Led Retention',
  description:
    'Build loyal, open-worthy subscriber relationships through editorial, educational, curated, story-based, and promotional newsletters; design welcome, nurture, announcement, launch, retention, and re-engagement flows; and clearly distinguish content-led trust from sales-led conversion (briefly cross-referencing Course 1 for cold outreach mechanics).',
  simulation: {
    id: 'sim-m10-newsletter-editor',
    title: 'The Retention & Newsletter Editor: Welcome-to-Launch Arc',
    personaRole: 'Editorial & Lifecycle Writer for an Independent Personal Finance App ("ClearLedger")',
    scenarioBrief:
      'New subscribers sign up for a free weekly budgeting newsletter. Previously, the team blasted three aggressive "UPGRADE TO PRO NOW" emails in four days, causing immediate unsubscribes. Your job is to rebuild retention with genuine content-led value first, then a clean launch bridge.',
    constraints: [
      'Write independently without AI.',
      'Do NOT invent fake user savings percentages.',
      'Balance warm editorial/story readability with clear subject lines, preview text, and un-pushy CTAs.',
    ],
    stages: [
      {
        id: 'sim-m10-s1',
        stageTitle: 'Stage 1: Content-Led Welcome Email + Story-Based Newsletter Issue',
        situation:
          'Email 1 welcomes a new subscriber right after opt-in. Email 2 (3 days later) is a story-based educational issue teaching why "zero-based guilt budgets" fail by week three.',
        prompt:
          'Write Subject Line + Preview Text + Body for Email 1 (80–110 words) AND Email 2 (130–160 words story-to-insight newsletter).',
        selfCheckPoints: [
          'Do Subject Line and Preview Text work as a team rather than repeating each other?',
          'Does Email 1 set clear expectations and deliver immediate value without hard-selling?',
        ],
        debriefNote:
          'Welcome emails get the highest opens of any lifecycle message, use that attention to orient the reader, deliver one immediate win, and invite a simple reply rather than pitching instantly. Story-based newsletters build ritual habit when every issue feels like a smart, candid friend in the inbox.',
      },
      {
        id: 'sim-m10-s2',
        stageTitle: 'Stage 2: Content-Led Product Announcement / Retention Pivot',
        situation:
          'Two weeks later, ClearLedger introduces a new "Two-Bucket Weekly Cap" feature inside Pro. You want subscribers to explore it naturally without feeling baited.',
        prompt:
          'Write Subject + Preview Text + 110-to-140-word Promotional Newsletter bridging an educational principle into the new feature cleanly, plus a 1-sentence retention/re-engagement check-in line.',
        selfCheckPoints: [
          'Does the email still give value even to readers who stay on the free newsletter?',
          'Is the CTA clear, specific, and low-pressure?',
        ],
        debriefNote:
          'Content-led promotion earns the click by teaching the principle first ("cap variable spending in two buckets rather than tracking 19 tiny categories") and presenting the feature as the effortless way to run that exact habit.',
      },
    ],
  },
  lessons: [
    {
      slug: 'editorial-educational-curated-and-story-newsletters',
      lessonNumber: '10.1',
      title: 'Newsletter Mastery: Editorial, Educational, Curated & Story-Based Formats + Subject & Preview Craft',
      estimatedMinutes: 40,
      objectives: [
        'Write four distinct newsletter architectures, Editorial, Educational, Curated, and Story-Based, plus clean Promotional newsletters.',
        'Coordinate Subject Lines, Preview Text, Email Structure, Email Storytelling, and Single-Focus CTAs.',
        'Build an unmistakable voice that earns habitual opens without clickbait.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Unlike social feeds governed by unpredictable algorithms, an email newsletter lands inside a private, crowded inbox by explicit permission. In this lesson, we master newsletter craft across five core formats, editorial, educational, curated, story-based, and promotional newsletters, alongside email storytelling, clean email structure, subject lines, preview text, and focused email CTAs.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most newsletters die quietly from sameness: either they read like sterile company press releases ("Monthly Update #14: Three exciting things we did!") or they treat every issue like a desperate coupon blast. A thoughtfully structured newsletter turns casual readers into long-term advocates who forward issues and trust your recommendations when offers arrive.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Strong newsletters pick a predictable promise so subscribers know why opening Tuesday’s email is worth three minutes:',
          ],
          bullets: [
            'Editorial Newsletter: One strong point-of-view essay unpacking an industry shift, trade-off, or cultural observation.',
            'Educational Newsletter: One tactical skill, breakdown, or step-by-step teardown readers can apply immediately.',
            'Curated Newsletter: Hand-picked external links or readings, valuable ONLY when your sharp annotation explains WHY each link matters and what to skip.',
            'Story-Based Newsletter: Opens with an honest micro-story or client moment (3–6 lines), pivots to a broader principle, and ends with a takeaway or light link.',
            'Promotional Newsletter: Connects timely reader need or story directly to one clear offer without hiding that it is an invitation.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Inbox decisions happen in under two seconds using three cues: Sender Name ("Real person or trusted publication" beats "noreply@"), Subject Line (relevance + mild curiosity without tricks), and Preview Text (the 40–90 character second line that completes, never echoes, the subject line).',
            'Inside the email, intimacy wins: writing to one smart person ("you") rather than addressing a stadium ("Hey everyone / Dear subscribers!") transforms tone immediately.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the Subject-Preview Relay and the 3-Part Story Newsletter Spine:',
          ],
          bullets: [
            'Subject-Preview Relay: Subject sparks the hook or topic ("Why pricing tiers confuse buyers"); Preview text adds concrete payoff or twist ("And the 3-word label fix that clarifies fit"). Never leave Preview blank so "View in browser | Unsubscribe" leaks into the inbox!',
            'Story Newsletter Spine: 1. Concrete Moment (4–6 sentences) -> 2. Principle / Lesson Bridge -> 3. Single Clean CTA or Reply Prompt.',
            'Curated Annotation Rule: [What it is] + [Specific insight inside] + [Who should read/skip].',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four newsletter openings (Subject + Preview + First 90 words) teaching small business owners why client testimonials often feel flat.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Broadcast Corporate Blast + Wasted Preview)',
              copy: 'Subject: Newsletter Issue #22 ,  Marketing Tips! | Preview: View this email in your browser. Unsubscribe.\nDear Subscribers, Happy Thursday! In this month’s edition, we want to share several thoughts on the importance of testimonials for growing your brand...',
              analysis:
                'Generic subject line, wasted preview text showing raw footer links, impersonal "Dear Subscribers", and sleepy preamble.',
            },
            {
              tier: 'average',
              label: 'Average Example (Clear Educational Topic, Flat Voice)',
              copy: 'Subject: How to get better client testimonials | Preview: Three questions to ask clients after a project.\nHi Alex, Testimonials build social proof on your website. Instead of asking clients for "a quick quote," try asking specific questions about their results...',
              analysis:
                'Clean and practical, yet sounds like an excerpt from any textbook blog post rather than a personal newsletter worth eagerly opening.',
            },
            {
              tier: 'good',
              label: 'Good Example (Strong Subject-Preview Relay + Concrete Contrast)',
              copy: 'Subject: "Great service!" is a wasted quote | Preview: Ask these 2 specific questions instead.\nHi Alex,\nLast week I reviewed a consulting homepage featuring six five-star quotes, and every single one said some version of "Sarah was awesome to work with!" Nice for ego, invisible for buyers wondering whether Sarah can fix messy ERP migrations. Next time a project wraps, replace "Can you write us a testimonial?" with...',
              analysis:
                'Subject and preview work together smoothly; concrete contrast exposes why polite quotes fail.',
            },
            {
              tier: 'excellent',
              label: 'Excellent Example (Story-Led Intimacy + Sharp Principle + Clean CTA)',
              copy: 'Subject: The "awesome to work with" trap | Preview: Why polite praise hides your best proof (3-min read)\nHi Alex,\nYesterday I caught myself smiling at a glowing client email, "You guys made this painless!", before realising I had zero clue what made them recommend us if a sceptical CFO asked.\n\nPolite praise feels warm yet converts nobody, because prospects do not fear you are rude; they fear spending $15,000 on the wrong strategy.\n\nInstead of asking for a testimonial, send two 30-second voice-note prompts right after launch:\n1. "What almost stopped you from reaching out back in March?"\n2. "What changed in week two after we shipped?"\n\nThose two answers write your next homepage proof block for you.\n\nReply with your sharpest client quote, or grab our 5-question Proof Interview sheet here.',
              analysis:
                'Intimate first-person candour, sharp Subject-Preview pairing, psychological insight ("they fear spending $15,000 on the wrong strategy"), actionable prompts, and dual low-friction closing options.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Deploy distinct newsletter styles to match audience appetite:',
          ],
          scenarios: [
            {
              context: 'Curated Weekly Digest',
              situation: 'A legal-tech firm serving busy general counsels.',
              application:
                'Curate strictly 3 verified rulings or policy updates per Friday with 2-line annotations explaining real contract impact.',
            },
            {
              context: 'Editorial Founder Essay',
              situation: 'An independent design studio nurturing warm retainers.',
              application:
                'Publish a bi-weekly 400-word reflection on one real creative trade-off, zero hard pitches, just a subtle P.S. noting Q3 booking availability.',
            },
            {
              context: 'Educational Series Newsletter',
              situation: 'Teaching photography lighting basics.',
              application:
                'One concrete lighting setup diagram + 3-line shooting mistake fix per issue, linking to a workshop when relevant.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Eliminate these inbox-killing habits:',
          ],
          bullets: [
            'Leaving Preview Text blank so "View in browser" appears in mobile notifications.',
            'Writing "Hey everyone / Dear community" instead of addressing one person.',
            'Cramming five unrelated announcements and six competing CTA buttons into one email.',
            'Running deceptive "Re:" or fake urgency tricks in newsletter subjects.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Draft open-worthy newsletters with this 5-step ritual:',
          ],
          checklist: [
            'Choose ONE newsletter format (Editorial, Educational, Curated, Story-Based, or Promotional) and ONE core takeaway.',
            'Write the body first to one real person in plain conversational paragraphs.',
            'Draft 5 Subject + Preview Text pairs where Preview completes or sharpens the Subject.',
            'Trim opening throat-clearing so line 1 hooks immediately.',
            'Ensure one clear primary CTA (or reply prompt) without cluttered competing links.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your command of newsletter formats and Subject-Preview synergy below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great newsletters feel like an anticipated letter from a sharp colleague, not an automated blast. Pair honest Subject-Preview relays with one clear format, speak directly to one reader, and deliver value worth bookmarking every single issue.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-m10-l1-annotated',
          type: 'annotated-example',
          title: 'Inbox-to-CTA Newsletter Anatomy',
          caption: 'How Subject, Preview, Story Opener, and Action work seamlessly together.',
          textSummary:
            'Annotates an inbox newsletter across Subject Line Hook, Complementary Preview Text, Intimate Micro-Story Lead, Actionable Core, and Low-Friction Close.',
          formatLabel: 'Story-Based Educational Newsletter',
          subjectOrHeader: 'Subject: The "awesome to work with" trap | Preview: Why polite praise hides your best proof',
          segments: [
            {
              id: 'nl1',
              text: 'Yesterday I caught myself smiling at a glowing client email before realising I had zero clue what made them pick us.',
              annotationLabel: 'Intimate 1-Line Opener',
              explanation: 'Drops straight into honest human recognition, no "Happy Tuesday!"',
              highlight: true,
            },
            {
              id: 'nl2',
              text: '\n\nPolite praise converts nobody because prospects fear spending $15,000 on the wrong strategy.',
              annotationLabel: 'Psychological Reframe',
              explanation: 'Explains why vague compliments fail to lower buyer risk.',
            },
            {
              id: 'nl3',
              text: '\n\nAsk two prompts: (1) What almost stopped you? (2) What changed in week two?',
              annotationLabel: 'Actionable Tool',
              explanation: 'Leaves the subscriber immediately better equipped.',
            },
            {
              id: 'nl4',
              text: '\n\nReply with your sharpest quote, or grab our 5-question Proof Sheet.',
              annotationLabel: 'Single-Path Close',
              explanation: 'Invites personal reply or clean single resource click.',
              highlight: true,
            },
          ],
        },
        {
          id: 'vb-m10-l1-formats',
          type: 'matrix-grid',
          title: 'Five Newsletter Architectures Compared',
          caption: 'Pick one primary shape per issue so your rhythm stays unmistakable.',
          textSummary:
            'Matrix comparing Editorial, Educational, Curated, Story-Based, and Promotional newsletters across Core Job and Key Mistake to Avoid.',
          xAxisLabel: 'Design Dimension',
          yAxisLabel: 'Newsletter Type',
          columns: ['Core Reader Payoff', 'Biggest Mistake'],
          rows: ['Editorial', 'Educational', 'Curated', 'Story-Based', 'Promotional'],
          cells: [
            { rowIndex: 0, colIndex: 0, title: 'Sharp POV & strategic clarity', summary: 'One reasoned argument on a timely shift.' },
            { rowIndex: 0, colIndex: 1, title: 'Safe platitudes', summary: 'Saying what everyone already agrees with.' },
            { rowIndex: 1, colIndex: 0, title: 'Usable skill or breakdown', summary: 'Teaches steps or teardowns clearly.' },
            { rowIndex: 1, colIndex: 1, title: 'Overstuffing 5 topics', summary: 'Turns into an unreadable textbook.' },
            { rowIndex: 2, colIndex: 0, title: 'Filtered signal over noise', summary: 'Annotated links explaining WHY each matters.' },
            { rowIndex: 2, colIndex: 1, title: 'Unexplained link dumps', summary: 'Pasting URLs with zero editorial judgment.' },
            { rowIndex: 3, colIndex: 0, title: 'Emotional resonance & trust', summary: 'Honest scene bridged cleanly to a takeaway.', highlight: true },
            { rowIndex: 3, colIndex: 1, title: 'Forced fabricated parables', summary: 'Fake anecdotes or tacked-on sales pitches.' },
            { rowIndex: 4, colIndex: 0, title: 'Timely, clear offer invitation', summary: 'Connects buyer need to deliverables & CTA.' },
            { rowIndex: 4, colIndex: 1, title: 'Bait-and-switch openings', summary: 'Pretending an offer email is pure casual news.' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-10-1-1',
          question:
            'How should Preview Text relate to the Subject Line inside an inbox?',
          selfCheckHint:
            'Preview Text should extend, sharpen, or add concrete payoff to the Subject Line, never repeat the Subject word-for-word or show raw "View in browser" template text.',
        },
        {
          id: 'kc-10-1-2',
          question:
            'What separates a high-value Curated Newsletter from a lazy list of links?',
          selfCheckHint:
            'Editorial filtering and crisp annotations explaining the core insight inside each link, why it matters right now, and who should read or skip it.',
        },
        {
          id: 'kc-10-1-3',
          question:
            'Why does addressing "you" instead of "Dear Subscribers / Hey everyone" dramatically improve newsletter engagement?',
          selfCheckHint:
            'People read emails alone on a personal screen; one-to-one prose mirrors real correspondence and makes stories and questions feel personal.',
        },
      ],
      assignment: {
        id: 'assign-10-1',
        title: 'Two-Format Newsletter Issue Pair',
        instructions:
          'Choose ONE audience you enjoy writing for (e.g., solo designers, home cooks, HR managers, or independent SaaS founders). Write two complete short newsletters without AI: (1) A 160-to-200-word Story-Based Educational Newsletter with Subject + Preview Text, concrete micro-story opener, practical rule, and reply prompt. (2) A 140-to-180-word Curated Newsletter featuring 3 realistic industry/skill topics (summarise real, well-known principles accurately or clearly mark sample article briefs) with sharp "Why read / Key takeaway" annotations.',
        deliverables: [
          'Story-Based Newsletter (Subject + Preview + 160–200 word body).',
          'Curated Newsletter (Subject + Preview + 3 annotated items).',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Subject-Preview Relay Synergy',
            weight: 25,
            description: 'Subject and preview complement each other cleanly with zero clickbait.',
          },
          {
            criterion: 'Story-to-Insight Flow',
            weight: 30,
            description: 'Micro-story feels human and lands naturally on a useful takeaway.',
          },
          {
            criterion: 'Curated Annotation Value',
            weight: 30,
            description: 'Each curated item delivers sharp synthesis rather than bland summaries.',
          },
          {
            criterion: 'One-to-One Voice & Pacing',
            weight: 15,
            description: 'Reads like a trusted peer rather than a corporate broadcast.',
          },
        ],
      },
    },
    {
      slug: 'content-led-vs-sales-led-emails-and-lifecycle-sequences',
      lessonNumber: '10.2',
      title: 'Content-Led vs. Sales-Led Emails & Lifecycle Sequences: Welcome, Nurture, Launch, Retention & Re-Engagement',
      estimatedMinutes: 40,
      objectives: [
        'Distinguish content-led relationship emails from sales-led conversion emails, and orchestrate both across a subscriber lifecycle.',
        'Structure Welcome, Nurture, Product Announcement, Launch, Sales Sequence, Retention, and Re-Engagement emails.',
        'Briefly connect newsletter/lifecycle retention back to Course 1’s cold outreach & deliverability foundations without redundant overlap.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Single standalone newsletters build habit; coordinated lifecycle sequences guide subscribers from day-one curiosity to purchase, long-term retention, and win-back. In this lesson, we examine welcome emails, nurture emails, product announcements, launch campaigns, sales sequences, retention campaigns, and re-engagement campaigns, focusing sharply on the strategic balance between content-led emails and sales-led emails.',
            '(Cross-reference: Cold B2B email outreach, prospect personalisation, and technical SPF/DKIM/DMARC deliverability mechanics are covered in full inside Course 1, *DM and Email Writing Mastery*; here we focus on permission-based marketing, content-led retention, and launch copywriting.)',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Sending only content-led essays with zero offers leaves aligned subscribers unaware of how you can help them further, and hurts revenue. Conversely, sending only sales-led discount blasts burns out open rates and triggers spam complaints. Orchestrating the rhythm between educating and inviting sustains both revenue and trust.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Content-led emails prioritise reader insight, story, or practical utility first, measuring success by replies, saves, and steady open habits, with soft contextual links. Sales-led emails focus squarely on one offer, addressing objections, proof, deliverables, and clear deadlines, measuring success by clicks and purchases.',
            'Across the subscriber lifecycle, each sequence plays a distinct handoff role:',
          ],
          bullets: [
            'Welcome Sequence (Days 0–7): Deliver promised lead magnet immediately -> set tone & frequency -> share best starting resources -> invite a 1-line reply telling you what they need.',
            'Nurture Emails: Ongoing mix of educational stories, case breakdowns, and myth-busting that warms problem-aware subscribers into solution-aware confidence.',
            'Product Announcements: Focus on what users can DO now, not internal engineering pride ("New v2.4 release!").',
            'Launch & Sales Sequences: Escalate clarity cleanly across 4–6 emails: (1) Big Idea / Problem Shift, (2) Mechanism & Deliverables, (3) Customer Proof / Case Study, (4) Objection & FAQ Sweep, (5) Honest Final-Hours Reminder.',
            'Retention Emails: Onboarding milestones, check-ins before renewal, celebrating real usage wins so buyers feel smart staying.',
            'Re-Engagement Campaigns: Honest, respectful check-in to quiet subscribers ("Still want weekly writing breakdowns? Click once to stay, otherwise we’ll tidy your inbox automatically").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Permission and predictability govern inbox psychology. Welcome emails catch subscribers at peak curiosity, consistent delivery builds familiarity (mere exposure), while transparent re-engagement respects attention rather than guilt-tripping ("Are you breaking up with us? 😢").',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the 3:1 Trust-to-Offer Cadence and the 5-Beat Launch Arc:',
          ],
          bullets: [
            'Content-to-Sales Rhythm: Keep steady evergreen sequences heavily content-led (teaching, stories, proof) so dedicated sales-led launch windows feel earned rather than exhausting.',
            'Product Announcement Formula: [What changed] -> [Exact user headache removed] -> [30-second how-to] -> [Direct try-it link].',
            'Clean Sunset Rule: Always give quiet subscribers an effortless one-click stay/leave choice, protecting sender reputation.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four emails for the exact same moment: Day 4 of a Launch Sequence handling objections for a $199 online writing cohort.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Shrill Sales-Led Pressure + Zero Substance)',
              copy: 'Subject: LAST CHANCE BEFORE PRICE SKYROCKETS!!!\nHey! Doors are closing fast and if you miss out now you will stay stuck forever! Stop making excuses and click BUY NOW!!',
              analysis:
                'Pure aggression, fake panic, zero respect for why a busy adult hesitates on a cohort schedule.',
            },
            {
              tier: 'average',
              label: 'Average Example (Polite Reminder, Misses Real Objections)',
              copy: 'Subject: Enrollment closes Friday\nHi Sam, Just a friendly reminder that our Writing Mastery cohort closes this Friday. Click below to review the syllabus and reserve your spot.',
              analysis:
                'Respectful, yet fails to address why Sam hesitated on Emails 1–3 (time commitment, real feedback quality).',
            },
            {
              tier: 'good',
              label: 'Good Example (Sales-Led Objection Email With Calm Honesty)',
              copy: 'Subject: "What if I fall behind in week two?"\nHi Sam, Several subscribers emailed asking how many hours a week the cohort really takes. Plan on 3 focused hours weekly, two 25-minute lessons plus one real writing drill. If a client emergency hits, recordings stay available and you can submit late work inside the catch-up thread. Enrollment closes Friday at 6 PM so feedback groups stay small. See full syllabus & join here.',
              analysis:
                'Directly names and solves the real time-anxiety objection with honest numbers and clear boundaries.',
            },
            {
              tier: 'excellent',
              label: 'Excellent Example (Content-Led Value Inside a Sales-Led Launch Email)',
              copy: 'Subject: How to finish a 3-hour week when work explodes\nHi Sam,\nHalf the writers thinking about joining Friday’s cohort told me the same quiet worry: "I start courses strong on Monday and get buried by client emails on Wednesday."\n\nHere is a habit we teach on Day 1, even if you never enroll: block two 45-minute "offline draft mornings" before opening Slack, and treat perfectionism as a Friday-afternoon edit task.\n\nInside the cohort, we built the schedule specifically around working adults, short plain-English lessons, one focused weekly rewrite, and detailed written critiques rather than 3-hour mandatory Zoom marathons. Doors close Friday at 6 PM so we can lock small review pods. If this fits your next six weeks, grab your seat here, or hit reply if you want an honest gut-check on whether the timing makes sense.',
              analysis:
                'Delivers genuinely useful content even to non-buyers (earning open goodwill), dismantles the exact time/Zoom objection, uses real capacity urgency ("small review pods"), and invites an honest 1-on-1 gut-check.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Combine content-led and sales-led sequences cleanly:',
          ],
          scenarios: [
            {
              context: 'SaaS Product Announcement',
              situation: 'Shipping keyboard shortcuts and bulk CSV tagging.',
              application:
                'Skip "Exciting Q3 Update!", lead with "Tag 200 client records in 15 seconds" + 3-bullet workflow + 20s GIF/link.',
            },
            {
              context: 'Annual Retention Email',
              situation: 'Sent 14 days before an annual software renewal.',
              application:
                'Remind subscribers transparently of upcoming renewal date/amount, highlight 2 underused features saving time, and link cleanly to billing settings, earning trust and lowering chargebacks.',
            },
            {
              context: 'Re-Engagement Campaign',
              situation: 'Subscribers quiet for 120 days.',
              application:
                'Send a warm, plain-text note with 2 best recent guides and a clear 1-click "Keep me subscribed" button, zero manipulative sad-puppy clichés.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these lifecycle pitfalls:',
          ],
          bullets: [
            'Pitching a paid offer in Email 1 of a Welcome flow before delivering the promised free value.',
            'Writing launch emails that just repeat "Buy now!" five times instead of dedicating each email to a new angle (mechanism, story, proof, FAQ).',
            'Using passive-aggressive guilt in re-engagement ("Fine, I guess you hate learning...").',
            'Sending sales announcements internally framed around company milestones instead of customer outcomes.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Map any multi-email lifecycle or launch sequence with these 5 steps:',
          ],
          checklist: [
            'Classify each email upfront: Content-Led (educate/story/build habit) or Sales-Led (offer/proof/objection/close).',
            'Assign one distinct job to each slot in the sequence, never send two consecutive emails repeating the same pitch.',
            'Write Product Announcements around user capability unlocked, not internal code shipped.',
            'Include at least one dedicated Objection/FAQ email in every launch sequence.',
            'Keep Re-Engagement and Renewal reminders strictly transparent and respectful.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your lifecycle sequencing and content-vs-sales judgment below.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Content-led emails build the trust reservoir; sales-led emails invite aligned readers across the bridge clearly and honestly. Sequence welcome, nurture, announcement, launch, retention, and re-engagement messages with respect for subscriber attention, and every click stays earned.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-m10-l2-timeline',
          type: 'timeline',
          title: 'Content-Led to Sales-Led Lifecycle Arc',
          caption: 'Sequence trust, utility, offer clarity, and respectful retention over time.',
          textSummary:
            'Timeline from Day 0 Welcome (deliver value) -> Weeks 1–3 Content-Led Nurture -> Launch Window (Idea -> Proof -> Objection -> Close) -> Ongoing Retention & Transparent Re-Engagement.',
          unitLabel: 'Lifecycle Phase',
          milestones: [
            {
              id: 'lc1',
              marker: 'Phase 1',
              title: 'Welcome (Days 0–5)',
              description: 'Deliver promised resource, set cadence, ask 1 reply question.',
              actionNote: '100% content-led goodwill.',
            },
            {
              id: 'lc2',
              marker: 'Phase 2',
              title: 'Nurture & Announcements',
              description: 'Weekly stories, tutorials, and user-first feature updates.',
            },
            {
              id: 'lc3',
              marker: 'Phase 3',
              title: 'Launch Sequence (4–5 Emails)',
              description: 'Shift from Big Idea -> Mechanism -> Case Proof -> Objection Sweep -> Honest Deadline.',
              actionNote: 'Sales-led with real value.',
            },
            {
              id: 'lc4',
              marker: 'Phase 4',
              title: 'Retention & Re-Engagement',
              description: 'Transparent renewal notes, milestone tips, and guilt-free sunset checks.',
            },
          ],
        },
        {
          id: 'vb-m10-l2-comp',
          type: 'comparison-diagram',
          title: 'Content-Led Emails vs. Sales-Led Emails',
          caption: 'Know which mandate governs each message before drafting the subject line.',
          textSummary:
            'Compares Content-Led and Sales-Led emails across Primary Purpose, Success Metric, CTA Style, and Cadence Role.',
          leftLabel: 'Content-Led Email',
          rightLabel: 'Sales-Led Email',
          rows: [
            {
              dimension: 'Primary Purpose',
              left: 'Teach, narrate, clarify, and earn open habits',
              right: 'Present an offer, resolve risk, and invite purchase',
            },
            {
              dimension: 'Structure',
              left: 'Story, insight, or curated annotations',
              right: 'Problem/desire, deliverables, proof, FAQ, deadline',
            },
            {
              dimension: 'CTA Style',
              left: 'Reply prompt, saveable guide, or gentle P.S. link',
              right: 'Clear focused action button toward offer page',
            },
            {
              dimension: 'Cadence Balance',
              left: 'Majority of ongoing calendar (trust deposit)',
              right: 'Focused launch windows & contextual triggers',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-10-2-1',
          question:
            'What happens when a brand skips Welcome/Nurture content-led emails and starts pitching hard on Day 1?',
          selfCheckHint:
            'New subscribers who signed up for insights feel baited, open rates collapse quickly, and spam complaints rise.',
        },
        {
          id: 'kc-10-2-2',
          question:
            'In a 5-email Launch Sequence, why should every email tackle a different persuasion angle rather than repeating "Doors close soon"?',
          selfCheckHint:
            'Different buyers stall at different barriers, some need the Big Idea, some need proof, and some need time/migration objections answered before urgency matters.',
        },
        {
          id: 'kc-10-2-3',
          question:
            'How should a Product Announcement email be framed differently from internal engineering release notes?',
          selfCheckHint:
            'Lead with the specific customer headache removed or capability unlocked in plain language, rather than listing technical ticket names.',
        },
      ],
      assignment: {
        id: 'assign-10-2',
        title: '3-Email Mini-Lifecycle Sequence (Welcome -> Announcement -> Re-Engagement)',
        instructions:
          'Design a 3-email sequence for ONE business (a B2B design-feedback tool, a specialty tea subscription, or a freelance finance newsletter). Write without AI: (1) Email 1: Content-Led Welcome Email (100–130 words) delivering immediate orientation + 1 reply prompt, (2) Email 2: Sales-Led Launch / Product Announcement Email (120–150 words) framing user outcome + clear offer + 1 objection note, and (3) Email 3: Respectful Re-Engagement Email (70–90 words) with zero guilt-tripping. Include Subject Line + Preview Text for all three.',
        deliverables: [
          'Email 1 (Content-Led Welcome + Subject + Preview).',
          'Email 2 (User-Outcome Announcement / Launch + Subject + Preview).',
          'Email 3 (Transparent Re-Engagement + Subject + Preview).',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Content-Led vs. Sales-Led Separation',
            weight: 30,
            description: 'Each email cleanly executes its distinct lifecycle mandate.',
          },
          {
            criterion: 'Subject & Preview Craft',
            weight: 25,
            description: 'Non-clickbait, complementary pairs across all 3 emails.',
          },
          {
            criterion: 'User-First Framing & Objection Handling',
            weight: 25,
            description: 'Announcement centres on customer capability; launch handles real doubt.',
          },
          {
            criterion: 'Respectful Retention Tone',
            weight: 20,
            description: 'Re-engagement respects autonomy without passive-aggressive guilt.',
          },
        ],
      },
    },
  ],
};
