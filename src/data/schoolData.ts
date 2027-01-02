export interface ClassLevel {
  code: string;
  name: string;
  ageRange: string;
  focus: string;
  subjects: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspectClass: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SCHOOL_INFO = {
  shortName: 'Double AA City School',
  fullName: 'Double AA City Nursery and Primary School',
  schoolType: 'Day & Boarding · Nursery and Primary School',
  motto: 'With God We Can',
  registrationStatus: 'Registration in Progress · Day & Boarding',
  addressLine1: 'Gulu–Kampala Highway, Layibi Division',
  addressLine2: 'Opposite Lubaga Kica Tree Nursery Bed, near Petrocity Petrol Station',
  district: 'Gulu City, Northern Uganda',
  phones: [
    {display: '+256 393 101 711', href: 'tel:+256393101711'},
    {display: '+256 773 348 059', href: 'tel:+256773348059'},
    {display: '+256 753 029 948', href: 'tel:+256753029948'},
  ],
  whatsappNumber: '256773348059',
  officeHours: 'Monday – Friday, 7:30 AM – 5:00 PM · Saturday 8:30 AM – 1:00 PM',
};

export const SCHOOL_IMAGES = {
  assembly: `${import.meta.env.BASE_URL}assets/school/compound_assembly.jpg`,
  nursery: `${import.meta.env.BASE_URL}assets/school/nursery_class.jpg`,
  primary: `${import.meta.env.BASE_URL}assets/school/primary_class.jpg`,
  shuttle: `${import.meta.env.BASE_URL}assets/school/school_van.jpg`,
};

export const CORE_FEATURES = [
  {
    index: '01',
    title: 'Affordable School Fees',
    summary:
      'Accessible, transparent termly tuition with practical payment instalments so families across Gulu City can sustain uninterrupted learning.',
    detail: 'Clear fee breakdowns with zero hidden administrative surprises.',
  },
  {
    index: '02',
    title: 'Dedicated Teachers',
    summary:
      'Qualified, patient Ugandan educators who track each child’s reading, writing, numeracy, and daily character development.',
    detail: 'Close teacher-to-pupil guidance from Kindergarten through Primary Seven.',
  },
  {
    index: '03',
    title: 'Conducive Learning Environment',
    summary:
      'Located along the Gulu–Kampala Highway in Layibi Division, opposite Lubaga Kica Tree Nursery Bed near Petrocity Petrol Station—accessible, fenced, and welcoming for both Day and Boarding pupils.',
    detail: 'Orderly brick classrooms, boarding care, open assembly lawn, and supervised play areas.',
  },
  {
    index: '04',
    title: 'Quality Classes for Kids',
    summary:
      'Structured Early Childhood Development in K1–K3 and disciplined Uganda National Curriculum mastery across P.1–P.7 for Day and Boarding learners.',
    detail: 'Balanced daily timetable blending academics, moral values, and co-curricular life.',
  },
];

export const MISSION_VISION = {
  vision: 'A prosperous Uganda with educated and skilled citizens.',
  mission: 'To provide education and skills development through teaching and learning.',
  goals: [
    'To build facilities to enable pupils start, continue and complete pre-primary and primary education.',
    'To identify and recruit people/staff who qualify to serve the school at different levels and positions.',
  ],
  philosophy: 'Working together happily as brothers and sisters.',
  motto: SCHOOL_INFO.motto,
  values: [
    {
      title: 'Faith & Integrity',
      description: 'Guided by our motto, "With God We Can," we instil honesty, respect, and gratitude.',
    },
    {
      title: 'Academic Readiness',
      description: 'Strong early phonics, fluent English, mental mathematics, and scientific curiosity.',
    },
    {
      title: 'Order & Discipline',
      description: 'Neatness in uniform, punctuality at morning assembly, and kindness toward peers.',
    },
    {
      title: 'Partnership with Parents',
      description: 'Open termly academic reporting and approachable administration at our Layibi campus.',
    },
  ],
};

export const NURSERY_CLASSES: ClassLevel[] = [
  {
    code: 'K1',
    name: 'Baby Class (Kindergarten 1)',
    ageRange: '3 – 4 Years',
    focus: 'Gentle socialisation, sensory play, toilet independence, rhymes, and early listening skills.',
    subjects: ['Sound & Picture Recognition', 'Pre-Writing Scribbles & Motor Skills', 'Counting 1–10 Songs', 'Social Habits & Hygiene'],
  },
  {
    code: 'K2',
    name: 'Middle Class (Kindergarten 2)',
    ageRange: '4 – 5 Years',
    focus: 'Letter sounds (phonics), pencil grip mastery, number recognition, and interactive storytelling.',
    subjects: ['Phonics & Letter Formation', 'Number Work (1–30)', 'Creative Drawing & Colouring', 'Oral English & Christian Values'],
  },
  {
    code: 'K3',
    name: 'Top Class (Kindergarten 3)',
    ageRange: '5 – 6 Years',
    focus: 'Reading simple three- and four-letter words, writing full sentences, and smooth transition to Primary One.',
    subjects: ['Reading & Sentence Building', 'Early Addition & Subtraction', 'Environmental Discovery', 'Primary One Readiness'],
  },
];

export const PRIMARY_CLASSES: ClassLevel[] = [
  {
    code: 'P.1 – P.2',
    name: 'Lower Primary Foundation',
    ageRange: '6 – 8 Years',
    focus: 'Thematic Uganda Curriculum building fluent reading, neat handwriting, and confident number operations.',
    subjects: ['Literacy I & II', 'English Language', 'Mathematics', 'Christian / Religious Education', 'News & Creative Arts'],
  },
  {
    code: 'P.3',
    name: 'Primary Three Transition',
    ageRange: '8 – 9 Years',
    focus: 'Bridging thematic literacy into structured subject disciplines with weekly spelling and mental math drills.',
    subjects: ['English Composition & Grammar', 'Mathematics & Word Problems', 'Integrated Science', 'Social Studies (Gulu & Uganda)'],
  },
  {
    code: 'P.4 – P.6',
    name: 'Upper Primary Foundation',
    ageRange: '9 – 12 Years',
    focus: 'Rigorous subject specialisation, continuous assessment testing, debate, and thorough upper-primary preparation.',
    subjects: ['English Language & Literature', 'Mathematics', 'Integrated Science', 'Social Studies (SST)', 'Religious Education & P.E.'],
  },
  {
    code: 'P.7',
    name: 'Primary Seven (Candidate Class)',
    ageRange: '12 – 13 Years',
    focus: 'Focused Uganda National Examinations Board (UNEB) Primary Leaving Examination (PLE) preparation, mock assessments, and secondary school readiness.',
    subjects: ['English Language', 'Mathematics', 'Integrated Science', 'Social Studies & Religious Education', 'PLE Revision & Coaching'],
  },
];

export const STUDENT_SUPPORT = [
  {
    title: 'School Shuttle Transport',
    description:
      'Operated by our branded Double AA City School van with trained supervision along key Layibi and Gulu City pickup corridors.',
    highlights: ['Doorstep & junction pickups', 'Morning arrival before 7:45 AM assembly', 'Afternoon safe drop-off'],
  },
  {
    title: 'Day & Boarding Care',
    description:
      'Flexible Day scholar and Boarding sections for Nursery and Primary pupils, offering safe dormitories, evening prep, and warm pastoral supervision.',
    highlights: ['Safe, supervised boarding section', 'Dedicated matrons and wardens', 'Structured evening study & rest'],
  },
  {
    title: 'Daily Meals & Nutrition',
    description:
      'Warm mid-morning porridge and balanced midday meals prepared hygienically on campus so young learners stay energised.',
    highlights: ['Clean drinking water stations', 'Supervised nursery feeding times', 'Allergy & parent notes respected'],
  },
  {
    title: 'Uniform & Co-Curricular Life',
    description:
      'Smart checkered navy-and-white school uniforms, morning assemblies, athletics, music, dance, and scripture fellowship.',
    highlights: ['Checkered uniforms available at campus', 'Weekly games & athletics on the lawn', 'End-of-term parent open days'],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'assembly',
    src: SCHOOL_IMAGES.assembly,
    alt: 'Double AA City Nursery and Primary School pupils standing in neat uniform lines on the school compound lawn',
    title: 'Morning Compound Assembly',
    caption: 'Pupils in checkered uniforms gathered on our spacious Layibi compound with teachers before classes begin.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'nursery',
    src: SCHOOL_IMAGES.nursery,
    alt: 'Nursery learners seated at wooden desks inside a bright classroom at Double AA City School',
    title: 'Nursery Section (K1 – K3)',
    caption: 'Attentive early-years learners guided closely by dedicated nursery teachers in a bright classroom.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'primary',
    src: SCHOOL_IMAGES.primary,
    alt: 'Primary section pupils writing in exercise books at wooden desks inside Double AA City School',
    title: 'Primary Section (P.1 – P.7)',
    caption: 'Structured primary lessons focused on neat handwriting, literacy, mathematics, and exam readiness.',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'shuttle',
    src: SCHOOL_IMAGES.shuttle,
    alt: 'Double AA City Nursery and Primary School branded white and blue shuttle van',
    title: 'School Shuttle Van',
    caption: 'Our branded school transport vehicle providing reliable daily pickups across Layibi and Gulu City.',
    aspectClass: 'aspect-[16/10]',
  },
];

export const MDD_PILLARS = [
  {
    title: 'Traditional & Creative Dance',
    description:
      'Learners master Ugandan cultural choreography, rhythm, and energetic group formations for school and community celebrations.',
  },
  {
    title: 'Choral Music & Drumming',
    description:
      'Vocal harmony, traditional African drums, and festive choir performances that nurture musical ear and stage poise.',
  },
  {
    title: 'Stage Drama & Expression',
    description:
      'Storytelling, costumed role-play, and expressive speaking that help Nursery and Primary pupils build lasting confidence.',
  },
];

export const MDD_PHOTOS: GalleryPhoto[] = [
  {
    id: 'mdd-cultural-troupe',
    src: `${import.meta.env.BASE_URL}assets/school/mdd_cultural_troupe.jpg`,
    alt: 'Double AA City Nursery and Primary School pupils performing a cultural group dance on the green school lawn',
    title: 'Cultural Dance Troupe',
    caption: 'Pupils performing synchronized cultural dance steps in orange and Ugandan-flag tiered skirts on the school grounds.',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'mdd-solo-dancer',
    src: `${import.meta.env.BASE_URL}assets/school/mdd_solo_dancer.jpg`,
    alt: 'Double AA City pupil performing a solo traditional dance in a vibrant raffia skirt before parents and teachers',
    title: 'Solo Traditional Dance Showcase',
    caption: 'Confident solo performance in traditional raffia attire during a parent and community celebration day.',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'mdd-drama-drumming',
    src: `${import.meta.env.BASE_URL}assets/school/mdd_drama_drumming.jpg`,
    alt: 'Double AA City pupils staging a cultural drama and traditional drumming presentation on campus',
    title: 'Cultural Drama & Drumming',
    caption: 'Pupils accompanied by traditional wooden drums presenting costumed cultural drama on the compound.',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'mdd-choir-presentation',
    src: `${import.meta.env.BASE_URL}assets/school/mdd_choir_performance.jpg`,
    alt: 'Double AA City pupils in crisp white choir attire and red festive caps performing outside the classroom block',
    title: 'Choir & Festive Stage Performance',
    caption: 'Young performers presenting choral songs and recitals in crisp white costumes in front of parents.',
    aspectClass: 'aspect-[16/9]',
  },
];

export const CREATIVE_WEAR = {
  eyebrow: 'Co-Curricular Life · Art & Innovation',
  title: 'Creative Wear',
  description:
    'During school celebrations and talent days, our learners turn imagination into wearable art. Working with everyday and recycled materials—such as layered paper, vibrant wraps, and handcrafted props—pupils showcase originality, craftsmanship, and confidence.',
  highlights: [
    {
      title: 'Everyday & Recycled Materials',
      description: 'Pupils craft expressive outfits and accessories out of folded paper, fabric strips, and reusable items.',
    },
    {
      title: 'Cultural & Patriotic Themes',
      description: 'Designs draw inspiration from East African heritage, bold flag colors, and creative storytelling.',
    },
    {
      title: 'Confidence on the Runway',
      description: 'Learners present their creations proudly before parents, teachers, and fellow pupils.',
    },
  ],
  photo: {
    id: 'creative-wear-showcase',
    src: `${import.meta.env.BASE_URL}assets/school/creative_wear_showcase.jpg`,
    alt: 'Double AA City pupil showcasing a handmade creative wear gown crafted from layered white folded paper, a colorful star-emblem bodice, and a decorated ceremonial staff',
    title: 'Handmade Creative Wear Showcase',
    caption: 'A learner modelling an imaginative creative-wear outfit crafted from layered white paper cones, a colorful star bodice, and a matching decorated staff on the school compound.',
    aspectClass: 'aspect-[3/4]',
  } as GalleryPhoto,
};

export const GAMES_SPORTS_PILLARS = [
  {
    title: 'Track Sprints & Athletics',
    description:
      'Lined grass-track running events that build speed, stamina, healthy competition, and sportsmanship.',
  },
  {
    title: 'Fun Relays & Nursery Games',
    description:
      'Water-cup runs and bottle-filling races designed so even our youngest K1–K3 learners participate joyfully.',
  },
  {
    title: 'Teamwork & Tyre Racing',
    description:
      'Classic Ugandan school sports challenges that strengthen coordination, balance, and cheering house spirit.',
  },
];

export const GAMES_SPORTS_PHOTOS: GalleryPhoto[] = [
  {
    id: 'sports-tyre-race',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0019_e8aca38b.jpg`,
    alt: 'Double AA City pupils racing down a lined grass track rolling rubber tyres with wooden sticks on sports day',
    title: 'Tyre Racing Challenge',
    caption: 'Pupils steering rubber tyres along marked lanes during our lively inter-house sports day competition.',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sports-water-relay',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0011_892f394e.jpg`,
    alt: 'Young Double AA City Nursery learners in checkered uniforms with face paint carrying blue cups of water during a lawn race',
    title: 'Water Cup Relay Race',
    caption: 'Early-years learners laughing and racing carefully across the lawn with cups of water as classmates cheer.',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sports-bottle-filling',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0021_ac74ca9e.jpg`,
    alt: 'Four young Double AA City pupils pouring water from colorful cups into glass bottles during a school sports race',
    title: 'Bottle-Filling Race',
    caption: 'Focused learners testing steady hands and coordination in the popular cup-to-bottle filling event.',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'sports-track-sprint',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0020_eedf5dbe.jpg`,
    alt: 'Double AA City pupils in blue, red, and orange sports shirts sprinting along the lined grass track past white event tents',
    title: 'Track Sprint Races',
    caption: 'Fast-paced running heats on the school compound track watched by parents, teachers, and fellow pupils.',
    aspectClass: 'aspect-[3/2]',
  },
];

export const OUTING_SHOPPING_PILLARS = [
  {
    title: 'Real-World Learning Trips',
    description:
      'Guided supermarket visits help young learners discover everyday products, food groups, counting, and polite public etiquette.',
  },
  {
    title: 'Teacher-Supervised Care',
    description:
      'Every outing is escorted closely by attentive Double AA City teachers from departure to safe return on campus.',
  },
  {
    title: 'Joyful Shared Experiences',
    description:
      'From browsing the dairy and bakery counters to exploring the toy aisle, trips build curiosity, friendship, and lasting memories.',
  },
];

export const OUTING_SHOPPING_PHOTOS: GalleryPhoto[] = [
  {
    id: 'outing-shopping-aisle',
    src: `${import.meta.env.BASE_URL}assets/school/outing_shopping_aisle.jpg`,
    alt: 'Double AA City teachers and pupils smiling together while browsing supermarket shelves during a school outing',
    title: 'Guided Supermarket Tour',
    caption: 'Pupils accompanied by teachers discovering everyday household and personal care items along the shopping aisles.',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'outing-dairy-fridges',
    src: `${import.meta.env.BASE_URL}assets/school/outing_dairy_fridges.jpg`,
    alt: 'Line of smiling Double AA City pupils in checkered uniforms giving thumbs-up beside tall supermarket dairy fridges',
    title: 'Dairy & Cold Drinks Section',
    caption: 'Excited learners posing beside the yoghurt and chilled beverage display cases during our guided shopping trip.',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'outing-toy-section',
    src: `${import.meta.env.BASE_URL}assets/school/outing_toy_section.jpg`,
    alt: 'Double AA City pupils in checkered uniforms exploring plush toys, scooters, and ride-on cars in the toy aisle',
    title: 'Toy Aisle Discovery',
    caption: 'Learners carefully admiring plush teddy bears, ride-on cars, and toys under teacher guidance.',
    aspectClass: 'aspect-[9/16]',
  },
  {
    id: 'outing-bakery-counter',
    src: `${import.meta.env.BASE_URL}assets/school/outing_bakery_counter.jpg`,
    alt: 'Double AA City teacher and pupils looking excitedly at cakes inside a supermarket bakery glass counter',
    title: 'Bakery & Treats Counter',
    caption: 'Pupils gathered with their teacher admiring freshly decorated cakes at the supermarket bakery counter.',
    aspectClass: 'aspect-[16/9]',
  },
];

export const GRADUATION_PILLARS = [
  {
    title: 'Gowns, Sashes & Awards',
    description:
      'Top Class (K3) graduates celebrate in full academic caps, gowns, congratulatory sashes, and keepsake recognition plaques.',
  },
  {
    title: 'Parents & Family Celebration',
    description:
      'Families gather under our campus canopy to cheer, capture memories, and celebrate their children’s transition to P.1.',
  },
  {
    title: 'Ready for Primary One (P.1)',
    description:
      'Graduation honours our Top Class (K3) children who have completed Nursery and are progressing into Primary One (P.1).',
  },
];

export const GRADUATION_PHOTOS: GalleryPhoto[] = [
  {
    id: 'graduation-lineup',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0016_486c7c60.jpg`,
    alt: 'Double AA City Top Class (K3) graduates wearing black caps, blue-trimmed gowns, congratulations sashes, and holding flowers and keepsake plaques alongside school leaders',
    title: 'Top Class (K3) Graduating Line-Up',
    caption: 'Proud Top Class (K3) graduates in caps, gowns, sashes, flowers, and award plaques as they prepare to join Primary One (P.1).',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'graduation-families',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0018_85a4cf6b.jpg`,
    alt: 'Top Class (K3) graduating pupils in caps, gowns, and congratulations sashes seated in front of parents and relatives under the canopy tent',
    title: 'Parents & Community Ceremony',
    caption: 'Top Class (K3) graduates seated together as proud parents, guardians, and teachers celebrate their step into P.1.',
    aspectClass: 'aspect-[16/9]',
  },
];

export const DEAR_DAY = {
  eyebrow: 'Reading Culture · Literacy Spotlight',
  title: 'D.E.A.R. Day — Drop Everything And Read',
  description:
    'At Double AA City, reading is part of everyday life. On D.E.A.R. Day, pupils pause their regular routine to pick up storybooks and discover the joy of reading together outside our classrooms.',
  quote: '“Reading is part of my life.”',
  photo: {
    id: 'dear-day-reading',
    src: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20270102-WA0010_61700660.jpg`,
    alt: 'Four Double AA City pupils in school uniform reading storybooks together beside the D.E.A.R. Day poster reading Drop Everything And Read and the With God We Can wall sign',
    title: 'D.E.A.R. Day Reading Circle',
    caption: 'Learners enjoying storybooks beneath our “Drop Everything And Read” chart and “With God We Can” motto sign.',
    aspectClass: 'aspect-[2/3]',
  } as GalleryPhoto,
};

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Enquire or Apply Online',
    description: 'Call +256 393 101 711 / +256 773 348 059 / +256 753 029 948, visit our Layibi Division campus, or submit the registration form below.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which classes and sections are open for registration?',
    answer:
      'Double AA City is a Day and Boarding Nursery and Primary School. Registration is open across the Nursery Section (K1 Baby Class, K2 Middle Class, and K3 Top Class) and the Primary Section (P.1 through P.7).',
  },
  {
    question: 'Where exactly is Double AA City School located in Gulu City?',
    answer:
      'We are located along the Gulu to Kampala Highway in Layibi Division, opposite Lubaga Kica Tree Nursery Bed, near Petrocity Petrol Station.',
  },
  {
    question: 'Does the school offer both Day and Boarding sections as well as transport?',
    answer:
      'Yes. Parents can enrol children in either the Day or Boarding section. For Day scholars, Double AA City operates a branded school shuttle van covering Layibi and surrounding Gulu City neighbourhoods.',
  },
  {
    question: 'How affordable are the school fees and can parents pay in instalments?',
    answer:
      'One of our core commitments is keeping school fees affordable for families. Parents receive an official termly fee slip at the school office and can arrange structured instalments with the Bursar.',
  },
  {
    question: 'What items should we bring when coming to register a child?',
    answer:
      'Please bring the previous school’s terminal report card for Primary transfers (P.2–P.7) along with a parent or guardian national ID and active phone contact.',
  },
];
