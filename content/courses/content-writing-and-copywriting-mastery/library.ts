import type {
  DrillEntry,
  FrameworkCategoryGroup,
  FrameworkSelectionRule,
} from '../../types.ts';

export const frameworkCategories: FrameworkCategoryGroup[] = [
  {
    category: '1. Copywriting Frameworks',
    description:
      'Structured persuasion sequences for ads, emails, landing pages, and sales copy. Use them as diagnostic tools rather than mechanical templates.',
    frameworks: [
      {
        id: 'aida',
        name: 'AIDA (Attention, Interest, Desire, Action)',
        category: '1. Copywriting Frameworks',
        classification: 'established-framework',
        origin:
          'Widely attributed to American advertising pioneer E. St. Elmo Lewis (late 1890s), later adapted across direct-response and sales training.',
        purpose:
          'Move a reader from complete distraction to a single, clear action in logical psychological order.',
        definition:
          'A four-stage persuasion arc that earns attention first, builds relevance-driven interest, turns interest into tangible desire, and closes with a frictionless next step.',
        psychologyOrFoundation:
          'Respects selective attention and cognitive sequence: readers reject an ask before they care about the topic or picture the outcome.',
        structure: [
          'Attention: Interrupt the reader with a relevant observation, problem, or promise.',
          'Interest: Connect the hook to their situation with concrete context or insight.',
          'Desire: Show the transformation, mechanism, and proof so they want the outcome.',
          'Action: State one specific, low-friction next step.',
        ],
        howItWorks:
          'Each stage answers the reader’s unspoken question: "Why look?", "Why read on?", "Why want this?", and "What do I do now?"',
        whenToUse: [
          'Landing pages, product emails, and social ads targeting problem-aware or solution-aware readers.',
          'Short-to-medium sales messages where you must earn attention from scratch.',
        ],
        whenNotToUse: [
          'Purely educational documentation or neutral news updates where selling breaks trust.',
          'High-urgency technical troubleshooting where the user just needs the fix immediately.',
        ],
        simpleExample:
          'Attention: Spending Sunday nights rebuilding client invoices? Interest: Most freelancers lose hours chasing scattered spreadsheets. Desire: ClearBill pulls tracked hours into one-click invoices with automatic reminders. Action: Start a 14-day free trial without a card.',
        professionalExample:
          'Attention: Your onboarding emails are probably leaking half your trial signups before day three. Interest: When new users land on a generic "Welcome!" note, they forget why they signed up while their inbox fills up. Desire: GuidedOnboarding maps each user’s first-day goal to a three-message sequence proven across clear product walkthroughs to get them to their first milestone fast. Action: Audit your current welcome email with our 10-point teardown template.',
        realWorldApplications: [
          'SaaS hero + subhead + CTA flows',
          'Meta primary text for cold/warm audiences',
          'Product launch emails',
        ],
        badApplication:
          'Attention: STOP SCROLLING! REVOLUTIONARY AI TOOL! Interest: We have 400 features! Desire: Buy now and become a billionaire! Action: Click 4 different links below.',
        howToImprove:
          'Replace hype in Attention with a specific audience pain or observation, anchor Interest in real context, use concrete proof in Desire, and narrow Action to one button.',
        commonMistake:
          'Rushing straight from Attention to Action without building genuine Desire or proof.',
        limitations: [
          'Can feel formulaic if transitions between stages are abrupt.',
          'Under-emphasizes deep objection handling and post-purchase reassurance for high-ticket offers.',
        ],
        overlapsWith: ['PAS', 'PASTOR', 'PPPP', 'ACCA'],
        practicePrompt:
          'Write a 120-word AIDA message introducing a quiet co-working space to remote software engineers who work from noisy coffee shops.',
      },
      {
        id: 'pas',
        name: 'PAS (Problem, Agitate, Solve)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'A classic direct-response practitioner framework popularized across 20th-century mail-order and modern conversion copywriting (no single verified academic creator).',
        purpose:
          'Create urgency for change by clarifying a painful status quo before introducing the solution.',
        definition:
          'A three-part structure that names a specific problem, explores its real-world consequences accurately, and presents your offer as the clean resolution.',
        psychologyOrFoundation:
          'Draws on loss aversion and problem salience: people act more reliably to escape a concrete, felt frustration than to chase a vague upside.',
        structure: [
          'Problem: Name the exact friction the reader already recognizes.',
          'Agitate: Unpack the downstream cost—wasted time, embarrassment, missed opportunities, or daily stress—without melodrama.',
          'Solve: Introduce the solution and show how it removes the friction.',
        ],
        howItWorks:
          'By articulating the reader’s struggle more precisely than they have articulated it themselves, you earn authority before pitching.',
        whenToUse: [
          'Problem-aware audiences who know something is wrong but keep delaying action.',
          'Ads, email openers, and above-the-fold sections for pain-relief products or B2B tools.',
        ],
        whenNotToUse: [
          'Aspirational luxury or positive identity purchases where dark problem-dwelling ruins the mood.',
          'Trauma-sensitive topics where agitating fear feels manipulative or exploitative.',
        ],
        simpleExample:
          'Problem: Meeting notes vanish across five different docs. Agitate: Ten minutes before the client call, nobody knows who promised what, so you scramble and look unprepared. Solve: ActionLog turns every call transcript into an owner-tagged checklist in seconds.',
        professionalExample:
          'Problem: Your team ships features every Friday, yet customer support still fields the same 15 setup questions. Agitate: Engineers get pulled into Slack threads to explain basic workflows, product adoption stalls, and renewals turn into awkward debates over "value delivered." Solve: HelpDesk Sync embeds live, version-aware walkthroughs directly inside your app screens so users finish setup without filing a ticket.',
        realWorldApplications: [
          'B2B SaaS ads and cold/warm landing pages',
          'Problem-focused blog introductions',
          'Cart abandonment and objection-handling emails',
        ],
        badApplication:
          'Problem: Hate bad posture? Agitate: If you slouch today, your spine will collapse and nobody will ever respect you at work! Solve: Buy our $29 strap!',
        howToImprove:
          'Keep agitation grounded in everyday truth and proportional consequences—recognize the reader’s lived experience rather than inventing catastrophic fear.',
        commonMistake:
          'Exaggerating the agitation until it sounds theatrical, pushy, or detached from reality.',
        limitations: [
          'Overusing PAS across a whole funnel creates reader fatigue and negativity.',
          'Weak for audiences who do not yet believe they have a problem.',
        ],
        overlapsWith: ['BAB', 'PASTOR', 'Problem-Promise-Proof-Proposal'],
        practicePrompt:
          'Write a PAS LinkedIn ad (under 110 words) for a bookkeeping service aimed at independent architects.',
      },
      {
        id: 'bab',
        name: 'BAB (Before, After, Bridge)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Widely taught conversion and email copywriting practitioner structure.',
        purpose:
          'Frame a product or idea as the practical bridge between a frustrating present and a desirable future.',
        definition:
          'A contrast-driven structure that paints the current state, contrasts it with a vivid improved state, and positions your product/method as the bridge between them.',
        psychologyOrFoundation:
          'Uses mental contrasting and outcome visualization: people evaluate change by comparing where they are with where they could realistically be.',
        structure: [
          'Before: Describe the reader’s current reality and friction honestly.',
          'After: Paint a specific, believable picture of life once the friction is gone.',
          'Bridge: Reveal how your offer/method gets them from Before to After.',
        ],
        howItWorks:
          'Instead of dwelling heavily on pain like PAS, BAB leads with contrast and possibility, making it warmer and more aspirational.',
        whenToUse: [
          'Solution-aware readers, newsletters, case studies, and lifestyle or productivity products.',
          'Social posts and email transitions where heavy agitation feels too aggressive.',
        ],
        whenNotToUse: [
          'Urgent compliance, security, or risk-prevention copy where the threat itself is the primary driver.',
        ],
        simpleExample:
          'Before: You spend two hours every morning sorting customer refunds by hand. After: Imagine opening your laptop to a clean summary where eligible refunds are already verified and ready for one approval click. Bridge: RefundFlow connects to your store in five minutes to make that your new routine.',
        professionalExample:
          'Before: Right now, launching a regional campaign means waiting three weeks for agency revisions while competitors own the news cycle. After: Picture your marketing lead testing four localized landing pages before lunch, with every headline matched to your brand voice guide. Bridge: ModularCopy OS gives regional teams pre-approved messaging blocks and clear guardrails.',
        realWorldApplications: [
          'Story-led emails',
          'SaaS onboarding and feature announcements',
          'Case study summaries',
        ],
        badApplication:
          'Before: Broke and tired? After: Sipping drinks on a yacht in 30 days! Bridge: Buy my trading PDF.',
        howToImprove:
          'Make the "After" concrete, ordinary-yet-relievable, and directly tied to the mechanism of the Bridge.',
        commonMistake:
          'Writing an unrealistic "After" fantasy that triggers immediate skepticism.',
        limitations: [
          'Requires credibility in the Bridge; otherwise the gap between Before and After feels like hype.',
        ],
        overlapsWith: ['PAS', 'Star-Story-Solution'],
        practicePrompt:
          'Write a BAB email opening for a meal-prep container system targeting busy hospital nurses.',
      },
      {
        id: 'fab',
        name: 'FAB (Features, Advantages, Benefits)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Long-standing sales and product copywriting framework taught across retail, B2B sales, and e-commerce.',
        purpose:
          'Translate dry technical specifications into human outcomes customers actually buy.',
        definition:
          'A translation ladder moving from what a product has (Feature), to what that does functionally (Advantage), to why the buyer’s life improves (Benefit).',
        psychologyOrFoundation:
          'Bridges the gap between rational product specs (which justify a purchase) and emotional/practical value (which motivates it).',
        structure: [
          'Feature: The factual attribute or capability ("What it is").',
          'Advantage: How that feature performs better or differently ("What it does").',
          'Benefit: The human, financial, or emotional payoff ("What it means for you").',
        ],
        howItWorks:
          'Prevents feature-dumping while keeping copy grounded in real product truth rather than vague promises.',
        whenToUse: [
          'E-commerce product pages, SaaS feature sections, comparison tables, and B2B spec sheets.',
        ],
        whenNotToUse: [
          'Top-of-funnel emotional storytelling where technical specs slow down the narrative.',
        ],
        simpleExample:
          'Feature: Merino wool lining. Advantage: Regulates heat and wicks moisture naturally. Benefit: Your feet stay warm on icy trails without sweating through long hikes.',
        professionalExample:
          'Feature: Automated audit-trail exports in PDF and CSV. Advantage: Every edit, approval, and timestamp is logged automatically without manual screenshots. Benefit: When quarterly compliance reviews arrive, you hand over complete records in two minutes instead of sacrificing a weekend.',
        realWorldApplications: [
          'Product bullet points',
          'Pricing tier breakdowns',
          'B2B technical brochures',
        ],
        badApplication:
          'Feature: Built with 256-bit AES encryption and dual-core sync! Advantage: It has dual-core sync! Benefit: Better software!',
        howToImprove:
          'Push every "so what?" at least one layer deeper until you land on time saved, stress removed, money protected, or status gained.',
        commonMistake:
          'Stopping at the Advantage ("runs faster") and mistaking it for the Benefit ("finish payroll before 5 PM").',
        limitations: [
          'Can read mechanically if every bullet follows the exact same three-clause rhythm.',
        ],
        overlapsWith: ['4Ps', 'Unique Mechanism'],
        practicePrompt:
          'Convert 3 technical features of noise-canceling headphones into sharp FAB bullets for frequent flyers.',
      },
      {
        id: '4ps',
        name: 'The 4Ps (Picture, Promise, Prove, Push)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Classic direct-response copywriting framework (distinct from Jerome McCarthy’s marketing mix 4Ps: Product, Price, Place, Promotion).',
        purpose:
          'Combine sensory desire, clear value, hard evidence, and decisive action in one complete sales argument.',
        definition:
          'A four-step persuasion structure: help the reader visualize the outcome, make a clear promise, substantiate it with proof, and prompt immediate action.',
        psychologyOrFoundation:
          'Pairs imagination (Picture) with risk reduction (Prove), addressing both emotional motivation and rational skepticism.',
        structure: [
          'Picture: Paint a vivid, relatable scene of the desired outcome or problem resolved.',
          'Promise: State clearly what your product or service delivers.',
          'Prove: Back up the promise with demonstrations, testimonials, credentials, or guarantees.',
          'Push: Ask clearly for the action with a grounded reason to act now.',
        ],
        howItWorks:
          'Visualization opens the mind; proof prevents buyer’s remorse before purchase.',
        whenToUse: [
          'Sales emails, landing pages, webinar pitches, and mid-length direct-response ads.',
        ],
        whenNotToUse: [
          'Early informational content where pushing a sale alienates readers.',
        ],
        simpleExample:
          'Picture: Imagine sitting down at 9 AM knowing your entire week of client check-ins is already organized. Promise: FocusDesk automates recurring client status briefs in under five minutes. Prove: Over 400 independent consultants use our templates—and if it doesn’t save you an hour in week one, cancel with one click. Push: Start your free trial today.',
        professionalExample:
          'Picture: Picture opening Monday’s pipeline review without chasing three account executives for missing CRM notes. Promise: DealPulse captures call commitments directly into your deal stages within two minutes of every call. Prove: Reviewed across 12 SaaS revenue teams during our public beta, teams cut manual CRM entry from hours to minutes—backed by our 30-day full refund guarantee. Push: Book a 15-minute sandbox walkthrough before Friday’s rollout window closes.',
        realWorldApplications: [
          'Mid-length landing pages',
          'Product launch emails',
          'Video sales scripts',
        ],
        badApplication:
          'Picture: Imagine being rich! Promise: We double your sales! Prove: Trust us, we’re the best! Push: BUY NOW OR REGRET IT FOREVER!',
        howToImprove:
          'Make the Picture specific to a real Tuesday morning, narrow the Promise so it sounds believable, and use verifiable proof rather than self-praise.',
        commonMistake:
          'Writing vague "Prove" claims like "thousands love us" instead of concrete mechanisms, demos, or real customer specifics.',
        limitations: [
          'Needs real evidence; weak proof makes the Push feel unearned.',
        ],
        overlapsWith: ['AIDA', 'PPPP', 'PASTOR'],
        practicePrompt:
          'Draft a 150-word 4Ps landing section for a posture-friendly standing desk converter.',
      },
      {
        id: '4us',
        name: 'The 4Us (Useful, Urgent, Unique, Ultra-Specific)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Popularized by direct-response copywriter and author Mark Ford (Michael Masterson) for strengthening headlines, subject lines, and bullets.',
        purpose:
          'Stress-test and sharpen headlines, hooks, and subject lines so they earn clicks without clickbait.',
        definition:
          'A four-point quality lens asking whether a headline or hook delivers real utility, a reason to care now, a distinct angle, and concrete specificity.',
        psychologyOrFoundation:
          'Reduces ambiguity and cognitive friction while creating immediate relevance and curiosity.',
        structure: [
          'Useful: Promises a clear benefit or insight the reader values.',
          'Urgent: Gives a timely reason to read or act now rather than "later."',
          'Unique: Reframes the topic in a fresh way rather than repeating cliché phrasing.',
          'Ultra-Specific: Uses exact numbers, constraints, timeframes, or named situations.',
        ],
        howItWorks:
          'Rarely do all four hit 10/10 in one short line—hitting 3 or 4 strongly usually outperforms generic headlines.',
        whenToUse: [
          'Email subject lines, blog/article headlines, ad hooks, and bulleted fascinations.',
        ],
        whenNotToUse: [
          'Full-page body structure (4Us is a headline/hook diagnostic, not a multi-section layout).',
        ],
        simpleExample:
          'How to cut 12 minutes off your morning invoice routine before Friday’s billing run (even if you hate spreadsheets).',
        professionalExample:
          '3 onboarding email mistakes costing SaaS teams signups in the first 48 hours—and the 4-line fix you can ship this afternoon.',
        realWorldApplications: [
          'Newsletter subject lines',
          'Hero headlines',
          'YouTube and LinkedIn hooks',
        ],
        badApplication:
          'Improve Your Marketing Today With This Amazing Guide!',
        howToImprove:
          'Replace "Improve Your Marketing" with the exact bottleneck, add a timeframe or scope, and clarify what makes this approach different.',
        commonMistake:
          'Forcing fake urgency ("READ BEFORE IT’S DELETED") when the topic itself isn’t time-sensitive.',
        limitations: [
          'Over-packing all four into one sentence can make headlines bloated and unnatural.',
        ],
        overlapsWith: ['Headline frameworks', 'Curiosity-driven hooks'],
        practicePrompt:
          'Take the weak headline "Tips for Better Sleep" and write 3 progressively stronger versions scored against the 4Us.',
      },
      {
        id: 'quest',
        name: 'QUEST (Qualify, Understand, Educate, Stimulate, Transition)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Practitioner direct-response framework taught for consultative sales letters and B2B copy.',
        purpose:
          'Filter for the right reader early, build empathy through understanding, teach them something valuable, and transition naturally into an offer.',
        definition:
          'A five-stage consultative arc designed for thoughtful, higher-consideration readers who want education before a pitch.',
        psychologyOrFoundation:
          'Respects autonomy and earned authority: qualifying builds belonging, educating builds trust, and transitioning avoids jarring sales whiplash.',
        structure: [
          'Qualify: Signal clearly who this message is (and isn’t) for.',
          'Understand: Show deep empathy for their reality and constraints.',
          'Educate: Share a genuine insight or shift in perspective that helps them.',
          'Stimulate: Connect that insight to the emotional/practical stakes of solving it.',
          'Transition: Offer the logical next step to implement the solution.',
        ],
        howItWorks:
          'Instead of tricking everyone into reading, QUEST repels bad-fit readers and deepens trust with ideal buyers.',
        whenToUse: [
          'High-ticket B2B services, consulting pages, webinar invitations, and thoughtful email pitches.',
        ],
        whenNotToUse: [
          'Impulse consumer products or ultra-short 20-word display ads.',
        ],
        simpleExample:
          'Qualify: If you manage a 5–20 person engineering team... Understand: You didn’t become a lead to spend half your week writing status updates. Educate: Most status bloat happens because updates live separately from pull requests. Stimulate: Reclaiming even three hours a week changes how deeply your team ships. Transition: See how TeamDigest automates Friday summaries.',
        professionalExample:
          'Qualify: Written for operations directors at multi-warehouse distributors. Understand: When inventory counts slip across locations, you end up firefighting rush shipments while finance questions working capital. Educate: The root issue is rarely staff discipline—it is delayed batch syncing between handheld scanners and ERP ledgers. Stimulate: Fixing sync latency eliminates stockout guesswork before peak season hits. Transition: Request our 20-minute architecture walkthrough.',
        realWorldApplications: [
          'B2B landing pages',
          'Consultative sales emails',
          'Lead-magnet opt-in pages',
        ],
        badApplication:
          'Qualify: For anyone who breathes! Understand: Life is hard! Educate: Success requires mindset! Stimulate: Don’t fail! Transition: Buy my course.',
        howToImprove:
          'Narrow the Qualifier to an undeniable role/constraint and make the Educate section genuinely useful even if the reader never buys.',
        commonMistake:
          'Skipping the Educate step and jumping straight from empathy into a hard pitch.',
        limitations: [
          'Too slow for low-cost impulse purchases.',
        ],
        overlapsWith: ['PASTOR', 'AIDA', 'Story-Selling'],
        practicePrompt:
          'Write a QUEST landing page opening for a fractional CFO service aimed at profitable agencies crossing $2M in revenue.',
      },
      {
        id: 'acca',
        name: 'ACCA (Awareness, Comprehension, Conviction, Action)',
        category: '1. Copywriting Frameworks',
        classification: 'established-framework',
        origin:
          'Classical advertising and communication model often paired with early 20th-century persuasion sequences alongside DAGMAR/AIDA.',
        purpose:
          'Guide rational, logic-driven buyers who need to understand and verify before they feel comfortable acting.',
        definition:
          'A four-stage persuasion path emphasizing clear comprehension and rational conviction over pure emotional hype.',
        psychologyOrFoundation:
          'Prioritizes cognitive clarity and belief formation: complex products fail when readers are excited but confused about how the thing actually works.',
        structure: [
          'Awareness: Surface the situation, problem, or opportunity.',
          'Comprehension: Explain clearly what the solution is and how it works.',
          'Conviction: Provide evidence, logic, and reassurance so the reader believes it.',
          'Action: Give a straightforward path to proceed.',
        ],
        howItWorks:
          'Replaces "Interest/Desire" with "Comprehension/Conviction," making it ideal when buyers have to explain the purchase to a boss, partner, or technical peer.',
        whenToUse: [
          'B2B software, healthcare/compliance tools, financial services, and technical products.',
        ],
        whenNotToUse: [
          'Purely emotional, impulse, or entertainment-driven campaigns.',
        ],
        simpleExample:
          'Awareness: Most small clinics still fax referral forms manually. Comprehension: MedRoute digitizes and routes signed referrals securely between clinics in one dashboard. Conviction: Built for HIPAA workflows with full audit logs and a 15-minute staff setup. Action: Schedule a clinic walkthrough.',
        professionalExample:
          'Awareness: Industrial sensors often miss early bearing wear because alerts trigger only after temperature spikes. Comprehension: VibraSense tracks acoustic micro-patterns continuously and flags anomalies days earlier. Conviction: Field-tested across continuous packaging lines with zero changes to existing PLC wiring and a 60-day pilot guarantee. Action: Download the engineering spec sheet.',
        realWorldApplications: [
          'B2B product pages',
          'Technical whitepaper CTAs',
          'Healthcare and fintech messaging',
        ],
        badApplication:
          'Awareness: Cloud is the future! Comprehension: Our cloud leverages synergistic APIs! Conviction: We are world-class! Action: Contact sales.',
        howToImprove:
          'Replace jargon in Comprehension with plain-English mechanics and back Conviction with verifiable specifics.',
        commonMistake:
          'Assuming comprehension automatically creates conviction—readers may understand how it works and still doubt it works for them.',
        limitations: [
          'Can feel dry if there is zero human warmth or stakes.',
        ],
        overlapsWith: ['AIDA', 'QUEST'],
        practicePrompt:
          'Write an ACCA product blurb explaining an automated backup power switch to homeowners.',
      },
      {
        id: 'pppp',
        name: 'Problem-Promise-Proof-Proposal (PPPP)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Practitioner direct-response framework widely used in sales letters and landing pages.',
        purpose:
          'Deliver a tight, transparent offer argument that respects skeptical readers.',
        definition:
          'A four-part persuasive sequence moving from a sharp pain point to a clear promise, hard proof, and an explicit offer proposal.',
        psychologyOrFoundation:
          'Matches the skeptical buyer’s inner checklist: "Do you get my problem? What do you promise? Can you prove it? What’s the deal?"',
        structure: [
          'Problem: Define the concrete bottleneck hurting the reader.',
          'Promise: State the specific, measurable or observable relief you offer.',
          'Proof: Present demonstrations, track record, case details, or logic.',
          'Proposal: Lay out the exact offer, terms, risk reversal, and CTA.',
        ],
        howItWorks:
          'Separates the "Promise" (outcome) from the "Proposal" (commercial terms), preventing confusion at the close.',
        whenToUse: [
          'Sales pages, service proposals, and direct-response email pitches.',
        ],
        whenNotToUse: [
          'Pure brand storytelling or early awareness social posts.',
        ],
        simpleExample:
          'Problem: Freelance proposals take four hours and still stall in silence. Promise: Cut proposal writing to 20 minutes with higher clarity. Proof: Used in our studio across 60+ closed client retainers. Proposal: Get the Proposal Kit for $49 with a 14-day refund guarantee.',
        professionalExample:
          'Problem: Ecommerce brands lose repeat buyers when post-purchase emails only send tracking links. Promise: Turn your post-purchase window into a self-serve onboarding flow that cuts support tickets and encourages second orders. Proof: Includes the exact 5-email architecture, trigger map, and teardown examples. Proposal: Enroll your retention lead for $290, backed by a 30-day implementation review.',
        realWorldApplications: [
          'Service proposals',
          'Digital product sales sections',
          'Retargeting landing pages',
        ],
        badApplication:
          'Problem: Sales are low. Promise: We 10x your business. Proof: Lots of happy clients. Proposal: Call us.',
        howToImprove:
          'Make the Proposal concrete—state price, deliverables, timeline, and risk reversal clearly.',
        commonMistake:
          'Collapsing Promise and Proposal together without showing any Proof in between.',
        limitations: [
          'Very transactional; less suited to long-term community building.',
        ],
        overlapsWith: ['4Ps', 'PAS', 'PASTOR'],
        practicePrompt:
          'Draft a PPPP pitch (150 words) for a 2-week website copy audit service.',
      },
      {
        id: 'pastor',
        name: 'PASTOR (Problem, Amplify, Story/Solution, Transformation, Offer, Response)',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Created by copywriter Ray Edwards to structure ethical, story-driven long-form sales copy.',
        purpose:
          'Guide readers through a complete, empathetic buying decision—from pain and story to transformation and clear response.',
        definition:
          'A six-part long-form copywriting structure that blends problem awareness, narrative proof, and transparent offer framing.',
        psychologyOrFoundation:
          'Integrates loss sensitivity (Problem/Amplify), narrative transportation (Story), future pacing (Transformation), and clear choice architecture (Offer/Response).',
        structure: [
          'Problem: Name the struggle clearly.',
          'Amplify: Show the real consequences of leaving it unsolved.',
          'Story and Solution: Share a grounded story (yours or a customer’s) showing how the solution emerged.',
          'Transformation and Testimony: Focus on the real shift achieved, backed by real client voices.',
          'Offer: Explain exactly what the buyer receives and the terms.',
          'Response: Ask clearly for the action.',
        ],
        howItWorks:
          'Gives longer sales pages and launch emails a natural human heartbeat instead of a rigid bullet list.',
        whenToUse: [
          'Long-form sales pages, coaching/course launches, and deep service pages.',
        ],
        whenNotToUse: [
          'Short social ads, UX microcopy, or urgent 2-sentence announcements.',
        ],
        simpleExample:
          'Problem: Independent designers underprice retainers. Amplify: One scope creep project wipes out your margin for the month. Story: Last year, Mira rebuilt her scoping doc after working 60-hour weeks for flat fees. Transformation: Today she presents clear tiered scopes in 15 minutes. Offer: Join the Pricing & Scoping Workshop ($149). Response: Reserve your seat before Thursday.',
        professionalExample:
          'Problem: B2B founders write product pages packed with engineering language that buyers bounce from in seconds. Amplify: Every confused visitor represents paid traffic or referrals lost before a single demo call. Story/Solution: After rewriting 20+ technical SaaS homepages, we noticed every winning rewrite followed a 4-question clarity check. Transformation: Teams move from feature lists to crystal-clear buyer outcomes. Offer: Book our 5-day Homepage Messaging Sprint with full rewrite and wireframes. Response: Apply for one of two monthly slots below.',
        realWorldApplications: [
          'Course and workshop sales pages',
          'Long-form launch emails',
          'Founder-led service pages',
        ],
        badApplication:
          'Writing a fake "rags-to-riches" sob story for the Story step when selling a mundane software utility.',
        howToImprove:
          'Keep the Story completely true and proportional to the product—ordinary honest moments persuade better than invented drama.',
        commonMistake:
          'Spending 80% of the page on Problem/Amplify and rushing the Offer and Response.',
        limitations: [
          'Too long for cold traffic on impulse buys without strong hooks.',
        ],
        overlapsWith: ['PAS', 'AIDA', 'Star-Story-Solution'],
        practicePrompt:
          'Outline all 6 PASTOR beats for a local physiotherapy clinic launching a desk-worker mobility program.',
      },
      {
        id: 'star-story-solution',
        name: 'Star-Story-Solution',
        category: '1. Copywriting Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Traditional direct-response storytelling structure used across print ads, advertorials, and video scripts.',
        purpose:
          'Lead with a relatable protagonist and real struggle before introducing the product as the turning-point tool.',
        definition:
          'A three-part narrative sales structure featuring a recognizable character (Star), their journey through conflict (Story), and the resolution enabled by the offer (Solution).',
        psychologyOrFoundation:
          'Uses character identification and narrative transportation: readers lower their sales guard when following a human story.',
        structure: [
          'Star: Introduce a relatable protagonist (customer, founder, or archetypal buyer).',
          'Story: Walk through their obstacle, failed attempts, and turning point.',
          'Solution: Show how the product/method resolved the obstacle and invite the reader to get the same result.',
        ],
        howItWorks:
          'Makes the product feel earned inside a real human context rather than dropped out of thin air.',
        whenToUse: [
          'Case-study emails, founder origin pages, advertorials, and video ads.',
        ],
        whenNotToUse: [
          'Comparison tables, documentation, or buyers who already know the product and just want pricing.',
        ],
        simpleExample:
          'Star: Priya runs a 12-seat bakery. Story: Every Sunday night she spent three hours guessing Monday’s dough prep, wasting flour on slow days and selling out early on busy ones. Solution: Using BakeForecast’s simple weather-and-history log, she cut waste and gained back her Sunday evenings.',
        professionalExample:
          'Star: When Dev took over customer education at a 90-person fintech, onboarding calls were booked three weeks out. Story: Adding more help articles didn’t reduce wait times—users didn’t read 2,000-word docs while setting up payroll. Switching to 90-second interactive checklists dropped setup friction immediately. Solution: See how WalkthroughKit embeds directly inside your product flows.',
        realWorldApplications: [
          'Customer spotlight newsletters',
          'Advertorials',
          'Founder video scripts',
        ],
        badApplication:
          'Making the product itself the "Star" and praising it for five paragraphs.',
        howToImprove:
          'Keep the human character at the center of the Story and let the Solution enter late as the enabler, not the hero.',
        commonMistake:
          'Fabricating or embellishing a composite character while presenting them as a real person.',
        limitations: [
          'Falls flat if the Star does not resemble the target reader.',
        ],
        overlapsWith: ['StoryBrand', 'PASTOR', 'BAB'],
        practicePrompt:
          'Write a 140-word Star-Story-Solution blurb based on a real or clearly labeled hypothetical customer using a noisy-office focus app.',
      },
    ],
  },
  {
    category: '2. Content Writing Frameworks',
    description:
      'Editorial and educational structures that make complex information clear, scannable, and worth finishing.',
    frameworks: [
      {
        id: 'listicle-framework',
        name: 'Purposeful Listicle Structure',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Organize distinct lessons, examples, or tools into a scannable sequence without sacrificing depth.',
        definition:
          'An enumerated editorial format where every numbered point delivers one clear idea, explanation, and practical example.',
        psychologyOrFoundation:
          'Supports chunking and clear expectation-setting—readers know the scope upfront and can track progress.',
        structure: [
          'Specific Promise Headline (scope + audience/outcome)',
          'Framing Intro (why these items matter together)',
          'Numbered Points (Claim -> Explanation -> Example/Action)',
          'Synthesis Conclusion (how to apply them as a whole)',
        ],
        howItWorks:
          'Turns sprawling topics into modular, digestibly paced takeaways.',
        whenToUse: [
          'Roundups, diagnostics, mistakes posts, and social carousels.',
        ],
        whenNotToUse: [
          'Deep single-thread narrative essays or nuanced causal investigations where numbering fragments the logic.',
        ],
        simpleExample:
          '5 Sentence Habits That Make Client Emails Easier to Answer: 1. Put the ask in line two... [explanation + before/after].',
        professionalExample:
          '7 Quiet Friction Points Killing B2B Pricing Pages (With Line-by-Line Fixes): Each item pairs a real buyer hesitation, why it stalls approval, and a rewritten alternative.',
        realWorldApplications: [
          'LinkedIn carousels',
          'Editorial blog guides',
          'Newsletter roundups',
        ],
        badApplication:
          '"10 Marketing Tips": 1. Know your audience. 2. Be consistent. 3. Add value... (one-sentence platitudes with zero examples).',
        howToImprove:
          'Cut generic items, add a concrete example under every number, and order points by importance or sequence.',
        commonMistake:
          'Padding weak items just to hit a round number like "10" or "25".',
        limitations: [
          'Can feel shallow if points aren’t connected by an overarching thesis.',
        ],
        overlapsWith: ['Mistake-Based Content', 'Step-by-Step Structure'],
        practicePrompt:
          'Outline a 5-point listicle on common homepage copy flaws where every point must include a specific "what to fix" action.',
      },
      {
        id: 'how-to-step-by-step',
        name: 'How-To & Step-by-Step Tutorial Structure',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Help a reader complete a real task accurately from start to finish.',
        definition:
          'A chronological instructional framework pairing prerequisites, sequential actions, decision forks, and verification checks.',
        psychologyOrFoundation:
          'Reduces extraneous cognitive load by matching the order of text to the order of physical or mental execution.',
        structure: [
          'Outcome & Prerequisites (what you will achieve + what you need first)',
          'Sequential Action Steps (verb-first steps with why + example)',
          'Troubleshooting / Edge Cases (what goes wrong at step X)',
          'Verification Check (how to know it worked)',
        ],
        howItWorks:
          'Eliminates assumed steps—the main reason tutorials fail beginners.',
        whenToUse: [
          'Tutorials, SOPs, educational articles, and onboarding docs.',
        ],
        whenNotToUse: [
          'Opinion pieces or persuasion copy where the reader has not yet decided *whether* to care.',
        ],
        simpleExample:
          'How to Write a Clear Error Message in 4 Steps: 1. State what happened plainly. 2. Name the cause if known. 3. Give one fix action. 4. Check tone.',
        professionalExample:
          'How to Conduct a 30-Minute Voice-of-Customer Audit: Prerequisites (20 real reviews or support tickets), Step 1 (Tag exact pain phrases verbatim), Step 2 (Group by stage of awareness), Step 3 (Verify frequency vs outlier complaints), Verification Check (Can you write 3 headlines using customer words?).',
        realWorldApplications: [
          'SEO how-to guides',
          'Product documentation',
          'Educational newsletters',
        ],
        badApplication:
          'Step 1: Set up your strategy. Step 2: Write great copy. Step 3: Optimize results.',
        howToImprove:
          'Make every step observable and testable; replace "write great copy" with the exact micro-actions required.',
        commonMistake:
          'Skipping "obvious" intermediate steps because of the curse of knowledge.',
        limitations: [
          'Needs careful scoping so it doesn’t turn into an encyclopedia.',
        ],
        overlapsWith: ['What-Why-How', 'Listicle'],
        practicePrompt:
          'Write a 5-step how-to outline teaching a beginner how to edit a bloated 300-word email down to 120 words.',
      },
      {
        id: 'myth-vs-fact',
        name: 'Myth vs. Fact (Pattern-Breaking Explainer)',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Correct widespread misconceptions before teaching the true principle.',
        definition:
          'A contrast framework that states a common belief, explains why people believe it, demonstrates why it breaks, and replaces it with a grounded truth.',
        psychologyOrFoundation:
          'Uses expectation violation and curiosity: challenging a familiar assumption earns immediate attention.',
        structure: [
          'The Common Myth (stated fairly, without strawmanning)',
          'Why People Believe It (the grain of truth or origin)',
          'Why It Fails in Practice (evidence or reasoning)',
          'The Grounded Alternative (what actually works instead)',
        ],
        howItWorks:
          'Validating why the myth sounds smart prevents defensive pushback before you correct it.',
        whenToUse: [
          'Thought leadership, educational social posts, and onboarding objections.',
        ],
        whenNotToUse: [
          'Audiences who do not even know the topic well enough to hold the misconception.',
        ],
        simpleExample:
          'Myth: Shorter copy is always better. Why it persists: Busy readers hate fluff. Why it fails: Cutting proof and clarity makes short copy confusing. Reality: Copy should be as short as possible while answering every key question.',
        professionalExample:
          'Myth: AEO/GEO requires stuffing FAQ blocks full of repetitive keywords for AI bots. Why it persists: Every new channel triggers shortcut formulas. Reality: Clear definitions, verifiable specifics, and logical heading hierarchy help both human readers and retrieval systems parse your expertise accurately.',
        realWorldApplications: [
          'LinkedIn thought leadership',
          'SEO misconception articles',
          'Sales objection FAQs',
        ],
        badApplication:
          'Myth: Idiots think headlines matter. Fact: Only aesthetics matter!',
        howToImprove:
          'Treat the misconception respectfully and back your "Fact" with transparent reasoning.',
        commonMistake:
          'Attacking an absurd strawman nobody actually believes.',
        limitations: [
          'Overuse makes a writer sound perpetually argumentative.',
        ],
        overlapsWith: ['Contrarian Thesis', 'Opinion-Argument-Evidence'],
        practicePrompt:
          'Write a Myth vs. Fact section dismantling the belief that "copywriting means using fancy vocabulary."',
      },
      {
        id: 'mistake-based-content',
        name: 'Mistake-Based Content Framework',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Teach high-value lessons through recognizable errors and how to repair them.',
        definition:
          'An educational structure centered on diagnosing a common mistake, exposing its hidden cost, and showing the repaired version.',
        psychologyOrFoundation:
          'Triggers loss aversion and self-diagnosis ("Wait—am I doing that right now?").',
        structure: [
          'The Mistake (with a recognizable example)',
          'Why It Happens (the well-meaning instinct behind it)',
          'The Hidden Cost (what it breaks for the reader/business)',
          'The Exact Fix (rewritten or corrected approach)',
        ],
        howItWorks:
          'People often ignore abstract "best practices" but immediately inspect their own work when shown a concrete mistake.',
        whenToUse: [
          'Tutorials, teardown newsletters, social threads, and editing lessons.',
        ],
        whenNotToUse: [
          'Contexts where readers need foundational positive orientation before critique.',
        ],
        simpleExample:
          'Mistake: Opening an article with "Since the dawn of time..." Fix: Start inside the exact problem the reader clicked to solve.',
        professionalExample:
          'Mistake: Writing "We help companies scale faster" on a homepage hero. Why it happens: Founders try to include every segment. Cost: Every visitor thinks it’s generic. Fix: Name the specific bottleneck and buyer in line one.',
        realWorldApplications: [
          'Teardown threads',
          'Writing workshops',
          'Problem-solving blog posts',
        ],
        badApplication:
          'Listing 10 mistakes without showing what the corrected version looks like.',
        howToImprove:
          'Always pair every mistake with a concrete Before -> After fix.',
        commonMistake:
          'Mocking beginners instead of diagnosing the reasonable instinct behind the error.',
        limitations: [
          'Needs balance with constructive methods so readers know what to build, not only what to avoid.',
        ],
        overlapsWith: ['PAS', 'Before-After'],
        practicePrompt:
          'Create 3 Mistake -> Cost -> Fix blocks for B2B case studies.',
      },
      {
        id: 'comparison-framework',
        name: 'Structured Comparison Framework',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Help high-intent readers choose confidently between two options, approaches, or products.',
        definition:
          'An objective evaluation structure comparing alternatives across shared criteria, trade-offs, and best-fit scenarios.',
        psychologyOrFoundation:
          'Reduces decision fatigue and choice paralysis by organizing scattered attributes into clear decision rules.',
        structure: [
          'Who Is Comparing These & Why',
          'Quick Decision Summary (Choose A if... / Choose B if...)',
          'Dimension-by-Dimension Comparison',
          'Trade-Offs & Hidden Limitations',
          'Final Recommendation by Use Case',
        ],
        howItWorks:
          'Honest trade-offs build far more credibility than rigged "Option A wins 100% of rows" scorecards.',
        whenToUse: [
          'Bottom-of-funnel SEO posts, pricing tiers, tool evaluations, and editorial guides.',
        ],
        whenNotToUse: [
          'Early-awareness inspiration where the reader hasn’t recognized the problem yet.',
        ],
        simpleExample:
          'Content Writing vs. Copywriting: Compare on primary goal, time horizon, structure, and success signals, then show when to combine both.',
        professionalExample:
          'Long-Form Sales Page vs. Minimal Landing Page: Compare across product price, audience awareness, objection complexity, and traffic source—never declaring one universally superior.',
        realWorldApplications: [
          'Competitor comparison pages',
          'Editorial buyer guides',
          'Framework selection guides',
        ],
        badApplication:
          'Giving your own product 5 green checkmarks and every competitor 5 red X marks.',
        howToImprove:
          'Acknowledge where the alternative genuinely wins; readers trust you when you tell them who shouldn’t choose Option A.',
        commonMistake:
          'Comparing mismatched dimensions or hiding disqualifying limitations.',
        limitations: [
          'Becomes outdated quickly if pricing or specs shift.',
        ],
        overlapsWith: ['Decision Tree', 'Matrix Grid'],
        practicePrompt:
          'Compare PAS vs. BAB across 4 criteria: Emotional Tone, Best Awareness Stage, Ideal Length, and Main Risk.',
      },
      {
        id: 'case-study-structure',
        name: 'Evidence-First Case Study Structure',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Prove capability and process through a real, verifiable before-and-after transformation.',
        definition:
          'A structured narrative proof piece detailing initial baseline, constraints, interventions, verified outcomes, and transferable lessons.',
        psychologyOrFoundation:
          'Combines social proof with mechanism clarity—skeptical readers believe results when they see the constraints and steps that produced them.',
        structure: [
          'Subject & Starting Context (with honest constraints)',
          'The Core Challenge / Bottleneck',
          'Decisions & Execution (what was tried and why)',
          'Verified Outcome (only real, verifiable changes)',
          'Transferable Takeaway',
        ],
        howItWorks:
          'Highlights the *thinking* behind the result so prospects trust your judgment, not just luck.',
        whenToUse: [
          'B2B trust pages, portfolio pieces, authority posts, and sales enablement.',
        ],
        whenNotToUse: [
          'When you lack real verifiable details—never invent case-study numbers.',
        ],
        simpleExample:
          'A local bookstore reorganized shelf cards around reader moods instead of publisher genres; staff noticed browsers asking for specific recommendations more easily.',
        professionalExample:
          'Documenting how a SaaS onboarding rewrite replaced jargon tooltips with task-based copy, detailing exact before/after wording, constraints from engineering, and qualitative user feedback.',
        realWorldApplications: [
          'Agency portfolios',
          'B2B landing pages',
          'LinkedIn carousel teardowns',
        ],
        badApplication:
          '"Client X hired us and we 500x’d their revenue overnight with our secret sauce!"',
        howToImprove:
          'Show the constraints, what didn’t work at first, and the exact copy or structural choices made.',
        commonMistake:
          'Skipping the constraints and turning the case study into an implausible victory lap.',
        limitations: [
          'Weakened severely if confidentiality strips out all specifics.',
        ],
        overlapsWith: ['Star-Story-Solution', 'Claim-Evidence-Reasoning'],
        practicePrompt:
          'Structure a 5-section case study outline for a newsletter redesign (use qualitative observations rather than invented metrics).',
      },
      {
        id: 'what-why-how',
        name: 'What – Why – How',
        category: '2. Content Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Teach any concept clearly from definition to motivation to action.',
        definition:
          'A clean three-part educational structure: define the concept (What), establish its importance (Why), and demonstrate execution (How).',
        psychologyOrFoundation:
          'Respects adult learning motivation—adults retain "How" only after "Why" justifies the mental effort.',
        structure: [
          'What: Plain-English definition without jargon.',
          'Why: Real-world impact and cost of ignoring it.',
          'How: Concrete steps, examples, and application.',
        ],
        howItWorks:
          'Simple enough to outline in 60 seconds on paper for speeches, emails, or tutorials.',
        whenToUse: [
          'Educational posts, onboarding explainers, and short training lessons.',
        ],
        whenNotToUse: [
          'Complex multi-argument persuasive essays requiring counter-arguments.',
        ],
        simpleExample:
          'What: Active voice puts the doer before the action. Why: It cuts clutter and clarifies responsibility. How: Swap "The report was written by Maya" to "Maya wrote the report."',
        professionalExample:
          'Explaining "Message Hierarchy" to a product team: What it means on a page, Why scrambled hierarchy loses buyers in 5 seconds, and How to rank 3 headline layers.',
        realWorldApplications: [
          'LinkedIn posts',
          'Training docs',
          'Newsletter explainers',
        ],
        badApplication:
          'Spending 800 words on "What" and leaving 2 vague sentences for "How."',
        howToImprove:
          'Keep "What" tight (1–2 paragraphs) and devote most space to actionable "How" examples.',
        commonMistake:
          'Assuming "What" is enough and forgetting to connect it to why the reader should care.',
        limitations: [
          'Too linear for controversial topics with strong counter-opinions.',
        ],
        overlapsWith: ['How-To Structure', 'Educational Storytelling'],
        practicePrompt:
          'Write a 150-word What-Why-How mini-lesson on "Sentence Rhythm."',
      },
      {
        id: 'claim-evidence-reasoning',
        name: 'Claim – Evidence – Reasoning (CER)',
        category: '2. Content Writing Frameworks',
        classification: 'established-framework',
        origin:
          'Widely used in academic, scientific, and analytical writing instruction (aligned with Toulmin’s argumentation model).',
        purpose:
          'Build disciplined, persuasive arguments where conclusions never float free of proof.',
        definition:
          'A three-part analytical unit pairing a clear assertion (Claim), verifiable support (Evidence), and explicit logic linking the two (Reasoning).',
        psychologyOrFoundation:
          'Prevents assertion bias; forces the writer to show *why* the evidence proves the claim rather than hoping the reader connects the dots.',
        structure: [
          'Claim: One specific, falsifiable statement.',
          'Evidence: Verifiable facts, observations, primary quotes, or textual examples.',
          'Reasoning: Explicit explanation of how that evidence supports the claim.',
        ],
        howItWorks:
          'Immediately exposes hand-waving—if you cannot write the Reasoning sentence, your Evidence does not actually prove your Claim.',
        whenToUse: [
          'Thought leadership, whitepapers, industry analysis, and opinion essays.',
        ],
        whenNotToUse: [
          'Purely poetic or emotional micro-stories.',
        ],
        simpleExample:
          'Claim: Vague verbs weaken landing page headlines. Evidence: "Optimize your workflow solutions" gives the reader no concrete picture, whereas "Track client approvals in one screen" names the action and place. Reasoning: Concrete verbs reduce mental translation effort.',
        professionalExample:
          'Claim: Copying competitor SaaS headlines hurts conversion clarity. Evidence: When five project tools all promise "Work smarter together," buyers cannot tell which one fits a creative studio vs. an engineering sprint. Reasoning: Shared category clichés erase differentiation at the exact moment buyers compare tabs.',
        realWorldApplications: [
          'Opinion articles',
          'Research summaries',
          'Executive memos',
        ],
        badApplication:
          'Claim: Email is dead. Evidence: My friend never checks Gmail. Reasoning: Therefore nobody reads emails.',
        howToImprove:
          'Check whether your Evidence is representative and whether your Reasoning addresses obvious exceptions.',
        commonMistake:
          'Dropping a fact or quote without adding the Reasoning sentence explaining what it actually proves.',
        limitations: [
          'Can sound overly academic if transitions are stiff.',
        ],
        overlapsWith: ['Toulmin Model', 'Opinion-Argument-Evidence'],
        practicePrompt:
          'Write one tight CER paragraph arguing why writers should draft headlines *after* drafting body copy (or vice versa).',
      },
    ],
  },
  {
    category: '3. Storytelling Frameworks',
    description:
      'Narrative structures for turning true events, customer journeys, and observations into memorable meaning.',
    frameworks: [
      {
        id: 'three-act-arc',
        name: 'Three-Act Narrative Arc (Setup, Confrontation, Resolution)',
        category: '3. Storytelling Frameworks',
        classification: 'established-framework',
        origin:
          'Rooted in classical dramatic theory (Aristotle’s Poetics) and modern screenwriting/narrative craft.',
        purpose:
          'Give any story—short or long—momentum, stakes, and a satisfying emotional payoff.',
        definition:
          'A narrative progression moving from normal world and inciting disruption (Act 1), through escalating obstacles and choice (Act 2), to climax and changed reality (Act 3).',
        psychologyOrFoundation:
          'Sustains curiosity via unresolved tension (Zeigarnik effect) until the central question resolves.',
        structure: [
          'Act 1 (Setup): Character, normal state, and the disruption/problem.',
          'Act 2 (Confrontation): Failed fixes, rising stakes, and the critical insight/choice.',
          'Act 3 (Resolution): Turning action, result, and what changed permanently.',
        ],
        howItWorks:
          'Without Act 2 friction, a story is just a timeline ("this happened, then that happened"). Conflict creates meaning.',
        whenToUse: [
          'Founder stories, customer case narratives, long-form articles, and keynote talks.',
        ],
        whenNotToUse: [
          'Quick reference tables or urgent system error messages.',
        ],
        simpleExample:
          'Act 1: Sam launched his newsletter expecting subscribers to love deep essays, but opens dropped weekly. Act 2: He cut frequency, tried gimmicks, and nearly quit—until one reader admitted the emails felt like textbooks. Act 3: Switching to one sharp weekly story brought replies back.',
        professionalExample:
          'Documenting a product team’s 6-month redesign: initial assumption (Act 1), user testing exposing confusion and internal debate (Act 2), and simplified workflow launch (Act 3).',
        realWorldApplications: [
          'About pages',
          'Case studies',
          'Story-based newsletters',
        ],
        badApplication:
          'Act 1: We started a company. Act 2: Everyone loved us. Act 3: Now we’re huge.',
        howToImprove:
          'Include a genuine obstacle, wrong turn, or trade-off in Act 2—perfection is boring and unbelievable.',
        commonMistake:
          'Skipping the struggle and turning Act 2 into a smooth victory montage.',
        limitations: [
          'Takes more word count than direct problem-solution bullets.',
        ],
        overlapsWith: ['Star-Story-Solution', 'Sparkline'],
        practicePrompt:
          'Write a 150-word Three-Act story about a writer overcoming a real or realistic creative block.',
      },
      {
        id: 'sparkline-contrast',
        name: 'Sparkline (What Is vs. What Could Be)',
        category: '3. Storytelling Frameworks',
        classification: 'established-framework',
        origin:
          'Identified and named by presentation designer Nancy Duarte (*Resonate*, 2010) after analyzing great speeches.',
        purpose:
          'Maintain energy across longer persuasive narratives by oscillating between current reality and a better possibility.',
        definition:
          'A rhythmic narrative pattern moving repeatedly between "what is" (honest status quo) and "what could be" (compelling future), ending in a "new bliss" call to action.',
        psychologyOrFoundation:
          'Contrast refreshes attention and builds emotional desire for change without sounding like a one-note complaint.',
        structure: [
          'Baseline ("What Is"): Acknowledge shared current reality.',
          'Vision ("What Could Be"): Show the achievable improvement.',
          'Oscillation: Alternate obstacles/evidence with possibilities.',
          'New Bliss: Paint the lasting payoff after action.',
        ],
        howItWorks:
          'Prevents the middle of long-form copy or manifestos from sagging.',
        whenToUse: [
          'Brand manifestos, founder letters, launch keynotes, and editorial essays.',
        ],
        whenNotToUse: [
          'Short product descriptions or tactical how-to tutorials.',
        ],
        simpleExample:
          'Today, teams spend mornings decoding 40-message threads (what is). Imagine reading one 3-line morning brief (what could be). Yet most tools add more pings (what is)—unless communication lives beside the actual decision (what could be).',
        professionalExample:
          'Used in an editorial essay contrasting AI-slop content factories ("what is") with deliberate, research-backed human writing ("what could be").',
        realWorldApplications: [
          'Brand manifestos',
          'Long-form launch letters',
          'Thought-leadership essays',
        ],
        badApplication:
          'Staying stuck in "what is" doom for 10 paragraphs without offering a single "what could be" lift.',
        howToImprove:
          'Ensure every "what could be" jump is grounded in real capability, not wishful thinking.',
        commonMistake:
          'Switching so fast between poles that the reader gets whiplash.',
        limitations: [
          'Requires strong editorial rhythm; clumsy transitions feel repetitive.',
        ],
        overlapsWith: ['BAB', 'Three-Act Arc'],
        practicePrompt:
          'Draft a 4-beat Sparkline opening (120 words) for a manifesto about slow, thoughtful journalism.',
      },
      {
        id: 'anecdote-lesson-bridge',
        name: 'Micro-Story: Anecdote – Insight – Bridge',
        category: '3. Storytelling Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Turn an ordinary 3-sentence daily observation into an engaging opening for social posts, newsletters, or ads.',
        definition:
          'A compact storytelling structure that zooms into one concrete moment, extracts one non-obvious insight, and bridges to the reader’s world.',
        psychologyOrFoundation:
          'Concrete sensory openings bypass abstract fatigue; readers picture a real moment instantly.',
        structure: [
          'Anecdote: Start inside a specific moment, line of dialogue, or observation (no throat-clearing).',
          'Insight: Name the pattern or principle revealed by that moment.',
          'Bridge: Connect that principle to the reader’s work or decision.',
        ],
        howItWorks:
          'Proves you don’t need dramatic life events to tell memorable stories—ordinary details carry universal lessons.',
        whenToUse: [
          'Newsletter intros, LinkedIn posts, speech openings, and email hooks.',
        ],
        whenNotToUse: [
          'When the anecdote is stretched or forced onto an unrelated product pitch.',
        ],
        simpleExample:
          'Anecdote: At a hardware store, I watched a buyer put back a drill because the box listed "torque ratings" instead of "drills brick and tile." Insight: Experts buy specs; everyday buyers buy jobs done. Bridge: Check your homepage—are you selling torque or brick?',
        professionalExample:
          'Observing a customer support rep rewrite a canned macro during a live call, extracting the rule that empathy beats policy phrasing, and bridging into UX microcopy.',
        realWorldApplications: [
          'Weekly email newsletters',
          'LinkedIn thought leadership',
          'Blog intros',
        ],
        badApplication:
          '"Yesterday I saw a dog chasing its tail. That’s just like your SEO strategy! Buy my audit."',
        howToImprove:
          'Ensure the Insight naturally grows out of the Anecdote—never glue a random story onto a sales pitch.',
        commonMistake:
          'Writing 300 words of story setup before getting to the point.',
        limitations: [
          'Overusing the "coffee shop observation -> marketing lesson" cliché feels artificial unless the observation is genuinely sharp.',
        ],
        overlapsWith: ['Story-Based Openings'],
        practicePrompt:
          'Recall one real conversation or sign you saw this week and write a tight Anecdote-Insight-Bridge post (under 130 words).',
      },
    ],
  },
  {
    category: '4. Headline Frameworks',
    description:
      'Proven opening patterns for earning the next sentence across articles, landing pages, emails, and social feeds.',
    frameworks: [
      {
        id: 'outcome-plus-objection-headline',
        name: 'Outcome + Objection-Handler Headline',
        category: '4. Headline Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Promise a desirable result while immediately disarming the reader’s main reason to doubt or dismiss it.',
        definition:
          'A direct benefit headline paired with an "even if" or "without" qualifier that removes the biggest perceived barrier.',
        psychologyOrFoundation:
          'Addresses desire and skepticism in the same breath, increasing belief before the reader bounces.',
        structure: [
          '[Specific Outcome] + [Without Common Pain / Even If Common Constraint]',
        ],
        howItWorks:
          'Shows you understand the reader’s real-world limitations, not just their wish list.',
        whenToUse: [
          'Landing page heroes, lead magnets, how-to articles, and ads.',
        ],
        whenNotToUse: [
          'When the "without" claim is unrealistic or dishonest.',
        ],
        simpleExample:
          'Write clear weekly newsletters in 45 minutes—without staring at a blank screen on Sunday night.',
        professionalExample:
          'Run clean multi-warehouse inventory audits in half a day—without shutting down weekend shipping.',
        realWorldApplications: [
          'SaaS hero headlines',
          'Lead-magnet titles',
          'Meta ads',
        ],
        badApplication:
          'Lose 30 Pounds in 7 Days Without Diet or Exercise!',
        howToImprove:
          'Make both the outcome and the removed obstacle grounded in your product’s actual mechanism.',
        commonMistake:
          'Adding a fake "without" clause that contradicts basic reality.',
        limitations: [
          'Feels repetitive if every headline on a site uses "without X."',
        ],
        overlapsWith: ['4Us', 'Benefit-Driven Headlines'],
        practicePrompt:
          'Write 3 Outcome + Objection-Handler headlines for a beginner accounting tool for freelancers.',
      },
      {
        id: 'curiosity-gap-headline',
        name: 'Specific Curiosity-Gap Hook',
        category: '4. Headline Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Open an intriguing information gap anchored in a specific subject so readers click to resolve it—without cheap clickbait.',
        definition:
          'A headline that reveals enough concrete context to establish relevance while withholding the surprising reason, mechanism, or lesson.',
        psychologyOrFoundation:
          'Based on George Loewenstein’s information-gap perspective on curiosity: curiosity peaks when we know *just enough* to sense a missing piece.',
        structure: [
          '[Specific Context / Surprising Contrast] + [Withheld Mechanism or Lesson]',
        ],
        howItWorks:
          'Earns attention without overpromising—as long as the body copy actually delivers the answer quickly.',
        whenToUse: [
          'Editorial articles, newsletters, LinkedIn/X hooks, and story-led emails.',
        ],
        whenNotToUse: [
          'Urgent navigation labels, pricing pages, or pure search queries where clarity beats mystery.',
        ],
        simpleExample:
          'The 3-word change that fixed our confusing checkout button.',
        professionalExample:
          'Why our highest-rated blog post brought zero qualified demos—and what replaced it.',
        realWorldApplications: [
          'Email subject lines',
          'Editorial essays',
          'Social hooks',
        ],
        badApplication:
          'You Won’t Believe What Happened When We Changed One Thing!',
        howToImprove:
          'Name the specific domain ("checkout button," "demo requests") so only relevant readers click—and deliver the exact answer within the first two paragraphs.',
        commonMistake:
          'Being so vague ("This changed everything") that readers feel baited and resentful.',
        limitations: [
          'Fails on search engines if the headline hides the core topic keyword completely.',
        ],
        overlapsWith: ['4Us', 'Contrarian Hook'],
        practicePrompt:
          'Rewrite "You won’t believe this copywriting trick" into 2 honest, specific curiosity headlines.',
      },
      {
        id: 'contrarian-diagnostic-headline',
        name: 'Contrarian / Assumption-Challenge Headline',
        category: '4. Headline Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Stand out in a saturated market by challenging a standard industry habit with reasoned substance.',
        definition:
          'A hook that names a widely accepted rule and proposes why it backfires under specific conditions.',
        psychologyOrFoundation:
          'Disrupts habitual scrolling and signals original, independent thinking—crucial in high-sophistication markets.',
        structure: [
          '[Stop/Why X Common Practice] + [Actually Hurts Y] + [Under Z Condition]',
        ],
        howItWorks:
          'Signals authority instantly if you back the headline with genuine nuance rather than empty outrage.',
        whenToUse: [
          'Thought leadership, LinkedIn/X posts, newsletter essays, and mature B2B markets.',
        ],
        whenNotToUse: [
          'When you are being contrarian purely for shock value without a real alternative.',
        ],
        simpleExample:
          'Why writing "short and punchy" copy often lowers trust on high-ticket pages.',
        professionalExample:
          'Stop opening B2B case studies with client logos—lead with the constraint you didn’t expect.',
        realWorldApplications: [
          'Thought leadership essays',
          'LinkedIn/X openers',
          'Podcast/video titles',
        ],
        badApplication:
          'Everything You Know About Marketing Is A Total Lie!',
        howToImprove:
          'Narrow the claim ("on high-ticket pages," "for technical buyers") so smart practitioners nod instead of rolling their eyes.',
        commonMistake:
          'Making a sweeping contrarian claim in the headline, then walking it back weakly in paragraph two.',
        limitations: [
          'Audience fatigue sets in fast if every post you publish is a hot take.',
        ],
        overlapsWith: ['Myth vs. Fact', 'Contrarian Thesis'],
        practicePrompt:
          'Write 2 nuanced contrarian headlines about a common habit in your own industry.',
      },
    ],
  },
  {
    category: '5. Persuasion Frameworks',
    description:
      'Strategic diagnostic lenses—especially Eugene Schwartz’s models—that govern *what* to say before you choose *how* to phrase it.',
    frameworks: [
      {
        id: 'schwartz-awareness',
        name: "Eugene Schwartz's Five Stages of Awareness",
        category: '5. Persuasion Frameworks',
        classification: 'established-framework',
        origin:
          'Formalized by copywriter Eugene Schwartz in *Breakthrough Advertising* (1966).',
        purpose:
          'Match your headline and opening argument to what the buyer already knows—or does not yet know.',
        definition:
          'A diagnostic spectrum classifying prospects from Most Aware (ready for an offer) down to Completely Unaware (need a story or identity hook first).',
        psychologyOrFoundation:
          'Meets the reader’s current mental model; pitching product specs to an Unaware reader creates instant rejection.',
        structure: [
          '1. Most Aware: Knows your product and wants the deal -> Lead with offer/terms.',
          '2. Product Aware: Knows your product, not yet convinced -> Lead with proof, differentiation, and risk reversal.',
          '3. Solution Aware: Knows the desired result/category, not your product -> Lead with mechanism and outcome.',
          '4. Problem Aware: Feels the pain, doesn’t know solutions exist -> Lead with empathy and problem clarity.',
          '5. Unaware: Doesn’t recognize the problem yet -> Lead with story, curiosity, or surprising observation.',
        ],
        howItWorks:
          'Determines your opening angle and how much education must happen before the CTA.',
        whenToUse: [
          'Before writing ANY landing page, ad, email sequence, or article.',
        ],
        whenNotToUse: [
          'Never skip this—even when choosing a simpler template like PAS, awareness dictates whether PAS fits.',
        ],
        simpleExample:
          'Most Aware: "20% off Annual Plans through Sunday." Problem Aware: "Tired of losing track of client invoices every month?"',
        professionalExample:
          'A cyber-audit consultancy writes a story-led LinkedIn essay for Unaware founders ("Why one shared vendor spreadsheet caused a weekend lockout"), a mechanism page for Solution Aware buyers, and a transparent scope/price page for Most Aware referrals.',
        realWorldApplications: [
          'Funnel architecture',
          'Ad-to-landing-page message match',
          'Email segmentation',
        ],
        badApplication:
          'Running a "50% Off Our Enterprise Suite!" ad to cold Unaware prospects who don’t know what the category does.',
        howToImprove:
          'Identify the exact awareness stage of your traffic source first, then write the opening strictly for that stage.',
        commonMistake:
          'Writing every page as if the visitor is already Product Aware.',
        limitations: [
          'Mixed traffic pages must bridge multiple stages smoothly using clear hierarchy.',
        ],
        overlapsWith: ['Market Sophistication', 'Message-Market Match'],
        practicePrompt:
          'Write 5 different headlines for one ergonomic desk chair—one for each of Schwartz’s 5 stages.',
      },
      {
        id: 'market-sophistication',
        name: "Eugene Schwartz's Five Stages of Market Sophistication",
        category: '5. Persuasion Frameworks',
        classification: 'established-framework',
        origin:
          'Formalized by Eugene Schwartz in *Breakthrough Advertising* (1966).',
        purpose:
          'Adapt your positioning and claims based on how many competing promises buyers have already heard.',
        definition:
          'A five-stage model tracking market maturity from first-to-market direct claims up through mechanism differentiation and identity/experience positioning.',
        psychologyOrFoundation:
          'Accounts for habituation and claim fatigue: once buyers hear "lose weight fast" fifty times, louder claims stop working.',
        structure: [
          'Stage 1 (First in market): State the direct claim simply.',
          'Stage 2 (Early competition): Expand/sharpen the claim with specifics.',
          'Stage 3 (Saturated claims): Introduce a new *Unique Mechanism* explaining how it works.',
          'Stage 4 (Mechanism competition): Improve/specify the mechanism and proof.',
          'Stage 5 (Exhausted skepticism): Lead with identification, story, brand worldview, and trust.',
        ],
        howItWorks:
          'Stops writers from shouting bigger adjectives in crowded markets where buyers only trust mechanisms or lived identity.',
        whenToUse: [
          'Positioning products in crowded categories (SaaS, fitness, agencies, courses, e-commerce).',
        ],
        whenNotToUse: [
          'Genuine zero-competition internal tools where simple clarity suffices.',
        ],
        simpleExample:
          'In a Stage 1 market: "Automate your invoices." In a Stage 3+ market: "Invoice reminders that match your client’s approval cycle so finance pays without awkward chasing."',
        professionalExample:
          'In crowded email-marketing SaaS (Stage 4–5), promising "Grow your list fast" is invisible; leading with a sharp mechanism ("deliverability-first plain-text routing") or identity ("for independent publishers who hate bloat") breaks through.',
        realWorldApplications: [
          'Brand positioning',
          'Ad angle strategy',
          'Homepage differentiation',
        ],
        badApplication:
          'Entering a Stage 5 market (skincare or coaching) with a Stage 1 headline: "Get Clear Skin Fast!"',
        howToImprove:
          'Audit your top 10 competitors’ headlines; if they all make the same claim, shift to mechanism or identity.',
        commonMistake:
          'Trying to beat competitors by adding exaggerated adjectives ("Ultimate, Revolutionary, 10x").',
        limitations: [
          'Sophistication varies by sub-niche; first-time buyers inside a mature market may still respond to clarity.',
        ],
        overlapsWith: ['Unique Mechanism', 'Big Idea', 'Schwartz Awareness'],
        practicePrompt:
          'Diagnose the sophistication stage of project-management software and write a Stage 3–4 mechanism headline.',
      },
      {
        id: 'unique-mechanism-rule-of-one',
        name: 'Unique Mechanism, Big Idea & Rule of One',
        category: '5. Persuasion Frameworks',
        classification: 'practitioner-heuristic',
        origin:
          'Direct-response principles rooted in Eugene Schwartz (*Breakthrough Advertising*), David Ogilvy ("Big Idea"), and Mark Ford / AWAI teachings ("Rule of One").',
        purpose:
          'Give every persuasive piece a singular, memorable spine instead of scattering five diluted messages.',
        definition:
          'Three interlocking rules: focus on ONE reader/idea/promise/action (Rule of One), anchor it in ONE fresh intellectual hook (Big Idea), and explain the specific *how* behind the result (Unique Mechanism).',
        psychologyOrFoundation:
          'Single-focus clarity increases recall and belief; naming a concrete mechanism explains why *this* works when past attempts failed.',
        structure: [
          'Rule of One: One target reader + One core emotion/problem + One Big Idea + One clear CTA.',
          'Big Idea: A fresh, intellectually compelling insight that reframes the problem.',
          'Unique Mechanism: The real process, ingredient, or method that produces the outcome.',
        ],
        howItWorks:
          'Prevents committee-written pages that try to speak to everyone and persuade no one.',
        whenToUse: [
          'Sales letters, hero sections, launch campaigns, and flagship thought leadership.',
        ],
        whenNotToUse: [
          'Multi-product e-commerce category pages where browsing multiple SKUs is the goal.',
        ],
        simpleExample:
          'Rule of One: One email to freelance illustrators about one contract clause causing late payments, pointing to one free template.',
        professionalExample:
          'Instead of promising "Better Sleep" (generic), a mattress cover names its Unique Mechanism ("Active dual-zone water circulation keeps core temperature steady through REM cycles") under one clear promise.',
        realWorldApplications: [
          'Flagship landing pages',
          'Direct-response ads',
          'Launch campaigns',
        ],
        badApplication:
          'Cramming three target personas, four unrelated benefits, and three CTAs into one landing hero.',
        howToImprove:
          'Cut secondary offers to links/footers and make sure the mechanism is grounded in genuine product truth—never invent fake proprietary buzzwords.',
        commonMistake:
          'Confusing a gimmicky trademarked name ("Quantum Turbo Engine™") with a real, explainable mechanism.',
        limitations: [
          'Inventing a fake mechanism when none exists destroys credibility.',
        ],
        overlapsWith: ['Market Sophistication', 'Reason Why'],
        practicePrompt:
          'Define the Rule of One (Reader, Big Idea, Real Mechanism, Single CTA) for a cold-brew coffee maker.',
      },
    ],
  },
  {
    category: '6. Argumentation Frameworks',
    description:
      'Disciplined logical structures for building persuasive essays, executive memos, and defensible thought leadership.',
    frameworks: [
      {
        id: 'toulmin-model',
        name: 'The Toulmin Model of Argumentation',
        category: '6. Argumentation Frameworks',
        classification: 'established-framework',
        origin:
          'Developed by British philosopher Stephen Toulmin in *The Uses of Argument* (1958).',
        purpose:
          'Build mature, realistic arguments that hold up under expert scrutiny because they acknowledge limits and counterarguments.',
        definition:
          'A six-part practical reasoning structure: Claim, Grounds (evidence), Warrant (underlying principle), Backing, Qualifier (scope limits), and Rebuttal (counterargument response).',
        psychologyOrFoundation:
          'Builds high-trust authority; smart readers distrust absolute claims and respect writers who state boundaries and address objections proactively.',
        structure: [
          'Claim: Your core conclusion.',
          'Grounds: Facts, examples, or observations supporting it.',
          'Warrant: The logical bridge explaining why Grounds support Claim.',
          'Qualifier: Honest scope ("in most early-stage teams," "when traffic is cold").',
          'Rebuttal: Fair statement and response to the strongest counter-view.',
        ],
        howItWorks:
          'Qualifiers and rebuttals turn fragile hot takes into durable editorial authority.',
        whenToUse: [
          'Whitepapers, thought-leadership essays, B2B strategy memos, and comparison articles.',
        ],
        whenNotToUse: [
          '15-word banner headlines or playful social captions.',
        ],
        simpleExample:
          'Claim: Long-form landing pages often outperform short ones—*when* the product is expensive or unfamiliar (Qualifier). Grounds: Buyers need proof and FAQ answers before risking money. Rebuttal: For a familiar $12 product, shorter copy is faster.',
        professionalExample:
          'An agency strategy memo arguing against daily LinkedIn posting for technical founders unless editorial quality is protected, addressing the "algorithm consistency" counter-argument directly.',
        realWorldApplications: [
          'Executive strategy memos',
          'Industry whitepapers',
          'Thought leadership essays',
        ],
        badApplication:
          'Making sweeping unconditional claims ("Never use short pages!") that collapse at the first exception.',
        howToImprove:
          'Add one explicit Qualifier ("except when...") and one fair Rebuttal ("critics rightly point out...").',
        commonMistake:
          'Ignoring the strongest counterargument instead of answering it head-on.',
        limitations: [
          'Can read dryly if every component is labeled mechanically.',
        ],
        overlapsWith: ['Claim-Evidence-Reasoning', 'Steelman-Then-Refute'],
        practicePrompt:
          'Write a 180-word Toulmin-structured argument on why brands should keep a human editor even if they use AI for brainstorming.',
      },
      {
        id: 'steelman-refute',
        name: 'Steelman-Then-Refute',
        category: '6. Argumentation Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Persuade skeptical or informed readers by articulating the opposing view at its strongest before presenting your counter-case.',
        definition:
          'An argumentative technique where you state the best version of a competing viewpoint fairly, grant what is true in it, and show where a better principle supersedes it.',
        psychologyOrFoundation:
          'Disarms defensive resistance—readers lower their guard when they feel understood rather than caricatured.',
        structure: [
          '1. State the strongest version of the opposing view.',
          '2. Acknowledge where that view genuinely works.',
          '3. Pinpoint the condition or blind spot where it breaks.',
          '4. Present your stronger alternative with evidence.',
        ],
        howItWorks:
          'Signals intellectual honesty, separating genuine experts from internet polemicists.',
        whenToUse: [
          'Contrarian essays, B2B category differentiation, and persuasive op-eds.',
        ],
        whenNotToUse: [
          'Simple product tutorials where there is no debate.',
        ],
        simpleExample:
          'Templates help beginners ship fast when deadlines loom (steelman). Where they fail is when every competitor uses the exact same opener and sounds identical.',
        professionalExample:
          'Granting why automated AI drafting saves surface time for low-stakes internal notes, before demonstrating why outsourcing core brand positioning erodes audience trust.',
        realWorldApplications: [
          'Opinion essays',
          'Sales battlecards',
          'LinkedIn authority posts',
        ],
        badApplication:
          '"Only lazy writers use frameworks" (strawmanning instead of steelmanning).',
        howToImprove:
          'Ask: "Would someone who holds the opposite view agree that my summary of their stance is fair?"',
        commonMistake:
          'Slipping subtle insults into the steelman paragraph.',
        limitations: [
          'Takes discipline and extra lines before you state your own thesis.',
        ],
        overlapsWith: ['Toulmin Model', 'Myth vs. Fact'],
        practicePrompt:
          'Steelman the case for short-form social content, then argue cleanly when long-form essays win instead.',
      },
    ],
  },
  {
    category: '7. Research Frameworks',
    description:
      'Repeatable investigation methods for gathering real customer language, checking facts, and finding original insights without AI crutches.',
    frameworks: [
      {
        id: 'voc-mining',
        name: 'Voice-of-Customer (VoC) Language Mining',
        category: '7. Research Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Replace writer guesswork with the exact phrases, anxieties, and desired outcomes real buyers use.',
        definition:
          'A qualitative research method collecting verbatim quotes from reviews, support tickets, interviews, and forums, sorted into pains, triggers, objections, and desired states.',
        psychologyOrFoundation:
          'Uses linguistic mirroring and fluency: copy written in the buyer’s natural vocabulary feels instantly familiar and accurate.',
        structure: [
          '1. Gather raw sources (interviews, support logs, 2–4 star reviews, community threads).',
          '2. Tag verbatim quotes into 4 buckets: Triggers, Pains, Hesitations/Objections, Desired Outcomes.',
          '3. Spot recurring emotional phrasing and concrete situations.',
          '4. Draft headlines and proof directly from top-frequency themes.',
        ],
        howItWorks:
          'The best copywriting is often editing and arranging what customers already told you.',
        whenToUse: [
          'Before writing any website, landing page, product description, or ad campaign.',
        ],
        whenNotToUse: [
          'Never skip—though beware mistaking one loud outlier complaint for the whole market.',
        ],
        simpleExample:
          'Seeing five 3-star reviews say "great bag, wish the laptop sleeve didn’t sag when half-empty" gives you an exact headline & product improvement angle.',
        professionalExample:
          'Auditing 40 onboarding calls and finding prospects never say "workflow optimization"—they say "I’m tired of copying numbers between Slack and Monday morning sheets."',
        realWorldApplications: [
          'Landing page hero research',
          'Ad hook ideation',
          'FAQ objection lists',
        ],
        badApplication:
          'Inventing fake "customer quotes" from imagination instead of collecting real feedback.',
        howToImprove:
          'Keep quotes strictly verbatim during collection; only polish grammar lightly later if ethically appropriate and faithful to meaning.',
        commonMistake:
          'Translating vivid customer words back into sterile corporate jargon.',
        limitations: [
          'Customers can describe pains accurately but may misdiagnose technical root causes.',
        ],
        overlapsWith: ['JTBD', 'Fact-Assumption-Opinion Separation'],
        practicePrompt:
          'Read 10 real public reviews of a household or software product and extract 4 verbatim phrases across Pain, Trigger, Objection, and Outcome.',
      },
      {
        id: 'jtbd-forces',
        name: 'Jobs to Be Done (JTBD) & Forces of Progress',
        category: '7. Research Frameworks',
        classification: 'established-framework',
        origin:
          'Popularized by Clayton Christensen, Bob Moesta, and Tony Ulwick across innovation and customer research.',
        purpose:
          'Understand why customers "hire" or "fire" a product—including the hidden anxiety holding them back from switching.',
        definition:
          'A customer research lens analyzing the functional, emotional, and social job a buyer wants done, plus the four forces shaping change: Push, Pull, Anxiety, and Habit.',
        psychologyOrFoundation:
          'Captures status-quo bias and switching friction—people rarely switch just because your product has better features.',
        structure: [
          'Functional Job: Practical task to accomplish.',
          'Emotional & Social Job: How they want to feel and be seen.',
          'Push (frustration with current tool) + Pull (appeal of new outcome).',
          'Anxiety (fear new tool won’t work/setup pain) + Habit (comfort with current routine).',
        ],
        howItWorks:
          'Reveals that copy must reduce Anxiety and break Habit—not just amplify Pull.',
        whenToUse: [
          'Positioning, onboarding copy, pricing/FAQ pages, and switching campaigns.',
        ],
        whenNotToUse: [
          'Quick tactical microcopy where the user already committed to the task.',
        ],
        simpleExample:
          'A buyer doesn’t just hire a calendar app for time slots (Functional); they hire it to stop feeling flaky before clients (Emotional/Social). Copy addressing "migrating takes 3 minutes" neutralizes switching Anxiety.',
        professionalExample:
          'Using JTBD Forces to structure a B2B migration page: Push (spreadsheet errors), Pull (one-click audit), Habit (familiar Excel shortcuts preserved), Anxiety (dedicated import check).',
        realWorldApplications: [
          'Landing page objection sections',
          'Competitor switching pages',
          'Customer interview guides',
        ],
        badApplication:
          'Listing only Pull ("look how shiny our features are") while ignoring setup Anxiety.',
        howToImprove:
          'Interview recent switchers and ask what nearly stopped them right before buying.',
        commonMistake:
          'Focusing purely on the functional job and missing emotional or status motivations.',
        limitations: [
          'Requires real buyer conversations to uncover genuine anxieties.',
        ],
        overlapsWith: ['VoC Mining', 'Decision Model'],
        practicePrompt:
          'Map the 4 Forces (Push, Pull, Anxiety, Habit) for someone considering switching from paper notebooks to a digital note app.',
      },
      {
        id: 'fact-assumption-opinion',
        name: 'Fact – Assumption – Opinion Separation Matrix',
        category: '7. Research Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Prevent fabricated authority, sloppy generalizations, and unverified claims during research and drafting.',
        definition:
          'A pre-writing verification discipline that tags every note in your research brief as verified Fact, testable Assumption, or reasoned Opinion.',
        psychologyOrFoundation:
          'Counters confirmation bias and AI-style hallucinated confidence.',
        structure: [
          'Fact: Directly observed or reliably documented with named source.',
          'Assumption: Plausible inference not yet verified—must be checked or framed conditionally.',
          'Opinion: Value judgment or interpretation—must be supported by reasoning, never disguised as data.',
        ],
        howItWorks:
          'Gives your writing unmistakable intellectual integrity.',
        whenToUse: [
          'Every research brief, whitepaper, SEO guide, and AI-assisted fact check.',
        ],
        whenNotToUse: [
          'Never skip when citing numbers, causes, or historical origins.',
        ],
        simpleExample:
          'Fact: Our checkout page has 6 required fields. Assumption: Field #4 causes drop-offs. Opinion: Removing optional phone numbers makes the flow feel calmer.',
        professionalExample:
          'Tagging an industry report brief so verified methodology findings sit cleanly apart from editorial commentary.',
        realWorldApplications: [
          'Research briefs',
          'Fact-checking passes',
          'AI output verification',
        ],
        badApplication:
          'Writing "Studies prove 78% of users hate long forms" when you just guessed it.',
        howToImprove:
          'If you cannot point to the primary source right now, downgrade the claim from Fact to conditional framing or remove the number.',
        commonMistake:
          'Passing off plausible-sounding AI summaries as verified facts.',
        limitations: [
          'Slows down sloppy speed-writing—which is precisely why it works.',
        ],
        overlapsWith: ['CER', 'Four-Pass Editing'],
        practicePrompt:
          'Take 5 claims from a marketing blog post and classify each accurately as Fact, Assumption, or Opinion.',
      },
    ],
  },
  {
    category: '8. Editing Frameworks',
    description:
      'Systematic revision passes that turn flat or messy first drafts into sharp, distinctive, publishable writing.',
    frameworks: [
      {
        id: 'four-pass-editing',
        name: 'The Four-Pass Editing System',
        category: '8. Editing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Separate macro structure fixes from micro grammar fixes so you stop polishing paragraphs that should be cut.',
        definition:
          'A disciplined top-down revision sequence: Pass 1 Structural, Pass 2 Line/Clarity, Pass 3 Copyediting, Pass 4 Proofreading.',
        psychologyOrFoundation:
          'Reduces cognitive overload—the human brain spots macro logic gaps poorly when simultaneously hunting commas.',
        structure: [
          'Pass 1 — Structural Edit: Purpose, audience fit, thesis, order, missing proof, and dead sections.',
          'Pass 2 — Line Edit: Rhythm, active verbs, cutting fluff, specificity, transitions, and voice.',
          'Pass 3 — Copyedit: Grammar, consistency, formatting, fact/attribution check.',
          'Pass 4 — Proofread: Typos, broken links, spacing, final read-aloud check.',
        ],
        howItWorks:
          'Prevents wasted effort polishing sentences that end up deleted in Pass 1.',
        whenToUse: [
          'Every article, landing page, email campaign, and capstone deliverable.',
        ],
        whenNotToUse: [
          'Never combine all four passes during the initial rough draft.',
        ],
        simpleExample:
          'Pass 1 deletes a wandering 120-word intro; Pass 2 sharpens verbs; Pass 3 aligns tense and dates; Pass 4 catches "form" vs "from."',
        professionalExample:
          'Editing a 1,500-word whitepaper by restructuring section order first, tightening passive paragraphs second, verifying every claim third, and reading aloud last.',
        realWorldApplications: [
          'Self-editing workflows',
          'Editorial team reviews',
          'Capstone quality control',
        ],
        badApplication:
          'Fixing three commas in paragraph one while the core argument makes no sense.',
        howToImprove:
          'Put at least a 20-minute break (or overnight gap) between drafting and Pass 1.',
        commonMistake:
          'Editing sentence-by-sentence *while* drafting the first paragraph.',
        limitations: [
          'Requires patience—rushing straight to Pass 4 leaves weak structure intact.',
        ],
        overlapsWith: ['THINK-RESEARCH-OUTLINE-WRITE-EDIT-EVALUATE'],
        practicePrompt:
          'Run Pass 1 and Pass 2 separately on a 250-word draft you wrote earlier this week.',
      },
      {
        id: 'reverse-engineering-10',
        name: '10-Point Reverse-Engineering Protocol',
        category: '8. Editing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Extract transferable craft principles from strong writing without blindly copying surface style or inventing performance results.',
        definition:
          'A structured teardown checklist examining purpose, audience, central message, structure, craft devices, psychology, tone, and CTA—while separating craft observation from unverified metrics.',
        psychologyOrFoundation:
          'Develops active analytical taste so writers diagnose *why* lines work instead of imitating surface quirks.',
        structure: [
          '1. Purpose | 2. Target Audience | 3. Central Message | 4. Structure',
          '5. Writing Techniques | 6. Psychological Triggers | 7. Persuasion Mechanisms',
          '8. Tone | 9. CTA | 10. Craft Diagnosis (separating craft quality from assumed results)',
        ],
        howItWorks:
          'Builds your personal pattern library through deliberate dissection.',
        whenToUse: [
          'Studying great landing pages, essays, ads, and newsletters.',
        ],
        whenNotToUse: [
          'Never claim a teardown "converted at X%" unless verified public data exists.',
        ],
        simpleExample:
          'Dissecting a clean pricing page to note how the subhead resolves setup fear before the plan table appears.',
        professionalExample:
          'Auditing a strong B2B product email across all 10 points, noting specific transitions and honest uncertainty about its open/click rates.',
        realWorldApplications: [
          'Swipe-file analysis',
          'Competitor messaging audits',
          'Editorial training',
        ],
        badApplication:
          '"This landing page is iconic and clearly converts at 18%!" (inventing metrics).',
        howToImprove:
          'State clearly: "Structurally, this lowers hesitation by..." rather than guessing revenue outcomes.',
        commonMistake:
          'Assuming a famous brand’s copy automatically performs well just because the brand is big.',
        limitations: [
          'Public copy cannot reveal traffic quality, pricing dynamics, or backend conversion.',
        ],
        overlapsWith: ['Four-Pass Editing'],
        practicePrompt:
          'Apply all 10 points to one real homepage hero section you admire (without guessing conversion numbers).',
      },
    ],
  },
  {
    category: '9. SEO Writing Frameworks',
    description:
      'Search-aligned content structures balancing human usefulness, E-E-A-T credibility, and clear AEO/GEO answerability.',
    frameworks: [
      {
        id: 'search-intent-eeat',
        name: 'Intent-First SEO + E-E-A-T Blueprint',
        category: '9. SEO Writing Frameworks',
        classification: 'established-framework',
        origin:
          'Grounded in standard search quality principles (Google’s Search Quality Evaluator concept of Experience, Expertise, Authoritativeness, Trustworthiness) and modern helpful-content guidelines.',
        purpose:
          'Create search-discoverable articles that solve the searcher’s real need deeply instead of stuffing keywords.',
        definition:
          'An editorial planning model matching article format to search intent (Informational, Commercial, Transactional, Navigational) while embedding first-hand experience and trustworthy sourcing.',
        psychologyOrFoundation:
          'Matches user goal urgency—someone searching "how to clean suede" wants steps immediately, not a 500-word history of leather.',
        structure: [
          '1. Primary Query & Dominant Intent Match',
          '2. Direct Answer / Value-First Opening',
          '3. Logical H2/H3 Hierarchy Covering Sub-Questions',
          '4. E-E-A-T Signals (real examples, edge cases, clear sourcing, author perspective)',
          '5. Helpful Internal Links & Next Step',
        ],
        howItWorks:
          'Aligns structure with human satisfaction, which search systems aim to reward.',
        whenToUse: [
          'Blog guides, pillar pages, comparisons, and product/category SEO pages.',
        ],
        whenNotToUse: [
          'Personal narrative essays not meant for search discovery.',
        ],
        simpleExample:
          'For query "cold email follow up cadence," open directly with the cadence principle, show a table of spacing logic, and add real-world edge cases.',
        professionalExample:
          'Structuring a commercial-investigation guide ("Best CRM for 10-person agencies") with transparent selection criteria, honest trade-offs, and practical examples.',
        realWorldApplications: [
          'Pillar pages',
          'Comparison guides',
          'Tutorial articles',
        ],
        badApplication:
          'Repeating "best project management software" 27 times inside a generic 2,000-word essay.',
        howToImprove:
          'Answer the core question in the first 100 words, then earn depth through original examples and edge cases.',
        commonMistake:
          'Writing 600 words of "What is X?" fluff before answering a specific "How to fix X" search.',
        limitations: [
          'Good writing alone cannot overcome severe technical crawl issues or zero domain trust.',
        ],
        overlapsWith: ['AEO/GEO Direct-Answer Structure', 'Pillar Blueprint'],
        practicePrompt:
          'Outline an intent-matched H1/H2/H3 structure for the query "how to write product descriptions that reduce returns."',
      },
      {
        id: 'aeo-geo-clarity',
        name: 'AEO / GEO Direct-Answer Clarity Structure',
        category: '9. SEO Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Make factual explanations and definitions crystal clear for both human skimmers and answer/generative retrieval systems—without treating AEO/GEO as magic.',
        definition:
          'An editorial formatting approach pairing concise, self-contained definitions and structured comparisons with verifiable evidence.',
        psychologyOrFoundation:
          'Reduces ambiguity at section boundaries so both readers and retrieval parsers extract accurate meaning without distortion.',
        structure: [
          'Question-Aligned Heading (clear topic scope)',
          '2–3 Sentence Direct Answer (plain English, no throat-clearing)',
          'Supporting Mechanism / Nuance (when it applies & exceptions)',
          'Structured List or Comparison Table where helpful',
        ],
        howItWorks:
          'Clean prose + clear structure helps humans first and reduces misinterpretation by automated summarization.',
        whenToUse: [
          'Glossaries, pillar guides, FAQs, and educational explainers.',
        ],
        whenNotToUse: [
          'Never treat this as a guaranteed citation trick or stuff robotic Q&A blocks everywhere.',
        ],
        simpleExample:
          'Heading: "What is passive voice?" Direct Answer: "Passive voice occurs when the receiver of an action sits in the subject position, as in \'The invoice was sent by Maya.\' Use it intentionally when the action matters more than the doer."',
        professionalExample:
          'Formatting a B2B pricing FAQ so every question opens with an unambiguous policy sentence before detailing edge cases.',
        realWorldApplications: [
          'Knowledge bases',
          'Pillar page definitions',
          'Product FAQs',
        ],
        badApplication:
          'Adding 20 robotic "What is X? X is..." micro-paragraphs claiming it guarantees AI engine citations.',
        howToImprove:
          'Write naturally for a busy human reader who wants a straight answer before nuanced depth.',
        commonMistake:
          'Treating AEO/GEO as a secret hack instead of clear, authoritative communication.',
        limitations: [
          'No formatting rule guarantees placement in third-party AI summaries.',
        ],
        overlapsWith: ['Intent-First SEO', 'What-Why-How'],
        practicePrompt:
          'Write a 90-word Direct-Answer Clarity section answering "What is the difference between brand voice and tone?"',
      },
    ],
  },
  {
    category: '10. Brand Messaging Frameworks',
    description:
      'Foundational positioning and voice systems that keep an entire company sounding coherent, distinct, and human.',
    frameworks: [
      {
        id: 'storybrand-sb7',
        name: 'StoryBrand (SB7) Framework',
        category: '10. Brand Messaging Frameworks',
        classification: 'established-framework',
        origin:
          'Created by Donald Miller (*Building a StoryBrand*, 2017).',
        purpose:
          'Stop brands from talking about themselves as the hero and position the customer as the protagonist with a clear plan.',
        definition:
          'A seven-part brand messaging script: Character (customer), Problem (external/internal/philosophical), Guide (brand with empathy + authority), Plan, Call to Action, Failure avoided, and Success achieved.',
        psychologyOrFoundation:
          'Reverses ego-centric company copy into customer-centric clarity so visitors immediately see their stake in the story.',
        structure: [
          '1. A Character (the customer wants something)',
          '2. Has a Problem (external, internal, philosophical)',
          '3. Meets a Guide (the brand shows empathy + competence)',
          '4. Who Gives Them a Plan (3 clear steps)',
          '5. And Calls Them to Action (direct + transitional)',
          '6. That Helps Avoid Failure',
          '7. And Ends in Success',
        ],
        howItWorks:
          'Clarifies confusing homepages in minutes by forcing the brand into the Mentor/Guide seat.',
        whenToUse: [
          'Homepage messaging, service-business positioning, and brand scripts.',
        ],
        whenNotToUse: [
          'Complex multi-persona enterprise documentation where one linear customer script oversimplifies.',
        ],
        simpleExample:
          'Character: Busy homeowner. Problem: Leaky roof stress. Guide: Local licensed roofers with 15-year warranties. Plan: 1. Free inspection. 2. Clear quote. 3. Two-day install. Success: Dry, quiet home.',
        professionalExample:
          'Reframing an accounting firm’s homepage from "We were founded in 1998..." to placing the small-business owner’s tax anxiety at the center with a 3-step onboarding plan.',
        realWorldApplications: [
          'Homepage wireframes',
          'Brand messaging guides',
          'Service explainers',
        ],
        badApplication:
          'Making every brand sound melodramatic ("Avoid total business catastrophe!") for a simple calendar plugin.',
        howToImprove:
          'Keep the "Failure" stakes proportional and realistic to the product.',
        commonMistake:
          'Writing a "Brand Story" that puts the founder’s awards in the hero seat instead of the buyer’s problem.',
        limitations: [
          'Over-literal application makes many StoryBrand websites look and sound identical.',
        ],
        overlapsWith: ['Star-Story-Solution', 'Messaging Hierarchy'],
        practicePrompt:
          'Draft all 7 SB7 elements for an independent career coach helping mid-career engineers move into product management.',
      },
      {
        id: 'voice-tone-matrix',
        name: 'Brand Voice & Tone Matrix ("We Are X, Not Y")',
        category: '10. Brand Messaging Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Keep brand personality consistent while allowing tone to flex appropriately across situations.',
        definition:
          'A practical style architecture defining 3–4 fixed Voice pillars (with "We are X, never Y" guardrails) alongside a situational Tone map (celebration, onboarding, error, apology).',
        psychologyOrFoundation:
          'Separates stable character (Voice) from emotional sensitivity (Tone)—preventing awkward mismatches like cracking jokes inside a billing error.',
        structure: [
          'Voice Pillars (3–4 traits that never change)',
          '"Is / Is Not" Boundaries (guardrails against drift)',
          'Vocabulary Rules (preferred words vs banned clichés)',
          'Situational Tone Grid (how tone shifts for wins, docs, and bad news)',
        ],
        howItWorks:
          'Turns vague adjectives like "authentic and bold" into concrete writing decisions.',
        whenToUse: [
          'Brand style guides, multi-writer teams, and UX + marketing alignment.',
        ],
        whenNotToUse: [
          'Never confuse a word list with an actual positioning strategy.',
        ],
        simpleExample:
          'Voice: Direct, Warm, Grounded. Guardrail: Direct, never blunt or cold. Warm, never gushy. Error Tone: Calm, plain, solution-first.',
        professionalExample:
          'Building a SaaS brand voice guide showing how the exact same product speaks excitedly in a release note, calmly in a downtime alert, and concisely in a checkout tooltip.',
        realWorldApplications: [
          'Brand guidelines',
          'UX writing systems',
          'Agency onboarding briefs',
        ],
        badApplication:
          '"Our brand voice is friendly, professional, innovative, and customer-centric." (Describes 99% of companies.)',
        howToImprove:
          'For every trait you choose, name the exact cliché risk right beside it ("Playful, never sarcastic at the user’s expense").',
        commonMistake:
          'Keeping the exact same jokey tone during service outages or refund disputes.',
        limitations: [
          'Needs real before/after sample rewrites so writers know how the rules sound in practice.',
        ],
        overlapsWith: ['Messaging Pillars'],
        practicePrompt:
          'Build a 3-pillar "We are X, never Y" voice matrix for an independent neighbourhood pharmacy.',
      },
    ],
  },
  {
    category: '11. Advertising Frameworks',
    description:
      'Compact persuasion units engineered to align audience, creative angle, offer, and call to action inside paid channels.',
    frameworks: [
      {
        id: 'hook-body-cta',
        name: 'Hook – Angle/Body – Proof – CTA',
        category: '11. Advertising Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Structure paid social and video ads where you have 2–3 seconds to stop a scroll and earn a click.',
        definition:
          'A modular ad structure separating the scroll-stopping Hook from the Body argument, enabling disciplined A/B testing of hooks without rewriting the whole ad.',
        psychologyOrFoundation:
          'Recognizes feed scanning behaviour and creative-message match.',
        structure: [
          'Hook (Visual + Line 1): Pattern interrupt relevant to the target buyer.',
          'Angle/Body: One core problem, mechanism, or demonstration.',
          'Proof: Concrete demo, quote, or specific guarantee.',
          'CTA: Direct action aligned with the landing page.',
        ],
        howItWorks:
          'Modular parts let you diagnose whether an ad fails on stopping attention (Hook) or persuading (Body/Offer).',
        whenToUse: [
          'Meta, LinkedIn, and short-form video ads.',
        ],
        whenNotToUse: [
          'Search text ads (which follow strict headline/description character slots and high-intent matching).',
        ],
        simpleExample:
          'Hook: Still chasing receipts in shoeboxes every April? Body: Snap each receipt at checkout and export a tax-ready folder in one tap. Proof: Rated by solo tradespeople for 30-second setup. CTA: Try it free for 14 days.',
        professionalExample:
          'Writing 3 distinct Hooks (Pain, Contrarian, Curiosity) paired with one verified Proof-driven Body for a B2B LinkedIn campaign.',
        realWorldApplications: [
          'Meta primary text',
          'Video ad scripts',
          'Creative testing matrices',
        ],
        badApplication:
          'Using a bizarre shock hook completely unrelated to the product just to farm cheap clicks.',
        howToImprove:
          'Make sure the Hook qualifies the *right* buyer—irrelevant hooks ruin downstream landing page conversion.',
        commonMistake:
          'Promising one angle in the ad and dropping visitors onto a generic unrelated homepage.',
        limitations: [
          'Ad copy cannot rescue a weak offer or mismatched landing page.',
        ],
        overlapsWith: ['AIDA', 'PAS'],
        practicePrompt:
          'Write 3 different Hooks and 1 shared Body+Proof+CTA for an ergonomic travel pillow.',
      },
      {
        id: 'acom-alignment',
        name: 'Audience – Creative – Offer – Message Alignment',
        category: '11. Advertising Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Diagnose and unify paid campaigns so every ad component pulls in the same direction.',
        definition:
          'A strategic alignment checklist verifying that the targeted Audience, visual/video Creative, commercial Offer, and written Message reinforce one coherent promise.',
        psychologyOrFoundation:
          'Eliminates cognitive dissonance between what users see, read, and land on.',
        structure: [
          'Audience: Exact awareness level and urgent problem.',
          'Creative: Visual showing the problem, mechanism, or outcome immediately.',
          'Offer: Specific, low-friction next step matched to buyer readiness.',
          'Message: Copy reinforcing the creative rather than repeating it.',
        ],
        howItWorks:
          'Stops copywriters from writing lines in isolation from visuals and landing pages.',
        whenToUse: [
          'Planning or diagnosing any paid search, display, social, or video campaign.',
        ],
        whenNotToUse: [
          'Purely organic editorial writing.',
        ],
        simpleExample:
          'Cold Audience (unfamiliar renters) + Visual (tiny apartment desk) + Offer (15-min setup guide + trial) + Message (compact fold-flat desk copy).',
        professionalExample:
          'Aligning a retargeting campaign where the Audience already visited Pricing, Creative shows the 30-day onboarding support, and Offer lowers commitment via a live sandbox.',
        realWorldApplications: [
          'Campaign briefs',
          'Creative reviews',
          'Cross-channel alignment',
        ],
        badApplication:
          'Cold audience + luxury lifestyle image + enterprise pricing sheet + vague brand slogan.',
        howToImprove:
          'Review the ad image and headline side-by-side: if the visual says one thing and the text says another, unify them.',
        commonMistake:
          'Repeating the exact same sentence in the image headline, primary text line 1, and link headline.',
        limitations: [
          'Requires coordination between writer, designer, and media buyer.',
        ],
        overlapsWith: ['Message-Market Match', 'Schwartz Awareness'],
        practicePrompt:
          'Map Audience, Creative idea, Offer, and Message for a retargeting ad aimed at people who abandoned a skincare starter kit.',
      },
    ],
  },
  {
    category: '12. Long-Form Writing Frameworks',
    description:
      'Macro architectures for sustaining attention, logic, and trust across 1,500–5,000+ word sales pages, whitepapers, and pillar guides.',
    frameworks: [
      {
        id: 'sales-letter-architecture',
        name: 'Long-Form Sales Letter / Sales Page Structure',
        category: '12. Long-Form Writing Frameworks',
        classification: 'established-framework',
        origin:
          'Evolved from classic 20th-century direct-response mail-order letters into modern high-consideration SaaS and course sales pages.',
        purpose:
          'Answer every major emotional desire and rational objection for skeptical or high-consideration buyers on one cohesive page.',
        definition:
          'A multi-section persuasive architecture moving from Lead/Hook and Problem Diagnosis through Mechanism, Proof, Offer Breakdown, Risk Reversal, and FAQ.',
        psychologyOrFoundation:
          'Long copy isn’t written to force everyone to read every word—it’s written so every buyer type finds the exact proof and objection answer they need.',
        structure: [
          '1. Hook & Lead (matched to awareness level)',
          '2. Problem Validation & Failed Alternatives',
          '3. Big Idea & Unique Mechanism',
          '4. Solution Introduction & Benefits',
          '5. Evidence, Case Proof & Demonstrations',
          '6. Offer Stack, Pricing & Value Framing',
          '7. Guarantee / Risk Reversal',
          '8. Targeted FAQ & Final Choice CTA',
        ],
        howItWorks:
          'Uses scannable subheads so skimmers and deep readers both get what they need.',
        whenToUse: [
          'High-price products, B2B services, cohort programs, and complex tools.',
        ],
        whenNotToUse: [
          'Low-friction $10 impulse goods or repeat commodity reorders.',
        ],
        simpleExample:
          'A detailed workshop page that introduces the core frustration, shows the curriculum mechanism, shares real student drafts, states price + refund guarantee clearly, and closes with FAQs.',
        professionalExample:
          'A B2B annual platform page structured so a champion can read the story while a CFO jumps straight to implementation scope, security proof, and contract flexibility.',
        realWorldApplications: [
          'Flagship sales pages',
          'Launch letters',
          'Service retainers',
        ],
        badApplication:
          'Adding 3,000 words of repetitive hype and endless fake countdown bonuses just to make the page look "long."',
        howToImprove:
          'Every section must earn its place by answering a genuine buyer question or objection.',
        commonMistake:
          'Confusing length with depth—padding copy instead of adding real proof and clarity.',
        limitations: [
          'Poor subhead hierarchy makes long pages unreadable walls of text.',
        ],
        overlapsWith: ['PASTOR', 'Mechanism-Based Argument', 'Objection-Proof'],
        practicePrompt:
          'Create a 8-section long-form sales page skeleton with working subheads for a $1,200 copywriting mentorship cohort.',
      },
      {
        id: 'advertorial-structure',
        name: 'Editorial Advertorial Structure',
        category: '12. Long-Form Writing Frameworks',
        classification: 'established-framework',
        origin:
          'Classic print magazine advertising format blending editorial journalism style with sponsored problem-solution persuasion (requiring clear disclosure).',
        purpose:
          'Educate cold or semi-aware readers through an engaging story or investigation before introducing the product naturally.',
        definition:
          'An editorial-style persuasive article that opens with a genuine trend, problem, or discovery, unpacks the cause, and transitions cleanly to a specific product recommendation.',
        psychologyOrFoundation:
          'Lowers banner blindness and overt sales resistance by leading with real value and storytelling.',
        structure: [
          '1. Clear Editorial Disclosure ("Sponsored" / "Partner Content" where applicable)',
          '2. News/Story/Problem Hook',
          '3. Why Common Solutions Fall Short',
          '4. The Discovery / Mechanism Explained',
          '5. Product Introduction & Evidence',
          '6. Transitional CTA to Offer Page',
        ],
        howItWorks:
          'Bridges the gap between cold-traffic curiosity and a warm sales page.',
        whenToUse: [
          'Cold native/social traffic entering a complex or skeptical category.',
        ],
        whenNotToUse: [
          'Never disguise paid promotion deceptively as independent journalism—disclosure is essential ethically and legally.',
        ],
        simpleExample:
          'An article titled "Why Midday Office Fatigue Often Starts With Air Quality, Not Coffee," unpacking CO2 buildup before introducing a quiet desk monitor.',
        professionalExample:
          'A transparently labeled partner feature explaining why legacy payroll audits miss contractor classification errors, leading into an automated compliance checker.',
        realWorldApplications: [
          'Pre-sell landing articles',
          'Sponsored newsletter deep dives',
          'Cold-traffic bridges',
        ],
        badApplication:
          'Writing a fake "breaking news" article with fabricated doctor quotes to push supplements.',
        howToImprove:
          'Provide genuine educational value in the first 70% and keep disclosures honest and clear.',
        commonMistake:
          'Turning paragraph two into a blatant infomercial, destroying the editorial tone.',
        limitations: [
          'Requires strong journalistic discipline; deceptive native ads erode brand trust.',
        ],
        overlapsWith: ['Star-Story-Solution', 'Mechanism-Based Argument'],
        practicePrompt:
          'Outline a 6-part ethical advertorial teaching remote workers why laptop stands fix neck strain, leading to an external keyboard kit.',
      },
      {
        id: 'pillar-whitepaper-blueprint',
        name: 'Pillar Guide & Whitepaper Architecture',
        category: '12. Long-Form Writing Frameworks',
        classification: 'practitioner-heuristic',
        purpose:
          'Synthesize deep research, frameworks, and practical steps into an authoritative flagship resource.',
        definition:
          'A modular long-form blueprint combining an executive thesis, foundational context, structured analysis chapters, real examples, and an actionable checklist.',
        psychologyOrFoundation:
          'Supports progressive disclosure—skimmers absorb the executive summary and headings while deep readers explore the evidence.',
        structure: [
          '1. Executive Summary / Core Thesis',
          '2. Scope & Context (Why Now)',
          '3. Foundational Principles / Definitions',
          '4. Core Analysis Modules (Evidence + Examples)',
          '5. Trade-Offs, Risks & Counterarguments',
          '6. Implementation Roadmap / Checklist',
        ],
        howItWorks:
          'Prevents 3,000-word guides from reading like three shorter blog posts stitched together.',
        whenToUse: [
          'Whitepapers, B2B industry reports, pillar SEO guides, and flagship tutorials.',
        ],
        whenNotToUse: [
          'Quick 400-word updates or single-tip emails.',
        ],
        simpleExample:
          'A 2,500-word Pillar Guide to SaaS Onboarding Copy organized from Executive Summary -> Journey Map -> Screen-by-Screen Playbook -> Audit Checklist.',
        professionalExample:
          'An enterprise whitepaper analyzing procurement bottlenecks, backed by verifiable public regulatory timelines, structured diagrams, and a 90-day rollout checklist.',
        realWorldApplications: [
          'Lead-generation whitepapers',
          'SEO pillar hubs',
          'Annual industry guides',
        ],
        badApplication:
          'Copying Wikipedia definitions for 1,500 words just to hit a word-count target.',
        howToImprove:
          'Include transition bridges between chapters and original worked examples readers cannot find elsewhere.',
        commonMistake:
          'Skipping the Executive Summary—busy decision-makers need the thesis on page one.',
        limitations: [
          'High research cost; never rush a whitepaper without real substance.',
        ],
        overlapsWith: ['Toulmin Model', 'Intent-First SEO'],
        practicePrompt:
          'Build a 6-chapter outline (with 1-sentence thesis per chapter) for a pillar guide on "Editing Business Writing Without AI."',
      },
    ],
  },
];

export const frameworkSelectionGuide: FrameworkSelectionRule[] = [
  {
    goal: 'Introduce a cold reader to a problem they already feel and motivate action fast',
    recommendedFramework: 'PAS (Problem, Agitate, Solve)',
    why: 'Leads immediately with recognizable friction and positions your offer as relief without long warm-up.',
  },
  {
    goal: 'Position a positive transformation without sounding heavy or negative',
    recommendedFramework: 'BAB (Before, After, Bridge)',
    why: 'Uses hopeful contrast between current friction and an achievable improved routine.',
  },
  {
    goal: 'Take an unaware or distracted reader through a complete short sales arc',
    recommendedFramework: 'AIDA (Attention, Interest, Desire, Action)',
    why: 'Earns attention first before asking for interest, desire, or action.',
  },
  {
    goal: 'Translate technical product specs into buyer-relevant value on a product page',
    recommendedFramework: 'FAB (Features, Advantages, Benefits)',
    why: 'Forces every technical attribute to answer "so what does that do for my life?"',
  },
  {
    goal: 'Sell a high-consideration B2B or technical product to analytical buyers',
    recommendedFramework: 'ACCA or QUEST',
    why: 'Prioritizes comprehension, education, and logical conviction over emotional hype.',
  },
  {
    goal: 'Write a long-form sales page for a course, coaching, or flagship service',
    recommendedFramework: 'PASTOR or Long-Form Sales Letter Architecture',
    why: 'Balances problem empathy, real story proof, clear offer terms, and objection handling.',
  },
  {
    goal: 'Sharpen weak headlines, email subject lines, or social openers',
    recommendedFramework: 'The 4Us + Outcome/Objection Headline',
    why: 'Tests whether the line is useful, urgent, unique, specific, and objection-aware.',
  },
  {
    goal: 'Decide *what* angle to lead with before choosing any copy template',
    recommendedFramework: "Schwartz's 5 Stages of Awareness + Market Sophistication",
    why: 'Prevents pitching discounts to unaware buyers or generic claims in crowded markets.',
  },
  {
    goal: 'Unify a scattered homepage or service pitch that talks too much about the company',
    recommendedFramework: 'StoryBrand (SB7) + Rule of One',
    why: 'Makes the customer the protagonist, narrows to one core message, and clarifies the plan.',
  },
  {
    goal: 'Teach a real workflow or troubleshooting process reliably',
    recommendedFramework: 'How-To / Step-by-Step + Mistake-Based Fixes',
    why: 'Matches text order to execution order and warns readers at exact failure points.',
  },
  {
    goal: 'Build authority and defend a nuanced opinion against industry clichés',
    recommendedFramework: 'Toulmin Model or Steelman-Then-Refute',
    why: 'Qualifiers and fair counterarguments make your argument resilient under expert review.',
  },
  {
    goal: 'Turn an everyday observation into a memorable newsletter or LinkedIn opener',
    recommendedFramework: 'Micro-Story (Anecdote – Insight – Bridge)',
    why: 'Starts inside a concrete human scene before extracting one sharp principle.',
  },
  {
    goal: 'Audit an existing draft that feels flat, bloated, or vague',
    recommendedFramework: 'The Four-Pass Editing System',
    why: 'Separates macro structural repair from sentence rhythm and typo cleanup.',
  },
  {
    goal: 'Collect real buyer language instead of guessing headlines',
    recommendedFramework: 'Voice-of-Customer (VoC) Mining + JTBD Forces',
    why: 'Surfaces verbatim pains, triggers, habits, and switching anxieties.',
  },
  {
    goal: 'Plan search-discoverable articles that satisfy readers and support E-E-A-T',
    recommendedFramework: 'Intent-First SEO + AEO/GEO Direct-Answer Clarity',
    why: 'Delivers fast clarity upfront backed by real experience, depth, and clean headings.',
  },
];

export const drills: DrillEntry[] = [
  {
    id: 'drill-01-verb-replacement',
    title: 'The Weak-Verb Purge',
    category: 'Vocabulary & Word Choice',
    difficulty: 'foundational',
    suggestedMinutes: 10,
    prompt:
      'Take 10 sentences heavy with "is/are/was/make/do/utilize/leverage" and rewrite each around one concrete, active verb without using adverbs.',
    constraints: [
      'Zero AI assistance.',
      'Ban the words: utilize, leverage, optimize, synergy, very, really.',
      'Each rewritten sentence must be shorter than the original.',
    ],
    selfReviewChecklist: [
      'Does a real subject perform a visible action in every sentence?',
      'Did I cut empty helper verbs ("make an improvement" -> "improve")?',
      'Does every line sound natural when read aloud?',
    ],
    whyThisTrainsYourBrain:
      'Forces active lexical retrieval instead of defaulting to corporate filler.',
  },
  {
    id: 'drill-02-rhythm-variation',
    title: 'Short-Medium-Long Cadence Sprint',
    category: 'Sentence Construction & Rhythm',
    difficulty: 'foundational',
    suggestedMinutes: 12,
    prompt:
      'Describe an ordinary morning routine in three strict paragraphs where every paragraph alternates a 4-word sentence, a 14-word sentence, and a 24-word sentence.',
    constraints: [
      'Strict word counts (+/- 1 word tolerance).',
      'No semicolon crutches.',
      'Read aloud at the end to test breath and pacing.',
    ],
    selfReviewChecklist: [
      'Do the short sentences land with punch rather than choppiness?',
      'Do the longer sentences stay clear without losing the subject?',
    ],
    whyThisTrainsYourBrain:
      'Rebuilds conscious ear-training for prose rhythm—the first instinct lost to AI uniformity.',
  },
  {
    id: 'drill-03-ten-hooks',
    title: '10 Hooks for One Mundane Topic',
    category: 'Hook Writing',
    difficulty: 'intermediate',
    suggestedMinutes: 15,
    prompt:
      'Choose one unglamorous topic ("backing up computer files" or "cleaning a coffee grinder") and write 10 genuinely different opening hooks: 2 curiosity, 2 contrarian, 2 problem, 2 story, and 2 direct-benefit.',
    constraints: [
      'Do not repeat the same opening three words twice.',
      'Max 22 words per hook.',
      'Zero clickbait exaggeration.',
    ],
    selfReviewChecklist: [
      'Would a tired reader stop at #7 as easily as #1?',
      'Are all 10 hooks truthful to what the body would actually deliver?',
    ],
    whyThisTrainsYourBrain:
      'Pushes past your first 3 predictable ideas into original angle territory (hooks 6–10 are where real originality starts).',
  },
  {
    id: 'drill-04-headline-4us',
    title: 'Headline Compression Under the 4Us',
    category: 'Headline Writing',
    difficulty: 'intermediate',
    suggestedMinutes: 12,
    prompt:
      'Write 8 headlines for a landing page teaching small retail shops how to track inventory without expensive software. Then score each against Useful, Urgent, Unique, and Ultra-Specific, and rewrite the weakest 3.',
    constraints: [
      'Max 12 words per headline.',
      'At least 4 must address an objection without saying "guaranteed."',
    ],
    selfReviewChecklist: [
      'Can a shop owner understand the benefit in under 3 seconds?',
      'Did I avoid generic words like "solutions" and "streamline"?',
    ],
    whyThisTrainsYourBrain:
      'Trains ruthless prioritization—saying more with fewer words.',
  },
  {
    id: 'drill-05-fifty-word-pitch',
    title: 'The 50-Word Product Story',
    category: 'Short-Form Writing',
    difficulty: 'intermediate',
    suggestedMinutes: 10,
    prompt:
      'Explain what an insulated water bottle, a budgeting app, or a neighborhood bakery does—and why someone should care—in exactly 45–50 words.',
    constraints: [
      'Must include one concrete sensory or situational detail.',
      'Must end with one clear next step.',
    ],
    selfReviewChecklist: [
      'Is every word earning rent?',
      'Did clarity survive the compression?',
    ],
    whyThisTrainsYourBrain:
      'Eliminates throat-clearing and teaches instant message hierarchy.',
  },
  {
    id: 'drill-06-long-form-bridge',
    title: '1,000-Word Uninterrupted Argument Sprint',
    category: 'Long-Form Writing',
    difficulty: 'advanced',
    suggestedMinutes: 35,
    prompt:
      'Outline in 5 minutes, then write 800–1,000 words arguing a practical stance from your own experience (with Claim, Reasoning, concrete examples, and one fair counterargument) without stopping to edit mid-draft.',
    constraints: [
      'Spend 5 minutes outlining on paper first.',
      'Zero backspace-perfectionism during drafting; mark uncertain facts with [VERIFY].',
    ],
    selfReviewChecklist: [
      'Does each section transition logically from the previous one?',
      'Did I separate verified facts from personal opinion?',
    ],
    whyThisTrainsYourBrain:
      'Restores stamina and long-range structural coherence when writing without AI scaffolding.',
  },
  {
    id: 'drill-07-ordinary-story',
    title: 'Turn a Boring Errand Into a 180-Word Story',
    category: 'Storytelling',
    difficulty: 'foundational',
    suggestedMinutes: 15,
    prompt:
      'Pick a real, ordinary 10-minute moment from the past 48 hours (waiting in line, a misread text, fixing a broken hinge) and write it with scene, sensory detail, small tension, and one quiet insight.',
    constraints: [
      'Zero invented drama or fabricated facts.',
      'Include at least two sensory details (sound, texture, light, movement) and one line of real or paraphrased dialogue.',
    ],
    selfReviewChecklist: [
      'Does the scene feel grounded and honest?',
      'Does the insight grow naturally from the moment instead of feeling tacked on?',
    ],
    whyThisTrainsYourBrain:
      'Breaks the illusion that good stories require extraordinary events.',
  },
  {
    id: 'drill-08-feynman-simplify',
    title: 'The 12-Year-Old Explanation Test',
    category: 'Simplification',
    difficulty: 'foundational',
    suggestedMinutes: 12,
    prompt:
      'Take one complex concept from technology, finance, or law (e.g., compound interest, DNS routing, escrow, or semantic SEO) and explain how it works in 150 words using one everyday analogy.',
    constraints: [
      'Zero industry acronyms or Latin/legal jargon.',
      'Must remain technically accurate—simplify without lying.',
    ],
    selfReviewChecklist: [
      'Would an intelligent 12-year-old grasp the mechanism accurately?',
      'Does the analogy break down anywhere misleadingly?',
    ],
    whyThisTrainsYourBrain:
      'Exposes shallow understanding immediately; jargon is often where unclear thinking hides.',
  },
  {
    id: 'drill-09-steelman-argument',
    title: 'Steelman & Counter-Case Drill',
    category: 'Argument Building',
    difficulty: 'advanced',
    suggestedMinutes: 18,
    prompt:
      'Pick a professional habit you disagree with. Write 100 words presenting the *strongest possible case* in favor of it, then 150 words showing the exact condition where it breaks down.',
    constraints: [
      'Zero sarcasm or caricature in the steelman paragraph.',
      'Use Claim-Evidence-Reasoning in the counter-case.',
    ],
    selfReviewChecklist: [
      'Would an advocate of that habit say my summary is fair?',
      'Is my counter-case based on logic/evidence rather than preference?',
    ],
    whyThisTrainsYourBrain:
      'Sharpens critical thinking and eliminates lazy one-sided hot takes.',
  },
  {
    id: 'drill-10-feature-to-desire',
    title: 'Spec-Sheet to Human Benefit Ladder',
    category: 'Persuasive Writing',
    difficulty: 'foundational',
    suggestedMinutes: 12,
    prompt:
      'Take 5 dry technical specifications (e.g., "battery lasts 18 hours," "IP67 waterproof," "SSL encrypted," "stain-resistant coating," "offline sync") and write a 2-sentence persuasive benefit + scene for each.',
    constraints: [
      'Name a specific person and moment where the spec matters.',
      'Avoid vague phrases like "peace of mind" or "next level."',
    ],
    selfReviewChecklist: [
      'Can the reader picture the exact moment the benefit pays off?',
    ],
    whyThisTrainsYourBrain:
      'Trains automatic translation from engineering language into human stakes.',
  },
  {
    id: 'drill-11-forced-connection',
    title: 'Lateral Angle Generator (Forced Connection)',
    category: 'Creative Thinking',
    difficulty: 'intermediate',
    suggestedMinutes: 10,
    limitedInfoMode: true,
    prompt:
      'Pair one business topic ("email onboarding") with one unrelated domain ("restaurant menu design" or "airport signage") and generate 4 fresh, useful content angles in 10 minutes.',
    constraints: [
      'No AI brainstorming.',
      'Each angle must lead to a genuinely practical lesson, not a silly pun.',
    ],
    selfReviewChecklist: [
      'Are the structural parallels actually illuminating for a reader?',
    ],
    whyThisTrainsYourBrain:
      'Builds lateral thinking—connecting distant domains is the core of original analogies and fresh perspectives.',
  },
  {
    id: 'drill-12-fifty-percent-cut',
    title: 'The 50% Word-Count Guillotine',
    category: 'Editing',
    difficulty: 'intermediate',
    suggestedMinutes: 15,
    prompt:
      'Take a bloated 260-word corporate "About Us" or newsletter intro and cut it to 130 words or fewer while keeping 100% of the factual meaning and improving warmth.',
    constraints: [
      'Do not delete real facts—delete throat-clearing, redundancies, and hollow modifiers.',
    ],
    selfReviewChecklist: [
      'Did any real information get lost?',
      'Does the shorter version feel stronger and calmer?',
    ],
    whyThisTrainsYourBrain:
      'Teaches you to spot filler instantly and trust clean sentences.',
  },
  {
    id: 'drill-13-bad-to-good-rewrite',
    title: 'Cliché Detox Rewrite',
    category: 'Rewriting',
    difficulty: 'intermediate',
    suggestedMinutes: 15,
    prompt:
      'Rewrite a paragraph filled with phrases like "In today’s fast-paced digital landscape, businesses must unlock unprecedented growth by leveraging cutting-edge solutions" into grounded, specific English for one real industry.',
    constraints: [
      'Replace every cliché with a concrete noun, verb, or verifiable situation.',
    ],
    selfReviewChecklist: [
      'Could a competitor copy-paste my rewrite unchanged? If yes, make it more specific.',
    ],
    whyThisTrainsYourBrain:
      'Inoculates your brain against generic AI-sounding prose.',
  },
  {
    id: 'drill-14-five-tones',
    title: 'One Message, Five Distinct Tones',
    category: 'Tone Adaptation',
    difficulty: 'intermediate',
    suggestedMinutes: 20,
    prompt:
      'Write the exact same announcement ("Our billing maintenance runs Sunday 2–4 AM, so invoices pause for two hours") in 5 tones: 1. Calm/Executive, 2. Warm/Neighborhood, 3. Crisp UX Microcopy, 4. Playful-but-clear, 5. Formal Compliance.',
    constraints: [
      'Keep the core factual truth identical across all five versions.',
      'Zero rudeness or confusion in any version.',
    ],
    selfReviewChecklist: [
      'Can a reader immediately tell the five tones apart without labels?',
      'Do all five remain clear about time and impact?',
    ],
    whyThisTrainsYourBrain:
      'Gives you conscious control over register, word choice, and emotional temperature.',
  },
  {
    id: 'drill-15-framework-switch',
    title: 'Same Product, Three Frameworks',
    category: 'Framework Application',
    difficulty: 'advanced',
    suggestedMinutes: 20,
    prompt:
      'Write three 90-word pitches for a noise-reducing desk partition—first in PAS, second in BAB, third in ACCA—and write 2 sentences noting which audience awareness level each version fits best.',
    constraints: [
      'Must feel natural—do not label the steps inside the copy.',
    ],
    selfReviewChecklist: [
      'Do the three versions feel genuinely different in psychology, not just shuffled sentences?',
    ],
    whyThisTrainsYourBrain:
      'Turns frameworks into flexible lenses rather than rigid fill-in-the-blank boxes.',
  },
  {
    id: 'drill-16-timed-brief',
    title: '8-Minute Zero-AI Idea & Outline Sprint',
    category: 'Original Idea Generation',
    difficulty: 'advanced',
    suggestedMinutes: 8,
    limitedInfoMode: true,
    prompt:
      'Set an 8-minute timer. Pick a target reader (e.g., independent dentists or SaaS customer success leads). Generate 3 non-obvious article topics, pick the strongest, and build a 5-point outline with a working headline and thesis.',
    constraints: [
      'Strict 8-minute timer.',
      'No tabs open, no AI prompts—only pen/editor and memory.',
    ],
    selfReviewChecklist: [
      'Does the thesis say something specific enough that someone could disagree with it?',
      'Are the 5 outline points logically ordered?',
    ],
    whyThisTrainsYourBrain:
      'Rebuilds fast cognitive confidence under time pressure—proving you can think on your feet before opening any tool.',
  },
];
