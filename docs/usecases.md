# **Hobbyfind 웹서비스 유스케이스 명세서 (Use Case Specification)**

기획·개발 문서

Use Case Specification

Version 1.0

## **1. 문서 개요**

### **1.1 목적**

본 문서는 취미 탐색 웹서비스 **Hobbyfind**의 사용자와 시스템 간 상호작용을 정의하고, 주요 기능의 실행 흐름 및 예외 상황을 명세하는 것을 목적으로 한다.

사용자는 운동형, 지능형, 예술형으로 분류된 취미를 탐색하고, 관심 있는 취미를 선택하여 회원 계정에 북마크로 저장할 수 있다.

### **1.2 서비스 범위**

| 구분      | 주요 내용                      |
| ------- | -------------------------- |
| 서비스명    | Hobbyfind                  |
| 서비스 유형  | 웹서비스                       |
| 주요 목적   | 취미 탐색 및 북마크 관리             |
| 비회원     | 메인페이지 및 카테고리 탐색            |
| 회원      | 취미 탐색, 북마크 추가·해제, 마이페이지 조회 |
| 주요 카테고리 | 운동형, 지능형, 예술형              |

### **1.3 페이지 구성**

| 페이지      | URL                | 접근 권한 | 주요 기능            |
| -------- | ------------------ | ----- | ---------------- |
| 메인페이지    | `/`                | 전체    | 취미 탐색, 대분류 필터    |
| 카테고리 페이지 | `/category/[type]` | 전체    | 카테고리별 취미 탐색      |
| 로그인      | `/login`           | 전체    | 로그인              |
| 회원가입     | `/signup`          | 전체    | 회원가입             |
| 마이페이지    | `/mypage`          | 회원    | 북마크 목록, 카테고리별 통계 |

## **2. 액터 정의 (Actor Definitions)**

서비스와 상호작용하는 액터는 비회원 사용자, 회원 사용자, 시스템으로 구분한다.

| 액터              | 유형     | 역할 및 권한                                     |
| --------------- | ------ | ------------------------------------------- |
| 비회원 사용자 (Guest) | 사용자    | 로그인하지 않은 상태로 메인페이지와 카테고리 페이지를 탐색            |
| 회원 사용자 (Member) | 사용자    | 로그인한 상태로 취미 탐색, 북마크 추가·해제 및 마이페이지 이용        |
| 시스템 (System)    | 내부 시스템 | 사용자 인증, 데이터 조회, 북마크 저장·삭제, 통계 계산 및 접근 권한 관리 |

### **2.1 액터별 권한**

| 기능          | 비회원 | 회원 | 시스템 |
| ----------- | --- | -- | --- |
| 메인페이지 조회    | O   | O  | 처리  |
| 취미 카드 조회    | O   | O  | 처리  |
| 대분류 필터      | O   | O  | 처리  |
| 카테고리 페이지 조회 | O   | O  | 처리  |
| 회원가입        | O   | -  | 처리  |
| 로그인         | O   | -  | 처리  |
| 북마크 추가      | X   | O  | 처리  |
| 북마크 해제      | X   | O  | 처리  |
| 마이페이지 조회    | X   | O  | 처리  |
| 북마크 통계 조회   | X   | O  | 처리  |

## **3. 유스케이스 목록 (Use Case Overview)**

### **3.1 전체 유스케이스**

| ID    | 유스케이스명   | 주요 액터   | 접근 권한 |
| ----- | -------- | ------- | ----- |
| UC-01 | 메인페이지 탐색 | 비회원, 회원 | 전체    |
| UC-02 | 카테고리 선택  | 비회원, 회원 | 전체    |
| UC-03 | 북마크 추가   | 회원      | 회원    |
| UC-04 | 북마크 해제   | 회원      | 회원    |
| UC-05 | 마이페이지 조회 | 회원      | 회원    |
| UC-06 | 로그인      | 비회원     | 전체    |
| UC-07 | 회원가입     | 비회원     | 전체    |

### **3.2 유스케이스 관계**

**비회원 사용자**

- UC-01 메인페이지 탐색
- UC-02 카테고리 선택
- UC-06 로그인
- UC-07 회원가입

**회원 사용자**

- UC-01 메인페이지 탐색
- UC-02 카테고리 선택
- UC-03 북마크 추가
- UC-04 북마크 해제
- UC-05 마이페이지 조회

**시스템**

사용자 인증, 취미 데이터 조회, 북마크 데이터 관리, 통계 계산 및 권한 검증 수행

## **4. 상세 Use Case 시나리오 (Detailed Use Case Scenarios)**

### **UC-01. 메인페이지 탐색**

| 항목       | 내용                             |
| -------- | ------------------------------ |
| 유스케이스 ID | UC-01                          |
| 유스케이스명   | 메인페이지 탐색                       |
| 주요 액터    | 비회원 사용자, 회원 사용자                |
| 목적       | 메인페이지에서 취미 목록을 확인하고 원하는 취미를 탐색 |
| 시작 조건    | 사용자가 웹사이트에 접속                  |
| 사전조건     | 없음                             |
| 사후조건     | 메인페이지 및 취미 카드가 화면에 표시됨         |

**기본 흐름 (Basic Flow)**

1. 사용자가 Hobbyfind 웹사이트에 접속한다.
2. 시스템은 메인페이지(`/`)를 표시한다.
3. 시스템은 Top Bar에 로고와 카테고리 메뉴를 표시한다.
4. 시스템은 Hero 섹션에 서비스 소개 문구를 표시한다.
5. 시스템은 취미 카드 그리드를 조회하고 화면에 표시한다.
6. 사용자는 취미 카드 목록을 확인한다.
7. 사용자는 대분류 필터를 선택하여 원하는 카테고리의 취미를 탐색한다.

**대체 흐름 및 엣지 케이스**

- A1. 취미 데이터가 없는 경우: 시스템은 빈 목록 상태를 표시한다.
- A2. 취미 데이터 조회에 실패한 경우: 시스템은 데이터 조회 실패 메시지를 표시한다.
- A3. 필터를 선택하지 않은 경우: 전체 취미 목록을 표시한다.
- A4. 필터에 해당하는 취미가 없는 경우: 해당 취미가 없음을 안내한다.

**UI 고려사항**

- Top Bar는 모든 주요 페이지에서 일관된 구조를 유지한다.
- 취미 카드는 동일한 디자인 체계를 적용한다.
- 선택된 대분류 필터는 시각적으로 구분한다.
- 비회원에게는 북마크 및 마이페이지 기능을 제공하지 않는다.

### **UC-02. 카테고리 선택**

| 항목       | 내용                   |
| -------- | -------------------- |
| 유스케이스 ID | UC-02                |
| 유스케이스명   | 카테고리 선택              |
| 주요 액터    | 비회원 사용자, 회원 사용자      |
| 목적       | 특정 카테고리에 속한 취미 목록 탐색 |
| 시작 조건    | 사용자가 카테고리 메뉴를 선택     |
| 사전조건     | 없음                   |
| 사후조건     | 선택한 카테고리의 취미 목록 표시   |

**기본 흐름 (Basic Flow)**

1. 사용자가 Top Bar의 카테고리 메뉴를 확인한다.
2. 사용자가 운동형, 지능형, 예술형 중 하나를 선택한다.
3. 시스템은 선택된 카테고리의 URL로 이동한다.
4. 시스템은 해당 카테고리의 이름과 간단한 소개를 표시한다.
5. 시스템은 해당 카테고리에 포함된 취미 데이터를 조회한다.
6. 시스템은 조회 결과를 취미 카드 그리드 형태로 표시한다.
7. 사용자는 취미 목록을 탐색한다.

**대체 흐름 및 엣지 케이스**

- A1. 존재하지 않는 카테고리로 접근한 경우: 잘못된 카테고리 접근으로 처리한다.
- A2. 해당 카테고리에 취미 데이터가 없는 경우: 빈 목록 안내를 표시한다.
- A3. 데이터 조회 실패 시: 오류 메시지를 표시한다.
- A4. 동일한 카테고리를 다시 선택한 경우: 해당 카테고리 페이지를 유지한다.

**UI 고려사항**

| UI 요소   | 요구사항                 |
| ------- | -------------------- |
| 카테고리 제목 | 선택된 카테고리명 표시         |
| 카테고리 소개 | 해당 카테고리에 대한 간단한 설명   |
| 취미 카드   | 선택된 카테고리에 속하는 카드만 표시 |
| 메뉴      | 현재 선택된 카테고리 구분       |

### **UC-03. 북마크 추가**

| 항목       | 내용                      |
| -------- | ----------------------- |
| 유스케이스 ID | UC-03                   |
| 유스케이스명   | 북마크 추가                  |
| 주요 액터    | 회원 사용자                  |
| 목적       | 관심 있는 취미를 개인 북마크 목록에 저장 |
| 시작 조건    | 사용자가 취미 카드의 북마크 버튼 선택   |
| 사전조건     | 로그인 상태이며 대상 취미가 존재해야 함  |
| 사후조건     | 해당 취미가 사용자 북마크 목록에 저장됨  |

**기본 흐름 (Basic Flow)**

1. 회원 사용자가 메인페이지 또는 카테고리 페이지에 접속한다.
2. 시스템은 취미 카드와 북마크 상태를 표시한다.
3. 사용자가 북마크하지 않은 취미의 북마크 버튼을 선택한다.
4. 시스템은 로그인 여부를 확인한다.
5. 시스템은 해당 취미가 이미 북마크되어 있는지 확인한다.
6. 시스템은 사용자 ID와 취미 ID를 기준으로 북마크 데이터를 저장한다.
7. 시스템은 해당 취미의 북마크 상태를 활성화된 상태로 변경한다.
8. 사용자에게 북마크 추가 결과를 표시한다.

**대체 흐름 및 엣지 케이스**

- A1. 비회원이 북마크 버튼을 선택한 경우: 로그인 페이지로 이동하도록 처리한다.
- A2. 이미 북마크된 취미인 경우: 중복 저장을 방지하고 기존 상태를 유지한다.
- A3. 북마크 저장에 실패한 경우: 북마크 상태를 변경하지 않고 오류 메시지를 표시한다.
- A4. 대상 취미가 삭제되었거나 존재하지 않는 경우: 저장을 거부하고 오류를 안내한다.

**UI 고려사항**

- 북마크 전후 상태를 아이콘 또는 버튼 스타일로 구분한다.
- 북마크 성공 여부를 사용자에게 명확히 안내한다.
- 비회원에게는 회원 전용 기능임을 인지할 수 있도록 한다.

### **UC-04. 북마크 해제**

| 항목       | 내용                          |
| -------- | --------------------------- |
| 유스케이스 ID | UC-04                       |
| 유스케이스명   | 북마크 해제                      |
| 주요 액터    | 회원 사용자                      |
| 목적       | 기존에 저장한 취미를 북마크 목록에서 제거     |
| 시작 조건    | 사용자가 북마크된 취미의 북마크 버튼 선택     |
| 사전조건     | 로그인 상태이며 대상 취미가 북마크되어 있어야 함 |
| 사후조건     | 해당 취미가 사용자 북마크 목록에서 제거됨     |

**기본 흐름 (Basic Flow)**

1. 회원 사용자가 취미 카드에 접근한다.
2. 시스템은 현재 사용자의 북마크 상태를 조회한다.
3. 시스템은 북마크된 취미에 활성화된 북마크 버튼을 표시한다.
4. 사용자가 북마크 버튼을 선택한다.
5. 시스템은 로그인 사용자와 북마크 소유자를 확인한다.
6. 시스템은 해당 사용자의 북마크 데이터를 삭제한다.
7. 시스템은 북마크 상태를 비활성화한다.
8. 사용자에게 북마크 해제 결과를 표시한다.

**대체 흐름 및 엣지 케이스**

- A1. 비회원이 접근한 경우: 로그인 페이지로 이동하도록 처리한다.
- A2. 이미 해제된 취미인 경우: 삭제 작업 없이 현재 상태를 유지한다.
- A3. 다른 사용자의 북마크를 해제하려는 경우: 접근을 거부한다.
- A4. 삭제 처리에 실패한 경우: 기존 북마크 상태를 유지하고 오류를 표시한다.

**UI 고려사항**

- 북마크 활성화·비활성화 상태를 명확하게 구분한다.
- 북마크 해제 후 카드 상태를 즉시 갱신한다.
- 마이페이지의 북마크 목록 및 통계에도 변경 사항이 반영되어야 한다.

### **UC-05. 마이페이지 조회**

| 항목       | 내용                         |
| -------- | -------------------------- |
| 유스케이스 ID | UC-05                      |
| 유스케이스명   | 마이페이지 조회                   |
| 주요 액터    | 회원 사용자                     |
| 목적       | 저장한 취미 목록과 카테고리별 북마크 분포 확인 |
| 시작 조건    | 사용자가 마이페이지 메뉴 선택           |
| 사전조건     | 로그인 상태                     |
| 사후조건     | 북마크 목록 및 카테고리별 통계 표시       |

**기본 흐름 (Basic Flow)**

1. 회원 사용자가 Top Bar의 마이페이지 메뉴를 선택한다.
2. 시스템은 사용자의 로그인 상태를 확인한다.
3. 시스템은 현재 로그인된 사용자의 ID를 확인한다.
4. 시스템은 해당 사용자의 북마크 목록을 조회한다.
5. 시스템은 북마크된 취미의 카테고리 정보를 조회한다.
6. 시스템은 카테고리별 북마크 수를 계산한다.
7. 시스템은 북마크한 취미 목록을 표시한다.
8. 시스템은 운동형, 지능형, 예술형 카테고리별 북마크 분포 통계를 표시한다.

**대체 흐름 및 엣지 케이스**

- A1. 비회원이 마이페이지에 접근한 경우: 로그인 페이지로 이동한다.
- A2. 북마크한 취미가 없는 경우: 북마크 목록이 비어 있음을 표시한다.
- A3. 특정 카테고리의 북마크가 없는 경우: 해당 카테고리의 통계값을 0으로 표시한다.
- A4. 북마크 데이터 조회에 실패한 경우: 오류 메시지를 표시한다.
- A5. 북마크된 취미 데이터가 삭제된 경우: 유효하지 않은 데이터가 표시되지 않도록 처리한다.

**UI 고려사항**

| UI 요소  | 표시 내용                |
| ------ | -------------------- |
| 페이지 제목 | 마이페이지                |
| 북마크 목록 | 사용자가 저장한 취미 카드       |
| 통계 영역  | 운동형, 지능형, 예술형별 북마크 수 |
| 빈 상태   | 북마크한 취미가 없을 때 안내 문구  |

### **UC-06. 로그인**

| 항목       | 내용                    |
| -------- | --------------------- |
| 유스케이스 ID | UC-06                 |
| 유스케이스명   | 로그인                   |
| 주요 액터    | 비회원 사용자               |
| 목적       | 회원 인증을 통해 회원 전용 기능 이용 |
| 시작 조건    | 로그인 메뉴 선택             |
| 사전조건     | 가입된 회원 계정 존재          |
| 사후조건     | 인증 성공 시 로그인 상태로 전환    |

**기본 흐름 (Basic Flow)**

1. 사용자가 Top Bar의 로그인 메뉴를 선택한다.
2. 시스템은 로그인 페이지(`/login`)를 표시한다.
3. 사용자가 아이디와 비밀번호를 입력한다.
4. 사용자가 로그인 버튼을 선택한다.
5. 시스템은 입력값의 유효성을 검사한다.
6. 시스템은 입력한 계정 정보와 저장된 회원 정보를 비교한다.
7. 인증에 성공하면 시스템은 로그인 세션을 생성한다.
8. 시스템은 메인페이지로 이동한다.
9. Top Bar의 로그인 및 회원가입 메뉴를 마이페이지 및 로그아웃 메뉴로 변경한다.

**대체 흐름 및 엣지 케이스**

- A1. 아이디 또는 비밀번호가 입력되지 않은 경우: 필수 입력 안내를 표시한다.
- A2. 아이디 또는 비밀번호가 일치하지 않는 경우: 로그인 실패 메시지를 표시한다.
- A3. 존재하지 않는 계정인 경우: 인증 실패로 처리한다.
- A4. 로그인 요청 중 서버 오류가 발생한 경우: 오류 메시지를 표시한다.
- A5. 이미 로그인된 사용자가 로그인 페이지에 접근한 경우: 로그인 상태를 유지하고 메인페이지로 이동한다.

**UI 고려사항**

- 아이디와 비밀번호 입력 필드를 제공한다.
- 비밀번호 입력값은 마스킹 처리한다.
- 회원가입 페이지로 이동할 수 있는 링크를 제공한다.
- 로그인 실패 시 구체적인 계정 존재 여부를 노출하지 않는다.

### **UC-07. 회원가입**

| 항목       | 내용                     |
| -------- | ---------------------- |
| 유스케이스 ID | UC-07                  |
| 유스케이스명   | 회원가입                   |
| 주요 액터    | 비회원 사용자                |
| 목적       | 신규 회원 계정 생성            |
| 시작 조건    | 회원가입 메뉴 선택             |
| 사전조건     | 기존에 로그인하지 않은 상태        |
| 사후조건     | 회원 정보가 저장되고 신규 계정이 생성됨 |

**기본 흐름 (Basic Flow)**

1. 사용자가 회원가입 메뉴를 선택한다.
2. 시스템은 회원가입 페이지(`/signup`)를 표시한다.
3. 사용자가 아이디와 비밀번호를 입력한다.
4. 사용자가 약관 동의 항목을 확인하고 동의한다.
5. 사용자가 회원가입 버튼을 선택한다.
6. 시스템은 필수 입력값과 약관 동의 여부를 확인한다.
7. 시스템은 아이디 중복 여부를 확인한다.
8. 시스템은 비밀번호 유효성을 검사한다.
9. 시스템은 회원 정보를 저장한다.
10. 시스템은 회원가입 완료 메시지를 표시한다.
11. 사용자는 로그인 페이지로 이동한다.

**대체 흐름 및 엣지 케이스**

- A1. 필수 입력값이 누락된 경우: 해당 입력 필드에 오류를 표시한다.
- A2. 아이디가 이미 존재하는 경우: 중복 가입을 제한하고 다른 아이디 입력을 안내한다.
- A3. 약관에 동의하지 않은 경우: 회원가입을 진행하지 않는다.
- A4. 비밀번호가 정책에 부합하지 않는 경우: 비밀번호 입력 오류를 표시한다.
- A5. 회원 정보 저장에 실패한 경우: 가입 실패 메시지를 표시하고 입력값을 유지한다.
- A6. 이미 로그인한 사용자가 접근한 경우: 회원가입 페이지 접근을 제한하거나 메인페이지로 이동한다.

**UI 고려사항**

- 아이디와 비밀번호 입력 필드를 제공한다.
- 약관 동의 항목을 명확하게 표시한다.
- 필수 입력 항목과 오류 메시지를 구분한다.
- 로그인 페이지로 이동할 수 있는 링크를 제공한다.

## **5. 주요 단계 및 이벤트 흐름 (Main Steps and Flow of Events)**

### **5.1 전체 사용자 흐름**

\#chatgpt-mermaid-\_r_is\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_is\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_is\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_is\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_is\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_is\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_is\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_is\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_is\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_is\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_is\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_is\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_is\_ p{margin:0;}#chatgpt-mermaid-\_r_is\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_is\_ .label text,#chatgpt-mermaid-\_r_is\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .node rect,#chatgpt-mermaid-\_r_is\_ .node circle,#chatgpt-mermaid-\_r_is\_ .node ellipse,#chatgpt-mermaid-\_r_is\_ .node polygon,#chatgpt-mermaid-\_r_is\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .rough-node .label text,#chatgpt-mermaid-\_r_is\_ .node .label text,#chatgpt-mermaid-\_r_is\_ .image-shape .label,#chatgpt-mermaid-\_r_is\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_is\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .rough-node .label,#chatgpt-mermaid-\_r_is\_ .node .label,#chatgpt-mermaid-\_r_is\_ .image-shape .label,#chatgpt-mermaid-\_r_is\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_is\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_is\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_is\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_is\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_is\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_is\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_is\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_is\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_is\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_is\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_is\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_is\_ .icon-shape,#chatgpt-mermaid-\_r_is\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_is\_ .icon-shape p,#chatgpt-mermaid-\_r_is\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_is\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_is\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_is\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_is\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_is\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_is\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_is\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_is\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_is\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_is\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_is\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_is\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_is\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_is\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_is\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_is\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_is\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .node rect,#chatgpt-mermaid-\_r_is\_ .node circle,#chatgpt-mermaid-\_r_is\_ .node ellipse,#chatgpt-mermaid-\_r_is\_ .node polygon,#chatgpt-mermaid-\_r_is\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_is\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_is\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_is\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_is\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_is\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Hobbyfind 접속메인페이지취미 탐색카테고리 선택?카테고리 페이지전체 취미 목록로그인 여부탐색만 가능북마크 추가/해제로그인 또는 회원가입로그인 완료마이페이지북마크 목록 및 통계 조회예아니오비회원회원

### **5.2 회원가입 및 로그인 흐름**

\#chatgpt-mermaid-\_r_it\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_it\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_it\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_it\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_it\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_it\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_it\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_it\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_it\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_it\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_it\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_it\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_it\_ p{margin:0;}#chatgpt-mermaid-\_r_it\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_it\_ .label text,#chatgpt-mermaid-\_r_it\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .node rect,#chatgpt-mermaid-\_r_it\_ .node circle,#chatgpt-mermaid-\_r_it\_ .node ellipse,#chatgpt-mermaid-\_r_it\_ .node polygon,#chatgpt-mermaid-\_r_it\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .rough-node .label text,#chatgpt-mermaid-\_r_it\_ .node .label text,#chatgpt-mermaid-\_r_it\_ .image-shape .label,#chatgpt-mermaid-\_r_it\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_it\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .rough-node .label,#chatgpt-mermaid-\_r_it\_ .node .label,#chatgpt-mermaid-\_r_it\_ .image-shape .label,#chatgpt-mermaid-\_r_it\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_it\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_it\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_it\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_it\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_it\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_it\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_it\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_it\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_it\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_it\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_it\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_it\_ .icon-shape,#chatgpt-mermaid-\_r_it\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_it\_ .icon-shape p,#chatgpt-mermaid-\_r_it\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_it\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_it\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_it\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_it\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_it\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_it\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_it\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_it\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_it\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_it\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_it\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_it\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_it\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_it\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_it\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_it\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_it\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .node rect,#chatgpt-mermaid-\_r_it\_ .node circle,#chatgpt-mermaid-\_r_it\_ .node ellipse,#chatgpt-mermaid-\_r_it\_ .node polygon,#chatgpt-mermaid-\_r_it\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_it\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_it\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_it\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_it\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_it\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}비회원 사용자회원가입 페이지아이디/비밀번호 입력약관 동의입력값 검증검증 결과오류 메시지회원 정보 저장회원가입 완료로그인 페이지로그인 정보 입력계정 인증인증 결과로그인 오류로그인 세션 생성메인페이지실패성공실패성공

### **5.3 북마크 처리 흐름**

\#chatgpt-mermaid-\_r_iu\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_iu\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_iu\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_iu\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_iu\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_iu\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_iu\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_iu\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_iu\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_iu\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iu\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iu\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_iu\_ p{margin:0;}#chatgpt-mermaid-\_r_iu\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_iu\_ .label text,#chatgpt-mermaid-\_r_iu\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .node rect,#chatgpt-mermaid-\_r_iu\_ .node circle,#chatgpt-mermaid-\_r_iu\_ .node ellipse,#chatgpt-mermaid-\_r_iu\_ .node polygon,#chatgpt-mermaid-\_r_iu\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .rough-node .label text,#chatgpt-mermaid-\_r_iu\_ .node .label text,#chatgpt-mermaid-\_r_iu\_ .image-shape .label,#chatgpt-mermaid-\_r_iu\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_iu\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .rough-node .label,#chatgpt-mermaid-\_r_iu\_ .node .label,#chatgpt-mermaid-\_r_iu\_ .image-shape .label,#chatgpt-mermaid-\_r_iu\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_iu\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_iu\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iu\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iu\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_iu\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_iu\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_iu\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_iu\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_iu\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_iu\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iu\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_iu\_ .icon-shape,#chatgpt-mermaid-\_r_iu\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_iu\_ .icon-shape p,#chatgpt-mermaid-\_r_iu\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_iu\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_iu\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_iu\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_iu\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_iu\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_iu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_iu\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_iu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_iu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iu\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_iu\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iu\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_iu\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_iu\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_iu\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_iu\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .node rect,#chatgpt-mermaid-\_r_iu\_ .node circle,#chatgpt-mermaid-\_r_iu\_ .node ellipse,#chatgpt-mermaid-\_r_iu\_ .node polygon,#chatgpt-mermaid-\_r_iu\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_iu\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_iu\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_iu\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_iu\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iu\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}취미 카드 확인북마크 버튼 선택로그인 여부로그인 페이지 이동현재 북마크 상태 확인북마크 상태북마크 데이터 저장북마크 데이터 삭제북마크 활성화북마크 비활성화화면 상태 갱신비회원회원미등록등록

## **6. 대체 흐름 및 엣지 케이스 (Alternative Flows and Edge Cases)**

### **6.1 공통 대체 흐름**

| 상황        | 발생 조건           | 시스템 처리           |
| --------- | --------------- | ---------------- |
| 비회원 접근 제한 | 회원 전용 페이지 접근    | 로그인 페이지로 이동      |
| 잘못된 URL   | 존재하지 않는 경로 접근   | 404 페이지 또는 오류 안내 |
| 잘못된 카테고리  | 정의되지 않은 카테고리 접근 | 잘못된 카테고리 안내      |
| 데이터 없음    | 조회 결과가 없는 경우    | 빈 상태 화면 표시       |
| 서버 응답 지연  | 데이터 처리 시간 초과    | 요청 실패 안내         |
| 네트워크 단절   | 서버 통신 불가        | 네트워크 오류 안내       |
| 중복 요청     | 동일한 요청이 반복됨     | 중복 처리 방지         |
| 세션 만료     | 로그인 세션 유효기간 종료  | 로그인 페이지로 이동      |

### **6.2 사용자 상태별 처리**

| 상황        | 비회원    | 회원     |
| --------- | ------ | ------ |
| 메인페이지 접근  | 허용     | 허용     |
| 카테고리 접근   | 허용     | 허용     |
| 북마크 버튼 선택 | 로그인 유도 | 북마크 처리 |
| 마이페이지 접근  | 로그인 유도 | 조회 허용  |
| 로그아웃      | 해당 없음  | 세션 종료  |

## **7. 사전조건과 사후조건 (Preconditions and Postconditions)**

### **7.1 기능별 사전조건 및 사후조건**

| 유스케이스          | 사전조건          | 사후조건              |
| -------------- | ------------- | ----------------- |
| UC-01 메인페이지 탐색 | 없음            | 취미 목록 표시          |
| UC-02 카테고리 선택  | 없음            | 선택 카테고리의 취미 목록 표시 |
| UC-03 북마크 추가   | 로그인, 취미 존재    | 북마크 데이터 생성        |
| UC-04 북마크 해제   | 로그인, 북마크 존재   | 북마크 데이터 삭제        |
| UC-05 마이페이지 조회 | 로그인           | 북마크 및 통계 표시       |
| UC-06 로그인      | 유효한 회원 계정 존재  | 로그인 세션 생성         |
| UC-07 회원가입     | 비회원 상태, 약관 동의 | 신규 회원 정보 저장       |

### **7.2 상태 변화**

| 기능     | 처리 전     | 처리 후     |
| ------ | -------- | -------- |
| 회원가입   | 회원 정보 없음 | 회원 정보 생성 |
| 로그인    | 비로그인     | 로그인      |
| 로그아웃   | 로그인      | 비로그인     |
| 북마크 추가 | 미등록      | 등록       |
| 북마크 해제 | 등록       | 미등록      |

## **8. 비즈니스 규칙 및 제약사항 (Business Rules and Constraints)**

### **8.1 회원 및 접근 권한 규칙**

| ID    | 규칙                               |
| ----- | -------------------------------- |
| BR-01 | 비회원은 메인페이지와 카테고리 페이지에만 접근할 수 있다. |
| BR-02 | 회원 전용 기능은 로그인한 사용자만 이용할 수 있다.    |
| BR-03 | 마이페이지는 로그인 상태에서만 접근할 수 있다.       |
| BR-04 | 비회원은 북마크 데이터를 생성하거나 삭제할 수 없다.    |
| BR-05 | 로그아웃 시 회원 전용 기능에 대한 접근 권한이 종료된다. |

### **8.2 취미 및 북마크 규칙**

| ID    | 규칙                                    |
| ----- | ------------------------------------- |
| BR-06 | 취미는 운동형, 지능형, 예술형 중 하나의 대분류에 속한다.     |
| BR-07 | 메인페이지에서는 전체 취미를 확인할 수 있다.             |
| BR-08 | 카테고리 페이지에서는 해당 카테고리에 속하는 취미만 표시한다.    |
| BR-09 | 하나의 사용자는 동일한 취미를 중복 북마크할 수 없다.        |
| BR-10 | 북마크 추가 및 해제는 해당 회원 본인의 데이터에만 적용한다.    |
| BR-11 | 마이페이지의 북마크 목록은 로그인한 사용자의 데이터만 표시한다.   |
| BR-12 | 카테고리별 통계는 현재 사용자의 북마크 데이터를 기준으로 계산한다. |
| BR-13 | 북마크 추가 및 해제 결과는 마이페이지 목록과 통계에 반영한다.   |

### **8.3 회원가입 및 로그인 규칙**

| ID    | 규칙                             |
| ----- | ------------------------------ |
| BR-14 | 회원가입 시 아이디와 비밀번호를 필수로 입력해야 한다. |
| BR-15 | 회원가입 시 약관 동의가 필수다.             |
| BR-16 | 중복 아이디로 회원가입할 수 없다.            |
| BR-17 | 로그인 시 등록된 계정 정보와 입력값이 일치해야 한다. |
| BR-18 | 비밀번호는 평문으로 저장하지 않는다.           |

## **9. 예외 처리 절차 (Exception Handling Procedures)**

### **9.1 예외 유형 및 처리 방법**

| 예외 ID | 예외 상황        | 처리 절차        | 사용자 안내                |
| ----- | ------------ | ------------ | --------------------- |
| EX-01 | 로그인 실패       | 인증 요청 거부     | 아이디 또는 비밀번호를 확인해 주세요. |
| EX-02 | 회원가입 실패      | 회원 데이터 저장 중단 | 회원가입에 실패했습니다.         |
| EX-03 | 아이디 중복       | 회원가입 중단      | 이미 사용 중인 아이디입니다.      |
| EX-04 | 약관 미동의       | 회원가입 중단      | 약관 동의가 필요합니다.         |
| EX-05 | 북마크 저장 실패    | 데이터 저장 취소    | 북마크 추가에 실패했습니다.       |
| EX-06 | 북마크 삭제 실패    | 기존 상태 유지     | 북마크 해제에 실패했습니다.       |
| EX-07 | 로그인 세션 만료    | 인증 상태 초기화    | 로그인이 만료되었습니다.         |
| EX-08 | 데이터 조회 실패    | 조회 결과 처리 중단  | 데이터를 불러오지 못했습니다.      |
| EX-09 | 잘못된 카테고리 접근  | 잘못된 요청 처리    | 존재하지 않는 카테고리입니다.      |
| EX-10 | 권한 없는 페이지 접근 | 접근 차단        | 로그인이 필요한 서비스입니다.      |

### **9.2 예외 처리 기본 원칙**

1. 오류 발생 시 사용자에게 이해하기 쉬운 메시지를 제공한다.
2. 데이터 저장 또는 삭제 실패 시 잘못된 상태 변경이 발생하지 않도록 한다.
3. 인증 및 권한 오류 발생 시 회원 전용 데이터에 접근하지 못하도록 한다.
4. 시스템 오류의 상세 내용이나 내부 정보를 사용자에게 노출하지 않는다.
5. 서버 측에서 오류 내용을 기록하여 원인 파악이 가능하도록 한다.

## **10. UI 고려사항 (User Interface Considerations)**

### **10.1 공통 UI 구성**

| UI 영역   | 구성 요소     | 동작          |
| ------- | --------- | ----------- |
| Top Bar | 로고        | 메인페이지 이동    |
| Top Bar | 운동형 메뉴    | 운동형 카테고리 이동 |
| Top Bar | 지능형 메뉴    | 지능형 카테고리 이동 |
| Top Bar | 예술형 메뉴    | 예술형 카테고리 이동 |
| Top Bar | 로그인       | 로그인 페이지 이동  |
| Top Bar | 회원가입      | 회원가입 페이지 이동 |
| Top Bar | 마이페이지     | 마이페이지 이동    |
| Top Bar | 로그아웃      | 로그인 세션 종료   |
| Hero    | 소개 문구     | 서비스 목적 안내   |
| 메인 콘텐츠  | 취미 카드 그리드 | 취미 목록 표시    |
| 필터      | 대분류 선택    | 취미 목록 필터링   |

### **10.2 페이지별 UI 요구사항**

| 페이지   | 주요 UI 요소                 | 고려사항             |
| ----- | ------------------------ | ---------------- |
| 메인페이지 | Top Bar, Hero, 필터, 취미 카드 | 전체 취미 탐색 가능      |
| 카테고리  | 카테고리명, 소개, 취미 카드         | 해당 카테고리 데이터만 표시  |
| 로그인   | 아이디, 비밀번호, 로그인 버튼        | 입력값 검증 및 오류 안내   |
| 회원가입  | 아이디, 비밀번호, 약관 동의         | 필수 항목 및 중복 여부 검증 |
| 마이페이지 | 북마크 목록, 카테고리별 통계         | 회원 개인 데이터만 표시    |

### **10.3 UI 상태 관리**

취미 카드의 북마크 상태는 로그인한 사용자의 데이터와 일치해야 한다.

| 상태      | UI 표현            |
| ------- | ---------------- |
| 북마크 미등록 | 비활성 북마크 아이콘      |
| 북마크 등록  | 활성 북마크 아이콘       |
| 처리 중    | 중복 클릭 방지         |
| 처리 실패   | 기존 상태 유지 및 오류 안내 |
| 데이터 없음  | 빈 상태 안내 문구       |

## **11. 데이터 요구사항 및 데이터 흐름 (Data Requirements and Data Flow)**

### **11.1 주요 데이터 항목**

| 데이터             | 주요 필드                                      | 설명         |
| --------------- | ------------------------------------------ | ---------- |
| 회원 (User)       | user_id, username, password                | 회원 계정 정보   |
| 취미 (Hobby)      | hobby_id, name, category, description      | 취미 정보      |
| 카테고리 (Category) | category_id, category_name, description    | 취미 대분류 정보  |
| 북마크 (Bookmark)  | bookmark_id, user_id, hobby_id, created_at | 회원별 북마크 정보 |
| 세션 (Session)    | session_id, user_id, expires_at            | 로그인 상태 관리  |

### **11.2 데이터 구조 및 관계**

\#chatgpt-mermaid-\_r_iv\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_iv\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_iv\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_iv\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_iv\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iv\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_iv\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_iv\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_iv\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_iv\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_iv\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_iv\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iv\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_iv\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_iv\_ p{margin:0;}#chatgpt-mermaid-\_r_iv\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_iv\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_iv\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_iv\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_iv\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_iv\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_iv\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iv\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_iv\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_iv\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_iv\_ .node rect,#chatgpt-mermaid-\_r_iv\_ .node circle,#chatgpt-mermaid-\_r_iv\_ .node ellipse,#chatgpt-mermaid-\_r_iv\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_iv\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_iv\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_iv\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_iv\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_iv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_iv\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_iv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_iv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iv\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_iv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_iv\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}USERintuser_idPKstringusernameUKstringpasswordBOOKMARKintbookmark_idPKintuser_idFKinthobby_idFKdatetimecreated_atHOBBYinthobby_idPKstringnameintcategory_idFKstringdescriptionCATEGORYintcategory_idPKstringcategory_namestringdescriptioncreatesreceivescontains

### **11.3 데이터 처리 흐름**

| 기능       | 데이터 흐름                                   |
| -------- | ---------------------------------------- |
| 메인페이지 조회 | 사용자 → 시스템 → 전체 취미 데이터 조회 → 화면 출력         |
| 카테고리 조회  | 사용자 → 시스템 → 카테고리별 취미 조회 → 화면 출력          |
| 회원가입     | 사용자 입력 → 유효성 검사 → 회원 데이터 저장              |
| 로그인      | 사용자 입력 → 계정 인증 → 세션 생성                   |
| 북마크 추가   | 사용자 요청 → 로그인 검증 → 중복 확인 → 북마크 저장         |
| 북마크 해제   | 사용자 요청 → 소유권 검증 → 북마크 삭제                 |
| 마이페이지 조회 | 사용자 요청 → 로그인 검증 → 북마크 조회 → 통계 계산 → 화면 출력 |

### **11.4 카테고리별 통계 계산**

마이페이지의 카테고리별 북마크 통계는 회원의 북마크 데이터를 기준으로 계산한다.

| 카테고리 | 계산 기준             |
| ---- | ----------------- |
| 운동형  | 운동형에 속하는 북마크 취미 수 |
| 지능형  | 지능형에 속하는 북마크 취미 수 |
| 예술형  | 예술형에 속하는 북마크 취미 수 |

통계 계산 기준:

- 각 카테고리의 북마크 수 = 해당 카테고리에 속한 북마크 데이터 개수
- 전체 북마크 수 = 세 카테고리 북마크 수의 합
- 북마크가 없는 카테고리는 0으로 표시한다.
- 북마크 추가 및 해제 후 최신 데이터를 기준으로 통계를 갱신한다.

## **12. 보안 및 개인정보 고려사항 (Security and Privacy Considerations)**

### **12.1 인증 및 접근 제어**

| 항목     | 보안 요구사항             |
| ------ | ------------------- |
| 로그인    | 서버 측에서 계정 정보 검증     |
| 세션 관리  | 안전한 세션 생성 및 만료 관리   |
| 비회원 접근 | 회원 전용 API 접근 차단     |
| 마이페이지  | 로그인 사용자 본인의 데이터만 조회 |
| 북마크    | 본인 소유의 북마크만 생성 및 삭제 |
| 로그아웃   | 세션 무효화              |

### **12.2 개인정보 보호**

1. 회원가입 및 로그인에 필요한 최소한의 정보만 수집한다.
2. 비밀번호는 안전한 해시 알고리즘을 사용하여 저장한다.
3. 비밀번호 및 인증 관련 정보를 로그에 평문으로 기록하지 않는다.
4. 회원의 북마크 데이터는 해당 회원에게만 공개한다.
5. API 요청 시 사용자 인증과 데이터 소유권을 서버에서 검증한다.

### **12.3 웹 보안 요구사항**

| 보안 항목         | 적용 사항                            |
| ------------- | -------------------------------- |
| 비밀번호 보호       | bcrypt 또는 Argon2 등 안전한 해시 적용     |
| SQL Injection | Prepared Statement 또는 ORM 사용     |
| XSS           | 사용자 입력값 검증 및 출력 시 이스케이프          |
| CSRF          | 상태 변경 요청에 대한 CSRF 방어             |
| 인증 우회         | 서버 측 인증 및 권한 검증                  |
| 중복 요청         | 북마크 중복 방지를 위한 DB 제약조건 적용         |
| HTTPS         | 통신 구간 암호화                        |
| 세션 보안         | Secure, HttpOnly, SameSite 쿠키 설정 |

## **13. 최종 유스케이스 요약**

### **13.1 기능별 구현 범위**

| 구분    | 기능           | 구현 대상  |
| ----- | ------------ | ------ |
| 취미 탐색 | 메인페이지 조회     | 전체 사용자 |
| 취미 탐색 | 대분류 필터       | 전체 사용자 |
| 취미 탐색 | 카테고리별 조회     | 전체 사용자 |
| 회원 관리 | 회원가입         | 비회원    |
| 회원 관리 | 로그인          | 비회원    |
| 회원 관리 | 로그아웃         | 회원     |
| 북마크   | 북마크 추가       | 회원     |
| 북마크   | 북마크 해제       | 회원     |
| 마이페이지 | 북마크 목록 조회    | 회원     |
| 마이페이지 | 카테고리별 북마크 통계 | 회원     |

### **13.2 핵심 기능 구현 우선순위**

| 우선순위 | 기능     | 주요 구현 내용           |
| ---- | ------ | ------------------ |
| 1    | 취미 탐색  | 메인페이지, 카테고리별 취미 조회 |
| 2    | 회원 인증  | 회원가입, 로그인, 로그아웃    |
| 3    | 북마크 관리 | 북마크 추가 및 해제        |
| 4    | 마이페이지  | 북마크 목록 및 통계 조회     |