const repo = "https://github.com/IvanTran-2001/TouchDesk";
const version = "0.34";
const packageUrl = `${repo}/releases/download/v${version}/TouchDesk-${version}-macOS-universal`;
const source = ["GitHub", repo, "github"];
const release = `${repo}/releases/tag/v${version}`;

export const workshop = {
  touch:
    "I wanted to scroll on a portable touchscreen without losing my place on my MacBook. I built TouchDesk to turn USB touch data into taps, drags and swipes on the right screen.",
  links: [
    ["Project notes", "projects/touchdesk.html", "book"],
    source,
    ["Downloads", release, "download"],
  ],
};

export const touchdesk = {
  title: "TouchDesk",
  category: `macOS 14+ · Preview ${version} · Swift and IOKit`,
  anchor: "project-touchdesk",
  summary: workshop.touch,
  links: [
    ["Download for Mac (ZIP)", packageUrl + ".zip", "download"],
    source,
    ["Mac installer (PKG)", packageUrl + ".pkg", "download"],
    ["Release notes and checksums", release],
  ],
  sections: [
    [
      "overview",
      "Before you install",
      "I built TouchDesk around a 15.6-inch MagicRaven. The monitor needs a USB data connection for touch as well as a video signal. Other USB touchscreens may work if they report finger contact and position.\nThe app targets macOS 14 or later on Apple silicon and Intel. I built it on macOS 27.4. Both downloads contain the same app. This preview hasn’t been notarised by Apple, so macOS may block it. You can also build it from the source on GitHub.\nTouchDesk uses Input Monitoring to read touch events and Accessibility to send clicks and gestures. Select your external display in the app before enabling touch control.",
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
