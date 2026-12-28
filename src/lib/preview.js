// Preview votes are local to one browser. Never import them into a live tally.
export function readIds(key, items) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(parsed)) return items.map(item => item.id).filter(id => parsed.includes(id));
  } catch {
    // Storage can be disabled, full, or contain an older invalid value.
  }
  return [];
}

export function saveIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}
