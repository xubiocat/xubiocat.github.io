{
  let index;
  const normalize = (text) => text.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "");

  window.onSiteSearchSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const terms = normalize(form.elements.query.value).trim().split(/\s+/).filter(Boolean);
    const results = document.querySelector("#site-search-results");
    const status = document.querySelector("#site-search-status");
    results.replaceChildren();
    results.hidden = true;
    status.hidden = false;
    if (!terms.length) {
      status.textContent = "Enter a search term.";
      return;
    }

    status.textContent = "Searching…";
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      if (!index) {
        const response = await fetch(form.dataset.index);
        if (!response.ok) throw new Error("Search index unavailable");
        index = await response.json();
      }

      const matches = index
        .filter((page) => {
          const text = normalize([page.title, page.description, page.text].join(" "));
          return terms.every((term) => text.includes(term));
        })
        .sort((a, b) => {
          const score = (page) => terms.filter((term) => normalize(page.title).includes(term)).length;
          return score(b) - score(a);
        });

      for (const page of matches) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = page.url;
        link.textContent = page.title;
        item.append(link, document.createTextNode(page.description ? " — " + page.description : ""));
        results.append(item);
      }
      results.hidden = matches.length === 0;
      status.textContent = matches.length
        ? `${matches.length} matching ${matches.length === 1 ? "page" : "pages"}.`
        : "No matching pages.";
    } catch {
      status.textContent = "Site search is unavailable. Please use the navigation menu.";
    } finally {
      button.disabled = false;
    }
  };
}
