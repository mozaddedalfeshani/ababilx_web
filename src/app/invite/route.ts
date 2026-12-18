import { NextResponse, type NextRequest } from "next/server";

import { inviteTarget } from "@/lib/invite-target";

// ababilx.com/invite: the short link we put in SMS and emails. Picks the
// destination from the visitor's device on every request, so it is never cached.
export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const target = inviteTarget(request.headers.get("user-agent"));
  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Vary", "User-Agent");
  return response;
}
