// Use the published snapshot until GitHub responds. No account or API key needed.
(async () => {
  const panel = document.querySelector("[data-repository]");
  if (!panel) return;
  const endpoint =
    "https://api.github.com/repos" + new URL(panel.dataset.repository).pathname;
  const cacheKey = endpoint + ":all-contributors";
  const valid = (n) => Number.isSafeInteger(n) && n >= 0;
  function show(stats) {
    if (!valid(stats?.stars) || !valid(stats?.contributors)) return false;
    for (const node of document.querySelectorAll("[data-count]")) {
      node.textContent = String(stats[node.dataset.count]);
    }
    return true;
  }
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached?.until > Date.now() && show(cached)) return;
  } catch {
    /* Storage may be disabled. */
  }
  const signal = globalThis.AbortSignal?.timeout?.(8000);
  async function read(path) {
    const response = await fetch(endpoint + path, {
      signal,
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) throw Error("GitHub statistics unavailable");
    return response.json();
  }
  async function contributors() {
    // GitHub includes bots and anonymous authors in its repository total.
    const accounts = new Set();
    let anonymous = 0;
    for (let page = 1; page <= 10; page++) {
      const entries = await read(
        "/contributors?anon=1&per_page=100&page=" + page,
      );
      if (!Array.isArray(entries) || (!entries.length && page === 1)) return;
      for (const entry of entries) {
        if (entry.type === "Anonymous") anonymous++;
        else if (valid(entry.id)) accounts.add(entry.id);
      }
      if (entries.length < 100) return accounts.size + anonymous;
    }
  }
  try {
    const [repo, count] = await Promise.all([read(""), contributors()]);
    const stats = {
      stars: repo.stargazers_count,
      contributors: count,
      until: Date.now() + 86400000,
    };
    if (show(stats)) localStorage.setItem(cacheKey, JSON.stringify(stats));
  } catch {
    /* Keep the static figures if offline or rate limited. */
  }
})();
