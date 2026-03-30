# 02. API 명세 (API Spec)

## 기본 정보
- **Base URL**: `/api/v1`
- **응답 형식**: JSON `{"success": true, "data": ...}`

## 엔드포인트 목록

| Method | Path | 설명 | 인증 필요 |
|--------|------|------|-----------|
| `POST` | `/api/v1/auth/register` | 사용자 간단 회원가입 | 아님 |
| `GET`  | `/api/v1/posts` | 메인 커뮤니티 게시글 목록 조회 (페이지네이션) | 아님 |
| `GET`  | `/api/v1/posts/[id]` | 특정 게시글 상세 조회 | 아님 |
| `POST` | `/api/v1/posts` | 새로운 정보 공유 글 쓰기 | **필요** |

*NextAuth.js 가 기본 제공하는 로그인/로그아웃(`/api/auth/*`)은 그대로 활용합니다.*
