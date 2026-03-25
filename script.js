/**
 * script.js
 * 定義初始系統資料 JSON 物件與渲染邏輯 
 * 核心功能：專業登山行程管理
 */

let expeditionData = {
    // 1. 申請進度區
    applications: [
        { id: "app1", name: "向陽/嘉明湖山屋", status: "pending", note: "待抽籤" },
        { id: "app2", name: "入園證", status: "pending", note: "待申請" }
    ],

    // 2. 包車資訊 
    transport: {
        driverContact: "陳大哥 (0988-888-888)",
        pickupLocation: "板橋車站 / 關山車站",
        departureTime: "2026-10-15 19:00",
        totalCost: 8000,
        perPersonCost: 2000,
        shareStatus: "待分攤"
    },

    // 3. 分工清單區
    tasks: [
        { id: "t1", category: "隊長", name: "申請入園、聯繫包車", assignee: "阿華", completed: true },
        { id: "t2", category: "公裝", name: "租借四人帳篷、濾水器", assignee: "小明", completed: false },
        { id: "t3", category: "醫藥", name: "急救包與隨身用藥", assignee: "小美", completed: false },
        { id: "t4", category: "公糧", name: "D1-D3 伙食", assignee: "小美", completed: false }
    ]
};

// 專業行程表陣列 (GPX 邏輯解析後的行程資料)
const mountainItinerary = [
    {
        day: "D0", title: "前哨 (準備出發)", icon: "🚐",
        details: [
            { time: "19:00", text: "台北車站東三門集合", tag: "包車" },
            { time: "23:30", text: "抵達台東市區 (或關山) 住宿", tag: "休息" }
        ]
    },
    {
        day: "D1", title: "起步 (重裝上陣)", icon: "🎒",
        details: [
            { time: "06:00", text: "台東出發前往向陽國家森林遊樂區", tag: "車程 約2.5H" },
            { time: "09:00", text: "向陽登山口 (H2320m) 起登", tag: "上河 0HR" },
            { time: "11:30", text: "向陽山屋 (H2850m) 午餐", tag: "上河 2HR" },
            { time: "15:30", text: "嘉明湖避難山屋 (H3290m) 宿", tag: "上河 3HR" }
        ]
    },
    {
        day: "D2", title: "圓夢 (天使的眼淚)", icon: "🌅",
        details: [
            { time: "03:00", text: "輕裝出發", tag: "頭燈" },
            { time: "05:00", text: "三叉山 (H3496m) 看日出", tag: "百岳" },
            { time: "06:30", text: "嘉明湖 (H3310m)", tag: "拍照" },
            { time: "11:00", text: "返回嘉明湖避難山屋 (午餐)", tag: "午餐" },
            { time: "15:00", text: "下撤至向陽山屋 (H2850m) 宿", tag: "重裝" }
        ]
    },
    {
        day: "D3", title: "歸途 (平安返家)", icon: "🏠",
        details: [
            { time: "06:00", text: "向陽山屋出發", tag: "重裝" },
            { time: "08:00", text: "返回向陽登山口", tag: "上河 1.5H" },
            { time: "08:30", text: "包車接駁", tag: "接駁" },
            { time: "12:00", text: "池上慶功宴", tag: "慶功宴" },
            { time: "18:00", text: "返抵台北車站", tag: "解散" }
        ]
    }
];

// 狀態標籤對應的顯示文字與 CSS class
const statusMap = {
    "pending": { text: "待處理", className: "status-pending" },
    "applying": { text: "申請中", className: "status-applying" },
    "completed": { text: "已完成", className: "status-completed" }
};

// 渲染行程時間軸 (垂直 Timeline)
function renderItinerary() {
    const container = document.getElementById("timeline-container");
    if (!container) return;
    
    let html = '<div class="timeline">';
    mountainItinerary.forEach(day => {
        html += `
            <div class="timeline-item">
                <div class="timeline-icon">${day.icon}</div>
                <div class="timeline-content">
                    <div class="timeline-title">${day.day} - ${day.title}</div>
                    <div class="timeline-list">
                        ${day.details.map(d => `
                            <div class="timeline-sub-item">
                                <span class="sub-time">${d.time}</span>
                                <span class="sub-text">${d.text}</span>
                                <span class="sub-tag">${d.tag}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

// 渲染申請進度區
function renderApplications() {
    const container = document.getElementById("app-container");
    container.innerHTML = expeditionData.applications.map(app => `
        <div class="app-card">
            <div class="app-header">
                <span class="app-title">${app.name}</span>
                <span class="status-tag ${statusMap[app.status].className}">${statusMap[app.status].text}</span>
            </div>
            <div class="app-note">${app.note}</div>
        </div>
    `).join('');
}

// 渲染包車資訊區
function renderTransport() {
    const container = document.getElementById("transport-container");
    const t = expeditionData.transport;
    
    // Determine status badge for shareStatus
    let statusClass = t.shareStatus === "已收齊" ? "status-completed" : "status-applying";

    container.innerHTML = `
        <div class="transport-card">
            <div class="transport-info">
                <p><strong>👨‍✈️ 司機/車隊：</strong> ${t.driverContact}</p>
                <p><strong>📍 上車地點：</strong> ${t.pickupLocation}</p>
                <p><strong>⏰ 預計出發：</strong> ${t.departureTime}</p>
                <p><strong>💰 總費用估計：</strong> NT$ ${t.totalCost.toLocaleString()}</p>
                <p style="margin-top: 12px; display:inline-flex; align-items:center;">
                    <strong style="margin-right:8px;">💳 費用分攤：</strong> 
                    <span class="status-tag ${statusClass}">${t.shareStatus}</span>
                </p>
            </div>
            <div class="transport-cost">
                <span class="cost-label">人均費用 (Per Person)</span>
                <span class="cost-value">NT$ ${t.perPersonCost.toLocaleString()}</span>
            </div>
        </div>
    `;
}

// 渲染分工清單區
function renderTasks() {
    const container = document.getElementById("task-container");
    
    // 定義想要的顯示順序
    const categories = ["隊長", "公裝", "公糧", "醫藥", "交通"];
    let html = "";

    categories.forEach(cat => {
        const catTasks = expeditionData.tasks.filter(t => t.category === cat);
        if (catTasks.length === 0) return;

        let icon = "🎒";
        if (cat === "公裝") icon = "🏕️";
        if (cat === "公糧") icon = "🍜";
        if (cat === "醫藥") icon = "💊";
        if (cat === "隊長") icon = "👑";
        if (cat === "交通") icon = "🚐";

        html += `
            <div class="equipment-category mt-4">
                <h3>${icon} ${cat}</h3>
                <ul class="checklist">
                    ${catTasks.map(t => {
                        let assigneeHTML = t.assignee 
                            ? `<span class="badget assignee-green">${t.assignee} 負責</span>`
                            : `<span class="badget assignee-gray">待指派</span>`;
                        
                        return `
                            <li class="check-item">
                                <input type="checkbox" id="${t.id}" ${t.completed ? "checked" : ""} onchange="toggleTask('${t.id}')">
                                <label for="${t.id}">
                                    <span class="custom-checkbox"></span>
                                    <span class="item-text">${t.name}</span>
                                    ${assigneeHTML}
                                </label>
                            </li>
                        `;
                    }).join('')}
                </ul>
            </div>
        `;
    });

    container.innerHTML = html || "<p style='color: var(--text-muted); text-align:center;'>目前沒有任務，請在上方新增。</p>";
}

// 切換任務的核取完成狀態
window.toggleTask = function(id) {
    const task = expeditionData.tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// 處理新增任務表單
document.getElementById("add-task-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const categoryVal = document.getElementById("task-category").value;
    const nameVal = document.getElementById("task-name").value;
    const assigneeVal = document.getElementById("task-assignee").value;

    const newTask = {
        id: "t" + Date.now(),
        category: categoryVal,
        name: nameVal,
        assignee: assigneeVal,
        completed: false
    };

    expeditionData.tasks.push(newTask);
    renderTasks();

    document.getElementById("task-name").value = "";
    document.getElementById("task-assignee").value = "";
});

// 初始化
document.addEventListener("DOMContentLoaded", () => {
    renderItinerary();
    renderApplications();
    renderTransport();
    renderTasks();
});
