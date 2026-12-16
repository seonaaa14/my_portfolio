# Seonha | Developer Portfolio

컴퓨터공학 전공 및 임베디드 소프트웨어 복수전공 학습 과정을 정리한 개인 포트폴리오 웹사이트입니다. HTML, CSS, JavaScript를 활용하여 웹사이트를 직접 제작하고, 학습 과정과 프로젝트 경험을 소개합니다.

## 🌐 배포 주소

[Seonha Portfolio](https://seonaaa14.github.io/my_portfolio/)

## 🛠 사용 기술

- **HTML5**: 웹 페이지 구조 및 시맨틱 태그 구성
- **CSS3**: 반응형 레이아웃, Flexbox, Grid, 다크 모드
- **JavaScript**: DOM 조작, 이벤트 처리, 비동기 처리
- **GitHub API**: GitHub 저장소 정보 불러오기
- **GitHub Pages**: 웹사이트 배포

## ✨ 주요 기능

- PC, 태블릿, 모바일 화면에 대응하는 반응형 웹 디자인
- 모바일 메뉴 열기 및 닫기
- 다크 모드 전환 및 설정 유지
- 스크롤 위치에 따른 헤더 스타일 변경
- 맨 위로 이동하는 버튼
- Intersection Observer를 활용한 스크롤 애니메이션
- Contact 입력값 검증 및 오류 메시지 표시
- GitHub API를 이용한 프로젝트 목록 불러오기
- 데이터 로딩, 오류, 빈 목록 상태 처리

## ♿ HTML 시맨틱 태그 및 접근성

웹 페이지의 구조를 명확하게 구분하고 사용자가 콘텐츠를 쉽게 탐색할 수 있도록 시맨틱 태그와 접근성 속성을 적용했습니다.

### 시맨틱 태그 사용

- **header**: 웹사이트 상단 메뉴와 테마 변경 버튼을 배치했습니다.
- **nav**: 포트폴리오의 주요 메뉴를 구성했습니다.
- **main**: 페이지에서 가장 중요한 포트폴리오 콘텐츠를 담았습니다.
- **section**: About, Skills, Projects, Contact 영역을 구분했습니다.
- **article**: 각각의 프로젝트 정보를 독립적인 콘텐츠로 구성했습니다.
- **footer**: 웹사이트 제작자 정보와 저작권 정보를 표시했습니다.

## 🎨 CSS 변수 관리

`:root`에 CSS 변수를 정의하여 웹사이트 전체에서 공통으로 사용하는 디자인 값을 관리했습니다.

- **색상 변수**: 주요 색상, 배경색, 글자색 등을 변수로 관리하여 일관된 디자인을 유지합니다.
- **글꼴 변수**: `--font-main`을 사용하여 글꼴 설정을 한곳에서 관리합니다.
- **유지보수성**: 디자인을 변경할 때 여러 CSS 코드를 수정하지 않고 변수 값만 변경할 수 있도록 구성했습니다.

### 접근성 고려

- 이미지에 `alt` 속성을 적용하여 이미지의 내용을 설명했습니다.
- 메뉴 버튼에 `aria-label`, `aria-expanded`, `aria-controls`를 적용했습니다.
- 메뉴와 테마 버튼의 목적을 보조기기가 인식할 수 있도록 접근성 설명을 추가했습니다.
- Contact 입력 요소와 `label`을 `for` 속성으로 연결했습니다.
- 입력 오류 메시지를 `aria-describedby`로 연결하여 입력 요소와 오류 안내를 연관 지었습니다.

## 📁 프로젝트 구성

```text
my_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── phishing-guard.png
│   └── code-pixel.png
└── README.md
```

## 🚀 실행 방법

1. 저장소를 Clone합니다.
2. `index.html` 파일을 브라우저에서 실행합니다.
3. 또는 위의 GitHub Pages 배포 주소에서 확인할 수 있습니다.

## 📌 개발 목적

웹 개발의 기초인 HTML, CSS, JavaScript를 직접 활용하여 사용자 이벤트에 따른 화면 변화와 API 연동 과정을 이해하고, 반응형 웹 포트폴리오를 구현하는 것을 목표로 제작했습니다.

## 📸 실행 화면

### 데스크톱 화면
![Desktop](images/desktop.png)

### 모바일 화면
![Mobile](images/mobile.png)

### 다크 모드
![Dark Mode](images/dark-mode.png)
