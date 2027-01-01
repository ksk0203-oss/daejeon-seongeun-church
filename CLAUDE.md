# 작업 지침

## 찬송가 악보 파일
- 주보에 쓰는 찬송가 악보는 아래 폴더에서 찾아서 작업한다.
  - 사용자 PC 경로: `E:\Dropbox\교회별 자료\교회 자료\새찬송가 악보`
  - 클라우드 세션에서는 PC 경로를 열 수 없으므로, 연결된 Dropbox의 `/교회별 자료/교회 자료/새찬송가 악보`를 사용한다.
- 파일명 형식: `새찬송가_번호3자리장.jpg` (예: `새찬송가_091장.jpg`)
- 찾은 파일은 해당 부서 폴더의 `hymns/`(예: `청소년부/hymns/`)에 같은 이름으로 복사하고, 주보 데이터(`data/posts.json`)의 `sheetUrl`을 `../hymns/새찬송가_번호장.jpg`로 연결한다.
- 악보를 이 폴더에서 찾을 수 있으면 사용자에게 다시 묻지 않는다.

## 주보 작업 (청소년부 등)
- "주보 만들어줘/수정해줘"라는 요청을 받으면, 찬송가 악보와 성경 본문은 사용자에게 달라고 하지 말고 직접 찾아서 넣는다.
  - **찬송가 악보:** 위 Dropbox 폴더에서 해당 번호 파일을 찾아 `hymns/`에 복사하고 `sheetUrl`로 연결한다.
  - **성경 본문:** 새한글성경 본문을 대한성서공회(bskorea.or.kr) 등에서 찾아 `verseText`(절 번호 + 본문)와 `verseVersion: "새한글성경"`으로 넣는다. 다른 번역본이나 기억에 의존한 본문을 새한글성경으로 표기하지 않는다.
- 설교 자료(docx 등)에 인용된 본문이 있어도 주보에는 성경봉독 본문만 넣는다.
- 반복해서 되묻지 않는다. 정말 찾을 수 없을 때(파일 없음, 사이트 접속 차단 등)만 무엇이 왜 막혔는지 한 번에 간단히 알린다.
- 작업이 끝나면 PR을 만들어 `main`에 머지해야 사이트에 반영된다.

## 청년부 주보 데이터 형식 (`청년부/data/posts.json`)
청년부는 위의 `sheetUrl`/`verseText`가 아니라 `toggle` 형식을 쓴다.
- 찬송가: `{ "role": "찬양", "who": "찬 270", "toggle": { "type": "sheet", "label": "찬 270 ♪", "image": "../hymns/새찬송가_270장.jpg" } }` (악보 파일은 `청년부/hymns/`)
- 성경봉독: `toggle`의 `type: "verse"`, `version: "새한글성경"`, `verses: [{ "num": 1, "text": "..." }]`
  - 본문이 두 곳이면 `{ "heading": "요한복음 9:1-5" }` 줄로 구분한다.
  - 시처럼 줄을 바꿔야 하는 본문은 `text`에 `\n`을 넣는다(화면에서 그대로 줄바꿈된다).
- 광고에 이미지를 넣을 때: `notices[].image` = `{ "src": "../movies/파일.jpg", "full": "../movies/원본.jpg", "alt": "..." }` (`full`은 누르면 크게 볼 때 쓰는 원본, 선택)
- 화면 스타일(`assets/style.css`)을 바꾸면 `index.html`, `archive.html`, `posts/detail.html`의 `style.css?v=` 숫자를 함께 올린다.
- 이 환경에서는 Dropbox 파일을 찾을 수는 있어도, 내려받는 서버(`dropboxusercontent.com`)가 막혀 있을 수 있다. 막혀 있으면 우회하지 말고, 사용자가 채팅에 첨부한 파일을 쓰거나 허용 도메인 추가를 요청한다.

## Word(.docx) 작업 공통 규칙
- docx를 만들거나 고칠 때는 항상 기본 단락 서식(`styles.xml`의 `pPrDefault`)에 `<w:autoSpaceDE w:val="0"/><w:autoSpaceDN w:val="0"/>`를 넣는다. 없으면 Word가 한글·숫자 사이를 자동으로 띄워 "9절"이 "9 절"처럼 벌어진다.
- 파일 저장 직후 `word/styles.xml`에 `autoSpaceDN` 값이 0인지 확인한다.

## 청소년부 주보 2027 (청소년부/data/posts.json 추가 필드)
- 자동 생성 스크립트: `E:\GoogleDrive\클로드 코드\설교 준비\_build\youth_bulletin.py <주보데이터.json>` (posts.json 갱신 + `thumbs/` 썸네일 + `s/` 공유 페이지 + `media/` 그림·영상 복사)
- 찬송가 악보 원본은 이제 `E:\GoogleDrive\교회별 자료\교회 자료\새찬송가 악보` (Dropbox에서 이전)
- 선택 필드: `image`(설교 그림), `video`{src,poster,title}(인트로 영상), `songs`[{title,url,label}], `notes`{blanks:[{before,answer,after}], memo}, `daily`[{day,ref,version,text[]}](하루 1구절), 설교 항목의 `series`
- 예배 순서는 역할 이름으로 3단계(예배로 나아감 / 말씀과 나눔 / 보냄과 축복)로 자동 묶인다. 새 역할 이름은 `posts/detail.html`의 `GROUPS`에 추가.
- 화면 스타일은 `assets/style-2027.css`, 공통 함수는 `assets/app-2027.js`. 바꾸면 세 페이지의 `?v=` 숫자를 함께 올린다.
