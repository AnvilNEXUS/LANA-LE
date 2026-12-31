/* ==========================================================================
   js/glossary.js — Bilingual EN/VI Numerological Knowledge & Glossary
   Curated from NUMEROLOGICAL_GLOSSARY_5baabbd4.md + Lana Le Cross-References
   ========================================================================== */

(function (global) {
  'use strict';

  const LANA_GLOSSARY = {
    categories: [
      { id: 'all', en: 'All Terms', vi: 'Tất cả' },
      { id: 'core', en: 'Core Blueprint', vi: 'Lục Trụ Cốt Lõi' },
      { id: 'name', en: 'Name Architecture', vi: 'Cấu Trúc Tên' },
      { id: 'grid', en: 'Grid & Arrows', vi: 'Lưới & Mũi Tên' },
      { id: 'temporal', en: 'Temporal Cycles', vi: 'Chu Kỳ Thời Gian' },
      { id: 'masters', en: 'Master & Karmic', vi: 'Bậc Thầy & Nợ Nghiệp' },
      { id: 'chaldean', en: 'Chaldean System', vi: 'Hệ Chaldean' }
    ],

    terms: [
      {
        id: 'horizontal-vs-component',
        category: 'core',
        termEn: 'Horizontal vs. Component Reduction',
        termVi: 'Cộng Ngang vs. Rút Gọn Từng Phần',
        formula: 'Horiz: 1+9+5+8+0+8+0+2 = 33/6  |  Comp: 8 + 2 + 5 = 15/6',
        defEn: 'Straight Horizontal Summation adds every digit of a birthdate or name in one chain before reducing—often revealing Master Numbers or Karmic Debts. Component Reduction reduces Month, Day, and Year (or each name word) separately first, standard in Hans Decoz and Matthew Oliver Goodwin.',
        defVi: 'Cộng ngang trực tiếp cộng liên tục mọi chữ số trước khi rút gọn, giúp hé lộ Số Bậc Thầy hoặc Nợ Nghiệp. Rút gọn từng phần rút gọn riêng Tháng, Ngày, Năm (hoặc từng từ trong tên) trước khi cộng—chuẩn của Hans Decoz và Matthew Oliver Goodwin.',
        lanaEn: 'In Ms. Lana Le’s birthdate (1958-08-02), Horizontal yields Master 33/6, Component yields 15/6, and Vertical yields 24/6—all anchored on Root 6.',
        lanaVi: 'Với ngày sinh 02/08/1958 của Cô Lana: Cộng ngang ra Bậc Thầy 33/6, Rút gọn từng phần ra 15/6 và Cộng dọc ra 24/6—cùng hội tụ về Số Gốc 6.'
      },
      {
        id: 'birth-vs-daily',
        category: 'core',
        termEn: 'Birth Blueprint vs. Daily Operating Name',
        termVi: 'Tên Khai Sinh vs. Tên Thường Gọi',
        formula: 'Birth: LE THI LAN ANH  |  Daily Overlay: LANA LE',
        defEn: 'The full birth certificate name represents a permanent natal blueprint and lifelong foundational wiring. A preferred daily operating name acts as an energetic overlay that amplifies, softens, or redirects how that blueprint operates every day.',
        defVi: 'Họ tên khai sinh phản ánh bản thiết kế gốc bền vững suốt đời. Tên thường gọi hằng ngày đóng vai trò lớp năng lượng phủ lên trên, giúp khuếch đại, làm dịu hoặc điều hướng cách bản thiết kế vận hành mỗi ngày.',
        lanaEn: 'LE THI LAN ANH is her sovereign analytical root (50/5, 16/7, 34/7); LANA LE is her luminous daily canopy (18/9, 7, 11/2).',
        lanaVi: 'LE THI LAN ANH là bộ rễ tự chủ sắc sảo (50/5, 16/7, 34/7); còn LANA LE là tán lá rực rỡ, ấm áp mỗi ngày (18/9, 7, 11/2).'
      },
      {
        id: 'light-shadow',
        category: 'core',
        termEn: 'Light Expression vs. Shadow Expression',
        termVi: 'Biểu Hiện Ánh Sáng vs. Bóng Tối',
        formula: 'Balanced Integration ↔ Stress-Driven Watch-Out',
        defEn: 'Every numerological vibration operates on a spectrum: Light Expression reflects mature strengths and graceful balance, while Shadow Expression spotlights overcompensation, blind spots, or stress habits.',
        defVi: 'Mọi con số đều vận hành theo phổ hai chiều: Ánh sáng thể hiện thế mạnh trưởng thành và cân bằng; Bóng tối cảnh báo xu hướng thái quá hoặc phản ứng lệch nhịp khi căng thẳng.',
        lanaEn: 'For Life Path 33/6, Light is wise, joyful stewardship; Shadow is quiet martyrdom or carrying adult family members’ choices.',
        lanaVi: 'Với Đường Đời 33/6, Ánh sáng là sự đồng hành minh triết; Bóng tối là sự hy sinh âm thầm hoặc gánh thay trách nhiệm của người khác.'
      },
      {
        id: 'life-path',
        category: 'core',
        termEn: 'Life Path Number',
        termVi: 'Số Đường Đời',
        formula: 'Sum of full birth date (YYYY-MM-DD)',
        defEn: 'The central axis of a Pythagorean chart, derived strictly from the fixed birthdate. It outlines a person’s lifelong curriculum—recurring themes, innate gifts, and evolutionary lessons.',
        defVi: 'Trục trung tâm của biểu đồ Thần số học, tính cố định từ ngày tháng năm sinh. Chỉ số này phác họa “giáo trình suốt đời”—những chủ đề lặp lại, thiên phú và bài học tiến hóa.',
        lanaEn: 'Master 33/6 (Horizontal) / 15/6 (Component) / 24/6 (Vertical): Wise compassionate guardianship paired with spacious curiosity.',
        lanaVi: 'Bậc Thầy 33/6 (Ngang) / 15/6 (Từng phần) / 24/6 (Dọc): Người đồng hành minh triết, công tâm và giàu lòng nhân ái.'
      },
      {
        id: 'expression',
        category: 'core',
        termEn: 'Expression (Destiny) Number',
        termVi: 'Số Sứ Mệnh (Biểu Đạt)',
        formula: 'Sum of ALL letters (Vowels + Consonants) in full name',
        defEn: 'Maps a person’s innate toolkit—natural capabilities, preferred ways of creating value, vocational strengths, and the tangible destiny their talents aim to fulfill.',
        defVi: 'Phác họa bộ công cụ bẩm sinh—tài năng tự nhiên, phương thức tạo ra giá trị và đích đến thực tế mà năng lực hướng tới.',
        lanaEn: 'Shifts from versatile 50/5 (23/5) in LE THI LAN ANH to humanitarian 18/9 in LANA LE, harmonizing naturally with her 6 Life Path.',
        lanaVi: 'Chuyển từ sự đa tài linh hoạt 50/5 (23/5) ở tên khai sinh sang tầm nhìn nhân đạo 18/9 ở LANA LE, hòa điệu với Đường Đời 6.'
      },
      {
        id: 'soul-urge',
        category: 'core',
        termEn: 'Soul Urge (Heart’s Desire)',
        termVi: 'Số Linh Hồn (Khát Vọng Nội Tâm)',
        formula: 'Sum of VOWELS (A, E, I, O, U) in full name',
        defEn: 'Drawn from the open, breath-carried vowel sounds of speech, revealing private longings, core emotional values, sanctuary needs, and the unspoken “why” behind major choices.',
        defVi: 'Bắt nguồn từ các nguyên âm mang hơi thở mở, hé lộ khao khát thầm kín, nhu cầu nuôi dưỡng tinh thần và động lực sâu xa sau mọi quyết định.',
        lanaEn: 'Both names hold Root 7 (truth, depth, quiet sanctuary); LANA LE lifts the 16/7 Karmic Debt of LE THI LAN ANH into pure 7.',
        lanaVi: 'Cả hai tên đều giữ trọn trục số 7 (chân lý, chiều sâu, tĩnh tại); LANA LE gỡ bỏ Nợ Nghiệp 16/7 về số 7 thuần khiết.'
      },
      {
        id: 'personality',
        category: 'core',
        termEn: 'Personality (Outer Persona)',
        termVi: 'Số Nhân Cách (Diện Mạo Bên Ngoài)',
        formula: 'Sum of CONSONANTS in full name',
        defEn: 'Derived from the structural frame of spoken consonants, describing the energetic first impression a person projects and the social boundary shown to newcomers.',
        defVi: 'Bắt nguồn từ khung phụ âm của lời nói, mô tả ấn tượng đầu tiên tỏa ra bên ngoài và ranh giới giao tiếp tự nhiên với người mới gặp.',
        lanaEn: 'LE THI LAN ANH projects composed 34/7 (16/7); LANA LE elevates outer aura straight to Master 11/2—externalizing her Birth Maturity 11/2.',
        lanaVi: 'Tên khai sinh tỏa vẻ điềm đạm 34/7 (16/7); LANA LE nâng hào quang giao tiếp lên Bậc Thầy 11/2—cộng hưởng trực tiếp với Số Trưởng Thành 11/2.'
      },
      {
        id: 'birthday',
        category: 'core',
        termEn: 'Birthday Number',
        termVi: 'Chỉ Số Ngày Sinh',
        formula: 'Calendar day of birth (1–31), reduced',
        defEn: 'Reveals a specialized innate sub-talent and interpersonal gift that colors how the broader Life Path plays out in everyday relationships and work.',
        defVi: 'Hé lộ một tài năng phụ bẩm sinh và lợi thế giao tiếp đặc thù, tô đậm cách Số Đường Đời biểu hiện trong đời sống hằng ngày.',
        lanaEn: 'Day 02 → 2: The Intuitive Diplomat and Peacemaker, harmonizing with her 11/2 Maturity and Chaldean Moon vibration.',
        lanaVi: 'Ngày 02 → 2: Nhà Ngoại giao Trực giác và Hòa giải, đồng điệu với Số Trưởng Thành 11/2 và Mặt Trăng Chaldean.'
      },
      {
        id: 'maturity',
        category: 'core',
        termEn: 'Maturity Number',
        termVi: 'Số Trưởng Thành',
        formula: 'Life Path + Expression (preserving Masters 11, 22, 33)',
        defEn: 'Acts as a “second Life Path” emerging gradually in midlife and reaching full activation in one’s 50s, 60s, and beyond—guiding the prime wisdom of mature decades.',
        defVi: 'Đóng vai trò như “Đường đời thứ hai”, chín dần từ trung niên và kích hoạt trọn vẹn từ tuổi 50–60 trở đi, định hướng trí tuệ giai đoạn viên mãn.',
        lanaEn: 'Fully activated at age 68+: Master 11/2 in LE THI LAN ANH (every formula agrees), grounded by 15/6 in LANA LE.',
        lanaVi: 'Kích hoạt trọn vẹn từ tuổi 68+: Bậc Thầy 11/2 ở tên khai sinh (mọi phép tính đồng nhất), neo êm ấm bằng 15/6 ở LANA LE.'
      },
      {
        id: 'sun-attitude',
        category: 'core',
        termEn: 'Sun Number (Attitude Number)',
        termVi: 'Chỉ Số Mặt Trời (Thái Độ)',
        formula: 'Birth Month + Birth Day (reduced)',
        defEn: 'Captures immediate outer posture toward new situations and serves as the fixed annual constant added to any calendar year to compute the Personal Year.',
        defVi: 'Thể hiện thái độ phản ứng tự nhiên trước hoàn cảnh mới, đồng thời là hằng số cố định cộng với năm dương lịch để tính Năm Cá Nhân.',
        lanaEn: 'Month 8 + Day 2 = 10/1: Pioneering clarity and self-respect that empowers her gentle Birthday 2.',
        lanaVi: 'Tháng 8 + Ngày 2 = 10/1: Khí chất tiên phong sáng rõ, tiếp sức tự chủ cho Ngày Sinh 2 dịu dàng.'
      },
      {
        id: 'cornerstone',
        category: 'name',
        termEn: 'Cornerstone, Capstone & First Vowel',
        termVi: 'Chữ Đầu Tên, Chữ Cuối Tên & Nguyên Âm Đầu',
        formula: 'Opening letter · Closing letter · First vowel (Cultural vs Literal)',
        defEn: 'In Hans Decoz’s letter symbolism, the Cornerstone reveals how a person initiates ventures, the Capstone tracks finishing stamina, and the First Vowel opens a window into instinctive inner urges.',
        defVi: 'Theo biểu tượng chữ cái của Hans Decoz: Chữ đầu cho thấy cách khởi sự, Chữ cuối phản ánh sức bền kết thúc, còn Nguyên âm đầu hé lộ xung lực cảm xúc bản năng.',
        lanaEn: 'Vietnamese Given ANH (A / A / H) and LAN ANH (L / A / H) vs. Western LANA LE (L / A / A–E): LANA LE keeps L & A while exchanging heavy H(8) for buoyant A/E.',
        lanaVi: 'Tên Việt ANH (A / A / H) và LAN ANH (L / A / H) đối chiếu LANA LE (L / A / A–E): giữ nguyên L và A nhưng đổi chữ cuối H(8) nặng nề sang A/E nhẹ nhõm.'
      },
      {
        id: 'bridges',
        category: 'name',
        termEn: 'Bridge Numbers',
        termVi: 'Chỉ Số Cầu Nối',
        formula: '|LP − Expression|  &  |Soul Urge − Personality| (roots)',
        defEn: 'Identifies the exact practical quality needed to close the gap between paired core numbers. A 0 Bridge marks natural inner–outer congruence.',
        defVi: 'Xác định phẩm chất thực tế giúp dung hòa hai chỉ số cốt lõi đi cặp với nhau. Cầu nối bằng 0 thể hiện sự đồng nhất tự nhiên giữa bên trong và bên ngoài.',
        lanaEn: 'Birth Bridges: LP–Expr 1 (healthy autonomy), SU–Pers 0 (deep congruence). Daily LANA LE: LP–Expr 3 (joyful voice, echoes 2027), SU–Pers 5 (social ease).',
        lanaVi: 'Tên khai sinh: ĐĐ–SM 1 (tự chủ lành mạnh), LH–NC 0 (đồng nhất cao). LANA LE: ĐĐ–SM 3 (tiếng nói vui tươi, hợp 2027), LH–NC 5 (cởi mở linh hoạt).'
      },
      {
        id: 'balance',
        category: 'name',
        termEn: 'Balance Number',
        termVi: 'Chỉ Số Cân Bằng',
        formula: 'Sum of initial letters of each word in the full name',
        defEn: 'Reveals how an individual instinctively responds to sudden turbulence, emotional conflict, or high stress—and the wisest posture to restore equilibrium.',
        defVi: 'Tiết lộ cơ chế ứng phó bản năng khi gặp biến cố bất ngờ hay áp lực cao, gợi ý thái độ khôn ngoan để nhanh chóng lấy lại bình quân.',
        lanaEn: 'Birth Balance 9 (L-T-L-A: panoramic compassion) shifts to Daily Balance 6 (L-L: direct warm stewardship).',
        lanaVi: 'Cân Bằng khai sinh 9 (L-T-L-A: tầm nhìn bao dung toàn cảnh) chuyển sang Cân Bằng 6 ở LANA LE (L-L: xoa dịu, chăm lo trực tiếp).'
      },
      {
        id: 'rational-thought',
        category: 'name',
        termEn: 'Rational Thought Number',
        termVi: 'Chỉ Số Tư Duy Lý Trí',
        formula: 'Given Name Total + Birth Day (reduced)',
        defEn: 'Illuminates cognitive architecture—how a person gathers facts, analyzes problems, weighs trade-offs, and reaches decisions.',
        defVi: 'Làm rõ cấu trúc tư duy—cách thu thập dữ liệu, phân tích vấn đề, cân nhắc phương án và đi đến quyết định.',
        lanaEn: 'ANH (14+2=16/7) and LAN ANH (23+2=25/7) both yield probing 7 analysis; LE gives 10/1; LANA unlocks agile 12/3 creative ideation.',
        lanaVi: 'ANH và LAN ANH đều ra Tư duy 7 phân tích sắc sảo; họ LE ra 10/1; tên LANA mở thêm tư duy sáng tạo 12/3 linh hoạt.'
      },
      {
        id: 'hidden-passion',
        category: 'name',
        termEn: 'Hidden Passion & Inclusion Table',
        termVi: 'Đam Mê Ẩn Giấu & Bảng Tần Suất (1–9)',
        formula: 'Digit frequency 1–9 vs. Short-Name Baseline (1:2, 2:1, 3:1, 4:1, 5:2, 6:1, 7:1, 8:1, 9:2)',
        defEn: 'Counts each digit 1–9 across name letters against length-adjusted averages: most frequent digit is Hidden Passion, +1 above baseline signals an elevated Secret Desire, and 0 marks a Karmic Lesson.',
        defVi: 'Đếm tần suất chữ số 1–9 so với chuẩn tên ngắn: số xuất hiện nhiều nhất là Đam mê Ẩn giấu, vượt chuẩn +1 là Khát khao Thầm kín, còn mức 0 là Bài học Nghiệp quả.',
        lanaEn: 'Birth Hidden Passion 5 (3×) with rare elevated 8 (+1) & 3 (+1). LANA LE balances into an exact 1–3–5 triad (2× each).',
        lanaVi: 'Đam mê ẩn giấu khai sinh là 5 (3×) kèm số 8 và 3 vượt chuẩn (+1). LANA LE cân bằng thành bộ ba 1–3–5 (mỗi số 2×).'
      },
      {
        id: 'karmic-lessons',
        category: 'name',
        termEn: 'Karmic Lessons',
        termVi: 'Bài Học Nghiệp Quả (Chỉ Số Thiếu)',
        formula: 'Digits (1–9) with 0 occurrences in full birth certificate name',
        defEn: 'Never defects or punishments—they represent “absent workshop tools” that draw life experiences until consciously mastered. Core numbers or Pinnacles sharing those digits compensate naturally.',
        defVi: 'Không phải khiếm khuyết, mà là những “dụng cụ chưa có sẵn” thu hút trải nghiệm để chủ nhân rèn luyện chủ động. Các chỉ số cốt lõi hoặc Đỉnh cao cùng số sẽ bù đắp tự nhiên.',
        lanaEn: 'Missing 4, 6, 7 in LE THI LAN ANH—all three richly compensated by Fourth Pinnacle 13/4 & Essence 22/4, Life Path 33/6, and Soul Urge 7.',
        lanaVi: 'Khuyết 4, 6, 7 trong tên khai sinh—cả ba đều được bù đắp mạnh mẽ qua Đỉnh Cao 13/4 & Tinh Chất 22/4, Đường Đời 33/6 và Linh Hồn 7.'
      },
      {
        id: 'subconscious-self',
        category: 'name',
        termEn: 'Subconscious Self (Reactive Mind)',
        termVi: 'Số Tiềm Thức (Bản Năng Phản Ứng)',
        formula: '9 − (Count of Karmic Lessons in birth name)',
        defEn: 'Gauges instinctive poise, self-assurance, and gut-level crisis readiness when sudden emergencies leave no time for deliberation.',
        defVi: 'Đánh giá sự điềm tĩnh bản năng, độ vững tâm và phản xạ khi xảy ra tình huống khẩn cấp không kịp tính toán.',
        lanaEn: '9 − 3 = 6: Calm, protective steadiness under pressure; instinctively cares for vulnerable loved ones first.',
        lanaVi: '9 − 3 = 6: Điềm tĩnh chở che trước biến cố, luôn tự nhiên trấn an và lo cho người yếu thế trước tiên.'
      },
      {
        id: 'planes-of-expression',
        category: 'name',
        termEn: 'Planes of Expression & Behavioral Modes',
        termVi: 'Mặt Phẳng Biểu Đạt & Chế Độ Hành Vi',
        formula: 'Physical (D,E,M,W) · Mental (A,G,H,J,L,N,P) · Emotional (B,I,O,R,S,T,X,Z) · Intuitive (C,F,K,Q,U,V,Y)',
        defEn: 'Decoz/Goodwin temperament mapping showing which perceptual channel dominates (Physical, Mental, Emotional, Intuitive) and operational tempo (Creative, Vacillating, Grounded).',
        defVi: 'Phân nhóm khí chất chữ cái theo Decoz/Goodwin để biết kênh tiếp nhận chủ đạo (Thể chất, Trí tuệ, Cảm xúc, Trực giác) và nhịp ra quyết định (Sáng tạo, Dao động, Vững chãi).',
        lanaEn: 'Overwhelmingly lucid Mental Plane (72.7% → 83.3%); LANA LE cuts Vacillating mode sharply (45.5% → 16.7%) while raising Creative (50%) and Grounded (33.3%).',
        lanaVi: 'Mặt phẳng Trí tuệ cực kỳ sáng rõ (72,7% → 83,3%); LANA LE giảm mạnh độ Dao động (45,5% → 16,7%) và tăng Sáng tạo (50%) cùng Vững chãi (33,3%).'
      },
      {
        id: 'pythagorean-grid',
        category: 'grid',
        termEn: 'Pythagorean 3×3 Birth Grid',
        termVi: 'Biểu Đồ Ngày Sinh Pythagoras (Lưới 3×3)',
        formula: 'Top 3-6-9 (Mental) · Mid 2-5-8 (Emotional) · Bot 1-4-7 (Practical)',
        defEn: 'David A. Phillips’s 3×3 spatial map plotting all non-zero birthdate digits to visualize innate balance, repetitions, and geometric Arrows of Individuality.',
        defVi: 'Ma trận 3×3 theo chuẩn David A. Phillips điền các chữ số khác 0 của ngày sinh để quan sát phân bổ năng lượng, độ lặp và các Mũi tên Cá tính.',
        lanaEn: '1958-08-02 plots 1, 2, 5, 8×2, 9 (Double 8 powerhouse, centered 5). Zero Arrows of Absence!',
        lanaVi: 'Ngày sinh 02/08/1958 gồm 1, 2, 5, 8×2, 9 (cặp đôi 8 bản lĩnh, số 5 tọa tâm). Hoàn toàn không có Mũi tên Trống nào!'
      },
      {
        id: 'arrows-of-individuality',
        category: 'grid',
        termEn: 'Arrows of Individuality & Name Overlay',
        termVi: 'Các Mũi Tên Cá Tính & Chồng Tên',
        formula: '3 populated cells = Arrow of Strength | 3 empty = Arrow of Absence',
        defEn: 'Three-in-a-row lines on the 3×3 grid. Overlaying Birth or Daily Name letters shows which new arrows unlock and whether daily naming eases overloaded cells.',
        defVi: 'Các đường thẳng 3 ô liên tiếp trên lưới 3×3. Kỹ thuật chồng chữ cái của tên cho thấy mũi tên mới được kích hoạt và mức giảm tải cho các ô quá dày.',
        lanaEn: 'Natal Strengths: 2–5–8 Emotional Balance & 1–5–9 Determination. Both names unlock 1–2–3 Planner; LANA LE relieves digit 8 from 4× back to a crisp 2×.',
        lanaVi: 'Bẩm sinh có Mũi tên Cân bằng Cảm xúc (2–5–8) và Quyết tâm (1–5–9). Cả hai tên mở thêm Mũi tên Kế hoạch (1–2–3); LANA LE giảm tải số 8 từ 4× về 2×.'
      },
      {
        id: 'master-numbers',
        category: 'masters',
        termEn: 'Master Numbers (11/2, 22/4, 33/6)',
        termVi: 'Các Con Số Bậc Thầy (11/2, 22/4, 33/6)',
        formula: 'High-Voltage Octave (11, 22, 33) ↔ Grounded Root Anchor (2, 4, 6)',
        defEn: 'Double-digit repeating numbers carrying amplified harmonic bandwidth and creative responsibility. Healthy mastery flows gracefully between visionary voltage and calm root grounding.',
        defVi: 'Những con số lặp mang biên độ năng lượng rộng và trách nhiệm truyền cảm hứng lớn. Làm chủ lành mạnh là luân chuyển nhịp nhàng giữa quãng cao áp và số gốc vững chãi.',
        lanaEn: 'Rare Triad active in 2026–2028: Life Path 33/6, Maturity & LANA LE Personality 11/2, and Essence Cycle 22/4 (Ages 68–69).',
        lanaVi: 'Bộ ba Bậc Thầy hiếm có cùng hoạt động giai đoạn 2026–2028: Đường Đời 33/6, Trưởng Thành & Nhân Cách LANA LE 11/2, và Tinh Chất 22/4 (Tuổi 68–69).'
      },
      {
        id: 'karmic-debts',
        category: 'masters',
        termEn: 'Karmic Debt Numbers (13/4, 14/5, 16/7, 19/1)',
        termVi: 'Các Chỉ Số Nợ Nghiệp (13/4, 14/5, 16/7, 19/1)',
        formula: '13/4 Craft · 14/5 Moderation · 16/7 Phoenix · 19/1 Interdependence',
        defEn: 'Four specific intermediate compounds highlighting focal arenas where conscious discipline, moderation, humility, or interdependence unlocks lasting personal freedom—never fatalistic punishment.',
        defVi: 'Bốn số hợp trung gian chỉ ra những “điểm nóng trưởng thành” nơi kỷ luật, điều độ, khiêm cung hay tương trợ lành mạnh sẽ mở khóa tự do đích thực—tuyệt đối không phải hình phạt định mệnh.',
        lanaEn: 'Zero natal birthdate Karmic Debts. Primary Core: 16/7 Birth Soul Urge (cleared by LANA LE) & Active Cycle 13/4 Fourth Pinnacle.',
        lanaVi: 'Ngày sinh không có Nợ Nghiệp. Cốt lõi chính là 16/7 ở Linh Hồn khai sinh (được LANA LE thanh lọc) và 13/4 ở Đỉnh Cao 4 hiện hành.'
      },
      {
        id: 'life-path-periods',
        category: 'temporal',
        termEn: 'Three Major Life Path Periods',
        termVi: 'Ba Giai Đoạn Lớn Của Đường Đời',
        formula: 'Formative (Month) · Productive (Day) · Harvest (Year)',
        defEn: 'Three sweeping environmental climates setting the macro atmosphere of youth, midlife, and elderhood.',
        defVi: 'Ba chương khí hậu lớn bao trùm tuổi trẻ, trung niên và hậu vận, tạo phông nền cho mọi chu kỳ ngắn hạn.',
        lanaEn: 'Formative 8 (0–30) → Productive 2 (31–57) → Harvest 23/5 (58+ Active since 2016: open horizons, travel & expressive renewal).',
        lanaVi: 'Hình thành 8 (0–30) → Kiến tạo 2 (31–57) → Thu hoạch 23/5 (từ tuổi 58 / 2016+: mở rộng chân trời, du lịch và đổi mới rực rỡ).'
      },
      {
        id: 'pinnacles',
        category: 'temporal',
        termEn: 'Four Pinnacles & Four Challenges',
        termVi: 'Bốn Đỉnh Cao & Bốn Thử Thách',
        formula: 'Pinnacles add M, D, Y  |  Challenges subtract |M−D|, |D−Y|, |C1−C2|, |M−Y|',
        defEn: 'Pinnacles highlight external developmental peaks and rewards; Challenges reveal the internal psychological muscles life invites a person to strengthen alongside them.',
        defVi: 'Đỉnh cao chỉ ra cơ hội và thành tựu ngoại cảnh; Thử thách chỉ ra nhóm cơ tâm lý bên trong cần tôi luyện song song để đạt bản lĩnh vững vàng.',
        lanaEn: 'Active Fourth Pinnacle 13/4 (age 49+) meets her lifelong Triple-3 Challenge—building calm containers (4) for joyful, unedited creative voice (3).',
        lanaVi: 'Đỉnh Cao 4 (13/4 từ tuổi 49+) gặp bộ ba Thử Thách số 3—tạo khung nhịp điềm tĩnh (4) để nuôi dưỡng niềm vui sáng tạo không tự phán xét (3).'
      },
      {
        id: 'essence-cycle',
        category: 'temporal',
        termEn: 'Letter Transits & Essence Cycle',
        termVi: 'Chuyển Vận Chữ Cái & Chu Kỳ Tinh Chất',
        formula: 'Physical + Mental + Spiritual active birth-name letter values (Aug 2 → Aug 1)',
        defEn: 'A progressive birthday-to-birthday timetable where each birth-name letter vibrates for years equal to its value, summing to the Essence Number—the inner psychological climate underneath the calendar Personal Year.',
        defVi: 'Bảng vận trình tính từ sinh nhật đến sinh nhật dựa trên chuỗi chữ cái tên khai sinh, cộng lại thành Chu Kỳ Tinh Chất—khí hậu tâm lý sâu bên dưới Năm Cá Nhân.',
        lanaEn: 'Ages 68–69 (Aug 2026–Aug 2028): Rare 2-year Master 22/4 Essence (H8+I9+E5), identical under both Cultural and Literal mappings.',
        lanaVi: 'Tuổi 68–69 (08/2026–08/2028): Hai năm liên tiếp mang Tinh Chất Bậc Thầy 22/4 (H8+I9+E5), giống hệt ở cả hai cách chia tên.'
      },
      {
        id: 'personal-year',
        category: 'temporal',
        termEn: 'Personal Year, Month & Day',
        termVi: 'Năm, Tháng & Ngày Cá Nhân',
        formula: 'PY = Sun(1) + UY  |  PM = PY + Month  |  PD = PM + Day',
        defEn: 'Rolling 1–9 rhythmic forecast cycles guiding outward momentum, monthly timing, and daily pacing inside the collective Universal Year.',
        defVi: 'Chu kỳ dự báo tuần hoàn 1–9 theo năm, tháng, ngày dương lịch giúp chọn nhịp hành động và nghỉ ngơi hài hòa với Năm Thế Giới.',
        lanaEn: '2026 PY 11/2 (gestation) transitions Jan 1, 2027 into joyful PY 3 (12/3 · 21/3) inside Universal Year 11/2.',
        lanaVi: 'Năm 2026 (11/2 lắng đọng) chuyển sang ngày 01/01/2027 vào Năm Cá Nhân 3 (12/3 · 21/3) rực rỡ trong Năm Thế Giới 11/2.'
      },
      {
        id: 'chaldean-system',
        category: 'chaldean',
        termEn: 'Chaldean Numerology & Planetary Rulers',
        termVi: 'Thần Số Học Chaldean & Hành Tinh Chủ Quản',
        formula: '1–8 phonetic values (9 Sacred, unassigned to single letters)',
        defEn: 'Ancient Babylonian system modernized by Cheiro and Linda Goodman. Assigns letters 1–8 by sound vibration, maps roots 1–9 to planetary rulers (Sun, Moon, Jupiter, Rahu, Mercury, Venus, Ketu, Saturn, Mars), and weighs two-digit compounds heavily.',
        defVi: 'Hệ thống cổ Babylon (Cheiro & Linda Goodman) gán chữ cái vào 1–8 theo rung động âm vị, giữ số 9 thiêng không gán cho chữ đơn, gắn 9 số gốc với 9 hành tinh và chú trọng ý nghĩa số hợp hai chữ số.',
        lanaEn: 'LE THI LAN ANH shifts to 38/11/2 (Moon — Grace Under Pressure), echoing her Aug 2 Moon Birthday; LANA LE stays 18/9 (Mars).',
        lanaVi: 'LE THI LAN ANH chuyển sang 38/11/2 (Mặt Trăng — Phong thái Điềm tĩnh Giữa Áp lực), hòa điệu Ngày sinh 2; LANA LE giữ nguyên 18/9 (Sao Hỏa).'
      },
      {
        id: 'cross-system-invariance',
        category: 'chaldean',
        termEn: 'Cross-System Invariance',
        termVi: 'Tính Bất Biến Liên Hệ Thống',
        formula: '10 Invariant Letters: A, B, C, D, E, J, K, L, M, N',
        defEn: 'Only 10 of 26 Latin letters keep identical numerical values across both Pythagorean and Chaldean tables. Names built solely from these 10 letters vibrate with zero East–West numerical friction.',
        defVi: 'Chỉ có 10 trên 26 chữ cái giữ nguyên giá trị giữa bảng Pythagoras và Chaldean. Một cái tên chỉ gồm các chữ cái này tạo ra kết quả đồng nhất tuyệt đối giữa Đông và Tây.',
        lanaEn: 'Every letter in LANA LE (L=3, A=1, N=5, E=5) is invariant—producing identical 18/9, 7, 11/2, and 10/1 totals in both systems!',
        lanaVi: 'Toàn bộ chữ cái của LANA LE (L=3, A=1, N=5, E=5) đều bất biến—tạo ra các tổng 18/9, 7, 11/2 và 10/1 giống hệt 100% ở cả hai hệ!'
      }
    ],

    rootArchetypes: [
      { d: 1, en: 'The Pioneer', vi: 'Người Tiên Phong' },
      { d: 2, en: 'The Diplomat', vi: 'Nhà Ngoại Giao' },
      { d: 3, en: 'The Communicator', vi: 'Người Truyền Đạt' },
      { d: 4, en: 'The Architect', vi: 'Người Kiến Thiết' },
      { d: 5, en: 'The Explorer', vi: 'Người Khám Phá' },
      { d: 6, en: 'The Steward', vi: 'Người Chăm Sóc' },
      { d: 7, en: 'The Sage', vi: 'Nhà Hiền Triết' },
      { d: 8, en: 'The Executive', vi: 'Nhà Điều Hành' },
      { d: 9, en: 'The Humanitarian', vi: 'Nhà Nhân Đạo' }
    ]
  };

  global.LANA_GLOSSARY = LANA_GLOSSARY;
})(window);
