import type { Module } from '../../types';

export const module03: Module = {
  slug: 'advertising-psychology',
  moduleNumber: 3,
  title: 'Advertising Psychology',
  description:
    'Apply attention mechanics, curiosity gaps, emotional triggers, loss aversion, social proof, authority, anchoring, scarcity, and trust-building, grounded in ethical persuasion without hype.',
  simulation: {
    id: 'sim-ad-m03',
    title: 'Replacing Fake Hype with High-Trust Persuasion',
    personaRole: 'Creative Director Auditing a Financial Coaching Ad',
    scenarioBrief:
      'A client hands you this draft for a $499/year personal budgeting & debt-payoff coaching programme: "🚨 LAST CHANCE! ONLY 3 SPOTS LEFT FOREVER!! Discover the SECRET Wall Street loophole banks HATE! Join 100,000+ millionaires before midnight or stay broke forever!"',
    constraints: [
      'Strip out all fabricated urgency, fake numbers, and conspiracy clickbait.',
      'Retain strong emotional pull, loss aversion, and credible authority.',
      'Protect brand reputation and platform ad compliance.',
    ],
    stages: [
      {
        id: 'sim-ad-m03-s1',
        stageTitle: 'Identify Manipulative vs. Ethical Triggers',
        situation:
          'You need to explain clearly why the draft destroys trust and risks ad account rejection.',
        prompt:
          'Pinpoint 4 specific psychological or compliance flaws in the draft and identify which real emotions (anxiety about debt, desire for control) can replace the fake hype.',
        selfCheckPoints: [
          'Did you flag the false scarcity ("3 spots left forever") and fabricated social proof?',
          'Did you note that "stay broke forever" shames the buyer instead of empowering them?',
          'Did you spot policy risks around unrealistic income claims?',
        ],
        debriefNote:
          'Manipulative hype triggers defense mechanisms in experienced buyers and compliance flags on major ad networks. Real persuasion amplifies real stakes without lying.',
      },
      {
        id: 'sim-ad-m03-s2',
        stageTitle: 'Rewrite with Ethical Psychological Levers',
        situation:
          'Rebuild the ad using genuine loss aversion, realistic anchoring, and earned authority.',
        prompt:
          'Write a clean 4–5 sentence ad for the same $499/year coaching programme using real cost-of-inaction anchoring, honest proof framing, and a real cohort deadline or boundary.',
        selfCheckPoints: [
          'Does the ad anchor the $499 price against a real, relatable cost (like unmanaged interest or impulse spending)?',
          'Is any urgency tied to a genuine, verifiable reason (e.g., monthly cohort start date)?',
          'Does the tone feel calm, credible, and empathetic?',
        ],
        debriefNote:
          'Ethical persuasion is stronger than hype because sophisticated buyers recognize honesty, and honest expectations convert into higher retention and referrals.',
      },
    ],
  },
  lessons: [
    {
      slug: 'attention-curiosity-emotional-triggers-and-loss-aversion',
      lessonNumber: '3.1',
      title: 'Attention, Curiosity, Emotional Triggers & Loss Aversion',
      estimatedMinutes: 30,
      objectives: [
        'Use pattern interrupts and open curiosity loops without sliding into clickbait.',
        'Trigger primary buying emotions, relief, pride, safety, and momentum, through concrete situations.',
        'Apply loss aversion ethically by highlighting real costs of inaction.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Attention and curiosity mechanics earn the first pause in a crowded feed. Emotional triggers connect your product to what the buyer genuinely feels, frustration, stress, pride, relief, or ambition.',
            'Loss aversion (documented in Kahneman and Tversky’s Prospect Theory) is the empirical finding that people generally weigh potential losses more heavily than equivalent gains.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Purely logical ads rarely stop a thumb mid-scroll. People justify purchases with logic, but attention and urgency are almost always sparked emotionally.',
            'Understanding how curiosity and loss aversion actually work prevents you from writing flat product descriptions, and stops you from abusing cheap fear-mongering.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Curiosity works via an information gap: you show an unexpected contrast or counterintuitive detail that the reader wants closed ("Why your 8-hour sleep still leaves you foggy").',
            'Loss aversion works best when you surface a quiet, ongoing leak the prospect already feels, wasted hours, missed leads, recurring headaches, rather than inventing catastrophic threats.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Empirical behavioural research shows humans process familiar patterns on autopilot until a prediction error, something slightly unexpected yet personally relevant, forces conscious attention.',
            'George Loewenstein’s information-gap perspective explains curiosity as mild discomfort from noticing a gap between what we know and want to know; closing that gap with relevant payoff builds trust, whereas bait-and-switch destroys it.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Apply the Hook-Payoff Balance:',
          ],
          bullets: [
            'Specificity over Sensationalism: "The 2-minute morning check that cuts missed deadlines" beats "The shocking productivity secret."',
            'Quiet Loss Framing: Highlight what staying on the old method costs every week.',
            'Emotional Contrast: Show the tense "before" feeling next to the calm "after" relief.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Automated website uptime monitor for small agencies.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Clickbait Fear)',
              copy: 'WARNING: Hackers could destroy your business TONIGHT! You will lose EVERYTHING unless you click right now!',
              analysis:
                'Overblown fear sounds spammy, loses credibility with technical buyers, and has nothing to do with basic uptime monitoring.',
            },
            {
              tier: 'good',
              label: 'Good Example (Grounded Loss Aversion + Curiosity)',
              copy: 'When a client’s checkout page goes down on a Saturday morning, who finds out first, your team or your client? PingGuard checks your critical pages every 30 seconds and texts you before an angry email lands.',
              analysis:
                'Triggers a real agency nightmare (client catching an outage first) and resolves it with a calm, specific safeguard.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Consider how an ergonomic standing desk brand uses emotional relief rather than abstract specs:',
          ],
          scenarios: [
            {
              context: 'Late-Afternoon Slump Angle',
              situation:
                'Instead of leading with "Dual-motor steel frame," the ad opens on a worker rubbing their neck at 4:00 PM.',
              application:
                'Copy pairs the relatable end-of-day stiffness (loss of energy after work) with the desire to finish the workday feeling mobile enough to enjoy the evening.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these psychological misfires:',
          ],
          bullets: [
            'Opening a curiosity loop in the hook and never answering it in the body copy.',
            'Using exaggerated fear that makes the reader dismiss the brand as manipulative.',
            'Writing abstract emotion words ("feel empowered!") instead of painting concrete human moments.',
            'Framing loss aggressively so the reader feels insulted rather than understood.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write two distinct opening paragraphs for the same product: one powered by an honest curiosity gap, and one powered by grounded loss aversion.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-3-1-cause',
          type: 'cause-effect',
          title: 'How Psychological Triggers Drive Ad Behaviour',
          caption: 'Connecting specific cognitive mechanisms to ethical copywriting execution.',
          textSummary:
            'Curiosity gaps trigger attention when paired with a real payoff; loss aversion motivates action when anchored in ongoing daily friction; concrete emotion builds resonance when tied to lived situations.',
          chains: [
            {
              id: 'c1',
              cause: 'Relevant Information Gap',
              mechanism: 'Reader notices something counterintuitive about a familiar habit',
              effect: 'Scroll stops and reader opens "See more"',
              intervention: 'Deliver an immediate, honest explanation in lines 2–3',
            },
            {
              id: 'c2',
              cause: 'Ongoing Cost of Inaction',
              mechanism: 'Losses of time, money, or peace feel sharper than abstract gains',
              effect: 'Urgency shifts from "maybe later" to "fix this now"',
              intervention: 'Quantify realistic daily friction without fake doom',
            },
            {
              id: 'c3',
              cause: 'Vivid Sensory Situation',
              mechanism: 'Concrete details activate emotional memory faster than adjectives',
              effect: 'Prospect thinks "that is literally my problem"',
              intervention: 'Replace vague claims with recognizable moments',
            },
          ],
        },
        {
          id: 'vb-ad-3-1-annotated',
          type: 'annotated-example',
          title: 'Anatomy of an Ethical Loss-Aversion Hook',
          caption: 'How to surface real stakes without slipping into clickbait.',
          textSummary:
            'An effective hook pairs a concrete situation with a realistic hidden cost and resolves it with a clear mechanism.',
          formatLabel: 'B2B SaaS Social Ad',
          segments: [
            {
              id: 'a1',
              text: 'Every missed follow-up after a sales demo quietly wastes the ad spend that booked it.',
              annotationLabel: 'Grounded Loss Frame',
              explanation: 'Links inaction directly to money already spent, painful and true.',
              highlight: true,
            },
            {
              id: 'a2',
              text: 'Most reps don’t forget because they’re careless, they forget because CRM notes take 15 minutes per call.',
              annotationLabel: 'Blame Removal',
              explanation: 'Avoids shaming the buyer; diagnoses a structural friction instead.',
            },
            {
              id: 'a3',
              text: 'AutoRecap turns call recordings into ready-to-send follow-up drafts in 20 seconds.',
              annotationLabel: 'Clean Resolution',
              explanation: 'Closes the tension with a concrete, verifiable capability.',
              highlight: true,
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-3-1',
        title: 'Curiosity vs. Loss-Aversion Copy Pair',
        instructions:
          'Choose a product or service (such as a dental aligner brand, home security camera, or freelance bookkeeping tool). Write two separate 3–4 sentence ad openings for cold prospects: Version A built on a specific, non-clickbait curiosity gap; Version B built on grounded loss aversion. Ensure every claim is realistic and never fabricated.',
        deliverables: [
          'Chosen product and target prospect',
          'Version A: Curiosity-gap opening + payoff (3–4 sentences)',
          'Version B: Grounded loss-aversion opening + resolution (3–4 sentences)',
          'Brief note on which emotional lever feels stronger for cold traffic and why',
        ],
        minWords: 120,
        rubric: [
          {
            criterion: 'Curiosity Integrity',
            weight: 30,
            description: 'Version A creates genuine intrigue and delivers a real payoff without clickbait.',
          },
          {
            criterion: 'Ethical Loss Framing',
            weight: 30,
            description: 'Version B highlights realistic ongoing cost without fabricated doom or shaming.',
          },
          {
            criterion: 'Concrete Specificity',
            weight: 25,
            description: 'Uses specific moments and sensory details rather than vague adjectives.',
          },
          {
            criterion: 'Comparative Insight',
            weight: 15,
            description: 'Clearly weighs which emotional angle better fits the buyer.',
          },
        ],
      },
    },
    {
      slug: 'social-proof-authority-anchoring-scarcity-and-ethical-persuasion',
      lessonNumber: '3.2',
      title: 'Social Proof, Authority, Anchoring, Scarcity & Ethical Persuasion',
      estimatedMinutes: 35,
      objectives: [
        'Deploy social proof and authority cues that feel specific and believable.',
        'Use price and value anchoring to clarify what an offer is worth.',
        'Distinguish real scarcity and urgency from trust-destroying countdown tricks.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Social proof, authority, and scarcity are core persuasion levers documented in social psychology (notably Robert Cialdini’s research on influence), while anchoring (Tversky & Kahneman) describes how an initial reference number shapes how people judge subsequent numbers.',
            'Together with trust and risk reduction, these tools answer the buyer’s silent question: "Why should I believe you, and why act now?"',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Claims without proof create skepticism, especially in mature ad markets where prospects have seen exaggerated promises.',
            'When you back claims with relatable proof, credible expertise, fair comparison anchors, and honest boundaries, you lower perceived risk without sacrificing long-term brand trust.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Social proof works best when the person cited resembles the reader ("1,400+ solo architects" beats "thousands of happy users"). Authority works when expertise is demonstrated, by showing real methodology, certifications, or sharp diagnosis, not just bragged about.',
            'Anchoring sets context before price appears (comparing an annual software cost to one hour of manual admin). Scarcity and urgency only convert sustainably when the limit is genuine (cohort cap, seasonal stock, expiring launch bonus).',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Under uncertainty, buyers look to peer behaviour (social proof) and domain competence (authority) to reduce the risk of making a costly mistake.',
            'Meanwhile, perceived risk has multiple sides, financial, time-wasting, social embarrassment, and performance risk. Ethical persuasion addresses those real risks openly rather than papering over them with fake timers.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Run every persuasive claim through the 4-Point Trust Check:',
          ],
          bullets: [
            'Specific Proof: Can a skeptical reader picture a real peer getting this result?',
            'Earned Authority: Did you show how it works instead of just claiming "world-class"?',
            'Fair Anchor: Is your price comparison honest and relatable to the buyer’s real budget?',
            'Real Urgency: If the deadline passes, does the offer actually close or change?',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: $149 ergonomic laptop stand for remote workers.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Empty Proof & Fake Scarcity)',
              copy: 'Rated #1 by experts worldwide! 99.9% customer satisfaction! HURRY, timer resets in 12 minutes!',
              analysis:
                'Unverifiable "#1" claims, implausible 99.9% stats, and an evergreen fake timer train buyers not to trust anything else on the page.',
            },
            {
              tier: 'good',
              label: 'Good Example (Specific Proof & Fair Anchor)',
              copy: 'Designed with physical therapists to bring your screen to eye level in 3 seconds. Built from solid anodised aluminium, costs less than one chiropractor visit and backed by a 60-day desk trial.',
              analysis:
                'Demonstrates relevant expertise, anchors $149 reasonably against a chiropractor visit, and lowers purchase risk with a 60-day trial.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Compare how a genuine cohort-based workshop communicates scarcity cleanly:',
          ],
          scenarios: [
            {
              context: 'Live Design Critique Workshop (20-Seat Cap)',
              situation:
                'Because the instructor reviews every participant’s portfolio live on video, seats genuinely cap at 20 per cohort.',
              application:
                'The ad states the reason explicitly: "Capped at 20 designers so everyone gets a 15-minute live portfolio review, 7 seats left for Thursday’s cohort." Explaining *why* makes scarcity credible.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these persuasion mistakes that erode conversion quality:',
          ],
          bullets: [
            'Citing vague "thousands of 5-star reviews" with zero context on who bought or why.',
            'Using evergreen countdown timers that reset every time a user refreshes the page.',
            'Anchoring against absurdly inflated fake "original prices" nobody ever paid.',
            'Ignoring ethical boundaries and platform policies around medical or financial promises.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Audit an overly hyped ad concept and rebuild it using grounded social proof, demonstrated authority, a fair value anchor, and honest urgency.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-3-2-decision',
          type: 'decision-model',
          title: 'The Ethical Persuasion & Trust Filter',
          caption: 'Evaluate whether your proof, anchors, and urgency strengthen or damage buyer trust.',
          textSummary:
            'Every persuasion element should pass four tests: specific peer relevance, demonstrated authority, honest cost anchoring, and verifiable scarcity.',
          decisionQuestion: 'Will this ad build durable buyer trust while driving action?',
          decisionRule: 'If any signal fails, replace hype with specificity and verifiable facts.',
          factors: [
            {
              id: 'f-proof',
              name: 'Social Proof',
              questionToAsk: 'Does the proof match the exact prospect reading the ad?',
              strongSignal: 'Named customer role, real use case, verifiable context',
              weakSignal: 'Vague "millions love us" or unverified superlatives',
            },
            {
              id: 'f-authority',
              name: 'Authority',
              questionToAsk: 'Is expertise shown through mechanism or diagnosis?',
              strongSignal: 'Clear explanation of how and why the product works',
              weakSignal: 'Self-proclaimed "industry leader" or "guru" labels',
            },
            {
              id: 'f-anchor',
              name: 'Anchoring',
              questionToAsk: 'Is the reference cost realistic in the buyer’s life?',
              strongSignal: 'Compares price to an actual recurring alternative cost',
              weakSignal: 'Fake "$9,999 value for $29" slashes',
            },
            {
              id: 'f-scarcity',
              name: 'Scarcity & Urgency',
              questionToAsk: 'Is there a genuine, explainable reason to act now?',
              strongSignal: 'Real cohort limit, seasonal batch, or stated deadline',
              weakSignal: 'Fake resetting timers or permanent "closing tonight" banners',
            },
          ],
        },
        {
          id: 'vb-ad-3-2-compare',
          type: 'comparison-diagram',
          title: 'Manipulative Hype vs. Ethical Persuasion',
          caption: 'Why credible constraints outperform exaggerated claims over time.',
          textSummary:
            'Manipulative hype relies on fake scarcity and unverified claims that spike refunds and ad rejections, while ethical persuasion pairs real stakes with transparent proof and risk reversal.',
          leftLabel: 'Manipulative Hype',
          rightLabel: 'Ethical Persuasion',
          rows: [
            {
              dimension: 'Scarcity',
              left: 'Fake resetting timers and imaginary "last 2 spots"',
              right: 'Real batch limits or cohort start dates with clear reason',
            },
            {
              dimension: 'Proof',
              left: 'Cherry-picked outliers presented as typical results',
              right: 'Relatable peer outcomes and honest mechanism demos',
            },
            {
              dimension: 'Risk Handling',
              left: 'Pushes buyers past doubts with aggressive pressure',
              right: 'Pre-empts objections with trials, guarantees, or clear scope',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-3-2',
        title: 'Rebuild an Ad with High-Trust Persuasion',
        instructions:
          'Write a 5–6 sentence direct-response ad for a $299 annual online course teaching Excel & SQL for operations managers (or a $79 durable commuter backpack). Include: (1) specific peer-matched social proof (no invented statistics, frame qualitatively or mark verifiable placeholder structure cleanly), (2) a realistic price/value anchor, (3) an honest urgency reason, and (4) explicit risk reversal.',
        deliverables: [
          'Product, price, and target buyer',
          'Complete 5–6 sentence ad incorporating all 4 persuasion levers',
          'Short checklist note explaining why each lever is ethical and credible',
        ],
        minWords: 140,
        rubric: [
          {
            criterion: 'Credible Social Proof & Authority',
            weight: 30,
            description: 'Proof feels specific to the buyer without fabricated statistics or empty boasts.',
          },
          {
            criterion: 'Fair Price Anchoring',
            weight: 25,
            description: 'Anchors cost against a realistic alternative or daily cost.',
          },
          {
            criterion: 'Authentic Urgency & Risk Reversal',
            weight: 30,
            description: 'Urgency has an honest reason and risk reversal directly lowers hesitation.',
          },
          {
            criterion: 'Natural Persuasive Tone',
            weight: 15,
            description: 'Reads confidently without spammy hype or pressure.',
          },
        ],
      },
    },
  ],
};
