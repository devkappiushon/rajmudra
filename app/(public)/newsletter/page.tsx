import { KitPage, pageMetadata } from "@/components/kit/page";
import { page } from "@/lib/pages/newsletter";

export const metadata = pageMetadata(page);
export const revalidate = 3600;

export default function Page() {
  return <KitPage page={page} />;
}
