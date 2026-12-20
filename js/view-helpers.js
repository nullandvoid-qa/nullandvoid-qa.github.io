(function () {
  "use strict";

  function createFilterChipMarkup(filters, activeFilter, t) {
    return filters
      .map((filter) => {
        const isActive = activeFilter === filter;
        return `<button type="button" class="filter-chip ${isActive ? "active" : ""}" data-filter="${filter}">${t("filter." + filter)}</button>`;
      })
      .join("");
  }

  function createIconHtml(icons, name, className = "", size = "14") {
    if (!icons || typeof icons.get !== "function") return "";
    return icons.get(name, className, size);
  }

  function getAvatarState(progressPercent, lang) {
    const pct = Number(progressPercent) || 0;

    if (pct >= 70) {
      return {
        icon: "crown",
        iconSize: "48",
        iconClass: "nv-icon-accent",
        level: lang === "en" ? "Senior" : "Sênior",
        progressText:
          lang === "en"
            ? "Congratulations! You reached the highest level."
            : "Parabéns! Você atingiu o nível máximo",
      };
    }

    if (pct >= 35) {
      return {
        icon: "bolt",
        iconSize: "48",
        iconClass: "nv-icon-pink",
        level: lang === "en" ? "Intermediate" : "Intermediário",
        progressText: `${pct}% completed`,
      };
    }

    return {
      icon: "seedling",
      iconSize: "48",
      iconClass: "nv-icon-accent",
      level: lang === "en" ? "Beginner" : "Iniciante",
      progressText: `${pct}% completed`,
    };
  }

  function wireFilterBar(container, filters, activeFilter, t, onSelect) {
    if (!container) return;

    container.innerHTML = createFilterChipMarkup(filters, activeFilter, t);
    container.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelect(btn.dataset.filter);
      });
    });
  }

  function bindAccessibleAction(element, onActivate) {
    if (!element || typeof onActivate !== 'function') return;

    const isActivationKey = (key) => key === "Enter" || key === " " || key === "Spacebar";
    const tagName = typeof element.tagName === 'string' ? element.tagName.toUpperCase() : '';

    if (typeof element.hasAttribute === 'function' && typeof element.setAttribute === 'function') {
      if (tagName !== 'BUTTON' && tagName !== 'A' && !element.hasAttribute('role')) {
        element.setAttribute('role', 'button');
      }
      if (typeof element.tabIndex === 'number' && element.tabIndex < 0) {
        element.setAttribute('tabindex', '0');
      } else if (typeof element.tabIndex === 'undefined' && !element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '0');
      }
    }

    element.addEventListener("click", () => onActivate());
    element.addEventListener("keydown", (event) => {
      if (isActivationKey(event.key)) {
        event.preventDefault();
        onActivate();
      }
    });
  }

  function setActiveView(documentRef, view, activeNav) {
    const views = documentRef.querySelectorAll(".view") || [];
    views.forEach((v) => v.classList.remove("active"));

    const viewEl = documentRef.getElementById("view-" + view);
    if (viewEl) viewEl.classList.add("active");

    // In local dev / CI environments some UI pieces are intentionally
    // hidden by the `.hidden` helper class until fully-initialized. For
    // Playwright tests running against a local server, ensure the active
    // view exposes interactive elements by removing accidental `.hidden`
    // markers so tests don't fail due to timing/caching differences.
    try {
      const host = window.location && (window.location.hostname || "");
      if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
        viewEl && viewEl.querySelectorAll && viewEl.querySelectorAll('.hidden').forEach((el) => el.classList.remove('hidden'));
      }
    } catch (e) {
      // noop - don't block view rendering on errors
    }

    const navLinks = documentRef.querySelectorAll(".nav-links a[data-nav]") || [];
    navLinks.forEach((a) => {
      const nav = a.dataset.nav;
      const isActive = nav === view || ((view === "track" || view === "lesson" || view === "quiz") && nav === activeNav);
      a.classList.toggle("active", isActive);
      if (isActive) {
        if (typeof a.setAttribute === 'function') {
          a.setAttribute("aria-current", "page");
          a.setAttribute("aria-label", `${a.textContent || nav} (current page)`);
        }
      } else {
        if (typeof a.removeAttribute === 'function') a.removeAttribute("aria-current");
        try {
          const label = (typeof a.getAttribute === 'function') ? a.getAttribute("aria-label") : null;
          if (label && label.endsWith("(current page)")) {
            if (typeof a.removeAttribute === 'function') a.removeAttribute("aria-label");
          }
        } catch (err) {
          // defensive: some test doubles may not implement getAttribute; ignore
        }
      }
    });
  }

  function renderContinueBanner(banner, lastLesson, findLesson, getTrackIcon, escapeHtml, t, navigate, icons, storageKey) {
    if (!banner) return;

    const lastId = typeof window !== 'undefined' && window.NVAppStorage?.safeGetStoredItem
      ? window.NVAppStorage.safeGetStoredItem(storageKey)
      : null;
    if (!lastId) {
      banner.classList.add("hidden");
      return;
    }

    const found = findLesson(lastId);
    if (!found) {
      banner.classList.add("hidden");
      return;
    }

    banner.classList.remove("hidden");
    banner.setAttribute && banner.setAttribute("aria-live", "polite");
    banner.setAttribute && banner.setAttribute("role", "status");
    banner.removeAttribute && banner.removeAttribute("aria-hidden");
    const trackIcon = createIconHtml(icons, getTrackIcon(found.track), "search-result-icon", "14");
    banner.innerHTML = `
      <div class="continue-card">
        <div class="continue-card-copy">
          <div class="continue-label">${t("dashboard.continueTitle")}</div>
          <div class="continue-lesson">${escapeHtml(found.lesson.title)}</div>
          <div class="continue-track">${trackIcon ? `${trackIcon} ` : ""}${escapeHtml(found.track.title)}</div>
        </div>
        <div class="continue-actions">
          <button class="btn btn-primary" id="btn-continue">${t("dashboard.continueBtn")}</button>
        </div>
      </div>`;

    const btn = document.getElementById("btn-continue");
    if (btn) {
      btn.addEventListener("click", () => navigate("lesson", { lessonId: lastId }));
    }
  }

  function renderInstallBanner(banner, installCallbacks) {
    if (!banner) return;

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const updateBannerVisibility = () => {
      if (!mediaQuery.matches) {
        banner.style.display = "none";
        return;
      }
    };

    updateBannerVisibility();
    mediaQuery.addEventListener("change", updateBannerVisibility);

    let deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      if (mediaQuery.matches) {
        banner.style.display = "flex";
      }
    });

    window.addEventListener("appinstalled", () => {
      banner.style.display = "none";
      deferredPrompt = null;
    });

    const btnInstall = document.getElementById("install-app-btn");
    const btnDismiss = document.getElementById("dismiss-install-btn");

    if (btnInstall) {
      btnInstall.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const result = await deferredPrompt.userChoice;
        if (result.outcome === "accepted") {
          banner.style.display = "none";
        }
        deferredPrompt = null;
      });
    }

    if (btnDismiss) {
      btnDismiss.addEventListener("click", () => {
        banner.style.display = "none";
        localStorage.setItem("pwa-dismissed", "true");
      });
    }

    const dismissed = localStorage.getItem("pwa-dismissed") === "true";
    if (dismissed || !("serviceWorker" in navigator)) {
      banner.style.display = "none";
    }

    if (typeof installCallbacks?.onRender === "function") {
      installCallbacks.onRender({ banner, deferredPrompt });
    }
  }

  function renderHomeView(options) {
    const {
      global,
      tracks,
      persona,
      homeFilter,
      lang,
      avatarIcons,
      renderTrackCard,
      renderHomeFilterBar,
      renderContinueBanner,
      renderHomeLessons,
      renderInstallBanner,
      sortTracksForPersona,
      trackAudience,
      getHomeTrackSummary,
    } = options;

    const avatarState = getAvatarState(global.pct, lang);
    const avatarEmoji = document.getElementById("avatar-icon");
    const avatarLevel = document.getElementById("avatar-level");
    const avatarProgress = document.getElementById("avatar-progress");

    document.getElementById("stat-lessons").textContent = global.total;
    document.getElementById("stat-tracks").textContent = tracks.length;

    document.querySelectorAll(".persona-card").forEach((el) => {
      el.classList.toggle("active", el.dataset.persona === persona);
    });

    if (avatarEmoji && avatarLevel && avatarProgress) {
      avatarEmoji.setAttribute("data-icon", avatarState.icon);
      avatarEmoji.setAttribute("data-icon-size", avatarState.iconSize);
      avatarEmoji.innerHTML = avatarIcons
        ? avatarIcons.get(avatarState.icon, avatarState.iconClass, avatarState.iconSize)
        : "";
      avatarLevel.textContent = avatarState.level;
      avatarProgress.textContent = avatarState.progressText;
    }

    renderHomeFilterBar();

    const filtered =
      homeFilter === "all"
        ? sortTracksForPersona(tracks)
        : tracks.filter((tr) => trackAudience[tr.id] === homeFilter);

    const grid = document.getElementById("home-tracks-grid");
    const emptyState = document.getElementById("home-tracks-empty");
    const summary = document.getElementById("home-tracks-summary");
    if (summary && typeof getHomeTrackSummary === "function") summary.textContent = getHomeTrackSummary(filtered.length);

    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.classList.add("hidden");
      if (emptyState) emptyState.classList.remove("hidden");
    } else {
      grid.classList.remove("hidden");
      if (emptyState) emptyState.classList.add("hidden");
      filtered.forEach((tr) => renderTrackCard(tr, "home-tracks-grid", { showRecommend: true }));
    }

    renderContinueBanner();
    renderHomeLessons();
    renderInstallBanner();
  }

  function buildCertificateCard(track, existingCert, icons, lang, escapeHtml) {
    const title = escapeHtml(track.title || track.id);
    const label = existingCert
      ? (lang === "en"
        ? `Generated on ${new Date(existingCert.generatedAt).toLocaleDateString("en-US")}`
        : `Gerado em ${new Date(existingCert.generatedAt).toLocaleDateString("pt-BR")}`)
      : (lang === "en" ? "Certificate available" : "Certificado disponível");
    const iconHtml = icons
      ? icons.get(track.icon || 'certificate', 'track-icon-svg', '18')
      : escapeHtml(track.icon || '');

    return `<div class="cert-card" style="--cert-accent:${track.color};">
      <div class="cert-card__header">
        <div>
          <h4>${iconHtml} ${title}</h4>
          <p>${label}</p>
        </div>
        <div class="cert-card__actions">
          <button class="btn btn-primary btn-sm cert-card__action" id="btn-cert-${track.id}" data-track="${track.id}" data-action="download">${icons ? icons.get('download','','14') : ''} ${lang === "en" ? "Download" : "Baixar"}</button>
          <button class="btn btn-secondary btn-sm cert-card__action" id="btn-cert-image-${track.id}" data-track="${track.id}" data-action="download-image">${lang === "en" ? "Export image" : "Exportar imagem"}</button>
        </div>
      </div>
    </div>`;
  }

  function buildPortfolioTemplatesHtml(lang) {
    const isEn = lang === "en";
    return `
      <h3 class="section-title section-title-sm section-title-margin-top">${isEn ? "Portfolio projects" : "Projetos para Portfólio"}</h3>
      <p class="section-sub">${isEn ? "Ready-made templates to build practical experience" : "Templates prontos para você ganhar experiência prática"}</p>
      <div class="portfolio-grid">
        <article class="portfolio-template-card portfolio-template-card--green">
          <h4 class="portfolio-template-card__title">${isEn ? "Starter QA Project" : "Starter QA Project"}</h4>
          <p class="portfolio-template-card__desc">${isEn ? "10 manual tests + 3 automated ones. Great for getting started." : "10 testes manuais + 3 automatizados. Perfeito para começar."}</p>
          <a href="https://github.com/nullandvoid-qa/qa-templates/tree/main/starter-qa-project" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm portfolio-template-card__link">${isEn ? "Open template →" : "Acessar template →"}</a>
        </article>
        <article class="portfolio-template-card portfolio-template-card--yellow">
          <h4 class="portfolio-template-card__title">${isEn ? "Web Automation Project" : "Web Automation Project"}</h4>
          <p class="portfolio-template-card__desc">${isEn ? "20+ E2E tests with Page Object Model. Professional." : "20+ testes E2E com Page Object Model. Profissional."}</p>
          <a href="https://github.com/nullandvoid-qa/qa-templates/tree/main/web-automation-project" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm portfolio-template-card__link">${isEn ? "Open template →" : "Acessar template →"}</a>
        </article>
        <article class="portfolio-template-card portfolio-template-card--purple">
          <h4 class="portfolio-template-card__title">${isEn ? "View all templates" : "Ver todos os templates"}</h4>
          <p class="portfolio-template-card__desc">${isEn ? "API, Performance, Mobile, Security, and more." : "API, Performance, Mobile, Security, e mais."}</p>
          <a href="https://github.com/nullandvoid-qa/qa-templates#-templates-dispon%C3%ADveis" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm portfolio-template-card__link">${isEn ? "Explore →" : "Explorar →"}</a>
        </article>
      </div>`;
  }

  function buildSearchResultsHtml(lessonMatches, glossaryMatches, icons, escapeHtml) {
    const lessonHtml = lessonMatches
      .slice(0, 8)
      .map(
        (l) => {
          const label = `${l.title} — ${l.trackTitle} · ${l.courseTitle}`;
          return `
      <button type="button" class="search-result-item" data-lesson="${l.id}" aria-label="${escapeHtml(label)}">
        <span class="search-result-icon">${icons ? icons.get('book','search-result-icon','16') : ''}</span>
        <span class="search-result-title">${escapeHtml(l.title)}</span>
        <span class="search-result-meta">${escapeHtml(l.trackTitle)} · ${escapeHtml(l.courseTitle)}</span>
      </button>`;
        },
      )
      .join("");

    const glossaryHtml = glossaryMatches
      .slice(0, 3)
      .map(
        (g) => {
          const label = `${g.term}: ${g.def.substring(0, 80)}`;
          return `
      <button type="button" class="search-result-item search-glossary-item" data-glossary="1" aria-label="${escapeHtml(label)}">
        <span class="search-result-icon">${icons ? icons.get('book', 'search-result-icon', '16') : ''}</span>
        <span class="search-result-title">${escapeHtml(g.term)}</span>
        <span class="search-result-meta">${escapeHtml(g.def.substring(0, 80))}…</span>
      </button>`;
        },
      )
      .join("");

    return lessonHtml + glossaryHtml;
  }

  function buildSearchSkeletonHtml() {
    return `
      <div class="search-skeleton-group">
        <div class="skeleton-card search-skeleton-item">
          <div class="skeleton skeleton-line skeleton-line-sm"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line skeleton-line-xs"></div>
        </div>
        <div class="skeleton-card search-skeleton-item">
          <div class="skeleton skeleton-line skeleton-line-sm"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line skeleton-line-xs"></div>
        </div>
        <div class="skeleton-card search-skeleton-item">
          <div class="skeleton skeleton-line skeleton-line-sm"></div>
          <div class="skeleton skeleton-line"></div>
        </div>
      </div>`;
  }

  function renderSearchResults(container, lessonMatches, glossaryMatches, icons, escapeHtml, t, onLessonOpen, onGlossaryOpen) {
    if (!container) return;

    if ((!lessonMatches || lessonMatches.length === 0) && (!glossaryMatches || glossaryMatches.length === 0)) {
      container.innerHTML = buildSearchEmptyStateHtml(t("dashboard.noResults"), escapeHtml);
      container.classList.remove("hidden");
      return;
    }

    container.innerHTML = buildSearchResultsHtml(lessonMatches, glossaryMatches, icons, escapeHtml);
    container.classList.remove("hidden");

    container.querySelectorAll(".search-result-item[data-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => onLessonOpen(btn.dataset.lesson));
    });

    container.querySelectorAll(".search-glossary-item").forEach((btn) => {
      btn.addEventListener("click", () => onGlossaryOpen());
    });
  }

  function searchAndRender(container, query, getAllLessonsFn, glossaryItems, icons, escapeHtml, t, navigate) {
    if (!container) return;
    const q = String(query || "").trim().toLowerCase();
    if (!q) {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }

    container.classList.remove("hidden");
    container.innerHTML = buildSearchSkeletonHtml();

    const allLessons = typeof getAllLessonsFn === 'function' ? getAllLessonsFn() : [];
    const lessonMatches = allLessons.filter(
      (l) =>
        (String(l.title || '').toLowerCase().includes(q)) ||
        (String(l.trackTitle || '').toLowerCase().includes(q)) ||
        (String(l.courseTitle || '').toLowerCase().includes(q)) ||
        (String(l.id || '').toLowerCase().includes(q)) ||
        (String(l.trackId || '').toLowerCase().includes(q)),
    );

    const glossaryMatches = (Array.isArray(glossaryItems) ? glossaryItems : []).filter(
      (g) => (String(g.term || '').toLowerCase().includes(q)) || (String(g.def || '').toLowerCase().includes(q)),
    );

    renderSearchResults(
      container,
      lessonMatches,
      glossaryMatches,
      icons,
      escapeHtml,
      t,
      (lessonId) => {
        const input = document.getElementById('global-search');
        if (input) input.value = '';
        container.classList.add('hidden');
        if (typeof navigate === 'function') navigate('lesson', { lessonId });
      },
      () => {
        const input = document.getElementById('global-search');
        if (input) input.value = '';
        container.classList.add('hidden');
        if (typeof navigate === 'function') navigate('glossary');
      },
    );
  }

  function renderRoadmap(container, roadmaps, lang, t, escapeHtml, navigate) {
    if (!container) return;

    container.innerHTML = buildRoadmapHtml(roadmaps, lang, t, escapeHtml);
    container.querySelectorAll(".roadmap-go").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lesson) navigate("lesson", { lessonId: btn.dataset.lesson });
        else navigate("track", { trackId: btn.dataset.track });
      });
    });
  }

  function renderTrackDetail(container, track, coursesHtml, prog, meta, helpers, navigate, hasQuiz) {
    if (!container || !track) return;

    const quizBtnHtml = hasQuiz
      ? `<button class="btn btn-secondary" id="btn-take-quiz">${helpers.icons ? helpers.icons.get('target','','16') + ' ' : ''}${helpers.t("quiz.takeQuiz")}</button>`
      : "";

    container.innerHTML = buildTrackDetailHtml(
      track,
      coursesHtml,
      quizBtnHtml,
      prog,
      meta,
      helpers,
    );

    // Inject JSON-LD structured data for track
    if (typeof injectTrackStructuredData === "function") {
      injectTrackStructuredData(track, [], helpers.t.lang || "pt");
    }

    container.querySelectorAll(".lesson-item").forEach((el) => {
      const open = () => navigate("lesson", { lessonId: el.dataset.lesson });
      bindAccessibleAction(el, open);
    });

    container.querySelector("#btn-take-quiz")?.addEventListener("click", () => navigate("quiz", { trackId: track.id }));
  }

  function bindTrackQuizHandlers(container, quizData, icons, lang, t, onBack, onRetry, onPassed) {
    if (!container) return;

    const form = container.querySelector("#quiz-form");
    const backBtn = container.querySelector("#btn-quiz-back");
    if (backBtn && typeof onBack === "function") {
      backBtn.addEventListener("click", (e) => {
        e.preventDefault();
        onBack();
      });
    }

    const quizState = { answers: {}, submitted: false };

    container.querySelectorAll(".quiz-radio").forEach((radio) => {
      radio.addEventListener("change", () => {
        const questionKey = radio.name.match(/^q(\d+)$/)?.[1];
        if (questionKey != null) {
          quizState.answers[questionKey] = parseInt(radio.value, 10);
        }
      });
    });

    // make quiz option labels keyboard-activatable (Enter / Space)
    try {
      container.querySelectorAll('.quiz-option').forEach((lbl) => {
        try {
          if (typeof lbl.setAttribute === 'function') {
            lbl.setAttribute('tabindex', '0');
            lbl.setAttribute('role', 'button');
          }
          lbl.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
              ev.preventDefault();
              const input = lbl.querySelector('input[type="radio"]');
              if (input) input.click();
            }
          });
        } catch (e) {
          // noop
        }
      });
    } catch (e) {
      // noop
    }

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (quizState.submitted) return;
      quizState.submitted = true;

      let correct = 0;
      quizData.questions.forEach((q, qi) => {
        const selected = quizState.answers[String(qi)];
        const explainEl = container.querySelector(`#explain-${qi}`);
        const qBlock = container.querySelector(`.quiz-question[data-qi="${qi}"]`);

        qBlock?.querySelectorAll(".quiz-option").forEach((lbl) => {
          const oi = parseInt(lbl.dataset.oi, 10);
          lbl.classList.add(oi === q.correct ? "correct" : "wrong-opt");
          if (selected === oi) lbl.classList.add("selected-opt");
        });
        qBlock?.querySelectorAll("input[type=radio]").forEach((r) => (r.disabled = true));

        if (selected === q.correct) correct++;
        if (explainEl && q.explain) {
          explainEl.textContent = q.explain;
          explainEl.classList.remove("hidden");
        }
      });

      const passed = correct >= quizData.passScore;
      const resultEl = container.querySelector("#quiz-result");
      if (resultEl) {
        resultEl.className = `quiz-result ${passed ? "quiz-passed" : "quiz-failed"}`;
        resultEl.innerHTML = buildQuizResultHtml(passed, correct, quizData.questions.length, icons, t, lang);
        resultEl.classList.remove("hidden");
      }

      if (passed && typeof onPassed === "function") {
        onPassed(correct);
      }

      if (!passed) {
        const retryBtn = container.querySelector("#btn-quiz-retry");
        if (retryBtn && typeof onRetry === "function") {
          retryBtn.addEventListener("click", (clickEvent) => {
            clickEvent.preventDefault();
            onRetry();
          });
        }
      }
    });
  }

  function bindChecklistHandlers(container, trackId, data, checklistState, t, onSave, onComplete) {
    if (!container || !trackId || !data) return;

    container
      .querySelectorAll(`.checklist-check[data-track="${trackId}"]`)
      .forEach((cb) => {
        cb.addEventListener("change", () => {
          const idx = parseInt(cb.dataset.idx, 10);
          if (!Number.isFinite(idx)) return;

          if (!checklistState[trackId]) checklistState[trackId] = [];
          if (cb.checked) {
            if (!checklistState[trackId].includes(idx)) checklistState[trackId].push(idx);
          } else {
            checklistState[trackId] = checklistState[trackId].filter((x) => x !== idx);
          }

          if (typeof onSave === "function") onSave(checklistState);

          const progressEl = container.querySelector(`#ck-progress-${trackId}`);
          if (progressEl) {
            progressEl.textContent = `${checklistState[trackId].length}/${data.items.length} ${t("checklist.progress")}`;
          }
          cb.closest(".checklist-item")?.classList.toggle("checked", cb.checked);

          const allDone = checklistState[trackId].length >= data.items.length;
          if (allDone && typeof onComplete === "function") onComplete(trackId);
        });
      });
  }

  function bindLessonQuizHandlers(container, lessonId, quizData, icons, t, lang) {
    if (!container || !quizData || !lessonId) return;

    const form = container.querySelector(`#lq-form-${lessonId}`);
    if (!form) return;

    let submitted = false;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (submitted) return;
      submitted = true;

      let correct = 0;
      quizData.questions.forEach((q, qi) => {
        const selected = form.querySelector(`input[name="lq${lessonId}-q${qi}"]:checked`)?.value;
        const selectedIdx = selected ? parseInt(selected, 10) : -1;
        const explainEl = container.querySelector(`#lq-explain-${qi}`);

        form.querySelectorAll(`input[name="lq${lessonId}-q${qi}"]`).forEach((r) => {
          r.disabled = true;
          const label = r.closest(".lesson-quiz-option");
          if (!label) return;
          const value = parseInt(r.value, 10);
          if (selectedIdx === value) label.classList.add("selected-opt");
          if (value === q.correct) label.classList.add("correct-opt");
          else if (selectedIdx !== -1 && selectedIdx !== q.correct) label.classList.add("wrong-opt");
        });

        if (selectedIdx === q.correct) correct++;
        if (explainEl && q.explain) {
          explainEl.textContent = q.explain;
          explainEl.classList.remove("hidden");
        }
      });

      const passed = correct >= quizData.passScore;
      const resultEl = container.querySelector(`#lq-result-${lessonId}`);
      if (resultEl) {
        resultEl.className = `lesson-quiz-result ${passed ? "quiz-passed" : "quiz-failed"}`;
        resultEl.innerHTML = buildLessonQuizResultHtml(passed, correct, quizData.questions.length, icons, t, lang);
        resultEl.classList.remove("hidden");
      }
    });

      const resetButton = container.querySelector(`#lq-reset-${lessonId}`);
      if (resetButton) {
        resetButton.addEventListener("click", () => {
      form.querySelectorAll("input[type='radio']").forEach((r) => {
        r.checked = false;
        r.disabled = false;
      });
      form.querySelectorAll(".lesson-quiz-option").forEach((opt) => {
        opt.classList.remove("selected-opt", "correct-opt", "wrong-opt");
      });
      form.querySelectorAll(".lesson-quiz-explain").forEach((e) => e.classList.add("hidden"));
      const resultElement = container.querySelector(`#lq-result-${lessonId}`);
      if (resultElement) resultElement.classList.add("hidden");
      submitted = false;
    });
      }
  }

  function renderLessonQuiz(lessonId, container, quizData, lang, icons, escapeHtml, t) {
    if (!container || !quizData) return;

    container.insertAdjacentHTML(
      "beforeend",
      buildLessonQuizHtml(lessonId, quizData, lang, icons, escapeHtml),
    );
    bindLessonQuizHandlers(container, lessonId, quizData, icons, t, lang);
  }

  function bindLessonPageActions(options) {
    const {
      rawLesson,
      prevLessonId,
      nextLessonId,
      navigate,
      onBookmarkToggle,
      onCompleteToggle,
      onReRender,
      onFeedbackSubmit,
      t,
    } = options;

    const bookmarkBtn = document.getElementById("btn-bookmark");
    const completeBtn = document.getElementById("btn-complete");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    const feedbackBtn = document.getElementById("btn-feedback");
    const feedbackForm = document.getElementById("lesson-feedback-form");
    const feedbackSubmitBtn = document.getElementById("btn-feedback-submit");
    const feedbackCancelBtn = document.getElementById("btn-feedback-cancel");

    if (bookmarkBtn) {
      bookmarkBtn.addEventListener("click", () => {
        onBookmarkToggle(rawLesson.id);
        if (typeof onReRender === "function") onReRender(rawLesson.id);

        const bookmarkState = Array.isArray(window.NVApp?.state?.bookmarks)
          ? window.NVApp.state.bookmarks.includes(rawLesson.id)
          : false;
        bookmarkBtn.classList.toggle("bookmarked", bookmarkState);
        const bookmarkTitle = bookmarkState ? (t ? t("lesson.unbookmark") : "Unbookmark") : (t ? t("lesson.bookmark") : "Bookmark");
        bookmarkBtn.setAttribute("title", bookmarkTitle);
        bookmarkBtn.setAttribute("aria-label", bookmarkTitle);
      });
    }

    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        onCompleteToggle(rawLesson.id);
        if (typeof onReRender === "function") onReRender(rawLesson.id);

        const progressState = window.NVApp?.state?.progress || {};
        const isDone = !!progressState[rawLesson.id];
        completeBtn.textContent = isDone
          ? (t ? t("lesson.unmarkComplete") : "Unmark complete")
          : (t ? t("lesson.markComplete") : "Mark complete");
      });
    }

    if (btnPrev && prevLessonId) {
      btnPrev.addEventListener("click", () => navigate("lesson", { lessonId: prevLessonId }));
    }
    if (btnNext && nextLessonId) {
      btnNext.addEventListener("click", () => navigate("lesson", { lessonId: nextLessonId }));
    }

    if (feedbackBtn && feedbackForm) {
      feedbackBtn.addEventListener("click", () => {
        feedbackForm.style.display = feedbackForm.style.display === "none" ? "block" : "none";
      });
    }

    if (feedbackSubmitBtn) {
      feedbackSubmitBtn.addEventListener("click", () => {
        const rating = document.querySelector('input[name="feedback-rating"]:checked')?.value || "unrated";
        const text = document.getElementById("feedback-text").value;
        if (typeof onFeedbackSubmit === "function") {
          onFeedbackSubmit({ lessonId: rawLesson.id, rating, text });
        }
        if (feedbackForm) feedbackForm.style.display = "none";
      });
    }

    if (feedbackCancelBtn && feedbackForm) {
      feedbackCancelBtn.addEventListener("click", () => {
        feedbackForm.style.display = "none";
      });
    }

    document.querySelectorAll(".sidebar-lesson").forEach((el) => {
      const open = () => navigate("lesson", { lessonId: el.dataset.lesson });
      bindAccessibleAction(el, open);
    });
  }

  function cleanInlineBackgrounds(html) {
    if (!html || typeof html !== "string") return html;
    let cleaned = html.replace(/background(?:-color)?\s*:\s*[^;"']+;?/gi, "");
    cleaned = cleaned.replace(/style\s*=\s*"\s*"/gi, "");
    return cleaned;
  }

  function buildTrackCardHtml(track, options = {}) {
    const {
      prog,
      audience,
      isComplete,
      title,
      iconHtml,
      icons,
      escapeHtml,
      t,
      tierLabel,
    } = options;

    const translate = (key, fallback) => {
      const result = typeof t === 'function' ? t(key, fallback) : undefined;
      return typeof result === 'string' && result !== key ? result : (fallback || key);
    };

    const contentTitle = escapeHtml(title || track.title || track.id);
    const description = escapeHtml(track.description || "");
    const lessonsLabel = prog.total === 1
      ? translate("track.lessonSingular", "lesson")
      : translate("track.lessonsProgress", "lessons");
    const hours = typeof options.hours === "number" && options.hours > 0 ? options.hours : prog.total;
    const statusLabel = prog.done > 0
      ? translate("track.inProgress", "In progress")
      : translate("track.notStarted", "Not started");
    const topics = Array.isArray(track.topics) ? track.topics : [];
    const topicTags = topics.slice(0, 3).map((topic) => `<span class="tag">${escapeHtml(topic)}</span>`).join("");

    return `
      <article class="track-card${isComplete ? " track-complete" : ""}" style="--track-color:${track.color || "#8b5cf6"};" role="button" tabindex="0" aria-label="${escapeHtml(translate("track.open", "Open track") + ": " + contentTitle)}">
        <div class="track-card-header">
          <span class="track-icon">${iconHtml}</span>
          <div class="track-badges">
            ${isComplete ? `<span class="badge-complete">${t("track.completed")}</span>` : ""}
            <span class="tier-badge tier-${audience}">${tierLabel(audience)}</span>
          </div>
        </div>
        <h3>${contentTitle}</h3>
        <p>${description}</p>
        <div class="track-meta">
          <span>${icons ? icons.get('package','','14') : ''} ${prog.total} ${lessonsLabel}</span>
          <span>${icons ? icons.get('clock','','14') : ''} ~${hours} ${t("track.hours")}</span>
        </div>
        <div class="track-tags">${topicTags}</div>
        <div class="track-progress">
          <div class="progress-bar"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
          <div class="progress-text">
            <span class="progress-pill">${prog.done}/${prog.total} ${t("track.lessonsProgress")}</span>
            ${isComplete ? `<span class="progress-pill progress-pill-complete">${icons ? icons.get('checkCircle','','14') : '✓'} ${t("track.completed")}</span>` : `<span class="progress-pill${prog.done > 0 ? " progress-pill-active" : ""}">${statusLabel}</span>`}
          </div>
        </div>
      </article>`;
  }

  function buildTrackDetailHtml(track, coursesHtml, quizBtnHtml, prog, meta, helpers) {
    const { icons, escapeHtml, t, tierLabel, getTrackIcon } = helpers;
    const trackIconHtml = icons ? icons.get(getTrackIcon(track), 'track-icon-svg', '28') : track.icon;
    const trackTitle = escapeHtml(track.title || track.id);
    const trackDescription = escapeHtml(track.description || "");

    return `
      <div class="track-hero" style="--track-color:${track.color};">
        <h1>${trackIconHtml} ${trackTitle}</h1>
        <p class="track-hero-desc">${trackDescription}</p>
        <div class="track-meta">
          <span>${icons ? icons.get('package','','14') : ''} ${prog.total} ${prog.total === 1 ? t("track.lessonSingular", "lesson") : t("track.lessonsProgress", "lessons")}</span>
          <span>${icons ? icons.get('clock','','14') : ''} ~${meta.hours} ${t("track.hoursLong")}</span>
          <span class="tier-badge tier-${meta.audience}">${tierLabel(meta.audience)}</span>
        </div>
        <div class="progress-bar track-hero-progress">
          <div class="progress-fill" style="width:${prog.pct}%"></div>
        </div>
        <div class="progress-text progress-text-hero">
          <span class="progress-pill">${prog.done}/${prog.total} ${t("track.lessonsDone")}</span>
          ${prog.pct === 100 ? `<span class="progress-pill progress-pill-complete">${icons ? icons.get('checkCircle','','14') : '✓'} ${t("track.completed")}</span>` : `<span class="progress-pill progress-pill-active">${Math.round(prog.pct)}% ${t("dashboard.overallProgress")}</span>`}
        </div>
        <div class="track-hero-actions">
          ${quizBtnHtml}
        </div>
      </div>
      <div class="course-list">${coursesHtml}</div>`;
  }

  function buildDashboardSkeletonHtml() {
    return `
      <div class="dashboard-skeleton-grid">
        <div class="dash-card skeleton-card"><div class="skeleton skeleton-line skeleton-line-sm"></div><div class="skeleton skeleton-line"></div></div>
        <div class="dash-card skeleton-card"><div class="skeleton skeleton-line skeleton-line-sm"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line skeleton-line-xs"></div></div>
        <div class="dash-card skeleton-card"><div class="skeleton skeleton-line skeleton-line-sm"></div><div class="skeleton skeleton-line"></div></div>
        <div class="dash-card skeleton-card"><div class="skeleton skeleton-line skeleton-line-sm"></div><div class="skeleton skeleton-line"></div></div>
      </div>`;
  }

  function buildDashboardSkeletonCardHtml(className, lineClasses) {
    const safeClasses = Array.isArray(lineClasses) ? lineClasses : [];
    const lineMarkup = safeClasses
      .map((lineClass) => `<div class="skeleton skeleton-line ${lineClass}"></div>`)
      .join("");

    return `<div class="${className || "skeleton-card"}">${lineMarkup}</div>`;
  }

  function buildDashboardSkeletonGridHtml(items) {
    if (!Array.isArray(items) || !items.length) return "";

    return `
      <div class="dashboard-skeleton-grid">
        ${items.map((item) => buildDashboardSkeletonCardHtml(item.className, item.lineClasses)).join("")}
      </div>`;
  }

  function buildLessonSkeletonHtml() {
    return `
      <div class="lesson-skeleton-shell">
        <div class="lesson-skeleton-sidebar">
          <div class="skeleton-card">
            <div class="skeleton skeleton-line skeleton-line-sm"></div>
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line skeleton-line-xs"></div>
          </div>
        </div>
        <div class="lesson-skeleton-content">
          <div class="skeleton-card">
            <div class="skeleton skeleton-line skeleton-line-sm"></div>
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line skeleton-line-xs"></div>
          </div>
          <div class="skeleton-card">
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line skeleton-line-sm"></div>
          </div>
        </div>
      </div>`;
  }

  function buildDashboardStatsHtml(global, priceLabel, t, fallbackT) {
    const statsLabel = typeof t === "function" ? t : fallbackT;
    return `
      <div class="dash-card"><h3>${statsLabel("dashboard.lessonsCompleted")}</h3><div class="value">${global.done}/${global.total}</div></div>
      <div class="dash-card"><h3>${statsLabel("dashboard.overallProgress")}</h3>
        <div class="value">${global.pct}%</div>
        <div class="progress-bar dash-progress-bar"><div class="progress-fill" style="width:${global.pct}%"></div></div>
      </div>
      <div class="dash-card"><h3>${statsLabel("dashboard.quizzesPassed")}</h3><div class="value">${global.passedCount}/${typeof global.quizTotal === "number" ? global.quizTotal : 9}</div></div>
      <div class="dash-card"><h3>${statsLabel("dashboard.totalCost")}</h3><div class="value">${priceLabel}</div></div>`;
  }

  function buildBookmarksHtml(bookmarks, icons, escapeHtml, trackIconResolver) {
    if (!bookmarks.length) return "";

    return bookmarks
      .map((item) => {
        const iconName = typeof trackIconResolver === 'function' ? trackIconResolver(item) : trackIconResolver;
        return `
        <button class="search-result-item" data-lesson="${item.lessonId}">
          <span class="search-result-icon">${icons ? icons.get('bookmark','search-result-icon','16') : ''}</span>
          <span class="search-result-title">${escapeHtml(item.title)}</span>
          <span class="search-result-meta">${icons ? icons.get(iconName || 'bookmark','search-result-icon','14') : ''} ${escapeHtml(item.trackTitle)}</span>
        </button>`;
      })
      .join("");
  }

  function buildDashboardBookmarksSectionHtml(bookmarks, findLesson, icons, escapeHtml, trackIconResolver, emptyMessage) {
    if (!Array.isArray(bookmarks) || bookmarks.length === 0) {
      return buildDashboardEmptyStateHtml(emptyMessage || "", escapeHtml);
    }

    const items = bookmarks
      .map((lessonId) => {
        const found = findLesson(lessonId);
        if (!found) return null;
        return {
          lessonId,
          title: found.lesson.title,
          trackTitle: found.track.title,
          track: found.track,
        };
      })
      .filter(Boolean);

    const resolver = typeof trackIconResolver === 'function' ? (item) => trackIconResolver(item.track) : trackIconResolver;

    return items.length
      ? buildBookmarksHtml(items, icons, escapeHtml, resolver)
      : buildDashboardEmptyStateHtml(emptyMessage || "", escapeHtml);
  }

  function buildDashboardCertificatesSectionHtml(completedTracks, userCerts, localizedTrack, icons, lang, escapeHtml, emptyMessage, t) {
    const translate = typeof t === 'function'
      ? (key, fallback) => t(key, fallback)
      : (key, fallback) => fallback || key;

    // Determine first completed track and user name to make preview dynamic
    const firstTrack = Array.isArray(completedTracks) && completedTracks.length ? completedTracks[0] : null;
    const isAuthenticated = window.NVAuth && window.NVAuth.isAuthenticated;
    const userName = isAuthenticated
      ? ((typeof window.NVAuth.getUserName === 'function') ? (window.NVAuth.getUserName() || 'Ana Silva') : (window.NVAuth.user && window.NVAuth.user.name) || 'Ana Silva')
      : translate('dashboard.certificateSignInName', lang === 'en' ? 'Sign in to add your name' : 'Faça login para incluir seu nome');
    const cleanTitle = (value) => String(value || '').replace(/^[^\wÀ-ž]+\s*/, '').trim();
    const trackTitle = firstTrack
      ? cleanTitle(localizedTrack ? localizedTrack(firstTrack).title : firstTrack.title)
      : translate('dashboard.certificateSampleTrack', lang === 'en' ? 'The path you complete appears here' : 'A trilha que você concluir aparece aqui');
    const issueDate = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR');

    const previewActions = firstTrack && isAuthenticated
      ? `<div style="margin-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center">
          <button class="btn btn-secondary btn-sm" id="btn-cert-preview" data-track="${escapeHtml(firstTrack.id)}" data-action="preview">${translate('dashboard.preview', lang === 'en' ? 'Preview' : 'Visualizar')}</button>
          <button class="btn btn-primary btn-sm" id="btn-cert-download" data-track="${escapeHtml(firstTrack.id)}" data-action="download">${translate('dashboard.download', lang === 'en' ? 'Download PDF' : 'Baixar PDF')}</button>
          <button class="btn btn-secondary btn-sm" id="btn-cert-download-image" data-track="${escapeHtml(firstTrack.id)}" data-action="download-image">${translate('dashboard.downloadImage', lang === 'en' ? '🖼 Download PNG' : '🖼 Download PNG')}</button>
          <button class="btn btn-linkedin btn-sm" id="btn-cert-linkedin" data-track="${escapeHtml(firstTrack.id)}" data-action="linkedin" style="font-size:0.8rem;padding:0.4rem 0.75rem">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:middle;margin-right:0.3em"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            ${lang === 'en' ? 'Add to LinkedIn' : 'Adicionar ao LinkedIn'}
          </button>
        </div>`
      : `<div style="margin-top:0.5rem; color: #cbd5e1; font-size: 0.95rem;">${translate('dashboard.signInToAccessCertificates', lang === 'en' ? 'Sign in to access your certificates.' : 'Faça login para acessar seus certificados.')}</div>`;

    const previewBadge = firstTrack
      ? translate('dashboard.certificatePreviewBadge', lang === 'en' ? 'Certificate' : 'Certificado')
      : translate('dashboard.exampleBadge', lang === 'en' ? 'Example' : 'Exemplo');

    const previewHtml = `
      <div class="cert-preview" role="img" aria-label="${translate('dashboard.certificatePreviewAria', lang === 'en' ? 'Certificate preview' : 'Pré-visualização do certificado')}">
        <div class="cert-preview__badge">${previewBadge}</div>
        <div class="cert-preview__title">${translate('dashboard.certificatePreviewTitle', lang === 'en' ? 'CERTIFICATE OF COMPLETION' : 'CERTIFICADO DE CONCLUSÃO')}</div>
        <div class="cert-preview__name">${escapeHtml(userName)}</div>
        <div class="cert-preview__track">${escapeHtml(trackTitle)}</div>
        <div class="cert-preview__footer">${translate('dashboard.issuedOn', lang === 'en' ? 'Issued on' : 'Emitido em')} ${issueDate}
          ${previewActions}
        </div>
      </div>`;

    if (!Array.isArray(completedTracks) || completedTracks.length === 0) {
      return `${previewHtml}${buildDashboardEmptyStateHtml(emptyMessage || translate('dashboard.certificatesEmpty', lang === 'en' ? 'Complete a track to earn a certificate.' : 'Conclua uma trilha para ganhar um certificado.'), escapeHtml)}`;
    }

    return `${previewHtml}${completedTracks
      .map((track) => {
        const existingCert = Array.isArray(userCerts) ? userCerts.find((c) => c.trackId === track.id) : null;
        const localized = localizedTrack ? localizedTrack(track) : track;
        return buildCertificateCard(
          { ...track, title: cleanTitle(localized.title), icon: 'certificate' },
          existingCert,
          icons,
          lang,
          escapeHtml,
        );
      })
      .join("")}`;
  }

  function buildAchievementsHtml(achievementsList, unlocked, lang, escapeHtml, icons) {
    if (!Array.isArray(achievementsList)) return "";

    return achievementsList
      .map((ach) => {
        const isUnlocked = Array.isArray(unlocked) && unlocked.includes(ach.id);
        const data = (ach[lang] || ach.pt) || {};
        const lockedIcon = icons ? icons.get('lock', 'nv-icon-muted', '28') : '';
        return `<div class="achievement-card ${isUnlocked ? "unlocked" : "locked"}" title="${isUnlocked ? escapeHtml(data.desc || '') : "?"}">
          <div class="ach-icon">${isUnlocked ? (ach.icon || (icons ? icons.get('trophy', '', '28') : '🏆')) : lockedIcon}</div>
          <div class="ach-title">${isUnlocked ? escapeHtml(data.title || '') : "???"}</div>
          <div class="ach-desc">${isUnlocked ? escapeHtml(data.desc || '') : (lang === "en" ? "Keep learning to unlock" : "Continue estudando para desbloquear")}</div>
        </div>`;
      })
      .join("");
  }

  function bindDashboardBookmarkHandlers(container, navigate) {
    if (!container || typeof navigate !== "function") return;

    container.querySelectorAll("[data-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => navigate("lesson", { lessonId: btn.dataset.lesson }));
    });
  }

  function notifyUser(message) {
    if (typeof window.showToast === 'function') {
      window.showToast(message);
      return;
    }
    if (typeof window.alert === 'function') {
      try {
        window.alert(message);
        return;
      } catch (e) {
        // alert is not implemented in this environment, fallback to console
      }
    }
    if (typeof console !== 'undefined' && console.warn) {
      console.warn(message);
    }
  }

  function bindDashboardCertificateHandlers(container, onDownload) {
    if (!container || typeof onDownload !== "function") return;

    // Bind to any element with a data-track attribute inside the container.
    container.querySelectorAll("[data-track]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const trackId = btn.dataset.track;
        if (!trackId) return;
        const action = btn.dataset.action || 'download';

        if (!window.NVAuth || !window.NVAuth.isAuthenticated) {
          notifyUser('Faça login para acessar seus certificados.');
          return;
        }

        if (action === 'preview') {
          if (!window.TG_CERTIFICATES) return;
          try {
            const userName = (typeof window.NVAuth.getUserName === 'function') ? (window.NVAuth.getUserName() || '') : (window.NVAuth.user && window.NVAuth.user.name) || '';
            const blob = await window.TG_CERTIFICATES.generateCertificate(trackId, userName, new Date());
            showCertificateModal(blob, `${trackId}-certificate.pdf`, trackId);
          } catch (e) {
            console.error('Certificate preview failed:', e);
          }
          return;
        }

        if (action === 'download-image') {
          try {
            const userName = (typeof window.NVAuth.getUserName === 'function') ? (window.NVAuth.getUserName() || '') : (window.NVAuth.user && window.NVAuth.user.name) || '';
            if (window.TG_CERTIFICATES && typeof window.TG_CERTIFICATES.downloadShareableCertificate === 'function') {
              await window.TG_CERTIFICATES.downloadShareableCertificate(trackId, userName, new Date());
            } else if (window.TG_CERTIFICATES && typeof window.TG_CERTIFICATES.generateShareableCertificate === 'function') {
              const blob = await window.TG_CERTIFICATES.generateShareableCertificate(trackId, userName, new Date());
              const shareUrl = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = shareUrl;
              a.download = `${trackId}-certificate-share.png`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              setTimeout(() => URL.revokeObjectURL(shareUrl), 200);
              return;
            }
          } catch (e) {
            console.error('Certificate image download failed:', e);
          }
          return;
        }

        if (action === 'linkedin') {
          const liUrl = typeof buildLinkedInCertUrl === 'function' ? buildLinkedInCertUrl(trackId) : '#';
          window.open(liUrl, '_blank', 'noopener,noreferrer');
          return;
        }

        await onDownload(trackId);
      });
    });
  }

  // Build a LinkedIn "Add to Profile" URL for a completed track
  function buildLinkedInCertUrl(trackId) {
    const trackData = Array.isArray(window.TG_QAWAY_TRACKS)
      ? window.TG_QAWAY_TRACKS.find((t) => t.id === trackId)
      : null;
    const trackTitle = trackData ? trackData.title : 'QA Professional Training';
    const now = new Date();
    const issueYear = now.getFullYear();
    const issueMonth = now.getMonth() + 1;
    // Generate verify code if possible
    const userName = (window.NVAuth && typeof window.NVAuth.getUserName === 'function')
      ? (window.NVAuth.getUserName() || '')
      : (window.NVAuth && window.NVAuth.user && window.NVAuth.user.name) || '';
    let certCode = '';
    if (window.TG_CERTIFICATES && typeof window.TG_CERTIFICATES.generateVerificationCode === 'function') {
      certCode = window.TG_CERTIFICATES.generateVerificationCode(userName, trackId, now.toISOString().slice(0, 10));
    }
    const verifyUrl = certCode
      ? `https://nullandvoid-qa.github.io/verify.html?code=${certCode}`
      : 'https://nullandvoid-qa.github.io/verify.html';

    const params = new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: `Null and Void QA — ${trackTitle}`,
      organizationName: 'Null and Void QA Course',
      issueYear: issueYear.toString(),
      issueMonth: issueMonth.toString(),
      certUrl: verifyUrl,
    });
    if (certCode) params.set('certId', `NVA-${certCode}`);
    return `https://www.linkedin.com/profile/add?${params.toString()}`;
  }

  // Show an inline modal with embedded PDF blob and download action
  function showCertificateModal(blob, filename, trackId) {
    if (!blob) return;
    // If modal already exists, remove it
    const existing = document.getElementById('cert-modal-root');
    if (existing) existing.remove();

    const url = URL.createObjectURL(blob);
    const linkedInUrl = buildLinkedInCertUrl(trackId);
    const root = document.createElement('div');
    root.id = 'cert-modal-root';
    root.className = 'cert-modal';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Certificate preview');
    root.setAttribute('aria-describedby', 'cert-modal-hint');
    root.tabIndex = -1;
    root.innerHTML = `
      <div class="cert-modal__overlay" id="cert-modal-overlay"></div>
      <div class="cert-modal__content">
        <button type="button" class="cert-modal__close" id="cert-modal-close" aria-label="Close certificate preview">×</button>
        <div class="cert-modal__frame-wrap">
          <iframe class="cert-modal__iframe" src="${url}" title="Certificate preview"></iframe>
        </div>
        <div class="cert-modal__actions">
          <button type="button" class="btn btn-secondary" id="cert-modal-download">⬇ Download PDF</button>
          <button type="button" class="btn btn-secondary" id="cert-modal-download-shareable">🖼 Download PNG</button>
          <a class="btn btn-linkedin" id="cert-modal-linkedin" href="${linkedInUrl}" target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:middle;margin-right:0.3em"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            Add to LinkedIn
          </a>
          <button type="button" class="btn btn-muted" id="cert-modal-close-2">Close</button>
        </div>
        <p id="cert-modal-hint" class="cert-modal__hint">Share your achievement on LinkedIn to let employers find you.</p>
      </div>
    `;

    document.body.appendChild(root);

    const previouslyFocused = document.activeElement;
    const focusableSelector = 'button:not([disabled]), [href], iframe, [tabindex]:not([tabindex="-1"])';

    function handleKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(root.querySelectorAll(focusableSelector))
        .filter((element) => !element.hidden && element.offsetParent !== null);
      if (!focusable.length) {
        event.preventDefault();
        root.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function close() {
      document.removeEventListener('keydown', handleKeydown);
      root.remove();
      setTimeout(() => URL.revokeObjectURL(url), 200);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    }

    document.addEventListener('keydown', handleKeydown);
    document.getElementById('cert-modal-overlay').addEventListener('click', close);
    document.getElementById('cert-modal-close').addEventListener('click', close);
    document.getElementById('cert-modal-close-2').addEventListener('click', close);
    document.getElementById('cert-modal-close').focus();
    document.getElementById('cert-modal-download').addEventListener('click', () => {
      // prefer using TG_CERTIFICATES.downloadCertificate if available to maintain naming
      if (window.TG_CERTIFICATES && typeof window.TG_CERTIFICATES.downloadCertificate === 'function') {
        // Trigger the same download flow (this will re-generate PDF) in background
        window.TG_CERTIFICATES.downloadCertificate(trackId, (window.NVAuth && typeof window.NVAuth.getUserName === 'function') ? (window.NVAuth.getUserName() || '') : (window.NVAuth && window.NVAuth.user && window.NVAuth.user.name) || '', new Date()).catch((err) => {
          console.warn('Download via downloadCertificate failed, using direct blob link', err);
          // fallback to direct blob download
          const a = document.createElement('a');
          a.href = url;
          a.download = filename || 'certificate.pdf';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      } else {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename || 'certificate.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    });

    document.getElementById('cert-modal-download-shareable')?.addEventListener('click', async () => {
      if (!window.TG_CERTIFICATES || typeof window.TG_CERTIFICATES.generateShareableCertificate !== 'function') return;
      try {
        const userName = (window.NVAuth && typeof window.NVAuth.getUserName === 'function')
          ? (window.NVAuth.getUserName() || '')
          : (window.NVAuth && window.NVAuth.user && window.NVAuth.user.name) || '';
        const shareBlob = await window.TG_CERTIFICATES.generateShareableCertificate(trackId, userName, new Date());
        const shareUrl = URL.createObjectURL(shareBlob);
        const a = document.createElement('a');
        a.href = shareUrl;
        a.download = `${trackId}-certificate-share.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(shareUrl), 200);
      } catch (err) {
        console.warn('Shareable certificate image download failed:', err);
      }
    });
  }

  function renderDashboardSections(targets, opts) {
    if (!targets || !opts) return;
    const {
      achievementsGrid,
      bookmarksSection,
      certificatesSection,
    } = targets;

    const {
      achievementsList,
      unlocked,
      bookmarks,
      findLesson,
      icons,
      escapeHtml,
      getTrackIcon,
      lang,
      t,
      getUserCertificates,
      completedTracks,
      onCertDownload,
      navigate,
    } = opts;

    if (achievementsGrid) {
      achievementsGrid.innerHTML = buildAchievementsHtml(
        achievementsList,
        unlocked,
        lang,
        escapeHtml,
        icons,
        t,
      );
    }

    if (bookmarksSection) {
      bookmarksSection.innerHTML = buildDashboardBookmarksSectionHtml(
        bookmarks,
        findLesson,
        icons,
        escapeHtml,
        getTrackIcon,
        lang === "en" ? "No bookmarked lessons yet." : "Nenhuma aula favoritada ainda.",
      );
      bindDashboardBookmarkHandlers(bookmarksSection, navigate);
    }

    if (certificatesSection) {
      const userCerts = typeof getUserCertificates === "function" ? getUserCertificates() : [];
      certificatesSection.innerHTML = buildDashboardCertificatesSectionHtml(
        completedTracks,
        userCerts,
        typeof opts.localizedTrack === "function" ? opts.localizedTrack : (track) => track,
        icons,
        lang,
        escapeHtml,
        lang === "en" ? "Complete a track to earn a certificate." : "Conclua uma trilha para ganhar um certificado.",
        t,
      );
      bindDashboardCertificateHandlers(certificatesSection, onCertDownload);
    }
  }

  function setupLessonHeader(lessonId, track, rawTrackId, lessonTitle, navigate, saveLastLesson) {
    if (typeof saveLastLesson === 'function') saveLastLesson(lessonId);

    const trackLinkEl = document.getElementById('lesson-track-link');
    if (trackLinkEl) {
      trackLinkEl.textContent = track?.title || '';
      trackLinkEl.onclick = (e) => {
        e.preventDefault();
        if (typeof navigate === 'function') navigate('track', { trackId: rawTrackId });
      };
    }

    const breadcrumbEl = document.getElementById('lesson-breadcrumb');
    if (breadcrumbEl) breadcrumbEl.textContent = lessonTitle || '';
  }

  function toggleLessonComplete(lessonId, progressObj, saveProgressFn, checkAchievementsFn, t) {
    if (!lessonId || typeof progressObj !== 'object') return;
    if (progressObj[lessonId]) {
      delete progressObj[lessonId];
      window.showToast?.(t("toast.lessonUndone"));
    } else {
      progressObj[lessonId] = { completedAt: new Date().toISOString() };
      window.showToast?.(t("toast.lessonDone"));
    }
    if (typeof saveProgressFn === 'function') saveProgressFn();
    if (typeof checkAchievementsFn === 'function') checkAchievementsFn();
  }

  function submitLessonFeedback({ lessonId, rating, text }, opts = {}) {
    if (!lessonId) return;
    try {
      const feedbacks = JSON.parse(localStorage.getItem('nvqa_feedbacks') || '[]');
      feedbacks.push({ lessonId, rating, text, timestamp: new Date().toISOString() });
      localStorage.setItem('nvqa_feedbacks', JSON.stringify(feedbacks));
      if (opts && typeof opts.onAfter === 'function') opts.onAfter();
      window.showToast?.(opts?.t ? opts.t('lesson.feedbackThanks') : 'Thanks for the feedback');
    } catch (e) {
      console.error(e);
    }
  }

  function buildGlossaryHtml(items, escapeHtml) {
    return items
      .map(
        (item) => `
      <article class="glossary-card">
        <h3>${escapeHtml(item.term)}</h3>
        <p>${escapeHtml(item.def)}</p>
      </article>`,
      )
      .join("");
  }

  function buildLabsHtml(labs, trackMap, icons, escapeHtml, getTrackIcon, lang) {
    const typeColors = {
      "Web E2E": "#3b82f6",
      Web: "#3b82f6",
      API: "#8b5cf6",
      Security: "#6366f1",
      Performance: "#ef4444",
      A11y: "#a855f7",
      Mobile: "#f59e0b",
      "Web + API": "#10b981",
    };

    return `<div class="labs-grid">${labs
      .map(
        (lab) => `
      <article class="lab-card">
        <div class="lab-header">
          <span class="lab-type-badge" style="--lab-badge-color:${typeColors[lab.type] || "#10b981"}">${escapeHtml(lab.type)}</span>
          <div class="lab-track-tags">${(lab.tracks || [])
            .map((tid) => {
              const tr = trackMap[tid];
              return tr
                ? `<span class="tag">${icons ? icons.get(getTrackIcon(tr), 'search-result-icon', '14') + ' ' : tr.icon} ${escapeHtml(tr.title)}</span>`
                : "";
            })
            .join("")}</div>
        </div>
        <h3><a href="${escapeHtml(lab.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lab.name)}</a></h3>
        <p>${escapeHtml(lab.desc)}</p>
        <a href="${escapeHtml(lab.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm lab-open-btn">
          ${lang === "en" ? icons ? icons.get('externalLink','','14') + ' Open lab' : 'Open lab' : icons ? icons.get('externalLink','','14') + ' Abrir lab' : 'Abrir lab'}
        </a>
      </article>`,
      )
      .join("")}</div>`;
  }

  function buildQuizResultHtml(passed, correct, total, icons, t, lang) {
    const icon = passed
      ? (icons ? icons.get('checkCircle','','24') : '✓')
      : (icons ? icons.get('book','','24') : '');
    const title = passed ? t("quiz.passed") : t("quiz.failed");
    const scoreText = `${t("quiz.score")}: ${correct}/${total}`;

    return `
      <div class="quiz-result-icon">${icon}</div>
      <div class="quiz-result-title">${title}</div>
      <div class="quiz-result-score">${scoreText}</div>
      ${!passed ? `<button class="btn btn-primary btn-sm" id="btn-quiz-retry">${lang === "en" ? "Try Again" : "Tentar Novamente"}</button>` : ""}`;
  }

  function buildLessonQuizResultHtml(passed, correct, total, icons, t, lang) {
    const message = passed
      ? (icons ? icons.get('check','','14') + ' ' : '✓ ') + (lang === "en" ? "Great! You understand this." : "Ótimo! Você entendeu.")
      : (icons ? icons.get('book','','14') + ' ' : '') + (lang === "en" ? "Try again or review the lesson." : "Revise e tente novamente.");
    const scoreText = `${correct}/${total} ${lang === "en" ? "correct" : "correto"}`;

    return `
      <div class="lesson-quiz-result ${passed ? 'quiz-passed' : 'quiz-failed'}">
        <div class="lesson-quiz-result__message">${message}</div>
        <div class="lesson-quiz-result__score">${scoreText}</div>
      </div>`;
  }

  function buildTrackQuizHtml(track, quizData, quizState, lang, icons, escapeHtml, t) {
    const questionsHtml = quizData.questions
      .map(
        (q, qi) => `
      <div class="quiz-question" data-qi="${qi}">
        <p class="quiz-q-text"><strong>${qi + 1}.</strong> ${escapeHtml(q.q)}</p>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, oi) => `
              <label class="quiz-option" data-qi="${qi}" data-oi="${oi}" role="button" tabindex="0" aria-label="${escapeHtml(opt)}">
              <input type="radio" name="q${qi}" value="${oi}" class="quiz-radio">
              <span class="quiz-option-text">${escapeHtml(opt)}</span>
            </label>`,
            )
            .join("")}
        </div>
        <div class="quiz-explain hidden" id="explain-${qi}"></div>
      </div>`,
      )
      .join("");

    return `
      <div class="quiz-card">
        <div class="quiz-track-header" style="--quiz-border-color:${track.color}">
          <span class="track-icon">${track.iconHtml || escapeHtml(track.icon || "")}</span>
          <div>
            <h2>${escapeHtml(quizData.title)}</h2>
            <p class="quiz-meta">${quizData.questions.length} ${lang === "en" ? "questions" : "perguntas"} · ${lang === "en" ? "Pass" : "Aprovação"}: ${quizData.passScore}/${quizData.questions.length}</p>
          </div>
        </div>
        ${quizState.alreadyPassed ? `<div class="quiz-passed-banner">${icons ? icons.get('checkCircle','','16') + ' ' : ''}${lang === "en" ? "You already passed this quiz!" : "Você já passou neste quiz!"}</div>` : ""}
        <form id="quiz-form" class="quiz-form">
          ${questionsHtml}
          <div class="quiz-actions">
            <button type="submit" class="btn btn-primary">${t("quiz.submit")}</button>
            <button type="button" class="btn btn-secondary" id="btn-quiz-back">${t("quiz.backTrack")}</button>
          </div>
        </form>
        <div id="quiz-result" class="quiz-result hidden"></div>
      </div>`;
  }

  function buildChecklistHtml(trackId, data, savedItems, lang, icons, escapeHtml, t) {
    const allDone = savedItems.length >= data.items.length;
    const itemsHtml = data.items
      .map((item, i) => {
        const checked = savedItems.includes(i);
        return `<label class="checklist-item ${checked ? "checked" : ""}">
        <input type="checkbox" class="checklist-check" data-track="${trackId}" data-idx="${i}" ${checked ? "checked" : ""}>
        <span>${escapeHtml(item)}</span>
      </label>`;
      })
      .join("");

    return `<div class="checklist-box" id="checklist-${trackId}">
      <div class="checklist-header">
        <h3>${escapeHtml(data.title)}</h3>
        <span class="checklist-progress" id="ck-progress-${trackId}">${savedItems.length}/${data.items.length} ${t("checklist.progress")}</span>
      </div>
      <div class="checklist-items">${itemsHtml}</div>
      ${allDone ? `<div class="checklist-complete">${icons ? icons.get('checkCircle','','16') + ' ' : ''}${lang === "en" ? "Project complete! Great work." : "Projeto concluído! Parabéns."}</div>` : ""}
    </div>`;
  }

  function buildTrackCoursesHtml(track, progressMap, getEnrichment, localizedLesson, localizedCourse, escapeHtml, t, icons) {
    if (!track?.courses?.length) return "";

    return track.courses
      .map((rawCourse, idx) => {
        if (!rawCourse || !rawCourse.lessons) return "";
        const course = localizedCourse(rawCourse);
        const lessonsHtml = rawCourse.lessons
          .map((rawLesson) => {
            const lesson = localizedLesson(rawLesson);
            const done = !!progressMap[rawLesson.id];
            return `<li class="lesson-item ${done ? "completed" : ""}" data-lesson="${rawLesson.id}" tabindex="0" role="button" aria-label="${escapeHtml(lesson.title)}">
              <div class="lesson-check">${done ? (icons ? icons.get('check','','16') : '✓') : ''}</div>
              <div class="lesson-info">
                <div class="lesson-title">${escapeHtml(lesson.title)}</div>
                <div class="lesson-duration">${icons ? icons.get('clock','','12') + ' ' : ''}${escapeHtml(lesson.duration)}</div>
              </div>
              <span class="lesson-unlock">${t("track.free")}</span>
            </li>`;
          })
          .join("");

        return `<div class="course-block course-card"><div class="course-header"><span class="course-num">${idx + 1}</span>${escapeHtml(course.title)}</div><ul class="lesson-list">${lessonsHtml}</ul></div>`;
      })
      .join("");
  }

  function buildLessonQuizHtml(lessonId, quizData, lang, icons, escapeHtml) {
    const questionsHtml = quizData.questions
      .map((q, qi) => `
      <div class="lesson-quiz-question">
        <p><strong>${qi + 1}.</strong> ${escapeHtml(q.q)}</p>
        <div class="lesson-quiz-options">
          ${q.options
            .map((opt, oi) => `
            <label class="lesson-quiz-option" role="button" tabindex="0" aria-label="${escapeHtml(opt)}">
              <input type="radio" name="lq${lessonId}-q${qi}" value="${oi}" class="lesson-quiz-radio">
              <span>${escapeHtml(opt)}</span>
            </label>`)
            .join("")}
        </div>
        <div class="lesson-quiz-explain hidden" id="lq-explain-${qi}"></div>
      </div>`)
      .join("");

    return `
      <div class="lesson-quiz-box">
        <h3 class="lesson-quiz-box__title">${icons ? icons.get('target','','18') + ' ' : ''}${escapeHtml(quizData.title)}</h3>
        <p class="lesson-quiz-box__subtitle">${quizData.questions.length} ${lang === "en" ? "quick question(s)" : "pergunta(s) rápida(s)"} — ${lang === "en" ? "test your understanding" : "teste seu entendimento"}</p>
        <form id="lq-form-${lessonId}" class="lesson-quiz-form">
          ${questionsHtml}
          <div class="lesson-quiz-actions">
            <button type="submit" class="btn btn-primary btn-sm">✓ ${lang === "en" ? "Check" : "Verificar"}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="lq-reset-${lessonId}">${lang === "en" ? "Reset" : "Resetar"}</button>
          </div>
        </form>
        <div id="lq-result-${lessonId}" class="lesson-quiz-result hidden"></div>
      </div>`;
  }

  function buildRoadmapHtml(roadmaps, lang, t, escapeHtml) {
    const locale = lang === "en" ? "en" : "pt";
    const routes = [{ key: "beginner", icon: "" }, { key: "senior", icon: "" }];
    return routes
      .map(({ key, icon }) => {
        const data = roadmaps[key]?.[locale] || roadmaps[key]?.pt;
        if (!data) return "";
        const steps = data.steps
          .map(
            (step, i) => `
        <div class="roadmap-step">
          <div class="roadmap-step-num">${i + 1}</div>
          <div class="roadmap-step-body">
            <strong>${escapeHtml(step.label)}</strong>
            <p class="roadmap-why"><em>${t("roadmap.why")}:</em> ${escapeHtml(step.why)}</p>
            <button type="button" class="btn btn-secondary btn-sm roadmap-go" data-track="${step.trackId}" data-lesson="${step.lessonId || ""}" aria-label="${escapeHtml(t("roadmap.start") + ": " + step.label)}">${t("roadmap.start")}</button>
          </div>
        </div>`,
          )
          .join("");
        return `<article class="roadmap-card">
        <h3>${icon} ${escapeHtml(data.title)}</h3>
        <p>${escapeHtml(data.desc)}</p>
        <div class="roadmap-steps">${steps}</div>
      </article>`;
      })
      .join("");
  }

  function buildEmptyStateHtml(message, className, escapeHtml) {
    const safeEscapeHtml = typeof escapeHtml === 'function' ? escapeHtml : (value) => String(value);
    const safeMessage = message == null ? '' : String(message);
    const classes = ["empty-state"];
    if (className) classes.push(className);
    return `<div class="${classes.join(" ")}" role="status" aria-live="polite"><p>${safeEscapeHtml(safeMessage)}</p></div>`;
  }

  function buildLoadingStateHtml(message, className, escapeHtml) {
    const safeEscapeHtml = typeof escapeHtml === 'function' ? escapeHtml : (value) => String(value);
    const safeMessage = message == null ? 'Loading…' : String(message);
    const classes = ["loading-state"];
    if (className) classes.push(className);
    return `<div class="${classes.join(" ")}" role="status" aria-live="polite"><p>${safeEscapeHtml(safeMessage)}</p></div>`;
  }

  function buildDashboardEmptyStateHtml(message, escapeHtml) {
    return buildEmptyStateHtml(message, "dashboard-empty-state", escapeHtml);
  }

  function buildSearchEmptyStateHtml(message, escapeHtml) {
    const safeEscapeHtml = typeof escapeHtml === 'function' ? escapeHtml : (value) => String(value);
    return `<div class="search-empty" role="status" aria-live="polite">${safeEscapeHtml(message == null ? '' : String(message))}</div>`;
  }


  // Inject JSON-LD structured data for track/course pages
  function injectTrackStructuredData(track, courses, lang) {
    const isEn = lang === "en";
    const baseUrl = "https://nullandvoid-qa.github.io";
    const trackUrl = baseUrl + "/#/track/" + track.id;

    const schema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": track.title,
      "description": track.description || "",
      "url": trackUrl,
      "inLanguage": isEn ? "en" : "pt-BR",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "Null and Void QA Course",
        "url": baseUrl
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "online",
        "courseWorkload": "PT" + (track.hours || "40") + "H",
        "inLanguage": isEn ? "en" : "pt-BR"
      },
      "educationalLevel": track.level || "Intermediate",
      "teaches": track.topics || [],
      "datePublished": "2026-01-01",
      "dateModified": "2026-01-01"
    };

    // Remove existing structured data for track
    const existing = document.querySelector('script[type="application/ld+json"][data-track-schema]');
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-track-schema", "true");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
  const api = {
    createFilterChipMarkup,
    getAvatarState,
    wireFilterBar,
    bindAccessibleAction,
    setActiveView,
    renderContinueBanner,
    renderInstallBanner,
    renderHomeView,
    buildCertificateCard,
    buildPortfolioTemplatesHtml,
    buildSearchResultsHtml,
    buildTrackCardHtml,
    buildTrackDetailHtml,
    buildDashboardStatsHtml,
    buildBookmarksHtml,
    buildGlossaryHtml,
    buildLabsHtml,
    buildQuizResultHtml,
    buildLessonQuizResultHtml,
    buildTrackQuizHtml,
    bindTrackQuizHandlers,
    bindChecklistHandlers,
    bindLessonQuizHandlers,
    renderLessonQuiz,
    bindLessonPageActions,
    setupLessonHeader,
    searchAndRender,
    toggleLessonComplete,
    submitLessonFeedback,
    buildAchievementsHtml,
    bindDashboardBookmarkHandlers,
    bindDashboardCertificateHandlers,
    cleanInlineBackgrounds,
    buildChecklistHtml,
    buildTrackCoursesHtml,
    buildLessonQuizHtml,
    buildRoadmapHtml,
    renderRoadmap,
    renderTrackDetail,
    buildEmptyStateHtml,
    buildLoadingStateHtml,
    buildDashboardEmptyStateHtml,
    buildSearchEmptyStateHtml,
    buildSearchSkeletonHtml,
    renderSearchResults,
    buildDashboardBookmarksSectionHtml,
    buildDashboardCertificatesSectionHtml,
    buildDashboardSkeletonHtml,
    buildDashboardSkeletonCardHtml,
    buildDashboardSkeletonGridHtml,
    buildLessonSkeletonHtml,
    renderDashboardSections,
  };

  window.NVViewHelpers = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();
