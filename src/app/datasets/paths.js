// Only known catalog parameters can become a return link. Never accept a redirect URL.
export function resultsQuery({ q, tag, sort, page, country,industry,audience,format,budget }) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (tag) params.set("tag", tag);
  for(const [key,value] of Object.entries({country,industry,audience,format,budget})) if (value) params.set(key, String(value).slice(0,80));
  if (sort && sort !== "recent") params.set("sort", sort);
  if (Number(page) > 1) params.set("page", String(Number(page)));
  return params.toString();
}

export function resultsPath(filters) {
  const query = resultsQuery(filters);
  return "/datasets" + (query ? "?" + query : "");
}
