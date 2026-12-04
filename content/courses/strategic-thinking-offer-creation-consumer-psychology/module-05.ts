import type { Module } from '../../types.ts';

export const module05: Module = {
  slug: 'consumer-psychology-foundations',
  moduleNumber: 5,
  title: 'Consumer Psychology Foundations',
  description:
    'Understand how real people actually feel, pay attention, remember, and decide. Master human needs vs wants, Self-Determination Theory, cognitive load, mere exposure and associative memory, the affect heuristic, anticipated regret, and social identity, without reducing psychology to cheap manipulation.',
  simulation: {
    id: 'sim-m5-consumer-detective',
    title: 'The Consumer Detective',
    personaRole: 'Consumer Behaviour Analyst',
    scenarioBrief:
      'A direct-to-consumer smart home posture sensor ("AlignPatch", $199) had strong pre-launch hype on tech blogs, yet once launched, 72% of visitors spend under 25 seconds on the page, and buyers who DO purchase frequently return it within 21 days saying "I stopped wearing it." You receive behavioural clues about two buyer profiles.',
    constraints: [
      'Separate stated rational reasons from underlying emotional, identity, and cognitive-load factors.',
      'Do NOT invent unverified neuroscience claims.',
      'Use Self-Determination Theory, Cognitive Load, Memory/Familiarity, and Identity principles accurately.',
    ],
    stages: [
      {
        id: 'sim-m5-stage-1',
        stageTitle: 'Stage 1: Decoding Attention, Cognitive Load & Identity Friction',
        situation:
          'Clue 1: The product page opens with 9 technical sensor diagrams ("6-axis MEMS gyroscopic calibration"), 14 bullet specs, and a photo of someone wearing a visible plastic strap over a work shirt in an office.',
        prompt:
          'Diagnose why visitors bounce in 25 seconds using Selective Attention, Cognitive Load, Perceptual Filtering, and Social/Aspirational Identity.',
        selfCheckPoints: [
          'Did you link the 9 sensor specs to high extraneous cognitive load and weak perceived relevance?',
          'Did you identify the social/identity friction of wearing a visible posture strap in front of coworkers?',
        ],
        debriefNote:
          'Visitors filter out heavy technical jargon unless it connects immediately to felt relief or aspiration. Worse, showing an awkward visible medical-looking strap triggers social self-consciousness ("Do I look broken at the office?").',
      },
      {
        id: 'sim-m5-stage-2',
        stageTitle: 'Stage 2: Intrinsic vs Extrinsic Motivation & Post-Purchase Abandonment',
        situation:
          'Clue 2: Buyers who returned AlignPatch wrote: "It buzzed at me every time I slouched during Zoom calls and felt like a nagging parent, plus I kept forgetting to charge it."',
        prompt:
          'Explain why AlignPatch triggers post-purchase abandonment using Self-Determination Theory (Autonomy, Competence, Relatedness), Pain Avoidance, and Habit/Effort psychology.',
        selfCheckPoints: [
          'Did you explain how constant buzzing violates Autonomy (feels controlling rather than empowering)?',
          'Did you note how daily nagging without positive Competence feedback turns the product into an emotional punishment?',
        ],
        debriefNote:
          'Extrinsic nagging ("buzz every time you slouch") undermines autonomy and makes users feel incompetent or annoyed. Sustainable adoption requires supporting autonomy (user-chosen quiet hours/goals) and small competence wins.',
      },
      {
        id: 'sim-m5-stage-3',
        stageTitle: 'Stage 3: Redesigning Message, Trust & Habit Fit',
        situation:
          'The founder asks how to reposition both the landing page and the first-14-day experience for desk workers suffering afternoon neck stiffness.',
        prompt:
          'Propose 3 concrete changes grounded in Consumer Psychology: (1) Attention & Framing, (2) Emotional Relief & Identity, and (3) Intrinsic Motivation / Autonomy.',
        selfCheckPoints: [
          'Did you align the page framing with immediate felt outcomes ("3 PM neck relief without visible braces")?',
          'Did you protect user autonomy and reduce cognitive load rather than adding hype?',
        ],
        debriefNote:
          'Lowering cognitive load on the page, shifting social identity from "patient in a strap" to "discreet under-collar ergonomic edge," and letting users pick gentle 20-minute focus sessions transforms psychology from friction into fit.',
      },
    ],
  },
  lessons: [
    {
      slug: 'human-needs-wants-and-self-determination-motivation',
      lessonNumber: '5.1',
      title: 'Human Needs, Wants & Self-Determination Motivation',
      estimatedMinutes: 35,
      objectives: [
        'Distinguish fundamental human needs from culturally shaped wants.',
        'Apply Self-Determination Theory (Autonomy, Competence, Relatedness) to buyer motivation and product adoption.',
        'Map key motivational drivers, pain avoidance, pleasure seeking, security, status, belonging, convenience, control, and achievement, honestly.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'People do not wake up wanting software subscriptions, coaching calls, or insulated water bottles. They wake up driven by underlying human needs and motives, relief from anxiety, feeling capable, staying safe, gaining convenience, protecting status, or belonging to a group.',
            'In this lesson, you will learn the crucial difference between needs and wants, intrinsic versus extrinsic motivation, and Self-Determination Theory (SDT), one of the strongest empirically grounded motivation frameworks in psychology.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When you design offers only around surface features ("12 templates + 4 calls"), you miss the deeper motivational engine pushing the customer toward action, or pulling them away. Worse, offers built solely on external pressure or hype often suffer high refunds and poor completion because buyers never felt autonomous ownership.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Build your motivational vocabulary cleanly:'],
          bullets: [
            'Needs vs Wants: Needs are underlying human states required for safety, health, belonging, autonomy, or progress; Wants are the specific products, brands, or experiences people choose to satisfy those needs (a student needs reliable transport, and wants a sleek e-scooter or used sedan).',
            'Intrinsic vs Extrinsic Motivation: Intrinsic motivation comes from doing something because it is personally meaningful, interesting, or satisfying; Extrinsic motivation comes from external rewards, deadlines, praise, or avoiding penalties.',
            'Pain Avoidance vs Pleasure Seeking: Moving away from threat, embarrassment, loss, or friction often triggers faster urgency than chasing abstract upside, though aspiration sustains long-term desire.',
            'Core Commercial Motives: Identity, Belonging, Status, Security, Convenience, Control, and Achievement, each shapes how buyers judge value.',
            'Self-Determination Theory (SDT, developed by Edward Deci and Richard Ryan): Empirical psychological theory identifying three basic psychological needs that fuel sustained motivation and wellbeing, Autonomy (feeling self-directed, not coerced), Competence (feeling capable and effective), and Relatedness (feeling connected to others).',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Motivation acts like an energy budget. First, an uncomfortable gap or aspirational goal creates tension (Pain Avoidance or Pleasure Seeking). Next, the customer evaluates whether a solution restores Control, Convenience, Status, or Security without threatening Autonomy.',
            'Once they buy, Self-Determination Theory explains whether they actually stick with the product or course: if onboarding makes them feel overwhelmed (low Competence), bossed around (low Autonomy), or isolated (low Relatedness), motivation collapses and churn follows.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Pop marketing often quotes Maslow’s Hierarchy of Needs as a rigid step-by-step pyramid ("you must satisfy all physical needs before status"). Modern psychological research recognises that Maslow’s broad categories capture real human motives, yet people do NOT march strictly up a rigid ladder, someone struggling financially may still spend heavily on belonging or status.',
            'Self-Determination Theory offers much stronger practical guidance for offer creators: never strip away the buyer’s sense of Autonomy with manipulative pressure, and engineer fast Competence milestones so they feel smart for choosing you.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Self-Determination Theory (SDT): Autonomy + Competence + Relatedness -> Internalised, durable engagement.',
            '2) The Need-to-Want Translation Map: Underlying Need (e.g., Control & Security) -> Triggering Goal ("Stop missing invoice follow-ups") -> Specific Want ("Automated payment reminder tool").',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Needs, wants, and SDT across four contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'A teenager refuses to clean their room when nagged hourly, yet reorganises their desk on Saturday to set up gaming gear.',
              application:
                'Nagging crushes Autonomy; arranging their own setup taps Autonomy and Competence.',
            },
            {
              context: 'Consumer Example',
              situation: 'Why buyers pay $180 for premium running shoes instead of $40 basic sneakers.',
              application:
                'Basic need = foot protection. Specific wants combine injury-avoidance security, achievement goals, and athletic identity.',
            },
            {
              context: 'Business Example',
              situation: 'A financial planning app improves 90-day retention by shifting from scolding red alerts ("You overspent again!") to guided choices.',
              application:
                'Scolding harms Competence and Autonomy; giving three user-selectable budget adjustments restores control and self-efficacy.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An enterprise software rollout fails despite mandatory CEO approval.',
              application:
                'Frontline managers resisted because top-down mandates removed Autonomy and made experienced staff feel clumsy (low Competence). Co-designing pilot workflows with team leads (Relatedness + Autonomy) fixes adoption.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Comparing motivational framing in a B2B cohort coaching offer:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Coercive Extrinsic Pressure)',
              copy: '"If you don’t join our strict 12-week boot camp and follow every rule verbatim, you’ll stay broke forever."',
              analysis:
                'Relies on shame and rigid control, undermining Autonomy and attracting fearful buyers who resent the programme.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Pleasure Promise)',
              copy: '"Achieve your business goals and grow faster with our community and weekly templates."',
              analysis:
                'Pleasant words, yet fails to name specific pain relief, convenience, or how the customer builds competence.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (SDT-Aligned + Clear Need/Want Bridge)',
              copy: '"Choose the track that fits your weekly schedule (Autonomy), ship one vetted offer asset each Friday with step-by-step feedback (Competence), alongside 12 peer founders solving the same bottlenecks (Relatedness)."',
              analysis:
                'Directly addresses control, capability, and belonging while grounding the want in real weekly relief.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Audit your offer across two questions: (1) Which two deep motives drive this purchase most strongly (Security, Convenience, Control, Status, Belonging, Achievement)? (2) Where in our sales or onboarding flow do we accidentally make the buyer feel controlled, stupid, or alone?',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these motivational blind spots:'],
          bullets: [
            'Treating Maslow’s pyramid as a strict sequential law rather than a loose taxonomy.',
            'Confusing the product format (the "want") with the underlying motivation (the "need").',
            'Using heavy extrinsic rewards/punishments that crowd out long-term intrinsic engagement.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The SDT & Motive Alignment Check:'],
          checklist: [
            '1. Name the surface Want (product/service) and the deeper Need (security, control, status, belonging, etc.).',
            '2. Identify whether Pain Avoidance (urgency) or Pleasure Seeking (aspiration) triggers the search.',
            '3. Check Autonomy: Does the buyer feel empowered to choose and adapt?',
            '4. Check Competence: Can the user score a credible win quickly?',
            '5. Check Relatedness: Does peer or advisor connection reinforce trust without pressure?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Review your understanding of human needs, wants, and SDT:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Products satisfy wants; offers succeed when they speak to deeper human needs while protecting the buyer’s autonomy, competence, and sense of connection.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-5-1-sdt-model',
          type: 'framework-diagram',
          title: 'Self-Determination Theory in Offer & Product Design',
          caption: 'Deci & Ryan’s three basic psychological needs applied to buying and post-purchase retention.',
          textSummary:
            'Three-pillar framework diagram covering Autonomy, Competence, and Relatedness with strategic prompt questions and commercial examples.',
          frameworkName: 'Self-Determination Theory (Deci & Ryan)',
          layout: 'pillars',
          parts: [
            {
              id: 'sdt-auto',
              code: 'A',
              label: 'Autonomy',
              purpose: 'Buyers want to feel in control of choices, pace, and trade-offs, not pressured or trapped.',
              promptQuestion: 'Where can we offer clear options and exit freedom instead of rigid lock-in?',
              example: 'Modular tiers, transparent cancellation, and adaptable implementation tracks.',
            },
            {
              id: 'sdt-comp',
              code: 'C',
              label: 'Competence',
              purpose: 'People stick with tools and offers that make them feel capable and progressing.',
              promptQuestion: 'How do we engineer a clear early win without overwhelming jargon?',
              example: 'Guided Day-1 checklist and clear progress feedback rather than a 90-page manual.',
            },
            {
              id: 'sdt-rel',
              code: 'R',
              label: 'Relatedness',
              purpose: 'Trust deepens when buyers feel understood by credible peers or advisors.',
              promptQuestion: 'How do we signal genuine human understanding rather than cold transactions?',
              example: 'Peer case benchmarks and responsive human onboarding checkpoints.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-1-1',
          question: 'What is the difference between a customer’s underlying need and their surface want?',
          selfCheckHint: 'Think about general psychological/functional drivers vs specific product choices.',
        },
        {
          id: 'kc-5-1-2',
          question: 'Name the three psychological needs in Self-Determination Theory.',
          selfCheckHint: 'Control over choices, feeling capable, and meaningful connection.',
        },
        {
          id: 'kc-5-1-3',
          question: 'Why is treating Maslow’s Hierarchy as a rigid ladder an oversimplification?',
          selfCheckHint: 'Consider whether people pursue belonging or status even when lower-tier needs are imperfect.',
        },
      ],
      assignment: {
        id: 'assign-5-1',
        title: 'Motivational & SDT Audit of a Real Offer',
        instructions:
          'Pick a product, SaaS tool, or service you have used or observed. Analyse the needs, wants, and SDT motivational mechanics driving both purchase and post-purchase retention.',
        deliverables: [
          '1) Need-vs-Want breakdown (surface want + at least 3 underlying human motives).',
          '2) Evaluation of Pain Avoidance vs Pleasure Seeking triggers at the moment of purchase.',
          '3) SDT Audit scoring how well the product supports or undermines Autonomy, Competence, and Relatedness.',
          '4) Two concrete offer or onboarding improvements to raise intrinsic motivation.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Need vs Want Precision',
            weight: 25,
            description: 'Cleanly separates product attributes from deeper human drivers.',
          },
          {
            criterion: 'SDT Application Accuracy',
            weight: 35,
            description: 'Applies Autonomy, Competence, and Relatedness accurately without buzzword misuse.',
          },
          {
            criterion: 'Post-Purchase Insight',
            weight: 20,
            description: 'Connects motivational friction to retention or abandonment.',
          },
          {
            criterion: 'Practical Redesign Quality',
            weight: 20,
            description: 'Proposes realistic, non-manipulative improvements.',
          },
        ],
      },
    },
    {
      slug: 'perception-attention-cognitive-load-and-memory',
      lessonNumber: '5.2',
      title: 'Perception, Attention, Cognitive Load & Memory',
      estimatedMinutes: 40,
      objectives: [
        'Explain selective attention, selective perception, perceptual filtering, first impressions, priming, framing, and context effects.',
        'Manage Cognitive Load Theory (intrinsic, extraneous, germane) to increase perceived value and reduce perceived effort.',
        'Apply working vs long-term memory, recognition vs recall, mere exposure, associative/emotional memory, and learning reinforcement responsibly.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Before anyone evaluates your logic or pricing, their brain filters out 99% of the noise around them. What gets through depends on selective attention, context, cognitive load (how hard something feels to process), and memory.',
            'In this lesson, you will learn how perception shapes perceived value, quality, risk, and effort, and how memory determines whether buyers recognise and trust your offer when they are ready to act.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'You can build an objectively superior product and still lose to an average competitor if your offer forces too much mental effort to understand. High cognitive load feels like high risk: when confused, the human brain defaults to postponing the choice.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Understand how buyers filter, process, and store offer information:'],
          bullets: [
            'Selective Attention & Perceptual Filtering: People notice stimuli tied to current goals, threats, or personal relevance while tuning out generic noise ("banner blindness").',
            'Selective Perception: People interpret new claims through existing beliefs and expectations.',
            'First Impressions, Priming, Framing & Context Effects: Early cues shape how subsequent details are interpreted; surrounding context alters perceived quality or fairness (a $4 coffee feels cheap in an airport and pricey at a gas station).',
            'Perceived Value, Quality, Risk & Effort: Value is judged subjectively, clarity and presentation shape perceived quality, risk, and effort before actual use.',
            'Cognitive Load Theory (John Sweller): Working memory has strict capacity limits. Intrinsic load = inherent complexity of the topic; Extraneous load = unnecessary clutter, jargon, and confusing layout; Germane load = useful mental effort that builds understanding.',
            'Working vs Long-Term Memory; Recognition vs Recall: Working memory holds only a handful of chunks briefly; Recognition (spotting a familiar name/cue) is far easier than unprompted Recall.',
            'Familiarity & Mere Exposure Effect (Robert Zajonc): Repeated neutral/positive exposure increases familiarity and fluency, often lifting liking, though overexposure or annoying ads reverse it.',
            'Associative & Emotional Memory; Learning & Reinforcement: Memory links brands/offers to feelings and cues; positive early reinforcement strengthens repeat habits.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Information processing moves through a narrow bottleneck: Attention -> Working Memory (tiny capacity) -> Meaning/Perception -> Long-Term Associative Memory.',
            'If a landing page or sales call dumps 18 features, 5 pricing footnotes, and vague buzzwords at once, working memory overflows (extraneous cognitive load). Buyers do not think "I need to study harder", they feel a vague sense of friction and click away.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Psychologists refer to processing fluency: information that is easy to read, well-structured, and visually clear feels more trustworthy and less risky than dense, awkward text. Note the limit: priming effects in classic lab studies have mixed replication strength and are far weaker than pop books claim, so never rely on subtle "magic priming words." Focus instead on unmistakable clarity, honest context, and low extraneous load.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Cognitive Load Audit: Strip Extraneous Load (jargon, clutter, tiny fonts, 9-column pricing tables) | Chunk Intrinsic Complexity (3 clear steps instead of 14) | Support Germane Understanding (visual diagrams, concrete worked examples).',
            '2) The 4-Perceptions Balance: Perceived Value vs (Perceived Price + Perceived Risk + Perceived Effort).',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Perception, cognitive load, and memory across four contexts:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'A restaurant menu with 140 unorganised items vs a focused 18-item menu grouped cleanly.',
              application:
                'The 140-item menu spikes extraneous cognitive load and anxiety; the clean 3-section menu feels higher quality and speeds confident ordering.',
            },
            {
              context: 'Consumer Example',
              situation: 'Repeatedly seeing a local bakery’s clean, consistent signage on your morning walk (Mere Exposure + Recognition).',
              application:
                'When you suddenly need pastries for Saturday guests, recognition makes that bakery feel safer and more familiar than an unknown shop online.',
            },
            {
              context: 'Business Example',
              situation: 'A B2B software pricing page displays 4 plans × 28 feature rows with cryptic icons.',
              application:
                'Collapsing the table into 3 clearly named plans ("Solo," "Growing Team," "Compliance") with 5 plain-English differences cuts cognitive load and lifts self-selection.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A healthcare diagnostics provider rewrites patient preparation instructions.',
              application:
                'Chunking a dense 4-page legalistic PDF into a 3-step visual timeline ("Night Before," "Morning Of," "At Arrival") reduces missed prep rules and appointment cancellations.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare high-load vs low-load offer communication:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Extraneous Load Overload)',
              copy: '"Our synergised omnichannel attribution engine leverages proprietary multi-touch deterministic-probabilistic telemetry across 14 sub-modules starting at $499 + tiered API overages."',
              analysis:
                'Crammed with jargon and unclear pricing; overflows working memory and spikes perceived effort and risk.',
            },
            {
              tier: 'average',
              label: 'Average Application (Clean Words, Weak Context)',
              copy: '"Simple marketing analytics for growing teams. Includes dashboards, reports, and integrations. Plans start at $499/month."',
              analysis:
                'Readable, yet fails selective attention, doesn’t anchor context or distinguish why it matters.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Low Load + High Fluency + Clear Context)',
              copy: '"See which ads actually bring profitable customers, in one 5-minute weekly view. Connect Shopify and Meta in 2 clicks. Flat $499/month, zero per-seat surprises."',
              analysis:
                'Passes perceptual filtering with a concrete goal, chunks complexity, lowers perceived effort, and anchors clean simplicity.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Run the "5-Second Stranger Test" on your offer page or proposal summary: show it for 5 seconds to someone unfamiliar with your business, hide it, and ask: (1) Who is this for? (2) What problem does it solve? (3) What do I do next? If they hesitate, extraneous cognitive load is stealing your conversions.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these perceptual and memory traps:'],
          bullets: [
            'Showing off every technical detail to prove smartness, which actually spikes perceived effort.',
            'Over-relying on pop-science priming gimmicks instead of structural clarity.',
            'Changing brand visuals, names, and core phrasing every quarter, destroying mere exposure and recognition memory.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Cognitive Load & Perception Checklist:'],
          checklist: [
            '1. Pass Selective Attention: Call out the specific audience pain or goal in the first line.',
            '2. Cut Extraneous Load: Replace insider jargon with concrete plain English.',
            '3. Chunk into 3s: Group steps, tiers, and deliverables into digestible 3–4 item chunks.',
            '4. Support Recognition: Use consistent naming, visual anchors, and concrete examples.',
            '5. Check Perceived Effort: Make the next step visibly quick and low-friction.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Test your mastery of perception, cognitive load, and memory:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Confusion kills conversion long before price does. Respecting working-memory limits, speaking in concrete familiar cues, and repeating a consistent core message builds effortless recognition and trust.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-5-2-cognitive-load',
          type: 'process-diagram',
          title: 'How Buyers Process an Offer (Attention → Memory → Evaluation)',
          caption: 'Where extraneous cognitive load and unclear framing drop buyers before rational evaluation even starts.',
          textSummary:
            'Four-stage perceptual pipeline: Selective Attention Filter -> Working Memory Bottleneck (Cognitive Load check) -> Perceived Value vs Effort/Risk -> Long-Term Recognition & Recall.',
          stages: [
            {
              id: 'p-att',
              title: '1. Selective Attention',
              summary: 'Brain asks in ~2 seconds: "Is this relevant to my active goal or threat?"',
              inputs: ['Headline/context cue'],
              outputs: ['Ignore OR engage'],
            },
            {
              id: 'p-wm',
              title: '2. Working Memory Filter',
              summary: 'Limited capacity weighs Intrinsic + Extraneous cognitive load.',
              inputs: ['Structure, clarity, jargon level'],
              outputs: ['Fluency OR confusion exit'],
            },
            {
              id: 'p-eval',
              title: '3. Subjective Perception',
              summary: 'Weights Perceived Value against Perceived Price, Risk, and Effort.',
              inputs: ['Context, framing, proof'],
              outputs: ['Action readiness OR hesitation'],
            },
            {
              id: 'p-mem',
              title: '4. Associative Memory',
              summary: 'Stores simple memorable hooks and emotional tone for future recognition.',
              inputs: ['Consistent cues & experience'],
              outputs: ['Recall & brand familiarity'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-2-1',
          question: 'What is the difference between intrinsic cognitive load and extraneous cognitive load in an offer presentation?',
          selfCheckHint: 'Compare the natural complexity of the topic vs avoidable clutter and jargon.',
        },
        {
          id: 'kc-5-2-2',
          question: 'Why is recognition easier for buyers than unprompted recall, and how should that shape brand consistency?',
          selfCheckHint: 'Think about keeping core positioning phrases and visual cues stable.',
        },
        {
          id: 'kc-5-2-3',
          question: 'How does high cognitive load affect perceived risk?',
          selfCheckHint: 'Consider what the brain feels when something takes too much mental effort to parse.',
        },
      ],
      assignment: {
        id: 'assign-5-2',
        title: 'Cognitive Load & Perceptual Fluency Overhaul',
        instructions:
          'Find a real, overly dense pricing page, B2B proposal summary, or service brochure (include its original text or faithful summary). Audit its cognitive load and perceptual friction, then rewrite it for high fluency.',
        deliverables: [
          '1) Original copy/structure summary and diagnosis of Extraneous Load, Perceptual Filters, and Perceived Effort issues.',
          '2) Rewritten version chunked into plain-English blocks with clear visual hierarchy.',
          '3) Explanation of how your rewrite improves Recognition, Framing, and Perceived Value without dumbing down substance.',
        ],
        minWords: 300,
        rubric: [
          {
            criterion: 'Cognitive Load Diagnosis',
            weight: 30,
            description: 'Accurately separates intrinsic complexity from avoidable extraneous clutter.',
          },
          {
            criterion: 'Rewrite Clarity & Fluency',
            weight: 35,
            description: 'Produces noticeably simpler, sharper, low-effort communication without losing depth.',
          },
          {
            criterion: 'Perceptual & Memory Alignment',
            weight: 20,
            description: 'Applies framing, context, and chunking deliberately.',
          },
          {
            criterion: 'Epistemic Honesty',
            weight: 15,
            description: 'Avoids unsupported priming claims or hype.',
          },
        ],
      },
    },
    {
      slug: 'emotion-identity-and-social-influence-in-buying',
      lessonNumber: '5.3',
      title: 'Emotion, Identity & Social Influence in Buying Decisions',
      estimatedMinutes: 40,
      objectives: [
        'Explain how emotional decision-making, the affect heuristic, anticipated regret, fear, hope, anxiety, desire, and rational justification interact.',
        'Apply social identity, self-image, aspirational identity, and status signalling responsibly.',
        'Understand social proof, authority, reciprocity, commitment/consistency, social conformity, in-group/out-group effects, and social comparison.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Buyers rarely evaluate spreadsheets in an emotional vacuum. Emotions, hope, relief, anxiety, excitement, anticipated regret, guide what we pay attention to and what feels safe, while rational evaluation checks whether the move makes sense and can be defended to ourselves or a boss.',
            'At the same time, humans are deeply social creatures: our self-image, peer group, status signals, and social proof quietly steer what feels normal, credible, or embarrassing.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'If your offer speaks only to dry rational ROI while ignoring fear of looking foolish (anticipated regret) or identity mismatch ("tools like that are for corporate stiffs, not founders like me"), buyers will nod politely and still say no. Understanding emotional and social drivers lets you remove unspoken resistance ethically.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Explore the emotional and social landscape of buying:'],
          bullets: [
            'Emotional Decision-Making & Rational Evaluation: Rather than an oversimplified war of "emotion vs logic," emotion often signals salience and risk (via the Affect Heuristic, judging value/risk by immediate gut feeling), while analytical thought justifies and stress-tests the choice.',
            'Anticipated Regret: Fear of looking back after buying (or not buying) and wishing you had acted differently, one of the strongest brakes on high-stakes decisions.',
            'Fear, Anxiety, Hope, Excitement, Desire & Trust: Anxiety freezes action; hope and desire pull forward; trust lowers threat enough for evaluation to continue.',
            'Emotional Attachment & Ownership: Feeling personally invested in a custom configuration, plan, or identity community raises perceived value.',
            'Social Identity, Self-Image & Aspirational Identity: People choose offers that match who they believe they are, or who they aspire to become, and reject offers that conflict with their tribe.',
            'Status Signalling, Social Comparison & In-Group/Out-Group Effects: Signals of competence, taste, or belonging matter as much in B2B software or professional education as in luxury goods.',
            'Core Social Influence Levers (as documented in social psychology, e.g., Robert Cialdini’s synthesis): Social Proof, Authority, Reciprocity, Commitment & Consistency, and Social Conformity.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Imagine a B2B VP considering a $30,000 software switch. Rationally, the ROI sheet looks great. Emotionally, she feels Anticipated Regret ("What if migration fails and my team blames me?") and Social Identity tension ("Our engineering team prides itself on building in-house").',
            'Effective offer strategy respects both layers: it gives her emotional reassurance (peer social proof from similar VPs, low-risk pilot scope, transparent exit) AND crisp rational justification (payback numbers she can take to the CFO).',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Beware the shallow marketing cliché "People buy 100% on emotion and justify with logic." In high-involvement purchases (B2B contracts, healthcare, homes), both emotional appraisal and analytical verification run in parallel and constrain each other: strong emotion cannot rescue terrible unit economics for long, and airtight spreadsheets fail if anxiety or social risk stays unresolved.',
            'Ethically, never manufacture panic or exploit fragile insecurities; instead, clarify real stakes and reduce legitimate anxiety.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            '1) Dual-Lens Buyer Alignment: Map every offer across Emotional/Identity Fit (What do they hope to feel? What regret do they fear? What identity does this reinforce?) AND Rational Justification (What numbers, deliverables, and proof defend the choice?).',
            '2) The Relevant Social Proof Rule: Generic praise ("Great service! ,  John") carries weak weight; high-similarity proof ("How a 14-person clinic just like yours cut no-shows in 30 days") reduces social and performance risk.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Emotion, identity, and social influence across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Choosing a busy neighbourhood restaurant over an empty one next door.',
              application:
                'Social proof + affect heuristic signal safety and low regret risk without needing to inspect the kitchen.',
            },
            {
              context: 'Consumer Example',
              situation: 'Buying sustainable running apparel from a niche brand vs a generic discount store.',
              application:
                'Reinforces aspirational identity ("disciplined, environmentally conscious runner") and in-group belonging at weekend run clubs.',
            },
            {
              context: 'Business Example',
              situation: 'A fractional CFO targets bootstrapped agency founders instead of "venture-backed startups."',
              application:
                'Matches the founder’s self-image ("profit-first, self-funded operator") and eliminates status friction.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An enterprise AI compliance vendor lowers buyer anticipated regret during a cautious board cycle.',
              application:
                'Pairs verified peer authority (case study from a regulated peer firm) with a 30-day sandbox audit so the champion never risks career credibility on an unverified rollout.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare manipulative vs balanced emotional/identity design:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Fear-Mongering & Fake Authority)',
              copy: '"Doctors are hiding this secret! Buy tonight before your competitors crush you, 99% of businesses fail without our system!"',
              analysis:
                'Fabricates panic, invents vague authority, and insults buyer intelligence, killing credibility among thoughtful customers.',
            },
            {
              tier: 'average',
              label: 'Average Application (Pure Feature Logic, Zero Identity)',
              copy: '"Our project platform includes Gantt charts, 14 API webhooks, and role-based permissions."',
              analysis:
                'Gives dry facts, yet leaves emotional relief, anticipated regret, and peer relevance untouched.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Identity + Regret Relief + Evidence)',
              copy: '"Built for operations leads tired of chasing status updates across 4 spreadsheets. Start with one active project in 15 minutes, no company-wide migration required, backed by 3 audited client rollouts."',
              analysis:
                'Speaks directly to operational identity, removes anticipated regret of a messy rollout, and anchors in relevant proof.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'For your next offer, interview or review notes to identify the buyer’s exact "Monday Morning Regret", the fear keeping them hesitant, and the "Proud Peer Story", how they want to explain this purchase to a colleague or partner.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these traps:'],
          bullets: [
            'Treating social proof as slapping 20 mismatched logos on a page instead of matching the buyer’s identity and risk profile.',
            'Manipulating anxiety instead of offering genuine clarity and protection.',
            'Ignoring status and in-group norms, especially when asking professionals to adopt something that looks amateurish to peers.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Emotion, Identity & Social Calibration Checklist:'],
          checklist: [
            '1. Affect & Emotion Check: What anxiety blocks action, and what realistic hope drives it?',
            '2. Anticipated Regret Check: What is the buyer afraid will go wrong after paying?',
            '3. Identity Fit Check: Does this align with their self-image and aspirational identity?',
            '4. Social Proof Match: Are testimonials/cases from people clearly similar to the buyer?',
            '5. Rational Defence Check: Can the buyer explain the ROI or practical logic in two sentences?',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your grasp of emotion, identity, and social influence:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'People do not leave their emotions, identities, or peer awareness at the door when they buy. Offers convert cleanly when emotional safety, aspirational identity, peer proof, and sound rational logic reinforce one another.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-5-3-emotion-logic-balance',
          type: 'concept-map',
          title: 'How Emotion, Identity, Social Proof & Logic Co-Drive Decisions',
          caption: 'Buying decisions integrate affective signals, identity alignment, social validation, and rational justification.',
          textSummary:
            'Concept map linking Affect Heuristic & Hope/Anxiety, Anticipated Regret, Social Identity & Status Signalling, Peer Social Proof/Authority, and Rational ROI Defence toward Confident Purchase.',
          concepts: [
            { id: 'affect', label: 'Affect & Emotion', summary: 'Hope, anxiety, urgency, and felt safety' },
            { id: 'regret', label: 'Anticipated Regret', summary: 'Fear of wasting money or looking foolish' },
            { id: 'identity', label: 'Social Identity', summary: 'Self-image, aspirational tribe & status signals' },
            { id: 'social', label: 'Social Proof & Authority', summary: 'Relevant peers & credible expertise' },
            { id: 'logic', label: 'Rational Defence', summary: 'ROI, scope clarity, and verifiable terms' },
            { id: 'buy', label: 'Confident Purchase', summary: 'High conviction with low post-purchase regret' },
          ],
          links: [
            { from: 'affect', to: 'buy', relationship: 'creates initial pull or pause' },
            { from: 'regret', to: 'buy', relationship: 'blocks action unless mitigated' },
            { from: 'identity', to: 'affect', relationship: 'shapes pride or resistance' },
            { from: 'social', to: 'regret', relationship: 'reduces perceived uncertainty' },
            { from: 'logic', to: 'buy', relationship: 'justifies choice to self & stakeholders' },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-5-3-1',
          question: 'Why is "people buy 100% on emotion and never use logic" an oversimplification?',
          selfCheckHint: 'Consider how emotional appraisal and analytical verification interact in significant purchases.',
        },
        {
          id: 'kc-5-3-2',
          question: 'How does Anticipated Regret affect a prospect even when they agree your product looks useful?',
          selfCheckHint: 'Think about downside fears, wasting budget, failing implementation, or peer embarrassment.',
        },
        {
          id: 'kc-5-3-3',
          question: 'What makes a testimonial or case study genuinely persuasive to a skeptical buyer?',
          selfCheckHint: 'Think similarity of situation, specific outcome, and credible context rather than hype.',
        },
      ],
      assignment: {
        id: 'assign-5-3',
        title: 'Emotional, Identity & Social Proof Resistance Audit',
        instructions:
          'Analyse a high-consideration purchase (e.g., B2B software, elective healthcare, executive coaching, or home renovation). Map the emotional, identity, and social forces acting on the buyer, then design an ethical proof strategy.',
        deliverables: [
          '1) Map of Hope/Desire vs Anxiety/Anticipated Regret at the decision point.',
          '2) Social Identity & Status analysis: what reinforces pride vs triggers silent embarrassment?',
          '3) Critique of 2 generic proof tactics in that industry + design of 2 high-similarity, evidence-backed trust signals.',
          '4) Two-sentence rational defence script a buyer could share with a spouse or CFO.',
        ],
        minWords: 310,
        rubric: [
          {
            criterion: 'Psychological Depth',
            weight: 30,
            description: 'Accurately traces affect, regret, and identity without pop-psych clichés.',
          },
          {
            criterion: 'Social Proof Relevance',
            weight: 25,
            description: 'Designs specific, high-similarity evidence rather than generic praise.',
          },
          {
            criterion: 'Integration of Emotion & Logic',
            weight: 25,
            description: 'Connects emotional safety smoothly with rational defensibility.',
          },
          {
            criterion: 'Ethical Guardrails',
            weight: 20,
            description: 'Avoids fear-mongering, fabricated urgency, or deceptive claims.',
          },
        ],
      },
    },
  ],
};
