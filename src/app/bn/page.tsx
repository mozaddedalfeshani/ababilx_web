import HomePage from "@/components/home";
import { homeMetadata } from "@/lib/site-routes";

export const metadata = homeMetadata("bn");

export default function Page() {
  return <HomePage locale="bn" />;
}
