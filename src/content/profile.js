import { mercor } from "./mercor.js";
export const github = "https://github.com/IvanTran-2001";
export const linkedin = "https://www.linkedin.com/in/ivan-tran-dev";
export const email = "mystoganx2001@gmail.com";
export const resume = "Ivan-Tran-Resume.pdf";
export const appStore =
  "https://apps.apple.com/au/app/friendchise/id6797785868";
export const live = "https://friendchise.app/";
export const friendchiseRepo = github + "/FriendChise";
export const repoStats = [
  ["33", "GitHub contributors", "contributors"],
  ["21", "GitHub stars", "stars"],
  ["100+", "Pull requests reviewed"],
];
export const experience = [
  {
    name: "Walker’s Doughnuts — Moonee Ponds",
    id: "walkers",
    role: "FriendChise creator · Web and iOS",
    text: "I built FriendChise during paid shifts, with the store covering subscription costs. I designed the API and database, wrote most of the code and reviewed contributions from other developers.",
    links: [
      [
        "How I simplified contributor docs",
        "projects/friendchise-lessons-challenges.html#documentation",
      ],
    ],
  },
  mercor,
  {
    name: "ECHT Apparel",
    id: "echt",
    role: "Warehouse team · Inventory",
    text: "I pitched a simpler stock report to the warehouse owner. I worked with inventory managers to define the rules, wrote examples for the vendor’s developer and checked the results after launch.",
    links: [
      [
        "How I tracked down missing stock rows",
        "projects/echt-warehouse.html#issues-encountered",
      ],
    ],
  },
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
    "Web and iOS projects by Ivan Tran, including FriendChise at Walker’s Doughnuts in Moonee Ponds, warehouse operations at ECHT and open-source contributions.",
  location: "Melbourne, Australia · Available full-time",
  bio: 'I’m Ivan. I like building tools for the people I work with. At Walker’s Doughnuts in Moonee Ponds, I pitched and built <a href="#project-friendchise">FriendChise</a> so staff could find recipes and check tasks on the web or an iPhone.',
  stack: "TypeScript · React · Next.js · PostgreSQL",
  currentProject: {
    title: "Currently on my desk",
    updated: "2027-01",
    name: "DoSomething",
    repo: github + "/DoSomething",
    story:
      "I’m building a React Native app to help you pick something to do from the ideas you’ve saved.",
    progress:
      "The prototype collects notes and links for one session. I’m planning local storage first, then AI suggestions based on your free time, budget and location.",
  },
  personalNote: {
    title: "Clash of Clans",
    rank: "#128 worldwide",
    label: "Legacy all-time best",
    image: "media/about/clash-rank.png",
    story:
      "I spent 18 months chasing #1 in Australia. I tried different attacks across several accounts, coached other players and made it to #2.",
  },
  about: [
    "At uni, some friends and I built a village generator. We kept adding to it after we’d met the assignment requirements. That’s still my favourite part of building something with a team. Someone has an idea and suddenly everyone wants to try it.",
    'I’ve solved <strong>200+ LeetCode problems</strong>. If you like puzzles too, try <a href="#workshop">connecting the screens on my workbench</a>.',
  ],
  skills:
    "I work mainly in <strong>TypeScript</strong>, with React and Next.js for the web, React Native and Expo for iOS, and Node.js and PostgreSQL on the backend. I test with Vitest and Playwright.",
};
