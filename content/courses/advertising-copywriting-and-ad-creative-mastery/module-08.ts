import type { Module } from '../../types';

export const module08: Module = {
  slug: 'video-and-creative-ad-scripts',
  moduleNumber: 8,
  title: 'Video and Creative Ad Scripts',
  description:
    'Script scroll-stopping UGC, founder-led, product demo, problem-solution, testimonial, storytelling, and educational video ads, built around the opening 3-second strategy and tight visual-copy alignment.',
  simulation: {
    id: 'sim-ad-m08',
    title: 'Scripting & Storyboarding a 30-Second Video Ad',
    personaRole: 'Creative Strategist Directing a UGC + Demo Video for BrewPocket',
    scenarioBrief:
      'BrewPocket is a $79 palm-sized portable espresso maker that heats water via USB-C and pulls espresso in 90 seconds. Static images aren’t proving that it actually makes real crema without a kettle. You need a 30-second vertical video script formatted in two columns: Visual/On-Screen Text and Spoken Audio.',
    constraints: [
      'Hook must stop scrolling within the first 3 seconds (visual + spoken + on-screen text aligned).',
      'Include a live visual demonstration between seconds 8 and 20.',
      'End with a specific low-risk CTA (30-day taste trial) without rushed talking.',
    ],
    stages: [
      {
        id: 'sim-ad-m08-s1',
        stageTitle: 'Engineer 3 Distinct Opening 3-Second Hooks',
        situation:
          'Smart video teams shoot 3 separate 3-second hooks for the same body script so media buyers can test scroll-stop rates cheaply.',
        prompt:
          'Write 3 different 3-second opening hooks for BrewPocket (each specifying Visual Shot, On-Screen Text <= 7 words, and Spoken Line <= 12 words): one UGC pain hook, one Visual-First surprise hook, and one Founder/Contrarian hook.',
        selfCheckPoints: [
          'Do all 3 hooks combine visual action, short text overlay, and spoken words without clashing?',
          'Can a viewer watching on mute understand the hook immediately from visual + on-screen text?',
        ],
        debriefNote:
          'Modular 3-second hooks turn one video shoot into three distinct ad tests, and mute-friendly text overlays capture silent scrollers.',
      },
      {
        id: 'sim-ad-m08-s2',
        stageTitle: 'Write the Complete 30-Second Dual-Column Script',
        situation:
          'Now write the full 0:00–0:30 script using your strongest hook.',
        prompt:
          'Script 4 timed beats (0–3s Hook, 3–10s Problem/Setup, 10–22s Demo & Proof, 22–30s Offer & CTA) showing both [Visual / On-Screen Text] and [Spoken Audio] for each beat.',
        selfCheckPoints: [
          'Is total spoken copy roughly 65–80 words so the speaker doesn’t sound breathless?',
          'Does the visual actually *show* the crema pouring while the audio explains how it works?',
        ],
        debriefNote:
          'Great video copywriters write for the eye and the ear together, never letting spoken words narrate something boring on screen.',
      },
    ],
  },
  lessons: [
    {
      slug: 'first-three-seconds-visual-alignment-ugc-and-founder-ads',
      lessonNumber: '8.1',
      title: 'The First 3 Seconds: Short-Form Hooks, Visual-Copy Alignment & UGC/Founder Ads',
      estimatedMinutes: 35,
      objectives: [
        'Design the opening 3 seconds across three synchronized layers: visual motion, on-screen text, and spoken hook.',
        'Script authentic UGC (User-Generated Content) ads that feel natural rather than stiffly read.',
        'Write credible Founder-Led video ads rooted in conviction, origin insight, and product clarity.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'The opening 3-second strategy is the deliberate choreography of visual action, crisp on-screen text, and spoken opening words to win attention before a viewer swipes past.',
            'UGC ads use relatable customer-style creators speaking naturally to camera, while Founder-Led ads feature the builder explaining the "why" and mechanism behind the product directly.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Most video ads lose half their viewers before second three. Even a brilliant offer at second 18 never gets seen if second 1 opens with a slow fade-in logo or a creator adjusting their camera saying, "Hey guys!"',
            'Furthermore, many users scroll with sound muted at first, so visual action and on-screen text must carry the hook even without audio.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Script video in a two-column split: Visual + On-Screen Text on one side, Spoken Audio on the other. In seconds 0–3, make sure the visual illustrates the tension (e.g., tossing a burnt paper cup in the bin) while the on-screen text names the hook in 4–7 bold words and the voice opens mid-thought.',
            'For UGC, write loose spoken beats with everyday phrasing ("Wait, why did nobody tell me...") rather than formal written sentences. For Founder-Led, lead with an engineering flaw, customer complaint, or strong conviction that drove you to build it.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Motion + high-contrast text triggers automatic orienting responses, while natural, slightly unpolished human faces bypass the brain’s "commercial alert" filter faster than glossy studio commercials.',
            'When visual, text, and audio reinforce one single idea (dual-coding alignment), comprehension is immediate and effortless.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 3-Layer First-3-Seconds Checklist:',
          ],
          bullets: [
            'Visual Motion (0.0s): Immediate action, unusual angle, or clear pain object, never a static smiling headshot or logo.',
            'On-Screen Text (<= 7 words): Scannable hook for sound-off viewers.',
            'Spoken Line (<= 12 words): Conversational interruption, zero "Hey guys, welcome back."',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Spill-proof magnetic toddler snack bowl (UGC video opening).',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Slow Greeting & Disconnected Visual)',
              copy: '[Visual: Creator smiling at desk holding box] [Text: SnackLock Review] [Audio: "Hey guys! So today I wanted to share this super cute bowl I got in the mail..."]',
              analysis:
                'Burns all 3 seconds on "Hey guys!" and holding a cardboard box. Zero tension, zero proof, instant scroll-away.',
            },
            {
              tier: 'good',
              label: 'Good Example (3-Layer Synchronized Hook)',
              copy: '[Visual: Toddler yanks bowl across table, bowl glides flat without tipping a single berry] [Text: Watch the bowl NOT flip 👀] [Audio: "My two-year-old tried flipping this bowl three times, and couldn’t."]',
              analysis:
                'Visual proves the mechanism at second 0.5, short text works on mute, and spoken line sounds like a real parent talking to a friend.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Compare how a Founder-Led video ad opens differently from UGC:',
          ],
          scenarios: [
            {
              context: 'Founder-Led Ergonomic Backpack Ad',
              situation:
                '[Visual: Founder cuts open a cheap backpack strap with scissors on a workbench] [Text: Why $40 backpacks hurt your shoulders] [Audio: "Most backpacks put cheap open-cell foam inside thin straps, after three weeks, it flattens like cardboard. Look at what we swapped inside ours..."]',
              application:
                'Demonstrates earned authority and insider product truth in under 5 seconds.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these video scripting errors:',
          ],
          bullets: [
            'Writing spoken lines full of formal written words ("Furthermore, utilize our innovative solution").',
            'Putting 25-word paragraphs in on-screen text overlays that cover the visual demo.',
            'Having the visual show one thing while the voice talks about something totally unrelated.',
            'Starting with brand logos or slow ambient music before speaking.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write three synchronized 3-second hooks (Visual, On-Screen Text, Spoken Audio) plus a complete 25-second UGC or Founder-Led script.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-8-1-timeline',
          type: 'timeline',
          title: 'Anatomy of a 25-Second UGC / Founder Video Ad',
          caption: 'Pacing beats across the 0–25 second timeline.',
          textSummary:
            'Seconds 0–3 lock attention across visual, text, and audio; 3–9 frame the relatable problem; 9–19 demonstrate the mechanism; 19–25 deliver proof and CTA.',
          unitLabel: 'Seconds',
          milestones: [
            {
              id: 'v1',
              marker: '0:00–0:03',
              title: '3-Layer Hook',
              description: 'Visual action + <= 7-word overlay + <= 12-word spoken hook.',
            },
            {
              id: 'v2',
              marker: '0:03–0:09',
              title: 'Relatable Tension',
              description: 'Name the annoying alternative or failed habit fast.',
            },
            {
              id: 'v3',
              marker: '0:09–0:19',
              title: 'Live Mechanism Demo',
              description: 'Show the product working in real hands while explaining 2 key benefits.',
            },
            {
              id: 'v4',
              marker: '0:19–0:25',
              title: 'Proof + Specific CTA',
              description: 'Risk reversal or social proof + direct next step.',
            },
          ],
        },
        {
          id: 'vb-ad-8-1-annotated',
          type: 'annotated-example',
          title: 'Dual-Column Visual & Audio Alignment',
          caption: 'How to format scripts so editors and creators know exactly what happens when.',
          textSummary:
            'Every script beat pairs explicit visual direction and brief on-screen captions with natural, speakable audio lines.',
          formatLabel: 'Dual-Column Video Script Beat',
          segments: [
            {
              id: 'sc-vis',
              text: '[VISUAL: Close-up pulling lint off black wool coat in one swipe | TEXT: Lint rollers are a scam]',
              annotationLabel: 'Eye Layer (Visual + Mute Text)',
              explanation: 'Grabs silent scrollers with motion and contrarian curiosity.',
              highlight: true,
            },
            {
              id: 'sc-aud',
              text: '[AUDIO: "I used to burn half a sticky roll just cleaning one coat, until I switched to this reusable brass comb."]',
              annotationLabel: 'Ear Layer (Natural Spoken Pace)',
              explanation: '21 words (~7 seconds spoken comfortably) complementing the exact swipe on screen.',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-8-1',
        title: '3-Second Hook Trio & UGC/Founder Script',
        instructions:
          'Pick a physical product or SaaS tool. Write: (1) 3 distinct 3-second opening hooks in dual-column format ([Visual + On-Screen Text <= 7 words] and [Spoken Audio <= 12 words]), and (2) one complete 25-second UGC or Founder-Led dual-column script (aim for 60–75 spoken words total so pacing feels natural).',
        deliverables: [
          '3 distinct dual-column 3-second hooks',
          '1 full 25-second dual-column UGC or Founder-Led script (Visual, Text, Audio)',
          'Spoken word count check (60–75 words)',
        ],
        minWords: 150,
        rubric: [
          {
            criterion: '3-Second Hook Synchronization',
            weight: 35,
            description: 'Visual motion, short text overlay, and spoken line reinforce one punchy idea.',
          },
          {
            criterion: 'Speakable Natural Voice',
            weight: 30,
            description: 'Audio sounds like real human speech, never stiff brochure prose.',
          },
          {
            criterion: 'Show-Don’t-Tell Pacing',
            weight: 20,
            description: 'Visuals actively prove claims at realistic timing.',
          },
          {
            criterion: 'Clean Dual-Column Formatting',
            weight: 15,
            description: 'Ready for a creator or video editor to shoot without guesswork.',
          },
        ],
      },
    },
    {
      slug: 'video-structures-demo-problem-solution-testimonial-story-educational',
      lessonNumber: '8.2',
      title: 'Video Structures: Product Demo, Problem-Solution, Testimonial, Storytelling & Educational',
      estimatedMinutes: 40,
      objectives: [
        'Structure five distinct video ad archetypes cleanly: Product Demo, Problem-Solution, Testimonial, Storytelling, and Educational.',
        'Pace spoken word counts to real reading/speaking speeds (~130–150 words per minute).',
        'Avoid bloated scripts by pairing every spoken point with deliberate visual proof.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Beyond UGC and founder formats, high-performing video ad libraries rely on five core structural archetypes: Product Demonstration, Problem-Solution, Testimonial, Storytelling, and Educational.',
            'Each archetype sequences scenes differently depending on whether the viewer needs to *see it work*, *feel understood*, *trust peers*, *connect emotionally*, or *learn why old methods fail*.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Shooting the same talking-head script style repeatedly fatigues audiences fast. Knowing all five video structures lets you produce genuinely fresh creative variety around the exact same product, and match the right video format to cold vs. warm traffic.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'Keep spoken pacing realistic (~2.2–2.5 words per second, so a 30-second ad holds roughly 65–75 spoken words). Choose the structure based on your creative goal:',
          ],
          bullets: [
            'Product Demo: Hook with bold visual result -> 3 rapid usability shots -> Handle 1 friction question -> Offer CTA.',
            'Problem-Solution: Hook with visceral pain scene -> Why typical fixes fail -> Introduce product mechanism -> Outcome + CTA.',
            'Testimonial: Skeptical quote hook -> Relatable before-state -> Concrete shift after using -> Honest recommendation.',
            'Storytelling: Open mid-conflict -> Compact turning point -> Lesson/discovery -> Bridge to offer.',
            'Educational: Counterintuitive insight -> 2–3 quick visual takeaways -> Connect insight to your product -> CTA.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Visual demonstrations reduce performance uncertainty in seconds ("seeing is believing"). Educational scripts build authority before asking for anything, while testimonial and storytelling videos leverage peer identification and narrative absorption.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 4-Beat Modular Video Blueprint (Shoot Once, Remix Many):',
          ],
          bullets: [
            'Beat 1 (0–3s): Shoot 3 interchangeable Hooks.',
            'Beat 2 (3–12s): Core Tension / Insight / Skepticism depending on archetype.',
            'Beat 3 (12–22s): Visual Proof (B-roll demo, screen recording, or before/after).',
            'Beat 4 (22–30s): Risk-reducing Offer + Spoken & Visual CTA.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Noise-filtering earplugs for light sleepers (Educational vs. Problem-Solution).',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Overstuffed & Visually Static)',
              copy: '[30-sec single camera shot of creator talking nonstop for 120 words listing foam density, packaging colours, shipping times, and 5 unrelated features].',
              analysis:
                '120 words in 30 seconds sounds frantic, and a single static angle gives the viewer zero visual proof of fit, softness, or comfort.',
            },
            {
              tier: 'good',
              label: 'Good Example (Clean 30-Sec Educational Script, ~68 words)',
              copy: '[0–3s Visual: Squeezing stiff foam plug vs. soft hollow ring | Text: Why foam plugs hurt at 3 AM | Audio: "Ever wake up with sore ears from foam earplugs?"]\n[3–14s Visual: Side-sleeper pressing pillow on ear | Audio: "Solid foam expands outward against your ear canal all night. Acoustic silicone channels filter sharp street noise while staying flat against your pillow."]\n[14–24s Visual: Showing 3 ear-tip sizes | Audio: "Comes with 3 soft sizes, try them 45 nights risk-free."]\n[24–30s Visual: Product + CTA card | Audio: "Tap below to sleep quiet tonight."]',
              analysis:
                '68 crisp spoken words, every beat paired with tactile visual proof, teaches a clear physical reason why foam hurts, and ends calmly.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'Notice how a B2B calendar/booking SaaS uses Product Demo vs. Testimonial videos:',
          ],
          scenarios: [
            {
              context: 'Product Demo vs. Customer Testimonial Ad',
              situation:
                'Cold traffic gets a 25-second sped-up screen demo ("Watch a client pick a time, sign the contract, and pay a deposit in one 18-second flow"). Warm retargeting gets a 30-second customer testimonial ("I almost didn’t switch from manual invoices, here’s how many hours I got back week one").',
              application:
                'Demo hooks cold prospects with immediate visual clarity; Testimonial closes warm prospects sitting on the fence.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Watch out for these production-killing habits:',
          ],
          bullets: [
            'Writing 130 spoken words for a 30-second ad (forcing unnatural 1.5x speed voiceovers).',
            'Leaving visual B-roll directions blank so editors paste random stock clips.',
            'Writing educational scripts that never clearly connect the lesson back to why they need *your* product.',
            'Forgetting an explicit visual CTA end-card or spoken prompt.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Script two different 30-second video archetypes (for example, an Educational video and a Product Demo video) for the same product, respecting realistic spoken word counts and full visual alignment.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-8-2-steps',
          type: 'step-sequence',
          title: 'Five Video Ad Archetypes & Their Core Beat Flow',
          caption: 'Pick the script skeleton that matches what the buyer needs to see or believe.',
          textSummary:
            'Each of the five video archetypes sequences Hook, Core Argument, Visual Proof, and CTA differently to address specific buyer doubts.',
          steps: [
            {
              stepNumber: 1,
              title: 'Product Demonstration',
              action: 'Hook with striking result -> 3 rapid usability shots -> friction handler -> CTA.',
              why: 'Proves speed and ease visually in seconds.',
            },
            {
              stepNumber: 2,
              title: 'Problem-Solution',
              action: 'Show daily frustration -> why common fixes fail -> introduce mechanism -> CTA.',
              why: 'Converts urgent pain into immediate relief.',
            },
            {
              stepNumber: 3,
              title: 'Testimonial',
              action: 'Skeptical opening quote -> before state -> turning point -> grounded outcome.',
              why: 'Overcomes "will this work for someone like me?"',
            },
            {
              stepNumber: 4,
              title: 'Storytelling',
              action: 'Open mid-conflict -> concise turning point -> insight -> offer bridge.',
              why: 'Lowers ad defenses on cold discovery feeds.',
            },
            {
              stepNumber: 5,
              title: 'Educational',
              action: 'Counterintuitive truth -> 2 visual takeaways -> product bridge -> CTA.',
              why: 'Builds earned authority before pitching.',
            },
          ],
        },
        {
          id: 'vb-ad-8-2-process',
          type: 'process-diagram',
          title: 'Modular Shoot Architecture (1 Script -> Many Tests)',
          caption: 'How creative strategists turn one video shoot into multiple testable ads.',
          textSummary:
            'Film 3 distinct 3-second hooks paired with a tight 20-second proof body and 2 closing CTAs to test variations without re-shooting everything.',
          stages: [
            {
              id: 'm-hooks',
              title: '3 Modular Hooks (0–3s)',
              summary: 'Test pain, contrarian, and visual-demo openings independently.',
              outputs: ['3 scroll-stop variants'],
            },
            {
              id: 'm-body',
              title: 'Core Proof Body (3–22s)',
              summary: 'Keep 55 words of tight visual proof and objection handling.',
              outputs: ['Shared high-retention middle'],
            },
            {
              id: 'm-cta',
              title: '2 Offer / CTA Endings (22–30s)',
              summary: 'Test trial-focused vs. bundle-focused closes.',
              outputs: ['6 testable ad combinations'],
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-8-2',
        title: 'Two Distinct 30-Second Video Scripts (Dual-Column)',
        instructions:
          'Choose one product or B2B software tool. Write two separate 30-second dual-column scripts ([Visual / On-Screen Text] + [Spoken Audio]): Script A using the **Product Demonstration** archetype, and Script B using either the **Educational** or **Testimonial** archetype. Keep each script strictly between 60 and 80 spoken words (~2.3 words/sec) and label beat timestamps (0–3s, 3–12s, 12–23s, 23–30s).',
        deliverables: [
          'Script A: 30-second Product Demo dual-column script (60–80 spoken words)',
          'Script B: 30-second Educational or Testimonial dual-column script (60–80 spoken words)',
          'Spoken word count note for both scripts',
        ],
        minWords: 220,
        rubric: [
          {
            criterion: 'Archetype Execution',
            weight: 30,
            description: 'Each script cleanly follows its distinct structure and persuasive logic.',
          },
          {
            criterion: 'Visual-Copy Alignment',
            weight: 30,
            description: 'Every spoken beat pairs with purposeful visual proof and concise mute-friendly text.',
          },
          {
            criterion: 'Realistic Pacing (60–80 words)',
            weight: 25,
            description: 'Word count fits comfortably inside 30 seconds of natural speech.',
          },
          {
            criterion: 'Hook & CTA Sharpness',
            weight: 15,
            description: 'First 3 seconds stop scrolling and final seconds prompt a clear action.',
          },
        ],
      },
    },
  ],
};
