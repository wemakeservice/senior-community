import Link from "next/link";
import { FaHeart, FaCommentDots } from "react-icons/fa";

interface PostCardProps {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
}

export default function PostCard({ title, category, author, date, id }: PostCardProps) {
  return (
    <div className="bg-white border-2 border-gray-100 p-5 rounded-2xl shadow-sm hover:border-primary/50 transition duration-200">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-orange-100 text-primary-dark font-bold px-3 py-1 rounded-full text-sm">
          {category}
        </span>
        <span className="text-gray-500 text-sm font-medium">{date}</span>
      </div>
      
      <Link href={`/posts/${id}`} className="block mb-4 hover:text-primary transition-colors">
        <h2 className="text-[22px] font-bold leading-snug text-gray-800 break-keep">
          {title}
        </h2>
      </Link>
      
      <div className="flex justify-between items-center text-gray-500 mt-4 pt-4 border-t border-gray-100">
        <span className="font-medium text-base">✍️ {author}</span>
        <div className="flex gap-4">
          <button className="flex items-center gap-1 hover:text-red-500 transition-colors" aria-label="좋아요">
            <FaHeart size={20} className="text-gray-400 hover:text-red-500" /> 
            <span className="text-lg font-medium">12</span>
          </button>
          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors" aria-label="댓글">
            <FaCommentDots size={20} className="text-gray-400 hover:text-blue-500" /> 
            <span className="text-lg font-medium">3</span>
          </button>
        </div>
      </div>
    </div>
  );
}
