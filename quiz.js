// ManuBTI quiz logic — MIT licensed. Quiz content: CC BY 4.0.
// See LICENSE, CONTENT_LICENSE.md, and SOURCE.md.

(function () {
  const { DIMENSIONS, QUESTIONS, PERSONALITIES } = window.MANU_DATA;

  // --- i18n ---
  const I18N = {
    zh: {
      entryTitle:    '发现你的 ManuBTI',
      entrySub:      '12 道题 · 3 分钟 · 27 种组合',
      pageSubtitle:  '哪一个民族传统的世界观，最契合你的灵魂？',
      yourManuBTI:   '你的 ManuBTI',
      retake:        '🔁 再测一次',
      close:         '✕ 关闭',
      todayLabel:    '今日 ManuBTI',
      disclaimer:    '本测评始终以 <strong>文化</strong>，而非医学方式提问。Manu 是一项文化教育产品——绝非健康建议。',
    },
    en: {
      entryTitle:    'Discover Your ManuBTI',
      entrySub:      '12 questions · 3 min · 27 combinations',
      pageSubtitle:  'Which ethnic tradition\'s worldview resonates with your soul?',
      yourManuBTI:   'Your ManuBTI',
      retake:        '🔁 Retake',
      close:         '✕ Close',
      todayLabel:    'Today\'s ManuBTI',
      disclaimer:    'Questions are always posed <strong>culturally, not medically</strong>. Manu is a cultural-education product — never health advice.',
    }
  };

  function detectLang() {
    try {
      const stored = localStorage.getItem('manu_bti_lang');
      if (stored === 'zh' || stored === 'en') return stored;
      const nav = (navigator.language || '').toLowerCase();
      return nav.startsWith('zh') ? 'zh' : 'en';
    } catch (e) { return 'zh'; }
  }

  let lang = detectLang();

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N['zh'][key]) || key;
  }

  function setLang(next) {
    if (next !== 'zh' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem('manu_bti_lang', lang); } catch (e) {}
    updateStaticText();
    // Re-render current view if quiz is open
    if (overlay().classList.contains('open')) {
      if (quizState.result) showResult();
      else renderQuestion(quizState.currentQ, false);
    }
    const todayCard = $id('todayCard');
    if (quizState.result && todayCard && todayCard.classList.contains('visible')) {
      showTodayCard(quizState.result);
    }
  }

  function updateStaticText() {
    var el;
    el = $id('bttiTitle');   if (el) el.textContent = t('entryTitle');
    el = $id('bttiSub');     if (el) el.textContent = t('entrySub');
    el = $id('pageSubtitle');if (el) el.innerHTML  = t('pageSubtitle');
    el = $id('disclaimer');  if (el) el.innerHTML  = t('disclaimer');
    // Today card label
    el = document.querySelector('#todayCard .today-label');
    if (el) el.textContent = t('todayLabel');
    // Lang toggle button label
    el = $id('langToggle');
    if (el) el.textContent = lang === 'zh' ? 'EN' : '中';
  }

  // --- State ---
  let quizState = { currentQ: 0, scores: {}, answers: [], result: null };

  function resetQuiz() {
    quizState = {
      currentQ: 0,
      scores: { rhythm: [0, 0, 0], temperature: [0, 0, 0], connection: [0, 0, 0] },
      answers: [],
      result: null
    };
  }

  // --- DOM refs ---
  function $id(id) { return document.getElementById(id); }

  const overlay     = () => $id('quizOverlay');
  const content     = () => $id('quizContent');
  const progressText= () => $id('quizProgressText');
  const progressFill= () => $id('quizProgressFill');

  // --- Open / Close ---
  function openQuiz() {
    resetQuiz();
    const saved = sessionStorage.getItem('manu_bti_result');
    if (saved) {
      try { quizState.result = JSON.parse(saved); } catch (e) {}
    } else {
      quizState.result = null;
    }
    overlay().classList.add('open');
    document.body.style.overflow = 'hidden';
    if (quizState.result) showResult();
    else renderQuestion(0);
  }

  function closeQuiz() {
    overlay().classList.remove('open');
    document.body.style.overflow = '';
    if (quizState.result) showTodayCard(quizState.result);
  }

  // Close on backdrop click / Escape
  document.addEventListener('click', function (e) {
    if (e.target === overlay()) closeQuiz();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay().classList.contains('open')) closeQuiz();
  });

  // --- Render Question ---
  function renderQuestion(idx, animate) {
    quizState.currentQ = idx;
    const q = QUESTIONS[idx];
    const qText = lang === 'en' && q.q_en ? q.q_en : q.q;
    const opts  = lang === 'en' && q.opts_en ? q.opts_en : q.opts;
    const progress = Math.round((idx + 1) / QUESTIONS.length * 100);
    progressText().textContent = (idx + 1) + ' / ' + QUESTIONS.length;
    progressFill().style.width = progress + '%';

    let html = '<div class="quiz-content';
    if (animate) html += ' q-slide-in';
    html += '">';
    html += '<div class="quiz-q">' + escape(qText) + '</div>';
    html += '<div class="quiz-options">';
    const letters = ['A', 'B', 'C'];
    opts.forEach((opt, i) => {
      html += '<div class="quiz-option" data-idx="' + i + '"><span class="opt-letter">'
            + letters[i] + '</span>' + escape(opt) + '</div>';
    });
    html += '</div></div>';

    content().innerHTML = html;
    content().querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', function () {
        handleAnswer(idx, parseInt(this.dataset.idx, 10));
      });
    });
  }

  // --- Handle Answer ---
  function handleAnswer(qIdx, choiceIdx) {
    content().querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    content().querySelector('.quiz-option[data-idx="' + choiceIdx + '"]').classList.add('selected');

    const q = QUESTIONS[qIdx];
    quizState.scores[q.dim][choiceIdx]++;
    quizState.answers.push({ q: qIdx, dim: q.dim, choice: choiceIdx });

    const inner = content().querySelector('.quiz-content');
    inner.classList.add('q-slide-out');

    setTimeout(() => {
      if (qIdx < QUESTIONS.length - 1) renderQuestion(qIdx + 1, true);
      else {
        const result = calculateResult();
        quizState.result = result;
        try { sessionStorage.setItem('manu_bti_result', JSON.stringify(result)); } catch (e) {}
        showResult();
      }
    }, 250);
  }

  // --- Calculate Result (argmax + first-max tie-break) ---
  // Ties are resolved to the first maximum (lower index), matching
  // Array.prototype.indexOf behaviour.
  function argmax(arr) {
    const m = Math.max.apply(null, arr);
    return arr.indexOf(m);
  }

  function calculateResult() {
    const rhythmIdx      = argmax(quizState.scores.rhythm);
    const temperatureIdx = argmax(quizState.scores.temperature);
    const connectionIdx  = argmax(quizState.scores.connection);

    const rKey = DIMENSIONS[0].types[rhythmIdx].key;
    const tKey = DIMENSIONS[1].types[temperatureIdx].key;
    const cKey = DIMENSIONS[2].types[connectionIdx].key;
    const key  = rKey + '-' + tKey + '-' + cKey;

    const personality = PERSONALITIES[key];
    return {
      key,
      name:  personality.name,
      eng:   personality.eng,
      emoji: personality.emoji,
      desc:  personality.desc,
      desc_en: personality.desc_en,
      subtypes: [
        DIMENSIONS[0].types[rhythmIdx],
        DIMENSIONS[1].types[temperatureIdx],
        DIMENSIONS[2].types[connectionIdx]
      ]
    };
  }

  // --- Show Result ---
  function subtypeName(subtype) {
    let source = subtype;
    // Results saved before name_en was added only contain the Chinese name.
    // Resolve them against current source data so they translate immediately.
    for (let i = 0; i < DIMENSIONS.length; i++) {
      const match = DIMENSIONS[i].types.find(type => type.key === subtype.key);
      if (match) { source = match; break; }
    }
    return lang === 'en' && source.name_en ? source.name_en : source.name;
  }

  function showResult() {
    const r = quizState.result;
    // Resolve the portrait from source data so older session results also gain
    // newly added translations without requiring the user to retake the quiz.
    const personality = PERSONALITIES[r.key] || r;
    const resultDesc = lang === 'en' && personality.desc_en
      ? personality.desc_en
      : personality.desc || r.desc;
    progressText().textContent = t('yourManuBTI');
    progressFill().style.width = '100%';

    let html = '<div class="quiz-content q-slide-in">';
    html += '<div class="quiz-result">';
    html += '<div class="result-emoji">' + r.emoji + '</div>';
    html += '<div class="result-name">' + escape(r.name) + '</div>';
    html += '<div class="result-eng">'  + escape(r.eng)  + '</div>';
    html += '<div class="result-desc">' + escape(resultDesc) + '</div>';
    html += '<div class="result-subtypes">';
    r.subtypes.forEach(s => {
      html += '<div class="result-subtype">' + s.emoji + ' ' + escape(subtypeName(s)) + '</div>';
    });
    html += '</div>';
    html += '<button class="btn quiz-done-btn" onclick="window.MANU_QUIZ.retakeQuiz()">' + t('retake') + '</button>';
    html += '<button class="btn primary quiz-done-btn" onclick="window.MANU_QUIZ.closeQuiz()">' + t('close') + '</button>';
    html += '</div></div>';

    content().innerHTML = html;
  }

  function retakeQuiz() {
    resetQuiz();
    quizState.result = null;
    sessionStorage.removeItem('manu_bti_result');
    const tc = $id('todayCard');
    if (tc) tc.classList.remove('visible');
    renderQuestion(0);
  }

  // --- Today card (post-quiz persistent reminder on the page) ---
  function showTodayCard(result) {
    const tc = $id('todayCard');
    if (!tc) return;
    $id('todayEmoji').textContent = result.emoji;
    $id('todayName').textContent  = result.name + ' · ' + result.eng;
    $id('todaySubs').textContent  = result.subtypes.map(s => s.emoji + ' ' + subtypeName(s)).join('  ');
    // Refresh the label (may have changed language while card was hidden)
    const label = document.querySelector('#todayCard .today-label');
    if (label) label.textContent = t('todayLabel');
    tc.classList.add('visible');
  }

  function dismissTodayCard() {
    const tc = $id('todayCard');
    if (tc) tc.classList.remove('visible');
  }

  function reopenResult() {
    if (!quizState.result) {
      const saved = sessionStorage.getItem('manu_bti_result');
      if (saved) {
        try { quizState.result = JSON.parse(saved); } catch (e) {
          // Corrupted session data — clear it and start fresh.
          sessionStorage.removeItem('manu_bti_result');
          resetQuiz();
          overlay().classList.add('open');
          document.body.style.overflow = 'hidden';
          renderQuestion(0);
          return;
        }
      } else return;
    }
    overlay().classList.add('open');
    document.body.style.overflow = 'hidden';
    showResult();
  }

  // --- Bind entry card ---
  document.addEventListener('DOMContentLoaded', function () {
    updateStaticText();

    const entry = $id('bttiEntry');
    if (entry) entry.addEventListener('click', openQuiz);

    // Language toggle
    const langToggle = $id('langToggle');
    if (langToggle) langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setLang(lang === 'zh' ? 'en' : 'zh');
    });

    const todayClose = document.querySelector('#todayCard .today-close');
    if (todayClose) todayClose.addEventListener('click', function (e) {
      e.stopPropagation();
      dismissTodayCard();
    });
    const todayCard = $id('todayCard');
    if (todayCard) todayCard.addEventListener('click', reopenResult);

    // Restore today's card from session
    try {
      const saved = sessionStorage.getItem('manu_bti_result');
      if (saved) {
        const r = JSON.parse(saved);
        quizState.result = r;
        showTodayCard(r);
      }
    } catch (e) {}
  });

  // --- Escape helper ---
  function escape(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // Expose
  window.MANU_QUIZ = { openQuiz, closeQuiz, retakeQuiz, calculateResult, setLang, getLang: function () { return lang; } };
})();
