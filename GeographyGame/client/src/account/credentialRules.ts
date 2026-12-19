/* The server's username and password rules (Accounts/AccountValidation.cs), checked as the player types so the form can
   say what's wrong before sending. The server also refuses common passwords; that list stays there, and its answer
   shows on submit. Nothing here imports the app, so the e2e fake API checks with the same rules. */

export const USERNAME_LENGTH = { min: 3, max: 20 };
export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 128;

const MIN_DISTINCT = 5;

/** One character to the next: +1 or -1 for a run, the digits going round as on a keyboard. */
function step(from: string, to: string): number {
  if (from === "9" && to === "0") return 1;
  if (from === "0" && to === "9") return -1;
  return to.toLowerCase().charCodeAt(0) - from.toLowerCase().charCodeAt(0);
}

/** "1234567890", "abcdefghij", "0987654321": every character one up or one down from the last. */
function isRun(password: string): boolean {
  const first = step(password[0], password[1]);
  if (first !== 1 && first !== -1) return false;
  for (let i = 2; i < password.length; i++) if (step(password[i - 1], password[i]) !== first) return false;
  return true;
}

/** What's wrong with a new password, in the server's words, or undefined when the form can send it. */
export function passwordProblem(password: string, username: string | undefined): string | undefined {
  if (password.length < PASSWORD_MIN_LENGTH) return `Passwords need at least ${PASSWORD_MIN_LENGTH} characters.`;
  if (password.length > PASSWORD_MAX_LENGTH) return `Passwords can be at most ${PASSWORD_MAX_LENGTH} characters.`;
  if (new Set(password).size < MIN_DISTINCT) return `Use at least ${MIN_DISTINCT} different characters.`;
  if (isRun(password)) return "Avoid simple runs like 123456 or abcdef.";
  if (username && username.length >= USERNAME_LENGTH.min && password.toLowerCase().includes(username.toLowerCase())) {
    return "Your password can't contain your username.";
  }
  return undefined;
}
