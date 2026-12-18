// 사진·영상·연락처처럼 언어와 무관한 자산만 담습니다. 글은 content/<언어>.js에 있습니다.

export const site = {
  name: 'Duo Fortissimo',
  email: 'pineful@gmail.com',
  // 대표 채널은 듀오 포르티시모 공식 채널입니다. (2026-11-26 교체 · 이전 @MinSoonPark)
  youtube: 'https://www.youtube.com/@duofortissimo',
  domain: 'duofortissimo.kr',
}

export const photos = {
  hero: {
    src: '/assets/photos/hero-1400.webp',
    srcset: '/assets/photos/hero-700.webp 700w, /assets/photos/hero-1400.webp 1400w',
    width: 1400,
    height: 1050,
  },
  duo: {
    src: '/assets/photos/duo-1200.webp',
    srcset: '/assets/photos/duo-600.webp 600w, /assets/photos/duo-1200.webp 1200w',
    width: 1200,
    height: 900,
  },
  members: [
    {
      src: '/assets/photos/player-park-960.webp',
      srcset: '/assets/photos/player-park-480.webp 480w, /assets/photos/player-park-960.webp 960w',
      alt: '만돌린을 든 박민순, 문경 쌍용양회 공장 공연장에서',
      caption: '2026년 9월 2일, 문경 공연장에서',
    },
    {
      src: '/assets/photos/player-lee-960.webp',
      srcset: '/assets/photos/player-lee-480.webp 480w, /assets/photos/player-lee-960.webp 960w',
      alt: '무대에서 클래식기타를 연주하는 이철규',
      caption: '무대에서 클래식기타를 연주하는 이철규',
    },
  ],
  gallery: [
    { src: '/assets/photos/stage-chairs-1040.webp', small: '/assets/photos/stage-chairs-520.webp', pos: 'center 40%' },
    { src: '/assets/photos/stage-banner-1040.webp', small: '/assets/photos/stage-banner-520.webp', pos: 'center 45%' },
    { src: '/assets/photos/stage-empty-1040.webp', small: '/assets/photos/stage-empty-520.webp', pos: 'center 42%' },
    { src: '/assets/photos/stage-wall-1040.webp', small: '/assets/photos/stage-wall-520.webp', pos: '72% center' },
  ],
}

// 도판 I·II는 2026년 12월 17일 대한민국 ROTC 서울북부지회 정기총회 및 제14·15대 회장 이·취임식
// 축하연주 실황입니다. 유튜브 임베드가 아니라 사이트에 올린 MP4(videoSrc)를 그 자리에서 바로 재생합니다.
// (2026-12-18 편집 · 인트로 타이틀 카드 4.2초 + 본편 + 아웃트로 로고 카드 4.2초 · 웹 배포용 720p H.264)
// 포스터(poster)는 본편 연주 장면에서 뽑은 1280×720 프레임이고, 길이는 원본 실황 길이를 적었습니다.
//
// 도판 III·IV는 2026년 10월 10일 기타발표회 실황을 듀오 포르티시모 공식 채널(@duofortissimo)에 올린 영상입니다.
// (2026-11-26 확인 · 제목 'Valtzer Fantastico (E. Marucelli) — Duo Fortissimo | 2026.10.10 성음아트센터'·
// 'Santa Claus March (F. Vokoun) — Duo Fortissimo | 2026.10.10 성음아트센터' · 재생 시간 6:20·2:35 · 고화질(1080p) 처리 완료)
// 두 편 모두 1080p(FHD) 원본이라 썸네일도 maxresdefault(1280x720)를 그대로 받아 저장했습니다.
// 위아래·좌우에 검은 여백은 없습니다.
//
// 도판 V는 2026년 9월 1일 보정동 카페거리 '보카' 앞에서 한 실제 야외 버스킹 영상입니다.
// (2026-11-20 확인 · 제목 '20260901 버스킹 Valtzer Fantastico' · 6분 30초)
// 썸네일은 그 영상의 유튜브 최대 해상도(1280x720)를 받아 저장한 것입니다.
//
// 2026-12-18 ROTC 두 편이 맨 앞(도판 I·II)으로 들어오면서 이전 도판 I~III은 도판 III~V로 번호가 하나씩 밀렸습니다.
// (이전 도판 III(6RDwFnw-o40)은 연습실 리허설 영상이라 야외 버스킹으로 잘못 소개되던 것을 2026-11-20 바로잡았고,
//  이전 도판 I·II는 이철규 님 개인 채널의 같은 연주 영상이었다가 2026-11-26 공식 채널 1080p 영상으로 바꾼 것입니다.)
export const videos = [
  {
    id: 'rotc-valtzer',
    no: 'I',
    videoSrc: '/assets/videos/rotc-20261217-valtzer.mp4',
    poster: '/assets/videos/rotc-20261217-valtzer-poster.jpg',
    date: '2026.12.17',
  },
  {
    id: 'rotc-santa',
    no: 'II',
    videoSrc: '/assets/videos/rotc-20261217-santa.mp4',
    poster: '/assets/videos/rotc-20261217-santa-poster.jpg',
    date: '2026.12.17',
  },
  { id: '6KDGaBLX55Y', no: 'III', thumb: '/assets/yt-6KDGaBLX55Y.jpg', date: '2026.10.10' },
  { id: '42I6Bqqb0_0', no: 'IV', thumb: '/assets/yt-42I6Bqqb0_0.jpg', date: '2026.10.10' },
  { id: 'xnnB6MzRUFA', no: 'V', thumb: '/assets/yt-xnnB6MzRUFA.jpg', date: '2026.09.01' },
]

export const stageDates = ['2026.12.17', '2026.10.10', '2026.09.02', '2026.09.01']

// 박민순이 함께 서는 단체. 채널 주소와 대표 영상은 실제 유튜브에서 확인한 것입니다.
// (2026-11-20 확인 · oEmbed 200 · 유튜브 채널 @ssumo-ob)
// 두 번째 영상은 2026/10/10 기타 발표회 전체 실황(rASIXVtzvPo)이고,
// 설명란 타임스탬프의 41:46(L'Encouragement, Op. 34 · 이철규·서민석)부터 재생되도록 start를 두었습니다.
// 41:46 장면의 썸네일(yt-ens-lenc-rASIXVtzvPo-4146.jpg)은 그 영상 41:46 무렵(2516~2529초) 프레임을
// 유튜브 플레이어에서 1080p로 받아 1280x720으로 잘라 저장한 것입니다. 화면에 깔린 자막·조작 막대는 없습니다.
// (2026-11-20 확인 · oEmbed 200 · 유튜브 채널 @ssumo-ob)
export const ensembles = [
  {
    key: 'ssumo',
    channel: 'https://www.youtube.com/@ssumo-ob',
    handle: '@ssumo-ob',
    videos: [
      { id: 'hySoMWFKzkg', thumb: '/assets/yt-ens-hySoMWFKzkg.jpg' },
      { id: 'rASIXVtzvPo', start: 2506, thumb: '/assets/yt-ens-lenc-rASIXVtzvPo-4146.jpg' },
    ],
  },
]
