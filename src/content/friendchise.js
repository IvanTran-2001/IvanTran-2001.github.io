import { github, live, appStore, pilot } from "./profile.js";
export const friendchise = {
  title: "FriendChise",
  category: "Web &amp; iOS · Founder &amp; developer",
  preview:
    "When a recipe changed, an old copy could still be sitting in the kitchen. I linked instructions directly to each task so anyone starting a shift could find the latest version and ask a question there.",
  summary:
    "I built FriendChise for the team at Walker’s Doughnuts. Six staff use it daily at one store to look up recipes, check the roster and see what needs doing.",
  links: [
    ["Live site", live, "globe"],
    ["GitHub", github + "/FriendChise"],
    ["Documentation", live + "doc"],
    ["iOS app", "friendchise-mobile.html"],
    [
      "Figma",
      "https://www.figma.com/design/Zrdvvw3lTPOGiBOwZR2ZaR/FriendChise-V2?node-id=0-1",
    ],
  ],
  metrics: pilot,
  sections: [
    [
      "overview",
      "The shift handover",
      "At the shop, experienced staff knew how to prep for a rush, but that knowledge was hard to pass on. If a recipe changed, an older copy could still be sitting in the kitchen. I wanted anyone starting a shift to find the current instructions without having to track down a manager.",
    ],
    [
      "role",
      "What I built",
      "I started the project, designed the interface and built the web app, database and API. I maintain the deployment and have reviewed over 100 pull requests. I also built the iOS app against the same backend.",
    ],
    [
      "product",
      "A task with instructions",
      "A manager can attach instructions to a task. Staff can ask a question there, so the next person who gets the same task can read the answer. Version history lets the team check what changed in a recipe.",
      ["friendchise/task.mp4", "Creating and managing tasks in FriendChise."],
    ],
    [
      "engineering",
      "Overlapping shifts",
      "A busy day could put five cards in the same time slot. I grouped overlapping entries so staff could read the week at a glance and still open a group to edit a single task.",
      [
        "friendchise/timetable.mp4",
        "The weekly timetable and its scheduling controls.",
      ],
    ],
    [
      "architecture",
      "Keeping stores separate",
      "The pilot runs at one shop. I designed the backend so other stores could share the software while keeping their rosters and tasks separate. The server checks the user’s membership and permissions for the selected organisation before it reads or changes data.",
      [
        "friendchise/backend.svg",
        "How a request moves through the FriendChise backend.",
      ],
    ],
    [
      "testing",
      "Testing changes",
      "I use Vitest for individual rules and Playwright for workflows that cross several screens. The project has over 440 automated tests. GitHub Actions runs checks on pull requests, including changes from outside contributors.",
    ],
    [
      "impact",
      "What changed",
      "The store moved more than 30 paper processes online. Staff can check the latest instructions during a shift and customers can scan a QR code to see the menu. The pilot user count above is cumulative. It doesn’t represent daily active staff.",
    ],
    [
      "tech",
      "Tools",
      "I built the web interface with Next.js and TypeScript. The API uses tRPC, and Prisma connects it to PostgreSQL. I deploy on Vercel and use Sentry to investigate errors.",
    ],
  ],
};
export const mobile = {
  title: "FriendChise for iOS",
  preview:
    "On iPhone, staff can photograph a checklist, review the tasks the app suggests and save them.",
  category: "React Native · Expo · TypeScript",
  anchor: "project-friendchise-mobile",
  summary:
    "I built the iPhone app so staff could check a task or turn a paper checklist into a draft without leaving the kitchen.",
  links: [
    ["App Store", appStore],
    ["GitHub", github + "/friendchise-mobile-app"],
    ["Web case study", "friendchise.html"],
  ],
  sections: [
    [
      "overview",
      "Designing for a shift",
      "The web dashboard gives managers a view of the whole store. On a phone, a staff member usually needs one answer quickly. I put task search and instructions within reach and left the larger planning views on the web.",
    ],
    [
      "workflows",
      "From paper to a draft",
      "Staff take a photo or choose a PDF. The app sends it for AI processing, then shows the suggested task details. A person can check the wording, correct mistakes and decide what to save.",
      [
        "friendchise/tasks.png friendchise/upload.png friendchise/draft.png",
        "Task list, document selection and editable task draft.",
      ],
    ],
    [
      "architecture",
      "One backend",
      "The web app uses a session. The mobile app sends a token after sign-in. The server resolves both to the same user and store membership, so a manager’s permissions stay consistent across devices.",
      [
        "friendchise/mobile.svg",
        "How the app retrieves tasks through the shared API.",
      ],
    ],
    [
      "engineering",
      "A late sign-in response",
      "If someone started a second sign-in, the first attempt could finish late and overwrite the newer session. I gave each attempt an ID so the app only accepts the current response. I also use the expiry time the server sends to clear the session on the device.",
    ],
    [
      "stack",
      "Keeping tasks current",
      "TanStack Query caches server data and refreshes stale results when the phone reconnects. I keep temporary interactions, like text in a search field, on the screen that owns them.",
    ],
    [
      "impact",
      "What staff can do",
      "Staff can turn an existing checklist into a set of tasks without retyping each line. The review step matters because a misread quantity or instruction can change how someone prepares an order.",
      ["friendchise/scan.svg", "From camera capture to a reviewed task."],
    ],
    [
      "role",
      "My role",
      "I built the app in React Native and Expo, connected it to the existing API and published it on the App Store.",
    ],
  ],
};
export const lessons = {
  title: "Building FriendChise",
  category: "Engineering notes",
  summary:
    "Three things I had to rethink as I watched people use the product on shift.",
  links: [
    ["Web case study", "friendchise.html"],
    ["iOS case study", "friendchise-mobile.html"],
  ],
  sections: [
    [
      "summary",
      "Starting smaller",
      "I spent a lot of time polishing the desktop experience before I knew which features staff would use every day. If I started again, I’d put task and recipe lookup on a phone first.",
    ],
    [
      "state",
      "An outdated sidebar",
      "A sidebar showed a snapshot of the items in a group. When someone changed a task, the timetable updated but the open sidebar could still show the old version. My first fix reopened the sidebar with fresh content. I later gave the view a way to refresh in place.",
    ],
    [
      "timetable",
      "Editing a group",
      "Grouping overlapping entries made the timetable easier to read. It also introduced a second problem. Moving one entry could change the group while someone was looking at it. The sidebar needed to reflect the new membership immediately.",
    ],
    [
      "hierarchy",
      "Sharing across stores",
      "I used a parent organisation ID to link stores to a franchise. A store can inherit shared material, like a procedure or logo, while its local schedule stays under its own control.",
    ],
    [
      "feedback",
      "Listening to staff",
      "One person asked for a camera to count doughnuts. The problem was keeping stock counts up to date. That conversation taught me to ask how often a count goes wrong and what it costs before deciding whether computer vision is worth building.",
    ],
    [
      "scope",
      "Choosing what to ship",
      "A request for fairer task assignments turned out to be partly about training. Some people kept getting the same jobs because only they knew the steps. Putting instructions beside the task was a useful first step.",
    ],
    [
      "lessons",
      "What I’d do next time",
      "I’d watch a new starter try to find one recipe on a busy shift. That would tell me more about the navigation than another round of desktop mockups.",
    ],
  ],
};
