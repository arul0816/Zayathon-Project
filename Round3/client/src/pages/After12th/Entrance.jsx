import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

// Define entrance exam categories
const examCategories = [
  {
    name: 'Medical',
    icon: 'MD',
    bg: 'from-green-50 via-green-100 to-green-200',
    exams: ['NEET-UG', 'AIIMS Nursing', 'JIPMER Nursing']
  },
  {
    name: 'Engineering',
    icon: 'EN',
    bg: 'from-blue-50 via-blue-100 to-blue-200',
    exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE', 'SRMJEEE', 'MHT-CET', 'KCET', 'WBJEE']
  },
  {
    name: 'Science',
    icon: 'SC',
    bg: 'from-purple-50 via-purple-100 to-purple-200',
    exams: ['CUET-UG', 'IISER Aptitude Test', 'NEST', 'ISI Admission Test']
  },
  {
    name: 'Arts & Humanities',
    icon: 'AH',
    bg: 'from-pink-50 via-pink-100 to-pink-200',
    exams: ['CUET-UG Arts', 'TISS BAT', 'BHU UET', 'JNU Entrance']
  },
  {
    name: 'Management',
    icon: 'MG',
    bg: 'from-orange-50 via-orange-100 to-orange-200',
    exams: ['IPMAT', 'JIPMAT', 'NPAT', 'SET', 'CUET-UG BBA']
  },
  {
    name: 'Hotel Management',
    icon: 'HM',
    bg: 'from-yellow-50 via-yellow-100 to-yellow-200',
    exams: ['NCHM JEE', 'IIHM eCHAT', 'Christ University Test']
  },
  {
    name: 'Law',
    icon: 'LW',
    bg: 'from-red-50 via-red-100 to-red-200',
    exams: ['CLAT', 'AILET', 'LSAT India', 'MH CET Law']
  },
  {
    name: 'Design',
    icon: 'DS',
    bg: 'from-indigo-50 via-indigo-100 to-indigo-200',
    exams: ['UCEED', 'NID DAT', 'NIFT', 'CEED']
  },
  {
    name: 'Polytechnic',
    icon: 'PT',
    bg: 'from-teal-50 via-teal-100 to-teal-200',
    exams: ['JEECUP', 'AP POLYCET', 'TS POLYCET', 'Delhi CET', 'JEXPO']
  },
  {
    name: 'Defense',
    icon: 'DF',
    bg: 'from-slate-100 via-slate-200 to-slate-300',
    exams: ['NDA', 'CDS', 'AFCAT', 'Indian Navy SSR/AA', 'Indian Navy MR', 'Indian Coast Guard', 'Agniveer Army', 'Agniveer Navy', 'Agniveer Air Force']
  },
  {
    name: 'Government',
    icon: 'GV',
    bg: 'from-amber-50 via-amber-100 to-amber-200',
    exams: ['UPSC CSE', 'SSC CGL', 'SSC CHSL', 'SSC MTS', 'IBPS PO', 'IBPS Clerk', 'RRB NTPC', 'RRB Group D', 'State PSC']
  }
];

// Exam details with links and phases
const examDetails = {
  // Medical
  'NEET-UG': {
    fullName: 'National Eligibility cum Entrance Test',
    desc: 'For MBBS, BDS, AYUSH, Veterinary & Nursing admissions across India',
    link: 'https://neet.nta.nic.in/',
    seats: '1.1L+ MBBS seats',
    difficulty: 'Very High',
    eligibility: '10+2 with PCB, Min 50% marks, Age 17-25 years',
    examPattern: 'Offline (Pen & Paper)',
    phases: [
      {
        name: 'Phase 1: Registration & Application',
        details: 'Online registration on NTA portal, Upload documents, Pay application fee (Rs. 1700 General)',
        duration: '1-2 months before exam'
      },
      {
        name: 'Phase 2: NEET UG Examination',
        details: '200 MCQs (Physics-45, Chemistry-45, Biology-90), 720 marks total, 3 hours 20 minutes duration',
        duration: 'Single day exam (May)'
      },
      {
        name: 'Phase 3: Result & Counselling',
        details: 'AIQ Counselling by MCC, State Quota by State Authorities, Document verification & seat allotment',
        duration: '2-3 months after result'
      }
    ]
  },
  'AIIMS Nursing': {
    fullName: 'AIIMS Nursing Entrance Exam',
    desc: 'B.Sc Nursing admission at AIIMS institutes across India',
    link: 'https://aiimsexams.ac.in/',
    seats: '3000+ seats',
    difficulty: 'High',
    eligibility: '10+2 with PCB, Min 55% marks, Age 17-25 years',
    examPattern: 'Computer Based Test (CBT)',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Register on AIIMS portal, Fill application form, Upload photograph & signature',
        duration: '1 month window'
      },
      {
        name: 'Phase 2: Entrance Examination',
        details: '100 MCQs from Physics, Chemistry, Biology & General Knowledge, 90 minutes duration',
        duration: 'Single day exam'
      },
      {
        name: 'Phase 3: Counselling & Admission',
        details: 'Online counselling, Choice filling, Seat allotment based on rank & preference',
        duration: '1 month after result'
      }
    ]
  },
  'JIPMER Nursing': {
    fullName: 'JIPMER Nursing Entrance',
    desc: 'Nursing programs at JIPMER Puducherry and Karaikal',
    link: 'https://jipmer.edu.in/',
    seats: '200+ seats',
    difficulty: 'High',
    eligibility: '10+2 with PCB, Min 50% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online application, Document upload, Fee payment',
        duration: '3-4 weeks'
      },
      {
        name: 'Phase 2: Written Test',
        details: 'MCQs from Physics, Chemistry, Biology, English',
        duration: 'Single day'
      },
      {
        name: 'Phase 3: Admission',
        details: 'Merit list, Document verification, Seat allotment',
        duration: '2-3 weeks'
      }
    ]
  },

  // Engineering
  'JEE Main': {
    fullName: 'Joint Entrance Examination Main',
    desc: 'For NITs, IIITs, GFTIs & gateway to JEE Advanced for IIT admission',
    link: 'https://jeemain.nta.nic.in/',
    seats: '50K+ in NITs/IIITs',
    difficulty: 'High',
    eligibility: '10+2 with PCM, No age limit, Can attempt 3 consecutive years',
    examPattern: 'Computer Based Test (CBT)',
    phases: [
      {
        name: 'Phase 1: January Session',
        details: 'Paper 1 (B.E./B.Tech): 90 MCQs, 300 marks, 3 hours. Physics, Chemistry, Mathematics',
        duration: 'January (4-5 days window)'
      },
      {
        name: 'Phase 2: April Session',
        details: 'Second attempt to improve score, Best of two scores considered for ranking',
        duration: 'April (4-5 days window)'
      },
      {
        name: 'Phase 3: JoSAA Counselling',
        details: '6 rounds of counselling for NITs, IIITs, GFTIs. Online choice filling & seat allotment',
        duration: 'June-July (6-8 weeks)'
      }
    ]
  },
  'JEE Advanced': {
    fullName: 'Joint Entrance Examination Advanced',
    desc: 'For admission to all 23 IITs - Most prestigious engineering entrance',
    link: 'https://jeeadv.ac.in/',
    seats: '17K+ IIT seats',
    difficulty: 'Very High',
    eligibility: 'Top 2.5 lakh JEE Main qualifiers, Age below 25, Max 2 attempts',
    examPattern: 'Computer Based Test (CBT)',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Only JEE Main top 2.5 lakh can register, Foreign nationals can directly apply',
        duration: '2 weeks after JEE Main result'
      },
      {
        name: 'Phase 2: Paper 1 Examination',
        details: 'Physics, Chemistry, Mathematics - MCQs & Numerical. Duration: 3 hours',
        duration: 'Morning session (9 AM - 12 PM)'
      },
      {
        name: 'Phase 3: Paper 2 Examination',
        details: 'Same pattern as Paper 1, Both papers mandatory for ranking',
        duration: 'Afternoon session (2:30 PM - 5:30 PM)'
      },
      {
        name: 'Phase 4: JoSAA IIT Counselling',
        details: 'Separate IIT allocation, Choice filling for all IIT branches',
        duration: 'Along with NIT counselling'
      }
    ]
  },
  'BITSAT': {
    fullName: 'BITS Admission Test',
    desc: 'For BITS Pilani, Goa, Hyderabad & Dubai campuses',
    link: 'https://www.bitsadmission.com/',
    seats: '2500+ seats',
    difficulty: 'High',
    eligibility: '10+2 with PCM, Min 75% aggregate, No age limit',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Create account, Fill form, Upload documents, Pay Rs. 3400',
        duration: 'January - April'
      },
      {
        name: 'Phase 2: BITSAT Examination',
        details: '130 questions (Physics-40, Chemistry-40, Maths-45, English-15, Logical Reasoning-10), 3 hours',
        duration: 'May-June (Multiple slots)'
      },
      {
        name: 'Phase 3: Iteration & Admission',
        details: '6 iteration rounds, Score-based preference, Campus & branch allotment',
        duration: 'June-July'
      }
    ]
  },
  'VITEEE': {
    fullName: 'VIT Engineering Entrance Exam',
    desc: 'For VIT Vellore, Chennai, AP, Bhopal campuses',
    link: 'https://viteee.vit.ac.in/',
    seats: '5000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with PCM/PCB, Min 60% aggregate',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration, Slot booking available, Application fee Rs. 1350',
        duration: 'November - March'
      },
      {
        name: 'Phase 2: VITEEE Exam',
        details: '125 MCQs (MPCEA pattern), 2 hours 30 minutes, No negative marking',
        duration: 'April (2 weeks window)'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Online counselling, Category-wise seat matrix, Branch selection',
        duration: 'May-June'
      }
    ]
  },
  'SRMJEEE': {
    fullName: 'SRM Joint Engineering Entrance Exam',
    desc: 'For SRM Institute campuses - Chennai, NCR, Sonepat, AP',
    link: 'https://www.srmist.edu.in/',
    seats: '7000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with PCM/PCB, Min 50% aggregate',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Online application, Multiple phase exams available',
        duration: 'October - April'
      },
      {
        name: 'Phase 2: Entrance Exam',
        details: '125 MCQs from Physics, Chemistry, Mathematics/Biology, English, Aptitude',
        duration: 'Multiple phases (Jan, Mar, Apr)'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Rank-based counselling, Campus preference, Branch allocation',
        duration: 'May-June'
      }
    ]
  },
  'MHT-CET': {
    fullName: 'Maharashtra Common Entrance Test',
    desc: 'For Maharashtra state engineering and pharmacy colleges',
    link: 'https://cetcell.mahacet.org/',
    seats: '1.5L+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with PCM, Maharashtra domicile for state quota',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration on MAH-CET portal, Document upload, Fee payment',
        duration: 'February - March'
      },
      {
        name: 'Phase 2: PCM Paper',
        details: 'Physics-50, Chemistry-50, Mathematics-50 MCQs, 90 minutes',
        duration: 'May (Multiple days)'
      },
      {
        name: 'Phase 3: CAP Counselling',
        details: 'Centralized Admission Process, Option form, Three rounds + spot round',
        duration: 'July - September'
      }
    ]
  },
  'KCET': {
    fullName: 'Karnataka Common Entrance Test',
    desc: 'For Karnataka engineering, pharmacy, agriculture colleges',
    link: 'https://cetonline.karnataka.gov.in/kea/',
    seats: '70K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with PCM, Karnataka domicile preferred',
    examPattern: 'Offline (OMR Based)',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online application, KEA portal registration, Document upload',
        duration: 'January - February'
      },
      {
        name: 'Phase 2: KCET Examination',
        details: 'Day 1: Biology & Mathematics (80+60 Qs), Day 2: Physics & Chemistry (60+60 Qs)',
        duration: 'April-May (2 days)'
      },
      {
        name: 'Phase 3: KEA Counselling',
        details: 'Document verification, Option entry, Multiple rounds of allotment',
        duration: 'June - August'
      }
    ]
  },
  'WBJEE': {
    fullName: 'West Bengal Joint Entrance Exam',
    desc: 'For West Bengal engineering, pharmacy, architecture colleges',
    link: 'https://wbjeeb.nic.in/',
    seats: '35K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with PCM, No domicile restriction',
    examPattern: 'Offline (OMR Based)',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Online application, Confirmation page download',
        duration: 'December - January'
      },
      {
        name: 'Phase 2: WBJEE Exam',
        details: 'Paper 1: Mathematics (75 Qs), Paper 2: Physics & Chemistry (40+40 Qs)',
        duration: 'April (Single day)'
      },
      {
        name: 'Phase 3: WBJEE Counselling',
        details: 'Choice filling, Seat allotment, Multiple rounds',
        duration: 'June - July'
      }
    ]
  },

  // Science
  'CUET-UG': {
    fullName: 'Common University Entrance Test',
    desc: 'For Central Universities - BA, BSc, BCom, BBA, BCA and more',
    link: 'https://cuet.samarth.ac.in/',
    seats: '2L+ across universities',
    difficulty: 'Medium',
    eligibility: '10+2 from recognized board, Subject-specific requirements',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'University selection (max 10), Subject selection, Language selection',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: Slot 1 Exam',
        details: 'Section IA (Languages), Section IB (Languages), Section II (Domain)',
        duration: 'May-June (First half)'
      },
      {
        name: 'Phase 3: Slot 2 Exam',
        details: 'Section III (General Test), Remaining domain subjects',
        duration: 'May-June (Second half)'
      },
      {
        name: 'Phase 4: University Counselling',
        details: 'Individual university counselling, Merit list, Admission process',
        duration: 'July - August'
      }
    ]
  },
  'CUET-UG Arts': {
    fullName: 'Common University Entrance Test - Arts',
    desc: 'For Arts, Humanities, Social Sciences programs in Central Universities',
    link: 'https://cuet.samarth.ac.in/',
    seats: '50K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with relevant subjects',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Select universities, Choose domain subjects (History, Political Science, etc.)',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: Language & Domain Test',
        details: 'Language paper + Domain subject papers as per university requirement',
        duration: 'May-June'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'University-wise counselling, Document verification, Admission',
        duration: 'July - August'
      }
    ]
  },
  'CUET-UG BBA': {
    fullName: 'Common University Entrance Test - BBA',
    desc: 'For BBA, BMS, Integrated MBA programs in Central Universities',
    link: 'https://cuet.samarth.ac.in/',
    seats: '20K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 from any stream with 50% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Select universities offering BBA, Choose General Test & relevant subjects',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: Examination',
        details: 'General Test mandatory, Domain subject if required by university',
        duration: 'May-June'
      },
      {
        name: 'Phase 3: Admission',
        details: 'University-specific counselling and admission process',
        duration: 'July - August'
      }
    ]
  },
  'IISER Aptitude Test': {
    fullName: 'Indian Institute of Science Education & Research',
    desc: 'For 5-year BS-MS dual degree at 7 IISERs across India',
    link: 'https://www.iiseradmission.in/',
    seats: '2000+ seats',
    difficulty: 'High',
    eligibility: '10+2 with PCM/PCB, Min 60% marks, Age below 23',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Channel Selection',
        details: 'Three channels - KVPY, JEE Advanced, IISER Aptitude Test. Choose any.',
        duration: 'Application in April-May'
      },
      {
        name: 'Phase 2: IAT Examination',
        details: '60 MCQs from Biology, Chemistry, Mathematics, Physics. 3 hours duration.',
        duration: 'June (Single day)'
      },
      {
        name: 'Phase 3: Seat Allotment',
        details: 'Combined merit from all channels, IISER preference, Seat allocation',
        duration: 'July'
      }
    ]
  },
  'NEST': {
    fullName: 'National Entrance Screening Test',
    desc: 'For NISER Bhubaneswar & UM-DAE CEBS Mumbai',
    link: 'https://www.nestexam.in/',
    seats: '300+ seats',
    difficulty: 'High',
    eligibility: '10+2 with PCM, Min 60% marks, Age below 23',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration, Application fee Rs. 1200 (General)',
        duration: 'January - March'
      },
      {
        name: 'Phase 2: NEST Examination',
        details: 'Section 1: General (Compulsory), Section 2-5: Choose any 3 from Phy/Chem/Math/Bio',
        duration: 'June (3.5 hours)'
      },
      {
        name: 'Phase 3: Admission',
        details: 'Merit list, Institute allocation, Joining',
        duration: 'July'
      }
    ]
  },
  'ISI Admission Test': {
    fullName: 'Indian Statistical Institute',
    desc: 'For B.Stat, B.Math, MS programs - Premier statistics institute',
    link: 'https://www.isical.ac.in/',
    seats: '500+ seats',
    difficulty: 'Very High',
    eligibility: '10+2 with Mathematics, Outstanding analytical skills',
    examPattern: 'Offline Written Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online application, Choose program (B.Stat/B.Math)',
        duration: 'February - March'
      },
      {
        name: 'Phase 2: Written Test (UGA/UGB)',
        details: 'Objective (UGA): 30 MCQs, Subjective (UGB): 8 descriptive questions',
        duration: 'May (Both on same day)'
      },
      {
        name: 'Phase 3: Interview',
        details: 'Shortlisted candidates called for interview at ISI Kolkata',
        duration: 'June'
      },
      {
        name: 'Phase 4: Final Selection',
        details: 'Combined score of written + interview, Final merit list',
        duration: 'July'
      }
    ]
  },

  // Arts & Humanities
  'TISS BAT': {
    fullName: 'Tata Institute of Social Sciences Bachelor Admission Test',
    desc: 'For BA programs at TISS Mumbai, Tuljapur, Guwahati, Hyderabad',
    link: 'https://admissions.tiss.edu/',
    seats: '500+ seats',
    difficulty: 'High',
    eligibility: '10+2 with 50% marks, Social awareness',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration, Program selection, Personal essay',
        duration: 'December - February'
      },
      {
        name: 'Phase 2: TISS-BAT',
        details: 'Aptitude test, English comprehension, Social awareness, Analytical ability',
        duration: 'March-April'
      },
      {
        name: 'Phase 3: Pre-Interview Test (PIT)',
        details: 'Essay writing, Group activity for shortlisted candidates',
        duration: 'May'
      },
      {
        name: 'Phase 4: Personal Interview',
        details: 'Campus-based interview, Motivation assessment',
        duration: 'May-June'
      }
    ]
  },
  'BHU UET': {
    fullName: 'Banaras Hindu University Undergraduate Entrance Test',
    desc: 'For all UG programs at BHU Varanasi - Central University',
    link: 'https://bhuonline.in/',
    seats: '10K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with relevant subjects as per program',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: CUET Registration',
        details: 'Register for CUET-UG, Select BHU as preferred university',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: CUET Examination',
        details: 'Appear in relevant CUET subjects for BHU program',
        duration: 'May-June'
      },
      {
        name: 'Phase 3: BHU Counselling',
        details: 'CUET score-based merit, Choice filling, Seat allotment',
        duration: 'July - August'
      }
    ]
  },
  'JNU Entrance': {
    fullName: 'Jawaharlal Nehru University Entrance Examination',
    desc: 'For BA, MA, M.Phil, PhD programs at JNU Delhi',
    link: 'https://jnuee.jnu.ac.in/',
    seats: '3000+ seats',
    difficulty: 'High',
    eligibility: '10+2 for UG, Graduation for PG',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: CUET-UG Registration',
        details: 'For UG admission through CUET, Select JNU',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: Examination',
        details: 'CUET-based selection for UG programs',
        duration: 'May-June'
      },
      {
        name: 'Phase 3: Admission',
        details: 'Merit list, Document verification, Deprivation points consideration',
        duration: 'July - August'
      }
    ]
  },

  // Management
  'IPMAT': {
    fullName: 'Integrated Program in Management Aptitude Test',
    desc: '5-year BBA+MBA at IIM Indore, Rohtak, Ranchi, Jammu, Bodh Gaya',
    link: 'https://www.iimidr.ac.in/',
    seats: '300+ seats',
    difficulty: 'High',
    eligibility: '10+2 with 60% marks, Age below 20',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Online application on IIM Indore portal, Application fee Rs. 4130',
        duration: 'March - May'
      },
      {
        name: 'Phase 2: IPMAT Exam',
        details: 'Section A: Quantitative Ability (MCQ), Section B: Quantitative Ability (SA), Section C: Verbal Ability',
        duration: 'May (2 hours)'
      },
      {
        name: 'Phase 3: Written Ability Test (WAT)',
        details: 'Essay writing on given topic for shortlisted candidates',
        duration: 'June'
      },
      {
        name: 'Phase 4: Personal Interview',
        details: 'PI at designated centers, Personality assessment',
        duration: 'June'
      }
    ]
  },
  'JIPMAT': {
    fullName: 'Joint Integrated Program in Management Aptitude Test',
    desc: 'For IIM Bodh Gaya & IIM Jammu - 5-year IPM program',
    link: 'https://jipmat.nta.ac.in/',
    seats: '240 seats',
    difficulty: 'High',
    eligibility: '10+2 with 60% marks, Age below 20',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: NTA Registration',
        details: 'Register on NTA portal, Fill application form, Pay fee',
        duration: 'March - April'
      },
      {
        name: 'Phase 2: JIPMAT Examination',
        details: 'Quantitative Aptitude (33), Data Interpretation (17), Verbal Ability & Reading Comprehension (34), Logical Reasoning (16)',
        duration: 'May (2.5 hours)'
      },
      {
        name: 'Phase 3: Interview & WAT',
        details: 'Written Ability Test + Personal Interview for shortlisted candidates',
        duration: 'June-July'
      }
    ]
  },
  'NPAT': {
    fullName: 'NMIMS Programs After Twelfth',
    desc: 'For NMIMS Mumbai, Bangalore, Hyderabad, Indore, Navi Mumbai',
    link: 'https://www.nmims.edu/',
    seats: '1000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with 50% marks from any stream',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Apply on NMIMS portal, Select programs and campuses',
        duration: 'November - May'
      },
      {
        name: 'Phase 2: NPAT Exam',
        details: 'Proficiency in English, Quantitative & Numerical Ability, Reasoning & General Intelligence',
        duration: 'January - May (Multiple slots)'
      },
      {
        name: 'Phase 3: GD/PI',
        details: 'Group Discussion and Personal Interview for shortlisted candidates',
        duration: 'May - June'
      }
    ]
  },
  'SET': {
    fullName: 'Symbiosis Entrance Test',
    desc: 'For all Symbiosis University programs - BBA, B.Sc, BA, B.Des',
    link: 'https://set-test.org/',
    seats: '5000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with 50% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: SET Registration',
        details: 'Register for SET, Select institutes (SIBM, SCMS, SLS, etc.)',
        duration: 'December - April'
      },
      {
        name: 'Phase 2: SET Examination',
        details: 'General English, Quantitative, General Awareness, Analytical & Logical Reasoning',
        duration: 'May (Multiple slots)'
      },
      {
        name: 'Phase 3: PI/WAT',
        details: 'Writing Ability Test + Personal Interview at respective institutes',
        duration: 'May - June'
      }
    ]
  },

  // Hotel Management
  'NCHM JEE': {
    fullName: 'National Council for Hotel Management JEE',
    desc: 'For IHMs, Central/State Govt Institutes, PSU Institutes across India',
    link: 'https://nchmjee.nta.nic.in/',
    seats: '12K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 from any stream, Age below 25 (General)',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: NTA Application',
        details: 'Online registration, Choose IHM preferences, Upload documents',
        duration: 'January - March'
      },
      {
        name: 'Phase 2: NCHM JEE Exam',
        details: 'Numerical Ability, Reasoning, English, GK, Aptitude for Service Sector. 200 Qs, 3 hours',
        duration: 'May (Single day)'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Online counselling by NCHMCT, Choice filling, Seat allotment in rounds',
        duration: 'June - July'
      }
    ]
  },
  'IIHM eCHAT': {
    fullName: 'International Institute of Hotel Management e-Common Hotel Admission Test',
    desc: 'For IIHM campuses - Kolkata, Delhi, Bangalore, Pune, Hyderabad, Jaipur',
    link: 'https://www.iihm.ac.in/',
    seats: '2000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with 50% marks from any stream',
    examPattern: 'Online Test',
    phases: [
      {
        name: 'Phase 1: Apply Online',
        details: 'Register on IIHM portal, Select campus preference',
        duration: 'Year-round admission'
      },
      {
        name: 'Phase 2: eCHAT',
        details: 'English, Reasoning, General Awareness, Aptitude',
        duration: 'Multiple dates'
      },
      {
        name: 'Phase 3: Interview',
        details: 'Personal Interview (online/offline), Personality assessment',
        duration: 'Within 1 week of test'
      }
    ]
  },
  'Christ University Test': {
    fullName: 'Christ University Entrance Test',
    desc: 'For BHM, BSc Hotel Management at Christ University',
    link: 'https://christuniversity.in/',
    seats: '300+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with 50% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Apply online on Christ University portal',
        duration: 'November - March'
      },
      {
        name: 'Phase 2: Entrance Test',
        details: 'Aptitude, English, General Knowledge',
        duration: 'Multiple slots'
      },
      {
        name: 'Phase 3: Interview',
        details: 'Micro Presentation and Personal Interview',
        duration: 'Within 2 weeks'
      }
    ]
  },

  // Law
  'CLAT': {
    fullName: 'Common Law Admission Test',
    desc: 'For 22 National Law Universities across India',
    link: 'https://consortiumofnlus.ac.in/',
    seats: '3000+ seats',
    difficulty: 'High',
    eligibility: '10+2 with 45% marks (40% for reserved), No age limit',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Online registration on CLAT Consortium portal, Pay Rs. 4000',
        duration: 'August - November'
      },
      {
        name: 'Phase 2: CLAT Examination',
        details: 'English, Current Affairs & GK, Legal Reasoning, Logical Reasoning, Quantitative Techniques. 150 Qs, 2 hours',
        duration: 'December (Single day)'
      },
      {
        name: 'Phase 3: NLU Counselling',
        details: 'Preference filling, 4 rounds of allotment, Seat acceptance',
        duration: 'January - February'
      },
      {
        name: 'Phase 4: Reporting',
        details: 'Document verification at allotted NLU, Fee payment, Admission',
        duration: 'February - March'
      }
    ]
  },
  'AILET': {
    fullName: 'All India Law Entrance Test',
    desc: 'For National Law University Delhi - Not under CLAT Consortium',
    link: 'https://nludelhi.ac.in/',
    seats: '120 seats',
    difficulty: 'High',
    eligibility: '10+2 with 50% marks, No age limit',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Separate application on NLU Delhi website',
        duration: 'September - November'
      },
      {
        name: 'Phase 2: AILET Exam',
        details: 'English, GK, Legal Aptitude, Reasoning, Maths. 150 Qs, 90 minutes',
        duration: 'December (Same as CLAT usually)'
      },
      {
        name: 'Phase 3: Selection',
        details: 'Merit list, Document verification, Direct admission',
        duration: 'January'
      }
    ]
  },
  'LSAT India': {
    fullName: 'Law School Admission Test India',
    desc: 'For 100+ private law schools accepting LSAT scores',
    link: 'https://www.lsac.org/lsat/taking-lsat/lsat-india',
    seats: '5000+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 from recognized board',
    examPattern: 'Online Proctored Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Register on LSAC website, Select test date',
        duration: 'Multiple windows'
      },
      {
        name: 'Phase 2: LSAT India',
        details: 'Analytical Reasoning, Logical Reasoning (2 sections), Reading Comprehension. 92 Qs, 2h 20m',
        duration: 'January/May/October'
      },
      {
        name: 'Phase 3: College Application',
        details: 'Apply individually to LSAT-accepting colleges with score',
        duration: 'As per college timeline'
      }
    ]
  },
  'MH CET Law': {
    fullName: 'Maharashtra Common Entrance Test for Law',
    desc: 'For Maharashtra state law colleges',
    link: 'https://cetcell.mahacet.org/',
    seats: '10K+ seats',
    difficulty: 'Medium',
    eligibility: '10+2 with 45% marks, Maharashtra domicile preferred',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration on MAH-CET portal',
        duration: 'January - March'
      },
      {
        name: 'Phase 2: MH CET Law 5-Year',
        details: 'Legal Aptitude, GK, Reasoning, English. 150 Qs, 2 hours',
        duration: 'April-May'
      },
      {
        name: 'Phase 3: CAP Counselling',
        details: 'Centralized Admission Process, Merit list, Rounds of allotment',
        duration: 'June - August'
      }
    ]
  },

  // Design
  'UCEED': {
    fullName: 'Undergraduate Common Entrance Exam for Design',
    desc: 'B.Des at IIT Bombay, IIT Delhi, IIT Guwahati, IIT Hyderabad, IIITDM Jabalpur',
    link: 'http://www.uceed.iitb.ac.in/',
    seats: '300+ seats',
    difficulty: 'Very High',
    eligibility: '10+2 from any stream, Age below 24, Max 2 attempts',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration, Application fee Rs. 3200',
        duration: 'October - November'
      },
      {
        name: 'Phase 2: UCEED Examination',
        details: 'Part A: NAT, MSQ, MCQ on design aptitude. Part B: Drawing (on paper). 3 hours total',
        duration: 'January (Single day)'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Separate counselling by each IIT, Portfolio/Interview at some IITs',
        duration: 'May - June'
      }
    ]
  },
  'NID DAT': {
    fullName: 'National Institute of Design Design Aptitude Test',
    desc: 'For NID Ahmedabad, Bangalore, MP, Assam, Haryana, Andhra Pradesh campuses',
    link: 'https://admissions.nid.edu/',
    seats: '400+ seats',
    difficulty: 'High',
    eligibility: '10+2 from any stream, Age below 20',
    examPattern: 'Offline Test + Studio Test',
    phases: [
      {
        name: 'Phase 1: Online Application',
        details: 'Apply on NID admissions portal, Pay Rs. 3000',
        duration: 'October - December'
      },
      {
        name: 'Phase 2: DAT Prelims',
        details: 'MCQs on design awareness, Creativity questions, Drawing. 3 hours',
        duration: 'January (Single day)'
      },
      {
        name: 'Phase 3: DAT Mains (Studio Test)',
        details: 'Hands-on design activities, Model making, Material handling. Full day',
        duration: 'April'
      },
      {
        name: 'Phase 4: Interview',
        details: 'Portfolio review, Personal interview for shortlisted candidates',
        duration: 'May'
      }
    ]
  },
  'NIFT': {
    fullName: 'National Institute of Fashion Technology Entrance',
    desc: 'For B.Des, B.FTech in Fashion at NIFT campuses across India',
    link: 'https://nift.ac.in/',
    seats: '3500+ seats',
    difficulty: 'High',
    eligibility: '10+2 from any stream (Design), 10+2 with Maths (Tech)',
    examPattern: 'Computer Based + Manual Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online application, Campus preference, Pay Rs. 3000',
        duration: 'October - January'
      },
      {
        name: 'Phase 2: GAT + CAT',
        details: 'General Ability Test: Quantitative, Communication, English, GK. Creative Ability Test: Drawing, design questions',
        duration: 'February (Single day)'
      },
      {
        name: 'Phase 3: Situation Test',
        details: 'Hands-on design test for B.Des shortlisted candidates',
        duration: 'April'
      },
      {
        name: 'Phase 4: Interview',
        details: 'PI for B.Des candidates, Group Discussion for B.FTech',
        duration: 'April-May'
      }
    ]
  },
  'CEED': {
    fullName: 'Common Entrance Exam for Design',
    desc: 'M.Des at IISc, IITs (Bombay, Delhi, Guwahati, Hyderabad, Kanpur)',
    link: 'http://www.ceed.iitb.ac.in/',
    seats: '500+ seats',
    difficulty: 'Very High',
    eligibility: 'Graduation in any discipline, No age limit',
    examPattern: 'Computer Based + Paper Based',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration for CEED, Fee Rs. 3200',
        duration: 'October - November'
      },
      {
        name: 'Phase 2: Part A (Screening)',
        details: 'MCQs, MSQs, NAT on design aptitude, visualization. 1 hour',
        duration: 'January'
      },
      {
        name: 'Phase 3: Part B (Main)',
        details: 'Drawing, sketching, design problems on A4 sheets. 2 hours',
        duration: 'Same day as Part A'
      },
      {
        name: 'Phase 4: Institute Admission',
        details: 'Portfolio, Interview process varies by institute',
        duration: 'April - June'
      }
    ]
  },

  // Polytechnic
  'JEECUP': {
    fullName: 'Joint Entrance Exam Council of UP',
    desc: 'For Polytechnic Diploma in Engineering, Pharmacy in UP',
    link: 'https://jeecup.admissions.nic.in/',
    seats: '2L+ seats',
    difficulty: 'Easy',
    eligibility: '10th pass with 35% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration on JEECUP portal, Pay Rs. 350',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: JEECUP Exam',
        details: 'Group A (Engineering): Maths, Physics, Chemistry. 100 Qs, 3 hours',
        duration: 'June (Multiple days)'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Online counselling, Choice filling, Multiple rounds',
        duration: 'July - August'
      }
    ]
  },
  'AP POLYCET': {
    fullName: 'Andhra Pradesh Polytechnic Common Entrance Test',
    desc: 'For Diploma in Engineering in AP polytechnics',
    link: 'https://polycetap.nic.in/',
    seats: '50K+ seats',
    difficulty: 'Easy',
    eligibility: '10th pass from AP with 35% marks',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Registration',
        details: 'Online application, Document upload',
        duration: 'March - May'
      },
      {
        name: 'Phase 2: AP POLYCET',
        details: 'Mathematics (60), Physics (30), Chemistry (30). 120 Qs, 2 hours',
        duration: 'May-June'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Certificate verification, Web counselling, Seat allotment',
        duration: 'July - August'
      }
    ]
  },
  'TS POLYCET': {
    fullName: 'Telangana State Polytechnic Common Entrance Test',
    desc: 'For Diploma courses in Telangana polytechnics',
    link: 'https://polycetts.nic.in/',
    seats: '40K+ seats',
    difficulty: 'Easy',
    eligibility: '10th pass from Telangana',
    examPattern: 'Computer Based Test',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration on SBTET portal',
        duration: 'February - April'
      },
      {
        name: 'Phase 2: TS POLYCET',
        details: 'Mathematics (60), Physics (30), Chemistry (30). 120 Qs, 2 hours',
        duration: 'April-May'
      },
      {
        name: 'Phase 3: Web Counselling',
        details: 'Option entry, Seat allotment, Reporting',
        duration: 'June - July'
      }
    ]
  },
  'Delhi CET': {
    fullName: 'Delhi Common Entrance Test',
    desc: 'For Polytechnic Diploma courses in Delhi',
    link: 'https://cetdelhi.nic.in/',
    seats: '15K+ seats',
    difficulty: 'Easy',
    eligibility: '10th pass from Delhi with 35% marks',
    examPattern: 'Offline (OMR)',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration, Aadhaar-based verification',
        duration: 'March - May'
      },
      {
        name: 'Phase 2: Delhi CET Exam',
        details: 'Physics, Chemistry, Mathematics/Biology. 150 Qs, 3 hours',
        duration: 'June'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Online counselling, Physical document verification',
        duration: 'July - August'
      }
    ]
  },
  'JEXPO': {
    fullName: 'Joint Entrance Examination for Polytechnics',
    desc: 'For Diploma Engineering in West Bengal polytechnics',
    link: 'https://webscte.co.in/',
    seats: '30K+ seats',
    difficulty: 'Easy',
    eligibility: '10th pass from WB',
    examPattern: 'Offline (OMR)',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online registration on WBSCTE portal',
        duration: 'January - March'
      },
      {
        name: 'Phase 2: JEXPO Exam',
        details: 'Mathematics (100), Physical Sciences (50), Chemistry (50). 2 hours',
        duration: 'April-May'
      },
      {
        name: 'Phase 3: Counselling',
        details: 'Centralized counselling, Choice locking, Allotment',
        duration: 'June - July'
      }
    ]
  },

  // Defense
  'NDA': {
    fullName: 'National Defence Academy Examination',
    desc: 'For Indian Army, Navy, Air Force through NDA Khadakwasla - Conducted by UPSC',
    link: 'https://www.upsc.gov.in/',
    seats: '400+ (twice yearly)',
    difficulty: 'Very High',
    eligibility: 'Age 16.5-19.5, 10+2 passed/appearing, Unmarried males, 10+2 with PCM for Air Force & Navy',
    examPattern: 'Offline Written + SSB Interview',
    phases: [
      {
        name: 'Phase 1: UPSC Application',
        details: 'Online registration on UPSC portal, Choose NDA I (Apr) or NDA II (Sep), Fee Rs. 100',
        duration: 'January-Feb (NDA I), June-July (NDA II)'
      },
      {
        name: 'Phase 2: Written Examination',
        details: 'Paper 1: Mathematics (300 marks, 2.5 hrs), Paper 2: GAT (600 marks, 2.5 hrs). Total 900 marks',
        duration: 'April (NDA I), September (NDA II)'
      },
      {
        name: 'Phase 3: SSB Interview - Stage 1',
        details: 'Officer Intelligence Rating (OIR) test + Picture Perception & Discussion Test (PP&DT). Screening stage.',
        duration: '1 day'
      },
      {
        name: 'Phase 4: SSB Interview - Stage 2',
        details: 'Psychology Tests (TAT, WAT, SRT, SD), Group Testing (GD, GPE, PGT, HGT, Command Task, FGT), Personal Interview',
        duration: '4 days'
      },
      {
        name: 'Phase 5: Medical Examination',
        details: 'Rigorous medical at Military Hospital, Tests for vision, hearing, overall fitness',
        duration: '3-5 days'
      },
      {
        name: 'Phase 6: Merit List & Training',
        details: 'Final merit list by UPSC, 3-year training at NDA Khadakwasla, then 1 year at IMA/AFA/INA',
        duration: 'Training starts January/July'
      }
    ]
  },
  'CDS': {
    fullName: 'Combined Defence Services Examination',
    desc: 'For IMA, OTA, AFA, INA - Direct entry for graduates - Conducted by UPSC',
    link: 'https://www.upsc.gov.in/',
    seats: '500+ (twice yearly)',
    difficulty: 'High',
    eligibility: 'Age 19-25, Graduation required, Unmarried (IMA/INA/AFA), Physics & Maths at 10+2 for Air Force',
    examPattern: 'Offline Written + SSB Interview',
    phases: [
      {
        name: 'Phase 1: UPSC Application',
        details: 'Online application, Choose academy (IMA/OTA/AFA/INA), Upload documents',
        duration: 'October-Nov (CDS I), May-June (CDS II)'
      },
      {
        name: 'Phase 2: Written Examination',
        details: 'IMA/INA/AFA: English (100) + GK (100) + Maths (100) = 300 marks. OTA: English (100) + GK (100) = 200 marks',
        duration: 'February (CDS I), September (CDS II)'
      },
      {
        name: 'Phase 3: SSB Interview - Screening',
        details: 'OIR Test + PPDT, Screen-in/Screen-out on Day 1',
        duration: '1 day'
      },
      {
        name: 'Phase 4: SSB Interview - Testing',
        details: 'Psychological Tests, Group Testing Officers Tasks, Personal Interview by IO',
        duration: '4 days'
      },
      {
        name: 'Phase 5: Conference',
        details: 'Final board of assessors evaluates candidate, Recommendation decision',
        duration: 'Day 5 of SSB'
      },
      {
        name: 'Phase 6: Medical & Merit',
        details: 'Medical examination, Final merit list, Academy allotment',
        duration: '1-2 months after SSB'
      }
    ]
  },
  'AFCAT': {
    fullName: 'Air Force Common Admission Test',
    desc: 'For Flying, Technical & Ground Duty branches of Indian Air Force',
    link: 'https://afcat.cdac.in/',
    seats: '300+ per cycle',
    difficulty: 'High',
    eligibility: 'Age 20-26 (varies by branch), Graduation with 60%, Physics & Maths at 10+2 for Flying',
    examPattern: 'Computer Based + AFSB Interview',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Register on AFCAT portal, Fill application, Upload documents, Choose test center',
        duration: 'December-Jan (AFCAT 1), June-July (AFCAT 2)'
      },
      {
        name: 'Phase 2: AFCAT Examination',
        details: 'General Awareness, Verbal Ability, Numerical Ability, Reasoning. 100 Qs, 2 hours, 300 marks',
        duration: 'February (AFCAT 1), August (AFCAT 2)'
      },
      {
        name: 'Phase 3: EKT (For Technical Branch)',
        details: 'Engineering Knowledge Test - CS, ME, EE based on branch. 50 Qs, 45 minutes',
        duration: 'Same day as AFCAT'
      },
      {
        name: 'Phase 4: AFSB Stage 1',
        details: 'OIR Test + PPDT at Air Force Selection Board',
        duration: '1 day'
      },
      {
        name: 'Phase 5: AFSB Stage 2',
        details: 'Psychological Testing, Group Testing, Personal Interview',
        duration: '4 days'
      },
      {
        name: 'Phase 6: CPSS/Medical',
        details: 'Computerized Pilot Selection System (Flying branch only), Medical examination',
        duration: '1 week'
      }
    ]
  },
  'Indian Navy SSR/AA': {
    fullName: 'Indian Navy Senior Secondary Recruit / Artificer Apprentice',
    desc: 'For Sailor entry as SSR (10+2) and AA (10+2 with Science) in Indian Navy',
    link: 'https://www.joinindiannavy.gov.in/',
    seats: '3000+ per batch',
    difficulty: 'Medium',
    eligibility: 'SSR: 10+2 with Maths & Physics, AA: 10+2 with PCM, Age 17-21',
    examPattern: 'Computer Based + Physical + Medical',
    phases: [
      {
        name: 'Phase 1: Online Application',
        details: 'Register on Join Indian Navy portal, Fill details, Upload documents',
        duration: 'Multiple batches yearly'
      },
      {
        name: 'Phase 2: Computer Based Test',
        details: 'English, Science, Mathematics, General Awareness. 100 Qs, 60 minutes',
        duration: 'At designated centers'
      },
      {
        name: 'Phase 3: Physical Fitness Test',
        details: '1.6 km run (7 min), Squats (20), Push-ups (10), Chin-ups (6)',
        duration: 'Same day or next day'
      },
      {
        name: 'Phase 4: Medical Examination',
        details: 'Vision (6/6), Hearing, Physical fitness, No tattoos (visible), Color blindness check',
        duration: '1-2 days'
      },
      {
        name: 'Phase 5: Merit List & Training',
        details: 'Final merit, INS Chilka for basic training (22 weeks)',
        duration: 'Training at various batches'
      }
    ]
  },
  'Indian Navy MR': {
    fullName: 'Indian Navy Matric Recruit',
    desc: 'For entry as Steward, Cook, Topass in Indian Navy',
    link: 'https://www.joinindiannavy.gov.in/',
    seats: '2000+ per batch',
    difficulty: 'Easy',
    eligibility: '10th pass, Age 17-21, Unmarried males',
    examPattern: 'Written + Physical + Medical',
    phases: [
      {
        name: 'Phase 1: Application',
        details: 'Online application on Navy portal',
        duration: 'Multiple batches'
      },
      {
        name: 'Phase 2: Written Test',
        details: 'Science, Mathematics, General Awareness. 50 Qs, 30 minutes',
        duration: 'At designated centers'
      },
      {
        name: 'Phase 3: Physical & Medical',
        details: 'Physical Fitness Test, Medical examination',
        duration: '1-2 days'
      },
      {
        name: 'Phase 4: Selection & Training',
        details: 'Merit-based selection, Basic training at INS Chilka',
        duration: '14 weeks training'
      }
    ]
  },
  'Indian Coast Guard': {
    fullName: 'Indian Coast Guard Recruitment',
    desc: 'For Navik (GD, DB), Yantrik, Assistant Commandant in ICG',
    link: 'https://joinindiancoastguard.cdac.in/',
    seats: '2000+ per batch',
    difficulty: 'Medium',
    eligibility: 'Varies by post - 10th/10+2/Diploma/Graduation, Age 18-22',
    examPattern: 'Computer Based + Physical + Medical',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Apply on ICG portal, Select post (Navik/Yantrik/AC), Fill details',
        duration: 'Multiple recruitment cycles'
      },
      {
        name: 'Phase 2: Stage 1 Exam',
        details: 'Section 1: Maths, Science, English, Reasoning, GK. 80 Qs, 60 minutes',
        duration: 'Computer based test'
      },
      {
        name: 'Phase 3: Stage 2 Exam (For AC)',
        details: 'Cognitive Ability, Pictures Perception, Essay, Spatial Apprehension',
        duration: 'For Officer entry'
      },
      {
        name: 'Phase 4: Physical Fitness Test',
        details: '1.6 km run (7 min), Squats (20), Push-ups (10), Chin-ups (6)',
        duration: '1 day'
      },
      {
        name: 'Phase 5: Document Verification & Medical',
        details: 'Original document check, Thorough medical examination',
        duration: '2-3 days'
      }
    ]
  },
  'Agniveer Army': {
    fullName: 'Agnipath Scheme - Indian Army',
    desc: 'For 4-year service in Indian Army as Agniveer - All Arms',
    link: 'https://joinindianarmy.nic.in/',
    seats: '40000+ yearly',
    difficulty: 'Medium',
    eligibility: 'Age 17.5-23, 10th pass (GD), 10+2 (Tech/Clerk), Physical standards as per arm',
    examPattern: 'Physical + Written + Medical',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Register on Join Indian Army portal, Choose category (GD/Tech/Clerk)',
        duration: 'Rally notification based'
      },
      {
        name: 'Phase 2: Rally - Physical Tests',
        details: '1.6 km run (5:45), Long Jump (3.5m), High Jump (1.1m), 10 Pull-ups',
        duration: '1-2 days at rally ground'
      },
      {
        name: 'Phase 3: Physical Measurement',
        details: 'Height (168cm+), Weight (50kg+), Chest (77/82cm)',
        duration: 'During rally'
      },
      {
        name: 'Phase 4: Document Verification',
        details: 'Original documents check, Relationship certificate (if applicable)',
        duration: 'During rally'
      },
      {
        name: 'Phase 5: Common Entrance Exam',
        details: 'General Knowledge, General Science, Maths, Reasoning. 50 Qs, 60 minutes',
        duration: 'After rally shortlist'
      },
      {
        name: 'Phase 6: Medical Examination',
        details: 'Medical at Military Hospital, Tests for vision, hearing, bones',
        duration: '1-2 days'
      }
    ]
  },
  'Agniveer Navy': {
    fullName: 'Agnipath Scheme - Indian Navy',
    desc: 'For 4-year service in Indian Navy as Agniveer (SSR/MR)',
    link: 'https://www.joinindiannavy.gov.in/',
    seats: '10000+ yearly',
    difficulty: 'Medium',
    eligibility: 'Age 17.5-23, 10+2 with Maths & Physics (SSR), 10th pass (MR)',
    examPattern: 'Computer Based + Physical + Medical',
    phases: [
      {
        name: 'Phase 1: Online Application',
        details: 'Apply on Navy Agniveer portal, Choose SSR or MR',
        duration: 'Batch-wise recruitment'
      },
      {
        name: 'Phase 2: CBT Exam',
        details: 'Science, Maths, English, GK. 100 Qs (SSR) / 50 Qs (MR)',
        duration: 'At examination centers'
      },
      {
        name: 'Phase 3: Physical Fitness',
        details: '1.6 km run (7 min), Squats (20), Push-ups (10)',
        duration: '1 day'
      },
      {
        name: 'Phase 4: Medical',
        details: 'Thorough medical examination as per Navy standards',
        duration: '1-2 days'
      }
    ]
  },
  'Agniveer Air Force': {
    fullName: 'Agnipath Scheme - Indian Air Force',
    desc: 'For 4-year service in IAF as Agniveer Vayu',
    link: 'https://agnipathvayu.cdac.in/',
    seats: '8000+ yearly',
    difficulty: 'Medium',
    eligibility: 'Age 17.5-21, 10+2 with PCM (Science) / 10+2 (Other)',
    examPattern: 'Computer Based + Physical + Medical',
    phases: [
      {
        name: 'Phase 1: Online Registration',
        details: 'Register on Agnipath Vayu portal, Select Science or Other group',
        duration: 'As per notification'
      },
      {
        name: 'Phase 2: Phase 1 Exam',
        details: 'Science group: Maths, Physics, English. Other: Maths, RAGA, English',
        duration: 'Online examination'
      },
      {
        name: 'Phase 3: Phase 2 Exam',
        details: 'Qualifying exam for phase 1 cleared candidates',
        duration: 'At designated centers'
      },
      {
        name: 'Phase 4: Physical Fitness',
        details: '1.6 km run (6:30), Sit-ups (10), Push-ups (10)',
        duration: '1 day'
      },
      {
        name: 'Phase 5: Medical & Documentation',
        details: 'Medical at Air Force station, Document verification',
        duration: '2-3 days'
      }
    ]
  },

  // Government Exams
  'UPSC CSE': {
    fullName: 'Union Public Service Commission - Civil Services Examination',
    desc: 'For IAS, IPS, IFS and 24 All India & Central Services - Indias toughest exam',
    link: 'https://www.upsc.gov.in/',
    seats: '1000+ (varies yearly)',
    difficulty: 'Very High',
    eligibility: 'Age 21-32 (relaxation for reserved), Graduation in any discipline, Indian citizen',
    examPattern: 'Prelims (MCQ) + Mains (Descriptive) + Interview',
    phases: [
      {
        name: 'Phase 1: Preliminary Examination',
        details: 'Paper 1: General Studies (100 Qs, 200 marks). Paper 2: CSAT (80 Qs, 200 marks - qualifying). 2 hours each',
        duration: 'May-June (Single day)'
      },
      {
        name: 'Phase 2: Mains Examination',
        details: '9 Papers: Essay, 4 GS Papers, 2 Optional Papers, 2 Language Papers. Total 1750 marks',
        duration: 'September (5 days spread over 2 weeks)'
      },
      {
        name: 'Phase 3: Personality Test (Interview)',
        details: '275 marks, Board of experts, Tests personality traits for civil services',
        duration: 'February-April (30 minutes)'
      },
      {
        name: 'Phase 4: Medical & Document Verification',
        details: 'Medical examination, Police verification, Document verification',
        duration: 'After final result'
      },
      {
        name: 'Phase 5: Training',
        details: 'Foundation Course at LBSNAA Mussoorie, then service-specific training',
        duration: '2 years (IAS), varies for others'
      }
    ]
  },
  'SSC CGL': {
    fullName: 'Staff Selection Commission - Combined Graduate Level',
    desc: 'For Group B & C posts in Central Government - Inspector, Auditor, ASO',
    link: 'https://ssc.nic.in/',
    seats: '10000+ yearly',
    difficulty: 'High',
    eligibility: 'Age 18-32 (varies by post), Graduation in any discipline',
    examPattern: 'Computer Based (Tier 1 & 2)',
    phases: [
      {
        name: 'Phase 1: Tier 1 (Objective)',
        details: 'General Intelligence, General Awareness, Quantitative Aptitude, English. 100 Qs, 60 minutes, 200 marks',
        duration: 'Computer based, multiple shifts'
      },
      {
        name: 'Phase 2: Tier 2 (Objective)',
        details: 'Session 1: Maths & Reasoning (60 Qs, 60 min). Session 2: English & General Studies (70 Qs, 60 min). Session 3: Computer Test',
        duration: 'Single day, 3 sessions'
      },
      {
        name: 'Phase 3: Document Verification',
        details: 'Original document check at regional SSC office',
        duration: 'After Tier 2 result'
      },
      {
        name: 'Phase 4: Final Selection',
        details: 'Merit list based on Tier 1 + Tier 2, Post allocation as per preference and rank',
        duration: '2-3 months after DV'
      }
    ]
  },
  'SSC CHSL': {
    fullName: 'Staff Selection Commission - Combined Higher Secondary Level',
    desc: 'For LDC, JSA, PA, DEO posts in Central Government ministries',
    link: 'https://ssc.nic.in/',
    seats: '5000+ yearly',
    difficulty: 'Medium',
    eligibility: 'Age 18-27, 10+2 pass, Typing speed for some posts',
    examPattern: 'Computer Based + Skill Test',
    phases: [
      {
        name: 'Phase 1: Tier 1 Examination',
        details: 'General Intelligence, General Awareness, Quantitative Aptitude, English. 100 Qs, 60 minutes',
        duration: 'Multiple shifts over 2-3 weeks'
      },
      {
        name: 'Phase 2: Tier 2 Examination',
        details: 'Session 1: Maths (60 Qs), Session 2: English (60 Qs). No Computer Test for CHSL',
        duration: 'Single day'
      },
      {
        name: 'Phase 3: Skill Test/Typing Test',
        details: 'DEO: Data Entry Speed (8000 key depressions/hour). LDC: Typing 35 wpm (Eng) / 30 wpm (Hindi)',
        duration: 'Qualifying in nature'
      },
      {
        name: 'Phase 4: Document Verification & Posting',
        details: 'DV at regional office, Final allocation',
        duration: 'After skill test'
      }
    ]
  },
  'SSC MTS': {
    fullName: 'Staff Selection Commission - Multi Tasking Staff',
    desc: 'For Group C (Non-technical) posts - Peon, Watchman, Safaiwala in Central Govt',
    link: 'https://ssc.nic.in/',
    seats: '10000+ yearly',
    difficulty: 'Easy',
    eligibility: 'Age 18-25, 10th pass (Matriculation)',
    examPattern: 'Computer Based',
    phases: [
      {
        name: 'Phase 1: Session 1 (CBT)',
        details: 'Numerical Aptitude, General Intelligence, English, General Awareness. 45 Qs, 45 minutes',
        duration: 'Computer based test'
      },
      {
        name: 'Phase 2: Session 2 (CBT)',
        details: 'English & General Awareness. 50 Qs, 45 minutes',
        duration: 'Same day, after Session 1'
      },
      {
        name: 'Phase 3: Physical Test (PET)',
        details: 'Only for Havaldar post. Walking, Running tests',
        duration: 'Post-specific'
      },
      {
        name: 'Phase 4: DV & Posting',
        details: 'Document verification, Final posting',
        duration: 'After CBT result'
      }
    ]
  },
  'IBPS PO': {
    fullName: 'Institute of Banking Personnel Selection - Probationary Officer',
    desc: 'For Probationary Officers in 11 Public Sector Banks',
    link: 'https://www.ibps.in/',
    seats: '5000+ yearly',
    difficulty: 'High',
    eligibility: 'Age 20-30, Graduation, Computer literacy',
    examPattern: 'Online Prelims + Mains + Interview',
    phases: [
      {
        name: 'Phase 1: Preliminary Exam',
        details: 'English (30 Qs), Quantitative Aptitude (35 Qs), Reasoning (35 Qs). 100 Qs, 1 hour. Sectional timing',
        duration: 'October (Multiple shifts)'
      },
      {
        name: 'Phase 2: Mains Examination',
        details: 'Reasoning & Computer (45 Qs), English (35 Qs), Data Analysis (35 Qs), General Economy & Banking (40 Qs). 3 hours',
        duration: 'November'
      },
      {
        name: 'Phase 3: Interview',
        details: 'Personal Interview by bank panel. 100 marks',
        duration: 'January-February'
      },
      {
        name: 'Phase 4: Provisional Allotment',
        details: 'Bank allotment based on merit and preference, Joining',
        duration: 'April'
      }
    ]
  },
  'IBPS Clerk': {
    fullName: 'Institute of Banking Personnel Selection - Clerk',
    desc: 'For Clerical cadre posts in Public Sector Banks',
    link: 'https://www.ibps.in/',
    seats: '8000+ yearly',
    difficulty: 'Medium',
    eligibility: 'Age 20-28, Graduation, Computer literacy',
    examPattern: 'Online Prelims + Mains',
    phases: [
      {
        name: 'Phase 1: Preliminary Exam',
        details: 'English (30 Qs, 20 min), Numerical Ability (35 Qs, 20 min), Reasoning (35 Qs, 20 min). Total 1 hour',
        duration: 'September-October'
      },
      {
        name: 'Phase 2: Mains Exam',
        details: 'General/Financial Awareness (50 Qs), General English (40 Qs), Reasoning & Computer (50 Qs), Quantitative Aptitude (50 Qs). 2h 40m',
        duration: 'October'
      },
      {
        name: 'Phase 3: Provisional Allotment',
        details: 'State-wise merit list, Bank allocation based on vacancies and preference',
        duration: 'December-January'
      }
    ]
  },
  'RRB NTPC': {
    fullName: 'Railway Recruitment Board - Non-Technical Popular Categories',
    desc: 'For Junior Clerk, Accounts Clerk, Typist, Station Master in Indian Railways',
    link: 'https://www.rrbcdg.gov.in/',
    seats: '35000+ (varies)',
    difficulty: 'Medium',
    eligibility: 'Age 18-36 (varies by post), Graduation (most posts)',
    examPattern: 'Computer Based in Stages',
    phases: [
      {
        name: 'Phase 1: CBT 1 (First Stage)',
        details: 'General Awareness, Mathematics, General Intelligence & Reasoning. 100 Qs, 90 minutes. Screening test',
        duration: 'Computer based, multiple shifts'
      },
      {
        name: 'Phase 2: CBT 2 (Second Stage)',
        details: 'Same subjects as CBT 1, higher difficulty. 120 Qs, 90 minutes',
        duration: 'For CBT 1 qualified'
      },
      {
        name: 'Phase 3: Computer Based Aptitude Test',
        details: 'For Station Master post only. Tests memory, concentration',
        duration: 'Post-specific'
      },
      {
        name: 'Phase 4: Typing Skill Test',
        details: 'For Clerk, Typist posts. 30 wpm (Hindi) / 35 wpm (English)',
        duration: 'Qualifying in nature'
      },
      {
        name: 'Phase 5: Document Verification',
        details: 'Original document verification, Medical test',
        duration: 'After final result'
      }
    ]
  },
  'RRB Group D': {
    fullName: 'Railway Recruitment Board - Group D',
    desc: 'For Track Maintainer, Helper, Pointsman and other Group D posts in Railways',
    link: 'https://www.rrbcdg.gov.in/',
    seats: '100000+ (in mega recruitments)',
    difficulty: 'Easy',
    eligibility: 'Age 18-36, 10th pass + ITI/10th with NAC',
    examPattern: 'Computer Based + Physical Efficiency Test',
    phases: [
      {
        name: 'Phase 1: Computer Based Test',
        details: 'General Science, Mathematics, General Intelligence, General Awareness. 100 Qs, 90 minutes',
        duration: 'Multiple phases/shifts'
      },
      {
        name: 'Phase 2: Physical Efficiency Test',
        details: 'Male: Run 1000m (4:15), Lift 35kg, Carry 100m. Female: Run 1000m (5:40), Lift 20kg, Carry 100m',
        duration: '1 day'
      },
      {
        name: 'Phase 3: Document Verification',
        details: 'Original certificates, Caste/domicile certificates',
        duration: 'After PET'
      },
      {
        name: 'Phase 4: Medical Examination',
        details: 'Visual acuity test, Color vision, Hearing test as per railway standards',
        duration: '1 day'
      }
    ]
  },
  'State PSC': {
    fullName: 'State Public Service Commission Examinations',
    desc: 'For State Civil Services, State Police, and State-level Group A & B posts',
    link: 'Varies by state (UPPSC, MPPSC, BPSC, etc.)',
    seats: 'Varies (1000-5000 per state)',
    difficulty: 'Very High',
    eligibility: 'Age 21-40 (varies), Graduation, State domicile usually required',
    examPattern: 'Prelims + Mains + Interview (Similar to UPSC)',
    phases: [
      {
        name: 'Phase 1: Preliminary Examination',
        details: 'Paper 1: General Studies (100-150 Qs). Paper 2: CSAT (Qualifying for some states). MCQ format',
        duration: 'Single day (2 papers)'
      },
      {
        name: 'Phase 2: Mains Examination',
        details: 'Essay, General Studies papers (3-4), Optional subject (some states), Language paper. Descriptive',
        duration: '5-7 days (spread over 2 weeks)'
      },
      {
        name: 'Phase 3: Interview/Personality Test',
        details: 'State PSC board interview, Tests personality and state awareness',
        duration: '20-30 minutes'
      },
      {
        name: 'Phase 4: Final Result & Training',
        details: 'Final merit list, Service allocation, Training at State Academy',
        duration: 'Varies by state'
      }
    ]
  }
};

const Entrance12 = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleCategoriesInSidebar = () => {
    setCategoriesExpanded(!categoriesExpanded);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setCategoriesExpanded(false);
  };

  const handleExamClick = (exam) => {
    setSelectedExam(exam);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedExam(null);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'High': return 'text-orange-600';
      case 'Very High': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getDifficultyBg = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 border-green-300';
      case 'Medium': return 'bg-yellow-100 border-yellow-300';
      case 'High': return 'bg-orange-100 border-orange-300';
      case 'Very High': return 'bg-red-100 border-red-300';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-poppins select-none">
      {/* Light Gradient Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>

      {/* Hamburger Button */}
      <button
        onClick={toggleSidebar}
        className="fixed bg-gradient-to-r from-blue-100 to-blue-200 ml-8 mt-6 text-gray-800 p-3 rounded-lg shadow-lg hover:from-blue-200 hover:to-blue-300 transition z-50"
      >
        <div className="w-5 h-3 flex flex-col justify-between">
          <span className="block h-0.5 bg-gray-800"></span>
          <span className="block h-0.5 bg-gray-800"></span>
          <span className="block h-0.5 bg-gray-800"></span>
        </div>
      </button>

      {/* Enhanced Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 top-[5.5rem] h-[90vh] w-80 bg-gradient-to-br from-gray-50 to-gray-100 shadow-xl z-40 overflow-y-auto rounded-r-2xl border border-gray-200"
          >
            <div className="p-6">
              <div className="flex items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800 ml-18 -mt-0.5">Menu</h3>
              </div>

              {/* Exam Categories Section */}
              <div className="mb-4">
                <button
                  onClick={toggleCategoriesInSidebar}
                  className="w-full text-left py-3 px-4 font-semibold rounded-md bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-gray-800 transition-colors duration-300 border border-blue-200"
                >
                  Exam Categories {categoriesExpanded ? '▼' : '▶'}
                </button>

                <AnimatePresence>
                  {categoriesExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-white rounded-md mt-2 border border-gray-200 max-h-60 overflow-y-auto"
                    >
                      {examCategories.map((category) => (
                        <motion.button
                          key={category.name}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleCategoryClick(category.name)}
                          className={`w-full text-left py-2 px-4 text-sm font-medium rounded transition-all duration-300 ${
                            activeCategory === category.name
                              ? `bg-gradient-to-r ${category.bg} text-gray-800 shadow-md`
                              : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <span className="mr-2 font-bold">[{category.icon}]</span>
                          {category.name}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Links */}
              <Link
                to="/after12th/scholarship12"
                className="block w-full mb-4 py-3 px-4 font-semibold rounded-md bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 text-gray-800 text-center transition border border-purple-200"
              >
                Scholarships
              </Link>

              <Link
                to="/"
                className="block w-full py-3 px-4 font-semibold rounded-md bg-gradient-to-r from-pink-50 to-pink-100 hover:from-pink-100 hover:to-pink-200 text-gray-800 text-center transition border border-pink-200"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-80' : 'ml-0'} relative z-10`}>
        {/* Header */}
        <div className="text-center py-12 px-4">
          <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Entrance Exams After 12th
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your gateway to top colleges, universities, defense forces & government jobs across India
          </p>
        </div>

        {/* Content Area */}
        <div className="px-8 pb-8">
          <AnimatePresence>
            {/* Default View - Category Cards */}
            {!activeCategory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8 text-center">
                  <h2 className="text-4xl font-bold text-gray-800 mb-4">Choose Exam Category</h2>
                  <p className="text-gray-600">Select a category to explore entrance exams with complete phase-wise details</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {examCategories.map((category, index) => (
                    <motion.div
                      key={category.name}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -10 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCategoryClick(category.name)}
                      className={`cursor-pointer bg-gradient-to-br ${category.bg} rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200 relative overflow-hidden group`}
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 group-hover:scale-150 transition-transform duration-500"></div>

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-white/50 backdrop-blur-sm flex items-center justify-center mb-4 shadow-lg">
                          <span className="text-xl font-bold text-gray-700">{category.icon}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                        <p className="text-gray-700 font-medium text-sm">{category.exams.length} Major Exams</p>

                        <div className="mt-4 flex items-center text-gray-700">
                          <span className="text-sm font-semibold">View Exams</span>
                          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
                  <div className="bg-white rounded-xl p-5 border border-gray-200 text-center shadow-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">60+</div>
                    <div className="text-gray-700 text-xs">Entrance Exams</div>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-200 text-center shadow-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">1Cr+</div>
                    <div className="text-gray-700 text-xs">Annual Aspirants</div>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-200 text-center shadow-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">5000+</div>
                    <div className="text-gray-700 text-xs">Colleges</div>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-200 text-center shadow-lg">
                    <div className="text-2xl font-bold text-red-600 mb-1">3</div>
                    <div className="text-gray-700 text-xs">Defense Forces</div>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-gray-200 text-center shadow-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-1">11</div>
                    <div className="text-gray-700 text-xs">Categories</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Category View - Exam Cards */}
            {activeCategory && (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-8">
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="mb-4 text-gray-600 hover:text-gray-800 flex items-center transition"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Categories
                  </button>

                  <h2 className="text-4xl font-bold text-gray-800 mb-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 mr-3 text-lg font-bold text-gray-700">
                      {examCategories.find(c => c.name === activeCategory)?.icon}
                    </span>
                    {activeCategory} Entrance Exams
                  </h2>
                  <p className="text-gray-600">
                    Click on any exam to view complete phase-wise details, eligibility & official website
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {examCategories
                    .find(c => c.name === activeCategory)
                    ?.exams.map((exam, index) => (
                      <motion.div
                        key={exam}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        onClick={() => handleExamClick(exam)}
                        className={`cursor-pointer bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 relative overflow-hidden group`}
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/30 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500"></div>

                        <div className="relative z-10">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{exam}</h3>

                          {examDetails[exam] && (
                            <>
                              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{examDetails[exam].desc}</p>
                              <div className="flex justify-between items-center mb-2">
                                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getDifficultyBg(examDetails[exam].difficulty)} ${getDifficultyColor(examDetails[exam].difficulty)}`}>
                                  {examDetails[exam].difficulty}
                                </span>
                                <span className="text-xs text-gray-500">{examDetails[exam].seats}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-purple-600 font-medium">
                                  {examDetails[exam].phases?.length || 0} Phases
                                </span>
                                <div className="flex items-center text-blue-600 text-sm font-medium group-hover:text-blue-700">
                                  <span>View Details</span>
                                  <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Exam Details Modal */}
      <AnimatePresence>
        {showModal && selectedExam && examDetails[selectedExam] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-6 relative border-b border-gray-100">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 transition p-2 hover:bg-white/50 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedExam}</h2>
                <p className="text-gray-600 text-sm">{examDetails[selectedExam].fullName}</p>
              </div>

              {/* Modal Body - Scrollable */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="space-y-6">
                  {/* About */}
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">About the Exam</h3>
                    <p className="text-gray-600 text-sm">{examDetails[selectedExam].desc}</p>
                  </div>

                  {/* Quick Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-1 text-xs">Available Seats</h4>
                      <p className="text-gray-700 font-medium text-sm">{examDetails[selectedExam].seats}</p>
                    </div>
                    <div className={`rounded-xl p-3 border ${getDifficultyBg(examDetails[selectedExam].difficulty)}`}>
                      <h4 className="font-semibold text-gray-800 mb-1 text-xs">Difficulty</h4>
                      <p className={`font-semibold text-sm ${getDifficultyColor(examDetails[selectedExam].difficulty)}`}>
                        {examDetails[selectedExam].difficulty}
                      </p>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                      <h4 className="font-semibold text-gray-800 mb-1 text-xs">Exam Pattern</h4>
                      <p className="text-blue-700 font-medium text-sm">{examDetails[selectedExam].examPattern}</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
                      <h4 className="font-semibold text-gray-800 mb-1 text-xs">Total Phases</h4>
                      <p className="text-purple-700 font-medium text-sm">{examDetails[selectedExam].phases?.length || 0} Phases</p>
                    </div>
                  </div>

                  {/* Eligibility */}
                  {examDetails[selectedExam].eligibility && (
                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Eligibility Criteria
                      </h3>
                      <p className="text-gray-700 text-sm">{examDetails[selectedExam].eligibility}</p>
                    </div>
                  )}

                  {/* Phase-wise Details */}
                  {examDetails[selectedExam].phases && examDetails[selectedExam].phases.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                        </svg>
                        Phase-wise Examination Process
                      </h3>
                      <div className="space-y-3">
                        {examDetails[selectedExam].phases.map((phase, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200 relative"
                          >
                            <div className="flex items-start gap-4">
                              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-800 text-sm mb-1">{phase.name}</h4>
                                <p className="text-gray-600 text-xs mb-2">{phase.details}</p>
                                <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                                  {phase.duration}
                                </span>
                              </div>
                            </div>
                            {index < examDetails[selectedExam].phases.length - 1 && (
                              <div className="absolute left-[1.85rem] top-14 w-0.5 h-[calc(100%-2rem)] bg-gradient-to-b from-blue-300 to-purple-300"></div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-4 flex gap-4 flex-wrap">
                    <a
                      href={examDetails[selectedExam].link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition shadow-lg hover:shadow-xl text-sm"
                    >
                      Visit Official Website
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                    <button
                      onClick={closeModal}
                      className="px-6 py-3 rounded-xl font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Entrance12;