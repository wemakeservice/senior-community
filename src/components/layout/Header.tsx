import Link from "next/link";
import { FaUserCircle } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-screen-md mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold flex items-center">
          👵👴 시니어 허브
        </Link>
        <button 
          className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-primary-dark transition-colors"
          aria-label="내 정보"
        >
          <FaUserCircle size={32} />
          <span className="text-sm font-medium mt-1">내 정보</span>
        </button>
      </div>
    </header>
  );
}
