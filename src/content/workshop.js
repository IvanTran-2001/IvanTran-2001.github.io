const repo = "https://github.com/IvanTran-2001/TouchDesk";
const version = "0.36";
const packageUrl = `${repo}/releases/download/v${version}/TouchDesk-${version}-macOS-universal`;
const source = ["GitHub", repo, "github"];
const release = `${repo}/releases/tag/v${version}`;

export const workshop = {
  touch:
    "My Mac treated my touchscreen like a single pointer. With TouchDesk, I can use multi-finger gestures on the desktop and swipe through an app in iOS Simulator like I would on my phone.",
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
      "Testing with real touch",
      "I wanted to see how scrolling a list or holding down a button felt under my finger. With the Simulator on my second screen, I can try a gesture and go straight back to editing code on my laptop.\nTouchDesk 0.36 also lets me tap the Device Hub toolbar. A little finger movement still counts as a tap.",
    ],
    [
      "install",
      "Before you install",
      "My setup uses a 15.6-inch MagicRaven. The monitor needs a USB data connection for touch as well as a video signal. Other USB touchscreens may work if they report finger contact and position.\nThe app targets macOS 14 or later on Apple silicon and Intel. Both downloads contain the same app. This preview hasn’t been notarised by Apple, so macOS may block it. You can also build it from the source on GitHub.\nTouchDesk uses Input Monitoring to read touch events and Accessibility to send clicks and gestures. Select your external display in the app before enabling touch control.",
    ],
    [
      "coordinates",
      "Setting up the second screen",
      "I use a 15.6-inch monitor next to my MacBook. The display arrangement in macOS matters because a touch needs to land on the right screen, even when the monitor is rotated.",
    ],
    [
      "gestures",
      "Gestures to try",
      "On the Mac desktop, I can pinch to zoom and swipe with multiple fingers. In Simulator, one finger presses as soon as it touches the screen. I can drag, double-tap or hold, then lift to release. A second finger switches back to desktop gestures, so native iPhone multi-touch needs separate testing.",
    ],
    [
      "cursor",
      "Keeping my place",
      "The tricky case is moving the mouse during a tap. I want the pointer to follow my mouse instead of jumping back to where it was before I touched the screen.",
    ],
    [
      "test",
      "What the tests cover",
      "The project includes automated checks for rotated displays, swipe direction and flick timing. How natural a drag feels is something I judge on the touchscreen itself.",
    ],
  ],
};
