import {
  mobile,
  backend,
  creator,
  web,
  javascript,
 html,
  css,
  reactjs,
 tailwind,
  nodejs,
  git,
  figma,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";
import download from "../assets/company/download.png"

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Java Developer Intern",
    icon: web,
  },
  {
    title: "Frontend Developer Intern",
    icon: mobile,
  },
  {
    title: "Full Stack Developer Intern",
    icon: backend,
  },
  {
    title: "Web Developer Intern",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Java Developer Intern",
    company_name: "Manasvi Tech Solutions PVT LTD",
    icon: starbucks,
    iconBg: "#E6DEDD",
    date: "03 June 2025 - 14 June 2025",
    points: [
      "Developing and maintaining backend modules using Java and Spring Boot.",
      "Working with Java-based MVC architecture to build scalable applications.",
      "Writing clean, object-oriented Java code and handling exception management effectively.",
      "Collaborating with senior developers to debug, test, and optimize Java applications.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company_name: "Manasvi Tech Solutions PVT LTD",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "15 june 2025 - 20 june 2025",
    points: [
      "Developing and maintaining responsive web pages using HTML, CSS, JavaScript, and Bootstrap.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Manasvi Tech Solutions PVT LTD",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "21 june 2025 - 27 june 2025",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Manasvi Tech Solutions PVT LTD",
    icon: shopify,
    iconBg: "#E6DEDD",
    date: "28 june 2025 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  }
  
];

const testimonials = [
  {
    testimonial:
      "I was amazed at how closely Rutuja’s Spotify clone mimicked the real platform. The design was clean, and the music player worked beautifully — great frontend skills!",
    name: "Ayaani Verma",
    designation: "UI/UX Designer",
    company: "Spotify AB",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Rutuja’s weather app gave me real-time forecasts and local time with a sleek interface. It’s fast, functional, and super useful. Great use of APIs!",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Thanks to Rutuja, our academy now has a stunning website that attracts new students daily. The design is professional, and the contact form made admissions easy",
    name: "Rupa Deshmukh",
    designation: "CTO",
    company: "Director of AquaWave Academy",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "🎵 Spotify Clone",
    description:"Web-based music streaming interface that replicates key features of Spotify, allowing users to explore songs, play tracks, and interact with a modern, responsive UI—providing a sleek and engaging music experience.",

    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "bootstrap",
        color: "pink-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "⛅ Weather Checking",
    description:"A web application that fetches real-time weather data and local time for any searched location using a public Weather API. It provides temperature, and current time, offering users a clean and responsive UI for instant weather updates.",  
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "Css",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "🏊‍♀️ Swimming Academy",
    description:
"A responsive and visually engaging website designed for a swimming academy to boost its online presence. It features detailed academy info, training programs, instructor profiles, and an admission inquiry/contact form — making it a powerful tool for marketing, and building brand popularity.",
  tags: [
      {
        name: "bootstrap",
        color: "blue-text-gradient",
      },
      {
        name: "html",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
