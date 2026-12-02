/* ==========================================================================
   УРОК 12: ВЕБ-СЕРВЕР, БАЗА ДАНИХ ТА API
   Логіка Міні-Postman, Real Fetch Playground та тесту уроку
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMiniPostman();
  initRealFetchPlayground();
  initCopyButtons();
});

/* ---------- 1. Міні-Postman: Клієнт -> Сервер -> БД ---------- */
function initMiniPostman() {
  const methodEl = document.getElementById('pmMethod');
  const urlEl = document.getElementById('pmUrl');
  const bodyEl = document.getElementById('pmBody');
  const sendBtn = document.getElementById('pmSendBtn');
  const statusEl = document.getElementById('pmStatusBadge');
  const timeEl = document.getElementById('pmTimeText');
  const resEl = document.getElementById('pmResponseJson');
  const dbEl = document.getElementById('pmDbView');

  const nodeClient = document.getElementById('pipeClient');
  const nodeServer = document.getElementById('pipeServer');
  const nodeDb = document.getElementById('pipeDb');
  const arrow1 = document.getElementById('pipeArrow1');
  const arrow2 = document.getElementById('pipeArrow2');

  if (!methodEl || !urlEl || !sendBtn || !resEl || !dbEl) return;

  const db = {
    games: [
      { id: 1, title: 'Counter-Strike 2', genre: 'Shooter' },
      { id: 2, title: 'Minecraft', genre: 'Sandbox' }
    ],
    users: [
      { id: 1, nick: 'CyberWolf', role: 'Captain' },
      { id: 2, nick: 'PixelFox', role: 'Support' }
    ]
  };

  function renderDb() {
    dbEl.textContent = JSON.stringify(db, null, 2);
  }

  function setDefaultBody() {
    const method = methodEl.value;
    const url = urlEl.value.trim();
    if (method === 'POST') {
      if (url.includes('/users')) {
        bodyEl.value = JSON.stringify({ nick: 'NovaStar', role: 'Sniper' }, null, 2);
      } else {
        bodyEl.value = JSON.stringify({ title: 'Valorant', genre: 'Tactical' }, null, 2);
      }
    } else {
      bodyEl.value = '// Для GET та DELETE тіло запиту не обов’язкове';
    }
  }

  methodEl.addEventListener('change', setDefaultBody);

  function animatePipeline(callback) {
    const nodes = [nodeClient, nodeServer, nodeDb];
    nodes.forEach((n) => n?.classList.remove('active-node'));
    arrow1?.classList.remove('pulse');
    arrow2?.classList.remove('pulse');

    nodeClient?.classList.add('active-node');
    setTimeout(() => {
      arrow1?.classList.add('pulse');
      nodeServer?.classList.add('active-node');
    }, 160);
    setTimeout(() => {
      arrow2?.classList.add('pulse');
      nodeDb?.classList.add('active-node');
    }, 340);
    setTimeout(() => {
      callback();
      setTimeout(() => {
        nodes.forEach((n) => n?.classList.remove('active-node'));
        arrow1?.classList.remove('pulse');
        arrow2?.classList.remove('pulse');
      }, 400);
    }, 520);
  }

  function showResponse(status, statusClass, ms, data) {
    if (statusEl) {
      statusEl.textContent = status;
      statusEl.className = `status-pill ${statusClass}`;
    }
    if (timeEl) timeEl.textContent = `⏱️ ${ms} ms`;
    resEl.textContent = JSON.stringify(data, null, 2);
  }

  sendBtn.addEventListener('click', () => {
    const method = methodEl.value;
    const url = urlEl.value.trim();
    const start = performance.now();

    animatePipeline(() => {
      const elapsed = Math.max(18, Math.round(performance.now() - start));
      let targetKey = null;
      if (url === '/api/games') targetKey = 'games';
      if (url === '/api/users') targetKey = 'users';

      if (!targetKey) {
        showResponse('404 Not Found', 'status-4xx', elapsed, {
          error: 'Ендпоінт не знайдено',
          hint: 'Спробуйте /api/games або /api/users'
        });
        return;
      }

      if (method === 'GET') {
        showResponse('200 OK', 'status-2xx', elapsed, db[targetKey]);
        return;
      }

      if (method === 'POST') {
        try {
          const parsed = JSON.parse(bodyEl.value);
          const nextId = db[targetKey].length
            ? Math.max(...db[targetKey].map((i) => i.id)) + 1
            : 1;
          const newItem = { id: nextId, ...parsed };
          db[targetKey].push(newItem);
          renderDb();
          showResponse('201 Created', 'status-2xx', elapsed, {
            message: 'Запис успішно додано в БД',
            created: newItem
          });
        } catch {
          showResponse('400 Bad Request', 'status-4xx', elapsed, {
            error: 'Некоректний JSON у тілі запиту'
          });
        }
        return;
      }

      if (method === 'DELETE') {
        if (db[targetKey].length === 0) {
          showResponse('404 Not Found', 'status-4xx', elapsed, {
            error: 'Таблиця порожня — нічого видаляти'
          });
          return;
        }
        const removed = db[targetKey].pop();
        renderDb();
        showResponse('200 OK', 'status-2xx', elapsed, {
          message: 'Останній запис видалено з БД',
          deleted: removed
        });
      }
    });
  });

  setDefaultBody();
  renderDb();
}

/* ---------- 2. Real Fetch Playground ---------- */
function initRealFetchPlayground() {
  const fetchBtn = document.getElementById('realFetchBtn');
  const userIdInput = document.getElementById('fetchUserId');
  const cardName = document.getElementById('fetchCardName');
  const cardMeta = document.getElementById('fetchCardMeta');
  const cardAvatar = document.getElementById('fetchCardAvatar');
  const rawJson = document.getElementById('fetchRawJson');
  const codeView = document.getElementById('fetchCodeView');

  if (!fetchBtn || !userIdInput || !rawJson) return;

  const fallbackUsers = [
    { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', company: { name: 'Romaguera-Crona' } },
    { id: 2, name: 'Ervin Howell', email: 'Shanna@melissa.tv', company: { name: 'Deckow-Crist' } },
    { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', company: { name: 'Romaguera-Jacobson' } }
  ];

  async function runFetch() {
    const id = Math.min(10, Math.max(1, Number(userIdInput.value) || 1));
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;

    if (codeView) {
      codeView.textContent = `async function loadUser() {
  try {
    const res = await fetch("${url}");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const user = await res.json();
    console.log(user.name);
  } catch (err) {
    console.error("Помилка мережі:", err);
  }
}`;
    }

    if (cardName) cardName.textContent = 'Завантаження...';
    if (cardMeta) cardMeta.textContent = `GET ${url}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (cardName) cardName.textContent = data.name;
      if (cardMeta) cardMeta.textContent = `📧 ${data.email} · 🏢 ${data.company?.name || 'Web Studio'}`;
      if (cardAvatar) cardAvatar.textContent = data.name.charAt(0).toUpperCase();
      rawJson.textContent = JSON.stringify(data, null, 2);
    } catch {
      const fb = fallbackUsers[(id - 1) % fallbackUsers.length];
      if (cardName) cardName.textContent = `${fb.name} (Offline Fallback)`;
      if (cardMeta) cardMeta.textContent = `📧 ${fb.email} · 🏢 ${fb.company.name}`;
      if (cardAvatar) cardAvatar.textContent = fb.name.charAt(0).toUpperCase();
      rawJson.textContent = JSON.stringify(fb, null, 2);
    }
  }

  fetchBtn.addEventListener('click', runFetch);
  runFetch();
}

/* ---------- 3. Кнопки «Копіювати код» у рецептах ---------- */
function initCopyButtons() {
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        const orig = btn.textContent;
        btn.textContent = '✅ Скопійовано!';
        setTimeout(() => { btn.textContent = orig; }, 1500);
      } catch {
        btn.textContent = '⚠️ Не вдалося';
      }
    });
  });
}