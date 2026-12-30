import Link from "next/link";
import { PageIntro } from "@/components/Ui";

export default function NotFound() {
  return (
    <div className="wrap pb-20">
      <PageIntro title="Page not found" eyebrow="404">
        <p>The requested page isn’t available.</p>
      </PageIntro>
      <Link href="/" className="action primary">
        Return Home
      </Link>
    </div>
  );
}
