/**
 * Centralised Generic Demo Configuration
 * ------------------------------------
 * Single source of truth for all brand identity, contact placeholders,
 * service areas, pricing, instructors, FAQs, and demo-mode behaviour.
 * Update this file to adapt the demo for any new driving school client.
 */

export const SITE_CONFIG = {
  brand: {
    name: 'Horizon Driving Academy',
    shortName: 'Horizon Drive',
    tagline: 'Automatic & Manual Driver Training',
    category: 'Driving School & Driver Training',
    region: 'Metro West',
    regionDetail: 'Metro West & surrounding suburbs',
    experienceTagline: 'Serving local learners for 20+ years',
    logo: '/assets/logo.svg',
    favicon: '/favicon.svg',
    ratingScore: '4.9',
    ratingSourceLabel: 'Sample Rating • Metro West',
    copyrightHolder: 'Horizon Driving Academy',
  },

  demoMode: {
    enabled: true,
    badge: 'Demo Mode',
    bannerText: 'Demo Showcase — Sample driving school details & interactive preview',
    enquiryNotice:
      'Demo Mode: Enquiry preview generated locally. No real email, SMS, booking, or payment was transmitted.',
    contactNotice:
      'Demo Mode: Placeholder contact number shown for demonstration purposes only.',
    externalLinkNotice:
      'Demo Mode: External review and policy links are disabled in this showcase.',
  },

  theme: {
    accentColor: '#ffd000',
    accentHover: '#ffe04d',
    darkBackground: '#07090f',
    darkSurface: '#0f1420',
    lightBackground: '#ffffff',
    lightSurface: '#f4f6fa',
  },

  contact: {
    email: 'hello@example.com',
    primaryPhone: '(555) 010-0142',
    primaryTel: '5550100142',
    secondaryPhone: '(555) 010-0188',
    secondaryTel: '5550100188',
    address: '120 Sample Boulevard, Oakridge (Demo Address)',
    hours: {
      weekdays: 'Mon–Fri: 7am – 6pm',
      weekends: 'Sat–Sun: 7am – 1pm',
      summary: 'Mon–Fri 7am–6pm • Weekends 7am–1pm',
      note: 'Sample operating schedule shown for demo purposes.',
    },
    meetingPoints: 'Central Station or Lakeside Park',
    social: {
      facebook: null,
      googleReviews: null,
      policies: null,
      terms: null,
      vehicleChecks: null,
    },
  },

  authority: {
    transportAgency: 'State Transport Authority',
    testingAgency: 'Local Licensing Centre',
    accreditationLabel: 'Certified Instructor',
    complianceNotice:
      'Demo Notice: Instructor accreditation, logbook multipliers, and regulatory details shown are sample placeholders.',
  },

  hero: {
    eyebrow: 'Metro West & Surrounding Suburbs • Demo Showcase',
    titleLead: 'Learning to drive,',
    titleEmphasis: 'done right.',
    subtitle:
      'Automatic and manual lessons in dual-controlled cars with Daniel and Claire — calm, unhurried instruction focused on safe driving for life, not just passing a test.',
    videoSrc: '/assets/hero.mp4',
    posterSrc: '/assets/car-automatic.jpg',
    metrics: [
      { target: 40, suffix: '+', label: 'Years combined driving experience' },
      { target: 7, suffix: ' days', label: 'Monday to Sunday availability' },
      { target: 3, suffix: '-for-1', label: 'Logbook hours (sample rules apply)' },
      { target: 5, suffix: '★', label: 'Safety rated dual-control cars' },
    ],
  },

  marqueeItems: [
    'AUTOMATIC LESSONS',
    'MANUAL LESSONS',
    'DUAL CONTROLS',
    'PRE-TEST ASSESSMENTS',
    '3-FOR-1 LOGBOOK HOURS',
    'MALE & FEMALE INSTRUCTORS',
    '7 DAYS A WEEK',
    'INTERACTIVE DEMO',
  ],

  instructors: [
    {
      id: 'daniel',
      name: 'Daniel Brooks',
      shortName: 'Daniel',
      role: 'Automatic & Manual',
      phone: '(555) 010-0142',
      tel: '5550100142',
      image: '/assets/instructor-1.jpg',
      bio: 'Teaches both automatic and manual lessons plus pre-test assessments. Over 20 years of calm local instruction with a background in vehicle safety and maintenance.',
      tags: ['Automatic & Manual', 'Pre-test Assessments', 'Vehicle Safety'],
      accent: 'gold',
    },
    {
      id: 'claire',
      name: 'Claire Bennett',
      shortName: 'Claire',
      role: 'Automatic',
      phone: '(555) 010-0188',
      tel: '5550100188',
      image: '/assets/instructor-2.jpg',
      bio: 'Calm, structured automatic lessons and driving assessments suited to first-time learners and nervous drivers. Over 18 years of patient driver coaching.',
      tags: ['Automatic Lessons', 'Patient Coaching', 'Female Instructor'],
      accent: 'cyan',
    },
  ],

  lessonCategories: [
    {
      id: 'auto',
      num: '01',
      title: 'Automatic lessons',
      priceTag: 'From $85 / hr',
      short: 'Focus on observation, speed control, and traffic judgement without worrying about gears.',
      image: '/assets/car-automatic.jpg',
      link: '/lessons#auto',
      bullets: [
        'Available with Daniel or Claire',
        'Modern dual-controlled vehicles',
        'From $85 for 60 minutes (tax included)',
        '90 and 120 minute lessons available',
      ],
    },
    {
      id: 'manual',
      num: '02',
      title: 'Manual lessons',
      priceTag: 'From $90 / hr',
      short: 'Learn smooth clutch control, hill starts, and gear selection at your own pace with Daniel.',
      image: '/assets/car-manual.jpg',
      link: '/lessons#manual',
      bullets: [
        'Dedicated manual tuition with Daniel',
        'Dual-controlled manual training car',
        'From $90 for 60 minutes (tax included)',
        '90 and 120 minute lessons available',
      ],
    },
    {
      id: 'test',
      num: '03',
      title: 'Driving test preparation',
      priceTag: 'From $100',
      short: 'Pre-test lessons and mock assessments built around official licensing test criteria.',
      image: '/assets/car-test-prep.jpg',
      link: '/lessons#test',
      bullets: [
        'Realistic pre-test driving assessments',
        'From $100 (automatic) / $105 (manual)',
        'Training vehicle available for test day (conditions apply)',
        'Covers roundabouts, school zones, hills & lane changes',
      ],
    },
    {
      id: 'packs',
      num: '04',
      title: 'Lesson blocks & gifts',
      priceTag: '3, 5 or 10 lessons',
      short: 'Save by booking a prepaid block of lessons, or arrange a gift certificate for a learner driver.',
      image: '/assets/car-automatic.jpg',
      link: '/lessons#packs',
      bullets: [
        'Blocks of 3, 5 or 10 lessons (valid 6 months)',
        'Eligible learners: 1 lesson hour = 3 logbook hours (conditions apply)',
        'Gift certificates available year-round',
        'Flexible demo payment options shown',
      ],
    },
  ],

  pricing: {
    auto: {
      label: 'Automatic',
      note: 'With Daniel or Claire',
      preTest: '$100',
      packages: [
        { id: 'auto-1', name: '1 Lesson', count: '60 minutes', price: 85, perHour: 85, save: 0, popular: false },
        { id: 'auto-3', name: '3-Lesson Block', count: '3 × 60 min', price: 252, perHour: 84, save: 3, popular: false },
        { id: 'auto-5', name: '5-Lesson Block', count: '5 × 60 min', price: 415, perHour: 83, save: 10, popular: true },
        { id: 'auto-10', name: '10-Lesson Block', count: '10 × 60 min', price: 830, perHour: 83, save: 20, popular: false },
      ],
    },
    manual: {
      label: 'Manual',
      note: 'With Daniel',
      preTest: '$105',
      packages: [
        { id: 'manual-1', name: '1 Lesson', count: '60 minutes', price: 90, perHour: 90, save: 0, popular: false },
        { id: 'manual-3', name: '3-Lesson Block', count: '3 × 60 min', price: 267, perHour: 89, save: 3, popular: false },
        { id: 'manual-5', name: '5-Lesson Block', count: '5 × 60 min', price: 440, perHour: 88, save: 10, popular: true },
        { id: 'manual-10', name: '10-Lesson Block', count: '10 × 60 min', price: 880, perHour: 88, save: 20, popular: false },
      ],
    },
  },

  gallery: [
    {
      src: '/assets/car-automatic.jpg',
      title: 'Dual-controlled lesson cars',
      tag: 'Safety first',
      caption: 'Clean, modern automatic and manual cars regularly inspected for safety and comfort.',
    },
    {
      src: '/assets/car-manual.jpg',
      title: 'Calm, unhurried tuition',
      tag: 'At your pace',
      caption: 'New learners start on quieter suburban streets before moving onto multi-lane city roads.',
    },
    {
      src: '/assets/car-test-prep.jpg',
      title: 'Ready for test day',
      tag: 'Metro West',
      caption: 'Practice local roundabouts, hills, school zones, and parking manoeuvres before your driving test.',
    },
  ],

  coreSuburbs: [
    'Ashfield Park',
    'Bayside',
    'Brookside',
    'Cedar Park',
    'Clearwater',
    'Fairview',
    'Greenvale',
    'Harbourview',
    'Hillcrest',
    'Lakeside',
    'Maplewood',
    'Meadowbrook',
    'Northgate',
    'Oakridge',
    'Pinehurst',
    'Riverdale',
    'Silverwood',
    'Springvale',
    'Stonebridge',
    'Sunridge',
    'Westfield',
    'Willow Creek',
  ],

  extendedSuburbs: [
    'Amberley',
    'Birchwood',
    'Crestview',
    'Dalesford',
    'Elmhurst',
    'Fernwood',
    'Glendale',
    'Hawthorne',
    'Ironbark',
    'Kestrel Ridge',
    'Lindenhurst',
    'Marlow',
    'Valemont',
  ],

  reviews: [
    {
      id: 'r1',
      rating: 5,
      source: 'Sample Review • 4.9★ Rated',
      tag: 'Real driving skills',
      quote: 'Focused on proper road safety, traffic awareness, and calm decision-making — not just rushing through a test checklist.',
      author: 'Sample Learner Feedback',
    },
    {
      id: 'r2',
      rating: 5,
      source: 'Demo Testimonials',
      tag: '20+ years local',
      quote: 'Deep familiarity with local roads shows in every lesson — from multi-lane roundabouts and school zones to test readiness.',
      author: 'Oakridge & Meadowbrook',
    },
    {
      id: 'r3',
      rating: 5,
      source: 'Verified Demo Entry',
      tag: 'Patient & calm',
      quote: 'Daniel and Claire help nervous beginners settle into the driver’s seat and build genuine, lasting confidence on the road.',
      author: 'Student & Parent Feedback',
    },
  ],

  faqs: [
    {
      q: 'When are lessons available?',
      a: 'Sample schedule: Monday to Friday 7 am to 6 pm, and weekends 7 am to 1 pm. Lessons outside standard hours may attract a surcharge.',
    },
    {
      q: 'Do you teach automatic and manual?',
      a: 'Yes. Daniel teaches both automatic and manual transmissions. Claire teaches automatic lessons and structured driving assessments.',
    },
    {
      q: 'How much is a lesson?',
      a: 'Sample rates: 60-minute lessons are $85 automatic or $90 manual, tax included. Blocks of 3, 5, and 10 lessons offer package savings, and 90 or 120 minute sessions are also available.',
    },
    {
      q: 'How do 3-for-1 logbook hours work?',
      a: 'Where eligible under regional learner rules, every 1-hour structured lesson with a certified instructor can count as 3 hours in a learner logbook (up to 10 lesson hours = 30 logbook hours).',
    },
    {
      q: 'Can I use your car for the driving test?',
      a: 'A dual-controlled training car may be available for your driving test along with a pre-test warm-up lesson. Conditions apply — enquire early to check demo availability.',
    },
    {
      q: 'How do payments and packages work?',
      a: 'In a live deployment, lessons and blocks are prepaid before confirmation. This demo showcases package pricing and enquiry workflows without processing real payments.',
    },
    {
      q: 'Is an online enquiry a confirmed booking?',
      a: 'No. Submitting the enquiry form in Demo Mode generates a preview summary and does not send a real booking or process payment.',
    },
    {
      q: 'Why don’t instructors answer phone calls during lessons?',
      a: 'Lesson time belongs completely to the student in the car. Learners are encouraged to send a text message or online enquiry between lessons.',
    },
    {
      q: 'Where do you pick up?',
      a: 'Sample coverage spans 22 core Metro West suburbs including Oakridge, Riverdale, Meadowbrook, Cedar Park, and Westfield. Outside areas can meet at Central Station or Lakeside Park.',
    },
    {
      q: 'Do you sell gift certificates?',
      a: 'Yes. Gift certificates for single lessons or multi-lesson blocks can be arranged via the enquiry workflow.',
    },
  ],
};
