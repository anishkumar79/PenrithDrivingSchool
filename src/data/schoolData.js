export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Penrith+Driving+School/@-33.7688279,150.6947391,17z/';

export const FACEBOOK_URL = 'https://www.facebook.com/penrithdrivingschool';
export const FACEBOOK_REVIEWS_URL = 'https://www.facebook.com/penrithdrivingschool/reviews';
export const EMAIL_ADDRESS = 'penrithdrivingschool@gmail.com';
export const INSPECTIONS_URL = 'https://www.pdsvehicleinspections.com.au/';
export const POLICIES_URL = 'https://penrithdrivingschool.com.au/policies/';
export const TERMS_URL = 'https://penrithdrivingschool.com.au/terms-and-conditions/';

export const INSTRUCTORS = [
  {
    id: 'geoff',
    name: 'Geoff',
    role: 'Automatic & Manual',
    phone: '0426 446 955',
    tel: '0426446955',
    image: '/assets/geoff.jpg',
    bio: 'Teaches both automatic and manual lessons plus pre-test assessments. Has lived in the Penrith area for over 35 years and is also a licensed motor mechanic.',
    tags: ['Automatic & Manual', 'Pre-test Assessments', 'Licensed Mechanic'],
    accent: 'gold',
  },
  {
    id: 'marina',
    name: 'Marina',
    role: 'Automatic',
    phone: '0433 377 173',
    tel: '0433377173',
    image: '/assets/marina.jpg',
    bio: 'Calm, structured automatic lessons and driving assessments suited to first-time learners and nervous drivers. Has held her driver licence for 36 years.',
    tags: ['Automatic Lessons', '36 Years Licensed', 'Female Instructor'],
    accent: 'cyan',
  },
];

export const LESSON_CATEGORIES = [
  {
    id: 'auto',
    num: '01',
    title: 'Automatic lessons',
    priceTag: 'From $85 / hr',
    short: 'Focus on observation, speed control, and traffic judgement without worrying about gears.',
    image: '/assets/IMG_8616-1.webp',
    link: '/lessons#auto',
    bullets: [
      'Available with Geoff or Marina',
      'Modern dual-controlled vehicles',
      'From $85 for 60 minutes (GST included)',
      '90 and 120 minute lessons available',
    ],
  },
  {
    id: 'manual',
    num: '02',
    title: 'Manual lessons',
    priceTag: 'From $90 / hr',
    short: 'Learn smooth clutch control, hill starts, and gear selection at your own pace with Geoff.',
    image: '/assets/IMG_8597.webp',
    link: '/lessons#manual',
    bullets: [
      'Dedicated manual tuition with Geoff',
      'Dual-controlled manual training car',
      'From $90 for 60 minutes (GST included)',
      '90 and 120 minute lessons available',
    ],
  },
  {
    id: 'test',
    num: '03',
    title: 'Driving test preparation',
    priceTag: 'From $100',
    short: 'Pre-test lessons and mock assessments built around what Service NSW examiners actually test.',
    image: '/assets/20231126_124431.webp',
    link: '/lessons#test',
    bullets: [
      'Realistic pre-test driving assessments',
      'From $100 (automatic) / $105 (manual)',
      'Our car may be available for test day (conditions apply)',
      'Covers roundabouts, school zones, hills & lane changes',
    ],
  },
  {
    id: 'packs',
    num: '04',
    title: 'Lesson blocks & gifts',
    priceTag: '3, 5 or 10 lessons',
    short: 'Save by booking a prepaid block of lessons, or arrange a gift certificate for a learner driver.',
    image: '/assets/IMG_8616-1.webp',
    link: '/lessons#packs',
    bullets: [
      'Blocks of 3, 5 or 10 lessons (valid 6 months)',
      'Under 25: 1 lesson hour = 3 logbook hours (conditions apply)',
      'Gift certificates available year-round',
      'Bank transfer, EFTPOS & phone card avoid extra fees',
    ],
  },
];

export const PRICING = {
  auto: {
    label: 'Automatic',
    note: 'With Geoff or Marina',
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
    note: 'With Geoff',
    preTest: '$105',
    packages: [
      { id: 'manual-1', name: '1 Lesson', count: '60 minutes', price: 90, perHour: 90, save: 0, popular: false },
      { id: 'manual-3', name: '3-Lesson Block', count: '3 × 60 min', price: 267, perHour: 89, save: 3, popular: false },
      { id: 'manual-5', name: '5-Lesson Block', count: '5 × 60 min', price: 440, perHour: 88, save: 10, popular: true },
      { id: 'manual-10', name: '10-Lesson Block', count: '10 × 60 min', price: 880, perHour: 88, save: 20, popular: false },
    ],
  },
};

export const GALLERY = [
  {
    src: '/assets/IMG_8616-1.webp',
    title: 'Dual-controlled lesson cars',
    tag: 'Safety first',
    caption: 'Clean, modern automatic and manual cars regularly maintained by a licensed mechanic.',
  },
  {
    src: '/assets/IMG_8597.webp',
    title: 'Calm, unhurried tuition',
    tag: 'At your pace',
    caption: 'New learners start on quieter suburban streets before moving onto multi-lane Penrith roads.',
  },
  {
    src: '/assets/20231126_124431.webp',
    title: 'Ready for test day',
    tag: 'Penrith & surrounds',
    caption: 'Practice local roundabouts, hills, school zones, and parking manoeuvres before your driving test.',
  },
];

export const CORE_SUBURBS = [
  'Blue Hills',
  'Caddens',
  'Cambridge Gardens',
  'Cambridge Park',
  'Claremont Meadows',
  'Cranebrook',
  'Emu Heights',
  'Emu Plains',
  'Glenmore Park',
  'Jamisontown',
  'Jordan Springs',
  'Kingswood',
  'Kingswood Park',
  'Lapstone',
  'Leonay',
  'Mulgoa Rise',
  'Orchard Hills',
  'Penrith',
  'Regentville',
  'South Penrith',
  'Werrington',
  'Werrington County',
];

export const EXTENDED_SUBURBS = [
  'Badgerys Creek',
  'Blaxland',
  'Castlereagh',
  'Glenbrook',
  'Kemps Creek',
  'Luddenham',
  'Mt Druitt',
  'Mt Riverview',
  'Mulgoa',
  'Silverdale',
  'St Clair',
  'Wallacia',
  'Warragamba',
];

export const REVIEWS_HIGHLIGHTS = [
  {
    id: 'r1',
    rating: 5,
    source: 'Google • 4.8★ Rated',
    tag: 'Real driving skills',
    quote: 'Focused on proper road safety, traffic awareness, and calm decision-making — not just rushing through a test checklist.',
    author: 'Penrith Learner Feedback',
  },
  {
    id: 'r2',
    rating: 5,
    source: 'Google Maps Listing',
    tag: '35+ years local',
    quote: 'Decades of local Penrith knowledge shows in every lesson — from tricky roundabouts and school zones to local test criteria.',
    author: 'South Penrith & Glenmore Park',
  },
  {
    id: 'r3',
    rating: 5,
    source: 'Facebook Reviews',
    tag: 'Patient & calm',
    quote: 'Geoff and Marina help nervous beginners settle into the driver’s seat and build genuine, lasting confidence on the road.',
    author: 'Student & Parent Feedback',
  },
];

export const FAQS = [
  {
    q: 'When are lessons available?',
    a: 'Monday to Friday 7 am to 6 pm, and weekends 7 am to 1 pm. Lessons outside these hours may attract a surcharge.',
  },
  {
    q: 'Do you teach automatic and manual?',
    a: 'Yes. Geoff teaches both automatic and manual transmissions (and is also a licensed motor mechanic). Marina teaches automatic lessons and driving assessments.',
  },
  {
    q: 'How much is a lesson?',
    a: '60-minute lessons are $85 automatic or $90 manual, including GST. Blocks of 3, 5, and 10 lessons offer package savings, and 90 or 120 minute sessions are also available.',
  },
  {
    q: 'How do 3-for-1 logbook hours work?',
    a: 'If you are under 25, every 1-hour structured lesson with an accredited instructor can count as 3 hours in your NSW learner logbook (up to 10 lesson hours = 30 logbook hours). Conditions apply.',
  },
  {
    q: 'Can I use your car for the driving test?',
    a: 'Our dual-controlled car may be available for your driving test along with a pre-test warm-up lesson. Conditions apply — contact us early to check availability.',
  },
  {
    q: 'How do payments and packages work?',
    a: 'Lessons and packages must be prepaid before bookings are confirmed. Bank/internet transfer, EFTPOS, or card over the phone avoid extra fees (PayPal attracts processing fees). Packages are valid for 6 months.',
  },
  {
    q: 'Is an online enquiry a confirmed booking?',
    a: 'No. Sending an enquiry does not lock in a time. We will contact you to discuss your experience and agree on a suitable time.',
  },
  {
    q: 'Why don’t you answer phone calls during lessons?',
    a: 'That time belongs completely to the student in the car. Please send a text message and Geoff or Marina will reply between lessons.',
  },
  {
    q: 'Where do you pick up?',
    a: 'Across 22 Penrith suburbs including Glenmore Park, Jordan Springs, South Penrith, Cranebrook, Emu Plains, and Kingswood. Living further out? Meet us at Penrith Station or Jamison Park.',
  },
  {
    q: 'Do you sell gift certificates?',
    a: 'Yes. Contact us to arrange a gift certificate for a single lesson or a multi-lesson block.',
  },
];
