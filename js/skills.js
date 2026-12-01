// スキル詳細カードを作成
function createSkillCard(skill) {
  const card = document.createElement("article");
  card.className = "skill-detail-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${skill.name}のサンプルコードを表示`);

  const iconArea = document.createElement("div");
  iconArea.className = "skill-icon";

  if (skill.icon) {
    const img = document.createElement("img");
    img.src = skill.icon;
    img.alt = `${skill.name} icon`;
    iconArea.appendChild(img);
  }

  const info = document.createElement("div");
  info.className = "skill-info";

  const title = document.createElement("h2");
  title.textContent = skill.name;

  const description = document.createElement("p");
  description.textContent = skill.description;

  const hint = document.createElement("span");
  hint.className = "skill-card-hint";
  hint.textContent = skill.code ? "VIEW CODE ↗" : "CODE COMING SOON";

  info.append(title, description, hint);
  card.append(iconArea, info);

  const open = () => {
    if (skill.code) openSkillDemo(skill);
  };

  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });

  return card;
}

// コード表示用モーダルを作成
function createSkillModal() {
  if (document.querySelector(".skill-modal")) return;

  const modal = document.createElement("div");
  modal.className = "skill-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="skill-modal-backdrop"></div>
    <section class="skill-modal-window" role="dialog" aria-modal="true" aria-labelledby="skill-modal-title">
      <header class="skill-modal-header">
        <div>
          <span class="skill-modal-eyebrow">CODE PREVIEW</span>
          <h2 id="skill-modal-title"></h2>
        </div>
        <button class="skill-modal-close" type="button" aria-label="閉じる">×</button>
      </header>
      <div class="skill-code-panel">
        <div class="skill-code-toolbar">
          <span class="skill-window-dots"><i></i><i></i><i></i></span>
          <span class="skill-code-filename">main</span>
        </div>
        <pre><code class="skill-code"></code></pre>
      </div>
      <div class="skill-output-panel">
        <div class="skill-output-heading"><span></span> OUTPUT</div>
        <pre class="skill-output" aria-live="polite"></pre>
      </div>
    </section>
  `;

  document.body.appendChild(modal);

  modal.querySelector(".skill-modal-close").addEventListener("click", closeSkillDemo);
  modal.querySelector(".skill-modal-backdrop").addEventListener("click", closeSkillDemo);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeSkillDemo();
    }
  });
}

let skillTypingTimer = null;

function openSkillDemo(skill) {
  createSkillModal();

  const modal = document.querySelector(".skill-modal");
  const codeElement = modal.querySelector(".skill-code");
  const outputElement = modal.querySelector(".skill-output");

  window.clearTimeout(skillTypingTimer);
  modal.querySelector("#skill-modal-title").textContent = skill.name;
  codeElement.textContent = "";
  outputElement.textContent = "";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("skill-modal-open");

  let index = 0;
  const code = skill.code || "";

  // コードを1文字ずつ表示し、表示完了後に出力結果を表示
  const typeNextCharacter = () => {
    if (!modal.classList.contains("is-open")) return;

    if (index < code.length) {
      codeElement.textContent += code[index];
      index += 1;
      skillTypingTimer = window.setTimeout(typeNextCharacter, 14);
      return;
    }

    skillTypingTimer = window.setTimeout(() => {
      outputElement.textContent = skill.output || "(出力なし)";
    }, 450);
  };

  typeNextCharacter();
}

function closeSkillDemo() {
  const modal = document.querySelector(".skill-modal");
  if (!modal) return;

  window.clearTimeout(skillTypingTimer);
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("skill-modal-open");
}

// スキル一覧を表示
function displaySkills() {
  const target = document.querySelector(".skill-detail-list");
  if (!target) return;

  skills.forEach((skill) => {
    target.appendChild(createSkillCard(skill));
  });
}

// HOME用のスキル一覧を表示
function displayHomeSkills() {
  const target = document.querySelector(".skill-list");
  if (!target) return;

  skills.slice(0, 3).forEach((skill) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.textContent = skill.name;
    target.appendChild(card);
  });
}

// ページに応じて表示
displaySkills();
displayHomeSkills();
