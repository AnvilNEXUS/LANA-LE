/* ==========================================================================
   js/engine.js — Real-Time Numerological Cycle Engine & .ICS Generator
   Calibrated strictly for LE THI LAN ANH (LANA LE), born 1958-08-02
   ========================================================================== */

(function (global) {
  'use strict';

  const BIRTH_YEAR = 1958;
  const BIRTH_MONTH = 8;
  const BIRTH_DAY = 2;

  const SEQ_ANH = [
    { letter: 'A', value: 1 },
    { letter: 'N', value: 5 },
    { letter: 'H', value: 8 }
  ]; // 14-year loop

  const SEQ_THILAN = [
    { letter: 'T', value: 2 },
    { letter: 'H', value: 8 },
    { letter: 'I', value: 9 },
    { letter: 'L', value: 3 },
    { letter: 'A', value: 1 },
    { letter: 'N', value: 5 }
  ]; // 28-year loop

  const SEQ_LE = [
    { letter: 'L', value: 3 },
    { letter: 'E', value: 5 }
  ]; // 8-year loop

  function digitSum(n) {
    return String(Math.abs(Math.floor(n)))
      .split('')
      .reduce(function (acc, ch) { return acc + Number(ch); }, 0);
  }

  function reduceToRoot(n) {
    var v = Math.abs(Math.floor(n));
    while (v > 9) {
      v = digitSum(v);
    }
    return v;
  }

  function formatCompound(raw, keepMasters) {
    if (keepMasters === undefined) keepMasters = true;
    var root = reduceToRoot(raw);
    if (raw < 10) {
      return { raw: raw, display: String(raw), root: root, isMaster: false, isKarmic: false };
    }
    var isMaster = keepMasters && (raw === 11 || raw === 22 || raw === 33);
    var isKarmic = (raw === 13 || raw === 14 || raw === 16 || raw === 19);
    // Check secondary master reduction (e.g. 29 -> 11/2)
    var mid = digitSum(raw);
    if (keepMasters && !isMaster && (mid === 11 || mid === 22)) {
      return {
        raw: raw,
        display: raw + '/' + mid + '/' + root,
        shortDisplay: mid + '/' + root,
        root: root,
        isMaster: true,
        isKarmic: isKarmic
      };
    }
    return {
      raw: raw,
      display: raw + '/' + root,
      shortDisplay: isMaster ? (raw + '/' + root) : String(root),
      root: root,
      isMaster: isMaster,
      isKarmic: isKarmic
    };
  }

  function getLoopLetter(sequence, age) {
    var totalYears = sequence.reduce(function (s, item) { return s + item.value; }, 0);
    var safeAge = Math.max(0, Math.floor(age));
    var offset = safeAge % totalYears;
    var cursor = 0;
    for (var i = 0; i < sequence.length; i++) {
      var item = sequence[i];
      if (offset < cursor + item.value) {
        return {
          letter: item.letter,
          value: item.value,
          yearInLetter: offset - cursor + 1,
          duration: item.value
        };
      }
      cursor += item.value;
    }
    return { letter: sequence[0].letter, value: sequence[0].value, yearInLetter: 1, duration: sequence[0].value };
  }

  function getAgeOnDate(year, month, day) {
    var age = year - BIRTH_YEAR;
    if (month < BIRTH_MONTH || (month === BIRTH_MONTH && day < BIRTH_DAY)) {
      age -= 1;
    }
    return Math.max(0, age);
  }

  function getEssenceForAge(age, mappingMode) {
    var mode = mappingMode || 'cultural';
    var anh = getLoopLetter(SEQ_ANH, age);
    var thilan = getLoopLetter(SEQ_THILAN, age);
    var le = getLoopLetter(SEQ_LE, age);

    var physical = mode === 'literal' ? le : anh;
    var mental = thilan;
    var spiritual = mode === 'literal' ? anh : le;

    var raw = physical.value + mental.value + spiritual.value;
    var root = reduceToRoot(raw);
    var display = String(raw);
    var isMaster = raw === 11 || raw === 22 || raw === 33;
    var isKarmic = raw === 13 || raw === 14 || raw === 16 || raw === 19;

    if (raw === 19) {
      display = '19/10/1';
    } else if (raw > 9) {
      display = raw + '/' + root;
    }

    var startYear = BIRTH_YEAR + age;
    var endYear = startYear + 1;

    return {
      age: age,
      spanEn: 'Aug 2, ' + startYear + ' – Aug 1, ' + endYear,
      spanVi: '02/08/' + startYear + ' – 01/08/' + endYear,
      physical: physical,
      mental: mental,
      spiritual: spiritual,
      raw: raw,
      root: root,
      display: display,
      isMaster: isMaster,
      isKarmic: isKarmic,
      formula: physical.letter + '(' + physical.value + ') + ' + mental.letter + '(' + mental.value + ') + ' + spiritual.letter + '(' + spiritual.value + ') = ' + raw + ' → ' + display
    };
  }

  function getUniversalYear(year) {
    var sum = digitSum(year);
    return formatCompound(sum, true);
  }

  function getPersonalYear(year) {
    var uy = getUniversalYear(year);
    var compRaw = BIRTH_MONTH + BIRTH_DAY + uy.root;
    var horizRaw = BIRTH_MONTH + BIRTH_DAY + uy.raw;
    var comp = formatCompound(compRaw, true);
    var horiz = formatCompound(horizRaw, true);
    return {
      year: year,
      uy: uy,
      component: comp,
      horizontal: horiz,
      root: comp.root,
      formulaComp: 'Sun(8+2=10) + UY(' + uy.root + ') = ' + compRaw + ' → ' + comp.display,
      formulaHoriz: '8 + 2 + ' + uy.raw + ' = ' + horizRaw + ' → ' + horiz.display
    };
  }

  function getPersonalMonth(year, month) {
    var py = getPersonalYear(year);
    var raw = py.root + month;
    var res = formatCompound(raw, true);
    var altRaw = py.root + reduceToRoot(month);
    var umKeep11Raw = (py.uy.isMaster ? py.uy.raw : py.uy.root) + month;
    var umRoot2Raw = py.uy.root + month;
    return {
      year: year,
      month: month,
      py: py,
      raw: raw,
      display: res.display,
      root: res.root,
      isMaster: res.isMaster,
      isKarmic: res.isKarmic,
      formula: 'PY(' + py.root + ') + M(' + month + ') = ' + raw + (raw > 9 ? ' → ' + res.display : '') + (month >= 10 ? ' (alt ' + py.root + '+' + reduceToRoot(month) + '=' + altRaw + ')' : ''),
      umKeep11: formatCompound(umKeep11Raw, true).display,
      umRoot: formatCompound(umRoot2Raw, true).display
    };
  }

  function getPersonalDay(year, month, day) {
    var pm = getPersonalMonth(year, month);
    var raw = pm.root + day;
    var res = formatCompound(raw, true);
    var udRaw = pm.py.uy.root + month + day;
    var ud = formatCompound(udRaw, true);
    var age = getAgeOnDate(year, month, day);
    var essence = getEssenceForAge(age, 'cultural');

    return {
      year: year,
      month: month,
      day: day,
      dateKey: year + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0'),
      age: age,
      isBirthday: month === BIRTH_MONTH && day === BIRTH_DAY,
      py: pm.py,
      pm: pm,
      raw: raw,
      display: res.display,
      shortDisplay: res.isMaster ? (res.shortDisplay || res.display) : String(res.root),
      root: res.root,
      isMaster: res.isMaster,
      isKarmic: res.isKarmic,
      formula: 'PM(' + pm.root + ') + Day(' + day + ') = ' + raw + (raw > 9 ? ' → ' + res.display : ''),
      ud: ud,
      udFormula: 'UY(' + pm.py.uy.root + ') + M(' + month + ') + D(' + day + ') = ' + udRaw + ' → ' + ud.display,
      essence: essence,
      guidance: getDailyGuidance(res.isMaster ? (res.raw === 22 || digitSum(res.raw) === 22 ? 22 : 11) : res.root)
    };
  }

  var DAILY_GUIDANCE = {
    1: {
      en: { title: 'Fresh Initiative & Clarity', aff: 'I begin with calm independence and clear self-trust.', prompt: 'What one small venture or personal decision deserves your crisp first step today?' },
      vi: { title: 'Khởi Đầu Sáng Rõ & Tự Chủ', aff: 'Tôi bước vào ngày mới với tâm thế tự chủ, nhẹ nhàng và tin vào trực giác của mình.', prompt: 'Hôm nay có một việc nhỏ hay quyết định riêng nào xứng đáng để Cô Lana đặt bước khởi đầu đầu tiên?' }
    },
    2: {
      en: { title: 'Diplomatic Grace & Quiet Listening', aff: 'My gentleness is strength; I listen deeply without absorbing others’ burdens.', prompt: 'Where can unhurried patience and warm one-to-one connection enrich your afternoon?' },
      vi: { title: 'Hòa Điệu Dịu Dàng & Lắng Nghe Sâu', aff: 'Sự dịu dàng là sức mạnh của tôi; tôi lắng nghe trọn vẹn mà vẫn giữ tâm an nhiên.', prompt: 'Hôm nay cuộc trò chuyện thân tình hay khoảng nghỉ êm ái nào sẽ nuôi dưỡng trái tim cô?' }
    },
    3: {
      en: { title: 'Joyful Voice & Creative Spark', aff: 'I release the inner critic and let warmth, humor, and beauty flow freely.', prompt: 'What can you write, sketch, cook, or share today purely for the delight of creating?' },
      vi: { title: 'Tiếng Nói Tươi Vui & Cảm Hứng Sáng Tạo', aff: 'Tôi gác lại sự cầu toàn để đón nhận niềm vui, khiếu hài hước và vẻ đẹp tự nhiên.', prompt: 'Hôm nay cô muốn viết, vẽ, trang trí hay kể lại một kỷ niệm đẹp nào chỉ thuần túy vì niềm vui?' }
    },
    4: {
      en: { title: 'Serene Craft & Grounded Order', aff: 'Steady rhythm protects my freedom; one thoughtful brick builds lasting peace.', prompt: 'Which practical task or creative foundation will feel wonderfully satisfying once completed today?' },
      vi: { title: 'Nề Nếp An Yên & Chăm Chút Bền Vững', aff: 'Nhịp sống ngăn nắp bảo vệ sự tự do của tôi; từng bước nhỏ tạo nên nền tảng bình an.', prompt: 'Công việc ngăn nắp hay chi tiết thiết thực nào hoàn thành hôm nay sẽ khiến cô thấy nhẹ lòng nhất?' }
    },
    5: {
      en: { title: 'Open Horizons & Lively Curiosity', aff: 'I welcome fresh scenery, joyful movement, and spontaneous discovery with poise.', prompt: 'How can you invite a refreshing change of pace—a new walk, book, or conversation—into today?' },
      vi: { title: 'Chân Trời Rộng Mở & Khám Phá Tươi Mới', aff: 'Tôi đón nhận sự mới mẻ, vận động thư thái và những cuộc gặp gỡ thú vị với tâm thế thong dong.', prompt: 'Cô có thể đổi gió hôm nay bằng một cung đường dạo bộ mới, cuốn sách hay hoặc một lời hỏi thăm bất ngờ?' }
    },
    6: {
      en: { title: 'Warm Sanctuary & Balanced Love', aff: 'I nourish beauty and family harmony while honoring my own spacious rest.', prompt: 'How can you bring tactile beauty into your home today while loving without rescuing?' },
      vi: { title: 'Tổ Ấm Thanh Nhã & Yêu Thương Công Tâm', aff: 'Tôi vun vén vẻ đẹp và sự ấm áp quanh mình, đồng thời trân trọng khoảng nghỉ của chính tôi.', prompt: 'Hôm nay cô muốn chăm chút góc nhỏ nào trong nhà để lan tỏa sự bình yên mà vẫn thật thảnh thơi?' }
    },
    7: {
      en: { title: 'Contemplative Sanctuary & Lucid Truth', aff: 'Unhurried solitude restores my clarity and deepens my quiet wisdom.', prompt: 'Protect an uninterrupted quiet hour today—what subtle insight rises when the noise settles?' },
      vi: { title: 'Tĩnh Lặng Chiêm Nghiệm & Trí Tuệ Sáng Tỏ', aff: 'Khoảng lặng một mình hồi phục năng lượng và khơi sâu sự minh triết trong tôi.', prompt: 'Khi dành trọn một giờ yên tĩnh hôm nay, điều sâu lắng nào trong tâm trí cô trở nên sáng rõ?' }
    },
    8: {
      en: { title: 'Executive Poise & Ethical Stewardship', aff: 'My calm judgment and steady integrity bring clarity to material affairs.', prompt: 'Which financial, administrative, or legacy detail benefits from your sharp Double-8 clarity today?' },
      vi: { title: 'Bản Lĩnh Điều Hành & Quản Trị Sáng Suốt', aff: 'Sự chính trực và óc đánh giá tinh tường giúp tôi sắp xếp mọi việc thực tế thật gọn gàng.', prompt: 'Hôm nay có kế hoạch tài chính hay giấy tờ nào sẽ trở nên mạch lạc hơn dưới góc nhìn tỉnh táo của cô?' }
    },
    9: {
      en: { title: 'Generous Completion & Compassionate Release', aff: 'I close chapters with gratitude, making gracious room for what comes next.', prompt: 'What lingering obligation, clutter, or old expectation can you release softly today?' },
      vi: { title: 'Khép Lại Bao Dung & Thanh Lọc Nhẹ Nhõm', aff: 'Tôi khép lại những điều đã trọn vẹn bằng lòng biết ơn để đón chào làn gió mới.', prompt: 'Hôm nay có việc tồn đọng, món đồ cũ hay vướng bận nào cô có thể buông nhẹ thật thanh thản?' }
    },
    11: {
      en: { title: 'Master 11/2 · Illuminated Intuition', aff: 'I receive vivid intuitive clarity calmly and ground it in peaceful pacing.', prompt: 'Notice quiet synchronicities today; keep your environment serene so high-voltage insight feels effortless.' },
      vi: { title: 'Bậc Thầy 11/2 · Trực Giác Khai Sáng', aff: 'Tôi đón nhận những tia sáng trực giác bằng tâm thế êm dịu và nhịp sống khoan thai.', prompt: 'Hãy lắng nghe những cảm nhận tinh tế hôm nay trong một không gian tĩnh đẹp, tránh ồn ã.' }
    },
    22: {
      en: { title: 'Master 22/4 · Visionary Architecture', aff: 'I translate timeless wisdom into one clear, tangible step that endures.', prompt: 'What meaningful legacy detail can you sketch or anchor calmly today inside your 22/4 Essence?' },
      vi: { title: 'Bậc Thầy 22/4 · Kiến Tạo Di Sản', aff: 'Tôi chuyển hóa trải nghiệm sâu sắc thành từng bước đi thực tế, bền vững.', prompt: 'Hôm nay cô có thể ghi chép hoặc hoàn thiện một mảnh ghép nhỏ nào cho công trình tâm huyết của mình?' }
    }
  };

  function getDailyGuidance(code) {
    return DAILY_GUIDANCE[code] || DAILY_GUIDANCE[reduceToRoot(code)] || DAILY_GUIDANCE[6];
  }

  function getActiveTimelineSummary(age, mappingMode) {
    var periods = global.LANA_DATA.temporal.periods;
    var pinnacles = global.LANA_DATA.temporal.pinnacles;
    var challenges = global.LANA_DATA.temporal.challenges;

    var period = periods.find(function (p) { return age >= p.start && age <= p.end; }) || periods[periods.length - 1];
    var pinnacle = pinnacles.find(function (p) { return age >= p.start && age <= p.end; }) || pinnacles[pinnacles.length - 1];
    var challenge = challenges.find(function (c) { return age >= c.start && age <= c.end; }) || challenges[challenges.length - 1];
    var essence = getEssenceForAge(age, mappingMode);

    return {
      age: age,
      calendarYear: BIRTH_YEAR + age,
      period: period,
      pinnacle: pinnacle,
      challenge: challenge,
      essence: essence
    };
  }

  function escapeICS(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function generate2027ICS(lang) {
    var isVi = lang === 'vi';
    var months = global.LANA_DATA.forecast.monthly2027;
    var nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Lana Le Illuminated Numerological Dossier//Life Compass 2027//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:' + (isVi ? 'La Ban Than So Hoc 2027 - Co Lana Le' : 'Lana Le 2027 Numerological Compass')
    ];

    months.forEach(function (m) {
      var mm = String(m.m).padStart(2, '0');
      var dtStart = '2027' + mm + '01';
      var dtEnd = '2027' + mm + '02';
      var summary = isVi
        ? ('Thang Ca Nhan ' + m.pm + ': ' + m.themeVi)
        : ('Personal Month ' + m.pm + ': ' + m.themeEn);
      var desc = isVi
        ? ('Cong thuc: ' + m.formula + '\\nHanh dong: ' + m.actionVi + '\\nLuu y: ' + m.watchVi)
        : ('Formula: ' + m.formula + '\\nFocus: ' + m.actionEn + '\\nWatch-out: ' + m.watchEn);

      lines.push(
        'BEGIN:VEVENT',
        'UID:lana-2027-m' + mm + '@illuminated-dossier',
        'DTSTAMP:' + nowStamp,
        'DTSTART;VALUE=DATE:' + dtStart,
        'DTEND;VALUE=DATE:' + dtEnd,
        'SUMMARY:' + escapeICS(summary),
        'DESCRIPTION:' + escapeICS(desc),
        'END:VEVENT'
      );
    });

    // Birthday Portal: Aug 2, 2027 (Turning 69)
    lines.push(
      'BEGIN:VEVENT',
      'UID:lana-birthday-2027@illuminated-dossier',
      'DTSTAMP:' + nowStamp,
      'DTSTART;VALUE=DATE:20270802',
      'DTEND;VALUE=DATE:20270803',
      'SUMMARY:' + escapeICS(isVi ? 'Sinh Nhat Tuoi 69 Co Lana Le — Cong 11/2 & Tinh Chat 22/4 (Nam 2)' : 'Lana Le 69th Birthday Portal — PM 11/2 & Essence 22/4 (Year 2)'),
      'DESCRIPTION:' + escapeICS(isVi ? 'Buoc vao nam thu 2 cua Chu Ky Tinh Chat Bac Thay 22/4 trong Thang Ca Nhan 11/2. Chuc Co Lana mot tuoi 69 ruc ro va binh an!' : 'Entering Year 2 of Master 22/4 Essence inside Master 11/2 Personal Month. Celebrate soulfully with serene beauty!'),
      'END:VEVENT'
    );

    // 70th Milestone: Aug 2, 2028
    lines.push(
      'BEGIN:VEVENT',
      'UID:lana-birthday-2028@illuminated-dossier',
      'DTSTAMP:' + nowStamp,
      'DTSTART;VALUE=DATE:20280802',
      'DTEND;VALUE=DATE:20280803',
      'SUMMARY:' + escapeICS(isVi ? 'Cot Moc Tuoi 70 Co Lana Le — Tinh Chat 15/6 Cong Huong Duong Doi' : 'Lana Le 70th Milestone Birthday — Essence 15/6 Life Path Resonance'),
      'DESCRIPTION:' + escapeICS(isVi ? 'Chuyen tu Tinh Chat 22/4 sang 15/6 (trung khop Duong Doi 15/6) trong Nam Ca Nhan 13/4 & 22/4.' : 'Essence transitions from Master 22/4 to warm 15/6 (mirroring Component Life Path 15/6) during Personal Year 13/4 & 22/4.'),
      'END:VEVENT'
    );

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  global.LANA_ENGINE = {
    BIRTH_YEAR: BIRTH_YEAR,
    BIRTH_MONTH: BIRTH_MONTH,
    BIRTH_DAY: BIRTH_DAY,
    digitSum: digitSum,
    reduceToRoot: reduceToRoot,
    getAgeOnDate: getAgeOnDate,
    getEssenceForAge: getEssenceForAge,
    getUniversalYear: getUniversalYear,
    getPersonalYear: getPersonalYear,
    getPersonalMonth: getPersonalMonth,
    getPersonalDay: getPersonalDay,
    getActiveTimelineSummary: getActiveTimelineSummary,
    generate2027ICS: generate2027ICS
  };
})(window);
