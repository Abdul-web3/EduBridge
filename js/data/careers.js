/* ==========================================================================
   EduBridge — Career Centre Data (Roadmaps, Interview Bank, Jobs, Prep)
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.CAREER_ROADMAPS = [
    {
      id: 'frontend',
      title: 'Frontend & Full-Stack Developer',
      duration: '6–9 Months',
      steps: [
        'Master semantic HTML5, responsive CSS Grid/Flexbox & accessibility',
        'Build interactive apps with modern JavaScript (DOM, fetch, async/await)',
        'Learn Git/GitHub, pull requests, and deploy 3 live portfolio projects',
        'Learn a component framework (React/Vue) + REST API integration',
        'Apply for SIWES, industrial internships, and junior roles with a live portfolio'
      ]
    },
    {
      id: 'data',
      title: 'Data Analyst / BI Specialist',
      duration: '4–6 Months',
      steps: [
        'Master spreadsheet formulas, pivot tables & data cleaning',
        'Write SQL queries (JOIN, GROUP BY, CTEs, Window Functions)',
        'Build 2 dashboard case studies using real public datasets',
        'Learn Python (pandas/matplotlib) for reproducible analysis',
        'Publish executive summaries & apply for analyst trainee programmes'
      ]
    },
    {
      id: 'cyber',
      title: 'Cyber Security Analyst',
      duration: '6–10 Months',
      steps: [
        'Understand computer networking, HTTP/TLS, DNS, and Linux basics',
        'Master the CIA triad, IAM, MFA, and OWASP Top 10 web risks',
        'Practice log triage and phishing incident response labs',
        'Earn an entry-level certification (e.g., Security+ or equivalent)',
        'Contribute to security write-ups and apply for SOC trainee cohorts'
      ]
    },
    {
      id: 'medical',
      title: 'Medical & Health Sciences Career Track',
      duration: 'Ongoing Clinical Path',
      steps: [
        'Build strong foundations in anatomy, physiology & vitals interpretation',
        'Practice structured SOAP documentation & patient communication',
        'Participate in community health outreach or clinical research',
        'Explore health informatics, epidemiology, or postgraduate fellowships',
        'Prepare CV & references for housemanship, residency, or MPH programmes'
      ]
    }
  ];

  EB.INTERVIEW_QUESTIONS = [
    {
      id: 'iq-1',
      category: 'General & HR',
      q: 'Tell me about yourself and why you are applying for this role.',
      tip: 'Use Present → Past → Future in under 90 seconds. Connect a real project you built to the company’s mission.'
    },
    {
      id: 'iq-2',
      category: 'Behavioral (STAR)',
      q: 'Describe a challenging academic or team project and how you resolved it.',
      tip: 'Structure with Situation, Task, Action, and quantified Result (e.g., "delivered 2 days early and scored 92%").'
    },
    {
      id: 'iq-3',
      category: 'Technical (Web Dev)',
      q: 'What is the difference between responsive design and adaptive design?',
      tip: 'Responsive uses fluid grids, flexible units, and media queries to continuously adapt across viewports; adaptive snaps between fixed predefined layouts.'
    },
    {
      id: 'iq-4',
      category: 'Technical (Data)',
      q: 'When would you use WHERE versus HAVING in SQL?',
      tip: 'WHERE filters individual rows before grouping; HAVING filters grouped aggregate results after GROUP BY.'
    },
    {
      id: 'iq-5',
      category: 'Technical (Security)',
      q: 'How do you protect a web login page from brute-force attacks?',
      tip: 'Combine rate limiting, account lockout/backoff, strong password hashing, MFA, and anomaly monitoring logs.'
    },
    {
      id: 'iq-6',
      category: 'Scholarship Panel',
      q: 'How will this scholarship help you create measurable impact after graduation?',
      tip: 'Tie the specific curriculum to a real local or global problem and outline concrete 1-year and 5-year milestones.'
    }
  ];

  EB.JOB_LISTINGS = [
    {
      id: 'job-1',
      title: 'Junior Frontend Engineer',
      company: 'Paystack Partner Studio',
      location: 'Lagos / Hybrid',
      type: 'Full-Time',
      salary: 'Competitive + Benefits',
      skills: ['HTML/CSS', 'JavaScript', 'Git', 'Responsive UI']
    },
    {
      id: 'job-2',
      title: 'Graduate Data Analyst',
      company: 'Meridian Analytics Africa',
      location: 'Remote',
      type: 'Full-Time',
      salary: 'Entry-Level Package',
      skills: ['SQL', 'Excel', 'Dashboards', 'Storytelling']
    },
    {
      id: 'job-3',
      title: 'Associate Cyber Security Analyst',
      company: 'ShieldCore Systems',
      location: 'Abuja / Hybrid',
      type: 'Full-Time',
      salary: 'Competitive + Cert Support',
      skills: ['Log Triage', 'Networking', 'OWASP', 'MFA']
    },
    {
      id: 'job-4',
      title: 'Clinical Research Assistant',
      company: 'Savannah Health Institute',
      location: 'Kaduna / On-site',
      type: 'Contract',
      salary: 'Research Stipend',
      skills: ['SOAP Notes', 'Data Ethics', 'Medical Writing']
    }
  ];

  EB.EMPLOYMENT_CHECKLIST = [
    { id: 'ec-1', text: 'Polish a 1-page ATS-friendly CV with quantified project impact', done: true },
    { id: 'ec-2', text: 'Publish at least 2 real projects in your EduBridge Projects Portfolio', done: false },
    { id: 'ec-3', text: 'Optimize LinkedIn headline, bio, and university credentials', done: false },
    { id: 'ec-4', text: 'Practice 5 behavioral interview answers using the STAR method', done: false },
    { id: 'ec-5', text: 'Request 2 academic or supervisor recommendation letters early', done: false },
    { id: 'ec-6', text: 'Verify official application deadlines and save copies of submissions', done: false }
  ];
})(window.EduBridge);
