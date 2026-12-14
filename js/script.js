
// =====================================
// 1. HTML 요소 가져오기
// =====================================

const header = document.querySelector("header");
const nav = document.querySelector("#main-nav");
const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");


// =====================================
// 2. 모바일 메뉴 및 파일 선택
// =====================================

// 모바일 메뉴 열기 / 닫기
menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("active");

    const isOpen = sidebar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});


// 메뉴 항목 선택
const navLinks = nav.querySelectorAll("a");

// 처음에는 첫 번째 파일 선택
navLinks[0].classList.add("active");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        // 기존 선택 표시 제거
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        // 클릭한 파일 강조
        link.classList.add("active");

        // 모바일 메뉴 닫기
        sidebar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "메뉴 열기");

    });

});

const savedTheme = localStorage.getItem("theme");

// 저장된 테마가 있으면 적용
if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
}

// 현재 테마에 맞게 버튼 글자 변경
function updateThemeButton() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    themeToggle.textContent =
        currentTheme === "dark" ? "☀️ 라이트모드" : "🌙 다크모드";
}

updateThemeButton();

// 다크모드 버튼 클릭
themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);

    // 선택한 테마 저장
    localStorage.setItem("theme", newTheme);

    updateThemeButton();
});


// =====================================
// 4. 스크롤에 따른 헤더와 버튼 변화
// =====================================

window.addEventListener("scroll", () => {

    // 60px 이상 스크롤하면 헤더 스타일 변경
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    // 300px 이상 스크롤하면 맨 위 버튼 표시
    if (window.scrollY > 300) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }

});


// =====================================
// 5. 맨 위로 이동
// =====================================

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =====================================
// 6. 스크롤 애니메이션
// =====================================

const sections = document.querySelectorAll("main section");

// 처음에는 섹션을 숨김
sections.forEach((section) => {
    section.classList.add("hidden-section");
});

// 화면에 나타나는지 관찰
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.2
});

// 각 섹션 관찰 시작
sections.forEach((section) => {
    observer.observe(section);
});


// =====================================
// 7. Contact 폼 검사
// =====================================

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {

    // 실제 페이지가 새로고침되는 것을 방지
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    // 이메일 형식 검사
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 빈칸 검사
    if (name === "" || email === "" || message === "") {
        formStatus.textContent = "모든 항목을 입력해 주세요.";
        formStatus.style.color = "red";
        return;
    }

    // 이메일 형식 검사
    if (!emailPattern.test(email)) {
        formStatus.textContent = "올바른 이메일 주소를 입력해 주세요.";
        formStatus.style.color = "red";
        return;
    }

    // 정상 입력 시 성공 메시지
    formStatus.textContent =
        "메시지가 정상적으로 작성되었습니다!";

    formStatus.style.color = "green";

    // 입력 내용 초기화
    contactForm.reset();

});


// =====================================
// 8. GitHub API로 프로젝트 불러오기
// =====================================

// 본인의 GitHub 아이디로 변경하기
const githubUsername = "seonaaa14";

const githubProjects = document.querySelector("#github-projects");
const githubStatus = document.querySelector("#github-status");
const githubRetry = document.querySelector("#github-retry");


// GitHub 프로젝트 불러오는 함수
async function loadGitHubProjects() {

    // 이전 프로젝트 화면 초기화
    githubProjects.innerHTML = "";

    // 로딩 상태 표시
    githubStatus.textContent = "프로젝트를 불러오는 중...";

    try {

        // GitHub API 요청
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
        );

        // 요청 실패 확인
        if (!response.ok) {
            throw new Error("GitHub 정보를 가져오지 못했습니다.");
        }

        // 응답 데이터를 JSON으로 변환
        const repos = await response.json();

        // 본인이 직접 만든 저장소만 선택
        const projectList = repos
            .filter((repo) => !repo.fork)
            .map((repo) => ({
                name: repo.name,
                description: repo.description || "프로젝트 설명이 없습니다.",
                language: repo.language || "언어 정보 없음",
                url: repo.html_url
            }));

        // 프로젝트가 없는 경우
        if (projectList.length === 0) {
            githubStatus.textContent = "표시할 프로젝트가 없습니다.";
            return;
        }

        // 프로젝트 목록 표시
        githubStatus.textContent =
            `총 ${projectList.length}개의 프로젝트`;

        // 프로젝트 카드 생성
        projectList.forEach((project) => {

            const card = document.createElement("article");
            card.className = "github-card";

            const title = document.createElement("h3");
            title.textContent = project.name;

            const description = document.createElement("p");
            description.textContent = project.description;

            const language = document.createElement("p");
            language.textContent = `사용 언어: ${project.language}`;

            const link = document.createElement("a");
            link.textContent = "프로젝트 보러 가기";
            link.href = project.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            // 카드에 요소 추가
            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(language);
            card.appendChild(link);

            // 화면에 카드 표시
            githubProjects.appendChild(card);

        });

    } catch (error) {

        // 오류 상태 표시
        githubStatus.textContent =
            "프로젝트를 불러오지 못했습니다. 다시 시도해 주세요.";

        console.error("GitHub API 오류:", error);

    }

}


// 다시 불러오기 버튼
githubRetry.addEventListener("click", () => {
    loadGitHubProjects();
});


// 페이지가 열리면 자동 실행
loadGitHubProjects();
