import type { Module } from '../../types.ts';

export const module09: Module = {
  slug: 'advanced-business-and-executive-communication',
  moduleNumber: 9,
  title: 'Advanced Business & Executive Communication',
  description:
    'Master high-stakes workplace and client communication: emotional intelligence in writing, reading between the lines, tone matching and cross-cultural clarity, executive and founder brevity, difficult conversations, professional disagreement, feedback, and saying no gracefully.',
  simulation: {
    id: 'sim-c1-m9',
    title: 'Handling Bad News, Scope Pushback & an Executive Escalation',
    personaRole: 'Marcus, Busy Series B COO & Retainer Client (direct, impatient, hates excuses)',
    scenarioBrief:
      'Your agency manages lifecycle email campaigns for Marcus’s company. On Wednesday morning you discover a QA mistake: a broken tracking tag caused yesterday’s promo link to route to an older landing page for 4 hours before your team caught and fixed it. Simultaneously, Marcus emails asking you to rewrite 6 extra product onboarding emails for free by Friday because "it should be easy."',
    constraints: [
      'Own the broken link immediately with zero blame-shifting or fluffy apologies.',
      'Use executive BLUF (Bottom Line Up Front) structure.',
      'Say no firmly yet collaboratively to the out-of-scope free work.',
    ],
    stages: [
      {
        id: 'sim-c1-m9-s1',
        stageTitle: 'Stage 1: Deliver Bad News to an Executive (BLUF)',
        situation:
          'You want to notify Marcus about yesterday’s 4-hour broken link *before* he hears it from his marketing ops team.',
        prompt:
          'Write a crisp 4-section executive update (under 100 words): What happened, Impact, Already fixed + Root-cause safeguard, No action needed from him.',
        selfCheckPoints: [
          'Did you state the bad news in sentence one instead of burying it beneath three paragraphs of reassurance?',
          'Did you avoid blaming a junior teammate or "unexpected system glitches"?',
          'Did you state both the fix already applied AND how it won’t recur?',
        ],
        debriefNote:
          'Busy executives forgive mistakes far faster than they forgive surprises or excuses. Leading with Bottom Line Up Front ("Yesterday’s promo link pointed to the v1 page for 4 hours; we fixed it at 2:10 PM and added a pre-send link check") projects mature ownership.',
      },
      {
        id: 'sim-c1-m9-s2',
        stageTitle: 'Stage 2: Read Between the Lines & Say No Professionally',
        situation:
          'Marcus replies: "Thanks for owning that cleanly. Also, since we’re launching v3 next week, just whip up 6 extra onboarding emails by Friday, should only take an hour or two, right? No need for extra paperwork."',
        prompt:
          'Write a calm, respectful reply that says no to free out-of-scope rush work while offering constructive options so Marcus does not feel stonewalled.',
        selfCheckPoints: [
          'Did you decode the subtext ("should only take an hour" = he underestimates testing/copy effort + wants speed without procurement delay)?',
          'Did you avoid defensive lecturing ("Actually copywriting takes 12 hours!")?',
          'Did you offer a clear trade-off (swap existing sprint slot OR fast fixed add-on)?',
        ],
        debriefNote:
          'Saying no effectively pairs a clear boundary ("Fitting 6 tested onboarding emails into this week’s retainer capacity isn’t possible without bumping Tuesday’s campaign") with a constructive "Yes, if..." path ("We can either swap next week’s 2 newsletters for emails 1–3 by Friday, or run a fast £X add-on sprint").',
      },
      {
        id: 'sim-c1-m9-s3',
        stageTitle: 'Stage 3: De-Escalate a Sharp Reply & Disagree Professionally',
        situation:
          'Marcus fires back tersely: "Fine, let’s swap next week’s newsletters, just make sure email #1 uses a 40%-off flash headline, I want big numbers fast." You know a 40% flash discount right after signup damages retention and violates their brand positioning.',
        prompt:
          'Write a 4–5 sentence reply disagreeing respectfully, protecting the client’s long-term metric while giving Marcus final control.',
        selfCheckPoints: [
          'Did you validate his goal ("fast day-one activation") before questioning his tactic ("40% flash headline")?',
          'Did you frame the risk logically without sounding condescending?',
          'Did you propose an A/B test or safe compromise so he retains executive ownership?',
        ],
        debriefNote:
          'Executive disagreement works best when you align on the *goal* first ("Agree we want fast day-one momentum"), state the concrete trade-off calmly ("40% off in email #1 often trains trialists to wait for coupons and annoys annual buyers"), and offer a low-ego test ("Want to test a 14-day bonus extension vs the 40% cut on 20% of signups?").',
      },
    ],
  },
  lessons: [
    {
      slug: 'emotional-intelligence-reading-between-lines-and-tone-matching',
      lessonNumber: '9.1',
      title: 'Emotional Intelligence in Writing, Reading Between the Lines & Tone Matching',
      estimatedMinutes: 25,
      objectives: [
        'Spot hidden emotional intent (stress, embarrassment, status concern, polite disengagement) inside terse or vague messages.',
        'Calibrate warmth, directness, and formality to match the recipient’s communication style without losing your own backbone.',
        'Avoid accidental passive-aggression or coldness in fast everyday emails and Slack/DMs.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'In text-only communication, there are no raised eyebrows, warm smiles, or calming vocal tones. Every pause, short sentence, and word choice gets interpreted, and often misread, by the reader’s mood.',
            'Today we build **written emotional intelligence (EQ)**: learning how to read what people *really* mean beneath polite or terse replies, how to match tone smoothly across different personality types, and how to communicate clearly under tension without triggering defensiveness.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Many client breakups and internal conflicts start over misunderstood emails, a busy client writes a 4-word reply ("Need this fixed today."), the writer reads anger into it, snaps back defensively, and suddenly a minor schedule issue becomes a strained relationship.',
            'Being able to read intent accurately and respond with steady emotional calibration keeps relationships calm when stakes are high.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Psycholinguistic research on computer-mediated communication identifies **negativity bias in text**: without vocal tone or facial cues, readers systematically interpret neutral, brief messages as colder or angrier than the sender intended.',
            'At the same time, people show distinct **communication preferences**: analytical types want facts and precision; driver/executive types want speed and outcomes; expressive/relational types want brief human warmth before diving into tasks. Matching their cadence slightly ("tone mirroring") builds instant psychological ease.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Apply three practical habits when reading and answering nuanced messages:',
          ],
          bullets: [
            '1. Decode Intent vs. Tone ("Reading Between the Lines"): Notice sudden shifts. When a usually chatty client drops to "Okay, noted." -> they are either overwhelmed or quietly unhappy. When someone says "Let’s circle back when things settle" twice -> they are signalling polite no without wanting confrontation.',
            '2. Calibrate Warmth Intentionally: Because plain text reads ~20% colder than speech, add a brief 3-word human anchor ("Thanks for flagging, ", "Good catch on this.") before delivering blunt facts.',
            '3. Match Personality & Cadence: With a direct, bullet-loving founder -> keep intros to 1 line and use crisp bullets. With a warm, detail-oriented partner -> acknowledge context warmly before presenting structured steps.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Look at how four writers respond when a normally friendly client sends a tense 9-word email: "Why did Tuesday’s newsletter link go to the wrong page?"',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Defensive Blame + Passive-Aggressive Jab',
              context: 'Client escalation email',
              copy: 'Hi Sara, per my email last Monday, your team actually approved the link in the doc! We simply pasted what was signed off on. Please check the thread before emailing urgently.',
              analysis:
                'Total EQ failure. "Per my email" and "before emailing urgently" pick a fight with an anxious client and escalate tension immediately.',
            },
            {
              tier: 'average',
              label: 'Robotic Cold Facts Only',
              context: 'Client escalation email',
              copy: 'Hi Sara, the link pointed to the old URL due to an approval sheet mismatch. It has now been updated to the correct page.',
              analysis:
                'Factual and avoids arguing, yet feels chilly, ignores that Sara might be catching heat from her boss right now.',
            },
            {
              tier: 'good',
              label: 'Calm Ownership + Clear Resolution',
              context: 'Client escalation email',
              copy: 'Thanks for flagging this fast, Sara. We caught the old URL from an earlier draft doc and switched the live link to the updated landing page at 9:15 AM, traffic since then is routing cleanly.\n\nWe’ve added a final live-click check before every send so this won’t slip through again.',
              analysis:
                'Warmly thanks her, fixes the issue immediately, states exact time, and shows how it won’t repeat without grovelling or blaming.',
            },
            {
              tier: 'excellent',
              label: 'High-EQ Ownership + Subtext Relief (Helps Her Look Good Internally)',
              context: 'Client escalation email',
              copy: 'Good catch flagging this, Sara, and sorry for the fire drill this morning.\n\nThe link pulled an earlier draft URL, which we updated live at 9:15 AM. I checked the redirect logs: roughly 40 early clicks hit the old page (which still had the main signup button, just older copy), and every click since 9:15 AM is landing cleanly on the new page.\n\nWe’ve locked a final pre-send link audit into our QA checklist going forward. Let me know if you need a quick summary note for your team.',
              analysis:
                'Masterful emotional intelligence. Reads between the lines ("Why did this happen?" often means "Do I have to explain a disaster to my leadership?"), gives exact scope (only 40 clicks, still had signup button), owns the QA fix calmly, and offers a team-ready note.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply reading between the lines and tone matching daily:',
          ],
          scenarios: [
            {
              context: 'Client conversations (Subtle Disengagement)',
              situation: 'A regular client starts taking 5 days to reply with "Looks fine, send it."',
              application:
                'Notice the cooling temperature gently: "Noticed approvals have been flying fast lately, want to keep this lightweight async format, or would a quick 10-minute reset on priorities help next week?"',
            },
            {
              context: 'Business communication (Personality Types)',
              situation: 'Messaging a detail-heavy Engineer vs a big-picture Sales Director.',
              application:
                'To the Engineer: include exact reproduction steps, browser version, and concise fix. To the Sales Director: state revenue impact in line 1 and timeline in line 2.',
            },
            {
              context: 'Cold outreach (Soft Brush-Off Subtext)',
              situation: 'Prospect replies "Interesting, send over info to keep on file."',
              application:
                'Recognise polite disengagement; don’t fight it. Reply with 3 tight bullets + "Totally fine if this stays on the back burner, shout anytime timing opens."',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Watch out for these EQ pitfalls:',
          ],
          bullets: [
            'Using passive-aggressive corporate clichés ("Per my last email", "As previously stated", "Just a friendly reminder...").',
            'Over-apologising ("I am SO, SO terribly sorry, I feel awful!") which forces an annoyed client to comfort *you* instead of feeling reassured.',
            'Replying immediately while angry, writing a hot reaction draft in a scratchpad is fine; hitting send is fatal.',
            'Treating every short message ("K.", "Fix this.") as personal hostility when the sender is often just typing fast on mobile.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Pause for the **EQ 3-Question Check** on any sensitive or terse message:',
          ],
          checklist: [
            'What might the sender be feeling or facing right now (deadline, boss pressure, confusion, rush)?',
            'How will my reply sound if the reader is already stressed (20% colder negativity bias)?',
            'What single calming anchor ("Good catch", "Understandable priority") + clear solution lowers their stress fastest?',
            'Did I match their speed/detail preference without sacrificing clarity or respect?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your instincts on written EQ and subtext.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Strong writers read both the words on the screen and the pressure behind them. Buffer text’s natural coldness with brief warmth, match your reader’s cadence, never react defensively to terse notes, and solve the hidden worry calmly.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-9-1-before-after',
          type: 'before-after',
          title: 'Transforming a Defensive Reply into High-EQ Clarity',
          caption: 'Removing "per my last email" defensiveness protects client trust immediately.',
          textSummary:
            'Before-and-after comparison turning a blaming, terse client reply into calm ownership and clear reassurance.',
          context: 'Client asks why a revised invoice amount changed',
          before: {
            label: 'Before (Defensive & Cold)',
            content:
              'As I already explained on Tuesday’s call, you added two landing page rewrites to the sprint, which obviously isn’t included in the base retainer. See the signed SOW attached.',
            notes: [
              'Starts with combative "As I already explained"',
              'Word "obviously" talks down to the client',
              'Throws the SOW attachment like a weapon instead of clarifying calmly',
            ],
          },
          after: {
            label: 'After (Calm, Clear & High-EQ)',
            content:
              'Happy to clarify, the £600 difference covers the two extra landing page rewrites we added after Tuesday’s call, alongside the standard monthly retainer.\n\nIf you’d prefer to keep this month’s invoice at the base rate and roll those two pages into next month’s allowance instead, just let me know before Friday.',
            notes: [
              'Opens warmly ("Happy to clarify")',
              'Explains the number plainly without accusing anyone of forgetting',
              'Gives a constructive, stress-free option if budget timing is tight',
            ],
          },
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-9-1-1',
          question: 'Why do plain-text emails often sound colder or angrier than the sender intended?',
          selfCheckHint: 'Without vocal tone or facial cues, readers show a negativity bias, interpreting neutral brevity as abruptness or irritation.',
        },
        {
          id: 'kc-c1-9-1-2',
          question: 'When a normally responsive client suddenly starts sending 4-word replies ("Fine. Go ahead."), what are two healthy ways to read between the lines?',
          selfCheckHint: 'Either they are slammed on mobile (most common) or quietly frustrated, a calm check-in clarifies without assuming hostility.',
        },
        {
          id: 'kc-c1-9-1-3',
          question: 'Why does excessive grovelling ("I am SO deeply sorry!!") often hurt confidence during a client mistake?',
          selfCheckHint: 'Extreme emotional apologies make the client feel unsafe and burdened to reassure *you*, instead of seeing calm ownership and a solid fix.',
        },
      ],
      assignment: {
        id: 'assign-c1-9-1',
        title: 'Rewrite Three Defensive Replies with High EQ & Tone Matching',
        instructions:
          'Rewrite these three stiff/defensive replies into calm, emotionally intelligent emails (50–90 words each):\n1. To an impatient CEO asking why a deliverable isn’t in their inbox yet ("Well, your team never sent the brand fonts so we couldn’t finish it!").\n2. To a detail-oriented product manager questioning a metric ("Obviously the bounce rate includes direct traffic, look at the spreadsheet tab again.").\n3. To a warm, anxious coaching client asking if their draft is awful ("Honestly it needs a total rewrite from scratch because the structure doesn’t work.").',
        deliverables: [
          '3 rewritten high-EQ replies calibrated to each personality (CEO, Analytical PM, Anxious Client).',
          '1–2 sentences below each explaining the tone calibration and subtext addressed.',
        ],
        minWords: 180,
        rubric: [
          { criterion: 'Naturalness', weight: 30, description: 'Zero defensiveness, condescension, or passive-aggression.' },
          { criterion: 'Psychology', weight: 25, description: 'Matches each reader’s emotional state and communication preference.' },
          { criterion: 'Clarity', weight: 20, description: 'Honest facts and clear next steps remain completely intact.' },
          { criterion: 'Structure', weight: 15, description: 'Clean formatting fit for each recipient.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'executives-founders-clients-and-cross-cultural-communication',
      lessonNumber: '9.2',
      title: 'Communicating with Executives, Founders, Clients & Cross-Cultural Nuance',
      estimatedMinutes: 25,
      objectives: [
        'Write crisp executive-grade updates using Bottom Line Up Front (BLUF) and decision-ready formatting.',
        'Adapt message style cleanly for Founders vs Corporate Executives vs Ongoing Clients.',
        'Communicate clearly across global/cross-cultural contexts by removing idioms, ambiguity, and implicit assumptions.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Writing to a 10-person startup founder, a Fortune 500 VP, a long-term client, and a colleague across time zones and cultures all look "professional" on the surface, yet each audience processes clarity, directness, and hierarchy very differently.',
            'Today we learn how to write **executive-ready messages** that get fast decisions, how to adapt cleanly between **founders, executives, and clients**, and how to write **cross-culturally** so nothing gets lost or misread globally.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Senior leaders scan emails differently from practitioners: they do not want a chronological diary of your week ("First I checked HubSpot, then I spoke to Jane..."). They want the conclusion, the risk, and the decision needed, in the top five lines.',
            'Meanwhile, in global teams and international outreach, idioms ("let’s knock this out of the park", "circle the wagons") and vague politeness ("Maybe we could possibly consider...") cause genuine confusion across cultures.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Two cognitive patterns explain executive and cross-cultural writing:',
          ],
          bullets: [
            'Executive Decision Compression: Executives carry extreme context-switching load across dozens of decisions daily. Putting the conclusion first (BLUF / Pyramid Principle) respects their cognitive budget; burying the ask at the bottom forces them to hold unresolved details until paragraph four.',
            'High-Context vs. Low-Context Communication: Different cultures balance directness and relational harmony differently. Very direct phrasing can feel blunt in higher-context cultures (e.g., parts of East Asia or Latin America) if stripped of warm framing, while overly indirect hints can be missed completely in lower-context cultures (e.g., US, Germany, Netherlands). Plain, respectful clarity bridges both.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Use tailored formats for each audience:',
          ],
          bullets: [
            '1. Corporate Executives (BLUF + Options): Line 1 = Decision or Bottom Line ("Recommendation: shift Q3 launch to Oct 14 to avoid payment-gateway downtime"). Next = 3 crisp bullets (Why / Risk / Option A vs Option B). End = Exact sign-off needed.',
            '2. Founders (Speed + Ownership + Trade-Offs): Founders care about speed, cash, product quality, and customer love. Be concise, bring a clear recommendation rather than dumping raw problems, and highlight customer impact.',
            '3. Retainer Clients (Progress + Clarity + Confidence): Reassure them things are on track with visible milestones, flag blockers early with proposed fixes, and never surprise them on deadlines.',
            '4. Cross-Cultural Clarity: Replace regional idioms/slang ("ballpark", "touch base", "hit a home run") with literal plain English ("rough estimate", "check in"); state deadlines with explicit dates + time zones ("Thursday, Oct 10 at 3:00 PM UK / 10:00 AM ET"); separate polite warmth from the concrete ask so the action is never vague.',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four emails requesting sign-off from a busy executive/founder on delaying a campaign by 4 days:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Chronological Ramble + Idioms + Buried Ask',
              context: 'Update to an international CEO',
              copy: 'Hi Kenji, hope you had a killer weekend! So I was touching base with dev this morning and long story short, they threw us a curveball with the checkout tracking script. We’ve been burning the midnight oil trying to get our ducks in a row, though it’s looking tight. Let me know your thoughts on how we should play this!',
              analysis:
                'Terrible executive and cross-cultural writing: packed with opaque idioms ("killer", "curveball", "burning the midnight oil", "ducks in a row"), buries the delay, and dumps an open-ended problem back onto the CEO.',
            },
            {
              tier: 'average',
              label: 'Clear Topic, Buried Recommendation',
              context: 'Update to an international CEO',
              copy: 'Hi Kenji, we discovered a tracking bug on the checkout page yesterday. Our developer says it will take three days to verify properly. Because launching with broken tracking hurts reporting, we think it might be better to wait until Monday instead of Thursday. Is that okay?',
              analysis:
                'Plain English and respectful, yet makes the CEO read to sentence four to discover the proposed Monday date and gives no concrete impact summary.',
            },
            {
              tier: 'good',
              label: 'Clean BLUF Structure',
              context: 'Update to an international CEO',
              copy: 'Subject: Decision needed: move Q3 promo launch to Monday Oct 14\n\nHi Kenji,\n\nRecommendation: Shift Thursday’s promo launch by 4 days to Monday, Oct 14.\n\nWhy: Checkout conversion tracking failed QA yesterday; dev needs until Friday to verify the fix.\n\nImpact: Launching Monday preserves clean attribution with zero revenue loss across our email window.\n\nReply "Yes" if you’re comfortable moving to Oct 14, or let me know if Thursday remains a hard deadline.',
              analysis:
                'Strong executive clarity: Subject names the decision, line 1 states the exact recommendation, short headers separate Why and Impact, and closing takes 2 seconds.',
            },
            {
              tier: 'excellent',
              label: 'BLUF + Options + Global Precision',
              context: 'Update to an international CEO',
              copy: 'Subject: Decision by 4 PM GMT today: shift Q3 promo to Mon Oct 14\n\nHi Kenji ,  hope your Tokyo trip is going smoothly.\n\nBottom line: I recommend moving our promo email launch from Thursday, Oct 10 to Monday, Oct 14.\n\nContext: Checkout attribution tracking failed QA this morning; engineering confirmed a fix by Friday, Oct 11 at 5:00 PM GMT.\n\nOptions:\n• Option A (Recommended): Launch Mon Oct 14 with verified tracking.\n• Option B: Launch Thu Oct 10 as planned, accepting ~48 hours of manual order matching.\n\nCould you reply "Option A" or "Option B" before 4:00 PM GMT today so both teams can lock schedules?',
              analysis:
                'Exemplary executive and cross-cultural craft: warm 1-line greeting respectful of his trip, literal global time zones (GMT + full dates), clear BLUF recommendation, two concrete options with honest trade-offs, and an effortless 2-word reply trigger.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Adapt to executives, founders, clients, and global peers:',
          ],
          scenarios: [
            {
              context: 'Business communication (Executive)',
              situation: 'Sending a weekly status update to a VP.',
              application:
                'Use three tight blocks: "Green (On Track)", "Yellow/Red (Needs Attention)", "Decisions Needed From You This Week". Never make a VP hunt through narrative paragraphs.',
            },
            {
              context: 'Client conversations (Retainer)',
              situation: 'Wrapping up month two of a client engagement.',
              application:
                'Lead with 3 concrete shipped wins, 1 honest learning/adjustment, and next month’s top two priorities, reinforcing steady momentum.',
            },
            {
              context: 'Business communication (Cross-Cultural)',
              situation: 'Working with colleagues where direct refusal feels impolite.',
              application:
                'Instead of asking yes/no ("Can we hit Friday?"), ask open clarity questions ("Which parts of this draft look realistic for Friday, and which parts need until Tuesday?") so honest constraints surface safely.',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these executive and global pitfalls:',
          ],
          bullets: [
            'Writing "mystery novels" to executives, building suspense through background details before revealing the point in paragraph four.',
            'Escalating problems upward without bringing a concrete recommendation or Option A / Option B.',
            'Using sports slang, regional idioms, or sarcasm across international teams.',
            'Writing ambiguous dates like "04/05" (April 5 in the US vs May 4 in the UK/India) instead of "May 4" or "4 May", and omitting time zones.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Format high-stakes business updates using the **BLUF + Global Clarity Filter**:',
          ],
          checklist: [
            'Bottom Line First: Is the headline decision, news, or recommendation in the very first sentence?',
            'Options Over Raw Problems: If something went wrong, did you bring 1–2 concrete options instead of dumping stress?',
            'Literal Global English: Zero idioms, zero sarcasm, month names spelled out ("Oct 14"), explicit time zones.',
            '2-Second Decision Trigger: Can the executive reply cleanly ("Option A" / "Approved") in under 10 seconds?',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Test your executive and cross-cultural communication instincts.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'Respect busy leaders and global colleagues by putting the bottom line first, bringing clear options rather than raw complaints, and choosing plain, literal words with explicit dates and time zones.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-9-2-hierarchy',
          type: 'hierarchy',
          title: 'The Executive BLUF (Bottom Line Up Front) Structure',
          caption: 'Flip traditional storytelling upside down when writing to busy executives or founders.',
          textSummary:
            'Four-level hierarchy for executive emails: Level 1 Bottom Line/Recommendation, Level 2 Key Evidence/Why, Level 3 Clear Options & Trade-Offs, Level 4 Exact Decision Needed & Deadline.',
          levels: [
            {
              id: 'bluf-1',
              rank: 1,
              label: '1. Bottom Line / Recommendation (Line 1)',
              description: 'State the conclusion or ask immediately.',
              items: ['"Recommend moving launch from Oct 10 to Oct 14."'],
            },
            {
              id: 'bluf-2',
              rank: 2,
              label: '2. Essential Context (2–3 Lines)',
              description: 'Only the facts needed to understand why.',
              items: ['"Checkout tracking failed QA; fix lands Friday Oct 11."'],
            },
            {
              id: 'bluf-3',
              rank: 3,
              label: '3. Options & Trade-Offs (Bullets)',
              description: 'Give clear choices rather than raw problems.',
              items: ['Option A: Launch Mon with clean data', 'Option B: Launch Thu with manual reconciliation'],
            },
            {
              id: 'bluf-4',
              rank: 4,
              label: '4. One-Tap Decision Ask',
              description: 'Exact reply format and global time deadline.',
              items: ['"Reply Option A or B by 4:00 PM GMT today."'],
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-9-2-1',
          question: 'Why does the Bottom Line Up Front (BLUF) order work better for executives than chronological storytelling?',
          selfCheckHint: 'Executives context-switch constantly; seeing the conclusion first lets them frame all supporting details immediately and decide fast.',
        },
        {
          id: 'kc-c1-9-2-2',
          question: 'Identify three hidden clarity hazards when emailing international colleagues.',
          selfCheckHint: 'Regional idioms ("ballpark", "touch base"), numeric dates like 04/05, missing time zones, and overly indirect hints or sarcasm.',
        },
        {
          id: 'kc-c1-9-2-3',
          question: 'When surfacing a setback to a founder or VP, why should you include Option A and Option B?',
          selfCheckHint: 'Presenting bounded solutions alongside the problem shows ownership and makes deciding effortless rather than adding stress.',
        },
      ],
      assignment: {
        id: 'assign-c1-9-2',
        title: 'Convert a Rambling Update into an Executive BLUF Decision Email',
        instructions:
          'Rewrite the messy, idiom-filled update below into a crisp, globally clear BLUF email (90–130 words) addressed to a busy London/Singapore leadership team.\n\nMessy Source:\n"Hey folks, hope you’re crushing this week! Just wanted to loop you in on the Q4 webinar campaign. Long story short, our designer came down with the flu and our HubSpot registration form is still acting funky when people enter international phone numbers. We were supposed to open registration on 06/10, though honestly that feels like a Hail Mary right now. Maybe we should punt it a few days? Let me know what you guys think soonish so we don’t drop the ball!"',
        deliverables: [
          'Rewritten BLUF email with Subject Line, clear recommendation, Option A / Option B, explicit month/time-zone deadline, and zero idioms.',
          '3-bullet note listing the idioms and ambiguities you eliminated.',
        ],
        minWords: 140,
        rubric: [
          { criterion: 'Structure', weight: 30, description: 'Strict BLUF hierarchy: recommendation first, options clear, decision ask unambiguous.' },
          { criterion: 'Clarity', weight: 30, description: 'Zero idioms ("Hail Mary", "punt", "soonish"); explicit dates and time zones.' },
          { criterion: 'Naturalness', weight: 20, description: 'Calm, confident executive voice.' },
          { criterion: 'CTA effectiveness', weight: 10, description: 'Easy 2-second decision trigger.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
    {
      slug: 'difficult-conversations-disagreement-feedback-and-saying-no',
      lessonNumber: '9.3',
      title: 'Difficult Conversations, Professional Disagreement, Feedback & Saying No',
      estimatedMinutes: 30,
      objectives: [
        'Handle difficult conversations (late payments, missed deadlines, scope creep, ending a partnership) with calm clarity.',
        'Disagree professionally with bosses, peers, or clients without triggering ego battles.',
        'Give and receive written feedback constructively, and say "no" firmly while keeping respect intact.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Anybody can write a friendly email when everything goes smoothly. Your true skill as a communicator shows up when a conversation feels awkward: a client is 18 days late on an invoice, a stakeholder insists on a flawed strategy, you need to deliver tough feedback on someone’s draft, or you have to say **no** to an unreasonable ask.',
            'In this lesson, we learn clean, repeatable written structures for **difficult conversations**, **professional disagreement**, **constructive feedback**, and **saying no gracefully**.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Avoiding hard messages makes problems fester quietly until relationships snap. Conversely, sending blunt, frustrated messages burns goodwill and invites defensive pushback.',
            'Learning to separate the *person* from the *issue*, anchor in shared goals, and hold firm boundaries calmly turns tense moments into trust-building milestones.',
          ],
        },
        {
          heading: '3. The psychology behind it',
          paragraphs: [
            'Three human reactions govern difficult messages:',
          ],
          bullets: [
            'Identity Threat vs. Shared Problem: Criticising a person’s effort or taste ("This draft is weak") triggers instant ego defence. Framing feedback around shared reader goals ("Readers might stumble on paragraph two before seeing the core proof") aligns both people on the same side of the table.',
            'Fairness & Predictability in Boundaries: People accept "no" far more calmly when they understand the concrete constraint behind it ("Capacity / Thursday’s deadline") AND receive a constructive alternative where possible.',
            'Neutral Language De-Escalates: Loaded words ("unfair", "sloppy", "ignored", "always") provoke counter-attacks; observable facts ("sent 12 days ago", "3 sections without examples") invite practical repair.',
          ],
        },
        {
          heading: '4. How it works',
          paragraphs: [
            'Use four reliable structures for high-friction situations:',
          ],
          bullets: [
            '1. Professional Disagreement (Align -> Evidence -> Propose Test): Agree on the shared objective first -> share your specific concern calmly -> propose a small test or clear fallback ("Totally agree we want fast signups. My worry with hiding price completely is unqualified demo bookings, want to test one page with transparent starting tiers vs hidden pricing for two weeks?").',
            '2. Giving Tough Feedback (Strength -> Specific Gap -> Clear Next Step): Skip fake "compliment sandwiches". Name what genuinely works, state the specific gap objectively against the *audience’s* need, and point to a concrete fix.',
            '3. Receiving Tough Feedback: Pause before replying -> thank them neutrally -> ask 1 clarifying question if vague -> confirm the exact revision date.',
            '4. Saying No Gracefully (Acknowledge -> Clear Boundary -> Constructive Alternative): Never apologise excessively or give fake excuses. State "no" cleanly, cite the real priority/constraint briefly, and offer what *is* possible ("I can’t take on a Friday rush add-on without risking Monday’s launch quality, though I can schedule it for next Tuesday or adjust this week’s newsletter slot.").',
          ],
        },
        {
          heading: '5. Examples',
          paragraphs: [
            'Compare four written responses for a tough moment: **delivering critical feedback on a teammate/client’s draft email AND saying no to launching it as-is**:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Blunt Criticism Without Direction',
              context: 'Feedback email to a marketing colleague',
              copy: 'Hey, I read your launch email draft and honestly it’s way too long and sounds like a boring AI template. Nobody is going to read this. Please rewrite it before we can send anything.',
              analysis:
                'Attacks the writer directly ("boring AI template", "nobody is going to read this") with zero actionable guidance on *how* to fix it.',
            },
            {
              tier: 'average',
              label: 'Sugar-Coated Vague Sandwich',
              context: 'Feedback email to a marketing colleague',
              copy: 'Hey! Amazing effort on this draft, I really love your enthusiasm! Maybe it could be a tiny bit shorter in a couple spots if you feel like tweaking it, though overall great job!',
              analysis:
                'Cowardly kindness: hides the real structural problem so the draft goes out weak, hurting the team’s launch.',
            },
            {
              tier: 'good',
              label: 'Objective Audience-Focused Feedback + Clear Hold',
              context: 'Feedback email to a marketing colleague',
              copy: 'Thanks for turning this draft around fast, Maya, the opening customer quote is super sharp.\n\nBefore we schedule it tomorrow, the middle three paragraphs repeat the feature list and push the CTA way below the fold on mobile. Let’s hold sending until we trim those middle paragraphs down to two crisp bullets so readers actually reach the button.\n\nWant me to take a 10-minute pass on the middle cut, or do you want first crack?',
              analysis:
                'Honest, respectful, specific (points to exact paragraphs and reader behaviour), firm boundary ("hold sending until we trim"), and collaborative.',
            },
            {
              tier: 'excellent',
              label: 'Shared-Goal Alignment + Actionable Precision + Supportive Boundary',
              context: 'Feedback email to a marketing colleague',
              copy: 'Maya ,  thanks for getting the v1 launch draft ready early. The opening story about the broken spreadsheet immediately hooks the exact frustration our subscribers feel.\n\nTo hit our click goal tomorrow, I’d like to hold scheduling until we tighten one spot: paragraphs 3–5 explain the technical setup before showing the reader outcome, which makes mobile readers scroll three screens to find the link.\n\nIf we cut paragraphs 3–5 to two benefit bullets right under the story, the whole piece flows cleanly. Happy to sketch that trim by 3 PM for your review, does that work?',
              analysis:
                'Gold-standard difficult feedback: genuine specific praise, anchors critique in the *shared goal* ("hit our click goal") and *reader experience* ("scroll three screens"), says no to sending prematurely, and offers concrete collaborative momentum.',
            },
          ],
        },
        {
          heading: '6. Real-world scenarios',
          paragraphs: [
            'Apply calm boundaries across other awkward work messages:',
          ],
          scenarios: [
            {
              context: 'Client conversations (Late Invoice)',
              situation: 'An invoice is 14 days overdue and the client keeps emailing new tasks.',
              application:
                '"Happy to queue up next week’s campaign once Invoice #104 (£2,400, due Oct 1) clears, could you nudge finance today so we don’t pause Tuesday’s sprint?" Calm, factual, zero anger, clear boundary.',
            },
            {
              context: 'Business communication (Disagreeing with a Boss)',
              situation: 'Your manager wants to blast the entire unengaged list with a heavy sales offer.',
              application:
                '"Agree we want strong Q4 revenue. My concern is blasting 180-day inactive contacts risks dragging our main domain into Gmail spam for active buyers too. Could we test a small re-engagement check on 10% first, or exclude 180-day unengaged?"',
            },
            {
              context: 'Business communication (Receiving Harsh Feedback)',
              situation: 'A client writes: "This sequence feels totally off-brand and generic."',
              application:
                '"Thanks for flagging that directly, no point running copy that doesn’t sound like you. Which two lines felt furthest off-voice, and is there one past email you loved so I can recalibrate cleanly by Thursday?"',
            },
          ],
        },
        {
          heading: '7. Common mistakes',
          paragraphs: [
            'Avoid these difficult-conversation traps:',
          ],
          bullets: [
            'Hinting instead of saying no ("I’ll try to see if maybe I can possibly squeeze it in..."), creates false hope and resentment.',
            'Using "always / never" absolutes during conflict ("You always change specs last minute").',
            'Delivering pure fluff compliment sandwiches where the actual problem gets buried.',
            'Arguing over email for 8 rounds when a 10-minute calm voice/video call would resolve emotion faster.',
          ],
        },
        {
          heading: '8. Practical framework',
          paragraphs: [
            'Use the **Neutral–Shared–Option Frame** for any tough email:',
          ],
          checklist: [
            'Neutral Facts Only: Replace loaded labels ("unfair", "sloppy") with observable facts (dates, counts, reader effects).',
            'Shared Goal First: State what both sides agree on (launch quality, clean deliverability, fair timeline).',
            'Clear Boundary / Ask: State your "no", disagreement, or feedback plainly in one unambiguous sentence.',
            'Constructive Next Path: Offer 1–2 practical alternatives or next steps so the conversation moves forward.',
          ],
        },
        {
          heading: '9. Quick knowledge check',
          paragraphs: [
            'Check your grasp of difficult conversations and boundaries before completing Module 9.',
          ],
        },
        {
          heading: '10. Lesson takeaway',
          paragraphs: [
            'True professional strength in writing is calm clarity under tension. State facts neutrally, align around shared outcomes, say no without guilt or excuses, and offer constructive paths forward.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c1-9-3-framework',
          type: 'framework-diagram',
          title: 'The 4-Part Difficult Conversation Architecture',
          caption: 'Keep high-friction emails calm, firm, and productive.',
          textSummary:
            'Four-pillar framework: 1. Align on Shared Goal, 2. State Neutral Observable Facts, 3. Hold Firm Clear Boundary, 4. Offer Constructive Alternative.',
          frameworkName: 'Neutral–Shared–Option Frame',
          layout: 'pillars',
          parts: [
            {
              id: 'dc-1',
              code: '1',
              label: 'Shared Goal',
              purpose: 'Remind both sides you want the same healthy outcome.',
              promptQuestion: 'What do both of us genuinely agree on?',
              example: '"Agree we want Friday’s launch to convert cleanly."',
            },
            {
              id: 'dc-2',
              code: '2',
              label: 'Neutral Facts',
              purpose: 'Describe the issue objectively without blame or ego.',
              promptQuestion: 'What observable detail or reader friction exists?',
              example: '"Invoice #104 is 14 days past due / Paragraphs 3-5 bury the CTA."',
            },
            {
              id: 'dc-3',
              code: '3',
              label: 'Clear Boundary',
              purpose: 'State your "no", hold, or disagreement unambiguously.',
              promptQuestion: 'What exact line must be held?',
              example: '"We can’t fit 6 new emails into this week without dropping QA."',
            },
            {
              id: 'dc-4',
              code: '4',
              label: 'Constructive Path',
              purpose: 'Give 1–2 realistic ways forward.',
              promptQuestion: 'What *can* we do cleanly?',
              example: '"Swap next week’s slot OR schedule a dedicated Tuesday sprint."',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c1-9-3-1',
          question: 'Why does framing feedback around *reader behaviour* ("mobile readers have to scroll three screens before seeing the link") work better than judging the writer ("this draft is boring")?',
          selfCheckHint: 'It removes personal identity threat and puts both people on the same team solving a reader experience problem.',
        },
        {
          id: 'kc-c1-9-3-2',
          question: 'What goes wrong when you say "I’ll try to see if maybe I can fit it in" instead of a polite, clear "No, unless we swap X"?',
          selfCheckHint: 'Vague soft refusals create false expectations, invite repeat scope creep, and breed quiet resentment.',
        },
        {
          id: 'kc-c1-9-3-3',
          question: 'What is the best first move when you receive harsh, vague feedback like "This email sounds totally wrong"?',
          selfCheckHint: 'Stay calm, thank them for directness, and ask 1–2 specific clarifying questions to pinpoint what felt off.',
        },
      ],
      assignment: {
        id: 'assign-c1-9-3',
        title: 'Write Three High-Stakes Difficult Emails',
        instructions:
          'Using the Neutral–Shared–Option Frame, write three realistic professional emails (70–110 words each):\n1. **Overdue Invoice Pause**: A good client is 16 days overdue on a £2,000 invoice and just sent new campaign requests.\n2. **Professional Disagreement with Leadership**: Your manager wants to add a fake "Only 2 hours left!" countdown timer to an evergreen sales email; disagree calmly and propose an ethical alternative.\n3. **Saying No to Unpaid Rush Scope**: A client asks on Thursday afternoon for a brand-new 4-email sequence by Friday noon "as a quick favour."',
        deliverables: [
          '3 complete difficult-conversation emails (70–110 words each).',
          'Brief 2-sentence reflection on how you kept boundaries firm without sounding hostile.',
        ],
        minWords: 240,
        rubric: [
          { criterion: 'Naturalness', weight: 25, description: 'Calm, adult, zero passive-aggression or excessive apologies.' },
          { criterion: 'Structure', weight: 25, description: 'Applies Shared Goal -> Neutral Facts -> Clear Boundary -> Constructive Path.' },
          { criterion: 'Clarity', weight: 20, description: 'Boundaries and options are unmistakable.' },
          { criterion: 'Psychology', weight: 20, description: 'Minimises ego threat while standing firm ethically.' },
          { criterion: 'Grammar', weight: 10, description: 'Clean mechanics.' },
        ],
      },
    },
  ],
};
