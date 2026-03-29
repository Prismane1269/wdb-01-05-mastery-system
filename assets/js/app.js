(function () {
  const STORAGE_KEYS = {
    activePhase: "wdb015_active_phase",
    visitedTopics: "wdb015_visited_topics",
    completedChecks: "wdb015_completed_checks",
    projectProgress: "wdb015_project_progress",
    theme: "wdb015_theme"
  };

  const state = {
    visitedPhases: new Set(),
    visitedTopics: new Set(loadArray(STORAGE_KEYS.visitedTopics)),
    completedChecks: new Set(loadArray(STORAGE_KEYS.completedChecks)),
    projectProgress: new Set(loadArray(STORAGE_KEYS.projectProgress))
  };

  function loadArray(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch (error) {
      return [];
    }
  }

  function saveArray(key, value) {
    localStorage.setItem(key, JSON.stringify([...value]));
  }

  function getPreferredTheme() {
    try {
      const storedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
      }
    } catch (error) {
      // Ignore storage failures.
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function updateThemeButtons(theme) {
    document.querySelectorAll("[data-theme-value]").forEach((button) => {
      const isActive = button.dataset.themeValue === theme;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    updateThemeButtons(theme);

    if (!persist) return;

    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (error) {
      // Ignore storage failures.
    }
  }

  function setupThemeToggle() {
    applyTheme(getPreferredTheme(), false);

    document.querySelectorAll("[data-theme-value]").forEach((button) => {
      button.addEventListener("click", () => {
        applyTheme(button.dataset.themeValue, true);
      });
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 1700);
  }

  function updateProgress() {
    const phaseSections = [...document.querySelectorAll("[data-phase-id]")];
    const total = phaseSections.length || 1;
    const visited = state.visitedPhases.size;
    const percent = Math.round((visited / total) * 100);

    document.getElementById("visitedCount").textContent = String(visited);
    document.getElementById("progressPercent").textContent = `${percent}%`;
    document.getElementById("progressBarFill").style.width = `${percent}%`;
  }

  function markActiveNav(targetId) {
    document.querySelectorAll(".phase-nav__item").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.target === targetId);
    });
  }

  function scrollToPhase(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    localStorage.setItem(STORAGE_KEYS.activePhase, targetId);
  }

  function setupNav() {
    document.getElementById("phaseNav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-target]");
      if (!button) return;
      scrollToPhase(button.dataset.target);
      closeSidebar();
    });
  }

  function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const toggle = document.getElementById("menuToggle");
    sidebar.classList.remove("is-open");
    overlay.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  function openSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const toggle = document.getElementById("menuToggle");
    sidebar.classList.add("is-open");
    overlay.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }

  function setupMobileNav() {
    const toggle = document.getElementById("menuToggle");
    const overlay = document.getElementById("overlay");

    toggle.addEventListener("click", () => {
      if (document.getElementById("sidebar").classList.contains("is-open")) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    overlay.addEventListener("click", closeSidebar);
  }

  function setupTopicTracking() {
    document.querySelectorAll(".topic-card").forEach((topicCard) => {
      if (state.visitedTopics.has(topicCard.dataset.topicId)) {
        topicCard.open = true;
      }

      topicCard.addEventListener("toggle", () => {
        if (!topicCard.open) return;
        const topicId = topicCard.dataset.topicId;
        state.visitedTopics.add(topicId);
        saveArray(STORAGE_KEYS.visitedTopics, state.visitedTopics);
      });
    });
  }

  function setupQuestionToggles() {
    document.querySelectorAll(".answer-button").forEach((button) => {
      button.addEventListener("click", () => {
        const question = button.closest(".question");
        question.classList.toggle("is-revealed");
        button.textContent = question.classList.contains("is-revealed")
          ? "Hide answer"
          : "Show answer";
      });
    });
  }

  function setupCompletionButtons() {
    document.querySelectorAll(".complete-button").forEach((button) => {
      const key = button.dataset.complete;
      if (!key) return;

      const bucket = key.startsWith("phase6-")
        ? state.projectProgress
        : state.completedChecks;
      const storageKey = key.startsWith("phase6-")
        ? STORAGE_KEYS.projectProgress
        : STORAGE_KEYS.completedChecks;

      if (bucket.has(key)) {
        button.classList.add("is-complete");
        button.textContent = "Completed";
      }

      button.addEventListener("click", () => {
        bucket.add(key);
        saveArray(storageKey, bucket);
        button.classList.add("is-complete");
        button.textContent = "Completed";
        showToast("Saved to progress");
      });
    });
  }

  function setupCopyButtons() {
    document.querySelectorAll(".copy-button").forEach((button) => {
      button.addEventListener("click", async () => {
        const code = button.parentElement.querySelector("code");
        if (!code) return;

        try {
          await navigator.clipboard.writeText(code.textContent);
          showToast("Code copied");
        } catch (error) {
          showToast("Copy failed");
        }
      });
    });
  }

  function setupIntersectionTracking() {
    const phases = document.querySelectorAll("[data-phase-id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.phaseId;
          state.visitedPhases.add(id);
          localStorage.setItem(STORAGE_KEYS.activePhase, id);
          markActiveNav(id);
          updateProgress();
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1
      }
    );

    phases.forEach((phase) => observer.observe(phase));
  }

  function restoreLastPhase() {
    const lastPhase = localStorage.getItem(STORAGE_KEYS.activePhase);
    if (!lastPhase) return;
    requestAnimationFrame(() => {
      const element = document.getElementById(lastPhase);
      if (element) {
        element.scrollIntoView({ block: "start" });
        markActiveNav(lastPhase);
      }
    });
  }

  function init() {
    const data = window.WDB015_CONTENT;
    window.WDB015_RENDER.renderPhaseNav(data);
    window.WDB015_RENDER.renderApp(data);

    setupNav();
    setupMobileNav();
    setupThemeToggle();
    setupTopicTracking();
    setupQuestionToggles();
    setupCompletionButtons();
    setupCopyButtons();
    setupIntersectionTracking();
    restoreLastPhase();
    updateProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
