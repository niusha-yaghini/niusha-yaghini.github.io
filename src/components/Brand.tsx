import Link from "next/link";
import { profile } from "@/data/profile";

export function Bloom({ size = 28 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className="shrink-0 text-accent"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30} 20 20)`}
          d="M17.9 1h4.2l-1 19h-2.2Z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Wordmark({
  name = profile.name.split(" ")[0],
  onNavigate,
}: {
  name?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      onClick={onNavigate}
      href="/"
      className="wordmark"
      aria-label={profile.name + " home"}
    >
      {name}
      <span className="text-accent">.</span>
    </Link>
  );
}

export function BrandIcon({
  network,
  size = 20,
}: {
  network: "github" | "linkedin";
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      aria-hidden="true"
    >
      {network === "github" ? (
        <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.61c.58.1.79-.25.79-.56v-2.16c-3.24.71-3.92-1.37-3.92-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.28 3.4.98.11-.75.41-1.27.74-1.56-2.59-.3-5.31-1.29-5.31-5.74 0-1.27.46-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.19 1.19a11.22 11.22 0 0 1 5.82 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.32 5.73.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
      ) : (
        <path
          fillRule="evenodd"
          d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.4 8.3v10.3h3.2V9.3H4.4ZM6 4a1.87 1.87 0 1 0 0 3.74A1.87 1.87 0 0 0 6 4Zm3.65 5.3v10.3h3.2v-5.1c0-1.36.26-2.68 1.95-2.68 1.66 0 1.68 1.56 1.68 2.77v5.01h3.2v-5.65c0-2.78-.6-4.91-3.83-4.91-1.56 0-2.6.85-3.02 1.66h-.05V9.3H9.65Z"
        />
      )}
    </svg>
  );
}
