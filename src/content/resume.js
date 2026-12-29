import { github, linkedin, email } from "./profile.js";
import { mercor, total, active } from "./mercor.js";
const site = "https://ivantran-2001.github.io/";
export const resumeData = {
  contact: [
    [email, "mailto:" + email],
    ["ivantran-2001.github.io", site],
    [github.replace("https://", ""), github],
    [linkedin.replace("https://www.", ""), linkedin],
  ],
  sections: [
    {
      title: "Work experience",
      items: [
        {
          name: "Walker’s Doughnuts",
          role: "Freelance Full-Stack Engineer",
          date: "Feb 2026 – Aug 2026",
          url: site + "projects/friendchise.html",
          points: [
            "Built FriendChise, a web and iOS app used daily by six staff at one store. Moved 30+ paper processes online, including recipes, shift tasks and procedures.",
            "Built the web app with Next.js and TypeScript. Enforced role-based access control in the Node.js API to keep each store’s data separate.",
            "Published the React Native app on the App Store. Staff can photograph a checklist or upload a PDF, then correct the suggested tasks before saving them.",
            "Reviewed 100+ pull requests and set up GitHub Actions to run 440+ automated tests. I continue to maintain the app.",
          ],
        },
        {
          name: "ECHT Apparel",
          role: "Warehouse Inventory Systems Consultant",
          date: "Dec 2023",
          url: site + "projects/echt-warehouse.html",
          points: [
            "Mapped three inventory reports into one replenishment view. Wrote the calculation and filtering rules for the vendor’s developer and checked the live results.",
            "Reduced a two-person process to one operator. Staff could retrieve items an estimated 60–80% faster.",
          ],
        },
      ],
    },
    {
      title: "Additional experience",
      items: [
        {
          name: "Mercor",
          role: mercor.role,
          date: "Aug 2026 – Present",
          points: [
            `Evaluated AI responses for accuracy and clarity across ${total} projects, including ${active} currently active.`,
            "Completed four Mercor courses on AI agents, model behaviour, human feedback and safety.",
          ],
          url: site + "#credentials",
        },
      ],
    },
    {
      title: "Selected projects",
      items: [
        {
          name: "DevTasks",
          role: "Open-source contributor",
          date: "Jun 2026",
          url: site + "#open-source",
          points: [
            "Added favourites and persistent sidebar navigation in two merged pull requests.",
          ],
        },
        {
          name: "QA Wolf",
          role: "Technical assessment",
          date: "Jan 2026",
          url: site + "projects/QA-Wolf-Take-Home.html",
          points: [
            "Reached the paid final stage with a Playwright test that checks the order of the 100 newest Hacker News stories across page boundaries.",
          ],
        },
      ],
    },
    {
      title: "Technical skills",
      lines: [
        "Languages and UI: TypeScript, JavaScript, React, Next.js, React Native, Expo, Tailwind CSS",
        "Backend and data: Node.js, REST APIs, tRPC, SQL, PostgreSQL, Prisma, MongoDB, Redis",
        "Testing and delivery: Playwright, Vitest, Jest, GitHub Actions, Docker, Vercel, Sentry",
      ],
    },
    {
      title: "Education",
      lines: ["RMIT University | Computer Science studies | 2025"],
    },
  ],
};
