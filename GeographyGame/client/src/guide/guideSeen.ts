// Whether this browser has opened the guide, so the home page stops nudging new players towards it.
const KEY = "guide-seen";

export function guideSeen(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return true; // storage blocked: don't nag
  }
}

export function markGuideSeen(): void {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // storage blocked: nothing to remember
  }
}
