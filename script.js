const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const helpSearch = document.querySelector("#help-search");

if (helpSearch) {
  const searchableItems = [...document.querySelectorAll("[data-help-item]")];
  const searchStatus = document.querySelector("#help-search-status");

  const updateSearch = () => {
    const query = helpSearch.value.trim().toLocaleLowerCase();
    let resultCount = 0;

    for (const item of searchableItems) {
      const searchText = `${item.dataset.searchText || ""} ${item.textContent}`.toLocaleLowerCase();
      const matches = !query || searchText.includes(query);
      item.hidden = !matches;
      if (matches) resultCount += 1;
    }

    if (searchStatus) {
      searchStatus.textContent = query
        ? resultCount
          ? `${resultCount} matching results.`
          : "No matching guides yet. Try another word or ask the community."
        : "";
    }
  };

  helpSearch.addEventListener("input", updateSearch);
  helpSearch.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      helpSearch.value = "";
      updateSearch();
      helpSearch.blur();
    }
  });
}
