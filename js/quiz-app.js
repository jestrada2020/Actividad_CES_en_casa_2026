// quiz-app.js — Aplicación del quiz (vanilla JS, sin frameworks)

(() => {
  // ────────────────────────────────────────────────────
  // ESTADO
  // ────────────────────────────────────────────────────
  const state = {
    screen: "login",   // "login" | "quiz" | "result"
    user:   null,      // { cc, name, lastName, email, program }
    answers: {},       // { qId: { blankId: value } }
    current: 0,        // índice de pregunta activa (0-based)
  };

  // ────────────────────────────────────────────────────
  // UTILIDADES
  // ────────────────────────────────────────────────────
  function $(id) { return document.getElementById(id); }

  const TOTAL_PTS = QUIZ_QUESTIONS.reduce((t, q) => t + q.points, 0);

  function score() {
    return QUIZ_QUESTIONS.reduce((total, q) => {
      const ans = state.answers[q.id] || {};
      const allCorrect = q.blanks.every(b => ans[b.id] === b.correct);
      return total + (allCorrect ? q.points : 0);
    }, 0);
  }

  function answeredCount() {
    return QUIZ_QUESTIONS.filter(q => {
      const ans = state.answers[q.id] || {};
      return q.blanks.every(b => ans[b.id] !== undefined);
    }).length;
  }

  function sectionColor(sectionId) {
    return (QUIZ_SECTIONS.find(s => s.id === sectionId) || {}).color || "#6B7280";
  }

  function sectionName(sectionId) {
    return (QUIZ_SECTIONS.find(s => s.id === sectionId) || {}).abbrev || "?";
  }

  // Escapa HTML para mostrar código sin XSS
  function escHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Convierte código con [1],[2],... a HTML con spans resaltados
  function renderCode(code, qId) {
    const ans = state.answers[qId] || {};
    let html = escHtml(code);
    html = html.replace(/\[(\d+)\]/g, (_, n) => {
      const val = ans[parseInt(n)];
      if (val) {
        return `<span class="blank filled" data-blank="${n}">${escHtml(val)}</span>`;
      }
      return `<span class="blank empty" data-blank="${n}">[${n}]</span>`;
    });
    return html;
  }

  // ────────────────────────────────────────────────────
  // PANTALLA: LOGIN
  // ────────────────────────────────────────────────────
  function renderLogin() {
    return `
    <div class="screen-login">
      <div class="card login-card">
        <div class="login-header">
          <div class="logo">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110" width="96" height="96" aria-label="Actividad en casa">
              <!-- Sombra base -->
              <ellipse cx="55" cy="107" rx="36" ry="4" fill="rgba(0,0,0,0.22)"/>

              <!-- Cuerpo de la casa -->
              <rect x="14" y="50" width="82" height="56" rx="4" fill="#4338CA"/>

              <!-- Techo -->
              <polygon points="55,6 4,54 106,54" fill="#312E81"/>
              <!-- Borde luminoso del techo -->
              <line x1="55" y1="6" x2="4"   y2="54" stroke="#818CF8" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="55" y1="6" x2="106" y2="54" stroke="#818CF8" stroke-width="2.2" stroke-linecap="round"/>

              <!-- Chimenea -->
              <rect x="68" y="16" width="12" height="26" rx="2" fill="#1E1B4B"/>
              <rect x="65" y="13" width="18" height="6"  rx="2" fill="#1E1B4B"/>
              <!-- Humo (círculos semitransparentes) -->
              <circle cx="72" cy="9"  r="3.5" fill="rgba(200,210,255,0.25)"/>
              <circle cx="75" cy="5"  r="2.5" fill="rgba(200,210,255,0.18)"/>

              <!-- Marco del laptop (bisel oscuro) -->
              <rect x="23" y="55" width="64" height="38" rx="5" fill="#1E1B4B"/>

              <!-- Pantalla -->
              <rect x="27" y="59" width="56" height="30" rx="3" fill="#075985"/>
              <!-- Brillo superior de pantalla -->
              <rect x="27" y="59" width="56" height="8" rx="3" fill="rgba(255,255,255,0.07)"/>

              <!-- Líneas de código en pantalla -->
              <rect x="31" y="63" width="22" height="2.5" rx="1.2" fill="#38BDF8"/>
              <rect x="56" y="63" width="13" height="2.5" rx="1.2" fill="#FCD34D"/>
              <rect x="31" y="68" width="17" height="2.5" rx="1.2" fill="#86EFAC"/>
              <rect x="51" y="68" width="15" height="2.5" rx="1.2" fill="#38BDF8"/>
              <rect x="31" y="73" width="29" height="2.5" rx="1.2" fill="#C4B5FD"/>
              <rect x="31" y="78" width="19" height="2.5" rx="1.2" fill="#38BDF8"/>
              <!-- Cursor parpadeante (blanco) -->
              <rect x="53" y="78" width="2.5" height="2.5" rx="0.5" fill="white" opacity="0.9"/>

              <!-- Base del teclado -->
              <rect x="19" y="93" width="72" height="9" rx="4" fill="#312E81"/>
              <!-- Bisagra (línea entre pantalla y teclado) -->
              <rect x="34" y="93" width="42" height="2.5" rx="1" fill="#1E1B4B"/>
              <!-- Touchpad -->
              <rect x="42" y="96" width="26" height="4" rx="2" fill="#3730A3"/>
            </svg>
          </div>
          <h1>Actividad CES en casa</h1>
          <p class="subtitle">Video 1 · Video 2 · Video 3</p>
          <p class="subtitle">45 Preguntas — 50 Puntos</p>
        </div>
        <form id="login-form" class="login-form" novalidate>
          <div class="field">
            <label>C.C. / TID *</label>
            <input required name="cc" type="text" placeholder="Número de identificación" autocomplete="off"/>
          </div>
          <div class="field-row">
            <div class="field">
              <label>Nombre *</label>
              <input required name="name" type="text" placeholder="Juan"/>
            </div>
            <div class="field">
              <label>Apellidos *</label>
              <input required name="lastName" type="text" placeholder="Pérez"/>
            </div>
          </div>
          <div class="field">
            <label>Programa *</label>
            <input required name="program" type="text" placeholder="Ingeniería de Sistemas"/>
          </div>
          <div class="field">
            <label>Correo *</label>
            <input required name="email" type="email" placeholder="juan@email.com"/>
          </div>
          <button type="submit" class="btn btn-primary btn-lg">Iniciar Evaluación →</button>
        </form>
      </div>
    </div>`;
  }

  // ────────────────────────────────────────────────────
  // PANTALLA: QUIZ
  // ────────────────────────────────────────────────────
  function renderQuiz() {
    const q   = QUIZ_QUESTIONS[state.current];
    const ans = state.answers[q.id] || {};
    const done = answeredCount();
    const pct  = Math.round((done / QUIZ_QUESTIONS.length) * 100);

    // Sección progress sidebar
    const sectionProgress = QUIZ_SECTIONS.map(sec => {
      const secQs      = QUIZ_QUESTIONS.filter(x => x.section === sec.id);
      const secDone    = secQs.filter(x => {
        const a = state.answers[x.id] || {};
        return x.blanks.every(b => a[b.id] !== undefined);
      }).length;
      return `
        <div class="sec-item">
          <span class="sec-dot" style="background:${sec.color}"></span>
          <span class="sec-name">${sec.name}</span>
          <span class="sec-count">${secDone}/${secQs.length}</span>
        </div>`;
    }).join("");

    // Opciones por cada espacio en blanco
    const blanksHtml = q.blanks.map(b => {
      const selected = ans[b.id];
      const optsHtml = b.options.map((opt, idx) => {
        const letter  = String.fromCharCode(65 + idx);
        const active  = selected === opt ? "active" : "";
        return `<button class="opt-btn ${active}"
                  data-qid="${q.id}" data-blank="${b.id}" data-val="${escHtml(opt)}">
                  <span class="opt-letter">${letter}</span>
                  <code>${escHtml(opt)}</code>
                </button>`;
      }).join("");
      return `
        <div class="blank-row">
          <span class="blank-label">Espacio [${b.id}]:</span>
          <div class="opts">${optsHtml}</div>
        </div>`;
    }).join("");

    const isLast    = state.current === QUIZ_QUESTIONS.length - 1;
    const allFilled = q.blanks.every(b => ans[b.id] !== undefined);

    return `
    <div class="screen-quiz">
      <!-- Header -->
      <header class="quiz-header">
        <div class="header-left">
          <span class="header-title">Actividad CES en casa</span>
          <span class="header-user">${state.user.name} ${state.user.lastName}</span>
        </div>
        <div class="header-right">
          <span class="progress-label">Completadas: ${done}/${QUIZ_QUESTIONS.length}</span>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </header>

      <div class="quiz-body">
        <!-- Pregunta principal -->
        <div class="question-card">
          <div class="q-meta">
            <span class="q-num">Pregunta ${state.current + 1} / ${QUIZ_QUESTIONS.length}</span>
            <span class="q-sec" style="background:${sectionColor(q.section)}20;color:${sectionColor(q.section)};border:1px solid ${sectionColor(q.section)}40">
              ${sectionName(q.section)}
            </span>
            <span class="q-pts">${q.points} pt${q.points > 1 ? "s" : ""}</span>
            <span class="q-topic">${q.topic}</span>
          </div>

          <p class="q-text">${escHtml(q.question)}</p>

          <pre class="code-block"><code>${renderCode(q.code, q.id)}</code></pre>

          <div class="blanks-section">
            <p class="blanks-hint">Selecciona la opción correcta para cada espacio:</p>
            ${blanksHtml}
          </div>

          <div class="q-nav">
            <button id="btn-prev" class="btn btn-secondary" ${state.current === 0 ? "disabled" : ""}>
              ← Anterior
            </button>
            <div class="q-dots">
              ${QUIZ_QUESTIONS.slice(Math.max(0, state.current - 2), state.current + 3).map((x, i) => {
                const realIdx = Math.max(0, state.current - 2) + i;
                const isActive  = realIdx === state.current;
                const isDone = x.blanks.every(b => (state.answers[x.id] || {})[b.id] !== undefined);
                return `<span class="dot ${isActive ? "dot-active" : ""} ${isDone ? "dot-done" : ""}"></span>`;
              }).join("")}
            </div>
            ${isLast
              ? `<button id="btn-submit" class="btn btn-success" ${!allFilled ? "disabled" : ""}>
                   Finalizar ✓
                 </button>`
              : `<button id="btn-next" class="btn btn-primary">
                   Siguiente →
                 </button>`
            }
          </div>
          ${isLast && !allFilled
            ? `<p class="warn-msg">⚠ Completa todos los espacios para finalizar.</p>`
            : ""}
        </div>

        <!-- Sidebar de secciones -->
        <aside class="sidebar">
          <h3>Secciones</h3>
          ${sectionProgress}
          <div class="sidebar-total">
            <span>Total respondidas</span>
            <strong>${done} / ${QUIZ_QUESTIONS.length}</strong>
          </div>
        </aside>
      </div>
    </div>`;
  }

  // ────────────────────────────────────────────────────
  // PANTALLA: RESULTADO
  // ────────────────────────────────────────────────────
  function renderResult() {
    const s   = score();
    const pct = Math.round((s / TOTAL_PTS) * 100);
    const u   = state.user;

    const bySection = QUIZ_SECTIONS.map(sec => {
      const secQs    = QUIZ_QUESTIONS.filter(q => q.section === sec.id);
      const secScore = secQs.reduce((t, q) => {
        const a = state.answers[q.id] || {};
        return t + (q.blanks.every(b => a[b.id] === b.correct) ? q.points : 0);
      }, 0);
      const maxScore = secQs.reduce((t, q) => t + q.points, 0);
      const spct     = Math.round((secScore / maxScore) * 100);
      return `
        <div class="sec-result">
          <div class="sec-result-header">
            <span style="color:${sec.color}">${sec.name}</span>
            <span>${secScore}/${maxScore}</span>
          </div>
          <div class="mini-bar"><div style="width:${spct}%;background:${sec.color}"></div></div>
        </div>`;
    }).join("");

    const pythonLogo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110" width="96" height="96" aria-label="Actividad en casa">
              <!-- Sombra base -->
              <ellipse cx="55" cy="107" rx="36" ry="4" fill="rgba(0,0,0,0.22)"/>
              <!-- Cuerpo de la casa -->
              <rect x="14" y="50" width="82" height="56" rx="4" fill="#4338CA"/>
              <!-- Techo -->
              <polygon points="55,6 4,54 106,54" fill="#312E81"/>
              <!-- Borde luminoso del techo -->
              <line x1="55" y1="6" x2="4"   y2="54" stroke="#818CF8" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="55" y1="6" x2="106" y2="54" stroke="#818CF8" stroke-width="2.2" stroke-linecap="round"/>
              <!-- Chimenea -->
              <rect x="68" y="16" width="12" height="26" rx="2" fill="#1E1B4B"/>
              <rect x="65" y="13" width="18" height="6"  rx="2" fill="#1E1B4B"/>
              <!-- Humo -->
              <circle cx="72" cy="9"  r="3.5" fill="rgba(200,210,255,0.25)"/>
              <circle cx="75" cy="5"  r="2.5" fill="rgba(200,210,255,0.18)"/>
              <!-- Marco del laptop -->
              <rect x="23" y="55" width="64" height="38" rx="5" fill="#1E1B4B"/>
              <!-- Pantalla -->
              <rect x="27" y="59" width="56" height="30" rx="3" fill="#075985"/>
              <!-- Brillo pantalla -->
              <rect x="27" y="59" width="56" height="8" rx="3" fill="rgba(255,255,255,0.07)"/>
              <!-- Líneas de código -->
              <rect x="31" y="63" width="22" height="2.5" rx="1.2" fill="#38BDF8"/>
              <rect x="56" y="63" width="13" height="2.5" rx="1.2" fill="#FCD34D"/>
              <rect x="31" y="68" width="17" height="2.5" rx="1.2" fill="#86EFAC"/>
              <rect x="51" y="68" width="15" height="2.5" rx="1.2" fill="#38BDF8"/>
              <rect x="31" y="73" width="29" height="2.5" rx="1.2" fill="#C4B5FD"/>
              <rect x="31" y="78" width="19" height="2.5" rx="1.2" fill="#38BDF8"/>
              <!-- Cursor -->
              <rect x="53" y="78" width="2.5" height="2.5" rx="0.5" fill="white" opacity="0.9"/>
              <!-- Base del teclado -->
              <rect x="19" y="93" width="72" height="9" rx="4" fill="#312E81"/>
              <!-- Bisagra -->
              <rect x="34" y="93" width="42" height="2.5" rx="1" fill="#1E1B4B"/>
              <!-- Touchpad -->
              <rect x="42" y="96" width="26" height="4" rx="2" fill="#3730A3"/>
            </svg>`;

    return `
    <div class="screen-result">
      <div class="result-card">
        <div class="result-emoji">${pythonLogo}</div>
        <h1>Evaluación Completada</h1>
        <p class="result-sub">Los resultados han sido registrados.</p>

        <div class="score-box">
          <div class="score-num">${s}</div>
          <div class="score-denom">/ ${TOTAL_PTS} puntos</div>
          <div class="score-pct">${pct}%</div>
        </div>

        <div class="result-sections">
          <h3>Detalle por sección</h3>
          ${bySection}
        </div>

        <div class="result-info">
          <p><strong>Estudiante:</strong> ${escHtml(u.name)} ${escHtml(u.lastName)}</p>
          <p><strong>CC / TID:</strong> ${escHtml(u.cc)}</p>
          <p><strong>Programa:</strong> ${escHtml(u.program)}</p>
          <p><strong>Correo:</strong> ${escHtml(u.email)}</p>
          <p><strong>Fecha:</strong> ${new Date().toLocaleString("es-CO")}</p>
        </div>

        <button id="btn-restart" class="btn btn-secondary">↺ Nueva Evaluación</button>
      </div>
    </div>`;
  }

  // ────────────────────────────────────────────────────
  // RENDER PRINCIPAL
  // ────────────────────────────────────────────────────
  function render() {
    const root = document.getElementById("root");
    switch (state.screen) {
      case "login":  root.innerHTML = renderLogin();  break;
      case "quiz":   root.innerHTML = renderQuiz();   break;
      case "result": root.innerHTML = renderResult(); break;
    }
    attachEvents();
  }

  // ────────────────────────────────────────────────────
  // EVENTOS
  // ────────────────────────────────────────────────────
  function attachEvents() {
    if (state.screen === "login") {
      $("login-form").addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        state.user = {
          cc:       fd.get("cc").trim(),
          name:     fd.get("name").trim(),
          lastName: fd.get("lastName").trim(),
          program:  fd.get("program").trim(),
          email:    fd.get("email").trim(),
        };
        state.screen  = "quiz";
        state.current = 0;
        render();
      });
    }

    if (state.screen === "quiz") {
      // Opciones de respuesta
      document.querySelectorAll(".opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const qid   = parseInt(btn.dataset.qid);
          const blank = parseInt(btn.dataset.blank);
          const val   = btn.dataset.val;

          if (!state.answers[qid]) state.answers[qid] = {};

          // Toggle: si ya está seleccionado, deseleccionar
          if (state.answers[qid][blank] === val) {
            delete state.answers[qid][blank];
          } else {
            state.answers[qid][blank] = val;
          }
          render();
        });
      });

      // Navegación
      const prev = $("btn-prev");
      const next = $("btn-next");
      const sub  = $("btn-submit");

      if (prev) prev.addEventListener("click", () => { state.current--; render(); });
      if (next) next.addEventListener("click", () => { state.current++; render(); });
      if (sub)  sub.addEventListener("click",  submitQuiz);
    }

    if (state.screen === "result") {
      $("btn-restart").addEventListener("click", () => {
        state.screen  = "login";
        state.user    = null;
        state.answers = {};
        state.current = 0;
        render();
      });
    }
  }

  // ────────────────────────────────────────────────────
  // ENVÍO FINAL
  // ────────────────────────────────────────────────────
  function submitQuiz() {
    const s = score();
    const u = state.user;

    // Enviar a Google Forms (definido en sheets-integration.js)
    if (typeof window.submitQuizResults === "function") {
      window.submitQuizResults({
        cedula:   u.cc,
        nombre:   u.name,
        apellido: u.lastName,
        email:    u.email,
        programa: u.program,
        nota:     s,
        total:    TOTAL_PTS,
        porcentaje: ((s / TOTAL_PTS) * 100).toFixed(1) + "%",
      });
    }

    state.screen = "result";
    render();
  }

  // ────────────────────────────────────────────────────
  // ARRANQUE
  // ────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", render);
})();
