import { github, linkedin, email } from "./profile.js";
import { mercor, total, active, recognition } from "./mercor.js";
const site = "https://ivantran-2001.github.io/";
export const resumeData = {
  location: "Melbourne, Australia | Australian citizen",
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
          role: "Software Development & Store Operations",
          date: "Feb 2026 – Aug 2026",
          url: site + "projects/friendchise.html",
          points: [
            "Pitched and built FriendChise during paid shifts for the Moonee Ponds store. Linked tasks to recipes and added a calculator to scale ingredient quantities.",
            "Designed a multi-tenant Node.js API and PostgreSQL database for the Next.js and React Native apps, with server-side access checks for each store.",
            "Published the iOS app on the App Store. Redesigned Scan-to-Task so staff could compare and merge duplicate AI-generated drafts from overlapping photos.",
            "Reviewed 100+ pull requests and set up GitHub Actions to run 440+ tests. Simplified documentation for contributors by generating pages and navigation from Markdown files.",
          ],
        },
        {
          name: "ECHT Apparel",
          role: "Warehouse Team Member (inventory project)",
          date: "Dec 2023",
          url: site + "projects/echt-warehouse.html",
          points: [
            "Proposed combining three stock reports into one list. Worked with inventory managers and the software vendor to define replenishment rules and verify the results.",
            "Traced missing rows to a shared date, helping the vendor find a fault. One operator could now handle a two-person process. The report was still in use when I left about six months later.",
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
            `Ranked in the ${recognition.rank} of Mercor’s ${recognition.group} in ${recognition.year}.`,
            `Evaluated AI responses for accuracy and clarity across ${total} projects, including ${active} currently active.`,
          ],
          url: site + "#mercor",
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
