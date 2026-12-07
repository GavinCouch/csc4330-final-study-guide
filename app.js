import { MODULES } from './data/modules.js';
import { DIAGRAMS } from './data/diagrams.js';
import { FLASHCARDS } from './data/flashcards.js';
import { EXAM } from './data/exam.js';

const STORAGE_KEY = 'csc4330_final_study_v1';
const THEME_KEY = 'csc4330_theme';

const VIEW_TITLES = {
  guide: 'Guide | CSC 4330 Final',
  diagrams: 'Diagrams | CSC 4330 Final',
  flashcards: 'Flashcards | CSC 4330 Final',
  exam: 'Practice exam | CSC 4330 Final'
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        view: parsed.view || 'guide',
        guideScope: parsed.guideScope || 'all',
        guideSearch: parsed.guideSearch || '',
        masteredModules: parsed.masteredModules || {},
        flashScope: parsed.flashScope || 'all',
        flashModule: parsed.flashModule || 'all',
        flashMastered: parsed.flashMastered || {},
        examAnswers: parsed.examAnswers || {},
        examGraded: Boolean(parsed.examGraded),
        examNotes: parsed.examNotes || {},
        partbDone: parsed.partbDone || {}
      };
    }
  } catch {}
  return {
    view: 'guide',
    guideScope: 'all',
    guideSearch: '',
    masteredModules: {},
    flashScope: 'all',
    flashModule: 'all',
    flashMastered: {},
    examAnswers: {},
    examGraded: false,
    examNotes: {},
    partbDone: {}
  };
}

const state = loadState();
let flashQueue = [];
let flashPos = 0;
let flashFlipped = false;

let timerSeconds = EXAM.durationMinutes * 60;
let timerRunning = false;
let timerInterval = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function announce(message) {
  const el = document.getElementById('announcer');
  if (el) {
    el.textContent = '';
    requestAnimationFrame(() => {
      el.textContent = message;
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatCodeBlocks(text) {
  const parts = String(text).split(/```[a-z]*\n([\s\S]*?)```/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) {
        return `<pre><code>${escapeHtml(part.trim())}</code></pre>`;
      }
      return escapeHtml(part).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
    })
    .join('');
}

/* Theme Override Toggle (Two-State per Modern Web Guidance) */
function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveScheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta ? meta.content : 'light dark';
  if (content === 'light' || content === 'dark') return content;
  return getSystemScheme();
}

function toggleTheme() {
  const current = getEffectiveScheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const sys = getSystemScheme();
  const meta = document.querySelector('meta[name="color-scheme"]');

  if (target === sys) {
    try { localStorage.removeItem(THEME_KEY); } catch {}
    if (meta) meta.content = 'light dark';
  } else {
    try { localStorage.setItem(THEME_KEY, target); } catch {}
    if (meta) meta.content = target;
  }
  announce(`Theme switched to ${target}`);
}

window.addEventListener('storage', (e) => {
  if (e.key === THEME_KEY) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
  }
});

/* Scroll Progress JS Fallback */
if (!CSS.supports('animation-timeline', 'scroll()')) {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (!bar) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }, { passive: true });
}

/* Flashcard Queue Builder */
function buildFlashQueue() {
  const pool = FLASHCARDS.filter((c) => {
    if (state.flashScope !== 'all' && c.scope !== state.flashScope) return false;
    if (state.flashModule !== 'all' && c.moduleId !== state.flashModule) return false;
    return true;
  });
  flashQueue = pool.map((c) => c.id);
  flashPos = 0;
  flashFlipped = false;
}

/* View Rendering */
function switchView(nextView) {
  if (!VIEW_TITLES[nextView] || state.view === nextView) return;
  state.view = nextView;
  saveState();

  const update = () => {
    render();
    document.title = VIEW_TITLES[nextView];
  };

  if (!document.startViewTransition) {
    update();
    document.getElementById('main-heading')?.focus();
    window.scrollTo(0, 0);
    return;
  }

  try {
    const transition = document.startViewTransition(() => {
      update();
      window.scrollTo(0, 0);
    });
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    transition.finished.catch(() => {}).finally(() => {
      document.getElementById('main-heading')?.focus({ preventScroll: true });
    });
  } catch {
    update();
    document.getElementById('main-heading')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function updateNavTabs() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const active = btn.dataset.view === state.view;
    if (active) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function getFilteredModules() {
  const q = state.guideSearch.trim().toLowerCase();
  return MODULES.filter((m) => {
    if (state.guideScope !== 'all' && m.scope !== state.guideScope) return false;
    if (!q) return true;
    const hay = `${m.code} ${m.title} ${m.summary} ${m.sections.map((s) => s.title + ' ' + s.html).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderGuideView(root) {
  const filtered = getFilteredModules();
  const masteredCount = MODULES.filter((m) => state.masteredModules[m.id]).length;

  root.innerHTML = `
    <div class="view-header">
      <div>
        <h1 id="main-heading" tabindex="-1">CSC 4330 final study guide</h1>
        <p class="view-sub">Complete Ch 1 to 10, AI workflows, and labs. Post-midterm modules lead at the top; ${masteredCount} of ${MODULES.length} modules marked ready.</p>
      </div>
      <div class="segmented" role="radiogroup" aria-label="Filter course scope">
        <label><input type="radio" name="guide-scope" value="all" ${state.guideScope === 'all' ? 'checked' : ''}>All (${MODULES.length})</label>
        <label><input type="radio" name="guide-scope" value="post" ${state.guideScope === 'post' ? 'checked' : ''}>Post-midterm (5)</label>
        <label><input type="radio" name="guide-scope" value="pre" ${state.guideScope === 'pre' ? 'checked' : ''}>Pre-midterm (7)</label>
      </div>
    </div>

    <div class="toolbar">
      <div class="search-wrap">
        <label for="guide-search" class="visually-hidden">Search topics, patterns, formulas, or terms</label>
        <input id="guide-search" class="field-input" type="search" placeholder="Filter topics (e.g., Visitor, branch coverage, canary, WIP, Mockito)" value="${escapeHtml(state.guideSearch)}">
      </div>
      <div class="mobile-jump">
        <label for="mobile-chapter-jump" class="visually-hidden">Jump to module</label>
        <select id="mobile-chapter-jump" class="field-select">
          <option value="">Jump to module...</option>
          ${filtered.map((m) => `<option value="mod-${m.id}">${m.code}: ${escapeHtml(m.title)}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="guide-layout">
      <aside class="guide-outline" aria-label="Module index">
        <p class="outline-title">Modules</p>
        <ul class="outline-list">
          ${filtered.map((m) => `
            <li>
              <a class="outline-link ${state.masteredModules[m.id] ? 'is-done' : ''}" href="#mod-${m.id}">
                <span>${escapeHtml(m.title)}</span>
                <span class="outline-link-code">${m.code}</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </aside>

      <div class="guide-feed">
        ${filtered.length === 0 ? `<div class="empty-state">No modules match "${escapeHtml(state.guideSearch)}". Clear search to view all modules.</div>` : ''}
        ${filtered.map((m) => `
          <article id="mod-${m.id}" class="module-block">
            <div class="module-head">
              <div>
                <h2><span class="module-code">${m.code}</span> ${escapeHtml(m.title)}</h2>
                <p class="module-summary">${escapeHtml(m.summary)}</p>
              </div>
              <label class="mastered-label">
                <input type="checkbox" class="module-ready-check" data-mod="${m.id}" ${state.masteredModules[m.id] ? 'checked' : ''}>
                Ready
              </label>
            </div>
            ${m.sections.map((s) => `
              <section class="module-section">
                <h3>${escapeHtml(s.title)}</h3>
                <div class="prose">${s.html}</div>
              </section>
            `).join('')}
            ${(m.drills || []).map((d) => `
              <details class="drill-details">
                <summary>Check yourself: ${escapeHtml(d.prompt)}</summary>
                <div class="drill-body"><p>${escapeHtml(d.answer)}</p></div>
              </details>
            `).join('')}
          </article>
        `).join('')}
      </div>
    </div>
  `;

  document.querySelectorAll('input[name="guide-scope"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.guideScope = e.target.value;
      saveState();
      renderGuideView(root);
    });
  });

  const searchInput = document.getElementById('guide-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.guideSearch = e.target.value;
      saveState();
      renderGuideView(root);
      const next = document.getElementById('guide-search');
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  const jump = document.getElementById('mobile-chapter-jump');
  if (jump) {
    jump.addEventListener('change', (e) => {
      if (e.target.value) {
        document.getElementById(e.target.value)?.scrollIntoView();
      }
    });
  }

  document.querySelectorAll('.module-ready-check').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      const id = e.target.dataset.mod;
      if (e.target.checked) {
        state.masteredModules[id] = true;
      } else {
        delete state.masteredModules[id];
      }
      saveState();
      renderGuideView(root);
    });
  });
}

function renderDiagramsView(root) {
  root.innerHTML = `
    <div class="view-header">
      <div>
        <h1 id="main-heading" tabindex="-1">Paper drawing reference</h1>
        <p class="view-sub">Exact UML, wireflow, architecture, Kanban, coverage, and Git visuals expected on the final exam.</p>
      </div>
    </div>
    <div class="diagrams-grid">
      ${DIAGRAMS.map((d) => `
        <article class="diagram-card">
          <div class="diagram-head">
            <h2>${escapeHtml(d.title)}</h2>
            <span class="diagram-chapter">${escapeHtml(d.chapter)}</span>
          </div>
          <div class="diagram-frame">${d.svg}</div>
          <ul class="diagram-checklist">
            ${d.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </article>
      `).join('')}
    </div>
  `;
}

function renderFlashcardsView(root) {
  if (flashQueue.length === 0) buildFlashQueue();
  const cardId = flashQueue[flashPos];
  const card = FLASHCARDS.find((c) => c.id === cardId);
  const totalInDeck = FLASHCARDS.filter((c) => {
    if (state.flashScope !== 'all' && c.scope !== state.flashScope) return false;
    if (state.flashModule !== 'all' && c.moduleId !== state.flashModule) return false;
    return true;
  }).length;
  const masteredInDeck = FLASHCARDS.filter((c) => {
    if (state.flashScope !== 'all' && c.scope !== state.flashScope) return false;
    if (state.flashModule !== 'all' && c.moduleId !== state.flashModule) return false;
    return Boolean(state.flashMastered[c.id]);
  }).length;

  root.innerHTML = `
    <div class="view-header">
      <div>
        <h1 id="main-heading" tabindex="-1">Flashcard recall trainer</h1>
        <p class="view-sub">Say the answer before flipping. Marking "Again" re-queues the card 3 slots ahead.</p>
      </div>
      <div class="segmented" role="radiogroup" aria-label="Filter flashcard scope">
        <label><input type="radio" name="flash-scope" value="all" ${state.flashScope === 'all' ? 'checked' : ''}>All (96)</label>
        <label><input type="radio" name="flash-scope" value="post" ${state.flashScope === 'post' ? 'checked' : ''}>Post-midterm (40)</label>
        <label><input type="radio" name="flash-scope" value="pre" ${state.flashScope === 'pre' ? 'checked' : ''}>Pre-midterm (56)</label>
      </div>
    </div>

    <div class="flash-shell">
      <div class="toolbar">
        <div>
          <label for="flash-module-select" class="visually-hidden">Filter by module</label>
          <select id="flash-module-select" class="field-select">
            <option value="all" ${state.flashModule === 'all' ? 'selected' : ''}>All modules</option>
            ${MODULES.map((m) => `<option value="${m.id}" ${state.flashModule === m.id ? 'selected' : ''}>${m.code}: ${escapeHtml(m.title)}</option>`).join('')}
          </select>
        </div>
        <button type="button" id="flash-shuffle" class="btn-secondary">Shuffle deck</button>
      </div>

      ${card ? `
        <div class="flash-stats tabular">
          <span>Card ${flashPos + 1} of ${flashQueue.length}</span>
          <span>Mastered in filter: ${masteredInDeck} / ${totalInDeck}</span>
        </div>

        <article class="flashcard-stage" aria-live="polite">
          <div>
            <div class="flash-meta-row">
              <span>${escapeHtml(MODULES.find((m) => m.id === card.moduleId)?.code || card.moduleId)} · ${escapeHtml(card.type)}</span>
              <span>${state.flashMastered[card.id] ? 'Mastered' : 'In queue'}</span>
            </div>
            <p class="flash-front" style="margin-top: 16px;">${escapeHtml(card.q)}</p>
          </div>
          ${flashFlipped ? `
            <div class="flash-back">
              <p>${escapeHtml(card.a)}</p>
            </div>
          ` : ''}
        </article>

        <div class="flash-controls">
          <div class="flash-btn-group">
            <button type="button" id="flash-prev" class="btn-secondary" ${flashPos === 0 ? 'disabled' : ''}>Prev</button>
            <button type="button" id="flash-flip" class="btn-primary">${flashFlipped ? 'Hide answer' : 'Show answer'}</button>
            <button type="button" id="flash-next" class="btn-secondary" ${flashPos >= flashQueue.length - 1 ? 'disabled' : ''}>Next</button>
          </div>
          <div class="flash-btn-group">
            <button type="button" id="flash-again" class="btn-secondary">Again [1]</button>
            <button type="button" id="flash-gotit" class="btn-secondary">Got it [2]</button>
          </div>
        </div>

        <p class="flash-keys">Shortcuts: <kbd>Space</kbd> flip, <kbd>1</kbd> again, <kbd>2</kbd> got it, <kbd>Left</kbd>/<kbd>Right</kbd> navigate.</p>
      ` : `<div class="empty-state">No flashcards match the current module and scope filters.</div>`}
    </div>
  `;

  document.querySelectorAll('input[name="flash-scope"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.flashScope = e.target.value;
      saveState();
      buildFlashQueue();
      renderFlashcardsView(root);
    });
  });

  document.getElementById('flash-module-select')?.addEventListener('change', (e) => {
    state.flashModule = e.target.value;
    saveState();
    buildFlashQueue();
    renderFlashcardsView(root);
  });

  document.getElementById('flash-shuffle')?.addEventListener('click', () => {
    buildFlashQueue();
    for (let i = flashQueue.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [flashQueue[i], flashQueue[j]] = [flashQueue[j], flashQueue[i]];
    }
    flashPos = 0;
    flashFlipped = false;
    renderFlashcardsView(root);
    announce('Flashcard deck shuffled');
  });

  document.getElementById('flash-flip')?.addEventListener('click', () => {
    flashFlipped = !flashFlipped;
    renderFlashcardsView(root);
  });

  document.getElementById('flash-prev')?.addEventListener('click', () => {
    if (flashPos > 0) {
      flashPos -= 1;
      flashFlipped = false;
      renderFlashcardsView(root);
    }
  });

  document.getElementById('flash-next')?.addEventListener('click', () => {
    if (flashPos < flashQueue.length - 1) {
      flashPos += 1;
      flashFlipped = false;
      renderFlashcardsView(root);
    }
  });

  document.getElementById('flash-again')?.addEventListener('click', () => {
    if (!card) return;
    delete state.flashMastered[card.id];
    saveState();
    const insertAt = Math.min(flashQueue.length, flashPos + 4);
    flashQueue.splice(insertAt, 0, card.id);
    if (flashPos < flashQueue.length - 1) flashPos += 1;
    flashFlipped = false;
    renderFlashcardsView(root);
    announce('Card re-queued ahead');
  });

  document.getElementById('flash-gotit')?.addEventListener('click', () => {
    if (!card) return;
    state.flashMastered[card.id] = true;
    saveState();
    if (flashPos < flashQueue.length - 1) {
      flashPos += 1;
    }
    flashFlipped = false;
    renderFlashcardsView(root);
    announce('Card marked mastered');
  });
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderExamView(root) {
  const answeredCount = EXAM.partA.filter((q) => state.examAnswers[q.id] !== undefined).length;
  let correctCount = 0;
  const topicStats = {};
  EXAM.partA.forEach((q) => {
    if (!topicStats[q.moduleId]) topicStats[q.moduleId] = { total: 0, right: 0 };
    topicStats[q.moduleId].total += 1;
    if (state.examAnswers[q.id] === q.answer) {
      correctCount += 1;
      topicStats[q.moduleId].right += 1;
    }
  });

  const letters = ['A', 'B', 'C', 'D'];

  root.innerHTML = `
    <div class="view-header">
      <div>
        <h1 id="main-heading" tabindex="-1">Final practice exam (100 pts)</h1>
        <p class="view-sub">36 multiple choice (54 pts) + 10 applied drawing, design, and trace problems (46 pts). Download or print PDFs directly.</p>
      </div>
    </div>

    <div class="exam-toolbar">
      <div class="exam-actions">
        <a href="assets/CSC-4330-Final-Practice-Exam.pdf" download class="btn-primary">Download blank exam PDF</a>
        <a href="assets/CSC-4330-Final-Practice-Exam-Key.pdf" download class="btn-secondary">Download answer key PDF</a>
        <a href="print-exam.html" target="_blank" rel="noopener" class="btn-secondary">Printable exam view</a>
        <a href="print-exam-key.html" target="_blank" rel="noopener" class="btn-secondary">Printable key view</a>
      </div>

      <div class="timer-box">
        <span id="timer-display" class="timer-readout tabular">${formatClock(timerSeconds)}</span>
        <button type="button" id="timer-toggle" class="btn-secondary">${timerRunning ? 'Pause' : 'Start timer'}</button>
        <button type="button" id="timer-reset" class="btn-secondary">Reset</button>
      </div>
    </div>

    ${state.examGraded ? `
      <section class="score-summary" aria-label="Part A score breakdown">
        <h2>Part A Score: <span class="tabular">${(correctCount * 1.5).toFixed(1)} / 54.0 pts (${correctCount} / ${EXAM.partA.length} correct)</span></h2>
        <div class="score-grid tabular">
          ${Object.entries(topicStats).map(([mid, st]) => {
            const label = MODULES.find((m) => m.id === mid)?.code || mid;
            return `<div class="score-topic"><span>${escapeHtml(label)}</span><strong>${st.right}/${st.total}</strong></div>`;
          }).join('')}
        </div>
      </section>
    ` : ''}

    <h2 class="exam-section-title">Part A: Multiple Choice (${EXAM.partA.length} questions, 1.5 pts each)</h2>
    <div>
      ${EXAM.partA.map((q, idx) => {
        const chosen = state.examAnswers[q.id];
        const modCode = MODULES.find((m) => m.id === q.moduleId)?.code || q.moduleId;
        const isCorrect = state.examGraded && chosen === q.answer;
        return `
          <article class="question-card">
            <div class="question-meta">
              <span class="tabular">Question ${idx + 1} of ${EXAM.partA.length}</span>
              <span>${escapeHtml(modCode)}</span>
            </div>
            <div class="question-prompt">${formatCodeBlocks(q.prompt)}</div>
            <div class="options-list" role="radiogroup" aria-label="Question ${idx + 1} options">
              ${q.options.map((opt, oi) => {
                let cls = 'option-label';
                if (state.examGraded) {
                  if (oi === q.answer) cls += ' is-correct';
                  else if (chosen === oi && oi !== q.answer) cls += ' is-wrong';
                }
                return `
                  <label class="${cls}">
                    <input type="radio" name="mc-${q.id}" value="${oi}" ${chosen === oi ? 'checked' : ''} ${state.examGraded ? 'disabled' : ''}>
                    <span><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}</span>
                  </label>
                `;
              }).join('')}
            </div>
            ${state.examGraded ? `
              <div class="rationale-box ${isCorrect ? '' : 'is-wrong'}">
                <strong>${isCorrect ? 'Correct' : `Answer: ${letters[q.answer]}`}</strong>: ${escapeHtml(q.rationale)}
              </div>
            ` : ''}
          </article>
        `;
      }).join('')}
    </div>

    <div class="exam-actions" style="margin-top: 24px;">
      ${state.examGraded
        ? `<button type="button" id="clear-exam" class="btn-secondary">Clear &amp; retake Part A</button>`
        : `<button type="button" id="grade-exam" class="btn-primary">Grade Part A (${answeredCount}/${EXAM.partA.length} answered)</button>`
      }
    </div>

    <h2 class="exam-section-title">Part B: Applied Drawing, Design &amp; Trace (${EXAM.partB.length} problems, 46 pts total)</h2>
    <div>
      ${EXAM.partB.map((p, idx) => {
        const modCode = MODULES.find((m) => m.id === p.moduleId)?.code || p.moduleId;
        const solSvg = p.solutionSvg || (p.solutionSvgId ? DIAGRAMS.find((d) => d.id === p.solutionSvgId)?.svg : '');
        return `
          <article class="question-card">
            <div class="question-meta">
              <span class="tabular">Problem B${idx + 1} (${p.points} pts)</span>
              <span>${escapeHtml(modCode)}</span>
            </div>
            <h3 style="margin-bottom: 8px;">${escapeHtml(p.title)}</h3>
            <div class="question-prompt">${p.prompt}</div>
            <label for="pad-${p.id}" class="visually-hidden">Scratchpad for problem B${idx + 1}</label>
            <textarea id="pad-${p.id}" class="scratchpad" data-pad="${p.id}" placeholder="Draft your solution, UML relationships, code, or trace here (or solve on paper)...">${escapeHtml(state.examNotes[p.id] || '')}</textarea>
            <details class="drill-details">
              <summary>Show worked solution &amp; grading rubric</summary>
              <div class="drill-body">
                ${p.solutionHtml}
                ${solSvg ? `<div class="diagram-frame" style="margin-top: 12px;">${solSvg}</div>` : ''}
                <div class="partb-checks">
                  ${p.checkpoints.map((cp, ci) => {
                    const key = `${p.id}-${ci}`;
                    return `
                      <label class="partb-check-label">
                        <input type="checkbox" class="partb-check" data-key="${key}" ${state.partbDone[key] ? 'checked' : ''}>
                        <span>${escapeHtml(cp)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            </details>
          </article>
        `;
      }).join('')}
    </div>
  `;

  document.querySelectorAll('input[name^="mc-"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      const qid = e.target.name.replace('mc-', '');
      state.examAnswers[qid] = Number(e.target.value);
      saveState();
      const gradeBtn = document.getElementById('grade-exam');
      if (gradeBtn) {
        const cnt = EXAM.partA.filter((q) => state.examAnswers[q.id] !== undefined).length;
        gradeBtn.textContent = `Grade Part A (${cnt}/${EXAM.partA.length} answered)`;
      }
    });
  });

  document.getElementById('grade-exam')?.addEventListener('click', () => {
    state.examGraded = true;
    saveState();
    renderExamView(root);
    window.scrollTo(0, 0);
    announce('Part A graded');
  });

  document.getElementById('clear-exam')?.addEventListener('click', () => {
    state.examAnswers = {};
    state.examGraded = false;
    saveState();
    renderExamView(root);
    announce('Part A answers cleared');
  });

  document.querySelectorAll('.scratchpad').forEach((ta) => {
    ta.addEventListener('input', (e) => {
      state.examNotes[e.target.dataset.pad] = e.target.value;
      saveState();
    });
  });

  document.querySelectorAll('.partb-check').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      const k = e.target.dataset.key;
      if (e.target.checked) state.partbDone[k] = true;
      else delete state.partbDone[k];
      saveState();
    });
  });

  document.getElementById('timer-toggle')?.addEventListener('click', () => {
    timerRunning = !timerRunning;
    if (timerRunning) {
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds -= 1;
          const disp = document.getElementById('timer-display');
          if (disp) disp.textContent = formatClock(timerSeconds);
        } else {
          timerRunning = false;
          clearInterval(timerInterval);
          announce('Practice exam timer finished');
        }
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
    const btn = document.getElementById('timer-toggle');
    if (btn) btn.textContent = timerRunning ? 'Pause' : 'Start timer';
  });

  document.getElementById('timer-reset')?.addEventListener('click', () => {
    timerRunning = false;
    clearInterval(timerInterval);
    timerSeconds = EXAM.durationMinutes * 60;
    const disp = document.getElementById('timer-display');
    const btn = document.getElementById('timer-toggle');
    if (disp) disp.textContent = formatClock(timerSeconds);
    if (btn) btn.textContent = 'Start timer';
  });
}

function render() {
  updateNavTabs();
  const root = document.getElementById('view-root');
  if (!root) return;
  if (state.view === 'guide') renderGuideView(root);
  else if (state.view === 'diagrams') renderDiagramsView(root);
  else if (state.view === 'flashcards') renderFlashcardsView(root);
  else if (state.view === 'exam') renderExamView(root);
}

/* Global Event Bindings */
document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

document.querySelector('[data-view-link="guide"]')?.addEventListener('click', (e) => {
  e.preventDefault();
  switchView('guide');
});

document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

document.getElementById('reset-progress')?.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  Object.assign(state, loadState());
  buildFlashQueue();
  render();
  announce('All saved study progress reset');
});

document.addEventListener('keydown', (e) => {
  if (state.view !== 'flashcards') return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key === ' ') {
    e.preventDefault();
    document.getElementById('flash-flip')?.click();
  } else if (e.key === '1') {
    document.getElementById('flash-again')?.click();
  } else if (e.key === '2') {
    document.getElementById('flash-gotit')?.click();
  } else if (e.key === 'ArrowLeft') {
    document.getElementById('flash-prev')?.click();
  } else if (e.key === 'ArrowRight') {
    document.getElementById('flash-next')?.click();
  }
});

document.title = VIEW_TITLES[state.view] || VIEW_TITLES.guide;
render();
