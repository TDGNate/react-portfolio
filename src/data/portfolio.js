// Single source of truth for portfolio content.
// Every claim here comes from the resume, the project repos, or the project
// sites. Do not add numbers or outcomes that are not backed by one of those.

import makDash from "../media/makullveny/dash.webp";
import makDash900 from "../media/makullveny/dash-900.webp";
import makSelah from "../media/makullveny/selah-am.webp";
import makSelah900 from "../media/makullveny/selah-am-900.webp";
import makPhoneToday from "../media/makullveny/phone-today.webp";
import makPhoneLockIn from "../media/makullveny/phone-lockin.webp";
import makPhoneSelah from "../media/makullveny/phone-selah.webp";
import * as shots from "../media/projects";

// ---- Hero ---------------------------------------------------------------
export const hero = {
  title: "I like building things that feel simple and work well.",
  role: "Creative builder and mechanical engineering student",
  body: "I’m Christian McIlvenny. I go by Nate, short for my middle name, Nathaniel. I started in web dev, made games in Unreal Engine and Verse, and still build software while I study at California Baptist University.",
};

// ---- About --------------------------------------------------------------
export const about = {
  // \u2060 (word joiner) keeps "real-world" on one line.
  title: "From game worlds to real\u2060-\u2060world design.",
  paragraphs: [
    "My background is in coding, robotics, game development and digital media. I like solving practical problems with a team, and learning the tools that connect software with things you can hold.",
    "I’m patient, dependable, and I keep things straightforward and uncluttered, both in how I build and in how I communicate.",
  ],
};

// The four stops drawn by the scroll scene in the About section.
export const journey = [
  {
    title: "Web development",
    text: "Where it started. A cybersecurity teacher had us write our first line of Python. I taught myself to build websites, then earned a full-stack certificate at UC Riverside’s coding bootcamp.",
  },
  {
    title: "Game development",
    text: "Unreal Engine and Verse. I built, shipped and promoted my own games, which earned about $7K.",
  },
  {
    title: "Computer science",
    text: "My first major at California Baptist University, before I switched.",
  },
  {
    title: "Mechanical engineering",
    text: "What I study at CBU now. My teams took first and second place in the freshman robotics competitions.",
  },
];

// ---- Skills -------------------------------------------------------------
export const skillGroups = [
  {
    title: "Code & Software",
    items: ["JavaScript", "React", "Python", "C++", "HTML & CSS", "JSON"],
  },
  {
    title: "Game & Creative",
    items: ["Unreal Engine", "Verse", "Photo & Video Editing"],
  },
  { title: "Exploring with AI", items: ["Claude", "Codex", "MCP"] },
];

// ---- Work without a single screenshot: drawn with the part --------------
export const featuredProjects = [
  {
    id: "game-dev",
    stage: 1, // which form of the part illustrates it (src/lib/part.js)
    kicker: "Unreal Engine and Verse",
    title: "Independent Game Development",
    tags: ["Unreal Engine", "Verse", "Gameplay Systems", "Asset Creation"],
    descLong:
      "Created interactive digital projects using Verse and Unreal Engine tools, from gameplay logic and asset creation to video and photo editing. Built, tested, and improved games, then promoted published projects across platforms, earning about $7K through user engagement while learning how to advertise.",
  },
  {
    id: "web-coding",
    stage: 0,
    kicker: "UCR coding bootcamp",
    title: "Client Sites and Team Projects",
    tags: ["HTML", "CSS", "JavaScript", "JSON"],
    descLong:
      "Built responsive web pages, small applications, and team-based websites for two client-style projects using core web tools. Worked with classmates to organize tasks, troubleshoot code, communicate progress, and ship finished sites.",
  },
  {
    id: "robotics",
    stage: 3,
    kicker: "California Baptist University",
    title: "Campus Robotics",
    tags: ["Robotics", "LEGO Mechanics", "Programming Logic", "Teamwork"],
    descLong:
      "Collaborated on small robotics builds using simple programming, LEGO-based mechanical design, and testing. Contributed ideas, helped adjust designs during challenges, and supported the team during competition-style events.",
  },
];

// ---- Highlights (Projects page) ----------------------------------------
export const highlights = [
  { title: "1st & 2nd Place", sub: "CBU freshman robotics competitions" },
  { title: "Shipped & Promoted Games", sub: "Built and grew online game projects" },
  { title: "Two Client Websites", sub: "Helped build full sites end-to-end" },
  { title: "First Degree Black Belt", sub: "ATA Taekwondo, earned at age 14" },
];

// ---- Makullveny: the flagship (facts from its public site) ---------------
export const makullveny = {
  title: "Makullveny",
  tagline: "A cozy study app for students, on iPhone, Windows, macOS and Linux.",
  desc: "Press Lock In and study. When you finish, a flower grows for your base in Selah, a little world built by the hours you focus. It pulls in classes and assignments from your school calendar, plans them into your day, and keeps notes on your own device. It’s free, and my brother and I build it together as TDG.",
  tags: ["Desktop app", "iPhone app", "Local-first"],
  live: "https://tdg-org.github.io/makullveny-site/",
  liveLabel: "See Makullveny",
  privateSource: true,
  images: {
    dash: {
      src: makDash,
      srcSet: `${makDash900} 900w, ${makDash} 1600w`,
      width: 1600,
      height: 1012,
      alt: "Makullveny’s dashboard: today’s classes, the next assignment with a Lock In button, a 25 minute focus timer and a study history chart",
    },
    selah: {
      src: makSelah,
      srcSet: `${makSelah900} 900w, ${makSelah} 1600w`,
      width: 1600,
      height: 1012,
      alt: "Selah, the world inside Makullveny: a blue-roofed library in a pine clearing at golden hour",
    },
    phones: [
      { src: makPhoneToday, alt: "Makullveny on iPhone: the Today page" },
      { src: makPhoneLockIn, alt: "Makullveny on iPhone: a focus session with 17:36 left" },
      { src: makPhoneSelah, alt: "Makullveny on iPhone: the Selah world" },
    ].map((p) => ({ ...p, width: 440, height: 956 })),
  },
};

// ---- Individual coding projects (Projects page grid) -------------------
// Real screenshots + repos. "Live" links point only at demos still hosted on
// GitHub Pages; the old Heroku demos went offline when free dynos ended, so
// those cards show the repo only (no dead link).
export const codingProjects = [
  {
    title: "POP Umai",
    media: shots.popUmai,
    desc: "Collaborative full-stack app for a local business owner and her company, POP Umai. Turned the client's ideas into reality, with authentication guarding an admin dashboard for managing all her events.",
    tags: ["Node.js", "Express", "Handlebars", "MySQL", "Sequelize", "Bootstrap"],
    repo: "https://github.com/PreDevz/POP-Umai",
  },
  {
    title: "Platello",
    media: shots.platello,
    desc: "Cheers to a new dish! A site that recommends foods and drinks based on your preferences, powered by the Spoonacular and CocktailDB APIs.",
    tags: ["HTML", "CSS", "JavaScript", "Materialize", "jQuery", "API"],
    repo: "https://github.com/PreDevz/Platello",
    live: "https://predevz.github.io/Platello/",
  },
  {
    title: "N8 Tech Blog",
    media: shots.techBlog,
    desc: "Full-stack CMS-style blog where developers can create posts and comment on others'. Each user has a dashboard to view, update, and delete their own posts and comments.",
    tags: ["Node.js", "Express", "Handlebars", "MySQL", "Sequelize", "Bootstrap"],
    repo: "https://github.com/TDGNate/Tech-Blog",
  },
  {
    title: "E-Commerce Backend",
    media: shots.ecommerce,
    desc: "A backend for an e-commerce site with a full REST API: routes to read all data, read specific records, and create, update or delete items in the database.",
    tags: ["Node.js", "Express", "API", "MySQL", "Sequelize"],
    repo: "https://github.com/TDGNate/E-Commerce-Backend",
  },
  {
    title: "Weather App",
    media: shots.weather,
    desc: "Search any city for its temperature, wind speed, humidity, and UV index, plus a 5-day forecast. Your last 8 searches are saved and clickable to look up again.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    repo: "https://github.com/TDGNate/Weather-site",
    live: "https://tdgnate.github.io/Weather-site/",
  },
  {
    title: "Quiz Code",
    media: shots.quiz,
    desc: "A quick timed coding quiz that tests your front-end knowledge and tracks your score. Save your initials to the local leaderboard when the game ends.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/TDGNate/Quiz-Code",
    live: "https://tdgnate.github.io/Quiz-Code/",
  },
  {
    title: "Team Profile Generator",
    media: shots.teamGenerator,
    desc: "A command-line app that takes a team's details and generates an HTML page displaying each member's name, role, id, email, and office number or GitHub.",
    tags: ["HTML", "CSS", "Node.js", "Bootstrap", "npm"],
    repo: "https://github.com/TDGNate/Team-profile-generator",
  },
  {
    title: "README Generator",
    media: shots.readmeGenerator,
    desc: "Quickly create a polished, high-quality README from the command line: title, description, usage, and an optional auto-linked table of contents.",
    tags: ["JavaScript", "npm", "Node.js"],
    repo: "https://github.com/TDGNate/Readme-Generator",
  },
  {
    title: "Note Taker",
    media: shots.noteTaker,
    desc: "An app that saves your notes (title + body) to a JSON file, with an Express backend handling the reads and writes.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express"],
    repo: "https://github.com/TDGNate/Note-Taker",
  },
  {
    title: "Password Generator",
    media: shots.passwordGenerator,
    desc: "Generate a password on your terms. Prompts let you include uppercase, lowercase, numbers, and special characters at the length you choose.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/TDGNate/Nates-password-generation",
    live: "https://tdgnate.github.io/Nates-password-generation/",
  },
  {
    title: "My Todos",
    media: shots.todos,
    desc: "A to-do app that stores your list in local storage for your next visit. Remove single items with the trash icon or clear everything at once.",
    tags: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    repo: "https://github.com/TDGNate/My-Todos",
    live: "https://tdgnate.github.io/My-Todos/",
  },
  {
    title: "Calendar App",
    media: shots.calendar,
    desc: "A simple work-day scheduler that saves each time block's notes to local storage and color-codes blocks by whether they're in the past, present, or future.",
    tags: ["HTML", "CSS", "JavaScript", "jQuery"],
    repo: "https://github.com/TDGNate/Calender-App",
    live: "https://tdgnate.github.io/Calender-App/",
  },
  {
    title: "Rock Paper Scissors",
    media: shots.rps,
    desc: "My first browser game: rock paper scissors against a bot, with smoothly animated elements and a background that shifts color on a win or loss.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/TDGNate/Rock-Paper-Scissors",
    live: "https://tdgnate.github.io/Rock-Paper-Scissors/",
  },
];

// Most important first, simplest builds last.
const ORDER = [
  "N8 Tech Blog",
  "POP Umai",
  "Platello",
  "E-Commerce Backend",
  "Weather App",
  "Note Taker",
  "Team Profile Generator",
  "README Generator",
  "Calendar App",
  "Quiz Code",
  "Password Generator",
  "My Todos",
  "Rock Paper Scissors",
];
codingProjects.sort((a, b) => ORDER.indexOf(a.title) - ORDER.indexOf(b.title));

// ---- Contact / footer ---------------------------------------------------
export const RESUME_URL = `${process.env.PUBLIC_URL}/Christian-McIlvenny-Resume.pdf`;

export const contactLinks = {
  email: "mailto:itsnzte@gmail.com",
  linkedin: "https://www.linkedin.com/in/christian-mcilvenny",
  github: "https://github.com/TDGNate",
  codepen: "https://codepen.io/tdgnate",
};

export const FAITH_LINE = "Jesus gave his life for us; our souls belong to him.";
export const COPYRIGHT = "© 2026 Christian McIlvenny · natemci.com";
