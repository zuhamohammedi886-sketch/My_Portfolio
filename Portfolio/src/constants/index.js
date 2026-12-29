const logo = (name) => `/assets/logos/${name}`;

export const myProjects = [
  {
    id: 1,
    title: "BlackPearl",
    description: "A polished React and Vite digital agency website for web development, mobile apps, growth marketing, and logistics services.",
    subDescription: [
      "Built a multi-page frontend with React, React Router, Framer Motion, and Tailwind CSS.",
      "Created responsive pages for services, process, about, contact, and a conversion-focused home page.",
      "Connected a Node.js and Express backend with MongoDB for contact lead handling.",
    ],
    href: "https://github.com/zuhamohammedi886-sketch/blackpearl",
    image: "/assets/projects/blackpearl-aura.png",
    tags: [
      { id: 1, name: "React", path: logo("react.svg") },
      { id: 2, name: "Vite", path: logo("vitejs.svg") },
      { id: 3, name: "Node.js", path: logo("javascript.svg") },
      { id: 4, name: "MongoDB", path: logo("sqlite.svg") },
    ],
  },
  {
    id: 2,
    title: "ChatBot Builder",
    description: "A full-stack learning project for creating, previewing, and managing chatbots through an interactive platform.",
    subDescription: [
      "Built a responsive landing page and interactive chatbot builder with HTML, CSS, and JavaScript.",
      "Started a Node.js and Express server with MongoDB and Mongoose data models.",
      "The roadmap covers authentication, REST APIs, CRUD operations, dashboard analytics, and chatbot embed generation.",
    ],
    href: "https://github.com/zuhamohammedi886-sketch/chatbotmaker",
    image: "/assets/projects/chatbotmaker.png",
    tags: [
      { id: 1, name: "JavaScript", path: logo("javascript.svg") },
      { id: 2, name: "Node.js", path: logo("javascript.svg") },
      { id: 3, name: "Express.js", path: logo("javascript.svg") },
      { id: 4, name: "MongoDB", path: logo("sqlite.svg") },
    ],
  },
  {
    id: 3,
    title: "RegZuha Portfolio",
    description: "A responsive, multi-page resume and biodata portfolio built with semantic HTML, CSS, and jQuery.",
    subDescription: [
      "Includes Home, Resume, Biodata, and Contact pages with responsive layouts.",
      "Added dark-mode persistence, active navigation, form validation, and print-friendly resume styling.",
      "Deployed as a static site with Vercel/Netlify-ready configuration.",
    ],
    href: "https://github.com/zuhamohammedi886-sketch/regzuha",
    image: "/assets/projects/regzuha.png",
    tags: [
      { id: 1, name: "HTML5", path: logo("html5.svg") },
      { id: 2, name: "CSS3", path: logo("css3.svg") },
      { id: 3, name: "JavaScript", path: logo("javascript.svg") },
      { id: 4, name: "Git", path: logo("git.svg") },
    ],
  },
  {
    id: 4,
    title: "Registration Form",
    description: "A deployed registration form project with a simple responsive interface and server-side processing setup.",
    subDescription: [
      "Built the form interface with HTML and CSS.",
      "Configured a Vercel deployment with API and PHP processing files.",
      "Live demo is available at regzuha-h49a.vercel.app.",
    ],
    href: "https://github.com/zuhamohammedi886-sketch/registrationform",
    image: "/assets/projects/registrationform.png",
    tags: [
      { id: 1, name: "HTML5", path: logo("html5.svg") },
      { id: 2, name: "CSS3", path: logo("css3.svg") },
      { id: 3, name: "Vercel", path: logo("vitejs.svg") },
      { id: 4, name: "GitHub", path: logo("github.svg") },
    ],
  },
];

export const mySocials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zuha-dev/", icon: "/assets/socials/linkedIn.svg" },
  { name: "GitHub", href: "https://github.com/zuhamohammedi886-sketch", icon: "/assets/logos/github.svg" },
  { name: "WhatsApp", href: "https://wa.me/917795382792", icon: "/assets/socials/whatsApp.svg" },
];

export const experiences = [
  {
    title: "B.E. Computer Science and Engineering",
    job: "Atria Institute of Technology",
    date: "2023–2027",
    contents: [
      "Currently in the 6th semester of the undergraduate program.",
      "Relevant coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, and Software Engineering.",
    ],
  },
  {
    title: "Full-Stack, IoT & Applied Computing",
    job: "Academic and independent projects",
    date: "Current focus",
    contents: [
      "Building practical software across full-stack web development, IoT, digital twins, and brain-computer interfaces.",
      "Practicing API development, database design, authentication concepts, and collaborative development with Git and GitHub.",
    ],
  },
];
