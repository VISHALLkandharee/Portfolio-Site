/**
 * Facts about me that appear in more than one place. Change them here and
 * every page, the metadata, the structured data and the résumé follow.
 */
export const site = {
  name: "Vishal Kumar",
  role: "Full stack developer",
  url: "https://www.vishallkumar.com",
  email: "vk@vishallkumar.com",
  phone: "+92 300 0249930",
  whatsapp: "923000249930",
  location: "Sukkur, Pakistan",
  timezone: "Asia/Karachi",
  timezoneLabel: "PKT, UTC+5",
  github: "https://github.com/VISHALLkandharee",
  githubHandle: "VISHALLkandharee",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-87a19730b/",
  repo: "https://github.com/VISHALLkandharee/portfolio-Site",
  resumePdf: "/assets/Vishal-Kumar-Resume.pdf",
  description:
    "Full stack developer in Sukkur, Pakistan. I build web apps end to end with Next.js, TypeScript, Node.js and PostgreSQL. Open to remote roles and freelance work.",
} as const;

export const mailto = (subject?: string, body?: string) => {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const experience = [
  {
    when: "2023 to now",
    title: "Freelance full stack developer",
    where: "Remote, clients found through Fiverr, developer communities and referrals",
    points: [
      "Delivered more than ten client projects, from scoping and architecture through deployment and support after launch.",
      "Most new work comes from repeat clients and the people they refer, across several countries and time zones.",
      "Day to day that means React, Next.js and Node.js, fitted to whatever stack and hosting the client already has.",
    ],
  },
] as const;

export const education = {
  title: "B.Sc. Artificial Intelligence",
  where: "SZABIST University, Hyderabad",
  when: "Class of 2026",
  detail: "CGPA 3.71 / 4.00. Top GPA scholarship in my second semester. Coursework in machine learning, deep learning, algorithms and data structures.",
} as const;

export const skills = [
  {
    label: "Every day",
    items: ["TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    label: "Often",
    items: ["Supabase", "Stripe billing and webhooks", "Socket.io", "BullMQ and Redis", "TanStack Query", "Zustand", "Zod", "Jest"],
  },
  {
    label: "When the job needs it",
    items: ["MongoDB", "React Native", "Leaflet and routing APIs", "Resend", "Cloudinary", "Docker", "GitHub Actions", "LLM APIs (Anthropic, OpenAI)"],
  },
] as const;

export const languages = "English (professional), Urdu and Hindi (fluent), Sindhi (native)";
