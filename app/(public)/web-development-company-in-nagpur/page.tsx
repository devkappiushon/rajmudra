import { KitPage, pageMetadata } from "@/components/kit/page";
import { page } from "@/lib/pages/web-development-company-in-nagpur";

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
