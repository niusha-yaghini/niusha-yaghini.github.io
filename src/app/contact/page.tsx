import { Connect } from "@/components/Ui";
import { meta } from "@/lib/metadata";
import { profile } from "@/data/profile";

export const metadata = meta(
  "/contact",
  "Contact",
  "Connect with " +
    profile.name +
    " by email, LinkedIn, or GitHub to discuss AI engineering and research.",
);
export default function Contact() {
  return (
    <div className="contact-page">
      <Connect page />
    </div>
  );
}
