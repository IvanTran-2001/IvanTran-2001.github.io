import { destination } from "../components/destination.js";
import { mercor } from "./mercor.js";
export const github = "https://github.com/IvanTran-2001";
export const linkedin = "https://www.linkedin.com/in/ivan-tran-dev";
export const email = "mystoganx2001@gmail.com";
export const resume = "Ivan-Tran-Resume.pdf";
export const appStore =
  "https://apps.apple.com/au/app/friendchise/id6797785868";
export const live = "https://friendchise.app/";
export const pilot = [
  ["30+", "paper processes replaced"],
  ["40+", "unique pilot users"],
  ["300+", "QR menu scans in one month"],
];
export const experience = [
  mercor,
  {
    name: "DevTasks",
    id: "open-source",
    role: "Open source · 2 merged pull requests",
    text: "I added a favourites list for developer tools and made the sidebar remember the active section when someone reloads the page.",
    links: [
      ["Favourites #274", "https://github.com/shamilahmdt/devtasks/pull/274"],
      ["Navigation #226", "https://github.com/shamilahmdt/devtasks/pull/226"],
    ],
  },
];

export const intro = {
  title: "Ivan Tran — Full-stack engineer in Melbourne",
  description:
    "Web and iOS projects by Ivan Tran, including FriendChise at Walker’s Doughnuts, warehouse operations at ECHT and open-source contributions.",
  location: "Melbourne, Australia · Open to work",
  bio: 'I’m Ivan. I can’t leave a <a href="#workshop">puzzle</a> alone. At Walker’s Doughnuts, it was how to keep recipes up to date across shifts. I built <a href="#project-friendchise">FriendChise</a>, a web and iPhone app that six staff use daily.',
  stack: "TypeScript · React · Next.js · PostgreSQL",
  about: [
    "I’m competitive. I once ranked <strong>#2 in Australia</strong> and <strong>#128 worldwide</strong> in Clash of Clans. I’ve solved <strong>200+ LeetCode problems</strong>, and the ones I remember are the ones I had to come back to.",
    `My favourite puzzle at work was a set of <a ${destination("projects/echt-warehouse.html#issues-encountered")}>missing warehouse items</a>. I couldn’t see the software vendor’s code, but I could compare the old and new reports. Every missing row had the same date. That gave the developer the clue they needed.`,
  ],
  skills:
    "I work mainly in <strong>TypeScript</strong>, with React and Next.js for the web, React Native and Expo for iOS, and Node.js and PostgreSQL on the backend. I test with Vitest and Playwright.",
};
