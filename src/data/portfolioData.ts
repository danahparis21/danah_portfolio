export interface Project {
  id: string;
  projectNumber: string;
  title: string;
  subtitle: string;
  badge: string;
  period: string;
  role: string;
  description: string;
  bullets: string[];
  metrics?: { label: string; value: string }[];
  tags: string[];
  videoUrl?: string;
  imageUrl?: string;
  /** Picture for the laptop when there is no demo video */
  screenUrl?: string;
  mobileVideoUrl?: string;
  qrCodeUrl?: string;
  liveUrl?: string;
  githubUrls?: { label: string; url: string }[];
  colorTheme: {
    tabBg: string;
    cardBg: string;
    textColor: string;
    accentColor: string;
  };
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  bullets: string[];
  tags: string[];
}

export interface WorkItem {
  id: string;
  role: string;
  company: string;
  about: string;
  period: string;
  liveUrl: string;
  videoUrl: string;
  posterUrl: string;
  phoneUrl: string;
  /** One line each, in the order an employer asks: what was needed, what I did, how it helps */
  story: { title: string; text: string }[];
  tags: string[];
}

export interface Certificate {
  id: string;
  pantoneCode: string;
  pantoneName: string;
  title: string;
  issuer: string;
  date: string;
  pdfPath: string;
  colorBars: string[];
  cmyk: string;
  rgb: string;
}

export interface Achievement {
  id: string;
  title: string;
  award: string;
  organization: string;
  year: string;
  description: string;
  videoUrl?: string;
  imageUrl?: string;
  mobileVideoUrl?: string;
  qrCodeUrl?: string;
  badgeColor?: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Mica Danah Paris",
    shortName: "Danah",
    tagline: "Software Engineer & Business Analyst",
    subtitle: "Real-Time Computer Vision • Mobile Systems • Human-Centered AI",
    location: "Nasugbu, Batangas, Philippines",
    email: "micadanah21@gmail.com",
    phone: "0945-843-1364",
    linkedin: "https://www.linkedin.com/in/mica-danah-paris-374a10289/",
    github: "https://github.com/danahparis21",
    resumePath: "/assets/documents/resume/MicaDanah_Paris_Resume.pdf",
    avatar: "/assets/images/avatar/professional_image.png",
    pixelAvatar: "/assets/images/avatar/pixel_version.png",
    education: {
      degree: "Bachelor of Science in Information Technology, major in Business Analytics",
      university: "Batangas State University, The National Engineering University – ARASOF",
      graduation: "Class of 2027",
    },
    summary:
      "Full-stack Software Engineer & Applied AI Developer specializing in real-time computer vision, cross-platform mobile development (React Native & Expo), and machine learning architectures. Passionate about building high-impact, human-centered systems with verified accuracy.",
    // The Warm, Human Bio
    aboutParagraphs: [
      "I’m an engineer and creative developer based in Batangas, Philippines. I grew up tinkering with computers, fascinated by how lines of code could solve real human hurdles. In applied AI, I found a way to bridge deep logic with genuine empathy.",
      "I enjoy understanding how models learn and shaping how technology feels in everyday hands. My process starts with listening, questioning assumptions, and testing side-by-side with the people who actually use the tools.",
      "The question I keep coming back to is: How can complex artificial intelligence feel gentle, natural, and empowering for the person using it?",
      "Away from the screen, you’ll usually find me tending to my plants, baking warm pastries, filling a sketchbook, or exploring creative hobbies.",
    ],
    whatIDo: [
      "Real-time Computer Vision",
      "Hand Gesture Recognition",
      "Cross-Platform Mobile (React Native & Expo)",
      "Neural Networks (LSTM / MobileNetV2)",
      "RESTful API & Laravel Backends",
      "Human-Centered Usability Testing",
      "Interactive Web Systems",
    ],
  },

  // Same groups and order as the resume. Shown in Tech Stack and One Page View.
  skills: {
    programming: ["PHP", "Java", "Python", "C++", "JavaScript", "TypeScript", "HTML/CSS"],
    frameworks: ["Laravel", "Next.js", "React.js", "Three.js", "React Native", "Expo", "Tailwind CSS", "Leaflet.js"],
    ai_ml: ["MediaPipe", "MobileNetV2", "LSTM", "TensorFlow", "scikit-learn", "Tesseract OCR"],
    tools: ["Docker", "Figma", "Canva", "XAMPP", "MySQL", "PostgreSQL", "Supabase", "Odoo", "Git & GitHub", "Vercel", "Cloudflare Pages", "Groq API"],
    ai_assisted: ["Claude Code", "OpenAI Codex", "Google Gemini", "DeepSeek", "Google Antigravity"],
  },

  work: [
    {
      id: "dampa",
      role: "Freelance Business Analyst & Full-Stack Developer",
      company: "DAMPA sa Tabing Dagat",
      about: "Five-unit beachfront apartment business in Nasugbu, Batangas",
      period: "Dec 2026",
      liveUrl: "https://dampa.pages.dev",
      videoUrl: "/assets/videos/work/dampa.mp4",
      posterUrl: "/assets/images/work/dampa-poster.jpg",
      phoneUrl: "/assets/images/work/dampa-phone.jpg",
      story: [
        { title: "The need", text: "Rent and utility records lived in one paper notebook." },
        { title: "My role", text: "I turned them into system requirements, then designed, built and launched the website and dashboards." },
        { title: "The help", text: "The owner and tenants can see bills and payments in one place." },
      ],
      tags: ["Requirements analysis", "Process design", "Next.js", "PostgreSQL", "Supabase"],
    },
  ] as WorkItem[],

  experience: [
    {
      period: "Dec 2026",
      role: "Freelance Business Analyst & Full-Stack Developer",
      company: "DAMPA sa Tabing Dagat",
      bullets: [
        "Turned a five-unit apartment business's paper rent and utility records into system requirements, then built and launched its website and management system.",
      ],
      tags: ["Requirements Analysis", "Next.js", "PostgreSQL", "Supabase"],
    },
    {
      period: "2026 — Present",
      role: "Lead Software & Machine Learning Engineer",
      company: "SEÑAS (señas.tech)",
      bullets: [
        "Architected real-time hand gesture recognition for Filipino Sign Language (FSL) using MediaPipe landmarks and sequential LSTM models.",
        "Evaluated recognition accuracy achieving 90.12% accuracy, 92.04% precision, and 90.71% F1-score across live sign language datasets.",
        "Delivered full-stack mobile client with React Native and Expo, coupled with a Laravel REST backend and MySQL database.",
        "Presented research at SiKAPTala 2026: National CS & IT Competition (De La Salle University–Dasmariñas).",
      ],
      tags: ["MediaPipe", "LSTM", "React Native", "Laravel", "MySQL"],
    },
    {
      period: "Sep 2025 — Dec 2025",
      role: "Team Leader, Data Scientist & Full-Stack Engineer",
      company: "Blessence Beauty AI",
      bullets: [
        "Built a dataset of 237 product variants in 16 categories, labeled from store owner interviews, product research and shade color codes.",
        "Combined rule-based match scoring with a Random Forest model to recommend beauty products.",
        "Built a face scan that estimates skin tone and undertone with MediaPipe and OpenCV, plus a virtual lipstick try-on.",
        "Designed QR-based ordering workflow, automated inventory management, and customer profiling.",
      ],
      tags: ["Python", "Random Forest", "Computer Vision", "QR Ordering"],
    },
    {
      period: "2026",
      role: "CEO & Lead Application Developer",
      company: "Lazuli Smart Tumbler · Team Orbyte",
      bullets: [
        "Developed the React Native & Expo mobile companion prototype and led Team Orbyte to win Best Team Collaboration at Techno Fair 2026.",
      ],
      tags: ["React Native", "Expo", "TypeScript"],
    },
    {
      period: "2026",
      role: "Software Engineer & Backend Lead",
      company: "LAKBAY Hiking Platform",
      bullets: [
        "Engineered backend APIs, Tesseract OCR guide verification, and real-time GPS tracking portals for the Municipality of Nasugbu.",
      ],
      tags: ["PHP 8.2", "MySQL", "Docker", "REST APIs"],
    },
    {
      period: "2025 – 2026",
      role: "Creator & AI Integration Engineer",
      company: "AI Assisted Reviewer",
      bullets: [
        "Built an interactive technical exam reviewer with GPT-OSS-120B API-powered explanations and 700 practice questions.",
      ],
      tags: ["GPT-OSS-120B", "Vercel Functions", "JavaScript"],
    },
    {
      period: "Apr 2026",
      role: "Cross-Cultural Team Member",
      company: "Learning Express Programme (LEX) · Singapore Polytechnic & BatStateU",
      bullets: [
        "Collaborated with Singapore Polytechnic students to design practical solutions for community-based problems.",
        "Interviewed a local sugarcane cooperative to understand their operational challenges and communicated effectively across cultural differences.",
      ],
      tags: ["Cross-Cultural Collaboration", "Design Thinking", "Community Research"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "senas",
      projectNumber: "PROJECT 01",
      title: "SEÑAS",
      subtitle: "AI-Powered Filipino Sign Language Learning Platform",
      badge: "Flagship AI & Mobile Platform",
      period: "2026 – Present",
      role: "Lead Software & Machine Learning Engineer",
      description:
        "An assistive learning platform that empowers individuals to learn Filipino Sign Language (FSL) through real-time AI hand gesture recognition, camera feedback, and teacher management dashboards.",
      bullets: [
        "Architected real-time hand gesture recognition using MediaPipe landmarks, MobileNetV2 feature extraction, and sequential LSTM models.",
        "Built complete mobile and backend infrastructure with React Native, Expo, Laravel, PHP, and MySQL.",
        "Evaluated recognition on real-world FSL gestures with 90.12% accuracy and 90.71% F1-score.",
        "Selected for National Research Presentation at SiKAPTala 2026 (De La Salle University–Dasmariñas).",
      ],
      metrics: [
        { label: "Accuracy", value: "90.12%" },
        { label: "Precision", value: "92.04%" },
        { label: "Recall", value: "90.21%" },
        { label: "F1-Score", value: "90.71%" },
      ],
      tags: ["React Native", "Expo", "MediaPipe", "MobileNetV2", "LSTM", "Laravel", "PHP", "MySQL"],
      videoUrl: "/assets/videos/projects/senas-promo.MP4",
      githubUrls: [
        { label: "Mobile App Repository", url: "https://github.com/danahparis21/senas_mobile_app" },
        { label: "Teacher Web Dashboard", url: "https://github.com/MendozaCPE/Senas_TeacherWebDashboard" },
      ],
      colorTheme: {
        tabBg: "bg-blue-600",
        cardBg: "bg-[#18181b]",
        textColor: "text-white",
        accentColor: "text-blue-400",
      },
    },
    {
      id: "blessence",
      projectNumber: "PROJECT 02",
      title: "Blessence",
      subtitle: "Smart Beauty Recommendation System & Computer Vision",
      badge: "Team Lead & Data Scientist",
      period: "Sep 2025 – Dec 2025",
      role: "Team Leader, Data Scientist & Full-Stack Engineer",
      description:
        "An intelligent beauty recommendation and virtual try-on application utilizing Computer Vision and Machine Learning algorithms to match cosmetics to facial skin tones and undertones.",
      bullets: [
        "Built a dataset of 237 product variants in 16 categories, labeled from store owner interviews, product research and shade color codes.",
        "Combined rule-based match scoring with a Random Forest model to recommend beauty products.",
        "Built a face scan that estimates skin tone and undertone with MediaPipe and OpenCV, plus a virtual lipstick try-on.",
        "Designed QR-based ordering workflow, customer profile tracking, and automated inventory management.",
      ],
      metrics: [
        { label: "Model", value: "Random Forest" },
        { label: "Vision", value: "Skin Tone Analysis" },
        { label: "Feature", value: "Virtual Try-On" },
      ],
      tags: ["Python", "Random Forest", "Computer Vision", "Full Stack", "System Architecture", "QR System"],
      videoUrl: "/assets/videos/projects/blessence.mp4",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/smart-beauty-recommendation-system" },
      ],
      colorTheme: {
        tabBg: "bg-amber-400",
        cardBg: "bg-[#fef08a]",
        textColor: "text-slate-900",
        accentColor: "text-amber-800",
      },
    },
    {
      id: "lakbay",
      projectNumber: "PROJECT 03",
      title: "LAKBAY",
      subtitle: "Trail Discovery & Real-Time Hiking Management Platform",
      badge: "Software Engineer & Backend Lead",
      period: "2026",
      role: "Software Engineer & Backend Developer",
      description:
        "A full-featured hiking management and eco-tourism platform built for the Municipality of Nasugbu, Batangas. Connects Hikers, Tour Guides, Mountain Managers, and the Municipal Tourism Office with real-time GPS tracking, Tesseract OCR guide verification, and automated GCash payments.",
      bullets: [
        "Architected core REST APIs in PHP 8.2 and normalized MySQL database powering 4 unified user portals.",
        "Engineered real-time GPS trail tracking, boundary violation alerts, and crowd density heatmaps using Leaflet.js.",
        "Integrated Tesseract OCR with ImageMagick for automated guide ID verification and credential validation.",
        "Designed time-limited GCash payment validation with automated cron jobs and multi-role transactional messaging.",
      ],
      metrics: [
        { label: "Mountains", value: "4 Summits" },
        { label: "User Roles", value: "4 Portals" },
        { label: "OCR Vision", value: "Tesseract" },
        { label: "Mapping", value: "Leaflet.js" },
      ],
      tags: ["PHP 8.2", "MySQL", "Docker", "Leaflet.js", "Tesseract OCR", "REST APIs", "Apache", "ImageMagick"],
      videoUrl: "/assets/videos/projects/lakbay.mp4",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/lakbay" },
      ],
      colorTheme: {
        tabBg: "bg-emerald-600",
        cardBg: "bg-[#064e3b]",
        textColor: "text-white",
        accentColor: "text-emerald-400",
      },
    },
    {
      id: "andoks",
      projectNumber: "PROJECT 04",
      title: "Andok's Ordering",
      subtitle: "Food Ordering and Delivery System",
      badge: "Solo Java Project",
      period: "2025",
      role: "Solo Developer",
      description:
        "A desktop ordering system made for a school final, with separate screens for customers, admins and riders. It covers the whole order, from menu to delivery.",
      bullets: [
        "Built a JavaFX desktop app with three roles: customer, admin and rider.",
        "Designed the MySQL database with stored procedures, views, triggers and an audit trail.",
        "Added GCash payment approval, order emails and PDF sales reports.",
      ],
      metrics: [
        { label: "User Roles", value: "3" },
        { label: "Java Code", value: "22,000 lines" },
        { label: "Database", value: "MySQL" },
        { label: "Reports", value: "PDF" },
      ],
      tags: ["Java", "JavaFX", "MySQL", "JDBC", "JavaMail", "iText PDF"],
      screenUrl: "/assets/images/projects/andoks/screen.webp",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/FoodDeliverySystem" },
      ],
      colorTheme: {
        tabBg: "bg-red-600",
        cardBg: "bg-[#fef2f2]",
        textColor: "text-slate-900",
        accentColor: "text-red-700",
      },
    },
    {
      id: "ai-reviewer",
      projectNumber: "PROJECT 05",
      title: "AI Assisted Reviewer",
      subtitle: "AI-Guided Interactive Technical Exam Reviewer",
      badge: "Creator & AI Engineer",
      period: "2025 – 2026",
      role: "Creator, Full-Stack & AI Integration Engineer",
      description:
        "An AI-guided, interactive technical exam reviewer featuring GPT-OSS-120B via API for AI-powered explanations and simplified learning assistance, original scanned exam verification, session-based progress synchronization, and an ambient lo-fi study environment.",
      bullets: [
        "Integrated GPT-OSS-120B through an API via Vercel Serverless Functions for AI-powered explanations and simplified learning assistance.",
        "Engineered lightweight zero-dependency quiz engine with a 100-tile live progress map, missed-question retry modes, and real-time pass/fail projections.",
        "Built scanned exam page viewer linking each question to original technical diagrams and architecture schematics.",
        "Adopted by review cohorts with named session keys, JSON export/import progress synchronization, and dark mode tokens.",
      ],
      metrics: [
        { label: "Questions", value: "700" },
        { label: "AI Engine", value: "GPT-OSS-120B" },
        { label: "Framework", value: "Vanilla JS" },
        { label: "Status", value: "Live Vercel" },
      ],
      tags: ["GPT-OSS-120B", "Vercel Functions", "JavaScript", "Custom CSS", "Exam Engine", "JSON Data"],
      videoUrl: "/assets/videos/projects/itpassport_reviewer.mp4",
      liveUrl: "https://itpassportreviewer.vercel.app/",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/ITPassportReviewer" },
      ],
      colorTheme: {
        tabBg: "bg-rose-500",
        cardBg: "bg-[#fff1f2]",
        textColor: "text-slate-900",
        accentColor: "text-rose-600",
      },
    },
    {
      id: "lazuli",
      projectNumber: "PROJECT 06",
      title: "Lazuli",
      subtitle: "Smart Tumbler Companion App (Prototype)",
      badge: "Best Team Collaboration · Techno Fair 2026",
      period: "2026",
      role: "CEO & Lead Application Developer",
      description:
        "A mobile companion prototype for the Lazuli Smart Tumbler, designed to make daily hydration effortless, measurable, and consistent. Built with React Native, with a downloadable Android APK via Expo EAS Build and Xcode used for iOS development (hardware IoT integration pending).",
      bullets: [
        "Developed the cross-platform mobile prototype using Expo, React Native, TypeScript, and Shopify React Native Skia for fluid visualizations.",
        "Implemented hydration tracking, tumbler status & Bluetooth pairing UI, analytics, target customization, smart notifications, and home screen widgets.",
        "Led Team Orbyte as CEO & Lead Developer, winning Best Team Collaboration at Techno Fair 2026.",
      ],
      metrics: [
        { label: "Award", value: "Best Team Collaboration" },
        { label: "Event", value: "Techno Fair 2026" },
      ],
      tags: ["React Native", "Expo", "TypeScript", "Skia", "Reanimated", "AsyncStorage"],
      mobileVideoUrl: "/assets/images/projects/lazuli_demo.mp4",
      qrCodeUrl: "/assets/images/projects/lazuli_android_qr.png",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/lazuli_app" },
      ],
      colorTheme: {
        tabBg: "bg-sky-500",
        cardBg: "bg-[#f0f9ff]",
        textColor: "text-slate-900",
        accentColor: "text-sky-600",
      },
    },
    {
      id: "spartalytics",
      projectNumber: "PROJECT 07",
      title: "SPARTALYTICS",
      subtitle: "Decision Dashboard for a Program Chair",
      badge: "Business Analytics",
      period: "2026",
      role: "Business Analyst & Front-End Developer",
      description:
        "A one-page dashboard that helps a program chair see which classes need help and how many teachers to plan for. It runs on sample data.",
      bullets: [
        "Defined five KPIs, each with a formula, a goal and a next step.",
        "Forecasted enrollment and turned it into the number of sections and teachers needed.",
        "Designed the alerts and action plan in Next.js, TypeScript and Recharts.",
      ],
      metrics: [
        { label: "KPIs", value: "5" },
        { label: "Forecast", value: "Enrollment" },
        { label: "Output", value: "Action plan" },
        { label: "Data", value: "Sample" },
      ],
      tags: ["Next.js", "TypeScript", "Recharts", "Python", "KPI Design", "Forecasting"],
      screenUrl: "/assets/images/projects/spartalytics/screen.webp",
      liveUrl: "https://analytics-dashboard-eta-two.vercel.app/",
      githubUrls: [
        { label: "Project Repository", url: "https://github.com/danahparis21/analytics_dashboard" },
      ],
      colorTheme: {
        tabBg: "bg-rose-800",
        cardBg: "bg-[#fff1f2]",
        textColor: "text-slate-900",
        accentColor: "text-rose-800",
      },
    },
    {
      id: "secret-garden",
      projectNumber: "PROJECT 08",
      title: "Secret Garden",
      subtitle: "Interactive Botanical Drawing Canvas & Community Meadow",
      badge: "Creative Tech & Meadow",
      period: "2026",
      role: "Creator & Creative Developer",
      description:
        "An interactive, collaborative drawing canvas where visitors sketch blooms in pastel gouache. Every planted flower blossoms in real-time across a shared meadow with generative canvas physics and live cloud persistence.",
      bullets: [
        "Engineered smooth 60fps canvas drawing engine with synchronized coordinates and touch support.",
        "Created procedural botanical generation and whimsical particle confetti physics.",
        "Integrated multi-visitor cloud persistence via Upstash Redis REST API.",
      ],
      metrics: [],
      tags: ["HTML5 Canvas", "Creative Tech", "Interactive Art", "Upstash Redis", "Confetti FX"],
      colorTheme: {
        tabBg: "bg-pink-500",
        cardBg: "bg-[#fff5f7]",
        textColor: "text-slate-900",
        accentColor: "text-pink-600",
      },
    },
  ] as Project[],

  achievements: [
    {
      id: "advocacy-video",
      title: "Advocating for Change: SDG in Action!",
      award: "Best Advocacy Video Winner",
      organization: "College of Informatics and Computing Sciences",
      year: "2024",
      description:
        "First-place winning video production created to champion the United Nations Sustainable Development Goals. Blended creative storytelling, video editing, and human impact narrative.",
      videoUrl: "/assets/videos/achievements/sdg_advocacyvideo.mp4",
      badgeColor: "from-amber-400 to-amber-600",
    },
    {
      id: "self-pitch",
      title: "Technopreneurship Self-Pitch",
      award: "Tech Pitch & Vision Spotlight",
      organization: "Technopreneurship Program",
      year: "2025",
      description:
        "Personal technical pitch articulating my journey in engineering, technical problem-solving capabilities, and vision for applied AI in accessibility and tech ventures.",
      videoUrl: "/assets/videos/achievements/self-pitch.mp4",
      badgeColor: "from-sky-400 to-indigo-600",
    },
    {
      id: "sikaptala-research",
      title: "Human-Centered Usability Evaluation of SEÑAS",
      award: "National Research Presenter",
      organization: "SiKAPTala 2026: National CS & IT Competition, De La Salle University–Dasmariñas",
      year: "May 2026",
      description:
        "Presented empirical research on the human-centered usability and computer-vision accuracy of SEÑAS for Filipino Sign Language education before national evaluators and academic leaders.",
      badgeColor: "from-purple-400 to-pink-600",
    },
  ],

  // Pantone-Style Swatch Certificates (Image 4 Inspiration!)
  pantoneCertificates: [
    {
      id: "cert-technofair-2026",
      pantoneCode: "PANTONE 2728 U",
      pantoneName: "Lazuli Cobalt",
      title: "Best Team Collaboration – Techno Fair 2026",
      issuer: "Techno Fair 2026",
      date: "2026",
      pdfPath: "/assets/images/certificates/image_ver/technofair2026.JPEG",
      cmyk: "C:85 M:65 Y:0 K:0",
      rgb: "R:37 G:99 B:235",
      colorBars: ["#cbd5e1", "#93c5fd", "#60a5fa", "#3b82f6", "#2563eb", "#1d4ed8", "#2563eb", "#7dd3fc", "#e0f2fe"],
    },
    {
      id: "cert-data-analytics",
      pantoneCode: "PANTONE 2925 U",
      pantoneName: "Deep Data Cobalt",
      title: "IT Specialist – Data Analytics",
      issuer: "Certiport",
      date: "May 2026",
      pdfPath: "/assets/images/certificates/Data Analytics (1).pdf",
      cmyk: "C:85 M:45 Y:0 K:0",
      rgb: "R:0 G:122 B:255",
      colorBars: ["#94a3b8", "#818cf8", "#3b82f6", "#0284c7", "#0369a1", "#075985", "#0284c7", "#38bdf8", "#bae6fd"],
    },
    {
      id: "cert-sp",
      pantoneCode: "PANTONE 3415 U",
      pantoneName: "Polytechnic Evergreen",
      title: "Learning Express Programme",
      issuer: "Singapore Polytechnic",
      date: "Apr 2026",
      pdfPath: "/assets/images/certificates/Mica_Danah_P__Paris_6a1badc628eafe0554ca4a57.pdf",
      cmyk: "C:90 M:10 Y:85 K:30",
      rgb: "R:0 G:135 B:90",
      colorBars: ["#cbd5e1", "#86efac", "#22c55e", "#16a34a", "#15803d", "#166534", "#15803d", "#4ade80", "#bbf7d0"],
    },
    {
      id: "cert-device-mgmt",
      pantoneCode: "PANTONE 2028 U",
      pantoneName: "Tangerine Architecture",
      title: "Device Configuration & Management",
      issuer: "Certiport",
      date: "Dec 2025",
      pdfPath: "/assets/images/certificates/Device Configuration and Management.pdf",
      cmyk: "C:0 M:75 Y:95 K:0",
      rgb: "R:245 G:90 B:35",
      colorBars: ["#cbd5e1", "#fdba74", "#fb923c", "#f97316", "#ea580c", "#c2410c", "#ea580c", "#fed7aa", "#ffedd5"],
    },
    {
      id: "cert-databases",
      pantoneCode: "PANTONE 2685 U",
      pantoneName: "Relational Violet",
      title: "IT Specialist – Databases",
      issuer: "Certiport",
      date: "May 2025",
      pdfPath: "/assets/images/certificates/Databases.pdf",
      cmyk: "C:80 M:95 Y:0 K:10",
      rgb: "R:95 G:45 B:145",
      colorBars: ["#cbd5e1", "#d8b4fe", "#c084fc", "#a855f7", "#9333ea", "#7e22ce", "#9333ea", "#e9d5ff", "#f3e8ff"],
    },
    {
      id: "cert-excel",
      pantoneCode: "PANTONE 354 U",
      pantoneName: "Spreadsheet Emerald",
      title: "Microsoft Office Specialist – Excel",
      issuer: "Certiport",
      date: "Dec 2023",
      pdfPath: "/assets/images/certificates/Office Excel 2016.pdf",
      cmyk: "C:80 M:0 Y:90 K:0",
      rgb: "R:16 G:163 B:74",
      colorBars: ["#cbd5e1", "#a7f3d0", "#6ee7b7", "#34d399", "#10b981", "#059669", "#10b981", "#d1fae5", "#ecfdf5"],
    },
  ],

  get certificates() {
    return this.pantoneCertificates;
  },

  bakery: {
    shopName: "Butter Days Bakery",
    motto: "Good things come in pink.",
    subtext: "A bakery of dreams. No payment taken.",
    pastries: [
      { id: "cinnamon-swirl", name: "Cinnamon swirl", desc: "Warm cinnamon roll & vanilla glaze", price: 6.0, icon: "🥨", shelf: "top" },
      { id: "choco-chip", name: "Chocolate chip cookie", desc: "Warm gooey Belgian chocolate core", price: 4.0, icon: "🍪", shelf: "top" },
      { id: "butter-croissant", name: "Butter croissant", desc: "Flaky French golden layers", price: 4.5, icon: "🥐", shelf: "top" },
      { id: "cardamom-knot", name: "Cardamom knot", desc: "Aromatic Scandinavian spiced braid", price: 5.0, icon: "🥯", shelf: "bottom" },
      { id: "strawberry-danish", name: "Strawberry Danish", desc: "Glazed fresh berries & custard", price: 5.5, icon: "🍓", shelf: "bottom" },
      { id: "chocolate-babka", name: "Chocolate babka", desc: "Swirled dark cocoa brioche loaf", price: 5.0, icon: "🥖", shelf: "bottom" },
    ],
    frostings: [
      { id: "cream-cheese", name: "Cream cheese frosting", price: 1.0, color: "#fef9c3", icon: "🥛" },
      { id: "chocolate-crunch", name: "Chocolate crunch", price: 1.5, color: "#78350f", icon: "🍫" },
      { id: "pistachio-cream", name: "Pistachio cream", price: 1.5, color: "#bbf7d0", icon: "🫒" },
    ],
  },
};
