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
    role: 'Automatic & Manual Instructor',
    phone: '0426 446 955',
    tel: '0426446955',
    image: '/assets/geoff.jpg',
    bio: 'Automatic and manual lessons, pre-test driving assessments, and real-world road safety coaching. Also a licensed motor mechanic.',
    tags: ['Auto & Manual', 'Test Assessments', 'Licensed Mechanic'],
    accent: 'gold',
  },
  {
    id: 'marina',
    name: 'Marina',
    role: 'Automatic Instructor',
    phone: '0433 377 173',
    tel: '0433377173',
    image: '/assets/marina.jpg',
    bio: 'Calm, structured automatic lessons and driving assessments tailored to nervous beginners and first-time P1 test candidates. Has held a licence for 36 years.',
    tags: ['Automatic Only', '36 Yrs Licence', 'Female Instructor'],
    accent: 'cyan',
  },
];

export const LESSON_CATEGORIES = [
  {
    id: 'auto',
    num: '01',
    title: 'Automatic Lessons',
    priceTag: 'From $85 / hr',
    short: 'Concentrate on traffic, observation, and confidence without worrying about gears.',
    image: '/assets/IMG_8616-1.webp',
    link: '/lessons#auto',
    bullets: [
      'Available with Geoff or Marina',
      'Modern dual-controlled vehicles',
      'From $85 for 60 minutes (GST inc.)',
      '90 and 120 minute sessions available',
    ],
  },
  {
    id: 'manual',
    num: '02',
    title: 'Manual Lessons',
    priceTag: 'From $90 / hr',
    short: 'Master smooth clutch control, hill starts, and gear changes with patience.',
    image: '/assets/IMG_8597.webp',
    link: '/lessons#manual',
    bullets: [
      'Dedicated manual coaching with Geoff',
      'Dual-controlled manual training car',
      'From $90 for 60 minutes (GST inc.)',
      '90 and 120 minute sessions available',
    ],
  },
  {
    id: 'test',
    num: '03',
    title: 'Driving Test Prep',
    priceTag: 'From $100',
    short: 'Pre-test assessments covering local Service NSW criteria, routes, and manoeuvres.',
    image: '/assets/20231126_124431.webp',
    link: '/lessons#test',
    bullets: [
      'Mock tests built on Transport for NSW criteria',
      'Pre-test lessons from $100 (auto) / $105 (manual)',
      'Dual-controlled car hire may be available for test day',
      'Conditions apply — enquire early to reserve',
    ],
  },
  {
    id: 'packs',
    num: '04',
    title: 'Lesson Packages',
    priceTag: 'Save up to $20',
    short: 'Book blocks of 3, 5, or 10 lessons for discounted rates or gift certificates.',
    image: '/assets/IMG_8616-1.webp',
    link: '/lessons#packs',
    bullets: [
      'Blocks of 3, 5, or 10 lessons (GST included)',
      'Packages valid for 6 months from purchase',
      'Under 25: 1 lesson hr = 3 logbook hrs (conditions apply)',
      'Gift certificates available for new learners',
    ],
  },
];

export const PRICING = {
  auto: {
    label: 'Automatic',
    note: 'With Geoff or Marina',
    preTest: '$100',
    packages: [
      { id: 'auto-1', name: 'Single Lesson', count: '1 × 60 min', price: 85, perHour: 85, save: 0, popular: false },
      { id: 'auto-3', name: 'Starter Pack', count: '3 lessons', price: 252, perHour: 84, save: 3, popular: false },
      { id: 'auto-5', name: 'Confidence Pack', count: '5 lessons', price: 415, perHour: 83, save: 10, popular: true },
      { id: 'auto-10', name: 'Licence Ready', count: '10 lessons', price: 830, perHour: 83, save: 20, popular: false },
    ],
  },
  manual: {
    label: 'Manual',
    note: 'With Geoff',
    preTest: '$105',
    packages: [
      { id: 'manual-1', name: 'Single Lesson', count: '1 × 60 min', price: 90, perHour: 90, save: 0, popular: false },
      { id: 'manual-3', name: 'Starter Pack', count: '3 lessons', price: 267, perHour: 89, save: 3, popular: false },
      { id: 'manual-5', name: 'Confidence Pack', count: '5 lessons', price: 440, perHour: 88, save: 10, popular: true },
      { id: 'manual-10', name: 'Licence Ready', count: '10 lessons', price: 880, perHour: 88, save: 20, popular: false },
    ],
  },
};

export const GALLERY = [
  {
    src: '/assets/IMG_8616-1.webp',
    title: 'Modern Lesson Cars',
    tag: '5-Star Safety',
    caption: 'Clean, comfortable automatic and manual training vehicles maintained by a licensed mechanic.',
  },
  {
    src: '/assets/IMG_8597.webp',
    title: 'Dual Controls',
    tag: 'Safe Learning',
    caption: 'Every lesson car features dual controls so you can build confidence calmly in real traffic.',
  },
  {
    src: '/assets/20231126_124431.webp',
    title: 'Test Ready Confidence',
    tag: 'Service NSW Prep',
    caption: 'Practice roundabouts, multi-lane roads, school zones, hills, and local Penrith test routes.',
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
    source: 'Google • 4.8★ Listing',
    tag: 'First-Time Pass',
    quote: 'Calm, structured coaching focused on proper road safety habits and real traffic — not just rushing through a test checklist.',
    author: 'Penrith Driving School Learner Highlight',
  },
  {
    id: 'r2',
    rating: 5,
    source: 'Google & Local Feedback',
    tag: 'Local Knowledge',
    quote: 'Over 35 years living and teaching locally in Penrith means every lesson covers tricky intersections, roundabouts, and test criteria.',
    author: 'South Penrith & Glenmore Park Area',
  },
  {
    id: 'r3',
    rating: 5,
    source: 'Facebook Reviews',
    tag: 'Patient Coaching',
    quote: 'Both Geoff and Marina take the stress out of learning, helping nervous beginners become calm, confident, independent drivers.',
    author: 'Verified Student & Parent Feedback',
  },
];

export const FAQS = [
  {
    q: 'When are lessons available?',
    a: 'Monday to Friday 7 am to 6 pm, and weekends 7 am to 1 pm. Lessons outside these hours may attract a surcharge.',
  },
  {
    q: 'Do you teach automatic and manual?',
    a: 'Yes! Geoff teaches both automatic and manual transmissions (and is also a licensed motor mechanic). Marina teaches automatic lessons and driving assessments.',
  },
  {
    q: 'How much is a lesson?',
    a: '60-minute lessons are $85 for automatic or $90 for manual, including GST. Multi-lesson blocks of 3, 5, and 10 lessons offer package savings, and 90/120 minute sessions are also available.',
  },
  {
    q: 'How do 3-for-1 logbook hours work?',
    a: 'If you are under 25, every 1-hour structured lesson with an accredited instructor can count as 3 hours in your NSW learner logbook (up to 10 lesson hours = 30 logbook hours). Conditions apply.',
  },
  {
    q: 'Can I use your car for the driving test?',
    a: 'Our dual-controlled car may be available for your driving test along with a pre-test warm-up lesson. Conditions apply — please contact us early to check availability.',
  },
  {
    q: 'How do payments and packages work?',
    a: 'Lessons and packages must be prepaid before bookings are confirmed. Bank/internet transfer, EFTPOS, or card over the phone avoid extra fees (PayPal attracts processing fees). Packages are valid for 6 months.',
  },
  {
    q: 'Is an online enquiry a confirmed booking?',
    a: 'No — submitting an enquiry does not lock in a time slot. We will get in touch to discuss your goals and agree on a lesson time.',
  },
  {
    q: 'Why don’t you answer phone calls during lessons?',
    a: 'Because that time belongs completely to the student behind the wheel. Please send a text message and Geoff or Marina will reply between lessons.',
  },
  {
    q: 'Where do you pick up?',
    a: 'We pick up across 22 core Penrith suburbs including Glenmore Park, Jordan Springs, South Penrith, Cranebrook, Emu Plains, and Kingswood. Living further out? Meet us at Penrith Station or Jamison Park.',
  },
  {
    q: 'Do you sell gift certificates?',
    a: 'Yes! Gift certificates are available for birthdays, Christmas, or learner milestones. Contact us to arrange one.',
  },
];
