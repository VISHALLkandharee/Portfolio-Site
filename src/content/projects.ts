import type { StaticImageData } from "next/image";
import taskflowShot from "./shots/taskflow.webp";
import routemasterShot from "./shots/routemaster.webp";
import saaspulseShot from "./shots/saaspulse.webp";

export type Project = {
  slug: string;
  name: string;
  /** What it is, in one plain line. Used under the name and in metadata. */
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  live: string;
  repo: string;
  shot: StaticImageData;
  shotAlt: string;
};

/**
 * The three products I point people to first. Every claim here can be checked
 * against the live app or the repository it links to.
 */
export const projects: Project[] = [
  {
    slug: "task-flow",
    name: "TaskFlow",
    kind: "Team task manager with billing",
    summary:
      "A task manager for small teams: separate workspaces, a drag and drop Kanban board that updates live, roles, and paid plans through Stripe.",
    highlights: [
      "Workspaces with Owner, Admin and Member roles enforced by the API, and teammates invited through time-limited links.",
      "Stripe Checkout and Customer Portal, with webhooks deciding which plan a workspace is on.",
      "BullMQ workers on Redis send emails and a daily reminder for tasks due tomorrow, outside the request cycle.",
    ],
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Socket.io", "BullMQ", "Redis", "Stripe", "Docker"],
    live: "https://taskflow.vishallkumar.com",
    repo: "https://github.com/VISHALLkandharee/Task-Flow",
    shot: taskflowShot,
    shotAlt: "TaskFlow's landing page, showing a Kanban board with To do, In progress, In review and Done columns.",
  },
  {
    slug: "route-master",
    name: "Routemaster",
    kind: "Scheduling and route planning for mobile groomers",
    summary:
      "Software for pet groomers who drive to their clients. It shows who is due for their next groom, keeps repeat appointments on the calendar, and orders the day's stops into the shortest drive.",
    highlights: [
      "Route optimisation through the VROOM solver on openrouteservice, respecting each client's appointment window.",
      "Rebooking learns how often each client books, and suggests due clients near today's route when a slot opens up.",
      "Supabase Postgres with row level security, Stripe subscriptions with a free trial, and a morning agenda email sent by Vercel Cron.",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "Leaflet", "openrouteservice", "Stripe", "Resend", "Jest"],
    live: "https://routemaster.vishallkumar.com",
    repo: "https://github.com/VISHALLkandharee/Route-Master",
    shot: routemasterShot,
    shotAlt: "Routemaster's landing page: \"Fill your calendar. Then your route.\" with rebook, repeat and route features.",
  },
  {
    slug: "saas-pulse",
    name: "SaaS Pulse",
    kind: "Live metrics dashboard for SaaS founders",
    summary:
      "A dashboard for founders that takes in business events through an API and turns them into MRR, churn and a live activity feed.",
    highlights: [
      "An ingestion API authenticated with per-account API keys, with usage counted in Redis and checked against the account's plan.",
      "Redis sits in front of Postgres for hot reads, and the API falls back to the database when Redis is unavailable.",
      "Socket.io pushes new events to the dashboard as they arrive. Sign-in uses JWT or GitHub OAuth, with role-based access.",
    ],
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Redis", "Socket.io", "Stripe", "Recharts"],
    live: "https://saas-pulse.vishallkumar.com",
    repo: "https://github.com/VISHALLkandharee/Saas-Pulse-",
    shot: saaspulseShot,
    shotAlt: "SaaS Pulse's landing page on a dark background: \"Track your startup's heartbeat in real-time.\"",
  },
];

export type SmallProject = {
  name: string;
  summary: string;
  stack: string;
  live?: string;
  repo: string;
};

export const smallerProjects: SmallProject[] = [
  {
    name: "InvestTrack",
    summary: "Investment portfolio tracker with Google and GitHub sign-in and live market data.",
    stack: "Next.js, NextAuth, Prisma, PostgreSQL",
    live: "https://investment-tracker-next-app.vercel.app",
    repo: "https://github.com/VISHALLkandharee/Investment-Tracker-next-app",
  },
  {
    name: "Room Finder",
    summary: "Rental marketplace where landlords post rooms and tenants search by area and price.",
    stack: "React, Vite, Supabase, Cloudinary",
    live: "https://room-finder-chi.vercel.app",
    repo: "https://github.com/VISHALLkandharee/Room-Finder",
  },
  {
    name: "Habit Tracker",
    summary: "Habit tracking app for iOS and Android with streaks and its own API.",
    stack: "React Native, Node.js, MongoDB",
    repo: "https://github.com/VISHALLkandharee/Habit-Tracker-Mobile-app",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const hostOf = (url: string) => new URL(url).host;

/** The project's kind for use mid-sentence: "Team task manager" becomes "team task manager", "SaaS" stays "SaaS". */
export const kindInSentence = (project: Project) => project.kind.charAt(0).toLowerCase() + project.kind.slice(1);
