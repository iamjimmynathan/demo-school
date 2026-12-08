export const IMAGES = {
  campusHero: '/src/assets/images/hero_northstar_campus_1796743043125.jpg',
  headPortrait: '/src/assets/images/head_of_school_portrait_1796743042930.jpg',
  scienceLab: '/src/assets/images/academics_science_lab_1796743043873.jpg',
  earlyPrimary: '/src/assets/images/academics_early_primary_1796743043638.jpg',
  libraryAtrium: '/src/assets/images/campus_library_atrium_1796743043243.jpg',
  artsConservatory: '/src/assets/images/school_arts_conservatory_1796743044215.jpg',
} as const;

export const CONTACT_PLACEHOLDERS = {
  emailLabel: '[School Email Placeholder]',
  emailValue: 'admissions@northstar-academy-demo.example',
  generalEmailValue: 'office@northstar-academy-demo.example',
  phoneLabel: '[Telephone Placeholder]',
  phoneValue: '+00 (0) 000 000 0000',
  admissionsPhoneValue: '+00 (0) 000 000 0001',
  addressLabel: '[Campus Address Placeholder]',
  addressLines: [
    'Northstar Campus Way, Academic Quarter [Placeholder Street]',
    'Plot 14, Education District [City & Postal Code Placeholder]',
    '[Country Placeholder]',
  ],
  officeHours: [
    { days: 'Monday – Friday', hours: '07:45 – 16:30' },
    { days: 'Admissions Office', hours: '08:30 – 16:00' },
    { days: 'Saturday Campus Tours', hours: '09:30 – 12:30 (By Appointment)' },
    { days: 'Sunday & Public Holidays', hours: 'Closed' },
  ],
  socials: [
    { name: 'LinkedIn', handle: '@northstar-academy-placeholder' },
    { name: 'Instagram', handle: '@northstar.academy.placeholder' },
    { name: 'YouTube', handle: 'Northstar Campus Showcase Placeholder' },
  ],
};

export interface AcademicProgramme {
  id: string;
  index: string;
  title: string;
  ages: string;
  grades: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  curriculumPillars: { label: string; detail: string }[];
}

export const ACADEMIC_PROGRAMMES: AcademicProgramme[] = [
  {
    id: 'early-years',
    index: '01',
    title: 'Early Years',
    ages: 'Ages 3–5',
    grades: 'Pre-Kindergarten & Reception',
    summary:
      'Play-led inquiry, early numeracy, bilingual storytelling, and sensory discovery inside sunlit birch classrooms.',
    description:
      'Our Early Years division nurtures natural curiosity within a calm, structured environment. Young learners develop foundational language, social confidence, fine motor coordination, and early mathematical reasoning through guided play, outdoor garden exploration, and purposeful classroom routines.',
    image: IMAGES.earlyPrimary,
    imageAlt: 'Young learners collaborating with wooden educational materials in a sunlit Early Years classroom',
    highlights: [
      'Low educator-to-child ratio (1:6) for attentive individual care',
      'Daily phonics, bilingual story circles, and music movement',
      'Outdoor sensory courtyard and botanical discovery beds',
      'Gentle transition readiness for Primary schooling',
    ],
    curriculumPillars: [
      { label: 'Language & Literacy', detail: 'Phonemic awareness, expressive dialogue, and illustrated storytelling' },
      { label: 'Early Numeracy', detail: 'Tactile pattern recognition, spatial reasoning, and sorting' },
      { label: 'Personal & Social', detail: 'Empathy, cooperative play, and independent self-care habits' },
    ],
  },
  {
    id: 'primary-education',
    index: '02',
    title: 'Primary Education',
    ages: 'Ages 6–11',
    grades: 'Years 1–6',
    summary:
      'Rigorous literacy and mathematics paired with inquiry-based humanities, studio arts, and modern languages.',
    description:
      'Primary Education at Northstar builds strong academic habits while preserving the joy of discovery. Students master analytical reading, clear composition, and conceptual mathematics alongside hands-on science investigations, world history, digital literacy, and ensemble music.',
    image: IMAGES.campusHero,
    imageAlt: 'Northstar International Academy sunlit campus quad where primary and senior buildings meet',
    highlights: [
      'Structured mastery in English literacy, writing, and conceptual mathematics',
      'Dedicated laboratory introductions and environmental studies',
      'Weekly visual arts, choral music, and swimming or court sports',
      'Small seminar groups encouraging every student to speak with poise',
    ],
    curriculumPillars: [
      { label: 'Core Humanities', detail: 'Literature, world geography, civic history, and ethical debate' },
      { label: 'STEM Foundations', detail: 'Problem-solving maths, applied coding, and natural sciences' },
      { label: 'Global Languages', detail: 'Structured conversational and written second-language study' },
    ],
  },
  {
    id: 'secondary-education',
    index: '03',
    title: 'Secondary Education',
    ages: 'Ages 12–18',
    grades: 'Years 7–13',
    summary:
      'Scholarly seminar learning, advanced laboratory sciences, humanities research, and university preparation.',
    description:
      'Our Secondary School prepares adolescents for global universities and principled leadership. Through seminar-style discussions, independent research essays, advanced STEM laboratories, and dedicated academic advising, students develop intellectual discipline and the confidence to articulate original ideas.',
    image: IMAGES.scienceLab,
    imageAlt: 'Secondary students conducting microscopy and robotics experiments in an oak-benched science laboratory',
    highlights: [
      'Honours pathways across Pure Sciences, Mathematics, and Literature',
      'Dedicated Robotics, Physics, Chemistry, and Life Sciences laboratories',
      'Senior Research Thesis and Socratic humanities seminars',
      'Individualised university and career guidance from Year 10 onward',
    ],
    curriculumPillars: [
      { label: 'Sciences & Engineering', detail: 'Experimental biology, chemistry, physics, and applied robotics' },
      { label: 'Literature & Philosophy', detail: 'Critical textual analysis, rhetoric, and global perspectives' },
      { label: 'Economics & Mathematics', detail: 'Calculus, statistical modelling, and macro-economic inquiry' },
    ],
  },
  {
    id: 'extracurricular-learning',
    index: '04',
    title: 'Extracurricular Learning',
    ages: 'All Divisions',
    grades: 'Afternoon & Weekend Clubs',
    summary:
      'Chamber orchestra, fine arts conservatory, debate union, robotics engineering, and competitive campus athletics.',
    description:
      'Education at Northstar extends well beyond classroom walls. Every week, students pursue depth across more than thirty faculty-mentored societies—ranging from chamber strings and oil painting to international Model United Nations, robotics engineering, and house athletics.',
    image: IMAGES.artsConservatory,
    imageAlt: 'Students painting at wooden easels and rehearsing string instruments in the arts conservatory',
    highlights: [
      'Fine Arts Studio, Ceramics Workshop, and Chamber Music Ensemble',
      'Parliamentary Debate Union and Model United Nations delegation',
      'Competitive Football, Athletics Track, Swimming, and Tennis squads',
      'Community Service Leadership and Environmental Stewardship Guild',
    ],
    curriculumPillars: [
      { label: 'Performing & Visual Arts', detail: 'Instrumental tuition, theatre production, and studio portfolio work' },
      { label: 'Civic & Academic Clubs', detail: 'Debate, literary journal editing, chess, and robotics competitions' },
      { label: 'Physical Culture', detail: 'Team sportsmanship, outdoor expeditions, and lifelong fitness' },
    ],
  },
];

export const WHY_NORTHSTAR = [
  {
    number: '01',
    title: 'Academic Rigour with Warmth',
    description:
      'High scholarly expectations balanced by attentive faculty mentorship and seminar sizes capped at sixteen students.',
  },
  {
    number: '02',
    title: 'Global Perspective & Languages',
    description:
      'A multicultural community where comparative world history, multilingual fluency, and civic empathy shape daily learning.',
  },
  {
    number: '03',
    title: 'Purpose-Built Campus Architecture',
    description:
      'Daylit oak laboratories, a double-height research library, fine arts studios, and landscaped courtyards built for focus.',
  },
  {
    number: '04',
    title: 'Character & Quiet Confidence',
    description:
      'Structured habits of personal integrity, articulate public speaking, and service to the wider community.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Academic Excellence',
    description:
      'Pursuing depth, precision, and intellectual honesty across every discipline from early literacy to senior thesis research.',
  },
  {
    index: '02',
    title: 'Innovation',
    description:
      'Combining timeless classical reasoning with modern scientific inquiry, engineering design, and responsible digital fluency.',
  },
  {
    index: '03',
    title: 'Discipline',
    description:
      'Cultivating self-mastery, thoughtful preparation, punctuality, and respect for shared scholarly spaces.',
  },
  {
    index: '04',
    title: 'Creativity',
    description:
      'Treating artistic expression, musical craft, and original problem-solving as essential pillars of a complete education.',
  },
  {
    index: '05',
    title: 'Confidence',
    description:
      'Encouraging every student to reason clearly, ask courageous questions, and communicate with poise.',
  },
  {
    index: '06',
    title: 'Global Perspective',
    description:
      'Preparing young citizens to collaborate thoughtfully across cultures, languages, and international traditions.',
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Dr. Eleanor Vance',
    role: 'Head of School (Sample Profile)',
    bio: 'Leads Northstar International Academy’s academic vision, faculty development, and school-wide ethos of thoughtful scholarship and pastoral care.',
    portrait: IMAGES.headPortrait,
    focus: 'Educational Leadership & Curriculum Strategy',
  },
  {
    name: 'Mr. Julian Mercer',
    role: 'Director of Academic Affairs (Sample Profile)',
    bio: 'Oversees curriculum coherence from Early Years through Secondary Honours, ensuring seamless progression and seminar-led instruction.',
    portrait: null,
    initials: 'JM',
    focus: 'Curriculum Standards & University Guidance',
  },
  {
    name: 'Ms. Nadia Okafor',
    role: 'Director of Student Life & Admissions (Sample Profile)',
    bio: 'Guides prospective families through the admissions journey while championing student wellbeing, house culture, and co-curricular clubs.',
    portrait: null,
    initials: 'NO',
    focus: 'Pastoral Wellbeing & Family Partnerships',
  },
];

export const FICTIONAL_HISTORY = [
  {
    phase: 'Founding Concept',
    year: 'Year 1 (Concept Narrative)',
    title: 'Establishing a Modern International Tradition',
    description:
      'Conceived as an independent academy uniting classical liberal arts standards with contemporary science laboratories and warm pastoral care.',
  },
  {
    phase: 'Campus Expansion',
    year: 'Phase II (Concept Narrative)',
    title: 'The Library Atrium & Science Wing',
    description:
      'Introduction of the double-height oak library commons, dedicated robotics and microscopy labs, and the central landscaped courtyard.',
  },
  {
    phase: 'Arts & Athletics',
    year: 'Phase III (Concept Narrative)',
    title: 'Conservatory Studios & Sports Commons',
    description:
      'Completion of sky-lit visual arts workshops, acoustic rehearsal rooms, and multi-discipline outdoor athletic grounds for whole-child growth.',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Online Enquiry & Prospectus',
    description:
      'Submit an initial admissions enquiry to receive the digital prospectus and connect with an Admissions Advisor.',
  },
  {
    step: '02',
    title: 'Campus Tour & Conversation',
    description:
      'Visit Northstar’s classrooms, library, and laboratories in person or arrange a guided virtual walkthrough.',
  },
  {
    step: '03',
    title: 'Student Discovery & Assessment',
    description:
      'Age-appropriate play observation for Early Years, or friendly literacy, numeracy, and interview sessions for Primary & Secondary.',
  },
  {
    step: '04',
    title: 'Offer & Family Onboarding',
    description:
      'Successful applicants receive a formal placement invitation along with uniform, house placement, and orientation guides.',
  },
];

export const REQUIRED_DOCUMENTS = [
  {
    id: 'birth-cert',
    title: 'Student Birth Certificate or Passport Copy',
    note: 'Used to verify age placement across Early Years, Primary, and Secondary divisions.',
  },
  {
    id: 'school-reports',
    title: 'Academic Transcripts (Past Two Academic Years)',
    note: 'Required for applicants entering Year 2 through Year 13.',
  },
  {
    id: 'immunisation',
    title: 'Medical & Immunisation Summary',
    note: 'Supports student health readiness and campus nurse records prior to entry.',
  },
  {
    id: 'passport-photos',
    title: 'Two Recent Student Portrait Photographs',
    note: 'Standard studio or clear school-uniform portrait format.',
  },
  {
    id: 'reference',
    title: 'Confidential Educator Reference (Optional / Secondary)',
    note: 'A brief academic and character note from the applicant’s current school.',
  },
];

export const ADMISSIONS_FAQS = [
  {
    question: 'When should families submit an admission enquiry?',
    answer:
      'In this demonstration framework, families are encouraged to enquire two to three terms ahead of their intended September or January start date. Mid-year placements are typically considered subject to seminar availability.',
  },
  {
    question: 'What is the typical class size across Northstar divisions?',
    answer:
      'Early Years groups maintain a 1:6 educator ratio with up to 14 children per room. Primary and Secondary classes are designed around 14 to 16 students per seminar so every learner receives attentive feedback.',
  },
  {
    question: 'Is prior bilingual fluency required for admission?',
    answer:
      'No prior second-language fluency is required for Early Years or lower Primary entry. Our language department provides structured foundational and accelerated tracks for incoming students.',
  },
  {
    question: 'Does this website submit real student applications?',
    answer:
      'No. Northstar International Academy is a fictional concept website designed and developed by Quoll Digital Solutions. All forms operate locally as interactive demonstrations and do not transmit or store real student records.',
  },
  {
    question: 'Are campus tours available for prospective families?',
    answer:
      'Yes. In a live school deployment, private morning campus tours and Saturday open mornings are scheduled directly through the Admissions Office.',
  },
];

export interface GalleryItem {
  id: string;
  category: 'Classrooms' | 'Science Labs' | 'Library' | 'Arts & Creativity' | 'Sports' | 'Campus & Activities';
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  specLabel: string;
  specDetail: string;
}

export const SCHOOL_LIFE_ITEMS: GalleryItem[] = [
  {
    id: 'quad-campus',
    category: 'Campus & Activities',
    title: 'The Central Limestone Quad',
    subtitle: 'Heart of Campus Life',
    description:
      'Students gather across manicured lawns, stone walkways, and the glass atrium between morning assemblies and afternoon seminars.',
    image: IMAGES.campusHero,
    imageAlt: 'Northstar International Academy campus courtyard with limestone buildings and students walking',
    specLabel: 'Campus Commons',
    specDetail: 'Pedestrian-only academic quadrangle surrounded by shaded oaks',
  },
  {
    id: 'early-classroom',
    category: 'Classrooms',
    title: 'Sunlit Discovery Classrooms',
    subtitle: 'Early Years & Primary Learning',
    description:
      'Acoustic birch furniture, tactile learning stations, and dedicated reading alcoves create calm, joyful focus.',
    image: IMAGES.earlyPrimary,
    imageAlt: 'Sunlit Primary and Early Years classroom with wooden learning tables and bookshelves',
    specLabel: 'Learning Spaces',
    specDetail: 'Natural daylighting with 14–16 seat seminar tables',
  },
  {
    id: 'science-robotics',
    category: 'Science Labs',
    title: 'Science & Robotics Laboratories',
    subtitle: 'Experimental Inquiry',
    description:
      'Equipped with optical microscopes, analytical glassware, chemistry fume stations, and robotics prototyping benches.',
    image: IMAGES.scienceLab,
    imageAlt: 'High school students conducting experiments in the Northstar science and robotics laboratory',
    specLabel: 'STEM Wing',
    specDetail: 'Dedicated Biology, Chemistry, Physics, and Robotics labs',
  },
  {
    id: 'library-commons',
    category: 'Library',
    title: 'The Northstar Library Atrium',
    subtitle: 'Quiet Research & Study',
    description:
      'A double-height oak reading room housing curated print collections, quiet study tables, brass reading lamps, and seminar mezzanines.',
    image: IMAGES.libraryAtrium,
    imageAlt: 'Double-height oak academy library with students reading under warm brass lamps',
    specLabel: 'Research Commons',
    specDetail: 'Print archive, silent reading gallery, and seminar alcoves',
  },
  {
    id: 'arts-conservatory',
    category: 'Arts & Creativity',
    title: 'Fine Arts & Music Conservatory',
    subtitle: 'Studio Painting & Chamber Strings',
    description:
      'North-facing skylight studios for oil painting and sculpture alongside acoustic rehearsal rooms for strings and ensemble music.',
    image: IMAGES.artsConservatory,
    imageAlt: 'Students painting at easels and practicing violins in a sunlit studio',
    specLabel: 'Creative Wing',
    specDetail: 'Visual arts studio, ceramics kiln, and ensemble rooms',
  },
  {
    id: 'athletics-complex',
    category: 'Sports',
    title: 'Athletics Track & House Sports',
    subtitle: 'Physical Culture & Teamwork',
    description:
      'All-weather 400-metre running track, regulation grass pitches, indoor court pavilion, and house tournaments held each term.',
    specLabel: 'Athletic Grounds',
    specDetail: 'Track & field, football pitches, tennis courts, and indoor pavilion',
  },
  {
    id: 'student-societies',
    category: 'Campus & Activities',
    title: 'Debate Union & Leadership Societies',
    subtitle: 'Student Activities',
    description:
      'Over thirty weekly co-curricular clubs spanning parliamentary debate, robotics engineering, botanical gardening, and student journalism.',
    specLabel: 'Student Guilds',
    specDetail: 'Faculty-mentored afternoon clubs across all age divisions',
  },
];

export interface NewsArticle {
  id: string;
  category: 'Academic' | 'Campus' | 'Arts & Sports' | 'Announcements';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  eventMeta?: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'annual-science-symposium',
    category: 'Academic',
    date: '18 November 2026',
    readTime: '3 min read · Demonstration Content',
    title: 'Senior Students Present Independent Findings at the Autumn STEM Symposium',
    excerpt:
      'Year 11 and Year 12 scholars demonstrated water-filtration prototypes, microscopy studies, and autonomous robotics projects in the Science Wing.',
    image: IMAGES.scienceLab,
    imageAlt: 'Students presenting science and robotics work in the oak-benched laboratory',
    eventMeta: 'Sample Academic Showcase · Science & Robotics Wing',
    body: [
      'During this illustrative Autumn STEM Symposium, Upper Secondary teams presented six-week experimental investigations to faculty mentors, visiting educators, and fellow students.',
      'Projects ranged from biodegradable polymer testing and solar-assisted micro-irrigation sensors to comparative optical microscopy of local botanical specimens.',
      'Note: This article is sample demonstration content created by Quoll Digital Solutions to illustrate how an academy editorial and newsroom section operates.',
    ],
  },
  {
    id: 'winter-chamber-concert',
    category: 'Arts & Sports',
    date: '04 December 2026',
    readTime: '2 min read · Demonstration Content',
    title: 'Winter Conservatory Evening & Student Fine Arts Exhibition Announced',
    excerpt:
      'An evening celebrating chamber string ensembles, choral repertoire, and oil-on-canvas portfolios curated across Primary and Secondary studios.',
    image: IMAGES.artsConservatory,
    imageAlt: 'Students rehearsing strings and painting in the sunlit conservatory studio',
    eventMeta: 'Sample Cultural Calendar · 18:00 Conservatory Hall',
    body: [
      'Families and guests are invited in this sample event notice to experience an evening of acoustic chamber performances paired with an open gallery walk of student paintings and charcoal studies.',
      'Student curators from Year 9 and Year 10 will introduce works inspired by architectural light and classical landscape composition.',
      'Note: All dates, programmes, and event notices on this page serve as demonstration material for prospective school clients.',
    ],
  },
  {
    id: 'library-reading-fellowship',
    category: 'Campus',
    date: '12 October 2026',
    readTime: '3 min read · Demonstration Content',
    title: 'Expanding the Library Atrium Quiet Study Commons & World Literature Archive',
    excerpt:
      'New mezzanine reading tables and multilingual literature collections support independent research and senior seminar preparation.',
    image: IMAGES.libraryAtrium,
    imageAlt: 'Interior of the double-height Northstar Library Atrium with warm lamps',
    eventMeta: 'Sample Campus Feature · Central Library Atrium',
    body: [
      'The Library Atrium serves as the quiet intellectual heart of Northstar International Academy, offering dedicated spaces for primary story circles as well as silent upper-school research.',
      'Additions to this year’s concept catalogue include bilingual reference editions, historical cartography folios, and extended afternoon study hours supervised by library fellows.',
      'Note: This story is demonstration copy showcasing responsive card layouts and modal reading experiences.',
    ],
  },
  {
    id: 'spring-admissions-open-morning',
    category: 'Announcements',
    date: '22 January 2027',
    readTime: '2 min read · Demonstration Content',
    title: 'Prospective Family Open Morning & Guided Campus Tours Schedule',
    excerpt:
      'Prospective parents may preview Early Years classrooms, meet division heads, and explore the admissions timeline during our concept open morning.',
    image: IMAGES.campusHero,
    imageAlt: 'Northstar International Academy sunlit campus quad and main limestone building',
    eventMeta: 'Sample Admissions Event · 09:00 – 12:00 Main Quad',
    body: [
      'Open Mornings provide prospective families with an authentic glimpse into daily classroom rhythm, student seminar discussions, and faculty mentorship.',
      'Visitors tour the Early Years birch classrooms, the Science Wing, and the Library Atrium before joining an informal Q&A with the Head of School and Admissions Advisors.',
      'Note: Use the Admissions Enquiry Form on the Admissions page to test the interactive demonstration workflow.',
    ],
  },
];
