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

export interface TermSchedule {
  term: string;
  period: string;
  highlights: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SCHOOL_INFO = {
  shortName: 'Double AA City School',
  fullName: 'Double AA City Nursery and Primary School',
  motto: 'With God We Can',
  academicYear: '2026',
  registrationStatus: 'Registration in Progress for 2026 Academic Year',
  addressLine1: 'Gulu City, Layibi, Mathew Otukene Road',
  addressLine2: '100m off the Kampala Highway',
  district: 'Gulu City, Northern Uganda',
  phones: [
    {display: '+256 782 546 781', href: 'tel:+256782546781'},
    {display: '+256 753 029 948', href: 'tel:+256753029948'},
  ],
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
      'Set 100 metres off the Kampala Highway on Mathew Otukene Road in Layibi—quiet, fenced, green, and free from highway disruption.',
    detail: 'Orderly brick classrooms, open assembly lawn, and supervised play areas.',
  },
  {
    index: '04',
    title: 'Quality Classes for Kids',
    summary:
      'Structured Early Childhood Development in K1–K3 and disciplined Uganda National Curriculum mastery across P.1–P.7.',
    detail: 'Balanced daily timetable blending academics, moral values, and co-curricular life.',
  },
];

export const MISSION_VISION = {
  mission:
    'To nurture disciplined, God-fearing, and academically confident learners through dedicated teaching, affordable quality education, and a safe school community in Gulu City.',
  vision:
    'To be a leading nursery and primary institution in Northern Uganda recognised for strong foundational literacy, moral integrity, and holistic child development.',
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
    description: 'Call +256 782 546 781 / +256 753 029 948, visit our Layibi office, or submit the 2026 registration form below.',
  },
  {
    step: '02',
    title: 'Child Placement Check',
    description: 'Brief, friendly readiness conversation for K1–K3 or a short English & Math placement check for P.1–P.7.',
  },
  {
    step: '03',
    title: 'Submit Documents',
    description: 'Bring 2 passport photographs, birth certificate or immunisation card (Nursery), and last report card (Primary transfers).',
  },
  {
    step: '04',
    title: 'Confirm Seat & Uniform',
    description: 'Receive your official 2026 admission slip, termly fee card, uniform fitting, and optional shuttle route assignment.',
  },
];

export const DAILY_ROUTINE = [
  {time: '07:30 – 08:00', activity: 'Arrival, shuttle drop-off & morning compound assembly'},
  {time: '08:00 – 10:30', activity: 'Core Literacy, Phonics & Mathematics lessons'},
  {time: '10:30 – 11:00', activity: 'Mid-morning break & warm nutritious porridge'},
  {time: '11:00 – 13:00', activity: 'Science, Social Studies, Creative Arts & guided reading'},
  {time: '13:00 – 14:00', activity: 'Lunch & supervised rest (Nursery afternoon nap for K1–K2)'},
  {time: '14:00 – 15:45', activity: 'Remedial coaching, games, Music/Dance & homework prep'},
  {time: '16:00', activity: 'Afternoon prayers, parent pickup & school shuttle departure'},
];

export const TERM_CALENDAR_2026: TermSchedule[] = [
  {
    term: 'Term I · 2026',
    period: 'February – May 2026',
    highlights: 'New pupil orientation, baseline assessments, mid-term parent consultations & Term I examinations.',
  },
  {
    term: 'Term II · 2026',
    period: 'May – August 2026',
    highlights: 'Sports & athletics day on the Layibi grounds, reading competitions & mid-year academic reports.',
  },
  {
    term: 'Term III · 2026',
    period: 'September – December 2026',
    highlights: 'K3 graduation ceremony, Primary Leaving Examinations (P.7), promotion examinations for P.1–P.6 & annual thanksgiving assembly.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which classes are open for 2026 registration?',
    answer:
      'Registration is open across both sections: the Nursery Section (K1 Baby Class, K2 Middle Class, and K3 Top Class) and the Primary Section (P.1 through P.7).',
  },
  {
    question: 'Where exactly is Double AA City School located in Gulu City?',
    answer:
      'We are located in Gulu City, Layibi Division, along Mathew Otukene Road—just 100 metres off the Kampala Highway, making drop-offs quick and safe away from main-road traffic.',
  },
  {
    question: 'Does the school provide transport for pupils?',
    answer:
      'Yes. Double AA City Nursery and Primary School operates a branded school shuttle van covering Layibi and surrounding Gulu City neighbourhoods. You can request route availability during registration.',
  },
  {
    question: 'How affordable are the school fees and can parents pay in instalments?',
    answer:
      'One of our core commitments is keeping school fees affordable for families. Parents receive an official termly fee slip at the school office and can arrange structured instalments with the Bursar.',
  },
  {
    question: 'What items should we bring when coming to register a child?',
    answer:
      'Please bring two recent passport photos of the child, a copy of the birth certificate or immunisation card (for Nursery), and the previous school’s terminal report card for Primary transfers (P.2–P.7).',
  },
];
