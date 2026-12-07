// CV Data. The CV is one A4 page: keep every entry short.

// Basic Personal Information
export const personalInfo = {
  name: "Nguyen Minh Duc",
  title: "Applying for: AI Application position",
  email: "nmduc7904@gmail.com",
  phone: "0392923661",
  dateOfBirth: "07/09/2004",
  location: "Ha Noi City, Vietnam",
  github: "github.com/Minhduc7904",
  portfolio: "my-cv-ashen-seven.vercel.app",
  avatar: "avatar-professional.png"
};

// Professional Summary
export const profile = {
  summary:
    "Fourth-year Computer Science student with a solid software engineering foundation, now moving into AI engineering. I enjoy building products that serve real users, especially in education and healthcare, but I'm also keen to apply AI in new areas such as finance, e-commerce, logistics..."
};

// Work Experience and Training, newest first
export const experience = [
  {
    title: "AI Thuc Chien Program, Vingroup and VinUni",
    subtitle: "Track 3: AI Applications",
    period: "Nov 2026 - Present",
    text: "Built Medcare and Examind during the program."
  },
  {
    title: "Kaopiz Software",
    subtitle: "Software Engineering Intern",
    period: "Aug - Oct 2026",
    text: "Took part in building a microservices project with C# and Ruby."
  }
];

export const projects = {
  medcare: {
    name: "Medcare",
    tagline: "AI medication safety assistant",
    position: "Tech Lead & PM, team of 4",
    period: "Nov 2026 - Present",
    links: [{ label: "tracuuthuoc.orbitai.vn", url: "https://tracuuthuoc.orbitai.vn/" }],
    problem:
      "People on several medicines can't easily tell which ones clash, and online information is scattered and often unsourced.",
    solution:
      "An AI agent that reads prescription photos, checks interactions with cited sources, answers drug questions and manages medication schedules.",
    highlights: [
      {
        label: "Multi-agent",
        text: "a main agent plans and delegates to specialised subagents, with safety guardrails."
      },
      {
        label: "Knowledge graph",
        text: "international and Vietnamese drug data (~29K nodes, ~348K edges in benchmark) with hybrid search."
      },
      {
        label: "Memory",
        text: "short-term session memory and opt-in long-term user memory."
      },
      {
        label: "Evaluation",
        text: "no safety violations across 38 end-to-end cases on each of three models."
      }
    ]
  },
  examind: {
    name: "Examind",
    tagline: "AI exam generation and personalised Maths practice",
    position: "Team Lead & Tech Lead, team of 4",
    period: "Hackathon, Nov 2026",
    links: [
      { label: "examind-frontend.vercel.app", url: "https://examind-frontend.vercel.app/" },
      { label: "GitHub", url: "https://github.com/Minhduc7904/K5-Day15-L3B-xoilac" }
    ],
    problem:
      "The Ministry of Education keeps changing exam formats, so matching papers are scarce, and students can't practise what they got wrong.",
    solution:
      "AI builds the exam blueprint, assembles papers from a classified question bank and tracks attempts to find weak points.",
    highlights: [
      {
        label: "AI pipeline",
        text: "a chat or a photo of an exam matrix becomes an editable blueprint; OCR and an LLM import PDF questions."
      },
      {
        label: "Personalisation",
        text: "weak chapters drive targeted practice, using only approved questions."
      },
      {
        label: "Validation",
        text: "83% of 23 surveyed students had reviewed a paper without knowing what to revise next."
      }
    ]
  },
  beeedu: {
    title: "BeeEdu",
    subtitle: "Cross-platform education app for about 1,000 students",
    period: "Oct 2025 - Present",
    link: { label: "beeedu.vn", url: "https://beeedu.vn/" },
    text: "Built AI pipelines for exam digitisation, question classification and student Q&A; now developing its Flutter mobile app."
  }
};

export const education = {
  title: "Hanoi University of Civil Engineering",
  subtitle: "Computer Science Engineer",
  period: "2022 - Present",
  text: "GPA 3.6/4.0; academic scholarships for 4 consecutive semesters."
};

export const details = {
  skills: [
    {
      name: "AI",
      skills: [
        "Multi-Agent Systems",
        "RAG",
        "Knowledge Graph",
        "Agent Memory",
        "LLM Evaluation",
        "Prompt Engineering"
      ]
    },
    {
      name: "Engineering",
      skills: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "Redis", "Docker"]
    }
  ],
  awards: [
    { name: "Third Prize, Vietnam Student Informatics Olympiad", year: "2025" },
    { name: "Second Prize, University Excellent Student Contest", year: "2024" },
    { name: "Consolation Prize, Vietnam Student Informatics Olympiad", year: "2024" }
  ],
  languages: "Vietnamese (native), English (basic)"
};

// Export all data as a single object
const cvData = {
  personalInfo,
  profile,
  experience,
  projects,
  education,
  details
};

export default cvData;
