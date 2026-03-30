import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "시니어 허브 - 유용한 정보 모음",
  description: "시니어들을 위한 직관적이고 쉬운 정보 커뮤니티입니다.",
  themeColor: "#f97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full antialiased`}>
      {/* 시니어용 모바일 레이아웃 제어를 위해 width 고정, 배경색 적용 */}
      <body className="min-h-full bg-background flex flex-col items-center">
        {/* 모바일 화면처럼 보이는 반응형 컨테이너 중앙 정렬 */}
        <div className="w-full max-w-screen-md min-h-screen bg-surface shadow-xl flex flex-col relative">
          <Header />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
