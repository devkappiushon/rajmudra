import { KitPage, pageMetadata } from "@/components/kit/page";
import { page } from "@/lib/pages/multimedia-agency";

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
