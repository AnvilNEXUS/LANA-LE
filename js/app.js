/* ==========================================================================
   js/app.js — Interactive State, 3D Flip Wave Controller, Drawers & Journal
   Zero-build Vanilla JS · LocalStorage Persistence · JSON Backup/Restore
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_KEY = 'lana_le_illuminated_dossier_v1';
  var D = global.LANA_DATA;
  var G = global.LANA_GLOSSARY;
  var E = global.LANA_ENGINE;
  var V = global.LANA_VISUALS;

  var NOW = new Date();
  var INIT_YEAR = Math.min(2031, Math.max(2026, NOW.getFullYear()));
  var INIT_MONTH = (NOW.getFullYear() >= 2026 && NOW.getFullYear() <= 2031) ? (NOW.getMonth() + 1) : 1;
  var INIT_DAY = (NOW.getFullYear() >= 2026 && NOW.getFullYear() <= 2031) ? NOW.getDate() : 1;

  var PAGES = [
    { id: 'overview', num: '01', en: 'Overview & Signature', vi: 'Tổng Quan & Chữ Ký', descEn: 'Executive portrait, live daily alignment & Signature Matrix.', descVi: 'Chân dung tổng quan, nhịp hôm nay & Ma trận Chữ ký.' },
    { id: 'blueprint', num: '02', en: 'The Big Six Blueprint', vi: 'Lục Trụ Cốt Lõi', descEn: 'Life Path 33/6, Expression, Soul Urge, Personality, Birthday & Maturity.', descVi: 'Đường Đời 33/6, Sứ Mệnh, Linh Hồn, Nhân Cách, Ngày Sinh & Trưởng Thành.' },
    { id: 'name-shift', num: '03', en: 'Deep Name Architecture', vi: 'Cấu Trúc Tên Chuyên Sâu', descEn: 'Interactive letter workbench, Inclusion 1–9, Planes, Modes & Bridges.', descVi: 'Bàn soi chữ cái, Bảng Tần suất 1–9, Mặt phẳng, Hành vi & Cầu nối.' },
    { id: 'grid', num: '04', en: 'Pythagorean 3×3 Grid', vi: 'Biểu Đồ Ngày Sinh 3×3', descEn: 'David Phillips 3×3 grid, glowing Arrows & LANA LE load relief gauge.', descVi: 'Lưới 3×3 chuẩn David Phillips, các Mũi tên & thước giảm tải LANA LE.' },
    { id: 'karmic-masters', num: '05', en: 'Master Dial & Karmic Audit', vi: 'Bậc Thầy & Nợ Nghiệp', descEn: 'Interactive 33/11/22 Voltage Dial & empowering Karmic Debt reframers.', descVi: 'Đồng hồ điện áp 33/11/22 & thấu hiểu chuyển hóa Nợ Nghiệp.' },
    { id: 'timeline', num: '06', en: 'Lifespan Timeline', vi: 'Dòng Thời Gian Cuộc Đời', descEn: 'Age 0–74 scrubber, Periods, Pinnacles, Challenges & Letter Transits.', descVi: 'Thanh tuổi 0–74, Giai đoạn, Đỉnh cao, Thử thách & Chuyển vận chữ cái.' },
    { id: 'calendar', num: '07', en: 'Calendar & 2027 Compass', vi: 'Lịch Vận Trình & 2027', descEn: 'Real-time 2026–2031 calendar, 6-year trajectory & .ics export.', descVi: 'Lịch thực tế 2026–2031, quỹ đạo 6 năm & xuất lịch mốc .ics.' },
    { id: 'chaldean', num: '08', en: 'East-Meets-West Chaldean', vi: 'Lăng Kính Chaldean', descEn: '1–8 phonetic comparison, LANA LE invariance & Cheiro vs. Goodman.', descVi: 'Đối chiếu âm vị 1–8, tính bất biến LANA LE & Cheiro vs. Goodman.' },
    { id: 'playbook', num: '09', en: 'Playbook & Private Journal', vi: 'Cẩm Nang & Nhật Ký', descEn: 'Four creative paradoxes, alignment checklists & local reflections.', descVi: 'Bốn nghịch lý sáng tạo, danh mục ứng dụng & nhật ký riêng tư.' }
  ];

  var state = {
    activePage: 'overview',
    theme: 'light',
    lang: 'en',
    perspective: 'all',
    method: 'horizontal',
    talentSlider: 55,
    workbenchFilter: 'all',
    culturalLens: 'cultural',
    selectedTile: { name: 'birth', idx: 0 },
    planesTab: 'planes',
    gridLayer: 'daily',
    selectedGridDigit: 8,
    selectedMaster: '33',
    masterVoltage: 50,
    selectedAge: 68,
    transitMapping: 'cultural',
    selectedTrajYear: 2027,
    calYear: INIT_YEAR,
    calMonth: INIT_MONTH,
    calDay: INIT_DAY,
    monthFilter2027: 'all',
    chaldeanLens: 'goodman',
    glossaryCat: 'all',
    glossaryQuery: '',
    journal: {
      checks: {},
      notes: {}
    }
  };

  /* -------------------- Persistence & Toast Helpers -------------------- */
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (saved.theme === 'dark' || saved.theme === 'light') state.theme = saved.theme;
      if (saved.lang === 'vi' || saved.lang === 'en') state.lang = saved.lang;
      if (saved.method === 'horizontal' || saved.method === 'component') state.method = saved.method;
      if (saved.perspective === 'all' || saved.perspective === 'birth' || saved.perspective === 'daily') state.perspective = saved.perspective;
      if (saved.journal && typeof saved.journal === 'object') {
        state.journal.checks = saved.journal.checks || {};
        state.journal.notes = saved.journal.notes || {};
      }
    } catch (_err) {
      // Ignore malformed localStorage gracefully
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        lang: state.lang,
        method: state.method,
        perspective: state.perspective,
        journal: state.journal
      }));
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function showToast(msg) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    var el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3000);
  }

  function t(en, vi) {
    return state.lang === 'vi' ? vi : en;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formulaBtn(label, auditId, tone) {
    var cls = 'formula-trigger' + (tone ? ' tone-' + tone : '');
    return '<button type="button" class="' + cls + '" data-audit="' + auditId + '" title="' + t('Inspect step-by-step calculation', 'Xem đối chiếu công thức') + '">' +
      escapeHtml(label) + '<span class="formula-sigma" aria-hidden="true">∑</span></button>';
  }

  var FLIP_ICON_SVG =
    '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M2.5 7.5a5.5 5.5 0 0 1 9.6-3.6L13.5 5.3M13.5 2.5v2.8h-2.8M13.5 8.5a5.5 5.5 0 0 1-9.6 3.6L2.5 10.7M2.5 13.5v-2.8h2.8" />' +
    '</svg>';

  function buildFlipCard(opts) {
    var flipped = state.lang === 'vi' ? ' is-flipped' : '';
    var cls = 'flip-card' + flipped + (opts.extraClass ? ' ' + opts.extraClass : '');
    return (
      '<article class="' + cls + '" tabindex="0" role="region" aria-label="' + escapeHtml(opts.ariaLabel || 'Bilingual insight card') + '"' + (opts.id ? ' id="' + opts.id + '"' : '') + '>' +
        '<div class="flip-card-inner">' +
          '<div class="flip-face flip-face-front">' +
            '<span class="flip-cue" aria-hidden="true"><span class="active-lang-mark">EN</span> · VI ' + FLIP_ICON_SVG + '</span>' +
            opts.frontHtml +
          '</div>' +
          '<div class="flip-face flip-face-back">' +
            '<span class="flip-cue" aria-hidden="true">EN · <span class="active-lang-mark">VI</span> ' + FLIP_ICON_SVG + '</span>' +
            opts.backHtml +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* -------------------- Section 1: Overview & Signature Hero -------------------- */
  function renderOverview() {
    var container = document.getElementById('overview');
    if (!container) return;

    var todayCalc = E.getPersonalDay(NOW.getFullYear(), NOW.getMonth() + 1, NOW.getDate());
    var todayLabelEn = NOW.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    var todayLabelVi = NOW.toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });

    var heroCard = buildFlipCard({
      id: 'hero-flip-card',
      ariaLabel: 'Executive Archetype Portrait',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + D.hero.en.kicker + '</div>' +
          '<h1 id="heading-overview" class="hero-headline">' + D.hero.en.title + '</h1>' +
          '<p class="hero-subline">' + D.hero.en.subtitle + '</p>' +
        '</div>' +
        '<p class="card-body-prose">' + D.hero.en.p1 + '</p>' +
        '<p class="card-body-prose">' + D.hero.en.p2 + '</p>' +
        '<p class="card-body-prose">' + D.hero.en.p3 + '</p>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + D.hero.vi.kicker + '</div>' +
          '<h2 class="hero-headline">' + D.hero.vi.title + '</h2>' +
          '<p class="hero-subline">' + D.hero.vi.subtitle + '</p>' +
        '</div>' +
        '<p class="card-body-prose">' + D.hero.vi.p1 + '</p>' +
        '<p class="card-body-prose">' + D.hero.vi.p2 + '</p>' +
        '<p class="card-body-prose">' + D.hero.vi.p3 + '</p>'
    });

    var dimBirth = state.perspective === 'daily' ? ' col-dimmed' : '';
    var dimDaily = state.perspective === 'birth' ? ' col-dimmed' : '';

    var rowsHtml = D.signatureMatrix.map(function (row) {
      return (
        '<tr class="' + (row.resonance ? 'is-resonance-row' : '') + '">' +
          '<td><strong>' + t(row.metricEn, row.metricVi) + '</strong></td>' +
          '<td>' + (row.natal ? formulaBtn(row.natal.label, row.natal.auditId, row.natal.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td class="' + dimBirth + '">' + (row.birth ? formulaBtn(row.birth.label, row.birth.auditId, row.birth.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td class="' + dimDaily + '">' + (row.daily ? formulaBtn(row.daily.label, row.daily.auditId, row.daily.tone) : '<span style="opacity:.35">—</span>') + '</td>' +
          '<td>' + t(row.synthesisEn, row.synthesisVi) + '</td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      heroCard +
      '<div class="today-bar">' +
        '<div class="today-metrics">' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + t('Today’s Alignment', 'Nhịp Năng Lượng Hôm Nay') + ' · ' + t(todayLabelEn, todayLabelVi) + '</span>' +
            '<span class="today-metric-value">' + t('Personal Day ', 'Ngày Cá Nhân ') + todayCalc.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + t('Personal Month', 'Tháng Cá Nhân') + '</span>' +
            '<span class="today-metric-value">' + todayCalc.pm.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + t('Personal Year', 'Năm Cá Nhân') + ' (' + todayCalc.year + ')</span>' +
            '<span class="today-metric-value">' + todayCalc.py.component.display + '</span>' +
          '</div>' +
          '<div class="today-metric-item">' +
            '<span class="today-metric-label">' + t('Active Essence (Age ' + todayCalc.age + ')', 'Chu Kỳ Tinh Chất (Tuổi ' + todayCalc.age + ')') + '</span>' +
            '<span class="today-metric-value" style="color:var(--accent-indigo)">' + todayCalc.essence.display + '</span>' +
          '</div>' +
        '</div>' +
        '<a href="#calendar" class="today-cta">' + t('Open Daily Compass →', 'Mở Lịch Vận Trình →') + '</a>' +
      '</div>' +

      '<div class="surface-card" style="margin-top:1.35rem">' +
        '<div class="surface-card-header">' +
          '<div>' +
            '<h2 class="surface-card-title">' + t('Numerological Signature Matrix', 'Ma Trận Chữ Ký Thần Số Học') + '</h2>' +
            '<div class="meta-line">' +
              '<span>' + t('Natal: 1958-08-02', 'Ngày sinh: 02/08/1958') + '</span><span class="meta-sep">·</span>' +
              '<span>' + t('Click any ∑ figure to inspect step-by-step math', 'Nhấn vào bất kỳ con số ∑ nào để xem đối chiếu công thức') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="matrix-table-wrap">' +
          '<table class="editorial-table">' +
            '<thead>' +
              '<tr>' +
                '<th>' + t('Core Metric', 'Chỉ Số') + '</th>' +
                '<th>' + t('Natal (1958-08-02)', 'Ngày Sinh') + '</th>' +
                '<th class="' + dimBirth + '">LE THI LAN ANH</th>' +
                '<th class="' + dimDaily + '">LANA LE</th>' +
                '<th>' + t('Key Shift / Synthesis', 'Tổng Hợp Chuyển Dịch') + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="resonance-banner">' +
          '<div><strong>' + t('Master 11/2 Resonance Link:', 'Liên Kết Cộng Hưởng Bậc Thầy 11/2:') + '</strong> ' +
            t('Choosing LANA LE elevates her daily Personality directly to Master 11/2—bringing her activated Birth Maturity (11/2) right to the surface of everyday presence.',
              'Tên gọi LANA LE nâng Số Nhân Cách hằng ngày lên đúng Bậc Thầy 11/2—đưa nguồn sáng Số Trưởng Thành (11/2) tỏa rạng ngay trong giao tiếp thường nhật.') +
          '</div>' +
          '<div class="svg-frame" style="max-width:460px">' + V.renderResonanceConnectorSVG(state.lang) + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="folio-index-wrap">' +
        '<div class="surface-card-header" style="border-bottom:0;padding-bottom:.4rem">' +
          '<div>' +
            '<span class="section-kicker">' + t('Illuminated Folio Directory', 'Mục Lục Các Trang Hồ Sơ') + '</span>' +
            '<h2 class="surface-card-title">' + t('Explore Individual Dossier Pages', 'Khám Phá Từng Trang Chuyên Đề') + '</h2>' +
          '</div>' +
        '</div>' +
        '<div class="folio-index-grid">' +
          PAGES.slice(1).map(function (pg) {
            return (
              '<a href="#' + pg.id + '" class="folio-index-card">' +
                '<span class="folio-index-num">' + t('Page ', 'Trang ') + pg.num + '</span>' +
                '<span class="folio-index-title">' + t(pg.en, pg.vi) + '</span>' +
                '<span class="folio-index-desc">' + t(pg.descEn, pg.descVi) + '</span>' +
              '</a>'
            );
          }).join('') +
        '</div>' +
      '</div>';
  }

  /* -------------------- Section 2: The Big Six Core Blueprint -------------------- */
  function buildBigSixMiniVisual(item, faceLang) {
    var isVi = faceLang === 'vi';
    if (item.interactiveType === 'lifepath-toggle') {
      var activeVal = state.method === 'horizontal' ? '33/6' : '15/6';
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap">' +
            '<span class="meta-line"><strong>' + (isVi ? 'Chế độ đang xem:' : 'Active method:') + '</strong> ' + activeVal + ' (' + (isVi ? 'Cộng dọc 24/6' : 'Vertical 24/6') + ')</span>' +
            '<div class="segmented-control">' +
              '<button type="button" class="seg-btn ' + (state.method === 'horizontal' ? 'is-active' : '') + '" data-method="horizontal">33/6</button>' +
              '<button type="button" class="seg-btn ' + (state.method === 'component' ? 'is-active' : '') + '" data-method="component">15/6</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'talent-slider') {
      var v = state.talentSlider;
      var readout = v < 38
        ? (isVi ? 'Ưu tiên số 5 (Khám phá, du lịch, học hỏi mới)' : 'Leaning 5 (Agility, travel & fresh inquiry)')
        : (v > 64
          ? (isVi ? 'Ưu tiên số 9 (Cố vấn, di sản nhân văn, bao dung)' : 'Leaning 9 (Humanitarian mentorship & legacy)')
          : (isVi ? 'Giao hòa 5 ↔ 9 (Linh hoạt mở rộng kết hợp sẻ chia sâu sắc)' : 'Balanced 5 ↔ 9 (Curiosity fueling timeless mentorship)'));
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--ink-muted)">' +
            '<span>50/5 · LE THI LAN ANH</span><span>18/9 · LANA LE</span>' +
          '</div>' +
          '<input type="range" class="spectrum-range" min="0" max="100" value="' + v + '" data-talent-slider aria-label="Expression Talent Spectrum 5 to 9" />' +
          '<div style="font-size:.79rem;color:var(--accent-jade);font-weight:500" data-talent-readout>' + readout + '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'vowel-highlight') {
      var birthChips = D.letterTables.birthName.map(function (c) {
        return '<span class="letter-mini-chip ' + (c.type === 'Vowel' ? 'is-vowel' : '') + '">' + c.letter + '</span>';
      }).join('');
      var dailyChips = D.letterTables.dailyName.map(function (c) {
        return '<span class="letter-mini-chip ' + (c.type === 'Vowel' ? 'is-vowel' : '') + '">' + c.letter + '</span>';
      }).join('');
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="font-size:.75rem;color:var(--ink-muted)">' + (isVi ? 'Nguyên âm Khai sinh (E·I·A·A = 16/7) → Thường gọi (A·A·E = 7 thuần):' : 'Birth Vowels (E·I·A·A = 16/7) → Daily Vowels (A·A·E = Pure 7):') + '</div>' +
          '<div class="vowel-chip-row">' + birthChips + ' <span class="bigsix-shift-arrow">→</span> ' + dailyChips + '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'resonance-link') {
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="font-size:.8rem;color:var(--accent-indigo);font-weight:600">' +
            (isVi ? 'Cộng hưởng Bậc Thầy: Nhân Cách LANA LE (11/2) ↔ Số Trưởng Thành (11/2)' : 'Master Resonance: LANA LE Personality (11/2) ↔ Birth Maturity (11/2)') +
          '</div>' +
        '</div>'
      );
    }
    if (item.interactiveType === 'activated-meter') {
      return (
        '<div class="mini-interactive-strip no-flip">' +
          '<div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--accent-indigo);font-weight:600">' +
            '<span>' + (isVi ? 'Trạng thái kích hoạt Tuổi 68+' : 'Activation Status · Age 68+') + '</span><span>100% ' + (isVi ? 'Độ Chín Viên Mãn' : 'Fully Activated') + '</span>' +
          '</div>' +
          '<div style="height:6px;border-radius:99px;background:var(--border-hairline);overflow:hidden">' +
            '<div style="width:100%;height:100%;background:linear-gradient(90deg,var(--accent-gold),var(--accent-indigo))"></div>' +
          '</div>' +
        '</div>'
      );
    }
    return '';
  }

  function renderBlueprint() {
    var container = document.getElementById('blueprint');
    if (!container) return;

    var cardsHtml = D.bigSix.map(function (item) {
      function buildFace(faceLang) {
        var copy = item[faceLang];
        var isVi = faceLang === 'vi';
        var valRow = '';
        if (item.id === 'life-path') {
          var mainVal = state.method === 'horizontal' ? item.displayHoriz : item.displayComp;
          var altVal = state.method === 'horizontal' ? item.displayComp : item.displayHoriz;
          valRow = '<div class="bigsix-number-row">' +
            '<span class="bigsix-primary-val" style="color:var(--accent-indigo)">' + formulaBtn(mainVal, item.auditId, 'indigo') + '</span>' +
            '<span class="meta-line">' + formulaBtn(altVal, item.auditId, 'gold') + ' · ' + formulaBtn(item.displayVert, item.auditId, 'gold') + '</span>' +
          '</div>';
        } else {
          valRow = '<div class="bigsix-number-row">' +
            '<span class="bigsix-primary-val">' + formulaBtn(item.birthVal, item.auditId, item.tone) + '</span>' +
            '<span class="bigsix-shift-arrow">→</span>' +
            '<span class="bigsix-primary-val">' + formulaBtn(item.dailyVal, item.auditIdAlt || item.auditId, 'jade') + '</span>' +
          '</div>';
        }

        return (
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + copy.kicker + '</div>' +
            '<h3 class="card-title">' + copy.title + '</h3>' +
          '</div>' +
          valRow +
          buildBigSixMiniVisual(item, faceLang) +
          '<p class="card-body-prose">' + copy.summary + '</p>' +
          '<div class="card-split-notes">' +
            '<div><span class="note-block-label note-light">' + (isVi ? 'Biểu Hiện Ánh Sáng' : 'Light Expression') + '</span><div class="note-block-text">' + copy.light + '</div></div>' +
            '<div><span class="note-block-label note-shadow">' + (isVi ? 'Điểm Lưu Ý (Bóng Tối)' : 'Shadow Watch-Outs') + '</span><div class="note-block-text">' + copy.shadow + '</div></div>' +
          '</div>' +
          '<div class="card-integration"><strong>' + (isVi ? 'Tích Hợp Tuổi 68+:' : 'Late-60s Integration:') + '</strong> ' + copy.integration + '</div>'
        );
      }

      return buildFlipCard({
        id: 'bigsix-' + item.id,
        ariaLabel: item.en.title,
        frontHtml: buildFace('en'),
        backHtml: buildFace('vi')
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 02 · Core Architecture', 'Phần 02 · Lục Trụ Cốt Lõi') + '</span>' +
          '<h2 id="heading-blueprint" class="section-title">' + t('The Big Six Core Blueprint', 'Bộ Sáu Chỉ Số Cốt Lõi') + '</h2>' +
          '<p class="section-subtitle">' + t('Tap any card to flip between English and Vietnamese; click any ∑ figure to inspect step-by-step calculations.', 'Nhấn vào từng thẻ để lật xem Anh – Việt; nhấn vào con số ∑ để kiểm tra công thức chi tiết.') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="grid-2">' + cardsHtml + '</div>';
  }

  /* -------------------- Section 3: Deep Name Architecture -------------------- */
  function isTileSpecial(nameKey, pos) {
    if (state.culturalLens === 'cultural') {
      return nameKey === 'birth' && (pos === 6 || pos === 7 || pos === 9 || pos === 11);
    }
    if (state.culturalLens === 'literal') {
      return nameKey === 'birth' && (pos === 1 || pos === 2 || pos === 11);
    }
    return nameKey === 'daily' && (pos === 1 || pos === 2 || pos === 4 || pos === 6);
  }

  function tileMatchesFilter(item, nameKey) {
    if (state.workbenchFilter === 'all') return true;
    if (state.workbenchFilter === 'vowels') return item.type === 'Vowel';
    if (state.workbenchFilter === 'consonants') return item.type === 'Consonant';
    if (state.workbenchFilter === 'divergent') return item.pythagorean !== item.chaldean;
    if (state.workbenchFilter === 'special') return isTileSpecial(nameKey, item.position);
    return true;
  }

  function renderNameShift() {
    var container = document.getElementById('name-shift');
    if (!container) return;

    function buildTileRow(list, nameKey) {
      var html = '';
      var prevWord = null;
      list.forEach(function (item, idx) {
        if (prevWord !== null && prevWord !== item.word) {
          html += '<span class="word-divider" aria-hidden="true"></span>';
        }
        prevWord = item.word;
        var matched = tileMatchesFilter(item, nameKey);
        var isSel = state.selectedTile.name === nameKey && state.selectedTile.idx === idx;
        var isDiv = item.pythagorean !== item.chaldean;
        var isSpec = isTileSpecial(nameKey, item.position);
        var cls = 'letter-tile' +
          (isSel ? ' is-selected' : '') +
          (!matched ? ' is-dimmed' : '') +
          (isDiv && state.workbenchFilter === 'divergent' ? ' is-divergent' : '') +
          (isSpec && state.workbenchFilter === 'special' ? ' is-special' : '');

        html += '<button type="button" class="' + cls + '" data-tile-name="' + nameKey + '" data-tile-idx="' + idx + '">' +
          '<span class="tile-char">' + item.letter + '</span>' +
          '<span class="tile-vals">P' + item.pythagorean + '·C' + item.chaldean + '</span>' +
          '<span class="tile-role-dot">' + (item.type === 'Vowel' ? 'V' : 'C') + (isDiv ? ' ≠' : '') + '</span>' +
        '</button>';
      });
      return html;
    }

    var selList = state.selectedTile.name === 'daily' ? D.letterTables.dailyName : D.letterTables.birthName;
    var selItem = selList[state.selectedTile.idx] || selList[0];
    var lens = D.deepName.culturalLenses[state.culturalLens];

    var lessonsHtml = D.deepName.karmicLessons.map(function (ls) {
      var copy = ls[state.lang];
      return (
        '<div class="lesson-comp-item">' +
          '<strong>' + copy.title + '</strong>' +
          '<p style="font-size:.83rem;margin:.35rem 0 0">' + copy.desc + '</p>' +
          '<span class="comp-status-text">✓ ' + copy.comp + '</span>' +
        '</div>'
      );
    }).join('');

    var subCardsHtml = D.deepName.subCards.map(function (sc) {
      return buildFlipCard({
        id: 'deep-' + sc.id,
        ariaLabel: sc.en.title,
        frontHtml:
          '<div class="flip-face-header"><div class="card-kicker">' + sc.en.kicker + '</div><h3 class="card-title">' + sc.en.title + '</h3></div>' +
          '<p class="card-body-prose">' + sc.en.body + '</p>' +
          '<div>' + formulaBtn('Inspect Calculation', sc.auditId, 'gold') + '</div>',
        backHtml:
          '<div class="flip-face-header"><div class="card-kicker">' + sc.vi.kicker + '</div><h3 class="card-title">' + sc.vi.title + '</h3></div>' +
          '<p class="card-body-prose">' + sc.vi.body + '</p>' +
          '<div>' + formulaBtn('Xem Công Thức', sc.auditId, 'gold') + '</div>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 03 · Vibrational Shift', 'Phần 03 · Cấu Trúc Tên Chuyên Sâu') + '</span>' +
          '<h2 id="heading-name-shift" class="section-title">' + t('Deep Name Architecture & Letter Workbench', 'Bàn Soi Chữ Cái & Chuyển Dịch Năng Lượng Tên') + '</h2>' +
          '<p class="section-subtitle">' + t('Compare LE THI LAN ANH (11 letters) with LANA LE (6 letters) across vowels, cultural ordering, Inclusion frequencies, and Decoz Planes/Modes.', 'Đối chiếu LE THI LAN ANH (11 chữ cái) với LANA LE (6 chữ cái) qua nguyên âm, thứ tự văn hóa, Bảng Tần suất và Mặt phẳng Biểu đạt.') + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card stack-md">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.85rem">' +
          '<div class="segmented-control" role="group" aria-label="Letter Filter">' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'all' ? 'is-active' : '') + '" data-wb-filter="all">' + t('All Letters', 'Tất cả') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'vowels' ? 'is-active' : '') + '" data-wb-filter="vowels">' + t('Vowels', 'Nguyên âm') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'consonants' ? 'is-active' : '') + '" data-wb-filter="consonants">' + t('Consonants', 'Phụ âm') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'special' ? 'is-active' : '') + '" data-wb-filter="special">' + t('Cornerstone / Capstone / 1st Vowel', 'Đầu / Cuối / Nguyên âm đầu') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.workbenchFilter === 'divergent' ? 'is-active' : '') + '" data-wb-filter="divergent">' + t('Chaldean Divergences (T·H·I)', 'Khác biệt Chaldean (T·H·I)') + '</button>' +
          '</div>' +

          '<div class="segmented-control" role="group" aria-label="Cultural Lens">' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'cultural' ? 'is-active' : '') + '" data-cultural-lens="cultural">' + t('Vietnamese Given: ANH / LAN ANH', 'Tên Việt: ANH / LAN ANH') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'literal' ? 'is-active' : '') + '" data-cultural-lens="literal">' + t('Literal: LE…ANH', 'Văn bản: LE…ANH') + '</button>' +
            '<button type="button" class="seg-btn ' + (state.culturalLens === 'daily' ? 'is-active' : '') + '" data-cultural-lens="daily">' + t('Western Daily: LANA LE', 'Thường gọi: LANA LE') + '</button>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="meta-line" style="margin-bottom:.5rem"><strong>LE THI LAN ANH</strong><span class="meta-sep">·</span><span>11 ' + t('letters (4V · 7C)', 'chữ cái (4NÂ · 7PÂ)') + '</span><span class="meta-sep">·</span>' + formulaBtn('50/5 · 23/5', 'expression-birth', 'gold') + '</div>' +
          '<div class="workbench-tiles-row">' + buildTileRow(D.letterTables.birthName, 'birth') + '</div>' +
        '</div>' +

        '<div>' +
          '<div class="meta-line" style="margin-bottom:.5rem"><strong>LANA LE</strong><span class="meta-sep">·</span><span>6 ' + t('letters (3V · 3C · 50/50 Symmetry)', 'chữ cái (3NÂ · 3PÂ · Cân xứng 50/50)') + '</span><span class="meta-sep">·</span>' + formulaBtn('18/9', 'expression-daily', 'jade') + '</div>' +
          '<div class="workbench-tiles-row">' + buildTileRow(D.letterTables.dailyName, 'daily') + '</div>' +
        '</div>' +

        '<div class="tile-inspector-readout">' +
          '<div><strong>' + t('Selected Tile:', 'Ô đang chọn:') + '</strong> <span class="tabular">' + selItem.letter + '</span> (' + selItem.word + ' #' + selItem.position + ') · ' + selItem.type + ' · Pyth <strong>' + selItem.pythagorean + '</strong> · Chald <strong>' + selItem.chaldean + '</strong> · ' + selItem.plane + ' / ' + selItem.mode + '</div>' +
          '<div style="color:var(--accent-gold);font-family:var(--font-mono);font-size:.78rem">' + t('Cornerstone', 'Đầu tên') + ': ' + lens.cornerstone + ' · ' + t('1st Vowel', 'NÂ đầu') + ': ' + lens.firstVowel + ' · ' + t('Capstone', 'Cuối tên') + ': ' + lens.capstone + '</div>' +
        '</div>' +
        '<p class="card-body-prose" style="margin:0">' + lens[state.lang] + '</p>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:1.35rem">' +
        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<div>' +
              '<h3 class="surface-card-title">' + t('Inclusion Table (1–9) vs. Short-Name Baseline', 'Bảng Tần Suất (1–9) so với Chuẩn Tên Ngắn') + '</h3>' +
              '<div class="meta-line"><span>' + t('Hidden Passion: 5 (Birth) → 1·3·5 (Daily)', 'Đam mê ẩn giấu: 5 → 1·3·5') + '</span><span class="meta-sep">·</span>' + formulaBtn('Inclusion Audit', 'inclusion-audit', 'gold') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderInclusionChartSVG(state.lang) + '</div>' +
        '</div>' +

        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<div>' +
              '<h3 class="surface-card-title">' + t('Planes of Expression & Behavioral Modes', 'Mặt Phẳng Biểu Đạt & Chế Độ Hành Vi') + '</h3>' +
              '<div class="meta-line"><span>' + t('Decoz / Goodwin Temperament Bars', 'Thang đo Khí chất Decoz / Goodwin') + '</span></div>' +
            '</div>' +
            '<div class="segmented-control">' +
              '<button type="button" class="seg-btn ' + (state.planesTab === 'planes' ? 'is-active' : '') + '" data-planes-tab="planes">' + t('Planes (4)', 'Mặt phẳng (4)') + '</button>' +
              '<button type="button" class="seg-btn ' + (state.planesTab === 'modes' ? 'is-active' : '') + '" data-planes-tab="modes">' + t('Modes (3)', 'Hành vi (3)') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderPlanesModesSVG(state.planesTab, state.lang) + '</div>' +
          '<p class="card-body-prose" style="margin-top:.85rem;font-size:.86rem">' +
            t('LANA LE sharpens Mental clarity (72.7% → 83.3%) and dramatically cuts Vacillating energy (45.5% → 16.7%), raising Creative (50.0%) and Grounded (33.3%) poise.',
              'LANA LE tăng cường độ sáng rõ Trí tuệ (72,7% → 83,3%) và giảm mạnh sự Dao động (45,5% → 16,7%), nâng cao Sáng tạo (50,0%) và Vững chãi (33,3%).') +
          '</p>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card" style="margin-top:1.35rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + t('Karmic Lessons (4, 6, 7) — Structural Compensation Audit', 'Bài Học Nghiệp Quả (4, 6, 7) — Đối Chiếu Bù Đắp Tự Nhiên') + '</h3>' +
        '</div>' +
        '<div class="lesson-comp-list">' + lessonsHtml + '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:1.35rem">' + subCardsHtml + '</div>';
  }

  /* -------------------- Section 4: 3x3 Pythagorean Birth Grid -------------------- */
  function renderGridSection() {
    var container = document.getElementById('grid');
    if (!container) return;

    var d = state.selectedGridDigit;
    var cell = D.grid.cells[d];

    var cellCard = buildFlipCard({
      id: 'grid-cell-card',
      ariaLabel: 'Pythagorean Grid Cell ' + d,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">Pythagorean Cell ' + d + ' · ' + cell.plane + ' Plane</div>' +
          '<h3 class="card-title">' + cell.en.title + '</h3>' +
        '</div>' +
        '<div class="meta-line"><span>Natal: <strong>' + cell.natal + '×</strong></span><span class="meta-sep">·</span><span>+ Birth Name: <strong>' + (cell.natal + cell.birthAdded) + '×</strong></span><span class="meta-sep">·</span><span>+ LANA LE: <strong>' + (cell.natal + cell.dailyAdded) + '×</strong></span></div>' +
        '<p class="card-body-prose">' + cell.en.natalDesc + '</p>' +
        '<div class="card-integration"><strong>Name Overlay Effect:</strong> ' + cell.en.overlayDesc + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">Ô Số ' + d + ' · Trục ' + cell.plane + '</div>' +
          '<h3 class="card-title">' + cell.vi.title + '</h3>' +
        '</div>' +
        '<div class="meta-line"><span>Ngày sinh: <strong>' + cell.natal + '×</strong></span><span class="meta-sep">·</span><span>+ Khai sinh: <strong>' + (cell.natal + cell.birthAdded) + '×</strong></span><span class="meta-sep">·</span><span>+ LANA LE: <strong>' + (cell.natal + cell.dailyAdded) + '×</strong></span></div>' +
        '<p class="card-body-prose">' + cell.vi.natalDesc + '</p>' +
        '<div class="card-integration"><strong>Hiệu Ứng Chồng Tên:</strong> ' + cell.vi.overlayDesc + '</div>'
    });

    var arrowsHtml = D.grid.arrows.map(function (ar) {
      var active = ar.alwaysActive || state.gridLayer !== 'natal';
      return (
        '<div style="padding:.7rem .85rem;border-radius:8px;background:var(--bg-surface-alt);border:1px solid ' + (active ? 'var(--accent-jade)' : 'var(--border-hairline)') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:.5rem">' +
            '<strong>' + ar.id + ' · ' + (state.lang === 'vi' ? ar.vi.name : ar.en.name) + '</strong>' +
            '<span class="tabular" style="font-size:.74rem;color:' + (active ? 'var(--accent-jade)' : 'var(--ink-muted)') + '">' + (active ? t('ACTIVE', 'KÍCH HOẠT') : t('Unlock via Name', 'Mở bằng Tên')) + '</span>' +
          '</div>' +
          '<p style="font-size:.83rem;margin:.3rem 0 0">' + (state.lang === 'vi' ? ar.vi.desc : ar.en.desc) + '</p>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 04 · Spatial Matrix · David A. Phillips Orientation', 'Phần 04 · Ma Trận Không Gian · Chuẩn David A. Phillips') + '</span>' +
          '<h2 id="heading-grid" class="section-title">' + t('Pythagorean 3×3 Birth Grid & Arrows of Individuality', 'Biểu Đồ Ngày Sinh 3×3 & Các Mũi Tên Cá Tính') + '</h2>' +
          '<p class="section-subtitle">' + t('Top Row: 3–6–9 Mental · Middle Row: 2–5–8 Emotional · Bottom Row: 1–4–7 Practical · Zero Arrows of Absence!', 'Hàng trên: 3–6–9 Trí tuệ · Hàng giữa: 2–5–8 Cảm xúc · Hàng dưới: 1–4–7 Thực tế · Hoàn toàn không có Mũi tên Trống!') + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Grid Layer Switch">' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'natal' ? 'is-active' : '') + '" data-grid-layer="natal">' + t('Natal Only (1958-08-02)', 'Chỉ Ngày Sinh') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'birth' ? 'is-active' : '') + '" data-grid-layer="birth">+ LE THI LAN ANH</button>' +
          '<button type="button" class="seg-btn ' + (state.gridLayer === 'daily' ? 'is-active' : '') + '" data-grid-layer="daily">+ LANA LE</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid-asym">' +
        '<div class="surface-card">' +
          '<div class="svg-frame">' + V.renderPythagoreanGridSVG(state.gridLayer, state.selectedGridDigit, state.lang) + '</div>' +
        '</div>' +

        '<div class="stack-md">' +
          cellCard +
          '<div class="surface-card stack-sm">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.5rem">' +
              '<h3 class="surface-card-title">' + t('Active Arrows & Zero Arrows of Absence', 'Các Mũi Tên Sức Mạnh · 0 Mũi Tên Trống') + '</h3>' +
              '<span style="font-size:.77rem;font-weight:600;color:var(--accent-jade)">✓ ' + t('0 Arrows of Absence', '0 Mũi Tên Trống') + '</span>' +
            '</div>' +
            arrowsHtml +
          '</div>' +
          '<div class="surface-card">' +
            '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + t('Grid Load Relief Gauge (LANA LE)', 'Thước Giảm Tải Năng Lượng (LANA LE)') + '</h3>' +
            '<p style="font-size:.84rem;margin-bottom:.6rem">' + t('LANA LE relieves digit 8 from heavy 4× duty back to her poised natal 2× and moderates digit 5 from 4× to 3× while keeping the 1–2–3 Planner Arrow illuminated.', 'LANA LE giảm tải số 8 từ mức 4× nặng gánh về mức 2× cân bằng bẩm sinh và điều hòa số 5 từ 4× về 3× mà vẫn giữ sáng Mũi tên Kế hoạch 1–2–3.') + '</p>' +
            '<div class="svg-frame">' + V.renderGridLoadGaugeSVG(state.lang) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* -------------------- Section 5: Master Voltage Dial & Karmic Audit -------------------- */
  function renderKarmicMasters() {
    var container = document.getElementById('karmic-masters');
    if (!container) return;

    var mKey = state.selectedMaster;
    var mInfo = D.mastersAndKarmic.masters[mKey];
    var pct = state.masterVoltage;

    function getVoltageCopy(faceLang) {
      var c = mInfo[faceLang];
      if (pct < 35) return { title: c.lowTitle, text: c.lowGuidance };
      if (pct > 68) return { title: c.highTitle, text: c.highGuidance };
      return { title: c.midTitle, text: c.midGuidance };
    }

    var vEn = getVoltageCopy('en');
    var vVi = getVoltageCopy('vi');

    var voltageCard = buildFlipCard({
      id: 'master-voltage-guidance',
      ariaLabel: 'Master Voltage Live Guidance',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + mInfo.en.name + ' · ' + pct + '% Voltage</div>' +
          '<h3 class="card-title">' + vEn.title + '</h3>' +
        '</div>' +
        '<p class="card-body-prose">' + vEn.text + '</p>' +
        '<div class="card-integration"><strong>Active Chart Locations:</strong> ' + mInfo.en.locations + ' · ' + formulaBtn('Audit Math', mInfo.auditId, 'indigo') + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + mInfo.vi.name + ' · Điện Áp ' + pct + '%</div>' +
          '<h3 class="card-title">' + vVi.title + '</h3>' +
        '</div>' +
        '<p class="card-body-prose">' + vVi.text + '</p>' +
        '<div class="card-integration"><strong>Vị Trí Trong Hồ Sơ:</strong> ' + mInfo.vi.locations + ' · ' + formulaBtn('Xem Công Thức', mInfo.auditId, 'indigo') + '</div>'
    });

    var karmicCards = D.mastersAndKarmic.karmicDebts.map(function (kd) {
      return buildFlipCard({
        id: 'kd-' + kd.compound.replace('/', '-'),
        ariaLabel: 'Karmic Debt ' + kd.compound,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + kd.tierEn + ' · Psychological Mastery</div>' +
            '<h3 class="card-title">' + formulaBtn(kd.compound, kd.auditId, 'terracotta') + ' · ' + kd.en.archetype + '</h3>' +
          '</div>' +
          '<div class="meta-line"><span>' + kd.en.locations + '</span></div>' +
          '<p class="card-body-prose">' + kd.en.body + '</p>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + kd.tierVi + ' · Chuyển Hóa Tâm Lý</div>' +
            '<h3 class="card-title">' + formulaBtn(kd.compound, kd.auditId, 'terracotta') + ' · ' + kd.vi.archetype + '</h3>' +
          '</div>' +
          '<div class="meta-line"><span>' + kd.vi.locations + '</span></div>' +
          '<p class="card-body-prose">' + kd.vi.body + '</p>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 05 · Harmonic Bandwidth & Empowering Reframing', 'Phần 05 · Tần Số Bậc Thầy & Chuyển Hóa Nợ Nghiệp') + '</span>' +
          '<h2 id="heading-karmic-masters" class="section-title">' + t('Master Voltage Dial & Karmic Audit', 'Đồng Hồ Điện Áp Bậc Thầy & Thấu Hiểu Nợ Nghiệp') + '</h2>' +
          '<p class="section-subtitle">' + t('All three Master Numbers (11, 22, 33) are active across 2026–2028. Drag the dial to calibrate between grounded root peace and visionary high-voltage expression.', 'Cả ba Con Số Bậc Thầy (11, 22, 33) đều đồng hiện giai đoạn 2026–2028. Kéo thanh điều chỉnh để cân bằng giữa điểm neo êm dịu và quãng cao áp khai sáng.') + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="grid-asym-rev">' +
        '<div class="surface-card">' +
          '<div style="display:flex;justify-content:center;margin-bottom:.75rem">' +
            '<div class="segmented-control" role="group" aria-label="Select Master Number">' +
              '<button type="button" class="seg-btn ' + (mKey === '33' ? 'is-active' : '') + '" data-master-select="33">33/6 ' + t('Teacher', 'Người Thầy') + '</button>' +
              '<button type="button" class="seg-btn ' + (mKey === '11' ? 'is-active' : '') + '" data-master-select="11">11/2 ' + t('Illuminator', 'Khai Sáng') + '</button>' +
              '<button type="button" class="seg-btn ' + (mKey === '22' ? 'is-active' : '') + '" data-master-select="22">22/4 ' + t('Builder', 'Kiến Tạo') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="svg-frame" id="voltage-svg-host" style="max-width:340px;margin:0 auto">' + V.renderMasterVoltageSVG(mKey, pct, state.lang) + '</div>' +
          '<div class="voltage-slider-wrap">' +
            '<input type="range" class="spectrum-range" id="master-voltage-slider" min="0" max="100" value="' + pct + '" aria-label="Master Voltage Slider" />' +
            '<div class="voltage-marks"><span>0% · Root ' + mInfo.root + '</span><span>50% · ' + t('Balanced', 'Cân bằng') + '</span><span>100% · Master ' + mKey + '</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="stack-md">' +
          voltageCard +
          '<div class="surface-card">' +
            '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + t('Natal Birthdate Karmic Audit: Zero Birthdate Debts', 'Kiểm Chứng Ngày Sinh: 0 Nợ Nghiệp Bẩm Sinh') + '</h3>' +
            '<p style="font-size:.86rem;margin:0">' + t('Month 08, Day 02, Year 1958 (23/5), Component LP (15/6), Vertical (24/6), and Horizontal (33/6) carry zero Karmic Debt numbers. Karmic Debts enter selectively as focal growth catalysts in her Birth Name and active mature cycles.', 'Tháng 08, Ngày 02, Năm 1958 (23/5) và mọi phép tính Đường Đời (33/6, 15/6, 24/6) đều hoàn toàn không chứa Nợ Nghiệp. Các chỉ số 16/7, 13/4, 14/5, 19/1 chỉ xuất hiện chọn lọc như điểm tựa rèn luyện trưởng thành.') + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:1.35rem">' + karmicCards + '</div>';
  }

  /* -------------------- Section 6: Lifespan Timeline & Age Scrubber -------------------- */
  function renderTimeline() {
    var container = document.getElementById('timeline');
    if (!container) return;

    var summary = E.getActiveTimelineSummary(state.selectedAge, state.transitMapping);
    var ess = summary.essence;
    var essDetail = D.temporal.essence2026to2031.find(function (x) { return x.age === state.selectedAge; });

    var presets = [
      { age: 30, en: 'Age 30', vi: 'Tuổi 30' },
      { age: 49, en: 'Age 49 (P4)', vi: 'Tuổi 49 (Đ4)' },
      { age: 58, en: 'Age 58 (Harvest)', vi: 'Tuổi 58 (Thu hoạch)' },
      { age: 68, en: 'Now: Age 68–69', vi: 'Hiện tại: 68–69' },
      { age: 70, en: 'Age 70 Milestone', vi: 'Mốc Tuổi 70' },
      { age: 72, en: 'Age 72', vi: 'Tuổi 72' }
    ];

    var spotlightCard = buildFlipCard({
      id: 'timeline-spotlight-card',
      ariaLabel: 'Active Chapter Spotlight Age ' + state.selectedAge,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">Age ' + summary.age + ' (' + ess.spanEn + ') · Active Chapter Synergy</div>' +
          '<h3 class="card-title">' + (essDetail ? essDetail.titleEn : ('Period ' + summary.period.num + ' · Pinnacle ' + summary.pinnacle.num + ' · Essence ' + ess.display)) + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>Period: ' + formulaBtn(summary.period.num, 'temporal-cycles', 'jade') + '</span><span class="meta-sep">·</span>' +
          '<span>Pinnacle: ' + formulaBtn(summary.pinnacle.num, 'temporal-cycles', 'terracotta') + '</span><span class="meta-sep">·</span>' +
          '<span>Challenge: <strong>' + summary.challenge.num + '</strong></span><span class="meta-sep">·</span>' +
          '<span>Essence: ' + formulaBtn(ess.display, 'essence-22', 'indigo') + '</span>' +
        '</div>' +
        '<p class="card-body-prose">' + (essDetail ? essDetail.descEn : (summary.period.descEn + ' ' + summary.pinnacle.descEn)) + '</p>' +
        '<div class="card-integration"><strong>Active Letter Transits (' + (state.transitMapping === 'cultural' ? 'Cultural: ANH / THILAN / LE' : 'Literal: LE / THILAN / ANH') + '):</strong> ' +
          '<span class="tabular">Phys ' + ess.physical.letter + '(' + ess.physical.value + ', yr ' + ess.physical.yearInLetter + '/' + ess.physical.duration + ') + Ment ' + ess.mental.letter + '(' + ess.mental.value + ', yr ' + ess.mental.yearInLetter + '/' + ess.mental.duration + ') + Spir ' + ess.spiritual.letter + '(' + ess.spiritual.value + ', yr ' + ess.spiritual.yearInLetter + '/' + ess.spiritual.duration + ') = ' + ess.raw + ' → ' + ess.display + '</span>' +
        '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">Tuổi ' + summary.age + ' (' + ess.spanVi + ') · Giao Điểm Chu Kỳ</div>' +
          '<h3 class="card-title">' + (essDetail ? essDetail.titleVi : ('Giai Đoạn ' + summary.period.num + ' · Đỉnh ' + summary.pinnacle.num + ' · Tinh Chất ' + ess.display)) + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>Giai đoạn: ' + formulaBtn(summary.period.num, 'temporal-cycles', 'jade') + '</span><span class="meta-sep">·</span>' +
          '<span>Đỉnh cao: ' + formulaBtn(summary.pinnacle.num, 'temporal-cycles', 'terracotta') + '</span><span class="meta-sep">·</span>' +
          '<span>Thử thách: <strong>' + summary.challenge.num + '</strong></span><span class="meta-sep">·</span>' +
          '<span>Tinh chất: ' + formulaBtn(ess.display, 'essence-22', 'indigo') + '</span>' +
        '</div>' +
        '<p class="card-body-prose">' + (essDetail ? essDetail.descVi : (summary.period.descVi + ' ' + summary.pinnacle.descVi)) + '</p>' +
        '<div class="card-integration"><strong>Chuyển Vận Chữ Cái (' + (state.transitMapping === 'cultural' ? 'Văn hóa: ANH / THILAN / LE' : 'Văn bản: LE / THILAN / ANH') + '):</strong> ' +
          '<span class="tabular">Thể chất ' + ess.physical.letter + '(' + ess.physical.value + ', năm ' + ess.physical.yearInLetter + '/' + ess.physical.duration + ') + Trí tuệ ' + ess.mental.letter + '(' + ess.mental.value + ', năm ' + ess.mental.yearInLetter + '/' + ess.mental.duration + ') + Tâm linh ' + ess.spiritual.letter + '(' + ess.spiritual.value + ', năm ' + ess.spiritual.yearInLetter + '/' + ess.spiritual.duration + ') = ' + ess.raw + ' → ' + ess.display + '</span>' +
        '</div>'
    });

    var essRows = D.temporal.essence2026to2031.map(function (row) {
      var eCalc = E.getEssenceForAge(row.age, state.transitMapping);
      var isSel = row.age === state.selectedAge;
      return (
        '<tr class="' + (isSel ? 'is-resonance-row' : '') + '" data-preset-age="' + row.age + '" style="cursor:pointer">' +
          '<td class="tabular"><strong>' + row.age + '</strong></td>' +
          '<td class="tabular">' + row.span + '</td>' +
          '<td class="tabular">' + eCalc.physical.letter + '(' + eCalc.physical.value + ') · ' + eCalc.physical.yearInLetter + '/' + eCalc.physical.duration + '</td>' +
          '<td class="tabular">' + eCalc.mental.letter + '(' + eCalc.mental.value + ') · ' + eCalc.mental.yearInLetter + '/' + eCalc.mental.duration + '</td>' +
          '<td class="tabular">' + eCalc.spiritual.letter + '(' + eCalc.spiritual.value + ') · ' + eCalc.spiritual.yearInLetter + '/' + eCalc.spiritual.duration + '</td>' +
          '<td>' + formulaBtn(eCalc.display, 'essence-22', row.isMaster ? 'indigo' : (row.isKarmic ? 'terracotta' : 'gold')) + '</td>' +
          '<td>' + t(row.titleEn, row.titleVi) + '</td>' +
        '</tr>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 06 · Temporal Architecture (1958–2032)', 'Phần 06 · Kiến Trúc Thời Gian (1958–2032)') + '</span>' +
          '<h2 id="heading-timeline" class="section-title">' + t('Lifespan Timeline & Interactive Age Scrubber', 'Dòng Thời Gian Cuộc Đời & Chuyển Vận Chữ Cái') + '</h2>' +
          '<p class="section-subtitle">' + t('Scrub from Age 0 to Age 74 to inspect all four temporal lanes simultaneously—and toggle Cultural vs. Literal transits to verify identical Essence totals.', 'Kéo thanh tuổi từ 0 đến 74 để quan sát 4 đường vận trình song song—và đối chiếu hai cách chia tên để thấy tổng Chu Kỳ Tinh Chất giống hệt 100%.') + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Transit Mapping Toggle">' +
          '<button type="button" class="seg-btn ' + (state.transitMapping === 'cultural' ? 'is-active' : '') + '" data-transit-map="cultural">' + t('Cultural: ANH / THILAN / LE', 'Văn hóa: ANH / THILAN / LE') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.transitMapping === 'literal' ? 'is-active' : '') + '" data-transit-map="literal">' + t('Literal: LE / THILAN / ANH', 'Văn bản: LE / THILAN / ANH') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="scrubber-bar">' +
        '<div class="scrubber-top">' +
          '<div class="age-readout">' + t('Age ', 'Tuổi ') + state.selectedAge + ' <span style="font-size:.9rem;color:var(--ink-muted);font-family:var(--font-mono)">(' + (1958 + state.selectedAge) + ')</span></div>' +
          '<div class="preset-btn-row">' +
            presets.map(function (p) {
              return '<button type="button" class="preset-btn ' + (state.selectedAge === p.age ? 'is-active' : '') + '" data-preset-age="' + p.age + '">' + t(p.en, p.vi) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<input type="range" class="spectrum-range" id="age-scrubber-input" min="0" max="74" value="' + state.selectedAge + '" aria-label="Lifespan Age Scrubber" />' +
      '</div>' +

      '<div class="surface-card" style="margin-bottom:1.25rem">' +
        '<div class="svg-frame">' + V.renderLifespanTimelineSVG(state.selectedAge, state.lang) + '</div>' +
      '</div>' +

      spotlightCard +

      '<div class="surface-card" style="margin-top:1.25rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + t('2026–2031 Progressive Letter Transits & Essence Table (Click any age)', 'Bảng Chuyển Vận Chữ Cái & Tinh Chất 2026–2031 (Nhấn chọn tuổi)') + '</h3>' +
          '<span class="meta-line">' + t('Mental Transit I(9) anchors Aug 2024–Aug 2033 across all models', 'Chữ I(9) giữ trục Trí tuệ suốt 2024–2033') + '</span>' +
        '</div>' +
        '<div class="matrix-table-wrap">' +
          '<table class="editorial-table">' +
            '<thead><tr>' +
              '<th>' + t('Age', 'Tuổi') + '</th>' +
              '<th>' + t('Birthday Span', 'Khoảng Sinh Nhật') + '</th>' +
              '<th>' + t('Physical', 'Thể Chất') + '</th>' +
              '<th>' + t('Mental', 'Trí Tuệ') + '</th>' +
              '<th>' + t('Spiritual', 'Tâm Linh') + '</th>' +
              '<th>' + t('Essence', 'Tinh Chất') + '</th>' +
              '<th>' + t('Theme', 'Chủ Đề') + '</th>' +
            '</tr></thead>' +
            '<tbody>' + essRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
  }

  /* -------------------- Section 7: Real-Time Calendar & 2027 Navigator -------------------- */
  function renderCalendarSection() {
    var container = document.getElementById('calendar');
    if (!container) return;

    var trajRow = D.forecast.rolling2026to2031.find(function (r) { return r.year === state.selectedTrajYear; }) || D.forecast.rolling2026to2031[1];
    var trajCard = buildFlipCard({
      id: 'traj-year-card',
      ariaLabel: 'Annual Strategy ' + trajRow.year,
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + trajRow.year + ' · Turning Age ' + trajRow.ageTurning + ' · Essence ' + trajRow.essence + '</div>' +
          '<h3 class="card-title">' + trajRow.en.theme + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>Personal Year: ' + formulaBtn(trajRow.pyComp + ' / ' + trajRow.pyHoriz, 'forecast-2027', 'gold') + '</span><span class="meta-sep">·</span>' +
          '<span>Universal Year: <strong>' + trajRow.uy + '</strong></span>' +
        '</div>' +
        '<div class="card-split-notes">' +
          '<div><span class="note-block-label note-light">Strategic Focus</span><div class="note-block-text">' + trajRow.en.focus + '</div></div>' +
          '<div><span class="note-block-label note-shadow">Primary Watch-Out</span><div class="note-block-text">' + trajRow.en.watchOut + '</div></div>' +
        '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">Năm ' + trajRow.year + ' · Đón Tuổi ' + trajRow.ageTurning + ' · Tinh Chất ' + trajRow.essence + '</div>' +
          '<h3 class="card-title">' + trajRow.vi.theme + '</h3>' +
        '</div>' +
        '<div class="meta-line">' +
          '<span>Năm Cá Nhân: ' + formulaBtn(trajRow.pyComp + ' / ' + trajRow.pyHoriz, 'forecast-2027', 'gold') + '</span><span class="meta-sep">·</span>' +
          '<span>Năm Thế Giới: <strong>' + trajRow.uy + '</strong></span>' +
        '</div>' +
        '<div class="card-split-notes">' +
          '<div><span class="note-block-label note-light">Trọng Tâm Chiến Lược</span><div class="note-block-text">' + trajRow.vi.focus + '</div></div>' +
          '<div><span class="note-block-label note-shadow">Điểm Cần Lưu Ý</span><div class="note-block-text">' + trajRow.vi.watchOut + '</div></div>' +
        '</div>'
    });

    // Real-time calendar grid (2026-2031)
    var firstDow = new Date(state.calYear, state.calMonth - 1, 1).getDay();
    var daysInMonth = new Date(state.calYear, state.calMonth, 0).getDate();
    if (state.calDay > daysInMonth) state.calDay = daysInMonth;

    var weekdays = state.lang === 'vi'
      ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    var calCells = weekdays.map(function (w) {
      return '<div class="cal-weekday">' + w + '</div>';
    }).join('');

    for (var b = 0; b < firstDow; b++) {
      calCells += '<div class="cal-day-cell is-empty" aria-hidden="true"></div>';
    }

    for (var day = 1; day <= daysInMonth; day++) {
      var info = E.getPersonalDay(state.calYear, state.calMonth, day);
      var isToday = state.calYear === NOW.getFullYear() && state.calMonth === (NOW.getMonth() + 1) && day === NOW.getDate();
      var isSel = day === state.calDay;
      var cls = 'cal-day-cell' +
        (isToday ? ' is-today' : '') +
        (isSel ? ' is-selected' : '') +
        (info.isMaster ? ' is-master-day' : '') +
        (info.isBirthday ? ' is-birthday' : '');

      calCells += '<button type="button" class="' + cls + '" data-cal-day="' + day + '">' +
        '<span class="cal-day-num">' + day + (info.isBirthday ? ' ★' : '') + '</span>' +
        '<span class="cal-pd-val">' + info.shortDisplay + '</span>' +
      '</button>';
    }

    var selDayInfo = E.getPersonalDay(state.calYear, state.calMonth, state.calDay);
    var selDateObj = new Date(state.calYear, state.calMonth - 1, state.calDay);
    var dateStrEn = selDateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    var dateStrVi = selDateObj.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });

    var dailyWeatherCard = buildFlipCard({
      id: 'daily-weather-card',
      ariaLabel: 'Live Daily Cosmic Weather',
      frontHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + dateStrEn + (selDayInfo.isBirthday ? ' · Birthday Portal ★' : '') + '</div>' +
          '<h3 class="card-title">Personal Day ' + selDayInfo.display + ' · ' + selDayInfo.guidance.en.title + '</h3>' +
        '</div>' +
        '<div class="audit-formula-box">' +
          'PY (' + selDayInfo.year + '): ' + selDayInfo.py.formulaComp + '<br/>' +
          'PM: ' + selDayInfo.pm.formula + '<br/>' +
          'PD: ' + selDayInfo.formula + '<br/>' +
          'Universal Day: ' + selDayInfo.udFormula + '<br/>' +
          'Active Essence (Age ' + selDayInfo.age + '): ' + selDayInfo.essence.display + ' (' + selDayInfo.essence.spanEn + ')' +
        '</div>' +
        '<p class="card-body-prose"><em>“' + selDayInfo.guidance.en.aff + '”</em></p>' +
        '<div class="card-integration"><strong>Daily Reflection Prompt:</strong> ' + selDayInfo.guidance.en.prompt + '</div>',
      backHtml:
        '<div class="flip-face-header">' +
          '<div class="card-kicker">' + dateStrVi + (selDayInfo.isBirthday ? ' · Ngày Sinh Nhật ★' : '') + '</div>' +
          '<h3 class="card-title">Ngày Cá Nhân ' + selDayInfo.display + ' · ' + selDayInfo.guidance.vi.title + '</h3>' +
        '</div>' +
        '<div class="audit-formula-box">' +
          'Năm CN (' + selDayInfo.year + '): ' + selDayInfo.py.component.display + ' (Ngang ' + selDayInfo.py.horizontal.display + ')<br/>' +
          'Tháng CN: ' + selDayInfo.pm.formula + '<br/>' +
          'Ngày CN: ' + selDayInfo.formula + '<br/>' +
          'Ngày Thế Giới: ' + selDayInfo.ud.display + '<br/>' +
          'Tinh Chất (Tuổi ' + selDayInfo.age + '): ' + selDayInfo.essence.display + ' (' + selDayInfo.essence.spanVi + ')' +
        '</div>' +
        '<p class="card-body-prose"><em>“' + selDayInfo.guidance.vi.aff + '”</em></p>' +
        '<div class="card-integration"><strong>Gợi Ý Chiêm Nghiệm Hôm Nay:</strong> ' + selDayInfo.guidance.vi.prompt + '</div>'
    });

    var monthNamesEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var monthOpts = monthNamesEn.map(function (mn, idx) {
      var num = idx + 1;
      var label = state.lang === 'vi' ? ('Tháng ' + num) : mn;
      return '<option value="' + num + '"' + (state.calMonth === num ? ' selected' : '') + '>' + label + '</option>';
    }).join('');
    var yearOpts = [2026, 2027, 2028, 2029, 2030, 2031].map(function (yr) {
      return '<option value="' + yr + '"' + (state.calYear === yr ? ' selected' : '') + '>' + yr + '</option>';
    }).join('');

    // Filterable 2027 12-Month Navigator
    var filteredMonths = D.forecast.monthly2027.filter(function (m) {
      if (state.monthFilter2027 === 'all') return true;
      return m.tags.indexOf(state.monthFilter2027) !== -1;
    });

    var monthsGridHtml = filteredMonths.map(function (m) {
      var tone = m.isMaster ? 'indigo' : (m.isKarmic ? 'terracotta' : (m.tags.indexOf('rest') !== -1 ? 'jade' : 'gold'));
      return buildFlipCard({
        id: 'm2027-' + m.m,
        ariaLabel: '2027 ' + m.nameEn,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + m.nameEn + ' 2027 · UM ' + m.um11 + ' / ' + m.um2 + '</div>' +
            '<h3 class="card-title">' + formulaBtn('PM ' + m.pm, 'forecast-2027', tone) + ' · ' + m.themeEn + '</h3>' +
          '</div>' +
          '<div class="meta-line tabular">' + m.formula + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + m.actionEn + '</p>' +
          '<div class="card-integration" style="font-size:.82rem"><span class="note-shadow"><strong>Watch-out:</strong></span> ' + m.watchEn + '</div>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + m.nameVi + '/2027 · Tháng TG ' + m.um11 + ' / ' + m.um2 + '</div>' +
            '<h3 class="card-title">' + formulaBtn('Tháng CN ' + m.pm, 'forecast-2027', tone) + ' · ' + m.themeVi + '</h3>' +
          '</div>' +
          '<div class="meta-line tabular">' + m.formula + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + m.actionVi + '</p>' +
          '<div class="card-integration" style="font-size:.82rem"><span class="note-shadow"><strong>Lưu ý:</strong></span> ' + m.watchVi + '</div>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 07 · Real-Time Compass & 2027–2031 Strategy', 'Phần 07 · La Bàn Thời Gian Thực & Chiến Lược 2027–2031') + '</span>' +
          '<h2 id="heading-calendar" class="section-title">' + t('Real-Time Calendar, 5-Year Wave & 2027 Navigator', 'Lịch Vận Trình Thực Tế, Sóng 6 Năm & 12 Tháng 2027') + '</h2>' +
        '</div>' +
        '<button type="button" class="ics-btn" id="btn-export-ics">' +
          '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 15.5h12" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          t('Export 2027 Milestones (.ics)', 'Xuất Lịch Mốc 2027 (.ics)') +
        '</button>' +
      '</div>' +

      '<div class="grid-asym" style="margin-bottom:1.35rem">' +
        '<div class="surface-card">' +
          '<div class="surface-card-header">' +
            '<h3 class="surface-card-title">' + t('6-Year Strategic Trajectory (2026–2031)', 'Quỹ Đạo Chiến Lược 6 Năm (2026–2031)') + '</h3>' +
            '<span class="meta-line">' + t('Click any year node to inspect annual guidance', 'Nhấn điểm năm để xem chiến lược từng năm') + '</span>' +
          '</div>' +
          '<div class="svg-frame">' + V.renderTrajectoryChartSVG(state.selectedTrajYear, state.lang) + '</div>' +
        '</div>' +
        trajCard +
      '</div>' +

      '<div class="grid-asym" style="margin-bottom:1.5rem">' +
        '<div class="surface-card">' +
          '<div class="calendar-controls">' +
            '<div class="calendar-nav-group">' +
              '<select id="cal-month-select" class="cal-select" aria-label="Calendar Month">' + monthOpts + '</select>' +
              '<select id="cal-year-select" class="cal-select" aria-label="Calendar Year">' + yearOpts + '</select>' +
            '</div>' +
            '<div class="preset-btn-row">' +
              '<button type="button" class="preset-btn" data-cal-jump="today">' + t('Jump to Today', 'Về Hôm Nay') + '</button>' +
              '<button type="button" class="preset-btn" data-cal-jump="2027-01-01">' + t('Jan 2027', 'Tháng 1/2027') + '</button>' +
              '<button type="button" class="preset-btn" data-cal-jump="2027-08-02">' + t('Aug 2, 2027 (69th)', '02/08/2027 (Tuổi 69)') + '</button>' +
              '<button type="button" class="preset-btn" data-cal-jump="2028-08-02">' + t('Aug 2, 2028 (70th)', '02/08/2028 (Tuổi 70)') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="calendar-grid">' + calCells + '</div>' +
          '<div class="meta-line" style="margin-top:.75rem">' +
            '<span>★ ' + t('Aug 2 Birthday Portal', 'Cổng Sinh Nhật 02/08') + '</span><span class="meta-sep">·</span>' +
            '<span style="color:var(--accent-indigo)">' + t('Indigo tint = Master 11/2 or 22/4 Personal Day', 'Ô xanh chàm = Ngày Bậc Thầy 11/2 hoặc 22/4') + '</span>' +
          '</div>' +
        '</div>' +
        dailyWeatherCard +
      '</div>' +

      '<div class="surface-card-header" style="margin-top:1.5rem;border-bottom:0;padding-bottom:0">' +
        '<h3 class="surface-card-title">' + t('2027 Month-by-Month Personal Navigator (Personal Year 3)', 'La Bàn 12 Tháng Năm 2027 (Năm Cá Nhân 3)') + '</h3>' +
        '<div class="segmented-control" role="group" aria-label="2027 Month Filter">' +
          '<button type="button" class="seg-btn ' + (state.monthFilter2027 === 'all' ? 'is-active' : '') + '" data-m2027-filter="all">' + t('All (12)', 'Tất cả (12)') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.monthFilter2027 === 'action' ? 'is-active' : '') + '" data-m2027-filter="action">' + t('Peak Action & Creative', 'Hành Động & Sáng Tạo') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.monthFilter2027 === 'rest' ? 'is-active' : '') + '" data-m2027-filter="rest">' + t('Sacred Rest (Apr/Jun/Aug)', 'Nghỉ Dưỡng (T4/T6/T8)') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.monthFilter2027 === 'master' ? 'is-active' : '') + '" data-m2027-filter="master">' + t('Master & Karmic (Aug/Oct/Nov)', 'Bậc Thầy & Nợ Nghiệp') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid-3">' + monthsGridHtml + '</div>';
  }

  /* -------------------- Section 8: East-Meets-West Chaldean Lens -------------------- */
  function renderChaldean() {
    var container = document.getElementById('chaldean');
    if (!container) return;

    var medallionsHtml = D.chaldean.compounds.map(function (c) {
      var bodyEn = state.chaldeanLens === 'cheiro' ? c.cheiroEn : c.goodmanEn;
      var bodyVi = state.chaldeanLens === 'cheiro' ? c.cheiroVi : c.goodmanVi;
      return buildFlipCard({
        id: 'chald-' + c.num.replace(/\s|\//g, ''),
        ariaLabel: 'Chaldean Compound ' + c.num,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + c.whereEn + '</div>' +
            '<div class="medallion-num">' + c.num + '</div>' +
            '<h3 class="card-title">' + c.nameEn + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + bodyEn + '</p>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker">' + c.whereVi + '</div>' +
            '<div class="medallion-num">' + c.num + '</div>' +
            '<h3 class="card-title">' + c.nameVi + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem">' + bodyVi + '</p>'
      });
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 08 · Cross-System Enrichment', 'Phần 08 · Giao Thoa Đông – Tây') + '</span>' +
          '<h2 id="heading-chaldean" class="section-title">' + t('East-Meets-West Chaldean Lens', 'Lăng Kính Thần Số Học Chaldean') + '</h2>' +
          '<p class="section-subtitle">' + t('Comparing Pythagorean (1–9) against ancient Babylonian Chaldean (1–8 phonetic values, sacred 9): LANA LE achieves 100% invariance while LE THI LAN ANH reveals the hidden Moon (38/11/2).', 'Đối chiếu Pythagoras (1–9) với hệ Chaldean cổ đại (âm vị 1–8, số 9 thiêng): LANA LE bất biến 100%, còn LE THI LAN ANH hé lộ Mặt Trăng 38/11/2 đồng điệu Ngày Sinh 2.') + '</p>' +
        '</div>' +
        '<div class="segmented-control" role="group" aria-label="Chaldean Interpretive Lens">' +
          '<button type="button" class="seg-btn ' + (state.chaldeanLens === 'goodman' ? 'is-active' : '') + '" data-chaldean-lens="goodman">' + t('Linda Goodman (Psychological)', 'Linda Goodman (Tâm Lý Học)') + '</button>' +
          '<button type="button" class="seg-btn ' + (state.chaldeanLens === 'cheiro' ? 'is-active' : '') + '" data-chaldean-lens="cheiro">' + t('Cheiro (1920s Symbolism)', 'Cheiro (Biểu Tượng Cổ Điển)') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="surface-card" style="margin-bottom:1.25rem">' +
        '<div class="surface-card-header">' +
          '<h3 class="surface-card-title">' + t('Pythagorean vs. Chaldean Letter Value Comparison', 'So Sánh Giá Trị Chữ Cái Pythagoras & Chaldean') + '</h3>' +
          formulaBtn(t('Inspect Full Chaldean Audit', 'Kiểm Chứng Chaldean'), 'chaldean-audit', 'indigo') +
        '</div>' +
        '<div class="svg-frame">' + V.renderChaldeanComparisonSVG(state.lang) + '</div>' +
      '</div>' +

      '<div class="grid-3">' + medallionsHtml + '</div>';
  }

  /* -------------------- Section 9: Playbook, Paradoxes & Journal -------------------- */
  function renderPlaybook() {
    var container = document.getElementById('playbook');
    if (!container) return;

    var paradoxCards = D.playbook.paradoxes.map(function (px) {
      return buildFlipCard({
        id: 'paradox-' + px.id,
        ariaLabel: px.en.title,
        frontHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker tabular">' + px.numbers + '</div>' +
            '<h3 class="card-title">' + px.en.title + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.87rem"><strong>The Creative Tension:</strong> ' + px.en.friction + '</p>' +
          '<div class="card-integration"><strong>Age 68+ Mastery:</strong> ' + px.en.strategy + '</div>',
        backHtml:
          '<div class="flip-face-header">' +
            '<div class="card-kicker tabular">' + px.numbers + '</div>' +
            '<h3 class="card-title">' + px.vi.title + '</h3>' +
          '</div>' +
          '<p class="card-body-prose" style="font-size:.87rem"><strong>Nhịp Căng Sáng Tạo:</strong> ' + px.vi.friction + '</p>' +
          '<div class="card-integration"><strong>Hóa Giải Tuổi 68+:</strong> ' + px.vi.strategy + '</div>'
      });
    }).join('');

    var domainCards = D.playbook.domains.map(function (dom) {
      var copy = dom[state.lang];
      var noteVal = state.journal.notes[dom.id] || '';
      var checksHtml = copy.checks.map(function (label, idx) {
        var cid = dom.id + '-' + idx;
        var checked = !!state.journal.checks[cid];
        return (
          '<label class="checklist-item ' + (checked ? 'is-checked' : '') + '">' +
            '<input type="checkbox" data-check-id="' + cid + '"' + (checked ? ' checked' : '') + ' />' +
            '<span>' + escapeHtml(label) + '</span>' +
          '</label>'
        );
      }).join('');

      return (
        '<div class="surface-card">' +
          '<h3 class="surface-card-title" style="margin-bottom:.4rem">' + copy.title + '</h3>' +
          '<p style="font-size:.87rem;margin-bottom:.75rem">' + copy.summary + '</p>' +
          '<div>' + checksHtml + '</div>' +
          '<details class="journal-details"' + (noteVal ? ' open' : '') + '>' +
            '<summary>' + t('Personal Reflection Notes (Saved locally)', 'Ghi Chú Chiêm Nghiệm Riêng (Lưu trên máy)') + '</summary>' +
            '<textarea class="journal-textarea" data-note-id="' + dom.id + '" placeholder="' + t('Write your quiet reflections, intentions, or 2027 ideas here...', 'Ghi lại cảm nhận, dự định hoặc những điều tâm đắc cho năm 2027 của Cô Lana tại đây...') + '">' + escapeHtml(noteVal) + '</textarea>' +
          '</details>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="section-header">' +
        '<div>' +
          '<span class="section-kicker">' + t('Section 09 · Practical Wisdom & Private Sanctuary', 'Phần 09 · Cẩm Nang Ứng Dụng & Nhật Ký Riêng') + '</span>' +
          '<h2 id="heading-playbook" class="section-title">' + t('Integrative Playbook, Core Paradoxes & Private Journal', 'Bốn Nghịch Lý Sáng Tạo, Cẩm Nang Ứng Dụng & Nhật Ký') + '</h2>' +
          '<p class="section-subtitle">' + t('All reflections and checklist marks are stored privately in your browser’s localStorage—never sent to any server.', 'Mọi ghi chú và đánh dấu đều được lưu riêng tư ngay trên trình duyệt của cô, không gửi đi bất kỳ máy chủ nào.') + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:1.5rem">' + paradoxCards + '</div>' +
      '<div class="grid-2">' + domainCards + '</div>';
  }

  /* -------------------- Footer -------------------- */
  function renderFooter() {
    var footer = document.getElementById('dossier-footer');
    if (!footer) return;
    footer.innerHTML =
      '<div class="footer-actions">' +
        '<button type="button" class="footer-btn" id="btn-export-json">' + t('Export Reflections (JSON)', 'Xuất Sao Lưu Nhật Ký (JSON)') + '</button>' +
        '<button type="button" class="footer-btn" id="btn-import-json">' + t('Import Backup (JSON)', 'Khôi Phục Sao Lưu (JSON)') + '</button>' +
        '<button type="button" class="footer-btn" id="btn-print-dossier">' + t('Print Heirloom Dossier', 'In Bản Lưu Niệm (PDF)') + '</button>' +
      '</div>' +
      '<p class="footer-disclaimer">' +
        '<strong>EN:</strong> This illuminated numerological dossier is crafted as a structured symbolic framework for self-reflection, creative strategy, and rhythmic pacing—never deterministic fortune-telling, medical, or financial advice.<br/>' +
        '<strong>VI:</strong> Hồ sơ Thần số học này được biên soạn như một công cụ biểu tượng phục vụ sự tự chiêm nghiệm, hoạch định sáng tạo và giữ nhịp sống hài hòa cho Cô Lana Le—không mang tính bói toán định mệnh, y khoa hay tư vấn tài chính.' +
      '</p>';
  }

  /* -------------------- Drawers: Audit, Glossary & Mobile Nav -------------------- */
  function openDrawer(drawerId) {
    closeAllDrawers();
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById(drawerId);
    if (backdrop) backdrop.hidden = false;
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    hidePopover();
  }

  function closeAllDrawers() {
    var backdrop = document.getElementById('drawer-backdrop');
    if (backdrop) backdrop.hidden = true;
    document.querySelectorAll('.side-drawer').forEach(function (d) {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
  }

  function openAuditDrawer(auditId) {
    var entry = D.auditEntries[auditId] || D.auditEntries['life-path'];
    var titleEl = document.getElementById('audit-drawer-title');
    var bodyEl = document.getElementById('audit-drawer-body');
    if (!bodyEl) return;

    if (titleEl) titleEl.textContent = t(entry.titleEn, entry.titleVi);

    var quickNav = Object.keys(D.auditEntries).map(function (k) {
      var e = D.auditEntries[k];
      return '<button type="button" class="preset-btn ' + (k === auditId ? 'is-active' : '') + '" data-audit="' + k + '">' + escapeHtml(t(e.titleEn, e.titleVi).split('·')[0].trim()) + '</button>';
    }).join('');

    var letterBlock = '';
    if (entry.showLetters === 'birth' || entry.showLetters === 'both') {
      letterBlock += '<div><div class="meta-line" style="margin-bottom:.4rem"><strong>LE THI LAN ANH (11)</strong></div><div class="workbench-tiles-row">' +
        D.letterTables.birthName.map(function (c) {
          return '<div class="letter-tile" style="min-width:44px;min-height:54px;cursor:default"><span class="tile-char" style="font-size:1.05rem">' + c.letter + '</span><span class="tile-vals">P' + c.pythagorean + '·C' + c.chaldean + '</span></div>';
        }).join('') +
      '</div></div>';
    }
    if (entry.showLetters === 'daily' || entry.showLetters === 'both') {
      letterBlock += '<div><div class="meta-line" style="margin-bottom:.4rem"><strong>LANA LE (6)</strong></div><div class="workbench-tiles-row">' +
        D.letterTables.dailyName.map(function (c) {
          return '<div class="letter-tile" style="min-width:44px;min-height:54px;cursor:default"><span class="tile-char" style="font-size:1.05rem">' + c.letter + '</span><span class="tile-vals">P' + c.pythagorean + '·C' + c.chaldean + '</span></div>';
        }).join('') +
      '</div></div>';
    }

    bodyEl.innerHTML =
      '<div class="preset-btn-row">' + quickNav + '</div>' +
      '<div class="audit-formula-box">' + entry.steps.map(escapeHtml).join('<br/><br/>') + '</div>' +
      letterBlock +
      '<p class="card-body-prose" style="font-size:.88rem"><strong>' + t('Methodological Transparency:', 'Ghi Chú Học Thuật:') + '</strong> ' + escapeHtml(t(entry.noteEn, entry.noteVi)) + '</p>';

    openDrawer('audit-drawer');
  }

  function renderGlossaryDrawer(highlightTermId) {
    var catBar = document.getElementById('glossary-category-bar');
    var bodyEl = document.getElementById('glossary-drawer-body');
    var inputEl = document.getElementById('glossary-search-input');
    if (!catBar || !bodyEl) return;

    if (inputEl) {
      inputEl.placeholder = t('Search terms in English or Vietnamese...', 'Tìm thuật ngữ tiếng Anh hoặc tiếng Việt...');
    }

    catBar.innerHTML = G.categories.map(function (cat) {
      return '<button type="button" class="preset-btn ' + (state.glossaryCat === cat.id ? 'is-active' : '') + '" data-g-cat="' + cat.id + '">' + t(cat.en, cat.vi) + '</button>';
    }).join('');

    var q = state.glossaryQuery.trim().toLowerCase();
    var matches = G.terms.filter(function (term) {
      if (state.glossaryCat !== 'all' && term.category !== state.glossaryCat) return false;
      if (!q) return true;
      var hay = (term.termEn + ' ' + term.termVi + ' ' + term.defEn + ' ' + term.defVi + ' ' + term.lanaEn + ' ' + term.lanaVi).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      bodyEl.innerHTML = '<p class="card-body-prose">' + t('No matching numerological terms found. Try another keyword or clear the filter.', 'Không tìm thấy thuật ngữ phù hợp. Vui lòng thử từ khóa khác.') + '</p>';
      return;
    }

    bodyEl.innerHTML = matches.map(function (term) {
      var isHi = highlightTermId && term.id === highlightTermId;
      return (
        '<div class="glossary-entry ' + (isHi ? 'is-highlighted' : '') + '" id="gloss-' + term.id + '">' +
          '<div class="glossary-term-head">' +
            '<span class="glossary-term-name">' + escapeHtml(term.termEn) + ' · ' + escapeHtml(term.termVi) + '</span>' +
          '</div>' +
          '<div class="glossary-formula">' + escapeHtml(term.formula) + '</div>' +
          '<p class="card-body-prose" style="font-size:.86rem;margin-bottom:.4rem">' + escapeHtml(t(term.defEn, term.defVi)) + '</p>' +
          '<div class="glossary-lana-manifest"><strong>' + t('In Ms. Lana Le’s Chart:', 'Trong Hồ Sơ Cô Lana Le:') + '</strong> ' + escapeHtml(t(term.lanaEn, term.lanaVi)) + '</div>' +
        '</div>'
      );
    }).join('');

    if (highlightTermId) {
      setTimeout(function () {
        var el = document.getElementById('gloss-' + highlightTermId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }

  function renderMobileDrawer() {
    var body = document.getElementById('mobile-drawer-body');
    if (!body) return;
    var links = [
      ['#overview', 'Overview', 'Tổng quan'],
      ['#blueprint', 'The Big Six', 'Lục Trụ Cốt Lõi'],
      ['#name-shift', 'Deep Name Shift', 'Cấu Trúc Tên'],
      ['#grid', 'Pythagorean 3×3 Grid', 'Biểu Đồ 3×3'],
      ['#karmic-masters', 'Master Voltage & Karmic', 'Bậc Thầy & Nợ Nghiệp'],
      ['#timeline', 'Lifespan Timeline', 'Dòng Thời Gian'],
      ['#calendar', 'Real-Time Calendar & 2027', 'Lịch 2027'],
      ['#chaldean', 'Chaldean Lens', 'Lăng Kính Chaldean'],
      ['#playbook', 'Playbook & Journal', 'Cẩm Nang & Nhật Ký']
    ];
    body.innerHTML =
      '<div class="stack-sm">' +
        links.map(function (l) {
          return '<a href="' + l[0] + '" class="footer-btn" data-close-drawer style="justify-content:flex-start">' + t(l[1], l[2]) + '</a>';
        }).join('') +
      '</div>' +
      '<div style="padding-top:.85rem;border-top:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:.6rem">' +
        '<button type="button" class="footer-btn" id="mobile-open-audit">∑ ' + t('Open Math Audit Drawer', 'Mở Đối Chiếu Công Thức') + '</button>' +
        '<button type="button" class="footer-btn" id="mobile-open-glossary">' + t('Open Numerological Glossary', 'Mở Từ Điển Thần Số Học') + '</button>' +
      '</div>';
  }

  /* -------------------- Floating Glossary Term Popover -------------------- */
  var POPOVER_HIDE_DELAY_MS = 3000;
  var POPOVER_TAP_HIDE_DELAY_MS = 3500;
  var popoverHideTimer = null;
  var popoverFadeTimer = null;
  var isPointerOverPopover = false;
  var isPointerOverTermAnchor = false;
  var activePopoverAnchor = null;

  function clearPopoverTimers() {
    if (popoverHideTimer) {
      clearTimeout(popoverHideTimer);
      popoverHideTimer = null;
    }
    if (popoverFadeTimer) {
      clearTimeout(popoverFadeTimer);
      popoverFadeTimer = null;
    }
  }

  function isPopoverActivelyHovered() {
    return isPointerOverPopover || isPointerOverTermAnchor;
  }

  function fadeOutAndHidePopover() {
    var pop = document.getElementById('term-popover');
    if (!pop || pop.hidden || isPopoverActivelyHovered()) return;
    pop.classList.add('is-fading');
    popoverFadeTimer = setTimeout(function () {
      popoverFadeTimer = null;
      if (isPopoverActivelyHovered()) {
        pop.classList.remove('is-fading');
        return;
      }
      pop.hidden = true;
      pop.classList.remove('is-fading');
      activePopoverAnchor = null;
    }, 220);
  }

  function schedulePopoverAutoHide(delayMs) {
    clearPopoverTimers();
    var pop = document.getElementById('term-popover');
    if (!pop || pop.hidden) return;
    if (isPopoverActivelyHovered()) return;
    var wait = typeof delayMs === 'number' ? delayMs : POPOVER_HIDE_DELAY_MS;
    popoverHideTimer = setTimeout(function () {
      popoverHideTimer = null;
      fadeOutAndHidePopover();
    }, wait);
  }

  function showTermPopover(termId, anchorEl, openedByHover) {
    var term = G.terms.find(function (x) { return x.id === termId; });
    var pop = document.getElementById('term-popover');
    if (!term || !pop || !anchorEl) return;

    clearPopoverTimers();
    pop.classList.remove('is-fading');
    activePopoverAnchor = anchorEl;

    var canHover = !(window.matchMedia && window.matchMedia('(hover: none)').matches);
    if (openedByHover) {
      isPointerOverTermAnchor = true;
    } else {
      isPointerOverTermAnchor = Boolean(canHover && anchorEl.matches && anchorEl.matches(':hover'));
    }

    pop.innerHTML =
      '<div class="popover-head">' +
        '<div class="popover-title">' + escapeHtml(t(term.termEn, term.termVi)) + '</div>' +
        '<button type="button" class="popover-close" id="btn-close-popover" aria-label="Close">&times;</button>' +
      '</div>' +
      '<div class="popover-def">' + escapeHtml(t(term.defEn, term.defVi)) + '</div>' +
      '<div class="popover-lana"><strong>' + t('Lana’s Chart:', 'Hồ sơ Cô Lana:') + '</strong> ' + escapeHtml(t(term.lanaEn, term.lanaVi)) + '</div>' +
      '<button type="button" class="popover-deep-btn" data-deep-term="' + term.id + '">' + t('Deep Dive in Glossary →', 'Xem Chi Tiết Trong Từ Điển →') + '</button>';

    pop.hidden = false;
    var rect = anchorEl.getBoundingClientRect();
    var popW = pop.offsetWidth || 340;
    var popH = pop.offsetHeight || 190;
    var left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    var top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';

    if (!isPopoverActivelyHovered()) {
      schedulePopoverAutoHide(POPOVER_TAP_HIDE_DELAY_MS);
    }
  }

  function hidePopover() {
    clearPopoverTimers();
    isPointerOverPopover = false;
    isPointerOverTermAnchor = false;
    activePopoverAnchor = null;
    var pop = document.getElementById('term-popover');
    if (pop) {
      pop.classList.remove('is-fading');
      pop.hidden = true;
    }
  }

  /* -------------------- Global Language Wave Flip & Static Chrome Sync -------------------- */
  function syncChromeLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-en][data-vi]').forEach(function (el) {
      var labelSpan = el.querySelector('.btn-label');
      var txt = state.lang === 'vi' ? el.getAttribute('data-vi') : el.getAttribute('data-en');
      if (labelSpan) labelSpan.textContent = txt;
      else el.textContent = txt;
    });

    document.querySelectorAll('[data-lang-set]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-set') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-perspective]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-perspective') === state.perspective);
    });

    document.querySelectorAll('[data-method]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-method') === state.method);
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function triggerGlobalLanguageWave(newLang) {
    if (state.lang === newLang) return;
    state.lang = newLang;
    saveState();
    syncChromeLanguage();

    // Update section titles, SVGs & controls cleanly while animating visible active-page cards with a gentle wave
    renderAll();
    applyActivePage(false);

    var activeSec = document.getElementById(state.activePage);
    var cards = activeSec ? activeSec.querySelectorAll('.flip-card') : document.querySelectorAll('.flip-card');
    var targetFlip = state.lang === 'vi';
    cards.forEach(function (card, idx) {
      var inner = card.querySelector('.flip-card-inner');
      if (!inner) return;
      card.classList.toggle('is-flipped', !targetFlip);
      inner.style.transitionDelay = Math.min(idx * 28, 300) + 'ms';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.classList.toggle('is-flipped', targetFlip);
        });
      });
      setTimeout(function () {
        inner.style.transitionDelay = '';
      }, 950);
    });
  }

  function renderChapterPager() {
    var pager = document.getElementById('chapter-pager');
    if (!pager) return;
    var idx = PAGES.findIndex(function (p) { return p.id === state.activePage; });
    if (idx < 0) idx = 0;
    var prev = idx > 0 ? PAGES[idx - 1] : null;
    var next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

    var prevHtml = prev
      ? '<a href="#' + prev.id + '" class="pager-link"><span class="pager-dir">← ' + t('Previous Page · ' + prev.num, 'Trang Trước · ' + prev.num) + '</span><span class="pager-title">' + t(prev.en, prev.vi) + '</span></a>'
      : '<div></div>';

    var centerHtml = '<div class="pager-status">' + t('Page ' + (idx + 1) + ' of ' + PAGES.length, 'Trang ' + (idx + 1) + ' / ' + PAGES.length) + '</div>';

    var nextHtml = next
      ? '<a href="#' + next.id + '" class="pager-link is-next"><span class="pager-dir">' + t('Next Page · ' + next.num, 'Trang Tiếp · ' + next.num) + ' →</span><span class="pager-title">' + t(next.en, next.vi) + '</span></a>'
      : '<a href="#overview" class="pager-link is-next"><span class="pager-dir">' + t('Return to Cover · 01', 'Về Trang Đầu · 01') + ' ↺</span><span class="pager-title">' + t(PAGES[0].en, PAGES[0].vi) + '</span></a>';

    pager.innerHTML = prevHtml + centerHtml + nextHtml;
  }

  function renderAll() {
    renderOverview();
    renderBlueprint();
    renderNameShift();
    renderGridSection();
    renderKarmicMasters();
    renderTimeline();
    renderCalendarSection();
    renderChaldean();
    renderPlaybook();
    renderChapterPager();
    renderFooter();
    renderMobileDrawer();
    syncChromeLanguage();
  }

  /* -------------------- Multi-Page Hash Router & Folio Progress -------------------- */
  function resolveHashPage() {
    var raw = (window.location.hash || '').replace(/^#/, '').trim();
    var found = PAGES.find(function (p) { return p.id === raw; });
    return found ? found.id : 'overview';
  }

  function applyActivePage(shouldScrollTop) {
    var idx = PAGES.findIndex(function (p) { return p.id === state.activePage; });
    if (idx < 0) {
      idx = 0;
      state.activePage = 'overview';
    }
    var activeMeta = PAGES[idx];

    document.querySelectorAll('.dossier-section').forEach(function (sec) {
      sec.classList.toggle('is-active-page', sec.id === state.activePage);
    });

    document.querySelectorAll('.nav-link[data-nav]').forEach(function (link) {
      var isAct = link.getAttribute('data-nav') === state.activePage;
      link.classList.toggle('is-active', isAct);
      if (isAct) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    var bar = document.getElementById('reading-progress-fill');
    if (bar) {
      bar.style.width = (((idx + 1) / PAGES.length) * 100).toFixed(1) + '%';
    }

    document.title = t(activeMeta.en, activeMeta.vi) + ' · LANA LE — Numerological Dossier';
    renderChapterPager();

    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function handleRouteChange() {
    var nextId = resolveHashPage();
    var changed = nextId !== state.activePage;
    state.activePage = nextId;
    hidePopover();
    closeAllDrawers();
    applyActivePage(changed);
  }

  /* -------------------- Export / Import Handlers -------------------- */
  function downloadFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* -------------------- Unified Event Delegation -------------------- */
  function bindEvents() {
    // Global click delegation
    document.addEventListener('click', function (e) {
      var target = e.target;

      // Close popover if clicking outside
      var pop = document.getElementById('term-popover');
      if (pop && !pop.hidden && !pop.contains(target) && !target.closest('.term-link')) {
        hidePopover();
      }

      // Close popover X button
      if (target.closest('#btn-close-popover')) {
        e.stopPropagation();
        hidePopover();
        return;
      }

      // Deep Dive in Glossary from Popover
      var deepBtn = target.closest('[data-deep-term]');
      if (deepBtn) {
        e.stopPropagation();
        var tid = deepBtn.getAttribute('data-deep-term');
        state.glossaryCat = 'all';
        state.glossaryQuery = '';
        var sInput = document.getElementById('glossary-search-input');
        if (sInput) sInput.value = '';
        renderGlossaryDrawer(tid);
        openDrawer('glossary-drawer');
        return;
      }

      // Term link click (mobile & desktop tap)
      var termBtn = target.closest('.term-link');
      if (termBtn) {
        e.stopPropagation();
        showTermPopover(termBtn.getAttribute('data-term'), termBtn, false);
        return;
      }

      // Formula Audit trigger
      var auditBtn = target.closest('[data-audit]');
      if (auditBtn) {
        e.stopPropagation();
        openAuditDrawer(auditBtn.getAttribute('data-audit'));
        return;
      }

      // Header Language Wave Flip
      var langBtn = target.closest('[data-lang-set]');
      if (langBtn) {
        triggerGlobalLanguageWave(langBtn.getAttribute('data-lang-set'));
        return;
      }

      // Theme toggle
      if (target.closest('#btn-theme-toggle')) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        saveState();
        return;
      }

      // Drawer triggers & close
      if (target.closest('#btn-open-audit') || target.closest('#mobile-open-audit')) {
        openAuditDrawer('life-path');
        return;
      }
      if (target.closest('#btn-open-glossary') || target.closest('#mobile-open-glossary')) {
        renderGlossaryDrawer();
        openDrawer('glossary-drawer');
        return;
      }
      if (target.closest('#btn-mobile-menu')) {
        renderMobileDrawer();
        openDrawer('mobile-drawer');
        return;
      }
      if (target.closest('[data-close-drawer]') || target.id === 'drawer-backdrop') {
        closeAllDrawers();
        return;
      }

      // Perspective selector
      var perspBtn = target.closest('[data-perspective]');
      if (perspBtn) {
        state.perspective = perspBtn.getAttribute('data-perspective');
        saveState();
        syncChromeLanguage();
        renderOverview();
        return;
      }

      // Method toggle
      var methBtn = target.closest('[data-method]');
      if (methBtn) {
        e.stopPropagation();
        state.method = methBtn.getAttribute('data-method');
        saveState();
        syncChromeLanguage();
        renderBlueprint();
        return;
      }

      // Workbench filter
      var wbBtn = target.closest('[data-wb-filter]');
      if (wbBtn) {
        state.workbenchFilter = wbBtn.getAttribute('data-wb-filter');
        renderNameShift();
        return;
      }

      // Cultural lens
      var lensBtn = target.closest('[data-cultural-lens]');
      if (lensBtn) {
        state.culturalLens = lensBtn.getAttribute('data-cultural-lens');
        renderNameShift();
        return;
      }

      // Letter tile click
      var tileBtn = target.closest('[data-tile-name]');
      if (tileBtn) {
        state.selectedTile = {
          name: tileBtn.getAttribute('data-tile-name'),
          idx: Number(tileBtn.getAttribute('data-tile-idx'))
        };
        renderNameShift();
        return;
      }

      // Planes / Modes tab
      var pmTab = target.closest('[data-planes-tab]');
      if (pmTab) {
        state.planesTab = pmTab.getAttribute('data-planes-tab');
        renderNameShift();
        return;
      }

      // 3x3 Grid layer & cell clicks
      var glBtn = target.closest('[data-grid-layer]');
      if (glBtn) {
        state.gridLayer = glBtn.getAttribute('data-grid-layer');
        renderGridSection();
        return;
      }
      var gridCell = target.closest('[data-grid-digit]');
      if (gridCell) {
        state.selectedGridDigit = Number(gridCell.getAttribute('data-grid-digit'));
        renderGridSection();
        return;
      }

      // Master number selector
      var mSel = target.closest('[data-master-select]');
      if (mSel) {
        state.selectedMaster = mSel.getAttribute('data-master-select');
        renderKarmicMasters();
        return;
      }

      // Timeline preset age or table row
      var ageBtn = target.closest('[data-preset-age]');
      if (ageBtn) {
        state.selectedAge = Number(ageBtn.getAttribute('data-preset-age'));
        renderTimeline();
        return;
      }

      // Transit mapping toggle
      var tMap = target.closest('[data-transit-map]');
      if (tMap) {
        state.transitMapping = tMap.getAttribute('data-transit-map');
        renderTimeline();
        return;
      }

      // Trajectory year node
      var trajNode = target.closest('[data-traj-year]');
      if (trajNode) {
        state.selectedTrajYear = Number(trajNode.getAttribute('data-traj-year'));
        renderCalendarSection();
        return;
      }

      // Calendar day click
      var calDayBtn = target.closest('[data-cal-day]');
      if (calDayBtn) {
        state.calDay = Number(calDayBtn.getAttribute('data-cal-day'));
        renderCalendarSection();
        return;
      }

      // Calendar quick jumps
      var calJump = target.closest('[data-cal-jump]');
      if (calJump) {
        var val = calJump.getAttribute('data-cal-jump');
        if (val === 'today') {
          state.calYear = INIT_YEAR;
          state.calMonth = INIT_MONTH;
          state.calDay = INIT_DAY;
        } else {
          var parts = val.split('-');
          state.calYear = Number(parts[0]);
          state.calMonth = Number(parts[1]);
          state.calDay = Number(parts[2]);
        }
        renderCalendarSection();
        return;
      }

      // 2027 month filter
      var m27 = target.closest('[data-m2027-filter]');
      if (m27) {
        state.monthFilter2027 = m27.getAttribute('data-m2027-filter');
        renderCalendarSection();
        return;
      }

      // Export .ICS
      if (target.closest('#btn-export-ics')) {
        var ics = E.generate2027ICS(state.lang);
        downloadFile('Lana_Le_2027_Numerological_Compass.ics', ics, 'text/calendar;charset=utf-8');
        showToast(t('2027 Milestones calendar (.ics) downloaded.', 'Đã tải xuống lịch mốc 2027 (.ics).'));
        return;
      }

      // Chaldean lens toggle
      var chBtn = target.closest('[data-chaldean-lens]');
      if (chBtn) {
        state.chaldeanLens = chBtn.getAttribute('data-chaldean-lens');
        renderChaldean();
        return;
      }

      // Glossary category filter
      var gCat = target.closest('[data-g-cat]');
      if (gCat) {
        state.glossaryCat = gCat.getAttribute('data-g-cat');
        renderGlossaryDrawer();
        return;
      }

      // Footer JSON Export / Import / Print
      if (target.closest('#btn-export-json')) {
        var payload = JSON.stringify({
          app: 'Lana Le Illuminated Numerological Dossier',
          exportedAt: new Date().toISOString(),
          theme: state.theme,
          lang: state.lang,
          method: state.method,
          journal: state.journal
        }, null, 2);
        downloadFile('Lana_Le_Reflections_Backup.json', payload, 'application/json;charset=utf-8');
        showToast(t('Personal reflections exported as JSON.', 'Đã xuất bản sao lưu nhật ký (JSON).'));
        return;
      }
      if (target.closest('#btn-import-json')) {
        var fileIn = document.getElementById('json-import-input');
        if (fileIn) fileIn.click();
        return;
      }
      if (target.closest('#btn-print-dossier')) {
        window.print();
        return;
      }

      // Tactile 3D Card Flip (ignore clicks on nested interactive elements)
      var flipCard = target.closest('.flip-card');
      if (flipCard && !target.closest('button, a, input, select, textarea, label, summary, .no-flip')) {
        flipCard.classList.toggle('is-flipped');
      }
    });

    // Desktop hover popover for glossary terms (auto-hides after a few seconds unless hovered)
    document.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var termBtn = e.target.closest('.term-link');
      if (termBtn) {
        showTermPopover(termBtn.getAttribute('data-term'), termBtn, true);
      }
    });

    document.addEventListener('pointerout', function (e) {
      if (e.pointerType !== 'mouse') return;
      var termBtn = e.target.closest('.term-link');
      if (termBtn && (!e.relatedTarget || !termBtn.contains(e.relatedTarget))) {
        isPointerOverTermAnchor = false;
        var pop = document.getElementById('term-popover');
        if (!pop || !e.relatedTarget || !pop.contains(e.relatedTarget)) {
          schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
        }
      }
    });

    var termPopoverEl = document.getElementById('term-popover');
    if (termPopoverEl) {
      termPopoverEl.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        isPointerOverPopover = true;
        clearPopoverTimers();
        termPopoverEl.classList.remove('is-fading');
      });
      termPopoverEl.addEventListener('pointerleave', function (e) {
        if (e.pointerType !== 'mouse') return;
        isPointerOverPopover = false;
        if (!e.relatedTarget || !activePopoverAnchor || !activePopoverAnchor.contains(e.relatedTarget)) {
          isPointerOverTermAnchor = false;
          schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
        }
      });
    }

    document.documentElement.addEventListener('mouseleave', function () {
      isPointerOverPopover = false;
      isPointerOverTermAnchor = false;
      schedulePopoverAutoHide(POPOVER_HIDE_DELAY_MS);
    });

    window.addEventListener('scroll', function () {
      var pop = document.getElementById('term-popover');
      if (pop && !pop.hidden && !isPointerOverPopover) {
        hidePopover();
      }
    }, { passive: true });

    // Keyboard accessibility: Enter/Space flips card; Escape closes drawers/popover
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDrawers();
        hidePopover();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('flip-card')) {
        e.preventDefault();
        e.target.classList.toggle('is-flipped');
      }
    });

    // Range sliders, selects, checkboxes, search & journal textareas
    document.addEventListener('input', function (e) {
      var el = e.target;

      // Talent spectrum slider (Expression 5 <-> 9)
      if (el.hasAttribute('data-talent-slider')) {
        state.talentSlider = Number(el.value);
        document.querySelectorAll('[data-talent-slider]').forEach(function (s) { s.value = state.talentSlider; });
        var v = state.talentSlider;
        document.querySelectorAll('#bigsix-expression .flip-face-front [data-talent-readout]').forEach(function (r) {
          r.textContent = v < 38 ? 'Leaning 5 (Agility, travel & fresh inquiry)' : (v > 64 ? 'Leaning 9 (Humanitarian mentorship & legacy)' : 'Balanced 5 ↔ 9 (Curiosity fueling timeless mentorship)');
        });
        document.querySelectorAll('#bigsix-expression .flip-face-back [data-talent-readout]').forEach(function (r) {
          r.textContent = v < 38 ? 'Ưu tiên số 5 (Khám phá, du lịch, học hỏi mới)' : (v > 64 ? 'Ưu tiên số 9 (Cố vấn, di sản nhân văn, bao dung)' : 'Giao hòa 5 ↔ 9 (Linh hoạt mở rộng kết hợp sẻ chia sâu sắc)');
        });
        return;
      }

      // Master Voltage Dial Slider (smooth live SVG + guidance update without losing slider focus!)
      if (el.id === 'master-voltage-slider') {
        state.masterVoltage = Number(el.value);
        var host = document.getElementById('voltage-svg-host');
        if (host) host.innerHTML = V.renderMasterVoltageSVG(state.selectedMaster, state.masterVoltage, state.lang);

        var mInfo = D.mastersAndKarmic.masters[state.selectedMaster];
        var pct = state.masterVoltage;
        var card = document.getElementById('master-voltage-guidance');
        if (card) {
          var cEn = pct < 35 ? { t: mInfo.en.lowTitle, g: mInfo.en.lowGuidance } : (pct > 68 ? { t: mInfo.en.highTitle, g: mInfo.en.highGuidance } : { t: mInfo.en.midTitle, g: mInfo.en.midGuidance });
          var cVi = pct < 35 ? { t: mInfo.vi.lowTitle, g: mInfo.vi.lowGuidance } : (pct > 68 ? { t: mInfo.vi.highTitle, g: mInfo.vi.highGuidance } : { t: mInfo.vi.midTitle, g: mInfo.vi.midGuidance });
          var f = card.querySelector('.flip-face-front');
          var b = card.querySelector('.flip-face-back');
          if (f) {
            f.querySelector('.card-kicker').textContent = mInfo.en.name + ' · ' + pct + '% Voltage';
            f.querySelector('.card-title').textContent = cEn.t;
            f.querySelector('.card-body-prose').textContent = cEn.g;
          }
          if (b) {
            b.querySelector('.card-kicker').textContent = mInfo.vi.name + ' · Điện Áp ' + pct + '%';
            b.querySelector('.card-title').textContent = cVi.t;
            b.querySelector('.card-body-prose').textContent = cVi.g;
          }
        }
        return;
      }

      // Lifespan Age Scrubber
      if (el.id === 'age-scrubber-input') {
        state.selectedAge = Number(el.value);
        renderTimeline();
        var renewed = document.getElementById('age-scrubber-input');
        if (renewed) renewed.focus();
        return;
      }

      // Glossary search
      if (el.id === 'glossary-search-input') {
        state.glossaryQuery = el.value;
        renderGlossaryDrawer();
        return;
      }

      // Journal notes auto-save
      if (el.hasAttribute('data-note-id')) {
        state.journal.notes[el.getAttribute('data-note-id')] = el.value;
        saveState();
      }
    });

    document.addEventListener('change', function (e) {
      var el = e.target;
      if (el.id === 'cal-month-select') {
        state.calMonth = Number(el.value);
        renderCalendarSection();
        return;
      }
      if (el.id === 'cal-year-select') {
        state.calYear = Number(el.value);
        renderCalendarSection();
        return;
      }
      if (el.hasAttribute('data-check-id')) {
        var cid = el.getAttribute('data-check-id');
        state.journal.checks[cid] = el.checked;
        if (el.parentElement) el.parentElement.classList.toggle('is-checked', el.checked);
        saveState();
        return;
      }
      if (el.id === 'json-import-input' && el.files && el.files[0]) {
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result));
            if (parsed.journal) {
              state.journal.checks = parsed.journal.checks || {};
              state.journal.notes = parsed.journal.notes || {};
            }
            if (parsed.theme === 'dark' || parsed.theme === 'light') state.theme = parsed.theme;
            if (parsed.lang === 'vi' || parsed.lang === 'en') state.lang = parsed.lang;
            applyTheme();
            saveState();
            renderAll();
            showToast(t('Backup restored successfully.', 'Đã khôi phục bản sao lưu thành công.'));
          } catch (_err) {
            showToast(t('Could not read JSON backup file.', 'Tệp sao lưu JSON không hợp lệ.'));
          }
          el.value = '';
        };
        reader.readAsText(el.files[0]);
      }
    });

    window.addEventListener('hashchange', handleRouteChange);
  }

  /* -------------------- Boot -------------------- */
  function init() {
    loadState();
    state.activePage = resolveHashPage();
    applyTheme();
    renderAll();
    applyActivePage(false);
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
