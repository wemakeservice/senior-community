import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default function WritePage() {
  async function createPost(formData: FormData) {
    "use server"; // 백엔드 로직 (Server Action)
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as string;
    const authorName = (formData.get("authorName") as string) || "익명 시니어";

    // 1. 별명으로 유저가 없다면 투명하게(임시로) 자동 가입 처리 (토이 프로젝트 간소화)
    let user = await prisma.user.findFirst({ where: { name: authorName } });
    if (!user) {
      user = await prisma.user.create({ 
        data: { 
          name: authorName, 
          email: `${Date.now()}@temp.com`, 
          password: "none" 
        } 
      });
    }

    // 2. 입력받은 정보로 데이터베이스에 게시글(Post) 생성
    await prisma.post.create({
      data: {
        title, 
        content, 
        category, 
        authorId: user.id
      }
    });

    // 작성 직후 메인 화면으로 돌려보냅니다.
    redirect("/");
  }

  return (
    <div className="p-4 sm:p-6 min-h-full">
      <h1 className="text-[26px] font-extrabold text-gray-800 mb-6 border-b-2 border-primary pb-3">새로운 정보 나누기</h1>
      
      <form action={createPost} className="flex flex-col gap-6">
        {/* 아주 큰 폰트와 간격을 유지해 오터치가 나지 않게 설계 */}
        <div>
          <label className="block text-gray-700 font-bold mb-3 text-xl">분류 (어떤 종류의 글인가요?)</label>
          <select name="category" className="w-full bg-white border-2 border-gray-300 text-xl font-bold rounded-2xl p-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all shadow-sm">
            <option value="디지털/IT">💻 디지털/IT 기기 활용</option>
            <option value="건강/의료">🏥 건강/의료 정보</option>
            <option value="지원/정책">📄 연금/지원금 정책</option>
            <option value="생활/취미">☕ 일상 노하우/취미</option>
          </select>
        </div>
        
        <div>
          <label className="block text-gray-700 font-bold mb-3 text-xl">별명 (글쓴이 이름)</label>
          <input required name="authorName" type="text" placeholder="예: 강남할아버지" className="w-full bg-white border-2 border-gray-300 text-xl font-medium rounded-2xl p-4 shadow-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all" />
        </div>

        <div>
          <label className="block text-gray-700 font-bold mb-3 text-xl">제목</label>
          <input required name="title" type="text" placeholder="글 제목을 입력해주세요" className="w-full bg-white border-2 border-gray-300 text-xl font-medium rounded-2xl p-4 shadow-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all" />
        </div>

        <div>
           <label className="block text-gray-700 font-bold mb-3 text-xl">내용</label>
          <textarea required name="content" rows={5} placeholder="이곳에 원하시는 내용을 편하게 적어주세요." className="w-full bg-white border-2 border-gray-300 text-xl font-medium rounded-2xl p-4 shadow-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all resize-none"></textarea>
        </div>

        {/* 하단 취소/등록 듀얼 버튼 */}
        <div className="flex gap-4 mt-6">
          <Link href="/" className="flex flex-1 items-center justify-center bg-gray-200 text-gray-800 font-extrabold text-2xl py-5 rounded-2xl hover:bg-gray-300 shadow-sm transition-colors cursor-pointer">
            돌아가기
          </Link>
          <button type="submit" className="flex-1 bg-primary text-white font-extrabold text-2xl py-5 rounded-2xl shadow-md hover:bg-primary-dark transition-all transform hover:scale-[1.02]">
            등록하기
          </button>
        </div>
      </form>
    </div>
  );
}
