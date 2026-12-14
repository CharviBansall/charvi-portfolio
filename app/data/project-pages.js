/**
 * Rich project write-ups — full pages at `/projects/[slug]`.
 */

import { POSTURE_PATCH_FIRMWARE } from './posture-patch-firmware'

/** @typedef {{ src: string, alt: string, caption?: string, layout?: 'full' | 'half' }} ProjectPageImage */

/** @typedef {{ filename?: string, language?: string, content: string, collapsed?: boolean }} ProjectPageCode */

/** @typedef {{ href: string, label: string }} ProjectPageLink */

/** @typedef {{ columns: string[], rows: string[][] }} ProjectPageTable */

/** @typedef {{ id?: string, title: string, paragraphs?: string[], bullets?: string[], table?: ProjectPageTable, images?: ProjectPageImage[], model?: { src: string, poster: string, alt?: string, caption?: string, orbit?: string }, code?: ProjectPageCode, links?: ProjectPageLink[] }} ProjectPageSection */

/**
 * @typedef {Object} ProjectPage
 * @property {string} [heroImage] - Full-width image at top of modal
 * @property {string} [heroImageAlt]
 * @property {string} [heroImageCaption]
 * @property {{ src: string, poster: string, alt?: string, caption?: string }} [heroModel] - Rotatable GLB shown instead of heroImage
 * @property {ProjectPageSection[]} sections
 * @property {ProjectPageImage[]} [gallery] - Optional image grid at the end
 */

/** @type {Record<string, ProjectPage>} */
export const PROJECT_PAGES = {
  'posture-patch': {
    heroModel: {
      src: '/models/posture-patch-pcb.glb',
      poster: '/images/posture-patch/pcb-3d.png',
      alt: 'Interactive 3D model of the Posture Patch v2 PCB',
      caption: 'Posture Patch v2: a 24.6 × 35.6 mm, 6-layer board designed in KiCad. Drag to rotate.',
    },
    heroImage: '/images/posture-patch/pcb-3d.png',
    heroImageAlt: 'KiCad 3D render of the Posture Patch v2 PCB',
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        paragraphs: [
          'Posture Patch is a small wearable that sits on your upper back, tracks tilt with an IMU, and buzzes when you have been slouching long enough to matter. No app or screen needed: feel a buzz, sit up, keep working.',
          'Version 1 proved the idea on dev boards. Version 2 is a custom Bluetooth LE board and a snap-fit enclosure small enough to wear under a shirt.',
        ],
        table: {
          columns: ['Spec', 'v2 (custom PCB)'],
          rows: [
            ['Enclosure', '27.0 × 38.0 × 8.0 mm'],
            ['PCB', '24.6 × 35.6 mm, 0.8 mm thick, 6 layers'],
            ['Processor / radio', 'Ezurio BL54L10 module (nRF54L10, Bluetooth LE)'],
            ['Sensing', 'Bosch BMI270 6-axis IMU'],
            ['Feedback', 'TI DRV2605L haptic driver + 8 mm LRA'],
            ['Power', 'MAX77654 PMIC, LiPo cell, USB-C charging'],
            ['Tools', 'KiCad, CadQuery, C++ / Arduino'],
          ],
        },
      },
      {
        id: 'problem',
        title: 'Why I built it',
        paragraphs: [
          'After hours at a laptop, I noticed my shoulders creeping forward and my lower back rounding, but I only caught it when I already felt sore.',
          'I wanted something lightweight that could detect the pattern early and nudge me before pain set in.',
        ],
      },
      {
        id: 'v1',
        title: 'Prototype (v1)',
        paragraphs: [
          'The first version answered one question: can a single IMU on the back tell slouching apart from normal movement?',
        ],
        bullets: [
          'Built on an ESP32-S2 and an MPU6050, with C++ firmware reading the IMU over I²C and estimating back tilt with a complementary filter.',
          'Tuned time-gated slouch detection (15° threshold, 6 s hold) to cut false alerts during normal movement.',
          'Calibrates to your own upright baseline at startup; a button re-zeroes it anytime.',
        ],
        images: [
          {
            src: '/images/posture-patch/components.png',
            alt: 'MPU6050, microcontroller, and vibration motor',
            caption: 'Core parts: IMU, microcontroller, and coin vibration motor',
            layout: 'full',
          },
          {
            src: '/images/posture-patch/breadboard.png',
            alt: 'Breadboard prototype with MPU6050 and vibration motor wired to microcontroller',
            caption: 'Breadboard bring-up',
            layout: 'full',
          },
        ],
      },
      {
        id: 'firmware',
        title: 'v1 firmware',
        paragraphs: [
          'Gyro bias calibration on boot, complementary filtering, and motion gating so fidgeting doesn’t false-trigger the motor.',
        ],
        code: {
          filename: 'posture_patch.ino',
          language: 'cpp',
          content: POSTURE_PATCH_FIRMWARE,
          collapsed: true,
        },
      },
      {
        id: 'architecture',
        title: 'Custom PCB (v2): architecture',
        paragraphs: [
          'v2 replaces the stack of dev boards with one board built around a Bluetooth LE module, so posture data can eventually reach a phone and the device charges over USB-C like any other gadget.',
        ],
        bullets: [
          'Designed a compact board in KiCad around the Ezurio BL54L10 Bluetooth LE module (nRF54L10), replacing the separate dev boards from the first prototype.',
          'Integrated a Bosch BMI270 6-axis IMU for posture sensing and a TI DRV2605L haptic driver for LRA vibration feedback.',
          'Built the power system on a MAX77654 PMIC for battery charging and regulated rails (1.8 V logic, 3.0 V haptics), with USB-C charging and ESD protection.',
          'Added SWD test pads for programming and debugging.',
        ],
        images: [
          {
            src: '/images/posture-patch/block-diagram.png',
            alt: 'System block diagram: USB-C to ESD to MAX77654 PMIC with LiPo battery; PMIC on I²C to BL54L10 module; BL54L10 on I²C to BMI270 IMU and DRV2605L haptic driver driving an LRA; SWD pads to the module',
            caption: 'System block diagram',
            layout: 'full',
          },
        ],
      },
      {
        id: 'schematic',
        title: 'Schematic',
        paragraphs: [
          'One sheet in KiCad: power path and charger on the left, the BLE module on the right, with the IMU, haptic driver, USB-C and test pads between them. All three peripherals share one I²C bus to the module.',
        ],
        images: [
          {
            src: '/images/posture-patch/schematic.png',
            alt: 'KiCad schematic of the Posture Patch PCB with BL54L10 module, BMI270 IMU, MAX77654 PMIC, USB-C, and DRV2605L haptic driver',
            caption: 'Full schematic',
            layout: 'full',
          },
        ],
        links: [
          {
            href: '/images/posture-patch/PosturePatch_schematic.pdf',
            label: 'Open schematic (PDF)',
          },
        ],
      },
      {
        id: 'pcb',
        title: 'PCB layout',
        paragraphs: [
          'Six layers in 0.8 mm: parts and short signals on top, solid ground on In1 and In4, signals on In2, power on In3, and the USB-C receptacle and LRA pads on the bottom. The board has a notch for the battery leads and a copper keep-out under the module’s antenna end.',
          'The MAX77654 is a 0.4 mm-pitch wafer-level package, so its inner bumps fan out through filled via-in-pad, with the buck-boost loop kept tight around the inductor and its capacitors.',
        ],
        images: [
          {
            src: '/images/posture-patch/pcb-top-bottom.png',
            alt: 'Top and bottom renders of the Posture Patch PCB',
            caption: 'Top and bottom of the RC2 board',
            layout: 'full',
          },
          {
            src: '/images/posture-patch/pcb-layers.png',
            alt: 'All six copper layers of the Posture Patch PCB side by side',
            caption: 'Copper layers, top to bottom',
            layout: 'full',
          },
        ],
      },
      {
        id: 'enclosure',
        title: 'Enclosure',
        paragraphs: [
          'The enclosure is a parametric CadQuery model built around the board: 27 × 38 × 8 mm, stacked bottom-up as floor, battery, PCB, module, and roof, with a reusable silicone adhesive pad on the skin side.',
          'The lid snaps on with four beads that interfere by 0.15 mm and a tongue that seats over the board, printed in PETG with no supports.',
        ],
        model: {
          src: '/models/posture-patch-enclosure.glb',
          alt: 'Interactive 3D model of the Rev B3b snap-fit enclosure, lid lifted above the shell',
          caption: 'Rev B3b snap-fit enclosure, lid lifted. Drag to rotate.',
          orbit: '35deg 62deg auto',
        },
        images: [
          {
            src: '/images/posture-patch/enclosure-drawing.png',
            alt: 'Mechanical drawing of the Posture Patch enclosure with views, section, exploded view, and key components',
            caption: 'Enclosure drawing with section and exploded view',
            layout: 'full',
          },
          {
            src: '/images/posture-patch/snapfit-sections.png',
            alt: 'Cross-sections of the snap-fit beads and tongue',
            caption: 'Snap-fit cross-sections (mm)',
            layout: 'full',
          },
        ],
      },
      {
        id: 'gdt',
        title: 'Drawings & tolerances',
        paragraphs: [
          'Three drawing sheets to ASME Y14.5-2018: the PCB fabrication drawing, the enclosure, and a tolerance stack-up between them, worked both worst-case and RSS.',
          'The stack-up caught a real risk: at worst case the lid’s tongue can press into the board, so the next revision moves the tongue tolerance to one side, away from the PCB.',
        ],
        images: [
          {
            src: '/images/posture-patch/gdt-sheet1.png',
            alt: 'PCB fabrication drawing with datums A, B, C and feature control frames',
            caption: 'Sheet 1: PCB fabrication drawing',
            layout: 'full',
          },
          {
            src: '/images/posture-patch/gdt-sheet2.png',
            alt: 'Enclosure drawing with profile and position tolerances and snap-fit section',
            caption: 'Sheet 2: enclosure',
            layout: 'full',
          },
          {
            src: '/images/posture-patch/gdt-sheet3.png',
            alt: 'Tolerance stack-up table with worst-case and RSS results',
            caption: 'Sheet 3: tolerance stack-ups',
            layout: 'full',
          },
        ],
        links: [
          {
            href: '/images/posture-patch/PosturePatch_GDT_drawings.pdf',
            label: 'Open drawings (PDF)',
          },
        ],
      },
      {
        id: 'bom',
        title: 'Bill of materials',
        paragraphs: [
          '18 line items, with 0603 passives throughout. The four ICs are single-source, so they are marked “no substitutes” for the assembler.',
        ],
        table: {
          columns: ['Ref', 'Part', 'Manufacturer', 'Function'],
          rows: [
            ['U4', '453-00225R (BL54L10)', 'Ezurio', 'Bluetooth LE module'],
            ['U1', 'MAX77654AENV+T', 'Analog Devices', 'PMIC + charger'],
            ['U2', 'BMI270', 'Bosch Sensortec', '6-axis IMU'],
            ['U3', 'DRV2605LDGSR', 'Texas Instruments', 'Haptic driver'],
            ['J2', 'USB4105-GF-A', 'GCT', 'USB-C receptacle'],
            ['D1', 'ESD401DPYR', 'Texas Instruments', 'ESD protection'],
            ['L1', 'DFE201612E-1R5M', 'Murata', '1.5 µH inductor'],
          ],
        },
        links: [
          {
            href: '/images/posture-patch/PosturePatch_BOM.csv',
            label: 'Download full BOM (CSV)',
          },
        ],
      },
      {
        id: 'next-steps',
        title: 'Status & next steps',
        bullets: [
          'RC2 Gerbers, BOM and pick-and-place files are out for fabrication and assembly quotes.',
          'Bring-up plan: confirm the power rails, then the IMU and haptics over I²C, then port the v1 detection logic to the nRF54L10.',
          'Open items: snap-fit force and wear testing, antenna performance inside the enclosure, and the tongue tolerance fix.',
          'Longer term: graphene 2D tattoos as a thinner, flexible sensor that sits closer to the skin than a rigid IMU board.',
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
          'Sliced in PrusaSlicer on an Original Prusa MINI — 0.20mm SPEED profile, Generic PLA, 10% infill, supports everywhere, and a brim for bed adhesion.',
        ],
        images: [
          {
            src: '/images/orca/prusa-slicer.png',
            alt: 'Orca Whiteblack.stl in PrusaSlicer — articulated orca on Original Prusa MINI print bed',
            caption: 'PrusaSlicer — Orca Whiteblack.stl at 50% scale, supports & brim enabled',
            layout: 'full',
          },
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
    heroImages: [
      {
        src: '/images/streakit/wallet-coffee-card.png',
        alt: 'Coffee loyalty card in Apple Wallet with stamp progress',
        caption: 'Version 1',
      },
      {
        src: '/images/streakit/wallet-stack.png',
        alt: 'StreakIT pass stacked in Apple Wallet',
        caption: 'Version 2',
      },
    ],
    intro: {
      hook: 'Paper loyalty cards are a classic example of a system that works — until you lose it.',
      paragraphs: [
        'While digital loyalty apps exist, many small cafés still rely on paper punch cards — especially in neighborhoods where repeat customers are the lifeblood of the business.',
        'Inspired by walking through San Francisco with a fan of half-punched cards in my wallet, I set out to explore whether Apple Wallet could replace them without asking anyone to download another app.',
      ],
    },
    introImage: {
      src: '/images/streakit/paper-cards-fan.png',
      alt: 'Person holding a fan of paper loyalty punch cards from multiple cafés',
    },
    meta: {
      role: 'Product Engineer',
      whatIDid: [
        'Customer Discovery',
        'PassKit Development',
        'UX Design',
        'Prototyping',
      ],
      timeline: '3 weeks · Spring Break 2025',
    },
    hmw: 'How might we move loyalty off paper without asking customers to download another app?',
    finalDesign: {
      eyebrow: 'Final Design',
      title: 'After multiple rounds of testing and conversations, I reached a Wallet-native punch card.',
      images: [
        {
          src: '/images/streakit/triple-rock-pass.png',
          alt: 'Triple Rock Brewery loyalty pass on iPhone with QR code',
          caption: 'Working prototype — QR onboarding & live stamps',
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
    sections: [
      {
        id: 'problem',
        eyebrow: 'Problem',
        title: "We aren't designing for the person holding the card.",
        columns: [
          {
            text: 'Loyalty punch cards are handled by baristas, store owners, and customers — each with different needs, making it especially hard to know what to prioritize.',
          },
          {
            muted:
              'Store owners and baristas see punch cards every day. They know exactly where to stamp and how many punches until a free drink.',
            emphasis:
              'Customers, on the other hand, lose cards, forget them at home, and often have no idea how many punches they have left until they are already at the counter.',
          },
        ],
        images: [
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
        id: 'competitive',
        eyebrow: 'Competitive Landscape',
        title: 'Snackpass solves loyalty for owners. StreakIT tried to solve it for customers.',
        paragraphs: [
          'Several shops I visited in San Francisco already used Snackpass — an all-in-one POS and branded app that bundles loyalty, online ordering, and SMS marketing. It is built for the business: owners get customer data, repeat-order analytics, and automated campaigns. Customers download the Snackpass app to earn points, order ahead, and send rewards to friends.',
          'StreakIT took the opposite bet. Instead of replacing a shop’s entire checkout stack, I wanted loyalty to live in Apple Wallet — already on the customer’s phone, with no new app to install.',
        ],
        comparison: {
          label: 'How they compare',
          rows: [
            {
              aspect: 'Customer onboarding',
              snackpass: 'Download app, create account, find the shop',
              streakit: 'Scan QR at checkout → pass added to Wallet',
            },
            {
              aspect: 'Value for owners',
              snackpass: 'POS, CRM, SMS marketing, and loyalty analytics in one platform',
              streakit: 'Digital punch card only — no customer database or campaigns',
            },
            {
              aspect: 'Switching cost',
              snackpass: 'High — migrate POS, retrain staff, rebuild ordering flow',
              streakit: 'Lower for customers; still high for owners at the register',
            },
            {
              aspect: 'Multi-shop loyalty',
              snackpass: 'Branded app per shop or Snackpass network',
              streakit: 'Each pass stacks independently in Apple Wallet',
            },
          ],
        },
        insight:
          'Snackpass proved that digital loyalty works when owners commit to the full platform. StreakIT asked whether the customer experience could be lighter — and learned the bottleneck was never the pass design.',
        images: [
          {
            src: '/images/streakit/wallet-coffee-list.png',
            alt: 'Apple Wallet showing existing coffee shop loyalty cards from Starstruck, Café Grumpy, GRIND, and others',
            caption: 'What customers already carry — one app (or pass) per shop',
          },
        ],
      },
      {
        id: 'research',
        eyebrow: 'Research',
        title: '40+ conversations over coffee — and across language barriers.',
        paragraphs: [
          'To understand why paper punch cards persist and whether Wallet could replace them, I interviewed 40+ customers and small business owners across San Francisco — ranging from regulars who visit the same café daily to owners running checkout themselves.',
          'Some conversations happened across language barriers and required Google Translate. Most happened over coffee.',
        ],
        findings: {
          label: 'Research Findings',
          items: [
            {
              title: 'Paper, still the default',
              body: 'Nearly every café I visited had some variation of a paper punch card — cheap to print, but impossible to track once a customer walks out the door.',
            },
            {
              title: 'Customers want zero friction',
              body: 'The single most important thing to customers was not downloading another app. Apple Wallet — already on their phone — was the only channel that felt effortless enough to actually use.',
            },
            {
              title: 'Businesses bear the switching cost',
              body: 'Store owners liked the idea in theory, but adoption meant learning a new system, training staff, and changing checkout behavior — a cost many were not ready to absorb.',
            },
          ],
        },
        personas: {
          eyebrow: 'Personas',
          title: 'Meet the two sides of the punch card',
          intro:
            'I was starting to see how differently owners and customers experience the same piece of cardboard. I created two personas to represent those perspectives — and revisited them throughout prototyping to make sure design decisions were making direct impact.',
          items: [
            {
              name: 'Regular Rita',
              summary:
                'Rita visits a different café most mornings and juggles loyalty cards from each one.',
              painPoint:
                'She has lost punch cards mid-streak and never knows her count until a barista flips the card over.',
              needs:
                'She needs her punch count visible at a glance — without opening another app.',
            },
            {
              name: 'Owner Omar',
              summary:
                'Omar runs a single-location café and stamps cards himself at the register.',
              painPoint:
                'He has no idea who his repeat customers are or whether his loyalty program is actually driving retention.',
              needs:
                'He needs a system that fits his existing checkout flow — not one that slows down the morning rush.',
            },
          ],
        },

      },
      {
        id: 'solution',
        eyebrow: 'Restructuring the flow',
        title: 'Giving Rita her punch count back through design.',
        paragraphs: [
          'To help customers like Rita find what they need without friction, I narrowed the loyalty experience to only what matters at each step — and mapped what information is needed when.',
          'I sketched a typical customer journey from walking into a café to earning a punch, based on the assumption that a barista could update the pass with a single scan at checkout.',
        ],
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
          label: 'Customer journey',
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
        iterations: [
          {
            label: 'Version 1',
            title: 'Translating the punch card metaphor',
            body: 'Many users liked seeing familiar stamp grids in Wallet, but the layout felt cramped on smaller passes. I rebuilt the stamp assets as custom PassKit images to mimic a traditional punch card layout.',
            image: {
              src: '/images/streakit/wallet-coffee-card.png',
              alt: 'Coffee loyalty card in Apple Wallet with stamp progress',
            },
          },
          {
            label: 'Version 2',
            title: 'Designing for the Wallet stack',
            body: 'Customers told me they wanted StreakIT passes to sit naturally alongside payment cards — not feel like a separate app experience. I refined the pass hierarchy so shop name, punch count, and reward status were scannable in the stack view.',
            image: {
              src: '/images/streakit/wallet-stack.png',
              alt: 'StreakIT pass stacked in Apple Wallet',
            },
          },
        ],
        images: [
          {
            src: '/images/streakit/apple-store-pitch.png',
            alt: 'StreakIT storyboard pitch at Apple Store — problem, solution, outcome',
            caption: 'Concept storyboard — pitching the problem before building',
          },
          {
            src: '/images/streakit/urbana-pass-detail.png',
            alt: 'Urbana Cafe and Gallery loyalty pass showing 7 points',
            caption: 'Pass detail — points & last updated',
          },
        ],
      },
      {
        id: 'outcome',
        eyebrow: 'What I Learned',
        title: 'The problem was real. The switching cost was higher than I expected.',
        paragraphs: [
          'StreakIT confirmed that customers want Wallet-native loyalty — but it also showed me that a product can solve a real problem and still fail because adoption costs outweigh the value created.',
        ],
        validation: {
          eyebrow: 'Validation',
          title: 'What 40+ conversations revealed',
          intro:
            'I did not run timed usability tests — but the pattern across interviews was consistent enough to treat as a signal.',
          stats: [
            {
              label: 'Interviews completed',
              value: '40+',
              detail: 'Customers and small business owners across San Francisco',
            },
            {
              label: 'Preferred channel',
              value: 'Apple Wallet',
              detail: 'The only digital option customers described as frictionless',
            },
            {
              label: 'Biggest blocker',
              value: 'Workflow change',
              detail: 'Owners cited staff training and checkout disruption — not the idea itself',
            },
          ],
        },
        nextSteps: {
          label: 'Next Steps',
          items: [
            {
              title: 'Talking to more store owners',
              body: 'Being able to separate design goals from operational feasibility is essential. It would be valuable to shadow checkout flows and ensure alignment with how staff actually work during a rush.',
            },
            {
              title: 'Testing a lighter onboarding path',
              body: 'Many owners hesitated at anything that required changing their existing punch card design. A flow that digitizes what they already have — logo, punch count, reward — might lower the barrier to trying it.',
            },
          ],
        },
        reflections: {
          label: 'Reflections and Learnings',
          items: [
            {
              title: 'Focusing on the why, not the what',
              body: 'By focusing on customer and owner needs first — not the PassKit implementation — I learned that validating a market is often more important than building the solution itself.',
            },
            {
              title: 'Fall in love with the problem',
              body: 'The biggest lesson was not technical. StreakIT helped me develop a stronger appreciation for customer discovery and the gap between what users say they want and what they will actually change behavior for.',
            },
          ],
        },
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
