import {
  github,
  live,
  appStore,
  repoStats,
  friendchiseRepo,
} from "./profile.js";
export const friendchise = {
  title: "FriendChise",
  category: "Web &amp; iOS · Creator &amp; maintainer",
  preview:
    "When I added checklist scanning, a folder of overlapping photos could flood the task list with duplicates. I borrowed an idea from Git so staff could compare possible matches and choose what to merge.",
  summary:
    "I pitched and built FriendChise for the team at one Walker’s Doughnuts store in Moonee Ponds. On the web or an iPhone, staff can find recipes, scale ingredients and check shift tasks.",
  links: [
    ["Live site", live, "globe"],
    ["GitHub", friendchiseRepo],
    ["Engineering notes", "friendchise-lessons-challenges.html#documentation"],
    ["Documentation", live + "doc"],
    ["iOS app", "friendchise-mobile.html"],
    [
      "Figma",
      "https://www.figma.com/design/Zrdvvw3lTPOGiBOwZR2ZaR/FriendChise-V2?node-id=0-1",
    ],
  ],
  metrics: repoStats,
  sections: [
    [
      "overview",
      "The shift handover",
      "On shift, I saw how much we relied on paper recipes, calculators and whoever knew the steps by heart. I proposed putting the instructions where people checked their tasks. The store covered subscription costs and gave me time during shifts to build it.",
    ],
    [
      "role",
      "What I built",
      "I designed the database and API, built most of the web app and connected the iOS app to the same backend. This was my first time building a full-stack product from scratch.\nI ask contributors to explain their approach before they start coding. Sometimes they spot a simpler solution than the one I had in mind. I’ve reviewed over 100 pull requests.",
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
      "duplicates",
      "When a folder of photos creates duplicate tasks",
      "My first version of Scan-to-Task worked well enough for a single checklist. Then I tried folders full of photos that covered the same jobs. The app filled the task list with near-duplicates.\nI borrowed an idea from Git’s merge conflicts. The app groups possible matches so staff can compare the drafts, choose which ones belong together and review the merged result before saving.\nTo keep AI costs predictable, I score potential matches first. Each draft gets up to three close matches for the model to check. A batch has a budget of 60 checks, with at most three running at once.\nThe hardest part was deciding when to interrupt someone. Flag too many matches and reviewing them becomes another chore. Miss one and the duplicate slips through. If I rebuilt it, I’d start by testing which decisions actually need a person’s attention.",
    ],
    [
      "architecture",
      "Keeping stores separate",
      "The rollout was limited to Moonee Ponds. I designed the backend to support additional stores while keeping their rosters and tasks separate. The server checks the user’s membership and permissions for the selected organisation before it reads or changes data.",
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
      "Staff can open a task, find the recipe and adjust ingredient quantities without a separate calculator. Customers can scan a QR code for the menu. When an experienced teammate is away, their instructions are still there.",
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
    "What I changed after staff tried the app and other developers started contributing.",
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
      "Staff told me the interface was hard to follow. I simplified the steps and built an interactive tour so people could try each action on the screen where they’d actually use it.",
    ],
    [
      "scope",
      "Choosing what to ship",
      "A request for fairer task assignments turned out to be partly about training. Some people kept getting the same jobs because only they knew the steps. Putting instructions beside the task was a useful first step.",
    ],
    [
      "documentation",
      "One Markdown file per page",
      "Updating the docs was awkward for new contributors. I wanted a change to the instructions to be as simple as editing a Markdown file. I rewrote the docs system so the folder structure determines the URL and the site builds the navigation from those files. Contributors and coding assistants can read the same instructions in the repository.",
    ],
    [
      "review",
      "How I review AI-assisted changes",
      "I use AI to explore designs, draft code and suggest tests. I read the changes myself, including contributor pull requests, and use CodeRabbit for another review. When something breaks, I compare the inputs and outputs and look for what the failing cases have in common.",
    ],
    [
      "lessons",
      "What I’d do next time",
      "I’d watch a new starter try to find one recipe on a busy shift. That would tell me more about the navigation than another round of desktop mockups.",
    ],
  ],
};
