import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "المينيو",
  description: "اطلب من المينيو أونلاين",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-amiri bg-background">
        {children}
      </body>
    </html>
  );
}
