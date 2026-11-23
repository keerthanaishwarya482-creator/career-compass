// Career roadmaps: stages, topics, free video classes and hands-on projects.
// Every video ID was checked to exist and allow embedding on YouTube.
// Durations are typical self-study estimates at 10–15 hours a week, not guarantees.

export type VideoClass = { id: string; title: string; channel: string; length: string };
export type StageProject = { title: string; brief: string; deliverables: string[] };
export type RoadmapStage = {
  title: string;
  duration: string;
  summary: string;
  topics: string[];
  videos: VideoClass[];
  project: StageProject;
};
export type Roadmap = {
  slug: string;
  title: string;
  duration: string;
  skills: string[];
  summary: string;
  outcome: string;
  stages: RoadmapStage[];
};

export const ROADMAPS: Roadmap[] = [
  {
    "slug": "mern-stack-developer",
    "title": "MERN Stack Developer",
    "duration": "6–9 months",
    "skills": [
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB"
    ],
    "summary": "Build complete web apps with MongoDB, Express, React and Node.js — one of the most in-demand skill sets for freshers at Indian product companies and startups.",
    "outcome": "Ship and deploy full-stack apps with login, a database and a modern React interface.",
    "stages": [
      {
        "title": "Web foundations",
        "duration": "3–4 weeks",
        "summary": "Learn how web pages are built and styled, and make layouts that work on phones and laptops.",
        "topics": [
          "How the web works: browsers, servers, HTTP",
          "Semantic HTML: headings, forms, tables, media",
          "CSS box model, Flexbox and Grid",
          "Responsive design with media queries",
          "Git and GitHub basics"
        ],
        "videos": [
          {
            "id": "a_iQb1lnAEQ",
            "title": "Learn HTML & CSS – Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "5:21:44"
          },
          {
            "id": "OXGznpKZ_sA",
            "title": "CSS Tutorial – Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "11:08:10"
          }
        ],
        "project": {
          "title": "Personal portfolio website",
          "brief": "Build a responsive one-page portfolio with an about section, skills, projects and a contact form.",
          "deliverables": [
            "Works on mobile, tablet and desktop",
            "Uses Flexbox or Grid for layout",
            "Hosted free on GitHub Pages or Netlify"
          ]
        }
      },
      {
        "title": "JavaScript essentials",
        "duration": "5–6 weeks",
        "summary": "Master the language that powers every part of the MERN stack.",
        "topics": [
          "Variables, types, functions and scope",
          "Arrays, objects and array methods (map, filter, reduce)",
          "DOM manipulation and events",
          "Promises, async/await and fetch",
          "ES modules and modern syntax"
        ],
        "videos": [
          {
            "id": "PkZNo7MFNFg",
            "title": "Learn JavaScript - Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "3:26:43"
          },
          {
            "id": "jS4aFq5-91M",
            "title": "JavaScript Programming - Full Course",
            "channel": "freeCodeCamp.org",
            "length": "7:44:20"
          }
        ],
        "project": {
          "title": "Smart to-do app",
          "brief": "A to-do list with categories, due dates and filters that remembers tasks after a page refresh.",
          "deliverables": [
            "Add, edit, complete and delete tasks",
            "Filter by category and status",
            "Saves tasks in the browser"
          ]
        }
      },
      {
        "title": "React",
        "duration": "6–7 weeks",
        "summary": "Build fast, component-based user interfaces the way modern teams do.",
        "topics": [
          "Components, props and JSX",
          "State and the useState / useEffect hooks",
          "Lists, forms and controlled inputs",
          "React Router for multiple pages",
          "Fetching data from APIs"
        ],
        "videos": [
          {
            "id": "x4rFhThSX04",
            "title": "Learn React JS - Full Beginner’s Tutorial & Practice Projects",
            "channel": "freeCodeCamp.org",
            "length": "15:40:54"
          },
          {
            "id": "4UZrsTqkcW4",
            "title": "Full React Course 2020 - Learn Fundamentals, Hooks, Context API, React Router, Custom Hooks",
            "channel": "freeCodeCamp.org",
            "length": "10:07:53"
          }
        ],
        "project": {
          "title": "Movie explorer",
          "brief": "Search movies using a free public API, view details and keep a watch-list.",
          "deliverables": [
            "Search with loading and empty states",
            "Detail page using React Router",
            "Watch-list saved between visits"
          ]
        }
      },
      {
        "title": "Node.js & Express",
        "duration": "5–6 weeks",
        "summary": "Write server-side JavaScript and build REST APIs.",
        "topics": [
          "Node.js runtime, npm and modules",
          "Express routing and middleware",
          "REST API design and status codes",
          "Validation and error handling",
          "Environment variables and security basics"
        ],
        "videos": [
          {
            "id": "Oe421EPjeBE",
            "title": "Node.js and Express.js - Full Course",
            "channel": "freeCodeCamp.org",
            "length": "8:16:48"
          },
          {
            "id": "KOutPbKc9UM",
            "title": "Intro to Backend Web Development – Node.js & Express Tutorial for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "2:26:22"
          }
        ],
        "project": {
          "title": "Notes REST API",
          "brief": "A REST API for creating, reading, updating and deleting notes, tested with Postman or Thunder Client.",
          "deliverables": [
            "Full CRUD endpoints",
            "Input validation with clear errors",
            "Organised into routes, controllers and middleware"
          ]
        }
      },
      {
        "title": "MongoDB & authentication",
        "duration": "4–5 weeks",
        "summary": "Store data in MongoDB and protect your API with login.",
        "topics": [
          "Documents, collections and MongoDB Atlas",
          "Mongoose schemas, models and validation",
          "Relationships and population",
          "Password hashing with bcrypt",
          "JWT authentication and protected routes"
        ],
        "videos": [
          {
            "id": "c2M-rlkkT5o",
            "title": "Learn MongoDB in 1 hour 🍃",
            "channel": "Bro Code",
            "length": "1:00:00"
          },
          {
            "id": "DZBGEVgL2eE",
            "title": "Mongoose Crash Course - Beginner Through Advanced",
            "channel": "Web Dev Simplified",
            "length": "33:36"
          }
        ],
        "project": {
          "title": "Secure notes backend",
          "brief": "Connect the Notes API to MongoDB Atlas and add sign-up, login and per-user notes.",
          "deliverables": [
            "Users only see their own notes",
            "Passwords are hashed, never stored plainly",
            "JWT-protected routes"
          ]
        }
      },
      {
        "title": "Full-stack project & deployment",
        "duration": "5–6 weeks",
        "summary": "Put everything together into one deployed application.",
        "topics": [
          "Connecting React to your Express API",
          "Global state and auth context",
          "File uploads and image hosting",
          "Deploying frontend and backend",
          "Writing a strong README for recruiters"
        ],
        "videos": [
          {
            "id": "F9gB5b4jgOI",
            "title": "MERN Stack Tutorial for Beginners with Deployment – 2025",
            "channel": "freeCodeCamp.org",
            "length": "3:34:55"
          },
          {
            "id": "CvCiNeLnZ00",
            "title": "MERN Stack Full Tutorial & Project | Complete All-in-One Course | 8 Hours",
            "channel": "Dave Gray",
            "length": "7:50:56"
          }
        ],
        "project": {
          "title": "Job application tracker",
          "brief": "A full MERN app where users log job applications, update status and see simple stats.",
          "deliverables": [
            "Login, dashboard and application CRUD",
            "Charts showing applications by status",
            "Live deployed link on your resume"
          ]
        }
      }
    ]
  },
  {
    "slug": "python-developer",
    "title": "Python Developer",
    "duration": "5–8 months",
    "skills": [
      "Python",
      "Django",
      "REST APIs",
      "SQL"
    ],
    "summary": "Use Python and Django to build backends, automation scripts and APIs — a versatile path into web development, data and AI roles.",
    "outcome": "Build and deploy Django web apps and REST APIs backed by a SQL database.",
    "stages": [
      {
        "title": "Python fundamentals",
        "duration": "4–5 weeks",
        "summary": "Learn Python syntax and start solving problems with code.",
        "topics": [
          "Variables, data types and operators",
          "Conditions and loops",
          "Functions and modules",
          "Lists, tuples, dictionaries and sets",
          "Error handling with try/except"
        ],
        "videos": [
          {
            "id": "rfscVS0vtbw",
            "title": "Learn Python - Full Course for Beginners [Tutorial]",
            "channel": "freeCodeCamp.org",
            "length": "4:26:52"
          },
          {
            "id": "eWRfhZUzrAc",
            "title": "Python for Beginners – Full Course [Programming Tutorial]",
            "channel": "freeCodeCamp.org",
            "length": "4:40:00"
          }
        ],
        "project": {
          "title": "Expense tracker (CLI)",
          "brief": "A command-line app to log daily expenses and show monthly totals by category.",
          "deliverables": [
            "Add and list expenses",
            "Monthly summary by category",
            "Data saved to a CSV file"
          ]
        }
      },
      {
        "title": "OOP, files & tooling",
        "duration": "3–4 weeks",
        "summary": "Organise bigger programs and use the tools professional developers rely on.",
        "topics": [
          "Classes, objects and inheritance",
          "Reading and writing files and JSON",
          "Virtual environments and pip",
          "Git workflow",
          "Writing tests with pytest"
        ],
        "videos": [
          {
            "id": "iLRZi0Gu8Go",
            "title": "Python Object Oriented Programming (OOP) - Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "2:36:25"
          },
          {
            "id": "JeznW_7DlB0",
            "title": "Python Object Oriented Programming (OOP) - For Beginners",
            "channel": "Tech With Tim",
            "length": "53:06"
          }
        ],
        "project": {
          "title": "Library management system",
          "brief": "An object-oriented library system to add books, issue them to members and track returns.",
          "deliverables": [
            "Book, Member and Library classes",
            "Data stored in JSON",
            "At least 5 pytest tests"
          ]
        }
      },
      {
        "title": "SQL & databases",
        "duration": "3–4 weeks",
        "summary": "Design databases and query them with SQL.",
        "topics": [
          "Tables, keys and relationships",
          "SELECT, WHERE, ORDER BY and GROUP BY",
          "JOINs across tables",
          "Using SQLite / PostgreSQL from Python",
          "Basic database design"
        ],
        "videos": [
          {
            "id": "HXV3zeQKqGY",
            "title": "SQL Tutorial - Full Database Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "4:20:39"
          },
          {
            "id": "7S_tz1z_5bA",
            "title": "SQL Course for Beginners [Full Course]",
            "channel": "Programming with Mosh",
            "length": "3:10:19"
          }
        ],
        "project": {
          "title": "College records database",
          "brief": "Design a database of students, courses and marks, then answer questions with SQL queries.",
          "deliverables": [
            "At least 3 related tables",
            "10 useful queries (toppers, averages, etc.)",
            "A Python script that runs the queries"
          ]
        }
      },
      {
        "title": "Django web development",
        "duration": "5–6 weeks",
        "summary": "Build complete websites with Django's batteries-included framework.",
        "topics": [
          "Projects, apps, URLs and views",
          "Models and the Django ORM",
          "Templates and forms",
          "Authentication and the admin panel",
          "Static files and media"
        ],
        "videos": [
          {
            "id": "F5mRW0jo-U4",
            "title": "Python Django Web Framework - Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "3:45:41"
          },
          {
            "id": "0roB7wZMLqI",
            "title": "Django Crash Course – Python Web Framework",
            "channel": "freeCodeCamp.org",
            "length": "1:09:08"
          }
        ],
        "project": {
          "title": "Blog with user accounts",
          "brief": "A blog where users sign up, write posts, comment and manage their own content.",
          "deliverables": [
            "Sign up, login and logout",
            "Create, edit and delete own posts",
            "Comments and pagination"
          ]
        }
      },
      {
        "title": "REST APIs & deployment",
        "duration": "4–5 weeks",
        "summary": "Expose your data through APIs and put your app online.",
        "topics": [
          "Django REST Framework serializers and views",
          "Token / JWT authentication",
          "Filtering, searching and pagination",
          "API documentation",
          "Deploying to a cloud host"
        ],
        "videos": [
          {
            "id": "tujhGdn1EMI",
            "title": "Django REST Framework Course – Build Web APIs with Python",
            "channel": "freeCodeCamp.org",
            "length": "1:26:49"
          },
          {
            "id": "c708Nf0cHrs",
            "title": "Build a Django REST API with the Django Rest Framework. Complete Tutorial.",
            "channel": "CodingEntrepreneurs",
            "length": "7:01:40"
          }
        ],
        "project": {
          "title": "Task manager API",
          "brief": "A REST API for teams to create projects and tasks, with authentication and filtering.",
          "deliverables": [
            "Token-protected endpoints",
            "Filter tasks by status and due date",
            "Deployed with a public API docs page"
          ]
        }
      }
    ]
  },
  {
    "slug": "data-analyst",
    "title": "Data Analyst",
    "duration": "4–6 months",
    "skills": [
      "Excel",
      "SQL",
      "Python",
      "Power BI"
    ],
    "summary": "Turn raw data into clear business insights using Excel, SQL, Python and dashboards — a popular entry route for graduates from any stream.",
    "outcome": "Clean, analyse and present data with dashboards that answer real business questions.",
    "stages": [
      {
        "title": "Excel for analysis",
        "duration": "3–4 weeks",
        "summary": "Get fluent in the tool every business still runs on.",
        "topics": [
          "Formulas, cell references and functions",
          "XLOOKUP / VLOOKUP and IF logic",
          "Pivot tables and pivot charts",
          "Data cleaning techniques",
          "Charts and simple dashboards"
        ],
        "videos": [
          {
            "id": "pCJ15nGFgVg",
            "title": "Excel for Data Analytics - Full Course for Beginners",
            "channel": "Luke Barousse",
            "length": "10:59:43"
          },
          {
            "id": "LgXzzu68j7M",
            "title": "Excel Tutorial for Beginners",
            "channel": "Kevin Stratvert",
            "length": "16:17"
          }
        ],
        "project": {
          "title": "Retail sales dashboard",
          "brief": "Analyse a year of sales data and build a one-page Excel dashboard of revenue, top products and regions.",
          "deliverables": [
            "Cleaned dataset with no duplicates",
            "At least 3 pivot tables",
            "Interactive dashboard with slicers"
          ]
        }
      },
      {
        "title": "SQL for analytics",
        "duration": "3–4 weeks",
        "summary": "Pull and summarise data straight from databases.",
        "topics": [
          "SELECT, filtering and sorting",
          "Aggregations with GROUP BY and HAVING",
          "JOINs and subqueries",
          "Window functions",
          "Writing readable queries"
        ],
        "videos": [
          {
            "id": "7mz73uXD9DA",
            "title": "SQL for Data Analytics - Learn SQL in 4 Hours",
            "channel": "Luke Barousse",
            "length": "4:08:41"
          },
          {
            "id": "OT1RErkfLNQ",
            "title": "Learn SQL Beginner to Advanced in Under 4 Hours",
            "channel": "Alex The Analyst",
            "length": "4:04:58"
          }
        ],
        "project": {
          "title": "E-commerce analysis",
          "brief": "Answer 10 business questions about an online store dataset using SQL.",
          "deliverables": [
            "Monthly revenue trend",
            "Top customers and products",
            "Short written summary of findings"
          ]
        }
      },
      {
        "title": "Python with pandas",
        "duration": "4–5 weeks",
        "summary": "Automate analysis and handle datasets too big for Excel.",
        "topics": [
          "Jupyter notebooks",
          "pandas DataFrames: load, filter, group",
          "Handling missing and messy data",
          "Visualisation with Matplotlib and Seaborn",
          "Exploratory data analysis (EDA)"
        ],
        "videos": [
          {
            "id": "r-uOLxNrNk8",
            "title": "Data Analysis with Python - Full Course for Beginners (Numpy, Pandas, Matplotlib, Seaborn)",
            "channel": "freeCodeCamp.org",
            "length": "4:22:13"
          },
          {
            "id": "gtjxAH8uaP0",
            "title": "Pandas & Python for Data Analysis by Example – Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "4:57:59"
          }
        ],
        "project": {
          "title": "Exploratory analysis of a public dataset",
          "brief": "Pick a dataset from Kaggle or data.gov.in and publish a full EDA notebook with charts and insights.",
          "deliverables": [
            "Data cleaning steps explained",
            "At least 6 meaningful charts",
            "3–5 clear insights at the end"
          ]
        }
      },
      {
        "title": "Statistics for decisions",
        "duration": "3 weeks",
        "summary": "Know when a pattern is real and when it's noise.",
        "topics": [
          "Mean, median, spread and distributions",
          "Probability basics",
          "Sampling and confidence intervals",
          "Hypothesis testing and p-values",
          "Correlation vs causation"
        ],
        "videos": [
          {
            "id": "xxpc-HPKN28",
            "title": "Statistics - A Full University Course on Data Science Basics",
            "channel": "freeCodeCamp.org",
            "length": "8:15:04"
          },
          {
            "id": "Lv0xcdeXaGU",
            "title": "Statistics For Data Science | Data Science Tutorial | Simplilearn",
            "channel": "Simplilearn",
            "length": "20:17"
          }
        ],
        "project": {
          "title": "A/B test report",
          "brief": "Analyse an A/B test dataset and recommend whether a new website design should launch.",
          "deliverables": [
            "State the hypothesis",
            "Run and interpret the test",
            "One-page recommendation"
          ]
        }
      },
      {
        "title": "Power BI dashboards",
        "duration": "3–4 weeks",
        "summary": "Build interactive dashboards that managers actually use.",
        "topics": [
          "Importing and transforming data (Power Query)",
          "Data modelling and relationships",
          "DAX measures",
          "Visuals, filters and drill-through",
          "Publishing and sharing reports"
        ],
        "videos": [
          {
            "id": "FwjaHCVNBWA",
            "title": "Power BI for Data Analytics - Full Course for Beginners",
            "channel": "Luke Barousse",
            "length": "8:24:31"
          },
          {
            "id": "Dk25lwdTKow",
            "title": "Power BI FULL COURSE for Beginners | Learn Dashboards & Reports Fast!",
            "channel": "Pragmatic Works",
            "length": "3:40:48"
          }
        ],
        "project": {
          "title": "HR analytics dashboard",
          "brief": "Build an interactive Power BI dashboard on employee attrition with filters by department and role.",
          "deliverables": [
            "Clean data model with relationships",
            "At least 5 DAX measures",
            "Insight-led report pages"
          ]
        }
      }
    ]
  },
  {
    "slug": "ui-ux-designer",
    "title": "UI/UX Designer",
    "duration": "4–7 months",
    "skills": [
      "Figma",
      "User research",
      "Prototyping",
      "Design systems"
    ],
    "summary": "Design digital products people love to use — from understanding users to polished, interactive prototypes in Figma.",
    "outcome": "Run user research, design in Figma and present portfolio case studies.",
    "stages": [
      {
        "title": "Design foundations",
        "duration": "3–4 weeks",
        "summary": "Understand what makes a design usable and good-looking.",
        "topics": [
          "What UI and UX mean",
          "Visual hierarchy, spacing and alignment",
          "Typography and colour",
          "Usability heuristics",
          "Accessibility basics"
        ],
        "videos": [
          {
            "id": "6qLq7xkodA8",
            "title": "UX Design Tutorial For Beginners | ( Course 1/7 )  Foundations User Experience Design",
            "channel": "My Lesson",
            "length": "3:14:06"
          },
          {
            "id": "ODpB9-MCa5s",
            "title": "UI/UX Explained In 8 Minutes | UI/UX Design For Beginners | UI/UX Design Basics | Simplilearn",
            "channel": "Simplilearn",
            "length": "8:18"
          }
        ],
        "project": {
          "title": "App screen redesign",
          "brief": "Pick one screen of an app you use daily and redesign it, explaining each decision.",
          "deliverables": [
            "Before and after comparison",
            "5 design decisions explained",
            "Accessibility checklist applied"
          ]
        }
      },
      {
        "title": "User research",
        "duration": "3–4 weeks",
        "summary": "Learn to understand users before designing for them.",
        "topics": [
          "Research goals and methods",
          "User interviews",
          "Personas and empathy maps",
          "User journeys",
          "Turning findings into problems"
        ],
        "videos": [
          {
            "id": "kQ_6faxhyIw",
            "title": "What is UX Research? | Google UX Design Certificate",
            "channel": "Grow with Google",
            "length": "23:00"
          },
          {
            "id": "TRaNiRZqXwY",
            "title": "Step-by-step user research guide I use at Google as a UX designer",
            "channel": "Justeen15",
            "length": "13:10"
          }
        ],
        "project": {
          "title": "Campus app research",
          "brief": "Interview 3–5 students about a campus problem (canteen, library, events) and build personas and a journey map.",
          "deliverables": [
            "Interview notes and key quotes",
            "2 personas",
            "Problem statement"
          ]
        }
      },
      {
        "title": "Figma essentials",
        "duration": "4–5 weeks",
        "summary": "Get productive in the industry-standard design tool.",
        "topics": [
          "Frames, shapes and auto layout",
          "Components and variants",
          "Wireframes to high-fidelity",
          "Grids and responsive layouts",
          "Collaboration and handoff"
        ],
        "videos": [
          {
            "id": "jwCmIBJ8Jtc",
            "title": "Figma Tutorial for UI Design - Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "10:16:51"
          },
          {
            "id": "jQ1sfKIl50E",
            "title": "Figma Tutorial for Beginners (13-min crash course!)",
            "channel": "Flux Academy",
            "length": "13:22"
          }
        ],
        "project": {
          "title": "Food ordering app UI",
          "brief": "Design wireframes and high-fidelity screens for a food ordering app.",
          "deliverables": [
            "Low-fi wireframes for 5 screens",
            "High-fidelity designs",
            "Built with reusable components"
          ]
        }
      },
      {
        "title": "Prototyping & testing",
        "duration": "3 weeks",
        "summary": "Make designs clickable and test them with real people.",
        "topics": [
          "Interactive prototypes and flows",
          "Micro-interactions and transitions",
          "Usability testing sessions",
          "Collecting and prioritising feedback",
          "Iterating on designs"
        ],
        "videos": [
          {
            "id": "k1iwiHJrAWI",
            "title": "Figma Prototyping in 20 minutes | How to prototype in Figma - a beginners guide",
            "channel": "TD Sunshine",
            "length": "22:36"
          },
          {
            "id": "lTIeZ2ahEkQ",
            "title": "Figma For Beginners: Build prototypes (3/4)",
            "channel": "Figma",
            "length": "7:46"
          }
        ],
        "project": {
          "title": "Clickable prototype + test",
          "brief": "Turn your food app into a clickable prototype and test it with 3 people.",
          "deliverables": [
            "Working end-to-end prototype",
            "Test notes with issues found",
            "Improved second version"
          ]
        }
      },
      {
        "title": "Design systems & portfolio",
        "duration": "3–4 weeks",
        "summary": "Work like a product team and present your work professionally.",
        "topics": [
          "Design tokens: colour, type, spacing",
          "Building a component library",
          "Documentation",
          "Writing UX case studies",
          "Portfolio presentation"
        ],
        "videos": [
          {
            "id": "_uva2dQPlV8",
            "title": "Your First Design System in Figma (Beginner Tutorial)",
            "channel": "Tim Gabe",
            "length": "14:57"
          },
          {
            "id": "opTANvl9G1g",
            "title": "Build a Design System - Full Course",
            "channel": "UI Collective",
            "length": "3:34:24"
          }
        ],
        "project": {
          "title": "Mini design system + case study",
          "brief": "Create a small design system and a portfolio case study for one of your projects.",
          "deliverables": [
            "Colour, type and spacing tokens",
            "10+ documented components",
            "Published case study (Behance / Notion / site)"
          ]
        }
      }
    ]
  },
  {
    "slug": "cybersecurity-analyst",
    "title": "Cybersecurity Analyst",
    "duration": "8–12 months",
    "skills": [
      "Networking",
      "Linux",
      "SIEM",
      "Threat analysis"
    ],
    "summary": "Protect organisations from attacks by monitoring systems, investigating incidents and finding weaknesses before attackers do.",
    "outcome": "Monitor, detect and respond to security threats using real-world tools — ethically and legally.",
    "stages": [
      {
        "title": "Networking fundamentals",
        "duration": "5–6 weeks",
        "summary": "Understand how data moves, because every attack travels over a network.",
        "topics": [
          "OSI and TCP/IP models",
          "IP addressing and subnetting",
          "DNS, DHCP, HTTP/HTTPS",
          "Routers, switches and firewalls",
          "Packet analysis with Wireshark"
        ],
        "videos": [
          {
            "id": "qiQR5rTSshw",
            "title": "Computer Networking Course - Network Engineering [CompTIA Network+ Exam Prep]",
            "channel": "freeCodeCamp.org",
            "length": "9:24:49"
          },
          {
            "id": "fQbBPa0ADvs",
            "title": "Computer Networking Fundamentals Course",
            "channel": "freeCodeCamp.org",
            "length": "12:18:40"
          }
        ],
        "project": {
          "title": "Home network analysis",
          "brief": "Map your home network and capture and explain normal traffic using Wireshark.",
          "deliverables": [
            "Network diagram",
            "Captured DNS and HTTPS traffic explained",
            "Notes on possible risks"
          ]
        }
      },
      {
        "title": "Linux for security",
        "duration": "4–5 weeks",
        "summary": "Get comfortable on the operating system most security tools run on.",
        "topics": [
          "Command line navigation",
          "Users, groups and permissions",
          "Processes and services",
          "Logs and log locations",
          "Bash scripting basics"
        ],
        "videos": [
          {
            "id": "sWbUDq4S6Y8",
            "title": "Introduction to Linux – Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "6:07:32"
          },
          {
            "id": "ZtqBQ68cfJc",
            "title": "The 50 Most Popular Linux & Terminal Commands - Full Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "5:00:17"
          }
        ],
        "project": {
          "title": "Harden a Linux server",
          "brief": "Set up a Linux virtual machine and secure it step by step.",
          "deliverables": [
            "Firewall configured",
            "SSH secured with keys",
            "Hardening checklist with before/after"
          ]
        }
      },
      {
        "title": "Security fundamentals",
        "duration": "4–5 weeks",
        "summary": "Learn the core ideas behind protecting systems.",
        "topics": [
          "CIA triad and risk",
          "Common attacks: phishing, malware, DDoS",
          "Cryptography and hashing basics",
          "Identity and access management",
          "Security frameworks (NIST, ISO 27001)"
        ],
        "videos": [
          {
            "id": "U_P23SqJaDc",
            "title": "Cyber Security Full Course for Beginner",
            "channel": "My CS",
            "length": "4:58:59"
          },
          {
            "id": "X-O1-l0gP5Q",
            "title": "Everything you NEED to know as Cybersecurity Beginner",
            "channel": "Tech with Jono",
            "length": "5:36"
          }
        ],
        "project": {
          "title": "Threat model of a college portal",
          "brief": "Create a threat model for a student portal listing assets, threats and controls.",
          "deliverables": [
            "Asset and threat list",
            "Risk rating for each threat",
            "Recommended controls"
          ]
        }
      },
      {
        "title": "Web application security",
        "duration": "4–5 weeks",
        "summary": "Understand the most common ways websites get hacked.",
        "topics": [
          "OWASP Top 10",
          "SQL injection and XSS",
          "Authentication flaws",
          "Secure coding practices",
          "Practising safely in legal labs"
        ],
        "videos": [
          {
            "id": "Jzr0Jdnq_EI",
            "title": "OWASP Top 10 2025: Your complete guide to securing your applications",
            "channel": "Aikido Security",
            "length": "24:36"
          },
          {
            "id": "wUaeKEl1RCw",
            "title": "OWASP Top 10 Web Application Security Risks",
            "channel": "Telusko",
            "length": "14:58"
          }
        ],
        "project": {
          "title": "Legal lab write-ups",
          "brief": "Complete 5 free labs on PortSwigger Web Security Academy and write up what you learned.",
          "deliverables": [
            "5 completed labs",
            "How each issue works",
            "How to fix each issue"
          ]
        }
      },
      {
        "title": "SIEM & monitoring",
        "duration": "4–5 weeks",
        "summary": "Work like a SOC analyst: watch logs and spot attacks.",
        "topics": [
          "What a SOC does",
          "Log sources and collection",
          "SIEM searches and dashboards (Splunk)",
          "Alerts and triage",
          "Incident response process"
        ],
        "videos": [
          {
            "id": "3CiRs6WaWaU",
            "title": "Splunk Tutorial for Beginners (Cyber Security Tools)",
            "channel": "Jon Good",
            "length": "12:22"
          },
          {
            "id": "LbR5cqqaFVk",
            "title": "Splunk SIEM Crash Course | Free Spunk Training for Security Analyst",
            "channel": "Rajneesh Gupta",
            "length": "1:29:27"
          }
        ],
        "project": {
          "title": "Brute-force detection dashboard",
          "brief": "Load sample logs into Splunk Free and build searches and alerts that detect failed-login attacks.",
          "deliverables": [
            "Searches for failed logins",
            "Dashboard with key panels",
            "Short incident report"
          ]
        }
      },
      {
        "title": "Ethical hacking & certification prep",
        "duration": "5–6 weeks",
        "summary": "Think like an attacker so you can defend better — only on systems you have permission to test.",
        "topics": [
          "Reconnaissance and scanning (Nmap)",
          "Vulnerability assessment",
          "Exploitation basics in labs",
          "Reporting findings",
          "Planning for CompTIA Security+ / CEH"
        ],
        "videos": [
          {
            "id": "ug8W0sFiVJo",
            "title": "Hands-On Cybersecurity and Ethical Hacking – Full Course",
            "channel": "freeCodeCamp.org",
            "length": "3:35:45"
          },
          {
            "id": "3Kq1MIfTWCE",
            "title": "Full Ethical Hacking Course - Network Penetration Testing for Beginners (2019)",
            "channel": "freeCodeCamp.org",
            "length": "14:51:14"
          }
        ],
        "project": {
          "title": "Capture-the-flag report",
          "brief": "Complete a beginner room on TryHackMe or Hack The Box and write a professional penetration test report.",
          "deliverables": [
            "Methodology explained",
            "Findings with severity",
            "Remediation advice"
          ]
        }
      }
    ]
  },
  {
    "slug": "java-developer",
    "title": "Java Developer",
    "duration": "6–9 months",
    "skills": [
      "Core Java",
      "Spring Boot",
      "Hibernate",
      "SQL"
    ],
    "summary": "Java powers banking, enterprise and service-company projects across India. Learn Core Java, DSA and Spring Boot to build robust backends.",
    "outcome": "Build secure, database-backed Spring Boot REST services and crack Java interviews.",
    "stages": [
      {
        "title": "Core Java",
        "duration": "4–5 weeks",
        "summary": "Learn Java syntax and write your first programs.",
        "topics": [
          "JDK, JVM and IDE setup",
          "Variables, data types and operators",
          "Control flow and loops",
          "Methods and arrays",
          "Strings and exceptions"
        ],
        "videos": [
          {
            "id": "A74TOX803D0",
            "title": "Java Programming for Beginners – Full Course",
            "channel": "freeCodeCamp.org",
            "length": "4:11:00"
          },
          {
            "id": "GoXwIVyNvX0",
            "title": "Intro to Java Programming - Course for Absolute Beginners",
            "channel": "freeCodeCamp.org",
            "length": "3:48:25"
          }
        ],
        "project": {
          "title": "Bank account console app",
          "brief": "A console banking app to create accounts, deposit, withdraw and view statements.",
          "deliverables": [
            "Menu-driven interface",
            "Handles invalid input with exceptions",
            "Transaction history"
          ]
        }
      },
      {
        "title": "OOP & collections",
        "duration": "3–4 weeks",
        "summary": "Write clean, reusable Java using objects and the Collections framework.",
        "topics": [
          "Classes, objects and constructors",
          "Inheritance, polymorphism and interfaces",
          "Encapsulation and abstraction",
          "List, Set, Map and iterators",
          "Generics and lambdas"
        ],
        "videos": [
          {
            "id": "rH0winlka8A",
            "title": "Java Collections Tutorial",
            "channel": "Programming with Mosh",
            "length": "32:22"
          },
          {
            "id": "GdAon80-0KA",
            "title": "Java Collections Framework | Full Course ✅ @RameshFadatare",
            "channel": "Java Guides",
            "length": "3:25:12"
          }
        ],
        "project": {
          "title": "Inventory management system",
          "brief": "Track products, stock levels and suppliers using OOP and collections.",
          "deliverables": [
            "Product, Supplier and Inventory classes",
            "Search and sort products",
            "Low-stock alerts"
          ]
        }
      },
      {
        "title": "Data structures & algorithms",
        "duration": "5–6 weeks",
        "summary": "Build the problem-solving skills Indian tech interviews test heavily.",
        "topics": [
          "Time and space complexity",
          "Arrays, strings and linked lists",
          "Stacks, queues and hashing",
          "Trees and graphs",
          "Sorting, searching and recursion"
        ],
        "videos": [
          {
            "id": "CBYHwZcbD-s",
            "title": "Data Structures and Algorithms Full Course 📈",
            "channel": "Bro Code",
            "length": "4:00:15"
          },
          {
            "id": "xwI5OBEnsZU",
            "title": "Data Structures and Algorithms Mega Course – Master Technical Interviews in 49 Hours",
            "channel": "freeCodeCamp.org",
            "length": "48:50:20"
          }
        ],
        "project": {
          "title": "30-problem DSA tracker",
          "brief": "Solve 30 curated problems on LeetCode or GeeksforGeeks and document your approach for each.",
          "deliverables": [
            "30 solved problems",
            "Complexity noted for each",
            "GitHub repo of solutions"
          ]
        }
      },
      {
        "title": "SQL & JDBC",
        "duration": "2–3 weeks",
        "summary": "Connect Java programs to relational databases.",
        "topics": [
          "SQL basics with MySQL",
          "Joins and constraints",
          "JDBC drivers and connections",
          "PreparedStatement and transactions",
          "DAO pattern"
        ],
        "videos": [
          {
            "id": "7v2OnUti2eM",
            "title": "Java Database Connectivity | JDBC",
            "channel": "Telusko",
            "length": "20:34"
          },
          {
            "id": "KgXq2UBNEhA",
            "title": "JDBC Tutorial - Crash Course",
            "channel": "Marco Codes",
            "length": "23:40"
          }
        ],
        "project": {
          "title": "Employee management app",
          "brief": "A Java app that stores and manages employee records in MySQL via JDBC.",
          "deliverables": [
            "Full CRUD with PreparedStatement",
            "Search by department",
            "Transactions for salary updates"
          ]
        }
      },
      {
        "title": "Spring Boot",
        "duration": "5–6 weeks",
        "summary": "Build production-style REST APIs with Spring Boot.",
        "topics": [
          "Spring Boot project setup",
          "Dependency injection",
          "REST controllers",
          "Validation and exception handling",
          "Spring Security basics"
        ],
        "videos": [
          {
            "id": "gJrjgg1KVL4",
            "title": "Spring Boot Tutorial for Beginners [2025]",
            "channel": "Programming with Mosh",
            "length": "1:11:22"
          },
          {
            "id": "Nv2DERaMx-4",
            "title": "The ULTIMATE Guide to Spring Boot: Spring Boot for Beginners",
            "channel": "Devtiro",
            "length": "6:13:53"
          }
        ],
        "project": {
          "title": "Student course REST API",
          "brief": "A REST API for enrolling students in courses with validation and secured endpoints.",
          "deliverables": [
            "CRUD endpoints for students and courses",
            "Validation errors returned cleanly",
            "Secured admin endpoints"
          ]
        }
      },
      {
        "title": "JPA, Hibernate & deployment",
        "duration": "4–5 weeks",
        "summary": "Map objects to database tables and ship a complete backend.",
        "topics": [
          "Entities and relationships",
          "Spring Data JPA repositories",
          "Pagination and custom queries",
          "Testing with JUnit",
          "Docker and cloud deployment"
        ],
        "videos": [
          {
            "id": "XszpXoII9Sg",
            "title": "Spring Data JPA Tutorial | Full In-depth Course",
            "channel": "Daily Code Buffer",
            "length": "2:20:14"
          },
          {
            "id": "5rNk7m_zlAg",
            "title": "Spring Boot & Spring Data JPA – Complete Course",
            "channel": "freeCodeCamp.org",
            "length": "12:42:17"
          }
        ],
        "project": {
          "title": "E-commerce backend",
          "brief": "A Spring Boot + JPA backend with products, carts, orders and user login.",
          "deliverables": [
            "Entity relationships (one-to-many, many-to-many)",
            "Paginated product search",
            "Deployed with API documentation"
          ]
        }
      }
    ]
  },
  {
    "slug": "cloud-engineer",
    "title": "Cloud Engineer",
    "duration": "7–10 months",
    "skills": [
      "Linux",
      "AWS / Azure",
      "Docker",
      "Terraform"
    ],
    "summary": "Design, deploy and run applications on AWS and Azure — a fast-growing role as Indian companies move to the cloud.",
    "outcome": "Deploy and automate cloud infrastructure with containers, Kubernetes and infrastructure-as-code.",
    "stages": [
      {
        "title": "Linux & networking",
        "duration": "4–5 weeks",
        "summary": "Build the foundations every cloud engineer needs.",
        "topics": [
          "Linux command line",
          "Permissions, processes and services",
          "Networking: IP, DNS, ports",
          "SSH and remote servers",
          "Shell scripting"
        ],
        "videos": [
          {
            "id": "ROjZy1WbCIA",
            "title": "Linux Operating System - Crash Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "2:47:56"
          },
          {
            "id": "16d2lHc0Pe8",
            "title": "Linux Command Line for Beginners",
            "channel": "Keep On Coding",
            "length": "59:25"
          }
        ],
        "project": {
          "title": "Self-hosted web server",
          "brief": "Set up a Linux VM running Nginx serving a website, with a script that backs it up daily.",
          "deliverables": [
            "Nginx serving your site",
            "Firewall rules configured",
            "Automated backup script"
          ]
        }
      },
      {
        "title": "AWS fundamentals",
        "duration": "5–6 weeks",
        "summary": "Learn the core services of the world's largest cloud.",
        "topics": [
          "Regions, availability zones and IAM",
          "EC2 virtual machines",
          "S3 storage",
          "VPC networking",
          "Pricing and the free tier"
        ],
        "videos": [
          {
            "id": "NhDYbskXRgc",
            "title": "AWS Certified Cloud Practitioner Certification Course (CLF-C02) - Pass the Exam!",
            "channel": "freeCodeCamp.org",
            "length": "14:17:52"
          },
          {
            "id": "7HKot-brXFE",
            "title": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02) - Pass the Exam!",
            "channel": "freeCodeCamp.org",
            "length": "13:46:27"
          }
        ],
        "project": {
          "title": "Static website on AWS",
          "brief": "Host a website on S3 with CloudFront and a custom domain, using least-privilege IAM.",
          "deliverables": [
            "S3 + CloudFront setup",
            "HTTPS enabled",
            "Architecture diagram"
          ]
        }
      },
      {
        "title": "Microsoft Azure fundamentals",
        "duration": "3–4 weeks",
        "summary": "Get comfortable on the second-largest cloud, used widely by Indian enterprises.",
        "topics": [
          "Azure portal and resource groups",
          "Virtual machines and App Service",
          "Storage accounts",
          "Azure AD / Entra ID basics",
          "Preparing for AZ-900"
        ],
        "videos": [
          {
            "id": "5abffC-K40c",
            "title": "Microsoft Azure Fundamentals Certification Course (AZ-900) UPDATED – Pass the exam in 8 hours!",
            "channel": "freeCodeCamp.org",
            "length": "8:21:49"
          }
        ],
        "project": {
          "title": "Web app on Azure App Service",
          "brief": "Deploy a small web app to Azure App Service with a managed database.",
          "deliverables": [
            "App deployed on App Service",
            "Connected to a managed database",
            "Cost estimate"
          ]
        }
      },
      {
        "title": "Docker & containers",
        "duration": "4 weeks",
        "summary": "Package apps so they run the same everywhere.",
        "topics": [
          "Images and containers",
          "Writing Dockerfiles",
          "Volumes and networks",
          "Docker Compose",
          "Pushing to a registry"
        ],
        "videos": [
          {
            "id": "3c-iBn73dDE",
            "title": "Docker Tutorial for Beginners [FULL COURSE in 3 Hours]",
            "channel": "TechWorld with Nana",
            "length": "2:46:15"
          },
          {
            "id": "rjjES5IsPdg",
            "title": "Learn Docker – Full DevOps Course for Deploying Containerized Apps",
            "channel": "freeCodeCamp.org",
            "length": "7:29:48"
          }
        ],
        "project": {
          "title": "Containerised full-stack app",
          "brief": "Containerise a frontend, backend and database and run them together with Docker Compose.",
          "deliverables": [
            "Dockerfile for each service",
            "docker-compose.yml",
            "Image pushed to Docker Hub"
          ]
        }
      },
      {
        "title": "Kubernetes",
        "duration": "4–5 weeks",
        "summary": "Run containers at scale with the industry-standard orchestrator.",
        "topics": [
          "Pods, deployments and services",
          "ConfigMaps and secrets",
          "Scaling and rolling updates",
          "Ingress",
          "Helm basics"
        ],
        "videos": [
          {
            "id": "X48VuDVv0do",
            "title": "Kubernetes Tutorial for Beginners [FULL COURSE in 4 Hours]",
            "channel": "TechWorld with Nana",
            "length": "3:36:55"
          },
          {
            "id": "s_o8dwzRlu4",
            "title": "Kubernetes Crash Course for Absolute Beginners [NEW]",
            "channel": "TechWorld with Nana",
            "length": "1:12:04"
          }
        ],
        "project": {
          "title": "Deploy to Kubernetes",
          "brief": "Deploy your containerised app to a local Minikube cluster with scaling and rolling updates.",
          "deliverables": [
            "Deployments and services",
            "Secrets for credentials",
            "Demonstrated rolling update"
          ]
        }
      },
      {
        "title": "Terraform & CI/CD",
        "duration": "4–5 weeks",
        "summary": "Automate infrastructure and deployments like a DevOps team.",
        "topics": [
          "Infrastructure as code concepts",
          "Terraform providers, resources and state",
          "Variables and modules",
          "CI/CD with GitHub Actions",
          "Monitoring basics"
        ],
        "videos": [
          {
            "id": "SLB_c_ayRMo",
            "title": "Terraform Course - Automate your AWS cloud infrastructure",
            "channel": "freeCodeCamp.org",
            "length": "2:20:58"
          },
          {
            "id": "7xngnjfIlK4",
            "title": "Complete Terraform Course - From BEGINNER to PRO! (Learn Infrastructure as Code)",
            "channel": "DevOps Directive",
            "length": "2:38:04"
          }
        ],
        "project": {
          "title": "Automated cloud deployment",
          "brief": "Provision AWS infrastructure with Terraform and deploy your app automatically on every Git push.",
          "deliverables": [
            "Terraform code for VPC + compute",
            "GitHub Actions pipeline",
            "README with architecture diagram"
          ]
        }
      }
    ]
  },
  {
    "slug": "ai-ml-engineer",
    "title": "AI/ML Engineer",
    "duration": "9–12 months",
    "skills": [
      "Python",
      "Statistics",
      "Scikit-learn",
      "PyTorch"
    ],
    "summary": "Build intelligent systems that learn from data — from classic machine learning to deep learning and deployed AI services.",
    "outcome": "Train, evaluate and deploy machine learning and deep learning models.",
    "stages": [
      {
        "title": "Python for data",
        "duration": "3–4 weeks",
        "summary": "Use Python's data tools fluently.",
        "topics": [
          "NumPy arrays",
          "pandas DataFrames",
          "Data cleaning",
          "Visualisation with Matplotlib",
          "Jupyter workflow"
        ],
        "videos": [
          {
            "id": "r-uOLxNrNk8",
            "title": "Data Analysis with Python - Full Course for Beginners (Numpy, Pandas, Matplotlib, Seaborn)",
            "channel": "freeCodeCamp.org",
            "length": "4:22:13"
          },
          {
            "id": "EXIgjIBu4EU",
            "title": "Learn Pandas in 30 Minutes - Python Pandas Tutorial",
            "channel": "Tech With Tim",
            "length": "30:37"
          }
        ],
        "project": {
          "title": "Data cleaning pipeline",
          "brief": "Clean and visualise a messy real-world dataset (e.g. Indian housing prices) in a notebook.",
          "deliverables": [
            "Missing values handled",
            "Feature summary table",
            "5+ insightful charts"
          ]
        }
      },
      {
        "title": "Maths for ML",
        "duration": "4–5 weeks",
        "summary": "Understand the maths that makes models work — no need to be a topper.",
        "topics": [
          "Linear algebra: vectors and matrices",
          "Calculus: derivatives and gradients",
          "Probability and distributions",
          "Statistics for ML",
          "Gradient descent intuition"
        ],
        "videos": [
          {
            "id": "0z6AhrOSrRs",
            "title": "Mathematics for Machine Learning Tutorial (3 Complete Courses in 1 video)",
            "channel": "My Lesson",
            "length": "9:26:15"
          },
          {
            "id": "t3vZWOtvHh4",
            "title": "Linear Algebra for Machine Learning | Mathematics for Machine Learning Part 1",
            "channel": "Machine Learning and Data Science made Easier",
            "length": "3:45:51"
          }
        ],
        "project": {
          "title": "Linear regression from scratch",
          "brief": "Implement linear regression with gradient descent using only NumPy.",
          "deliverables": [
            "Working gradient descent",
            "Loss curve plotted",
            "Compared with scikit-learn result"
          ]
        }
      },
      {
        "title": "Machine learning fundamentals",
        "duration": "4–5 weeks",
        "summary": "Learn the core types of ML and how to judge a model.",
        "topics": [
          "Supervised vs unsupervised learning",
          "Regression and classification",
          "Train/test split and cross-validation",
          "Overfitting and regularisation",
          "Evaluation metrics"
        ],
        "videos": [
          {
            "id": "i_LwzRVP7bg",
            "title": "Machine Learning for Everybody – Full Course",
            "channel": "freeCodeCamp.org",
            "length": "3:53:53"
          },
          {
            "id": "bmmQA8A-yUA",
            "title": "Machine Learning in 2024 – Beginner's Course",
            "channel": "freeCodeCamp.org",
            "length": "4:19:33"
          }
        ],
        "project": {
          "title": "Student performance predictor",
          "brief": "Predict student exam scores from study habits and compare at least three models.",
          "deliverables": [
            "3 models compared",
            "Metrics explained",
            "Feature importance insights"
          ]
        }
      },
      {
        "title": "Scikit-learn in practice",
        "duration": "3–4 weeks",
        "summary": "Build end-to-end ML pipelines with scikit-learn.",
        "topics": [
          "Preprocessing and pipelines",
          "Decision trees and random forests",
          "Clustering with k-means",
          "Hyperparameter tuning",
          "Saving models"
        ],
        "videos": [
          {
            "id": "0B5eIE_1vpU",
            "title": "Scikit-learn Crash Course - Machine Learning Library for Python",
            "channel": "freeCodeCamp.org",
            "length": "2:09:22"
          },
          {
            "id": "hDKCxebp88A",
            "title": "Machine Learning with Python and Scikit-Learn – Full Course",
            "channel": "freeCodeCamp.org",
            "length": "18:00:35"
          }
        ],
        "project": {
          "title": "Loan approval classifier",
          "brief": "Build a full scikit-learn pipeline that predicts loan approval and explains its decisions.",
          "deliverables": [
            "Preprocessing pipeline",
            "Tuned model with metrics",
            "Fairness and bias notes"
          ]
        }
      },
      {
        "title": "Deep learning foundations",
        "duration": "4–5 weeks",
        "summary": "Understand neural networks from the inside.",
        "topics": [
          "Neurons, layers and activation functions",
          "Backpropagation",
          "Training tricks: batching, dropout",
          "Convolutional neural networks",
          "Sequence models overview"
        ],
        "videos": [
          {
            "id": "aircAruvnKk",
            "title": "But what is a neural network? | Deep learning chapter 1",
            "channel": "3Blue1Brown",
            "length": "18:40"
          },
          {
            "id": "VyWAvY2CF9c",
            "title": "Deep Learning Crash Course for Beginners",
            "channel": "freeCodeCamp.org",
            "length": "1:25:39"
          }
        ],
        "project": {
          "title": "Handwritten digit recogniser",
          "brief": "Train a neural network on MNIST and visualise what it gets right and wrong.",
          "deliverables": [
            "Accuracy above 97%",
            "Training curves",
            "Confusion matrix analysis"
          ]
        }
      },
      {
        "title": "PyTorch",
        "duration": "5–6 weeks",
        "summary": "Build and train modern deep learning models in PyTorch.",
        "topics": [
          "Tensors and autograd",
          "Building models with nn.Module",
          "Training loops",
          "Transfer learning",
          "Working with GPUs (Colab)"
        ],
        "videos": [
          {
            "id": "V_xro1bcAuA",
            "title": "PyTorch for Deep Learning & Machine Learning – Full Course",
            "channel": "freeCodeCamp.org",
            "length": "25:37:26"
          },
          {
            "id": "E0bwEAWmVEM",
            "title": "Learn PyTorch in 5 Projects – Tutorial",
            "channel": "freeCodeCamp.org",
            "length": "5:48:32"
          }
        ],
        "project": {
          "title": "Image classifier with transfer learning",
          "brief": "Fine-tune a pre-trained model to classify images of Indian food or plant diseases.",
          "deliverables": [
            "Custom dataset loader",
            "Fine-tuned pre-trained model",
            "Evaluation on held-out images"
          ]
        }
      },
      {
        "title": "Deploying AI models",
        "duration": "3–4 weeks",
        "summary": "Take a model out of the notebook and into a real app.",
        "topics": [
          "Model serialisation",
          "Building APIs with FastAPI",
          "Docker for ML",
          "Cloud deployment",
          "Monitoring and responsible AI"
        ],
        "videos": [
          {
            "id": "h5wLuVDr0oc",
            "title": "Deploy ML models with FastAPI, Docker, and Heroku | Tutorial",
            "channel": "AssemblyAI",
            "length": "18:45"
          },
          {
            "id": "b5F667g1yCk",
            "title": "How To Deploy Machine Learning Models Using FastAPI-Deployment Of ML Models As API’s",
            "channel": "Krish Naik",
            "length": "18:58"
          }
        ],
        "project": {
          "title": "Deployed prediction API",
          "brief": "Wrap one of your models in a FastAPI service, containerise it and deploy it publicly.",
          "deliverables": [
            "FastAPI endpoint with docs",
            "Docker image",
            "Live URL and README"
          ]
        }
      }
    ]
  }
];

export function getRoadmap(slug: string): Roadmap | undefined {
  return ROADMAPS.find((r) => r.slug === slug);
}

export function countVideos(r: Roadmap): number {
  return r.stages.reduce((n, s) => n + s.videos.length, 0);
}
