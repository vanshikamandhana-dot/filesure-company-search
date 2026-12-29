(function (global) {
  "use strict";

  function normalize(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }

  function compact(value) {
    return normalize(value).replace(/\s/g, "");
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = old;
      }
    }
    return row[b.length];
  }

  function similarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    const max = Math.max(a.length, b.length);
    return 1 - levenshtein(a, b) / max;
  }

  function tokenSimilarity(query, text) {
    const queryTokens = normalize(query).split(" ").filter(Boolean);
    const textTokens = normalize(text).split(" ").filter(Boolean);
    if (!queryTokens.length || !textTokens.length) return 0;
    let total = 0;
    for (const q of queryTokens) {
      let best = 0;
      for (const t of textTokens) {
        const exact = q === t ? 1 : 0;
        const prefix = t.startsWith(q) || q.startsWith(t) ? .86 : 0;
        const edit = similarity(q, t);
        best = Math.max(best, exact, prefix, edit);
      }
      total += best;
    }
    return total / queryTokens.length;
  }

  function scoreCompany(company, rawQuery) {
    const query = normalize(rawQuery);
    const qCompact = compact(rawQuery);
    if (!query) return 0;
    const name = normalize(company.name);
    const old = normalize(company.old_name);
    const number = compact(company.company_number);
    const nameCompact = compact(company.name);
    const oldCompact = compact(company.old_name);
    const exactNumber = number === qCompact ? 1 : 0;
    const numberPartial = qCompact.length >= 4 && number.includes(qCompact) ? .96 : 0;
    const nameExact = name === query ? 1 : 0;
    const oldExact = old && old === query ? 1 : 0;
    const nameStarts = query.length >= 3 && name.startsWith(query) ? .94 : 0;
    const oldStarts = query.length >= 3 && old && old.startsWith(query) ? .92 : 0;
    const nameIncludes = query.length >= 3 && name.includes(query) ? .86 : 0;
    const oldIncludes = query.length >= 3 && old && old.includes(query) ? .84 : 0;
    const nameToken = tokenSimilarity(query, name);
    const oldToken = old ? tokenSimilarity(query, old) : 0;
    const nameCompactSim = qCompact.length >= 5 ? similarity(qCompact, nameCompact) : 0;
    const oldCompactSim = qCompact.length >= 5 && oldCompact ? similarity(qCompact, oldCompact) : 0;
    const nameFuzzy = Math.max(nameToken, nameCompactSim * .9);
    const oldFuzzy = Math.max(oldToken, oldCompactSim * .88);
    const direct = Math.max(exactNumber, numberPartial, nameExact, oldExact, nameStarts, oldStarts, nameIncludes, oldIncludes);
    const fuzzy = Math.max(nameFuzzy >= .68 ? nameFuzzy : 0, oldFuzzy >= .72 ? oldFuzzy : 0);
    const base = Math.max(direct, fuzzy);
    if (query.length <= 2 && !exactNumber && !nameExact && !oldExact) return 0;
    if (query.length >= 3 && base < .58) return 0;
    return base + (exactNumber ? .35 : 0) + (nameExact ? .25 : 0) + (oldExact ? .15 : 0);
  }

  function detailedSearch(companies, rawQuery, filters) {
    const query = normalize(rawQuery);
    const state = filters && filters.state ? filters.state : "";
    const status = filters && filters.status ? filters.status : "";
    if (!query && !state && !status) return [];
    const qCompact = compact(rawQuery);
    const matchesFilters = company => (!state || company.state === state) && (!status || company.status === status);
    const exactNumberMatches = companies.filter(company => compact(company.company_number) === qCompact);
    if (qCompact && exactNumberMatches.length) {
      return exactNumberMatches.filter(matchesFilters).map(company => ({ company, score: 1.35, matchType: "exact-number" }));
    }
    const exactNameMatches = companies.filter(company => normalize(company.name) === query);
    if (query && exactNameMatches.length) {
      return exactNameMatches.filter(matchesFilters).map(company => ({ company, score: 1.25, matchType: "exact-name" }));
    }
    const exactOldMatches = companies.filter(company => normalize(company.old_name) === query);
    if (query && exactOldMatches.length) {
      return exactOldMatches.filter(matchesFilters).map(company => ({ company, score: 1.15, matchType: "exact-old" }));
    }
    const partialNumberMatches = qCompact.length >= 4
      ? companies.filter(company => compact(company.company_number).includes(qCompact))
      : [];
    if (partialNumberMatches.length) {
      return partialNumberMatches.filter(matchesFilters).map(company => ({ company, score: .96, matchType: "partial-number" }));
    }
    const partialNameMatches = query.length >= 3
      ? companies.filter(company => {
        const name = normalize(company.name);
        return name.startsWith(query) || name.includes(query);
      })
      : [];
    const partialOldMatches = query.length >= 3
      ? companies.filter(company => {
        const old = normalize(company.old_name);
        return old && (old.startsWith(query) || old.includes(query));
      })
      : [];
    if (partialNameMatches.length || partialOldMatches.length) {
      const combined = [...new Map([...partialNameMatches, ...partialOldMatches].map(company => [company.company_number, company])).values()];
      return combined.filter(matchesFilters).map(company => {
        const name = normalize(company.name);
        const old = normalize(company.old_name);
        const currentMatch = name.startsWith(query) || name.includes(query);
        return { company, score: currentMatch ? .94 : .92, matchType: currentMatch ? "partial-name" : "old-name" };
      });
    }
    return companies
      .map(company => {
        const score = query ? scoreCompany(company, query) : 1;
        const number = compact(company.company_number);
        const name = normalize(company.name);
        const old = normalize(company.old_name);
        let matchType = "fuzzy";
        if (number === qCompact) matchType = "exact-number";
        else if (name === query) matchType = "exact-name";
        else if (old && old === query) matchType = "exact-old";
        else if (qCompact.length >= 4 && number.includes(qCompact)) matchType = "partial-number";
        else if (query.length >= 3 && name.startsWith(query)) matchType = "partial-name";
        else if (query.length >= 3 && old && old.startsWith(query)) matchType = "old-name";
        else if (query.length >= 3 && name.includes(query)) matchType = "partial-name";
        else if (query.length >= 3 && old && old.includes(query)) matchType = "old-name";
        else if (old && Math.max(tokenSimilarity(query, old), qCompact.length >= 5 ? similarity(qCompact, compact(old)) * .88 : 0) >= .72
          && tokenSimilarity(query, old) > tokenSimilarity(query, name)) matchType = "old-name";
        return { company, score, matchType };
      })
      .filter(item => item.score > 0)
      .filter(item => !state || item.company.state === state)
      .filter(item => !status || item.company.status === status)
      .sort((a, b) => b.score - a.score || a.company.name.localeCompare(b.company.name))
      .sort((a, b) => {
        const rank = { "exact-number": 6, "exact-name": 5, "exact-old": 4, "partial-number": 3, "partial-name": 2, "old-name": 1, "fuzzy": 0 };
        return rank[b.matchType] - rank[a.matchType] || b.score - a.score || a.company.company_number.localeCompare(b.company.company_number);
      });
  }

  function search(companies, rawQuery, filters) {
    return detailedSearch(companies, rawQuery, filters).map(item => item.company);
  }

  const api = { normalize, compact, levenshtein, similarity, tokenSimilarity, scoreCompany, detailedSearch, search };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.CompanySearch = api;
})(typeof window !== "undefined" ? window : globalThis);
