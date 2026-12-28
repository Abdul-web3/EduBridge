/* ==========================================================================
   EduBridge — Persistent Client-Side Store (localStorage)
   Includes multi-institution GPA grading configurations!
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  const STORAGE_KEY = 'edubridge_state_v1';

  // Institution-configurable grading systems (not one-size-fits-all!)
  EB.GRADING_SCALES = {
    nuc_5: {
      id: 'nuc_5',
      name: '5.0 Scale (Nigerian / NUC Universities)',
      maxPoint: 5.0,
      grades: [
        { grade: 'A', minScore: 70, point: 5 },
        { grade: 'B', minScore: 60, point: 4 },
        { grade: 'C', minScore: 50, point: 3 },
        { grade: 'D', minScore: 45, point: 2 },
        { grade: 'E', minScore: 40, point: 1 },
        { grade: 'F', minScore: 0, point: 0 }
      ],
      classifications: [
        { min: 4.5, label: 'First Class Honours' },
        { min: 3.5, label: 'Second Class Upper (2:1)' },
        { min: 2.4, label: 'Second Class Lower (2:2)' },
        { min: 1.5, label: 'Third Class' },
        { min: 1.0, label: 'Pass' },
        { min: 0, label: 'Probation / Fail' }
      ]
    },
    us_4: {
      id: 'us_4',
      name: '4.0 Scale (US / International Standard)',
      maxPoint: 4.0,
      grades: [
        { grade: 'A', minScore: 90, point: 4.0 },
        { grade: 'A-', minScore: 87, point: 3.7 },
        { grade: 'B+', minScore: 83, point: 3.3 },
        { grade: 'B', minScore: 80, point: 3.0 },
        { grade: 'C+', minScore: 77, point: 2.3 },
        { grade: 'C', minScore: 70, point: 2.0 },
        { grade: 'D', minScore: 60, point: 1.0 },
        { grade: 'F', minScore: 0, point: 0.0 }
      ],
      classifications: [
        { min: 3.7, label: 'Summa Cum Laude' },
        { min: 3.5, label: 'Magna Cum Laude' },
        { min: 3.0, label: 'Cum Laude / Good Standing' },
        { min: 2.0, label: 'Satisfactory Standing' },
        { min: 0, label: 'Academic Probation' }
      ]
    },
    au_7: {
      id: 'au_7',
      name: '7.0 Scale (Australian / Commonwealth)',
      maxPoint: 7.0,
      grades: [
        { grade: 'HD', minScore: 85, point: 7 },
        { grade: 'D', minScore: 75, point: 6 },
        { grade: 'C', minScore: 65, point: 5 },
        { grade: 'P', minScore: 50, point: 4 },
        { grade: 'F', minScore: 0, point: 1.5 }
      ],
      classifications: [
        { min: 6.0, label: 'High Distinction Average' },
        { min: 5.0, label: 'Distinction Average' },
        { min: 4.0, label: 'Credit / Pass Standing' },
        { min: 0, label: 'Needs Improvement' }
      ]
    },
    poly_4: {
      id: 'poly_4',
      name: '4.0 Scale (Polytechnic / NBTE)',
      maxPoint: 4.0,
      grades: [
        { grade: 'A', minScore: 75, point: 4.0 },
        { grade: 'AB', minScore: 70, point: 3.5 },
        { grade: 'B', minScore: 65, point: 3.25 },
        { grade: 'BC', minScore: 60, point: 3.0 },
        { grade: 'C', minScore: 55, point: 2.75 },
        { grade: 'CD', minScore: 50, point: 2.5 },
        { grade: 'D', minScore: 45, point: 2.25 },
        { grade: 'E', minScore: 40, point: 2.0 },
        { grade: 'F', minScore: 0, point: 0.0 }
      ],
      classifications: [
        { min: 3.5, label: 'Distinction' },
        { min: 3.0, label: 'Upper Credit' },
        { min: 2.5, label: 'Lower Credit' },
        { min: 2.0, label: 'Pass' },
        { min: 0, label: 'Fail' }
      ]
    }
  };

  function futureDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      isAuthenticated: false,
      role: 'student', // 'student' | 'admin'
      user: {
        name: 'Amina Bello',
        email: 'amina.bello@university.edu',
        institution: 'Ahmadu Bello University',
        department: 'Computer Science',
        level: '300 Level',
        matricNo: 'U22CS1048',
        bio: 'Aspiring Full-Stack Developer & Data Enthusiast focused on building accessible tools for education.',
        targetCgpa: 4.5
      },
      gradingScaleId: 'nuc_5',
      customScale: {
        id: 'custom',
        name: 'Custom Institution Scale',
        maxPoint: 5.0,
        grades: [
          { grade: 'A', minScore: 70, point: 5.0 },
          { grade: 'B', minScore: 60, point: 4.0 },
          { grade: 'C', minScore: 50, point: 3.0 },
          { grade: 'D', minScore: 45, point: 2.0 },
          { grade: 'F', minScore: 0, point: 0.0 }
        ],
        classifications: [
          { min: 4.5, label: 'First Class / Honors' },
          { min: 3.5, label: 'Upper Standing' },
          { min: 2.5, label: 'Good Standing' },
          { min: 0, label: 'Academic Review' }
        ]
      },
      previousCgpa: 4.18,
      previousCredits: 54,
      gpaCourses: [
        { id: 'gc-1', code: 'COSC 301', title: 'Data Structures & Algorithms', credits: 3, score: 78, grade: 'A' },
        { id: 'gc-2', code: 'COSC 305', title: 'Database Management Systems', credits: 3, score: 66, grade: 'B' },
        { id: 'gc-3', code: 'COSC 309', title: 'Web Technologies', credits: 3, score: 82, grade: 'A' },
        { id: 'gc-4', code: 'MATH 303', title: 'Discrete Mathematics', credits: 2, score: 58, grade: 'C' },
        { id: 'gc-5', code: 'GENS 301', title: 'Entrepreneurship Studies', credits: 2, score: 74, grade: 'A' }
      ],
      planners: [
        { id: 'pl-1', title: 'Submit Web Technologies Mini-Site', due: futureDate(4), category: 'Assignment', done: false },
        { id: 'pl-2', title: 'Revise DBMS Normalization & SQL Joins', due: futureDate(7), category: 'Exam Prep', done: false },
        { id: 'pl-3', title: 'Prepare SIWES Application Folder', due: futureDate(12), category: 'Career', done: true }
      ],
      lectureResources: [
        { id: 'lr-1', course: 'COSC 301', title: 'Trees, Graphs & Big-O Complexity Deck', type: 'PDF Slides', url: '#' },
        { id: 'lr-2', course: 'COSC 305', title: 'ER Diagrams & Third Normal Form Workbook', type: 'Workbook', url: '#' },
        { id: 'lr-3', course: 'COSC 309', title: 'HTML5 Semantic Elements Reference Sheet', type: 'Cheat Sheet', url: '#' }
      ],
      timetable: [
        { id: 'tt-1', day: 'Mon', time: '08:00–10:00', course: 'COSC 301', room: 'LT 2' },
        { id: 'tt-2', day: 'Mon', time: '14:00–16:00', course: 'Web Lab', room: 'CS Lab B' },
        { id: 'tt-3', day: 'Tue', time: '10:00–12:00', course: 'COSC 305', room: 'Hall 1' },
        { id: 'tt-4', day: 'Wed', time: '09:00–11:00', course: 'MATH 303', room: 'Room 204' },
        { id: 'tt-5', day: 'Thu', time: '13:00–15:00', course: 'COSC 309', room: 'CS Lab A' },
        { id: 'tt-6', day: 'Fri', time: '10:00–12:00', course: 'GENS 301', room: 'Auditorium' }
      ],
      notes: [
        { id: 'nt-1', subject: 'COSC 301', title: 'Big-O Time Complexity Quick Notes', content: 'O(1) constant lookup (hash maps), O(log n) binary search, O(n) single loop, O(n log n) merge sort, O(n²) nested loops.' },
        { id: 'nt-2', subject: 'COSC 305', title: 'Database Normalization Summary', content: '1NF: Atomic columns. 2NF: No partial dependencies on composite keys. 3NF: No transitive dependencies between non-key attributes.' }
      ],
      courseProgress: {
        'web-dev-101': {
          completedLessons: ['l1', 'l2'],
          labSubmitted: false,
          quizScore: null,
          finalSubmitted: false,
          certificateId: null,
          lastAccessed: 'Today',
          sandboxHtml: null,
          sandboxCss: null,
          sandboxJs: null
        },
        'data-analysis-101': {
          completedLessons: ['l1'],
          labSubmitted: false,
          quizScore: null,
          finalSubmitted: false,
          certificateId: null,
          lastAccessed: 'Yesterday'
        },
        'financial-lit-101': {
          completedLessons: ['l1', 'l2'],
          labSubmitted: true,
          quizScore: 100,
          finalSubmitted: true,
          certificateId: 'EB-CERT-2026-FL09',
          lastAccessed: '3 days ago'
        }
      },
      opportunities: EB.INITIAL_OPPORTUNITIES,
      savedOpportunityIds: ['opp-1', 'opp-3'],
      cv: {
        fullName: 'Amina Bello',
        headline: 'Computer Science Student | Aspiring Full-Stack Developer',
        email: 'amina.bello@university.edu',
        phone: '+234 800 000 1234',
        location: 'Zaria / Remote',
        summary: 'Detail-oriented 300-level Computer Science student passionate about building responsive, accessible web applications and data-driven student tools.',
        education: 'B.Sc. Computer Science — Ahmadu Bello University (Expected 2027)',
        skills: 'HTML5, CSS3, JavaScript, SQL, Git, UI Design, Technical Writing',
        experience: 'Campus Tech Guild — Frontend Lead (2025–Present)\n• Built event registration page used by 320+ students.\n• Mentored 18 beginners in responsive CSS layouts.',
        projects: 'EduBridge Multi-Scale GPA Calculator — Web app supporting NUC 5.0, US 4.0, AU 7.0 & custom grading scales.'
      },
      portfolioProjects: [
        { id: 'pj-1', title: 'Campus Study Room Finder', tags: 'HTML, CSS, JavaScript', description: 'Responsive booking prototype allowing students to reserve library pods in real time.', link: 'https://github.com' },
        { id: 'pj-2', title: 'Monthly Student Budget Planner', tags: 'Financial Literacy, JS', description: 'Applies the 50/30/20 rule with live savings projections.', link: 'https://github.com' }
      ],
      skills: [
        { id: 'sk-1', name: 'HTML5 & Semantic Markup', category: 'Technical', level: 85 },
        { id: 'sk-2', name: 'CSS Grid & Responsive Design', category: 'Technical', level: 78 },
        { id: 'sk-3', name: 'JavaScript & DOM APIs', category: 'Technical', level: 68 },
        { id: 'sk-4', name: 'SQL & Data Cleaning', category: 'Analytics', level: 60 },
        { id: 'sk-5', name: 'Public Speaking & STAR Pitching', category: 'Soft Skill', level: 72 }
      ],
      applications: [
        { id: 'ap-1', org: 'Andela & Partner Labs', role: 'SIWES Software Intern', stage: 'Interviewing', deadline: futureDate(14) },
        { id: 'ap-2', org: 'Flutterwave Engineering', role: 'Data Industrial Intern', stage: 'Applied', deadline: futureDate(27) },
        { id: 'ap-3', org: 'NLNG Foundation', role: 'Undergraduate Merit Scholar', stage: 'Saved', deadline: futureDate(21) }
      ],
      employmentChecklist: EB.EMPLOYMENT_CHECKLIST,
      communityPosts: EB.INITIAL_COMMUNITY_POSTS,
      studyGroups: EB.INITIAL_STUDY_GROUPS,
      testimonials: [], // Intentionally empty until genuine student testimonials are submitted!
      notifications: [
        { id: 'n-1', title: 'SIWES Placement Deadline Soon', body: 'Andela SIWES placement closes in 14 days.', unread: true, time: '10m ago' },
        { id: 'n-2', title: 'Certificate Issued!', body: 'Your Financial Literacy certificate (EB-CERT-2026-FL09) is ready.', unread: true, time: '2d ago' },
        { id: 'n-3', title: '2 Opportunities Awaiting Admin Review', body: 'Switch to Admin Review in Opportunity Centre to verify listings.', unread: false, time: '3d ago' }
      ]
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  EB.getState = () => state;

  EB.saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage quota fallback — keep running in memory
    }
  };

  EB.resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    EB.toast('Demo data restored to defaults.', 'info');
  };

  EB.getActiveScale = () => {
    if (state.gradingScaleId === 'custom') return state.customScale;
    return EB.GRADING_SCALES[state.gradingScaleId] || EB.GRADING_SCALES.nuc_5;
  };

  EB.computeCourseProgressPct = (courseId) => {
    const course = EB.COURSES.find(c => c.id === courseId);
    if (!course) return 0;
    const p = state.courseProgress[courseId] || { completedLessons: [], labSubmitted: false, quizScore: null, finalSubmitted: false };
    const totalSteps = course.videoLessons.length + 3; // lessons + practical lab + quiz + final
    let done = Math.min((p.completedLessons || []).length, course.videoLessons.length);
    if (p.labSubmitted) done += 1;
    if (p.quizScore !== null && p.quizScore >= 50) done += 1;
    if (p.finalSubmitted) done += 1;
    return Math.round((done / totalSteps) * 100);
  };

  EB.calculateGpaStats = () => {
    const scale = EB.getActiveScale();
    const pointByGrade = {};
    scale.grades.forEach(g => { pointByGrade[g.grade] = Number(g.point); });

    let semCredits = 0;
    let semQualityPoints = 0;
    state.gpaCourses.forEach(c => {
      const credits = Number(c.credits) || 0;
      const gp = pointByGrade[c.grade] !== undefined ? pointByGrade[c.grade] : 0;
      semCredits += credits;
      semQualityPoints += credits * gp;
    });

    const semGpa = semCredits > 0 ? semQualityPoints / semCredits : 0;
    const prevCredits = Number(state.previousCredits) || 0;
    const prevGpa = Math.min(Number(state.previousCgpa) || 0, scale.maxPoint);
    const totalCredits = semCredits + prevCredits;
    const cgpa = totalCredits > 0 ? ((prevGpa * prevCredits) + semQualityPoints) / totalCredits : semGpa;

    const classificationObj = scale.classifications.find(cl => cgpa >= cl.min) || scale.classifications[scale.classifications.length - 1];
    return {
      scale,
      semCredits,
      semQualityPoints,
      semGpa,
      totalCredits,
      cgpa,
      classification: classificationObj ? classificationObj.label : ''
    };
  };
})(window.EduBridge);
