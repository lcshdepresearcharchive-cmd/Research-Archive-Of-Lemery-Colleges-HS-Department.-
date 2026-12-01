let selectedYear = "All";

document.addEventListener("DOMContentLoaded", () => {
    initCustomDropdown("yearSelect", (val) => { selectedYear = val; });
});

function initCustomDropdown(containerId, callback) {
    const container = document.getElementById(containerId);
    const trigger = container.querySelector(".select-trigger");
    const options = container.querySelectorAll(".select-option");

    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        container.classList.toggle("open");
    });

    options.forEach(option => {
        option.addEventListener("click", () => {
            options.forEach(opt => opt.classList.remove("selected"));
            option.classList.add("selected");
            
            const val = option.getAttribute("data-value");
            trigger.textContent = option.textContent;
            
            container.classList.remove("open");
            callback(val);
        });
    });
}

document.addEventListener("click", () => {
    document.querySelectorAll(".custom-select-container").forEach(c => c.classList.remove("open"));
});

function searchResearch() {
    const keyword = encodeURIComponent(document.getElementById("keywordInput").value.trim());
    const year = encodeURIComponent(selectedYear);
    window.location.href = `Researches.html?keyword=${keyword}&year=${year}`;
}

const slidePanel = document.getElementById('slidePanel');
const burgerMenuBtn = document.getElementById('burgerMenuBtn');

burgerMenuBtn.onclick = (e) => {
    e.stopPropagation();
    slidePanel.classList.toggle('open');
};

document.addEventListener('click', (e) => {
    if (!slidePanel.contains(e.target) && !burgerMenuBtn.contains(e.target)) {
        slidePanel.classList.remove('open');
    }
});
