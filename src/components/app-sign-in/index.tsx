import Image from "next/image";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

import { buttonVariants } from "@/components/ui/button";
import type { SignInApp } from "@/lib/app-sign-in";
import { cn } from "@/lib/utils";

interface AppSignInProps {
  /** null when the page was not opened by one of our apps. */
  app: SignInApp | null;
  problem: string | null;
  googleUrl: string;
}

/** The card where a person signs in to one of our apps. */
export default function AppSignIn({ app, problem, googleUrl }: AppSignInProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-8 text-center shadow-sm">
        <Image
          src={app?.icon ?? "/company-mark.png"}
          alt=""
          width={64}
          height={64}
          priority
          className="mx-auto rounded-2xl"
        />
        <h1 className="mt-5 text-2xl font-bold text-balance">
          {app ? `Sign in to ${app.name}` : "Sign in with AbabilX"}
        </h1>

        {problem ? (
          <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {problem}
          </p>
        ) : null}

        {app ? (
          <GoogleSignIn app={app} googleUrl={googleUrl} />
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Open the app you want to use and choose “Sign in with AbabilX” there.
          </p>
        )}
      </div>
    </main>
  );
}

function GoogleSignIn({ app, googleUrl }: { app: SignInApp; googleUrl: string }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted-foreground">
        Use the Google account you have in AbabilX Talk. {app.keeps}
      </p>
      <a
        href={googleUrl}
        className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-7 h-12 w-full gap-3 text-base")}
      >
        <FcGoogle aria-hidden="true" className="size-5" />
        Continue with Google
      </a>
      <p className="mt-6 text-xs text-muted-foreground">
        If you use Talk without Google, install Talk on this phone and sign in from the app instead.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        No account yet? This makes one. By continuing you accept our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
    </>
  );
}
