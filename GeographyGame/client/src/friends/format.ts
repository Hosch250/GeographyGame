/** "12 March 2026", for when two players became friends. */
export const dayText = (date: Date) => date.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
