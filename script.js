const methodSets = [
  ["系統性文獻回顧", "bibliometric analysis", "研究缺口矩陣"],
  ["text mining", "主題模型", "情緒分析", "多層次迴歸"],
  ["問卷調查", "SEM", "調節式中介", "多群組分析"],
  ["資料包絡分析法", "AHP", "ANP", "敏感度分析"],
  ["混合方法", "訪談", "fsQCA", "三角檢證"]
];

const theoryBank = [
  "資源基礎觀點、動態能力理論與制度理論",
  "社會認知理論、科技接受模型與自我決定理論",
  "計畫行為理論、期望確認理論與價值共創觀點",
  "利害關係人理論、服務主導邏輯與組織學習理論",
  "知識基礎觀點、悖論理論與複雜適應系統"
];

const journalBank = [
  "Computers & Education、Internet and Higher Education、Educational Research Review",
  "Information & Management、Decision Support Systems、Technological Forecasting and Social Change",
  "Journal of Business Research、International Journal of Management Reviews、Management Decision",
  "Higher Education、Studies in Higher Education、Research in Higher Education",
  "Government Information Quarterly、Public Management Review、Journal of Cleaner Production"
];

const ideaInput = document.querySelector("#idea-input");
const generateBtn = document.querySelector("#generate-btn");
const saveBtn = document.querySelector("#save-btn");
const ideaList = document.querySelector("#idea-list");
const paperGrid = document.querySelector("#paper-grid");
const nstcOutput = document.querySelector("#nstc-output");
const teachingOutput = document.querySelector("#teaching-output");
const caseOutput = document.querySelector("#case-output");
const tabButtons = [...document.querySelectorAll('[role="tab"]')];
const tabPanels = [...document.querySelectorAll('[role="tabpanel"]')];
const ideas = [];

function getIdea() {
  return ideaInput.value.trim() || "生成式 AI 對高等教育學習、研究與治理的影響";
}

function saveIdea() {
  const idea = getIdea();
  if (!ideas.includes(idea)) ideas.unshift(idea);
  ideaList.innerHTML = ideas.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[char]);
}

function makePaperCard(idea, index) {
  const angle = [
    "跨國比較與理論整合",
    "大規模數位足跡與文字探勘",
    "個人層次因果機制驗證",
    "組織績效與多準則決策",
    "混合方法與情境化理論建構"
  ][index];
  const methods = methodSets[index];
  return `
    <article class="paper-card">
      <h3>${index + 1}. ${escapeHtml(idea)}：${angle}</h3>
      <ul class="meta-list">
        <li><strong>論文題目</strong><span>Reframing ${escapeHtml(idea)} through ${angle}: evidence, mechanisms, and boundary conditions</span></li>
        <li><strong>Outline</strong><span>研究動機 → 文獻缺口 → 理論模型 → 研究假設/命題 → 資料與方法 → 穩健性檢驗 → 理論與實務貢獻。</span></li>
        <li><strong>核心理論</strong><span>${theoryBank[index]}</span></li>
        <li><strong>預計做法</strong><span>先建立 scoping review 與概念模型，再以 pilot data 修正量表、抽樣策略或演算法特徵，最後用主要資料集進行模型驗證。</span></li>
        <li><strong>優點</strong><span>具備明確研究缺口、方法可複製、可產出理論貢獻與管理/教育實務意涵。</span></li>
        <li><strong>限制與風險</strong><span>需要取得高品質資料；若樣本代表性不足，需補充多來源資料、共同方法變異檢測或穩健性分析。</span></li>
        <li><strong>建議期刊</strong><span>${journalBank[index]}</span></li>
      </ul>
      <div class="method-tags">${methods.map((method) => `<span>${method}</span>`).join("")}</div>
    </article>
  `;
}

function renderPapers() {
  const idea = getIdea();
  paperGrid.innerHTML = Array.from({ length: 5 }, (_, index) => makePaperCard(idea, index)).join("");
}

function renderProposal(target, title, idea, bullets) {
  target.innerHTML = `
    <h2>${title}</h2>
    <p>主題：<strong>${escapeHtml(idea)}</strong></p>
    <ul>${bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
  `;
}

function renderAll() {
  const idea = getIdea();
  saveIdea();
  renderPapers();
  renderProposal(nstcOutput, "國科會研究提案架構", idea, [
    "研究背景與重要性：說明國際趨勢、臺灣情境、學術缺口與政策/產業價值。",
    "研究目的：建立理論模型、驗證關鍵機制、比較不同操作方式，並提出可推廣的研究工具。",
    "三年期規劃：第一年文獻回顧與量表/資料庫建置；第二年實證資料蒐集與模型檢驗；第三年跨樣本驗證、論文投稿與政策建議。",
    "方法設計：可選 SEM、text mining、DEA、AHP/ANP 或混合方法，依資料型態搭配信效度、穩健性與倫理審查。",
    "預期成果：SSCI/Scopus 論文、研究資料集、教學或治理工具包、國際研討會與人才培育。"
  ]);
  renderProposal(teachingOutput, "教學實踐研究計畫提案架構", idea, [
    "教學現場問題：界定課程痛點、學生學習落差與需要改善的學習成果。",
    "教學創新：設計 AI 輔助、專題導向、翻轉教室、同儕互評或學習分析儀表板。",
    "研究問題：檢驗教學介入對學習投入、自我效能、批判思考、學習成效或職涯準備度的影響。",
    "評量方式：前後測、學習歷程資料、反思文本、焦點訪談、rubric 評分與準實驗設計。",
    "成果擴散：建置教案、教材、評量規準與跨課程推廣模式。"
  ]);
  renderProposal(caseOutput, "個案研究設計", idea, [
    "個案選擇：挑選極端、典型或關鍵個案，明確說明情境、組織與利害關係人。",
    "資料來源：深度訪談、文件、會議紀錄、平台數據、觀察札記與二手資料。",
    "分析流程：開放編碼、主軸編碼、歷程追蹤、模式比對與跨個案比較。",
    "研究產出：形成決策情境、教學 note、理論命題與可供課堂討論的 dilemma。",
    "品質控管：資料三角檢證、受訪者確認、稽核軌跡與反例分析。"
  ]);
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((tab) => tab.setAttribute("aria-selected", String(tab === button)));
    tabPanels.forEach((panel) => {
      const active = panel.id === button.getAttribute("aria-controls");
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
  });
});

generateBtn.addEventListener("click", renderAll);
saveBtn.addEventListener("click", saveIdea);
renderAll();
