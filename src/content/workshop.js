const repo = "https://github.com/IvanTran-2001/TouchDesk";
const version = "0.36";
const packageUrl = `${repo}/releases/download/v${version}/TouchDesk-${version}-macOS-universal`;
const source = ["GitHub", repo, "github"];
const release = `${repo}/releases/tag/v${version}`;

export const workshop = {
  touch:
    "I keep my code on my MacBook and iOS Simulator on a touchscreen beside it. I made TouchDesk so I could scroll through my app with a finger and switch Mac desktops with a multi-finger swipe.",
  links: [
    ["Project notes", "projects/touchdesk.html", "book"],
    source,
    [`Downloads ${version}`, release, "download"],
  ],
};

export const touchdesk = {
  title: "TouchDesk",
  category: "macOS · Swift · IOKit",
  illustration: "simulator",
  anchor: "project-touchdesk",
  thumbnail: "projects/touchdesk.png",
  folderAnchor: "folder-touchdesk",
  preview: "Multi-touch on macOS and direct taps and swipes in iOS Simulator.",
  summary: workshop.touch,
  links: [
    source,
    [`Mac download ${version} (ZIP)`, packageUrl + ".zip", "download"],
    [`Mac installer ${version} (PKG)`, packageUrl + ".pkg", "download"],
    ["Release notes and checksums", release],
  ],
  sections: [
    [
      "overview",
      "Why I made it",
      "It took four quick taps to double-tap a button. On my MacBook, my portable touchscreen acted like a single mouse pointer. In iOS Simulator, even a single tap took two taps. To drag a list, I had to hold my finger still for at least a second before moving it.\nI could have paid for a third-party driver. I wanted to choose my own gestures and tune how they felt, so I made TouchDesk.",
    ],
    [
      "gestures",
      "One screen, two ways to use it",
      "<span id='cursor'></span>Now I tap once to select a button and twice to double-tap. When I scroll a list, it follows my finger straight away. My mouse stays over my code on the MacBook.\nAdding another finger switches to Mac gestures. I can swipe between desktops, pinch with five fingers to open Mission Control and adjust how far a page glides after a swipe. <span id='test'></span>I’d still use a real iPhone to test multi-touch inside an app.",
    ],
    [
      "install",
      "My setup",
      "<span id='coordinates'></span>I use a 15.6-inch MagicRaven with a USB connection for touch. The macOS 14+ preview hasn’t been notarised by Apple. The GitHub README covers compatibility, permissions and setup.",
    ],
  ],
};
