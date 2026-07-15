import sqlCertificate from "../assets/sql-certificate.jpeg";
export const profile = {
  name: "Sakshi Gupta",
  roles: ["Data Science Engineer", "AI Enthusiast", "Full Stack Developer", "Software Engineer"],
  location: "Greater Noida, Uttar Pradesh",
  email: "sakshigupta8486@gmail.com",
  phone: "+91-8887922789",
  linkedin: "https://www.linkedin.com/in/sakshi-gupta-042390346",
  github: "https://github.com/Sakshi-Gupta242",
  resumeFile: "/assets/Sakshi_Gupta_Resume.pdf",
};

export const bio = {
  hook: "I got into engineering by wanting to know why things break — and I've stayed for the part where you get to fix them.",
  paragraphs: [
    "I'm a Computer Science (Data Science) undergraduate at G.L. Bajaj Institute of Technology, currently in my Third year. My work sits at the intersection of AI, full-stack development, and problem-solving — three things I never planned to combine, but kept gravitating toward anyway.",
    "It started with small things: a broken script, a stubborn bug, a DSA problem I refused to look up the answer to. That stubbornness turned into a habit of building — first for grades, then for hackathons, then because I genuinely wanted to see if an idea would work.",
    "Kavach AI came from wanting to build something that protects people who don't usually get protected by tech. The railway obstacle detection system came from a very literal 'can a camera actually see this in time' question. VaniAI came from realizing mock interviews are awkward for everyone, so why not practice with something that doesn't judge.",
    "Outside of code, I contribute to open source through GSSoC, mentor and get mentored through Katalyst India, and spend a fair amount of time on stage — orientation talks, debates, and a sustainability conclave I did not expect to be nervous about and was anyway.",
    "Where I'm headed: a Software Engineering role where the systems I build are actually used by people, not just graded by a professor.",
  ],
};

export const personality = ["Professional", "Creative", "Minimal", "Curious", "Growth-minded", "Continuous learner"];

export const education = [
  {
    school: "G.L. Bajaj Institute of Technology and Management, Greater Noida",
    degree: "B.Tech, Computer Science & Engineering (Data Science)",
    period: "2024 – 2028",
    detail: "CGPA: 8.23",
  },
  {
    school: "Sardar Patel Public School (CBSE)",
    degree: "Intermediate",
    period: "2023",
    detail: "83.6%",
  },
  {
    school: "Digvijay Public High School (UP Board)",
    degree: "High School",
    period: "2021",
    detail: "87.16%",
  },
];

export const journey = [
  {
    year: "2021",
    title: "High School, UP Board",
    detail: "87.16% — first real exposure to logical problem-solving through math and science.",
  },
  {
    year: "2023",
    title: "Intermediate, CBSE",
    detail: "83.6% — decided on Computer Science after a school project that involved (badly) written Python.",
  },
  {
    year: "2024",
    title: "Started B.Tech CSE (Data Science)",
    detail: "Enrolled at G.L. Bajaj Institute of Technology and Management. Started with C++ and DSA fundamentals.",
  },
  {
    year: "2024 – Present",
    title: "Mentee, Katalyst India",
    detail: "Selected for a national mentorship program focused on technical development, leadership, and career readiness.",
  },
  {
    year: "2025",
    title: "NCC Cadet & IEEE Student Member",
    detail: "Took on structured discipline and community outside the classroom alongside coursework.",
  },
  {
    year: "2025",
    title: "First hackathons & design challenges",
    detail: "JPMorganChase GenerationTech Design Challenge and Awaaz Leadership Labs' Design Thinking track.",
  },
  {
    year: "2025 – 2026",
    title: "NEC'25 Finalist, IIT Bombay",
    detail: "Ranked 37th among 100+ teams in the National Entrepreneurship Challenge Basic Track.",
  },
  {
    year: "2026",
    title: "GSSoC Contributor",
    detail: "Started contributing to open-source projects — features, bug fixes, and pull requests, May–Aug 2026.",
  },
  {
    year: "Now",
    title: "Building in public",
    detail: "Kavach AI, VaniAI, and a railway safety detection system — shipping projects instead of just studying theory.",
  },
];

export const skills = {
  languages: ["C++", "Python", "JavaScript"],
  frameworks: ["React.js", "Node.js", "Tailwind CSS"],
  web: ["HTML5", "CSS3"],
  database: ["PostgreSQL"],
  tools: ["Git", "GitHub", "VS Code", "Vite"],
  ai_ml: ["Gemini API", "YOLOv8", "OpenCV"],
  core: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "DBMS", "Cybersecurity Fundamentals"],
};

export const projects = [
  {
    key: "kavach",
    name: "Kavach AI",
    tag: "AI-Powered Protection Platform",
    problem: "Informal workers — gig, domestic, daily-wage — rarely have quick access to emergency help or location-aware safety support.",
    solution: "An AI-powered safety platform offering emergency assistance and location-aware support, built with a modular, scalable frontend.",
    features: [
      "Emergency assistance flow with location awareness",
      "Reusable React component architecture",
      "Responsive interface built with Tailwind CSS",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/Sakshi-Gupta242/kavach-ai",
    demo: null,
    image: "/assets/projects/kavach-ai.png",
    challenges: "Structuring the frontend so new safety features could be added without reworking existing components.",
    learned: "How much good architecture up front saves later — modular components made every subsequent feature faster to ship.",
    future: "Add real-time location sharing with trusted contacts and a lightweight offline mode.",
  },
  {
    key: "railway",
    name: "Railway Track Obstacle Detection",
    tag: "Computer Vision Safety System",
    problem: "Manual monitoring of railway tracks for obstacles is slow and error-prone, especially at unmanned crossings.",
    solution: "A real-time monitoring system using YOLOv8 and OpenCV that detects obstacles on the track from live video streams.",
    features: [
      "Real-time obstacle detection pipeline",
      "~35% fewer false detections via Region of Interest (ROI) filtering",
      "Processes video streams at 25+ FPS",
    ],
    stack: ["Python", "YOLOv8", "OpenCV"],
    github: "https://github.com/Sakshi-Gupta242/railway-track-obstacle-detection",
    demo: null,
    image: "/assets/projects/railway-detection.png",
    challenges: "Cutting down false positives from shadows and track hardware without slowing the detection pipeline down.",
    learned: "ROI filtering did more for accuracy than throwing more compute at the model.",
    future: "Extend to multi-camera setups and add an alerting layer for control-room dashboards.",
  },
  {
    key: "vaniai",
    name: "VaniAI",
    tag: "Real-Time Voice Mock Interview Platform",
    problem: "Mock interviews are awkward to arrange and inconsistent in quality — most students just skip practicing out loud.",
    solution: "An AI-powered voice interview platform that generates personalized questions from a resume and job description, then scores spoken responses.",
    features: [
      "Speech-to-text evaluation with WPM, speech accuracy, and semantic quality metrics",
      "Gemini API-driven adaptive question generation and feedback",
      "Resume + job description analysis for personalization",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Web Speech API", "Gemini API"],
    github: null,
    demo: null,
    image: null,
    challenges: "Getting speech evaluation metrics (accuracy, pace, semantic quality) to actually feel useful rather than just numeric noise.",
    learned: "Feedback only helps if it's specific — 'talk slower' beats a WPM number nobody has context for.",
    future: "Add mock-panel mode with multiple AI interviewer personas.",
  },
];

export const otherWork = {
  name: "Prabhukul Redesign",
  tag: "Freelance frontend redesign",
  detail: "A full storefront redesign for a GI-tagged Hing (asafoetida) brand from Hathras, UP — built independently to practice production-quality frontend work outside coursework.",
  stack: ["React.js", "Tailwind CSS"],
  demo: "https://prabhukul-redesign-2.vercel.app/",
  image: "/assets/projects/prabhukul.png",
};

export const experience = [
  {
    role: "Open Source Contributor",
    org: "GirlScript Summer of Code (GSSoC)",
    period: "May 2026 – Aug 2026",
    points: [
      "Contributed to open-source projects by implementing features, fixing bugs, and resolving issues.",
      "Collaborated using Git, GitHub, pull requests, code reviews, and version-control workflows.",
    ],
  },
  {
    role: "Mentee",
    org: "Katalyst India",
    period: "2024 – Present",
    points: [
      "Selected for a national mentorship program focused on technical development, leadership, and career readiness.",
      "Participated in mentoring sessions, technical workshops, and professional development activities.",
      "Strengthened problem-solving, communication, collaboration, and leadership skills.",
    ],
  },
];

export const achievements = [
  {
    title: "NEC'25 Finalist — IIT Bombay",
    detail: "Secured Rank 37 among 100+ teams in the National Entrepreneurship Challenge, Basic Track.",
    image: "/assets/certs/nec-iitbombay.jpeg",
  },
  {
    title: "GenerationTech Finalist — J.P. Morgan Chase",
    detail: "Finalist at the GenerationTech Design Challenge 2025.",
    image: "/assets/certs/jpmc-generationtech.jpeg",
  },
  {
    title: "GSSoC 2026 Contributor",
    detail: "Recognized contributor, GirlScript Summer of Code 2026.",
    image: "/assets/achievements/gssoc-poster.jpeg",
  },
  {
    title: "Basketball Runner-Up",
    detail: "Parakram Inter-Department Sports Meet.",
    image: "/assets/achievements/sports-meet.jpeg",
  },
];

export const certifications = [
  { name: "PBEL AI Virtual Internship", org: "IBM Developer Skills Network", image: null },
  { name: "AWS Academy Cloud Foundations", org: "AWS Academy", image: "/assets/certs/aws-academy.jpeg" },
  { name: "Generative AI Essentials", org: "TCS iON", image: "/assets/certs/tcs-ion-certs.jpeg" },
  { name: "AI and Cybersecurity Awareness", org: "TCS iON — AI for All", image: "/assets/certs/tcs-ion-certs.jpeg" },
  { name: "Introduction to Cybersecurity", org: "Cisco", image: null },
  { name: "Mastering Data Structures & Algorithms (C/C++)", org: "Udemy — Abdul Bari", image: "/assets/certs/udemy-dsa-cpp.png" },
  { name: "Complete SQL Bootcamp", org: "Self-paced", image: sqlCertificate },
  { name: "Master Business English: 160 Essential Office Phrases", org: "Udemy", image: "/assets/certs/udemy-business-english.jpg" },
  { name: "Design Thinking on Problem Solving", org: "Awaaz Leadership Labs × UnPollute", image: "/assets/certs/design-thinking.jpeg" },
];

export const leadership = [
  "NCC Cadet (2025 – Present)",
  "IEEE Student Member",
  "Anchored the College Orientation Program and Pre-Placement Talk",
  "Award-winner in Debate, Extempore, Elocution, Sports, and Dance competitions",
];

export const codingProfiles = [
  { name: "GitHub", url: "https://github.com/Sakshi-Gupta242" },
  { name: "LeetCode", url: "https://leetcode.com/u/c9mJUa79sx/" },
  { name: "CodeChef", url: "https://www.codechef.com/users/sakshigupta242" },
  { name: "Codeforces", url: "https://codeforces.com/profile/sakshicoder" },
  { name: "HackerRank", url: "https://www.hackerrank.com/profile/sakshigu24" },
  { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/sakshicoder" },
];

export const socials = {
  linkedin: "https://www.linkedin.com/in/sakshi-gupta-042390346",
  github: "https://github.com/Sakshi-Gupta242",
  instagram: "https://www.instagram.com/techwithvoice",
  youtube: "https://youtube.com/@saksh_techvoice",
};

export const gallery = [
  { src: "/assets/photos/headshot.jpg", caption: "Portrait" },
  { src: "/assets/achievements/unpollute-speaking.jpeg", caption: "Speaking at UnPollute — The Sustainability Conclave" },
  { src: "/assets/photos/glbajaj-podium.jpeg", caption: "Katalyst India session, G.L. Bajaj" },
  { src: "/assets/achievements/presenting-hackathon.jpeg", caption: "Presenting at a hackathon" },
  { src: "/assets/achievements/sports-meet.jpeg", caption: "Basketball Runner-Up, Parakram Sports Meet" },
  { src: "/assets/achievements/gssoc-poster.jpeg", caption: "GSSoC 2026 Contributor" },
  { src: "/assets/photos/avatar-art.jpeg", caption: "Digital self-portrait — code, data, always learning" },
];
