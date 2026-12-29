// Public information only. Keep confidential work and client details out of Git.
export const credentials = [
  ["Shaping Safe and Aligned AI", "15 Dec 2026", "E74ZB6H2"],
  ["Building Better AI with Human Expertise", "14 Nov 2026", "TA6HESWH"],
  ["Mastering Model Mechanics", "11 Nov 2026", "3F6U9U3X"],
  ["Introduction to Agents", "15 Sep 2026", "UP55M2HU"],
].map(([title, date, id]) => ({
  title,
  date,
  url: "https://work.mercor.com/learn/verify/MRC-2026-" + id,
}));

export const total = 4,
  active = 2;
export const mercor = {
  name: "Mercor",
  id: "mercor",
  role: "AI Evaluation Contributor [Contract]",
  text: "I assess AI responses for accuracy and clarity and explain what needs correcting.",
  count: `${total} projects · ${active} active`,
  credentials,
};
