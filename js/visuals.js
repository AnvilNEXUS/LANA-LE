/* ==========================================================================
   js/visuals.js — Custom Interactive Inline SVG Generators
   Zero external chart dependencies · Crisp at 375px mobile & 1440px desktop
   Uses CSS semantic variables for instant Sunlit Vellum / Obsidian switching
   ========================================================================== */

(function (global) {
  'use strict';

  function toneColor(tone) {
    switch (tone) {
      case 'jade': return 'var(--accent-jade)';
      case 'indigo': return 'var(--accent-indigo)';
      case 'terracotta': return 'var(--accent-terracotta)';
      default: return 'var(--accent-gold)';
    }
  }

  /* 1. Signature Resonance Connector SVG (LANA LE Personality 11/2 <-> Birth Maturity 11/2) */
  function renderResonanceConnectorSVG(lang) {
    var isVi = lang === 'vi';
    return (
      '<svg viewBox="0 0 640 84" role="img" aria-label="Master 11/2 Resonance Link">' +
        '<defs>' +
          '<linearGradient id="resGrad" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="var(--accent-indigo)" />' +
            '<stop offset="50%" stop-color="var(--accent-gold)" />' +
            '<stop offset="100%" stop-color="var(--accent-jade)" />' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="10" y="14" width="196" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--accent-indigo)" stroke-width="1.3" />' +
        '<text x="108" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + (isVi ? 'NHÂN CÁCH · LANA LE' : 'PERSONALITY · LANA LE') + '</text>' +
        '<text x="108" y="57" text-anchor="middle" font-family="var(--font-display)" font-size="17" font-weight="700" fill="var(--accent-indigo)">Master 11/2</text>' +

        '<path d="M 206 42 C 265 10, 375 74, 434 42" fill="none" stroke="url(#resGrad)" stroke-width="2.6" stroke-dasharray="6 4" />' +
        '<circle cx="320" cy="42" r="14" fill="var(--bg-surface)" stroke="var(--accent-gold)" stroke-width="1.4" />' +
        '<text x="320" y="46" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="var(--accent-gold)">11</text>' +

        '<rect x="434" y="14" width="196" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--accent-jade)" stroke-width="1.3" />' +
        '<text x="532" y="36" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + (isVi ? 'TRƯỞNG THÀNH · KHAI SINH' : 'BIRTH MATURITY · AGE 68+') + '</text>' +
        '<text x="532" y="57" text-anchor="middle" font-family="var(--font-display)" font-size="17" font-weight="700" fill="var(--accent-jade)">Master 11/2</text>' +
      '</svg>'
    );
  }

  /* 2. Interactive Inclusion Bar Chart (Digits 1-9 vs Short-Name Baseline) */
  function renderInclusionChartSVG(lang) {
    var isVi = lang === 'vi';
    var data = global.LANA_DATA.deepName;
    var W = 680;
    var H = 290;
    var padL = 42;
    var padR = 20;
    var padT = 36;
    var padB = 56;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var maxVal = 3.6;
    var groupW = plotW / 9;

    var gridLines = '';
    for (var v = 0; v <= 3; v++) {
      var y = padT + plotH - (v / maxVal) * plotH;
      gridLines += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-hairline)" stroke-dasharray="' + (v === 0 ? '' : '3 3') + '" />';
      gridLines += '<text x="' + (padL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + v + '</text>';
    }

    var bars = '';
    for (var d = 1; d <= 9; d++) {
      var bCount = data.birthInclusion[d];
      var dCount = data.dailyInclusion[d];
      var base = data.baseline[d];
      var gx = padL + (d - 1) * groupW;
      var cx = gx + groupW / 2;

      var bw = 18;
      var bH = (bCount / maxVal) * plotH;
      var dH = (dCount / maxVal) * plotH;
      var bY = padT + plotH - bH;
      var dY = padT + plotH - dH;
      var baseY = padT + plotH - (base / maxVal) * plotH;

      var isMissing = bCount === 0;
      var isElevated = bCount > base;

      // Birth Bar
      bars += '<rect x="' + (cx - bw - 2).toFixed(1) + '" y="' + bY.toFixed(1) + '" width="' + bw + '" height="' + Math.max(bH, 2).toFixed(1) + '" rx="3" fill="' + (isMissing ? 'var(--border-hairline)' : (isElevated ? 'var(--accent-gold)' : 'var(--accent-indigo)')) + '" opacity="' + (isMissing ? '0.45' : '0.92') + '" />';
      // Daily Bar
      bars += '<rect x="' + (cx + 2).toFixed(1) + '" y="' + dY.toFixed(1) + '" width="' + bw + '" height="' + Math.max(dH, 2).toFixed(1) + '" rx="3" fill="' + (dCount === 0 ? 'var(--border-hairline)' : 'var(--accent-jade)') + '" opacity="' + (dCount === 0 ? '0.35' : '0.92') + '" />';

      // Baseline Marker tick
      bars += '<line x1="' + (cx - bw - 6).toFixed(1) + '" y1="' + baseY.toFixed(1) + '" x2="' + (cx + bw + 6).toFixed(1) + '" y2="' + baseY.toFixed(1) + '" stroke="var(--ink-primary)" stroke-width="1.6" stroke-dasharray="2 2" opacity="0.65" />';

      // Value labels
      if (bCount > 0) {
        bars += '<text x="' + (cx - bw / 2 - 2).toFixed(1) + '" y="' + (bY - 5).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--ink-primary)">' + bCount + '</text>';
      }
      if (dCount > 0) {
        bars += '<text x="' + (cx + bw / 2 + 2).toFixed(1) + '" y="' + (dY - 5).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="var(--accent-jade)">' + dCount + '</text>';
      }

      // Digit label & status micro-tag
      bars += '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 20) + '" text-anchor="middle" font-family="var(--font-display)" font-size="15" font-weight="700" fill="' + (isMissing ? 'var(--accent-terracotta)' : 'var(--ink-primary)') + '">' + d + '</text>';
      var sub = '';
      if (d === 5) sub = 'HP · +1';
      else if (d === 3 || d === 8) sub = '+1';
      else if (isMissing) sub = isVi ? 'Khuyết' : 'Lesson';
      if (sub) {
        bars += '<text x="' + cx.toFixed(1) + '" y="' + (padT + plotH + 37) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="' + (isMissing ? 'var(--accent-terracotta)' : 'var(--accent-gold)') + '">' + sub + '</text>';
      }
    }

    var legend =
      '<g transform="translate(' + padL + ', 16)">' +
        '<rect x="0" y="-9" width="11" height="11" rx="2" fill="var(--accent-gold)" />' +
        '<text x="16" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + (isVi ? 'Tên Khai Sinh (+1 nổi trội)' : 'LE THI LAN ANH (+1 elevated)') + '</text>' +
        '<rect x="215" y="-9" width="11" height="11" rx="2" fill="var(--accent-jade)" />' +
        '<text x="231" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + (isVi ? 'LANA LE (1·3·5 cân bằng)' : 'LANA LE (1·3·5 triad)') + '</text>' +
        '<line x1="418" y1="-3" x2="438" y2="-3" stroke="var(--ink-primary)" stroke-width="1.6" stroke-dasharray="2 2" />' +
        '<text x="444" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + (isVi ? 'Chuẩn tên ngắn' : 'Short-Name Baseline') + '</text>' +
      '</g>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Inclusion Table 1-9 Comparison">' + legend + gridLines + bars + '</svg>';
  }

  /* 3. Planes of Expression & Behavioral Modes Stacked Horizontal SVG Bars (NO Radar Charts!) */
  function renderPlanesModesSVG(mode, lang) {
    var isVi = lang === 'vi';
    var items = mode === 'modes' ? global.LANA_DATA.deepName.modes : global.LANA_DATA.deepName.planes;
    var rowH = 62;
    var padT = 26;
    var W = 640;
    var H = padT + items.length * rowH + 16;
    var labelW = 165;
    var barMaxW = 340;

    var out = '<g transform="translate(' + labelW + ', 14)">' +
      '<rect x="0" y="-8" width="10" height="10" rx="2" fill="var(--accent-indigo)" />' +
      '<text x="15" y="1" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">LE THI LAN ANH (11)</text>' +
      '<rect x="170" y="-8" width="10" height="10" rx="2" fill="var(--accent-jade)" />' +
      '<text x="185" y="1" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">LANA LE (6)</text>' +
    '</g>';

    items.forEach(function (it, idx) {
      var y = padT + idx * rowH;
      var label = isVi ? it.labelVi : it.labelEn;
      var bw1 = (it.birthPct / 100) * barMaxW;
      var bw2 = (it.dailyPct / 100) * barMaxW;

      out += '<text x="4" y="' + (y + 20) + '" font-family="var(--font-body)" font-size="12.5" font-weight="600" fill="var(--ink-primary)">' + label + '</text>';

      // Track 1 (Birth)
      out += '<rect x="' + labelW + '" y="' + (y + 5) + '" width="' + barMaxW + '" height="14" rx="4" fill="var(--bg-surface-alt)" />';
      if (bw1 > 0) {
        out += '<rect x="' + labelW + '" y="' + (y + 5) + '" width="' + Math.max(bw1, 6).toFixed(1) + '" height="14" rx="4" fill="var(--accent-indigo)" opacity="0.9" />';
      }
      out += '<text x="' + (labelW + barMaxW + 10) + '" y="' + (y + 16) + '" font-family="var(--font-mono)" font-size="11" fill="var(--ink-secondary)">' + it.birthPct.toFixed(1) + '% (' + it.birthSum + ')</text>';

      // Track 2 (Daily)
      out += '<rect x="' + labelW + '" y="' + (y + 25) + '" width="' + barMaxW + '" height="14" rx="4" fill="var(--bg-surface-alt)" />';
      if (bw2 > 0) {
        out += '<rect x="' + labelW + '" y="' + (y + 25) + '" width="' + Math.max(bw2, 6).toFixed(1) + '" height="14" rx="4" fill="var(--accent-jade)" opacity="0.9" />';
      }
      out += '<text x="' + (labelW + barMaxW + 10) + '" y="' + (y + 36) + '" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--accent-jade)">' + it.dailyPct.toFixed(1) + '% (' + it.dailySum + ')</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Planes of Expression and Behavioral Modes">' + out + '</svg>';
  }

  /* 4. Pythagorean 3x3 Birth Grid SVG (Strict David A. Phillips Orientation) */
  function renderPythagoreanGridSVG(layer, selectedDigit, lang) {
    var isVi = lang === 'vi';
    var cells = global.LANA_DATA.grid.cells;
    // Top Row: 3-6-9 | Mid Row: 2-5-8 | Bottom Row: 1-4-7
    var layout = [
      [3, 6, 9],
      [2, 5, 8],
      [1, 4, 7]
    ];
    var planeLabels = isVi ? ['Trí Tuệ', 'Cảm Xúc', 'Thực Tế'] : ['Mental', 'Emotional', 'Practical'];

    var cellW = 112;
    var cellH = 98;
    var gap = 12;
    var ox = 72;
    var oy = 32;
    var W = ox + 3 * cellW + 2 * gap + 24;
    var H = oy + 3 * cellH + 2 * gap + 36;

    function centerOf(digit) {
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          if (layout[r][c] === digit) {
            return {
              x: ox + c * (cellW + gap) + cellW / 2,
              y: oy + r * (cellH + gap) + cellH / 2
            };
          }
        }
      }
      return { x: 0, y: 0 };
    }

    var svg = '';
    // Plane side captions
    for (var r = 0; r < 3; r++) {
      var py = oy + r * (cellH + gap) + cellH / 2 + 4;
      svg += '<text x="60" y="' + py + '" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + planeLabels[r] + '</text>';
    }

    // Cells
    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 3; col++) {
        var d = layout[row][col];
        var info = cells[d];
        var natalCount = info.natal;
        var added = layer === 'birth' ? info.birthAdded : (layer === 'daily' ? info.dailyAdded : 0);
        var total = natalCount + added;
        var x = ox + col * (cellW + gap);
        var y = oy + row * (cellH + gap);
        var isSel = Number(selectedDigit) === d;
        var isEmpty = total === 0;
        var isHeavy = total >= 4;

        var fill = isSel
          ? 'var(--accent-gold-soft)'
          : (isEmpty ? 'var(--bg-surface-alt)' : 'var(--bg-elevated)');
        var stroke = isSel
          ? 'var(--accent-gold)'
          : (isHeavy ? 'var(--accent-terracotta)' : (added > 0 && natalCount === 0 ? 'var(--accent-jade)' : 'var(--border-strong)'));

        var digitStr = '';
        if (natalCount > 0) digitStr += Array(natalCount + 1).join(String(d));
        var addedStr = added > 0 ? Array(added + 1).join(String(d)) : '';

        svg += '<g class="grid-cell-hit" data-grid-digit="' + d + '" tabindex="0" role="button" aria-label="Digit ' + d + ' count ' + total + '">';
        svg += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isSel ? '2.2' : '1.3') + '" />';
        svg += '<text x="' + (x + 11) + '" y="' + (y + 20) + '" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + d + '</text>';
        if (total > 0) {
          svg += '<text x="' + (x + cellW - 11) + '" y="' + (y + 20) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="' + (isHeavy ? 'var(--accent-terracotta)' : 'var(--accent-gold)') + '">' + total + '×</text>';
        } else {
          svg += '<text x="' + (x + cellW - 11) + '" y="' + (y + 20) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">0×</text>';
        }

        if (isEmpty) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 58) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--ink-muted)" opacity="0.65">—</text>';
        } else {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 58) + '" text-anchor="middle" font-family="var(--font-display)" font-size="24" font-weight="700" fill="var(--ink-primary)">' +
            digitStr + (addedStr ? '<tspan fill="var(--accent-jade)">' + addedStr + '</tspan>' : '') +
          '</text>';
        }

        if (added > 0) {
          svg += '<text x="' + (x + cellW / 2) + '" y="' + (y + 82) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-jade)">+' + added + (layer === 'birth' ? ' birth' : ' LANA') + '</text>';
        }
        svg += '</g>';
      }
    }

    // Glowing Vector Arrows Overlay
    var p2 = centerOf(2), p8 = centerOf(8);
    var p1 = centerOf(1), p9 = centerOf(9);
    var p3 = centerOf(3);

    // 2-5-8 Arrow of Emotional Balance (always active)
    svg += '<line class="arrow-glow-path" x1="' + (p2.x - 24) + '" y1="' + p2.y + '" x2="' + (p8.x + 24) + '" y2="' + p8.y + '" stroke="var(--accent-gold)" stroke-width="3.2" stroke-linecap="round" opacity="0.48" pointer-events="none" />';
    // 1-5-9 Arrow of Determination (always active)
    svg += '<line class="arrow-glow-path" x1="' + (p1.x - 18) + '" y1="' + (p1.y + 16) + '" x2="' + (p9.x + 18) + '" y2="' + (p9.y - 16) + '" stroke="var(--accent-indigo)" stroke-width="3.2" stroke-linecap="round" opacity="0.46" pointer-events="none" />';
    // 1-2-3 Arrow of the Planner (unlocked by either name overlay!)
    var showPlanner = layer === 'birth' || layer === 'daily';
    svg += '<line class="arrow-glow-path" x1="' + p1.x + '" y1="' + (p1.y + 22) + '" x2="' + p3.x + '" y2="' + (p3.y - 22) + '" stroke="var(--accent-jade)" stroke-width="' + (showPlanner ? '3.6' : '1.5') + '" stroke-dasharray="' + (showPlanner ? '' : '4 5') + '" stroke-linecap="round" opacity="' + (showPlanner ? '0.68' : '0.24') + '" pointer-events="none" />';

    // Footer legend inside SVG
    svg += '<text x="' + ox + '" y="' + (H - 8) + '" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' +
      (isVi ? 'Nhấn vào từng ô để xem luận giải song ngữ · Hai số 0 nằm ngoài lưới (08, 02)' : 'Tap any cell for bilingual insight · Two natal zeros (08, 02) stand outside grid') +
    '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pythagorean 3x3 Birth Chart">' + svg + '</svg>';
  }

  /* 4b. Grid Load Relief Gauge SVG (Digit 8: 4x -> 2x, Digit 5: 4x -> 3x) */
  function renderGridLoadGaugeSVG(lang) {
    var isVi = lang === 'vi';
    var W = 440, H = 128;
    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grid Load Relief Gauge">' +
        // Row 1: Digit 8
        '<text x="4" y="24" font-family="var(--font-body)" font-size="12" font-weight="600" fill="var(--ink-primary)">' + (isVi ? 'Cường độ số 8 (Trách nhiệm)' : 'Digit 8 Load (Executive Duty)') + '</text>' +
        '<rect x="4" y="34" width="280" height="14" rx="4" fill="var(--bg-surface-alt)" />' +
        '<rect x="4" y="34" width="280" height="14" rx="4" fill="var(--accent-terracotta)" opacity="0.35" />' +
        '<rect x="4" y="34" width="140" height="14" rx="4" fill="var(--accent-jade)" />' +
        '<text x="294" y="45" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="var(--accent-jade)">4× → 2× (' + (isVi ? 'Cân bằng' : 'Balanced') + ')</text>' +

        // Row 2: Digit 5
        '<text x="4" y="84" font-family="var(--font-body)" font-size="12" font-weight="600" fill="var(--ink-primary)">' + (isVi ? 'Cường độ số 5 (Tự do / Biến động)' : 'Digit 5 Load (Restless Motion)') + '</text>' +
        '<rect x="4" y="94" width="280" height="14" rx="4" fill="var(--bg-surface-alt)" />' +
        '<rect x="4" y="94" width="280" height="14" rx="4" fill="var(--accent-gold)" opacity="0.35" />' +
        '<rect x="4" y="94" width="210" height="14" rx="4" fill="var(--accent-jade)" />' +
        '<text x="294" y="105" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="var(--accent-jade)">4× → 3× (' + (isVi ? 'Hài hòa' : 'Buoyant') + ')</text>' +
      '</svg>'
    );
  }

  /* 5. Master Voltage Dial & Harmonic Sine-Wave SVG */
  function renderMasterVoltageSVG(masterKey, voltagePct, lang) {
    var isVi = lang === 'vi';
    var info = global.LANA_DATA.mastersAndKarmic.masters[masterKey];
    var pct = Math.max(0, Math.min(100, Number(voltagePct)));
    var cx = 170, cy = 148, r = 104;
    var angleRad = Math.PI - (pct / 100) * Math.PI;
    var nx = cx + r * Math.cos(angleRad);
    var ny = cy - r * Math.sin(angleRad);

    // Harmonic sine wave dynamically responds to voltagePct (amplitude & frequency)
    var amp = 7 + (pct / 100) * 19;
    var freq = 1.5 + (pct / 100) * 2.5;
    var wavePts = [];
    for (var i = 0; i <= 60; i++) {
      var t = i / 60;
      var wx = 40 + t * 260;
      var wy = 196 + Math.sin(t * Math.PI * 2 * freq) * amp;
      wavePts.push((i === 0 ? 'M ' : 'L ') + wx.toFixed(1) + ' ' + wy.toFixed(1));
    }

    var activeColor = pct < 35 ? 'var(--accent-jade)' : (pct > 68 ? 'var(--accent-indigo)' : 'var(--accent-gold)');

    return (
      '<svg viewBox="0 0 340 232" role="img" aria-label="Master Number Voltage Dial">' +
        '<defs>' +
          '<linearGradient id="voltArc" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="var(--accent-jade)" />' +
            '<stop offset="50%" stop-color="var(--accent-gold)" />' +
            '<stop offset="100%" stop-color="var(--accent-indigo)" />' +
          '</linearGradient>' +
        '</defs>' +
        // Background semicircle arc
        '<path d="M 66 148 A 104 104 0 0 1 274 148" fill="none" stroke="var(--border-hairline)" stroke-width="14" stroke-linecap="round" />' +
        // Colored progress arc
        '<path d="M 66 148 A 104 104 0 0 1 ' + nx.toFixed(1) + ' ' + ny.toFixed(1) + '" fill="none" stroke="url(#voltArc)" stroke-width="14" stroke-linecap="round" />' +
        // Needle indicator
        '<circle cx="' + nx.toFixed(1) + '" cy="' + ny.toFixed(1) + '" r="8" fill="var(--bg-surface)" stroke="' + activeColor + '" stroke-width="3" />' +
        // Center readout
        '<text x="170" y="108" text-anchor="middle" font-family="var(--font-display)" font-size="34" font-weight="700" fill="' + activeColor + '">' + info.compound + '</text>' +
        '<text x="170" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink-secondary)">' + pct + '% · ' + (pct < 35 ? (isVi ? 'Neo Gốc ' + info.root : 'Root ' + info.root + ' Anchor') : (pct > 68 ? (isVi ? 'Quãng Cao Áp ' + masterKey : 'High Octave ' + masterKey) : (isVi ? 'Tổng Hòa Cân Bằng' : 'Balanced Synthesis'))) + '</text>' +
        // Pole markers
        '<text x="64" y="166" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--accent-jade)">Root ' + info.root + '</text>' +
        '<text x="276" y="166" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--accent-indigo)">Master ' + masterKey + '</text>' +
        // Dynamic Harmonic Sine Wave
        '<line x1="40" y1="196" x2="300" y2="196" stroke="var(--border-hairline)" stroke-dasharray="3 3" />' +
        '<path d="' + wavePts.join(' ') + '" fill="none" stroke="' + activeColor + '" stroke-width="2.2" stroke-linecap="round" />' +
      '</svg>'
    );
  }

  /* 6. Multi-Lane Lifespan Timeline SVG (Ages 0 to 74) */
  function renderLifespanTimelineSVG(selectedAge, lang) {
    var isVi = lang === 'vi';
    var temp = global.LANA_DATA.temporal;
    var W = 900, H = 258;
    var padL = 128, padR = 24, maxAge = 74;
    var trackW = W - padL - padR;

    function ax(age) {
      return padL + (Math.max(0, Math.min(maxAge, age)) / maxAge) * trackW;
    }

    var svg = '';
    // Age axis ticks
    var ticks = [0, 10, 20, 30, 40, 49, 58, 68, 70, 74];
    ticks.forEach(function (t) {
      var x = ax(t);
      svg += '<line x1="' + x.toFixed(1) + '" y1="22" x2="' + x.toFixed(1) + '" y2="232" stroke="var(--border-hairline)" stroke-dasharray="2 3" />';
      svg += '<text x="' + x.toFixed(1) + '" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + t + '</text>';
    });

    // Lane 1: Life Path Periods
    svg += '<text x="10" y="54" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + (isVi ? '1. Giai Đoạn' : '1. Periods') + '</text>';
    temp.periods.forEach(function (p, i) {
      var x1 = ax(p.start), x2 = ax(p.end);
      var fill = i === 2 ? 'var(--accent-jade)' : 'var(--accent-gold)';
      svg += '<rect x="' + x1.toFixed(1) + '" y="34" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + fill + '" opacity="' + (i === 2 ? '0.88' : '0.32') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="52" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (i === 2 ? '#FFFBF2' : 'var(--ink-primary)') + '">' + p.num + ' (' + p.start + '–' + (p.end === 74 ? '74+' : p.end) + ')</text>';
    });

    // Lane 2: Four Pinnacles
    svg += '<text x="10" y="106" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + (isVi ? '2. Đỉnh Cao' : '2. Pinnacles') + '</text>';
    temp.pinnacles.forEach(function (p, i) {
      var x1 = ax(p.start), x2 = ax(p.end);
      var fill = i === 3 ? 'var(--accent-terracotta)' : 'var(--accent-indigo)';
      svg += '<rect x="' + x1.toFixed(1) + '" y="86" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + fill + '" opacity="' + (i === 3 ? '0.86' : '0.32') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="104" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (i === 3 ? '#FFFBF2' : 'var(--ink-primary)') + '">' + p.num + '</text>';
    });

    // Lane 3: Four Challenges (Highlighting Triple-3)
    svg += '<text x="10" y="158" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + (isVi ? '3. Thử Thách' : '3. Challenges') + '</text>';
    temp.challenges.forEach(function (c, i) {
      var x1 = ax(c.start), x2 = ax(c.end);
      var isTriple3 = i >= 1;
      svg += '<rect x="' + x1.toFixed(1) + '" y="138" width="' + Math.max(8, x2 - x1 - 3).toFixed(1) + '" height="28" rx="6" fill="' + (isTriple3 ? 'var(--accent-gold)' : 'var(--bg-surface-alt)') + '" stroke="var(--border-strong)" opacity="' + (isTriple3 ? '0.78' : '0.8') + '" />';
      svg += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="156" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="' + (isTriple3 ? '#FFFBF2' : 'var(--ink-primary)') + '">' + c.num + '</text>';
    });

    // Lane 4: 2026-2031 Essence Band (Ages 68-73)
    svg += '<text x="10" y="210" font-family="var(--font-body)" font-size="11.5" font-weight="600" fill="var(--ink-primary)">' + (isVi ? '4. Tinh Chất' : '4. Essence') + '</text>';
    svg += '<rect x="' + ax(0).toFixed(1) + '" y="190" width="' + (ax(68) - ax(0) - 4).toFixed(1) + '" height="28" rx="6" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />';
    svg += '<text x="' + ((ax(0) + ax(68)) / 2).toFixed(1) + '" y="208" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">' + (isVi ? 'Chuyển vận chữ cái LE THI LAN ANH (Tuổi 0–67)' : 'Progressive Birth-Name Letter Transits (Ages 0–67)') + '</text>';

    var essX1 = ax(68), essX2 = ax(74);
    svg += '<rect x="' + essX1.toFixed(1) + '" y="190" width="' + Math.max(12, essX2 - essX1).toFixed(1) + '" height="28" rx="6" fill="var(--accent-indigo)" opacity="0.92" />';
    svg += '<text x="' + ((essX1 + essX2) / 2).toFixed(1) + '" y="208" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#FFFBF2">22/4→17/8</text>';

    // Glowing Active Age Cursor
    var cx = ax(selectedAge);
    svg += '<line x1="' + cx.toFixed(1) + '" y1="20" x2="' + cx.toFixed(1) + '" y2="236" stroke="var(--accent-terracotta)" stroke-width="2.6" />';
    svg += '<circle cx="' + cx.toFixed(1) + '" cy="22" r="5.5" fill="var(--accent-terracotta)" />';
    svg += '<rect x="' + Math.min(W - 86, Math.max(padL, cx - 34)).toFixed(1) + '" y="234" width="70" height="20" rx="5" fill="var(--accent-terracotta)" />';
    svg += '<text x="' + Math.min(W - 51, Math.max(padL + 35, cx + 1)).toFixed(1) + '" y="248" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="600" fill="#FFFBF2">' + (isVi ? 'Tuổi ' : 'Age ') + selectedAge + '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Multi-Lane Lifespan Timeline">' + svg + '</svg>';
  }

  /* 7. 6-Year Strategic Trajectory SVG (2026-2031: Personal Year vs Universal Year) */
  function renderTrajectoryChartSVG(selectedYear, lang) {
    var isVi = lang === 'vi';
    var rows = global.LANA_DATA.forecast.rolling2026to2031;
    var W = 680, H = 250;
    var padL = 44, padR = 32, padT = 38, padB = 46;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function xPos(idx) {
      return padL + (idx / (rows.length - 1)) * plotW;
    }
    function yPos(val) {
      return padT + plotH - ((val - 0.5) / 7.2) * plotH;
    }

    var grid = '';
    for (var v = 1; v <= 7; v++) {
      var y = yPos(v);
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-hairline)" stroke-dasharray="3 3" />';
      grid += '<text x="' + (padL - 12) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + v + '</text>';
    }

    var pyPts = rows.map(function (r, i) { return (i === 0 ? 'M ' : 'L ') + xPos(i).toFixed(1) + ' ' + yPos(r.pyRoot).toFixed(1); }).join(' ');
    var uyPts = rows.map(function (r, i) { return (i === 0 ? 'M ' : 'L ') + xPos(i).toFixed(1) + ' ' + yPos(r.uyRoot).toFixed(1); }).join(' ');

    var nodes = '';
    rows.forEach(function (r, i) {
      var x = xPos(i);
      var yPY = yPos(r.pyRoot);
      var yUY = yPos(r.uyRoot);
      var isSel = Number(selectedYear) === r.year;

      // Universal Year dot
      nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yUY.toFixed(1) + '" r="4.5" fill="var(--bg-surface)" stroke="var(--accent-indigo)" stroke-width="2" />';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (yUY + 16).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-indigo)">UY ' + r.uy + '</text>';

      // Clickable Personal Year node
      nodes += '<g class="traj-node" data-traj-year="' + r.year + '" tabindex="0" role="button" style="cursor:pointer" aria-label="Year ' + r.year + '">';
      if (isSel) {
        nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yPY.toFixed(1) + '" r="13" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.5" />';
      }
      nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + yPY.toFixed(1) + '" r="7" fill="' + (isSel ? 'var(--accent-gold)' : 'var(--bg-surface)') + '" stroke="var(--accent-gold)" stroke-width="2.4" />';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (yPY - 14).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--accent-gold)">PY ' + r.pyComp + '</text>';
      nodes += '<text x="' + x.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="' + (isSel ? '700' : '500') + '" fill="' + (isSel ? 'var(--accent-gold)' : 'var(--ink-primary)') + '">' + r.year + '</text>';
      nodes += '</g>';
    });

    var legend =
      '<g transform="translate(' + padL + ', 16)">' +
        '<line x1="0" y1="-4" x2="22" y2="-4" stroke="var(--accent-gold)" stroke-width="2.6" />' +
        '<text x="28" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + (isVi ? 'Năm Cá Nhân (2→7) · Nhấn điểm năm để xem chiến lược' : 'Personal Year (2→7) · Click any year node') + '</text>' +
        '<line x1="365" y1="-4" x2="387" y2="-4" stroke="var(--accent-indigo)" stroke-width="2" stroke-dasharray="4 3" />' +
        '<text x="393" y="0" font-family="var(--font-body)" font-size="11" fill="var(--ink-secondary)">' + (isVi ? 'Năm Thế Giới (1→6)' : 'Universal Year (1→6)') + '</text>' +
      '</g>';

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="6-Year Strategic Trajectory 2026 to 2031">' +
        legend + grid +
        '<path d="' + uyPts + '" fill="none" stroke="var(--accent-indigo)" stroke-width="2" stroke-dasharray="5 4" />' +
        '<path d="' + pyPts + '" fill="none" stroke="var(--accent-gold)" stroke-width="2.8" />' +
        nodes +
      '</svg>'
    );
  }

  /* 8. Chaldean Split Comparison SVG (Pythagorean vs Chaldean Divergences & 100% Invariance) */
  function renderChaldeanComparisonSVG(lang) {
    var isVi = lang === 'vi';
    var birth = global.LANA_DATA.letterTables.birthName;
    var daily = global.LANA_DATA.letterTables.dailyName;
    var W = 720, H = 266;

    var out = '';
    // Top Band: LE THI LAN ANH
    out += '<text x="12" y="20" font-family="var(--font-display)" font-size="14" font-weight="600" fill="var(--ink-primary)">LE THI LAN ANH · ' + (isVi ? 'Khác biệt tại T, H, I (50/5 → 38/11/2 Mặt Trăng)' : 'Diverges at T, H, I (50/5 → 38/11/2 Moon)') + '</text>';
    birth.forEach(function (item, idx) {
      var x = 14 + idx * 63;
      var div = item.pythagorean !== item.chaldean;
      out += '<rect x="' + x + '" y="32" width="54" height="74" rx="8" fill="' + (div ? 'var(--accent-terracotta-soft)' : 'var(--bg-elevated)') + '" stroke="' + (div ? 'var(--accent-terracotta)' : 'var(--border-hairline)') + '" stroke-width="' + (div ? '1.6' : '1') + '" />';
      out += '<text x="' + (x + 27) + '" y="56" text-anchor="middle" font-family="var(--font-display)" font-size="18" font-weight="700" fill="var(--ink-primary)">' + item.letter + '</text>';
      out += '<text x="' + (x + 27) + '" y="76" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">P:' + item.pythagorean + '</text>';
      out += '<text x="' + (x + 27) + '" y="94" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="' + (div ? 'var(--accent-terracotta)' : 'var(--accent-jade)') + '">C:' + item.chaldean + '</text>';
    });

    // Divider
    out += '<line x1="12" y1="128" x2="708" y2="128" stroke="var(--border-hairline)" />';

    // Bottom Band: LANA LE (100% Invariance)
    out += '<text x="12" y="156" font-family="var(--font-display)" font-size="14" font-weight="600" fill="var(--accent-jade)">LANA LE · ' + (isVi ? 'Bất biến 100% Đông – Tây (18/9 · Linh Hồn 7 · Nhân Cách 11/2)' : '100% East–West Cross-System Invariance (18/9 · Vowels 7 · Consonants 11/2)') + '</text>';
    daily.forEach(function (item, idx) {
      var x = 14 + idx * 72 + (idx >= 4 ? 18 : 0);
      out += '<rect x="' + x + '" y="168" width="60" height="78" rx="8" fill="var(--accent-jade-soft)" stroke="var(--accent-jade)" stroke-width="1.4" />';
      out += '<text x="' + (x + 30) + '" y="194" text-anchor="middle" font-family="var(--font-display)" font-size="19" font-weight="700" fill="var(--ink-primary)">' + item.letter + '</text>';
      out += '<text x="' + (x + 30) + '" y="216" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--accent-jade)">P:' + item.pythagorean + ' = C:' + item.chaldean + '</text>';
      out += '<text x="' + (x + 30) + '" y="234" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">' + (isVi ? 'Đồng nhất' : 'Exact') + '</text>';
    });

    // Summary badge on right of bottom row
    out += '<rect x="492" y="168" width="214" height="78" rx="10" fill="var(--bg-surface-alt)" stroke="var(--accent-jade)" stroke-width="1.2" />';
    out += '<text x="599" y="194" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">' + (isVi ? 'PYTHAGORAS = CHALDEAN' : 'PYTHAGOREAN = CHALDEAN') + '</text>';
    out += '<text x="599" y="218" text-anchor="middle" font-family="var(--font-display)" font-size="22" font-weight="700" fill="var(--accent-jade)">18/9 · 7 · 11/2</text>';
    out += '<text x="599" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-secondary)">0 ' + (isVi ? 'chữ cái sai khác' : 'divergent letters') + '</text>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pythagorean vs Chaldean Comparison Matrix">' + out + '</svg>';
  }

  global.LANA_VISUALS = {
    toneColor: toneColor,
    renderResonanceConnectorSVG: renderResonanceConnectorSVG,
    renderInclusionChartSVG: renderInclusionChartSVG,
    renderPlanesModesSVG: renderPlanesModesSVG,
    renderPythagoreanGridSVG: renderPythagoreanGridSVG,
    renderGridLoadGaugeSVG: renderGridLoadGaugeSVG,
    renderMasterVoltageSVG: renderMasterVoltageSVG,
    renderLifespanTimelineSVG: renderLifespanTimelineSVG,
    renderTrajectoryChartSVG: renderTrajectoryChartSVG,
    renderChaldeanComparisonSVG: renderChaldeanComparisonSVG
  };
})(window);
