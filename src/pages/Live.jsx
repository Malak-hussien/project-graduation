import { useApp } from '../context/AppContext';
import Reveal from '../components/Reveal';

// "What's Live" — an honest showcase page: every card here is a feature that
// actually works in THIS build, grouped the way the project documents group
// them, each with a green Live chip and a button that takes you straight to
// the feature (two cards are actions instead: they flip language / theme in
// place, and the chatbot card opens the assistant panel).
export default function Live() {
  const { t, go, openChat, openNotifications, lang, setLang, theme, setTheme, cars } = useApp();
  const firstCar = cars[0];

  const groups = [
    {
      title: t('liveG1'),
      items: [
        { icon: '▦', title: t('catalog'), desc: t('liveD1'), act: () => go('catalog') },
        { icon: '⇄', title: t('compare'), desc: t('liveD2'), act: () => go('detail', { id: firstCar?.id }) },
        { icon: '🔋', title: t('liveT3'), desc: t('liveD3'), act: () => go('catalog', { cond: 'used' }) },
        { icon: '⬡', title: t('estimate'), desc: t('liveD4'), act: () => go('sell') },
        { icon: '＋', title: t('sell'), desc: t('liveD5'), act: () => go('sell') },
        { icon: '♥', title: t('favorites'), desc: t('liveD6'), act: () => go('favorites') },
      ],
    },
    {
      title: t('liveG2'),
      items: [
        { icon: '◎', title: t('partners'), desc: t('liveD7'), act: () => go('partners') },
        { icon: '✓', title: t('bookTest'), desc: t('liveD8'), act: () => go('booking', { type: 'test', carId: firstCar?.id }) },
        { icon: '⚙', title: t('bookService'), desc: t('liveD9'), act: () => go('booking', { type: 'service', carId: firstCar?.id }) },
        { icon: '◔', title: t('tracking'), desc: t('liveD10'), act: () => go('tracking') },
        { icon: '🧾', title: t('passport'), desc: t('liveD11'), act: () => go('profile') },
        { icon: '🔔', title: t('notifications'), desc: t('liveD20'), act: () => openNotifications() },
        { icon: '✆', title: t('whatsapp'), desc: t('liveD21'), act: () => go('partners') },
        { icon: '★', title: t('reviews'), desc: t('liveD22'), act: () => go('partners') },
      ],
    },
    {
      title: t('liveG3'),
      items: [
        { icon: '▤', title: t('dashboards'), desc: t('liveD12'), act: () => go('dashboards') },
        { icon: '∑', title: t('calculator'), desc: t('liveD13'), act: () => go('calculator') },
        { icon: '⚡', title: t('charging'), desc: t('liveD23'), act: () => go('charging') },
        { icon: '⌕', title: t('savedSearches'), desc: t('liveD24'), act: () => go('catalog') },
        { icon: '☰', title: t('guides'), desc: t('liveD14'), act: () => go('guides') },
        { icon: '💬', title: t('askBot'), desc: t('liveD15'), act: () => openChat() },
      ],
    },
    {
      title: t('liveG4'),
      items: [
        { icon: '🌐', title: t('liveT16'), desc: t('liveD16'), act: () => setLang(lang === 'ar' ? 'en' : 'ar') },
        { icon: '☾', title: t('liveT17'), desc: t('liveD17'), act: () => setTheme(theme === 'dark' ? 'light' : 'dark') },
        { icon: '≋', title: t('liveT18'), desc: t('liveD18'), act: () => go('home') },
        { icon: '✦', title: t('showcase'), desc: t('liveD25'), act: () => go('home') },
        { icon: '◉', title: t('profile'), desc: t('liveD19'), act: () => go('profile') },
      ],
    },
  ];

  return (
    <div className="page">
      <h1>{t('liveTitle')}</h1>
      <p className="muted live-sub">{t('liveSub')}</p>

      {groups.map((g) => (
        <Reveal as="section" key={g.title}>
          <h2>{g.title}</h2>
          <div className="grid">
            {g.items.map((item) => (
              <article className="live-card" key={item.title}>
                <span className="live-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="live-foot">
                  <span className="live-chip"><span className="live-dot" aria-hidden="true" />{t('liveChip')}</span>
                  <button className="btn primary small" onClick={item.act}>{t('openFeature')}</button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      ))}

      <p className="version-note">{t('footer')}</p>
    </div>
  );
}
