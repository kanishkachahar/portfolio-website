import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanishka Chahar | Data Scientist",
  description:
    "Portfolio of Kanishka Chahar — Data Scientist & Analyst. M.Sc. Mathematics (Computing) at IIT Delhi. Turning data into decisions.",
  keywords: [
    "data science",
    "data analyst",
    "machine learning",
    "IIT Delhi",
    "portfolio",
    "Kanishka Chahar",
  ],
  openGraph: {
    title: "Kanishka Chahar | Data Scientist",
    description: "Turning data into decisions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
