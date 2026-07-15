document.addEventListener("DOMContentLoaded", async () => {

    // 제목 설정
    document.title = SITE_TITLE;

    const title = document.querySelector("header h1");

    if (title) {
        title.textContent = SITE_TITLE;
    }

    const container = document.getElementById("linkContainer");

    container.innerHTML = "";

    // 링크 조회
    const links = await getLinks(false);

    // 링크가 없는 경우
    if (links.length === 0) {

        container.innerHTML = `
            <div class="loading">
                등록된 링크가 없습니다.
            </div>
        `;

        return;
    }

    // 버튼 생성
    links.forEach(link => {

        const button = document.createElement("button");

        button.className = "link-btn";

        button.textContent = link.title;

        button.addEventListener("click", () => {

            if (OPEN_IN_NEW_TAB) {

                window.open(link.url, "_blank", "noopener,noreferrer");

            } else {

                location.href = link.url;

            }

        });

        container.appendChild(button);

    });

});