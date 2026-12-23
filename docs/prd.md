# **Hobbyfind — Product Requirements Document (PRD)**

PRODUCT REQUIREMENTS DOCUMENT · v1.0

# **Hobbyfind**

**나에게 맞는 취미를 발견하고 저장하는 취미 탐색 웹서비스**

Web Service

Next.js

PRD v1.0

| 항목     | 내용                      |
| ------ | ----------------------- |
| 서비스명   | Hobbyfind               |
| 서비스 유형 | 반응형 웹서비스                |
| 주요 사용자 | 취미를 탐색하고 싶은 사용자         |
| 인증 방식  | 아이디 / 비밀번호              |
| 핵심 기능  | 취미 탐색, 카테고리 분류, 북마크, 통계 |
| 취미 데이터 | 총 18개 고정                |

## **1. 제품 상세 설명 (Detailed Product Description)**

### **1.1 서비스 개요**

Hobbyfind는 사용자가 다양한 취미를 탐색하고 관심 있는 취미를 선택하여 저장할 수 있도록 지원하는 취미 탐색 웹서비스이다.

취미를 운동형, 지능형, 예술형 총 3가지 대분류로 구분하여 제공하며, 사용자는 메인 페이지 또는 카테고리별 페이지에서 취미 목록을 확인할 수 있다.

비회원은 취미 탐색 기능을 이용할 수 있으며, 회원은 추가적으로 관심 있는 취미를 북마크하고 마이페이지에서 저장한 취미 목록 및 카테고리별 통계를 확인할 수 있다.

### **1.2 핵심 목표**

1. 취미를 세 가지 대분류로 구분하여 직관적인 탐색 환경 제공
2. 그리드 형태의 취미 카드로 취미 정보를 시각적으로 제공
3. 회원에게 관심 취미를 저장할 수 있는 북마크 기능 제공
4. 마이페이지에서 북마크 목록과 카테고리별 분포 확인
5. 비회원과 회원의 기능 접근 권한 구분

### **1.3 서비스 이용 구조**

| 구분          | 비회원 | 회원 |
| ----------- | --- | -- |
| 메인 페이지 접근   | O   | O  |
| 취미 카드 탐색    | O   | O  |
| 카테고리별 탐색    | O   | O  |
| 로그인 / 회원가입  | O   | O  |
| 취미 북마크      | X   | O  |
| 북마크 목록 확인   | X   | O  |
| 마이페이지 접근    | X   | O  |
| 카테고리별 통계 확인 | X   | O  |

### **1.4 취미 데이터 구성**

취미 데이터는 프로젝트 실습 범위에 따라 총 18개로 고정한다. 취미 목록의 추가, 삭제 및 확장은 지원하지 않는다.

| 대분류    | 취미 목록                                  | 개수     |
| ------ | -------------------------------------- | ------ |
| 운동형    | 조깅/러닝, 요가, 수영, 자전거, 클라이밍, 댄스           | 6      |
| 지능형    | 독서, 퍼즐, 체스, 프로그래밍, 외국어 학습, 사진 촬영       | 6      |
| 예술형    | 그림 그리기, 악기 연주, 요리, 서예, 도자기 만들기, 정원 가꾸기 | 6      |
| **합계** |                                        | **18** |

## **2. 참고 서비스 및 근거 (Reference Services with Detailed Rationale)**

Hobbyfind의 화면 구성 및 사용자 경험 설계를 위해 다음 서비스를 참고한다.

| 참고 서비스    | 참고 요소         | 적용 근거                       |
| --------- | ------------- | --------------------------- |
| Pinterest | 카드형 그리드, 북마크  | 시각적인 콘텐츠 탐색과 관심 항목 저장 방식 참고 |
| Notion    | 카테고리 기반 정보 구조 | 정보를 명확한 분류 체계로 정리하는 방식 참고   |
| Airbnb    | 카드 기반 콘텐츠 배치  | 이미지와 텍스트를 조합한 카드형 콘텐츠 구성 참고 |

### **2.1 참고 요소의 적용 방향**

**Pinterest**

- 취미 카드를 그리드 형태로 배치
- 이미지 중심의 시각적 탐색 환경 구성
- 카드별 북마크 기능 제공

**Notion**

- 운동형, 지능형, 예술형으로 정보 분류
- 동일한 구조의 카테고리별 콘텐츠 관리
- 분류 체계의 일관성 유지

**Airbnb**

- 카드에 이미지와 취미명을 함께 표시
- 카드 간 간격과 정렬을 일관되게 유지
- 다양한 화면 크기에 대응하는 그리드 레이아웃 참고

※ 위 서비스는 UI/UX 설계를 위한 참고 사례이며, 해당 서비스의 기능을 그대로 구현하는 것은 아니다.

## **3. 핵심 기능 및 사양 (Core Features and Specifications)**

### **3.1 전체 페이지 구조**

## **사이트맵 (Sitemap)**

**Hobbyfind**

루트 페이지 (/)

**취미 탐색**

카테고리별 페이지

운동형

지능형

예술형

**회원 관리**

인증 페이지

로그인

회원가입

**마이페이지 (/mypage)**

회원 전용

북마크 목록 · 카테고리별 통계 차트

### **3.2 루트 페이지 (Main Page)**

**목적:** 서비스 소개와 전체 취미 목록을 제공하여 사용자가 취미를 탐색할 수 있도록 한다.

| 구성 요소           | 세부 사양                      |
| --------------- | -------------------------- |
| Top Bar         | 로고, 운동형·지능형·예술형 카테고리 메뉴    |
| Hero Section    | 서비스 소개 문구 및 핵심 목적 전달       |
| Main Content    | 취미 카드 그리드                  |
| Category Filter | 대분류별 취미 필터링                |
| 취미 카드           | 취미 이미지, 취미명, 북마크 버튼(회원 전용) |

**기능 상세**

- 로고 클릭 시 루트 페이지로 이동한다.
- 카테고리 메뉴 클릭 시 해당 카테고리 페이지로 이동한다.
- 초기 화면에서는 18개 전체 취미를 표시한다.
- 취미 카드는 그리드 레이아웃으로 배치한다.
- 비회원에게는 북마크 기능을 제공하지 않는다.
- 회원은 카드의 북마크 버튼을 통해 취미를 저장하거나 해제할 수 있다.

**Hero 문구 예시**

> Find Your Hobby.
>
> 새로운 취미를 발견하고, 나만의 관심사를 찾아보세요.

### **3.3 카테고리별 페이지 (Category Page)**

**목적:** 사용자가 선택한 대분류에 해당하는 취미만 모아서 제공한다.

| 구성 요소                | 세부 사양                      |
| -------------------- | -------------------------- |
| Category Title       | 선택한 카테고리명                  |
| Category Description | 카테고리에 대한 간단한 소개            |
| Hobby Grid           | 해당 카테고리의 취미 6개             |
| Hobby Card           | 취미 이미지, 취미명, 북마크 버튼(회원 전용) |

**카테고리별 소개 문구**

| 카테고리 | 소개 문구                       |
| ---- | --------------------------- |
| 운동형  | 몸을 움직이며 체력과 건강을 기르는 활동적인 취미 |
| 지능형  | 사고력과 지식을 확장하고 새로운 것을 배우는 취미 |
| 예술형  | 창의성과 감성을 표현하고 결과물을 만들어가는 취미 |

**동작 사양**

- 각 카테고리 페이지는 해당 카테고리에 속하는 취미 6개만 표시한다.
- 다른 카테고리의 취미는 표시하지 않는다.
- 카테고리 메뉴를 통해 다른 카테고리 페이지로 이동할 수 있다.
- 회원의 북마크 상태는 루트 페이지와 카테고리 페이지에서 동일하게 유지한다.

### **3.4 취미 카드 (Hobby Card)**

취미 정보를 표시하는 공통 UI 컴포넌트이다.

| 항목   | 사양              |
| ---- | --------------- |
| 이미지  | 취미를 대표하는 이미지    |
| 취미명  | 고정 취미 데이터의 이름   |
| 카테고리 | 운동형 / 지능형 / 예술형 |
| 북마크  | 회원만 이용 가능       |
| 레이아웃 | 반응형 그리드 카드      |

**북마크 동작**

1. 회원이 북마크 버튼을 클릭한다.
2. 해당 취미의 북마크 상태를 변경한다.
3. 저장된 상태가 화면에 즉시 반영된다.
4. 변경된 데이터는 서버 또는 데이터베이스에 저장된다.
5. 다른 페이지에서도 동일한 북마크 상태를 표시한다.

북마크는 중복 저장되지 않으며, 이미 저장된 취미를 다시 클릭하면 북마크가 해제된다.

### **3.5 회원 관리 (Authentication)**

**목적:** 회원 인증을 통해 북마크 및 마이페이지 기능을 제공한다.

| 기능    | 세부 사양               |
| ----- | ------------------- |
| 회원가입  | 아이디, 비밀번호 입력        |
| 로그인   | 아이디, 비밀번호 인증        |
| 로그아웃  | 현재 로그인 세션 종료        |
| 인증 상태 | 로그인 여부에 따라 접근 권한 구분 |

**회원가입 요구사항**

- 아이디와 비밀번호를 필수 입력값으로 설정한다.
- 아이디 중복 가입을 방지한다.
- 비밀번호는 안전한 해시 방식으로 저장한다.
- 입력값 검증을 수행한다.

**로그인 요구사항**

- 등록된 아이디와 비밀번호를 확인한다.
- 인증 성공 시 회원 상태로 전환한다.
- 인증 실패 시 오류 메시지를 표시한다.

**접근 권한**

| 페이지 및 기능    | 인증 필요 여부 |
| ----------- | -------- |
| 루트 페이지      | 불필요      |
| 카테고리별 페이지   | 불필요      |
| 로그인         | 불필요      |
| 회원가입        | 불필요      |
| 북마크 저장 및 해제 | 필요       |
| 마이페이지       | 필요       |

### **3.6 마이페이지 (My Page)**

**목적:** 회원이 저장한 취미를 확인하고 카테고리별 북마크 분포를 파악할 수 있도록 한다.

#### **A. 북마크 목록**

- 회원이 북마크한 취미만 표시한다.
- 취미 카드는 기존 취미 카드 컴포넌트를 재사용한다.
- 북마크 해제 기능을 제공한다.
- 저장한 취미가 없는 경우 빈 상태 안내 문구를 표시한다.

#### **B. 카테고리별 북마크 통계**

회원이 저장한 취미를 운동형, 지능형, 예술형으로 구분하여 통계 차트로 표시한다.

**차트 구성**

- 차트 유형: 도넛 차트 또는 원형 차트
- 데이터 기준: 회원이 북마크한 취미 개수
- 분류 항목: 운동형, 지능형, 예술형
- 데이터 갱신: 북마크 추가 및 해제 시 자동 반영

**통계 계산 예시**

| 카테고리 | 북마크 수 | 비율    |
| ---- | ----- | ----- |
| 운동형  | 3     | 50%   |
| 지능형  | 2     | 33.3% |
| 예술형  | 1     | 16.7% |
| 합계   | 6     | 100%  |

위 수치는 차트 구현을 위한 예시 데이터이다.

계산 방식:

\\[ 카테고리별\ 비율 = \frac{해당\ 카테고리\ 북마크\ 수}{전체\ 북마크\ 수} \times 100 \\]

북마크가 0개인 경우 차트 대신 북마크를 저장하면 통계를 확인할 수 있다는 안내 문구를 표시한다.

### **3.7 기능 요구사항 우선순위**

| ID    | 기능             | 우선순위 |
| ----- | -------------- | ---- |
| FR-01 | 전체 취미 목록 표시    | 필수   |
| FR-02 | 대분류별 카테고리 탐색   | 필수   |
| FR-03 | 카테고리별 취미 필터링   | 필수   |
| FR-04 | 회원가입           | 필수   |
| FR-05 | 로그인 및 로그아웃     | 필수   |
| FR-06 | 회원 북마크 추가 및 해제 | 필수   |
| FR-07 | 북마크 목록 조회      | 필수   |
| FR-08 | 카테고리별 통계 차트    | 필수   |
| FR-09 | 비회원 접근 제한      | 필수   |

## **4. 사용자 페르소나 및 시나리오 (User Persona and Scenarios)**

### **4.1 사용자 페르소나**

**페르소나 A. 취미를 탐색하는 사용자**

비회원 사용자

- 목표: 새로운 취미를 발견하고 다양한 활동을 비교하고 싶다.
- 행동: 메인 페이지에서 전체 취미를 확인하고 관심 카테고리를 선택한다.
- 요구사항: 간단한 탐색 구조와 직관적인 카드 UI.
- 이용 기능: 루트 페이지, 카테고리별 페이지.

  **페르소나 B. 관심 취미를 관리하는 사용자**

  회원 사용자
- 목표: 관심 있는 취미를 저장하고 나중에 다시 확인하고 싶다.
- 행동: 취미를 탐색하고 북마크에 저장한 뒤 마이페이지에서 확인한다.
- 요구사항: 편리한 북마크 관리와 통계 확인.
- 이용 기능: 전체 페이지 및 회원 전용 기능.

### **4.2 주요 사용자 시나리오**

**시나리오 1. 비회원의 취미 탐색**

1. 사용자가 Hobbyfind에 접속한다.
2. 루트 페이지에서 18개 취미 카드를 확인한다.
3. 상단 메뉴에서 운동형을 선택한다.
4. 운동형 카테고리 페이지로 이동한다.
5. 운동형 취미 6개를 확인한다.

**시나리오 2. 회원가입 및 로그인**

1. 사용자가 회원가입 페이지에 접근한다.
2. 아이디와 비밀번호를 입력한다.
3. 회원가입을 완료한다.
4. 로그인 페이지에서 계정 정보를 입력한다.
5. 인증에 성공하면 회원 전용 기능을 이용할 수 있다.

**시나리오 3. 취미 북마크**

1. 로그인한 사용자가 취미 목록을 탐색한다.
2. 관심 있는 취미의 북마크 버튼을 클릭한다.
3. 해당 취미가 북마크에 저장된다.
4. 마이페이지에서 저장된 취미를 확인한다.

**시나리오 4. 북마크 통계 확인**

1. 로그인한 사용자가 마이페이지에 접근한다.
2. 북마크 목록을 확인한다.
3. 카테고리별 통계 차트를 확인한다.
4. 북마크를 추가하거나 해제하면 통계가 변경된다.

### **4.3 사용자 흐름**

\#chatgpt-mermaid-\_r_1v8\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1v8\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1v8\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1v8\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1v8\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1v8\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1v8\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1v8\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1v8\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1v8\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1v8\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1v8\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1v8\_ p{margin:0;}#chatgpt-mermaid-\_r_1v8\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1v8\_ .label text,#chatgpt-mermaid-\_r_1v8\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .node rect,#chatgpt-mermaid-\_r_1v8\_ .node circle,#chatgpt-mermaid-\_r_1v8\_ .node ellipse,#chatgpt-mermaid-\_r_1v8\_ .node polygon,#chatgpt-mermaid-\_r_1v8\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .rough-node .label text,#chatgpt-mermaid-\_r_1v8\_ .node .label text,#chatgpt-mermaid-\_r_1v8\_ .image-shape .label,#chatgpt-mermaid-\_r_1v8\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1v8\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .rough-node .label,#chatgpt-mermaid-\_r_1v8\_ .node .label,#chatgpt-mermaid-\_r_1v8\_ .image-shape .label,#chatgpt-mermaid-\_r_1v8\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1v8\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1v8\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1v8\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1v8\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_1v8\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1v8\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1v8\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1v8\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_1v8\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1v8\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1v8\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1v8\_ .icon-shape,#chatgpt-mermaid-\_r_1v8\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1v8\_ .icon-shape p,#chatgpt-mermaid-\_r_1v8\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_1v8\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1v8\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1v8\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1v8\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1v8\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1v8\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1v8\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1v8\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1v8\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1v8\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1v8\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1v8\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .node rect,#chatgpt-mermaid-\_r_1v8\_ .node circle,#chatgpt-mermaid-\_r_1v8\_ .node ellipse,#chatgpt-mermaid-\_r_1v8\_ .node polygon,#chatgpt-mermaid-\_r_1v8\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1v8\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1v8\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1v8\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1v8\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1v8\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Hobbyfind 접속루트 페이지전체 취미 탐색카테고리 선택카테고리별 취미 탐색로그인 여부탐색 기능 이용북마크 저장마이페이지북마크 목록 확인카테고리별 통계 확인로그인 / 회원가입비회원회원

## **5. 기술 스택 추천 (Technical Stack Recommendations)**

Next.js 기반의 풀스택 웹서비스 구조를 권장한다.

### **5.1 기술 스택**

| 구분              | 추천 기술            | 사용 목적             |
| --------------- | ---------------- | ----------------- |
| Framework       | Next.js          | 프론트엔드 및 서버 기능 개발  |
| Language        | TypeScript       | 정적 타입 관리          |
| UI              | React            | 컴포넌트 기반 UI 구성     |
| Styling         | Tailwind CSS     | 반응형 스타일링          |
| Database        | PostgreSQL       | 회원 및 북마크 데이터 저장   |
| ORM             | Prisma           | 데이터베이스 모델 및 쿼리 관리 |
| Authentication  | Auth.js 또는 자체 인증 | 로그인 및 세션 관리       |
| Chart           | Recharts         | 북마크 통계 차트         |
| Deployment      | Vercel           | 웹서비스 배포           |
| Version Control | Git / GitHub     | 소스 코드 및 버전 관리     |

### **5.2 권장 프로젝트 구조**

```
hobbyfind/
├── app/
│   ├── page.tsx
│   ├── category/
│   │   └── [type]/
│   │       └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── mypage/
│   │   └── page.tsx
│   └── api/
│       ├── auth/
│       └── bookmarks/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Hero.tsx
│   ├── hobby/
│   │   └── HobbyCard.tsx
│   ├── bookmark/
│   │   └── BookmarkButton.tsx
│   └── chart/
│       └── BookmarkChart.tsx
├── data/
│   └── hobbies.ts
├── lib/
│   ├── prisma.ts
│   └── auth.ts
├── prisma/
│   └── schema.prisma
└── types/
    └── hobby.ts
```

### **5.3 데이터베이스 설계**

필수 데이터 테이블은 User, Hobby, Bookmark 세 가지로 구성한다.

**User 테이블**

| 필드           | 타입       | 설명               |
| ------------ | -------- | ---------------- |
| id           | String   | 사용자 고유 ID (PK)   |
| username     | String   | 로그인 아이디 (Unique) |
| passwordHash | String   | 암호화된 비밀번호        |
| createdAt    | DateTime | 가입 일시            |

**Hobby 테이블**

| 필드       | 타입     | 설명              |
| -------- | ------ | --------------- |
| id       | String | 취미 고유 ID (PK)   |
| name     | String | 취미명             |
| category | Enum   | 운동형 / 지능형 / 예술형 |
| imageUrl | String | 취미 이미지 경로       |

취미 데이터는 사전에 정의된 18개 항목만 사용한다.

**Bookmark 테이블**

| 필드        | 타입       | 설명             |
| --------- | -------- | -------------- |
| id        | String   | 북마크 고유 ID (PK) |
| userId    | String   | 사용자 ID (FK)    |
| hobbyId   | String   | 취미 ID (FK)     |
| createdAt | DateTime | 북마크 저장 일시      |

**데이터 관계**

\#chatgpt-mermaid-\_r_1vd\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1vd\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1vd\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1vd\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1vd\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1vd\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1vd\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1vd\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1vd\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1vd\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1vd\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1vd\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1vd\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1vd\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1vd\_ p{margin:0;}#chatgpt-mermaid-\_r_1vd\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1vd\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1vd\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_1vd\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_1vd\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1vd\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1vd\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1vd\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_1vd\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1vd\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_1vd\_ .node rect,#chatgpt-mermaid-\_r_1vd\_ .node circle,#chatgpt-mermaid-\_r_1vd\_ .node ellipse,#chatgpt-mermaid-\_r_1vd\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_1vd\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_1vd\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_1vd\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_1vd\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1vd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1vd\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1vd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1vd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1vd\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1vd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1vd\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}USERstringidPKstringusernameUKstringpasswordHashdatetimecreatedAtBOOKMARKstringidPKstringuserIdFKstringhobbyIdFKdatetimecreatedAtHOBBYstringidPKstringnamestringcategorystringimageUrlsavesbookmarked

**데이터 무결성 조건**

- User.username은 중복될 수 없다.
- Bookmark.userId와 Bookmark.hobbyId 조합은 중복될 수 없다.
- 북마크 데이터는 해당 회원에게 귀속된다.
- 회원 탈퇴 등으로 사용자가 삭제되면 관련 북마크도 함께 정리한다.
- Hobby 데이터는 사전에 정의된 18개 항목으로 제한한다.

### **5.4 API 명세**

| Method | Endpoint                         | 기능          | 인증 |
| ------ | -------------------------------- | ----------- | -- |
| POST   | `/api/auth/signup`               | 회원가입        | X  |
| POST   | `/api/auth/login`                | 로그인         | X  |
| POST   | `/api/auth/logout`               | 로그아웃        | O  |
| GET    | `/api/hobbies`                   | 전체 취미 조회    | X  |
| GET    | `/api/hobbies?category=exercise` | 카테고리별 조회    | X  |
| GET    | `/api/bookmarks`                 | 북마크 목록 조회   | O  |
| POST   | `/api/bookmarks`                 | 북마크 추가      | O  |
| DELETE | `/api/bookmarks/[hobbyId]`       | 북마크 해제      | O  |
| GET    | `/api/bookmarks/stats`           | 카테고리별 통계 조회 | O  |

카테고리 API 값은 다음과 같이 고정한다.

| 화면 표시 | API 값          |
| ----- | -------------- |
| 운동형   | `exercise`     |
| 지능형   | `intellectual` |
| 예술형   | `artistic`     |

### **5.5 개발 시 고려사항**

- 취미 목록은 정적 데이터로 관리하거나 데이터베이스에 초기 데이터로 등록한다.
- 공통 UI 컴포넌트를 활용해 카드와 북마크 버튼의 중복 구현을 방지한다.
- 북마크 API는 반드시 로그인한 사용자의 세션을 검증한다.
- 북마크 통계는 데이터베이스에서 카테고리별 개수를 집계하여 제공한다.
- 비밀번호는 평문으로 저장하지 않고 Argon2 또는 bcrypt를 이용해 해시 처리한다.
- 반응형 레이아웃을 적용하여 모바일, 태블릿, 데스크톱 환경을 지원한다.

## **6. 제한사항 (Limitations)**

본 프로젝트는 강의 수강생의 프로젝트 실습을 목적으로 하므로 다음 범위를 준수한다.

| 구분     | 제한사항                       |
| ------ | -------------------------- |
| 취미 데이터 | 총 18개로 고정                  |
| 카테고리   | 운동형, 지능형, 예술형 3개로 고정       |
| 취미 추가  | 사용자 및 관리자의 신규 취미 추가 기능 미지원 |
| 취미 삭제  | 취미 목록 삭제 기능 미지원            |
| 취미 수정  | 취미 목록 및 분류 수정 기능 미지원       |
| 회원가입   | 아이디와 비밀번호 기반               |
| 비회원    | 취미 탐색만 가능                  |
| 북마크    | 로그인 회원만 가능                 |
| 마이페이지  | 로그인 회원만 가능                 |
| 통계     | 북마크한 취미의 카테고리별 분포만 제공      |

### **6.1 비기능적 요구사항**

- **반응형:** 데스크톱, 태블릿, 모바일 화면 지원
- **보안:** 비밀번호 해시 저장 및 회원별 데이터 접근 권한 검증
- **일관성:** 모든 페이지에서 동일한 취미 및 북마크 상태 유지
- **사용성:** 직관적인 메뉴와 일관된 카드 UI 제공
- **데이터 정확성:** 북마크 목록과 통계 데이터의 일치 보장

## **7. 제안 추가 기능 (Suggested Additional Features)**

범위 외

본 프로젝트에서는 서비스 개요 및 실습 범위에 명시된 기능만 구현한다.

따라서 추가 기능은 별도로 제안하거나 개발 범위에 포함하지 않는다.

## **8. 개발 완료 기준 (Definition of Done)**

실제 개발 및 검수 단계에서 활용할 수 있는 최종 체크리스트이다.

| ID   | 검수 항목   | 완료 조건                 |
| ---- | ------- | --------------------- |
| D-01 | 루트 페이지  | 18개 취미 카드 정상 표시       |
| D-02 | 카테고리 탐색 | 3개 카테고리별 페이지 정상 이동    |
| D-03 | 카테고리 필터 | 선택한 카테고리 취미 6개만 표시    |
| D-04 | 회원가입    | 아이디와 비밀번호로 가입 가능      |
| D-05 | 로그인     | 정상적인 인증 및 세션 유지       |
| D-06 | 북마크     | 추가 및 해제 정상 작동         |
| D-07 | 북마크 유지  | 페이지 이동 후에도 상태 유지      |
| D-08 | 마이페이지   | 저장된 취미 목록 표시          |
| D-09 | 통계 차트   | 카테고리별 북마크 수와 비율 표시    |
| D-10 | 접근 권한   | 비회원의 회원 전용 기능 접근 차단   |
| D-11 | 반응형     | 주요 화면 크기에서 레이아웃 정상 표시 |