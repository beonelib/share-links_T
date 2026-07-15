let editId = null;

const list = document.getElementById("list");

const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const hiddenInput = document.getElementById("hidden");

const saveBtn = document.getElementById("saveBtn");

document.addEventListener("DOMContentLoaded", async () => {

    if (!isLoggedIn()) return;

    await loadLinks();

    saveBtn.addEventListener("click", saveLink);

});

async function loadLinks() {

    list.innerHTML = "";

    const links = await getLinks(true);

    links.forEach(link => {

        const item = createItem(link);

        list.appendChild(item);

    });

    enableDrag();

}

function createItem(link) {

    const div = document.createElement("div");

    div.className = "list-item";

    div.dataset.id = link.id;

    div.innerHTML = `
        <div class="item-left">

            <div class="item-title">

                ${escapeHtml(link.title)}

                ${link.hidden ? "🚫" : ""}

            </div>

            <div class="item-url">

                ${escapeHtml(link.url)}

            </div>

        </div>

        <div class="item-buttons">

            <button
                class="btn-edit"
                onclick="editLink(${link.id})">

                수정

            </button>

            <button
                class="btn-delete"
                onclick="removeLink(${link.id})">

                삭제

            </button>

        </div>
    `;

    return div;

}

function escapeHtml(text){

    return text
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;")
        .replace(/"/g,"&quot;")
        .replace(/'/g,"&#039;");

}
async function saveLink() {

    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const hidden = hiddenInput.checked;

    if (title === "") {
        alert("버튼 이름을 입력하세요.");
        return;
    }

    if (url === "") {
        alert("URL을 입력하세요.");
        return;
    }

    try {

        new URL(url);

    } catch {

        alert("올바른 URL을 입력하세요.");
        return;

    }

    if (editId === null) {

        const links = await getLinks(true);

        const success = await addLink(
            title,
            url,
            hidden
        );

        if (!success) return;

    } else {

        const success = await updateLink(editId, {
            title: title,
            url: url,
            hidden: hidden
        });

        if (!success) return;

    }

    clearForm();

    await loadLinks();

}

async function editLink(id) {

    const links = await getLinks(true);

    const item = links.find(x => x.id == id);

    if (!item) return;

    editId = id;

    titleInput.value = item.title;

    urlInput.value = item.url;

    hiddenInput.checked = item.hidden;

    saveBtn.textContent = "수정 저장";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function clearForm() {

    editId = null;

    titleInput.value = "";

    urlInput.value = "";

    hiddenInput.checked = false;

    saveBtn.textContent = "저장";

}
async function removeLink(id) {

    const ok = confirm("정말 삭제하시겠습니까?");

    if (!ok) return;

    const success = await deleteLink(id);

    if (!success) return;

    await loadLinks();

}


function enableDrag() {

    Sortable.create(list, {

        animation: 150,

        ghostClass: "sortable-ghost",

        onEnd: async function () {

            const ids = [];

            document
                .querySelectorAll(".list-item")
                .forEach(item => {

                    ids.push(Number(item.dataset.id));

                });

            const success = await saveOrder(ids);

            if (!success) {

                alert("순서 저장 실패");

                return;

            }

            await loadLinks();

        }

    });

}
// ===============================
// Enter 키 저장
// ===============================

titleInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        saveLink();

    }

});

urlInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        saveLink();

    }

});


// ===============================
// ESC = 입력 취소
// ===============================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        clearForm();

    }

});


// ===============================
// 새 링크 입력
// ===============================

function focusTitle() {

    titleInput.focus();

}


// ===============================
// 페이지 진입
// ===============================

window.addEventListener("load", function () {

    if (!isLoggedIn()) {

        return;

    }

    focusTitle();

});