/* Anonymous Advent analytics. No tracking on QA or non-production hosts. */
(() => {
  const params = new URLSearchParams(location.search);
  const mode = params.get('demo') === '1' ? 'peek' : 'regular';
  window.adventTrack = () => {};
  if (location.hostname !== 'anastasiashevts-design.github.io' || params.get('qa') === '1') return;
  const websiteId = '781c61d6-03d7-4b32-9604-67647150da2a';
  const url = '/advent/magnific-v5/' + (mode === 'peek' ? '?demo=1' : '');
  const queue = [];
  let ready = false, chain = Promise.resolve();
  window.adventBeforeSend = (type, payload) => {
    if (type !== 'event') return payload;
    const clean = {...payload, url};
    // Keep only the referrer origin, not any incoming path/query information.
    if (clean.referrer) {
      try { clean.referrer = new URL(clean.referrer).origin; }
      catch { delete clean.referrer; }
    }
    return clean;
  };
  function send(event, data) {
    chain = chain.then(() => {
      if (!window.umami?.track) return;
      return event ? window.umami.track(event, data) : window.umami.track();
    }).catch(() => {});
  }
  window.adventTrack = (event, data = {}) => {
    const details = {...data, mode};
    if (ready) send(event, details);
    else if (queue.length < 80) queue.push([event, details]);
  };
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.async = true;
  script.dataset.websiteId = websiteId;
  script.dataset.hostUrl = 'https://cloud.umami.is';
  script.dataset.autoPageview = 'false';
  script.dataset.domains = 'anastasiashevts-design.github.io';
  script.dataset.doNotTrack = 'true';
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  script.dataset.beforeSend = 'adventBeforeSend';
  script.onload = () => {
    if (!window.umami?.track) return;
    ready = true;
    send(null);
    send('calendar_visit', {mode});
    queue.splice(0).forEach(([event, data]) => send(event, data));
  };
  script.onerror = () => { queue.length = 0; window.adventTrack = () => {}; };
  document.head.appendChild(script);
})();
