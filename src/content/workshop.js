export const workshop = {
  touch:
    "I plugged a portable touchscreen into my Mac and wanted to scroll on it without losing my place on the laptop. That small annoyance turned into a macOS project.",
};
export const touchdesk = {
  title: "TouchDesk",
  category: "Personal experiment · macOS",
  anchor: "project-touchdesk",
  summary: workshop.touch,
  links: [["View the workbench sketch", "../index.html#workshop", "grid"]],
  sections: [
    [
      "overview",
      "The first thing I tried",
      "I wanted to tap a control on my second screen and then carry on using the mouse exactly where I left it. I started with one finger and a single tap. Even that gave me two problems to untangle.",
    ],
    [
      "coordinates",
      "Which screen did I touch?",
      "A touch tells me where my finger landed on the panel. To put a click in the right place, I need to know where that panel sits relative to the laptop. Move the screen to the left or turn it upright and the same touch needs a different desktop position.",
    ],
    [
      "gestures",
      "A tap can become a scroll",
      "If I click the moment a finger touches the screen, the start of a scroll can activate a button. Wait too long and every tap feels slow. I’ve been experimenting with how far a finger moves and how long it stays down to distinguish a tap, a swipe and a drag.",
    ],
    [
      "cursor",
      "The bug I keep coming back to",
      "Saving the cursor position before a tap and restoring it afterwards sounds easy. What happens if I move the mouse while my other hand is still on the screen? Restoring the old position would undo my latest movement. That’s the part I’m still refining.",
    ],
    [
      "test",
      "How I’d test it",
      "I’d put the cursor over a small target on the laptop, scroll a list on the other screen and move the mouse halfway through. I want the list to scroll once and the cursor to finish where my hand put it. Then I’d try it again with the displays swapped.",
    ],
  ],
};
