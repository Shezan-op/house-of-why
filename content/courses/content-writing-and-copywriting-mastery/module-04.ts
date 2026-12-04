import type { Module } from '../../types.ts';

export const module04: Module = {
  slug: 'copywriting-fundamentals',
  moduleNumber: 4,
  title: 'Copywriting Fundamentals',
  description:
    'Master the science and craft of persuasion: content vs. copywriting, emotional and rational drivers, USP vs. value propositions, Schwartz’s awareness & market sophistication, objections, proof, risk reversal, ethical urgency, and CTAs.',
  simulation: {
    id: 'sim-c2-m4',
    title: 'The Conversion Copywriter: Repositioning a Crowded SaaS Offer',
    personaRole: 'Conversion Copywriter for an Independent Scheduling Software Brand',
    scenarioBrief:
      'Your client built an appointment-booking tool for independent therapists and nutritionists. Their current homepage says: "The Smartest AI-Powered Scheduling Platform! Seamless Calendar Sync, Automated Reminders, Unlimited Clients. Sign Up Now." Signups are weak because prospects already use free calendar links or generic tools. You must rebuild the positioning and conversion core.',
    constraints: [
      'Zero invented stats or fake testimonials.',
      'Separate benefits clearly from features.',
      'Use ethical proof and real risk reversal rather than fake countdown timers.',
    ],
    stages: [
      {
        id: 'sim-c2-m4-s1',
        stageTitle: 'Stage 1: Diagnose Awareness, Sophistication & Value Proposition',
        situation:
          'Prospects already know calendar links exist (Solution-Aware / Stage 3–4 Market Sophistication), yet hate generic booking tools because clients feel rushed and intake forms still go missing.',
        prompt:
          'Identify the buyer’s awareness stage, translate 3 generic features ("calendar sync", "automated reminders", "intake forms") into concrete buyer benefits, and write one sharp Value Proposition + Unique Selling Proposition (USP) tailored to therapists/nutritionists.',
        selfCheckPoints: [
          'Did you diagnose Solution-Aware / Stage 3–4 Sophistication accurately?',
          'Did each feature-to-benefit translation specify the human emotional or practical payoff?',
          'Does the Value Proposition avoid generic phrases like "smartest" or "seamless"?',
        ],
        debriefNote:
          'In a crowded scheduling market, "seamless calendar sync" is table stakes (Stage 1 claim). Speaking directly to Solution-Aware clinicians means leading with their exact differentiator: calm, warm client intake + fewer missed first sessions without feeling like a cold corporate booking widget.',
      },
      {
        id: 'sim-c2-m4-s2',
        stageTitle: 'Stage 2: Handle Top Objection, Add Risk Reversal & Write CTA',
        situation:
          'Prospects hesitate for one big reason: "Moving 40 recurring clients off my current tool sounds like a nightmare, and what if clients hate learning a new portal?"',
        prompt:
          'Write a tight 3-part conversion block (80–120 words) covering: (1) direct objection resolution, (2) grounded proof/risk reversal, and (3) a specific, low-friction CTA.',
        selfCheckPoints: [
          'Did you name the migration fear directly instead of ignoring it?',
          'Is the risk reversal concrete and verifiable (e.g., free concierge import or 30-day no-hassle exit) rather than vague hype?',
          'Does the CTA match the visitor’s readiness level?',
        ],
        debriefNote:
          'Strong conversion copy lowers perceived risk right next to the button. Replacing "Sign Up Now" with "Import Your First 5 Clients Free ,  Cancel Anytime" plus a clear 10-minute migration promise removes the exact friction holding buyers back.',
      },
    ],
  },
  lessons: [
    {
      slug: 'content-vs-copy-benefits-usp-value-prop',
      lessonNumber: '4.1',
      title: 'Content vs. Copywriting, Persuasion Modes, Benefits, USPs & Value Propositions',
      estimatedMinutes: 45,
      objectives: [
        'Distinguish content writing from direct-response, brand, conversion, and advertising copywriting.',
        'Balance emotional persuasion with rational justification.',
        'Turn dry product features into sharp benefits, clear Value Propositions, and defensible USPs.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'People often lump every marketing sentence under "writing," yet content writing and copywriting play fundamentally different roles. Content builds understanding, affinity, and long-term trust; copywriting moves a specific reader toward a specific commercial decision right now.',
            'In this lesson, you will learn the four major branches of copywriting, how emotion and logic work together in buying decisions, and how to craft sharp Benefits, Value Propositions, and Unique Selling Propositions (USPs).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When writers confuse content with copy, landing pages read like sleepy encyclopedia articles with zero urgency, and conversely, when writers force hard direct-response copy into educational blogs, readers feel ambushed and tune out.',
            'Knowing the exact persuasion job of each asset keeps your tone calibrated, your offers clear, and your positioning sharp.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Understand the four main copywriting disciplines:',
          ],
          bullets: [
            'Direct-Response Copywriting: Written to trigger a measurable immediate action (click, opt-in, purchase, booking) using tight hooks, desire, proof, and direct CTAs.',
            'Conversion Copywriting: Voice-of-Customer–driven website, landing page, pricing, and onboarding copy engineered to remove buying friction and clarify value.',
            'Brand Copywriting: Distinct verbal identity, taglines, manifestos, packaging, tone, shaping emotional memory and cultural preference over time.',
            'Advertising Copywriting: Paid-channel creative copy (search, social, display, video) built to stop distracted scrolls and align creative with offer.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Human purchasing is rarely purely emotional or purely cold math. Buyers often feel an emotional pull first, relief from frustration, pride, security, belonging, autonomy, and then immediately require rational proof to justify the spend to themselves, a spouse, or a finance team.',
            'Great copy feeds both engines: emotional resonance moves people to care; rational clarity lets them say yes without regret.',
          ],
          callout: {
            label: 'Feature vs. Benefit Rule',
            body: 'Features describe what the product *has*. Benefits describe what the buyer *escapes or gains*. A Value Proposition sums up the total promised outcome; a USP states the clear edge no direct competitor matches in the buyer’s mind.',
            tone: 'principle',
          },
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Apply the **Feature -> Advantage -> Human Moment** ladder alongside the **Value Prop Triangle**:',
          ],
          bullets: [
            'Feature-to-Benefit Translation: Ask "So what?" twice. Feature ("256GB SSD") -> Advantage ("Stores 50 hours of 4K footage locally") -> Human Moment ("Edit an entire client documentary on a plane without cloud Wi-Fi").',
            'Value Proposition Formula: [For Target Buyer] who struggles with [Concrete Bottleneck], [Product] delivers [Primary Outcome] unlike [Status Quo / Alternative] because [Credible Mechanism].',
            'USP Stress Test: Could your top two competitors paste your headline onto their own homepage without changing a word? If yes, you don’t have a USP yet.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four homepage hero value propositions for a lightweight waterproof hiking jacket:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Generic Slogan + Feature Buzzwords',
              copy: 'Next-Generation Outerwear Solutions. Featuring 3-layer hydrostatic membrane technology and reinforced seams. Shop Collection.',
              analysis:
                'Sounds like a factory spec sheet wrapped in hollow corporate phrasing. Zero human feeling or differentiation.',
            },
            {
              tier: 'average',
              label: 'Average ,  Basic Benefit, Still Interchangeable',
              copy: 'Stay Dry on Every Trail. Our lightweight waterproof jacket keeps rain out while staying comfortable all day.',
              analysis:
                'Clear and pleasant, yet literally every outdoor jacket brand on earth makes the exact same claim.',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Situation + Emotional/Rational Balance',
              copy: 'Dry in Downpours, Cool on Steep Climbs. Breathable trail shell that packs into its own chest pocket and blocks sideways ridge wind without trapping sweat.',
              analysis:
                'Solves the real hiker dilemma ("waterproof jackets usually turn into saunas") with a tangible packing detail.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Sharp USP + Vivid Benefit + Clear Offer',
              copy: 'Storm Protection That Never Turns Into a Sauna. Built from high-airflow 3-layer shell fabric at just 7.4 ounces, so you stay bone-dry in sudden alpine squalls and pack it into a palm-sized pouch when the sun returns. Lifetime seam guarantee.',
              analysis:
                'Pairs emotional relief ("never turns into a sauna") with rational proof (7.4 oz, 3-layer shell, lifetime seam guarantee) and crystal-clear differentiation.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how content and copy collaborate instead of competing:',
          ],
          scenarios: [
            {
              context: 'B2B SaaS Funnel',
              situation: 'Converting blog readers into product trials.',
              application:
                'Blog post (Content) teaches how to run clean client check-ins; an inline banner (Conversion Copy) offers a 1-click template inside the tool.',
            },
            {
              context: 'E-Commerce Product Page',
              situation: 'Selling high-end kitchen knives.',
              application:
                'Brand copy evokes Sunday cooking pride; FAB bullets rationally justify steel edge retention and easy sharpening.',
            },
            {
              context: 'Service Agency Website',
              situation: 'Moving away from "We are a full-service agency."',
              application:
                'Carve a sharp USP around one buyer + bottleneck ("Conversion rewrites for bootstrapped B2B SaaS tools between $1M and $10M ARR").',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these common copywriting traps:',
          ],
          bullets: [
            'Writing clever puns as headlines ("We’re Sew Good!") for a tailoring brand when clarity wins faster.',
            'Listing 12 minor features with zero hierarchy, drowning the 1–2 reasons buyers actually choose you.',
            'Claiming "unmatched quality" or "best-in-class" as a USP, unproven superlatives trigger instant skepticism.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 5-step Positioning & Benefit Check before drafting any commercial asset:',
          ],
          checklist: [
            'Clarify whether the asset’s primary job is Content (educate/build affinity) or Copy (drive a specific action).',
            'List the top 3 product features and translate each into a concrete Human Moment benefit.',
            'Write one emotional driver (what they want to escape or feel) and one rational justification (why it works/pays off).',
            'Draft your Value Proposition and run the Competitor Paste Test.',
            'Verify every superlative is cut or replaced with concrete, truthful mechanism detail.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your grasp of copywriting modes, emotion vs. logic, and differentiation.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Content earns attention and trust over time; copywriting focuses that trust into a clear decision. Always translate features into real human moments, balance emotional spark with rational proof, and earn a USP competitors cannot copy unchanged.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m4-l1-comp',
          type: 'comparison-diagram',
          title: 'Content Writing vs. Copywriting',
          caption:
            'Distinct roles inside a healthy marketing ecosystem, knowing which job you are doing prevents tonal whiplash.',
          textSummary:
            'Compares Content Writing and Copywriting across Primary Goal, Time Horizon, Reader State, Structure, and Success Signal.',
          leftLabel: 'Content Writing',
          rightLabel: 'Copywriting',
          rows: [
            {
              dimension: 'Primary Job',
              left: 'Educate, inform, entertain, or deepen authority',
              right: 'Prompt a specific immediate decision or action',
              takeaway: 'Never force a hard sales pitch into a tutorial.',
            },
            {
              dimension: 'Time Horizon',
              left: 'Compounds trust and organic discovery over months',
              right: 'Converts attention into action right now',
              takeaway: 'Content fills the reservoir; copy channels it.',
            },
            {
              dimension: 'Reader Mindset',
              left: 'Seeking insight, answers, or perspective',
              right: 'Weighing risk, value, alternatives, and next step',
              takeaway: 'Match copy depth to buyer hesitation.',
            },
            {
              dimension: 'Closing Element',
              left: 'Key takeaway, reflection, or soft next read',
              right: 'Clear offer + risk reversal + single friction-free CTA',
              takeaway: 'Ambiguous CTAs kill copy effectiveness.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m4-l1-1',
          question: 'Why must copywriters combine emotional persuasion with rational justification?',
          selfCheckHint:
            'Emotion triggers desire to act; rational facts, mechanisms, and guarantees protect the buyer from regret or external pushback.',
        },
        {
          id: 'kc-c2-m4-l1-2',
          question: 'How does the "Competitor Paste Test" expose a weak Value Proposition or USP?',
          selfCheckHint:
            'If rivals could run your exact headline without changing a word, it states category table stakes rather than a distinct reason to choose you.',
        },
        {
          id: 'kc-c2-m4-l1-3',
          question: 'What is the difference between a product Advantage and a true Human Benefit?',
          selfCheckHint:
            'Advantage explains what the feature does mechanically; Benefit captures the real-life relief, time saved, or emotional payoff.',
        },
      ],
      assignment: {
        id: 'assign-c2-m4-l1',
        title: 'Feature-to-Benefit Ladder & Value Proposition Rewrite',
        instructions:
          'Pick ONE real everyday product you own (e.g., a ceramic mug, a mechanical pencil, a backpack, or a task-manager app). List 4 factual features, translate each through Feature -> Advantage -> Human Moment Benefit, and then write two Value Propositions for it: one weak generic version that fails the Competitor Paste Test, and one sharp, differentiated Value Proposition with a clear target audience and emotional + rational hook.',
        deliverables: [
          '4 complete Feature -> Advantage -> Human Moment Benefit translations',
          'Weak generic Value Proposition + short note explaining why rivals could steal it',
          'Strong differentiated Value Proposition + 2-sentence breakdown of emotional & rational drivers',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Benefit Depth (Human Moments)',
            weight: 35,
            description: 'Do benefits land on vivid lived situations rather than stopping at mechanical advantages?',
          },
          {
            criterion: 'Differentiation & USP Clarity',
            weight: 30,
            description: 'Does the strong Value Proposition pass the Competitor Paste Test cleanly?',
          },
          {
            criterion: 'Emotional + Rational Balance',
            weight: 20,
            description: 'Are both felt desire and logical mechanism represented naturally?',
          },
          {
            criterion: 'Clarity & Conciseness',
            weight: 15,
            description: 'Is the prose crisp, free of clichés, and completely truthful to the item?',
          },
        ],
      },
    },
    {
      slug: 'audience-awareness-market-sophistication-and-ethics',
      lessonNumber: '4.2',
      title: 'Audience Awareness, Market Sophistication, Positioning & Ethical Persuasion',
      estimatedMinutes: 45,
      objectives: [
        'Diagnose prospects using Eugene Schwartz’s 5 Stages of Awareness and 5 Levels of Market Sophistication.',
        'Construct clean product positioning and offers around buyer readiness.',
        'Distinguish ethical persuasion (clarity, truth, alignment) from manipulation.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Most bad copywriting isn’t a word-choice problem, it is a **timing and market-maturity** problem. Writing a discount headline for someone who doesn’t yet realize they have a problem fails just as badly as writing a beginner 101 essay for a jaded buyer who has already tried four competitors.',
            'Here we master Eugene Schwartz’s two foundational diagnostic tools from *Breakthrough Advertising* (1966), Stages of Awareness and Market Sophistication, alongside offer positioning and ethical persuasion.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Before choosing a clever hook or copywriting framework, you need to know *what conversation is already happening in your buyer’s head*. Schwartz’s models keep you from shouting basic promises into saturated categories or pitching complex specs to cold browsers.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'First, diagnose **Awareness** (how close the prospect is to your product):',
          ],
          bullets: [
            'Unaware: Doesn’t recognize the problem yet -> Open with story, surprising insight, or shared identity.',
            'Problem Aware: Feels the frustration, doesn’t know solutions exist -> Open with deep empathy and problem naming.',
            'Solution Aware: Knows solutions exist, doesn’t know *yours* -> Open with desired outcome + your Unique Mechanism.',
            'Product Aware: Knows your brand, not yet sold -> Open with proof, differentiation, and risk removal.',
            'Most Aware: Ready to buy -> Open directly with the offer, terms, and easy CTA.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Second, diagnose **Market Sophistication** (how many competing claims buyers have already heard): in a brand-new Stage 1 market, simple direct claims work ("Automatic expense tracking"). By Stage 3–4, buyers are numb to big claims, so you must explain *how* your mechanism works differently. By Stage 5, exhausted skepticism requires leading with story, worldview, and genuine identification.',
            'Crucially, **desire creation** is widely misunderstood: ethical copywriters do not *invent* fake desires from thin air. As Schwartz noted, copy channels existing human desires, safety, belonging, mastery, ease, status, toward a real, truthful product fit. Manipulation hides downsides, invents fake scarcity, or exploits irrational panic.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Pair **Awareness x Sophistication Diagnosis** with transparent **Offer Construction**:',
          ],
          bullets: [
            'Before drafting, write: "Reader Awareness = [Stage]; Market Sophistication = [Stage]. Therefore my Lead must focus on [Story / Pain / Mechanism / Proof / Offer]."',
            'Offer Construction Check: Great copy cannot rescue a weak offer. Clarify Core Deliverable + Who It Fits + Timeline/Ease + Transparent Price/Terms + Risk Reversal.',
            'The Transparency Ethics Check: "If the customer learns 100% of the truth 30 days after buying, will they feel helped or tricked?"',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four approaches to selling an ergonomics-focused wrist-rest keyboard pad in a saturated (Stage 4) market to Problem-Aware desk workers:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Mismatched Awareness + Stage 1 Claim + Manipulative Urgency',
              copy: 'BUY NOW: 40% OFF THE WORLD’S #1 ERGONOMIC WRIST PAD! ONLY 2 LEFT BEFORE PRICE TRIPLES AT MIDNIGHT!',
              analysis:
                'Treats Problem-Aware browsers as Most-Aware deal hunters, makes an empty Stage 1 superlative claim, and relies on fake scarcity.',
            },
            {
              tier: 'average',
              label: 'Average ,  Right Problem, Generic Sophistication',
              copy: 'Stop Wrist Pain While Typing. Our comfortable memory-foam wrist pad supports your hands during long workdays.',
              analysis:
                'Speaks to Problem-Aware buyers, yet sounds identical to 500 generic foam pads online.',
            },
            {
              tier: 'good',
              label: 'Good ,  Mechanism Differentiation for Stage 3–4 Market',
              copy: 'Soft Foam Wrist Pads Actually Trap Your Wrist Higher Than Your Keys. Our split-angle hardwood rest keeps your palms neutral at keyboard height so tendons glide cleanly without sinking.',
              analysis:
                'Respects market sophistication by explaining *why* standard foam pads fail and introducing a clear physical mechanism.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Awareness Match + Mechanism + Honest Offer Positioning',
              copy: 'If your wrists ache by 4 PM even with a squishy gel pad, the problem might be height, not padding. Plush pads press upward into the carpal tunnel while tilting your knuckles back. GlideRest sits flush at 11mm with low-friction maple bevels that encourage floating posture instead of sinking. Try it on your desk for 30 days, full refund and free return label if your wrists don’t feel lighter.',
              analysis:
                'Hits Problem/Solution-Aware readers immediately, differentiates cleanly in a crowded market with a believable mechanism, avoids medical cure promises, and backs the offer ethically.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Diagnosis prevents costly missteps across campaigns:',
          ],
          scenarios: [
            {
              context: 'Cold Paid Social Ad',
              situation: 'Reaching Unaware or Problem-Aware scrollers.',
              application:
                'Lead with a relatable moment or surprising mechanism ("Why soft wrist pads backfire") rather than a product-aware 20%-off coupon.',
            },
            {
              context: 'Retargeting / Cart Abandonment',
              situation: 'Reaching Product-Aware visitors.',
              application:
                'Skip basic category education; address setup doubts, show real peer proof, and state return/refund terms clearly.',
            },
            {
              context: 'Crowded Agency Niche',
              situation: 'Everyone claims "We grow your revenue."',
              application:
                'Move from Stage 2 exaggerated claims to Stage 4/5 mechanism and narrow positioning ("90-day onboarding copy sprints for developer tools").',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these strategic errors:',
          ],
          bullets: [
            'Writing Stage 1 headlines ("Get Fit Fast!") inside Stage 5 hyper-skeptical industries.',
            'Confusing aggressive pressure tactics with persuasive copywriting.',
            'Trying to pack all five awareness stages into a tiny 40-word ad instead of matching the ad to the traffic temperature.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Execute this 5-step Pre-Copy Market Check:',
          ],
          checklist: [
            'Identify where the reader sits on Schwartz’s 5 Awareness Stages right before seeing your copy.',
            'Check top 5 competitors to gauge Market Sophistication (1 = new claim, 3 = mechanism, 5 = skeptical identity/story).',
            'Choose an opening lead aligned strictly with that diagnosis.',
            'Verify your offer terms and proof match the reader’s risk level.',
            'Run the Ethical Persuasion Check: zero hidden conditions, fake timers, or fabricated urgency.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Check your ability to match leads to awareness and sophistication stages.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Persuasion starts with diagnosis, not adjectives. Match your opening to the buyer’s exact awareness, differentiate through truth and mechanism in crowded markets, and build trust through ethical clarity.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m4-l2-funnel',
          type: 'funnel',
          title: "Schwartz's 5 Stages of Awareness & Copy Lead Strategy",
          caption:
            'How your opening hook must shift as readers move from Unaware to Most Aware.',
          textSummary:
            'Five stages from widest/coldest to closest: Unaware (lead with story/curiosity), Problem Aware (lead with felt pain), Solution Aware (lead with outcome + mechanism), Product Aware (lead with proof + differentiation), Most Aware (lead with offer + CTA).',
          stages: [
            {
              id: 'aw-1',
              label: '1. Unaware',
              audienceState: 'Does not yet recognize a problem or need.',
              goal: 'Earn curiosity via story, identity, or surprising observation.',
              dropOffRisk: 'Pitching a product or discount triggers instant scroll-past.',
            },
            {
              id: 'aw-2',
              label: '2. Problem Aware',
              audienceState: 'Feels the pain, has not explored solutions.',
              goal: 'Validate the friction accurately and name the root cause.',
              dropOffRisk: 'Jargon or premature specs lose empathy.',
            },
            {
              id: 'aw-3',
              label: '3. Solution Aware',
              audienceState: 'Knows desired outcome/category, unaware of your product.',
              goal: 'Show how your Unique Mechanism delivers the outcome better.',
              dropOffRisk: 'Generic claims indistinguishable from rivals.',
            },
            {
              id: 'aw-4',
              label: '4. Product Aware',
              audienceState: 'Knows your product, still comparing or doubting.',
              goal: 'Deliver concrete proof, objection answers, and risk reversal.',
              dropOffRisk: 'Repeating 101 basics bores them.',
            },
            {
              id: 'aw-5',
              label: '5. Most Aware',
              audienceState: 'Ready to buy; waiting for terms or trigger.',
              goal: 'Present the exact offer, price, guarantee, and direct CTA.',
              dropOffRisk: 'Burying the buy button under 1,000 words of story.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m4-l2-1',
          question: 'Why does leading with a "25% Off" headline fail on completely cold Unaware traffic?',
          selfCheckHint:
            'A discount only motivates someone who already wants the category and understands why the product matters.',
        },
        {
          id: 'kc-c2-m4-l2-2',
          question: 'In a Stage 3–4 sophisticated market where buyers have heard every big claim, what should your copy emphasize instead?',
          selfCheckHint:
            'Explain the *Unique Mechanism*, how your solution works differently, paired with concrete proof.',
        },
        {
          id: 'kc-c2-m4-l2-3',
          question: 'Where is the ethical line between persuasion and manipulation in copywriting?',
          selfCheckHint:
            'Persuasion clarifies real fit and removes friction honestly; manipulation fabricates urgency, conceals real drawbacks, or exploits panic.',
        },
      ],
      assignment: {
        id: 'assign-c2-m4-l2',
        title: '5-Stage Awareness Headline & Lead Suite',
        instructions:
          'Choose ONE everyday product or service (e.g., noise-canceling headphones, meal-prep delivery, or an accounting app for freelancers). Write 5 distinct opening hooks + 2-sentence leads, one for each of Schwartz’s 5 Stages of Awareness (Unaware, Problem Aware, Solution Aware, Product Aware, Most Aware). Label each stage and explain in 1 sentence why that lead fits that stage’s psychology.',
        deliverables: [
          '5 clearly labeled Hook + 2-Sentence Lead pairs (Stages 1 through 5)',
          '1-sentence strategic rationale for each stage plus a Market Sophistication diagnosis',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Stage-to-Lead Accuracy',
            weight: 40,
            description: 'Does each lead genuinely fit its exact awareness stage without leaking premature pitches?',
          },
          {
            criterion: 'Differentiation & Mechanism Clarity',
            weight: 25,
            description: 'Do Solution/Product-Aware leads establish concrete differentiation?',
          },
          {
            criterion: 'Ethical Restraint & Credibility',
            weight: 20,
            description: 'Are claims honest, grounded, and free of fake hype?',
          },
          {
            criterion: 'Hook Craft & Clarity',
            weight: 15,
            description: 'Are the headlines sharp, readable, and distinct from one another?',
          },
        ],
      },
    },
    {
      slug: 'proof-objections-risk-reversal-and-ctas',
      lessonNumber: '4.3',
      title: 'Objections, Proof, Risk Reversal, Ethical Urgency, CTAs & Copy Testing',
      estimatedMinutes: 45,
      objectives: [
        'Anticipate and dismantle real buyer objections (price, trust, timing, effort, fit) inside copy.',
        'Use verifiable proof types, clear risk reversal, and honest urgency/scarcity.',
        'Write high-clarity CTAs and design disciplined copy optimization hypotheses.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Even when a reader wants your outcome, an invisible wall stands between "That sounds nice" and clicking "Buy" or "Book": **perceived risk**. Buyers worry they will waste money, look foolish, lose hours migrating, or feel locked into something broken.',
            'In this lesson, you will learn how to surface hidden objections, deploy credible proof, engineer risk reversal, write honest urgency and frictionless CTAs, and approach copy testing methodically.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Weak copywriters react to slow conversions by adding louder promises and exclamation points, which only increases skepticism. Strong copywriters inspect *where hesitation lives* and answer it directly with evidence, fair guarantees, and crystal-clear next steps.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Every purchase hesitation clusters around five core objections: **Value/Price** ("Is this worth it?"), **Trust/Proof** ("Does it actually work for someone like me?"), **Effort/Switching** ("Will setup break my routine?"), **Fit** ("Is my situation too weird?"), and **Timing** ("Why not wait until next quarter?").',
            'Meet those objections with four concrete tools:',
          ],
          bullets: [
            'Layered Proof: Demonstrations (show the product working), Specific Testimonials (named role/context + exact friction solved), Mechanism Logic (why it works), and Credentials/Standards.',
            'Risk Reversal: Free trials without surprise auto-charges, conditional performance guarantees, milestone billing, or no-questions-asked refund windows.',
            'Ethical Urgency & Scarcity: Real cohort seat limits, real seasonal shipping cutoffs, or real cost-of-delay explanations, never evergreen fake countdown timers.',
            'Value-First CTAs: Replace vague commands ("Submit", "Learn More") with clear expectation-setting ("Start 14-Day Free Trial ,  No Card Required", "Download the 5-Page Pricing Guide").',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Because humans feel potential losses more sharply than equivalent gains (loss aversion), reducing perceived downside often moves more buyers than promising another 10% upside. Telling a visitor "You can export all your data in one click if you cancel" quietly removes a massive unspoken fear.',
            'When running **copy testing and optimization**, test meaningful hypotheses, such as shifting from a feature headline to a pain headline or clarifying guarantee terms next to the CTA, rather than obsessing over button color tweaks or inventing fake test results.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **Objection-Proof-Reversal Loop** near every conversion point:',
          ],
          bullets: [
            '1. Name the Hesitation Honestly: "Worried migration will derail your week?"',
            '2. Show Proof/Mechanism: "Our CSV mapper imports contacts in under 10 minutes with a preview check before saving."',
            '3. Reverse the Risk: "Test it with sample data first, or cancel in two clicks."',
            '4. Pair With a Friction-Reducing CTA + Microcopy ("Takes 60 seconds • Cancel anytime").',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four closing sections for an online bookkeeping course priced at $199:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fake Scarcity + Vague Praise + Friction-Heavy CTA',
              copy: 'Thousands of people love this course! HURRY, ONLY 3 SPOTS LEFT BEFORE THE TIMER HITS ZERO! Click Submit to Pay $199 Now!!',
              analysis:
                'Digital courses don’t have "3 spots left", buyers smell the lie immediately. "Click Submit" feels cold, and there is zero risk reversal.',
            },
            {
              tier: 'average',
              label: 'Average ,  Standard Guarantee, Generic CTA',
              copy: 'Enroll in Bookkeeping Basics for $199. Comes with a 30-day money-back guarantee. Buy Now.',
              analysis:
                'Honest and clear, yet misses why beginners hesitate ("What if my country’s tax rules differ?" or "How long does it take?").',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Fit + Clear Risk Reversal + Better CTA',
              copy: 'Built for US & Canadian solo service providers who want clean monthly books in 30 minutes a week. Try Module 1 and download the spreadsheet kit, if it feels too complex within 30 days, email us for a full refund. Enroll Today ($199).',
              analysis:
                'Qualifies fit clearly, specifies weekly time commitment, and shows exactly how the refund works.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Pre-Empts Objections, Real Proof, Frictionless CTA',
              copy: 'Never touched an accounting ledger? That is exactly who we wrote this for. Every lesson uses plain English and downloadable templates, no tax-law jargon, and your receipts stay yours. Join 6 lessons + live Q&A archive for a one-time $199 fee. Test the full toolkit for 30 days; if it doesn’t save you hours before your next quarterly filing, one email gets 100% back. [Get Instant Access ,  $199] (One-time payment • Lifetime updates • 30-day full refund).',
              analysis:
                'Dismantles beginner fear immediately, answers pricing structure ("one-time"), grounds risk reversal in a real milestone, and uses click-trigger microcopy right below the CTA.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'See how proof and CTA engineering apply across assets:',
          ],
          scenarios: [
            {
              context: 'Pricing Page',
              situation: 'Buyers stalling right above the "Start Trial" button.',
              application:
                'Place 1-line click-trigger microcopy directly under the button ("No credit card required • Export data anytime") plus 3 honest objection FAQs.',
            },
            {
              context: 'Lead Magnet Opt-In',
              situation: 'Asking for a work email address.',
              application:
                'Replace "Subscribe for Updates" with "Send Me the 12-Point Copy Audit PDF" and reassure against spam.',
            },
            {
              context: 'Copy Testing Program',
              situation: 'Deciding what to A/B test on a live landing page.',
              application:
                'Form a clear hypothesis ("Replacing vague hero claim with a setup-time reassurance will reduce bounce among cold search visitors") before touching copy.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these conversion killers:',
          ],
          bullets: [
            'Using evergreen resetting countdown timers, modern buyers refresh the page, catch the trick, and lose all trust.',
            'Hiding cancellation or refund conditions in microscopic footnotes.',
            'Stacking five competing CTAs in one section ("Book a Demo", "Read Blog", "Follow Us", "Watch Video").',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step Conversion & Close Checklist before shipping any sales or landing copy:',
          ],
          checklist: [
            'List the top 3 unspoken objections a skeptical buyer has right before clicking.',
            'Verify each major claim is paired with concrete proof (demo, real quote, or transparent logic).',
            'State risk reversal in plain English with zero sneaky traps.',
            'Confirm any urgency/scarcity mentioned is 100% real and verifiable.',
            'Check the CTA text + microcopy: does the user know *exactly* what happens on the next screen?',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your command of objections, proof, risk reversal, and ethical CTAs.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Great closers don’t shout louder, they clear away risk. Name real hesitations openly, prove claims with specific evidence, offer fair risk reversal, keep urgency honest, and guide readers into one unmistakable CTA.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m4-l3-annotated',
          type: 'annotated-example',
          title: 'Anatomy of a High-Trust Close & CTA Block',
          caption:
            'Inspect how objection pre-emption, risk reversal, and click-trigger microcopy reinforce one clear action.',
          textSummary:
            'Annotated CTA block showing four layers: 1. Effort Objection Pre-Emption, 2. Transparent Pricing & Terms, 3. Concrete Risk Reversal, 4. Action-Oriented CTA + Click-Trigger Microcopy.',
          formatLabel: 'Landing Page Close Block',
          subjectOrHeader: 'Conversion Copy Close Architecture',
          segments: [
            {
              id: 'seg-1',
              text: 'Already using spreadsheets for client projects? Import your CSV in under 5 minutes without retyping a single row.',
              annotationLabel: '1. Effort Objection Pre-Emption',
              explanation: 'Addresses the #1 hidden switching fear right before asking for signup.',
              highlight: true,
            },
            {
              id: 'seg-2',
              text: 'Simple $29/month flat team plan, no per-seat surprise charges.',
              annotationLabel: '2. Price Clarity',
              explanation: 'Removes hidden-fee anxiety upfront.',
            },
            {
              id: 'seg-3',
              text: 'Test it on two real client projects for 14 days free; export everything cleanly if you decide not to stay.',
              annotationLabel: '3. Concrete Risk Reversal',
              explanation: 'Turns abstract "free trial" into a safe, reversible test drive.',
              highlight: true,
            },
            {
              id: 'seg-4',
              text: '[Start 14-Day Free Trial] ,  No credit card required • Cancel in 2 clicks.',
              annotationLabel: '4. Specific CTA + Click Trigger',
              explanation: 'States exact next step and kills last-second form hesitation.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m4-l3-1',
          question: 'Why does reducing perceived downside (risk reversal) often lift action more reliably than adding extra hype?',
          selfCheckHint:
            'Consider loss aversion: buyers weigh the pain of making a bad purchase more heavily than a slightly bigger promise.',
        },
        {
          id: 'kc-c2-m4-l3-2',
          question: 'Give two examples of *ethical* urgency versus *manipulative* urgency.',
          selfCheckHint:
            'Compare real cohort capacity or shipping deadlines against resetting fake countdown timers.',
        },
        {
          id: 'kc-c2-m4-l3-3',
          question: 'What is "click-trigger microcopy," and why does it belong directly beside a CTA button?',
          selfCheckHint:
            'Short reassurance lines ("No card needed", "Cancel anytime") neutralize last-second fear right at the click decision.',
        },
      ],
      assignment: {
        id: 'assign-c2-m4-l3',
        title: 'Objection-Handling & High-Trust Close Rewrite',
        instructions:
          'Imagine you are writing the closing conversion section for a $99/year digital archive and research workspace for independent journalists and researchers. List 4 likely buyer objections (covering Price, Trust, Effort/Migration, and Fit). Then write a 150–210 word closing section that pre-empts at least 3 of those objections cleanly, includes specific proof ideas (marked clearly without inventing fake stats), states a concrete risk reversal, and finishes with an explicit CTA + click-trigger microcopy.',
        deliverables: [
          '4 realistic buyer objections mapped by category',
          '150–210 word closing conversion section with risk reversal and CTA + click-trigger line',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Objection Diagnosis & Integration',
            weight: 35,
            description: 'Are real buyer fears addressed naturally inside the flow rather than ignored?',
          },
          {
            criterion: 'Risk Reversal & Ethical Clarity',
            weight: 30,
            description: 'Is the guarantee fair, concrete, and free of fake urgency or fabricated proof?',
          },
          {
            criterion: 'CTA & Click-Trigger Effectiveness',
            weight: 20,
            description: 'Does the button + microcopy set clear expectations and lower last-second friction?',
          },
          {
            criterion: 'Tone & Persuasive Flow',
            weight: 15,
            description: 'Does the copy feel calm, trustworthy, and readable?',
          },
        ],
      },
    },
  ],
};
