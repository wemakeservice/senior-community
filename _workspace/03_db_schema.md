# 03. DB 스키마 (DB Schema)

## 테이블 정의

### 1. User (회원 테이블)
시니어들이 가입할 수 있도록 항목을 최소화합니다.
| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|---------|------|
| `id` | String | PK, CUID | 고유 식별자 |
| `name` | String | | 닉네임 (게시판 노출용) |
| `email` | String | Unique | 로그인 ID 용도 |
| `password` | String | | 암호화된 비밀번호 |
| `role` | Enum | Default "USER" | 일반 사용자 / 관리자 |
| `createdAt` | DateTime | 생성을 위한 타임스탬프 | 가입일 |

### 2. Post (정보 게시글 테이블)
| 컬럼 | 타입 | 제약조건 | 설명 |
|------|------|---------|------|
| `id` | String | PK, CUID | 게시글 고유 식별자 |
| `title` | String | | 글 제목 (크고 명확하게) |
| `content` | Text | | 글 본문 |
| `category` | String | | "건강", "디지털", "일상팁" 분류 |
| `authorId` | String | FK (User.id) | 작성자 식별자 |
| `imageUrl` | String | Nullable | 썸네일/사진 이미지 |
| `createdAt` | DateTime | | 작성일 |

*토이 프로젝트 목적상 댓글 기능이나 복잡한 좋아요(Like) 시스템은 제외하고, 코어 정보 읽기와 쓰기에 집중한 미니멀 스키마입니다.*
