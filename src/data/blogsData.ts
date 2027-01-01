export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tag: string;
  image: string;
  secondaryImage?: string;
  summary: string;
  content: string[];
  takeaways?: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "welcome-to-my-portfolio",
    slug: "welcome-to-my-portfolio",
    title: "Hi, Welcome to My Portfolio",
    subtitle: "Why I built an interactive desktop instead of a traditional resume.",
    date: "Nov 2026",
    readTime: "2 min read",
    tag: "Behind the Scenes",
    image: "/assets/images/avatar/professional_image.webp",
    summary: "A personal note on creating Danah OS — blending clean engineering, warmth, and software that feels fun to explore.",
    content: [
      "I'm a student, a developer, and someone who genuinely enjoys figuring out how things work.",
      "I've always been drawn to the idea of creating something from scratch. There's something incredibly fulfilling about taking an idea, turning it into something tangible, and knowing that someone else might find it useful. What started with simple interfaces and small programming projects gradually became an interest in building complete applications, each with its own purpose, personality, and little details that make it special.",
      "One quote I've always carried with me is by Pablo Picasso: \"I am always doing that which I cannot do, in order that I may learn how to do it.\" I think that pretty much describes how I've approached every project I've worked on.",
      "Most of the things you'll find here started with something I had never done before. From my early Java projects, learning Python, working with PHP, and eventually exploring modern frameworks, I've spent a lot of time teaching myself, experimenting, making mistakes, and figuring things out along the way.",
      "I've also had the opportunity to wear different hats. I've worked as a software engineer, taken on software architecture responsibilities, handled development and testing, and experienced the process beyond just writing code. I've been involved in fact-finding, communicating with clients, collaborating with business partners and international students, and even presenting ideas and pitching in front of investors.",
      "There's still so much I want to learn, and I'm nowhere near done exploring. But I'm grateful for every project, every challenge, and every opportunity that has brought me this far. This portfolio is more than a collection of things I've built. It's a little record of everything I've tried, everything I've learned, and the person I'm becoming along the way.",
      "So, take a look around. I'd love to share the journey with you.",
    ],
    takeaways: [
      "Software should be intuitive, engaging, and thoughtfully designed.",
      "Interactive projects show how you think better than any bullet point.",
    ],
  },
  {
    id: "cooperating-with-sned-students",
    slug: "cooperating-with-sned-students",
    title: "Testing SEÑAS with SNED Students",
    subtitle: "What real classrooms taught us about building accessible sign language AI.",
    date: "Oct 2026",
    readTime: "3 min read",
    tag: "Field Research",
    image: "/assets/images/blogs/senyas_blog.webp",
    summary: "Taking our AI gesture recognition model to Special Needs Education classrooms in Batangas to test with deaf learners.",
    content: [
      "It started with a simple question: How do deaf students learn sign language? When we think about learning a new language, there are already countless applications, interactive exercises, videos, and learning platforms available. But what about deaf students learning Filipino Sign Language?",
      "During our initial fact-finding with the SNED teacher at Nasugbu West Central School, we learned about a challenge that wasn't immediately obvious to us. Many of the learning materials used in the classroom were personally sourced by the teacher. Some were even provided from the United States and focused on American Sign Language rather than the Filipino Sign Language students needed to learn.",
      "Even in 2026, finding accessible and interactive learning resources specifically designed for Filipino Sign Language remains a challenge. Much of what is available comes in the form of pictures, printed materials, and online videos, with limited interactive tools that allow students to practice and receive immediate feedback. That was one of the reasons we wanted to build SEÑAS.",
      "But understanding the problem through interviews and research was one thing. Actually seeing the students use something we had developed was an entirely different experience.",
      "When we finally brought SEÑAS into the classroom for testing, one of the things that stood out to me was how quickly the students became comfortable navigating the application. They knew where to click, recognized the buttons, explored the lessons, and followed the sign demonstrations on their own.",
      "And then came the fun part. They started practicing the signs, trying to get more points, checking their rankings, and seeing how well they could do. One student even expressed wanting to use the application again at home.",
      "I remember looking at them and realizing that something our team had spent so much time designing, developing, and testing was finally being used by the very students we had envisioned it for. As developers, we spend so much time looking at screens, debugging errors, adjusting interfaces, and making sure everything works as intended. Sometimes, it's easy to get caught up in all the technical details that we forget who we're actually building these things for.",
      "That experience reminded me. Technology is exciting not just because of what we can build, but because of what it can make possible for someone else. And seeing the students enjoy something we created was easily one of the most fulfilling experiences I've had as a developer.",
    ],
    takeaways: [
      "Field tests with real users beat lab benchmarks every time.",
      "Accessibility tools must adapt to the user, not force the user to adapt.",
    ],
  },
  {
    id: "our-capstone-journey-senas",
    slug: "our-capstone-journey-senas",
    title: "Building SEÑAS: Our Capstone Story",
    subtitle: "From an ambitious thesis idea to a national competition finalist.",
    date: "Sep 2026",
    readTime: "3 min read",
    tag: "Capstone",
    image: "/assets/images/blogs/senyas_blog2.webp",
    summary: "How our student team engineered a real-time Filipino Sign Language platform and reached the SiKAPTala 2026 finals.",
    content: [
      "We knew how to build websites. But building an entire sign language learning platform? That was a different challenge altogether. Before SEÑAS, I had experience developing websites, creating basic applications, and experimenting with machine learning models such as Random Forest. Putting all those pieces together into one functioning learning platform, complete with real-time Filipino Sign Language gesture recognition, was something entirely new for our team.",
      "And honestly, that was what made the project exciting. Our initial discussions with the SNED teacher helped us understand one of the biggest challenges in the classroom: students were learning at different levels of Filipino Sign Language proficiency. Some were still familiarizing themselves with the alphabet, while others were already progressing toward numbers, vocabulary, and more complex signs.",
      "In a multi-grade classroom, this meant the teacher often had to accommodate students individually, making it difficult to provide consistent and appropriately paced learning activities for everyone. We wanted to build something that could help.",
      "SEÑAS eventually grew into an application-based learning platform where students could follow structured lessons, take assessments, practice signs through their device cameras, and receive immediate feedback on their gesture performance. Teachers, on the other hand, could manage learning materials, monitor individual progress, and better understand where each student needed support.",
      "Getting there was a whole learning experience in itself. I found myself exploring technologies I had never worked with before, from React Native and Laravel to MediaPipe and TensorFlow-based gesture recognition. We had to work through the challenges of connecting the mobile application, backend services, database, and machine learning models while making sure everything could function together.",
      "One particularly interesting challenge was making gesture recognition work directly on the student's device. We didn't want students to depend on sending every camera frame to a server just to recognize a sign. So we worked on implementing our recognition models locally, making the experience more responsive and practical for classroom use.",
      "There were plenty of things to figure out, plenty of errors to debug, and more than a few moments when we had to rethink our approach. Beyond the technical work, I also got to experience the other side of software engineering: understanding client requirements, translating classroom needs into system features, coordinating with the team, making architectural decisions, and ensuring that what we developed actually addressed the problem we initially set out to solve.",
      "Looking back, SEÑAS taught me that building software is not simply about making features work. It's about understanding the people who will use them, making decisions based on their needs, and finding ways to turn a complicated idea into something genuinely useful. It was easily one of the biggest learning experiences I've had so far, and I'm proud of how far we brought it from that first question to a working platform tested with its intended learners.",
    ],
    takeaways: [
      "Choose practical architectures that run reliably on accessible consumer hardware.",
      "Great engineering solves real problems with empathy.",
    ],
  },
  {
    id: "techno-fair-2026-lazuli",
    slug: "techno-fair-2026-lazuli",
    title: "Winning Best Team Collaboration at Techno Fair 2026",
    subtitle: "Pitching the Lazuli Smart Tumbler with Team Orbyte.",
    date: "2026",
    readTime: "2 min read",
    tag: "Techno Fair 2026",
    image: "/assets/images/blogs/lazuli_blog.jpg",
    secondaryImage: "/assets/images/blogs/lazuli_blog2.webp",
    summary: "An exciting and unexpected win for Team Orbyte — being recognized for our teamwork, product idea, and pitch.",
    content: [
      "It started with a simple question: How much water do we actually drink in a day?",
      "Living in the Philippines, we all know how hot the weather can get. It's practically hot, hotter, and even hotter. We know we should drink more water, but how many of us actually keep track of it?",
      "During our customer validation, we found that most people only drink when they feel thirsty. For busy individuals, drinking enough water throughout the day isn't always something they remember to do. So we started thinking about a tumbler that could do the tracking for them.",
      "That was how LAZULI came to life. We wanted to create a smart tumbler that could automatically detect how much water a person drinks, record their daily and monthly intake, and send hydration reminders based on weather conditions. No need to open an app every time you take a sip or manually log every glass of water. Just drink, and let the tumbler do the tracking.",
      "From there, we started working on the actual concept. We went through ideation, customer validation, prototyping, and all the little details that come with turning an idea into a product. We also had to think beyond the technology. Who would buy it? How much would it cost? What makes it different from the other tumblers already in the market?",
      "I remember how much preparation went into our Techno Fair presentation. We were still working on our pitch, reviewing our materials, and making sure everything was ready even the night before the event.",
      "We paid attention to the packaging, the product presentation, and especially the business side of things. We prepared our Business Model Canvas, studied our competitors, identified our target customers, and worked on our projected expenses, profit, and break-even point. We wanted to be ready not only to explain what LAZULI does, but also to answer the bigger question: Can this actually become a business?",
      "And that was probably one of my favorite parts of the experience. We got to step outside our usual roles as developers and think about the product from an entirely different perspective. We had to understand the market, consider the numbers, and learn how to present an idea in a way that people would actually see its value.",
      "When we were announced as the winner of Best Team Collaboration at Techno Fair 2026, I was incredibly proud of what our team had accomplished. Looking back, I think what made this experience special was seeing how much could come out of one idea when everyone contributed their part. From the first discussions to the actual presentation, we all had something to bring to the table.",
      "It was a different experience from the software projects I was used to, but I enjoyed every part of it. And winning made all those late preparations worth it.",
    ],
    takeaways: [
      "Clear communication and shared responsibility make a huge difference during startup pitching.",
      "A strong product story connects technical execution with real user benefits.",
    ],
  },
];
