(function () {
  "use strict";

  const input = document.getElementById("search-input");
  const form = document.getElementById("search-form");
  const clearButton = document.getElementById("clear-button");
  const stateFilter = document.getElementById("state-filter");
  const statusFilter = document.getElementById("status-filter");
  const resetFilters = document.getElementById("reset-filters");
  const emptyState = document.getElementById("empty-state");
  const noResults = document.getElementById("no-results");
  const resultsContent = document.getElementById("results-content");
  const resultList = document.getElementById("result-list");
  const resultCount = document.getElementById("result-count");
  const activeFilterLabel = document.getElementById("active-filter-label");
  const noResultsCopy = document.getElementById("no-results-copy");
  const noResultsTitle = document.getElementById("no-results-title");
  const resultTitle = document.getElementById("result-title");
  const browseAllButton = document.getElementById("browse-all");
  const directoryPagination = document.getElementById("directory-pagination");
  const previousPageButton = document.getElementById("previous-page");
  const nextPageButton = document.getElementById("next-page");
  const pageLabel = document.getElementById("page-label");
  let companies = [];
  let directoryMode = false;
  let currentPage = 1;
  const pageSize = 20;

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (char === '"' && quoted && text[i + 1] === '"') { field += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === "," && !quoted) { row.push(field); field = ""; }
      else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && text[i + 1] === "\n") i++;
        row.push(field); field = "";
        if (row.some(Boolean)) rows.push(row);
        row = [];
      } else field += char;
    }
    row.push(field);
    if (row.some(Boolean)) rows.push(row);
    const headers = rows.shift().map(h => h.trim());
    return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, (values[i] || "").trim()])));
  }

  function formatCapital(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "—";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(number);
  }

  function formatDate(value) {
    const date = new Date(value + "T00:00:00");
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(date);
  }

  function escapeHTML(value) {
    return String(value || "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char]));
  }

  function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
  }

  function renderCard(item) {
    const company = item.company;
    const oldName = company.old_name ? `<p class="old-name">Previously <strong>${escapeHTML(company.old_name)}</strong></p>` : "";
    const matchLabel = item.matchType === "exact-old" || item.matchType === "old-name"
      ? '<span class="match-label old-match">Matched through old name</span>'
      : item.matchType === "fuzzy"
        ? '<span class="match-label fuzzy-match">Fuzzy match</span>'
        : "";
    return `<article class="company-card">
      <div>
        <h3 class="company-name">${escapeHTML(company.name)}</h3>
        <span class="company-number">${escapeHTML(company.company_number)}</span>
        ${oldName}
        ${matchLabel}
      </div>
      <div class="meta-grid">
        <div><span class="meta-label">State</span><span class="meta-value">${escapeHTML(company.state)}</span></div>
        <div><span class="meta-label">Incorporated</span><span class="meta-value">${formatDate(company.incorporated)}</span></div>
        <div><span class="meta-label">Paid-up capital</span><span class="meta-value">${formatCapital(company.paid_up_capital_inr)}</span></div>
      </div>
      <span class="status ${statusClass(company.status)}">${escapeHTML(company.status)}</span>
    </article>`;
  }

  function setState(state) {
    emptyState.hidden = state !== "empty";
    noResults.hidden = state !== "none";
    resultsContent.hidden = state !== "results";
    if (state !== "results") resultList.replaceChildren();
    directoryPagination.hidden = true;
  }

  function renderDirectory() {
    const filters = { state: stateFilter.value, status: statusFilter.value };
    const filtered = companies
      .filter(company => !filters.state || company.state === filters.state)
      .filter(company => !filters.status || company.status === filters.status)
      .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const startIndex = (currentPage - 1) * pageSize;
    const pageCompanies = filtered.slice(startIndex, startIndex + pageSize);

    if (!filtered.length) {
      setState("none");
      noResultsTitle.textContent = companies.length ? "No companies found" : "No companies available";
      noResultsCopy.textContent = companies.length
        ? "No companies match these filters. Try another state or status."
        : "The company list is empty. Refresh the page or try again later.";
      return;
    }

    setState("results");
    resultList.innerHTML = pageCompanies.map(company => renderCard({ company, matchType: "directory" })).join("");
    const rangeStart = startIndex + 1;
    const rangeEnd = Math.min(startIndex + pageSize, filtered.length);
    resultCount.textContent = `Showing ${rangeStart}–${rangeEnd} of ${filtered.length} companies`;
    resultTitle.textContent = "Browse all companies";
    activeFilterLabel.textContent = [filters.state, filters.status].filter(Boolean).join(" · ") || "All states · All statuses";
    directoryPagination.hidden = false;
    pageLabel.textContent = `Page ${currentPage} of ${totalPages}`;
    previousPageButton.disabled = currentPage <= 1;
    nextPageButton.disabled = currentPage >= totalPages;
  }

  function runSearch() {
    const query = input.value.trim();
    const filters = { state: stateFilter.value, status: statusFilter.value };
    const matches = CompanySearch.detailedSearch(companies, query, filters);

    if (!query && directoryMode) {
      renderDirectory();
      return;
    }
    if (!query && !filters.state && !filters.status) {
      setState("empty");
      return;
    }
    if (!matches.length) {
      setState("none");
      noResultsTitle.textContent = "No companies found";
      noResultsCopy.textContent = query
        ? `No match for “${query.slice(0, 80)}${query.length > 80 ? "…" : ""}”. Try a shorter name, check the spelling, or remove a filter.`
        : "No companies match these filters. Try another state or status.";
      return;
    }
    setState("results");
    resultList.innerHTML = matches.map(renderCard).join("");
    resultCount.textContent = `${matches.length} ${matches.length === 1 ? "company" : "companies"} found`;
    resultTitle.textContent = query ? `Results for “${query.slice(0, 80)}${query.length > 80 ? "…" : ""}”` : "Filtered companies";
    activeFilterLabel.textContent = [filters.state, filters.status].filter(Boolean).join(" · ") || "All states · All statuses";
  }

  function populateFilters() {
    const states = [...new Set(companies.map(c => c.state))].sort();
    const statuses = [...new Set(companies.map(c => c.status))].sort();
    stateFilter.insertAdjacentHTML("beforeend", states.map(s => `<option>${escapeHTML(s)}</option>`).join(""));
    statusFilter.insertAdjacentHTML("beforeend", statuses.map(s => `<option>${escapeHTML(s)}</option>`).join(""));
  }

  function resetAll() {
    input.value = "";
    stateFilter.value = "";
    statusFilter.value = "";
    clearButton.hidden = true;
    directoryMode = false;
    currentPage = 1;
    runSearch();
    input.focus();
  }

  form.addEventListener("submit", event => { event.preventDefault(); runSearch(); });
  input.addEventListener("input", () => {
    clearButton.hidden = !input.value;
    if (!input.value.trim()) {
      directoryMode = true;
      currentPage = 1;
    }
    runSearch();
  });
  clearButton.addEventListener("click", () => {
    input.value = "";
    clearButton.hidden = true;
    directoryMode = true;
    currentPage = 1;
    runSearch();
    input.focus();
  });
  stateFilter.addEventListener("change", runSearch);
  statusFilter.addEventListener("change", runSearch);
  resetFilters.addEventListener("click", resetAll);
  document.querySelectorAll("[data-example]").forEach(button => button.addEventListener("click", () => {
    input.value = button.dataset.example;
    clearButton.hidden = false;
    runSearch();
    input.focus();
  }));
  document.getElementById("shorten-query").addEventListener("click", () => {
    const words = input.value.trim().split(/\s+/);
    input.value = words.length > 1 ? words.slice(0, Math.ceil(words.length / 2)).join(" ") : input.value.trim().slice(0, Math.max(3, Math.floor(input.value.trim().length / 2)));
    clearButton.hidden = !input.value;
    runSearch();
  });
  document.getElementById("clear-filters").addEventListener("click", () => {
    stateFilter.value = "";
    statusFilter.value = "";
    runSearch();
  });
  browseAllButton.addEventListener("click", () => {
    input.value = "";
    clearButton.hidden = true;
    directoryMode = true;
    currentPage = 1;
    runSearch();
    document.getElementById("results-section").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  previousPageButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderDirectory();
    }
  });
  nextPageButton.addEventListener("click", () => {
    currentPage++;
    renderDirectory();
  });

  fetch("./companies.csv")
    .then(response => { if (!response.ok) throw new Error(`CSV load failed (${response.status})`); return response.text(); })
    .then(text => {
      companies = parseCSV(text);
      populateFilters();
      runSearch();
    })
    .catch(error => {
      setState("none");
      noResultsTitle.textContent = "Company list unavailable";
      noResultsCopy.textContent = "The company list could not be loaded. Refresh the page or try again later.";
      console.error(error);
    });
})();
