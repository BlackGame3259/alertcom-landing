(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = AC.esc, ic = AC.ic;
  const DEF_F = () => ({ q: '', cat: '', zona: 'sector', fecha: '', estado: '' });
  AC.ui = {
    f: DEF_F(), view: 'lista', feed: 'todos', feedZona: 'sector', showClosed: false, rank: 7, W: null, draftComment: '', showPhoto: null,
    mis: { tab: 'mios', fecha: '', estado: '' }, cq: '', period: 7, bcat: ''
  };
  const ui = AC.ui, main = $('#contenido'), dlg = $('#dlg');
  let toastT;
  const toast = (m, kind = '') => { const t = $('#toast'); t.textContent = m; t.className = `toast show ${kind}`; clearTimeout(toastT); toastT = setTimeout(() => { t.className = 'toast'; }, 5200); };
  const openDlg = html => { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); };
  const closeDlg = () => { if (dlg.open) dlg.close(); };
  const setErr = (id, msg) => {
    const e = $(`#${id}-err`), el = $(`#${id}`);
    if (e) e.textContent = msg;
    if (el) { if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); if (msg && el.focus) el.focus(); }
  };
  const localNow = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
  const newLocalId = () => 'LOC-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  const newW = () => ({ v: 2, localId: newLocalId(), step: 1, cat: '', desc: '', eventAt: localNow(), photo: null, mode: 'mapa', point: null, pointOk: false, autoAddr: false, district: AC.s.community.d, sector: AC.s.community.s, address: '', ref: '', dupOk: false });
  // Mapa ilustrativo: calles dibujadas en mapBase (views.js). Convierte el punto en una dirección legible.
  const H_ST = [['Calle Los Olivos', 14], ['Av. Los Pinos', 32], ['Jr. Las Flores', 50]], V_ST = [['Jr. Huáscar', 12], ['Av. Principal', 40], ['Calle San Martín', 66]];
  const placeOf = p => {
    const h = H_ST.map(([n, y0]) => [n, Math.abs(p.y - (y0 - p.x * .12))]).sort((a, b) => a[1] - b[1])[0][0];
    const v = V_ST.map(([n, x0]) => [n, Math.abs(p.x - (x0 + p.y * 7 / 60))]).sort((a, b) => a[1] - b[1])[0][0];
    return `${h}, cerca de ${v}`;
  };
  const setPoint = p => {
    const W = ui.W; W.point = p; W.pointOk = false;
    if (!W.address.trim() || W.autoAddr) { W.address = placeOf(p); W.autoAddr = true; }
  };

  AC.findDups = W => AC.s.incidents.filter(i => i.cat === W.cat && i.district === W.district && i.sector === W.sector && i.status !== 'Cerrado' && Date.now() - new Date(i.createdAt) < 48 * 36e5 && i.localId !== W.localId).slice(0, 3);

  const NAV = [['#/inicio', 'home', 'Inicio'], ['#/mis-reportes', 'doc', 'Mis Reportes'], ['#/feed', 'feed', 'Feed'], ['#/perfil', 'user', 'Perfil']];
  const NAV2 = [['#/ranking', 'trophy', 'Prioridades'], ['#/alertas', 'bell', 'Notificaciones'], ['#/pendientes', 'queue', 'Pendientes'], ['#/comunidad', 'users', 'Comunidad'], ['#/respuesta', 'shield', 'Respuesta']];
  const curBase = () => (location.hash || '#/').split('/').slice(0, 2).join('/');
  const unread = () => AC.s.alerts.filter(a => !a.read).length;
  const link = ([h, i, l]) => {
    const n = h === '#/alertas' ? unread() : h === '#/pendientes' ? AC.s.queue.length : 0;
    return `<a href="${h}" ${curBase() === h ? 'aria-current="page"' : ''}>${ic(i)}<span>${l}</span>${n ? `<em aria-label="${n} sin revisar">${n}</em>` : ''}</a>`;
  };

  const chrome = () => {
    const on = AC.online(), landing = curBase() === '#/' || curBase() === '#';
    document.body.classList.toggle('is-landing', landing);
    $('#side').innerHTML = `<a class="brand" href="#/">${ic('pin')}<span>AlertCom</span></a><nav class="nav" aria-label="Secciones">${NAV.map(link).join('')}<hr>${NAV2.map(link).join('')}</nav><a class="btn primary block" href="#/reportar">${ic('plus')}Reportar incidencia</a><p class="side-foot">${esc(AC.s.alias)} · ${esc(AC.s.community.s)}<br>Datos ficticios</p>`;
    $('#bottom').innerHTML = NAV.map(link).join('');
    $('#top').innerHTML = landing ? `<a class="brand" href="#/">${ic('pin')}<span>AlertCom</span></a><nav class="land-nav" aria-label="Secciones de la página"><button class="link" data-action="scroll" data-t="l-valor">Qué resuelve</button><button class="link" data-action="scroll" data-t="l-perfiles">Para quién</button><button class="link" data-action="scroll" data-t="l-pasos">Cómo reportar</button><a class="btn primary" href="#/inicio">Entrar</a></nav>` :
      `<a class="brand hide-d" href="#/">${ic('pin')}<span>AlertCom</span></a><p class="tag hide-m">Participación y seguimiento comunitario</p>
      <div class="top-r"><span class="net ${on ? 'on' : 'off'}" id="net"><i></i>${on ? 'En línea' : 'Sin conexión'}</span>
      <details class="demo"><summary>Demo</summary><div class="demo-p"><p class="small muted">Panel para probar roles y conectividad.</p>
        <label class="lbl" for="d-role">Rol</label><select id="d-role" class="input" data-demo="role"><option value="vecino" ${AC.s.role === 'vecino' ? 'selected' : ''}>Vecino</option><option value="coordinacion" ${AC.s.role === 'coordinacion' ? 'selected' : ''}>Coordinación</option><option value="respuesta" ${AC.s.role === 'respuesta' ? 'selected' : ''}>Personal autorizado</option></select>
        <label class="switch"><input type="checkbox" id="d-off" data-demo="demoOffline" ${AC.s.demoOffline ? 'checked' : ''}> Simular sin conexión</label>
        <label class="switch"><input type="checkbox" id="d-map" data-demo="mapFail" ${AC.s.mapFail ? 'checked' : ''}> Simular fallo del mapa</label>
        <label class="lbl" for="d-cat">Aviso de otro vecino</label><select id="d-cat" class="input">${Object.entries(AC.CATS).map(([k, x]) => `<option value="${k}">${x.n}</option>`).join('')}</select><button class="btn block" data-action="sim-report">Simular aviso</button></div></details>
      <a class="btn icon" href="#/alertas" aria-label="Notificaciones, ${unread()} sin leer">${ic('bell')}${unread() ? `<em class="dot">${unread()}</em>` : ''}</a></div>`;
  };

  const render = (focus = true) => {
    const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    const [r, id, sub] = parts;
    const views = { '': AC.V.landing, inicio: AC.V.inicio, feed: AC.V.feed, ranking: AC.V.ranking, pendientes: AC.V.pendientes, 'mis-reportes': AC.V.mis, alertas: AC.V.alertas, comunidad: AC.V.comunidad, respuesta: AC.V.respuesta, perfil: AC.V.perfil };
    let html;
    if (r === 'incidente') html = sub === 'editar' ? AC.V.editar(id) : AC.V.detalle(id);
    else if (r === 'reportar') { ui.W = ui.W || newW(); html = AC.V.wizard(); }
    else html = (views[r] || AC.V.landing)();
    chrome();
    main.innerHTML = html;
    if (focus) {
      window.scrollTo(0, 0);
      const h = $('h1', main);
      if (h) { document.title = `${h.textContent} | AlertCom`; if (r) h.focus({ preventScroll: true }); }
    }
  };
  const keepRender = () => { const y = scrollY; render(false); scrollTo(0, y); };
  const refreshResults = () => { const r = $('#results'); if (r) r.innerHTML = AC.results(); };

  const validStep = n => {
    const W = ui.W;
    if (n === 1 && !W.cat) { $('#w-cat-err').textContent = 'Elige una categoría para continuar.'; $('.cat', main).focus(); return false; }
    if (n === 1) {
      $('#w-cat-err').textContent = '';
      const len = W.desc.trim().length;
      if (len < 10 || len > 500) { setErr('w-desc', len < 10 ? 'Escribe al menos 10 caracteres.' : 'Usa como máximo 500 caracteres.'); return false; }
      setErr('w-desc', '');
      if (!W.eventAt || new Date(W.eventAt) > new Date(Date.now() + 6e4)) { setErr('w-event', 'Indica una hora que no sea futura.'); return false; }
      setErr('w-event', '');
    }
    if (n === 2) {
      const map = W.mode === 'mapa' && !AC.s.mapFail;
      if (map && !W.point) { $('#w-map-err').textContent = 'Toca el mapa para marcar el lugar, o elige “Por escrito”.'; $('#w-map')?.focus(); return false; }
      if (map) { W.pointOk = true; if (!W.address.trim() && !W.ref.trim()) { W.address = placeOf(W.point); W.autoAddr = true; } }
      if (!W.address.trim() && !W.ref.trim()) { setErr('w-address', 'Indica una dirección o una referencia: el lugar es necesario.'); return false; }
      setErr('w-address', '');
      if (W.mode === 'mapa' && AC.s.mapFail) W.mode = 'texto';
    }
    return true;
  };
  const toStep = n => { ui.W.step = n; render(); };
  const upsertQueue = state => {
    const W = ui.W, prev = [...AC.s.queue], item = { localId: W.localId, state, savedAt: new Date().toISOString(), data: JSON.parse(JSON.stringify(W)) };
    const k = AC.s.queue.findIndex(q => q.localId === W.localId);
    if (k >= 0) AC.s.queue[k] = item; else AC.s.queue.unshift(item);
    if (!AC.save()) { AC.s.queue = prev; return null; }
    return item;
  };
  const removeQueue = id => { AC.s.queue = AC.s.queue.filter(q => q.localId !== id); AC.save(); };

  const send = async () => {
    const W = ui.W;
    if (!W.cat || !W.desc.trim() || !(W.address.trim() || W.ref.trim())) return;
    if (AC.findDups(W).length && !W.dupOk) { $('#w-send-err').textContent = 'Revisa los avisos similares: ábrelos o indica “Es otro incidente”.'; $('#dups button')?.focus(); return; }
    const btn = $('[data-action="w-send"]'); btn.disabled = true; btn.textContent = 'Enviando…';
    const item = { localId: W.localId, data: JSON.parse(JSON.stringify(W)) };
    try {
      const inc = await AC.api.submit(item);
      removeQueue(W.localId); ui.W = null;
      location.hash = `#/incidente/${inc.id}`;
      toast(`Recibido por la plataforma. Identificador ${inc.id}.`, 'ok');
    } catch {
      if (upsertQueue('Pendiente de envío')) { ui.W = null; location.hash = '#/pendientes'; toast('Sin conexión. Tu reporte quedó pendiente y aún no fue recibido.', 'warn'); }
      else { btn.disabled = false; btn.textContent = 'Enviar reporte'; $('#w-send-err').textContent = 'No se pudo guardar en este dispositivo. Tus datos siguen en pantalla.'; }
    }
  };

  const retry = async id => {
    const it = AC.s.queue.find(q => q.localId === id);
    if (!it) return;
    try {
      const inc = await AC.api.submit(it);
      removeQueue(id); keepRender();
      toast(`Recibido por la plataforma. Identificador ${inc.id}.`, 'ok');
    } catch { keepRender(); toast('Sigue sin conexión. El reporte permanece pendiente y no se duplicó.', 'warn'); }
  };

  const readPhoto = file => {
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) return setErr('w-photo', 'Usa una imagen JPG o PNG.');
    if (file.size > 5 * 1024 * 1024) return setErr('w-photo', 'La imagen supera 5 MB. Elige otra o continúa sin foto.');
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 640 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      ui.W.photo = c.toDataURL('image/jpeg', .72); URL.revokeObjectURL(url); keepRender();
    };
    img.onerror = () => { URL.revokeObjectURL(url); setErr('w-photo', 'No se pudo leer la imagen. Puedes continuar sin foto.'); };
    img.src = url;
  };

  const flagDialog = (id, cid = '') => openDlg(`<div class="dlg-head"><h2 id="dlg-title">${cid ? 'Denunciar comentario' : 'Informar un problema'}</h2><button class="btn icon" data-action="dlg-close" aria-label="Cerrar">×</button></div>
    <label class="lbl" for="fl-r">Motivo *</label><select id="fl-r" class="input" aria-describedby="fl-r-err"><option value="">Selecciona un motivo</option>${AC.FLAG_REASONS.map(r => `<option>${r}</option>`).join('')}</select><p class="err" id="fl-r-err"></p>
    <label class="lbl" for="fl-c">Contexto (opcional)</label><textarea id="fl-c" class="input" rows="3" maxlength="300"></textarea>
    <p class="muted small">Tu observación pasa a revisión. El aviso no se borra automáticamente.</p><div class="row wrap"><button class="btn primary" data-action="flag-send" data-id="${esc(id)}" data-c="${esc(cid)}">Enviar a revisión</button><button class="btn" data-action="dlg-close">Cancelar</button></div>`);

  const A = {
    skip(e) { e.preventDefault(); main.focus(); },
    scroll(_, b) { $('#' + b.dataset.t)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    guide() { openDlg(AC.V.guide()); if (AC.online()) { AC.s.guideAt = new Date().toISOString(); AC.save(); } },
    'dlg-close': closeDlg,
    'land-signal'() { ui.landOff = !ui.landOff; $('#l-ticket-slot').innerHTML = AC.ticket(); $('.l-signal')?.focus(); },
    'filter-cat'(_, b) { ui.f.cat = ui.f.cat === b.dataset.v ? '' : b.dataset.v; document.querySelectorAll('[data-action="filter-cat"]').forEach(x => { const on = x.dataset.v === ui.f.cat; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); refreshResults(); },
    'chip-off'(_, b) { const k = b.dataset.k; ui.f[k] = k === 'zona' ? 'sector' : ''; keepRender(); },
    'clear-filters'() { ui.f = DEF_F(); keepRender(); },
    'zona-distrito'() { ui.f.zona = 'distrito'; keepRender(); },
    'feed-zona'(_, b) { ui.feedZona = b.dataset.v; keepRender(); },
    view(_, b) { ui.view = b.dataset.v; keepRender(); },
    feed(_, b) { ui.feed = b.dataset.v; keepRender(); },
    'mis-tab'(_, b) { ui.mis.tab = b.dataset.v; keepRender(); },
    'w-cat'(_, b) { ui.W.cat = b.dataset.v; ui.W.dupOk = false; keepRender(); $(`[data-v="${b.dataset.v}"]`, main)?.focus(); },
    'w-next'() { if (validStep(ui.W.step)) toStep(ui.W.step + 1); },
    'w-back'() { toStep(ui.W.step - 1); },
    'w-go'(_, b) { toStep(+b.dataset.v); },
    'w-photo-rm'() { ui.W.photo = null; keepRender(); toast('Foto retirada.'); },
    'w-mode'(_, b) { ui.W.mode = b.dataset.v; keepRender(); },
    'w-confirm'() { if (ui.W.point) { ui.W.pointOk = true; keepRender(); toast('Ubicación confirmada. Puedes corregirla antes de enviar.'); } },
    'w-dup-ok'() { ui.W.dupOk = true; keepRender(); },
    'w-draft'() {
      if (upsertQueue('Borrador')) { ui.W = null; location.hash = '#/pendientes'; toast('Borrador guardado en este dispositivo.'); }
      else { const m = 'No se pudo guardar en este dispositivo. Tus datos siguen en pantalla.'; toast(m, 'bad'); }
    },
    'w-send': send,
    'q-open'(_, b) { const q = AC.s.queue.find(x => x.localId === b.dataset.id); if (q) { ui.W = JSON.parse(JSON.stringify(q.data)); if (ui.W.v !== 2) { ui.W.step = Math.max(1, ui.W.step - 1); ui.W.v = 2; } location.hash = '#/reportar'; } },
    'q-retry'(_, b) { retry(b.dataset.id); },
    'q-share'() { toast('Este reporte todavía no tiene enlace público.', 'warn'); },
    'q-del'(_, b) { openDlg(`<h2 id="dlg-title">¿Eliminar este reporte guardado?</h2><p>Se borrará solo este registro de tu dispositivo. Esta acción no se puede deshacer.</p><div class="row wrap"><button class="btn danger" data-action="q-del-ok" data-id="${esc(b.dataset.id)}">Eliminar</button><button class="btn" data-action="dlg-close">Cancelar</button></div>`); },
    'q-del-ok'(_, b) { removeQueue(b.dataset.id); closeDlg(); keepRender(); toast('Reporte eliminado de este dispositivo.'); },
    vote(_, b) {
      const id = b.dataset.id, inc = AC.byId(id);
      if (AC.s.votes[id]) { delete AC.s.votes[id]; inc.votes--; toast('Apoyo retirado.'); } else { AC.s.votes[id] = true; inc.votes++; toast('Apoyo registrado. No equivale a verificación.'); }
      AC.save(); keepRender(); $('[data-action="vote"]', main)?.focus();
    },
    follow(_, b) {
      const id = b.dataset.id, on = AC.s.follows.includes(id);
      AC.s.follows = on ? AC.s.follows.filter(x => x !== id) : [...AC.s.follows, id];
      AC.save(); keepRender(); $('[data-action="follow"]', main)?.focus(); toast(on ? 'Dejaste de seguir este incidente.' : 'Ahora sigues este incidente.');
    },
    share(_, b) {
      const i = AC.byId(b.dataset.id), url = `${location.origin}${location.pathname}#/incidente/${i.id}`;
      const text = `${AC.CATS[i.cat].n}: ${i.title}. ${i.sector}, ${i.district}. Aviso del ${AC.fmt(i.createdAt)}. Estado: ${i.status}.`;
      openDlg(`<div class="dlg-head"><h2 id="dlg-title">Compartir aviso</h2><button class="btn icon" data-action="dlg-close" aria-label="Cerrar">×</button></div><p id="sh-text">${esc(text)}</p><label class="lbl" for="sh-url">Enlace público</label><input id="sh-url" class="input" readonly value="${esc(url)}"><p class="muted small">No incluye correo, identidad ni datos locales de quien reportó.</p><button class="btn primary" data-action="copy-link">Copiar enlace</button>`);
    },
    async 'copy-link'() { const u = $('#sh-url'); try { await navigator.clipboard.writeText(`${$('#sh-text').textContent} ${u.value}`); toast('Enlace copiado.', 'ok'); } catch { u.select(); toast('Selecciona y copia el enlace.'); } },
    flag(_, b) { flagDialog(b.dataset.id); },
    'flag-comment'(_, b) { flagDialog(b.dataset.id, b.dataset.c); },
    'flag-send'(_, b) {
      const r = $('#fl-r').value;
      if (!r) return setErr('fl-r', 'Selecciona un motivo para enviar.');
      AC.s.flags.push({ incId: b.dataset.id, comment: b.dataset.c || null, reason: r, context: $('#fl-c').value.trim(), at: new Date().toISOString() });
      if (b.dataset.c) { const c = AC.byId(b.dataset.id).comments.find(x => x.id === b.dataset.c); if (c) c.flagged = true; }
      AC.save(); closeDlg(); keepRender(); toast('Gracias. Tu observación quedó registrada para revisión.', 'ok');
    },
    comment(_, b) {
      const t = $('#c-text').value.trim();
      if (!t) return setErr('c-text', 'Escribe un comentario.');
      if (t.length > 500) return setErr('c-text', `Superaste el límite: ${t.length}/500 caracteres.`);
      AC.byId(b.dataset.id).comments.push({ id: 'c' + Date.now(), alias: AC.s.alias, at: new Date().toISOString(), text: t, flagged: false });
      ui.draftComment = ''; AC.save(); keepRender(); toast('Comentario publicado.', 'ok');
    },
    'show-photo'(_, b) { ui.showPhoto = b.dataset.id; keepRender(); },
    'save-edit'(_, b) {
      const i = AC.byId(b.dataset.id), d = $('#ed-desc').value.trim(), r = $('#ed-ref').value.trim();
      if (!i?.mine) return;
      if (d.length < 10) return setErr('ed-desc', 'Escribe al menos 10 caracteres.');
      const at = new Date().toISOString();
      i.versions.unshift({ at, desc: i.desc, ref: i.ref }); i.desc = d; i.ref = r; i.updatedAt = at;
      i.history.push({ at, who: i.alias, status: i.status, note: 'El autor corrigió el contexto del reporte.' });
      AC.save(); location.hash = `#/incidente/${i.id}`; toast('Corrección guardada. Se conserva la versión anterior.', 'ok');
    },
    'alert-open'(_, b) { const a = AC.s.alerts.find(x => x.id === b.dataset.id); if (a) { a.read = true; AC.save(); } return true; },
    'pick-comm'(_, b) { AC.s.community = { d: b.dataset.d, s: b.dataset.s }; AC.save(); keepRender(); toast(`Comunidad: ${b.dataset.s}, ${b.dataset.d}.`, 'ok'); },
    'comm-district'() { const d = $('#c-dist').value; AC.s.community = { d, s: AC.sectorsOf(d)[0] }; AC.save(); ui.f.zona = 'distrito'; location.hash = '#/inicio'; toast(`Consultando el distrito de ${d}.`); },
    'comm-request'() { AC.s.requests.push({ text: ui.cq.trim(), at: new Date().toISOString() }); AC.save(); toast('Solicitud de inclusión registrada.', 'ok'); },
    status(_, b) {
      const i = AC.byId(b.dataset.id);
      openDlg(`<div class="dlg-head"><h2 id="dlg-title">Actualizar ${esc(i.id)}</h2><button class="btn icon" data-action="dlg-close" aria-label="Cerrar">×</button></div><label class="lbl" for="st-s">Estado</label><select id="st-s" class="input">${AC.STATES.filter(s => s !== 'Recibido').map(s => `<option ${s === i.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
      <label class="lbl" for="st-w">Responsable *</label><input id="st-w" class="input" value="Personal autorizado (demo)" aria-describedby="st-w-err"><p class="err" id="st-w-err"></p><label class="lbl" for="st-n">Comentario del cambio *</label><textarea id="st-n" class="input" rows="3" aria-describedby="st-n-err"></textarea><p class="err" id="st-n-err"></p><p class="muted small">Se notificará a los seguidores sin prometer tiempo de llegada.</p><button class="btn primary" data-action="status-ok" data-id="${esc(i.id)}">Registrar cambio</button>`);
    },
    async 'status-ok'(_, b) {
      const w = $('#st-w').value, n = $('#st-n').value;
      if (!w.trim()) return setErr('st-w', 'Indica el responsable.');
      if (!n.trim()) return setErr('st-n', 'Explica el motivo del cambio.');
      try { await AC.api.updateStatus(b.dataset.id, $('#st-s').value, w, n); closeDlg(); keepRender(); toast('Estado actualizado.', 'ok'); } catch { closeDlg(); keepRender(); toast('No tienes permiso para cambiar este estado.', 'bad'); }
    },
    'save-alias'() { const v = $('#alias').value.trim(); if (v.length < 3) return setErr('alias', 'Usa al menos 3 caracteres.'); AC.s.alias = v; AC.save(); keepRender(); toast('Alias actualizado.', 'ok'); },
    'sim-report'() { const { inc, alerted } = AC.api.simulateNeighborReport($('#d-cat').value); keepRender(); toast(alerted ? `Nueva alerta: ${AC.CATS[inc.cat].n}.` : 'Aviso publicado. No genera alerta según tus preferencias.'); },
    reset() { openDlg(`<h2 id="dlg-title">¿Reiniciar la demostración?</h2><p>Se borrarán tus reportes y preferencias de este navegador.</p><div class="row wrap"><button class="btn danger" data-action="reset-ok">Reiniciar</button><button class="btn" data-action="dlg-close">Cancelar</button></div>`); },
    'reset-ok'() { AC.reset(); ui.W = null; closeDlg(); location.hash = '#/inicio'; keepRender(); toast('Demostración reiniciada.'); }
  };

  document.addEventListener('click', e => {
    const map = e.target.closest('#w-map');
    if (map) {
      const r = map.getBoundingClientRect();
      setPoint({ x: +((e.clientX - r.left) / r.width * 100).toFixed(1), y: +((e.clientY - r.top) / r.height * 60).toFixed(1) });
      keepRender(); $('#w-map')?.focus(); return;
    }
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const fn = A[b.dataset.action];
    if (fn) { const keep = fn(e, b); if (keep !== true && b.tagName === 'A') e.preventDefault(); }
  });

  document.addEventListener('keydown', e => {
    if (e.target.id !== 'w-map') return;
    const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (e.key === 'Enter' && ui.W.point) { e.preventDefault(); return A['w-confirm'](); }
    if (!d) return;
    e.preventDefault();
    const p = ui.W.point || { x: 50, y: 30 };
    setPoint({ x: Math.min(98, Math.max(2, p.x + d[0])), y: Math.min(58, Math.max(10, p.y + d[1])) });
    keepRender(); $('#w-map')?.focus();
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.filter === 'q') { ui.f.q = t.value; refreshResults(); }
    if (t.dataset.w) { ui.W[t.dataset.w] = t.value; ui.W.dupOk = false; if (t.id === 'w-address') ui.W.autoAddr = false; if (t.id === 'w-desc') $('#w-n').textContent = t.value.length; }
    if (t.id === 'c-text') { ui.draftComment = t.value; $('#c-n').textContent = t.value.length; }
    if (t.dataset.cq !== undefined) { ui.cq = t.value; const q = t.value.trim().toLowerCase(); $('#c-results').innerHTML = AC.commResults(AC.COMMUNITIES.filter(x => !q || `${x.s} ${x.d}`.toLowerCase().includes(q))); }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.filter && t.dataset.filter !== 'q') { ui.f[t.dataset.filter] = t.value; keepRender(); $('#' + t.id)?.focus(); }
    if (t.dataset.closed !== undefined) { ui.showClosed = t.checked; keepRender(); $('[data-closed]')?.focus(); }
    if (t.dataset.rank !== undefined) { ui.rank = +t.value; keepRender(); $('#rank-p')?.focus(); }
    if (t.dataset.mis) { ui.mis[t.dataset.mis] = t.value; keepRender(); $('#' + t.id)?.focus(); }
    if (t.dataset.board) { ui[t.dataset.board] = t.dataset.board === 'period' ? +t.value : t.value; keepRender(); $('#' + t.id)?.focus(); }
    if (t.id === 'w-district') { ui.W.sector = AC.sectorsOf(t.value)[0]; keepRender(); $('#w-district')?.focus(); }
    if (t.id === 'w-photo') readPhoto(t.files[0]);
    if (t.dataset.pref) { const k = t.dataset.pref; AC.s.prefs[k] = t.type === 'checkbox' ? t.checked : k === 'radius' ? +t.value : t.value; AC.save(); keepRender(); $('#' + (t.id || ''))?.focus(); toast('Preferencias guardadas.'); }
    if (t.dataset.prefCat) { AC.s.prefs.cats[t.dataset.prefCat] = t.checked; AC.save(); toast('Preferencias guardadas.'); }
    if (t.dataset.demo) { const k = t.dataset.demo; AC.s[k] = t.type === 'checkbox' ? t.checked : t.value; AC.save(); keepRender(); const d = $('.demo'); if (d) d.open = true; $('#' + t.id)?.focus(); }
  });

  window.addEventListener('hashchange', () => { closeDlg(); render(); });
  window.addEventListener('online', keepRender);
  window.addEventListener('offline', keepRender);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
