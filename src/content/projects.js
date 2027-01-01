import { friendchise, mobile, lessons } from "./friendchise.js";
import { touchdesk } from "./workshop.js";
import { github } from "./profile.js";
const demo = (id) => ["Watch demo", "https://www.loom.com/share/" + id];
const repo = (name) => ["GitHub", github + "/" + name];
export const projects = {
  friendchise,
  "friendchise-mobile": mobile,
  "friendchise-lessons-challenges": lessons,
  "echt-warehouse": {
    title: "ECHT warehouse",
    category: "Workflow design · Data analysis",
    anchor: "project-echt",
    visual: "stock",
    summary:
      "While guiding forklift drivers, I had to compare three stock reports for every move. I proposed one list that a single operator could use.",
    links: [
      ["Technical report (PDF)", "report.pdf"],
      ["ECHT", "https://echt.com.au/"],
    ],
    sections: [
      [
        "overview",
        "Three reports for one decision",
        "To work out what to move, one person checked stock across three screens while another operated the forklift. New staff had to learn which numbers to compare before they could work independently.",
      ],
      [
        "role",
        "My role",
        "I worked across picking, packing and stock movement. I pitched the idea to the warehouse owner, then worked directly with inventory managers and the software vendor. I turned their requirements into calculation rules and examples. The vendor’s developer built the report, and I checked the results.",
      ],
      [
        "problem",
        "The Christmas deadline",
        "We had about a week to agree on the rules and check the new list before the Christmas rush. An empty picking location could delay orders, so I kept the report focused on what still needed moving.",
      ],
      [
        "spec",
        "The calculation",
        "Stock already moved into a picking location should reduce the quantity still required. For example, if a location needs 12 units and 8 have arrived, show 4. When the balance reaches zero or below, hide the row.",
      ],
      [
        "issues-encountered",
        "Tracking missing items",
        "After launch, some items appeared on the old report but disappeared from the new one. I couldn’t inspect the vendor’s code, so I compared the reports and found that the missing rows shared a date. I flagged a possible refresh issue. The developer used that clue to identify the fault.",
      ],
      [
        "impact-outcomes",
        "What changed",
        "One operator could handle work that previously took two people. I checked database records for several weeks and noticed fewer errors and complaints. The team was still using the report when I left about six months later.",
      ],
      [
        "proof",
        "Rollout",
        "The report went live on 11 December 2023. I checked the output against the original reports and helped staff move to the new process. The technical report includes the field mappings, examples and validation steps.",
      ],
    ],
  },
  "QA-Wolf-Take-Home": {
    title: "Hacker News validator",
    category: "QA Wolf · Playwright · Node.js",
    anchor: "project-qa-wolf",
    visual: "order",
    summary:
      "I wrote a Playwright test that checks the order of the 100 newest Hacker News stories. The project took me to QA Wolf’s paid final assessment.",
    links: [
      demo("d3b55a224db6491ab0369a05233862a7"),
      repo("qa-wolf-hacker-news-validator"),
    ],
    sections: [
      [
        "overview",
        "Checking the order",
        "The question sounds simple until two stories both say “5 minutes ago”. That label alone can’t tell you which came first. A reliable check needs the underlying time for each story.",
      ],
      [
        "tech",
        "What can go wrong",
        "I used Playwright and Node.js to follow the list across pages, wait for each response and report failed checks. A story can be out of order even when every page looks right on its own. The last story on one page needs to be checked against the first story on the next.",
      ],
      [
        "demo",
        "Walkthrough",
        "The recording linked above shows the take-home project. The repository contains the code and instructions for running it locally.",
      ],
      [
        "experience",
        "The final assessment",
        "After discussing my submission in an interview, I moved on to four timed tasks in QA Wolf’s sandbox. I had three hours to complete them.",
      ],
      [
        "proof",
        "What I learned",
        "I spent too long investigating on my own while the team had useful context. Now, when I get stuck, I share what I expected, what I saw and what I’ve already tried.",
      ],
    ],
  },
  touchdesk,
  "mern-thinkboard": {
    title: "ThinkBoard",
    category: "MongoDB · Express · React · Node.js",
    thumbnail: "projects/thinkboard.png",
    preview: "Private notes with React and Express.",
    anchor: "project-thinkboard",
    summary:
      "I built a notes app to practise keeping each person’s notes private across a React interface and an Express API.",
    links: [
      repo("MERN-Thinkboard"),
      demo("3b74959b6c4c43429d404a129b769081"),
      ["Live app", "https://mern-thinkboard-qsrl.onrender.com"],
    ],
    sections: [
      [
        "overview",
        "Personal notes",
        "Users sign in to create, edit and delete notes. The main design question was where to check who owns a note.",
      ],
      [
        "features",
        "Ownership checks",
        "The API checks ownership when reading or changing notes. Even if someone supplies a different note ID, the server still checks it against the signed-in user.",
      ],
      [
        "architecture",
        "Request flow",
        "The React client sends requests through Axios. Express middleware checks authentication before the route handler runs. Mongoose validates the data before saving it.",
      ],
      [
        "tech",
        "Storage and limits",
        "I used MongoDB Atlas for notes, bcrypt for password hashing and Upstash Redis to rate-limit requests.",
      ],
      [
        "demo",
        "The interface",
        "The notes view keeps saved entries together so users can pick one to edit.",
        ["projects/thinkboard.png", "ThinkBoard notes interface."],
      ],
    ],
  },
  "multitenant-ecommerce": {
    title: "Multi-tenant storefront",
    category: "Next.js · Payload CMS · tRPC",
    thumbnail: "projects/storefront.png",
    preview: "A Next.js tutorial on keeping sellers’ catalogues separate.",
    anchor: "project-multitenant",
    summary:
      "A tutorial project in progress. I’m exploring how several sellers can share an app while each manages their own products.",
    links: [
      repo("multitenant-ecommerce"),
      demo("00a62fe246f9453ba770e8f43ac52696"),
    ],
    sections: [
      [
        "overview",
        "One app, several sellers",
        "A seller should be able to edit their own catalogue. A platform administrator needs a broader view across stores.",
      ],
      [
        "features",
        "Access rules",
        "I used collection access rules to limit the records a seller can see and change.",
      ],
      [
        "architecture",
        "How the pieces fit",
        "Next.js renders the storefront and Payload provides the admin interface. tRPC connects the storefront to server procedures.",
      ],
      [
        "tech",
        "What I practised",
        "This project gave me practice modelling seller relationships in MongoDB and working with TypeScript across the client and server.",
      ],
      [
        "demo",
        "Storefront preview",
        "The walkthrough shows the current build.",
        ["projects/storefront.png", "Storefront in the tutorial project."],
      ],
      [
        "learned",
        "The lesson",
        "A hidden edit button only changes the interface. The server has to make its own decision about every write.",
      ],
    ],
  },
  vendingmachine: {
    title: "Vending machine",
    category: "C++14 · Data structures",
    thumbnail: "projects/vending.png",
    preview: "A C++ simulator that saves stock between sessions.",
    anchor: "project-vending-machine",
    summary:
      "I built a console vending machine with custom linked lists, file storage and manual memory management.",
    links: [repo("vending-machine-simulator")],
    sections: [
      [
        "overview",
        "Buying a pastry",
        "The simulator displays products, accepts coins and handles change. It saves the stock and coin counts to files between sessions.",
        ["projects/vending.png", "Console interface for the vending machine."],
      ],
      [
        "data-structures",
        "Writing the lists",
        "I implemented singly and doubly linked lists without standard library containers. That meant handling empty lists, removing nodes and freeing memory myself.",
      ],
      [
        "features",
        "Handling input",
        "The machine checks user input and file contents before updating its state. It supports eight coin denominations.",
      ],
      [
        "architecture",
        "Separating commands",
        "I split actions into eight command classes so the menu could dispatch a request without containing all of the purchase and stock logic.",
      ],
      [
        "testing",
        "Checking memory",
        "I ran the simulator through at least 16 test suites and checked for memory leaks with Valgrind.",
      ],
    ],
  },
};
