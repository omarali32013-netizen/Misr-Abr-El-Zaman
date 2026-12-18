'use strict';
/* ===== أدوات عامة ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { // تخزين آمن لا يكسر الصفحة إن تعذّر localStorage
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const show = (el, on) => { el.classList.toggle('open', on); el.setAttribute('aria-hidden', String(!on)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ===== 1) البيانات ===== */
const ITEMS = [
 { id:'pyramids', cat:'ancient', tag:'', icon:'fa-monument', title:'أهرامات الجيزة', img:'pyramids.jpg',
   desc:'أشهر معالم مصر القديمة، وتضم الهرم الأكبر الذي يُعد من عجائب الدنيا السبع القديمة.',
   loc:'هضبة الجيزة، غرب القاهرة.', benefit:'مقصد رئيسي للسياحة الثقافية ورمز لهوية مصر الحضارية.',
   kw:['اهرامات','اهرام','هرم','الجيزه','خوفو'] },
 { id:'sphinx', cat:'ancient', tag:'', icon:'fa-landmark', title:'أبو الهول', img:'sphinx.jpg',
   desc:'تمثال ضخم برأس إنسان وجسد أسد، يحرس هضبة الجيزة.', loc:'هضبة الجيزة بجوار الأهرامات.',
   benefit:'رمز عالمي لمصر ومقصد أثري رئيسي.', kw:['ابو الهول','تمثال'] },
 { id:'karnak', cat:'ancient', tag:'', icon:'fa-place-of-worship', title:'معبد الكرنك', img:'karnak.jpg',
   desc:'مجمع معابد ضخم في الأقصر، كان مركزًا دينيًا مهمًا في مصر القديمة.', loc:'الأقصر، جنوب مصر.',
   benefit:'يعكس عمارة المعابد المصرية ويجذب الباحثين والزوار.', kw:['كرنك','معبد الكرنك','الاقصر'] },
 { id:'abu-simbel', cat:'ancient', tag:'', icon:'fa-gopuram', title:'معبد أبو سمبل', img:'abu-simbel.jpg',
   desc:'معبدان منحوتان في الصخر يُنسبان إلى الملك رمسيس الثاني.', loc:'أبو سمبل، محافظة أسوان.',
   benefit:'مثال بارز على الهندسة المصرية القديمة وعلى جهود إنقاذ الآثار.', kw:['ابو سمبل','سمبل','رمسيس'] },
 { id:'qaitbay', cat:'ancient', tag:'', icon:'fa-chess-rook', title:'قلعة قايتباي', img:'qaitbay.jpg',
   desc:'قلعة بحرية أقامها السلطان قايتباي في موقع فنار الإسكندرية القديم.', loc:'الإسكندرية، عند مدخل الميناء الشرقي.',
   benefit:'معلم دفاعي تاريخي ومقصد سياحي على البحر المتوسط.', kw:['قايتباي','قلعه','فنار'] },
 { id:'alex-library', cat:'modern', tag:'', icon:'fa-book-open', title:'مكتبة الإسكندرية', img:'alex-library.jpg',
   desc:'مكتبة حديثة تحيي ذكرى مكتبة الإسكندرية القديمة وتعمل كمركز ثقافي.', loc:'الإسكندرية على البحر المتوسط.',
   benefit:'مركز للمعرفة والثقافة والفعاليات العلمية.', kw:['مكتبه'] },
 { id:'sharm-ras-mohammed', cat:'modern', tag:'', icon:'fa-water', title:'رأس محمد', img:'sharm-ras-mohammed.jpg',
   desc:'محمية طبيعية عند أقصى جنوب سيناء تشتهر بالشعاب المرجانية.', loc:'جنوب سيناء، قرب شرم الشيخ.',
   benefit:'تحمي التنوع البحري وتدعم السياحة البيئية.', kw:['راس محمد','شرم','محميه','شعاب'] },
 { id:'new-capital', cat:'modern', tag:'', icon:'fa-city', title:'العاصمة الإدارية الجديدة', img:'new-capital.jpg',
   desc:'مدينة حكومية وعمرانية حديثة شرق القاهرة، تضم البرج الأيقوني بارتفاع 385 مترًا والنهر الأخضر ومدينة الثقافة والفنون.',
   loc:'شرق القاهرة.', benefit:'تخفف الضغط عن القاهرة وتستضيف مقار حكومية ومرافق حديثة.',
   kw:['عاصمه','برج ايقوني','نهر اخضر','مدينه الثقافه','385'] },
 { id:'monorail', cat:'modern', tag:'transport', icon:'fa-train-tram', title:'مونوريل شرق النيل وغرب النيل', img:'monorail.jpg',
   desc:'خط شرق النيل يعمل بدون سائق بطول 56.5 كم و22 محطة من استاد القاهرة حتى مدينة العدالة، ويعمل منذ 27 يونيو 2026. ويُستهدف تشغيل خط 6 أكتوبر بين أبريل ويونيو 2027.',
   loc:'شرق النيل: من استاد القاهرة إلى مدينة العدالة. غرب النيل: خط 6 أكتوبر.',
   benefit:'نقل جماعي حديث يخفف الازدحام ويربط شرق القاهرة بالعاصمة الإدارية.',
   kw:['مونوريل','قطار معلق','شرق النيل','غرب النيل','6 اكتوبر'] },
 { id:'hsr', cat:'modern', tag:'transport', icon:'fa-train', title:'القطار الكهربائي السريع', img:'high-speed-rail.jpg',
   desc:'الخط الأول (السخنة – العلمين – مطروح) بطول 660 كم و21 محطة وبسرعة تصميمية 250 كم/ساعة، مع توجيه رئاسي في نوفمبر 2026 بمدّه إلى مدينة أبو قير الجديدة.',
   loc:'من العين السخنة على البحر الأحمر إلى مطروح على المتوسط مرورًا بالعلمين.',
   benefit:'يختصر زمن السفر بين المدن ويدعم النقل الكهربائي.',
   kw:['قطار كهربايي','قطار سريع','سخنه','علمين','مطروح','ابو قير'] },
 { id:'benban', cat:'modern', tag:'energy', icon:'fa-solar-panel', title:'مجمع بنبان للطاقة الشمسية', img:'benban-solar.jpg',
   desc:'تجمع لمحطات الطاقة الشمسية النظيفة في جنوب مصر.', loc:'أسوان، جنوب مصر.',
   benefit:'كهرباء نظيفة تقلل الاعتماد على الوقود الأحفوري.', kw:['بنبان','طاقه شمسيه','شمسي','خلايا'] },
 { id:'aswan-dam', cat:'modern', tag:'energy', icon:'fa-bolt', title:'السد العالي', img:'aswan-dam.jpg',
   desc:'سد على نهر النيل في أسوان، يولّد الكهرباء ويساعد على تنظيم مياه النيل.', loc:'نهر النيل، أسوان.',
   benefit:'توليد كهرباء من المياه وتنظيم الفيضان.', kw:['السد','سد عالي','توليد'] }
];
const CITIES = [
 { id:'cairo', name:'القاهرة', x:200, y:66, desc:'عاصمة مصر وأكبر مدنها، ويقع قربها الأهرامات وأبو الهول في الجيزة.', items:['pyramids','sphinx','monorail'] },
 { id:'newcap', name:'العاصمة الإدارية', x:226, y:82, desc:'مدينة حديثة شرق القاهرة تضم البرج الأيقوني والنهر الأخضر.', items:['new-capital','monorail','hsr'] },
 { id:'alex', name:'الإسكندرية', x:163, y:30, desc:'ميناء على المتوسط، وبها مكتبة الإسكندرية وقلعة قايتباي.', items:['alex-library','qaitbay'] },
 { id:'luxor', name:'الأقصر', x:244, y:227, desc:'مدينة الآثار، وبها معبد الكرنك.', items:['karnak'] },
 { id:'aswan', name:'أسوان', x:252, y:285, desc:'جنوب مصر، وبها السد العالي ومجمع بنبان، وتضم منطقة أبو سمبل.', items:['aswan-dam','benban','abu-simbel'] },
 { id:'sinai', name:'جنوب سيناء', x:290, y:150, desc:'تضم محمية رأس محمد قرب شرم الشيخ.', items:['sharm-ras-mohammed'] }
];
const SYMBOLS = [
 ['عنخ','fa-ankh','مفتاح الحياة في الكتابة المصرية القديمة.'], ['الجعران','fa-bug','رمز التجدد والبعث.'],
 ['عين حورس','fa-eye','رمز الحماية والسلامة.'], ['زهرة اللوتس','fa-seedling','ترمز إلى الميلاد المتجدد.'],
 ['ريشة ماعت','fa-feather','ترمز إلى العدل والحق.'], ['النيل','fa-water','شريان الحياة في مصر.']
];
const FILTERS = [['all','الكل'],['ancient','مصر القديمة'],['modern','العصر الحديث'],['transport','نقل'],['energy','طاقة متجددة']];
const TAG_LABEL = { ancient:'مصر القديمة', modern:'العصر الحديث', transport:'نقل', energy:'طاقة متجددة' };
const matchF = (it, f) => f === 'all' || it.cat === f || it.tag === f;
const byId = id => ITEMS.find(i => i.id === id);

/* ===== 2) صور بديلة عند غياب الملف ===== */
const placeholder = t => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d4e7a"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/><text x="320" y="215" text-anchor="middle" font-size="40" fill="#fff" font-family="Cairo,sans-serif">${t}</text></svg>`);
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName === 'IMG' && !im.dataset.f) { im.dataset.f = 1; im.src = placeholder(im.alt || 'مصر'); }
}, true);
const imgTag = it => `<img src="${it.img}" alt="${it.title}" loading="lazy">`;

/* ===== 3) تطبيع النص العربي ومطابقة السؤال ===== */
const norm = s => String(s).toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640]/g, '')   // إزالة التشكيل والتطويل
  .replace(/[أإآٱ]/g, 'ا')                        // توحيد الألف
  .replace(/ة/g, 'ه')                             // التاء المربوطة ← هاء
  .replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و')       // توحيد الياء والواو
  .replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const prep = s => norm(s).split(' ').map(w => (w.length > 4 && w.startsWith('ال')) ? w.slice(2) : w).join(' ');
ITEMS.forEach(i => { i._kw = [i.title, ...i.kw].map(prep); });

const INTENTS = {
  compare: ['قارن', 'مقارنه', 'الفرق', 'فرق', 'افضل', 'بين'],
  location: ['وين', 'اين', 'فين', 'موقع', 'مكان', 'يقع', 'تقع'],
  benefit: ['فايده', 'فوايد', 'ليه', 'لماذا', 'اهميه', 'يفيد', 'نفع', 'مميزات']
};
const CATS = { transport: ['نقل', 'مواصلات', 'قطارات'], energy: ['طاقه متجدده', 'طاقه نظيفه', 'كهرباء'], ancient: ['مصر القديمه', 'اثار', 'فراعنه', 'معابد'], modern: ['عصر حديث', 'حديثه'] };
const GREET = ['سلام', 'مرحبا', 'اهلا', 'هلا'];
const PROJ_IDS = ['monorail', 'hsr', 'benban', 'new-capital'];
const hasAny = (text, words) => words.map(prep).some(w => (' ' + text + ' ').includes(' ' + w + ' '));
const detectIntent = t => Object.keys(INTENTS).find(k => hasAny(t, INTENTS[k])) || 'about';

function scoreItems(q) {
  const text = prep(q), tokens = text.split(' ').filter(Boolean);
  return ITEMS.map(it => {
    let s = 0;
    it._kw.forEach(k => { if (text.includes(k)) s += k.length; });
    if (!s) tokens.forEach(t => { // تطابق جزئي بالبادئة
      if (t.length >= 3 && it._kw.some(k => k.split(' ').some(w => w.length >= 3 && (w.startsWith(t) || t.startsWith(w))))) s += 1;
    });
    return { it, s };
  }).sort((a, b) => b.s - a.s);
}

const SUGGESTED = ['ما هو مونوريل شرق النيل؟', 'أين يقع مجمع بنبان؟', 'ما فائدة القطار الكهربائي السريع؟', 'قارن بين المشاريع القومية', 'أين الألعاب والاختبار؟'];
const modalAct = it => ({ label: 'تفاصيل: ' + it.title, type: 'modal', value: it.id });
const filterAct = f => ({ label: 'عرض: ' + (TAG_LABEL[f] || f), type: 'filter', value: f });

/* ===== 4) دالة توليد الرد (معزولة لسهولة ربطها بـ API) =====
   لربطها لاحقًا: استبدل الجسم بطلب fetch يُرجع { text, actions } */
async function generateGuideReply(query) {
  const text = prep(query);
  if (!text) return { text: 'اكتب سؤالك وسأحاول مساعدتك.', actions: [] };
  const ranked = scoreItems(query), strong = ranked.filter(r => r.s >= 3), intent = detectIntent(text);

  if (hasAny(text, GREET) && !strong.length)
    return { text: 'أهلًا بك! أنا مرشد مصر الذكي. اسألني عن المعالم أو المشاريع القومية.', actions: PROJ_IDS.map(id => modalAct(byId(id))) };

  if (intent === 'compare' || strong.length >= 2) {
    const list = strong.length >= 2 ? strong.slice(0, 4).map(r => r.it) : PROJ_IDS.map(byId);
    const lines = list.map(i => `• ${i.title}: ${i.loc} ${i.benefit}`);
    return { text: `مقارنة سريعة:\n${lines.join('\n')}`, actions: list.map(modalAct) };
  }
  if (strong.length === 1) {
    const i = strong[0].it;
    const ans = { location: `${i.title}: ${i.loc}`, benefit: `فائدة ${i.title}: ${i.benefit}`, about: `${i.title}: ${i.desc}\nالموقع: ${i.loc}` };
    const acts = [modalAct(i)];
    if (i.tag) acts.push(filterAct(i.tag));
    return { text: ans[intent] || ans.about, actions: acts };
  }
  for (const f of Object.keys(CATS)) if (hasAny(text, CATS[f])) {
    const list = ITEMS.filter(i => matchF(i, f));
    return { text: `${TAG_LABEL[f]} في الموقع:\n` + list.map(i => '• ' + i.title).join('\n'), actions: [filterAct(f), ...list.slice(0, 3).map(modalAct)] };
  }
  if (hasAny(text, ['لعبه', 'العاب', 'اختبار', 'شهاده', 'تسليه']))
    return { text: 'عندنا اختبار من 10 أسئلة بشهادة، وست ألعاب صغيرة، وجواز سفر للأختام.', actions: [{ label: 'افتح الألعاب', type: 'link', value: 'games.html' }, { label: 'الاختبار والشهادة', type: 'link', value: 'games.html#g-quiz' }] };
  // لم يفهم السؤال: أقرب اقتراحات بدل رسالة خطأ
  const close = ranked.filter(r => r.s > 0).slice(0, 3).map(r => r.it);
  const guess = close.length ? close : PROJ_IDS.map(byId);
  return { text: 'لم أفهم سؤالك تمامًا، لكن ربما تقصد أحد هذه الخيارات:', actions: [...guess.map(modalAct), ...SUGGESTED.slice(0, 2).map(q => ({ label: q, type: 'ask', value: q }))] };
}

/* ===== 5) الإطار المشترك: شريط التنقل والنوافذ والمرشد ===== */
const PAGES = [['index.html','الرئيسية'],['gallery.html','المعرض'],['map.html','الخريطة'],['dreams.html','أحلام مصر'],['games.html','ألعاب واختبار'],['about.html','كيف بنيت المشروع']];
const TOUR = [
  ['index.html', 'المقارنة البصرية', 'حرّك المنزلق لمقارنة الأهرامات بالعاصمة الإدارية.'],
  ['gallery.html', 'معرض الصور', 'صنّف الصور وسيُحفظ آخر تصنيف تلقائيًا.'],
  ['map.html', 'الخريطة التفاعلية', 'اضغط على مدينة أو قارن بين محافظتين جنبًا إلى جنب.'],
  ['dreams.html', 'حلمي لمصر', 'اكتب حلمك ونزّل بطاقتك كصورة PNG.']
];

function buildChrome() {
  const cur = location.pathname.split('/').pop() || 'index.html';
  const links = PAGES.map(([h, t]) => `<a href="${h}"${h === cur ? ' class="active" aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="navbar">
    <a class="brand" href="index.html"><i class="fa-solid fa-landmark"></i><span>بوابة مصر عبر الزمن</span></a>
    <button class="icon-btn nav-toggle" id="navToggle" type="button" aria-label="القائمة" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    <nav class="nav-links" id="navLinks" aria-label="التنقل الرئيسي">${links}
      <span class="tools">
        <button class="icon-btn" id="btnSearch" type="button" aria-label="بحث (Ctrl+K)" title="بحث (Ctrl+K)"><i class="fa-solid fa-magnifying-glass"></i></button>
        <button class="icon-btn" id="btnTour" type="button" aria-label="جولة سريعة" title="جولة سريعة"><i class="fa-solid fa-route"></i></button>
        <button class="icon-btn" id="btnSound" type="button" aria-label="صوت النقر" aria-pressed="false" title="صوت النقر"><i class="fa-solid fa-volume-xmark"></i></button>
        <button class="icon-btn" id="btnTheme" type="button" aria-label="تبديل الوضع الليلي" title="الوضع الليلي"><i class="fa-solid fa-moon"></i></button>
      </span>
    </nav>
  </header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="footer">إعداد الطالب: عمر علي جمعة — مدرسة العلم النافع الأهلية (الصف الثاني الإعدادي) | أبدع لوطنك 2 – مصر: هويتي وانتمائي وحلمي للمستقبل
  </footer>
  <div class="modal" id="modal" aria-hidden="true"><div class="modal-box glass" role="dialog" aria-modal="true" aria-labelledby="mTitle">
    <button class="icon-btn modal-close" id="mClose" type="button" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-img" id="mImg"></div><div class="modal-body"><span class="tag" id="mTag"></span><h3 id="mTitle"></h3><p id="mDesc"></p><ul class="facts" id="mFacts"></ul></div></div></div>
  <div class="modal" id="search" aria-hidden="true"><div class="modal-box glass sbox" role="dialog" aria-modal="true" aria-label="بحث سريع">
    <input id="sInput" type="search" placeholder="ابحث في المحطات والمدن والرموز والأحلام..." aria-label="بحث"><ul id="sList"></ul></div></div>
  <div class="tour glass" id="tour" hidden role="dialog" aria-label="جولة سريعة"><strong id="tTitle"></strong><p id="tText"></p>
    <div class="row"><a class="btn gold" id="tGo" href="#">اذهب للصفحة</a><button class="btn" id="tPrev" type="button">السابق</button><button class="btn" id="tNext" type="button">التالي</button><button class="btn" id="tClose" type="button">إغلاق</button></div></div>
  <button class="fab" id="chatFab" type="button" aria-label="فتح مرشد مصر الذكي" aria-expanded="false" aria-controls="chat"><i class="fa-solid fa-robot"></i><span>مرشد مصر الذكي</span></button>
  <aside class="chat" id="chat" aria-label="مرشد مصر الذكي" aria-hidden="true">
    <div class="chat-head"><i class="fa-solid fa-robot"></i><strong>مرشد مصر الذكي</strong><button class="icon-btn" id="chatClose" type="button" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="chat-log" id="chatLog" aria-live="polite"></div><div class="chips" id="chips"></div>
    <form class="chat-form" id="chatForm" autocomplete="off"><input id="chatInput" type="text" placeholder="اكتب سؤالك..." aria-label="سؤالك"><button class="send" type="submit" aria-label="إرسال"><i class="fa-solid fa-paper-plane"></i></button></form>
  </aside>`);
}

/* الوضع الليلي */
function initTheme() {
  const apply = t => { document.documentElement.dataset.theme = t; $('#btnTheme i').className = 'fa-solid ' + (t === 'dark' ? 'fa-sun' : 'fa-moon'); };
  apply(store.get('theme', 'light'));
  $('#btnTheme').addEventListener('click', () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', t); apply(t); });
}

/* صوت نقرة هادئ (Web Audio) — مغلق افتراضيًا */
let actx;
function clickSound() {
  if (!store.get('sound', false)) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = 520; g.gain.setValueAtTime(.04, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + .08);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + .09);
  } catch (e) {}
}
function initSound() {
  const b = $('#btnSound'), paint = () => { const on = store.get('sound', false); b.setAttribute('aria-pressed', on); b.firstElementChild.className = 'fa-solid ' + (on ? 'fa-volume-high' : 'fa-volume-xmark'); };
  paint();
  b.addEventListener('click', () => { store.set('sound', !store.get('sound', false)); paint(); });
  document.addEventListener('click', e => { if (e.target.closest('button,a') && e.target.closest('button') !== b) clickSound(); });
}

/* نافذة التفاصيل */
let lastFocus = null;
function openModal(id) {
  const it = byId(id); if (!it) return;
  lastFocus = document.activeElement;
  $('#mImg').innerHTML = imgTag(it);
  $('#mTag').textContent = TAG_LABEL[it.tag || it.cat];
  $('#mTitle').textContent = it.title; $('#mDesc').textContent = it.desc;
  $('#mFacts').innerHTML = `<li><b>الموقع:</b> ${it.loc}</li><li><b>الفائدة:</b> ${it.benefit}</li>`;
  show($('#modal'), true); $('#mClose').focus(); stamp(id);
}
function closeModal() { show($('#modal'), false); if (lastFocus) lastFocus.focus(); }

/* حركة ظهور البطاقات */
function reveal(root = document) {
  const els = $$('.reveal:not(.in)', root);
  if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  els.forEach(e => io.observe(e));
}

/* البحث السريع Ctrl+K */
function searchIndex() {
  const r = [];
  ITEMS.forEach(i => r.push({ t: i.title, s: i.desc, h: 'index.html?open=' + i.id, k: [i.title, ...i.kw] }));
  CITIES.forEach(c => r.push({ t: c.name, s: c.desc, h: 'map.html?city=' + c.id, k: [c.name] }));
  r.push({ t: 'الألعاب والاختبار', s: 'اختبار بشهادة وألعاب وجواز سفر', h: 'games.html', k: ['العاب', 'لعبه', 'اختبار', 'شهاده'] });
  SYMBOLS.forEach(s => r.push({ t: s[0], s: s[2], h: 'dreams.html#symbols', k: [s[0]] }));
  store.get('dreams', []).forEach(d => r.push({ t: 'حلم: ' + d.name, s: d.dream, h: 'dreams.html#saved', k: [d.name, d.dream] }));
  return r;
}
function initSearch() {
  const box = $('#search'), inp = $('#sInput'), list = $('#sList');
  const open = () => { show(box, true); inp.value = ''; list.innerHTML = ''; inp.focus(); };
  const run = () => {
    const toks = prep(inp.value).split(' ').filter(Boolean); list.innerHTML = '';
    if (!toks.length) return;
    searchIndex().filter(r => { const h = prep(r.k.join(' ') + ' ' + r.s); return toks.every(t => h.includes(t)); }).slice(0, 8).forEach(r => {
      const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small');
      a.href = r.h; a.textContent = r.t; s.textContent = r.s.slice(0, 70); a.appendChild(s); li.appendChild(a); list.appendChild(li);
    });
    if (!list.children.length) list.innerHTML = '<li><a href="#">لا نتائج. جرّب كلمة أخرى.</a></li>';
  };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = $('a', list); if (a && a.getAttribute('href') !== '#') location.href = a.href; } });
  $('#btnSearch').addEventListener('click', open);
  box.addEventListener('click', e => { if (e.target === box) show(box, false); });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } });
}

/* الجولة السريعة (4 خطوات) */
function initTour() {
  let n = 0; const box = $('#tour');
  const paint = () => { const [h, t, x] = TOUR[n]; $('#tTitle').textContent = `${n + 1}/4: ${t}`; $('#tText').textContent = x; $('#tGo').href = h; $('#tPrev').disabled = n === 0; $('#tNext').disabled = n === 3; };
  $('#btnTour').addEventListener('click', () => { n = 0; paint(); box.hidden = false; });
  $('#tNext').addEventListener('click', () => { n = Math.min(3, n + 1); paint(); });
  $('#tPrev').addEventListener('click', () => { n = Math.max(0, n - 1); paint(); });
  $('#tClose').addEventListener('click', () => { box.hidden = true; });
}

/* ===== 6) واجهة المرشد الذكي ===== */
let busy = false, welcomed = false;
function chatOpen(on) {
  const c = $('#chat'); show(c, on); $('#chatFab').setAttribute('aria-expanded', String(on));
  if (on) { if (!welcomed) { welcomed = true; addMsg('bot', 'أهلًا بك! اسألني عن أي معلم أو مشروع قومي، أو اختر سؤالًا جاهزًا.'); } $('#chatInput').focus(); }
}
function addMsg(role, text, actions = []) {
  const d = document.createElement('div'); d.className = 'msg ' + role; d.textContent = text;
  if (actions.length) {
    const w = document.createElement('div'); w.className = 'acts';
    actions.forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.className = 'act'; b.textContent = a.label; b.addEventListener('click', () => runAct(a)); w.appendChild(b); });
    d.appendChild(w);
  }
  const log = $('#chatLog'); log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
function runAct(a) {
  const mobile = innerWidth <= 760;
  if (a.type === 'modal') { if (mobile) chatOpen(false); openModal(a.value); }
  else if (a.type === 'filter') {
    if (document.body.dataset.page === 'home') { setFilter(a.value); if (mobile) chatOpen(false); $('#stations').scrollIntoView(); }
    else location.href = 'index.html?filter=' + a.value + '#stations';
  } else if (a.type === 'ask') ask(a.value);
  else if (a.type === 'link') location.href = a.value;
}
async function ask(q) {
  q = q.trim(); if (!q || busy) return; busy = true;
  addMsg('user', q);
  const t = addMsg('bot', ''); t.classList.add('typing'); t.innerHTML = '<span></span><span></span><span></span>';
  try { const [r] = await Promise.all([generateGuideReply(q), sleep(700)]); t.remove(); addMsg('bot', r.text, r.actions); }
  catch (e) { t.remove(); addMsg('bot', 'حدث خطأ غير متوقع، حاول مرة أخرى.'); }
  finally { busy = false; }
}
function initChat() {
  $('#chatFab').addEventListener('click', () => chatOpen(true));
  $('#chatClose').addEventListener('click', () => chatOpen(false));
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatInput'), q = i.value; i.value = ''; ask(q); });
  SUGGESTED.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = q; b.addEventListener('click', () => ask(q)); $('#chips').appendChild(b); });
}

/* ===== 7) مكوّنات الصفحات ===== */
let gridItems = [], activeFilter = 'all', filterKey = null;
function setFilter(f) {
  activeFilter = f; if (filterKey) store.set(filterKey, f);
  $$('#filters .chipf').forEach(b => { const on = b.dataset.f === f; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  $$('#grid .card').forEach(c => { c.hidden = !matchF(byId(c.dataset.id), f); });
}
function initGrid(key) {
  filterKey = key;
  $('#filters').innerHTML = FILTERS.map(([f, t]) => `<button type="button" class="chipf" data-f="${f}" aria-pressed="false">${t}</button>`).join('');
  $('#grid').innerHTML = ITEMS.map(i => `<article class="card glass reveal" data-id="${i.id}" tabindex="0" role="button" aria-label="تفاصيل ${i.title}">${imgTag(i)}<div class="card-body"><span class="tag">${TAG_LABEL[i.tag || i.cat]}</span><h3>${i.title}</h3><p>${i.loc}</p></div></article>`).join('');
  $('#filters').addEventListener('click', e => { const b = e.target.closest('.chipf'); if (b) setFilter(b.dataset.f); });
  $('#grid').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(c.dataset.id); });
  $('#grid').addEventListener('keydown', e => { const c = e.target.closest('.card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(c.dataset.id); } });
  const p = new URLSearchParams(location.search), f = p.get('filter') || (key ? store.get(key, 'all') : 'all');
  setFilter(FILTERS.some(x => x[0] === f) ? f : 'all');
  reveal();
  if (p.get('open')) openModal(p.get('open'));
}
function initCompare() {
  const r = $('#cmpRange'), top = $('#cmpTop'), line = $('#cmpLine');
  const upd = () => { top.style.clipPath = `inset(0 0 0 ${r.value}%)`; line.style.left = r.value + '%'; };
  r.addEventListener('input', upd); upd();
}
function initMap() {
  const svg = $('#egMap'); const NS = 'http://www.w3.org/2000/svg';
  svg.innerHTML = `<polygon class="land" points="15,14 234,25 291,29 312,90 292,154 330,250 372,360 15,360"/><path class="nile" d="M252 285 C246 240 240 200 232 150 C215 110 205 90 200 66 L180 38 M200 66 L215 38"/>`;
  CITIES.forEach(c => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'city'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', c.name); g.dataset.id = c.id;
    g.innerHTML = `<circle cx="${c.x}" cy="${c.y}" r="9"/><text x="${c.x - 14}" y="${c.y + 5}" text-anchor="end">${c.name}</text>`;
    svg.appendChild(g);
  });
  const pick = id => {
    const c = CITIES.find(x => x.id === id); if (!c) return; store.set('lastCity', id);
    $$('.city', svg).forEach(g => g.classList.toggle('sel', g.dataset.id === id));
    $('#cityInfo').innerHTML = `<h3>${c.name}</h3><p>${c.desc}</p><div class="acts">${c.items.map(i => `<button type="button" class="act" data-id="${i}">${byId(i).title}</button>`).join('')}</div>`;
  };
  svg.addEventListener('click', e => { const g = e.target.closest('.city'); if (g) pick(g.dataset.id); });
  svg.addEventListener('keydown', e => { const g = e.target.closest('.city'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g.dataset.id); } });
  $('#cityInfo').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) openModal(b.dataset.id); });
  // مقارنة محافظتين جنبًا إلى جنب
  const opts = CITIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  $('#cmpA').innerHTML = opts; $('#cmpB').innerHTML = opts; $('#cmpB').selectedIndex = 2;
  const cmp = () => {
    $('#cmpOut').innerHTML = [$('#cmpA').value, $('#cmpB').value].map(id => { const c = CITIES.find(x => x.id === id);
      return `<div class="glass"><h3>${c.name}</h3><p>${c.desc}</p><p><b>المعالم:</b> ${c.items.map(i => byId(i).title).join('، ')}</p></div>`; }).join('');
  };
  $('#cmpA').addEventListener('change', cmp); $('#cmpB').addEventListener('change', cmp); cmp();
  pick(new URLSearchParams(location.search).get('city') || store.get('lastCity', ''));
}

/* ===== 8) الأحلام وبطاقة PNG ===== */
function wrapText(x, text, cx, y, maxW, lh) {
  let line = '';
  text.split(/\s+/).forEach(w => {
    const t = line ? line + ' ' + w : w;
    if (x.measureText(t).width > maxW && line) { x.fillText(line, cx, y); y += lh; line = w; } else line = t;
  });
  x.fillText(line, cx, y);
}
function downloadCard(d) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#0f2d4a'); g.addColorStop(1, '#1d4e7a');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = '#d9a441'; x.fillRect(60, 60, 960, 8); x.fillRect(60, 1282, 960, 8);
  x.direction = 'rtl'; x.textAlign = 'center';
  x.font = '800 58px Cairo, sans-serif'; x.fillText('أبدع لوطنك 2', 540, 170);
  x.fillStyle = '#fff'; x.font = '600 36px Cairo, sans-serif'; x.fillText('مصر: هويتي وانتمائي وحلمي للمستقبل', 540, 240);
  x.font = '800 70px Cairo, sans-serif'; x.fillText('حلمي لمصر', 540, 400);
  x.font = '600 48px Cairo, sans-serif'; wrapText(x, d.dream, 540, 520, 860, 76);
  x.fillStyle = '#d9a441'; x.font = '800 54px Cairo, sans-serif'; x.fillText(d.name, 540, 1130);
  x.fillStyle = '#fff'; x.font = '600 38px Cairo, sans-serif'; x.fillText('المسار: ' + d.track, 540, 1195);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'حلمي-لمصر.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
}
function initDreams() {
  $('#symGrid').innerHTML = SYMBOLS.map(s => `<button type="button" class="sym glass" aria-label="${s[0]}"><i class="fa-solid ${s[1]}"></i><h3>${s[0]}</h3><p hidden>${s[2]}</p></button>`).join('');
  $('#symGrid').addEventListener('click', e => { const b = e.target.closest('.sym'); if (b) $('p', b).hidden = !$('p', b).hidden; });
  const read = () => ({ name: $('#dName').value.trim(), track: $('#dTrack').value, dream: $('#dText').value.trim() });
  const list = () => {
    const box = $('#dreamList'); box.innerHTML = '';
    const ds = store.get('dreams', []);
    if (!ds.length) { box.innerHTML = '<p class="lead">لا توجد أحلام محفوظة بعد. اكتب حلمك أعلاه.</p>'; return; }
    ds.forEach((d, i) => {
      const el = document.createElement('article'); el.className = 'dream glass';
      const h = document.createElement('h3'), t = document.createElement('p'), s = document.createElement('span'), b = document.createElement('button');
      h.textContent = d.name; t.textContent = d.dream; s.className = 'tag'; s.textContent = d.track;
      b.type = 'button'; b.className = 'btn'; b.innerHTML = '<i class="fa-solid fa-download"></i> تنزيل PNG'; b.addEventListener('click', () => downloadCard(d));
      const del = document.createElement('button'); del.type = 'button'; del.className = 'btn'; del.textContent = 'حذف';
      del.addEventListener('click', () => { ds.splice(i, 1); store.set('dreams', ds); list(); });
      el.append(h, s, t, b, del); box.appendChild(el);
    });
  };
  $('#dreamForm').addEventListener('submit', e => {
    e.preventDefault(); const d = read(); if (!d.name || !d.dream) return;
    store.set('dreams', [d, ...store.get('dreams', [])]); e.target.reset(); list();
  });
  $('#dDownload').addEventListener('click', () => { const d = read(); if (!d.name || !d.dream) { $('#dName').reportValidity(); return; } downloadCard(d); });
  list();
}

/* ===== 10) الألعاب والاختبار ===== */
const shuffle = a => [...a].sort(() => Math.random() - .5);
const MATCH = [['karnak','luxor'],['qaitbay','alex'],['alex-library','alex'],['aswan-dam','aswan'],['benban','aswan'],['abu-simbel','aswan'],['sharm-ras-mohammed','sinai'],['new-capital','newcap']];
const Q = (q, ok, ...bad) => ({ q, opts: shuffle([ok, ...bad]), answer: ok });
const quizRounds = () => [
  Q('في أي مدينة يقع معبد الكرنك؟', 'الأقصر', 'أسوان', 'الإسكندرية', 'القاهرة'),
  Q('أي معلم يحرس هضبة الجيزة برأس إنسان وجسد أسد؟', 'أبو الهول', 'معبد الكرنك', 'قلعة قايتباي', 'معبد أبو سمبل'),
  Q('إلى أي ملك يُنسب معبد أبو سمبل؟', 'رمسيس الثاني', 'خوفو', 'أخناتون', 'تحتمس الثالث'),
  Q('كم ارتفاع البرج الأيقوني في العاصمة الإدارية الجديدة؟', '385 مترًا', '285 مترًا', '485 مترًا', '185 مترًا'),
  Q('كم طول خط مونوريل شرق النيل؟', '56.5 كم', '26.5 كم', '86.5 كم', '106.5 كم'),
  Q('الخط الأول للقطار الكهربائي السريع يمتد من السخنة إلى...؟', 'مطروح (مرورًا بالعلمين)', 'أسوان', 'الأقصر', 'بورسعيد'),
  Q('في أي محافظة يقع مجمع بنبان للطاقة الشمسية؟', 'أسوان', 'الأقصر', 'جنوب سيناء', 'مطروح'),
  Q('أين تقع محمية رأس محمد؟', 'جنوب سيناء', 'الإسكندرية', 'مطروح', 'الأقصر'),
  Q('قلعة قايتباي أُقيمت في موقع...؟', 'فنار الإسكندرية القديم', 'معبد الكرنك', 'هضبة الجيزة', 'ميناء السويس'),
  Q('ما السرعة التصميمية للقطار الكهربائي السريع؟', '250 كم/ساعة', '120 كم/ساعة', '150 كم/ساعة', '400 كم/ساعة')
];
/* لعبة خمّن المعلم: صورة مموّهة و4 اختيارات */
const guessRounds = () => shuffle(ITEMS).slice(0, 8).map(it => ({
  q: 'ما اسم هذا المعلم؟', img: it.img, blur: true, alt: 'صورة لمعلم من مصر', answer: it.title, fb: it.loc,
  opts: shuffle([it.title, ...shuffle(ITEMS.filter(x => x !== it)).slice(0, 3).map(x => x.title)])
}));
/* لعبة وين يقع؟: طابق المعلم بمدينته */
const matchRounds = () => shuffle(MATCH).map(([id, c]) => {
  const it = byId(id), city = CITIES.find(x => x.id === c);
  return { q: 'أين يقع: ' + it.title + '؟', img: it.img, alt: it.title, answer: city.name, fb: it.title + ': ' + it.loc, opts: shuffle(CITIES.map(x => x.name)) };
});

/* محرك مشترك لكل الألعاب */
function playGame(root, rounds, onEnd) {
  let i = 0, score = 0, timer;
  const draw = () => {
    const r = rounds[i];
    root.innerHTML = `<p class="lead">السؤال ${i + 1} من ${rounds.length} · النتيجة ${score}</p>` +
      (r.img ? `<div class="gimg"><img class="${r.blur ? 'blur' : ''}" src="${r.img}" alt="${r.alt}"></div>` : '') +
      `<h3>${r.q}</h3><div class="opts"></div>${r.time ? '<p class="timer"></p>' : ''}<p class="fb" aria-live="polite"></p>`;
    const box = $('.opts', root);
    r.opts.forEach(o => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = o;
      b.addEventListener('click', () => pick(b, o, r)); box.appendChild(b);
    });
    clearInterval(timer);
    if (r.time) { // مؤقت لكل سؤال
      let t = r.time; const el = $('.timer', root);
      const tick = () => { el.textContent = 'الوقت المتبقي: ' + t + ' ثانية'; if (t-- <= 0) { clearInterval(timer); pick(null, null, r); } };
      tick(); timer = setInterval(tick, 1000);
    }
  };
  const pick = (btn, val, r) => {
    clearInterval(timer);
    const ok = val === r.answer; if (ok) score++;
    $$('.opt', root).forEach(b => { b.disabled = true; if (b.textContent === r.answer) b.classList.add('ok'); });
    if (!ok && btn) btn.classList.add('bad');
    const im = $('.gimg img', root); if (im) im.classList.remove('blur');
    $('.fb', root).textContent = (ok ? 'إجابة صحيحة! ' : (val === null ? 'انتهى الوقت! ' : '') + 'الإجابة: ' + r.answer + '. ') + (r.fb || '');
    const n = document.createElement('button'); n.type = 'button'; n.className = 'btn gold';
    n.textContent = i + 1 < rounds.length ? 'التالي' : 'عرض النتيجة';
    n.addEventListener('click', () => { i++; i < rounds.length ? draw() : onEnd(score, rounds.length); });
    root.appendChild(n); n.focus();
  };
  draw();
}

/* شهادة PNG عبر Canvas */
function drawCertificate(name, score, total) {
  const c = document.createElement('canvas'); c.width = 1400; c.height = 990; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1400, 990); g.addColorStop(0, '#0f2d4a'); g.addColorStop(1, '#1d4e7a');
  x.fillStyle = g; x.fillRect(0, 0, 1400, 990);
  x.strokeStyle = '#d9a441'; x.lineWidth = 10; x.strokeRect(40, 40, 1320, 910);
  x.direction = 'rtl'; x.textAlign = 'center';
  x.fillStyle = '#d9a441'; x.font = '800 60px Cairo, sans-serif'; x.fillText('شهادة تقدير', 700, 200);
  x.fillStyle = '#fff'; x.font = '600 38px Cairo, sans-serif'; x.fillText('تُمنح هذه الشهادة إلى', 700, 320);
  x.fillStyle = '#d9a441'; x.font = '800 88px Cairo, sans-serif'; x.fillText(name, 700, 470);
  x.fillStyle = '#fff'; x.font = '600 40px Cairo, sans-serif';
  x.fillText('لإتمامه اختبار «بوابة مصر عبر الزمن»', 700, 580);
  x.fillText(`بنتيجة ${score} من ${total}`, 700, 650);
  x.font = '600 32px Cairo, sans-serif'; x.fillText('أبدع لوطنك 2 — مصر: هويتي وانتمائي وحلمي للمستقبل', 700, 800);
  x.fillText(new Date().toLocaleDateString('ar-EG'), 700, 860);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'شهادتي.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); });
}

/* صح أم خطأ بمؤقت 10 ثوانٍ */
const TF = [['معبد الكرنك يقع في الأقصر.', 1], ['مجمع بنبان يقع في الإسكندرية.', 0], ['أبو الهول يحرس هضبة الجيزة.', 1],
  ['السد العالي يقع على نهر النيل في أسوان.', 1], ['محمية رأس محمد في جنوب سيناء.', 1], ['مونوريل شرق النيل يعمل بدون سائق.', 1],
  ['ارتفاع البرج الأيقوني بالعاصمة الإدارية 385 مترًا.', 1], ['الخط الأول للقطار السريع يصل إلى أسوان.', 0],
  ['قلعة قايتباي تقع في القاهرة.', 0], ['مكتبة الإسكندرية الحديثة تحيي ذكرى مكتبة قديمة.', 1]];
const tfRounds = () => shuffle(TF).map(([q, a]) => ({ q, opts: ['صح', 'خطأ'], answer: a ? 'صح' : 'خطأ', time: 10 }));
/* اكتشف الرمز من معناه */
const symRounds = () => shuffle(SYMBOLS).map(sy => ({
  q: 'أي رمز معناه: ' + sy[2], answer: sy[0],
  opts: shuffle([sy[0], ...shuffle(SYMBOLS.filter(x => x !== sy)).slice(0, 3).map(x => x[0])])
}));

/* سباق الزمن: رتّب 4 معالم من الأقدم للأحدث */
const TIME = ['pyramids', 'karnak', 'abu-simbel', 'qaitbay', 'aswan-dam', 'new-capital'];
function playTimeline(root, onEnd) {
  const ids = shuffle(TIME).slice(0, 4), order = [...ids].sort((a, b) => TIME.indexOf(a) - TIME.indexOf(b));
  let step = 0, mistakes = 0;
  root.innerHTML = '<p class="lead">اضغط المعالم بالترتيب من الأقدم إلى الأحدث.</p><div class="tl"></div><p class="fb" aria-live="polite"></p>';
  shuffle(ids).forEach(id => {
    const it = byId(id), b = document.createElement('button');
    b.type = 'button'; b.className = 'opt tcard'; b.innerHTML = imgTag(it) + '<span>' + it.title + '</span>';
    b.addEventListener('click', () => {
      if (order[step] === id) {
        step++; b.disabled = true; b.classList.add('ok'); b.insertAdjacentHTML('afterbegin', '<b class="num">' + step + '</b>');
        if (step === order.length) setTimeout(() => onEnd(Math.max(0, order.length - mistakes), order.length), 800);
      } else { mistakes++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 500); $('.fb', root).textContent = 'ليس بعد، جرّب معلمًا أقدم.'; }
    });
    $('.tl', root).appendChild(b);
  });
}

/* بطاقات الذاكرة: طابق صورة المعلم باسمه */
function playMemory(root, onEnd) {
  const cards = shuffle(shuffle(ITEMS).slice(0, 6).flatMap(it => [{ it, k: 'img' }, { it, k: 'name' }]));
  let open = [], moves = 0, done = 0, lock = false;
  const back = '<i class="fa-solid fa-question"></i>';
  root.innerHTML = '<p class="lead" id="mv">الحركات: 0</p><div class="mem"></div>';
  cards.forEach(c => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mcard'; b.setAttribute('aria-label', 'بطاقة مقلوبة'); b.innerHTML = back;
    b.addEventListener('click', () => {
      if (lock || b.classList.contains('up')) return;
      b.classList.add('up'); b.innerHTML = c.k === 'img' ? imgTag(c.it) : '<span>' + c.it.title + '</span>'; open.push({ b, c });
      if (open.length < 2) return;
      moves++; $('#mv', root).textContent = 'الحركات: ' + moves;
      const [x, y] = open; open = [];
      if (x.c.it === y.c.it && x.c.k !== y.c.k) { x.b.classList.add('ok'); y.b.classList.add('ok'); if (++done === 6) setTimeout(() => onEnd(moves), 700); }
      else { lock = true; setTimeout(() => { [x, y].forEach(o => { o.b.classList.remove('up'); o.b.innerHTML = back; }); lock = false; }, 900); }
    });
    $('.mem', root).appendChild(b);
  });
}

/* أعلى نتيجة محفوظة في localStorage */
const BEST_IDS = ['quiz', 'guess', 'match', 'sym', 'tf', 'time', 'memory'];
function showBest() {
  const b = store.get('best', {});
  BEST_IDS.forEach(k => { const el = $('#' + k + 'Best'); if (el) el.textContent = b[k] === undefined ? '' : 'أعلى نتيجة: ' + b[k] + (k === 'memory' ? ' حركة' : ''); });
}
function recordBest(id, val, lower) {
  const b = store.get('best', {}), old = b[id];
  const better = old === undefined || (lower ? val < old : val > old);
  if (better) { b[id] = val; store.set('best', b); }
  showBest(); return better;
}

/* جواز السفر: ختم لكل معلم يُفتح، وشارة عند اكتمال الـ12 */
function toast(t) {
  const d = document.createElement('div'); d.className = 'toast glass'; d.setAttribute('role', 'status'); d.textContent = t;
  document.body.appendChild(d); setTimeout(() => d.remove(), 3500);
}
function stamp(id) {
  const st = store.get('stamps', []); if (st.includes(id) || !byId(id)) return;
  st.push(id); store.set('stamps', st);
  toast('ختم جديد: ' + byId(id).title + ' (' + st.length + '/' + ITEMS.length + ')' + (st.length === ITEMS.length ? ' — اكتملت شارة المستكشف!' : ''));
  renderPassport();
}
function renderPassport() {
  const box = $('#passportGrid'); if (!box) return;
  const st = store.get('stamps', []);
  box.innerHTML = ITEMS.map(i => { const on = st.includes(i.id);
    return '<button type="button" class="stamp glass' + (on ? ' on' : '') + '" data-id="' + i.id + '"><i class="fa-solid ' + (on ? i.icon : 'fa-lock') + '"></i><span>' + i.title + '</span></button>'; }).join('');
  $('#passportCount').textContent = st.length + ' من ' + ITEMS.length;
  $('#passportBadge').hidden = st.length < ITEMS.length;
  $('#passportForm').hidden = st.length < ITEMS.length;
}

/* تشغيل صفحة الألعاب */
const CERT_FORM = `<form class="form glass" id="certForm"><label for="cName">اكتب اسمك لتحميل شهادتك</label><input class="field" id="cName" required maxlength="40"><button class="btn gold" type="submit"><i class="fa-solid fa-award"></i> تحميل الشهادة PNG</button></form>`;
function finish(root, id, go, text, val, lower, extra = '') {
  const nb = recordBest(id, val, lower);
  root.innerHTML = `<h3>${text}</h3>${nb ? '<p class="tag">رقم قياسي جديد!</p>' : ''}${extra}<button class="btn" type="button" id="again">العب مرة أخرى</button>`;
  $('#again', root).addEventListener('click', go);
}
function initGames() {
  const run = (id, play) => { const root = $('#' + id + 'Box'), go = () => play(root, go); $('#' + id + 'Start').addEventListener('click', go); };
  const rounds = (id, make) => run(id, (root, go) => playGame(root, make(), (s, t) => {
    const quiz = id === 'quiz';
    finish(root, id, go, 'نتيجتك ' + s + ' من ' + t, s, false, quiz ? CERT_FORM : '');
    if (quiz) $('#certForm', root).addEventListener('submit', e => { e.preventDefault(); drawCertificate($('#cName', root).value.trim(), s, t); });
  }));
  rounds('quiz', quizRounds); rounds('guess', guessRounds); rounds('match', matchRounds); rounds('tf', tfRounds); rounds('sym', symRounds);
  run('time', (root, go) => playTimeline(root, (s, t) => finish(root, 'time', go, 'نتيجتك ' + s + ' من ' + t, s, false)));
  run('memory', (root, go) => playMemory(root, m => finish(root, 'memory', go, 'أنهيت اللعبة في ' + m + ' حركة', m, true)));
  $('#passportGrid').addEventListener('click', e => { const b = e.target.closest('.stamp'); if (b) openModal(b.dataset.id); });
  $('#passportForm').addEventListener('submit', onPassportSubmit);
  $('#passportReset').addEventListener('click', () => { store.set('stamps', []); renderPassport(); });
  showBest(); renderPassport();
}

/* ===== جواز السفر PDF: صفحات Canvas تُجمَّع في ملف PDF بلا مكتبات ===== */
const loadImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
const dataToBytes = u => Uint8Array.from(atob(u.split(',')[1]), ch => ch.charCodeAt(0));

/* كاتب PDF مبسّط: كل صفحة A4 صورة JPEG */
function makePDF(jpegs, W, H) {
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = d => { const b = typeof d === 'string' ? enc.encode(d) : d; parts.push(b); len += b.length; };
  const obj = (n, body) => { offs[n] = len; push(n + ' 0 obj\n' + body + '\nendobj\n'); };
  const n = jpegs.length, pw = 595, ph = 842, total = 3 + n * 3;
  push('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [' + jpegs.map((_, i) => (3 + i * 3) + ' 0 R').join(' ') + '] /Count ' + n + ' >>');
  jpegs.forEach((j, i) => {
    const p = 3 + i * 3, cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
    obj(p, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 ' + (p + 2) + ' 0 R >> >> /Contents ' + (p + 1) + ' 0 R >>');
    obj(p + 1, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream');
    offs[p + 2] = len;
    push((p + 2) + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + H + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + j.length + ' >>\nstream\n');
    push(j); push('\nendstream\nendobj\n');
  });
  const xref = len;
  push('xref\n0 ' + total + '\n0000000000 65535 f \n');
  for (let k = 1; k < total; k++) push(String(offs[k]).padStart(10, '0') + ' 00000 n \n');
  push('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
  return new Blob(parts, { type: 'application/pdf' });
}

async function buildPassportPDF(name, wish) {
  const W = 1240, H = 1754;
  if (document.fonts) await document.fonts.ready;
  const imgs = await Promise.all(ITEMS.map(i => loadImg(i.img)));
  /* رسم صفحة؛ لو منع المتصفح الحفظ (فتح الملف مباشرة file://) نعيد الرسم بلا صور */
  const page = fn => {
    for (const withImg of [true, false]) {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d'); x.direction = 'rtl'; fn(x, withImg);
      try { return dataToBytes(c.toDataURL('image/jpeg', .85)); } catch (e) { /* canvas ملوّث */ }
    }
    throw new Error('تعذّر إنشاء الصفحة');
  };
  const pages = [];
  // صفحة الغلاف: الاسم والأمنية
  pages.push(page(x => {
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f2d4a'); g.addColorStop(1, '#1d4e7a');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#d9a441'; x.lineWidth = 10; x.strokeRect(50, 50, W - 100, H - 100);
    x.textAlign = 'center'; x.fillStyle = '#d9a441'; x.font = '800 90px Cairo, sans-serif'; x.fillText('جواز السفر المصري', W / 2, 330);
    x.fillStyle = '#fff'; x.font = '600 44px Cairo, sans-serif'; x.fillText('بوابة مصر عبر الزمن', W / 2, 420);
    x.fillText('اكتملت الأختام: ' + ITEMS.length + ' من ' + ITEMS.length + ' — شارة المستكشف', W / 2, 500);
    x.fillStyle = '#d9a441'; x.font = '800 100px Cairo, sans-serif'; x.fillText(name, W / 2, 760);
    x.fillStyle = '#fff'; x.font = '800 54px Cairo, sans-serif'; x.fillText('أمنيتي لمصر', W / 2, 920);
    x.font = '600 46px Cairo, sans-serif'; wrapText(x, wish, W / 2, 1020, 880, 76);
    x.font = '600 34px Cairo, sans-serif'; x.fillText('أبدع لوطنك 2 — مصر: هويتي وانتمائي وحلمي للمستقبل', W / 2, 1560);
    x.fillText(new Date().toLocaleDateString('ar-EG'), W / 2, 1620);
  }));
  // صفحات المعالم: 4 في كل صفحة، الصورة كاملة بلا قص
  for (let p = 0; p < ITEMS.length; p += 4) {
    pages.push(page((x, withImg) => {
      x.fillStyle = '#f7f2e4'; x.fillRect(0, 0, W, H);
      x.textAlign = 'center'; x.fillStyle = '#1d4e7a'; x.font = '800 54px Cairo, sans-serif'; x.fillText('معالم مصر في جوازك', W / 2, 120);
      ITEMS.slice(p, p + 4).forEach((it, k) => {
        const col = k % 2, row = k >> 1, left = col === 0 ? 640 : 60, top = 190 + row * 750, bw = 540, bh = 338;
        x.fillStyle = '#0f2d4a'; x.fillRect(left, top, bw, bh);
        const im = imgs[p + k];
        if (withImg && im) { const sc = Math.min(bw / im.width, bh / im.height), w = im.width * sc, h = im.height * sc; x.drawImage(im, left + (bw - w) / 2, top + (bh - h) / 2, w, h); }
        x.textAlign = 'right'; x.fillStyle = '#0f2d4a'; x.font = '800 40px Cairo, sans-serif'; x.fillText(it.title, left + bw, top + bh + 62);
        x.fillStyle = '#4d5b67'; x.font = '600 27px Cairo, sans-serif'; wrapText(x, it.desc, left + bw, top + bh + 112, bw, 40);
      });
    }));
  }
  return makePDF(pages, W, H);
}

async function onPassportSubmit(e) {
  e.preventDefault();
  const btn = $('button[type=submit]', e.target), old = btn.innerHTML;
  btn.disabled = true; btn.textContent = 'جارٍ تجهيز الجواز...';
  try {
    const blob = await buildPassportPDF($('#pName').value.trim(), $('#pWish').value.trim());
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'جواز-سفري-المصري.pdf'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  } catch (err) { toast('تعذّر إنشاء الملف، جرّب مرة أخرى.'); }
  btn.disabled = false; btn.innerHTML = old;
}

/* ===== 9) التشغيل حسب الصفحة ===== */
buildChrome(); initTheme(); initSound(); initSearch(); initTour(); initChat();
$('#navToggle').addEventListener('click', () => { const o = $('#navLinks').classList.toggle('open'); $('#navToggle').setAttribute('aria-expanded', o); });
$('#mClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#modal').classList.contains('open')) closeModal();
  else if ($('#search').classList.contains('open')) show($('#search'), false);
  else if ($('#chat').classList.contains('open')) chatOpen(false);
});
const page = document.body.dataset.page;
if (page === 'home') { initCompare(); initGrid(null); }
if (page === 'gallery') initGrid('galleryCat');
if (page === 'map') initMap();
if (page === 'dreams') initDreams();
if (page === 'games') initGames();
$$('.section').forEach(s => s.classList.add('reveal')); reveal();