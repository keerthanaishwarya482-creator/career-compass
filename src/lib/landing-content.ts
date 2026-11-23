import {
  BrainCircuit,
  FileSearch,
  ClipboardCheck,
  Map,
  MessagesSquare,
  Briefcase,
  CalendarHeart,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Career paths", href: "#careers" },
  { label: "Resources", href: "#resources" },
] as const;

export type Feature = { icon: LucideIcon; title: string; body: string; tone: "primary" | "info" };

export const FEATURES: Feature[] = [
  {
    icon: BrainCircuit,
    title: "AI career recommendations",
    body: "Matches built from your degree, skills, interests and preferred industry — with the reasoning spelled out.",
    tone: "primary",
  },
  {
    icon: FileSearch,
    title: "Resume analyzer",
    body: "Upload a PDF or DOCX and get structure, keyword and skill-gap feedback for the role you want.",
    tone: "info",
  },
  {
    icon: ClipboardCheck,
    title: "Skill assessments",
    body: "Timed MCQs across programming, DSA, aptitude, reasoning and communication, with instant scoring.",
    tone: "primary",
  },
  {
    icon: Map,
    title: "Learning roadmaps",
    body: "Stage-by-stage plans with topics, projects and resources. Tick topics off as you finish them.",
    tone: "info",
  },
  {
    icon: MessagesSquare,
    title: "Mock interviews",
    body: "Practise technical, HR and aptitude rounds and get AI feedback on every answer you submit.",
    tone: "primary",
  },
  {
    icon: Briefcase,
    title: "Verified job discovery",
    body: "Search and filter roles for Indian job seekers, save the ones you like and track your applications.",
    tone: "info",
  },
  {
    icon: CalendarHeart,
    title: "Career counselling",
    body: "Book approved counsellors by specialization, reschedule when needed and leave feedback after.",
    tone: "primary",
  },
  {
    icon: LayoutDashboard,
    title: "Progress dashboard",
    body: "Profile strength, scores, roadmap progress and upcoming sessions — all in one view.",
    tone: "info",
  },
];

export const STEPS = [
  {
    title: "Build your profile",
    body: "Add your education, skills, interests and the kind of work you want to do.",
  },
  {
    title: "Get matched",
    body: "See careers that fit you, why they fit, and which skills you still need.",
  },
  {
    title: "Close the gaps",
    body: "Take assessments, follow a roadmap and practise mock interviews.",
  },
  {
    title: "Apply with confidence",
    body: "Polish your resume, talk to a counsellor and apply to verified openings.",
  },
];

export type CareerPath = {
  title: string;
  skills: string[];
  duration: string;
  stages: number;
};

export const CAREER_PATHS: CareerPath[] = [
  { title: "MERN Stack Developer", skills: ["JavaScript", "React", "Node.js", "MongoDB"], duration: "6–9 months", stages: 6 },
  { title: "Python Developer", skills: ["Python", "Django", "REST APIs", "SQL"], duration: "5–8 months", stages: 5 },
  { title: "Data Analyst", skills: ["Excel", "SQL", "Python", "Power BI"], duration: "4–6 months", stages: 5 },
  { title: "UI/UX Designer", skills: ["Figma", "User research", "Prototyping", "Design systems"], duration: "4–7 months", stages: 5 },
  { title: "Cybersecurity Analyst", skills: ["Networking", "Linux", "SIEM", "Threat analysis"], duration: "8–12 months", stages: 6 },
  { title: "Java Developer", skills: ["Core Java", "Spring Boot", "Hibernate", "SQL"], duration: "6–9 months", stages: 6 },
  { title: "Cloud Engineer", skills: ["Linux", "AWS / Azure", "Docker", "Terraform"], duration: "7–10 months", stages: 6 },
  { title: "AI/ML Engineer", skills: ["Python", "Statistics", "Scikit-learn", "PyTorch"], duration: "9–12 months", stages: 7 },
];

export const RESOURCES = [
  {
    name: "NPTEL",
    tag: "IIT & IISc courses",
    body: "Free university-grade engineering and computing courses with optional certification exams.",
    href: "https://nptel.ac.in/",
  },
  {
    name: "SWAYAM",
    tag: "Government of India",
    body: "National MOOC platform with credit-eligible courses across disciplines.",
    href: "https://swayam.gov.in/",
  },
  {
    name: "freeCodeCamp",
    tag: "Web & programming",
    body: "Hands-on curriculum and certifications for web development, Python and data.",
    href: "https://www.freecodecamp.org/",
  },
  {
    name: "MDN Web Docs",
    tag: "Reference",
    body: "The go-to reference for HTML, CSS and JavaScript, written by browser makers.",
    href: "https://developer.mozilla.org/",
  },
  {
    name: "Kaggle Learn",
    tag: "Data & ML",
    body: "Short, practical micro-courses in Python, SQL, pandas and machine learning.",
    href: "https://www.kaggle.com/learn",
  },
  {
    name: "CS50",
    tag: "Harvard University",
    body: "A celebrated free introduction to computer science and programming.",
    href: "https://cs50.harvard.edu/x/",
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    quote:
      "The skill-gap list told me exactly why I wasn't getting shortlisted for frontend roles. I followed the roadmap for three months and finally felt ready.",
    persona: "Final-year B.Tech student",
    place: "Coimbatore",
  },
  {
    quote:
      "Mock interview feedback helped me stop rambling in HR rounds. Booking a counsellor made the switch from BCom to data analytics feel less scary.",
    persona: "Commerce graduate",
    place: "Pune",
  },
  {
    quote:
      "I liked that it explained why each career suited me instead of just giving a list. Comparing paths side by side settled my confusion.",
    persona: "BCA fresher",
    place: "Lucknow",
  },
];
