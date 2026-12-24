// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";

import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";

import reduxLogo from "./assets/tech_logo/redux.png";

import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";

import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";

import firebaseLogo from "./assets/tech_logo/firebase.png";

import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import Vitelogo from "./assets/tech_logo/Vitelogo.png";

import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import NPMlogo from "./assets/tech_logo/NPMlogo.png";
import Render from "./assets/tech_logo/Render.png";
import chatGPTLogo from "./assets/tech_logo/chatgpt.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressLogo from "./assets/tech_logo/express.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import mongooseLogo from "./assets/tech_logo/mongoose.png";
import googleGeminiLogo from "./assets/tech_logo/googlegemini.png";
import githubCopilotLogo from "./assets/tech_logo/githubcopilot.png";
import microsoftCopilotLogo from "./assets/tech_logo/microsoftcopilot.png";
import cursorLogo from "./assets/tech_logo/cursor.png";
import AppWrite from "./assets/tech_logo/appwrite.png"

// Education Section Logo's

import pratapcollagelogo from "./assets/education_logo/pratapcollage.jpg";
import jayyogeshlogo from "./assets/education_logo/jayyogesh.png";

// Project Section Logo's
import techspacelogo1 from "./assets/workLogo/techSpaceimage1.png";
import moviemint from "./assets/workLogo/moviemint.png"
import foodielogo from "./assets/workLogo/foodielogo.png";
import colorschemalogo from "./assets/workLogo/colorschemalogo.png";
import todologo from "./assets/workLogo/todologo.png";
import responsivesitelogo from "./assets/workLogo/responsivesitelogo.png";
import TaskForgeFullStack from "./assets/workLogo/TaskForgeFullStack.png";
import techspacelogo2 from "./assets/workLogo/techspaceimage2.png";
import techspacelogo3 from "./assets/workLogo/techsapceimage3.png";
import banklogo from "./assets/workLogo/banklogo.png"
import banklogo1 from "./assets/workLogo/banklogo1.png"
import banklogo2 from "./assets/workLogo/banklogo2.png"
import banklogo3 from "./assets/workLogo/banklogo3.png"
import banklogo4 from "./assets/workLogo/banklogo4.png"


export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Node.js", logo: nodejsLogo },
      { name: "Express.js", logo: expressLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Mongoose", logo: mongooseLogo },
      { name: "REST APIs", logo: reduxLogo },
      { name: "JWT Auth", logo: tailwindcssLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
      { name: "Vite", logo: Vitelogo },
      { name: "Firebase", logo: firebaseLogo },
      { name: "npm", logo: NPMlogo },
      { name: "Render", logo: Render },
      { name: "AppWrite", logo: AppWrite },
    ],
  },
  {
    title: "AI Tools",
    skills: [
      { name: "ChatGPT", logo: chatGPTLogo },
      { name: "Google Gemini", logo: googleGeminiLogo },
      { name: "GitHub Copilot", logo: githubCopilotLogo },
      { name: "Microsoft Copilot", logo: microsoftCopilotLogo },
      { name: "Cursor AI", logo: cursorLogo },
    ],
  },
];

export const education = [
  {
    id: 0,
    img: pratapcollagelogo,
    school: " Pratap College, Amalner",
    date: "August 2023 - April 2025",
    grade: "7.40 CGPA",
    desc: "I have completed my Bachelor’s degree (BCA) in Computer Applications. During my BCA program, I built a strong foundation in programming, software development, and computer science concepts. I studied courses such as Programming in C & Python, Data Structures, Database Management Systems, Web Development (HTML, CSS, JavaScript, React), and Software Testing. During this time, I developed a strong interest in web development. My BCA journey has been instrumental in enhancing my technical abilities and preparing me for a career in software development and web technologies.",
    degree: "Bachelor of Computer Applications - BCA",
  },
  {
    id: 1,
    img: jayyogeshlogo,
    school: "Jay Yogeshwar college Amalner",
    date: "Sept 2018 - Aug 2021",
    grade: "71.67%",
    desc: "I completed my 11th–12th education in the Science stream (Physics, Chemistry, Mathematics). During this period, I developed strong analytical and problem-solving skills and built a solid foundation in mathematics and logical thinking, which later supported my interest in computer applications and technology.",
    degree: "11th-12th Science",
  },
];

export const projects = [

  {
    id: 0,
    title: "KoraVault – Bank Transaction System",
    description:
      "Developed a full-stack banking application featuring secure authentication, account management, deposits, withdrawals, fund transfers, and transaction history. Implemented JWT authentication with refresh-token rotation, OTP-based password recovery, immutable transaction ledgers, and secure REST APIs. Includes a responsive dashboard with interactive charts and dark/light themes.",
    image: banklogo,
    images: [banklogo1, banklogo2, banklogo3, banklogo4],
    tags: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
      "Axios",
      "Framer Motion",
      "Recharts",
      "Twilio",
      "Nodemailer"
    ],
    github: "https://github.com/pavanpatil06459/Tech-Ecommerce",
    webapp: "https://tech-ecommerce-51939.web.app/",
  },

  {
    id: 1,
    title: "TechSpace – Full-Stack E-Commerce Web Application",
    description:
      "A responsive full-stack e-commerce application built with React.js, Node.js, Express.js, Firebase, and Tailwind CSS. Features Firebase Email/Password Authentication, protected routes, product browsing, and a dynamic shopping cart with add, remove, and quantity management. Integrated Firestore for user-specific cart synchronization and Razorpay Checkout with backend order creation and payment verification APIs. Deployed frontend on Firebase Hosting and backend on Render.",
    image: techspacelogo1,
    images: [techspacelogo1, techspacelogo2, techspacelogo3],
    tags: [
      "React.js",
      "JavaScript (ES6+)",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Admin SDK",
      "Razorpay Integration",
      "JWT / Token Verification",
      "React Router",
      "Git & GitHub",
      "Firebase Hosting",
      "Render"
    ],
    github: "https://github.com/pavanpatil06459/Tech-Ecommerce",
    webapp: "https://tech-ecommerce-51939.web.app/",
  },

  {
    id: 2,
    title: "TaskForge – Full-Stack Todo Management Application",
    description:
      "A responsive full-stack Todo application with secure JWT authentication and protected routes. Built with React, Tailwind CSS, Node.js, Express.js, and MongoDB, featuring full CRUD task management, per-user light/dark theme persistence, and deployment on Render.",
    image: TaskForgeFullStack,
    tags: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT Authentication",
      "Protected Routes",
      "React Router",
      "CRUD Operations",
      "Git & GitHub",
      "Render"
    ],
    github: "https://github.com/pavanpatil06459/TaskForge",
    webapp: "https://taskforge-frontend-jyqq.onrender.com/",
  },

  {
    id: 3,
    title: "MovieMintNine: search movies and see what's trending!",
    description:
      "A responsive movie search app with debounced search and top 5 trending movies, using the TMDB API for movie data and Appwrite to track searches.",
    image: moviemint,
    tags: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Appwrite",
      "TMDB API (REST)",
      "HTML5",
      "CSS3",
    ],
    github: "https://github.com/pavanpatil06459/movie-app",
    webapp: "https://movie-mint-nine.vercel.app/",
  },
  {
    id: 4,
    title: "Food Delivery Cart Web App",
    description:
      "A responsive food ordering web app built with HTML, CSS, and JavaScript. Users can browse items, manage cart, and see real-time price updates.",
    image: foodielogo,
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "DOM Manipulation",
      "Event Handling",
      "Responsive Design",
    ],
    github: "https://github.com/pavanpatil06459/food-delivery-cart",
    webapp: "https://food-cart-app-js.netlify.app/",
  },
  {
    id: 5,
    title: "Color Scheme Switcher",
    description:
      "A simple and interactive web app that lets users change the background color with a single click. Built using HTML, CSS, and JavaScript, it demonstrates DOM manipulation, event handling, and smooth UI transitions for a responsive user experience.",
    image: colorschemalogo,
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "DOM Manipulation",
      "Event Handling",
      "Dynamic UI Updates",
      "Responsive Design",
    ],
    github: "https://github.com/pavanpatil06459/food-delivery-cart",
    webapp: "https://pavanpatil06459.github.io/color-scheme-switcher/",
  },

  {
    id: 6,
    title: "To-Do List Web App",
    description:
      "A distraction-free task manager built with vanilla JS — no frameworks, just clean logic and smooth UX.",
    image: todologo,
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "DOM Manipulation",
      "Event Handling",
      "Local Storage",
      "Responsive Design",
    ],
    github: "https://github.com/pavanpatil06459/Todo-web-app",
    webapp: "https://todo-web-app-two-pi.vercel.app/",
  },

  {
    id: 7,
    title: "Responsive Navbar",
    description:
      "A responsive navigation bar built with HTML, CSS, and JavaScript. It adapts seamlessly to different screen sizes, providing an intuitive user experience across devices.",
    image: responsivesitelogo,
    tags: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript (ES6+)",
      "Responsive Design",
      "Accessibility (ARIA)",
    ],
    github: "https://github.com/pavanpatil06459/Responsive-Nevigation-Bar",
    webapp: "https://responsive-nevigation-bar.vercel.app/",
  },
];
