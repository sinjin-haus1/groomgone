import type { Metadata } from "next";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "GroomGone - Viral Dog Grooming Videos",
  description: "AI-powered faceless video generator for professional dog groomers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
