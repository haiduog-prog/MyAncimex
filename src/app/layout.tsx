import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ContactButtons } from "@/components/layout/ContactButtons";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "ANC Việt Nam - Chăm sóc bé yêu an toàn và trọn vẹn",
  description: "ANC Việt Nam mang đến các sản phẩm mẹ và bé chuẩn hữu cơ, chứng nhận quốc tế.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <ContactButtons />
      </body>
    </html>
  );
}
