import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md Mizan — Full-Stack Developer & Cybersecurity Student",
  description:
    "Md Mizan is a Full-Stack Developer & Cybersecurity student in Kolkata building web applications, SaaS platforms, and security tools with TypeScript, Next.js, React, Node.js, and Linux.",
  openGraph: {
    title: "Md Mizan — Full-Stack Developer & Cybersecurity Student",
    description:
      "Building scalable web applications, zero-knowledge security tools, and resilient systems.",
    type: "website",
  },
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("ak-theme");if(t==="light"||(!t&&window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)){document.documentElement.classList.add("light");}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
