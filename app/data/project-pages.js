/**
 * Rich project write-ups — full pages at `/projects/[slug]`.
 */

import { POSTURE_PATCH_FIRMWARE } from './posture-patch-firmware'

/** @typedef {{ src: string, alt: string, caption?: string, layout?: 'full' | 'half' }} ProjectPageImage */

/** @typedef {{ filename?: string, language?: string, content: string }} ProjectPageCode */

/** @typedef {{ id?: string, title: string, paragraphs: string[], images?: ProjectPageImage[], code?: ProjectPageCode }} ProjectPageSection */

/**
 * @typedef {Object} ProjectPage
 * @property {string} [heroImage] - Full-width image at top of modal
 * @property {string} [heroImageAlt]
 * @property {string} [heroImageCaption]
 * @property {ProjectPageSection[]} sections
 * @property {ProjectPageImage[]} [gallery] - Optional image grid at the end
 */

/** @type {Record<string, ProjectPage>} */
export const PROJECT_PAGES = {
  'posture-patch': {
    heroImage: '/images/posture-patch/workshop.png',
    heroImageAlt: 'Building the Posture Patch prototype at the makerspace',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        paragraphs: [
          'Posture Patch uses an MPU6050 to track upper-body tilt and triggers a vibration motor when you slouch for more than 2 seconds — built for long study and desk sessions.',
          'The goal is quiet, real-time correction without apps or screens: feel a buzz, sit up, keep working.',
        ],
      },
      {
        id: 'problem',
        title: 'Why I built it',
        paragraphs: [
          'After hours at a laptop, I noticed my shoulders creeping forward and my lower back rounding — but I only caught it when I already felt sore.',
          'I wanted something lightweight that could detect the pattern early and nudge me before pain set in.',
        ],
        images: [
          {
            src: '/images/posture-patch/components.png',
            alt: 'MPU6050, microcontroller, and vibration motor',
            caption: 'Core parts — MPU6050, board, and coin vibration motor',
            layout: 'full',
          },
        ],
      },
      {
        id: 'approach',
        title: 'How it works',
        paragraphs: [
          'An MPU6050 fuses accelerometer and gyro data with a complementary filter, compared against a personal baseline you set at startup.',
          'If tilt exceeds 5° while you’re settled (not moving much), a timer starts — hold bad posture for 2 seconds and the motor vibrates. Press the button anytime to recalibrate your baseline.',
        ],
        images: [
          {
            src: '/images/posture-patch/breadboard.png',
            alt: 'Breadboard prototype with MPU6050 and vibration motor wired to microcontroller',
            caption: 'Early breadboard bring-up — MPU6050, motor, and microcontroller',
            layout: 'full',
          },
        ],
      },
      {
        id: 'firmware',
        title: 'Firmware',
        paragraphs: [
          'Arduino sketch using the Adafruit MPU6050 library — gyro bias calibration on boot, complementary filtering, and motion gating so fidgeting doesn’t false-trigger the motor.',
        ],
        code: {
          filename: 'posture_patch.ino',
          language: 'cpp',
          content: POSTURE_PATCH_FIRMWARE,
        },
      },
      {
        id: 'next-steps',
        title: 'Next steps',
        paragraphs: [
          'Exploring graphene 2D tattoos for sensing posture — thinner, flexible sensors that could sit closer to the skin than a rigid IMU board.',
        ],
      },
    ],
  },
  orca: {
    heroImage: '/images/orca/painted.png',
    heroImageAlt: 'Finished hand-painted PLA orca sculpture',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        paragraphs: [
          'An articulated PLA orca — 3D printed, sanded, filed, and hand-painted. A maker-space weekend project from slicer to finish.',
          'It came off the printer bright purple because I forgot to swap the filament. Painted over it anyway.',
        ],
      },
      {
        id: 'print',
        title: 'Print',
        paragraphs: [
          'Sliced in PrusaSlicer and printed in PLA at the makerspace.',
        ],
        images: [
          {
            src: '/images/orca/slicer.png',
            alt: 'Orca model in PrusaSlicer on a laptop next to the purple print',
            layout: 'full',
          },
        ],
      },
      {
        id: 'process',
        title: 'Sanding & paint',
        paragraphs: [
          'Sanded down layer lines while rewatching Silicon Valley.',
          'Filed the tight spots, then hand-painted black and white over the purple base until it actually looked like an orca.',
        ],
        images: [
          {
            src: '/images/orca/sanding.png',
            alt: 'Sanding the purple orca at the makerspace',
            layout: 'full',
          },
        ],
      },
    ],
  },
  streakit: {
    heroTitle: 'StreakIT',
    heroSubtitle: 'Reimagining paper loyalty cards for Apple Wallet',
    heroImage: '/images/streakit/triple-rock-pass.png',
    heroImageAlt: 'StreakIT loyalty pass on iPhone — Triple Rock Brewery punch card in Apple Wallet',
    heroImageCaption: 'Spring Break 2025',
    heroImages: [
      {
        src: '/images/streakit/triple-rock-pass.png',
        alt: 'Triple Rock Brewery loyalty pass with QR code and stamp progress',
        caption: 'Live prototype',
      },
      {
        src: '/images/streakit/urbana-pass-detail.png',
        alt: 'Urbana Cafe and Gallery loyalty pass showing 7 points',
        caption: 'Pass detail',
      },
      {
        src: '/images/streakit/wallet-coffee-card.png',
        alt: 'Coffee loyalty card in Apple Wallet with stamp progress',
        caption: 'Stamp card',
      },
      {
        src: '/images/streakit/wallet-stack.png',
        alt: 'StreakIT pass stacked in Apple Wallet',
        caption: 'In Wallet',
      },
    ],
    designShowcase: {
      eyebrow: 'The Designs',
      title: 'Wallet-native passes — from stamp assets to working prototypes.',
      images: [
        {
          src: '/images/streakit/triple-rock-pass.png',
          alt: 'Triple Rock Brewery loyalty pass on iPhone with QR code',
          caption: 'Working prototype — QR onboarding & live stamps',
        },
        {
          src: '/images/streakit/urbana-pass-detail.png',
          alt: 'Urbana Cafe and Gallery pass in Apple Wallet',
          caption: 'Pass detail — points & last updated',
        },
        {
          src: '/images/streakit/wallet-stack.png',
          alt: 'Apple Wallet stack with StreakIT pass',
          caption: 'Lives alongside payment cards',
        },
        {
          src: '/images/streakit/wallet-coffee-card.png',
          alt: 'Coffee loyalty card with punch stamps in Wallet',
          caption: 'Punch-card metaphor in digital form',
        },
        {
          src: '/images/streakit/wallet-grid.png',
          alt: 'Multiple StreakIT loyalty cards in Apple Wallet',
          caption: 'Multi-shop wallet stack',
        },
        {
          src: '/images/streakit/pass-stamp-grid.png',
          alt: 'Custom stamp grid assets for Wallet passes',
          caption: 'PassKit stamp assets',
        },
      ],
    },
    meta: {
      role: 'Product Engineer',
      timeline: 'Spring Break 2025 · 3 weeks',
      focus: 'Apple Wallet PassKit, JavaScript, Customer Discovery, Figma',
    },
    overview: {
      question: 'Why are small businesses still using paper punch cards?',
      paragraphs: [
        'Paper loyalty cards are cheap to print, but they’re easy to lose, impossible to track, and offer businesses no visibility into customer retention.',
        'StreakIT explored whether loyalty programs could live natively inside Apple Wallet, allowing customers to collect rewards without downloading another app.',
      ],
    },
    sections: [
      {
        id: 'problem',
        eyebrow: 'The Problem',
        title: 'Every café in San Francisco had a paper punch card.',
        paragraphs: [
          'While walking through cafés in San Francisco, I noticed nearly every coffee shop had some variation of a paper punch card.',
        ],
        lists: [
          {
            label: 'Businesses had no way to',
            items: [
              'Know who their repeat customers were',
              'Measure loyalty program performance',
              'Communicate with customers after they left',
            ],
          },
          {
            label: 'Customers frequently',
            items: [
              'Lost their cards',
              'Forgot to bring them',
              'Didn’t know how many punches they had left',
            ],
          },
        ],
        images: [
          {
            src: '/images/streakit/paper-cards-fan.png',
            alt: 'Person holding a fan of paper loyalty punch cards from multiple cafés',
            caption: 'The stack everyone carries — easy to lose, hard to track',
          },
          {
            src: '/images/streakit/punch-card-grass.png',
            alt: 'Numbered paper punch card with tiered rewards held in a park',
          },
          {
            src: '/images/streakit/sees-candies-card.png',
            alt: "See's Candies Happy Habit Rewards 2024 paper loyalty card",
          },
          {
            src: '/images/streakit/cafe-loyalty-card.png',
            alt: 'Barista holding a coffee loyalty punch card behind the counter',
          },
        ],
      },
      {
        id: 'research',
        eyebrow: 'Research',
        title: '40+ conversations over coffee — and across language barriers.',
        stat: '40+ customer and business interviews',
        paragraphs: [
          'Over three weeks, I visited cafés, restaurants, and small businesses, asking owners and customers about current loyalty programs, retention challenges, existing digital solutions, and willingness to adopt a new system.',
          'Some conversations happened across language barriers and required Google Translate. Most happened over coffee.',
        ],
        topics: [
          'Current loyalty programs',
          'Retention challenges',
          'Existing digital solutions',
          'Willingness to adopt a new system',
        ],
        insights: {
          label: 'Key insight',
          items: [
            'The problem wasn’t creating a digital punch card — it was convincing businesses to change existing workflows.',
            'While customers liked the idea of Apple Wallet loyalty cards, adoption required store owners to learn a new system, train employees, and change checkout behavior.',
            'The switching cost was higher than expected.',
          ],
        },
        images: [
          {
            src: '/images/streakit/wallet-coffee-list.png',
            alt: 'Apple Wallet showing existing coffee shop loyalty cards from Starstruck, Café Grumpy, GRIND, and others',
            caption: 'What already exists — fragmented digital loyalty, one app per shop',
          },
        ],
      },
      {
        id: 'solution',
        eyebrow: 'Solution',
        title: 'A Wallet-native loyalty flow — no app download required.',
        steps: [
          {
            title: 'Digitize existing punch cards',
            body: 'Businesses submit their logo, reward details, and number of punches. A digital Apple Wallet pass is automatically generated.',
          },
          {
            title: 'Generate a store QR code',
            body: 'Customers scan a QR code displayed at checkout. The loyalty card is added directly to Apple Wallet — no app download required.',
          },
          {
            title: 'Track progress digitally',
            body: 'Each purchase updates the customer’s Wallet pass, replacing paper punches with a digital experience.',
          },
        ],
        flow: {
          label: 'Prototype flow',
          items: [
            'Customer enters store',
            'Scans business QR code',
            'Loyalty card is added to Apple Wallet',
            'Purchase is made',
            'Wallet card updates with new punch count',
          ],
        },
      },
      {
        id: 'build',
        eyebrow: 'Building the Demo',
        title: 'From PassKit files to a working punch card in Wallet.',
        paragraphs: [
          'To test feasibility, I built custom Apple Wallet passes (.pkpass), dynamic loyalty card designs, a QR-code onboarding flow, and a Wallet-based punch card experience.',
          'One challenge was learning how Apple Wallet passes are structured and customizing pass assets to mimic traditional punch card layouts.',
        ],
        images: [
          {
            src: '/images/streakit/apple-store-pitch.png',
            alt: 'StreakIT storyboard pitch at Apple Store — problem, solution, outcome',
            caption: 'Concept storyboard — pitching the problem before building',
          },
        ],
      },
      {
        id: 'outcome',
        eyebrow: 'What I Learned',
        title: 'Fall in love with the problem, not the solution.',
        paragraphs: [
          'The biggest lesson wasn’t technical. A product can solve a real problem and still fail because adoption costs outweigh the value created.',
          'StreakIT helped me develop a stronger appreciation for customer discovery and taught me that validating a market is often more important than building the solution itself.',
        ],
        outcomes: {
          label: 'What I took away',
          items: [
            '40+ customer discovery conversations',
            'First-hand experience selling to small businesses',
            'A deeper understanding of retention products',
            'Practical experience with Apple Wallet infrastructure',
          ],
        },
        principle:
          'Fall in love with the problem, not the solution.',
      },
    ],
  },
  dozy: {
    heroTitle: 'Helping students recover sleep without guessing when to nap',
    heroSubtitle:
      'Inspired by Apple Health, Oura, and WHOOP, Dozy turns sleep history into personalized nap recommendations.',
    meta: {
      role: 'Founder, Product Designer, iOS Developer',
      timeline: '2 weeks',
      focus: 'User Research, Prototyping, UX Design, User Testing, iOS Dev',
    },
    heroImages: [
      {
        src: '/images/dozy/summary-home.png',
        alt: 'Dozy summary home — sleep debt, nap window, and restorative activity rings',
        caption: 'Summary home',
      },
      {
        src: '/images/dozy/nap-window.png',
        alt: 'Dozy nap window — personalized 90-minute nap recommendation with start button',
        caption: 'Nap recommendation',
      },
      {
        src: '/images/dozy/watch-nap.png',
        alt: 'Dozy on Apple Watch — 20 minute nap timer with tap to start',
        caption: 'Watch nap timer',
        device: 'watch',
      },
    ],
    sections: [
      {
        id: 'problem',
        eyebrow: 'The Problem',
        title: 'Students know they’re tired. They don’t know whether they should nap.',
        paragraphs: [
          'Students often experience fatigue during classes, exams, and late-night work, but deciding whether to nap is confusing. A nap can help recovery, but the wrong timing or length can make users feel groggier or disrupt nighttime sleep. Existing sleep apps show sleep data, but they rarely turn that data into a clear next step.',
        ],
        competitorImages: [
          {
            src: '/images/dozy/competitor-apple-health.png',
            alt: 'Apple Health sleep tracking — stages chart and time asleep',
            caption: 'Apple Health',
          },
          {
            src: '/images/dozy/competitor-oura.png',
            alt: 'Oura sleep regularity and bedtime consistency chart',
            caption: 'Oura',
          },
          {
            src: '/images/dozy/competitor-whoop.png',
            alt: 'WHOOP sleep analysis — hours of sleep and restorative sleep breakdown',
            caption: 'WHOOP',
          },
        ],
      },
      {
        id: 'competitive-research',
        eyebrow: 'Competitive Research',
        title: 'Sleep trackers show what happened. Dozy helps decide what to do next.',
        paragraphs: [
          'I studied sleep tracking apps like Apple Health, Oura, and WHOOP to understand how they communicate sleep duration, recovery, readiness, trends, and habit feedback. These products are strong at collecting and visualizing data, but they often leave users to interpret what the data means on their own.',
        ],
        designOpportunity: {
          label: 'Design opportunity',
          items: [
            'Should I nap?',
            'When should I nap?',
            'How long should I nap?',
          ],
        },
      },
      {
        id: 'research',
        eyebrow: 'Research',
        title: 'People want to take powerful naps — guilt free.',
        findings: {
          label: 'Findings',
          items: [
            'Users cannot easily quantify sleep debt.',
            'Users fear naps ruining nighttime sleep.',
            'Most naps are impulsive.',
            'Existing sleep tools focus on tracking instead of action.',
          ],
        },
        insights: {
          label: 'Insights',
          items: [
            'Users don’t want more sleep data. They want a recommendation.',
            'Timing matters more than duration.',
          ],
        },
        personaCarousel: {
          label: 'User personas',
          slides: [
            {
              src: '/images/dozy/persona-sans.png',
              alt: 'Sans B — student persona who wants actionable sleep guidance over charts',
              name: 'Sans B',
              role: 'Student · Apple Health & Watch user',
              quote:
                'I don’t have time to decode charts at 11pm — just tell me when to go to bed.',
            },
            {
              src: '/images/dozy/persona-david.png',
              alt: 'David — working commuter student persona with limited time for sleep tools',
              name: 'David',
              role: 'Working commuter student',
              quote:
                'Between my job and a two-hour commute, sleep is whatever’s left over.',
            },
            {
              src: '/images/dozy/persona-athlete.png',
              alt: 'Anonymous Athlete — NCAA soccer player persona focused on nap recovery',
              name: 'Anonymous Athlete',
              role: 'NCAA Division I soccer player',
              quote:
                'Coach tracks my training. Nobody’s helping me figure out the recovery side.',
            },
            {
              src: '/images/dozy/persona-priya.png',
              alt: 'Priya Sharma — international grad student persona managing sleep and stress',
              name: 'Priya Sharma',
              role: 'International Master’s student',
              quote:
                'New country, new timezone, packed program — my sleep fell apart and so did my focus.',
            },
          ],
        },
      },
      {
        id: 'design-exploration',
        eyebrow: 'Design Exploration',
        title: 'Designing for people, not data.',
        paragraphs: [
          'Sleep is technical — stages, cycles, debt, restorative ratios. Most apps expose all of it and leave users to make sense of the numbers.',
          'I wanted the opposite: hide the complexity and keep the experience calm and intuitive, even for someone who has never thought about REM or sleep debt.',
        ],
        image: {
          src: '/images/dozy/figma-board.png',
          alt: 'Dozy Figma board showing onboarding, home dashboard, nap flow, sleep debt charts, and Apple Watch surfaces',
          caption: 'Figma — full product flow & design system',
          width: 1024,
          height: 805,
        },
        mindMapImage: {
          src: '/images/dozy/mind-map.png',
          alt: 'Dozy case study mind map — problem, research, insights, architecture, testing, and reflection',
          caption: 'Project mind map — full case study arc',
          width: 1024,
          height: 779,
        },
      },
      {
        id: 'reflection',
        eyebrow: 'Reflection',
        title: 'What recovery actually looks like.',
        points: [
          {
            lead: 'Better rest, better headspace.',
            body: 'Poor sleep and mental health are deeply linked — fatigue feeds stress, anxiety, and low mood. By helping users actually recover instead of just tracking their exhaustion, Dozy supports mental wellbeing at its root.',
          },
          {
            lead: 'A nap is a tool, not a cure.',
            body: "A nap reduces sleep debt and restores alertness, but it doesn't erase that debt completely — real recovery takes consistent, quality sleep over time. Sleep is also shaped by more than duration: temperature, light, noise, stress, and caffeine all affect how restorative it actually is. Dozy points users in the right direction, but it works best alongside healthy habits and a calm sleep environment — one piece of the bigger picture, not a replacement for consistent rest.",
          },
        ],
      },
    ],
  },
  gdt: {
    title: 'Fusion 360 GD&T',
    subtitle:
      'A compilation of my drawings created while learning Fusion 360 and drafting.',
    school: 'School: University of Massachusetts Amherst, 2028',
    skills: 'Fusion 360, 2D Drawings, GD&T, BOM',
    description:
      'This is a collection of the drawings I created for parts I modelled in Fusion 360 and drafting coursework.',
    featuredImage: {
      src: '/images/gdt/mounting-bracket-v2.png',
      alt: 'Mounting bracket technical drawing — front, top, and isometric views with GD&T callouts',
      width: 2400,
      height: 1552,
    },
    gallery: [
      {
        src: '/images/gdt/mounting-bracket-v2.png',
        alt: 'Mounting bracket drawing v2 — orthographic and isometric views',
        width: 2400,
        height: 1552,
      },
      {
        src: '/images/gdt/phone-holder-drawing1.png',
        alt: 'Phone holder drawing — orthographic and isometric views with GD&T callouts',
        width: 2400,
        height: 1552,
      },
    ],
  },
}

export function getProjectPage(caseStudyId) {
  if (!caseStudyId) return null
  return PROJECT_PAGES[caseStudyId] ?? null
}
