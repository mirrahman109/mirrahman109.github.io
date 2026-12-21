/* =====================================================================
   PORTFOLIO CONTENT: this is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   • Change text, add/remove items in any list, and save. The page builds
     itself from this file.
   • A section is hidden automatically if its list is empty or deleted.
   • Text formatting:  **bold**   *italic*   [link text](https://url)
   • The order of `sections` controls both the page order and the sidebar.
   ===================================================================== */

window.PORTFOLIO = {
  /* ---------------- Profile (sidebar + intro) ---------------- */
  profile: {
    name: "Mir Ashikur Rahman",
    shortName: "Mir Ashikur",               // shown in the mobile top bar
    role: "ML Researcher · Software Engineer",
    affiliation: "CSE, Rajshahi University of Engineering & Technology",
    location: "Rajshahi, Bangladesh",
    photo: "images/Mir Ashikur Rahman lkndn.jpeg",
    photoPosition: "46% 44%",              // which point of the photo is centred in the circle (x% y%)
    photoZoom: 1.9,                        // 1 = whole photo; bigger = closer crop on the face
    status: "Open to research & SWE roles",  // set to "" to hide the badge
    cv: "Mir_Ashikur_Rahman_CV.pdf",
    email: "mirashikur109@gmail.com",

    // Names that should be bolded automatically in publication author lists
    authorAliases: ["Mir Ashikur Rahman", "MA Rahman"],
  },

  /* Small numbers under the profile in the sidebar (max 3 looks best) */
  stats: [
    { value: "2", label: "Papers" },
    { value: "20+", label: "Projects" },
    { value: "400+", label: "Problems" },
  ],

  /* Icons available: email, linkedin, github, scholar, researchgate, orcid, x, facebook, kaggle, leetcode, codeforces, website */
  socials: [
    { icon: "email", label: "Email", url: "mailto:mirashikur109@gmail.com" },
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mirashikurrahman/" },
    { icon: "github", label: "GitHub", url: "https://github.com/mirrahman109" },
    { icon: "leetcode", label: "LeetCode", url: "https://leetcode.com/u/_ashik007_/" },
    { icon: "scholar", label: "Google Scholar", url: "https://scholar.google.com/citations?user=MFgD5zQAAAAJ&hl=en" },
  ],

  /* ---------------- Intro / About ---------------- */
  about: {
    greeting: "Hello, I'm",
    headline: "Mir Ashikur Rahman",
    subheadline: "Computer Science & Engineering · RUET",
    paragraphs: [
      "I am a Computer Science and Engineering student at **Rajshahi University of Engineering & Technology (RUET)**, working at the intersection of **applied machine learning**, **computer vision** and **software engineering**.",
      "My undergraduate thesis investigates landmark-guided multi-task learning for lightweight head pose estimation. Alongside research, I build full-stack systems with ASP.NET Core, Django and Next.js, and I enjoy competitive programming, with 400+ problems solved across online judges.",
    ],
    buttons: [
      { label: "View Research", href: "#publications", style: "primary" },
      { label: "View Projects", href: "#projects", style: "ghost" },
    ],
    interestsLabel: "Research interests",
    interests: [
      "Applied Machine Learning", "Computer Vision", "Digital Image Processing", "Edge AI",
      "Embedded ML", "Embedded Systems", "NLP", "Speech Recognition (ASR)", "Human-Centered Computing",
    ],
  },

  /* ---------------- Section order (and sidebar order) ----------------
     Remove an id to hide that section. Valid ids:
     about, news, education, research, publications, experience,
     projects, github, skills, leadership, achievements, activities,
     blog, contact
     (Sections with no items stay hidden until you add something.)       */
  sections: [
    "about", "education", "research", "publications", "experience",
    "projects", "github", "skills", "leadership", "achievements",
    "activities", "blog", "contact",
  ],

  /* Section titles (rename freely) */
  titles: {
    about: "About",
    news: "News",
    education: "Education",
    research: "Research",
    publications: "Publications",
    experience: "Experience",
    projects: "Projects",
    github: "Latest on GitHub",
    skills: "Skills",
    leadership: "Leadership",
    achievements: "Achievements",
    activities: "Activities",
    blog: "Blog",
    contact: "Contact",
  },

  /* ---------------- News (optional: add items to show the section) ---------------- */
  news: [
    // { date: "Dec 2026", text: "Paper accepted at *Conference Name*." },
  ],

  /* ---------------- Education ---------------- */
  education: [
    {
      title: "B.Sc. in Computer Science and Engineering",
      org: "Rajshahi University of Engineering & Technology (RUET)",
      location: "Rajshahi, Bangladesh",
      date: "Mar 2022 – Aug 2026",
      meta: "CGPA: 3.53 / 4.00",
      details: ["**Relevant coursework:**"],
      tags: [
        "Artificial Intelligence", "Machine Learning", "Digital Image Processing", "Data Mining",
        "Computer Graphics", "Digital Signal Processing", "Embedded Systems", "Computer Architecture",
        "Microprocessors", "Computer Networks", "Numerical Methods", "Linear Algebra",
      ],
    },
    {
      title: "Higher Secondary Certificate (HSC)",
      org: "Shahid Syed Nazrul Islam College",
      location: "Mymensingh, Bangladesh",
      date: "Jul 2018 – Apr 2020",
      meta: "GPA: 5.00 / 5.00",
    },
  ],

  /* ---------------- Research experience & thesis ---------------- */
  research: [
    {
      title: "Undergraduate Thesis",
      org: "Dept. of CSE, RUET",
      date: "2025 – 2026",
      meta: "Supervisor: Khaled Zinnurine",
      details: [
        "**Investigating the Effectiveness of Landmark-Guided Multi-Task Learning in a Lightweight Head Pose Estimation Architecture**",
        "A study on the ResNet-18 architecture examining whether facial landmark supervision improves head pose estimation performance.",
      ],
      tags: ["Computer Vision", "Multi-Task Learning", "ResNet-18", "PyTorch"],
    },
    {
      title: "Research Intern",
      org: "DataKothon Research Lab",
      date: "Jun 2025 – Aug 2025",
      details: [
        "Trained in research methodology and academic writing.",
        "Learned systematic research processes and problem formulation.",
        "Conducted data collection, analysis, and interpretation.",
        "Contributed to writing a research paper for publication.",
      ],
    },
  ],

  /* ---------------- Publications ----------------
     badge: short label shown in colour (e.g. "Under Review", "ICCIT 2026", "Journal") */
  publications: [
    {
      badge: "Under Review",
      authors: "Mir Ashikur Rahman, Khaled Zinnurine",
      title: "Negative Transfer from Landmark Supervision in a Lightweight Head Pose Estimation Architecture",
      venue: "",
      year: "",
      links: [],   // e.g. [{ label: "PDF", url: "..." }, { label: "Code", url: "..." }]
    },
    {
      badge: "Conference",
      authors: "KK Alve, NM Rifat, MA Rahman, M Ahmed",
      title: "Monolingual vs. Multilingual BERT: Analyzing Performance on Downstream Grammatical Sentence-Type Classification Task",
      venue: "",
      year: "",
      links: [],
    },
  ],

  /* ---------------- Work experience ---------------- */
  experience: [
    {
      title: "Industrial Attachment Trainee",
      org: "Code Studio",
      location: "Rajshahi, Bangladesh",
      date: "Mar 2025 – Apr 2025",
      details: [
        "Worked on MySQL: database creation, table management, queries and CRUD operations.",
        "Explored routing, middleware, APIs, tokens and API rate limits, applying them in an industry-standard project.",
        "Participated in project planning, SDLC phases, teamwork and role-based responsibilities.",
        "Applied software testing techniques to improve reliability and performance.",
      ],
      tags: ["MySQL", "REST APIs", "SDLC", "Testing"],
    },
  ],

  /* ---------------- Projects ----------------
     featured: true puts the project first with a larger card.             */
  projects: [
    {
      title: "Assignment & Submission Management System",
      featured: true,
      description:
        "Full-stack, role-based platform where teachers create assignments, students submit, and teachers grade with feedback. JWT auth, role-based authorization, Docker Compose, and 26 xUnit unit/integration tests.",
      tags: ["ASP.NET Core", ".NET 10", "Next.js 16", "React 19", "PostgreSQL", "EF Core", "Docker"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/Assignment-and-Submission-Management-System" }],
    },
    {
      title: "Bangla News Summarizer",
      featured: true,
      description:
        "Bangla news summarization and sentiment analysis service built on transformer models and served through a containerised API.",
      tags: ["Python", "FastAPI", "BanglaT5", "BanglaBERT", "Docker"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/bangla-news-summarizer" }],
    },
    {
      title: "DiseasePredict",
      description:
        "Machine-learning system that predicts likely diseases from user-reported symptoms. Flask prediction API with SVC inference, and a modular design that separates the model from application logic.",
      tags: ["Python", "Flask", "scikit-learn", "SVC"],
      links: [
        { label: "Live demo", url: "https://disease-predict-iota.vercel.app" },
        { label: "Code", url: "https://github.com/mirrahman109/DiseasePredict" },
      ],
    },
    {
      title: "BashaKhuji: House Rental Website",
      description:
        "Rental platform with a RESTful Django backend, authentication and authorization, relational schema, CRUD operations, and property search and filtering.",
      tags: ["Django", "Python", "SQL", "REST"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/BashaKhuji" }],
    },
    {
      title: "Indoor Plant Leaf Disease Detection",
      description: "Deep-learning model that classifies indoor plant leaves as healthy or diseased.",
      tags: ["Computer Vision", "Deep Learning", "Jupyter"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/Indoor-Plant-Leaf-Disease" }],
    },
    {
      title: "Handwriting Similarity Check",
      description: "Web API that measures how similar two handwriting samples are.",
      tags: ["Python", "Image Processing", "Web API"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/Handwritting-Similarity-Check" }],
    },
    {
      title: "AirTicket Price Prediction",
      description: "Web app that predicts air ticket prices, trained on a Bangladeshi flight dataset.",
      tags: ["Machine Learning", "Regression", "Python"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/AirTicket" }],
    },
    {
      title: "Raster Clip Studio",
      description: "Interactive OpenGL visualiser for two foundational computer-graphics algorithms.",
      tags: ["C++", "OpenGL", "Computer Graphics"],
      links: [{ label: "Code", url: "https://github.com/mirrahman109/Raster-Clip-Studio" }],
    },
  ],

  /* ---------------- Live GitHub feed ----------------
     Pulls your most recently updated public repos automatically. */
  github: {
    username: "mirrahman109",
    heatmap: true,        // contribution calendar for the last year
    count: 6,             // how many recent repos to show
    exclude: ["mirrahman109", "neetcode-submissions-9p6gkefw"],
  },

  /* ---------------- Skills ---------------- */
  skills: [
    { group: "Languages", items: ["C#", "C++", "C", "Python", "TypeScript"] },
    { group: "Frameworks & Libraries", items: ["ASP.NET Core", "Django", "Flask", "FastAPI", "Next.js", "React", "TensorFlow", "PyTorch"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"] },
    { group: "Web & Tools", items: ["HTML", "CSS", "Tailwind CSS", "REST API", "Git", "GitHub", "Docker", "Postman"] },
  ],

  /* ---------------- Leadership ---------------- */
  leadership: [
    { title: "Public Relations Secretary", org: "RUET Computing Society", date: "Nov 2025 – Oct 2026" },
    { title: "Information & Research Coordinator", org: "RUET IoT Club", date: "Sep 2023 – Jan 2025" },
  ],

  /* ---------------- Achievements ----------------
     highlight: the short bold number/rank shown on the left            */
  achievements: [
    { highlight: "6 / 107", text: "DL Sprint 4.0: Bengali Speaker Diarization" },
    { highlight: "Top 20", text: "National Finalist, National Datathon, CUET CSE Fest" },
    { highlight: "31 / 124", text: "DL Sprint 4.0: Bengali Long-form Speech Recognition" },
    { highlight: "20th", text: "Codespark, intra-university programming contest, RUET" },
    { highlight: "35th", text: "Codesmash, intra-university programming contest, RUET" },
    { highlight: "400+", text: "Problems solved on LeetCode, Codeforces and other online judges" },
  ],

  /* ---------------- Activities ----------------
     Put photos in the images/ folder. Example:
     {
       image: "images/activities/workshop.jpg",
       title: "Speaker at RUET ML Workshop",
       description: "Gave a hands-on session on CNNs to 80+ students.",
       date: "Jan 2027",                         // optional
       url: "https://link-to-post-or-album",     // optional
     },
  */
  activities: [
  ],

  /* ---------------- Blog ----------------
     Each post links to wherever it's published (Medium, Dev.to, LinkedIn, etc.). Example:
     {
       title: "What Even Is System Design?",
       description: "Why writing good code alone isn't enough at scale.",
       image: "images/blog/system-design.jpg",   // cover image
       url: "https://medium.com/@you/your-post",
       date: "Jan 2027",                         // optional
     },
  */
  blog: [
  ],

  /* ---------------- Contact ---------------- */
  contact: {
    text: "I'm happy to talk about research collaborations, graduate opportunities and software engineering roles. Email is the best way to reach me.",
    note: "References available on request.",
  },
};
