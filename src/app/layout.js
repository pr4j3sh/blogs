import "./globals.css";
import { Geist, Newsreader } from "next/font/google";
import Navbar from "@/components/navbar";
import { AUTHOR, SITE } from "@/lib/consts";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/contexts/theme-context";
import CustomCursor from "@/components/custom-cursor";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata = {
  title: `${SITE.TITLE}`,
  description: `${SITE.DESCRIPTION}`,
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("theme");
    const theme = stored === "light" || stored === "dark" ? stored : "light";
    document.documentElement.classList.toggle("dark", theme === "dark");
  } catch {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${newsreader.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <ThemeProvider>
        <body className="min-h-screen bg-background text-foreground antialiased">
          <CustomCursor />
          {/* Previous pr4j3sh/ui layout wrapper: <div className="container"> ... </div> */}
          <div className="mx-auto flex min-h-screen w-full max-w-[44rem] flex-col px-6 sm:px-8">
            <Navbar site={SITE} />
            {children}
            <Footer author={AUTHOR} />
          </div>
        </body>
      </ThemeProvider>
    </html>
  );
}
