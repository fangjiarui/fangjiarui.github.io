// Keep dated counts when GitHub is offline or rate-limited.
const formatStars = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1
});

document.querySelectorAll("[data-repo]").forEach(async (link) => {
  try {
    const response = await fetch("https://api.github.com/repos/" + link.dataset.repo);
    if (!response.ok) return;
    const { stargazers_count: count } = await response.json();
    if (!Number.isInteger(count)) return;
    const badge = link.querySelector(".stars");
    badge.querySelector("span").textContent = formatStars.format(count);
    badge.title = count + " GitHub stars";
    badge.setAttribute("aria-label", badge.title);
  } catch {
    // Keep the static snapshot.
  }
});
