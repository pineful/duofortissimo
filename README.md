# Duo Fortissimo 공식 홈페이지

만돌린 박민순, 클래식기타 이철규로 구성된 듀엣 **듀오 포르티시모**의 공식 홈페이지입니다.
React + Vite로 만들었고, 빌드 결과를 GitHub Pages로 배포합니다.

- 주소: https://duofortissimo.kr
- 저장소: https://github.com/pineful/duofortissimo

## 디자인

**에디토리얼 페이퍼** — 따뜻한 종이 바탕, 비대칭 지면, 음악잡지 표지 같은 구성입니다.
색과 활자는 로고 원본(`00. 로고/시안_20260806.png`)에서 가져왔습니다.

| 쓰임 | 값 |
| --- | --- |
| 종이 | `#f5f1e8` |
| 잉크(네이비) | `#142033` |
| 골드 | `#c5a15a` (강조 글자는 `#8a6a2f`) |
| 라틴 활자 | Playfair Display (로고 워드마크와 같은 서체) |
| 한글 활자 | Noto Serif KR, Pretendard |

## 언어

여덟 개 언어를 한 페이지에서 전환합니다. 주소에 `?lang=ja`처럼 붙여도 그 언어로 열립니다.

| 코드 | 언어 | `html lang` | 본문 활자 |
| --- | --- | --- | --- |
| `ko` | 한국어 (기본) | `ko` | Noto Serif KR |
| `en` | English | `en` | Noto Serif KR (라틴) |
| `it` | Italiano | `it` | Noto Serif KR (라틴) |
| `de` | Deutsch | `de` | Noto Serif KR (라틴) |
| `ja` | 日本語 | `ja` | Noto Serif JP |
| `zh-CN` | 简体中文 | `zh-Hans` | Noto Serif SC |
| `zh-TW` | 繁體中文 | `zh-Hant` | Noto Serif TC |
| `ru` | Русский | `ru` | Noto Serif (키릴) |

- 처음 방문하면 `localStorage`의 선택 → 브라우저 언어 → 한국어 순으로 고릅니다.
- 전환기는 마스트헤드 오른쪽 끝의 작은 선택 상자이고, 고른 언어는 `duo-lang`에 남습니다.
- 언어를 바꾸면 `html lang`, 문서 제목, 설명 메타 태그도 함께 바뀝니다.

## 구조

저장소 루트는 **배포되는 사이트**이고, 소스는 `app/` 안에 있습니다.
빌드하면 `docs/`에 결과가 생기고, 같은 결과를 저장소 루트로도 복사합니다.
그래서 GitHub Pages 설정이 `/(root)`든 `/docs`든 어느 쪽이어도 같은 사이트가 열립니다.

```
index.html          배포본 (빌드 결과, 직접 고치지 않습니다)
assets/             배포본의 JS·CSS·이미지
CNAME  robots.txt  sitemap.xml  favicon-32.png  favicon-64.png  apple-touch-icon.png
.nojekyll
docs/               같은 빌드 결과의 사본
app/
  index.html        개발용 진입 파일 (메타 정보, OG 태그, 구조화 데이터, 폰트)
  vite.config.js    빌드 설정 (outDir: ../docs)
  src/
    main.jsx        React 진입점
    App.jsx         섹션 조합, 읽기 진행 막대, 언어 공급자
    i18n.jsx        언어 상태·전환 훅 (I18nProvider, useI18n)
    media.js        언어와 무관한 자산: 사진 경로, 영상 ID·썸네일, 연락처, 공연 날짜
    content/
      index.js      언어 목록, 언어 감지, ?lang= 처리
      ko.js         한국어 정본 (다른 언어는 이 구조를 그대로 따릅니다)
      en.js  it.js  de.js  ja.js  zh-CN.js  zh-TW.js  ru.js
    index.css       전체 디자인(색, 서체, 레이아웃, 모션, 언어별 조판)
    components/
      Masthead.jsx    상단 로고, 메뉴, 언어 전환기
      Cover.jsx       표지(첫 화면), 표지 도판, 차례
      Duo.jsx         듀오 소개, 사실 확인, 두 연주자 프로필
      Programme.jsx   연주 영상과 연주곡, 함께하는 앙상블
      Ensembles.jsx   관련 유튜브 채널과 대표 영상 플레이어
      Stage.jsx       문경 공연 사진, 지난 무대, 다음 무대
      Contact.jsx     섭외 문의
      Colophon.jsx    하단 로고와 링크
      shared.jsx      스크롤 등장, 주소 복사, 아이콘
  public/
    assets/
      logo-mark.png       ff 심볼 (투명 PNG, 로고 원본에서 추출)
      logo-wordmark.png   Duo Fortissimo 워드마크 (투명 PNG)
      logo-lockup.png     심볼 + 워드마크 + 한글 + MANDOLIN·GUITAR
      og-image-v3.jpg     공유 미리보기 1200×630 (og:image·twitter:image, 저장소 루트 /og-image-v3.jpg)
      og-image-v2.jpg     이전 공유 미리보기 (v3로 덮어씀, 같은 1200×630)
      photos/             2026년 9월 2일 문경 공연 사진(웹용 WebP)
      videos/             사이트에 올린 연주 영상(도판 I·II, 2026.12.17 ROTC 축하연주) — 720p MP4와 포스터 JPG
      yt-*.jpg            유튜브 영상 썸네일
      yt-ens-*.jpg        함께하는 앙상블 대표 영상 썸네일
    robots.txt  sitemap.xml  CNAME  favicon-*.png  apple-touch-icon.png
scripts/
  sync-root.mjs     docs/ → 저장소 루트 복사
```

## 콘텐츠 고치기

글은 언어별로 `app/src/content/<언어>.js`에 있고, 사진·영상 ID는 `app/src/media.js`에 있습니다.
한국어(`ko.js`)의 키 구조를 그대로 복사해 다른 언어 파일을 채우면 됩니다.

```js
// content/ko.js 의 programme.videos 항목
{ title: 'Valtzer Fantastico', sub: '환상적인 왈츠', composer: 'E. Marucelli', length: '6분 27초', place: '숭실대학교 …' }

// media.js 의 videos 항목 (순서가 같아야 합니다)
{ id: '유튜브영상ID', no: 'III', thumb: '/assets/yt-....jpg', date: '2026.10.10' }
// 사이트에 올린 MP4(도판 I·II ROTC 축하연주)는 유튜브 ID 대신 videoSrc·poster를 둡니다.
// Programme.jsx는 videoSrc가 있는 항목을 <video controls playsinline preload="metadata" poster>로 재생합니다.
{ id: 'rotc-valtzer', no: 'I', videoSrc: '/assets/videos/rotc-20261217-valtzer.mp4', poster: '/assets/videos/rotc-20261217-valtzer-poster.jpg', date: '2026.12.17' }
```

- `media.photos.members[]`: 연주자 프로필 사진 경로
- `media.photos.gallery[]`: 무대 사진 경로와 `pos`(`object-position`). 캡션과 대체 텍스트는 `content/*.js`의 `stage.gallery`에 있습니다.
- `content/*.js`의 `stage.stages`: 지난 공연은 배열 맨 위에 최신순으로 넣고, `media.js`의 `stageDates` 순서도 함께 맞춥니다. 표 위의 "지난 무대" 머리글은 `stage.pastLabel`입니다.
- `content/*.js`의 `stage.upcoming`: 예정 연주 카드입니다. `stamp`(예정 표시), `date`·`weekday`, `title`, `role`, `venue`·`place`, `note`, `link`를 채웁니다. 언어마다 날짜 표기는 `2026.12.17` 꼴로 통일하고 요일만 그 언어로 적습니다. 예정된 무대가 없으면 `upcoming: null`로 두고 `upcomingNote`(`stamp`, `note`, `link`)만 남깁니다 — Stage.jsx는 날짜 카드 대신 「다음 무대」 안내 상자만 보여 줍니다.
- `content/*.js`의 `ensembles`: 연주 섹션 끝의 「함께하는 앙상블」 블록입니다. `items[0]`은 숭실 만돌린오케스트라 동문연주단 하나이고, 순서가 `media.js`의 `ensembles`와 같아야 합니다. 단체명·소개가 먼저 오고 그 아래(데스크톱은 단체명·소개가 왼쪽, 영상이 오른쪽)에 영상 플레이어가 `items[].videos` 순서대로 쌓입니다. 영상 ID·썸네일·채널 주소와 채널 핸들은 `media.js`에, 단체명·소개·사실 항목·영상 이름표(`tag`)·제목·부제·설명(`meta`)은 `content/*.js`에 있습니다.
- 플레이어 하나를 누르면 나머지 플레이어는 썸네일로 돌아갑니다(한 번에 한 영상만 재생).
- 언어를 하나 더 넣으려면 `content/`에 파일을 만들고 `content/index.js`의 `LOCALES`에 넣습니다. `index.css`의 언어별 활자 규칙도 함께 손봅니다.

### 아직 비어 있는 자리

- 이철규 님의 학력. 확인된 것만 적는 방침이라 정기연주회 참여와 기타 발표회 연주까지만 넣었고, 출신 학교·전공은 확인되면 채웁니다.

## 관련 유튜브

연주 섹션 끝의 「함께하는 앙상블」은 숭실 만돌린오케스트라 동문연주단 유튜브 채널(@ssumo-ob, 2026년 11월 20일 확인)로 이어지고, 그 아래 두 편을 이 자리에서 바로 재생합니다.

| 영상 | ID | 내용 |
| --- | --- | --- |
| Suite "Für Wolfgang" d-moll · L. Mozart | `hySoMWFKzkg` | 2026 정기연주회 (8분 32초) |
| L'encouragement, Op. 34 · F. Sor | `rASIXVtzvPo` | 2026/10/10 기타 발표회 실황 중 41:46부터 (전체 1시간 30분, 이철규·서민석) |

영상을 바꿀 때는 `media.js`의 `ensembles[].videos[i].id`(대목부터 틀 영상은 `start`에 초)와 썸네일 파일(`public/assets/yt-ens-*.jpg`)을 함께 바꾸고, 이름표·제목·부제·설명은 여덟 언어의 `ensembles.items[].videos[i]`에 같은 순서로 적습니다.

## 연주 영상(도판 I·II · ROTC 축하연주)

2026년 12월 17일 대한민국 ROTC 서울북부지회 정기총회 및 제14·15대 회장 이·취임식 축하연주 두 편은 유튜브 임베드가 아니라
저장소에 올린 MP4(`public/assets/videos/`)로 연주 섹션 첫 자리에서 바로 재생합니다. 둘 다 인트로 타이틀 카드(4.2초)와
아웃트로 로고·홈페이지 카드(4.2초)를 붙여 편집했고, 아래는 웹 배포용 720p H.264(CRF 대신 목표 비트레이트) 파일입니다.

| 도판 | 파일 | 길이 | 크기 | 원본 · 마스터(1080p, 미게시) |
| --- | --- | --- | --- | --- |
| I | `rotc-20261217-valtzer.mp4` | 6분 12초(372초) | 53.2MB | `2026_12_17_22_56.mp4` → Drive `2026년 12월 17일 ROTC 이취임식 연주` 폴더의 `DuoFortissimo_20261217_ROTC_ValtzerFantastico_1080p.mp4` |
| II | `rotc-20261217-santa.mp4` | 1분 17.5초(77.5초) | 13.9MB | `2026_12_17_22_55.mp4` → 같은 폴더의 `DuoFortissimo_20261217_ROTC_SantaClausMarch_1080p.mp4` |

포스터(`rotc-20261217-valtzer-poster.jpg`·`rotc-20261217-santa-poster.jpg`)는 본편 연주 장면에서 뽑은 1280×720 프레임입니다.
ROTC 행사 사진은 방침상 홈페이지에 올리지 않았습니다. 영상을 바꿀 때는 `public/assets/videos/`의 파일과 `media.js`의 `videoSrc`·`poster`,
`content/*.js`의 `programme.videos` 항목(제목·부제·작곡·길이·장소)을 같은 순서로 바꿉니다.

## 이미지

`app/public/assets/photos/`의 사진은 공식 스튜디오 포트레이트와, 2026년 9월 2일 경북 문경 쌍용양회 공장에서 열린
「재생의 선율 RE;BASIN」 클래식 콘서트에서 찍은 것입니다.

| 파일 | 내용 |
| --- | --- |
| `hero-*.webp` | 표지 도판. 공식 스튜디오 포트레이트 — 왼쪽 클래식기타 이철규, 오른쪽 만돌린 박민순 (4:3 가로) |
| `duo-*.webp` | 듀오 소개 도판. 무대에서 함께 연주하는 두 사람 (2026.09.02) |
| `player-*.webp` | 연주자 프로필. 박민순은 문경 공연장(2026.09.02), 이철규는 무대에서 클래식기타를 연주하는 모습 |
| `stage-*.webp` | 무대 사진 네 장 |

원본은 구글 드라이브 `듀오 포르티시모` 폴더에 있습니다. 사진을 바꿀 때는 같은 비율로 잘라
WebP로 저장하고 파일 이름을 유지하면 됩니다. 표지와 공유 미리보기(`og-image-v3.jpg`)는
두 사람이 함께 나온 사진을 씁니다.

## 로컬에서 보기

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build    # docs/ 로 빌드한 뒤 저장소 루트로 복사
npm run preview  # 빌드 결과 확인
```

## 배포

`main` 브랜치를 그대로 올리면 GitHub Pages가 1분 안에 다시 배포합니다.

```bash
cd app && npm run build
cd .. && git add -A && git commit -m "content: 공연 소식 갱신" && git push
```

`app/public/CNAME`에 `duofortissimo.kr`이 들어 있어 빌드 결과마다 함께 복사됩니다.

## 도메인과 인증서

DNS는 호스팅케이알(ns1~4.hosting.co.kr)에서 관리하며, GitHub Pages를 가리키도록 설정돼 있습니다.

- `duofortissimo.kr` A 레코드: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `www.duofortissimo.kr` CNAME: pineful.github.io
- 인증서: Let's Encrypt, `duofortissimo.kr`과 `www.duofortissimo.kr` 포함
