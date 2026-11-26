import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CARS, DEALERS, CENTERS, SEED_JOBS, DEMO_USERS, SEED_REVIEWS, SEED_NOTIFICATIONS, STAGES } from '../data/seed';
import { STR } from '../i18n/dict';
import store from '../lib/storage';
import { filterCars } from '../lib/filterCars';

// ─────────────────────────────────────────────────────────────────────────────
// Central app state. A production app would split this into API calls +
// a query cache; here one context keeps the data flow simple: state lives
// here, pages read it, actions (bookings, stage advances, listings) update
// it, and the pieces the user owns are persisted through the GUARDED store
// helper.
//
// Notifications are generated HERE, at the same place the events happen
// (booking created, stage advanced, listing decided, extra-work gate,
// saved-search match), so every flow that changes state also tells the
// affected user — the bell in the header just renders this list.
// ─────────────────────────────────────────────────────────────────────────────

const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

let refCounter = 1004; // next booking reference number
let idCounter = 0;
const nextId = (p) => `${p}-${Date.now()}-${(idCounter += 1)}`;
const nowStr = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => store.get('ev-lang', 'ar'));
  const [theme, setTheme] = useState(() => store.get('ev-theme', 'dark'));
  const [route, setRoute] = useState({ name: 'home', params: {} });
  // Navigation history for the global Back button: a stack of previously
  // visited route entries (page + params). In-memory only (React state) —
  // a refresh starts fresh at Home, like the route itself.
  const [history, setHistory] = useState([]);
  const [compare, setCompare] = useState(() => store.get('ev-compare', []));
  const [favs, setFavs] = useState(() => store.get('ev-favs', []));
  const [bookings, setBookings] = useState(() => store.get('ev-bookings', []));
  const [jobs, setJobs] = useState(() => store.get('ev-jobs', SEED_JOBS));
  const [myListings, setMyListings] = useState(() => store.get('ev-my-listings', []));
  const [notifications, setNotifications] = useState(() => store.get('ev-notifications', SEED_NOTIFICATIONS));
  const [reviews, setReviews] = useState(() => store.get('ev-reviews', SEED_REVIEWS));
  const [savedSearches, setSavedSearches] = useState(() => store.get('ev-saved-searches', []));
  const [toast, setToast] = useState(null);
  // Auth: the app is login-gated — `user` is the session, restored from the
  // GUARDED store (key 'ev-user') so a refresh keeps you signed in, and it
  // is removed again on logout. Registered accounts persist in 'ev-accounts'.
  const [user, setUser] = useState(() => store.get('ev-user', null));
  // THE ROLE IS THE ACCOUNT'S ROLE — full stop. There is no role switcher
  // or lens anywhere in the app: permissions derive from the signed-in
  // account (user.role), and the only way to act as another role is to
  // sign in with an account of that role.
  const role = user ? user.role : null;
  // Admin edit mode: toggled from the header by admin accounts only. While
  // ON, edit fields and delete buttons appear on cars and partners.
  const [editMode, setEditMode] = useState(false);
  // Admin edits / deletions of the seed catalog and partner directory are
  // stored as overlays (edits map + deleted-id lists) via the guarded store.
  const [carEdits, setCarEdits] = useState(() => store.get('ev-car-edits', {}));
  const [deletedCars, setDeletedCars] = useState(() => store.get('ev-deleted-cars', []));
  const [partnerEdits, setPartnerEdits] = useState(() => store.get('ev-partner-edits', {}));
  const [deletedPartners, setDeletedPartners] = useState(() => store.get('ev-deleted-partners', []));
  // Confirmation dialog plumbing: any component can ask for a destructive
  // action to be confirmed; the Shell renders the modal (ConfirmModal).
  const [confirmReq, setConfirmReq] = useState(null);
  const [accounts, setAccounts] = useState(() => store.get('ev-accounts', []));
  const [chatSignal, setChatSignal] = useState(0);
  const [notifSignal, setNotifSignal] = useState(0);

  // Language + direction: Arabic is RTL, English is LTR (FR-LNG-01).
  useEffect(() => {
    store.set('ev-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    store.set('ev-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => { store.set('ev-compare', compare); }, [compare]);
  useEffect(() => { store.set('ev-favs', favs); }, [favs]);
  useEffect(() => { store.set('ev-bookings', bookings); }, [bookings]);
  useEffect(() => { store.set('ev-jobs', jobs); }, [jobs]);
  useEffect(() => { store.set('ev-my-listings', myListings); }, [myListings]);
  useEffect(() => { store.set('ev-notifications', notifications); }, [notifications]);
  useEffect(() => { store.set('ev-reviews', reviews); }, [reviews]);
  useEffect(() => { store.set('ev-saved-searches', savedSearches); }, [savedSearches]);
  useEffect(() => { store.set('ev-accounts', accounts); }, [accounts]);
  useEffect(() => { store.set('ev-car-edits', carEdits); }, [carEdits]);
  useEffect(() => { store.set('ev-deleted-cars', deletedCars); }, [deletedCars]);
  useEffect(() => { store.set('ev-partner-edits', partnerEdits); }, [partnerEdits]);
  useEffect(() => { store.set('ev-deleted-partners', deletedPartners); }, [deletedPartners]);
  useEffect(() => {
    if (user) store.set('ev-user', user);
    else store.remove('ev-user');
  }, [user]);

  const t = (key) => (STR[lang] && STR[lang][key]) || STR.en[key] || key;
  const L = (obj) => (obj && (obj[lang] || obj.en)) || '';

  // ── Navigation ────────────────────────────────────────────────────────────
  // Two flavours, one rule:
  //  • go()    — DRILL-IN navigation (car/partner cards, detail CTAs,
  //              notification clicks, profile shortcuts,
  //              success screens): PUSHES the current route onto the history
  //              stack, so the global Back button returns here.
  //  • goTab() — TAB navigation (header nav, brand logo, bottom nav, header
  //              chips, footer links): RESETS the stack — the destination
  //              becomes the new root, like switching tabs in a native app,
  //              and shows no Back button.
  // Login and logout also reset the stack: a fresh session starts at Home
  // with empty history.
  const HISTORY_CAP = 50;
  const sameRoute = (a, b) => a.name === b.name
    && JSON.stringify(a.params || {}) === JSON.stringify(b.params || {});
  function scrollTop() { try { window.scrollTo({ top: 0 }); } catch { /* noop */ } }

  function go(name, params = {}) {
    const next = { name, params };
    if (!sameRoute(route, next)) {
      setHistory((h) => [...h.slice(-(HISTORY_CAP - 1)), route]);
    }
    setRoute(next);
    scrollTop();
  }

  function goTab(name, params = {}) {
    setHistory([]);
    setRoute({ name, params });
    scrollTop();
  }

  const canGoBack = history.length > 0;

  function goBack() {
    const prev = history[history.length - 1];
    if (prev) {
      setHistory(history.slice(0, -1));
      setRoute(prev); // restores the entry WITH its params (car id, preset…)
    } else {
      setRoute({ name: 'home', params: {} }); // empty stack → Home fallback
    }
    scrollTop();
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function toggleCompare(id) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) { showToast(lang === 'ar' ? 'المقارنة بحد أقصى 3 عربيات' : 'Compare holds at most 3 cars'); return prev; }
      return [...prev, id];
    });
  }

  function toggleFav(id) {
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function clearFavs() { setFavs([]); }

  // ── Notifications ─────────────────────────────────────────────────────────
  // One generator used by every event below. Notifications are addressed to
  // an account id (userId); the header bell shows the current user's slice.
  function notify({ userId, type, title, body, route: r }) {
    if (!userId) return;
    const n = { id: nextId('n'), userId, type, title, body, route: r || null, read: false, at: nowStr() };
    setNotifications((prev) => [n, ...prev]);
  }

  const myNotifications = useMemo(
    () => (user ? notifications.filter((n) => n.userId === user.id || n.userId === 'all') : []),
    [notifications, user],
  );
  const unreadCount = myNotifications.filter((n) => !n.read).length;

  function markRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }
  function markAllRead() {
    if (!user) return;
    setNotifications((prev) => prev.map((n) => (n.userId === user.id || n.userId === 'all' ? { ...n, read: true } : n)));
  }
  function openNotifications() { setNotifSignal((s) => s + 1); }

  // Who owns a car (for addressing tracking notifications) — the ready accounts
  // carry ownedCarIds; registered accounts are checked too.
  function ownerOf(carId) {
    return [...DEMO_USERS, ...accounts].find((a) => (a.ownedCarIds || []).includes(carId)) || null;
  }

  // ── Auth actions ──────────────────────────────────────────────────────────
  // Accounts = the seeded DEMO_USERS plus anything registered in this
  // browser. The session object deliberately excludes the password.
  function findAccount(identifier) {
    const idf = String(identifier || '').trim().toLowerCase();
    if (!idf) return null;
    return [...DEMO_USERS, ...accounts].find(
      (a) => a.email.toLowerCase() === idf || a.phone === idf,
    ) || null;
  }

  function startSession(acct) {
    const session = {
      id: acct.id, name: acct.name, email: acct.email, phone: acct.phone,
      role: acct.role, roles: acct.roles || [acct.role],
      memberSince: acct.memberSince, ownedCarIds: acct.ownedCarIds || [],
      verified: !!acct.verified,
    };
    setUser(session);
    setEditMode(false);
    goTab('home'); // fresh session: Home is the root, history cleared
    return session;
  }

  function login(identifier, password) {
    const acct = findAccount(identifier);
    if (!acct || acct.password !== password) return false;
    startSession(acct);
    return true;
  }

  function loginDemo(roleWanted) {
    const acct = DEMO_USERS.find((a) => a.role === roleWanted);
    if (acct) startSession(acct);
    return !!acct;
  }

  // Duplicate check used by the registration wizard's first step (and by
  // register itself): an email or a phone number belongs to one account.
  function isTaken(email, phone) {
    const e = String(email || '').trim().toLowerCase();
    const ph = String(phone || '').trim();
    return [...DEMO_USERS, ...accounts].some(
      (a) => (e && a.email.toLowerCase() === e) || (ph && a.phone === ph),
    );
  }

  function register(data) {
    const email = String(data.email || '').trim().toLowerCase();
    const phone = String(data.phone || '').trim();
    if (isTaken(email, phone)) return { ok: false, reason: 'dup' };
    const acct = {
      id: `u-${Date.now()}`, name: data.name, email, phone,
      password: data.password, role: data.role, roles: [data.role],
      memberSince: nowStr().slice(0, 10), ownedCarIds: [],
      verified: !!data.verified,
    };
    setAccounts((prev) => [...prev, acct]);
    startSession(acct);
    return { ok: true };
  }

  function logout() {
    setUser(null); // the effect above removes 'ev-user' from storage
    setEditMode(false);
    setHistory([]); // navigation history belongs to the session — clear it
    setRoute({ name: 'home', params: {} });
    scrollTop();
  }

  function openChat() { setChatSignal((s) => s + 1); }

  // Bookings (FR-BKG-01/02). Returns the booking with its reference.
  // Duplicate protection on the client: identical payload submitted twice in
  // a row returns the SAME reference instead of creating a second booking.
  function addBooking(data) {
    const last = bookings[0];
    const signature = JSON.stringify([data.type, data.phone, data.carId, data.partnerId, data.time]);
    if (last && last.signature === signature) return last;
    refCounter += 1;
    const ref = data.type === 'test' ? `EV-TD-${refCounter}` : `EV-SV-${refCounter}`;
    const booking = { id: ref, ref, signature, status: 'new', createdAt: '2026-11-19', ...data };
    setBookings((prev) => [booking, ...prev]);
    if (user) {
      notify({
        userId: user.id, type: 'booking', route: { name: 'profile', params: {} },
        title: data.type === 'test'
          ? { ar: 'تم استلام حجز تجربة القيادة', en: 'Test-drive booking received' }
          : { ar: 'تم استلام حجز الصيانة', en: 'Service booking received' },
        body: {
          ar: `رقمك المرجعي ${ref} — الحجز اتسجل وهيتم تأكيده من الشريك، وتقدر تتابع من بروفايلك.`,
          en: `Your reference is ${ref} — the booking is recorded and will be confirmed by the partner; follow it from your profile.`,
        },
      });
    }
    return booking;
  }

  // Center advances a tracking job by exactly ONE stage (FR-TRK-02/03) —
  // the state machine here refuses to skip or go backwards. PERMISSION:
  // only a CENTER account may move a job — the guard lives here (not
  // just in the button) so no other role can change job state.
  function advanceJob(jobId) {
    if (role !== 'center') return;
    const job = jobs.find((j) => j.id === jobId);
    if (!job || job.stage >= 6) return;
    const next = job.stage + 1;
    setJobs((prev) => prev.map((j) => {
      if (j.id !== jobId || j.stage >= 6) return j;
      const done = { ...j, stage: next, subStatus: null, history: [...j.history, { stage: next, at: '2026-11-19 12:00' }] };
      if (next === 6 && !done.report) {
        done.report = {
          work: { ar: 'صيانة مكتملة حسب طلب الصيانة المسجل، مع اختبار قيادة وفحص نهائي.', en: 'Service completed per the recorded service request, with a road test and final check.' },
          parts: { ar: 'حسب الحاجة', en: 'As required' }, cost: 2500, nextService: '2027-05-19',
        };
      }
      return done;
    }));
    const owner = ownerOf(job.carId);
    if (owner) {
      notify({
        userId: owner.id, type: next === 6 ? 'delivered' : 'tracking', route: { name: 'tracking', params: {} },
        title: next === 6
          ? { ar: 'تم تسليم عربيتك — التقرير جاهز', en: 'Your car was delivered — report ready' }
          : { ar: 'تقدمت صيانة عربيتك', en: 'Your service advanced' },
        body: {
          ar: `${jobId} وصلت لمرحلة «${STAGES[next].ar}».`,
          en: `${jobId} reached the “${STAGES[next].en}” stage.`,
        },
      });
    }
  }

  function setJobWaiting(jobId, waiting) {
    if (role !== 'center') return; // PERMISSION: center account role only
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, subStatus: waiting ? 'parts' : null } : j)));
    if (waiting) {
      const job = jobs.find((j) => j.id === jobId);
      const owner = job && ownerOf(job.carId);
      if (owner) {
        notify({
          userId: owner.id, type: 'waiting', route: { name: 'tracking', params: {} },
          title: { ar: 'صيانتك في انتظار قطع غيار', en: 'Your service is waiting for parts' },
          body: {
            ar: `${jobId} متوقفة مؤقتاً لحد ما توصل قطع الغيار — هنبلغك أول ما الشغل يكمل.`,
            en: `${jobId} is paused until the parts arrive — we will tell you as soon as work resumes.`,
          },
        });
      }
    }
  }

  // ── Extra-work cost-approval gate (FR-BKG-08) ─────────────────────────────
  // The center discovers extra work mid-service and requests approval with
  // a description + cost; the OWNER approves or rejects on the Tracking
  // page. Both sides get a notification at each step.
  function requestExtraWork(jobId, { desc, cost }) {
    if (role !== 'center') return; // PERMISSION: only a center account asks for extra work
    setJobs((prev) => prev.map((j) => (j.id === jobId
      ? { ...j, extraWork: { desc, cost: Number(cost) || 0, status: 'pending' } }
      : j)));
    const job = jobs.find((j) => j.id === jobId);
    const owner = job && ownerOf(job.carId);
    if (owner) {
      notify({
        userId: owner.id, type: 'approval', route: { name: 'tracking', params: {} },
        title: { ar: 'مطلوب موافقتك على شغل إضافي', en: 'Your approval is needed for extra work' },
        body: {
          ar: `${jobId}: ${desc} — التكلفة التقديرية ${Number(cost) || 0} جنيه. وافق أو ارفض من صفحة التتبع.`,
          en: `${jobId}: ${desc} — estimated cost EGP ${Number(cost) || 0}. Approve or reject from the Tracking page.`,
        },
      });
    }
  }

  function decideExtraWork(jobId, approved) {
    // PERMISSION: the OWNER side decides — the account must be an owner
    // account (buyer/seller) AND the job's car must belong to it. Center,
    // admin and dealer accounts can watch the gate, never decide it.
    const job = jobs.find((j) => j.id === jobId);
    if (!job || !job.extraWork) return;
    if (role !== 'buyer' && role !== 'seller') return;
    if (!user || !(user.ownedCarIds || []).includes(job.carId)) return;
    setJobs((prev) => prev.map((j) => (j.id === jobId && j.extraWork
      ? { ...j, extraWork: { ...j.extraWork, status: approved ? 'approved' : 'rejected' } }
      : j)));
    notify({
      userId: 'u-center', type: 'approval', route: { name: 'tracking', params: {} },
      title: approved
        ? { ar: 'المالك وافق على الشغل الإضافي', en: 'The owner approved the extra work' }
        : { ar: 'المالك رفض الشغل الإضافي', en: 'The owner rejected the extra work' },
      body: {
        ar: `${jobId}: قرار المالك اتسجل — ${approved ? 'كمل الشغل الإضافي.' : 'الشغل الإضافي مش هيتنفذ.'}`,
        en: `${jobId}: the owner's decision is recorded — ${approved ? 'proceed with the extra work.' : 'the extra work will not be done.'}`,
      },
    });
  }

  // ── Listings ──────────────────────────────────────────────────────────────
  function submitListing(listing) {
    // PERMISSION: only seller/dealer ACCOUNTS may publish a listing.
    if (role !== 'seller' && role !== 'dealer') return false;
    setMyListings((prev) => [{ ...listing, ownerId: user ? user.id : null }, ...prev]);
    if (user) {
      notify({
        userId: user.id, type: 'listing', route: { name: 'profile', params: {} },
        title: { ar: 'إعلانك اتستلم وقيد المراجعة', en: 'Your listing was received and is in review' },
        body: {
          ar: `${listing.name} — هيظهر في الكتالوج أول ما الأدمن يوافق عليه.`,
          en: `${listing.name} — it will appear in the catalog as soon as the admin approves it.`,
        },
      });
    }
    return true;
  }

  function approveListing(id) {
    if (role !== 'admin') return; // PERMISSION: admin account role only
    const listing = myListings.find((l) => l.id === id);
    setMyListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: 'live' } : l)));
    if (user && listing) {
      notify({
        userId: listing.ownerId || user.id, type: 'listing', route: { name: 'catalog', params: {} },
        title: { ar: 'إعلانك اتنشر', en: 'Your listing is live' },
        body: { ar: `${listing.name} بقى ظاهر دلوقتي في الكتالوج لكل المشترين.`, en: `${listing.name} is now visible in the catalog to all buyers.` },
      });
    }
  }
  function rejectListing(id) {
    if (role !== 'admin') return; // PERMISSION: admin account role only
    const listing = myListings.find((l) => l.id === id);
    setMyListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: 'rejected' } : l)));
    if (user && listing) {
      notify({
        userId: listing.ownerId || user.id, type: 'listing', route: { name: 'profile', params: {} },
        title: { ar: 'إعلانك اترفض', en: 'Your listing was rejected' },
        body: { ar: `${listing.name} — راجع البيانات (خصوصاً رقم الشاسيه وصحة البطارية) وجرّب تاني.`, en: `${listing.name} — review the details (especially the VIN and battery health) and try again.` },
      });
    }
  }

  // Delete a listing. PERMISSION: the listing's owner, or an admin.
  function deleteListing(id) {
    if (!user) return;
    const listing = myListings.find((l) => l.id === id);
    if (!listing) return;
    if (role !== 'admin' && listing.ownerId && listing.ownerId !== user.id) return;
    setMyListings((prev) => prev.filter((l) => l.id !== id));
  }

  // ── Reviews & ratings ─────────────────────────────────────────────────────
  // The displayed partner rating is COMPUTED from the review list (seeded +
  // user-added), so adding a review visibly updates the average everywhere.
  function ratingOf(partner) {
    const list = reviews[partner.id] || [];
    if (!list.length) return { avg: partner.rating, count: 0 };
    const avg = list.reduce((s, r) => s + r.stars, 0) / list.length;
    return { avg: Math.round(avg * 10) / 10, count: list.length };
  }

  function addReview(partnerId, { stars, text }) {
    if (!user) return;
    const review = {
      id: nextId('r'), name: user.name, stars: Number(stars) || 5,
      text: { ar: text, en: text }, date: nowStr().slice(0, 10), mine: true,
    };
    setReviews((prev) => ({ ...prev, [partnerId]: [review, ...(prev[partnerId] || [])] }));
  }

  // ── Saved searches + alerts ───────────────────────────────────────────────
  function saveSearch(criteria) {
    if (!user) return null;
    const s = {
      id: nextId('ss'), userId: user.id, criteria,
      lastCount: filterCars(allCars, criteria).length, createdAt: nowStr().slice(0, 10),
    };
    setSavedSearches((prev) => [s, ...prev]);
    return s;
  }
  function deleteSearch(id) {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
  }
  const mySearches = useMemo(
    () => (user ? savedSearches.filter((s) => s.userId === user.id) : []),
    [savedSearches, user],
  );

  const allCars = useMemo(() => {
    const seed = CARS
      .filter((c) => !deletedCars.includes(c.id))
      .map((c) => (carEdits[c.id] ? { ...c, ...carEdits[c.id] } : c));
    const mine = myListings
      .filter((l) => l.status === 'live')
      .map((l) => ({ ...l, condition: 'used', isMine: true }));
    return [...seed, ...mine];
  }, [myListings, carEdits, deletedCars]);

  // Partner directory with the admin overlays applied (edits + deletions).
  const partners = useMemo(() => {
    const all = [
      ...DEALERS.map((d) => ({ ...d, type: 'dealer' })),
      ...CENTERS.map((c) => ({ ...c, type: 'center' })),
    ];
    return all
      .filter((p) => !deletedPartners.includes(p.id))
      .map((p) => {
        const e = partnerEdits[p.id];
        return e ? { ...p, ...e, name: { ...p.name, ...(e.name || {}) }, city: { ...p.city, ...(e.city || {}) } } : p;
      });
  }, [partnerEdits, deletedPartners]);

  // Saved-search alerts: whenever the catalog changes (e.g. a listing is
  // approved) or the app loads, recompute each of the current user's saved
  // searches; if the match count GREW past the stored baseline, notify once
  // and move the baseline up — so the same cars never notify twice.
  useEffect(() => {
    if (!user) return;
    const grown = mySearches
      .map((s) => ({ s, count: filterCars(allCars, s.criteria).length }))
      .filter(({ s, count }) => count > s.lastCount);
    if (!grown.length) return;
    grown.forEach(({ s, count }) => {
      notify({
        userId: user.id, type: 'search', route: { name: 'catalog', params: {} },
        title: { ar: 'عربيات جديدة مطابقة لبحثك المحفوظ', en: 'New cars match your saved search' },
        body: {
          ar: `بقى في ${count} عربية مطابقة لمعاييرك (كانوا ${s.lastCount}) — شوفهم في الكتالوج.`,
          en: `${count} cars now match your criteria (was ${s.lastCount}) — see them in the catalog.`,
        },
      });
    });
    const ids = new Map(grown.map(({ s, count }) => [s.id, count]));
    setSavedSearches((prev) => prev.map((s) => (ids.has(s.id) ? { ...s, lastCount: ids.get(s.id) } : s)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, allCars, mySearches]);

  // ── Admin edit mode: inline editing + confirmed deletions ────────────────
  // The toggle lives in the header and renders for admin accounts only;
  // these handlers ALSO refuse for any other account role.
  function toggleEditMode() {
    if (role !== 'admin') return;
    setEditMode((v) => !v);
  }

  function updateCar(id, patch) {
    if (role !== 'admin') return;
    if (myListings.some((l) => l.id === id)) {
      setMyListings((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    } else {
      setCarEdits((prev) => ({ ...prev, [id]: { ...(prev[id] || {}), ...patch } }));
    }
  }

  function deleteCar(id) {
    if (role !== 'admin') return;
    if (myListings.some((l) => l.id === id)) {
      setMyListings((prev) => prev.filter((l) => l.id !== id));
    } else {
      setDeletedCars((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    setFavs((prev) => prev.filter((x) => x !== id));
    setCompare((prev) => prev.filter((x) => x !== id));
  }

  function updatePartner(id, patch) {
    if (role !== 'admin') return;
    setPartnerEdits((prev) => {
      const cur = prev[id] || {};
      const merged = { ...cur, ...patch };
      if (patch.name) merged.name = { ...(cur.name || {}), ...patch.name };
      return { ...prev, [id]: merged };
    });
  }

  function deletePartner(id) {
    if (role !== 'admin') return;
    setDeletedPartners((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  // Confirmation dialog: askConfirm({ title, body, confirmLabel, onConfirm })
  // — the Shell renders ConfirmModal; nothing destructive runs unconfirmed.
  function askConfirm(req) { setConfirmReq(req); }
  function resolveConfirm(ok) {
    const req = confirmReq;
    setConfirmReq(null);
    if (ok && req && typeof req.onConfirm === 'function') req.onConfirm();
  }

  // Dealer confirms a test-drive lead (new → contacted). PERMISSION:
  // Dealer accounts only; lives here so the status can't be flipped
  // by another account.
  function confirmBooking(id) {
    if (role !== 'dealer') return;
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'contacted' } : b)));
  }

  // ── Permissions ───────────────────────────────────────────────────────────
  // `role` IS the signed-in account's role (user.role) — there is no other
  // source. EVERY permission in the app derives from this one object, and
  // the state-changing handlers above ALSO check it, so an account that
  // shouldn't act can't — even if a button leaked into its UI. Pages read
  // `can.*` to show/hide controls.
  const can = {
    isBuyer: role === 'buyer',
    isSeller: role === 'seller',
    isDealer: role === 'dealer',
    isCenter: role === 'center',
    isAdmin: role === 'admin',
    manageJobs: role === 'center',                    // advance stage, waiting-for-parts, request extra work
    approveListings: role === 'admin',                 // listing approve/reject queue
    sell: role === 'seller' || role === 'dealer',      // publish a listing
    ownJobs: role === 'buyer' || role === 'seller',    // owner side of the extra-work gate
    confirmLeads: role === 'dealer',                   // confirm test-drive leads
  };

  const value = {
    lang, setLang, theme, setTheme, route, go, goTab, goBack, canGoBack, t, L,
    cars: allCars, compare, toggleCompare, favs, toggleFav,
    bookings, addBooking, jobs, advanceJob, setJobWaiting,
    myListings, setMyListings, submitListing, approveListing, rejectListing, deleteListing,
    role, can, confirmBooking, toast, showToast,
    user, login, loginDemo, register, logout, isTaken,
    partners, editMode, toggleEditMode, updateCar, deleteCar, updatePartner, deletePartner,
    confirmReq, askConfirm, resolveConfirm,
    clearFavs, chatSignal, openChat,
    notifications: myNotifications, unreadCount, markRead, markAllRead,
    notifSignal, openNotifications,
    requestExtraWork, decideExtraWork,
    reviews, ratingOf, addReview,
    savedSearches: mySearches, saveSearch, deleteSearch,
  };

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export default AppProvider;
