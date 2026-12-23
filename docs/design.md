Hobbyfind 웹서비스 디자인 가이드
Design System & UI/UX Guideline · Airbnb Inspired · TailwindCSS




11










0. 디자인 방향
Hobbyfind는 사용자가 자신의 관심사에 맞는 취미를 발견하고, 탐색하고, 마음에 드는 취미를 북마크할 수 있는 웹서비스다.

Airbnb의 디자인 시스템에서 영감을 얻어 깔끔한 레이아웃, 넉넉한 여백, 둥근 모서리, 직관적인 탐색 구조, 부드러운 인터랙션을 중심으로 디자인한다.

Airbnb의 UI를 그대로 복제하는 것이 아니라, Airbnb가 가진 디자인 원칙을 Hobbyfind의 취미 탐색이라는 목적에 맞게 적용한다.
구분	디자인 방향
디자인 컨셉	Modern, Minimal, Friendly
핵심 키워드	Discovery, Simplicity, Comfort
주요 색상	Coral Red, White, Charcoal
레이아웃	넓은 여백과 카드 중심 그리드
타이포그래피	가독성 높은 산세리프
UI 스타일	부드러운 라운드, 얇은 경계선
인터랙션	자연스러운 Hover 및 Transition
1. 디자인 시스템 개요 (Design System Overview)
1.1 브랜드 아이덴티티
H

Hobbyfind
Discover Your Next Hobby


브랜드 컨셉
- Hobby: 개인의 취미와 관심사
- Find: 새로운 취미를 발견하는 경험
- Hobbyfind: 나에게 맞는 새로운 취미를 찾는 공간
브랜드는 전문적이면서도 친근한 인상을 전달해야 한다. 특정 연령층이나 취미에 편향되지 않고 누구나 편안하게 탐색할 수 있는 분위기를 유지한다.
1.2 UI 톤앤매너
항목	적용 기준
심플함	불필요한 장식 및 복잡한 UI 배제
직관성	사용자가 별도 설명 없이 기능을 이해
친근함	부드러운 색상과 자연스러운 문구
일관성	모든 페이지에서 동일한 버튼, 카드, 간격 사용
안정감	흰색 배경과 중립적인 텍스트 색상 활용
1.3 UI 키 비주얼


운동형

활동적이고 역동적인 이미지



지능형

집중력과 지적 활동을 표현



예술형

창의적이고 감성적인 이미지



취미 탐색

취미 자체에 집중한 사진


이미지 사용 규칙
- 카드 이미지 비율은 4:3 또는 1:1을 기본으로 한다.
- 이미지에 과도한 텍스트나 그래픽을 삽입하지 않는다.
- 사진의 색감과 밝기를 최대한 통일한다.
- 이미지에는 object-cover를 적용한다.
- 카드별로 취미의 특징을 명확하게 보여주는 이미지를 사용한다.
1.4 타이포그래피
Airbnb처럼 단순하고 가독성 높은 산세리프 서체를 사용한다.

권장 서체:
- 영문: Inter
- 한글: Pretendard
구분	크기	굵기	사용 위치
Display	36~48px	700	메인 Hero
H1	30~36px	700	페이지 제목
H2	24px	600	섹션 제목
H3	18~20px	600	카드 제목
Body	14~16px	400	본문
Caption	12~13px	400	보조 정보
font-family: 'Pretendard', 'Inter', sans-serif;


2. TailwindCSS 색상 팔레트 (Color Palette)
2.1 브랜드 컬러
Airbnb의 코랄 계열을 참고해 Hobbyfind의 대표 색상을 설정한다.
#FF385C

Primary

브랜드 및 주요 버튼

#E31C5F

Primary Dark

Hover 및 Active

#FFF0F2

Primary Light

강조 배경

#222222

Dark

주요 텍스트


2.2 서브 컬러 및 UI 컬러
용도	색상	HEX
White	■	#FFFFFF
Background	■	#FFFFFF
Surface	■	#F7F7F7
Text Primary	■	#222222
Text Secondary	■	#717171
Border	■	#DDDDDD
Disabled	■	#B0B0B0
Success	■	#008A5E
Error	■	#C13515
2.3 TailwindCSS 설정
// tailwind.config.js

export default {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF385C',
          dark: '#E31C5F',
          light: '#FFF0F2',
        },
        text: {
          primary: '#222222',
          secondary: '#717171',
          disabled: '#B0B0B0',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F7F7F7',
        },
        border: '#DDDDDD',
        success: '#008A5E',
        error: '#C13515',
      },
      fontFamily: {
        sans: ['Pretendard', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        button: '8px',
        pill: '9999px',
      },
    },
  },
};


2.4 색상 사용 규칙
UI 요소	적용 색상
전체 페이지 배경	bg-white
메인 버튼	bg-brand
메인 버튼 Hover	hover:bg-brand-dark
일반 텍스트	text-text-primary
보조 텍스트	text-text-secondary
카드 경계선	border-border
선택된 필터	bg-brand-light text-brand
비활성 요소	text-text-disabled
브랜드 컬러는 전체 화면을 채우기보다 CTA 버튼, 선택 상태, 북마크 활성화 등 사용자의 시선을 유도해야 하는 부분에 제한적으로 사용한다.
3. 페이지 구현 가이드 (Page Implementations)
모든 페이지는 공통적으로 다음 레이아웃 원칙을 적용한다.
- 최대 콘텐츠 너비: 1440px
- 좌우 기본 여백: 40px
- 섹션 간격: 32~48px
- 페이지 배경: White
- 콘텐츠 정렬: 중앙 정렬
- 카드 간격: 24px
3.1 루트페이지 (/)
핵심 페이지
styles.refero.design


A. Top Bar
로고, 카테고리 메뉴, 로그인 관련 메뉴로 구성한다.
요소	디자인 및 동작
로고	좌측 배치, 클릭 시 / 이동
운동형	클릭 시 /category/sports
지능형	클릭 시 /category/intellectual
예술형	클릭 시 /category/arts
로그인	비회원에게 노출, /login 이동
회원가입	비회원에게 노출, /signup 이동
마이페이지	로그인 회원에게 노출, /mypage 이동
로그아웃	로그인 회원에게 노출
카테고리 URL의 실제 type 값은 개발 시 프로젝트 라우팅 규칙에 맞춰 통일한다.

TailwindCSS 예시
<header class="sticky top-0 z-50
  bg-white border-b border-border">

  <nav class="max-w-[1440px] mx-auto
    h-20 px-10 flex items-center
    justify-between">

    <a href="/" class="text-2xl
      font-bold text-brand">
      Hobbyfind
    </a>

    <div class="flex items-center gap-8">
      <a href="/category/sports">운동형</a>
      <a href="/category/intellectual">지능형</a>
      <a href="/category/arts">예술형</a>
    </div>

    <div class="flex items-center gap-3">
      <a href="/login">로그인</a>
      <a href="/signup"
        class="bg-brand text-white
        px-5 py-2.5 rounded-full">
        회원가입
      </a>
    </div>

  </nav>
</header>


B. Hero 섹션
Hero는 서비스의 목적을 간결하게 전달하는 영역이다.
HOBBYFIND · DISCOVER YOUR HOBBY
당신의 새로운 취미를 발견해 보세요.
운동부터 지적인 활동, 예술까지. 다양한 취미를 탐색하고 나에게 맞는 취미를 찾아보세요.
운동형
지능형
예술형

ultimahora.es



레이아웃 규칙
- 제목은 36~48px로 강조한다.
- 설명 문구는 14~16px로 구성한다.
- Hero 높이는 콘텐츠에 따라 유동적으로 설정한다.
- 이미지 사용 시 텍스트와 이미지가 경쟁하지 않도록 한다.
- 모바일에서는 제목 크기를 축소하고 세로 배치한다.
<section class="max-w-[1440px] mx-auto
  px-10 py-14">

  <h1 class="text-4xl font-bold
    tracking-tight text-text-primary">
    당신의 새로운 취미를 발견해 보세요.
  </h1>

  <p class="mt-4 text-text-secondary">
    다양한 취미를 탐색하고
    나에게 맞는 취미를 찾아보세요.
  </p>

</section>


C. 취미 카테고리 필터
카테고리 선택을 위한 가로형 필터 UI를 사용한다.
전체
운동형
지능형
예술형

디자인 예시 · 선택된 항목은 브랜드 컬러로 구분

상태	스타일
기본	흰색 배경, 회색 테두리
Hover	연한 회색 배경
Active	브랜드 컬러 배경 또는 연한 브랜드 배경
선택 후	해당 카테고리 페이지로 이동
카테고리 필터를 선택하면 루트페이지 내부에서 단순히 카드만 변경하는 것이 아니라 해당 카테고리 전용 URL로 이동한다.
<div class="flex gap-3 overflow-x-auto">

  <a href="/"
    class="px-5 py-2.5 rounded-full
    border border-brand bg-brand-light
    text-brand font-semibold">
    전체
  </a>

  <a href="/category/sports"
    class="px-5 py-2.5 rounded-full
    border border-border hover:bg-gray-50">
    운동형
  </a>

  <a href="/category/intellectual"
    class="px-5 py-2.5 rounded-full
    border border-border hover:bg-gray-50">
    지능형
  </a>

  <a href="/category/arts"
    class="px-5 py-2.5 rounded-full
    border border-border hover:bg-gray-50">
    예술형
  </a>

</div>


D. 취미 카드 그리드




8






카드는 이미지, 취미 이름, 카테고리 정보를 중심으로 구성한다.

카드 구성
1. 취미 대표 이미지
2. 취미 이름
3. 카테고리 구분
4. 회원 전용 북마크 버튼
<div class="grid grid-cols-4 gap-6">

  <article class="group cursor-pointer">

    <div class="relative aspect-[4/3]
      overflow-hidden rounded-xl">

      <img src="/images/hobby.jpg"
        class="w-full h-full object-cover
        transition-transform duration-300
        group-hover:scale-105" />

      <button class="absolute top-3 right-3
        bg-white rounded-full p-2 shadow-sm">
        ♡
      </button>

    </div>

    <h3 class="mt-3 text-base font-semibold">
      등산
    </h3>

    <p class="mt-1 text-sm text-text-secondary">
      운동형
    </p>

  </article>

</div>


카드 디자인 규칙
요소	기준
이미지 비율	4:3
모서리	12px
카드 배경	White
이미지 Hover	1.03~1.05배 확대
카드 제목	16px, Semi-bold
카테고리	13~14px, Secondary
카드 간격	24px
회원과 비회원의 카드 UI 차이는 다음과 같다.
- 비회원: 이미지, 취미명, 카테고리 표시
- 회원: 이미지, 취미명, 카테고리, 북마크 버튼 표시
북마크 버튼은 카드 전체 클릭 영역과 분리해 독립적으로 동작하도록 한다.
3.2 카테고리별 페이지 (/category/[type])
deptagency.com


카테고리 페이지는 선택한 취미 유형에 해당하는 카드만 보여주는 페이지다.
A. 상단 카테고리 소개
카테고리	페이지 제목	소개 문구
운동형	운동형 취미	몸을 움직이며 즐기는 다양한 취미
지능형	지능형 취미	사고력과 지식을 활용하는 취미
예술형	예술형 취미	창의력과 감성을 표현하는 취미
<section class="py-10">
  <h1 class="text-3xl font-bold">
    운동형 취미
  </h1>

  <p class="mt-3 text-text-secondary">
    몸을 움직이며 즐기는 다양한 취미를 만나보세요.
  </p>
</section>


B. 취미 카드 그리드
- 선택된 카테고리의 취미 데이터만 출력한다.
- 루트페이지와 동일한 카드 컴포넌트를 재사용한다.
- 로그인 상태에 따라 북마크 버튼을 노출한다.
- 카드 이미지와 텍스트 배치는 루트페이지와 동일하게 유지한다.
3.3 로그인 페이지 (/login)
로그인
Hobbyfind에 오신 것을 환영합니다.
아이디아이디를 입력하세요.


비밀번호비밀번호를 입력하세요.


로그인

아직 회원이 아니신가요? 회원가입

레이아웃 규칙
- 화면 중앙에 로그인 폼 배치
- 폼 너비: 400~440px
- 입력 필드 높이: 48~52px
- 입력 필드 간격: 16px
- 로그인 버튼은 전체 너비 사용
- 회원가입 링크는 버튼 아래 배치
<main class="min-h-screen flex
  items-center justify-center px-5">

  <div class="w-full max-w-[440px]">

    <h1 class="text-3xl font-bold mb-3">
      로그인
    </h1>

    <form class="space-y-4">

      <input type="text"
        placeholder="아이디"
        class="w-full h-12 px-4
        border border-border rounded-lg
        focus:ring-2 focus:ring-brand" />

      <input type="password"
        placeholder="비밀번호"
        class="w-full h-12 px-4
        border border-border rounded-lg
        focus:ring-2 focus:ring-brand" />

      <button class="w-full h-12
        bg-brand text-white rounded-lg
        font-semibold">
        로그인
      </button>

    </form>

  </div>
</main>


3.4 회원가입 페이지 (/signup)
회원가입
Hobbyfind의 회원이 되어보세요.
아이디아이디 입력


비밀번호비밀번호 입력


비밀번호 확인비밀번호 확인 입력


회원가입

이미 계정이 있으신가요? 로그인

로그인 페이지와 동일한 레이아웃을 사용하되 입력 필드를 하나 추가한다.
요소	디자인
아이디	일반 텍스트 입력
비밀번호	비밀번호 입력
비밀번호 확인	비밀번호 입력
회원가입 버튼	브랜드 컬러, 전체 너비
로그인 링크	폼 하단 중앙 배치
입력 오류가 발생하면 해당 입력 필드의 테두리를 Error 컬러로 변경하고, 필드 바로 아래에 오류 문구를 표시한다.
3.5 마이페이지 (/mypage)
로그인 필요
savveit.com


마이페이지는 회원이 저장한 취미를 확인하고 북마크를 관리하는 페이지다.
A. 페이지 헤더
- 페이지 제목: 마이페이지
- 설명: 내가 북마크한 취미를 확인할 수 있습니다.
B. 북마크 취미 목록
루트페이지와 동일한 카드 컴포넌트를 사용한다.

차이점은 북마크 버튼이 활성화된 상태로 표시되고, 클릭하면 북마크가 해제된다는 점이다.
<section>
  <h2 class="text-2xl font-bold mb-6">
    북마크한 취미
  </h2>

  <div class="grid grid-cols-4 gap-6">
    <!-- BookmarkCard -->
  </div>
</section>


C. 카테고리별 북마크 통계
통계 영역은 카드 목록과 구분되는 별도 섹션으로 구성한다.
북마크 카테고리 통계
총 12개
디자인 예시용 임의 데이터
운동형

4개

지능형

5개

예술형

3개




차트 구현 기준
항목	적용 기준
차트 종류	Pie Chart 또는 Bar Chart
데이터	실제 회원 북마크 데이터
색상	카테고리별 고정 색상
제목	카테고리별 북마크 통계
반응형	모바일에서는 세로 배치
차트의 데이터는 북마크 목록과 동일한 데이터를 기준으로 계산해야 한다.
D. 북마크 해제
- 활성화된 북마크 아이콘 클릭 시 해제
- 북마크 해제 후 카드 목록에서 제거
- 통계 데이터도 즉시 갱신
- 별도의 복잡한 확인 UI 없이 자연스러운 상태 변경 적용
4. 레이아웃 컴포넌트 (Layout Components)
재사용성을 높이기 위해 페이지별 UI를 개별적으로 구현하기보다는 공통 컴포넌트로 분리한다.
4.1 컴포넌트 구조
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Container.jsx
│   │
│   ├── hobby/
│   │   ├── HobbyCard.jsx
│   │   ├── HobbyGrid.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── BookmarkButton.jsx
│   │
│   └── common/
│       ├── Button.jsx
│       └── Input.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Category.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── MyPage.jsx
│
└── styles/
    └── globals.css


4.2 Header 컴포넌트
sitenerdy.com


속성	규칙
높이	80px
배경	White
위치	Sticky Top
하단 경계선	1px solid #DDDDDD
콘텐츠 최대 너비	1440px
좌우 정렬	Logo / Navigation / Account
로그인 상태에 따라 우측 메뉴를 조건부로 렌더링한다.
4.3 Footer 컴포넌트
푸터는 페이지 하단에 배치되는 심플한 공통 영역이다.
- Hobbyfind 로고
- 서비스명
- 저작권 표시
<footer class="border-t border-border
  mt-16 py-8 px-6">

  <div class="max-w-[1440px] mx-auto">
    <p class="font-semibold text-brand">
      Hobbyfind
    </p>

    <p class="text-sm text-text-secondary mt-2">
      © 2026 Hobbyfind. All rights reserved.
    </p>
  </div>

</footer>


4.4 Container 컴포넌트
모든 페이지의 콘텐츠 너비와 좌우 여백을 통일한다.
<div class="max-w-[1440px]
  mx-auto px-6 lg:px-10">

  <!-- Page Content -->

</div>


4.5 HobbyCard 컴포넌트
카드의 구조와 스타일은 모든 페이지에서 동일하게 유지한다.
속성	설명
image	취미 대표 이미지
title	취미 이름
category	운동형 / 지능형 / 예술형
isLoggedIn	로그인 여부
isBookmarked	북마크 여부
4.6 CategoryFilter 컴포넌트
- 전체
- 운동형
- 지능형
- 예술형
각 항목은 링크 기반으로 구현하며, 선택된 카테고리는 시각적으로 구분한다.
4.7 반응형 그리드
<div class="
  grid
  grid-cols-1
  sm:grid-cols-2
  lg:grid-cols-3
  xl:grid-cols-4
  gap-x-6
  gap-y-10
">
  <!-- HobbyCard -->
</div>


화면	카드 열 수
모바일	1
작은 태블릿	2
데스크톱	3
넓은 데스크톱	4
5. 상호작용 패턴 (Interaction Patterns)
Airbnb의 인터랙션 스타일을 참고해 과도한 애니메이션보다는 사용자의 행동에 자연스럽게 반응하는 UI를 구현한다.
5.1 버튼 인터랙션
버튼은 Primary, Secondary, Text 세 가지 유형으로 구분한다.
Primary Button
로그인

주요 액션 · 회원가입 · 로그인

Secondary Button
취소

보조 액션

Text Button
로그인 페이지로 이동

페이지 이동 및 텍스트 링크

상태	스타일
Default	기본 색상
Hover	배경색 어둡게 변경
Active	약간 축소
Focus	브랜드 컬러 Focus Ring
Disabled	회색 배경 및 텍스트
<button class="
  bg-brand text-white
  px-6 py-3 rounded-lg
  font-semibold
  transition-all duration-200
  hover:bg-brand-dark
  active:scale-[0.98]
  focus-visible:ring-2
  focus-visible:ring-brand
  focus-visible:ring-offset-2
">
  로그인
</button>


5.2 필터 선택 인터랙션
필터는 클릭 즉시 시각적 선택 상태가 변경된다.
사용자 행동	시스템 반응
전체 선택	/ 이동
운동형 선택	운동형 카테고리 페이지 이동
지능형 선택	지능형 카테고리 페이지 이동
예술형 선택	예술형 카테고리 페이지 이동
선택된 항목은 브랜드 컬러로 구분하며, 페이지 이동 시 선택 상태도 유지한다.
5.3 카드 Hover 및 Click


Default

기본 이미지 상태



Hover

이미지 확대 및 자연스러운 반응


요소	인터랙션
카드 Hover	이미지 1.03~1.05배 확대
카드 Click	카드에 연결된 취미 동작
북마크 Hover	배경 및 아이콘 강조
북마크 Click	북마크 상태 변경
북마크 활성	하트 아이콘 채움
.hobby-card img {
  transition: transform 300ms ease;
}

.hobby-card:hover img {
  transform: scale(1.05);
}

.bookmark-button {
  transition: background-color 200ms ease,
              transform 200ms ease;
}

.bookmark-button:active {
  transform: scale(0.9);
}


5.4 북마크 인터랙션
북마크 상태 예시
저장 안 됨



등산

운동형

취미 카드 예시


버튼을 클릭하면 디자인상의 북마크 상태가 변경됩니다.

구현 규칙
- 비회원에게는 북마크 버튼을 표시하지 않는다.
- 회원이 클릭하면 북마크 상태가 변경된다.
- 활성 상태에서는 하트 아이콘을 채운 형태로 표시한다.
- 마이페이지의 북마크 목록에도 동일한 상태가 반영된다.
- 북마크 해제 시 관련 통계도 갱신한다.
5.5 페이지 전환 애니메이션
Airbnb처럼 빠르고 자연스러운 전환을 사용한다.
항목	애니메이션
페이지 진입	Fade In
카드 Hover	Scale
버튼 클릭	Scale Down
필터 변경	즉시 상태 변경
북마크 변경	Heart Transition
.page-enter {
  animation: fadeIn 250ms ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}


애니메이션은 사용자의 탐색을 방해하지 않도록 150~300ms 범위에서 사용한다. prefers-reduced-motion 설정도 지원한다.
5.6 모바일과 데스크톱 인터랙션 차이
기능	데스크톱	모바일
Header	가로형 내비게이션	간결한 가로형 내비게이션
필터	가로 배치	가로 스크롤
카드	Hover 효과	터치 중심
북마크	Hover 및 Click	Touch
버튼	Hover / Click	Touch
페이지 전환	Fade	Fade
6. 반응형 브레이크포인트 (Breakpoints)
TailwindCSS 기본 브레이크포인트를 기준으로 한다.
6.1 브레이크포인트 정의
구분	최소 해상도	주요 디바이스
기본	0px	모바일
sm	640px	대형 모바일
md	768px	태블릿
lg	1024px	노트북
xl	1280px	데스크톱
2xl	1536px	대형 데스크톱
6.2 화면별 레이아웃 변화


Mobile · 0~639px
- 카드 1열
- 좌우 여백 20px
- 필터 가로 스크롤
- Hero 제목 28px
- 내비게이션 요소 간소화




Tablet · 640~1023px
- 카드 2열
- 좌우 여백 24~32px
- Hero 제목 32px
- 필터 가로 배치




Desktop · 1024~1535px
- 카드 3~4열
- 좌우 여백 40px
- Header 가로형
- Hero 제목 36~48px




Large Desktop · 1536px 이상
- 최대 콘텐츠 너비 1440px
- 카드 4열
- 좌우 중앙 정렬
- 넓은 섹션 간격



6.3 TailwindCSS 반응형 코드
<div class="
  max-w-[1440px]
  mx-auto
  px-5
  sm:px-6
  md:px-8
  lg:px-10
  2xl:px-0
">

  <div class="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    xl:grid-cols-4
    gap-x-6
    gap-y-10
  ">

    <!-- Hobby Cards -->

  </div>

</div>


6.4 반응형 Header
<header class="sticky top-0 z-50 bg-white
  border-b border-border">

  <nav class="
    max-w-[1440px] mx-auto
    h-16 md:h-20
    px-5 md:px-10
    flex items-center justify-between
  ">

    <a href="/" class="
      text-xl md:text-2xl
      font-bold text-brand
    ">
      Hobbyfind
    </a>

    <div class="
      hidden md:flex
      items-center gap-6 lg:gap-8
    ">
      <a href="/category/sports">운동형</a>
      <a href="/category/intellectual">지능형</a>
      <a href="/category/arts">예술형</a>
    </div>

    <div class="flex items-center gap-2">
      <!-- 로그인 상태별 메뉴 -->
    </div>

  </nav>

</header>