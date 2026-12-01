const STORAGE_KEY = "lc_uploaded_researches";
const SESSION_KEY = "lc_admin_logged_in";

document.addEventListener("DOMContentLoaded", () => {
    if (sessionStorage.getItem(SESSION_KEY) === "true") {
        showDashboard();
    }
});

function handleLogin(event) {
    event.preventDefault();

    const userInput = document.getElementById("usernameInput").value.trim();
    const passInput = document.getElementById("passwordInput").value.trim();
    const errorMsg = document.getElementById("errorMessage");

    if (userInput === "LCIAN" && passInput === "lcshsdep123") {
        errorMsg.style.display = "none";
        sessionStorage.setItem(SESSION_KEY, "true");
        showDashboard();
    } else {
        errorMsg.style.display = "block";
        document.getElementById("passwordInput").value = "";
    }
}

function showDashboard() {
    document.getElementById("loginContainer").style.display = "none";
    document.getElementById("dashboardContainer").style.display = "block";
    renderUploadedList();
}

function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById("loginForm").reset();
    document.getElementById("dashboardContainer").style.display = "none";
    document.getElementById("loginContainer").style.display = "block";
}

function getUploadedResearches() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveUploadedResearches(list) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
        console.warn("Local storage blocked in this viewer:", e);
    }
}

function handleUploadResearch(event) {
    event.preventDefault();

    const title = document.getElementById("researchTitle").value.trim();
    const year = document.getElementById("researchYear").value;
    const file = document.getElementById("researchLink").value.trim();
    const description = document.getElementById("researchDesc").value.trim();

    if (!title || !year || !file || !description) return;

    const existing = getUploadedResearches();
    existing.unshift({ title, description, file, year });
    saveUploadedResearches(existing);

    document.getElementById("uploadForm").reset();

    const successMsg = document.getElementById("uploadSuccess");
    successMsg.style.display = "block";
    setTimeout(() => {
        successMsg.style.display = "none";
    }, 3000);

    renderUploadedList();
}

function deleteUploadedResearch(index) {
    const existing = getUploadedResearches();
    existing.splice(index, 1);
    saveUploadedResearches(existing);
    renderUploadedList();
}

function goToArchiveWithData() {
    const uploaded = getUploadedResearches();
    const encodedData = encodeURIComponent(JSON.stringify(uploaded));
    window.location.href = `Researches.html?uploaded=${encodedData}`;
}

function renderUploadedList() {
    const listSection = document.getElementById("uploadedListSection");
    const listContainer = document.getElementById("adminUploadedList");
    const uploaded = getUploadedResearches();

    if (uploaded.length === 0) {
        listSection.style.display = "none";
        return;
    }

    listSection.style.display = "block";
    listContainer.innerHTML = "";

    uploaded.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "uploaded-card";
        card.innerHTML = `
            <div class="uploaded-card-info">
                <strong>${item.title}</strong>
                <span>Academic Year: ${item.year}</span>
            </div>
            <button type="button" class="delete-btn" onclick="deleteUploadedResearch(${index})">Delete</button>
        `;
        listContainer.appendChild(card);
    });
}
