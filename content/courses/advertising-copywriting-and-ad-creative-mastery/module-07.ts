import type { Module } from '../../types';

export const module07: Module = {
  slug: 'platform-specific-advertising',
  moduleNumber: 7,
  title: 'Platform-Specific Advertising',
  description:
    'Write natively for Meta Ads, TikTok Ads, Google Search (RSA), Google Display (RDA), YouTube Ads, and LinkedIn Ads using current character limits, truncation thresholds, and user intent context.',
  simulation: {
    id: 'sim-ad-m07',
    title: 'Multi-Platform Native Campaign Adaptation',
    personaRole: 'Performance Copy Lead Launching CleanInbox (B2B Email Security SaaS)',
    scenarioBrief:
      'CleanInbox stops phishing and spoofing emails for 10–150 person companies ($8/user/month, 14-day free trial). You must adapt one core offer, "Stop CEO-impersonation phishing in 5 minutes without changing mail hosts", natively across Meta, Google Search RSA, and LinkedIn without exceeding exact platform limits.',
    constraints: [
      'Meta: Primary text front-loaded inside ~125 visible chars (max 2,200), Headline <= 40 chars (~27 visible), Link description <= 30 chars.',
      'Google Search RSA: Headlines <= 30 chars each, Descriptions <= 90 chars each, Paths <= 15 chars each, and headlines must combine cleanly in any order.',
      'LinkedIn: Intro text hook inside ~150 visible chars (max 3,000), Headline < 70 chars recommended (max 200).',
    ],
    stages: [
      {
        id: 'sim-ad-m07-s1',
        stageTitle: 'Adapt for Scroll-Interrupted Feeds (Meta & LinkedIn)',
        situation:
          'Users on Meta and LinkedIn are not actively shopping for email security, they are browsing.',
        prompt:
          'Write: (1) a Meta feed ad (Primary text with punchy first 125 chars, Headline <= 40 chars, Link desc <= 30 chars), and (2) a LinkedIn Single Image ad (Intro text with strong first 150 chars + Headline < 70 chars).',
        selfCheckPoints: [
          'Does the Meta primary text hook cleanly before ~125 characters?',
          'Are Meta Headline (<= 40) and Link Description (<= 30) strictly within limits?',
          'Does the LinkedIn intro hook IT/finance decision-makers inside ~150 characters with a professional B2B tone?',
        ],
        debriefNote:
          'Feed platforms punish slow openings. Even though Meta allows 2,200 chars and LinkedIn allows 3,000, the battle for attention is won or lost before the truncation fold.',
      },
      {
        id: 'sim-ad-m07-s2',
        stageTitle: 'Adapt for High-Intent Search (Google Search RSA)',
        situation:
          'Searchers typing "stop phishing emails company" already want a fix right now, no storytelling warm-up needed.',
        prompt:
          'Write a modular Google Search RSA set: 6 Headlines (<= 30 chars each across keyword match, benefit, and proof/CTA), 2 Descriptions (<= 90 chars each), and 2 URL Paths (<= 15 chars each).',
        selfCheckPoints: [
          'Is every single RSA headline strictly <= 30 characters?',
          'Can any 2–3 headlines appear together without repeating identical phrasing?',
          'Are both descriptions <= 90 chars and paths <= 15 chars?',
        ],
        debriefNote:
          'RSA headlines are modular Lego bricks rotated by Google’s auction system, every headline must stand clearly on its own and pair cleanly with others.',
      },
    ],
  },
  lessons: [
    {
      slug: 'meta-ads-and-tiktok-ads-copywriting',
      lessonNumber: '7.1',
      title: 'Meta Ads (Facebook & Instagram) & TikTok Ads',
      estimatedMinutes: 35,
      objectives: [
        'Write Meta ads engineered around the ~125-character primary fold, 40-char headline, and 30-char link description.',
        'Write TikTok ads that fit the 100-character caption ceiling (~40–50 visible chars) and let visual/audio carry the message.',
        'Respect native feed tone so ads blend in visually while interrupting cognitively.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Meta Ads (Facebook and Instagram) and TikTok Ads are discovery-driven paid social platforms where users are scrolling for connection, entertainment, or curiosity, not searching for products.',
            'Current specs shape how copy is read: Meta allows up to 2,200 characters in Primary Text (with ~125 characters visible before "...See more"), 40 characters for Headline (~27 visible on tighter mobile placements), and 30 characters for Link Description. TikTok limits ad caption text to 100 characters max (~40–50 visible without truncation) and Display Name to 20 characters.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Copying a 250-word Meta story into TikTok gets brutally cut off at ~45 characters. Conversely, treating Meta’s 125-character fold lazily buries your real hook behind "See more," losing the reader before line two.',
            'Native platform fluency lowers CPM friction and helps your creative perform like content people actually watch and click.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'On Meta, treat the first 125 characters of Primary Text as a mini-billboard paired with your creative image or video, use lines 2+ for proof/objection handling when needed, and make the 40-char Headline (ideally tight around ~27 chars for clean mobile display) carry the core offer + 30-char Link Description carry social proof or risk reversal ("Free 30-Day Trial").',
            'On TikTok, the caption is secondary support, keep it under ~45–50 visible characters (100 max) as a curiosity nudge or comment bait, while spoken audio and large on-screen text carry 90% of the persuasion.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Social feeds run on fast visual scanning and entertainment expectation. Anything formatted like a stiff corporate banner triggers instant banner blindness.',
            'Conversational phrasing, mobile line breaks, and platform-native hooks feel like a smart friend or creator sharing something genuinely useful.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Follow these exact platform checklists before publishing:',
          ],
          bullets: [
            'Meta Primary Text: 2,200 max chars ,  Hook + buyer callout in first <= 125 chars.',
            'Meta Headline & Description: Headline <= 40 chars (front-load key words inside ~27 chars); Link Description <= 30 chars.',
            'TikTok Caption & Name: Caption <= 100 chars (key hook <= 45 chars visible); Display Name <= 20 chars; pair with spoken + on-screen video hook.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Product: Anti-blister merino running socks.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Ignores Truncation & Platform Context)',
              copy: 'Meta Primary: Hello runners! Today we want to talk about our company’s passion for weaving premium merino fibres into athletic wear...\nTikTok Caption: Check out our brand new merino wool running socks designed with seamless toes and arch compression now on sale!',
              analysis:
                'Meta wastes all ~125 visible characters on a greeting ("Hello runners!"). TikTok exceeds 100 characters and buries the payoff behind truncation.',
            },
            {
              tier: 'good',
              label: 'Good Example (Fold-Disciplined Meta + Native TikTok)',
              copy: 'Meta Primary: Blisters at mile 8 usually come from trapped sweat, not your shoes. CloudStride merino locks moisture away...\nMeta Headline: Zero-Blister Merino Socks (25 chars)\nMeta Link Desc: 60-Day Run Guarantee (20 chars)\nTikTok Caption: Why cotton socks ruin mile 8 (29 chars) | Display Name: CloudStride Run (15 chars)',
              analysis:
                'Meta puts the exact mechanism insight inside the 125-char fold and keeps Headline/Link Desc crisp under mobile limits. TikTok caption stays completely visible.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how Meta placements and TikTok handle one home-espresso gadget differently:',
          ],
          scenarios: [
            {
              context: 'Meta Feed Static vs. TikTok Spark-Style Clip',
              situation:
                'Meta uses a crisp annotated static comparison image + 90-word Primary Text breaking down cafe cost vs. home brew, 26-char Headline ("Cafe Espresso in 60s"), and 22-char Link Desc ("Free Shipping Today"). TikTok runs a creator pouring crema in 3 seconds with a 38-char caption ("Wait for the crema at 0:04 👀").',
              application:
                'Respects how people read on Meta vs. watch on TikTok.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these paid social errors:',
          ],
          bullets: [
            'Front-loading emojis or hashtags instead of clear value inside Meta’s first 125 characters.',
            'Writing 45-character Meta headlines that chop off the most important word on mobile.',
            'Writing essay captions on TikTok where nobody expands the truncated text.',
            'Using stiff third-person corporate voice on TikTok instead of creator-first speech.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Write a spec-verified Meta ad package and TikTok ad package for the same consumer product, including exact character counts for every field.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-7-1-annotated',
          type: 'annotated-example',
          title: 'Meta Feed Ad Character Specs & Fold Map',
          caption: 'Verified Meta character limits and mobile visibility thresholds.',
          textSummary:
            'Meta supports up to 2,200 characters in Primary Text (~125 visible before truncation), 40 characters in Headline (~27 visible), and 30 characters in Link Description.',
          formatLabel: 'Meta Feed Placement Specs',
          segments: [
            {
              id: 'm-prim',
              text: 'Still cleaning burnt cheese off baking sheets with steel wool? SiliconeBake lifts off clean in 2 seconds.',
              annotationLabel: 'Primary Text: 105 / 2,200 max (~125 visible fold)',
              explanation: 'Entire hook + payoff lands before "...See more" cuts it off.',
              highlight: true,
            },
            {
              id: 'm-head',
              text: 'Non-Stick Mats Built for 500°F',
              annotationLabel: 'Headline: 30 / 40 max (~27 visible on narrow screens)',
              explanation: 'Put the punchiest benefit first so even 27 chars make complete sense.',
              highlight: true,
            },
            {
              id: 'm-desc',
              text: '45-Day Kitchen Trial',
              annotationLabel: 'Link Description: 20 / 30 max',
              explanation: 'Short trust or shipping reassurance fits cleanly under the headline.',
            },
          ],
        },
        {
          id: 'vb-ad-7-1-compare',
          type: 'comparison-diagram',
          title: 'Meta Ads vs. TikTok Ads Copy Strategy',
          caption: 'How character limits and user mindset reshape the same offer.',
          textSummary:
            'Meta allows deep primary-text persuasion if the first 125 characters hook cleanly, while TikTok demands ultra-compact captions (100 max, ~40–50 visible) and relies on video-first hooks.',
          leftLabel: 'Meta Ads (FB / IG)',
          rightLabel: 'TikTok Ads',
          rows: [
            {
              dimension: 'Primary / Caption Spec',
              left: '2,200 chars max (~125 chars visible before truncation)',
              right: '100 chars max (~40–50 chars visible without truncation)',
            },
            {
              dimension: 'Headline / Display Spec',
              left: '40-char Headline (~27 visible) + 30-char Link Description',
              right: 'No separate link headline; 20-char Display Name',
            },
            {
              dimension: 'Where Persuasion Lives',
              left: 'Visual/video + primary text + bold headline',
              right: 'First 3s video hook, spoken script, and on-screen captions',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-7-1',
        title: 'Meta + TikTok Spec-Verified Ad Package',
        instructions:
          'Pick a travel backpack, teeth-whitening strips, or desk cable kit. Write: (1) a Meta Ads package (Primary Text 70–120 words with the entire hook inside the first 125 chars, Headline <= 40 chars with core meaning in <= 27 chars, Link Description <= 30 chars, CTA), and (2) a TikTok Ad package (Display Name <= 20 chars, Caption <= 100 chars with key hook <= 45 chars, plus 1-sentence on-screen text hook). Include exact character counts.',
        deliverables: [
          'Meta Primary Text (noting exact char count of opening fold <= 125)',
          'Meta Headline (<= 40 chars) & Link Description (<= 30 chars)',
          'TikTok Display Name (<= 20 chars), Caption (<= 100 chars, fold <= 45 chars), & visual hook',
        ],
        minWords: 140,
        rubric: [
          {
            criterion: 'Strict Spec Compliance',
            weight: 35,
            description: 'Every Meta and TikTok field obeys max and visible fold character thresholds.',
          },
          {
            criterion: 'Meta Hook & Body Flow',
            weight: 25,
            description: 'Opening 125 chars stop the scroll and body closes cleanly.',
          },
          {
            criterion: 'TikTok Native Adaptation',
            weight: 25,
            description: 'Caption feels brief, natural, and synced with on-screen video text.',
          },
          {
            criterion: 'Offer Clarity',
            weight: 15,
            description: 'Reader immediately understands what is offered and why act.',
          },
        ],
      },
    },
    {
      slug: 'google-search-rsa-and-google-display-rda',
      lessonNumber: '7.2',
      title: 'Google Search Ads (RSA) & Google Display Ads (RDA)',
      estimatedMinutes: 35,
      objectives: [
        'Write modular Google Responsive Search Ads (RSA) using up to 15 headlines (30 chars) and 4 descriptions (90 chars).',
        'Respect Display URL path limits (2 × 15 chars) to reinforce relevance without wasting headline space.',
        'Adapt copy from high-intent Search to interruption-based Google Responsive Display Ads (RDA).',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'Google Search Responsive Search Ads (RSAs) appear when prospects actively type a query into Google Search. You supply up to 15 headlines (30 characters each), up to 4 descriptions (90 characters each), and 2 Display URL paths (15 characters each), and Google combines them dynamically.',
            'Google Responsive Display Ads (RDAs) run across websites, apps, and Gmail, where users are *not* searching, using a 30-char short headline, 90-char long headline, 90-char description, and 25-char business name.',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'Because RSA headlines rotate in unpredictable combinations, writing three variations of the same sentence causes repetitive, awkward ads ("Fast CRM Software | Quick CRM Tool"). Meanwhile, treating Display RDA like Search fails because readers on news blogs have zero active buying intent.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'For Search RSAs, group your 15 headlines into distinct functional buckets so Google never pairs two redundant lines: (a) 3–4 Keyword/Intent Match headlines, (b) 4–5 Core Benefit/Outcome headlines, (c) 3–4 Proof/Differentiator headlines, and (d) 2–3 Specific CTA/Offer headlines. Keep 2 Display URL paths (15 chars each) tightly matched to the search term.',
            'For Display RDAs, write your 30-char Short Headline for small mobile banners, your 90-char Long Headline as a complete standalone hook, your 90-char Description to clarify the offer/CTA, and your Business Name within 25 characters.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'Searchers operate in active problem-solving mode ("Do you have the exact fix I just typed, and can I trust you quickly?"). Relevance matching and concrete numbers win.',
            'Display viewers are in passive browsing mode, they require pattern interruption and simple clarity in the 90-char long headline.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Use the 4-Bucket RSA Matrix + RDA Limit Check:',
          ],
          bullets: [
            'RSA Spec: Up to 15 Headlines × 30 chars | Up to 4 Descriptions × 90 chars | 2 URL Paths × 15 chars.',
            'RSA Diversity Rule: Include Keyword Match + Benefit + Objection/Proof + CTA buckets so combinations stay coherent.',
            'RDA Spec: 30-char Short Headline | 90-char Long Headline | 90-char Description | 25-char Business Name.',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Search Keyword: "b2b invoice automation software".',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Redundant RSA Headlines + Sloppy Lengths)',
              copy: 'H1: Best Invoice Automation Tool (30) | H2: Top Invoice Automation App (26) | H3: Great Billing Software Here (27) | Desc: We help businesses with invoices and billing solutions.',
              analysis:
                'All three headlines say the exact same thing, so Google pairs them into gibberish repetition. Description wastes 90 chars on vague filler.',
            },
            {
              tier: 'good',
              label: 'Good Example (Modular RSA Buckets)',
              copy: 'H1 (Intent): B2B Invoice Automation (22) | H2 (Benefit): Cut Manual Chasing by 80% -> wait: avoid unverified %! Better: Automate Client Follow-Ups (27) | H3 (Proof/Objection): Syncs With Xero & QBO (21) | H4 (CTA): Start 14-Day Free Trial (23)\nPath 1: invoice-sync (12) | Path 2: free-trial (10)\nDesc: Turn approved timesheets into invoices automatically. Connect Xero in 2 minutes. (81)',
              analysis:
                'Notice how catching and removing an invented "80%" keeps claims honest, and every modular headline pairs cleanly with any other.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how one emergency plumbing company writes Search RSA vs. Display RDA:',
          ],
          scenarios: [
            {
              context: 'Urgent Search vs. Retargeting Display',
              situation:
                'On Search ("burst pipe plumber near me"), RSA leads with speed and transparency: H1 "24/7 Burst Pipe Repair" (22), H2 "Upfront Flat-Rate Quote" (24), H3 "60-Min Local Arrival" (20). On Display RDA for past site visitors, Long Headline (90 max) says: "Still comparing local plumbers? Lock in a free upfront estimate with zero callout fee."',
              application:
                'Search captures immediate emergency intent; Display re-engages comparison shoppers with risk reversal.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these Google Ads copy traps:',
          ],
          bullets: [
            'Over-pinning every headline until you defeat RSA’s testing flexibility, or failing to check how unpinned headlines read together.',
            'Using ALL CAPS or excessive exclamation marks that fail Google Ads editorial policy.',
            'Making Display RDA Short Headlines (30 chars) incomplete sentence fragments that rely on the Long Headline.',
            'Ignoring URL paths (15 chars × 2) instead of reinforcing search keyword trust.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Build a modular Google Search RSA asset group and a companion Google Display RDA asset set with verified character counts.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-7-2-framework',
          type: 'framework-diagram',
          title: 'Modular Google Search RSA Architecture',
          caption: 'Organise up to 15 headlines (30 chars each) so dynamic combinations never clash.',
          textSummary:
            'Split RSA headlines across four functional buckets, Intent Match, Core Outcome, Proof/Differentiator, and Offer/CTA, paired with up to 4 × 90-char descriptions and 2 × 15-char URL paths.',
          frameworkName: '4-Bucket RSA Asset Matrix',
          layout: 'pillars',
          parts: [
            {
              id: 'b-intent',
              code: 'H 1–4',
              label: 'Search Intent Match',
              purpose: 'Mirror what the user just searched (<= 30 chars).',
              example: 'CRM for Solo Consultants',
            },
            {
              id: 'b-outcome',
              code: 'H 5–9',
              label: 'Core Benefit / Speed',
              purpose: 'State the tangible win or friction removed (<= 30 chars).',
              example: 'Never Miss a Follow-Up',
            },
            {
              id: 'b-proof',
              code: 'H 10–12',
              label: 'Proof & Differentiator',
              purpose: 'Handle skepticism or show fit (<= 30 chars).',
              example: 'Set Up in 5 Mins · No Code',
            },
            {
              id: 'b-cta',
              code: 'H 13–15',
              label: 'Offer & Action CTA',
              purpose: 'Give a concrete low-risk next step (<= 30 chars).',
              example: 'Try Free for 14 Days',
            },
          ],
        },
        {
          id: 'vb-ad-7-2-annotated',
          type: 'annotated-example',
          title: 'Google Display RDA Character Limits Check',
          caption: 'Exact verified field lengths for Responsive Display Ads.',
          textSummary:
            'RDA assets require a 30-char short headline, 90-char long headline, 90-char description, and 25-char business name.',
          formatLabel: 'Google Display RDA Spec Sheet',
          segments: [
            {
              id: 'rda-short',
              text: 'Quiet Desk Walking Pad',
              annotationLabel: 'Short Headline: 22 / 30 max',
              explanation: 'Must make complete sense on tiny mobile ad slots alone.',
              highlight: true,
            },
            {
              id: 'rda-long',
              text: 'Walk gently during long calls, tucks flat under your sofa in 10 seconds',
              annotationLabel: 'Long Headline: 71 / 90 max',
              explanation: 'Carries full angle + objection handling for larger placements.',
            },
            {
              id: 'rda-desc',
              text: 'Whisper-quiet motor for open mics. Free shipping & 45-day home trial.',
              annotationLabel: 'Description: 71 / 90 max',
              explanation: 'Adds concrete trust proof and low-friction offer.',
              highlight: true,
            },
            {
              id: 'rda-biz',
              text: 'StepLite Desk Gear',
              annotationLabel: 'Business Name: 18 / 25 max',
              explanation: 'Clean brand identification within the 25-char limit.',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-7-2',
        title: 'Google Search RSA + Display RDA Asset Sheet',
        instructions:
          'Choose a high-intent offer (e.g., B2B payroll software, local dental implants, or cloud backup). Write: (1) a Google Search RSA set with 10 distinct Headlines (<= 30 chars each across all 4 buckets), 3 Descriptions (<= 90 chars each), and 2 URL Paths (<= 15 chars each), plus (2) a Google Display RDA set (Short Headline <= 30, Long Headline <= 90, Description <= 90, Business Name <= 25). Show exact character count beside every line.',
        deliverables: [
          '10 modular Search RSA headlines (<= 30 chars each) + 3 descriptions (<= 90) + 2 paths (<= 15)',
          'Complete Display RDA asset set within exact limits',
          'Exact character count next to every single item',
        ],
        minWords: 170,
        rubric: [
          {
            criterion: '100% Character Limit Accuracy',
            weight: 35,
            description: 'Zero headlines, descriptions, paths, or RDA fields exceed verified limits.',
          },
          {
            criterion: 'RSA Modularity',
            weight: 30,
            description: 'Headlines span intent, benefit, proof, and CTA without awkward repetition.',
          },
          {
            criterion: 'Search vs. Display Mindset Shift',
            weight: 20,
            description: 'Search matches active queries; Display grabs passive attention clearly.',
          },
          {
            criterion: 'Persuasive Clarity',
            weight: 15,
            description: 'Every tight line carries concrete meaning rather than filler.',
          },
        ],
      },
    },
    {
      slug: 'youtube-ads-and-linkedin-ads-copywriting',
      lessonNumber: '7.3',
      title: 'YouTube Ads & LinkedIn Ads',
      estimatedMinutes: 35,
      objectives: [
        'Write YouTube In-Feed (40-char headline, two 35-char descriptions) and Video Action (15-char headline, 10-char CTA) companion copy plus 5-second skip hooks.',
        'Craft B2B LinkedIn ads built around ~150 visible intro characters (3,000 max) and <70-char headlines (200 max).',
        'Match professional credibility on LinkedIn and curiosity/intent on YouTube.',
      ],
      sections: [
        {
          heading: '1. What is it?',
          paragraphs: [
            'YouTube Ads pair video persuasion with tight companion text: In-Feed video ads allow a 40-character headline and two 35-character description lines, while Video Action campaigns compress companion text to a 15-character short headline and a 10-character CTA button.',
            'LinkedIn Ads reach buyers by verified job title, company size, and industry, supporting up to 3,000 characters of Introductory Text (with ~150 characters visible before "...see more") and up to 200 characters for Headline (<70 characters recommended to prevent truncation).',
          ],
        },
        {
          heading: '2. Why does it matter?',
          paragraphs: [
            'On YouTube, viewers wait over the "Skip Ad" button for five seconds, if your spoken hook fails or your 15-char Video Action headline reads like cut-off nonsense, clicks vanish.',
            'On LinkedIn, CPCs are steep compared to consumer feeds. Writing casual B2C fluff or burying the role-specific pain below ~150 characters wastes expensive B2B impressions on the wrong readers.',
          ],
        },
        {
          heading: '3. How does it work?',
          paragraphs: [
            'On YouTube In-Feed, treat the 40-char headline like a compelling video title and the two 35-char lines as clear curiosity + audience cues. On Video Action (skippable in-stream), use the first 5 seconds of audio/visual to call out the exact buyer and tension, while the 15-char headline ("Free Audit" / "Try 14 Days") and 10-char CTA ("Start Now" / "Get Guide") anchor the click.',
            'On LinkedIn, call out the exact role or workflow pain inside the first ~150 characters, keep the Headline strictly under 70 characters so the core takeaway stays intact across devices, and back claims with grounded B2B substance rather than hype.',
          ],
        },
        {
          heading: '4. Psychology behind it',
          paragraphs: [
            'YouTube viewers are in active learning or entertainment mode and hate feeling interrupted, unless the first five seconds prove the ad saves them time or solves an active headache.',
            'LinkedIn users are wearing their professional reputation hat: they respond to peer credibility, operational ROI, risk reduction, and concise executive clarity.',
          ],
        },
        {
          heading: '5. Framework or technique',
          paragraphs: [
            'Apply these verified placement formulas:',
          ],
          bullets: [
            'YouTube In-Feed: 40-char Headline + 35-char Desc 1 (Pain/Curiosity) + 35-char Desc 2 (Who it’s for / Proof).',
            'YouTube Video Action: 5-sec Verbal Pattern-Interrupt + 15-char Short Headline + 10-char CTA.',
            'LinkedIn Single Image/Doc Ad: Role/Pain Hook in first ~150 chars (3,000 max) -> Operational Proof -> <70-char Headline (200 max).',
          ],
        },
        {
          heading: '6. Bad vs good example',
          paragraphs: [
            'Offer: SOC-2 compliance automation for SaaS CTOs.',
          ],
          examples: [
            {
              tier: 'bad',
              label: 'Bad Example (Wrong Tone & Truncated Specs)',
              copy: 'LinkedIn Intro: Happy Monday LinkedIn family!! Are you tired of compliance headaches? Our revolutionary AI platform changes everything...\nYouTube Video Action Headline: Complete Automated SOC2 Compliance Platform (too long for 15 chars!) | CTA: Click To Learn (14 chars > 10!)',
              analysis:
                'LinkedIn wastes the ~150-char fold on fluff and sounds unprofessional to CTOs. YouTube Video Action completely breaks the 15-char headline and 10-char CTA limits.',
            },
            {
              tier: 'good',
              label: 'Good Example (Spec-Tight & Role-Sharp)',
              copy: 'LinkedIn Intro (142-char fold): Engineering teams lose 4–6 weeks gathering screenshots for SOC-2 audits. Automate evidence checks across AWS and GitHub in one afternoon.\nLinkedIn Headline (54 chars): Pass SOC-2 Without Derailing Your Engineering Sprint\nYouTube Video Action: 15-char Headline: "SOC-2 in 1 Day" (14) | 10-char CTA: "Book Demo" (9)',
              analysis:
                'LinkedIn calls out the CTO’s exact bottleneck inside ~142 characters and keeps the headline crisp at 54 chars. YouTube Video Action fits 15/10 limits cleanly.',
            },
          ],
        },
        {
          heading: '7. Real-world advertising example',
          paragraphs: [
            'See how YouTube In-Feed vs. Video Action adapts one copywriting workshop offer:',
          ],
          scenarios: [
            {
              context: 'YouTube In-Feed vs. Skippable In-Stream',
              situation:
                'In-Feed runs beside search results with a 39-char headline ("Fix Weak Ad Hooks in 15 Minutes (Live)") and two 35-char lines ("For B2B & D2C performance writers" / "Free breakdown + 5 rewrite rules"). Video Action opens with 5 seconds of a creative director crossing out a weak headline on screen, paired with "5 Hook Rules" (13 chars) and "Watch Free" (10 chars).',
              application:
                'Both respect exact YouTube text slots while matching how viewers discover vs. skip.',
            },
          ],
        },
        {
          heading: '8. Common mistakes',
          paragraphs: [
            'Avoid these platform mistakes:',
          ],
          bullets: [
            'Writing a slow 12-second logo intro on YouTube before the skip button disappears.',
            'Exceeding 15 chars on YouTube Video Action headlines or 10 chars on CTA text.',
            'Writing 160-character LinkedIn headlines that truncate mid-benefit on desktop and mobile.',
            'Using casual consumer slang on LinkedIn when selling to finance, legal, or enterprise IT buyers.',
          ],
        },
        {
          heading: '9. Practical assignment',
          paragraphs: [
            'Draft a complete YouTube package (In-Feed + Video Action + 5-second skip hook) and a LinkedIn ad package for a B2B offer, verified against all character limits.',
          ],
        },
      ],
      visualBlocks: [
        {
          id: 'vb-ad-7-3-compare',
          type: 'comparison-diagram',
          title: 'YouTube Ads vs. LinkedIn Ads Copy Specs & Voice',
          caption: 'Exact character budgets and buyer posture across both platforms.',
          textSummary:
            'YouTube uses ultra-compact companion fields (40/35×2 for In-Feed, 15/10 for Video Action) paired with a 5-second video hook, while LinkedIn gives 3,000 intro chars (~150 visible) and 200 headline chars (<70 recommended) for B2B precision.',
          leftLabel: 'YouTube Ads',
          rightLabel: 'LinkedIn Ads',
          rows: [
            {
              dimension: 'Headline Spec',
              left: 'In-Feed: 40 chars | Video Action: 15 chars',
              right: 'Up to 200 chars (<70 chars recommended)',
            },
            {
              dimension: 'Body / Description Spec',
              left: 'In-Feed: 2 × 35-char lines | Video Action CTA: 10 chars',
              right: 'Intro text: 3,000 max (~150 chars visible before fold)',
            },
            {
              dimension: 'Dominant Hook Mechanism',
              left: 'First 5 seconds of spoken + visual pattern interrupt',
              right: 'Role + operational bottleneck in first ~150 characters',
            },
          ],
        },
        {
          id: 'vb-ad-7-3-timeline',
          type: 'timeline',
          title: 'The First 5 Seconds of a YouTube Skippable Ad',
          caption: 'Earn attention before the Skip button activates.',
          textSummary:
            'Seconds 0–2 call out the viewer and visual tension, seconds 2–5 qualify out wrong viewers and preview the payoff, and second 5+ delivers the solution and 15/10 companion CTA.',
          unitLabel: 'Video Seconds',
          milestones: [
            {
              id: 'yt-0-2',
              marker: '0:00–0:02',
              title: 'Pattern-Interrupt Callout',
              description: 'Speak directly to the target buyer’s immediate friction, zero logo intro.',
              actionNote: 'Pair with a striking visual demonstration or crisp on-screen text.',
            },
            {
              id: 'yt-2-5',
              marker: '0:02–0:05',
              title: 'Qualify & Preview Payoff',
              description: 'Give non-buyers permission to skip while teasing the concrete fix for true prospects.',
              actionNote: 'State what they will learn or gain in the next 20 seconds.',
            },
            {
              id: 'yt-5-plus',
              marker: '0:05–0:30',
              title: 'Mechanism Proof + Companion CTA',
              description: 'Show proof, handle one objection, and point to the 15-char headline + 10-char CTA.',
            },
          ],
        },
      ],
      assignment: {
        id: 'assign-ad-7-3',
        title: 'YouTube + LinkedIn B2B Campaign Pack',
        instructions:
          'Pick a B2B offer (e.g., automated QA testing tool, corporate travel management, or B2B payroll). Write: (1) a YouTube In-Feed ad (40-char max Headline + two 35-char max Descriptions), (2) a YouTube Video Action ad (5-second spoken hook + 15-char max Headline + 10-char max CTA), and (3) a LinkedIn Sponsored Content ad (Introductory Text 70–120 words with role/pain hook inside the first 150 chars + Headline strictly < 70 chars). Include exact character counts.',
        deliverables: [
          'YouTube In-Feed copy (<= 40 headline, 2 × <= 35 descriptions)',
          'YouTube Video Action copy (5-sec hook + <= 15 headline + <= 10 CTA)',
          'LinkedIn ad (Intro opening <= 150-char fold + Headline < 70 chars)',
        ],
        minWords: 160,
        rubric: [
          {
            criterion: 'Platform Spec Accuracy',
            weight: 35,
            description: 'Every YouTube and LinkedIn field respects exact verified limits and folds.',
          },
          {
            criterion: 'YouTube 5-Second Hook Strength',
            weight: 25,
            description: 'Spoken opening earns attention immediately without wasting seconds on greetings.',
          },
          {
            criterion: 'LinkedIn B2B Authority',
            weight: 25,
            description: 'Speaks directly to operational buyer stakes with credible, hype-free language.',
          },
          {
            criterion: 'Cross-Platform Coherence',
            weight: 15,
            description: 'Core value proposition remains unified while tone adapts natively.',
          },
        ],
      },
    },
  ],
};
