(() => {
  const cfg = window.VILKIUKAS_CONFIG || {};
  const configured = Boolean(cfg.supabaseUrl && cfg.supabasePublishableKey && window.supabase?.createClient);
  const syncEnabled = cfg.enableProgressSync === true;
  const client = configured ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
  }) : null;
  const overlay = document.querySelector('#auth-overlay');
  const status = document.querySelector('#auth-status');
  const forms = document.querySelector('#auth-forms');
  const connected = document.querySelector('#account-connected');
  const footnote = document.querySelector('#auth-footnote');
  const api = { client, user: null, configured };
  let mode = 'login', syncTimer = 0;
  window.VilkaAccount = api;

  function localize() {
    const en = window.VilkaApp?.getLanguage() === 'en';
    const copy = en ? {
      kicker:'YOUR VILKIUKAS ACCOUNT', close:'Close', login:'Sign in', signup:'Create your profile', synced:'Account connected',
      syncedLead:'Your lessons, vocabulary, writing, and review progress are syncing to this account.',
      setupTitle:'Create your Vilkiukas profile', setupLead:'Sign in to your account. Your learning progress is still saved in this browser.',
      setupNote:'Create an account or sign in. Progress synchronization is not enabled yet.',
      guestNote:'Create an account to save progress and continue on another device.',
      loginLead:'Continue your course and review words from any device.', signupLead:'Your lessons and vocabulary will be waiting on any device.',
      email:'Email', password:'Password', passwordHint:'At least 8 characters', yourName:'What should we call you?', nameHint:'For example, Anna',
      signInButton:'Sign in', createButton:'Create profile', newAccount:'New here? Create a profile', existing:'Already have a profile? Sign in',
      syncing:'Profile connected', connectedNote:'Your learning activity is saved to this account.', signedIn:'You are signed in and your progress is synced.', signOut:'Sign out', accountName:'My profile', cloudNotReady:'Cloud profile is not set up yet.'
    } : {
      kicker:'ПРОФИЛЬ VILKIUKAS', close:'Закрыть', login:'Войти в профиль', signup:'Создай профиль', synced:'Вход выполнен',
      syncedLead:'Уроки, словарь, письменные задания и результаты повторений синхронизируются с аккаунтом.',
      setupTitle:'Создай профиль Vilkiukas', setupLead:'Войди в аккаунт, чтобы сохранить прогресс и продолжать обучение на другом устройстве.',
      setupNote:'Создай профиль или войди — прогресс будет привязан к аккаунту.',
      guestNote:'Создай профиль, чтобы сохранить прогресс и продолжать на другом устройстве.',
      loginLead:'Продолжай курс и повторяй слова с любого устройства.', signupLead:'Твои уроки и слова будут ждать тебя на любом устройстве.',
      email:'Email', password:'Пароль', passwordHint:'Не менее 8 символов', yourName:'Как к тебе обращаться?', nameHint:'Например, Анна',
      signInButton:'Войти', createButton:'Создать профиль', newAccount:'Ещё нет профиля? Создать', existing:'Уже есть профиль? Войти',
      syncing:'Профиль подключён', connectedNote:'Учебная активность сохранена в аккаунте.', signedIn:'Вы вошли в аккаунт, прогресс синхронизирован.', signOut:'Выйти из профиля', accountName:'Мой профиль', cloudNotReady:'Облачный профиль ещё не настроен.'
    };
    document.querySelector('.auth-modal>.eyebrow').textContent = copy.kicker;
    document.querySelector('#auth-close').setAttribute('aria-label', copy.close);
    document.querySelector('#login-form label').childNodes[0].nodeValue = copy.email;
    document.querySelector('#signup-form label:nth-child(1)').childNodes[0].nodeValue = copy.yourName;
    document.querySelector('#signup-form label:nth-child(2)').childNodes[0].nodeValue = copy.email;
    document.querySelectorAll('.auth-form label').forEach(label => { const input=label.querySelector('input'); if(input.type==='password') label.childNodes[0].nodeValue=copy.password; });
    document.querySelector('#login-form input[type=password]').placeholder=copy.passwordHint;
    document.querySelector('#signup-form input[type=password]').placeholder=copy.passwordHint;
    document.querySelector('#signup-form input[name=name]').placeholder=copy.nameHint;
    document.querySelector('#login-form .auth-submit').innerHTML=`${copy.signInButton} <span>→</span>`;
    document.querySelector('#signup-form .auth-submit').innerHTML=`${copy.createButton} <span>→</span>`;
    document.querySelector('[data-auth-mode="signup"]').textContent=copy.newAccount;
    document.querySelector('[data-auth-mode="login"]').textContent=copy.existing;
    document.querySelector('.connected-badge b').textContent=copy.syncing;
    document.querySelector('.connected-badge small').textContent=copy.connectedNote;
    document.querySelector('#signout-button').textContent=copy.signOut;
    if (api.user) { document.querySelector('#auth-title').textContent=copy.synced; document.querySelector('#auth-lead').textContent=copy.syncedLead; }
    else if (!configured) { document.querySelector('#auth-title').textContent=copy.setupTitle; document.querySelector('#auth-lead').textContent=copy.setupLead; footnote.textContent=copy.setupNote; }
    else { document.querySelector('#auth-title').textContent=mode==='signup'?copy.signup:copy.login; document.querySelector('#auth-lead').textContent=mode==='signup'?copy.signupLead:copy.loginLead; if(configured)footnote.textContent=copy.guestNote; }
    const title=document.querySelector('#account-label'); if(!api.user&&!window.VilkaApp.getState().name) title.textContent=copy.accountName;
    else if(!api.user&&window.VilkaApp.getState().name) title.textContent=window.VilkaApp.getState().name;
    else if(api.user) title.textContent=api.user.user_metadata?.display_name||window.VilkaApp.getState().name||api.user.email;
    if (!configured && overlay.classList.contains('open')) setMessage(copy.cloudNotReady,'info');
  }

  function setMessage(message, type = '') {
    status.textContent = message;
    status.className = `auth-status ${type}`;
    status.hidden = !message;
  }

  function updateHeader() {
    localize();
    const user = api.user;
    const state = window.VilkaApp.getState();
    const title = user ? (user.user_metadata?.display_name || state.name || user.email) : (state.name || (window.VilkaApp.getLanguage()==='en'?'My profile':'Мой профиль'));
    document.querySelector('#account-label').textContent = title;
    document.querySelector('#account-avatar').textContent = title === 'Мой профиль' ? '🐺' : [...title][0].toLocaleUpperCase();
    document.querySelector('#connected-email').textContent = user?.email || '';
    connected.hidden = !user;
    forms.hidden = !configured || Boolean(user);
    if (user) {
      localize();
    } else if (!configured) {
      localize();
      forms.hidden = true;
      connected.hidden = true;
      setMessage(window.VilkaApp.getLanguage()==='en'?'Cloud profile is not set up yet.':'Облачный профиль ещё не настроен.', 'info');
    } else {
      footnote.textContent = window.VilkaApp.getLanguage()==='en'?'Guest progress stays on this device. Create a profile to continue across devices.':'Гостевой прогресс останется на этом устройстве. После создания профиля можно продолжить с ним.';
      setMode(mode);
    }
    window.VilkaApp.render();
  }

  function setMode(next) {
    mode = next;
    const signup = next === 'signup';
    document.querySelector('#login-form').hidden = signup;
    document.querySelector('#signup-form').hidden = !signup;
    localize();
    setMessage('');
  }

  function open() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (!api.user && configured) setMode('login');
    updateHeader();
    document.querySelector('#auth-close').focus();
  }

  function close() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function mergeProgress(local, cloud) {
    if (!cloud) return local;
    if ((local.resetAt || '') > (cloud.resetAt || '')) return { ...local };
    if ((cloud.resetAt || '') > (local.resetAt || '')) return { ...cloud };
    const merged = { ...cloud, ...local };
    merged.done = { ...(cloud.done || {}), ...(local.done || {}) };
    for (const key of Object.keys(merged.done)) merged.done[key] = Boolean(cloud.done?.[key] || local.done?.[key]);
    const mergeCounts = (a = {}, b = {}) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(key => [key, Math.max(a[key] || 0, b[key] || 0)]));
    merged.err = {};
    for (const key of new Set([...Object.keys(cloud.err || {}), ...Object.keys(local.err || {})])) {
      const cloudAttempt = cloud.cards?.[key]?.lastAt || cloud.cards?.[key]?.last || '';
      const localAttempt = local.cards?.[key]?.lastAt || local.cards?.[key]?.last || '';
      const count = localAttempt > cloudAttempt ? (local.err?.[key] || 0) : cloudAttempt > localAttempt ? (cloud.err?.[key] || 0) : Math.max(cloud.err?.[key] || 0, local.err?.[key] || 0);
      if (count) merged.err[key] = count;
    }
    merged.missCounts = mergeCounts(cloud.missCounts, local.missCounts);
    merged.tests = mergeCounts(cloud.tests, local.tests);
    merged.dailyXP = mergeCounts(cloud.dailyXP, local.dailyXP);
    merged.cards = { ...(cloud.cards || {}) };
    for (const [key, card] of Object.entries(local.cards || {})) {
      const old = merged.cards[key];
      const cardTime = card.lastAt || card.last || '', oldTime = old?.lastAt || old?.last || '';
      if (!old || cardTime > oldTime) merged.cards[key] = card;
      else if (cardTime === oldTime) merged.cards[key] = { ...old, ...card, reps: Math.max(old.reps || 0, card.reps || 0) };
    }
    merged.writing = { ...(cloud.writing || {}) };
    for (const [level, prompts] of Object.entries(local.writing || {})) {
      merged.writing[level] = { ...(merged.writing[level] || {}) };
      for (const [id, item] of Object.entries(prompts || {})) {
        const old = merged.writing[level][id] || {};
        merged.writing[level][id] = {
          ...old, ...item,
          done: Boolean(old.done || item.done),
          model: Boolean(old.model || item.model),
          checks: (item.updatedAt || '') >= (old.updatedAt || '') ? (item.checks || old.checks || []) : (old.checks || item.checks || [])
        };
        if ((old.updatedAt || '') > (item.updatedAt || '')) merged.writing[level][id].draft = old.draft;
      }
    }
    merged.xp = Math.max(cloud.xp || 0, local.xp || 0);
    merged.best = Math.max(cloud.best || 0, local.best || 0);
    merged.perfect = Boolean(cloud.perfect || local.perfect);
    merged.name = local.name || cloud.name || '';
    merged.lang = local.lang || cloud.lang || 'ru';
    merged.surprise = { ...(cloud.surprise || {}), ...(local.surprise || {}) };
    merged.surprise.completed = Math.max(cloud.surprise?.completed || 0, local.surprise?.completed || 0);
    if ((cloud.surprise?.lastCompleted || '') > (local.surprise?.lastCompleted || '')) merged.surprise.lastCompleted = cloud.surprise.lastCompleted;
    const cloudLast = Date.parse(cloud.last || '') || 0;
    const localLast = Date.parse(local.last || '') || 0;
    if (cloudLast > localLast) merged.last = cloud.last;
    merged.streak = merged.last === cloud.last ? Math.max(cloud.streak || 0, local.streak || 0) : (local.streak || 0);
    return merged;
  }

  async function saveCloud() {
    if (!syncEnabled || !client || !api.user) return;
    const { data: { session } } = await client.auth.getSession();
    if (!session) return;
    let state = window.VilkaApp.getState();
    const { data: current, error: readError } = await client.from('user_progress').select('state').eq('user_id', session.user.id).maybeSingle();
    if (readError) throw readError;
    if (current?.state) {
      const merged = mergeProgress(state, current.state);
      merged.cloudOwner = session.user.id;
      if (JSON.stringify(merged) !== JSON.stringify(state)) window.VilkaApp.replaceState(merged);
      state = window.VilkaApp.getState();
    } else if (state.cloudOwner !== session.user.id) {
      state = { ...state, cloudOwner: session.user.id };
      window.VilkaApp.replaceState(state);
      state = window.VilkaApp.getState();
    }
    const { error } = await client.from('user_progress').upsert({
      user_id: session.user.id,
      display_name: state.name || session.user.user_metadata?.display_name || '',
      state,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
    if (error) throw error;
  }

  async function syncFromCloud(session) {
    if (!client || !session?.user) return;
    api.user = session.user;
    updateHeader();
    setMessage(window.VilkaApp.getLanguage()==='en'?'Loading and syncing your progress…':'Загружаю и синхронизирую прогресс…', 'info');
    try {
      let local = window.VilkaApp.getState();
      if (local.cloudOwner && local.cloudOwner !== session.user.id) {
        local = { lang: local.lang, name: '', xp: 0, streak: 0, best: 0, last: '', done: {}, perfect: 0, cards: {}, err: {}, missCounts: {}, dailyXP: {}, tests: {}, writing: {}, surprise: { lastCompleted: new Date().toLocaleDateString('en-CA'), completed: 0 } };
        window.VilkaApp.replaceState(local);
      }
      const { data, error } = await client.from('user_progress').select('state').eq('user_id', session.user.id).maybeSingle();
      if (error) throw error;
      if (data?.state) {
        local = mergeProgress(window.VilkaApp.getState(), data.state);
      }
      local.cloudOwner = session.user.id;
      window.VilkaApp.replaceState(local);
      await saveCloud();
      setMessage(window.VilkaApp.getLanguage()==='en'?'Done! Your learning progress is synced.':'Готово! Прогресс обучения синхронизирован.', 'success');
      updateHeader();
    } catch (error) {
      console.error('Vilkiukas cloud sync failed', error);
      setMessage('Вход выполнен, но синхронизация не прошла. Проверь таблицу и RLS-политики в Supabase.', 'error');
    }
  }

  function scheduleSave() {
    if (!syncEnabled || !client || !api.user) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => saveCloud().catch(error => {
      console.error('Vilkiukas cloud save failed', error);
      setMessage('Не удалось синхронизировать сейчас. Локальный прогресс сохранён.', 'error');
    }), 900);
  }

  // Keep guest progress locally and sync each saved update when a profile is connected.
  const originalSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function(key, value) {
    originalSetItem.call(this, key, value);
    if (key === 'vilkiukas-v1') scheduleSave();
  };

  async function signIn(event) {
    event.preventDefault();
    if (!client) return;
    const data = new FormData(event.currentTarget);
    setMessage('Входим в профиль…', 'info');
    const { data: result, error } = await client.auth.signInWithPassword({ email: data.get('email').trim(), password: data.get('password') });
    if (error) { setMessage(error.message, 'error'); return; }
    api.user = result.user;
    await syncFromCloud(result.session);
  }

  async function signUp(event) {
    event.preventDefault();
    if (!client) return;
    const data = new FormData(event.currentTarget), name = data.get('name').trim();
    const local = window.VilkaApp.getState();
    local.name = name;
    window.VilkaApp.replaceState(local);
    setMessage('Создаю профиль…', 'info');
    const { data: result, error } = await client.auth.signUp({
      email: data.get('email').trim(),
      password: data.get('password'),
      options: { data: { display_name: name }, emailRedirectTo: window.location.href }
    });
    if (error) { setMessage(error.message, 'error'); return; }
    if (result.session) {
      api.user = result.user;
      await syncFromCloud(result.session);
    } else {
      setMessage('Профиль создан. Проверь почту и подтверди адрес, затем войди здесь.', 'success');
    }
  }

  document.querySelector('#account-open').addEventListener('click', open);
  document.addEventListener('vilkiukas:account-open', open);
  document.addEventListener('vilkiukas:language-changed', localize);
  document.querySelector('#auth-close').addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && overlay.classList.contains('open')) close(); });
  document.querySelectorAll('[data-auth-mode]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.authMode)));
  document.querySelector('#login-form').addEventListener('submit', event => signIn(event).catch(error => setMessage(error.message, 'error')));
  document.querySelector('#signup-form').addEventListener('submit', event => signUp(event).catch(error => setMessage(error.message, 'error')));
  document.querySelector('#signout-button').addEventListener('click', async () => {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) { setMessage(error.message, 'error'); return; }
    api.user = null;
    setMessage('Вы вышли из профиля. Прогресс остался на этом устройстве.', 'success');
    updateHeader();
  });

  if (client) {
    client.auth.onAuthStateChange((event, session) => {
      api.user = session?.user || null;
      updateHeader();
      if (session && ['SIGNED_IN', 'TOKEN_REFRESHED', 'USER_UPDATED'].includes(event)) setTimeout(() => syncFromCloud(session), 0);
    });
    client.auth.getSession().then(({ data }) => {
      if (data.session) syncFromCloud(data.session);
      else updateHeader();
    }).catch(error => setMessage(error.message, 'error'));
  } else {
    updateHeader();
  }
})();
