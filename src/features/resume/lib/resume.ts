import { getProjectBySlug } from "@/lib/projects";
import { SITE } from "@/lib/site";

function projectLinks(slug: string, linkLabel: string) {
  const project = getProjectBySlug(slug);
  if (!project?.github || !project.link) {
    throw new Error(`Project "${slug}" needs a github and a link for the resume`);
  }
  return [
    { label: "Source Code", href: project.github },
    { label: linkLabel, href: project.link },
  ];
}

export const resume = {
  name: SITE.name,
  details: ["US and EU citizen", "Cincinnati, OH 45219 | 513-535-8892 | simanzler@gmail.com"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/simonmanzler" },
    { label: "GitHub", href: "https://www.github.com/smanzler" },
    { label: "Portfolio", href: SITE.url },
  ],
  education: {
    school: "University of Cincinnati",
    location: "Cincinnati, Ohio",
    degree: "Bachelor of Science in Information Technology - Software Development",
    honors: "Dean's List (5 semesters)",
    date: "Expected May 2026",
  },
  summary:
    "Full-stack Software Developer with 3 internships and production experience with React, C#, and SQL. Built and shipped real-world applications from an offline-first mobile app on the App Store to enterprise APIs in financial services. Skilled in cloud platforms, database design, and modern frontend frameworks.",
  skills: [
    {
      label: "Languages & Frameworks",
      items:
        "C#, JavaScript/TypeScript, HTML/CSS, React, React Native, Next.js, SQL, Python, Entity Framework",
    },
    {
      label: "Tools & Platforms",
      items:
        "PostgreSQL, Supabase, Firebase, Git, GitHub, Docker, Vercel, AWS, Stripe, Expo, REST APIs",
    },
    {
      label: "Areas of Expertise",
      items:
        "API Development, Offline-First Design, Unit Testing, Agile, CI/CD, Authentication & Authorization",
    },
  ],
  experience: [
    {
      company: "Western & Southern Financial Group",
      role: "Investment Technology Intern",
      dates: "May 2025 - Present",
      bullets: [
        "Implemented the OFAC endpoint, scanning thousands of investment clients against the U.S. sanctions list to ensure compliance.",
        "Developing C# / .NET APIs for investment IT systems to process and analyze securities data.",
        "Writing comprehensive unit tests to increase reliability and reduce production bugs.",
        "Collaborating with cross-functional teams to deliver secure, high-performance solutions.",
      ],
    },
    {
      company: "Invt",
      role: "Independent Contractor",
      dates: "June 2025 - Present",
      bullets: [
        "Designed, built, and deployed a full production web application independently, including frontend, backend, database architecture, and PWA deployment on Firebase, serving 500+ users.",
        "Implemented complex business logic, integrated multiple systems, and built secure authentication and real-time data features using React, shadcn, and Supabase.",
        "Worked directly with the business owner to gather requirements, implement feedback, and deliver new features iteratively, ensuring the app met real-world business needs.",
      ],
    },
    {
      company: "Copeland",
      role: "Computer Science Co-op",
      dates: "January 2025 - May 2025",
      bullets: [
        "Supported enterprise content management workflows using OnBase.",
        "Documented and streamlined processes to reduce manual effort.",
      ],
    },
    {
      company: "Total Quality Logistics",
      role: "Application Support Co-op",
      dates: "January 2024 - May 2024",
      bullets: [
        "Resolved application tickets and performed SQL debugging for production issues.",
        "Built a React-based internal dashboard to automate routine tasks and reduce workload.",
      ],
    },
  ],
  projects: [
    {
      name: "Portfolio",
      kind: "Portfolio Site",
      links: projectLinks("portfolio", "Live Site"),
      bullets: [
        "Designed and deployed a responsive portfolio using Next.js and Framer Motion to showcase projects.",
        "Highlighted technical skills, UI design, and production deployment in a professional, user-friendly format.",
      ],
    },
    {
      name: "Written",
      kind: "Journaling Web App",
      links: projectLinks("written", "Live Site"),
      bullets: [
        "Created an offline-first web app with a custom sync engine to Supabase.",
        "Integrated a local WebLLM model to clean and normalize journal entries using a custom prompt pipeline.",
        "Secured user data with client-side encryption using AES-256-GCM with a salted key-derivation flow.",
      ],
    },
    {
      name: "Rep",
      kind: "Workout Tracker Mobile App",
      links: projectLinks("rep", "Rep App Store Link"),
      bullets: [
        "Built an offline-first React Native app with Supabase and WatermelonDB to track workouts and personal records.",
        "Developed custom gesture-based inputs, PR calculations, and real-time data synchronization with row-level security (RLS) for multi-user protection and published to the Apple App Store.",
      ],
    },
  ],
};
