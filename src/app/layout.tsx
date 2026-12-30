import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Header } from "@/components/Header";
import { Wordmark } from "@/components/Brand";
import { profile } from "@/data/profile";
import { themeScript } from "@/lib/theme";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap flex flex-wrap items-center justify-between gap-5">
            <Wordmark />
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <Link href="/experience">Experience</Link>
            <Link href="/contact">Contact</Link>
            <a href="#top" className="inline-flex items-center gap-2">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
