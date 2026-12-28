/* ==========================================================================
   EduBridge — Opportunity Centre Seed Data
   Dates are computed relative to today so active, urgent, and auto-expired
   ("Closed") listings always behave realistically on any date.
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  EB.OPPORTUNITY_CATEGORIES = [
    'All',
    'Undergraduate Scholarship',
    'Postgraduate Scholarship',
    'International Scholarship',
    'Industrial Internship',
    'SIWES Placement',
    'Graduate Trainee',
    'Competition & Hackathon',
    'Tech Training'
  ];

  EB.INITIAL_OPPORTUNITIES = [
    {
      id: 'opp-1',
      org: 'Commonwealth Scholarship Commission',
      title: 'Commonwealth Shared Postgraduate Scholarship 2027',
      category: 'International Scholarship',
      description: 'Fully funded Master’s scholarship covering full tuition fees, return airfare, and monthly living stipend at partner UK universities.',
      eligibility: 'Undergraduate degree (Upper Second Class / First Class equivalent), citizen of an eligible Commonwealth country, demonstrated development impact.',
      location: 'United Kingdom (On-campus)',
      deadline: offsetDate(48),
      link: 'https://cscuk.fcdo.gov.uk',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-2',
      org: 'NLNG Scholarship Foundation',
      title: 'Undergraduate Merit Scholarship Programme',
      category: 'Undergraduate Scholarship',
      description: 'Annual tuition and academic grant supporting high-performing undergraduate students across accredited universities.',
      eligibility: 'Full-time 100L/200L undergraduate student with strong CGPA (≥ 3.5/5.0 or equivalent) and no conflicting oil & gas award.',
      location: 'Nigeria (All Accredited Universities)',
      deadline: offsetDate(21),
      link: 'https://www.nlng.com',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-3',
      org: 'Andela & Partner Labs',
      title: 'SIWES Software Engineering Industrial Placement',
      category: 'SIWES Placement',
      description: 'Six-month hands-on SIWES placement working directly with frontend, backend, and QA engineering squads on live products.',
      eligibility: 'Computer Science, Software Engineering, or IT students cleared by their institution for 3–6 months SIWES with valid IT letter.',
      location: 'Lagos / Hybrid',
      deadline: offsetDate(14),
      link: 'https://andela.com',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-4',
      org: 'KPMG West Africa',
      title: 'Graduate Trainee Programme — Advisory & Tech Risk',
      category: 'Graduate Trainee',
      description: 'Structured rotational graduate scheme combining mentorship, professional certification support, and client delivery across Africa.',
      eligibility: 'Final-year student or recent graduate (≤ 26 years) with Second Class Upper or equivalent across STEM, Finance, or Business.',
      location: 'Abuja & Lagos',
      deadline: offsetDate(32),
      link: 'https://kpmg.com',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-5',
      org: 'African Union Youth Hub',
      title: 'Pan-African EdTech & AI Hackathon',
      category: 'Competition & Hackathon',
      description: '48-hour collaborative buildathon challenging student teams to solve real challenges in education, health, and financial inclusion.',
      eligibility: 'Teams of 2–4 university students or recent graduates from any discipline. No prior hackathon experience required.',
      location: 'Virtual + Nairobi Finals',
      deadline: offsetDate(18),
      link: 'https://au.int',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-6',
      org: 'Flutterwave Engineering',
      title: 'Payments Product & Data Industrial Internship',
      category: 'Industrial Internship',
      description: 'Paid 12-week industrial internship building internal dashboards, SQL analytics models, and API documentation.',
      eligibility: '300L/400L students in Data Science, CS, Economics, or Engineering with basic SQL or Python/JS skills.',
      location: 'Remote (Africa)',
      deadline: offsetDate(27),
      link: 'https://flutterwave.com',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-7',
      org: 'Mastercard Foundation Scholars Program',
      title: 'Postgraduate Scholars Fellowship',
      category: 'Postgraduate Scholarship',
      description: 'Full scholarship, leadership development, mentorship, and career transition support for Master’s students at leading partner universities.',
      eligibility: 'Strong academic record, leadership potential, financial need, and commitment to giving back to communities.',
      location: 'Global Partner Universities',
      deadline: offsetDate(64),
      link: 'https://mastercardfdn.org',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-8',
      org: 'Microsoft ADC Student Guild',
      title: 'Cloud, Cyber Security & AI Bootcamp',
      category: 'Tech Training',
      description: 'Intensive 8-week instructor-led tech training programme preparing students for Azure, security fundamentals, and applied AI.',
      eligibility: 'Currently enrolled university students with a laptop and commitment to 6 hours/week of practical labs.',
      location: 'Virtual / Live Workshops',
      deadline: offsetDate(11),
      link: 'https://learn.microsoft.com',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-9',
      org: 'Chevening Alumni Network',
      title: 'Annual Leadership Essay & Research Grant (Expired Sample)',
      category: 'International Scholarship',
      description: 'This earlier cohort deadline has passed — demonstrating how EduBridge automatically marks expired listings as Closed.',
      eligibility: 'Final-year undergraduates and postgraduate researchers.',
      location: 'International / Virtual',
      deadline: offsetDate(-12),
      link: 'https://www.chevening.org',
      verificationStatus: 'Verified'
    },
    {
      id: 'opp-10',
      org: 'Federal Teaching Hospital Health Tech Unit',
      title: 'Biomedical & Health Informatics SIWES Placement',
      category: 'SIWES Placement',
      description: 'Hospital-based industrial training supporting electronic health records, lab analytics, and clinical workflow optimization.',
      eligibility: 'Students in Medicine, Public Health, Biomedical Engineering, or Health Informatics.',
      location: 'Zaria & Abuja',
      deadline: offsetDate(39),
      link: 'https://health.gov.ng',
      verificationStatus: 'Pending'
    },
    {
      id: 'opp-11',
      org: 'Zenith Innovation Lab',
      title: 'FinTech Security Analyst Trainee Cohort',
      category: 'Tech Training',
      description: 'Hands-on training programme covering SOC monitoring, web security hygiene, and risk compliance.',
      eligibility: 'Graduates and final-year students interested in Cyber Security and FinTech.',
      location: 'Lagos / Hybrid',
      deadline: offsetDate(29),
      link: 'https://www.zenithbank.com',
      verificationStatus: 'Pending'
    }
  ];
})(window.EduBridge);
