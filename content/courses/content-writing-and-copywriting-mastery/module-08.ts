import type { Module } from '../../types.ts';

export const module08: Module = {
  slug: 'social-media-content-writing',
  moduleNumber: 8,
  title: 'Social Media Content Writing',
  description:
    'Write truly platform-native social content, mastering distinct psychology, formatting, hooks, and pacing across LinkedIn, Instagram, X/Twitter, and Facebook instead of resizing one generic post everywhere.',
  simulation: {
    id: 'sim-c2-m8',
    title: 'The Platform-Native Strategist: Four Platforms, Four Distinct Creations',
    personaRole: 'Social Content Director for an Independent Architecture & Home Design Practice',
    scenarioBrief:
      'Your studio just solved a common client mistake: homeowners keep asking for giant kitchen islands in tight spaces, leaving barely 30 inches of walkway so two people collide while cooking. You want to share this single core insight across LinkedIn, Instagram, X/Twitter, and Facebook. You must NOT copy-paste one post and trim words, write genuinely native formats for each platform.',
    constraints: [
      'Each platform draft must reflect how users actually browse and behave on that platform.',
      'Zero generic corporate hashtags or spammy "Link in bio!! 🔥" filler.',
      'Include clear visual/format cues where native to the platform (e.g., Instagram Carousel slide beats or Reels hook).',
    ],
    stages: [
      {
        id: 'sim-c2-m8-s1',
        stageTitle: 'Stage 1: LinkedIn Professional Authority vs. Instagram Carousel/Reels',
        situation:
          'On LinkedIn, peers, real-estate developers, and busy homeowners read text-first posts in a career/professional frame. On Instagram, people scroll visually looking for relatable home inspiration, saveable checklists, or short Reels.',
        prompt:
          'Write: (1) a LinkedIn Thought-Leadership / Case-Insight text post (120–160 words), and (2) an Instagram 5-Slide Carousel script + short caption (different hook, visual pacing, save-worthy design cues).',
        selfCheckPoints: [
          'Does LinkedIn open with a sharp 2-line "See more" hook and speak to client expectations / project tradeoffs?',
          'Does Instagram lead visually with slide-by-slide bite-sized clarity (1 idea per slide) rather than pasting a long LinkedIn essay into the caption?',
        ],
        debriefNote:
          'LinkedIn rewards professional judgment ("Why saying yes to a client’s dream island makes your portfolio worse"); Instagram rewards visual saveability ("5-Slide Kitchen Clearance Cheat Sheet: Why 42 inches beats a cramped island"). Same root truth, completely different framing and structure.',
      },
      {
        id: 'sim-c2-m8-s2',
        stageTitle: 'Stage 2: X (Twitter) Concise Argument vs. Facebook Community Conversation',
        situation:
          'On X/Twitter, scrollers love crisp, punchy takes or rapid 4-tweet educational threads. On Facebook, local homeowner groups and community pages engage warmly around practical stories and lived experiences.',
        prompt:
          'Write: (1) a sharp standalone X post (under 260 characters) OR 3-post mini-thread, and (2) a conversational Facebook community post inviting local homeowners to share layout lessons.',
        selfCheckPoints: [
          'Does X strip away every extra syllable for maximum punch and wit?',
          'Does Facebook sound warm, neighborhood-conversational, and unpretentious?',
        ],
        debriefNote:
          'Notice the contrast: X strips the insight down to one razor-sharp observation ("A 9-foot kitchen island with a 30-inch walkway isn’t luxury, it’s an obstacle course with granite countertops"), while Facebook opens a warm table-side chat inviting real stories from neighbors.',
      },
    ],
  },
  lessons: [
    {
      slug: 'linkedin-content-writing-and-thought-leadership',
      lessonNumber: '8.1',
      title: 'LinkedIn Writing: Thought Leadership, Storytelling, Carousels, Case Studies & Founder Voice',
      estimatedMinutes: 45,
      objectives: [
        'Write native LinkedIn formats: educational posts, thought leadership, founder stories, opinion posts, case studies, document/carousel copy, and ethical promotional posts.',
        'Engineer the first 2–3 lines ("above the See More fold") for curiosity and relevance without cringe.',
        'Structure mobile-scannable vertical rhythm without turning every line into one-word broetry.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'LinkedIn is not an academic journal, and it is not a TikTok comment section. Readers browse LinkedIn between meetings wearing their professional identity, looking for sharper judgment, behind-the-scenes lessons, honest case breakdowns, and peers worth trusting.',
            'In this lesson, you will learn how to write across every core LinkedIn format: educational posts, thought leadership, founder/personal branding stories, opinion posts, case studies, PDF document carousels, and non-pushy promotional posts.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'LinkedIn has been flooded with formulaic AI hooks ("Here’s the uncomfortable truth about X: 🧵👇") and fake one-line inspirational "broetry." Experienced buyers scroll right past template clones.',
            'Writing with authentic specificity, grounded case details, and calm peer-to-peer authority immediately sets you apart in a noisy feed.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Respect LinkedIn’s three physical and psychological mechanics:',
          ],
          bullets: [
            'The "See More" Fold (First 2–3 Lines): Readers see roughly 140–200 characters before clicking "See more." Line 1 must earn attention with a concrete tension, contrarian insight, or sharp observation; Line 2 must heighten curiosity rather than repeating Line 1.',
            'Vertical Mobile Pacing: Mix 1-sentence punch lines with tight 2–3 sentence mini-paragraphs. Avoid single-sentence spacing on every line ("broetry"), which looks robotic and exhausting.',
            'Format Diversity: Text-only posts shine for opinions, stories, and quick commentary; Document/PDF Carousels shine for step-by-step guides, teardowns, and visual frameworks (10–25 words per slide max, big headline, clear progression); Case Study & Promotional posts work best when 80% of the post teaches the real constraint/fix and the final 2 lines point calmly to the service.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'LinkedIn readers evaluate *competence signaling* and *social risk*. Sharing a nuanced diagnostic lesson ("Here is the exact mistake we caught in three SaaS onboarding audits") signals competence publicly without bragging, and readers bookmark or share posts that make *them* look thoughtful to their colleagues.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Rotate three high-trust LinkedIn structures:',
          ],
          bullets: [
            '1. The Field-Note Post (Authority / Case Study): Specific Situation/Constraint -> What Everyone Assumes -> What Actually Happened -> Transferable Principle.',
            '2. The 6-to-8 Slide Document Carousel: Slide 1 (Specific Promise Hook) -> Slide 2 (Why the status quo breaks) -> Slides 3–6 (1 actionable point + visual example per slide) -> Final Slide (Summary + soft CTA).',
            '3. The Value-First Promo Post: Open with a real client dilemma or teardown -> Show 2–3 concrete steps of your method -> Close calmly ("If your team is dealing with X this quarter, DM me \'Audit\' or check the link in comments/profile").',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four LinkedIn posts from a B2B product designer sharing a lesson on dashboard clutter:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Fake Broetry & Hollow AI Platitudes',
              copy: 'Design is not just how it looks.\n\nIt’s how it works.\n\nMost founders forget this.\n\nKeep it simple. Always put the user first.\n\nAgree? 👇 #design #ux #leadership #success',
              analysis:
                'Recycled quote, zero concrete observation, fake broetry spacing, and empty "Agree?" bait.',
            },
            {
              tier: 'average',
              label: 'Average ,  Helpful Tip, Weak Hook & Flat Body',
              copy: '5 tips to improve your SaaS dashboard:\n1. Remove unused charts.\n2. Use clear labels.\n3. Group related metrics.\n4. Keep colors consistent.\n5. Ask users for feedback.',
              analysis:
                'True checklist, yet completely generic, gives zero sense of real experience or why teams fail at #1.',
            },
            {
              tier: 'good',
              label: 'Good ,  Specific Observation & Real Tension',
              copy: 'Yesterday a founder asked us to fit 11 KPI widgets above the fold on a 13-inch laptop screen.\n\nNobody wants an unreadable dashboard on purpose. It happens because every department begs for "just one small metric" on the home screen.\n\nOur fix: pick ONE daily action metric for the top row, and move weekly review charts onto a second tab.',
              analysis:
                'Immediately relatable real tension ("every department begs for one small metric") and a crisp practical rule.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Sharp Fold Hook, Diagnosis, Authority & Calm Dialogue',
              copy: 'Most cluttered SaaS dashboards aren’t a design mistake, they’re a polite political compromise.\n\nWhen we audit B2B products, the home screen usually holds 9–12 charts because Sales, Finance, and Success each fought for visibility. The irony? When everything screams "priority," new users freeze and export a CSV instead.\n\nBefore redesigning icons, we ask teams one brutal question: "What single decision must a user make in the first 30 seconds after logging in?" Everything else moves one click deeper.\n\nHow do you push back when stakeholders ask to "just add one more card" to the main screen?',
              analysis:
                'Lines 1–2 hook hard above "See more," diagnoses organizational root cause rather than surface pixels, demonstrates clear consulting authority, and invites real peer discussion.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Balance your LinkedIn mix across formats:',
          ],
          scenarios: [
            {
              context: 'Founder-Led Content',
              situation: 'Building trust for an early-stage service or product.',
              application:
                'Share honest weekly field notes: customer misunderstandings, pricing decisions, and product trade-offs, never daily self-congratulation.',
            },
            {
              context: 'Document / Carousel Post',
              situation: 'Teaching a multi-step teardown or framework.',
              application:
                'Keep slide copy ultra-tight (under 20 words/slide) and use the caption strictly to frame *why* the carousel matters.',
            },
            {
              context: 'Promotional Post',
              situation: 'Announcing open client slots or a workshop.',
              application:
                'Lead with a mini case breakdown showing *how* you think, then invite right-fit readers calmly at the bottom.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these LinkedIn credibility traps:',
          ],
          bullets: [
            'Pasting a 900-word blog intro straight into LinkedIn without adapting the fold hook or paragraph breaks.',
            'Writing fake dialogue stories ("I offered the barista $1000 and he taught me B2B sales").',
            'Packing 15 hashtags at the bottom of a post, looks spammy and dated.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Run this 5-step LinkedIn Pre-Publish Check:',
          ],
          checklist: [
            'Preview the first 2 lines: would *you* tap "See more" in a busy feed?',
            'Check formatting: 1–3 line paragraphs with varied rhythm (no forced single-line broetry).',
            'Verify concrete specificity, name the real situation, constraint, or role.',
            'If writing a carousel, cut every slide down to one headline + 1–2 crisp lines.',
            'Keep any soft promo or CTA earned by genuine insight upfront.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your command of LinkedIn fold hooks, format selection, and authority voice.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'LinkedIn rewards sharp professional judgment expressed in clean, human prose. Nail the first two lines before "See more," vary rhythm naturally, match carousels vs. text to the lesson, and earn every ask with real field insight.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m8-l1-annotated',
          type: 'annotated-example',
          title: 'Anatomy of a High-Trust LinkedIn Authority Post',
          caption:
            'Inspect how fold hooks, root-cause diagnosis, and natural dialogue work together.',
          textSummary:
            'Four annotated segments of a LinkedIn post: 1. Above-the-Fold Tension Hook, 2. Relatable Root Cause, 3. Practical Diagnostic Rule, 4. High-Signal Peer Question.',
          formatLabel: 'LinkedIn Text Post',
          subjectOrHeader: 'Above-the-Fold & Body Architecture',
          segments: [
            {
              id: 'li-1',
              text: 'Most cluttered SaaS dashboards aren’t a design mistake, they’re a polite political compromise.',
              annotationLabel: '1. Above-the-Fold Contrast Hook',
              explanation: 'Reframes a technical topic as a human/organizational tension in 13 words, forces curiosity before "See more."',
              highlight: true,
            },
            {
              id: 'li-2',
              text: 'When every department begs for "just one small KPI card," new users freeze and export a CSV instead.',
              annotationLabel: '2. Specific Symptom & Consequence',
              explanation: 'Uses authentic workplace detail ("export a CSV") instead of abstract UX jargon.',
            },
            {
              id: 'li-3',
              text: 'Our fix: ask "What single decision must a user make in the first 30 seconds?" Everything else moves one click deeper.',
              annotationLabel: '3. Memorable Diagnostic Rule',
              explanation: 'Demonstrates clear consulting judgment readers can immediately borrow.',
              highlight: true,
            },
            {
              id: 'li-4',
              text: 'How do you push back when stakeholders ask to add "one more card"?',
              annotationLabel: '4. Authentic Peer Prompt',
              explanation: 'Invites thoughtful practitioner stories rather than empty emoji replies.',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m8-l1-1',
          question: 'Why are the first 2 lines of a LinkedIn post disproportionately important?',
          selfCheckHint:
            'LinkedIn truncates posts behind a "See more" link around 140–200 characters, if lines 1–2 don’t create tension or relevance, readers never see line 3.',
        },
        {
          id: 'kc-c2-m8-l1-2',
          question: 'When is a LinkedIn Document Carousel better than a plain text post?',
          selfCheckHint:
            'When teaching visual comparisons, multi-step workflows, or teardowns where 1 idea per slide beats paragraphs.',
        },
        {
          id: 'kc-c2-m8-l1-3',
          question: 'How should a LinkedIn promotional post be structured so it builds authority rather than looking like a cold flyer?',
          selfCheckHint:
            'Deliver 80% genuine diagnostic insight or case proof upfront, then place a calm, specific invitation at the end.',
        },
      ],
      assignment: {
        id: 'assign-c2-m8-l1',
        title: 'LinkedIn Text Post + 6-Slide Document Carousel Script',
        instructions:
          'Choose ONE professional insight or workflow fix from your field or an industry you know well. Write TWO distinct LinkedIn assets: 1. A 130–180 word Field-Note Authority text post (with an engineered 2-line above-the-fold hook and natural mobile pacing, no broetry), and 2. A 6-slide Document/Carousel copy outline (Slide 1 cover hook, Slides 2–5 teaching steps/contrast under 22 words each, Slide 6 summary + soft CTA, plus a 3-line caption).',
        deliverables: [
          '130–180 word LinkedIn text post with 2-line fold hook',
          '6-slide LinkedIn Carousel script + 3-line caption',
        ],
        minWords: 240,
        rubric: [
          {
            criterion: 'Above-the-Fold Hook Strength',
            weight: 30,
            description: 'Do lines 1–2 earn the "See more" tap cleanly without cringe or clickbait?',
          },
          {
            criterion: 'Format Distinction (Text vs. Carousel)',
            weight: 30,
            description: 'Is the text post built for reading flow and the carousel built for crisp slide-by-slide visual scannability?',
          },
          {
            criterion: 'Insight Specificity & Authority',
            weight: 25,
            description: 'Does the content deliver concrete field judgment rather than generic slogans?',
          },
          {
            criterion: 'Pacing & Clean Formatting',
            weight: 15,
            description: 'Zero broetry gimmicks, clean spacing, natural peer tone.',
          },
        ],
      },
    },
    {
      slug: 'instagram-captions-reels-carousels-and-stories',
      lessonNumber: '8.2',
      title: 'Instagram Content Writing: Visual Hooks, Captions, Carousels, Reels Scripts & Story Sequences',
      estimatedMinutes: 45,
      objectives: [
        'Write scroll-stopping Instagram carousel hooks, slide text, and complementary captions without duplicating slide copy.',
        'Script crisp 30–60 second Reels combining spoken hooks, visual direction, and pacing.',
        'Build conversational Story sequences and community-building captions.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Instagram is a **visual-first, gesture-driven** platform. People never stop to read a long caption unless the visual hook, slide 1 of a carousel, frame 1 of a Reel, or a vivid photo, wins the first 1.5 seconds.',
            'Here you will learn how to write Instagram captions, Reels scripts, swipeable carousel copy, promotional posts, and multi-frame Story sequences that work *with* visual attention rather than fighting it.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'The biggest Instagram mistake writers make is treating captions like mini-blog posts pasted under a random stock photo, or writing carousel slides crammed with 80 words of tiny text nobody swipes through. Native Instagram writing splits labor cleanly between what appears **on screen** and what sits **in the caption**.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Master the four native Instagram writing formats:',
          ],
          bullets: [
            '1. Carousel Copy (Saveable Education & Teardowns): Slide 1 is a billboard (5–9 punchy words + visual cue). Slides 2–7 carry ONE crisp idea per slide (15–30 words max) with an open loop at the bottom edge of slide 1/2 ("Here’s why #3 backfires ->"). The caption adds context, personal nuance, or a save/share prompt, never repeating the slides word-for-word.',
            '2. Reels Scripts (30–60s Spoken + On-Screen Text): Combine three tracks, Visual Hook (what moves in second 0–2), On-Screen Text Hook (readable silently on mute), and Spoken Script (conversational, zero stiff written transitions, re-hook at second 10, crisp ending).',
            '3. Captions (Short Punchy vs. Micro-Story): Line 1 appears truncated under the image (~125 characters). Treat Line 1 like an email subject line or story opener; use short captions for strong visual posts and story/reflection captions when the image deepens emotion.',
            '4. Story Sequences (3–5 Frames): Frame 1 poses a relatable question/poll -> Frame 2 shows behind-the-scenes proof or mini-lesson -> Frame 3 answers a common doubt -> Frame 4 gives a low-friction action (DM keyword, sticker, or link).',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'Instagram users interact through quick gestures: **tap, swipe, save, send to a friend, or reply in DM**. Educational carousels earn *saves* when they look like instant cheat sheets; relatable Reels earn *shares* when they articulate a shared daily frustration cleanly; Story polls lower reply friction into one thumb tap.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use the **Visual-Caption Split Rule** and **3-Track Reels Script Grid**:',
          ],
          bullets: [
            'Visual-Caption Split: Put the "What / Steps" cleanly on the carousel visual; put the "Story / Nuance / Ask" in the caption.',
            'Mute-First Reels Rule: At least half of scrollers watch the first 2 seconds muted, your on-screen text hook must communicate the tension instantly even with sound off.',
            'Story Arc Sequence: Poll/Relatable Hook -> Behind-the-Scenes Context -> Mini Value -> Direct Reply/DM Sticker.',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four Reels / Carousel concepts for a neighbourhood sourdough bakery teaching why bread turns gummy when sliced hot:',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Wall-of-Text Caption Under Static Loaf Photo',
              copy: 'Photo: Plain loaf. Caption: Good morning bread lovers! Today we want to educate you about the science of gelatinization in bread cooling processes. Read this 400-word essay... #bread #bakery #yummy #fyp',
              analysis:
                'Zero visual hook on the photo, textbook opener buried before truncation, and lazy hashtag dump.',
            },
            {
              tier: 'average',
              label: 'Average ,  Pretty Photo, Generic Tip Caption',
              copy: 'Photo: Sliced bread. Caption: Pro tip: Always let your sourdough cool completely before slicing so it doesn’t get gummy! Who else loves fresh bread?',
              analysis:
                'Helpful tip, yet forgets to show *why* visually or build swipe/watch curiosity.',
            },
            {
              tier: 'good',
              label: 'Good ,  Carousel With Clean Visual Split',
              copy: 'Slide 1: "Never cut hot sourdough. (Here’s what’s actually happening inside)" | Slide 2: Steam trapped inside = finishing the bake | Slide 3: Slice early -> steam escapes -> gummy crumb | Slide 4: Wait 60 mins -> crisp crust, clean slices. Caption: "That first warm slice is tempting, especially when the kitchen smells incredible, here’s the 1-hour patience rule our bakers swear by."',
              analysis:
                'Visual slides hold the quick science cleanly; warm caption adds human temptation without repeating slide text.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  3-Track Reels Script (35s)',
              copy: '[0–3s Visual: Knife hovering over steaming loaf; On-screen text: "STOP before you slice that warm loaf"] Spoken: "Wait ten seconds before cutting hot bread, you’re actually ruining the inside." [3–15s Visual: Close-up gummy slice vs. clean cooled slice] "Right out of the oven, the crumb isn’t finished setting. All that trapped steam is still turning starch into structure. Cut early, and the steam rushes out leaving a wet, doughy streak." [15–30s] "Give it 45 minutes on a wire rack, want the crust extra crackly? Pop it back in a warm turned-off oven for three minutes." [30–35s] "Save this for your Sunday bake."',
              analysis:
                'Visual stop, mute-friendly text hook, immediate sensory contrast ("gummy vs. clean"), spoken rhythm, bonus tip, and natural Save CTA.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Deploy Instagram’s four formats strategically:',
          ],
          scenarios: [
            {
              context: 'Service Brand Promotion',
              situation: 'Launching an interior color consultation.',
              application:
                'Run a 4-frame Story Sequence: Frame 1 Poll ("Ever bought paint that looked completely wrong at night?"), Frame 2 swatch lighting test photo, Frame 3 1-tip rule, Frame 4 "DM \'PAINT\' for two open May slots."',
            },
            {
              context: 'E-Commerce Product Education',
              situation: 'Reducing customer misuse or returns.',
              application:
                'Publish a 5-slide "How to Care / Style" carousel built for saving and bookmarking.',
            },
            {
              context: 'Creator / Consultant Discovery',
              situation: 'Reaching non-followers.',
              application:
                'Script 30–40 second Reels around one sharp before/after breakdown or myth-bust.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these Instagram writing pitfalls:',
          ],
          bullets: [
            'Writing Reels scripts like formal essays ("Today I would like to discuss three critical elements..."). Write for the ear, not a podium.',
            'Cramming 60 words onto a square carousel graphic so nobody can read it on a phone.',
            'Hiding the key takeaway in the caption when the user only swiped the images.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Use this 5-step Instagram Native Checklist:',
          ],
          checklist: [
            'Write the Visual Hook (Slide 1 or Reels Frame 1 text) *before* writing the caption.',
            'Keep carousel slides under 25 words each with one clear takeaway per slide.',
            'Ensure the caption complements the visual (story, nuance, CTA) rather than repeating slides.',
            'Read Reels spoken lines aloud with a stopwatch, cut every clunky written clause.',
            'Match CTA to native behavior (Save for checklists, Share for relatable truths, DM/Poll for warm leads).',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Test your grasp of Instagram visual hooks, Reels tracks, and Story sequences.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Instagram copy lives inside eyes and thumbs first. Pair billboard-clear visual hooks with crisp spoken Reels pacing, complementary captions, and natural Story conversations.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m8-l2-sequence',
          type: 'step-sequence',
          title: '4-Frame Instagram Story Conversion Sequence',
          caption:
            'How Stories build natural conversation without looking like static banner ads.',
          textSummary:
            'Four-step Story sequence: Frame 1 Low-Friction Poll/Relatable Question -> Frame 2 Real Behind-the-Scenes Friction -> Frame 3 Crisp Tip/Mechanism -> Frame 4 Warm DM/Link Invitation.',
          steps: [
            {
              stepNumber: 1,
              title: 'Relatable Poll Hook',
              action: 'Ask a 1-tap question mirroring a common daily annoyance.',
              why: 'Earns micro-engagement and warms up the viewer.',
              example: '"Which ruins your Monday faster? A: 6 unread threads | B: Missing brief"',
            },
            {
              stepNumber: 2,
              title: 'Behind-the-Scenes Proof',
              action: 'Show real work-in-progress or a specific before/after mistake.',
              why: 'Proves real competence visually rather than claiming it.',
              example: 'Screenshot of messy brief trimmed into 5 crisp lines.',
            },
            {
              stepNumber: 3,
              title: '1-Rule Value Takeaway',
              action: 'Give one clean principle viewers can apply immediately.',
              why: 'Delivers goodwill via reciprocity.',
              example: '"Always put Constraints before Creative Ideas."',
            },
            {
              stepNumber: 4,
              title: 'Low-Friction Next Step',
              action: 'Invite a reply, DM keyword, or link tap matching readiness.',
              why: 'Turns passive viewers into real 1-on-1 conversations.',
              example: '"Reply BRIEF if you want our 1-page template."',
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m8-l2-1',
          question: 'What is the "Visual-Caption Split Rule" for Instagram carousels?',
          selfCheckHint:
            'Put the crisp billboard hook and scannable steps inside the slides, and use the caption for behind-the-scenes story, nuance, or CTA rather than repeating slide text.',
        },
        {
          id: 'kc-c2-m8-l2-2',
          question: 'Why must a Reels script specify both On-Screen Text and Spoken Dialogue in seconds 0–3?',
          selfCheckHint:
            'Many users start watching muted while scrolling, visual motion + on-screen text earns the tap to listen.',
        },
        {
          id: 'kc-c2-m8-l2-3',
          question: 'Which native Instagram CTA fits a practical checklist best versus a relatable opinion?',
          selfCheckHint:
            'Checklists drive Saves; relatable frustrations drive Shares/Tags; warm offers fit Story Polls & DM replies.',
        },
      ],
      assignment: {
        id: 'assign-c2-m8-l2',
        title: '30-Second Reels Script + 4-Frame Story Sequence',
        instructions:
          'Pick ONE practical skill or product story (e.g., how to choose good lighting for video calls, how a local tailor rescues ill-fitting shirts, or fixing cluttered recipe notes). Write: 1. A 3-track Reels Script (30–40 seconds, formatted with Timecodes, Visual Action, On-Screen Text, and Spoken Words), and 2. A 4-frame Instagram Story Sequence promoting a helpful checklist or service naturally.',
        deliverables: [
          'Complete 30–40s 3-track Reels Script (Visual + On-Screen Text + Spoken)',
          '4-frame Story sequence including a Poll frame and low-friction CTA',
        ],
        minWords: 200,
        rubric: [
          {
            criterion: 'Mute-First Hook & Spoken Naturalness',
            weight: 35,
            description: 'Do seconds 0–3 stop eyes silently, and do spoken lines sound natural aloud?',
          },
          {
            criterion: 'Visual-Text Integration',
            weight: 30,
            description: 'Do visuals, on-screen text, and spoken words complement rather than repeat each other?',
          },
          {
            criterion: 'Story Sequence Conversational Flow',
            weight: 20,
            description: 'Do the 4 frames move smoothly from poll to proof to value to invitation?',
          },
          {
            criterion: 'Conciseness & Pacing',
            weight: 15,
            description: 'Tight word counts readable on mobile screens.',
          },
        ],
      },
    },
    {
      slug: 'x-twitter-and-facebook-native-writing',
      lessonNumber: '8.3',
      title: 'X (Twitter) & Facebook Writing: Concise Arguments, Threads, Commentary & Community Posts',
      estimatedMinutes: 40,
      objectives: [
        'Write punchy X/Twitter standalone posts, commentary, and high-retention educational threads.',
        'Write native Facebook community, conversational, long-form story, and promotional posts.',
        'Adapt core ideas authentically across X, Facebook, LinkedIn, and Instagram without cross-post laziness.',
      ],
      sections: [
        {
          heading: '1. What are we learning?',
          paragraphs: [
            'Nothing screams "automated cross-poster" faster than seeing a stiff corporate LinkedIn post pasted onto X with cut-off text, or a 14-hashtag Instagram caption dumped into a Facebook community group.',
            'In this lesson, we complete your social platform mastery with X/Twitter (compression, commentary, threads) and Facebook (warm community conversations, long-form neighborhood/interest storytelling, and local/group promos).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Each social feed has its own unwritten social contract. X rewards speed, wit, sharp compression, and intellectual clarity; Facebook rewards warmth, personal storytelling, shared group identity, and practical discussion among peers.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Master the mechanics of each platform separately:',
          ],
          bullets: [
            'X / Twitter Standalone Posts: One sharp claim, one vivid contrast, or one observation, compressed until every lazy syllable is gone. Great X posts often run 15–35 words, relying on juxtaposition or rhythmic symmetry.',
            'X / Twitter Educational Threads: Post 1 must deliver a concrete promise + reason to click ("Here is the 5-step teardown I used... 🧵" only when warranted, better yet, let a sharp opening thesis earn the click without cliché thread emojis). Each follow-up post carries ONE complete, standalone insight, never splitting one awkward sentence across two posts.',
            'X Commentary & Opinions: Quote or reference a real shift and add one razor-sharp "Why this actually matters" angle in 2–3 tight sentences.',
            'Facebook Community & Conversational Posts: Facebook users, especially inside niche groups and local business pages, love personal warmth, candid everyday stories, and helpful long-form explanations that feel like a smart neighbor talking across the fence.',
            'Facebook Long-Form & Promotional Posts: Unlike X’s extreme brevity, Facebook groups and loyal pages happily read 250-word honest stories or detailed local event/product breakdowns when the tone is warm, unpretentious, and responsive in comments.',
          ],
        },
        {
          heading: '4. Psychology and thinking behind it',
          paragraphs: [
            'X operates as a fast-moving public salon: readers reward **signal-to-word ratio** and intellectual sharpness, punishing corporate throat-clearing mercilessly. Facebook operates closer to a **community living room**: readers reward familiarity, warmth, local relevance, and stories that invite friends or group members to chime in with their own experiences.',
          ],
        },
        {
          heading: '5. Frameworks and techniques',
          paragraphs: [
            'Use **Compression Contrast** for X and **Living-Room Storytelling** for Facebook:',
          ],
          bullets: [
            'X Compression Rule: Write your thought in 50 words, then cut it in half without losing the sting. Put the punch word at the very end of the sentence.',
            'Thread Self-Containment Rule: Make every post in an X thread valuable enough to stand alone if someone shares only Post #4.',
            'Facebook Community Loop: Warm Relatable Opener -> Honest Practical Story/Resource -> Open Neighborly Question ("Curious how others in this group handle X?").',
          ],
        },
        {
          heading: '6. Examples',
          paragraphs: [
            'Compare four social posts on the *exact same lesson* ("Always check how an email looks on a cracked phone screen before sending"):',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad ,  Generic Cross-Post Dumped Everywhere',
              copy: 'Mobile optimization is essential for email marketing success in 2026! Make sure your newsletters look great on all devices to boost engagement! #EmailMarketing #DigitalStrategy #Tips',
              analysis:
                'Fails on both X and Facebook: bland cliché, zero voice, irrelevant hashtag noise.',
            },
            {
              tier: 'average',
              label: 'Average ,  Decent Tip, Missing Platform Native Spark',
              copy: 'Before sending your newsletter, always send a test email to your phone and check line breaks and button spacing.',
              analysis:
                'Useful advice, yet lacks X’s sharp punch or Facebook’s conversational warmth.',
            },
            {
              tier: 'good',
              label: 'Good ,  Native X Standalone Post (Sharp Compression)',
              copy: 'You wrote your email on a 27-inch monitor.\n\nYour customer is reading it on a 6-inch phone screen with one thumb while standing in line for coffee.\n\nSend the test to your phone first.',
              analysis:
                'Uses contrast, visual scale ("27-inch vs. 6-inch"), physical scene ("one thumb in line"), and stops cleanly.',
            },
            {
              tier: 'excellent',
              label: 'Excellent ,  Native Facebook Community Post (Warm & Discussion-Ready)',
              copy: 'Quick sanity check that saved me from sending a painfully unreadable newsletter this morning: I opened my own test email on my phone while waiting for the kettle to boil.\n\nOn my laptop monitor, the intro looked like a neat three-line welcome. On mobile, it turned into an unbroken wall of 14 lines before the reader even saw what the email was about.\n\nI split two long sentences, moved the main link higher, and cut a decorative banner that pushed everything down. Takes 90 seconds and fixes half of mobile formatting headaches.\n\nFor folks here who send weekly updates, do you draft straight in your email app or write in docs first?',
              analysis:
                'Warm, unhurried, visually grounded ("waiting for the kettle"), teaches a real micro-fix, and closes with a genuine craft question suited to a peer community group.',
            },
          ],
        },
        {
          heading: '7. Real-world applications',
          paragraphs: [
            'Choose the right platform and structure intentionally:',
          ],
          scenarios: [
            {
              context: 'X / Twitter Educational Thread',
              situation: 'Breaking down 4 copy teardowns.',
              application:
                'Post 1 frames the sharp pattern; Posts 2–5 each tackle one standalone teardown with a concise Takeaway line; Post 6 summarizes without desperate begging.',
            },
            {
              context: 'Facebook Local Business Page',
              situation: 'Announcing a seasonal workshop or product restock.',
              application:
                'Tell the warm behind-the-scenes prep story, include practical dates/parking/pricing plainly, and invite regulars to tag a friend who’d enjoy it.',
            },
            {
              context: 'X Commentary',
              situation: 'Reacting to an industry debate.',
              application:
                'Skip vague snark; add one steelmanned nuance or overlooked constraint in under 240 characters.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these platform mismatches:',
          ],
          bullets: [
            'Writing 12-tweet X threads that stretch a 1-sentence tip just to chase thread length.',
            'Using stiff corporate "We are thrilled to announce" language inside Facebook community groups.',
            'Treating one core post as a master template and only deleting adjectives to fit X’s character limit.',
          ],
        },
        {
          heading: '9. Professional writing method',
          paragraphs: [
            'Before adapting one core insight across social channels, run this 5-step Native Translation Check:',
          ],
          checklist: [
            'Identify the core insight on paper first (stripped of any platform style).',
            'For X: compress to sharpest contrast/claim or clean self-contained thread posts.',
            'For LinkedIn: frame around professional judgment, workflow stakes, or peer authority.',
            'For Instagram: split visual hook/steps onto graphics or mute-first Reels + complementary caption.',
            'For Facebook: warm up the tone into candid storytelling and community discussion.',
          ],
        },
        {
          heading: '10. Knowledge check',
          paragraphs: [
            'Review platform-native differences across X, Facebook, LinkedIn, and Instagram.',
          ],
        },
        {
          heading: '11. Lesson takeaway',
          paragraphs: [
            'Never ship one resized post across four networks. Honor each platform’s reading context, sharp compression on X, visual swipe/watch pacing on Instagram, professional field judgment on LinkedIn, and warm conversation on Facebook.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-c2-m8-l3-matrix',
          type: 'matrix-grid',
          title: 'Four-Platform Native Social Writing Matrix',
          caption:
            'How one core insight transforms across LinkedIn, Instagram, X/Twitter, and Facebook.',
          textSummary:
            '2x2 matrix comparing Audience Mindset, Primary Hook Mechanism, Structure, and Engagement Cue across LinkedIn, Instagram, X/Twitter, and Facebook.',
          xAxisLabel: 'Content Driver',
          yAxisLabel: 'Platform Environment',
          columns: ['Primary Hook & Format', 'Voice & Engagement Goal'],
          rows: ['LinkedIn & X (Idea / Text First)', 'Instagram & Facebook (Visual / Community First)'],
          cells: [
            {
              rowIndex: 0,
              colIndex: 0,
              title: 'LinkedIn: Fold Hook + Field Note / Carousel',
              summary: 'Earn the "See more" tap in lines 1–2; pack visual guides into crisp PDF slides.',
              action: 'Close with a peer judgment prompt.',
              highlight: true,
            },
            {
              rowIndex: 0,
              colIndex: 1,
              title: 'X: Radical Compression + Standalone Punch',
              summary: 'Trim every extra word; place the sharpest contrast at sentence end.',
              action: 'Threads only when every post stands alone.',
            },
            {
              rowIndex: 1,
              colIndex: 0,
              title: 'Instagram: Billboard Visual + Split Caption',
              summary: 'Lead silently via Slide 1 or Reels text; keep captions complementary.',
              action: 'Optimize checklists for Saves; truths for Shares.',
            },
            {
              rowIndex: 1,
              colIndex: 1,
              title: 'Facebook: Warm Story + Living-Room Chat',
              summary: 'Candid everyday detail, unpretentious tone, helpful local/group context.',
              action: 'Invite real member experiences in comments.',
              highlight: true,
            },
          ],
        },
      ],
      knowledgeCheck: [
        {
          id: 'kc-c2-m8-l3-1',
          question: 'Why does simply trimming a LinkedIn post down to 250 characters usually produce a mediocre X post?',
          selfCheckHint:
            'X thrives on compressed contrast, sharp pacing, and punchy end-of-line emphasis rather than truncated corporate narrative.',
        },
        {
          id: 'kc-c2-m8-l3-2',
          question: 'What is the "Thread Self-Containment Rule" on X?',
          selfCheckHint:
            'Each post in an educational thread should carry one complete, valuable point rather than chopping a single sentence awkwardly across tweets.',
        },
        {
          id: 'kc-c2-m8-l3-3',
          question: 'How should tone and framing shift when writing for a Facebook community group compared to X?',
          selfCheckHint:
            'Shift from crisp public wit/debate toward warmer, peer-level everyday storytelling and open group dialogue.',
        },
      ],
      assignment: {
        id: 'assign-c2-m8-l3',
        title: 'One Insight, Four Truly Native Social Pieces',
        instructions:
          'Take ONE practical insight from your own expertise or everyday observation (e.g., "why handwritten checklists beat cluttered phone apps," "how to spot hidden sugar on labels," or "why brief project scopes save client relationships"). Write FOUR genuinely distinct native versions, never copy-pasted or merely shortened: 1. One standalone X post (max 260 characters) OR 3-post tight thread; 2. One warm Facebook community/group post (120–160 words); 3. One LinkedIn 2-line fold hook + 100-word field insight; and 4. One 4-slide Instagram carousel concept (Slide text + brief caption).',
        deliverables: [
          'Native X post (or 3-post mini-thread)',
          'Native Facebook community post (120–160 words)',
          'Native LinkedIn post (~110 words)',
          'Native 4-slide Instagram carousel + complementary caption',
        ],
        minWords: 280,
        rubric: [
          {
            criterion: 'True Platform Differentiation',
            weight: 40,
            description: 'Do all four pieces genuinely respect each platform’s psychology, format, and pacing rather than resizing one draft?',
          },
          {
            criterion: 'X Compression & Punch',
            weight: 20,
            description: 'Is the X version tight, vivid, and free of filler?',
          },
          {
            criterion: 'Facebook Warmth & Community Fit',
            weight: 20,
            description: 'Does the Facebook version feel natural, neighborly, and discussion-worthy?',
          },
          {
            criterion: 'LinkedIn & Instagram Execution',
            weight: 20,
            description: 'Strong fold hook on LinkedIn and clean visual-caption split on Instagram.',
          },
        ],
      },
    },
  ],
};
