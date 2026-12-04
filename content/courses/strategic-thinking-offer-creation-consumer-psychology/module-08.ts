import type { Module } from '../../types.ts';

export const module08: Module = {
  slug: 'trust-perceived-risk-and-purchase-resistance',
  moduleNumber: 8,
  title: 'Trust, Perceived Risk & Purchase Resistance',
  description:
    'Learn how trust actually forms through verifiable evidence rather than hollow claims, systematically shrink all five dimensions of perceived risk (financial, performance, social, psychological, privacy), and diagnose the true hidden objections behind polite buyer excuses.',
  simulation: {
    id: 'sim-m8-skeptical-customer',
    title: 'The Skeptical Customer',
    personaRole: 'Advisory & Conversion Strategist',
    scenarioBrief:
      'You are advising a boutique B2B AI automation consultancy pitching a $6,500 "Customer Support Triage & Knowledge-Base System" to Elena, VP of Operations at a 60-person healthcare-adjacent logistics firm. Elena has been burned twice before by overpromising agencies. She says: "Sounds interesting, we just don’t have the budget right now, maybe circle back next year."',
    constraints: [
      'Do NOT push harder or offer a desperate discount.',
      'Diagnose which of the 5 Perceived Risk dimensions drive Elena’s polite "no budget" deflection.',
      'Propose genuine evidence, transparency, and risk-reduction steps without fabricating testimonials or fake guarantees.',
    ],
    stages: [
      {
        id: 'sim-m8-stage-1',
        stageTitle: 'Stage 1: Diagnosing Hidden Risk Behind the Polite Excuse',
        situation:
          'Elena’s company actually spends $14,000/month on overtime support contractors, so "no budget" is almost certainly a polite shield. Clues: her firm handles sensitive client shipping/patient-adjacent records, and her previous vendor vanished mid-project leaving broken scripts.',
        prompt:
          'Diagnose Elena’s hidden resistance across all 5 Perceived Risk types (Financial, Performance, Social, Psychological, Privacy) and name the top 2 blockers driving her hesitation.',
        selfCheckPoints: [
          'Did you spot Privacy/Compliance Risk (sensitive records) and Performance/Social Risk (fear of another failed agency rollout hurting her reputation)?',
          'Did you recognise "no budget" as a polite objection rather than literal insolvency?',
        ],
        debriefNote:
          'When a burned operations VP says "no budget," she usually means "The risk of another messy failure and privacy breach outweighs my confidence in your claim."',
      },
      {
        id: 'sim-m8-stage-2',
        stageTitle: 'Stage 2: Building Trust with Evidence Over Empty Claims',
        situation:
          'Your sales deck currently says: "10x faster support! Trusted by top innovators! 100% accuracy guaranteed!"',
        prompt:
          'Replace those empty claims with specific, verifiable Trust Signals, Demonstrations, Case-Study structure, and Transparency, including openly stating what your system will NOT automate.',
        selfCheckPoints: [
          'Did you strip out exaggerated "100% accuracy" claims in favour of verifiable live sandbox demos and realistic scope boundaries?',
          'Did you include explicit data-privacy and human-escalation safeguards?',
        ],
        debriefNote:
          'Counter-intuitively, stating clear limitations ("We never auto-send edge-case medical/billing replies without human review") builds dramatically higher credibility with cautious executives than sweeping 100% promises.',
      },
      {
        id: 'sim-m8-stage-3',
        stageTitle: 'Stage 3: Ethical Risk Reversal & Diagnostic Response',
        situation:
          'Elena agrees to one 15-minute follow-up call if you send a thoughtful reply first.',
        prompt:
          'Write your short diagnostic response and propose a staged Risk-Reversal structure (without reckless unconditional refunds that invite abuse).',
        selfCheckPoints: [
          'Did you acknowledge her past vendor frustration without pressure?',
          'Did you offer a low-risk proof milestone (e.g., paid or capped read-only ticket audit on 50 historical tickets) before full $6,500 commitment?',
        ],
        debriefNote:
          'A staged proof-of-concept ("Audit 100 historical tickets in a locked sandbox before touching live queues") neutralises Financial, Performance, and Privacy risk simultaneously.',
      },
    ],
  },
  lessons: [
    {
      slug: 'trust-formation-credibility-and-evidence-over-claims',
      lessonNumber: '8.1',
      title: 'Trust Formation, Credibility & Proof Over Empty Claims',
      estimatedMinutes: 35,
      objectives: [
        'Explain how trust forms through competence, integrity, transparency, and verifiable evidence.',
        'Distinguish authority, expertise, social proof, testimonials, case studies, demonstrations, and trust signals.',
        'Build persuasive proof without fabricating testimonials, inflating numbers, or making empty claims.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Every commercial transaction requires a bridge of trust. In modern markets flooded with exaggerated promises and AI-generated hype, buyers assume claims are inflated until proven otherwise. In this lesson, you will learn how trust actually forms, and how to replace adjectives ("best, fastest, revolutionary") with concrete proof.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'When trust is low, buyers demand steep discounts, stall indefinitely, or walk away, no matter how smart your offer structure looks. Conversely, high-trust brands command healthy margins and faster decisions because buyers feel safe.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Understand the architecture of credibility and evidence:'],
          bullets: [
            'Trust Formation: Built on three pillars, Ability/Competence (can you actually deliver?), Integrity/Honesty (do you tell the whole truth, including limits?), and Benevolence/Alignment (do you care about the buyer’s outcome, not just your commission?).',
            'Authority vs Expertise: Authority is recognised standing or credentials; Expertise is demonstrated mastery of the real problem and edge cases. Explaining trade-offs clearly proves expertise faster than bragging.',
            'Testimonials vs Case Studies: Testimonials capture authentic customer voice and sentiment; Case Studies document Starting State -> Obstacle -> Specific Mechanism Applied -> Verified Result + Context.',
            'Demonstrations & Evidence: Showing the mechanism working live (video walkthrough, sample audit, transparent benchmark, third-party certification) beats telling.',
            'Transparency & Trust Signals: Plain-English terms, real team faces, clear exclusions ("who this is NOT for"), verified review profiles, and consistent post-purchase communication.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Follow the "Show, Bound, Verify" Trust Loop: (1) Show the mechanism in action (don’t hide behind vague abstractions); (2) Bound your promise honestly (explain where it works and where it doesn’t, honest limits boost believability); (3) Verify with specific, contextualised evidence from buyers resembling your prospect.',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Why does admitting a small flaw or limitation increase trust? Because buyers know nothing is 100% effortless for everyone. When an offer admits "This is NOT a fit if your team does under 20 orders a week," prospects immediately trust the remaining claims far more, recognising an honest advisor rather than a hype merchant.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The Evidence Hierarchy (Weakest to Strongest): 1. Empty Adjective Claim ("Best in class!") -> 2. Unattributed Quote ("Loved it! ,  S.K.") -> 3. Specific Contextual Testimonial -> 4. Before/After Documented Case Study -> 5. Live Demonstration / Sample Deliverable -> 6. Independent Third-Party Verification or Audit.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Trust and evidence across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Hiring a plumber who explains the pipe issue with a quick phone flashlight photo before quoting.',
              application:
                'Visual evidence + clear explanation builds instant integrity and competence trust.',
            },
            {
              context: 'Consumer Example',
              situation: 'An audio headphone brand publishes unedited microphone test recordings vs claiming "Crystal clear calls!"',
              application:
                'A 15-second real demonstration dissolves buyer skepticism better than 500 marketing words.',
            },
            {
              context: 'Business Example',
              situation: 'A fractional finance firm replaces "We grow your profit!" with an anonymised real client cash-flow turnaround walkthrough.',
              application:
                'Documenting exact baseline, messy inventory problem, intervention, and timeline proves competence cleanly.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'An enterprise health-tech SaaS wins cautious hospital buyers.',
              application:
                'Pairs SOC-2/HIPAA documentation, a live sandbox test environment, and an explicit "Implementation Prerequisites & Who Should Wait" guide.',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare empty hype vs grounded evidence:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Inflated Claims & Fake Proof)',
              copy: '"Guaranteed 10x ROI in 14 days for ANY business! As featured on Forbes (bought contributor badge). ,  John D., CEO."',
              analysis:
                'Unbounded exaggeration plus misleading badge flexing destroys trust with experienced buyers.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Praise)',
              copy: '"We have 10 years of experience and great client testimonials: ‘Awesome team to work with!’"',
              analysis:
                'Polite, yet fails to demonstrate how the work succeeds or match specific buyer situations.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Mechanism Demo + Bounded Case Proof)',
              copy: '"See a 4-minute unedited teardown of how we cut onboarding drop-off from 48% to 21% for a 22-person B2B logistics tool, and read our 3 readiness requirements before booking."',
              analysis:
                'Combines live demonstration, specific contextual proof, and honest qualification boundaries.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Audit your homepage, deck, or proposal with a highlighter: highlight every unproven claim ("fast," "proven," "seamless," "high ROI") and attach one piece of concrete evidence (a screenshot, metric context, named constraint, or 2-minute demo) next to each.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these trust killers:'],
          bullets: [
            'Using fabricated or cherry-picked extreme outlier testimonials as if they are typical results.',
            'Hiding weaknesses or prerequisites until after the customer pays.',
            'Relying on "Trust me, I’m an expert" authority posture instead of demonstrating real clarity.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The Proof-Over-Claims Upgrade Checklist:'],
          checklist: [
            '1. Hunt Adjectives: Circle every vague boast ("best," "revolutionary," "guaranteed").',
            '2. Attach Evidence: Pair each core claim with a demo, case study, or measurable process artifact.',
            '3. State Honest Bounds: Add an explicit "Not ideal for you if..." note.',
            '4. Contextualise Testimonials: Include buyer role, starting challenge, and realistic outcome.',
            '5. Protect Post-Purchase Confidence: Fulfil every pre-sale promise visibly in Week 1.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Check your understanding of trust formation and evidence:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Trust is not claimed, it is demonstrated through visible competence, verified contextual evidence, and the honesty to state clear boundaries.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-8-1-evidence-hierarchy',
          type: 'hierarchy',
          title: 'The Commercial Evidence Hierarchy',
          caption: 'Moving from weak, skeptical claims to high-credibility proof.',
          textSummary:
            'Five-tier hierarchy ranking trust signals from Level 1 Empty Adjectives up to Level 5 Live Demonstrations & Independent Verification.',
          levels: [
            {
              id: 'ev5',
              rank: 1,
              label: 'Tier 1 (Strongest): Live Demonstration & Independent Verification',
              description: 'Buyers see the mechanism work firsthand or inspect audited third-party standards.',
              items: ['Interactive sandbox / sample audit', 'SOC-2 / clinical / third-party verification', 'Unedited before/after product walkthrough'],
            },
            {
              id: 'ev4',
              rank: 2,
              label: 'Tier 2: Contextualised Case Studies',
              description: 'Shows starting friction, constraints, intervention, and realistic outcome.',
              items: ['Matched buyer industry & size', 'Exact obstacle & timeline', 'Honest limitations noted'],
            },
            {
              id: 'ev3',
              rank: 3,
              label: 'Tier 3: Specific, Attributable Testimonials',
              description: 'Real buyers naming concrete relief rather than vague praise.',
              items: ['Full name/role/company', 'Specific bottleneck solved'],
            },
            {
              id: 'ev2',
              rank: 4,
              label: 'Tier 4: Transparent Process & Boundaries',
              description: 'Proves expertise through clear steps and explicit exclusions.',
              items: ['"Who this is NOT for"', 'Step-by-step delivery roadmap'],
            },
            {
              id: 'ev1',
              rank: 5,
              label: 'Tier 5 (Weakest): Unbacked Claims & Superlatives',
              description: 'Triggers skepticism in mature markets when unsupported.',
              items: ['"10x faster!"', '"World-class solution"', 'Anonymous initials quotes'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-8-1-1',
          question: 'Why does stating "who this offer is NOT for" often increase conversion among qualified buyers?',
          selfCheckHint: 'Think about perceived integrity, competence, and contrast with overpromising hype.',
        },
        {
          id: 'kc-8-1-2',
          question: 'What makes a Case Study far stronger evidence than a brief generic testimonial?',
          selfCheckHint: 'Consider starting baseline, mechanism clarity, and contextual match.',
        },
        {
          id: 'kc-8-1-3',
          question: 'Name the three core pillars of Trust Formation.',
          selfCheckHint: 'Competence/ability, integrity/honesty, and alignment with buyer welfare.',
        },
      ],
      assignment: {
        id: 'assign-8-1',
        title: 'Claim-to-Evidence Transformation Audit',
        instructions:
          'Take 5 bold marketing or sales claims from a real offer page (yours or a competitor’s) and upgrade each into grounded, high-trust evidence without fabricating anything.',
        deliverables: [
          '1) Original 5 claims + diagnosis of why skeptical buyers doubt them.',
          '2) Upgraded Evidence Plan specifying exact proof artifacts (demo, case-study structure, process transparency, or boundary statement) to replace each claim.',
          '3) A clear "Who This Is NOT For" section of 3–4 honest criteria tailored to the offer.',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'Claim Critique Sharpness',
            weight: 25,
            description: 'Pinpoints vague or unbelievable assertions accurately.',
          },
          {
            criterion: 'Evidence Hierarchy Quality',
            weight: 35,
            description: 'Replaces fluff with verifiable demonstrations, structured cases, or clear boundaries.',
          },
          {
            criterion: 'Integrity & Honesty',
            weight: 25,
            description: 'Zero fabricated metrics or exaggerated guarantees.',
          },
          {
            criterion: 'Clarity & Practicality',
            weight: 15,
            description: 'Ready to implement immediately.',
          },
        ],
      },
    },
    {
      slug: 'five-dimensions-of-perceived-risk-and-objection-diagnosis',
      lessonNumber: '8.2',
      title: 'The Five Dimensions of Perceived Risk & Objection Diagnosis',
      estimatedMinutes: 40,
      objectives: [
        'Identify all five core dimensions of perceived risk: Financial, Performance, Social, Psychological, and Privacy risk.',
        'Diagnose the true root anxiety hidden behind surface objections ("Too expensive," "No time," "Send me an email").',
        'Design targeted uncertainty-reduction and risk-reversal mechanisms tailored to each risk dimension.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'When a prospect hesitates, they rarely say, "I am experiencing severe psychological and social performance anxiety." Instead, they say, "Let me think about it," or "We don’t have budget right now."',
            'In this lesson, you will learn the five distinct types of Perceived Risk buyers carry into a purchase, and how to diagnose and resolve the real hidden objection rather than arguing with surface excuses.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Offering a 20% discount to someone suffering from Social Risk ("What if my boss hates this?") or Privacy Risk ("Is my client data safe?") does nothing, it only cuts your margin while leaving their real fear untouched. Accurate objection diagnosis saves deals, improves offers upstream, and removes pushy sales pressure.',
          ],
        },
        {
          heading: '3. Core concepts',
          paragraphs: ['Every significant purchase carries five potential risk layers:'],
          bullets: [
            '1. Financial Risk: Fear of wasting money, hidden fees, surprise overages, or zero financial return.',
            '2. Performance Risk: Fear that the product/service simply won’t work in their specific situation, will break, or will require painful extra effort.',
            '3. Social Risk: Fear of looking foolish, naive, or incompetent to a spouse, boss, team, client, or peers if the choice goes badly.',
            '4. Psychological Risk: Fear of stress, regret, loss of self-confidence, or feeling overwhelmed/controlled.',
            '5. Privacy & Security Risk: Fear of data leaks, spam, account compromise, compliance violations, or losing control over sensitive personal/company information.',
            'Objection Formation & Diagnosis: Surface objections are protective shorthand. Diagnosing them means identifying whether the real blocker is Need, Urgency, Trust/Risk, Authority, or Budget.',
            'Uncertainty Reduction & Risk Reversal: Shifting unknown downside off the buyer’s shoulders through clarity, pilots, milestones, privacy guarantees, and fair guarantees.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'When an objection surfaces, never react defensively ("Actually, we’re cheaper than X!"). Pause and diagnose using calm clarifying questions: "When you say timing is tight, is the bigger worry team bandwidth to implement right now, or uncertainty on whether this fits your current stack?"',
            'Even better: prevent objections BEFORE the call or checkout by mapping all 5 risk types against your offer and embedding specific neutralisers directly into your offer architecture (e.g., SOC-2 sheet for Privacy Risk, 2-week paid pilot for Performance Risk, CFO one-pager for Social Risk).',
          ],
        },
        {
          heading: '5. Psychology and strategic thinking',
          paragraphs: [
            'Many buyers hide Social and Psychological risks because admitting "I’m worried I’ll look bad in front of my board" or "I’m intimidated by complex tech" feels vulnerable. "Price" and "Timing" are socially acceptable masks. Respecting that dignity, and proactively resolving unvoiced fears, builds immediate safety.',
          ],
        },
        {
          heading: '6. Frameworks and models',
          paragraphs: [
            'The 5-Risk-to-Mechanism Matching Table: Financial Risk -> milestone pricing / clear ROI / conditional guarantee; Performance Risk -> live demo / pilot / verified case match; Social Risk -> stakeholder summary / peer authority / co-branded clarity; Psychological Risk -> concierge onboarding / no-shame support; Privacy Risk -> minimal data collection / explicit deletion & compliance terms.',
          ],
        },
        {
          heading: '7. Real-world examples',
          paragraphs: ['Diagnosing all 5 risk types across four levels:'],
          scenarios: [
            {
              context: 'Everyday Example',
              situation: 'Hesitating to try a new local barber before a wedding.',
              application:
                'Zero financial risk ($30), huge Social and Psychological risk ("What if I hate my haircut in every wedding photo?").',
            },
            {
              context: 'Consumer Example',
              situation: 'Buyers hesitating to connect bank logins to a budgeting app.',
              application:
                'Dominant blocker is Privacy/Security Risk. Explaining read-only encryption + CSV manual upload alternative immediately unblocks cautious users.',
            },
            {
              context: 'Business Example',
              situation: 'An e-commerce founder stalls on hiring a $4,000/mo email agency.',
              application:
                'Surface excuse: "Too busy right now." Real blocker: Performance + Psychological risk ("Last agency wrote spammy emails that annoyed our VIP list and took 10 hours/week of my edits"). Fix: approval-before-send workflow + 1-flow paid trial.',
            },
            {
              context: 'Advanced Professional Example',
              situation: 'A mid-market healthcare clinic hesitates on AI appointment scheduling.',
              application:
                'Requires solving Privacy Risk (HIPAA BAA), Performance Risk (zero double-bookings via shadow testing), and Social Risk (receptionists don’t feel threatened or blamed).',
            },
          ],
        },
        {
          heading: '8. Bad versus good application',
          paragraphs: ['Compare surface rebuttal vs root objection diagnosis:'],
          examples: [
            {
              tier: 'incorrect',
              label: 'Incorrect Application (Argumentative Discounting)',
              copy: 'Prospect: "We need to think about it." Seller: "If I knock 25% off today only, will you sign?"',
              analysis:
                'Pressures a hesitant buyer while ignoring whether Performance, Social, or Privacy risk caused the stall.',
            },
            {
              tier: 'average',
              label: 'Average Application (Generic Reassurance)',
              copy: '"Don’t worry, our customers love us and setup is super easy!"',
              analysis:
                'Unsupported reassurance that fails to diagnose which exact risk dimension is active.',
            },
            {
              tier: 'effective',
              label: 'Effective Application (Calm Diagnosis + Targeted Risk Relief)',
              copy: '"Totally fair, usually when teams pause here, it’s either worry about pulling staff off Q3 projects during setup (Performance/Effort), or needing clear security & ROI numbers for finance (Privacy/Social). Which feels closer for your team?"',
              analysis:
                'Gives dignified permission to share the real barrier and unlocks exact resolution.',
            },
          ],
        },
        {
          heading: '9. Practical application',
          paragraphs: [
            'Build a 5-Risk Inventory for your main offer right now: write one honest bullet under Financial, Performance, Social, Psychological, and Privacy risk. If you think "Privacy doesn’t apply to us," check again, even email newsletters, coaching forms, or payment links trigger privacy hesitation.',
          ],
        },
        {
          heading: '10. Common mistakes',
          paragraphs: ['Avoid these objection-handling blunders:'],
          bullets: [
            'Treating every "too expensive" or "no time" excuse literally.',
            'Using high-pressure closing scripts to bully past unresolved Risk.',
            'Ignoring Social and Psychological risk in B2B and high-ticket offers.',
          ],
        },
        {
          heading: '11. Reusable method',
          paragraphs: ['The 5-Risk Pre-Emption & Diagnosis Method:'],
          checklist: [
            '1. Map all 5 Risk Types for your target ICP before launching.',
            '2. Pre-empt the top 2 risks inside offer structure (pilot, terms, privacy, onboarding support).',
            '3. When an objection arises, validate without defensiveness.',
            '4. Ask a calm either/or diagnostic question to isolate the real risk layer.',
            '5. Match the exact risk layer with evidence or structural protection, not blanket discounts.',
          ],
        },
        {
          heading: '12. Knowledge check',
          paragraphs: ['Verify your command of the 5 Perceived Risk types and objection diagnosis:'],
        },
        {
          heading: '13. Lesson takeaway',
          paragraphs: [
            'Objections are rarely walls, they are unaddressed risk signals. When you diagnose which of the five risk dimensions is actually firing and engineer real safety into your offer, resistance dissolves naturally.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-8-2-five-risks',
          type: 'framework-diagram',
          title: 'The Five Dimensions of Perceived Risk & Targeted Protections',
          caption: 'Never fight a Privacy or Social risk with a Financial discount.',
          textSummary:
            'Five-part framework diagram mapping Financial, Performance, Social, Psychological, and Privacy Risk to their hidden objection cues and exact offer protections.',
          frameworkName: 'Five-Risk Purchase Resistance Model',
          layout: 'layers',
          parts: [
            {
              id: 'r-fin',
              code: '1',
              label: 'Financial Risk',
              purpose: 'Fear of wasted budget, hidden fees, or weak return.',
              promptQuestion: 'Is the downside capped clearly against realistic value?',
              example: 'Milestone payments, transparent scope, or conditional refund terms.',
            },
            {
              id: 'r-perf',
              code: '2',
              label: 'Performance Risk',
              purpose: 'Fear that it won’t work in their specific context or adds heavy effort.',
              promptQuestion: 'Can they verify real output on their own data or small scope?',
              example: 'Paid 14-day pilot, live sandbox demo, matched-industry case proof.',
            },
            {
              id: 'r-soc',
              code: '3',
              label: 'Social Risk',
              purpose: 'Fear of embarrassment or blame from boss, spouse, team, or clients.',
              promptQuestion: 'Can the buyer defend this choice proudly to stakeholders?',
              example: 'Executive 1-page ROI brief + credible peer case studies.',
            },
            {
              id: 'r-psy',
              code: '4',
              label: 'Psychological Risk',
              purpose: 'Fear of feeling foolish, overwhelmed, nagged, or out of control.',
              promptQuestion: 'Does onboarding feel safe, respectful, and guided?',
              example: 'Done-with-you setup check-in + calm zero-shame support.',
            },
            {
              id: 'r-priv',
              code: '5',
              label: 'Privacy & Security Risk',
              purpose: 'Fear of data misuse, spam, compliance failure, or vendor lock-in.',
              promptQuestion: 'Are data handling, permissions, and exit rights crystal clear?',
              example: 'Read-only access options, one-click export, explicit compliance docs.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-8-2-1',
          question: 'Why does offering a discount often fail to resolve a "Too expensive" or "Need to think about it" stall?',
          selfCheckHint: 'Consider Performance, Social, and Privacy risks hiding behind polite price excuses.',
        },
        {
          id: 'kc-8-2-2',
          question: 'Give an example of Social Risk and an offer mechanism that lowers it.',
          selfCheckHint: 'Think about a manager pitching a vendor internally, what protects their reputation?',
        },
        {
          id: 'kc-8-2-3',
          question: 'How does Privacy Risk block adoption even on free or low-cost tools?',
          selfCheckHint: 'Think data access, spam, or compliance exposure.',
        },
      ],
      assignment: {
        id: 'assign-8-2',
        title: '5-Risk Resistance Map & Hidden Objection Playbook',
        instructions:
          'Choose a specific offer (e.g., B2B SaaS, healthcare clinic treatment plan, marketing agency retainer, or career coaching) and build a complete 5-Risk Pre-Emption & Objection Diagnosis Playbook.',
        deliverables: [
          '1) Concrete description of how Financial, Performance, Social, Psychological, and Privacy risks appear for this buyer.',
          '2) Translation of 4 common polite excuses ("No budget," "Bad timing," "Send a proposal," "Need to ask partner") into likely underlying risk diagnoses.',
          '3) Structural offer or proof upgrades that neutralise the top 3 risks BEFORE any sales conversation.',
        ],
        minWords: 320,
        rubric: [
          {
            criterion: '5-Risk Coverage & Precision',
            weight: 35,
            description: 'Accurately diagnoses all five distinct risk dimensions.',
          },
          {
            criterion: 'Hidden Objection Insight',
            weight: 30,
            description: 'Connects polite surface statements to realistic deeper anxieties.',
          },
          {
            criterion: 'Structural Risk-Mitigation Design',
            weight: 20,
            description: 'Proposes credible proof or scope mechanisms rather than pushy scripts.',
          },
          {
            criterion: 'Clarity & Practicality',
            weight: 15,
            description: 'Clean, reusable playbook format.',
          },
        ],
      },
    },
  ],
};
