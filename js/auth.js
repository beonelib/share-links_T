// =====================================
// 관리자 인증
// (임시 버전)
// =====================================

function login() {

    const passwordInput = document.getElementById("password");
    const message = document.getElementById("loginMessage");

    const password = passwordInput.value.trim();

    if (password === ADMIN_PASSWORD) {

        sessionStorage.setItem("admin_login", "true");

        showAdmin();

        return;
    }

    message.style.color = "#dc2626";
    message.textContent = "비밀번호가 올바르지 않습니다.";

}

function logout() {

    sessionStorage.removeItem("admin_login");

    location.reload();

}

function isLoggedIn() {

    return sessionStorage.getItem("admin_login") === "true";

}

function showAdmin() {

    document.getElementById("loginBox").style.display = "none";

    document.getElementById("adminPage").style.display = "block";

}

document.addEventListener("DOMContentLoaded", () => {

    if (isLoggedIn()) {

        showAdmin();

    }

    const loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", login);

    document.getElementById("password").addEventListener("keydown", e => {

        if (e.key === "Enter") {

            login();

        }

    });

});