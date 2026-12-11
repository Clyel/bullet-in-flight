// The "+ Caliber filter" / "+ Manufacturer filter" typeahead lists: every
// option matching what's been typed, with no cap. A cap of 50 once cut the
// 177-caliber list off at "30 TC" with nothing to say there was more, so
// .308 Win, 30-06 and 6.5 Creedmoor only turned up if you already knew to
// type them. The list box scrolls, so showing all of them costs nothing.
export function filterOptions(options, query) {
  const q = query.trim().toLowerCase();
  return q ? options.filter((o) => o.toLowerCase().includes(q)) : options;
}
