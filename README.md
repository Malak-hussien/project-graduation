# Electric Car Marketplace — React Frontend

واجهة أمامية كاملة بـ **React + Vite** لسوق السيارات الكهربائية (مشروع تخرج — Malak Hussien).
A complete **React + Vite** frontend for the Electric Car Marketplace graduation project.

> الحالة بتتحفظ محلياً في المتصفح (localStorage) من خلال طبقة تخزين آمنة واحدة.
> State persists locally in the browser (localStorage) through a single guarded storage layer.

> **نسخة ويندوز المستقرة (Stable Windows Edition):** هذه النسخة تستخدم **Vite 6** المستقر (المبني على Rollup) بدل Vite 8 / Rolldown، بعد ما تسبب مكوّن Rolldown الأصلي (native binding) في خطأ على ويندوز: `Cannot find native binding … is not a valid Win32 application`. خطوات التشغيل هي نفسها بالظبط: `npm install` ثم `npm run dev` أو `npm run build`.
> **Stable Windows Edition:** This edition uses the stable **Vite 6** (Rollup-based) instead of Vite 8 / Rolldown, whose native binding caused a Windows build error: `Cannot find native binding … is not a valid Win32 application`. Run steps are exactly the same: `npm install`, then `npm run dev` or `npm run build`.

---

## التشغيل / Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

---

## الدخول أولاً / Login first

الموقع كله خلف شاشة دخول. الدخول بالبريد الإلكتروني **أو** رقم الموبايل + كلمة المرور.
The whole site sits behind a login screen. Sign in with email **or** mobile number + password.

### الحسابات الجاهزة — حساب واحد لكل دور / Ready accounts — one per role

كلمة المرور واحدة للكل: **`demo123`**. وتوجد أزرار دخول سريع على شاشة الدخول باسم كل دور وصاحبه.
One shared password: **`demo123`**. The login screen also has one-tap quick sign-in buttons labelled by role + name.

| الدور / Role | الاسم / Name | البريد / Email | كلمة المرور / Password |
|---|---|---|---|
| مشتري / Buyer | Sara Adel — سارة عادل | `sara@demo.com` | `demo123` |
| بائع / Seller | Omar Khalil — عمر خليل | `omar@demo.com` | `demo123` |
| وكيل / Dealer | Ahmed Samy — Nile EV Motors | `dealer@demo.com` | `demo123` |
| مركز صيانة / Maintenance Center | Karim Fouad — VoltPro | `center@demo.com` | `demo123` |
| أدمن / Admin | Malak Hussien — ملك حسين | `admin@demo.com` | `demo123` |

**الدور = الحساب.** مفيش مبدّل أدوار في أي مكان: صلاحياتك هي صلاحيات الحساب اللي دخلت بيه، ولو عايز دور تاني سجّل خروج وادخل بحسابه. شارة الدور (وشارة «حساب موثّق») بتظهر في البروفايل.
**The role IS the account.** There is no role switcher anywhere: your permissions are your signed-in account's permissions, and the only way to act as another role is to sign in with that role's account. The role badge (and a "Verified account" badge) shows on the Profile.

### إنشاء حساب جديد — معالج تحقق من 5 خطوات / Registration — 5-step verification wizard

1. **البيانات الأساسية:** الاسم الكامل + بريد صحيح + رقم موبايل مصري (010/011/012/015) + اختيار الدور — مع رفض فوري للبريد/الموبايل المكرر.
2. **تأكيد الموبايل:** رمز من 4 أرقام بيوصلك في رسالة نصية ظاهرة على الشاشة — الرمز الغلط بيترفض مكانه.
3. **تأكيد البريد الإلكتروني:** رمز ثانٍ من 4 أرقام بنفس الطريقة.
4. **كلمة المرور:** عدّاد قوة مباشر + قائمة قواعد (8+ أحرف، كبير، صغير، رقم، رمز خاص) + تأكيد كلمة المرور.
5. **المراجعة والإنهاء:** ملخص البيانات + الموافقة على الشروط → الحساب بيتنشئ **موثّقاً** وبيسجل دخوله فوراً، وشارة التوثيق بتظهر في بروفايله.

1. **Basics:** full name + valid email + Egyptian mobile (010/011/012/015) + role — duplicate email/phone rejected in place.
2. **Mobile verification:** a 4-digit code shown in an on-screen text message — a wrong code is rejected in place.
3. **Email verification:** a second 4-digit code, same pattern.
4. **Password:** live strength meter + rules checklist (8+ chars, upper, lower, digit, symbol) + confirmation.
5. **Review & finish:** summary + terms agreement → the account is created **verified** and signed in, with the verified badge on its Profile.

---

## إيه اللي جوّه / What's inside

- **الرئيسية / Home** — هيرو بستايل الاستوديو + Showcase للعربيات (وضعا السكة والمدار، بيلف لوحده) + أقسام الماركات والأنواع + نشرة بريدية.
  Studio-style hero + car Showcase (rail & orbit modes, auto-rotating) + brand/type sections + newsletter.
- **الكتالوج / Catalog** — كروت بصور حقيقية على طراز Sylndr: صورة كبيرة، شارة حالة (جديدة/مستعملة)، سطر مواصفات منقّط، سعر + قسط شهري تقديري (السعر ÷ 49). فلاتر (ماركة/حالة/سعر/قسط/مدى) + بحث + حفظ بحث مع تنبيه عند نزول عربية مطابقة + زرار Shuffle + ترتيب.
  Sylndr-style real-photo cards, filters, saved searches with match alerts, shuffle, sorting.
- **تفاصيل العربية / Car detail** — صفحة منتج واحدة: صورة كبيرة + شبكة مواصفات + صندوق SOH + جواز العربية (EV Passport) + شركاء البيع والصيانة + أزرار واتساب.
- **المقارنة / Compare** — لحد 3 عربيات جنب بعض.
- **قطع الغيار / Spare Parts** — كتالوج قطع بصور حقيقية: حزمة بطارية، وحدة قيادة، إنفرتر، كابل شحن، قرص فرامل، إطار على جنط، فانوس LED، طقم مساعدين. كل قطعة بسعرها والموديلات اللي تناسبها — ولو عندك عربية منهم بيقولك «تناسب عربيتك». فلترة بالفئة + بحث + استفسار واتساب.
  A real-photo parts catalog (battery pack, drive unit, inverter, charging cable, brake disc, tyre on alloy wheel, LED headlight, shock absorbers) with prices, compatible models, a "fits your car" line for owners, category filters, search and WhatsApp enquiries.
- **الشركاء / Partners** — وكلاء ومراكز صيانة بتقييمات محسوبة من المراجعات فعلياً + صفحة لكل شريك فيها مراجعات وإضافة مراجعة.
- **الحجز / Booking** — تجربة قيادة أو صيانة، واختيار القطعة المطلوب فحصها من داخل نموذج حجز الصيانة نفسه.
- **تتبع الصيانة / Tracking** — خط زمني 7 مراحل + حالة «في انتظار قطع» + بوابة موافقة المالك على الشغل الإضافي بتكلفته (FR-BKG-08) + تقرير خدمة قابل للطباعة عند التسليم.
  7-stage timeline, waiting-for-parts state, the owner's extra-work cost-approval gate, printable service report on delivery.
- **بيع عربيتك / Sell** — نموذج متعدد الخطوات بتسعير ذكي مدمج (نطاق سعر معلل) — بيظهر لحسابات البائع والوكيل بس.
  Multi-step sell form with the explainable smart price estimate — offered to seller/dealer accounts only.
- **محطات الشحن / Charging** — محطات مصر (Infinity / Revolta / Sha7en) بفلترة مدينة ونوع شاحن + اتجاهات خرائط جوجل.
- **حاسبة التوفير / Calculator** — مقارنة تكلفة التشغيل كهرباء × بنزين + أدلة وأسئلة شائعة.
- **الإشعارات / Notifications** — مركز إشعارات لكل حساب (حجوزات، مراحل تتبع، موافقات شغل إضافي، قرارات إعلانات، تنبيهات بحث محفوظ).
- **المساعد الذكي / AI assistant** — شات بوت قواعدي بيجاوب وينقّل داخل الموقع. لوحة الشات بعرض يلائم الشاشة دائماً (بحد أقصى 400px) وزر الإرسال ظاهر بالكامل في العربي والإنجليزي، وفيها زرار تكبير بيحوّلها للوحة كبيرة في المنتصف على الشاشات الواسعة أو شاشة شبه كاملة على الموبايل. / Rule-based chatbot that answers and navigates the site. The chat panel always fits the viewport (max 400px) with the send button fully visible in Arabic and English, and an expand button toggles it to a large centred panel on desktop or a near-full-screen sheet on mobile.
- **البروفايل / Profile** — بيانات الحساب وشاراته + عربياتي وجوازها + حجوزاتي + إعلاناتي + بحوثي المحفوظة + الإعدادات.
- **المفضلة / Favourites** — متزامنة مع أزرار القلب في الكروت.

### أدوات كل دور — في مكانها الطبيعي، من غير لوحات تحكم / Role tools — inline, no dashboards

- **الأدمن / Admin:** زرار **«وضع التحرير»** في الهيدر (لحساب الأدمن بس). لما يشتغل: حقول تعديل الاسم والسعر على كروت العربيات وصفحة التفاصيل وبيانات الشركاء، وأزرار حذف — وكل حذف بيعدي على نافذة تأكيد («هل أنت متأكد؟» + اسم العنصر) قبل ما يتنفذ. وطابور موافقة الإعلانات موجود في بروفايل الأدمن («طلبات الموافقة») — القبول فوري والرفض بنافذة تأكيد.
  An **Edit mode** toggle in the header (admin account only). When ON: inline name/price editing on car cards, the detail page and partner entries, plus delete buttons — every deletion passes a confirmation modal first. The listing-approval queue lives in the admin's Profile; rejection is also confirmed.
- **مركز الصيانة / Center:** أدواته في صفحة التتبع نفسها: تقديم المرحلة، «في انتظار قطع»، وطلب شغل إضافي.
  Its tools live on the Tracking page: advance stage, waiting-for-parts, extra-work requests.
- **الوكيل / Dealer:** تأكيد طلبات تجربة القيادة من قسم «طلبات تجربة القيادة الواردة» في بروفايله.
  Test-drive lead confirmation lives in a "My leads" section in the dealer's Profile.
- **البائع / Seller:** إدارة إعلاناته من بروفايله — الحالة ظاهرة، والحذف بنافذة تأكيد.
  Listing management in the seller's Profile — status shown, deletion confirmed.

## تقني / Technical

- **الأمان/البيانات:** كل قراءة وكتابة لـ localStorage بتعدي على `src/lib/storage.js` بس (قراءات غير محروسة سببت شاشة فاضية قبل كده على بعض الموبايلات).
  All localStorage access goes through `src/lib/storage.js` only.
- **الحالة المركزية:** `src/context/AppContext.jsx` — الجلسة، الصلاحيات المشتقة من دور الحساب، الحجوزات، الشغل، الإعلانات، الإشعارات، وطبقات تعديلات/حذف الأدمن.
  Central state in `src/context/AppContext.jsx` — session, account-role permissions, bookings, jobs, listings, notifications, and the admin edit/delete overlays.
- **ثنائي اللغة** عربي (RTL) / إنجليزي (LTR) + وضع غامق/فاتح.
  Bilingual Arabic (RTL) / English (LTR) + dark/light themes.
