// ─────────────────────────────────────────────────────────────────────────────
// Seed data for the EV Marketplace frontend.
// In a production build this data would come from the backend API — the shapes
// below intentionally mirror the entities in the Requirements Document
// (Car model, Dealer, Maintenance center, Used-car listing, Booking, Tracking
// job, PDF report / EV Passport). All data here is clearly DEMO data.
// ─────────────────────────────────────────────────────────────────────────────

export const CARS = [
  {
    id: 'tesla-model3-new',
    brand: 'Tesla', name: 'Tesla Model 3', condition: 'new', flagship: true,
    price: 2150000, rangeKm: 513, batteryKwh: 60, charge: 'CCS2 · DC 170 kW',
    year: 2025, updated: '2026-11-10', hue: 210,
    dealerIds: ['d1'], centerIds: ['c1'],
    desc: {
      ar: 'العربية الأساسية عندنا — سيدان كهربائية بالكامل بمدى طويل وشحن سريع.',
      en: 'Our flagship car — a fully electric sedan with long range and fast charging.',
    },
  },
  {
    id: 'tesla-model3-used',
    brand: 'Tesla', name: 'Tesla Model 3', condition: 'used',
    price: 1480000, rangeKm: 470, batteryKwh: 60, charge: 'CCS2 · DC 170 kW',
    year: 2022, mileageKm: 48500, hue: 210,
    soh: { value: 89, source: { ar: 'مقاسة في مركز صيانة معتمد', en: 'Measured at a listed maintenance center' }, date: '2026-10-28' },
    vin: '5YJ3E1EA7NF204518', sellerPhone: '+201055501001', seller: { ar: 'بائع فردي — القاهرة الجديدة', en: 'Individual seller — New Cairo' },
    dealerIds: [], centerIds: ['c1'],
    desc: {
      ar: 'حالة ممتازة، صيانة دورية موثقة بالكامل في الـ EV Passport، مالك أول.',
      en: 'Excellent condition, fully documented service history in its EV Passport, first owner.',
    },
  },
  {
    id: 'byd-atto3',
    brand: 'BYD', name: 'BYD Atto 3', condition: 'new',
    price: 1390000, rangeKm: 420, batteryKwh: 60.5, charge: 'CCS2 · DC 88 kW',
    year: 2025, updated: '2026-11-05', hue: 160,
    dealerIds: ['d2'], centerIds: ['c2'],
    desc: {
      ar: 'SUV عائلية ببطارية Blade المعروفة بالأمان، وتجهيزات غنية مقابل السعر.',
      en: 'A family SUV with the safety-focused Blade Battery and rich equipment for the price.',
    },
  },
  {
    id: 'mg4-used',
    brand: 'MG', name: 'MG4 EV', condition: 'used',
    price: 890000, rangeKm: 385, batteryKwh: 51, charge: 'CCS2 · DC 88 kW',
    year: 2023, mileageKm: 61200, hue: 20,
    soh: { value: 83, source: { ar: 'تقرير مركز معتمد', en: 'Listed center report' }, date: '2026-09-14' },
    vin: 'LSJWP4098PN118732', sellerPhone: '+201055501002', seller: { ar: 'بائع فردي — الجيزة', en: 'Individual seller — Giza' },
    dealerIds: [], centerIds: ['c2'],
    desc: {
      ar: 'هاتشباك عملية، استخدام يومي داخل المدينة، كاوتش جديد.',
      en: 'A practical hatchback, daily city use, new tyres.',
    },
  },
  {
    id: 'xpeng-g6',
    brand: 'XPENG', name: 'XPENG G6', condition: 'new',
    price: 1890000, rangeKm: 570, batteryKwh: 87.5, charge: 'CCS2 · DC 280 kW',
    year: 2025, updated: '2026-11-12', hue: 265,
    dealerIds: ['d3'], centerIds: ['c1'],
    desc: {
      ar: 'شحن فائق السرعة بمعمارية 800 فولت ومساعدات قيادة متقدمة.',
      en: 'Ultra-fast charging on an 800V architecture with advanced driver assistance.',
    },
  },
  {
    id: 'vw-id4-used',
    brand: 'Volkswagen', name: 'VW ID.4 Crozz', condition: 'used',
    price: 1275000, rangeKm: 425, batteryKwh: 84.8, charge: 'CCS2 · DC 135 kW',
    year: 2022, mileageKm: 73900, hue: 230,
    soh: { value: 78, source: { ar: 'تصريح بائع + فحص عند الطلب', en: 'Seller declared + inspection on request' }, date: '2026-08-30' },
    vin: 'WVGZZZE2ZNP553901', sellerPhone: '+201055501003', seller: { ar: 'بائع فردي — الإسكندرية', en: 'Individual seller — Alexandria' },
    dealerIds: [], centerIds: ['c3'],
    desc: {
      ar: 'SUV واسعة مناسبة للعائلات، فتحة سقف بانوراما، صيانات في مواعيدها.',
      en: 'A spacious family SUV, panoramic roof, serviced on schedule.',
    },
  },
  {
    id: 'bmw-ix1',
    brand: 'BMW', name: 'BMW iX1', condition: 'new',
    price: 2650000, rangeKm: 440, batteryKwh: 64.7, charge: 'CCS2 · DC 130 kW',
    year: 2025, updated: '2026-10-20', hue: 200,
    dealerIds: ['d1'], centerIds: ['c1'],
    desc: {
      ar: 'SUV فاخرة مدمجة بخامات عالية وتجربة قيادة رياضية.',
      en: 'A premium compact SUV with high-end materials and a sporty drive.',
    },
  },
  {
    id: 'zeekr-001-used',
    brand: 'Zeekr', name: 'Zeekr 001', condition: 'used',
    price: 1980000, rangeKm: 620, batteryKwh: 100, charge: 'CCS2 · DC 200 kW',
    year: 2023, mileageKm: 35400, hue: 190,
    soh: { value: 91, source: { ar: 'مقاسة في مركز صيانة معتمد', en: 'Measured at a listed maintenance center' }, date: '2026-11-01' },
    vin: 'L6T79MEN4PD066215', sellerPhone: '+201055501004', seller: { ar: 'بائع فردي — مدينة نصر', en: 'Individual seller — Nasr City' },
    dealerIds: [], centerIds: ['c1'],
    desc: {
      ar: 'أطول مدى في فئتها هنا، تعليق هوائي، حالة شبه جديدة.',
      en: 'The longest range in its class here, air suspension, near-new condition.',
    },
  },
  {
    id: 'byd-dolphin-used',
    brand: 'BYD', name: 'BYD Dolphin', condition: 'used',
    price: 720000, rangeKm: 340, batteryKwh: 44.9, charge: 'CCS2 · DC 60 kW',
    year: 2023, mileageKm: 52800, hue: 175,
    soh: { value: 68, source: { ar: 'تقرير مركز معتمد', en: 'Listed center report' }, date: '2026-07-19' },
    vin: 'LGXCE4CB8P0442917', sellerPhone: '+201055501005', seller: { ar: 'بائع فردي — المنصورة', en: 'Individual seller — Mansoura' },
    dealerIds: [], centerIds: ['c2'],
    desc: {
      ar: 'اختيار اقتصادي للمدينة — لاحظ أن صحة البطارية أقل من المتوسط والسعر يعكس ذلك.',
      en: 'A budget city choice — note the below-average battery health, reflected in the price.',
    },
  },
];

export const DEALERS = [
  { id: 'd1', type: 'dealer', authorized: true, rating: 4.8, responseHrs: 2, phone: '+201000000101',
    name: { ar: 'وكيل النيل للسيارات الكهربائية', en: 'Nile EV Motors' }, city: { ar: 'القاهرة — التجمع الخامس', en: 'Cairo — Fifth Settlement' } },
  { id: 'd2', type: 'dealer', authorized: true, rating: 4.6, responseHrs: 5, phone: '+201000000102',
    name: { ar: 'معرض دلتا EV', en: 'Delta EV Showroom' }, city: { ar: 'الجيزة — الشيخ زايد', en: 'Giza — Sheikh Zayed' } },
  { id: 'd3', type: 'dealer', authorized: false, rating: 4.3, responseHrs: 9, phone: '+201000000103',
    name: { ar: 'معرض البحر المتوسط', en: 'Med EV Gallery' }, city: { ar: 'الإسكندرية — سموحة', en: 'Alexandria — Smouha' } },
];

export const CENTERS = [
  { id: 'c1', type: 'center', authorized: true, rating: 4.9, responseHrs: 1, phone: '+201000000201',
    name: { ar: 'مركز فولت برو للصيانة', en: 'VoltPro Service Center' }, city: { ar: 'القاهرة — مدينة نصر', en: 'Cairo — Nasr City' } },
  { id: 'c2', type: 'center', authorized: true, rating: 4.5, responseHrs: 4, phone: '+201000000202',
    name: { ar: 'مركز الشحن والصيانة EV Care', en: 'EV Care Center' }, city: { ar: 'الجيزة — أكتوبر', en: 'Giza — 6th of October' } },
  { id: 'c3', type: 'center', authorized: false, rating: 4.2, responseHrs: 7, phone: '+201000000203',
    name: { ar: 'ورشة أمبير', en: 'Ampere Workshop' }, city: { ar: 'الإسكندرية — محرم بك', en: 'Alexandria — Moharam Bek' } },
];

// Service areas / parts a customer can pick inside the service-booking form.
// Names only — used as the booking form's part selector and as the label of
// the part recorded on a tracking job.
export const PARTS = [
  { id: 'battery', name: { ar: 'حزمة البطارية', en: 'Battery Pack' } },
  { id: 'motor-rear', name: { ar: 'الموتور الخلفي', en: 'Rear Motor' } },
  { id: 'motor-front', name: { ar: 'الموتور الأمامي', en: 'Front Motor' } },
  { id: 'inverter', name: { ar: 'الإنفرتر', en: 'Inverter' } },
  { id: 'charger', name: { ar: 'الشاحن الداخلي ومنفذ الشحن', en: 'On-board Charger & Port' } },
  { id: 'mirrors', name: { ar: 'المرايات الجانبية', en: 'Side Mirrors' } },
  { id: 'other', name: { ar: 'حاجة تانية / مش عارف', en: 'Something else / not sure' } },
];

// The 7 tracking stages (FR-TRK-02) — order matters, the UI enforces it.
export const STAGES = [
  { ar: 'تم الحجز', en: 'Booked' },
  { ar: 'تم الاستلام', en: 'Received' },
  { ar: 'جارٍ التشخيص', en: 'Diagnosing' },
  { ar: 'جارٍ الصيانة', en: 'In Service' },
  { ar: 'فحص الجودة', en: 'Quality Check' },
  { ar: 'جاهزة للاستلام', en: 'Ready' },
  { ar: 'تم التسليم', en: 'Delivered' },
];

// Seeded tracking jobs: one in progress, one delivered with a report.
export const SEED_JOBS = [
  {
    id: 'JOB-2001', carId: 'tesla-model3-used', centerId: 'c1', stage: 2,
    subStatus: null, part: 'inverter',
    note: { ar: 'جارٍ فحص الإنفرتر بعد بلاغ العميل عن فقدان قدرة مفاجئ.', en: 'Checking the inverter after the owner reported sudden power loss.' },
    history: [
      { stage: 0, at: '2026-11-16 10:00' }, { stage: 1, at: '2026-11-17 09:15' }, { stage: 2, at: '2026-11-17 11:40' },
    ],
    report: null,
  },
  {
    id: 'JOB-1987', carId: 'mg4-used', centerId: 'c2', stage: 6,
    subStatus: null, part: 'charger',
    note: { ar: 'تمت الصيانة والتسليم.', en: 'Service completed and delivered.' },
    history: [
      { stage: 0, at: '2026-11-02 12:00' }, { stage: 1, at: '2026-11-03 09:00' }, { stage: 2, at: '2026-11-03 10:20' },
      { stage: 3, at: '2026-11-03 13:00' }, { stage: 4, at: '2026-11-04 09:30' }, { stage: 5, at: '2026-11-04 11:00' },
      { stage: 6, at: '2026-11-04 15:45' },
    ],
    report: {
      work: { ar: 'استبدال قفل منفذ الشحن وتنظيف نقاط التوصيل واختبار شحن كامل.', en: 'Replaced the charge-port lock, cleaned the contacts and ran a full charge test.' },
      parts: { ar: 'قفل منفذ شحن أصلي', en: 'Genuine charge-port lock' },
      cost: 1800, nextService: '2027-05-04',
    },
  },
];

// Ready accounts — exactly ONE per role, so signing in with an account is
// the one and only way the site knows who you are and what you may do.
// All five share the password 'demo123' and are reachable through the
// one-tap quick sign-in buttons on the Login page. Sara (buyer) owns the
// two used cars that the seeded tracking jobs belong to, so her Profile /
// EV Passport is fully populated the moment she signs in.
export const DEMO_USERS = [
  { id: 'u-sara', name: { ar: 'سارة عادل', en: 'Sara Adel' }, email: 'sara@demo.com', phone: '01001234567',
    password: 'demo123', role: 'buyer', roles: ['buyer'], memberSince: '2026-09-15', verified: true,
    ownedCarIds: ['tesla-model3-used', 'mg4-used'] },
  { id: 'u-omar', name: { ar: 'عمر خليل', en: 'Omar Khalil' }, email: 'omar@demo.com', phone: '01007654321',
    password: 'demo123', role: 'seller', roles: ['seller', 'buyer'], memberSince: '2026-10-02', verified: true,
    ownedCarIds: ['zeekr-001-used'] },
  { id: 'u-dealer', name: { ar: 'أحمد سامي — وكيل النيل', en: 'Ahmed Samy — Nile EV Motors' }, email: 'dealer@demo.com', phone: '01001112223',
    password: 'demo123', role: 'dealer', roles: ['dealer'], memberSince: '2026-08-20', verified: true, ownedCarIds: [] },
  { id: 'u-center', name: { ar: 'كريم فؤاد — فولت برو', en: 'Karim Fouad — VoltPro' }, email: 'center@demo.com', phone: '01004445556',
    password: 'demo123', role: 'center', roles: ['center'], memberSince: '2026-08-25', verified: true, ownedCarIds: [] },
  { id: 'u-admin', name: { ar: 'ملك حسين', en: 'Malak Hussien' }, email: 'admin@demo.com', phone: '01009998887',
    password: 'demo123', role: 'admin', roles: ['admin'], memberSince: '2026-08-01', verified: true, ownedCarIds: [] },
];

// ── Spare parts catalog (public/parts/) ─────────────────────────────────
// One entry per REAL staged photograph in public/parts/ — the part named
// is the part actually pictured. `models` lists compatible car model names
// exactly as they appear on the cars; `universal: true` fits every model.
export const PART_CATEGORIES = [
  { id: 'battery', name: { ar: 'البطارية', en: 'Battery' } },
  { id: 'motor', name: { ar: 'المحرك ووحدة القيادة', en: 'Motor & Drive Unit' } },
  { id: 'electronics', name: { ar: 'إلكترونيات القدرة', en: 'Power Electronics' } },
  { id: 'charging', name: { ar: 'الشحن', en: 'Charging' } },
  { id: 'brakes', name: { ar: 'الفرامل', en: 'Brakes' } },
  { id: 'wheels', name: { ar: 'العجلات والإطارات', en: 'Wheels & Tyres' } },
  { id: 'suspension', name: { ar: 'نظام التعليق', en: 'Suspension' } },
  { id: 'lighting', name: { ar: 'الإضاءة', en: 'Lighting' } },
];

export const SPARE_PARTS = [
  { id: 'pt-battery', photo: 'battery-pack.png', cat: 'battery', condition: 'new', price: 185000,
    name: { ar: 'حزمة بطارية ليثيوم 60 kWh', en: 'Lithium Battery Pack — 60 kWh' },
    models: ['Tesla Model 3', 'BYD Atto 3'],
    blurb: { ar: 'حزمة كاملة بخلايا جديدة، مع تقرير قياس سعة وضمان سنتين.', en: 'Complete pack with new cells, a measured-capacity report and a two-year warranty.' } },
  { id: 'pt-motor', photo: 'drive-motor.webp', cat: 'motor', condition: 'new', price: 96000,
    name: { ar: 'وحدة قيادة كهربائية (موتور + مخفّض)', en: 'Electric Drive Unit (Motor + Reducer)' },
    models: ['VW ID.4 Crozz', 'Tesla Model 3'],
    blurb: { ar: 'وحدة قيادة متكاملة جاهزة للتركيب مع برمجة التوافق.', en: 'Complete drive unit, ready to fit with compatibility coding included.' } },
  { id: 'pt-inverter', photo: 'inverter.jpg', cat: 'electronics', condition: 'new', price: 42500,
    name: { ar: 'إنفرتر الجرّ (Traction Inverter)', en: 'Traction Inverter' },
    models: ['Tesla Model 3', 'MG4 EV'],
    blurb: { ar: 'إنفرتر قدرة أصلي مع وحدة التبريد، يُركّب ويُعايَر في المركز.', en: 'Genuine power inverter with cooling module, fitted and calibrated at the center.' } },
  { id: 'pt-cable', photo: 'charging-cable.jpg', cat: 'charging', condition: 'new', price: 7900,
    name: { ar: 'كابل شحن Type 2 بقابس CCS2', en: 'Type 2 Charging Cable with CCS2 Plug' },
    models: [], universal: true,
    blurb: { ar: 'كابل شحن 32 أمبير بطول 5 أمتار، يناسب كل الموديلات والمحطات.', en: '32A charging cable, 5 metres — fits every model and station.' } },
  { id: 'pt-brake', photo: 'brake-disc.jpg', cat: 'brakes', condition: 'new', price: 3400,
    name: { ar: 'قرص فرامل مهوّى', en: 'Ventilated Brake Disc' },
    models: ['Tesla Model 3', 'BYD Dolphin'],
    blurb: { ar: 'قرص فرامل أمامي مهوّى، يُباع بالقطعة مع تيل مطابق.', en: 'Front ventilated brake disc, sold per piece with matching pads.' } },
  { id: 'pt-tire', photo: 'tire.png', cat: 'wheels', condition: 'new', price: 11800,
    name: { ar: 'إطار EV على جنط ألوي', en: 'EV Tyre on Alloy Wheel' },
    models: ['MG4 EV', 'BYD Atto 3'],
    blurb: { ar: 'إطار منخفض المقاومة مخصص للسيارات الكهربائية، مركّب على جنط ألوي ومتوازن.', en: 'Low-rolling-resistance EV tyre, mounted on an alloy wheel and balanced.' } },
  { id: 'pt-headlight', photo: 'headlight.jpg', cat: 'lighting', condition: 'used', price: 8600,
    name: { ar: 'فانوس أمامي LED', en: 'LED Headlight Unit' },
    models: ['Tesla Model 3'],
    blurb: { ar: 'فانوس LED بحالة ممتازة، مُختبَر بالكامل قبل العرض.', en: 'LED headlight in excellent condition, fully tested before listing.' } },
  { id: 'pt-shock', photo: 'shock-absorber.webp', cat: 'suspension', condition: 'new', price: 6900,
    name: { ar: 'طقم مساعدين (زوج)', en: 'Shock Absorbers (Pair)' },
    models: ['VW ID.4 Crozz', 'Zeekr 001'],
    blurb: { ar: 'زوج مساعدين غازي بضمان سنة، مع تركيب مجاني في مراكزنا.', en: 'Pair of gas shock absorbers with a one-year warranty and free fitting at our centers.' } },
];

// Sales line for spare-parts enquiries (WhatsApp buttons on the Parts page).
export const PARTS_DESK_PHONE = '+201000000301';

export const GUIDES = [
  { id: 'g1', model: 'Tesla Model 3',
    title: { ar: 'العناية بالبطارية في الصيف', en: 'Battery care in summer' },
    body: { ar: 'اشحن بين 20% و80% للاستخدام اليومي، وتجنب ترك العربية مشحونة 100% تحت الشمس لفترات طويلة، واستخدم الشحن المجدول بالليل.',
            en: 'Charge between 20% and 80% for daily use, avoid leaving the car at 100% under the sun for long periods, and use scheduled night charging.' } },
  { id: 'g2', model: 'All models',
    title: { ar: 'يعني إيه SOH وليه بيهم عند شراء مستعمل؟', en: 'What is SOH and why does it matter when buying used?' },
    body: { ar: 'صحة البطارية SOH هي نسبة سعة البطارية الحالية لأصلها وهي جديدة. فوق 85% ممتاز، 70–84% مقبول والسعر لازم يعكسه، وتحت 70% فكر كويس قبل الشراء.',
            en: 'SOH is the battery\u2019s current capacity as a percentage of when it was new. Above 85% is excellent, 70–84% is acceptable if the price reflects it, and below 70% needs careful thought.' } },
  { id: 'g3', model: 'All models',
    title: { ar: 'الشحن في البيت: اللي محتاج تعرفه', en: 'Home charging: what you need to know' },
    body: { ar: 'شاحن حائطي 7 كيلوواط بيكفي أغلب الاستخدام اليومي، ولازم كهربائي مؤهل يركبه ويفحص لوحة الكهرباء عندك الأول.',
            en: 'A 7 kW wall charger covers most daily use; a qualified electrician must install it and check your panel first.' } },
];

export const FAQS = [
  { q: { ar: 'هل لازم أعمل حساب عشان أحجز تجربة قيادة؟', en: 'Do I need an account to book a test drive?' },
    a: { ar: 'لأ — الحجز كضيف برقم الموبايل بس. الحساب الموثق بيطلب فقط عند البيع أو حجز صيانة متتبعة أو مشاهدة التقارير.',
         en: 'No — guest booking needs only a phone number. A verified account is required only to sell, book a tracked service, or view reports.' } },
  { q: { ar: 'هل الدفع بيتم من خلال الموقع؟', en: 'Is payment made through the site?' },
    a: { ar: 'لأ، شراء العربية بيتم برا الموقع بينك وبين البائع أو الوكيل. الموقع بيربط وبيوثق وبيتابع بس.',
         en: 'No, the car purchase completes offline between you and the seller or dealer. The platform connects, verifies and records.' } },
  { q: { ar: 'إزاي أتابع صيانة عربيتي؟', en: 'How do I track my car service?' },
    a: { ar: 'من صفحة تتبع الصيانة هتشوف شغل عربيتك ماشي في 7 مراحل من الحجز لحد التسليم، وبيوصلك إشعار عند كل مرحلة، وفي الآخر التقرير بيتحفظ في باسبورت العربية.',
         en: 'On the Tracking page your job moves through 7 stages from booking to delivery, you are notified at every stage, and the final report is stored in the car passport.' } },
];

// Seeded partner reviews (dealers + centers). Stars were picked so each
// partner's review average lands close to its headline rating in DEALERS /
// CENTERS above; once the app runs, the displayed rating is COMPUTED from
// the review list (seeded + anything the signed-in user adds), so a new
// review visibly moves the average.
export const SEED_REVIEWS = {
  d1: [
    { id: 'r-d1-1', name: { ar: 'محمود سامح', en: 'Mahmoud Sameh' }, stars: 5, date: '2026-11-02',
      text: { ar: 'تجربة شراء محترمة، السعر كان واضح من الأول والتسليم في معاده.', en: 'A professional buying experience — the price was clear up front and delivery was on time.' } },
    { id: 'r-d1-2', name: { ar: 'هبة عادل', en: 'Heba Adel' }, stars: 5, date: '2026-10-21',
      text: { ar: 'شرحولي كل حاجة عن الشحن والضمان قبل ما أدفع، وخدمة ما بعد البيع سريعة.', en: 'They explained charging and warranty before I paid, and after-sales is fast.' } },
    { id: 'r-d1-3', name: { ar: 'طارق نبيل', en: 'Tarek Nabil' }, stars: 4, date: '2026-09-30',
      text: { ar: 'كويسين جداً، بس تجربة القيادة اتأخرت نص ساعة عن معادها.', en: 'Very good overall, though my test drive started half an hour late.' } },
  ],
  d2: [
    { id: 'r-d2-1', name: { ar: 'شريف وجيه', en: 'Sherif Wagih' }, stars: 5, date: '2026-11-08',
      text: { ar: 'أفضل سعر لقيته للـ Atto 3، والتعامل راقي.', en: 'Best price I found for the Atto 3, and a classy team.' } },
    { id: 'r-d2-2', name: { ar: 'منى الشاذلي', en: 'Mona Elshazly' }, stars: 4, date: '2026-10-12',
      text: { ar: 'المعرض منظم والعربيات معروضة بشحن فعلي، تجربة مريحة.', en: 'An organised showroom with the cars actually charged — a comfortable visit.' } },
    { id: 'r-d2-3', name: { ar: 'عمرو دياب', en: 'Amr Diab' }, stars: 5, date: '2026-09-18',
      text: { ar: 'ساعدوني في اختيار الشاحن المنزلي المناسب وركبوه مع شريكهم.', en: 'They helped me pick the right home charger and installed it with their partner.' } },
  ],
  d3: [
    { id: 'r-d3-1', name: { ar: 'كريم الشناوي', en: 'Karim Elshenawy' }, stars: 4, date: '2026-10-25',
      text: { ar: 'اختيارات كويسة في إسكندرية، والرد على الواتساب سريع.', en: 'Good selection in Alexandria, and WhatsApp replies are quick.' } },
    { id: 'r-d3-2', name: { ar: 'دينا رؤوف', en: 'Dina Raouf' }, stars: 4, date: '2026-09-27',
      text: { ar: 'تعامل محترم، كنت أتمنى مواعيد مسائية أطول.', en: 'Respectful team — I just wish they had longer evening hours.' } },
    { id: 'r-d3-3', name: { ar: 'يوسف حنا', en: 'Youssef Hanna' }, stars: 5, date: '2026-09-05',
      text: { ar: 'اشتروا عربيتي القديمة بسعر عادل وخلصت إجراءات الكهربائية بسرعة.', en: 'They bought my old car at a fair price and finished the EV paperwork fast.' } },
  ],
  c1: [
    { id: 'r-c1-1', name: { ar: 'سارة عادل', en: 'Sara Adel' }, stars: 5, date: '2026-11-05',
      text: { ar: 'التتبع مرحلة بمرحلة ريحني نفسياً، والتقرير في الآخر كان مفصل وواضح.', en: 'Stage-by-stage tracking put my mind at ease, and the final report was detailed and clear.' } },
    { id: 'r-c1-2', name: { ar: 'أحمد الشاذلي', en: 'Ahmed Elshazly' }, stars: 5, date: '2026-10-19',
      text: { ar: 'شخصوا عطل الإنفرتر من أول زيارة، والسعر اتقال قبل الشغل مش بعده.', en: 'They diagnosed the inverter fault on the first visit, and the price was quoted before the work, not after.' } },
    { id: 'r-c1-3', name: { ar: 'ليلى منصور', en: 'Laila Mansour' }, stars: 5, date: '2026-10-02',
      text: { ar: 'أنضف مركز اتعاملت معاه، وبيشرحوا حالة البطارية بالأرقام.', en: 'The cleanest center I have dealt with — they explain battery health with real numbers.' } },
  ],
  c2: [
    { id: 'r-c2-1', name: { ar: 'حسن فاروق', en: 'Hassan Farouk' }, stars: 5, date: '2026-11-01',
      text: { ar: 'غيروا قفل منفذ الشحن في يومين وسلموني تقرير كامل.', en: 'They replaced my charge-port lock in two days and handed me a full report.' } },
    { id: 'r-c2-2', name: { ar: 'رنا سمير', en: 'Rana Samir' }, stars: 4, date: '2026-10-08',
      text: { ar: 'شغل نضيف وأسعار معقولة، الانتظار كان طويل شوية يوم الاستلام.', en: 'Clean work and fair prices; the wait on pick-up day was a bit long.' } },
    { id: 'r-c2-3', name: { ar: 'وليد حمدي', en: 'Walid Hamdy' }, stars: 4, date: '2026-09-11',
      text: { ar: 'فحص SOH دقيق وادوني نسخة من القياس، تجربة ثقة.', en: 'An accurate SOH check, and they gave me a copy of the reading — a trust-building visit.' } },
  ],
  c3: [
    { id: 'r-c3-1', name: { ar: 'إسلام رضوان', en: 'Islam Radwan' }, stars: 4, date: '2026-10-15',
      text: { ar: 'ورشة فاهمة في الكهربائية على غير المتوقع، شغلهم كويس.', en: 'A workshop that genuinely understands EVs — good work.' } },
    { id: 'r-c3-2', name: { ar: 'مريم فؤاد', en: 'Mariam Fouad' }, stars: 5, date: '2026-09-22',
      text: { ar: 'أسعارهم أقل من المراكز الكبيرة والجودة مفيش فرق يذكر.', en: 'Cheaper than the big centers with no noticeable difference in quality.' } },
    { id: 'r-c3-3', name: { ar: 'جورج ميلاد', en: 'George Milad' }, stars: 4, date: '2026-08-29',
      text: { ar: 'اتأخروا يوم في التسليم بس بلغوني من بدري، احترام للعميل.', en: 'Delivery slipped a day but they told me early — they respect the customer.' } },
  ],
};

// Seeded notifications so Sara's bell is not empty on first login — they
// mirror what the event generators in AppContext would have produced for
// her seeded bookings/jobs. Notifications created at runtime are prepended.
export const SEED_NOTIFICATIONS = [
  { id: 'n-seed-1', userId: 'u-sara', type: 'tracking', read: false, at: '2026-11-17 11:40',
    title: { ar: 'تقدمت صيانة عربيتك', en: 'Your service advanced' },
    body: { ar: 'JOB-2001 وصلت لمرحلة «جارٍ التشخيص» في مركز فولت برو.', en: 'JOB-2001 reached the “Diagnosing” stage at VoltPro.' },
    route: { name: 'tracking', params: {} } },
  { id: 'n-seed-2', userId: 'u-sara', type: 'delivered', read: false, at: '2026-11-04 15:45',
    title: { ar: 'تم تسليم عربيتك والتقرير جاهز', en: 'Your car was delivered — report ready' },
    body: { ar: 'JOB-1987 اكتملت في مركز EV Care، وتقرير الخدمة محفوظ في باسبورت الـ MG4.', en: 'JOB-1987 was completed at EV Care, and the service report is saved in your MG4 passport.' },
    route: { name: 'tracking', params: {} } },
  { id: 'n-seed-3', userId: 'u-sara', type: 'booking', read: true, at: '2026-11-16 10:05',
    title: { ar: 'تم تأكيد حجز الصيانة', en: 'Service booking confirmed' },
    body: { ar: 'حجز صيانة الـ Tesla Model 3 اتأكد واتفتح له ملف تتبع JOB-2001.', en: 'Your Tesla Model 3 service booking was confirmed and tracking job JOB-2001 was opened.' },
    route: { name: 'profile', params: {} } },
];

// EV charging stations in Egypt — the dataset behind the Charging page
// (names/operators are the ones commonly seen in Egypt; availability and
// prices are illustrative). Directions links are built from the station
// name + area as a Google Maps search — no invented coordinates.
export const STATIONS = [
  { id: 'st1', name: { ar: 'محطة إنفينيتي — مول مصر', en: 'Infinity Charging — Mall of Egypt' },
    cityKey: 'giza', city: { ar: 'الجيزة', en: 'Giza' }, area: { ar: 'طريق الواحات، 6 أكتوبر', en: 'Wahat Road, 6th of October' },
    operator: 'Infinity', types: ['DC 120 kW', 'AC 22 kW'], plugs: ['CCS2', 'Type 2'], status: 'available', pricePerKwh: 3.5 },
  { id: 'st2', name: { ar: 'محطة شاحن — كايرو فيستيفال سيتي', en: 'Sha7en — Cairo Festival City' },
    cityKey: 'newcairo', city: { ar: 'القاهرة الجديدة', en: 'New Cairo' }, area: { ar: 'التجمع الخامس، الطريق الدائري', en: 'Fifth Settlement, Ring Road' },
    operator: 'Sha7en', types: ['DC 50 kW', 'AC 22 kW'], plugs: ['CCS2', 'CHAdeMO', 'Type 2'], status: 'available', pricePerKwh: 3.2 },
  { id: 'st3', name: { ar: 'محطة ريفولتا — سيتي ستارز', en: 'Revolta — Citystars' },
    cityKey: 'cairo', city: { ar: 'القاهرة', en: 'Cairo' }, area: { ar: 'مدينة نصر، شارع عمر بن الخطاب', en: 'Nasr City, Omar Ibn El-Khattab St.' },
    operator: 'Revolta', types: ['AC 22 kW'], plugs: ['Type 2'], status: 'busy', pricePerKwh: 2.8 },
  { id: 'st4', name: { ar: 'محطة إنفينيتي — أركان بلازا', en: 'Infinity Charging — Arkan Plaza' },
    cityKey: 'giza', city: { ar: 'الجيزة', en: 'Giza' }, area: { ar: 'الشيخ زايد، المحور المركزي', en: 'Sheikh Zayed, Central Axis' },
    operator: 'Infinity', types: ['DC 180 kW', 'DC 50 kW'], plugs: ['CCS2'], status: 'available', pricePerKwh: 3.9 },
  { id: 'st5', name: { ar: 'محطة شاحن — سان ستيفانو', en: 'Sha7en — San Stefano' },
    cityKey: 'alex', city: { ar: 'الإسكندرية', en: 'Alexandria' }, area: { ar: 'سان ستيفانو، طريق الجيش', en: 'San Stefano, El Gaish Road' },
    operator: 'Sha7en', types: ['DC 50 kW'], plugs: ['CCS2', 'CHAdeMO'], status: 'available', pricePerKwh: 3.2 },
  { id: 'st6', name: { ar: 'محطة ريفولتا — كارفور سيتي سنتر', en: 'Revolta — Carrefour City Centre' },
    cityKey: 'alex', city: { ar: 'الإسكندرية', en: 'Alexandria' }, area: { ar: 'محرم بك، مدخل الصحراوي', en: 'Moharam Bek, Desert Road entrance' },
    operator: 'Revolta', types: ['AC 22 kW', 'DC 50 kW'], plugs: ['Type 2', 'CCS2'], status: 'maintenance', pricePerKwh: 3.0 },
  { id: 'st7', name: { ar: 'محطة إنفينيتي — طريق السخنة', en: 'Infinity Charging — Sokhna Road' },
    cityKey: 'sokhna', city: { ar: 'طريق العين السخنة', en: 'Ain Sokhna Road' }, area: { ar: 'استراحة منتصف الطريق، اتجاه السخنة', en: 'Midway rest stop, Sokhna direction' },
    operator: 'Infinity', types: ['DC 120 kW'], plugs: ['CCS2'], status: 'available', pricePerKwh: 4.1 },
  { id: 'st8', name: { ar: 'محطة شاحن — مدينتي', en: 'Sha7en — Madinaty' },
    cityKey: 'newcairo', city: { ar: 'القاهرة الجديدة', en: 'New Cairo' }, area: { ar: 'مدينتي، أوبن آير مول', en: 'Madinaty, Open Air Mall' },
    operator: 'Sha7en', types: ['AC 22 kW', 'DC 50 kW'], plugs: ['Type 2', 'CCS2'], status: 'busy', pricePerKwh: 3.2 },
  { id: 'st9', name: { ar: 'محطة ريفولتا — مول العرب', en: 'Revolta — Mall of Arabia' },
    cityKey: 'giza', city: { ar: 'الجيزة', en: 'Giza' }, area: { ar: '6 أكتوبر، ميدان جهينة', en: '6th of October, Juhayna Square' },
    operator: 'Revolta', types: ['DC 50 kW', 'AC 22 kW'], plugs: ['CCS2', 'Type 2'], status: 'available', pricePerKwh: 3.0 },
  { id: 'st10', name: { ar: 'محطة إنفينيتي — العاصمة الإدارية', en: 'Infinity Charging — New Capital' },
    cityKey: 'capital', city: { ar: 'العاصمة الإدارية', en: 'New Administrative Capital' }, area: { ar: 'الحي الحكومي، موقف السيارات الرئيسي', en: 'Government District, main parking' },
    operator: 'Infinity', types: ['DC 180 kW', 'AC 22 kW'], plugs: ['CCS2', 'Type 2'], status: 'available', pricePerKwh: 3.9 },
  { id: 'st11', name: { ar: 'محطة شاحن — الزمالك', en: 'Sha7en — Zamalek' },
    cityKey: 'cairo', city: { ar: 'القاهرة', en: 'Cairo' }, area: { ar: 'الزمالك، شارع البرازيل', en: 'Zamalek, Brazil Street' },
    operator: 'Sha7en', types: ['AC 22 kW'], plugs: ['Type 2'], status: 'available', pricePerKwh: 2.9 },
  { id: 'st12', name: { ar: 'محطة ريفولتا — الجونة', en: 'Revolta — El Gouna' },
    cityKey: 'gouna', city: { ar: 'الجونة', en: 'El Gouna' }, area: { ar: 'أبو تيج مارينا', en: 'Abu Tig Marina' },
    operator: 'Revolta', types: ['DC 50 kW', 'AC 22 kW'], plugs: ['CCS2', 'Type 2'], status: 'busy', pricePerKwh: 3.4 },
];

export function sohClass(value) {
  if (value >= 85) return 'good';
  if (value >= 70) return 'mid';
  return 'low';
}

export function fmtPrice(n, lang) {
  try {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG').format(n);
  } catch {
    return String(n);
  }
}
