/**
 * The full story of a project, shown when it is opened and scrolled. This is the
 * format for every project: keep each text to one short line and let the icons,
 * boxes and numbers do the explaining.
 * A project without an entry here shows its `bullets` from portfolioData instead.
 * Every number for SEÑAS comes from the capstone paper (tables XIV to XIX).
 * Everything about the other projects comes from their READMEs, code and commit dates.
 */
export type IconName =
  | "alert" | "award" | "book" | "camera" | "chart" | "check" | "class" | "code" | "design" | "flask"
  | "bag" | "card" | "clock" | "face" | "hand" | "levels" | "map" | "phone" | "sparkle" | "sun" | "truck" | "water" | "plan" | "points" | "school" | "server" | "talk" | "timer";

/** The little animated drawing in each "what I did" box */
export type Visual =
  | "phone" | "steps"
  | "hand" | "face" | "map" | "quiz" | "water" | "forecast" | "tables"
  | "server" | "chat" | "lips" | "bars" | "grid" | "page";

export interface Shot {
  src: string;
  title: string;
  caption: string;
}

export interface CaseStudy {
  /** Replaces the longer description next to the tech tags */
  summary: string;
  role: {
    title: string;
    team: { size: number; text: string };
    facts: { icon: IconName; text: string }[];
    /** One tall box, one wide box, then two small ones (see SIZE in CaseStudyView) */
    did: { title: string; text: string; visual: Visual; src?: string; steps?: string[] }[];
  };
  problems: { icon: IconName; before: string; after: string }[];
  process: {
    title?: string;
    steps: { icon: IconName; title: string; text: string }[];
    loop?: string;
    /** Optional boxes above the fixes: how the data was made */
    datasetTitle?: string;
    dataset?: { sign: string; fix: string }[];
    fixesTitle?: string;
    fixes?: { sign: string; fix: string }[];
  };
  flow: {
    title: string;
    input: { icon: IconName; title: string; text: string }[];
    models: { tag: string; title: string; text: string }[];
    output: { icon: IconName; title: string; text: string };
    /** Optional row under the diagram: what each score means */
    levels?: { value: string; label: string }[];
  };
  phones?: { title: string; shots: Shot[] };
  web?: { title: string; note?: string; shots: Shot[] };
  results: {
    /** Only for projects with a measured accuracy */
    accuracy?: {
      score: number;
      headline: string;
      intro: string;
      modules: { name: string; accuracy: number; ms: number; tries: number }[];
    };
    facts: { icon: IconName; value: string; label: string }[];
    quote: { label: string; text: string };
    next?: string;
  };
}

const DIR = "/assets/images/projects/senas/";
const BL = "/assets/images/projects/blessence/";
const LK = "/assets/images/projects/lakbay/";
const AN = "/assets/images/projects/andoks/";
const RV = "/assets/images/projects/reviewer/";
const LZ = "/assets/images/projects/lazuli/";
const SP = "/assets/images/projects/spartalytics/";

export const CASE_STUDIES: Record<string, CaseStudy> = {
  senas: {
    summary: "Learn Filipino Sign Language on your phone. The camera watches you sign and tells you if you got it right.",
    role: {
      title: "Lead Software & Machine Learning Engineer",
      team: { size: 3, text: "With a system analyst and a QA tester" },
      facts: [
        { icon: "book", text: "Capstone thesis" },
        { icon: "school", text: "Nasugbu West Central School" },
        { icon: "award", text: "Presented at SiKAPTala 2026" },
      ],
      did: [
        { title: "Student app", text: "Built in React Native", visual: "phone", src: DIR + "app-home.webp" },
        { title: "Sign recognition", text: "Trained the AI models and made them run on the phone", visual: "hand" },
        { title: "Backend", text: "Student API in Laravel, and the teacher dashboard with my teammate", visual: "server" },
        { title: "Requirements", text: "Turned classroom needs into features", visual: "chat" },
      ],
    },
    problems: [
      { icon: "book", before: "Some lessons were in American Sign Language", after: "51 Filipino signs, checked by experts" },
      { icon: "levels", before: "One class, many different levels", after: "A learning path for each student" },
      { icon: "camera", before: "Videos can't tell you if you signed it right", after: "The camera checks every sign" },
      { icon: "chart", before: "Progress checked one student at a time", after: "One dashboard for the whole class" },
    ],
    process: {
      steps: [
        { icon: "talk", title: "Interview", text: "The teacher" },
        { icon: "plan", title: "Plan", text: "Requirements" },
        { icon: "design", title: "Design", text: "Lessons, screens" },
        { icon: "code", title: "Build", text: "App, AI, dashboard" },
        { icon: "check", title: "Review", text: "FSL experts" },
        { icon: "flask", title: "Test", text: "Lab, then class" },
      ],
      loop: "Feedback, improve, repeat",
      fixesTitle: "Signs the experts corrected",
      fixes: [
        { sign: "See You Tomorrow", fix: "Touch the chin" },
        { sign: "Number 7", fix: "Close once. Twice is 17" },
        { sign: "Slow", fix: "Keep the fingers open" },
      ],
    },
    flow: {
      title: "How it reads a sign",
      input: [
        { icon: "camera", title: "Camera", text: "You sign" },
        { icon: "points", title: "MediaPipe", text: "21 points per hand" },
      ],
      models: [
        { tag: "Letters", title: "MobileNetV2", text: "One picture" },
        { tag: "Moving signs", title: "LSTM", text: "Many frames" },
      ],
      output: { icon: "check", title: "Feedback", text: "Correct, or a hint" },
    },
    phones: { title: "The student app", shots: [
      { src: DIR + "app-start.webp", title: "Welcome", caption: "SEÑAS spelled in Filipino Sign Language." },
      { src: DIR + "app-path.webp", title: "Learning path", caption: "Lessons picked for each student." },
      { src: DIR + "app-lesson.webp", title: "Lesson", caption: "Watch the sign first." },
      { src: DIR + "app-sign.webp", title: "Practice", caption: "The dots on my hands are the points the app reads." },
      { src: DIR + "app-spell.webp", title: "Fingerspelling", caption: "Spell a word, letter by letter." },
      { src: DIR + "app-match.webp", title: "Matching quiz", caption: "Drag each sign to its meaning." },
      { src: DIR + "app-adaptive.webp", title: "Extra practice", caption: "Explains why a lesson was suggested." },
      { src: DIR + "app-daily.webp", title: "Daily challenge", caption: "Small goals for every day." },
      { src: DIR + "app-certificate.webp", title: "Certificate", caption: "Earned after finishing a level." },
    ] },
    web: {
      title: "The teacher dashboard",
      note: "Student names are blurred for privacy.",
      shots: [
        { src: DIR + "portal-dashboard.webp", title: "Class overview", caption: "How the class is doing today." },
        { src: DIR + "portal-students.webp", title: "Students", caption: "Each student's level and progress." },
        { src: DIR + "portal-report.webp", title: "Student report", caption: "One learner in detail, ready to export as PDF. Sample account." },
        { src: DIR + "portal-lesson.webp", title: "Lesson preview", caption: "See a lesson the way students will." },
        { src: DIR + "portal-analytics.webp", title: "School analytics", caption: "For grade leaders: every class in the school." },
      ],
    },
    results: {
      accuracy: {
        score: 90.12,
        headline: "9 out of 10 signs read correctly",
        intro: "51 signs, tested 3,087 times",
        modules: [
        { name: "Numbers", accuracy: 97.84, ms: 89.1, tries: 603 },
        { name: "Survival phrases", accuracy: 90.74, ms: 190.31, tries: 605 },
        { name: "Alphabet", accuracy: 88.46, ms: 30.4, tries: 1569 },
        { name: "Greetings", accuracy: 82.26, ms: 844.18, tries: 310 },
        ],
      },
      facts: [
        { icon: "timer", value: "0.15 s", label: "average time to respond" },
        { icon: "server", value: "0 failed", label: "of 7,791 server requests" },
        { icon: "hand", value: "51 signs", label: "letters, numbers and phrases" },
      ],
      quote: { label: "In the classroom", text: "Students found their way around it on their own, and one wanted to keep using it at home." },
      next: "Better greetings. They move, so they're the hardest to read.",
    },
  },

  blessence: {
    summary: "An online makeup store that helps you find products for your skin. Scan your face or take a quiz, then try the lipstick on.",
    role: {
      title: "Team Leader, Data Scientist & Full-Stack Engineer",
      team: { size: 5, text: "I led the team and built the dataset, recommender and face scan" },
      facts: [
        { icon: "bag", text: "For Beauty & Blessed" },
        { icon: "timer", text: "Sep to Dec 2025" },
      ],
      did: [
        { title: "Recommender", text: "Ranks products for your skin", visual: "phone", src: BL + "app-picks.webp" },
        { title: "Face scan", text: "Estimates your skin tone, undertone and skin type from one photo", visual: "face" },
        { title: "Lipstick try-on", text: "Shows the shade on your lips, with a match score", visual: "lips" },
        { title: "Store and database", text: "Products, cart and orders, built with my team", visual: "server" },
      ],
    },
    problems: [
      { icon: "face", before: "Hard to know your skin tone and undertone", after: "A face scan estimates them, or take a 5-step quiz" },
      { icon: "camera", before: "You can't try on makeup online", after: "See the lipstick on your own photo" },
      { icon: "levels", before: "Too many products to choose from", after: "A ranked list, with the reasons shown" },
      { icon: "bag", before: "Online and in-store sales are separate jobs", after: "One system, with QR pickup and a cashier mode" },
    ],
    process: {
      steps: [
        { icon: "plan", title: "Set up", text: "September" },
        { icon: "server", title: "Products", text: "October" },
        { icon: "camera", title: "Try-on", text: "Early November" },
        { icon: "chart", title: "Recommender", text: "Mid November" },
        { icon: "face", title: "Face scan", text: "Late November" },
        { icon: "check", title: "Launch, fix", text: "To December" },
      ],
      loop: "Shoppers rate a match, and their next list changes",
      datasetTitle: "How I labeled 237 product variants",
      dataset: [
        { sign: "Ask the owner", fix: "She already recommends products to shoppers" },
        { sign: "Research each one", fix: "Key words from the product details" },
        { sign: "Check the color", fix: "The shade's color code hints at its undertone" },
      ],
      fixesTitle: "Each product is judged by what matters most",
      fixes: [
        { sign: "Skincare", fix: "Skin type and concerns" },
        { sign: "Lipstick", fix: "Skin tone and undertone" },
        { sign: "Foundation, blush", fix: "All of them together" },
      ],
    },
    flow: {
      title: "How it picks a product",
      input: [
        { icon: "camera", title: "You", text: "Face scan or quiz" },
        { icon: "face", title: "Skin profile", text: "Tone, undertone, type" },
      ],
      models: [
        { tag: "Does it suit you?", title: "Match rules", text: "Skin and product" },
        { tag: "Is it liked?", title: "Random forest", text: "Ratings and matches" },
      ],
      output: { icon: "check", title: "Your picks", text: "Best match first" },
      levels: [
        { value: "95% and up", label: "Perfect match" },
        { value: "75% and up", label: "Close match" },
        { value: "55% and up", label: "Normal match" },
        { value: "Below 55%", label: "Not shown" },
      ],
    },
    phones: {
      title: "On the phone",
      shots: [
        { src: BL + "app-scan.webp", title: "Face scan", caption: "Line up your face and take one photo." },
        { src: BL + "app-result.webp", title: "Scan result", caption: "You can correct it before using it." },
        { src: BL + "app-quiz.webp", title: "Beauty quiz", caption: "Five steps, for when you don't want to use the camera." },
        { src: BL + "app-picks.webp", title: "Your picks", caption: "Every product shows how well it matches." },
        { src: BL + "app-why.webp", title: "Why it matches", caption: "Each check is shown, even the ones that don't match." },
      ],
    },
    web: {
      title: "The store and admin",
      shots: [
        { src: BL + "web-tryon.webp", title: "Lipstick try-on", caption: "The shade on a photo, with its match score." },
        { src: BL + "web-picks.webp", title: "Recommendations", caption: "Matches, ratings and what similar shoppers liked." },
        { src: BL + "web-home.webp", title: "Home page", caption: "The storefront." },
        { src: BL + "web-browse.webp", title: "Shop", caption: "Browse by category and shade." },
        { src: BL + "web-dashboard.webp", title: "Admin dashboard", caption: "Sales, orders and best sellers." },
        { src: BL + "web-cashier.webp", title: "Cashier mode", caption: "For customers who buy in the store." },
      ],
    },
    results: {
      facts: [
        { icon: "bag", value: "237 variants", label: "of 118 products, in 16 categories" },
        { icon: "face", value: "5 checks", label: "tone, undertone, type, concerns, finish" },
        { icon: "timer", value: "10 weeks", label: "of building, start to finish" },
      ],
      quote: { label: "What we finished", text: "A working store where you can scan, try on, order and pick up, with the admin side included." },
      next: "Test the recommender on ratings it hasn't seen, to measure its accuracy.",
    },
  },

  lakbay: {
    summary: "One place to find a trail in Nasugbu, book a guide and hike safely, with everyone on the same live map.",
    role: {
      title: "Software Engineer & Backend Developer",
      team: { size: 5, text: "I built the backend for everyone" },
      facts: [
        { icon: "map", text: "For Nasugbu, Batangas" },
        { icon: "timer", text: "2026" },
      ],
      did: [
        { title: "Hiker side", text: "Landing page and dashboard", visual: "phone", src: LK + "card.webp" },
        { title: "Recommendations", text: "A short quiz matches hikers to a mountain for their level", visual: "map" },
        { title: "Backend", text: "PHP and MySQL for all four user types", visual: "server" },
        { title: "Frontend", text: "Fixed and improved the team's designs", visual: "page" },
      ],
    },
    problems: [
      { icon: "map", before: "No official place for trail information", after: "Trails, weather and fees on one map" },
      { icon: "levels", before: "Hard to know which mountain suits you", after: "A short quiz suggests one" },
      { icon: "clock", before: "Bookings left unpaid", after: "A timer cancels them by itself" },
      { icon: "alert", before: "Hikers out of reach on the trail", after: "Live location and an SOS button" },
    ],
    process: {
      title: "One hike, start to finish",
      steps: [
        { icon: "map", title: "Find", text: "Map or quiz" },
        { icon: "book", title: "Book", text: "Pick a guide" },
        { icon: "card", title: "Pay", text: "GCash, on a timer" },
        { icon: "points", title: "Hike", text: "Tracked by GPS" },
        { icon: "alert", title: "Stay safe", text: "Alerts and SOS" },
        { icon: "award", title: "Share", text: "Card and badges" },
      ],
      fixesTitle: "Also in the system",
      fixes: [
        { sign: "Tour guides", fix: "See their hikers live" },
        { sign: "Mountain managers", fix: "Bookings and advisories" },
        { sign: "Tourism office", fix: "Approves guides, sees everything" },
      ],
    },
    flow: {
      title: "How a booking works",
      input: [
        { icon: "hand", title: "Hiker books", text: "Mountain and guide" },
        { icon: "clock", title: "Guide accepts", text: "Payment timer starts" },
      ],
      models: [
        { tag: "Paid in time", title: "Confirmed", text: "Guide approves proof" },
        { tag: "Time runs out", title: "Cancelled", text: "Done automatically" },
      ],
      output: { icon: "talk", title: "Both are told", text: "In their messages" },
    },
    web: {
      title: "Inside LAKBAY",
      shots: [
        { src: LK + "map.webp", title: "Map and weather", caption: "Every mountain, with today's conditions." },
        { src: LK + "mountain.webp", title: "Mountain page", caption: "Difficulty, fees and weather before you book." },
        { src: LK + "quiz.webp", title: "Trail quiz", caption: "Suggests mountains for your experience." },
        { src: LK + "book.webp", title: "Booking", caption: "Choose a mountain, then a guide." },
        { src: LK + "heatmap.webp", title: "Crowd heatmap", caption: "Guides can see where the trail is busy." },
        { src: LK + "guide.webp", title: "Guide dashboard", caption: "The next hike, ready to start." },
        { src: LK + "manager.webp", title: "Manager dashboard", caption: "Bookings and fees for each mountain." },
        { src: LK + "advisories.webp", title: "Advisories", caption: "Weather and safety alerts." },
      ],
    },
    results: {
      facts: [
        { icon: "class", value: "4 users", label: "hiker, guide, manager, tourism office" },
        { icon: "server", value: "About 40", label: "API files behind it" },
        { icon: "map", value: "4 mountains", label: "Batulao, Talamitam, Lantik, Apayang" },
      ],
      quote: { label: "What we finished", text: "Booking, payment, live tracking and safety alerts, all working in one system." },
    },
  },

  andoks: {
    summary: "A desktop food ordering system in Java. Customers order, the admin approves, and the rider delivers.",
    role: {
      title: "Solo Developer",
      team: { size: 1, text: "Design, code and database" },
      facts: [
        { icon: "school", text: "School final project" },
        { icon: "timer", text: "2025" },
      ],
      did: [
        { title: "The whole order", text: "From cart to rating", visual: "steps", steps: ["Order placed", "Payment approved", "Out for delivery", "Delivered", "Rated"] },
        { title: "Database", text: "Triggers, views and stored procedures keep records correct", visual: "tables" },
        { title: "Emails", text: "Sent at every order update", visual: "chat" },
        { title: "Reports", text: "Sales saved as a PDF", visual: "bars" },
      ],
    },
    problems: [
      { icon: "bag", before: "Customers, staff and riders need different things", after: "A separate screen for each one" },
      { icon: "card", before: "GCash payments need checking", after: "Upload proof, then the admin approves" },
      { icon: "talk", before: "Customers wonder where their order is", after: "Live status and email updates" },
      { icon: "book", before: "Hard to know who changed what", after: "An audit log of every action" },
    ],
    process: {
      steps: [
        { icon: "plan", title: "Flowchart", text: "Three users" },
        { icon: "server", title: "Database", text: "Tables and links" },
        { icon: "design", title: "Screens", text: "JavaFX" },
        { icon: "code", title: "Ordering", text: "Cart, checkout" },
        { icon: "truck", title: "Delivery", text: "Riders, proof" },
        { icon: "chart", title: "Reports", text: "PDF, analytics" },
      ],
    },
    flow: {
      title: "How an order moves",
      input: [
        { icon: "bag", title: "Customer", text: "Orders and pays" },
        { icon: "check", title: "Admin", text: "Approves it" },
      ],
      models: [
        { tag: "Delivery", title: "Rider", text: "Uploads proof" },
        { tag: "Pickup", title: "Time slot", text: "Customer collects" },
      ],
      output: { icon: "award", title: "Completed", text: "Email, then a rating" },
    },
    web: {
      title: "Inside the app",
      shots: [
        { src: AN + "start.webp", title: "Start page", caption: "The first thing a customer sees." },
        { src: AN + "menu.webp", title: "Menu", caption: "Browse by category." },
        { src: AN + "checkout.webp", title: "Checkout", caption: "Address, payment and order summary." },
        { src: AN + "admin.webp", title: "Admin dashboard", caption: "Today's orders and store status." },
        { src: AN + "manage.webp", title: "Menu management", caption: "Edit items, prices and sizes." },
        { src: AN + "rider.webp", title: "Rider dashboard", caption: "Deliveries and ratings." },
        { src: AN + "report.webp", title: "PDF report", caption: "Made by the app for the store." },
        { src: AN + "erd.webp", title: "Database diagram", caption: "How the tables connect." },
      ],
    },
    results: {
      facts: [
        { icon: "class", value: "3 users", label: "customer, admin and rider" },
        { icon: "code", value: "22,000", label: "lines of Java" },
        { icon: "server", value: "4 kinds", label: "of database automation" },
      ],
      quote: { label: "What I finished", text: "A complete ordering app: order, pay, deliver and rate." },
    },
  },

  "ai-reviewer": {
    summary: "An IT Passport reviewer that explains every answer simply. I built it to study, and it helped my classmates too.",
    role: {
      title: "Creator, Full-Stack & AI Engineer",
      team: { size: 1, text: "Idea, design and code" },
      facts: [
        { icon: "award", text: "Helpful to my classmates" },
        { icon: "check", text: "Live on the web" },
      ],
      did: [
        { title: "Study anywhere", text: "Works on phone and laptop", visual: "phone", src: RV + "app-exams.webp" },
        { title: "AI tutor", text: "Explains why an answer is right, and why the others are wrong", visual: "quiz" },
        { title: "Question map", text: "See all 100 at a glance", visual: "grid" },
        { title: "AI backend", text: "Keeps the AI key private, with backup models", visual: "server" },
      ],
    },
    problems: [
      { icon: "book", before: "Reviewers are long and boring", after: "One question at a time" },
      { icon: "sparkle", before: "Answer keys don't explain why", after: "An AI explanation after every answer" },
      { icon: "chart", before: "You don't know if you're ready", after: "A live pass or fail estimate" },
      { icon: "flask", before: "Repeating questions you already know", after: "Retry only the ones you missed" },
    ],
    process: {
      steps: [
        { icon: "book", title: "Collect", text: "Official exams" },
        { icon: "code", title: "Convert", text: "PDF to questions" },
        { icon: "design", title: "Design", text: "A cute, calm look" },
        { icon: "sparkle", title: "Add AI", text: "Explanations" },
        { icon: "check", title: "Launch", text: "On Vercel" },
        { icon: "class", title: "Share", text: "With classmates" },
      ],
    },
    flow: {
      title: "What happens when you answer",
      input: [
        { icon: "hand", title: "You answer", text: "A, B, C or D" },
        { icon: "check", title: "Checked", text: "Right away" },
      ],
      models: [
        { tag: "Quick", title: "Why", text: "All four choices" },
        { tag: "Need more?", title: "Like I'm 5", text: "Simple examples" },
      ],
      output: { icon: "flask", title: "Try again", text: "Only what you missed" },
    },
    phones: {
      title: "On the phone",
      shots: [
        { src: RV + "app-home.webp", title: "Home", caption: "With a study companion and lo-fi music." },
        { src: RV + "app-exams.webp", title: "Exams", caption: "Your best score, and what's left to master." },
        { src: RV + "app-quiz.webp", title: "Question", caption: "In dark mode, for late nights." },
      ],
    },
    web: {
      title: "On the laptop",
      shots: [
        { src: RV + "quiz.webp", title: "Quiz and progress", caption: "Your score and question map, always in view." },
        { src: RV + "explain.webp", title: "AI explanation", caption: "Why each choice is right or wrong." },
        { src: RV + "simple.webp", title: "Explain like I'm 5", caption: "The same idea in simpler words." },
        { src: RV + "home.webp", title: "Home", caption: "Pick an exam and start." },
        { src: RV + "dark.webp", title: "Dark mode", caption: "Easier on the eyes at night." },
      ],
    },
    results: {
      facts: [
        { icon: "award", value: "4th place", label: "my rank among university examinees" },
        { icon: "book", value: "700", label: "real exam questions" },
        { icon: "plan", value: "7 exams", label: "from 2023 to 2026" },
      ],
      quote: { label: "The best part", text: "It was helpful to my classmates, not only to me." },
    },
  },

  lazuli: {
    summary: "A prototype app for a smart tumbler. It shows how much water you've had and reminds you to drink.",
    role: {
      title: "CEO & Lead App Developer",
      team: { size: 5, text: "I led Team Orbyte and built the app" },
      facts: [
        { icon: "award", text: "Best Team Collaboration" },
        { icon: "timer", text: "Techno Fair 2026" },
      ],
      did: [
        { title: "Mobile app", text: "React Native and Expo", visual: "phone", src: LZ + "tumbler.webp" },
        { title: "Water design", text: "Water that fills up as you drink", visual: "water" },
        { title: "Reminders", text: "Based on time and weather", visual: "chat" },
        { title: "History", text: "Your week at a glance", visual: "bars" },
      ],
    },
    problems: [
      { icon: "clock", before: "Easy to forget to drink water", after: "Reminders at the right time" },
      { icon: "water", before: "Hard to know how much you drank", after: "One number for today" },
      { icon: "sun", before: "Everyone needs a different amount", after: "A goal for your body and weather" },
      { icon: "phone", before: "Opening an app each time is a chore", after: "A widget on the home screen" },
    ],
    process: {
      steps: [
        { icon: "plan", title: "Idea", text: "Smart tumbler" },
        { icon: "class", title: "Team", text: "Five roles" },
        { icon: "design", title: "Design", text: "Glass and water" },
        { icon: "code", title: "Build", text: "iOS and Android" },
        { icon: "talk", title: "Pitch", text: "Techno Fair" },
        { icon: "award", title: "Award", text: "Best teamwork" },
      ],
    },
    flow: {
      title: "How it helps you drink",
      input: [
        { icon: "face", title: "You", text: "Size and activity" },
        { icon: "sun", title: "Weather", text: "Hot or mild" },
      ],
      models: [
        { tag: "How much?", title: "Daily goal", text: "In milliliters" },
        { tag: "When?", title: "Reminders", text: "Through the day" },
      ],
      output: { icon: "water", title: "Take a sip", text: "The water level moves" },
    },
    phones: {
      title: "The screens",
      shots: [
        { src: LZ + "connect.webp", title: "Connect", caption: "Pairing is simulated in this prototype." },
        { src: LZ + "today.webp", title: "Today", caption: "How much you've had, and what's left." },
        { src: LZ + "tumbler.webp", title: "My tumbler", caption: "Water level and temperature." },
        { src: LZ + "target.webp", title: "Your target", caption: "Set from your body and the weather." },
        { src: LZ + "history.webp", title: "History", caption: "Daily average and best hours." },
        { src: LZ + "alerts.webp", title: "Notifications", caption: "Heat, refill and sip reminders." },
        { src: LZ + "widget.webp", title: "Widget", caption: "Check without opening the app." },
      ],
    },
    results: {
      facts: [
        { icon: "award", value: "1 award", label: "Best Team Collaboration" },
        { icon: "class", value: "5 people", label: "in Team Orbyte" },
        { icon: "phone", value: "2 systems", label: "iOS and Android" },
      ],
      quote: { label: "Techno Fair 2026", text: "We won Best Team Collaboration for our startup pitch." },
      next: "Connect the app to a real tumbler.",
    },
  },

  spartalytics: {
    summary: "A one-page dashboard for a program chair. It shows what needs attention, and what to do about it.",
    role: {
      title: "Business Analyst & Front-End Developer",
      team: { size: 1, text: "Analysis, design and code" },
      facts: [
        { icon: "school", text: "For a BSIT program chair" },
        { icon: "chart", text: "Uses sample data" },
      ],
      did: [
        { title: "Action plan", text: "Every alert has next steps", visual: "steps", steps: ["Review the exams", "Add consultations", "Start peer tutoring", "Request teachers", "Open sections"] },
        { title: "Forecast", text: "Predicts enrollment, then counts the teachers needed", visual: "forecast" },
        { title: "Five KPIs", text: "Each has a formula and a goal", visual: "bars" },
        { title: "Heatmap", text: "Finds weak spots by course", visual: "grid" },
      ],
    },
    problems: [
      { icon: "alert", before: "Failing classes are noticed too late", after: "Flagged once failures pass 20%" },
      { icon: "class", before: "Not enough teachers next semester", after: "The gap is shown before enrollment" },
      { icon: "chart", before: "Numbers with no meaning", after: "Every number has a goal beside it" },
      { icon: "plan", before: "Reports that end at the chart", after: "A checklist of what to do" },
    ],
    process: {
      steps: [
        { icon: "talk", title: "User", text: "Program chair" },
        { icon: "plan", title: "Questions", text: "What to decide" },
        { icon: "chart", title: "KPIs", text: "Formula and goal" },
        { icon: "design", title: "Design", text: "One page" },
        { icon: "code", title: "Build", text: "Next.js" },
        { icon: "check", title: "Guide", text: "Built-in tour" },
      ],
    },
    flow: {
      title: "From numbers to action",
      input: [
        { icon: "book", title: "Records", text: "Grades and teaching" },
        { icon: "chart", title: "Five KPIs", text: "Compared to goals" },
      ],
      models: [
        { tag: "Now", title: "Alerts", text: "Classes at risk" },
        { tag: "Next", title: "Forecast", text: "Students, teachers" },
      ],
      output: { icon: "plan", title: "Action plan", text: "What to do first" },
    },
    web: {
      title: "The dashboard",
      note: "All numbers are sample data.",
      shots: [
        { src: SP + "dash.webp", title: "Overview", caption: "The three things that need attention come first." },
        { src: SP + "forecast.webp", title: "Forecast", caption: "Enrollment, sections and the teacher gap." },
        { src: SP + "plan.webp", title: "Action plan", caption: "Steps for each alert." },
        { src: SP + "sete.webp", title: "Teaching scores", caption: "A heatmap by course." },
        { src: SP + "sections.webp", title: "Classes at risk", caption: "Sections above the failure limit." },
        { src: SP + "formulas.webp", title: "Formulas", caption: "How each KPI is computed." },
      ],
    },
    results: {
      facts: [
        { icon: "chart", value: "5 KPIs", label: "each with a goal" },
        { icon: "alert", value: "3 alerts", label: "shown first" },
        { icon: "plan", value: "9 steps", label: "in the action plan" },
      ],
      quote: { label: "What it shows", text: "I can turn data into a decision, not only a chart." },
      next: "Connect it to real school records.",
    },
  },
};
