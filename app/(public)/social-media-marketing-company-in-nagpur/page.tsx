import { KitPage, pageMetadata } from "@/components/kit/page";
import { page } from "@/lib/pages/social-media-marketing-company-in-nagpur";

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
