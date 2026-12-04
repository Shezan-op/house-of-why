import type { Module } from '../../types.ts';

export const module07: Module = {
  slug: 'email-marketing-and-lifecycle-sequences',
  moduleNumber: 7,
  title: 'Email Marketing & Lifecycle Sequences',
  description:
    'Learn how to write emails subscribers actually want to open, read, and act on: marketing vs sales emails, welcome and nurture flows, newsletters and storytelling emails, plus launches, abandoned carts, re-engagement, retention, segmentation, preview text, and conversion optimisation.',
  simulation: {
    id: 'sim-c1-m7',
    title: 'Building a High-Trust Lifecycle Campaign Without Hype',
    personaRole: 'Loyal Newsletter Subscriber (Samira, freelance UX designer) on an online productivity tool’s email list',
    scenarioBrief:
      'Samira signed up for a free client-handoff checklist three days ago. Your company wants to nurture her, announce a new paid Pro template tier, and recover people who start checkout without finishing. Samira unsubscribes quickly from noisy, repetitive promo blasts.',
    constraints: [
      'Separate pure-value trust emails from conversion emails clearly.',
      'Pair subject line + preview text deliberately on every email.',
      'Use segmentation and honest incentives rather than fake countdown timers.',
    ],
    stages: [
      {
        id: 'sim-c1-m7-s1',
        stageTitle: 'Stage 1: Welcome Email #1 (Deliver + Orient)',
        situation:
          'Samira just submitted her email for the free checklist. Most brands send a robotic "Confirm your email" + immediate 20%-off coupon blast.',
        prompt:
          'Write Welcome Email #1 (subject line, preview text, and 70–100 word body) that delivers the checklist, sets clear expectations, and opens one simple engagement reply.',
        selfCheckPoints: [
          'Does the preview text extend the subject line rather than repeating "View in browser"?',
          'Did you deliver the promised resource in the first two lines?',
          'Did you ask one light reply question that builds list engagement and teaches you about Samira’s segment?',
        ],
        debriefNote:
          'Welcome Email #1 usually gets the highest attention of any lifecycle email. Delivering the asset fast, setting tone expectations ("one practical note every Thursday"), and asking a quick segmentation question ("Are you solo or part of a small studio?") improves both deliverability and future targeting.',
      },
      {
        id: 'sim-c1-m7-s2',
        stageTitle: 'Stage 2: Story-Driven Educational Bridge Email',
        situation:
          'Day 4: Samira downloaded the checklist. Now you want to teach a real insight about client handoffs and naturally introduce the paid Pro kit.',
        prompt:
          'Write an educational/storytelling email (subject, preview text, 110–140 word body) that gives real standalone value first and transitions cleanly into a soft CTA.',
        selfCheckPoints: [
          'Would Samira still feel glad she read this email even if she never clicked the paid link?',
          'Does the transition from lesson to Pro kit feel natural rather than abrupt?',
          'Is there one clear CTA placement rather than five competing buttons?',
        ],
        debriefNote:
          'Great lifecycle marketing teaches something immediately usable, then frames the paid product as the faster, done-for-you shortcut for people who want to skip manual setup.',
      },
      {
        id: 'sim-c1-m7-s3',
        stageTitle: 'Stage 3: Abandoned Cart / Checkout Recovery Email',
        situation:
          'Two days later, Samira clicked "Upgrade to Pro Kit (£49)", reached checkout, and closed the tab without paying.',
        prompt:
          'Write Abandoned Checkout Email #1 (sent 3 hours later, 60–85 words) that removes hesitation calmly without offering a desperate instant discount.',
        selfCheckPoints: [
          'Did you avoid training buyers to abandon carts just to farm 20% coupons?',
          'Did you address the likeliest silent doubts (distraction, format fit, refund safety)?',
          'Is the return-to-checkout CTA crystal clear?',
        ],
        debriefNote:
          'Many checkout abandonments happen from simple distraction or one unanswered question, not price. Leading with helpfulness ("Hit a snag or had a question about Figma compatibility?") + clear guarantee converts cleanly while protecting margins.',
      },
    ],
  },
  lessons: [
    {
      slug: 'marketing-vs-sales-emails-welcome-and-nurture-sequences',
      lessonNumber: '7.1',
      title: 'Marketing vs Sales Emails, Welcome Sequences & Nurture Flows',
      estimatedMinutes: 25,
      objectives: [
        'Distinguish 1-to-1 sales emails from 1-to-many marketing emails in tone, intent, and reader expectation.',
        'Build a 4-email welcome sequence that turns fresh signups into engaged readers and qualified buyers.',
        'Design nurture sequences around customer journey questions rather than random weekly promos.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'People often mix up **sales emails** and **marketing emails**, and end up writing stiff, impersonal sales blasts or chatty marketing newsletters with zero commercial direction.',
            'Today we clarify the exact difference between the two, and then learn how to build **welcome sequences** and **nurture sequences** that warm up new subscribers systematically without burning out your list.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'The first 7 days after someone joins your email list are when curiosity and memory are highest. If you stay silent for two weeks, or immediately blast generic 30%-off promos, subscribers forget why they signed up and hit Unsubscribe.',
            'A structured welcome and nurture flow meets new subscribers at peak interest, earns habitual opens, and bridges smoothly from free value to paid offers.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Welcome and nurture sequences rely on **expectation alignment**, **habit formation**, and **gradual trust compounding**:',
          ],
          bullets: [
            'Expectation Alignment: Subscribers opted in for a specific promise (a guide, a discount, weekly insights). Fulfilling that promise immediately confirms good judgment; pivoting straight into unrelated hard pitches creates betrayal.',
            'Mere Exposure & Consistency: Receiving 3–4 helpful, recognizable emails builds familiarity and small micro-commitments (opening, replying, clicking a resource) before any larger purchase decision.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Understand the core distinction, then map a clean 4-email welcome/nurture arc:',
          ],
          bullets: [
            'Marketing vs. Sales Emails: **Sales emails** aim at a 1-to-1 reply or decision with a specific person ("Got 10 minutes Thursday?"). **Marketing emails** communicate with segmented groups at scale, blending brand voice, education, storytelling, and clear click CTAs.',
            'Welcome Email 1 (Immediate): Deliver the promised lead magnet/code fast, set tone/cadence expectations, and invite one simple reply.',
            'Welcome Email 2 (Day 2 ,  Origin / Problem Reframe): Share *why* your approach exists and challenge one common bad habit.',
            'Welcome Email 3 (Day 4 ,  Proof & Practical Win): Give a quick standalone win + relatable customer story showing how your method works.',
            'Welcome Email 4 (Day 7 ,  Direct Next Step): Present your core offer clearly with low-risk framing for readers ready to move faster.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four versions of Welcome Email #1 for a B2B copywriting/design resource site:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Robotic Receipt + Premature Hard Sell',
              context: 'Welcome email after downloading a checklist',
              copy: 'Subject: Subscription Confirmed\n\nThank you for subscribing to our mailing list. Please click here to access your PDF. Also, book a $2,500 discovery workshop before Friday using code SAVE10!',
              analysis:
                'Cold automated receipt tone ("Subscription Confirmed"), zero warmth, and slaps a $2,500 pitch onto the very first interaction.',
            },
            {
              tier: 'average',
              label: 'Polite Delivery, Zero Engagement Hook',
              context: 'Welcome email after downloading a checklist',
              copy: 'Subject: Here is your Landing Page Checklist\n\nHi there, thanks for downloading our checklist! Click the link below to open it. We’ll be sending weekly tips to your inbox every Tuesday. Enjoy!',
              analysis:
                'Clean and polite, yet completely forgettable, misses the chance to set a distinctive voice or spark an engaging reply.',
            },
            {
              tier: 'good',
              label: 'Fast Delivery + Clear Expectations + Warm Hook',
              context: 'Welcome email after downloading a checklist',
              copy: 'Subject: Your landing page checklist (+ quick question)\n\nHere’s the checklist you asked for: [Link].\n\nStart with step #3, most teams fix that hero clarity line in ten minutes and notice the difference immediately. Every Thursday I send one 3-minute breakdown like this.\n\nQuick question: are you revising your own site right now, or working on client pages?',
              analysis:
                'Great flow. Delivers link in line one, points to one high-leverage item inside the PDF so they actually use it, and invites a 2-word reply that helps segment and boost inbox trust.',
            },
            {
              tier: 'excellent',
              label: 'Memorable Voice + Guided First Win + Smart Segmentation',
              context: 'Welcome email after downloading a checklist',
              copy: 'Subject: Your 5-minute hero checklist (start at #3)\nPreview: Plus what to skip if you’re short on time today.\n\nHey ,  glad you’re here. Grab your Landing Page Checklist right here: [Link].\n\nIf your week is packed, skip straight to #3 ("Can a stranger tell who this is for in five seconds?"). Fixing just that single line beats tweaking button colours every time.\n\nEvery Thursday morning you’ll get one plain-English teardown from real SaaS and e-commerce pages, zero fluff.\n\nHit reply with one word if you’d like: are you working on a "SaaS", "Ecom", or "Agency" page right now?',
              analysis:
                'Strong welcome design: subject + preview text work as a team, delivers immediately, coaches the reader into an instant win, sets expectations cleanly, and collects zero-friction segmentation data via reply.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Adapt welcome and nurture flows across business models:',
          ],
          scenarios: [
            {
              context: 'Marketing emails (E-commerce)',
              situation: 'Welcome flow for a specialty loose-leaf tea shop after a 10%-off popup signup.',
              application:
                'Email 1 gives the code + brewing guide; Email 2 shares founder sourcing story; Email 3 matches tea flavours to morning vs evening moods before reminding them of the code.',
            },
            {
              context: 'Marketing emails (SaaS)',
              situation: '14-day trial nurture sequence.',
              application:
                'Trigger nurture emails around what the user *hasn’t* done yet, sending a 60-second setup tip only to users who haven’t created their first project by Day 3.',
            },
            {
              context: 'Sales situations',
              situation: 'Handing off an inbound marketing lead to a sales rep.',
              application:
                'Shift tone cleanly from branded marketing template to plain-text 1-to-1 email ("Hi Leo, saw you grabbed our SOC-2 checklist, happy to answer any setup questions directly here").',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these welcome and nurture blunders:',
          ],
          bullets: [
            'Burying the promised lead magnet at the bottom below a 400-word founder bio.',
            'Sending five heavy promotional emails in five straight days right after signup.',
            'Using "noreply@domain.com" in welcome emails, inviting replies builds genuine human connection and healthy sender reputation.',
            'Treating nurture sequences as endless vague fluff without ever clearly explaining how your paid product helps.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Use the **4-Beat Welcome Blueprint**:',
          ],
          checklist: [
            'Email 1 (Day 0 ,  Deliver & Engage): Give promised item in line 1, highlight 1 fast win inside it, set cadence, ask 1 easy reply question.',
            'Email 2 (Day 2 ,  Belief Shift): Challenge one frustrating myth in their workflow and explain *why* a simpler approach works.',
            'Email 3 (Day 4 ,  Proof & Story): Tell a short real customer or behind-the-scenes story demonstrating the transformation.',
            'Email 4 (Day 7 ,  Clear Offer Bridge): Invite interested readers to explore your paid solution with clear fit criteria and low risk.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of marketing vs sales emails and welcome sequencing.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Welcome sequences turn fleeting signups into attentive readers. Deliver immediately, coach a small early win, teach through clear stories, and earn the right to invite people toward your paid offer.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-7-1-timeline',
          type: 'timeline',
          title: 'The 7-Day Welcome & Nurture Sequence Arc',
          caption: 'Guide new subscribers from immediate utility to genuine trust before presenting the main offer.',
          textSummary:
            'Four-milestone welcome flow timeline spanning Day 0 Deliver & Orient, Day 2 Belief Shift, Day 4 Story & Proof, and Day 7 Clear Offer Bridge.',
          unitLabel: 'Subscriber Lifecycle',
          milestones: [
            {
              id: 'w1',
              marker: 'Day 0',
              title: 'Email 1: Deliver + Quick Win + Reply Prompt',
              description: 'Fulfil signup promise in line 1 and spark a 1-word reply.',
              actionNote: 'Never use a no-reply address.',
            },
            {
              id: 'w2',
              marker: 'Day 2',
              title: 'Email 2: Problem Reframe / Myth Bust',
              description: 'Teach one sharp insight showing why common approaches fail.',
              actionNote: 'Pure value; zero hard pitch.',
            },
            {
              id: 'w3',
              marker: 'Day 4',
              title: 'Email 3: Relatable Story + Peer Proof',
              description: 'Show a real before/after journey of someone like the reader.',
              actionNote: 'Soft mention of your method.',
            },
            {
              id: 'w4',
              marker: 'Day 7',
              title: 'Email 4: Direct Offer Invitation',
              description: 'Clearly explain who your paid product helps and the low-risk next step.',
              actionNote: 'Single focused CTA button/link.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-7-1-1',
          question: 'Why is pointing out *one specific step* to read first inside a free PDF better than just saying "Here is your download"?',
          selfCheckHint: 'Most downloaded PDFs go unread; directing attention to one quick 2-minute win makes subscribers actually experience value from you.',
        },
        {
          id: 'kc-c1-7-1-2',
          question: 'What is the fundamental difference between a cold sales email and a lifecycle marketing email?',
          selfCheckHint: 'Sales emails pursue a 1-to-1 conversation or decision with an unengaged prospect; marketing emails nurture opted-in groups at scale with brand value and segmented offers.',
        },
        {
          id: 'kc-c1-7-1-3',
          question: 'Why should Welcome Email #1 invite a brief human reply from a real email address?',
          selfCheckHint: 'It sparks real conversation, gathers simple segmentation clues, and signals healthy engagement to inbox providers.',
        },
      ],
      assignment: {
        id: 'assign-c1-7-1',
        title: 'Write Emails 1 & 3 of a Welcome Sequence',
        instructions:
          'Choose a realistic business (e.g., an online habit-building newsletter, a Shopify coffee subscription, or a B2B Notion template studio) and a specific free signup incentive.\n\nWrite:\n1. **Welcome Email #1 (Day 0)**: Subject line, preview text, and 75–105 word body delivering the resource, pointing to one fast win, setting expectations, and asking a simple reply question.\n2. **Welcome Email #3 (Day 4 ,  Story & Proof)**: Subject line, preview text, and 100–135 word body sharing a short, realistic transformation story with a gentle bridge to the paid offer.',
        deliverables: [
          'Email 1 (Subject, Preview Text, Body).',
          'Email 3 (Subject, Preview Text, Body).',
        ],
        minWords: 200,
        rubric: [
          { criterion: 'Structure', weight: 25, description: 'Clean progression from immediate delivery/orientation to story-led proof.' },
          { criterion: 'Naturalness', weight: 25, description: 'Warm, consistent human brand voice.' },
          { criterion: 'Psychology', weight: 20, description: 'Builds expectation alignment, early wins, and subtle micro-commitments.' },
          { criterion: 'CTA effectiveness', weight: 20, description: 'Smart reply prompt in Email 1 and natural soft bridge in Email 3.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics and pacing.' },
        ],
      },
    },
    {
      slug: 'newsletters-educational-and-storytelling-emails',
      lessonNumber: '7.2',
      title: 'Newsletters, Educational & Storytelling Emails That Get Opened, Read & Acted On',
      estimatedMinutes: 25,
      objectives: [
        'Explain the difference between an email that gets *opened*, an email that gets *read*, and an email that drives *action*.',
        'Structure educational newsletters so they teach deeply without feeling like dry textbooks.',
        'Weave everyday storytelling into marketing emails that naturally sell without sounding "salesy".',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Many newsletters get decent opens and zero clicks. Others teach great tips, yet readers finish nodding and never buy a thing. Why? Because **getting opened**, **getting read**, and **getting acted on** are three separate skills.',
            'In this lesson, we learn how to structure **educational emails**, **storytelling emails**, and **consistent newsletters** that deliver genuine value while seamlessly leading readers to take meaningful action.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If your emails only entertain or lecture without clear next steps, you build an audience of passive readers rather than customers. Conversely, if every email screams "BUY NOW!", subscribers stop opening altogether.',
            'Mastering the rhythm between story, practical teaching, and natural offer transitions makes your email list one of the most durable assets a business can own.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Three distinct triggers govern the three stages of email performance:',
          ],
          bullets: [
            'Opened (Curiosity + Trust): Driven by the sender name, subject line, and preview text, plus memory of whether your *last* email felt worth opening.',
            'Read (Momentum + Relatability): Driven by a crisp opening line, short scannable paragraphs, concrete scenes or examples, and a clear "one big idea" arc.',
            'Acted On (Gap + Bridge): Driven by helping the reader spot a concrete gap in their current setup and presenting your link/product as the logical next step to close that gap.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Use these two durable newsletter templates:',
          ],
          bullets: [
            'The Educational "1-3-1" Newsletter: (1) Hook with a common mistake or real client question -> (2) Teach 1 clear principle in 3 crisp steps or contrasts (Bad vs Good) -> (3) Bridge naturally to 1 focused action ("Want the worksheet / template / deeper help? Click here").',
            'The Story-Lesson-Offer Email ("Seinfeld" / Everyday Story Pattern): (1) Moment: Open right inside a specific everyday scene ("Tuesday morning, I watched a founder delete four paragraphs...") -> (2) Turn/Insight: Extract the surprising communication or business lesson -> (3) Bridge: Connect that exact lesson to how your product or service solves it -> (4) Clean single CTA.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four marketing/newsletter emails from a freelance pricing coach selling a £99 Proposal Template Kit:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Opens Weakly, Lectures Dryly, Hard-Sells Abruptly',
              context: 'Weekly newsletter email',
              copy: 'Subject: Issue #24: Value Pricing Principles\n\nToday let’s discuss value pricing. Value pricing means charging based on client outcomes rather than hourly rates. Always anchor high and list three tiers! By the way, buy my £99 Proposal Template Kit right here today!',
              analysis:
                'Gets skipped on every level: dull textbook subject, surface-level lecture everyone has heard before, and an abrupt whiplash pivot ("By the way, buy my kit!").',
            },
            {
              tier: 'average',
              label: 'Solid Teaching, Weak Bridge to Action',
              context: 'Weekly newsletter email',
              copy: 'Subject: Stop sending hourly quotes\n\nHourly quotes punish you for getting faster. Instead, group work into clear fixed-outcome packages so clients know the exact price upfront.\n\nClick here to buy my Proposal Template Kit.',
              analysis:
                'Gets read easily because the point is clear, yet the CTA feels tacked-on rather than connected to the reader’s immediate next problem ("Wait, how do I actually structure a fixed-outcome proposal?").',
            },
            {
              tier: 'good',
              label: 'Clear Teaching + Natural Next-Step Bridge',
              context: 'Weekly newsletter email',
              copy: 'Subject: Why hourly quotes make fast freelancers poorer\nPreview: And what to put on page 1 instead.\n\nIf a project used to take 20 hours and now takes you 6 because you’ve mastered the craft, billing hourly cuts your pay by 70%.\n\nFix: put the business outcome and 3 clear scope boundaries on page 1 before mentioning price.\n\nWant to see the exact 3-option layout we use? Grab our Proposal Template Kit here.',
              analysis:
                'Opened (sharp subject + preview), read (vivid math contrast), and acted on (CTA answers the exact "how do I format page 1?" question).',
            },
            {
              tier: 'excellent',
              label: 'Vivid Micro-Story + Memorable Insight + Seamless Bridge',
              context: 'Weekly newsletter email',
              copy: 'Subject: The 14-word email that saved a £6,000 proposal\nPreview: Why listing hours backfired last Tuesday.\n\nLast Tuesday, a designer sent me her draft quote: 42 line-items broken into 15-minute blocks.\n\nHer client replied: "Can we cut 6 hours of wireframe revisions to shave £450?" Suddenly a £6,000 brand overhaul turned into a grocery-list haggle.\n\nThe moment you list hours, buyers shop line by line. When you price three clear outcome tiers instead ("Essential / Core / Full Rollout"), buyers compare *outcomes*, not your stopwatch.\n\nIf you’d rather not build those three tier layouts from scratch tonight, my £99 Proposal Template Kit includes the exact Notion & Google Doc pages ready to copy: [See the 3 templates].',
              analysis:
                'Hits all three stages effortlessly: irresistible story curiosity (Opened), crisp relatable scene and clear lesson (Read), and an organic "skip building from scratch" bridge (Acted On).',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply educational and storytelling emails across industries:',
          ],
          scenarios: [
            {
              context: 'Marketing emails (SaaS)',
              situation: 'Monthly product newsletter.',
              application:
                'Instead of listing "v2.4 Bug Fixes", tell a 3-sentence story about a customer support ticket that inspired one workflow shortcut, teach the shortcut, and link straight into the app.',
            },
            {
              context: 'Marketing emails (E-commerce)',
              situation: 'Selling high-end running socks or cookware.',
              application:
                'Share behind-the-scenes craft testing (e.g., why three prototype seams failed a 20-mile trail run before finding the flatlock stitch), educational proof sells quality far better than generic adjectives.',
            },
            {
              context: 'Marketing emails (Consulting)',
              situation: 'Weekly newsletter to B2B founders.',
              application:
                'Break down one anonymised client dilemma each week, teach the thinking process transparently, and include a calm "PS: Need help auditing yours? Reply ’Audit’."',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these newsletter traps:',
          ],
          bullets: [
            'Writing "Newsletter #47" in the subject line, never waste the subject on an issue number.',
            'Starting a story with 150 words of boring background ("I woke up, made coffee, walked my dog...") before anything relevant happens.',
            'Teaching a great lesson and forgetting to include any bridge or CTA, leaving interested readers nowhere to go.',
            'Forcing a fake dramatic story onto a minor tip ("This email almost ended my business!!"), honest everyday moments feel far more credible.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Run every newsletter through the **Open -> Read -> Act Audit**:',
          ],
          checklist: [
            'Open Check: Do Subject Line + Preview Text open a specific curiosity gap without clickbait?',
            'Read Check: Does line 1 start right in the middle of the tension/scene, with 1–3 line scannable paragraphs?',
            'Standalone Value: Would a subscriber who does not buy today still learn something useful?',
            'Action Bridge: Does the CTA naturally extend the exact lesson they just finished reading?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Test your understanding of open, read, and action triggers.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Great newsletters earn opens with honest curiosity, hold attention with crisp storytelling and concrete lessons, and convert quietly by making your product the natural next step of the lesson.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-7-2-funnel',
          type: 'funnel',
          title: 'Opened vs. Read vs. Acted On in Marketing Emails',
          caption: 'Each layer inside a marketing email has a distinct job, optimise all three.',
          textSummary:
            'Three-stage email engagement funnel: Stage 1 Opened (Subject + Preview + Sender Trust), Stage 2 Read (Hook + One Big Idea + Scannable Rhythm), Stage 3 Acted On (Lesson-to-Offer Bridge + Single Clear CTA).',
          stages: [
            {
              id: 'em-1',
              label: '1. Opened (Inbox Entry)',
              audienceState: 'Scanning 30 new emails on mobile.',
              goal: 'Spark honest curiosity via Subject + Preview Text + past sender trust.',
              dropOffRisk: 'Flat issue numbers ("Newsletter #12") or deceptive hype.',
            },
            {
              id: 'em-2',
              label: '2. Read (Attention Held)',
              audienceState: 'Giving you 10 seconds to prove worth.',
              goal: 'Start in a real moment, teach one sharp point, vary line rhythm.',
              dropOffRisk: 'Long throat-clearing warmups or textbook walls of prose.',
            },
            {
              id: 'em-3',
              label: '3. Acted On (Click / Reply)',
              audienceState: 'Nodding along with your insight.',
              goal: 'Bridge naturally from the lesson gap to one clear, low-friction CTA.',
              dropOffRisk: 'Abrupt sales whiplash or three competing CTAs.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-7-2-1',
          question: 'Why do many educational newsletters get high open rates yet tiny click or purchase rates?',
          selfCheckHint: 'They satisfy curiosity completely or lack a natural bridge connecting the lesson to the paid shortcut/next step.',
        },
        {
          id: 'kc-c1-7-2-2',
          question: 'Where should a storytelling email begin, at the morning coffee routine, or inside the moment of tension?',
          selfCheckHint: 'Start right inside the moment of tension or concrete scene ("Last Tuesday, a designer sent me a 42-line quote...").',
        },
        {
          id: 'kc-c1-7-2-3',
          question: 'What is the role of Preview Text alongside a marketing email subject line?',
          selfCheckHint: 'It acts as a second headline, extending or sharpening the subject line’s curiosity rather than repeating "View in browser".',
        },
      ],
      assignment: {
        id: 'assign-c1-7-2',
        title: 'Write One Story-Lesson-Offer Newsletter Email',
        instructions:
          'Pick a realistic B2B or B2C product/service (e.g., an email course, Notion system, skincare product, or consulting audit).\n\nWrite a complete 130–180 word Story-Lesson-Offer marketing email including:\n1. Subject Line (4–8 words).\n2. Preview Text (6–12 words that extend, never repeat, the subject).\n3. Body starting inside a concrete everyday moment, delivering one genuinely useful insight, and bridging smoothly into one single CTA.',
        deliverables: [
          'Subject line + Preview text + 130–180 word email body.',
          '3 short notes identifying: (a) Open trigger, (b) Read hook, (c) Action bridge.',
        ],
        minWords: 170,
        rubric: [
          { criterion: 'Structure', weight: 25, description: 'Seamless Story -> Lesson -> Bridge -> Single CTA arc.' },
          { criterion: 'Naturalness', weight: 25, description: 'Reads vividly and conversationally without dramatic fake hype.' },
          { criterion: 'Persuasiveness', weight: 20, description: 'Paid CTA flows organically from the taught lesson.' },
          { criterion: 'CTA effectiveness', weight: 20, description: 'Single crisp link/button ask plus strong subject + preview pairing.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean pacing and punctuation.' },
        ],
      },
    },
    {
      slug: 'launches-abandoned-cart-reengagement-segmentation-and-testing',
      lessonNumber: '7.3',
      title: 'Launches, Abandoned Cart, Re-Engagement, Segmentation, Preview Text & Conversion Testing',
      estimatedMinutes: 30,
      objectives: [
        'Write focused campaign emails for product launches, seasonal campaigns, abandoned carts, re-engagement, and retention.',
        'Use behaviour-based segmentation and smart email layout/CTA placement to lift conversion without sending more noise.',
        'Design clean email marketing A/B tests across subject lines, preview text, angles, and CTA placement.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Not all marketing emails serve the same lifecycle moment. Launching a new product, recovering an abandoned cart, welcoming back a quiet subscriber, and keeping existing buyers loyal each require a completely different message.',
            'In this lesson, we cover the full **lifecycle campaign toolkit**, plus how **segmentation**, **email readability/design**, **CTA placement**, and **campaign A/B testing** turn good writing into consistent conversion.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Sending the exact same promotional blast to brand-new browsers, paying customers, and people who haven’t opened in six months irritates everyone and hurts deliverability. Meanwhile, clumsy HTML layouts bury CTAs below giant banner graphics that fail to load on mobile.',
            'Sending the *right* lifecycle email to the *right* segment, cleanly designed and tested, earns revenue without training your audience to tune you out.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Lifecycle campaigns work because they align with **situational intent**:',
          ],
          bullets: [
            'Launch / Announcement & Seasonal Emails: Tap novelty, social momentum, and real calendar boundaries (e.g., Q4 shipping cutoffs or cohort start dates).',
            'Abandoned Cart Emails: Counter immediate hesitation (unexpected shipping, unclear fit, simple distraction) while buying intention is still warm.',
            'Re-Engagement & Retention Emails: Respect autonomy, give quiet subscribers an honest, zero-guilt choice to stay or leave, while showing active customers new ways to get value from what they already bought.',
            'Segmentation & Personalisation: Receiving an email tailored to your actual behaviour ("Since you bought the espresso grinder...") feels helpful rather than invasive.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Execute each campaign type and optimisation lever cleanly:',
          ],
          bullets: [
            '1. Product Launch & Announcement Sequence (3-Beat Arc): Tease/Context ("Here’s the problem we built this for") -> Launch Day ("Live now: what it does + who it’s for") -> Final Window ("Answers to top 3 buyer questions before launch perk closes").',
            '2. Abandoned Cart (2–3 Touches): Touch 1 (2–4 hrs: helpful check-in + direct cart link, NO discount yet) -> Touch 2 (24 hrs: address top friction like returns/sizing/setup + review proof) -> Touch 3 (48–72 hrs: optional limited incentive if margin allows).',
            '3. Re-Engagement ("Win-Back") & Retention: Re-engagement asks plainly ("Still want practical onboarding breakdowns? Click once to stay; otherwise we’ll tidy you off next week"). Retention teaches pro tips on using their *existing* purchase so they succeed and reorder.',
            '4. Readability, Design & CTA Placement: Single-column layout, 16px+ body text, short paragraphs, high-contrast button text ("See the 3 templates" instead of "Submit"), and one clear CTA above the fold on long promos + one at the bottom.',
            '5. Segmentation & A/B Testing: Split lists by behaviour (Non-buyers vs Buyers, Clicked Launch Link vs Unopened, Inactive 90+ Days). Test one element at a time, Subject/Preview for opens, Angle/CTA placement for clicks and conversions.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four versions of a **Re-Engagement / Win-Back** email to subscribers who haven’t opened or clicked in 90 days:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Guilt-Tripping "We Miss You!" Blast',
              context: 'Re-engagement email to dormant SaaS newsletter list',
              copy: 'Subject: WE MISS YOU!! 😢\n\nHey! Why haven’t you been opening our emails?! Take 30% OFF right now so we don’t have to say goodbye forever!! Click here before your account is deleted!!',
              analysis:
                'Manipulative fake alarm ("before your account is deleted!"), needy tone, and trains dormant users to ignore you further or hit Spam.',
            },
            {
              tier: 'average',
              label: 'Bland Automated Check-In',
              context: 'Re-engagement email to dormant SaaS newsletter list',
              copy: 'Subject: Do you still want to hear from us?\n\nHi there, we noticed you haven’t opened our emails in a while. Click below to stay subscribed, otherwise we will unsubscribe you.',
              analysis:
                'Respectful, which is good, yet gives the subscriber zero reason *why* staying subscribed is worth their inbox space.',
            },
            {
              tier: 'good',
              label: 'Respectful Choice + Quick Value Recap',
              context: 'Re-engagement email to dormant SaaS newsletter list',
              copy: 'Subject: Still want Thursday email teardowns?\nPreview: One click keeps you in, or no hard feelings.\n\nHey ,  noticed my last few Thursday notes went unopened, and I hate cluttering inboxes.\n\nIf you’d still like 3-minute cold email & retention teardowns, click here to stay on the list: [Keep me subscribed].\n\nIf your focus shifted, do nothing, I’ll clean up the list Friday so your inbox stays lighter.',
              analysis:
                'Clean, adult, zero guilt, reminds them what they actually get ("3-minute teardowns"), and protects sender deliverability by pruning dead weight.',
            },
            {
              tier: 'excellent',
              label: 'Respectful Sunset + Best-Of Hook That Rekindles Curiosity',
              context: 'Re-engagement email to dormant SaaS newsletter list',
              copy: 'Subject: Should I take you off the Thursday list?\nPreview: (Plus our 2 most-saved teardowns before you decide.)\n\nHey ,  it looks like my recent emails haven’t caught your eye lately, so I’m tidying up the list this Friday to protect inbox health.\n\nBefore I remove quiet addresses, here were the two breakdowns readers forwarded most this quarter:\n• Why 45-minute kickoff calls hurt month-two retention\n• The 3-line breakup email that recovered dead pipeline\n\nWant to keep getting one note like this each week? Click once here: [Yes, keep me in].\n\nOtherwise, no action needed, thanks for reading earlier, and wishing you a great quarter.',
              analysis:
                'Masterful. Combines zero-guilt autonomy with immediate proof of value (2 high-curiosity links), making dormant readers genuinely want to click back in while gracefully sunsetting unengaged contacts.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply lifecycle segmentation and testing in real campaigns:',
          ],
          scenarios: [
            {
              context: 'Marketing emails (Launch Segmentation)',
              situation: 'Sending "Final 24 Hours" launch reminder.',
              application:
                'Exclude everyone who already bought! Nothing kills retention goodwill faster than nagging a fresh buyer with a "Last chance to buy!" email.',
            },
            {
              context: 'Marketing emails (Retention)',
              situation: '7 days after someone buys a pour-over coffee kettle.',
              application:
                'Send a 90-second water-temperature & grind checklist, zero upsell, so their first week feels delightful and repeat bean orders follow naturally.',
            },
            {
              context: 'Marketing emails (Conversion Optimisation)',
              situation: 'An announcement email has good opens, decent clicks, yet low checkout completions.',
              application:
                'Check message match between the email CTA promise and the landing page headline, often the email promised a clear quick guide while the link dropped users onto a dense generic pricing table.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these lifecycle marketing mistakes:',
          ],
          bullets: [
            'Blasting "abandoned cart 20% off" two hours after every exit, customers quickly learn to abandon carts intentionally for coupons.',
            'Sending launch follow-ups to people who already purchased or opted out of promo emails.',
            'Designing image-only emails where key headlines and CTAs disappear when images are blocked.',
            'Keeping 50,000 unengaged dead contacts on your main list just for vanity subscriber counts, wrecking deliverability for active fans.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Audit every marketing campaign with the **Lifecycle & Conversion Checklist**:',
          ],
          checklist: [
            'Segment Precision: Who *should* get this, and who must be excluded (existing buyers, active support tickets, 90-day inactive)?',
            'Subject + Preview Pair: Does Preview Text add useful intrigue rather than repeating line 1 or "View in browser"?',
            'Single-Column Scannability: Plain-text or clean single-column layout with crisp, action-named CTA text?',
            'Objection & Retention Check: Does an abandoned-cart or launch email answer the real silent hesitation?',
            'Clean Test Variable: What single hypothesis (Subject, Hook, or CTA Placement) are you measuring on clicks/conversions?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Verify your lifecycle marketing instincts before completing Module 7.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Lifecycle email marketing succeeds on relevance and timing. Segment around real customer behaviour, respect attention in launches and win-backs, design for effortless mobile clicks, and exclude buyers from sales blasts.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-7-3-journey',
          type: 'customer-journey-map',
          title: 'Lifecycle Email Map Across the Customer Journey',
          caption: 'Align each automated or campaign email to the customer’s exact thought, emotion, and friction.',
          textSummary:
            'Customer journey map covering Signup/Welcome, Consideration/Cart Abandonment, Post-Purchase Retention, and Dormant Re-Engagement.',
          personaLabel: 'Opted-In E-Commerce / SaaS Subscriber',
          stages: [
            {
              id: 'cj-1',
              stageName: 'New Signup',
              customerThought: 'Did I get what I asked for, and is this list spammy?',
              emotion: 'Curious, cautious',
              frictionPoint: 'Delayed delivery or instant aggressive sales blast.',
              opportunity: 'Welcome flow delivers fast win + sets tone + invites 1-word reply.',
              touchpoint: 'Welcome Sequence',
            },
            {
              id: 'cj-2',
              stageName: 'Browsing / Cart Exit',
              customerThought: 'Looks useful, though I’m unsure about fit or distracted right now.',
              emotion: 'Hesitant, busy',
              frictionPoint: 'Unexpected fees, unclear specs, or lack of risk reversal.',
              opportunity: 'Helpful check-in + FAQ clarity + guarantee before any discount.',
              touchpoint: 'Abandoned Cart Flow',
            },
            {
              id: 'cj-3',
              stageName: 'Recent Buyer',
              customerThought: 'Hope I didn’t waste money, how do I get results fast?',
              emotion: 'Hopeful, slightly anxious',
              frictionPoint: 'Radio silence or immediate cross-sell promos.',
              opportunity: 'Retention how-to tips ensuring fast early success.',
              touchpoint: 'Post-Purchase Retention',
            },
            {
              id: 'cj-4',
              stageName: '90-Day Inactive',
              customerThought: 'My inbox is noisy; I ignore things I don’t recognise.',
              emotion: 'Indifferent',
              frictionPoint: 'Guilt-trip subject lines or endless blasts.',
              opportunity: 'Honest sunset choice + 2 best-of links to win back or prune.',
              touchpoint: 'Re-Engagement Flow',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-7-3-1',
          question: 'Why is sending a 20%-off coupon in Abandoned Cart Email #1 often a costly mistake?',
          selfCheckHint: 'Many cart exits are simple distractions or minor fit questions; instant coupons erode margins and train customers to abandon deliberately.',
        },
        {
          id: 'kc-c1-7-3-2',
          question: 'Why should you regularly sunset (remove) subscribers who haven’t opened or clicked in 90+ days after one clean re-engagement attempt?',
          selfCheckHint: 'Large pockets of unengaged subscribers drag down domain reputation with inbox providers, hurting inbox placement for your active readers.',
        },
        {
          id: 'kc-c1-7-3-3',
          question: 'What is the single most important exclusion rule during a multi-day product launch sequence?',
          selfCheckHint: 'Exclude customers who already purchased immediately so they do not get spammed with "Buy now before it closes!" reminders.',
        },
      ],
      assignment: {
        id: 'assign-c1-7-3',
        title: 'Write a 2-Email Abandoned Checkout Flow + 1 Re-Engagement Email',
        instructions:
          'Scenario: An independent specialty cookware brand sells a £140 cast-iron skillet online (30-day home cooking trial, free shipping).\n\nWrite:\n1. **Abandoned Checkout Email #1** (sent 3 hours after exit; 65–90 words; helpful reminder + 1-click return, ZERO discount).\n2. **Abandoned Checkout Email #2** (sent 24 hours later; 85–115 words; addresses common buyer friction like weight/care/trial safety using crisp reassurance).\n3. **90-Day Re-Engagement Email** (80–110 words; honest sunset check + 2 engaging past recipe/care links).\n\nInclude Subject Line + Preview Text on all three, plus a brief segmentation rule note.',
        deliverables: [
          '3 complete emails (each with Subject, Preview Text, and Body).',
          'Short segmentation & exclusion note (2–3 sentences).',
        ],
        minWords: 250,
        rubric: [
          { criterion: 'Psychology', weight: 25, description: 'Addresses real checkout hesitation and dormant-list autonomy without manipulation.' },
          { criterion: 'Structure', weight: 25, description: 'Clean scannability, crisp subject + preview pairing, single CTA.' },
          { criterion: 'Persuasiveness', weight: 20, description: 'Builds confidence via trial/care clarity rather than instant margin-killing coupons.' },
          { criterion: 'Naturalness', weight: 20, description: 'Warm, grounded brand voice.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
  ],
};
