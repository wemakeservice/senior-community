import PostCard from "@/components/features/PostCard";
import Link from "next/link";
import { FaPen } from "react-icons/fa";
import { prisma } from "@/lib/db";

// Next.js에게 페이지 렌더링 시 무조건 최신 DB를 조회하도록 지시
export const dynamic = 'force-dynamic';

export default async function Home() {
  // 백엔드(DB)에서 최신순으로 글 10개와 작성자 정보(author)를 전부 가져옴
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: true },
    take: 10
  });

  return (
    <div className="p-4 sm:p-6 pb-24 relative min-h-full">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-foreground">🔥 최신 인기 정보</h1>
        <select className="bg-white border-2 border-gray-200 text-foreground px-4 py-2 rounded-xl text-lg font-bold shadow-sm outline-none focus:border-primary">
          <option>최신순</option>
          <option>인기순</option>
        </select>
      </div>

      <div className="flex flex-col gap-4 relative z-0">
        {posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border-2 border-dashed border-gray-200">
            <span className="text-6xl mb-4 block">📝</span>
            <p className="text-2xl font-bold text-gray-600">아직 등록된 정보가 없습니다.</p>
            <p className="text-lg text-gray-400 mt-2">우측 하단의 빨간 펜을 눌러 첫 글을 남겨보세요!</p>
          </div>
        ) : (
          posts.map((post: any) => (
            <PostCard 

              key={post.id} 
              id={post.id}
              title={post.title}
              category={post.category}
              author={post.author?.name || "익명"}
              date={
                new Date(post.createdAt).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric'})
              }
            />
          ))
        )}
      </div>

      {/* 글쓰기 플로팅 버튼 (우측 하단 고정) */}
      <div className="fixed bottom-6 w-full max-w-screen-md mx-auto pointer-events-none flex justify-end px-4 right-0 left-0 z-50">
        <Link 
          href="/write" 
          className="pointer-events-auto bg-primary text-white w-[72px] h-[72px] rounded-full flex items-center justify-center shadow-xl hover:bg-primary-dark transition-all transform hover:scale-110"
          aria-label="안내글 작성하기"
        >
          <FaPen size={28} />
        </Link>
      </div>
    </div>
  );
}
