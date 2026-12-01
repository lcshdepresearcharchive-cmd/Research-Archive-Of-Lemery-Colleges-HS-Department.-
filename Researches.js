const researches = [];
let currentPage = 1;
const itemsPerPage = 5;
let currentSelectedYear = "All";

function addResearch(title, description, link, year) {
    researches.push({ title, description, file: link, year });
}

addResearch("Sample Research 1","Sample description","https://drive.google.com/file/d/1Sample2020/view?usp=sharing","2020");
addResearch("Sample Research 1","Sample description","https://drive.google.com/file/d/1Sample2020/view?usp=sharing","2020");
addResearch("Sample Research 1","Sample description","https://drive.google.com/file/d/1Sample2020/view?usp=sharing","2020");
addResearch("Sample Research 1","Sample description","https://drive.google.com/file/d/1Sample2020/view?usp=sharing","2020");
addResearch("Sample Research 1","Sample description","https://drive.google.com/file/d/1Sample2020/view?usp=sharing","2020");

addResearch("Sample Research 2","Sample description","https://drive.google.com/file/d/1Sample2021/view?usp=sharing","2021");
addResearch("Sample Research 2","Sample description","https://drive.google.com/file/d/1Sample2021/view?usp=sharing","2021");
addResearch("Sample Research 2","Sample description","https://drive.google.com/file/d/1Sample2021/view?usp=sharing","2021");
addResearch("Sample Research 2","Sample description","https://drive.google.com/file/d/1Sample2021/view?usp=sharing","2021");
addResearch("Sample Research 2","Sample description","https://drive.google.com/file/d/1Sample2021/view?usp=sharing","2021");

addResearch("Sample Research 3","Sample description","https://drive.google.com/file/d/1Sample2022/view?usp=sharing","2022");
addResearch("Sample Research 3","Sample description","https://drive.google.com/file/d/1Sample2022/view?usp=sharing","2022");
addResearch("Sample Research 3","Sample description","https://drive.google.com/file/d/1Sample2022/view?usp=sharing","2022");
addResearch("Sample Research 3","Sample description","https://drive.google.com/file/d/1Sample2022/view?usp=sharing","2022");
addResearch("Sample Research 3","Sample description","https://drive.google.com/file/d/1Sample2022/view?usp=sharing","2022");

addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2023");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2023");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2023");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2023");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2023");

addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2024");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2024");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2024");
addResearch("Sample Research 4","Sample description","https://drive.google.com/file/d/1Sample2023/view?usp=sharing","2024");
addResearch("Enhancing ICT skills through a Java-based educational web game among selected Information and Communications Technology students at Lemery Colleges, Inc.","This qualitative and descriptive study by Information and Communications Technology students at Lemery Colleges, Inc. focuses on developing and evaluating a Java-based educational web game to help ICT students overcome challenges in learning Java programming, such as identifying errors, understanding complex code, and debugging. The research demonstrates that educational web games effectively enhance students' problem-solving skills, critical thinking, and Java programming knowledge by providing interactive practice and immediate feedback.  ","https://docs.google.com/document/d/18_V4DwkbG5Pka4pjE1NA_Ez9jOKYiW7c/edit?usp=drivesdk&ouid=113873482036731479749&rtpof=true&sd=true","2024");

addResearch("Sample Research 5","Sample description","https://drive.google.com/file/d/1Sample2024/view?usp=sharing","2024");
addResearch("Customer Service Chatbot System for Assisting Customers Among the Selected Small Business in Brgy. Sanggalang, Lemery, Batangas. (2025). Alday, M. M., et al. Senior High School Research Paper, Lemery Colleges, Inc..","The study “Customer Service Chatbot System for Assisting Customers Among the Selected Small Business in Brgy. Sanggalang, Lemery, Batangas” from Lemery Colleges, Inc. aims to develop a chatbot that helps small businesses respond to customer inquiries quickly and improve customer service.","https://docs.google.com/document/d/1c6p9bU0FAvpiz0jVJtANxQy_OX0srX-S/edit?usp=drivesdk&ouid=103238449143572435272&rtpof=true&sd=true","2025");
addResearch("Cybersecurity Awareness Website for Promoting Safe Coding Practices Among the Selected Students of Information and Communications Technology Strand in Lemery Colleges S.Y. 2025–2026. Bautista,L. E.,et al. (2025).","This study aims to develop a cybersecurity awareness website that promotes safe coding practices among ICT students. It provides educational resources to enhance students’ knowledge and encourage secure programming habits.","https://docs.google.com/document/d/1gQpmYTizEZBMnSkUaqG2_re2XoLte3Oi/edit?usp=drivesdk&ouid=103238449143572435272&rtpof=true&sd=true","2025");
addResearch("Utilization of Proactive Classroom Management Technique in Managing Behavior as Perceived by the Selected Senior High School Teachers in Lemery Colleges, Inc. S.Y. 2025–2026.Barrion,C.M.,et al. (2025)","This study examines how proactive classroom management techniques are used by senior high school teachers to manage student behavior. It explores teachers’ perceptions of these strategies and evaluates their effectiveness in maintaining discipline and promoting a positive learning environment.","https://docs.google.com/document/d/1W5-RaxfarRcfy8XN1qakXjMaFx42oWFl/edit?usp=drivesdk&ouid=113873482036731479749&rtpof=true&sd=true","2025");
addResearch("Analyzing the Everyday Struggle of Ambulant Vendors and Its Implications to Their Profit as Perceived by the Selected Vendors in Brgy. Poblacion, San Nicolas, Batangas.Barrion, J.C.B.,et al. (2025).","This study investigates the daily challenges faced by ambulant vendors and how these struggles affect their earnings. It focuses on the vendors’ perspectives, identifying factors that influence their profitability and providing insights into their economic conditions and livelihood sustainability.","https://drive.google.com/file/d/11Hyat00KZmp7dOsu-K0hC8SYJFg7Fx_q/view?usp=drivesdk","2025");
addResearch("The role of business ethics in shaping business reputation and enhancing customer service as perceived by the selected employees in Barangay Mahabang Ludlod, Taal, Batangas. Anacta.,et al. (2025).","This study explores how business ethics influence a company’s reputation and the quality of customer service. It examines employees’ perceptions on ethical practices and how these contribute to building trust, improving service delivery, and maintaining a positive image of the business.","https://docs.google.com/document/d/1kgFVgERS8k829bnlUSyzGglunWvVHvQC/edit?usp=drivesdk&ouid=113873482036731479749&rtpof=true&sd=true","2025");
addResearch("Implications of marketing myopia towards small businesses as perceived by the selected business owners in brgy. district ii, lemery, batangas make it lower case","This qualitative study by Lemery Colleges students explores the implications of marketing myopia on small businesses in Brgy. District II, Lemery, Batangas. Using semi-structured interviews with ten selected business owners, the research examines how an over-focus on internal goals rather than customer needs affects business performance, growth, and customer trust. It concludes with practical strategies and recommendations for business owners to actively seek customer feedback, remain adaptable, and ensure long-term success.  ","https://drive.google.com/file/d/14tuqRD0nM91saZitj2qm8VcAfsMlaWB9/view?usp=drivesdk","2025");
addResearch("Influence of community-based marketing towards local businesses success as perceived by the selected business owners in Barangay Sangalang, Lemery, Batangas","This qualitative study by Lemery Colleges students explores how community-based marketing influences the success of local businesses in Barangay Sangalang, Lemery, Batangas. Using comprehensive interviews with business owners across various industries, the research examines how active engagement, communication, and sales interactions shape customer behavior, satisfaction, and long-term loyalty. It concludes that success in community-based marketing is primarily driven by consistent customer return and meaningful, sustained engagement rather than one-time interactions.  ","https://drive.google.com/file/d/1JAOzMlGckvECAXl77gI0WEPNSi053_XR/view?usp=drivesdk","2025");
addResearch("Understanding the referral marketing on business expansion and profitability as perceived by selected business owners in District II, Lemery, Batangas","This qualitative study by Lemery Colleges students explores the role of referral marketing in enhancing business expansion and profitability among selected business owners in District II, Lemery, Batangas. Using semi-structured interviews with ten business owners, the research examines how referral strategies address limited customer acquisition and high marketing costs through word-of-mouth, discounts, and social media. It concludes that referral marketing is an effective, cost-efficient tool that fosters customer loyalty, strengthens relationships, and drives sustainable growth.  ","https://drive.google.com/file/d/1rX18vFGlb5Aq0tWocoUsULjEMTzYlU4j/view?usp=drivesdk","2025");

const params = new URLSearchParams(window.location.search);
const keyword = params.get("keyword") ? params.get("keyword").toLowerCase() : "";
const selectedYearFromSearch = params.get("year") ? params.get("year") : "All";

document.addEventListener("DOMContentLoaded", () => {
    currentSelectedYear = selectedYearFromSearch;
    initCustomDropdown();
    displayArchive();
});

function initCustomDropdown() {
    const container = document.getElementById("customSelect");
    const trigger = document.getElementById("selectTrigger");
    const options = document.querySelectorAll(".select-option");

    const activeOption = Array.from(options).find(opt => opt.getAttribute("data-value") === currentSelectedYear);
    if (activeOption) {
        trigger.textContent = activeOption.textContent;
        activeOption.classList.add("selected");
    }

    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        container.classList.toggle("open");
    });

    options.forEach(option => {
        option.addEventListener("click", () => {
            options.forEach(opt => opt.classList.remove("selected"));
            option.classList.add("selected");
            
            currentSelectedYear = option.getAttribute("data-value");
            trigger.textContent = option.textContent;
            
            container.classList.remove("open");
            currentPage = 1;
            displayArchive();
        });
    });

    document.addEventListener("click", () => {
        container.classList.remove("open");
    });
}

function getVisiblePages(current, total) {
    if (total <= 5) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }
    if (current <= 3) {
        return [1, 2, 3, "...", total];
    }
    if (current >= total - 2) {
        return [1, "...", total - 2, total - 1, total];
    }
    return [1, "...", current, "...", total];
}

function displayArchive() {
    const main = document.getElementById("archiveContent");

    let filtered = researches.filter(r => {
        const matchKeyword = r.title.toLowerCase().includes(keyword) || r.description.toLowerCase().includes(keyword);
        const matchYear = currentSelectedYear === "All" || r.year === currentSelectedYear;
        return matchKeyword && matchYear;
    });

    if(filtered.length === 0){
        main.innerHTML = "<p style='text-align:center;'>No research found.</p>";
        document.getElementById("pagination").innerHTML = "";
        return;
    }

    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    if(currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * itemsPerPage;
    const pageItems = filtered.slice(start, start + itemsPerPage);

    main.innerHTML = "";
    const years = ["2020","2021","2022","2023","2024","2025"];

    years.forEach(year => {
        const items = pageItems.filter(r => r.year === year);
        if(items.length > 0){
            const yearDiv = document.createElement("div");
            yearDiv.className = "year-section";
            yearDiv.innerHTML = `<h2>${year}</h2>`;
            items.forEach(r => {
                const rDiv = document.createElement("div");
                rDiv.className = "research-item";
                rDiv.innerHTML = `
                    <strong>${r.title}</strong>
                    <div class="description">${r.description}</div>
                    <a href="${r.file}" target="_blank">Open Research</a>
                `;
                yearDiv.appendChild(rDiv);
            });
            main.appendChild(yearDiv);
        }
    });

    const paginationDiv = document.getElementById("pagination");
    paginationDiv.innerHTML = "";

    if(totalPages > 1){
        const prevBtn = document.createElement("button");
        prevBtn.innerHTML = "&laquo;";
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                displayArchive();
            }
        };
        paginationDiv.appendChild(prevBtn);

        const pages = getVisiblePages(currentPage, totalPages);
        pages.forEach(page => {
            if (page === "...") {
                const span = document.createElement("span");
                span.className = "pagination-ellipsis";
                span.textContent = "...";
                paginationDiv.appendChild(span);
            } else {
                const btn = document.createElement("button");
                btn.textContent = page;
                if (page === currentPage) {
                    btn.className = "active";
                } else {
                    btn.onclick = () => { currentPage = page; displayArchive(); };
                }
                paginationDiv.appendChild(btn);
            }
        });

        const nextBtn = document.createElement("button");
        nextBtn.innerHTML = "&raquo;";
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                currentPage++;
                displayArchive();
            }
        };
        paginationDiv.appendChild(nextBtn);
    }
}
