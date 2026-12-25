import HomePage from "@/components/home";
import { homeMetadata } from "@/lib/site-routes";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
