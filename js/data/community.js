/* ==========================================================================
   EduBridge — Student Community Initial Discussions, Study Groups & Projects
   ========================================================================== */
window.EduBridge = window.EduBridge || {};

(function (EB) {
  EB.INITIAL_COMMUNITY_POSTS = [
    {
      id: 'post-1',
      type: 'question',
      author: 'Sadiq Umar',
      department: 'Computer Science • 300L',
      title: 'How do you remember the difference between CSS Grid and Flexbox?',
      body: 'I always mix up when to use Grid vs Flexbox on responsive cards and navigation bars. What simple rule works best for real projects?',
      code: '',
      tags: ['Web Development', 'CSS', 'Beginner'],
      likes: 19,
      followed: true,
      createdAt: '2 hours ago',
      replies: [
        { author: 'Amina Bello', text: 'Think 1D vs 2D! Use Flexbox for a single row or column (like a navbar). Use CSS Grid when you want both rows AND columns aligned cleanly (like a card gallery).' }
      ]
    },
    {
      id: 'post-2',
      type: 'programming',
      author: 'Daniel Okoye',
      department: 'Software Engineering • 400L',
      title: 'Why does my JavaScript fetch loop log undefined before data arrives?',
      body: 'I am fetching scholarship listings into an array, but console.log prints an empty list immediately. Here is the snippet:',
      code: `let items = [];
fetch('/api/scholarships')
  .then(r => r.json())
  .then(data => { items = data; });
console.log(items); // prints []`,
      tags: ['JavaScript', 'Async', 'Debugging'],
      likes: 27,
      followed: false,
      createdAt: '5 hours ago',
      replies: [
        { author: 'Dr. Tunde (Mentor)', text: 'fetch() is asynchronous! console.log runs before the Promise resolves. Put your render call inside the .then() callback or use async/await.' }
      ]
    },
    {
      id: 'post-3',
      type: 'resource',
      author: 'Mariam Abdullahi',
      department: 'Medicine & Surgery • 400L',
      title: 'Concise SOAP Note Cheat-Sheet for Ward Rounds',
      body: 'Sharing my structured 1-page reminder for Subjective, Objective, Assessment, and Plan documentation plus red-flag vital thresholds we revised in class.',
      code: '',
      tags: ['Medical Courses', 'Study Resource', 'SOAP'],
      likes: 34,
      followed: false,
      createdAt: 'Yesterday',
      replies: []
    },
    {
      id: 'post-4',
      type: 'project',
      author: 'Ibrahim Musa',
      department: 'Data Science • 300L',
      title: 'Built a Campus Energy & Library Occupancy Tracker!',
      body: 'Completed the practical Data Analysis lab and turned it into a mini dashboard showing peak library hours so students can find seats faster.',
      code: '',
      tags: ['Showcase', 'Data Analysis', 'Portfolio'],
      likes: 41,
      followed: true,
      createdAt: '2 days ago',
      replies: [
        { author: 'Kemi Adebayo', text: 'Clean insight! Adding color-blind friendly chart tones would make it even stronger.' }
      ]
    }
  ];

  EB.INITIAL_STUDY_GROUPS = [
    {
      id: 'grp-1',
      name: 'Web Dev Builders Circle',
      topic: 'Web Development',
      members: 48,
      joined: true,
      schedule: 'Saturdays • 5:00 PM',
      description: 'Weekly live HTML/CSS/JS reviews where every member builds and ships a real website.'
    },
    {
      id: 'grp-2',
      name: 'SQL & Data Analysis Cohort',
      topic: 'Data Analysis',
      members: 36,
      joined: false,
      schedule: 'Wednesdays • 7:00 PM',
      description: 'Solve real CSV cleaning challenges and review portfolio dashboards together.'
    },
    {
      id: 'grp-3',
      name: 'Scholarship & SOP Prep Squad',
      topic: 'International Scholarships',
      members: 62,
      joined: true,
      schedule: 'Sundays • 6:00 PM',
      description: 'Peer feedback on Statements of Purpose, CVs, and mock panel interviews.'
    },
    {
      id: 'grp-4',
      name: 'Clinical Cases & Anatomy Study Group',
      topic: 'Medical Courses Lessons',
      members: 29,
      joined: false,
      schedule: 'Tuesdays • 8:00 PM',
      description: 'Interactive triage vignettes, SOAP note peer checks, and exam recall drills.'
    }
  ];
})(window.EduBridge);
