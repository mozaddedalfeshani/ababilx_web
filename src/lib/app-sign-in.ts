// Signing in to our own apps in a browser. The API sends a signed-out person
// to /signin with the app's request in the query, and takes over again at
// /auth/oauth/authorize (../ACCOUNT_WALLET.md 1b).
const API_URL = "https://api.ababilx.com";

type Query = Record<string, string | string[] | undefined>;

export type SignInApp = {
  name: string;
  icon: string;
  /** What signing in means for the person's own things. */
  keeps: string;
  /** What to do for someone who uses Talk without Google. */
  withoutGoogle: string;
};

// Keyed by the client id the server knows (services/mcpoauth/first_party.go).
const APPS = new Map<unknown, SignInApp>([
  [
    "ababilx-wallet",
    {
      name: "AbabilX Wallet",
      icon: "/products/wallet.png",
      keeps: "Your entries stay safe in your account, even if you change phones.",
      withoutGoogle:
        "If you use Talk without Google, install Talk on this phone and sign in from the app instead.",
    },
  ],
  [
    "ababilx-folio",
    {
      name: "Folio Note",
      icon: "/products/folio-note.png",
      keeps: "Your notes stay on your computer and are never sent to AbabilX.",
      withoutGoogle: "If you use Talk without Google, you cannot sign in to Folio Note yet.",
    },
  ],
  [
    "ababilx-docs",
    {
      name: "AbabilX Docs",
      icon: "/products/paper.svg",
      keeps: "Only the notes you share are kept in your account. Your other notes stay in this browser.",
      withoutGoogle:
        "If you use Talk without Google, you cannot sign in to Docs yet. You can still write without an account.",
    },
  ],
]);

const PROBLEMS = new Map<unknown, string>([
  ["cancelled", "Sign-in was cancelled. You can try again."],
  ["expired", "This sign-in took too long. Go back to the app and start again."],
  ["account_banned", "This AbabilX account cannot sign in right now."],
  ["temporarily_unavailable", "Something went wrong on our side. Please try again."],
]);

const REQUEST_KEYS = [
  "response_type",
  "client_id",
  "redirect_uri",
  "scope",
  "state",
  "code_challenge",
  "code_challenge_method",
];

/** The app that asks. Its name comes from here, never from the link. */
export function signInAppFor(query: Query): SignInApp | null {
  return APPS.get(query.client_id) ?? null;
}

/** What to say after a failed try, or null when the code is not ours. */
export function signInProblem(code: string | string[] | undefined): string | null {
  return PROBLEMS.get(code) ?? null;
}

export function googleSignInUrl(query: Query): string {
  const url = new URL("/auth/google", API_URL);
  url.searchParams.set("client", "account");
  for (const key of REQUEST_KEYS) {
    const value = query[key];
    if (typeof value === "string") url.searchParams.set(key, value);
  }
  return url.toString();
}

/** next.config: the consent page is the API's, shown under this address. */
export const CONSENT_REWRITE = {
  source: "/auth/oauth/authorize",
  destination: `${API_URL}/auth/oauth/authorize`,
};
