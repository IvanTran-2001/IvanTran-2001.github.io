const repo = "https://github.com/IvanTran-2001/TouchDesk";
const version = "0.34";
const packageUrl = `${repo}/releases/download/v${version}/TouchDesk-${version}-macOS-universal`;
const source = [
  "0.36 source",
  repo + "/tree/d5112fbc5e9dfea2fc670d9891aa1649dc27d24b",
  "github",
];
const release = `${repo}/releases/tag/v${version}`;

export const workshop = {
  touch:
    "I built TouchDesk so I could test my iOS app with my fingers while keeping my mouse on my MacBook. In the 0.36 development build, I can tap, drag and hold directly in the iPhone Simulator on an external touchscreen.",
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
      "When I drag a list in the Simulator, I want it to follow my finger from the moment I touch the glass. TouchDesk sends a press on contact, moves it with my finger and releases it when I lift. The Simulator handles long presses and double taps.\nThe Device Hub toolbar needed a different rule. My finger can drift a little even when I mean to tap. I let it move up to 12 points before the tap is cancelled, then activate the button on release.",
    ],
    [
      "install",
      "Before you install",
      "The Simulator controls are in the 0.36 source build. The 0.34 downloads are for general touchscreen use.\nI built TouchDesk around a 15.6-inch MagicRaven. The monitor needs a USB data connection for touch as well as a video signal. Other USB touchscreens may work if they report finger contact and position.\nThe app targets macOS 14 or later on Apple silicon and Intel. I built it on macOS 27.4. Both downloads contain the same app. This preview hasn’t been notarised by Apple, so macOS may block it. You can also build it from the source on GitHub.\nTouchDesk uses Input Monitoring to read touch events and Accessibility to send clicks and gestures. Select your external display in the app before enabling touch control.",
    ],
    [
      "coordinates",
      "Which screen did I touch?",
      "A touchscreen reports a position on its own panel. My Mac needs a position on the whole desktop. I apply calibration, rotate the point and add the screen’s offset. A monitor to the left of my laptop can have negative desktop coordinates.",
    ],
    [
      "gestures",
      "When a swipe loses a finger",
      "If I track the average position of four fingers, lifting one can make the group appear to jump. I now match each finger to its starting position by ID. That lets the app recognise the swipe even if one finger lifts early.",
    ],
    [
      "cursor",
      "What if I move the mouse halfway through?",
      "Saving the cursor position before a tap and restoring it afterwards sounds easy. If I move the mouse while my other hand is on the touchscreen, restoring the old position would undo that movement. That’s the case I keep coming back to when testing on my desk.",
    ],
    [
      "test",
      "Testing without a second screen",
      "The controller can split one touch across two USB reports when more than five fingers are down. I wrote a test that feeds the decoder both reports and checks that it waits for the second one. Other tests cover rotated screens, swipe direction, flick timing and invalid settings. They run against the same Swift code the app uses.",
    ],
  ],
};
