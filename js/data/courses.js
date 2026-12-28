/* ==========================================================================
   EduBridge — Learning Centre Data (All 11 Required Categories)
   Every course contains: introduction, learning objectives, video lessons,
   written notes, hands-on practical lab, quiz, final assessment & certificate.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.COURSE_CATEGORIES = [
    { id: 'Web Development', icon: 'code', color: 'linear-gradient(135deg,#4f46e5,#06b6d4)' },
    { id: 'Software Engineering', icon: 'terminal', color: 'linear-gradient(135deg,#1e293b,#4f46e5)' },
    { id: 'Data Analysis', icon: 'barChart', color: 'linear-gradient(135deg,#0d9488,#0284c7)' },
    { id: 'Cyber Security', icon: 'lock', color: 'linear-gradient(135deg,#be123c,#4f46e5)' },
    { id: 'Artificial Intelligence', icon: 'cpu', color: 'linear-gradient(135deg,#7c3aed,#ec4899)' },
    { id: 'Graphic Design', icon: 'palette', color: 'linear-gradient(135deg,#ea580c,#db2777)' },
    { id: 'Digital Marketing', icon: 'megaphone', color: 'linear-gradient(135deg,#d97706,#ea580c)' },
    { id: 'Business Management', icon: 'briefcase', color: 'linear-gradient(135deg,#0f766e,#1d4ed8)' },
    { id: 'Financial Literacy', icon: 'dollar', color: 'linear-gradient(135deg,#059669,#0d9488)' },
    { id: 'Communication Skills', icon: 'message', color: 'linear-gradient(135deg,#0284c7,#6366f1)' },
    { id: 'Medical Courses Lessons', icon: 'stethoscope', color: 'linear-gradient(135deg,#e11d48,#0d9488)' }
  ];

  EB.COURSES = [
    {
      id: 'web-dev-101',
      title: 'Full-Stack Web Development: Build Real Websites',
      category: 'Web Development',
      level: 'Beginner–Intermediate',
      duration: '8 weeks',
      instructor: 'Dr. Tunde Adeyemi',
      rating: 4.9,
      enrolled: 4820,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
      intro: 'Move beyond passively watching HTML tutorials. In this project-driven course you will architect, style, script, and publish a real responsive website using semantic HTML5, modern CSS Grid/Flexbox, and interactive JavaScript.',
      objectives: [
        'Structure accessible, semantic web pages using HTML5 landmarks.',
        'Build responsive layouts with CSS Flexbox, Grid, and custom properties.',
        'Add dynamic DOM interactivity and state handling with JavaScript.',
        'Build and preview a complete live personal portfolio or landing website.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Semantic HTML5 & Document Architecture', duration: '14:20', summary: 'Learn how headers, nav, main, sections, and articles power SEO and accessibility.' },
        { id: 'l2', title: 'Modern CSS Layouts: Flexbox & Grid Mastery', duration: '18:45', summary: 'Design responsive cards, navigation bars, and multi-column grids without hacks.' },
        { id: 'l3', title: 'JavaScript Interactivity & Event Handling', duration: '21:10', summary: 'Wire click events, form validation, dynamic DOM updates, and local state.' },
        { id: 'l4', title: 'Building & Shipping Your Real Portfolio Site', duration: '24:00', summary: 'Assemble all sections, test responsiveness on mobile widths, and prepare for deployment.' }
      ],
      notes: [
        { heading: '1. Semantic HTML Skeleton', body: 'Always start with <!DOCTYPE html>, a descriptive <title>, and viewport meta tag. Prefer <header>, <nav>, <main>, <section>, and <footer> over generic <div> wrappers.' },
        { heading: '2. Mobile-First Responsive CSS', body: 'Use CSS Grid with repeat(auto-fit, minmax(220px, 1fr)) so cards automatically wrap on smaller screens without rigid breakpoints.' },
        { heading: '3. Interactive JS Pattern', body: 'Select elements with document.querySelector(), attach addEventListener(), update classList or textContent cleanly, and always preventDefault() on SPA form submissions.' }
      ],
      practicalLab: {
        type: 'web-sandbox',
        title: 'Live Website Builder Lab — Build Your Real Portfolio Website',
        instructions: 'Edit the HTML, CSS, and JavaScript below and watch your real website render live on the right! Try changing your name, adding a new project card, tweaking colors, or wiring the Hire Me button.',
        starterHtml: `<header class="site-header">
  <h2>Amina Bello</h2>
  <nav>
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<section class="hero" id="about">
  <span class="tag">Computer Science Student</span>
  <h1>Building modern web experiences.</h1>
  <p>I design and develop fast, accessible websites that solve real campus and community problems.</p>
  <button id="ctaBtn">View My Work</button>
</section>

<section class="projects" id="projects">
  <h3>Featured Projects</h3>
  <div class="grid">
    <article class="card">
      <h4>Campus Study Finder</h4>
      <p>Helps students book quiet library rooms in real time.</p>
    </article>
    <article class="card">
      <h4>CGPA Planner App</h4>
      <p>Supports multi-scale university grading configurations.</p>
    </article>
  </div>
</section>

<footer id="contact">
  <p id="statusMsg">Ready to collaborate on internships &amp; open-source!</p>
</footer>`,
        starterCss: `* { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
body { background: #f8fafc; color: #0f172a; line-height: 1.5; }
.site-header { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; background: #fff; border-bottom: 1px solid #e2e8f0; }
.site-header h2 { font-size: 1rem; color: #4f46e5; }
.site-header nav { display: flex; gap: 14px; font-size: 0.85rem; }
.site-header a { color: #334155; text-decoration: none; font-weight: 600; }
.hero { padding: 36px 20px; text-align: center; background: linear-gradient(135deg,#1e1b4b,#4338ca); color: #fff; }
.tag { display: inline-block; font-size: 0.72rem; background: rgba(255,255,255,0.18); padding: 4px 10px; border-radius: 99px; margin-bottom: 10px; }
.hero h1 { font-size: 1.65rem; margin-bottom: 10px; }
.hero p { font-size: 0.9rem; opacity: 0.9; max-width: 440px; margin: 0 auto 18px; }
button { background: #14b8a6; color: #fff; border: none; padding: 10px 20px; border-radius: 99px; font-weight: 700; cursor: pointer; }
button:hover { background: #0d9488; }
.projects { padding: 24px 20px; }
.projects h3 { margin-bottom: 12px; font-size: 1.05rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.card { background: #fff; padding: 14px; border-radius: 12px; border: 1px solid #e2e8f0; }
.card h4 { color: #4f46e5; margin-bottom: 4px; font-size: 0.95rem; }
.card p { font-size: 0.82rem; color: #64748b; }
footer { text-align: center; padding: 16px; font-size: 0.8rem; color: #475569; border-top: 1px solid #e2e8f0; }`,
        starterJs: `const btn = document.getElementById('ctaBtn');
const statusMsg = document.getElementById('statusMsg');

btn.addEventListener('click', () => {
  statusMsg.textContent = 'Awesome! You just triggered interactive JavaScript in your live website.';
  statusMsg.style.color = '#0f766e';
  statusMsg.style.fontWeight = '700';
  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});`,
        checklist: [
          'Includes a semantic <header>, <nav>, <section>, and <footer>',
          'Uses a responsive CSS Grid or Flexbox layout',
          'Contains at least 2 project or feature cards',
          'Adds interactive JavaScript behavior'
        ]
      },
      quiz: [
        { q: 'Which HTML5 element best represents the primary navigation links?', options: ['<section>', '<nav>', '<div>', '<aside>'], answer: 1 },
        { q: 'Which CSS property enables a responsive grid that wraps automatically?', options: ['grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))', 'float: left', 'position: absolute', 'display: inline'], answer: 0 },
        { q: 'Which method attaches an event handler to a button in JavaScript?', options: ['button.listen()', 'button.attachEvent()', 'button.addEventListener()', 'button.bindClick()'], answer: 2 }
      ],
      finalAssessment: {
        prompt: 'Submit a summary of the real website you built in the Live Website Builder Lab (its purpose, key HTML/CSS layout decisions, and JavaScript interaction).',
        passingScore: 67
      }
    },
    {
      id: 'soft-eng-201',
      title: 'Software Engineering Principles & Clean Architecture',
      category: 'Software Engineering',
      level: 'Intermediate',
      duration: '7 weeks',
      instructor: 'Engr. Chidi Okonkwo',
      rating: 4.8,
      enrolled: 3190,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #1e293b 0%, #4f46e5 100%)',
      intro: 'Learn how production engineering teams design modular software, write automated unit tests, manage Git workflows, and ship reliable systems.',
      objectives: [
        'Apply SOLID principles and modular decomposition to real codebases.',
        'Write deterministic unit tests and handle edge cases.',
        'Design REST APIs and clear database schemas.',
        'Document engineering tradeoffs in an Architecture Decision Record (ADR).'
      ],
      videoLessons: [
        { id: 'l1', title: 'Modular Design & SOLID in Practice', duration: '17:30', summary: 'Break monolithic scripts into cohesive, testable functions.' },
        { id: 'l2', title: 'Git Branching, PR Reviews & CI Basics', duration: '15:10', summary: 'Collaborate cleanly without breaking main.' },
        { id: 'l3', title: 'Test-Driven Development with Live Assertions', duration: '19:40', summary: 'Write failing tests first, implement, then refactor safely.' }
      ],
      notes: [
        { heading: 'Single Responsibility Principle', body: 'Every module or function should have one clear reason to change. Separate data fetching, business rules, and UI rendering.' },
        { heading: 'Writing Useful Unit Tests', body: 'Follow Arrange-Act-Assert. Test normal paths, empty inputs, boundary values, and invalid inputs.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Engineering Lab: Refactor & Write Unit Test Assertions',
        instructions: 'Design a clean function to calculate letter grades and write 3 real unit test cases below. Use the automated lab checker to verify your test coverage plan.',
        promptLabel: 'Your Implementation & Test Suite (JavaScript / Pseudocode)',
        starterCode: `function calculateDiscount(amount, isStudent) {
  if (amount < 0) throw new Error('Invalid amount');
  const rate = isStudent ? 0.15 : 0;
  return Number((amount * (1 - rate)).toFixed(2));
}

// Write 3 test assertions below:
// 1. Standard price (100, false) => 100
// 2. Student discount (100, true) => 85
// 3. Negative amount (-10, true) => throws Error`,
        checklist: [
          'Handles invalid or negative edge cases',
          'Includes at least 3 Arrange-Act-Assert test cases',
          'Function has a single clear responsibility'
        ]
      },
      quiz: [
        { q: 'What does the "S" in SOLID stand for?', options: ['Static Typing', 'Single Responsibility Principle', 'Server Rendering', 'Sequential Execution'], answer: 1 },
        { q: 'Which pattern structures clean unit tests?', options: ['Copy-Paste-Run', 'Arrange-Act-Assert', 'Loop-Break-Exit', 'Try-Ignore-Continue'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Write a concise Architecture Decision Record (ADR) choosing a backend stack and testing strategy for a student hostel booking platform.',
        passingScore: 50
      }
    },
    {
      id: 'data-analysis-101',
      title: 'Practical Data Analysis with SQL, Spreadsheets & Dashboards',
      category: 'Data Analysis',
      level: 'Beginner–Intermediate',
      duration: '6 weeks',
      instructor: 'Fatima Danjuma, MSc',
      rating: 4.9,
      enrolled: 4050,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
      intro: 'Transform messy spreadsheets into decision-ready insights. Clean real datasets, write analytical summaries, calculate KPIs, and visualize live bar charts right inside the browser.',
      objectives: [
        'Clean missing values, duplicates, and inconsistent categories.',
        'Compute averages, growth rates, and cohort comparisons.',
        'Write SQL GROUP BY and JOIN queries to aggregate business data.',
        'Build an interactive data visualization and executive summary.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Data Cleaning & Exploratory Profiling', duration: '16:00', summary: 'Detect nulls, outliers, and skewed distributions early.' },
        { id: 'l2', title: 'SQL Aggregations: GROUP BY, HAVING & JOINs', duration: '20:25', summary: 'Answer multi-table business questions quickly.' },
        { id: 'l3', title: 'Storytelling with Charts & KPIs', duration: '14:50', summary: 'Choose the right visual and highlight actionable takeaways.' }
      ],
      notes: [
        { heading: 'Mean vs Median', body: 'When a dataset contains extreme outliers (like executive salaries), prefer the median over the mean for a truthful center.' },
        { heading: 'SQL Query Order', body: 'Remember logical execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.' }
      ],
      practicalLab: {
        type: 'data-lab',
        title: 'Live Data Analysis Lab — Interactive CSV Chart & Insight Builder',
        instructions: 'Edit the CSV dataset below (Category,Value) representing monthly campus bookshop sales or student enrollment, click Analyze & Plot, and record your business insight!',
        starterCode: `Category,Value
Web Dev,480
Data Analysis,405
AI & ML,390
Cyber Security,295
Graphic Design,260
Finance,215`,
        checklist: [
          'Dataset contains at least 5 clean rows',
          'Identifies top-performing and lowest-performing category',
          'States one concrete recommendation based on the chart'
        ]
      },
      quiz: [
        { q: 'Which SQL clause filters grouped aggregate results?', options: ['WHERE', 'HAVING', 'LIMIT', 'DISTINCT'], answer: 1 },
        { q: 'Which measure is least sensitive to extreme outliers?', options: ['Mean', 'Median', 'Range', 'Sum'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Analyze the CSV chart you generated and write a 3-sentence executive summary for a university director.',
        passingScore: 50
      }
    },
    {
      id: 'cyber-sec-101',
      title: 'Cyber Security Essentials & Practical Defense Lab',
      category: 'Cyber Security',
      level: 'Beginner',
      duration: '6 weeks',
      instructor: 'Samuel Okafor, CISSP',
      rating: 4.8,
      enrolled: 2940,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #be123c 0%, #4f46e5 100%)',
      intro: 'Develop practical defensive instincts against phishing, weak authentication, SQL injection, and insecure networks with real log triage exercises.',
      objectives: [
        'Apply the CIA triad (Confidentiality, Integrity, Availability).',
        'Spot phishing indicators and social engineering tactics.',
        'Interpret authentication logs to identify brute-force attempts.',
        'Recommend strong hardening controls including MFA and least privilege.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Threat Modeling & The CIA Triad', duration: '13:40', summary: 'Prioritize risks before picking security tools.' },
        { id: 'l2', title: 'Phishing Analysis & Account Hardening', duration: '17:05', summary: 'Inspect headers, lookalike domains, and MFA flows.' },
        { id: 'l3', title: 'Basic SOC Log Triage', duration: '19:15', summary: 'Detect suspicious login bursts and escalate incidents.' }
      ],
      notes: [
        { heading: 'Least Privilege', body: 'Users and services should receive only the minimum permissions necessary to perform their job.' },
        { heading: 'Defense in Depth', body: 'Never rely on a single firewall or password. Layer MFA, encryption, monitoring, and regular backups.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Incident Triage Lab — Analyze Suspicious Auth Logs',
        instructions: 'Review the simulated server log entries below. Identify the suspicious IP, attack pattern, affected account, and write your remediation actions.',
        promptLabel: 'Incident Report & Remediation Plan',
        starterCode: `[LOG SAMPLE]
08:11:02 FAIL user=admin ip=185.220.101.4
08:11:05 FAIL user=admin ip=185.220.101.4
08:11:08 FAIL user=admin ip=185.220.101.4
08:11:12 SUCCESS user=admin ip=185.220.101.4

My Findings:
- Attack Type: 
- Suspicious IP: 
- Immediate Containment: 
- Long-Term Fix: `,
        checklist: [
          'Correctly identifies brute-force credential attack',
          'Specifies immediate IP block / session revoke',
          'Recommends MFA and rate limiting'
        ]
      },
      quiz: [
        { q: 'What does "I" in the CIA security triad stand for?', options: ['Internet', 'Integrity', 'Identity', 'Inspection'], answer: 1 },
        { q: 'Which control best stops stolen passwords from giving account access?', options: ['Longer usernames', 'Multi-Factor Authentication (MFA)', 'Clearing browser cache', 'Dark mode'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Draft a short security checklist for a student startup launching its first web application.',
        passingScore: 50
      }
    },
    {
      id: 'ai-foundations-101',
      title: 'Artificial Intelligence & Applied Machine Learning Lab',
      category: 'Artificial Intelligence',
      level: 'Intermediate',
      duration: '8 weeks',
      instructor: 'Dr. Zainab Mohammed',
      rating: 4.9,
      enrolled: 3670,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
      intro: 'Build intuition for supervised learning, evaluation metrics, prompt engineering, and responsible AI deployment through hands-on experimentation.',
      objectives: [
        'Distinguish classification, regression, and clustering problems.',
        'Avoid overfitting with proper train/validation/test splits.',
        'Evaluate models using precision, recall, and F1 score.',
        'Design structured, grounded prompts and safety checks for LLM apps.'
      ],
      videoLessons: [
        { id: 'l1', title: 'How Machines Learn from Data', duration: '18:20', summary: 'Features, labels, loss functions, and generalization.' },
        { id: 'l2', title: 'Evaluating Models Beyond Accuracy', duration: '16:45', summary: 'Why accuracy misleads on imbalanced datasets.' },
        { id: 'l3', title: 'Responsible AI & Prompt Engineering', duration: '21:00', summary: 'Reduce hallucinations and audit bias before launch.' }
      ],
      notes: [
        { heading: 'Overfitting vs Underfitting', body: 'An overfitted model memorizes training noise and performs poorly on unseen data. Regularization and more diverse data help.' },
        { heading: 'Precision vs Recall', body: 'In medical screening, high recall matters because missing a positive case is costly; in spam filters, high precision prevents blocking real emails.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'AI System Design Lab — Specify a Real ML Use Case',
        instructions: 'Design an AI feature for education or healthcare: define inputs, label, model type, evaluation metric, and bias/safety guardrail.',
        promptLabel: 'ML Specification & Prompt Design',
        starterCode: `Project Title: Early Student Dropout Risk Alert
1. Problem Type (Classification/Regression): 
2. Input Features: 
3. Evaluation Metric & Why: 
4. Bias / Fairness Mitigation: `,
        checklist: [
          'Clearly maps problem type to business goal',
          'Selects appropriate metric beyond raw accuracy',
          'Includes human-in-the-loop or fairness safeguard'
        ]
      },
      quiz: [
        { q: 'Which metric is critical when missing a positive medical case is very dangerous?', options: ['Recall', 'Disk Size', 'Learning Rate', 'Latency'], answer: 0 },
        { q: 'What causes overfitting?', options: ['Too little data/excess complexity memorizing training noise', 'Adding test labels', 'Renaming columns', 'Using clean data'], answer: 0 }
      ],
      finalAssessment: {
        prompt: 'Write a 4-sentence evaluation plan explaining how you would verify an AI study tutor gives accurate, unbiased answers.',
        passingScore: 50
      }
    },
    {
      id: 'graphic-design-101',
      title: 'Graphic Design & Brand Visual Identity Studio',
      category: 'Graphic Design',
      level: 'Beginner',
      duration: '5 weeks',
      instructor: 'Kemi Adebayo',
      rating: 4.8,
      enrolled: 2410,
      popular: false,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #ea580c 0%, #db2777 100%)',
      intro: 'Master typography, color harmony, visual hierarchy, and layout grids by designing real brand cards and event posters live in the studio.',
      objectives: [
        'Apply contrast, alignment, repetition, and proximity (CRAP).',
        'Pair readable display and body fonts effectively.',
        'Build accessible color palettes with WCAG contrast.',
        'Export a live interactive brand poster card.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Visual Hierarchy & Composition', duration: '14:15', summary: 'Guide the viewer eye in 3 seconds.' },
        { id: 'l2', title: 'Color Theory & Accessible Contrast', duration: '12:50', summary: 'Create balanced brand palettes that print and render crisply.' }
      ],
      notes: [
        { heading: 'The 60-30-10 Rule', body: 'Use 60% dominant neutral, 30% secondary brand tone, and 10% accent color for focal CTAs.' }
      ],
      practicalLab: {
        type: 'web-sandbox',
        title: 'Brand Poster Studio — Design a Real Visual Poster Card',
        instructions: 'Customize the colors, typography, tagline, and layout inside HTML/CSS to craft a real social media or campus event poster and preview it instantly!',
        starterHtml: `<div class="poster">
  <div class="badge">CAMPUS SUMMIT 2027</div>
  <h1>Design Your Future.</h1>
  <p>A one-day creative workshop on UI, Branding &amp; Typography.</p>
  <div class="details">
    <span>Sat, May 16</span>
    <span>•</span>
    <span>Innovation Hub</span>
  </div>
</div>`,
        starterCss: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f1f5f9; font-family: system-ui, sans-serif; padding: 20px; }
.poster { width: 100%; max-width: 380px; padding: 38px 30px; border-radius: 24px; background: linear-gradient(145deg, #ea580c, #be185d); color: #fff; box-shadow: 0 24px 48px -12px rgba(190,24,93,0.45); }
.badge { display: inline-block; font-size: 0.7rem; letter-spacing: 0.12em; font-weight: 800; padding: 5px 12px; border-radius: 99px; background: rgba(255,255,255,0.22); margin-bottom: 18px; }
h1 { font-size: 2.3rem; line-height: 1.05; margin: 0 0 14px; letter-spacing: -0.03em; }
p { opacity: 0.92; font-size: 0.95rem; margin: 0 0 26px; }
.details { display: flex; gap: 10px; font-weight: 700; font-size: 0.85rem; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.28); }`,
        starterJs: `console.log('Poster studio ready — customize colors & copy!');`,
        checklist: [
          'Uses clear visual hierarchy (title > subtitle > details)',
          'Applies balanced color contrast',
          'Follows the 60-30-10 color principle'
        ]
      },
      quiz: [
        { q: 'In the 60-30-10 color rule, what is the 10% reserved for?', options: ['Background canvas', 'Accent/CTA highlights', 'Body paragraphs', 'Shadows'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Explain your font pairing and color contrast choices in the poster you designed.',
        passingScore: 100
      }
    },
    {
      id: 'digital-marketing-101',
      title: 'Digital Marketing, SEO & Campaign Analytics',
      category: 'Digital Marketing',
      level: 'Beginner',
      duration: '5 weeks',
      instructor: 'Ngozi Eze',
      rating: 4.7,
      enrolled: 2280,
      popular: false,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
      intro: 'Craft high-converting campaigns across search, social, and email while measuring real metrics like CTR, CAC, and conversion rate.',
      objectives: [
        'Build a customer persona and value proposition.',
        'Optimize landing pages for SEO and clear CTAs.',
        'Calculate CTR, CPA, and campaign ROI.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Marketing Funnels & Conversion Copy', duration: '15:10', summary: 'Write hooks that match audience intent.' },
        { id: 'l2', title: 'SEO Basics & Analytics KPIs', duration: '16:40', summary: 'Track what drives real signups, not vanity likes.' }
      ],
      notes: [
        { heading: 'Funnel Stages', body: 'Awareness → Consideration → Conversion → Retention. Align each ad and landing page with one clear next action.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Campaign Lab — Build a Complete Product Launch Campaign',
        instructions: 'Draft a launch campaign brief including target persona, ad headline, landing page CTA, email subject line, and measurable KPI target.',
        promptLabel: 'Your Campaign Brief',
        starterCode: `Campaign: EduBridge Back-to-Campus Drive
Target Audience: 
Primary Ad Hook (max 12 words): 
Landing Page CTA: 
Email Subject Line: 
Target Conversion Rate & Budget: `,
        checklist: [
          'Defines a specific target student persona',
          'Includes a compelling, measurable CTA',
          'Specifies conversion KPI (not just impressions)'
        ]
      },
      quiz: [
        { q: 'Which metric measures clicks divided by impressions?', options: ['ROI', 'CTR (Click-Through Rate)', 'LTV', 'NPS'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Describe how you would A/B test two headlines to improve sign-ups by 20%.',
        passingScore: 100
      }
    },
    {
      id: 'business-mgmt-101',
      title: 'Business Management, Strategy & Entrepreneurship',
      category: 'Business Management',
      level: 'Beginner–Intermediate',
      duration: '6 weeks',
      instructor: 'Prof. Musa Ibrahim',
      rating: 4.8,
      enrolled: 1980,
      popular: false,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #0f766e 0%, #1d4ed8 100%)',
      intro: 'Learn strategic planning, operations, team leadership, and lean startup validation by drafting a real Business Model Canvas & SWOT analysis.',
      objectives: [
        'Draft a complete SWOT analysis for an organization.',
        'Structure value propositions, revenue streams, and unit economics.',
        'Manage cross-functional projects with clear OKRs.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Business Model Canvas & Value Proposition', duration: '17:00', summary: 'Map customers, channels, costs, and revenue on one page.' },
        { id: 'l2', title: 'Leadership, Delegation & OKRs', duration: '15:25', summary: 'Align teams around measurable quarterly outcomes.' }
      ],
      notes: [
        { heading: 'OKRs vs To-Do Lists', body: 'An Objective states what you want to achieve; Key Results measure whether you actually moved the needle.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Strategy Lab — Complete a Real Business Model & SWOT Canvas',
        instructions: 'Fill out the business strategy template for a student-led venture or campus service you want to launch.',
        promptLabel: 'Your Business Canvas & SWOT',
        starterCode: `Venture Name: 
Value Proposition: 
Revenue Model: 
Strengths: 
Weaknesses: 
Opportunities: 
Threats: `,
        checklist: [
          'Defines a clear customer problem and value proposition',
          'Specifies sustainable revenue stream',
          'Completes all 4 SWOT quadrants'
        ]
      },
      quiz: [
        { q: 'In SWOT analysis, which two factors are internal to the organization?', options: ['Strengths & Weaknesses', 'Opportunities & Threats', 'Costs & Taxes', 'Sales & Marketing'], answer: 0 }
      ],
      finalAssessment: {
        prompt: 'Write 1 Objective and 3 measurable Key Results (OKRs) for launching your venture in 90 days.',
        passingScore: 100
      }
    },
    {
      id: 'financial-lit-101',
      title: 'Personal Financial Literacy, Budgeting & Investing',
      category: 'Financial Literacy',
      level: 'Beginner',
      duration: '4 weeks',
      instructor: 'Tope Ogunleye, CFA',
      rating: 4.9,
      enrolled: 3310,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
      intro: 'Take control of student allowances, internships stipends, emergency funds, and compound investing with an interactive monthly budget simulator.',
      objectives: [
        'Apply the 50/30/20 budgeting framework.',
        'Build a 3–6 month emergency savings plan.',
        'Understand compound interest, inflation, and diversification.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Smart Budgeting on a Student Income', duration: '12:40', summary: 'Track essentials, flexible spending, and automatic savings.' },
        { id: 'l2', title: 'Compound Interest & Investing Basics', duration: '16:10', summary: 'Why starting early beats trying to time the market.' }
      ],
      notes: [
        { heading: 'The 50/30/20 Rule', body: 'Allocate 50% of net income to Needs, 30% to Wants, and 20% to Savings/Debt Repayment.' }
      ],
      practicalLab: {
        type: 'budget-lab',
        title: 'Interactive Budget Lab — Build Your Real Monthly Financial Plan',
        instructions: 'Adjust your monthly income, needs, wants, and savings goal below to calculate your live financial health ratio and 1-year savings projection!',
        checklist: [
          'Allocates income across needs, wants, and savings',
          'Keeps savings rate at or above 20%',
          'Calculates emergency fund target'
        ]
      },
      quiz: [
        { q: 'In the 50/30/20 rule, what share goes to Savings and Debt Repayment?', options: ['10%', '20%', '30%', '50%'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Write a 3-step action plan explaining how you will build your first emergency fund over the next 6 months.',
        passingScore: 100
      }
    },
    {
      id: 'comm-skills-101',
      title: 'Professional Communication, Public Speaking & Writing',
      category: 'Communication Skills',
      level: 'Beginner',
      duration: '4 weeks',
      instructor: 'Grace Nwosu',
      rating: 4.8,
      enrolled: 2150,
      popular: false,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
      intro: 'Communicate with clarity in presentations, scholarship interviews, academic papers, and workplace emails.',
      objectives: [
        'Structure persuasive arguments using Hook → Story → Evidence → Call to Action.',
        'Write concise, professional emails and executive memos.',
        'Deliver confident elevator pitches and STAR interview answers.'
      ],
      videoLessons: [
        { id: 'l1', title: 'Structuring Memorable Presentations', duration: '13:30', summary: 'Eliminate filler slides and anchor your main message.' },
        { id: 'l2', title: 'Executive Email & STAR Storytelling', duration: '11:55', summary: 'Write messages busy leaders actually read.' }
      ],
      notes: [
        { heading: 'The STAR Method', body: 'Situation → Task → Action → Result. Quantify the Result whenever possible during interviews.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Pitch & Email Lab — Craft Your Real 60-Second Elevator Pitch',
        instructions: 'Write a crisp 60-second self-introduction pitch for a scholarship panel or internship recruiter using the STAR + Goal structure.',
        promptLabel: 'Your Elevator Pitch Draft',
        starterCode: `Hook (Who I am & my focus): 
Key Project / Achievement (Action + Result): 
What I am looking for next: 
Closing Question: `,
        checklist: [
          'Opens with a clear role and focus area',
          'Includes one concrete achievement with outcome',
          'Ends with a confident next step'
        ]
      },
      quiz: [
        { q: 'What does the "R" in the STAR interview method stand for?', options: ['Research', 'Result', 'Role', 'Review'], answer: 1 }
      ],
      finalAssessment: {
        prompt: 'Rewrite a vague email requesting an internship meeting into a crisp 4-sentence professional message.',
        passingScore: 100
      }
    },
    {
      id: 'medical-foundations-101',
      title: 'Clinical Foundations: Anatomy, Triage & SOAP Notes',
      category: 'Medical Courses Lessons',
      level: 'Intermediate',
      duration: '8 weeks',
      instructor: 'Dr. Halima Yusuf, MBBS',
      rating: 4.9,
      enrolled: 2890,
      popular: true,
      certificateEligible: true,
      gradient: 'linear-gradient(135deg, #e11d48 0%, #0d9488 100%)',
      intro: 'Strengthen preclinical and bedside reasoning through structured vital-sign interpretation, clinical communication, and real SOAP documentation practice.',
      objectives: [
        'Interpret core vital signs and recognize red-flag symptoms.',
        'Structure patient documentation using the SOAP format.',
        'Apply empathetic, clear history-taking questions.',
        'Understand differential diagnosis prioritization (for educational training).'
      ],
      videoLessons: [
        { id: 'l1', title: 'Vital Signs & Rapid Red-Flag Screening', duration: '19:20', summary: 'Recognize abnormal HR, BP, RR, Temp, and SpO2 trends.' },
        { id: 'l2', title: 'Mastering Clinical SOAP Documentation', duration: '16:50', summary: 'Turn patient conversations into clear clinical notes.' }
      ],
      notes: [
        { heading: 'SOAP Note Structure', body: 'Subjective (chief complaint & history), Objective (vitals & exam findings), Assessment (working differential), Plan (workup, treatment, follow-up).' },
        { heading: 'Educational Notice', body: 'Case labs are strictly for academic study and clinical reasoning practice, not live patient care.' }
      ],
      practicalLab: {
        type: 'workspace',
        title: 'Clinical Case Lab — Draft a Structured SOAP Note',
        instructions: 'Review the educational case vignette below and complete all four SOAP sections accurately.',
        promptLabel: 'Case: 22yo student with 2-day fever, sore throat, HR 98, Temp 38.6°C, BP 116/74, SpO2 98%',
        starterCode: `S (Subjective): 
O (Objective): 
A (Assessment / Differentials): 
P (Plan & Safety-Netting): `,
        checklist: [
          'Documents Subjective symptoms and duration',
          'Includes Objective vital signs accurately',
          'Lists at least 2 reasonable differentials in Assessment',
          'Adds clear follow-up and red-flag return precautions in Plan'
        ]
      },
      quiz: [
        { q: 'Which letter of SOAP contains vital signs and physical exam findings?', options: ['S — Subjective', 'O — Objective', 'A — Assessment', 'P — Plan'], answer: 1 },
        { q: 'What is a typical normal resting adult SpO2 range on room air?', options: ['70–80%', '82–88%', '95–100%', '105–115%'], answer: 2 }
      ],
      finalAssessment: {
        prompt: 'Explain two red-flag symptoms that would warrant urgent escalation in a patient presenting with fever and headache.',
        passingScore: 50
      }
    }
  ];
})(window.EduBridge);
