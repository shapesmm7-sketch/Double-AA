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

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Enquire or Apply Online',
    description: 'Call +256 773 348 059 / +256 753 029 948, visit our Layibi Division campus, or submit the registration form below.',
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
