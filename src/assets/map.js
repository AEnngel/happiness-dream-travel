/* ── 🍽️ 국내 맛집 지도 ─────────────────────────────────────────────
   챕터 9의 86곳을 실제 좌표로 찍고, 구(지역구)별 필터·색으로 나눕니다.
   핀을 누르면 지도 아래 카드 시트에 요약과 카카오맵 길찾기가 열립니다.
   좌표: 2026-12-06 카카오맵 / 구글 지도 기준, 2026-12-16 마포구 아티스지 추가(동교동 170-11 = 어울마당로 153-1 좌표). 가게 정보는 국내 전부 카카오맵. 타일: OpenStreetMap.
   2026-12-18 용산구 양도락 추가(카카오맵 장소 1296085141, 37.52437, 126.95977).
   2026-12-18 서울 데이트 카페 6곳(13~18번) 추가 — 카카오맵 장소 좌표 그대로, 송파구·서대문구·성동구 색을 더했습니다.
   2026-12-21 서울 카페 11곳(19~29번, X @yeeijx 추천) 추가 — 카카오맵 등록 장소 좌표 그대로.
   2026-12-23 대전 11곳·서울 6곳·파주 1곳·전주 1곳(30~48번) 추가 — 카카오맵 등록 장소 좌표 그대로,
   광진구·성북구·대전 중구·대전 서구·파주시·전주시 완산구 색을 더했습니다.
   2026-12-27 옹뜌(49)·반가워요오늘(50)·곳간집(51)·밀곳간(52) 추가 — 네이버 지도 좌표 기준, 대전 동구 색을 더했습니다.
   2026-12-27 2차 마타사(53)·012(54)·레귤러서비스(55)·융프라우(56)·타카사(57)·유에린(58)·피넛버터바나나(59)·앤드밀 성수점(60)·레이지 레이디 케이크(61)·사이 도산(62) 추가 — 네이버 지도 좌표 기준, 강남구 색을 더했습니다.
   2026-12-27 3차 티살롱 바이 팔레드 신(63)·연남살롱(64)·라프하우스(65) 추가.
   2026-12-28 프뤼테 마지 연남점(66)·휴고살롱(67)·피자네버슬립스 합정상수점(68)·노호마리노 합정본점(69)·카페 트웰브(70)·1997영국집(71)·오쁘띠베르(72) 추가 — 창원 성산구 색을 더했습니다.
   2026-12-29 엘라제인커피(73)·리카바이파프리카(74)·오도넛 한남(75)·아따(76) 추가 — 카카오맵 등록 장소 좌표 그대로, 수원시 팔달구 색을 더했습니다.
   2026-12-29 2차 잠시(77)·착한곱창(78)·카페 크림시크(79) 추가 — 카카오맵 등록 장소 좌표 그대로(청파동·신촌·명동).
   2026-12-30 기우림 만두(80) 추가 — 카카오맵 등록 장소 770077723 좌표 그대로(송파구 송파동 · 송파역 도보 7분).
   2026-12-30 3차 넉아웃(81)·굿모닝홍콩(82)·버드나무브루어리(83)·쉘리스(84)·앤덴(85) 추가 — 카카오맵 등록 장소 좌표 그대로(부산 부전동·전포동, 강릉 홍제동·사천면, 구미 신평동). 강릉시·구미시 색을 더했습니다.
   2027-01-01 디어블랑제 에센브르점(86) 추가 — 카카오맵 등록 장소 1084318284 좌표 그대로(노원구 중계동 · 중계역 도보 4분). 노원구 색을 더했습니다.
   ─────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var GU_COLOR = {
    "종로구": "#d1543f",
    "중구": "#2f6fae",
    "마포구": "#c2437f",
    "용산구": "#7b5bb8",
    "영등포구": "#2f8f5b",
    "송파구": "#2f8f8f",
    "서대문구": "#8a5f3a",
    "성동구": "#7a8b2f",
    "광진구": "#3d7fb0",
    "성북구": "#5f8f4a",
    "부산진구": "#c08a1e",
    "대전 중구": "#b3541e",
    "대전 서구": "#2a8a8c",
    "파주시": "#8a6fb0",
    "전주시 완산구": "#a8567a",
    "대전 동구": "#b08a1f",
    "강남구": "#b05fa8",
    "창원 성산구": "#3f8f7a",
    "수원시 팔달구": "#9b5c2e",
    "강릉시": "#1b7f9e",
    "구미시": "#8a4f6a",
    "노원구": "#a13d5c"
  };
  var REGION_KEYS = { "seoul": "서울", "daejeon": "대전", "gyeongnam": "경남", "gyeonggi": "경기" };

  var PLACES = [
    { no: 1, card: "p1", name: "포시즌스 호텔 서울 유유안", gu: "종로구", region: "서울",
      lat: 37.570657, lng: 126.975521, cat: "광둥식 중식 · 미쉐린 1스타",
      hours: "점심 11:30—14:30 · 저녁 17:30—21:30", price: "런치 딤섬 138,000원",
      book: "네이버 예약 · 02-6388-5500", place: "http://place.map.kakao.com/27464311" },
    { no: 2, card: "p2", name: "후니도니", gu: "종로구", region: "서울",
      lat: 37.570933, lng: 126.980123, cat: "돈가스 · 종로 지하상가",
      hours: "평일 11:00—20:30 · 토·일 휴무", price: "바삭돈까스 10,500원",
      book: "예약 없음 · 웨이팅", place: "http://place.map.kakao.com/27271374" },
    { no: 3, card: "p3", name: "고트델리 서촌", gu: "종로구", region: "서울",
      lat: 37.579949, lng: 126.968249, cat: "샌드위치·피자 · 서촌",
      hours: "매일 11:30—21:00", price: "잠봉뵈르 10,000원",
      book: "예약 없음", place: "http://place.map.kakao.com/64206770" },
    { no: 4, card: "p4", name: "울프강 스테이크하우스 광화문점", gu: "중구", region: "서울",
      lat: 37.568274, lng: 126.975854, cat: "스테이크·립 · 광화문",
      hours: "매일 11:00—22:00", price: "런치 코스 125,000원",
      book: "네이버 예약 · 0507-1429-9088", place: "http://place.map.kakao.com/1760459874" },
    { no: 5, card: "p5", name: "웨스틴 조선 서울 스시조", gu: "중구", region: "서울",
      lat: 37.564491, lng: 126.980034, cat: "스시 오마카세 · 소공동",
      hours: "오마카세 런치 12:00 · 디너 18:00", price: "디너 오마카세 350,000원",
      book: "매월 1일 09:00 전화 · 02-317-0373", place: "http://place.map.kakao.com/21306205" },
    { no: 6, card: "p6", name: "유가", gu: "중구", region: "서울",
      lat: 37.556670, lng: 126.981473, cat: "중식 · 회현",
      hours: "평일 11:00—21:00 · 일 휴무", price: "짜장면 7,000원",
      book: "예약 없음", place: "http://place.map.kakao.com/19736781" },
    { no: 7, card: "p7", name: "주깨로 Zucchero", gu: "중구", region: "서울",
      lat: 37.557299, lng: 127.010838, cat: "생면 파스타 · 신당",
      hours: "점심 목·금·토 · 저녁 화~토", price: "메인 2만~3만 원대",
      book: "네이버 예약 · 점심·저녁 각 8명", place: "http://place.map.kakao.com/1860405998" },
    { no: 8, card: "p8", name: "ARTEASG 아티 홍대점", gu: "마포구", region: "서울",
      lat: 37.55684, lng: 126.926843, cat: "밀크티·생과일 티 · 홍대",
      hours: "평일 10:00—23:00 · 토·일 10:00—02:00", price: "버블 블랜드 7,900원 · 밀크티 4,900원~",
      book: "예약 없음 · 현장 주문 (당도·얼음 선택)",
      place: "https://map.kakao.com/link/map/ARTEASG%20%EC%95%84%ED%8B%B0%20%ED%99%8D%EB%8C%80%EC%A0%90,37.55684,126.926843" },
    { no: 9, card: "p9", name: "토마라멘 용산본점", gu: "용산구", region: "서울",
      lat: 37.540322, lng: 126.967710, cat: "토마토 라멘 · 원효로",
      hours: "평일 11:00—20:30 · 주말 11:30—21:00", price: "토마토라멘 11,000원",
      book: "캐치테이블 대기", place: "http://place.map.kakao.com/2036082708" },
    { no: 10, card: "p10", name: "아루히 나나", gu: "영등포구", region: "서울",
      lat: 37.521015, lng: 126.923992, cat: "이자카야 코스 · 여의도",
      hours: "디너 17:00—23:30 · 일 휴무", price: "2인 코스 59,000원",
      book: "캐치테이블 · 예약금 디너 25,000원", place: "http://place.map.kakao.com/1017508781" },
    { no: 11, card: "p11", name: "치킨버거클럽", gu: "부산진구", region: "부산",
      lat: 35.152379, lng: 129.066237, cat: "수제 치킨버거 · 부산 전포",
      hours: "매일 11:40—21:00 (브레이크 16—17)", price: "클래식버거 8,500원",
      book: "예약 없음", place: "http://place.map.kakao.com/1793488247" },
    { no: 12, card: "p12", name: "양도락", gu: "용산구", region: "서울",
      lat: 37.524367, lng: 126.959775, cat: "양꼬치 · 훠궈 무한리필 · 이촌동",
      hours: "화~일 14:00—01:00 · 월 16:00—01:00", price: "꼬치 250g 18,000원~ · 2인분 이상 훠궈 서비스",
      book: "예약 가능 · 02-749-9888", place: "https://place.map.kakao.com/1296085141" },
    { no: 13, card: "p13", name: "아이스버그 라운지", gu: "영등포구", region: "서울",
      lat: 37.514761, lng: 126.890906, cat: "디저트·시그니처 커피 + 칵테일바 · 문래창작촌",
      hours: "화~일 12:00—24:00 (라스트오더 23:30) · 월 휴무", price: "디 아이스버그 8,000원 · 티라미수 10,000원",
      book: "예약 없음 · 주말 오후 대기", place: "http://place.map.kakao.com/1354591213" },
    { no: 14, card: "p14", name: "파사도 망원", gu: "마포구", region: "서울",
      lat: 37.555787, lng: 126.905568, cat: "갤러리 카페 · 시즌 전시 · 망원동",
      hours: "매일 12:00—23:00 · 브레이크 없음 · 연중무휴", price: "파사도슈페너 7,500원 · 파사도라떼 6,000원",
      book: "예약 없음 · 건물 앞 공영주차장", place: "http://place.map.kakao.com/739373855" },
    { no: 15, card: "p15", name: "피롤츠커피하우스 숙대입구역점", gu: "용산구", region: "서울",
      lat: 37.542970, lng: 126.972245, cat: "옛 다방 감성 · 비엔나커피 · 갈월동",
      hours: "매일 11:30—22:00 · 연중무휴", price: "비엔나커피 7,000원 · 카라멜 푸딩 8,500원",
      book: "예약 없음", place: "http://place.map.kakao.com/901457736" },
    { no: 16, card: "p16", name: "프랭크커핀바 잠실점", gu: "송파구", region: "서울",
      lat: 37.509281, lng: 127.110851, cat: "에스프레소바 · 크로플 · 송리단길",
      hours: "월~금 12:00—22:00 · 토·일 11:00—22:00 (라스트오더 21:30)", price: "프랭크커피 6,000원 · 피스타치오 티라미수 9,000원",
      book: "예약 없음 · 주차 불가 · 반려견 동반", place: "http://place.map.kakao.com/2074695875" },
    { no: 17, card: "p17", name: "카페 모래내 1번지", gu: "서대문구", region: "서울",
      lat: 37.569791, lng: 126.913351, cat: "프릳츠 원두 · 수제 디저트 · 남가좌동",
      hours: "화~일 11:00—21:30 (라스트오더 21:20) · 월 휴무", price: "아메리카노 4,000원 · 브라운치즈 크로플 10,800원",
      book: "예약 없음 · 주차 12대", place: "http://place.map.kakao.com/651160633" },
    { no: 18, card: "p18", name: "갈십리", gu: "성동구", region: "서울",
      lat: 37.558925, lng: 127.040446, cat: "앤틱 디저트 카페 · 1·2층 · 행당동",
      hours: "매일 10:30—22:30 · 연중무휴", price: "커스터드 푸딩 6,000원 · 밀크티 바스크 7,500원",
      book: "예약 없음 · 생크림 케이크만 사전 예약", place: "http://place.map.kakao.com/231920851" },
    { no: 19, card: "p19", name: "퍼머넌트해비탯", gu: "성동구", region: "서울",
      lat: 37.548506, lng: 127.042958, cat: "디저트 카페 · 서울숲 · 4층",
      hours: "매일 11:00—19:30 · 연중무휴", price: "커피 5,500원~ · 계절 디저트",
      book: "예약 없음 · 주말 대기", place: "http://place.map.kakao.com/777448375" },
    { no: 20, card: "p20", name: "비지터 visitor coffee", gu: "종로구", region: "서울",
      lat: 37.581079, lng: 126.966940, cat: "수제 소르베 · 스모어 에스프레소 · 서촌",
      hours: "매일 12:00—21:00", price: "스모어 에스프레소 6,500원 · 소르베 6,500원",
      book: "예약 없음 · 반려견 동반", place: "http://place.map.kakao.com/1924769270" },
    { no: 21, card: "p21", name: "아케이드 토오베", gu: "중구", region: "서울",
      lat: 37.567420, lng: 126.977873, cat: "티 카페 · 시청 프레스센터 지하",
      hours: "월~목 12:00—20:30 · 금~일 12:00—21:00", price: "피치 우롱 11,000원 · 이스파한 빙수 19,000원",
      book: "예약 없음 · 웨이팅 · 1인 1메뉴", place: "http://place.map.kakao.com/404279844" },
    { no: 22, card: "p22", name: "이스트만 Eastman", gu: "종로구", region: "서울",
      lat: 37.570764, lng: 127.010138, cat: "카페·바 · 흥인지문 뷰 · 동대문",
      hours: "매일 09:00—01:00 (19:00부터 바 메뉴)", price: "이스트 라떼 7,000원 · 티라미수 9,000원",
      book: "캐치테이블 원격 웨이팅 · 노키즈존", place: "http://place.map.kakao.com/1974789422" },
    { no: 23, card: "p23", name: "도탑다 dotopda", gu: "중구", region: "서울",
      lat: 37.565853, lng: 126.992869, cat: "매거진 리딩 카페 · 을지로3가 · 일본 빈티지",
      hours: "12:00—20:00 · 수 휴무", price: "핸드드립 커피 6,000원",
      book: "예약 없음 · 주말 웨이팅", place: "http://place.map.kakao.com/1155708376" },
    { no: 24, card: "p24", name: "애락 ELAK", gu: "중구", region: "서울",
      lat: 37.563672, lng: 127.011420, cat: "핸드드립 카페 · 신당동 · 빈티지",
      hours: "매일 08:00—20:00 (라스트오더 19:30)", price: "애락 블랜딩 5,800원 · 슬픔말고사랑라테 7,000원",
      book: "예약 없음 · 반려견 동반", place: "http://place.map.kakao.com/596520774" },
    { no: 25, card: "p25", name: "mk2 MK2", gu: "종로구", region: "서울",
      lat: 37.579527, lng: 126.972490, cat: "빈티지 가구 카페 · 서촌 · 그라니타",
      hours: "매일 12:00—21:00 (라스트오더 20:30)", price: "그라니타 6,000원 · 레귤러 6,000원",
      book: "예약 없음 · 현장 웨이팅 · 2시간", place: "http://place.map.kakao.com/15815825" },
    { no: 26, card: "p26", name: "녹사 noc.xa", gu: "용산구", region: "서울",
      lat: 37.534546, lng: 126.988353, cat: "카페·바 · 이태원 녹사평 · 루프탑",
      hours: "매일 13:00—01:00 (카카오맵 12.09 기준)", price: "녹사 블렌드 7,000~7,500원 · 참외 그릭요거트 9,000원",
      book: "예약 없음 · QR 주문 · 반려견 동반", place: "http://place.map.kakao.com/574592956" },
    { no: 27, card: "p27", name: "빌라커피바 Villa Coffee Bar", gu: "용산구", region: "서울",
      lat: 37.544697, lng: 126.984905, cat: "루프탑 카페 · 해방촌 · 남산뷰",
      hours: "화~금 12:00—20:00 · 토·일 11:00—21:00 · 월 휴무", price: "아메리카노 5,800원 · 라테 6,200원",
      book: "예약 없음 · 반려견 동반", place: "http://place.map.kakao.com/1978415596" },
    { no: 28, card: "p28", name: "비번 BIBUN", gu: "마포구", region: "서울",
      lat: 37.554706, lng: 126.905026, cat: "디저트 카페 · 망원동 골목 3층",
      hours: "월~금 12:00—18:00 · 토·일 12:00—20:00", price: "아메리카노 4,500원 · 치즈모카 푸딩 9,500원",
      book: "예약 없음 · 주차 불가", place: "http://place.map.kakao.com/1079314311" },
    { no: 29, card: "p29", name: "미도파 커피하우스", gu: "서대문구", region: "서울",
      lat: 37.566568, lng: 126.925413, cat: "레트로 음악 카페 · 연희동 · 1990년대 다방",
      hours: "월~목 12:00—22:00 · 금 12:00—24:00 · 토 11:00—24:00 · 일 11:00—22:00", price: "레귤러 커피 5,000원 · 밀크티 6,000원",
      book: "예약 없음 · 반려견 동반", place: "http://place.map.kakao.com/1650771621" },
    { no: 30, card: "p30", name: "젤리포에", gu: "대전 서구", region: "대전",
      lat: 36.351182, lng: 127.372439, cat: "젤리·푸딩 카페 · 갈마동",
      hours: "매일 12:00—21:00 (라스트오더 20:40) · 연중무휴", price: "커스타드 푸딩 5,500원 · 메론소다 5,800원",
      book: "예약 없음 · 반려동물 동반", place: "http://place.map.kakao.com/2085341180" },
    { no: 31, card: "p31", name: "메신저호텔", gu: "대전 중구", region: "대전",
      lat: 36.325445, lng: 127.420027, cat: "빈티지 호텔 컨셉 카페 · 청음실 · 선화동",
      hours: "화~일 11:00—21:00 (라스트오더 20:10) · 월 휴무", price: "프리미엄 딸기 젤라또 7,500원 · 캐모마일 릴렉서 6,800원",
      book: "예약 없음 · 주말 원격 대기 · 노키즈존", place: "http://place.map.kakao.com/1238653241" },
    { no: 32, card: "p32", name: "TTM", gu: "대전 서구", region: "대전",
      lat: 36.352213, lng: 127.370672, cat: "헬로키티 컬렉션 카페 · 갈마동",
      hours: "12:00—20:00 · 금~일 21:00 · 화 휴무", price: "메론파르페 10,900원 · 체리파르페 9,900원",
      book: "예약 없음 · 무료 주차 · 반려동물 동반", place: "http://place.map.kakao.com/731819321" },
    { no: 33, card: "p33", name: "소설", gu: "대전 중구", region: "대전",
      lat: 36.321069, lng: 127.423405, cat: "구옥 주택 카페 · 온돌방 · 대흥동",
      hours: "10:30—19:00 · 토·일 12:00—19:00 · 목·월 휴무", price: "바질토마토에이드 6,500원 · 소설애플티 6,500원",
      book: "예약 없음 · 테미오래 공영주차장", place: "http://place.map.kakao.com/1967320527" },
    { no: 34, card: "p34", name: "카페16오마주 16 hommage", gu: "대전 중구", region: "대전",
      lat: 36.324407, lng: 127.425493, cat: "프렌치토스트 · 브라우니 · 대흥동",
      hours: "매일 12:00—22:00 · 연중무휴", price: "프렌치 토스트 8,500원 · 발로나 초코 브라우니 6,000원",
      book: "예약 없음 · 하이드아웃 바로 옆", place: "http://place.map.kakao.com/703296178" },
    { no: 35, card: "p35", name: "꾸드뱅베이커스하우스 QUE DE PAIN", gu: "대전 서구", region: "대전",
      lat: 36.350737, lng: 127.379816, cat: "프랑스풍 베이커리 · 둔산동",
      hours: "매일 09:00—21:30", price: "바닐라플랑에그타르트 4,300원 · 피스타치오 리본크로와상 5,200원",
      book: "예약 없음 · 에그타르트 1인 3개 · 주차 불가", place: "http://place.map.kakao.com/740243959" },
    { no: 36, card: "p36", name: "파티세리러츠 Patisserie Lutz", gu: "대전 서구", region: "대전",
      lat: 36.350792, lng: 127.381884, cat: "아그작 케이크 · 꿈돌이 타르트 · 둔산동",
      hours: "매일 11:00—20:00", price: "아메리카노 4,500원 · 아그작 8,000~9,000원대 · 유잼대전 9,500원",
      book: "예약 없음 · 주말 웨이팅 · 주차장 없음", place: "http://place.map.kakao.com/1333758720" },
    { no: 37, card: "p37", name: "모도시", gu: "대전 중구", region: "대전",
      lat: 36.329356, lng: 127.422154, cat: "식물 가득한 케이크 카페 · 선화동",
      hours: "12:00—19:00 · 토·일 12:00—20:00 · 수 휴무", price: "귤 요거트 케이크 8,500원 · 모 라떼 6,500원",
      book: "예약 없음 · 1인 1음료 · 만석 시 2시간", place: "http://place.map.kakao.com/386012246" },
    { no: 38, card: "p38", name: "땡큐베리머치", gu: "대전 중구", region: "대전",
      lat: 36.325926, lng: 127.425118, cat: "조각케이크 30여 종 · 대흥동",
      hours: "매일 10:30—21:00", price: "아메리카노 3,900원 · 조각케이크 6,000~8,000원대",
      book: "예약 없음 · 1인 1메뉴 · 피크타임 웨이팅", place: "http://place.map.kakao.com/1328180335" },
    { no: 39, card: "p39", name: "하이드아웃 Hideout", gu: "대전 중구", region: "대전",
      lat: 36.324348, lng: 127.425114, cat: "수제 케이크 · 쑥라떼 · 대흥동",
      hours: "매일 11:30—22:00", price: "쑥라떼 6,500원 · 케이크 8,000~8,500원대",
      book: "예약 없음 · 하프·홀케이크 포장", place: "http://place.map.kakao.com/26856182" },
    { no: 40, card: "p40", name: "메종드파엘 Maison de Phael", gu: "대전 서구", region: "대전",
      lat: 36.352173, lng: 127.371084, cat: "수제 프랑스 디저트 · 바닐라 타르트 · 갈마동",
      hours: "12:00—22:00 · 일 12:00—18:00 · 월 휴무", price: "바닐라 타르트 9,000원 · 바스크 치즈케이크 7,000원",
      book: "예약 없음 · 무료 주차", place: "http://place.map.kakao.com/629998662" },
    { no: 41, card: "p41", name: "헷키 Hetki", gu: "서대문구", region: "서울",
      lat: 37.576181, lng: 126.924730, cat: "일본 감성 드립커피 카페 · 남가좌동",
      hours: "12:00—17:00 (라스트오더 16:30) · 일·월 휴무", price: "드립커피 7,000원 · 호지차 케이크 6,500원",
      book: "예약 없음 · 주차장 없음 · 인스타 확인", place: "http://place.map.kakao.com/1456141787" },
    { no: 42, card: "p42", name: "때때 TTAE TTAE", gu: "서대문구", region: "서울",
      lat: 37.568177, lng: 126.931168, cat: "수플레 롤케이크·타르트 · 연희동",
      hours: "매일 11:00—19:00", price: "포도 수플레 롤케이크 10,600원 · 넛츠 프랄린 타르트 10,900원",
      book: "예약 없음 · 1인 1음료", place: "http://place.map.kakao.com/1049940065" },
    { no: 43, card: "p43", name: "리틀메도우 Little Meadow", gu: "마포구", region: "서울",
      lat: 37.553720, lng: 126.906734, cat: "유럽풍 케이크 카페 · 망원동",
      hours: "매일 11:00—22:00 (라스트오더 21:30) · 화 휴무", price: "제주말차라떼 6,500원 · 자몽얼그레이 케이크 8,800원",
      book: "예약 없음 · 반려동물 동반 · 주차 불가", place: "http://place.map.kakao.com/680235578" },
    { no: 44, card: "p44", name: "네즈 nez", gu: "마포구", region: "서울",
      lat: 37.558889, lng: 126.911561, cat: "계절 과일 케이크·파르페 · 성산동",
      hours: "11:00—18:00 · 금·토 12:00—20:00 · 월·화 휴무", price: "자허토르테 8,600원 · 딸기 파르페 15,000원",
      book: "예약 없음 · 반려견 동반", place: "http://place.map.kakao.com/140453980" },
    { no: 45, card: "p45", name: "케코 KEKO", gu: "광진구", region: "서울",
      lat: 37.559468, lng: 127.081680, cat: "디저트 카페 · 라즈베리 호지차 갸또 · 군자",
      hours: "매일 12:00—20:00 · 화 휴무", price: "라즈베리 호지차 갸또 케이크 9,500원 · 아메리카노 3,800원",
      book: "예약 없음 · 공부 금지 · 노트북 2시간", place: "http://place.map.kakao.com/861537951" },
    { no: 46, card: "p46", name: "모안 moann", gu: "성북구", region: "서울",
      lat: 37.586266, lng: 127.018103, cat: "베이커리 카페 · 바닐라 페퍼 치즈케이크 · 보문",
      hours: "매일 11:00—20:00 · 월 휴무", price: "바닐라 페퍼 치즈케이크 7,600원 · 카페라떼 5,000원",
      book: "예약 없음 · 반려동물 동반", place: "http://place.map.kakao.com/416983413" },
    { no: 47, card: "p47", name: "닷닷 Shop Dotdot", gu: "파주시", region: "경기",
      lat: 37.752855, lng: 126.778559, cat: "창가 나무뷰 디저트 카페 · 금릉동",
      hours: "11:00—18:00 · 목·토·월·화 11:00—19:00 · 일 휴무", price: "닷닷 롤케이크 6,000원 · 딸기 케이크 9,800원",
      book: "예약 없음 · 무료 주차 · 주말 1시간 30분", place: "http://place.map.kakao.com/1505347505" },
    { no: 48, card: "p48", name: "소프 SOF", gu: "전주시 완산구", region: "전북",
      lat: 35.817670, lng: 127.143287, cat: "핸드드립 커피 · 수제 파이·샌드 · 객사",
      hours: "매일 12:00—20:00", price: "배치브루 5,000원대 · 카페오레 6,000원 · 솔티 바나나 밀크 6,500원",
      book: "예약 없음 · 주차 불가 · 3층 계단", place: "http://place.map.kakao.com/901966237" },
    { no: 49, card: "p49", name: "옹뜌", gu: "송파구", region: "서울",
      lat: 37.5080902, lng: 127.0837303, cat: "프렌치 디저트·무스케이크 · 잠실새내역",
      hours: "수~토 12:00—19:00 · 일 12:00—18:00 · 월·화 휴무", price: "피칸바니 11,500원 · 푸미엘 9,800원 · 쁘띠바난 12,000원",
      book: "네이버 예약 · 홀케이크 예약 필수 · 0507-1481-2311", place: "http://place.map.kakao.com/575778224" },
    { no: 50, card: "p50", name: "반가워요오늘 가양점", gu: "대전 동구", region: "대전",
      lat: 36.3492544, lng: 127.447065, cat: "마카롱·뚱카롱 카페 · 신도꼼지락시장",
      hours: "화~금 11:00—20:40 · 토 11:00—19:00 · 일·월 휴무", price: "클래식마카롱 1,200원 · 뚱카롱 2,000원 · 아메리카노 2,000원",
      book: "예약 없음 · 포장·배달 · 0507-1424-3335", place: "http://place.map.kakao.com/863017326" },
    { no: 51, card: "p51", name: "곳간집", gu: "대전 서구", region: "대전",
      lat: 36.3521568, lng: 127.3661583, cat: "계절 디저트 100% 예약제 · 갈마동",
      hours: "금~월 12:00—18:00 (라스트오더 17:30) · 화·수·목 휴무", price: "디저트 1종 10,200원 · 3종 세트 · 선결제",
      book: "네이버 예약 (매주 수 19:00 오픈) · 0507-1488-0648",
      place: "https://map.kakao.com/link/map/%EA%B3%B3%EA%B0%84%EC%A7%91,36.3521568,127.3661583" },
    { no: 52, card: "p52", name: "밀곳간 본점", gu: "성북구", region: "서울",
      lat: 37.5941193, lng: 126.9993464, cat: "성북동 베이커리 · 소금빵·사워도우·소시지빵",
      hours: "매일 09:00—21:00", price: "크렌베리 소시송 4,800원 · 소금빵 3,200원 · 까눌레 3,200원",
      book: "예약 없음 · 테이크아웃 · 주차장 없음 · 02-742-0525", place: "http://place.map.kakao.com/65305259" },
    { no: 53, card: "p53", name: "마타사 효창", gu: "용산구", region: "서울",
      lat: 37.5416981, lng: 126.9626145, cat: "퀸아망·구움과자 디저트 카페 · 효창공원앞역",
      hours: "매일 11:00—19:00", price: "아몬드 퀸아망 2,500원 · 가나슈토르테 · 겨울 마들렌",
      book: "예약 없음 · 주차 불가 · 반려견 동반 · 02-6487-0520",
      place: "https://map.kakao.com/link/map/%EB%A7%88%ED%83%80%EC%82%AC%20%ED%9A%A8%EC%B0%BD,37.5416981,126.9626145" },
    { no: 54, card: "p54", name: "012", gu: "종로구", region: "서울",
      lat: 37.5788414, lng: 126.9855653, cat: "1~2인만 받는 북촌 카페 · 안국역",
      hours: "화~일 12:00—18:00 · 월 휴무", price: "허브차 ‘三溫暖’ · 브라우니",
      book: "예약 없음 · 1~2인만 입장 · 주차 불가",
      place: "https://map.kakao.com/link/map/012,%EB%B6%81%EC%B4%8C%EB%A1%9C%2020-9,37.5788414,126.9855653" },
    { no: 55, card: "p55", name: "레귤러서비스", gu: "마포구", region: "서울",
      lat: 37.5579893, lng: 126.9042328, cat: "샌드위치·브런치 카페 · 망원동",
      hours: "월~토 13:00—21:00 (LO 20:30) · 일 휴무", price: "뇸뇸쬽쬽 샌드위치 · 얼그레이밀크티 · 토마토바질소다",
      book: "예약 가능 · 070-8866-6727",
      place: "https://map.kakao.com/link/map/%EB%A0%88%EA%B7%A4%EB%9F%AC%EC%84%9C%EB%B9%84%EC%8A%A4%20%EB%A7%9D%EC%9B%90,37.5579893,126.9042328" },
    { no: 56, card: "p56", name: "융프라우", gu: "대전 중구", region: "대전",
      lat: 36.3260096, lng: 127.4228154, cat: "카페·바(칵테일·위스키) · 대흥동",
      hours: "화~금 12:00—24:00 · 토 11:00—24:00 · 일 11:00—22:00 · 월 휴무", price: "프로마쥬블랑 · 아그작 티라미슈 · 커피·칵테일·위스키",
      book: "예약 없음 · 외부 음식 반입 가능 · 0507-1340-5595",
      place: "https://map.kakao.com/link/map/%EC%9C%B5%ED%94%84%EB%9D%BC%EC%9A%B0%20%EB%8C%80%EC%A0%84,36.3260096,127.4228154" },
    { no: 57, card: "p57", name: "타카사", gu: "대전 서구", region: "대전",
      lat: 36.3398403, lng: 127.3897504, cat: "크레이프케이크 카페 · 괴정동(롯데백화점 뒤)",
      hours: "매일 11:00—19:00 (LO 18:30)", price: "메론주스 6,800원 · 후르츠믹스 크레이프케이크 13,800원",
      book: "예약 없음 · 주차 불가 · 0503-7155-1212",
      place: "https://map.kakao.com/link/map/%ED%83%80%EC%B9%B4%EC%82%AC%20%EB%8C%80%EC%A0%84,36.3398403,127.3897504" },
    { no: 58, card: "p58", name: "유에린 잠실본점", gu: "송파구", region: "서울",
      lat: 37.5154174, lng: 127.1097923, cat: "양꼬치·꾸덕마라탕 중식당 · 방이동",
      hours: "월~목 16:00—24:00 · 금·토 16:00—01:00", price: "양꼬치 22,000원대 · 마라양꼬치 · 양갈비 · 꾸덕마라탕",
      book: "현장 대기 등록 · 콜키지 가능 · 주차장 없음",
      place: "https://map.kakao.com/link/map/%EC%9C%A0%EC%97%90%EB%A6%B0%20%EC%9E%A0%EC%8B%A4,37.5154174,127.1097923" },
    { no: 59, card: "p59", name: "피넛버터바나나", gu: "성동구", region: "서울",
      lat: 37.5466928, lng: 127.0545324, cat: "땅콩버터 디저트·식빵 카페 · 성수동",
      hours: "평일 09:00—21:00 · 주말 12:00—21:00 (LO 20:30)", price: "피버바 크림라떼 · 휘낭시에 · 100% 땅콩버터 · 땅콩크림 식빵",
      book: "예약 없음 · 주차 불가 · 0507-1328-7158",
      place: "https://map.kakao.com/link/map/%ED%94%BC%EB%84%9B%EB%B2%84%ED%84%B0%EB%B0%94%EB%82%98%EB%82%98,37.5466928,127.0545324" },
    { no: 60, card: "p60", name: "앤드밀 성수점", gu: "성동구", region: "서울",
      lat: 37.5442371, lng: 127.0513818, cat: "파니니·샌드위치집 · 성수동",
      hours: "매일 11:00—20:00 (LO 19:00)", price: "우가파워 파니니(우삼겹) · 바질토마토파니니 · 무화과말랭 샌드위치 12,000원",
      book: "1인 1메뉴 · 입구 웨이팅 등록 · 070-8888-0919",
      place: "https://map.kakao.com/link/map/%EC%95%A4%EB%93%9C%EB%B0%80%20%EC%84%B1%EC%88%98%EC%A0%90,37.5442371,127.0513818" },
    { no: 61, card: "p61", name: "레이지 레이디 케이크", gu: "강남구", region: "서울",
      lat: 37.4977081, lng: 127.0289548, cat: "케이크 전문 카페 · 강남역",
      hours: "매일 10:00—22:00", price: "머랭롤 · 요거트 모찌 · 두바이쫀득쿠키 모찌 프리미엄 케이크",
      book: "카카오톡 채널 예약 · 02-554-8222",
      place: "https://map.kakao.com/link/map/%EB%A0%88%EC%9D%B4%EC%A7%80%EB%A0%88%EC%9D%B4%EB%94%94%20%EC%BC%80%EC%9D%B4%ED%81%AC,37.4977081,127.0289548" },
    { no: 62, card: "p62", name: "사이 도산", gu: "강남구", region: "서울",
      lat: 37.5281971, lng: 127.0321859, cat: "와가시·차 티룸 · 도산공원 골목",
      hours: "월·수~토 12:00—20:00 · 화·일 휴무", price: "와가시 2종 + 차 세트 18,000원",
      book: "예약 없음 · 노키즈존 · 0507-1458-4011",
      place: "https://map.kakao.com/link/map/%EC%82%AC%EC%9D%B4%20%EB%8F%84%EC%82%B0,37.5281971,127.0321859" },
    { no: 63, card: "p63", name: "티살롱 바이 팔레드 신", gu: "중구", region: "서울",
      lat: 37.560132, lng: 126.9794418, cat: "호텔 애프터눈티 · 명동·회현 · 레스케이프 호텔 6F",
      hours: "매일 11:00—18:00", price: "애프터눈 티세트 · 티살롱 프렌치 토스트 · 포르치니 버섯 수프",
      book: "애프터눈 티세트 사전 예약 가능 · 2시간 무료 주차 · 02-317-4001",
      place: "https://map.kakao.com/link/map/%ED%8B%B0%EC%82%B4%EB%A1%B1%20%EB%B0%94%EC%9D%B4%20%ED%8C%94%EB%A0%88%EB%93%9C%20%EC%8B%A0,37.560132,126.9794418" },
    { no: 64, card: "p64", name: "연남살롱", gu: "마포구", region: "서울",
      lat: 37.5626381, lng: 126.9205159, cat: "수프·토스트·빙수 카페 · 연남동",
      hours: "수~일 14:00—21:00 (LO 20:30) · 월·화 휴무", price: "오늘의 스프&토스트 세트 14,000원 · 푸딩 · 우유팥빙수",
      book: "예약 없음 · 02-332-3471",
      place: "https://map.kakao.com/link/map/%EC%97%B0%EB%82%A8%EC%82%B4%EB%A1%B1,37.5626381,126.9205159" },
    { no: 65, card: "p65", name: "라프하우스", gu: "마포구", region: "서울",
      lat: 37.560699, lng: 126.9248331, cat: "머랭 케이크·머랭롤 카페 · 연남동 2층",
      hours: "월~금 14:00—22:00 · 토·일 12:00—21:00 · 수 휴무", price: "파블로바 케이크 · 생딸기 머랭롤 · 머랭롤라드 · 말렌카케이크",
      book: "현장 웨이팅 접수 · 주차 불가 · 0507-1389-7353",
      place: "https://map.kakao.com/link/map/%EB%9D%BC%ED%94%84%ED%95%98%EC%9A%B0%EC%8A%A4%20%EC%97%B0%EB%82%A8,37.560699,126.9248331" },
    { no: 66, card: "p66", name: "프뤼테 마지 연남점", gu: "마포구", region: "서울",
      lat: 37.5630827, lng: 126.9266916, cat: "프리미엄 과일 밀크티 전문점 · 연남동",
      hours: "영업시간 미확인 — 네이버 지도에서 확인", price: "밀크티 350mL 7,900원 · 550mL 9,900원",
      book: "시음 후 선택 · 영업시간·전화는 네이버 지도 확인",
      place: "https://map.kakao.com/link/map/%ED%94%84%EB%A4%BC%ED%85%8C%20%EB%A7%88%EC%A7%80%20%EC%97%B0%EB%82%A8%EC%A0%90,37.5630827,126.9266916" },
    { no: 67, card: "p67", name: "휴고살롱", gu: "마포구", region: "서울",
      lat: 37.54706, lng: 126.91945, cat: "차·커피·디저트 카페 · 합정·상수",
      hours: "월·수~금 12:00—22:00 · 토 13:00—22:00 · 일 13:00—20:00 · 화 휴무(격주)", price: "에스프레소 4,500원 · 라즈베리 티라미수 10,000원 · 라임 타르트 8,000원",
      book: "예약 없음 · 0507-1477-0544",
      place: "https://map.kakao.com/link/map/%ED%9C%B4%EA%B3%A0%EC%82%B4%EB%A1%B1,37.54706,126.91945" },
    { no: 68, card: "p68", name: "피자네버슬립스 합정상수점", gu: "마포구", region: "서울",
      lat: 37.5486074, lng: 126.918303, cat: "피자·양식 · 합정·상수 4층",
      hours: "월~목·일 12:00—23:00 (LO 22:20) · 금·토 12:00—24:00 (LO 23:20)", price: "피자·사이드·맥주 (가격은 매장 확인)",
      book: "예약 없음 · 070-8822-5877",
      place: "https://map.kakao.com/link/map/%ED%94%BC%EC%9E%90%EB%84%A4%EB%B2%84%EC%8A%AC%EB%A6%BD%EC%8A%A4%20%ED%95%A9%EC%A0%95%EC%83%81%EC%88%98%EC%A0%90,37.5486074,126.918303" },
    { no: 69, card: "p69", name: "노호마리노 합정본점", gu: "마포구", region: "서울",
      lat: 37.54608, lng: 126.91514, cat: "카페·디저트 · 합정동 · 테라스·반려견 동반",
      hours: "월~목·일 12:00—21:00 · 금·토 12:00—22:00", price: "무화과 콩포트&초콜릿 컵 3,800원~ · 메뉴 3,800~49,800원",
      book: "네이버 예약 가능 · 0507-1319-5202",
      place: "https://map.kakao.com/link/map/%EB%85%B8%ED%98%B8%EB%A7%88%EB%A6%AC%EB%85%B8%20%ED%95%A9%EC%A0%95%EB%B3%B8%EC%A0%90,37.54608,126.91514" },
    { no: 70, card: "p70", name: "카페 트웰브", gu: "중구", region: "서울",
      lat: 37.56071, lng: 127.00618, cat: "카페·베이커리 · 장충동 · 신세계남산 1층",
      hours: "매일 09:00—20:00", price: "커피 8,000원대 · 샌드위치 · 스무디 · 비건 쿠키",
      book: "예약 불가 · 현장 웨이팅(오픈런 추천) · 02-6072-1242",
      place: "https://map.kakao.com/link/map/%EC%B9%B4%ED%8E%98%20%ED%8A%B8%EC%9B%B0%EB%B8%8C%20%EB%82%A8%EC%82%B0,37.56071,127.00618" },
    { no: 71, card: "p71", name: "1997영국집", gu: "창원 성산구", region: "경남",
      lat: 35.23790, lng: 128.68202, cat: "영국 감성 베이커리 카페 · 창원 가로수길",
      hours: "매일 11:00—22:50 (LO 22:00) · 연중무휴", price: "영국커피 6,500원 · 아이스크림라떼 7,000원 · 1997영국집 8,000원 · 뱅쇼 9,000원",
      book: "예약 없음 · 주차 불가 · 055-286-1997",
      place: "https://map.kakao.com/link/map/1997%EC%98%81%EA%B5%AD%EC%A7%91,35.23790,128.68202" },
    { no: 72, card: "p72", name: "카페 오쁘띠베르", gu: "종로구", region: "서울",
      lat: 37.58026, lng: 126.97098, cat: "프렌치 디저트·포트와인 카페 · 서촌 통인동",
      hours: "매일 12:00—21:00 (LO 20:30) · 화 휴무 안내도 있음", price: "레몬타르트 9,000원 · 메르베이유 8,500원 · 키슈 13,000원 · 아메리카노 5,500원",
      book: "캐치테이블 예약 가능 · 주차 불가 · 02-735-7569",
      place: "https://map.kakao.com/link/map/%EC%B9%B4%ED%8E%98%20%EC%98%A4%EC%81%98%EB%9D%A0%EB%B2%A0%EB%A5%B4,37.58026,126.97098" },
    { no: 73, card: "p73", name: "엘라제인커피", gu: "수원시 팔달구", region: "경기",
      lat: 37.286874, lng: 127.013771, cat: "스페셜티 핸드드립 카페 · 수원 행궁동",
      hours: "화 17:00—23:00 · 수~월 13:00—23:00", price: "로지 6,500원 · 스페셜티 핸드드립 5,800원 · 아인슈페너 6,500원",
      book: "예약 없음 · 070-4322-2202", place: "http://place.map.kakao.com/772438562" },
    { no: 74, card: "p74", name: "리카 바이 파프리카", gu: "용산구", region: "서울",
      lat: 37.539611, lng: 127.003019, cat: "사워도우 베이커리 카페 · 한남동",
      hours: "화~금 09:00—18:00 · 토·일 09:00—19:00 · 월 휴무", price: "리카 잠봉뵈르 11,500원 · 토마토 에브리띵 베이글 13,500원",
      book: "예약 없음 · 현장 웨이팅 · 02-6015-2022", place: "http://place.map.kakao.com/148256455" },
    { no: 75, card: "p75", name: "오도넛 한남점", gu: "용산구", region: "서울",
      lat: 37.535826, lng: 127.000516, cat: "대만식 크리스피 우유도넛 · 한남동",
      hours: "매일 11:00—21:00 (LO 20:30) · 연중무휴", price: "밀크도넛 4,500원 · 슈가도넛 4,000원 · 소금커피 6,500원",
      book: "예약 없음 · 포장 가능 · 070-7607-0908", place: "http://place.map.kakao.com/1476543419" },
    { no: 76, card: "p76", name: "아따 ATTA", gu: "용산구", region: "서울",
      lat: 37.537704, lng: 127.003082, cat: "화덕 이탈리안 · 잠봉 피자·돌문어 · 한남동",
      hours: "매일 12:00—22:00 (브레이크 15:00—17:30 · LO 14:00·20:30)", price: "Jambon(잠봉 피자) 28,000원 · Octopus(돌문어) 29,000원",
      book: "현장 방문 · 070-8890-8118", place: "http://place.map.kakao.com/292115046" },
    { no: 77, card: "p77", name: "잠시 ZAMSI", gu: "용산구", region: "서울",
      lat: 37.548757, lng: 126.970591, cat: "마시멜로 라떼·스모어 토스트 카페 · 청파동",
      hours: "매일 11:00—22:00 (LO 21:30)", price: "잠시 라떼 6,500원 · 굿나잇 6,000원 · 스모어 토스트 5,000원",
      book: "캐치테이블 웨이팅 · 반려견 동반 · 0502-5554-4948", place: "http://place.map.kakao.com/214907256" },
    { no: 78, card: "p78", name: "착한곱창", gu: "서대문구", region: "서울",
      lat: 37.558352, lng: 126.935679, cat: "가성비 소곱창·한우육회 · 모둠 9,900원 · 신촌",
      hours: "월~토 16:00—01:00 · 일 휴무", price: "모듬구이 9,900원 · 한우육회 9,900원 · 돌판볶음밥 2,900원",
      book: "초벌 후 제공 · 순두부찌개 무한리필 · 02-332-9572", place: "http://place.map.kakao.com/1212311455" },
    { no: 79, card: "p79", name: "카페 크림시크", gu: "중구", region: "서울",
      lat: 37.564357, lng: 126.983963, cat: "아인슈페너·크림라떼 카페 · 수제 마들렌 · 명동",
      hours: "매일 09:30—22:30 (LO 22:20)", price: "아인슈페너 6,000원 · 말차크림라떼 7,000원 · 두쫀쿠 5,500원",
      book: "1인 1음료 · 웨이팅 있음 · 02-779-9271", place: "http://place.map.kakao.com/77566759" },
    { no: 80, card: "p80", name: "기우림 만두", gu: "송파구", region: "서울",
      lat: 37.502026, lng: 127.111442, cat: "수제 만두(고기·김치) · 송파동 · 송파역",
      hours: "매일 10:00—20:00 (브레이크 14:00—15:00)", price: "고기만두·김치만두 6개 7,500원 · 2+1 이벤트(기간 미확인)",
      book: "테이크아웃 포장 · 02-424-6867", place: "http://place.map.kakao.com/770077723" },
    { no: 81, card: "p81", name: "넉아웃", gu: "부산진구", region: "부산",
      lat: 35.156963, lng: 129.062015, cat: "빈티지 디저트 카페 · 딸기티라미수 · 부전동(서면)",
      hours: "매일 12:00—23:00", price: "딸기티라미수 10,000원 · 딸기케이크 13,000원 · 밤티라미수 8,000원",
      book: "예약 없음 · 노키즈존·루프탑 · 주차 없음", place: "http://place.map.kakao.com/897675548" },
    { no: 82, card: "p82", name: "굿모닝 홍콩", gu: "부산진구", region: "부산",
      lat: 35.158713, lng: 129.064680, cat: "홍콩식 차찬텡 · 프렌치토스트·홍콩밀크티 · 전포",
      hours: "화~금 11:30—20:00 · 토·일 11:30—18:00 · 월 휴무", price: "탄탄면 10,000원 · 차시우판 12,000원 · 프렌치토스트 6,500원 · 홍콩밀크티 6,000원",
      book: "예약 없음 · 현장 웨이팅만 · 010-6444-3724", place: "http://place.map.kakao.com/291787605" },
    { no: 83, card: "p83", name: "버드나무 브루어리", gu: "강릉시", region: "강원",
      lat: 37.748162, lng: 128.884488, cat: "강릉 수제맥주 양조장 · 송고버섯피자 · 홍제동",
      hours: "매일 12:00—23:00 (휴게 16:00—17:00 · LO 22:00)", price: "버드나무 샘플러 18,000원 · 미노리 세션 7,000원 · 문어스테이크 29,000원",
      book: "네이버 예약 · 무료 주차 · 033-920-9380", place: "http://place.map.kakao.com/27152913" },
    { no: 84, card: "p84", name: "쉘리스", gu: "강릉시", region: "강원",
      lat: 37.840183, lng: 128.876713, cat: "사천진해변 오션뷰 앤틱 카페 · 화이트 초콜릿 티라미수",
      hours: "월·수·목·금·토·일 10:00—19:00 (LO 18:00) · 화 휴무", price: "화이트 초콜릿 티라미수 · 아인슈페너(값 미확인)",
      book: "예약 없음 · 무료 주차 · 033-644-2355", place: "http://place.map.kakao.com/21342077" },
    { no: 85, card: "p85", name: "앤덴", gu: "구미시", region: "경북",
      lat: 36.121697, lng: 128.364342, cat: "유럽 감성 브런치 카페 · 샥슈카 · 신평동",
      hours: "월~토 11:30—19:00 · 일 휴무", price: "샥슈카 14,000원 · 브리오슈 프렌치토스트 16,000원 · 아메리카노 4,000원",
      book: "예약 가능 · 무료 주차 · 반려동물 동반 · 054-462-0131", place: "http://place.map.kakao.com/1503668955" },
    { no: 86, card: "p86", name: "디어블랑제 에센브르점", gu: "노원구", region: "서울",
      lat: 37.642915, lng: 127.064702, cat: "키리쉬 초코케이크 10,000원 · 동네 빵집 · 중계동",
      hours: "매일 07:00—23:00", price: "키리쉬 초코케이크 10,000원 (동물성 생크림)",
      book: "예약 없음 · 카카오맵 5.0★(5) · 리뷰 9", place: "http://place.map.kakao.com/1084318284" }
  ];

  var el = document.getElementById("travelMap");
  if (!el) return;

  var wrap = el.closest(".mapwrap");
  var holder = el.parentElement;
  var chips = wrap ? [].slice.call(wrap.querySelectorAll(".mf")) : [];
  var fallback = document.getElementById("mapFallback");
  var sheet = document.getElementById("mapSheet");
  var map = null, markers = [], regions = [], current = "seoul", note = null, openNo = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function dirUrl(p) {
    return "https://map.kakao.com/link/to/" + encodeURIComponent(p.name) + "," + p.lat + "," + p.lng;
  }
  function sheetHtml(p) {
    return '<div class="sheet-in" style="--pc:' + GU_COLOR[p.gu] + '">' +
      '<button type="button" class="sheet-x" aria-label="닫기" title="닫기">✕</button>' +
      '<b class="sheet-t"><span class="sheet-n">' + p.no + "</span>" + esc(p.name) + "</b>" +
      '<span class="sheet-s">' + esc(p.gu) + " · " + esc(p.cat) + "</span>" +
      '<span class="sheet-m"><b>영업</b>' + esc(p.hours) + "</span>" +
      '<span class="sheet-m"><b>값</b>' + esc(p.price) + "</span>" +
      '<span class="sheet-m"><b>예약</b>' + esc(p.book) + "</span>" +
      '<div class="sheet-links">' +
        '<a class="pop-a" href="' + dirUrl(p) + '" target="_blank" rel="noopener">🚗 카카오맵 길찾기</a>' +
        '<a class="pop-a ghost" href="' + p.place + '" target="_blank" rel="noopener">가게 정보</a>' +
        '<button type="button" class="pop-a ghost" data-card="' + p.card + '">카드로</button>' +
      "</div></div>";
  }

  function pinIcon(p) {
    return L.divIcon({
      className: "pin",
      html: '<span style="--pc:' + GU_COLOR[p.gu] + '"><i>' + p.no + "</i></span>",
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  }

  function selected(key) {
    if (key === "all") return PLACES;
    if (REGION_KEYS[key]) return PLACES.filter(function (p) { return p.region === REGION_KEYS[key]; });
    return PLACES.filter(function (p) { return p.gu === key; });
  }

  /* 지금 필터의 핵만 남기고 나머지는 흐리게 (핀이 다시 붙은 뒤에도 다시 적용) */
  function applyDim() {
    var ids = selected(current).map(function (p) { return p.no; });
    markers.forEach(function (m) {
      if (!m.el) m.el = m.m.getElement();
      if (m.el) m.el.classList.toggle("is-dim", ids.indexOf(m.p.no) === -1);
    });
  }

  /* 필터에 맞춰 화면을 맞춘다 (처음 걸 때는 지도 크기가 잡힌 뒤에 불러야 함) */
  function fitCurrent(animate) {
    if (!map) return;
    var sel = selected(current);
    if (!sel.length) return;
    if (sel.length === 1) {
      map.setView([sel[0].lat, sel[0].lng], 16, { animate: !!animate });
    } else {
      map.fitBounds(L.latLngBounds(sel.map(function (p) { return [p.lat, p.lng]; })),
        { padding: [26, 26], maxZoom: 15, animate: !!animate });
    }
    setTimeout(pinScale, 60);
  }

  function closeSheet() {
    openNo = 0;
    if (sheet) { sheet.hidden = true; sheet.innerHTML = ""; }
    markers.forEach(function (m) { if (m.el) m.el.classList.remove("is-on"); });
  }

  function openSheet(p) {
    if (!sheet) return;
    openNo = p.no;
    sheet.innerHTML = sheetHtml(p);
    sheet.hidden = false;
    markers.forEach(function (m) {
      if (m.el) m.el.classList.toggle("is-on", m.p.no === p.no);
    });
    var x = sheet.querySelector(".sheet-x");
    if (x) x.addEventListener("click", closeSheet);
    var cardBtn = sheet.querySelector("[data-card]");
    if (cardBtn) cardBtn.addEventListener("click", function () {
      var t = document.getElementById(cardBtn.getAttribute("data-card"));
      closeSheet();
      if (t) {
        var y = t.getBoundingClientRect().top + window.pageYOffset - 104;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
    map.panInside([p.lat, p.lng], { paddingTopLeft: [24, 52], paddingBottomRight: [24, 232] });
  }

  function tilesDown() {
    if (note || !holder) return;
    note = document.createElement("div");
    note.className = "map-note";
    note.textContent = "지도 배경을 불러오지 못했어요 — 핀 위치는 실제 좌표 그대로입니다.";
    holder.appendChild(note);
  }

  /* 넓게 볼 때(전체)는 개별 핀 대신 서울·부산 묶음 배지를 보여 준다 */
  function regionMode() {
    if (!map) return;
    /* 서울 61곳이면 가좌~광진·성북·강남을 담을 때 줌 10이 한계라, 핀은 줌 10까지 보여 준다 */
    var far = map.getZoom() <= 9;
    el.classList.toggle("is-region", far);
    if (far) closeSheet();
    markers.forEach(function (m) {
      if (far) {
        if (map.hasLayer(m.m)) map.removeLayer(m.m);
        m.el = null;
      } else if (!map.hasLayer(m.m)) {
        m.m.addTo(map);
        m.el = m.m.getElement();
      }
    });
    if (!far) applyDim();
    regions.forEach(function (r) {
      if (far && !map.hasLayer(r.m)) r.m.addTo(map);
      if (!far && map.hasLayer(r.m)) map.removeLayer(r.m);
    });
  }

  function pinScale() {
    if (!map) return;
    el.classList.toggle("is-far", map.getZoom() <= 13);
    regionMode();
    if (map.getZoom() > 10) spread();
  }

  /* 가까이 붙은 핀은 작은 부채꼴로 흩어 놓는다 (위치는 그대로, 보이는 자리만 살짝) */
  function spread() {
    if (!map) return;
    var z = map.getZoom();
    var pts = PLACES.map(function (p) { return map.project([p.lat, p.lng], z); });
    var used = {}, groups = [];
    pts.forEach(function (a, i) {
      if (used[i]) return;
      var g = [i];
      used[i] = 1;
      pts.forEach(function (b, j) {
        if (j === i || used[j]) return;
        if (a.distanceTo(b) < 22) { used[j] = 1; g.push(j); }
      });
      groups.push(g);
    });
    markers.forEach(function (m) {
      if (!m.el) m.el = m.m.getElement();
      var sp = m.el && m.el.querySelector("span");
      if (sp) { sp.style.marginLeft = ""; sp.style.marginTop = ""; }
    });
    groups.forEach(function (g) {
      if (g.length < 2) return;
      var r = Math.min(17, 7 + g.length * 2.6);
      g.forEach(function (idx, k) {
        var a = -Math.PI / 2 + (2 * Math.PI * k) / g.length;
        var sp = markers[idx].el && markers[idx].el.querySelector("span");
        if (sp) {
          sp.style.marginLeft = Math.round(Math.cos(a) * r) + "px";
          sp.style.marginTop = Math.round(Math.sin(a) * r) + "px";
        }
      });
    });
  }

  function setFilter(key, noMove) {
    if (!map) return;
    current = key;
    chips.forEach(function (c) {
      var on = c.getAttribute("data-fit") === key;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) {
        // 가로 칩 줄만 부드럽게 옮긴다 (scrollIntoView 는 창을 세로로도 움직여서 쓰지 않음)
        try {
          var box = c.parentElement, wr = box.getBoundingClientRect(), cr = c.getBoundingClientRect();
          box.scrollLeft = box.scrollLeft + (cr.left - wr.left) - (wr.width - cr.width) / 2;
        } catch (e) {}
      }
    });
    var sel = selected(key);
    applyDim();
    closeSheet();
    if (noMove || !sel.length) return;
    if (sel.length === 1) {
      map.setView([sel[0].lat, sel[0].lng], 16, { animate: true });
    } else {
      var b = L.latLngBounds(sel.map(function (p) { return [p.lat, p.lng]; }));
      map.fitBounds(b, { padding: [26, 26], maxZoom: 15, animate: true });
    }
    setTimeout(pinScale, 260);
  }

  function init() {
    if (map) { map.invalidateSize(); return; }
    if (!window.L) {
      if (fallback) fallback.textContent = "지도를 불러오지 못했습니다 (Leaflet 파일을 읽지 못함).";
      return;
    }
    map = L.map(el, {
      zoomControl: false,
      scrollWheelZoom: false,
      tap: true,
      attributionControl: true,
      minZoom: 6,
      maxZoom: 18
    });
    map.attributionControl.setPrefix("");
    L.control.zoom({ position: "topright" }).addTo(map);
    map.setView([37.5665, 126.978], 11, { animate: false });

    var tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 기여자'
    });
    tiles.on("tileerror", tilesDown);
    tiles.addTo(map);

    markers = PLACES.map(function (p) {
      var m = L.marker([p.lat, p.lng], {
        icon: pinIcon(p), riseOnHover: true, keyboard: true, title: p.no + " " + p.name, alt: p.name
      });
      m.on("click", function () { openSheet(p); });
      m.on("keypress", function (e) { if (e.originalEvent.key === "Enter") openSheet(p); });
      m.addTo(map);
      return { p: p, el: m.getElement(), m: m };
    });

    regions = [
      { key: "seoul", label: "서울 61곳", lat: 37.5665, lng: 126.9780, color: "#8a8175" },
      { key: "daejeon", label: "대전 15곳", lat: 36.3400, lng: 127.3950, color: "#b3541e" },
      { key: "파주시", label: "파주 1곳", lat: 37.9800, lng: 126.7800, color: "#8a6fb0" },
      { key: "전주시 완산구", label: "전주 1곳", lat: 35.6200, lng: 127.1200, color: "#a8567a" },
      { key: "부산진구", label: "부산 3곳", lat: 35.1524, lng: 129.0662, color: "#c08a1e" },
      { key: "창원 성산구", label: "창원 1곳", lat: 35.2379, lng: 128.6820, color: "#3f8f7a" },
      { key: "수원시 팔달구", label: "수원 1곳", lat: 37.2869, lng: 127.0138, color: "#9b5c2e" },
      { key: "강릉시", label: "강릉 2곳", lat: 37.7600, lng: 128.8800, color: "#1b7f9e" },
      { key: "구미시", label: "구미 1곳", lat: 36.1217, lng: 128.3643, color: "#8a4f6a" }
    ].map(function (r) {
      var icon = L.divIcon({
        className: "rpin",
        html: '<span style="--pc:' + r.color + '"><i>' + r.label + "</i></span>",
        iconSize: [72, 28],
        iconAnchor: [36, 14]
      });
      var m = L.marker([r.lat, r.lng], { icon: icon, keyboard: true, title: r.label });
      m.on("click", function () { setFilter(r.key); });
      return { r: r, m: m };
    });

    if (fallback) fallback.hidden = true;
    chips.forEach(function (c) {
      c.addEventListener("click", function () { setFilter(c.getAttribute("data-fit")); });
    });
    var startChip = null;
    chips.forEach(function (c) { if (c.classList.contains("is-on")) startChip = c; });
    setFilter(startChip ? startChip.getAttribute("data-fit") : "seoul", true);
    pinScale();

    /* 챕터가 막 열려 지도 칸이 아직 0크기일 수 있어, 크기가 잡힌 뒤에 한 번 맞춘다 */
    function bootFit(tries) {
      if (!map) return;
      var r = el.getBoundingClientRect();
      if (r.width < 60 || r.height < 60) {
        if (tries > 0) setTimeout(function () { bootFit(tries - 1); }, 120);
        return;
      }
      map.invalidateSize();
      fitCurrent(false);
    }
    bootFit(20);
    map.on("zoomend", pinScale);
    map.on("click", closeSheet);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sheet && !sheet.hidden) closeSheet();
    });
    setTimeout(function () { map.invalidateSize(); pinScale(); }, 80);
  }

  document.addEventListener("travel:chapter", function (e) {
    var id = e.detail && e.detail.id;
    if (id !== "ch9") return;
    if (!map) {
      init();
      setTimeout(function () { if (map) { map.invalidateSize(); setFilter(current); } }, 60);
    } else {
      map.invalidateSize();
      if (map.getZoom() <= 10) fitCurrent(false);
      setFilter(current, true);
    }
  });

  window.addEventListener("resize", function () { if (map) map.invalidateSize(); });

  // 처음부터 챕터 9로 열렸다면 바로 준비
  var now = document.getElementById("ch9");
  if (now && now.classList.contains("is-on")) init();
})();
