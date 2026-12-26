import type { Metadata } from "next";

import AppSignIn from "@/components/app-sign-in";
import { googleSignInUrl, signInAppFor, signInProblem } from "@/lib/app-sign-in";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Sign in",
    description: "Sign in to an AbabilX app with your AbabilX account.",
    path: "/signin",
    noIndex: true,
  }),
  referrer: "no-referrer",
};

export default async function SignInPage({ searchParams }: Props) {
  const query = await searchParams;
  return (
    <AppSignIn
      app={signInAppFor(query)}
      problem={signInProblem(query.error)}
      googleUrl={googleSignInUrl(query)}
    />
  );
}
