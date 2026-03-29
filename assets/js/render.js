(function () {
  const SECTION_LABELS = {
    whyThisMatters: "1. Why This Topic Matters",
    eli5: "2. Explain Like I'm 5",
    formalDefinition: "3. Formal Definition",
    underTheHood: "4. How It Works Under The Hood",
    terminology: "5. Core Terminology Explained Simply",
    foundationalExplanation: "6. In-Depth Foundational Explanation",
    syntax: "7. Syntax & Structure",
    examples: "8-10. Examples",
    commonMistakes: "11. Common Mistakes & Gotchas",
    debuggingMindset: "12. Debugging Mindset For This Topic",
    comparison: "13. Comparison Table",
    connections: "14. How This Connects To Other Topics",
    bestPractices: "15. Best Practices & Pro Tips",
    memoryHook: "16. Memory Hook",
    usageScenarios: "17. Practical Usage Scenarios",
    miniSummary: "18. Mini Summary"
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function list(items) {
    if (!items || !items.length) return "";
    return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function orderedList(items) {
    if (!items || !items.length) return "";
    return `<ol>${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
  }

  function definitionList(entries) {
    if (!entries || !entries.length) return "";
    return `<div class="grid">${entries
      .map(
        (entry) => `
          <div class="callout callout--checkin">
            <strong>${entry.term}</strong>
            <p>${entry.definition}</p>
          </div>
        `
      )
      .join("")}</div>`;
  }

  function codeBlock(language, code) {
    return `
      <div class="code-group">
        <button class="copy-button" type="button">Copy</button>
        <pre><code class="language-${language}">${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  function renderSectionContent(value) {
    if (!value) return `<p>Content intentionally omitted.</p>`;
    if (Array.isArray(value)) {
      return value.map((item) => renderSectionContent(item)).join("");
    }
    if (typeof value === "string") return value;

    let html = "";

    if (value.paragraphs) {
      html += value.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
    }

    if (value.bullets) {
      html += list(value.bullets);
    }

    if (value.steps) {
      html += orderedList(value.steps);
    }

    if (value.terms) {
      html += definitionList(value.terms);
    }

    if (value.visual) {
      html += `<div class="ascii-visual">${escapeHtml(value.visual)}</div>`;
    }

    if (value.code) {
      html += codeBlock(value.code.language || "html", value.code.content || "");
    }

    if (value.codes) {
      html += value.codes
        .map((item) => codeBlock(item.language || "html", item.content || ""))
        .join("");
    }

    if (value.table) {
      html += `
        <table class="resource-table">
          <thead>
            <tr>${value.table.headers.map((header) => `<th>${header}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${value.table.rows
              .map(
                (row) => `
                  <tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }

    if (value.callout) {
      html += `<div class="callout ${value.callout.tone || "callout--foundation"}">${value.callout.body}</div>`;
    }

    return html || `<p>${JSON.stringify(value)}</p>`;
  }

  function renderQuestion(question, index) {
    return `
      <article class="question" data-question="${index}">
        <h5>${question.prompt}</h5>
        ${question.type ? `<p><strong>Type:</strong> ${question.type}</p>` : ""}
        ${question.hint ? `<p><strong>Hint:</strong> ${question.hint}</p>` : ""}
        <div class="button-row">
          <button class="answer-button" type="button">Show answer</button>
          ${question.markKey ? `<button class="complete-button" type="button" data-complete="${question.markKey}">Mark complete</button>` : ""}
        </div>
        <div class="question__answer">
          ${question.answer ? `<p><strong>Answer:</strong> ${question.answer}</p>` : ""}
          ${question.trace ? `<p><strong>Step-by-step trace:</strong> ${question.trace}</p>` : ""}
          ${question.solution ? `<div>${question.solution}</div>` : ""}
        </div>
      </article>
    `;
  }

  function renderTopic(topic) {
    const transcriptRefs = topic.transcriptRefs && topic.transcriptRefs.length
      ? topic.transcriptRefs.join(", ")
      : "Bundle-guided";

    return `
      <details class="topic-card" id="${topic.id}" data-topic-id="${topic.id}">
        <summary>
          <div>
            <p class="eyebrow">Topic ${topic.module}</p>
            <h4 class="topic-card__title">${topic.title}</h4>
            <div class="topic-card__meta">
              <span class="meta-pill">${topic.category}</span>
              <span class="meta-pill">${topic.difficulty}</span>
              <span class="meta-pill">Refs: ${transcriptRefs}</span>
            </div>
          </div>
          <span class="meta-pill">Open</span>
        </summary>
        <div class="topic-card__body">
          <div class="callout callout--foundation">
            <strong>Prerequisites:</strong>
            ${topic.prerequisites.length ? topic.prerequisites.join(", ") : "None"}
          </div>
          ${Object.entries(topic.sections)
            .map(
              ([key, value]) => `
                <section class="template-section" data-section-key="${key}">
                  <h4>${SECTION_LABELS[key] || key}</h4>
                  ${renderSectionContent(value)}
                </section>
              `
            )
            .join("")}
          <section class="template-section">
            <h4>19. Quick Check Questions</h4>
            ${list(topic.quickChecks)}
          </section>
        </div>
      </details>
    `;
  }

  function renderModuleTopics(module) {
    return `
      <section class="topic-module" id="${module.id}">
        <div class="topic-module__header">
          <div>
            <p class="eyebrow">${module.label}</p>
            <h3>${module.title}</h3>
          </div>
          <p class="topic-module__summary">${module.summary}</p>
        </div>
        <div class="grid">
          ${module.topics.map(renderTopic).join("")}
        </div>
      </section>
    `;
  }

  function renderBlocks(blocks) {
    return blocks
      .map(
        (block) => `
          <section class="section-block" ${block.id ? `id="${block.id}"` : ""}>
            <h3>${block.title}</h3>
            ${renderSectionContent(block.content)}
          </section>
        `
      )
      .join("");
  }

  function renderModulePractice(module) {
    return `
      <section class="topic-module" id="${module.id}">
        <div class="topic-module__header">
          <div>
            <p class="eyebrow">${module.label}</p>
            <h3>${module.title}</h3>
          </div>
          <p class="topic-module__summary">${module.summary}</p>
        </div>
        <div class="grid grid--two">
          <article class="check-card">
            <h4>Concept Check</h4>
            ${module.conceptChecks.map(renderQuestion).join("")}
          </article>
          <article class="practice-card">
            <h4>Guided Practice</h4>
            ${module.guidedPractice.map(renderQuestion).join("")}
          </article>
          <article class="check-card">
            <h4>Reflection</h4>
            ${list(module.reflection)}
          </article>
          <article class="check-card">
            <h4>Active Recall</h4>
            ${list(module.activeRecall)}
          </article>
        </div>
        <div class="section-block">
          <h3>Mastery Criteria</h3>
          ${list(module.masteryCriteria)}
        </div>
      </section>
    `;
  }

  function renderTasks(level) {
    return `
      <section class="section-block" id="${level.id}">
        <h3>${level.title}</h3>
        <p>${level.summary}</p>
        <div class="grid">
          ${level.tasks
            .map(
              (task) => `
                <article class="practice-card">
                  <h4>${task.title}</h4>
                  <p><strong>Objective:</strong> ${task.objective}</p>
                  <p><strong>Concepts:</strong> ${task.concepts.join(", ")}</p>
                  <p><strong>Difficulty:</strong> ${task.difficulty}</p>
                  ${task.hint ? `<p><strong>Hint:</strong> ${task.hint}</p>` : ""}
                  ${task.approach ? `<p><strong>Approach:</strong> ${task.approach}</p>` : ""}
                  ${task.commonMistake ? `<p><strong>Common mistake:</strong> ${task.commonMistake}</p>` : ""}
                  ${task.extension ? `<p><strong>Extension:</strong> ${task.extension}</p>` : ""}
                  ${task.solution ? renderSectionContent(task.solution) : ""}
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderProject(project) {
    return `
      <div class="project-highlight">
        <section class="project-card">
          <p class="eyebrow">Recommended Project</p>
          <h4>${project.selected.title}</h4>
          <p>${project.selected.summary}</p>
          <div class="button-row">
            <a class="button button--accent" href="./projects/marathon-mastery-site/index.html">Open project</a>
            <button class="complete-button" type="button" data-complete="phase6-project-opened">Mark project reviewed</button>
          </div>
          ${renderSectionContent(project.selected.details)}
        </section>
        <section class="project-card">
          <p class="eyebrow">Design System</p>
          ${renderSectionContent(project.designSystem)}
          <div class="wireframe">${escapeHtml(project.wireframe)}</div>
        </section>
      </div>
      <div class="grid grid--two">
        ${project.ideas
          .map(
            (idea) => `
              <article class="project-card">
                <h4>${idea.title}</h4>
                <p>${idea.whyItFits}</p>
                ${idea.mapping ? renderSectionContent(idea.mapping) : ""}
              </article>
            `
          )
          .join("")}
      </div>
      ${renderBlocks(project.sections)}
    `;
  }

  function renderAssessment(assessment) {
    return assessment.sections
      .map(
        (section) => `
          <section class="assessment-card">
            <h4>${section.title}</h4>
            ${section.items.map(renderQuestion).join("")}
          </section>
        `
      )
      .join("");
  }

  function renderCheatSheets(cheatSheets) {
    return cheatSheets
      .map(
        (sheet) => `
          <section class="cheat-card">
            <h4>${sheet.title}</h4>
            ${renderSectionContent(sheet.content)}
          </section>
        `
      )
      .join("");
  }

  function renderFiles(files) {
    return files
      .map(
        (file) => `
          <article class="file-card">
            <h4>${file.title}</h4>
            <p class="file-card__path">${file.path}</p>
            <p><strong>Concepts demonstrated:</strong> ${file.concepts.join(", ")}</p>
            <p>${file.role}</p>
          </article>
        `
      )
      .join("");
  }

  function renderPhase(phase) {
    let bodyHtml = "";

    if (phase.modules) {
      bodyHtml += `
        <div class="module-jumps">
          ${phase.modules
            .map((module) => `<a href="#${module.id}">${module.label}</a>`)
            .join("")}
        </div>
      `;
    }

    if (phase.blocks) {
      bodyHtml += renderBlocks(phase.blocks);
    }

    if (phase.modules && phase.kind === "topicModules") {
      bodyHtml += phase.modules.map(renderModuleTopics).join("");
    }

    if (phase.modules && phase.kind === "practiceModules") {
      bodyHtml += phase.modules.map(renderModulePractice).join("");
    }

    if (phase.taskLevels) {
      bodyHtml += phase.taskLevels.map(renderTasks).join("");
    }

    if (phase.project) {
      bodyHtml += renderProject(phase.project);
    }

    if (phase.files) {
      bodyHtml += `
        <section class="section-block">
          <h3>Project File Walkthrough</h3>
          <div class="grid grid--two">
            ${renderFiles(phase.files)}
          </div>
        </section>
      `;
    }

    if (phase.cheatSheets) {
      bodyHtml += `
        <div class="grid grid--two">
          ${renderCheatSheets(phase.cheatSheets)}
        </div>
      `;
    }

    if (phase.assessment) {
      bodyHtml += `<div class="grid">${renderAssessment(phase.assessment)}</div>`;
    }

    if (phase.footer) {
      bodyHtml += `
        <div class="phase-footer">
          ${phase.footer
            .map(
              (item) => `
                <a class="button ${item.accent ? "button--accent" : ""}" href="${item.href}">
                  ${item.label}
                </a>
              `
            )
            .join("")}
        </div>
      `;
    }

    return `
      <section class="phase" id="${phase.id}" data-phase-id="${phase.id}">
        <div class="phase-hero">
          <span class="phase-badge">${phase.badge}</span>
          <h2>${phase.title}</h2>
          <p class="phase-hero__summary">${phase.summary}</p>
          <div class="phase-meta">
            ${(phase.meta || [])
              .map((item) => `<span class="phase-meta__pill">${item}</span>`)
              .join("")}
          </div>
        </div>
        <div class="phase-body">
          ${bodyHtml}
        </div>
      </section>
    `;
  }

  window.WDB015_RENDER = {
    renderApp(data) {
      const root = document.getElementById("app");
      root.innerHTML = data.phases.map(renderPhase).join("");
    },
    renderPhaseNav(data) {
      const nav = document.getElementById("phaseNav");
      nav.innerHTML = data.phases
        .map(
          (phase, index) => `
            <button class="phase-nav__item" type="button" data-target="${phase.id}">
              <span class="phase-nav__kicker">Phase ${index}</span>
              <span class="phase-nav__label">${phase.navTitle}</span>
              <span class="phase-nav__description">${phase.navDescription || phase.summary || ""}</span>
            </button>
          `
        )
        .join("");
    }
  };
})();
