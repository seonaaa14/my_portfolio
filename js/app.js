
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
// 1-1. 프로그램 상태 관리
// =====================================

const STATE = {
    isMenuOpen: false,
    theme: localStorage.getItem("theme") === "dark" ? "dark" : "light"
};

/* 상태에 따라 화면 갱신 */
function renderUI() {
    // 모바일 메뉴 화면 갱신
    sidebar.classList.toggle("active", STATE.isMenuOpen);

    menuToggle.setAttribute("aria-expanded", STATE.isMenuOpen);
    menuToggle.setAttribute(
        "aria-label",
        STATE.isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

    // 테마 화면 갱신
    document.documentElement.classList.toggle(
        "dark-mode",
        STATE.theme === "dark"
    );

    updateThemeButton();
}

// =====================================
// 2. 모바일 메뉴
// =====================================

// 모바일 메뉴 이벤트 위임
header.addEventListener("click", (event) => {
    if (event.target.closest("#menu-toggle")) {

        // 상태 변경
        STATE.isMenuOpen = !STATE.isMenuOpen;

        // 변경된 상태를 화면에 반영
        renderUI();
    }
});


// 메뉴 항목 선택
const navLinks = nav.querySelectorAll("a");

navLinks[0].classList.add("active");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");

        STATE.isMenuOpen = false;
        sidebar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", STATE.isMenuOpen);
        menuToggle.setAttribute("aria-label", "메뉴 열기");
    });
});



// =====================================
// 3. 다크모드
// =====================================

if (STATE.theme === "dark") {
    document.documentElement.classList.add("dark-mode");
} else {
    document.documentElement.classList.remove("dark-mode");
}

// 현재 테마에 맞게 버튼 글자 변경
function updateThemeButton() {
    const isDarkMode =
        document.documentElement.classList.contains("dark-mode");

    themeToggle.textContent =
        isDarkMode ? "☀️ 라이트모드" : "🌙 다크모드";
}

updateThemeButton();

// 다크모드 버튼 클릭
themeToggle.addEventListener("click", () => {

    // 상태 변경
    STATE.theme = STATE.theme === "dark" ? "light" : "dark";

    // 변경된 상태 저장
    localStorage.setItem("theme", STATE.theme);

    // 변경된 상태를 화면에 반영
    renderUI();
});



// =====================================
// 4. 스크롤에 따른 헤더와 버튼 변화
// =====================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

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

// 처음에는 섹션 숨기기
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

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

// 폼 제출 시 유효성 검사
contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // 이전 오류 메시지 초기화
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    nameInput.classList.remove("input-error");
    emailInput.classList.remove("input-error");
    messageInput.classList.remove("input-error");

    formStatus.textContent = "";

    let isValid = true;

    // 이름 검사
    if (name === "") {
        nameError.textContent = "이름을 입력해 주세요.";
        nameInput.classList.add("input-error");
        isValid = false;
    }

    // 이메일 검사
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "이메일을 입력해 주세요.";
        emailInput.classList.add("input-error");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "올바른 이메일 주소를 입력해 주세요.";
        emailInput.classList.add("input-error");
        isValid = false;
    }

    // 메시지 검사
    if (message === "") {
        messageError.textContent = "메시지를 입력해 주세요.";
        messageInput.classList.add("input-error");
        isValid = false;
    }

    // 검사 실패 시 제출 중단
    if (!isValid) {
        return;
    }

    // 정상 입력 시 성공 메시지
    formStatus.textContent =
        "메시지가 정상적으로 작성되었습니다!";

    formStatus.style.color = "green";

    contactForm.reset();

});


// 입력할 때 오류 메시지 제거
[nameInput, emailInput, messageInput].forEach((input) => {

    input.addEventListener("input", () => {

        const error = document.querySelector(`#${input.id}-error`);

        error.textContent = "";
        input.classList.remove("input-error");

        formStatus.textContent = "";

    });

});


// =====================================
// 8. GitHub API로 프로젝트 불러오기
// =====================================

const githubUsername = "seonaaa14";

const githubProjects = document.querySelector("#github-projects");
const githubStatus = document.querySelector("#github-status");
const githubRetry = document.querySelector("#github-retry");


// HTML에 들어갈 문자열 안전하게 변환
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


// GitHub 프로젝트 불러오기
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

        const repos = await response.json();

        // 본인이 직접 만든 저장소만 선택
        const projectList = repos
            .filter(({ fork }) => !fork)
            .map(({ name, description, language, html_url }) => ({
                name,
                description: description || "프로젝트 설명이 없습니다.",
                language: language || "언어 정보 없음",
                url: html_url
            }));

        // 프로젝트가 없는 경우
        if (projectList.length === 0) {
            githubStatus.textContent = "표시할 프로젝트가 없습니다.";
            return;
        }

        // 프로젝트 개수 표시
        githubStatus.textContent =
            `총 ${projectList.length}개의 프로젝트`;

        // map으로 프로젝트 HTML 카드 생성
        const projectCards = projectList.map((project) => {

            return `
                <article class="github-card">
                    <h3>${escapeHTML(project.name)}</h3>
                    <p>${escapeHTML(project.description)}</p>
                    <p>사용 언어: ${escapeHTML(project.language)}</p>
                    <a
                        href="${escapeHTML(project.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        프로젝트 보러 가기
                    </a>
                </article>
            `;

        });

        // 화면에 프로젝트 카드 표시
        githubProjects.innerHTML = projectCards.join("");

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
// 초기 화면 상태 적용
renderUI();