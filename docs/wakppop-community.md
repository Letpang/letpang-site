# 왁뿌팝 소식·장난감 요청 게시판

게시판은 기존 Supabase `younghwapop` 프로젝트에 `wakppop_` 전용 테이블로 저장됩니다. 기존 앱 테이블은 수정하지 않았습니다. 웹사이트는 공개용 publishable 키만 사용하며 관리자 키를 포함하지 않습니다.

## 글 쓰기

[Supabase Table Editor](https://supabase.com/dashboard/project/zwjecfhatrcgbzkzkwzv/editor)에서 `wakppop_posts`를 선택하고 Insert row로 글을 추가합니다.

- `slug`: 영문 소문자·숫자·하이픈, 예: `peach-squishy`
- `title`: `{"ko":"제목","en":"Title","ja":"タイトル"}`
- `body`: 같은 언어별 JSON 형식의 본문. 줄바꿈은 `\n`으로 표현합니다.
- `published`: 준비되면 true. false면 비공개입니다.
- `created_at`: 자동 입력됩니다.

글은 사이트 재배포 없이 페이지를 다시 열면 반영됩니다. 필요하면 Codex에 글 내용을 전달해 게시를 요청할 수 있습니다.

## 댓글 승인·답글

`wakppop_comments`를 선택합니다. 새 글의 `status`는 항상 `pending`입니다.

- 공개 승인: `status`를 `approved`로 변경
- 비공개 유지·반려: `rejected`로 변경
- 운영자 답글: `reply`에 작성. 승인된 댓글 아래에 표시됩니다.
- `topic`이 `requests`면 장난감 요청, 나머지는 소식 글의 slug입니다.

승인 전 글은 공개 API로도 읽을 수 없습니다. 익명 사용자는 글을 직접 승인하거나 수정할 수 없습니다. 공개 댓글은 최근 50개, 소식은 최근 20개를 표시합니다. 닉네임은 로그인 계정이 아니므로 신원을 보증하지 않습니다.

스팸 방지: 닉네임 2~24자, 본문 5~1000자, 링크 금지, 닉네임당 시간당 3건, 전체 시간당 30건, 승인 대기 최대 500건. 제한은 DB에서 트랜잭션 잠금으로 적용합니다. 연락처·이메일을 입력받지 않습니다.

## 연결 및 검증

`lib/wakppop-community-config.json`은 공개 키 설정입니다. `supabase/wakppop-community.sql`은 신규 설치용 스키마이며 이미 설치한 DB에 다시 실행하지 않습니다.

검증: 공개 소식 조회 / 댓글 저장 / 미승인 비공개 / 직접 INSERT 및 자기 승인 차단 / 잘못된 입력 차단.
