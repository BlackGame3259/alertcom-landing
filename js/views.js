(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  AC.esc = esc;

  const P = {
    pin: '<path d="M12 21s7-6.100 7-11.500A7 7 0 0 0 5 9.500C5 14.900 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
    home: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    feed: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
    trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 5 4 5M16 6h4c0 3-1.500 5-4 5M12 14v4M8 20h8"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', check: '<path d="m5 12 5 5 9-10"/>', thumb: '<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3v3h5c1 0 2 1 1.700 2.500l-1.500 6.500c-.2 1-1 2-2.200 2H7"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.800 2.100c-.9.6-1.300 1-1.300 2M12 17h.01"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', filter: '<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
    queue: '<path d="M4 6h16M4 12h16M4 18h10"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.7-4 3-6 6.500-6s5.800 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14c2 .7 3.200 2.700 3.500 6"/>', shield: '<path d="M12 3 5 6v5c0 5 3 8.500 7 10 4-1.500 7-5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 10.500 6.800-4M8.600 13.500l6.800 4"/>', flag: '<path d="M5 21V4h13l-3 4 3 4H5"/>', wifi: '<path d="M3 9a14 14 0 0 1 18 0M6.500 13a9 9 0 0 1 11 0M10 16.500a4 4 0 0 1 4 0M12 20h.01"/>',
    drop: '<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3Z"/>', bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>', tap: '<path d="M4 9h8a4 4 0 0 1 4 4v1M4 6v6M16 18c-1 1.300-1.500 2-1.500 2.700a1.500 1.500 0 0 0 3 0c0-.7-.5-1.400-1.500-2.700ZM8 9V5m-2 0h4"/>', siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6M5 18h14v3H5zM12 2v2M4 6l1.500 1.500M20 6l-1.500 1.500"/>'
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
  AC.ic = ic;

  const f = iso => new Date(iso).toLocaleString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const rel = iso => {
    const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 6e4));
    if (m < 1) return 'Hace un momento'; if (m < 60) return `Hace ${m} min`;
    const h = Math.round(m / 60); if (h < 24) return `Hace ${h} ${h === 1 ? 'hora' : 'horas'}`;
    const d = Math.round(h / 24); return `Hace ${d} ${d === 1 ? 'día' : 'días'}`;
  };
  AC.fmt = f;
  const catBadge = c => `<span class="badge ${AC.CATS[c].c}">${ic(AC.CATS[c].i)}${AC.CATS[c].n}</span>`;
  const stClass = s => ({ Recibido: 'st-ok', 'En revisión': 'st-info', 'En atención': 'st-info', Cerrado: 'st-off', Borrador: 'st-off', 'Pendiente de envío': 'st-warn' }[s]);
  const stBadge = s => `<span class="badge ${stClass(s)}">${ic(s === 'Recibido' ? 'check' : 'clock')}${esc(s)}</span>`;
  const empty = (t, b = '') => `<div class="empty"><p>${t}</p>${b}</div>`;
  const opts = (arr, sel) => arr.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${esc(l)}</option>`; }).join('');
  const districts = () => [...new Set(AC.COMMUNITIES.map(c => c.d))];
  AC.sectorsOf = d => AC.COMMUNITIES.filter(c => c.d === d).map(c => c.s);
  const head = (t, sub = '', right = '') => `<div class="page-head"><div><h1 tabindex="-1">${t}</h1>${sub ? `<p class="muted">${sub}</p>` : ''}</div>${right}</div>`;

  const card = i => `<article class="card inc ${AC.CATS[i.cat].c}" data-id="${esc(i.id)}">
    <div class="row wrap">${catBadge(i.cat)}<span class="origin">${i.origin === 'Vecino' ? 'Aviso de vecino' : ic('shield') + 'Emisor autorizado (demo)'}</span></div>
    <h3><a href="#/incidente/${esc(i.id)}">${esc(i.title)}</a></h3>
    <p class="meta">${ic('pin')}<span>${esc(i.address || i.ref)} · ${esc(i.sector)}, ${esc(i.district)} · ${rel(i.createdAt)}</span></p>
    <div class="row between">${stBadge(i.status)}<span class="votes" title="Apoyos de la comunidad; no son verificación">${ic('thumb')}${i.votes}<span class="sr"> apoyos comunitarios</span></span></div>
    <p class="updated">Actualizado ${f(i.updatedAt)}</p>
  </article>`;
  AC.card = card;

  const mapBase = inner => `<rect width="100" height="60" fill="#DDE1E6"/><path d="M78 0h22v60H90c-4-20-2-40-12-60Z" fill="#A9CBE0"/><path d="M60 3l14-3 2 10-13 3z" fill="#AECBA8"/><path d="M24 30l10-3 3 10-11 2z" fill="#AECBA8"/><g stroke="#fff" stroke-width="2.200" fill="none"><path d="M0 14 100 2M0 32 100 20M0 50 100 38"/><path d="M12 0l7 60M40 0l7 60M66 0l7 60"/></g><text x="17" y="21" font-size="2.800" fill="#374151" transform="rotate(-7 17 21)">Av. Los Pinos</text><text x="42" y="42" font-size="2.800" fill="#374151" transform="rotate(-7 42 42)">Jr. Las Flores</text>${inner}`;
  const marker = (x, y, c = '#1F2937') => `<g transform="translate(${x} ${y})"><path d="M0 0c-3-3.500-4.500-5.500-4.500-8a4.500 4.500 0 0 1 9 0c0 2.500-1.500 4.500-4.500 8Z" fill="${c}" stroke="#fff" stroke-width=".7"/><circle cy="-8" r="1.700" fill="#fff"/></g>`;

  AC.filtered = () => {
    const u = AC.ui.f, q = u.q.trim().toLowerCase(), now = Date.now();
    const c = AC.s.community;
    return AC.s.incidents.filter(i => {
      if (u.cat && i.cat !== u.cat) return false;
      if (u.zona === 'sector' && (i.district !== c.d || i.sector !== c.s)) return false;
      if (u.zona === 'distrito' && i.district !== c.d) return false;
      if (u.fecha && now - new Date(i.createdAt) > +u.fecha * 864e5) return false;
      if (!u.estado && i.status === 'Cerrado') return false;
      if (u.estado && u.estado !== 'todos' && i.status !== u.estado) return false;
      return !q || `${i.title} ${i.desc} ${i.address} ${i.ref} ${i.sector} ${i.district}`.toLowerCase().includes(q);
    }).sort((a, b) => {
      const w = i => (i.sector === c.s && i.district === c.d ? 0 : i.district === c.d ? 1 : 2);
      return w(a) - w(b) || new Date(b.createdAt) - new Date(a.createdAt);
    });
  };

  AC.chips = () => {
    const u = AC.ui.f, out = [];
    if (u.cat) out.push(['cat', 'Categoría: ' + AC.CATS[u.cat].n]);
    if (u.zona !== 'sector') out.push(['zona', u.zona === 'todas' ? 'Zona: todas' : 'Zona: mi distrito']);
    if (u.fecha) out.push(['fecha', u.fecha === '1' ? 'Fecha: 24 horas' : `Fecha: ${u.fecha} días`]);
    if (u.estado) out.push(['estado', u.estado === 'todos' ? 'Estado: incluye cerrados' : 'Estado: ' + u.estado]);
    if (u.q.trim()) out.push(['q', 'Búsqueda: ' + u.q.trim()]);
    return out;
  };

  AC.results = () => {
    const list = AC.filtered(), chips = AC.chips();
    const chipHtml = chips.length ? `<div class="chips" aria-label="Filtros activos">${chips.map(([k, l]) => `<button class="chip" data-action="chip-off" data-k="${k}" aria-label="Quitar filtro ${esc(l)}">${esc(l)} ×</button>`).join('')}<button class="link" data-action="clear-filters">Limpiar filtros</button></div>` : '';
    const wide = AC.ui.f.zona === 'sector' ? '<button class="btn" data-action="zona-distrito">Ver todo mi distrito</button>' : '';
    const empt = empty(chips.length ? 'Ningún aviso coincide con estos filtros. Esto no significa que no exista riesgo en la zona.' : 'No hay avisos activos registrados en esta zona. Esto no significa que no exista riesgo.', chips.length ? '<button class="btn" data-action="clear-filters">Limpiar filtros</button>' : `<div class="row wrap center">${wide}<a class="btn primary" href="#/reportar">Reportar incidencia</a></div>`);
    let body;
    if (AC.ui.view === 'mapa' && AC.s.mapFail) body = `<div class="notice warn" role="alert">El mapa no se pudo cargar. Usa la lista: tiene las mismas referencias.</div><div class="grid-cards">${list.map(card).join('') || empt}</div>`;
    else if (AC.ui.view === 'mapa') {
      const pts = list.filter(i => i.point);
      body = `<div class="map"><svg viewBox="0 0 100 60" role="group" aria-label="Mapa ilustrativo con ${pts.length} incidentes">${mapBase(pts.map(i => `<a href="#/incidente/${esc(i.id)}" aria-label="${esc(AC.CATS[i.cat].n + ': ' + i.title)}"><title>${esc(AC.CATS[i.cat].n + ': ' + i.title)}</title>${marker(i.point.x, i.point.y)}</a>`).join(''))}</svg><span class="map-note">Mapa ilustrativo · sin GPS</span></div><ul class="map-legend">${pts.map(i => `<li>${catBadge(i.cat)} <a href="#/incidente/${esc(i.id)}">${esc(i.title)}</a></li>`).join('')}</ul>${list.length ? '' : empt}`;
    } else body = list.length ? `<div class="grid-cards">${list.map(card).join('')}</div>` : empt;
    return `${chipHtml}<p class="muted small" id="count">${list.length} ${list.length === 1 ? 'reporte' : 'reportes'}</p>${body}`;
  };

  const V = AC.V = {};

  V.inicio = () => {
    const u = AC.ui.f, c = AC.s.community;
    return `${head(`Hola, ${esc(AC.s.alias)}`, '¿Qué incidencia reportarás hoy?', `<a class="btn primary hide-d" href="#/reportar">${ic('plus')}Reportar</a>`)}
    <div class="row community"><span>${ic('pin')} ${esc(c.s)}, ${esc(c.d)}</span><a href="#/comunidad">Cambiar comunidad</a></div>
    <label class="lbl" for="q">Buscar por lugar o descripción</label><input id="q" class="input" type="search" data-filter="q" value="${esc(u.q)}" placeholder="Busca en tu comunidad">
    <div class="row between sec"><h2>Categorías</h2><a href="#/ranking">Ver prioridades</a></div>
    <div class="cats" role="group" aria-label="Filtrar por categoría">${Object.entries(AC.CATS).map(([k, x]) => `<button class="cat ${x.c} ${u.cat === k ? 'on' : ''}" aria-pressed="${u.cat === k}" data-action="filter-cat" data-v="${k}">${ic(x.i, 'lg')}${x.n}</button>`).join('')}</div>
    <details class="more-f" ${u.zona !== 'sector' || u.fecha || u.estado ? 'open' : ''}><summary>Más filtros: zona, fecha y estado</summary><div class="filters">
      <div><label class="lbl" for="f-zona">Zona</label><select id="f-zona" class="input" data-filter="zona">${opts([['sector', 'Mi sector'], ['distrito', 'Mi distrito'], ['todas', 'Todas las zonas']], u.zona)}</select></div>
      <div><label class="lbl" for="f-fecha">Fecha</label><select id="f-fecha" class="input" data-filter="fecha">${opts([['', 'Cualquiera'], ['1', 'Últimas 24 horas'], ['7', 'Últimos 7 días'], ['30', 'Últimos 30 días']], u.fecha)}</select></div>
      <div><label class="lbl" for="f-estado">Estado</label><select id="f-estado" class="input" data-filter="estado">${opts([['', 'Activos'], ['todos', 'Todos, incluidos cerrados'], ...AC.STATES], u.estado)}</select></div>
    </div></details>
    <div class="row between sec"><h2>${u.zona === 'sector' ? `Incidencias en ${esc(c.s)}` : u.zona === 'distrito' ? `Incidencias en ${esc(c.d)}` : 'Incidencias en todas las zonas'}</h2><div class="seg" role="group" aria-label="Vista de resultados"><button data-action="view" data-v="lista" aria-pressed="${AC.ui.view === 'lista'}">Lista</button><button data-action="view" data-v="mapa" aria-pressed="${AC.ui.view === 'mapa'}">Mapa</button></div></div>
    <div id="results" aria-live="polite">${AC.results()}</div>`;
  };

  V.feed = () => {
    const t = AC.ui.feed, z = AC.ui.feedZona, c = AC.s.community;
    const list = AC.s.incidents.filter(i => (t === 'todos' || (t === 'auth' ? i.origin !== 'Vecino' : i.origin === 'Vecino'))
      && (z === 'todas' || (i.district === c.d && (z === 'distrito' || i.sector === c.s)))
      && (AC.ui.showClosed || i.status !== 'Cerrado')).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return `${head('Feed comunitario', `Publicaciones de vecinos y de emisores autorizados de ${z === 'sector' ? esc(c.s) : z === 'distrito' ? esc(c.d) : 'todas las zonas'}, siempre identificadas.`)}
    <div class="scope"><div class="seg" role="group" aria-label="Zona del feed">${[['sector', 'Mi sector'], ['distrito', 'Mi distrito'], ['todas', 'Todas']].map(([v, l]) => `<button data-action="feed-zona" data-v="${v}" aria-pressed="${z === v}">${l}</button>`).join('')}</div>
    <div class="seg" role="group" aria-label="Origen">${[['todos', 'Todos'], ['vecinos', 'Vecinos'], ['auth', 'Autorizados']].map(([v, l]) => `<button data-action="feed" data-v="${v}" aria-pressed="${t === v}">${l}</button>`).join('')}</div>
    <label class="switch"><input type="checkbox" data-closed ${AC.ui.showClosed ? 'checked' : ''}> Mostrar cerrados</label></div>
    <div class="grid-cards">${list.map(card).join('') || empty('No hay publicaciones activas con estos criterios.', z !== 'todas' ? '<button class="btn" data-action="feed-zona" data-v="todas">Ver todas las zonas</button>' : '')}</div>`;
  };

  V.ranking = () => {
    const days = AC.ui.rank, c = AC.s.community;
    const list = AC.s.incidents.filter(i => i.district === c.d && (AC.ui.showClosed || i.status !== 'Cerrado') && (!days || Date.now() - new Date(i.createdAt) <= days * 864e5)).sort((a, b) => b.votes - a.votes);
    return `${head('Prioridades de la comunidad', `Avisos de ${esc(c.d)} más apoyados por los vecinos. Es una prioridad comunitaria. No indica prioridad operativa, veracidad ni promesa de atención.`)}
    <div class="scope"><div><label class="lbl" for="rank-p">Periodo</label><select id="rank-p" class="input narrow" data-rank>${opts([[1, 'Últimas 24 horas'], [7, 'Últimos 7 días'], [0, 'Todo']], days)}</select></div>
    <label class="switch"><input type="checkbox" data-closed ${AC.ui.showClosed ? 'checked' : ''}> Mostrar cerrados</label></div>
    <ol class="rank">${list.map(i => `<li class="card"><div>${catBadge(i.cat)} <a href="#/incidente/${esc(i.id)}">${esc(i.title)}</a><p class="muted small">${esc(i.sector)}, ${esc(i.district)} · Estado: ${esc(i.status)}</p></div><span class="votes">${ic('thumb')}${i.votes}<span class="sr"> apoyos</span></span></li>`).join('') || `<li>${empty('Sin avisos en este periodo.')}</li>`}</ol>`;
  };

  V.detalle = id => {
    const i = AC.byId(id);
    if (!i) return `${head('Aviso no encontrado')}${empty('Este aviso no existe o todavía no tiene enlace público.', '<a class="btn" href="#/inicio">Volver a Inicio</a>')}`;
    const voted = !!AC.s.votes[id], fol = AC.s.follows.includes(id);
    const evid = i.restricted ? `<div class="notice">La evidencia de este aviso está restringida para proteger a las personas involucradas. El resto de la información sigue disponible.</div>` :
      i.photo ? (AC.ui.showPhoto === id ? `<img class="evid" src="${esc(i.photo)}" alt="Evidencia adjuntada voluntariamente por quien reportó">` : `<button class="btn" data-action="show-photo" data-id="${esc(id)}">Ver evidencia (puede ser sensible)</button>`) : '<p class="muted">Sin fotografía. Reportar sin foto es válido.</p>';
    return `${AC.ui.W ? `<div class="notice">Tienes un reporte en curso. <a href="#/reportar">Volver a mi reporte</a></div>` : ''}
    ${head(esc(i.title), `${esc(i.id)} · ${i.origin === 'Vecino' ? 'Publicado por ' + esc(i.alias) : 'Emisor autorizado (demo)'}`, `<a class="btn" href="#/inicio">${ic('back')}Volver</a>`)}
    <div class="two"><div class="col">
      <section class="card"><div class="row wrap">${catBadge(i.cat)}${stBadge(i.status)}</div><p class="desc">${esc(i.desc)}</p>
      <dl class="dl"><dt>Lugar</dt><dd>${esc(i.address)}${i.approx ? ' <span class="badge st-off">Aproximada</span>' : ''}</dd><dt>Referencia</dt><dd>${esc(i.ref) || 'Sin referencia'}</dd><dt>Zona</dt><dd>${esc(i.sector)}, ${esc(i.district)}</dd><dt>Hora del hecho</dt><dd>${f(i.eventAt)}</dd><dt>Registrado</dt><dd>${f(i.createdAt)}</dd><dt>Actualizado</dt><dd>${f(i.updatedAt)}</dd></dl>
      <h2>Evidencia</h2>${evid}</section>
      <section class="card"><h2>Participa</h2>
        <p class="big-n" id="vote-count">${i.votes} <span>apoyos comunitarios</span></p><p class="muted small">Un apoyo visibiliza el aviso. No es observación directa, verificación oficial ni promesa de atención.</p>
        <div class="row wrap"><button class="btn ${voted ? 'on' : 'primary'}" data-action="vote" data-id="${esc(id)}" aria-pressed="${voted}">${ic('thumb')}${voted ? 'Retirar apoyo' : 'Apoyar'}</button>
        <button class="btn" data-action="follow" data-id="${esc(id)}" aria-pressed="${fol}">${ic('bell')}${fol ? 'Dejar de seguir' : 'Seguir'}</button>
        ${i.mine ? `<a class="btn" href="#/incidente/${esc(id)}/editar">Corregir mi reporte</a>` : ''}</div>
        <div class="secondary-acts"><button class="link" data-action="share" data-id="${esc(id)}">${ic('share')}Compartir</button><button class="link" data-action="flag" data-id="${esc(id)}">${ic('flag')}Informar problema</button></div>
        ${fol ? '<p class="ok small" id="follow-state">Sigues este incidente. Lo encontrarás en Mis Reportes › Seguidos.</p>' : ''}
      </section></div>
    <div class="col">
      <section class="card"><h2>Historial</h2><ol class="tl">${[...i.history].reverse().map(h => `<li><b>${esc(h.status)}</b><span class="muted small">${f(h.at)} · ${esc(h.who)}</span><span>${esc(h.note)}</span></li>`).join('')}</ol>
      ${i.versions.length ? `<h3>Versiones anteriores</h3><ul class="plain">${i.versions.map(v => `<li class="small"><b>${f(v.at)}</b>: ${esc(v.desc)} · Ref.: ${esc(v.ref)}</li>`).join('')}</ul>` : ''}</section>
      <section class="card"><h2>Comentarios</h2>
        <ul class="plain comments">${i.comments.map(c => `<li><b>${esc(c.alias)}</b> <span class="muted small">${f(c.at)}</span><p>${esc(c.text)}</p>${c.flagged ? '<span class="muted small">Denunciado: en revisión</span>' : `<button class="link" data-action="flag-comment" data-id="${esc(id)}" data-c="${esc(c.id)}">Denunciar comentario</button>`}</li>`).join('') || '<li class="muted">Aún no hay comentarios.</li>'}</ul>
        <label class="lbl" for="c-text">Añade contexto útil</label><textarea id="c-text" class="input" rows="3" aria-describedby="c-help c-text-err">${esc(AC.ui.draftComment)}</textarea>
        <p class="muted small" id="c-help"><span id="c-n">${AC.ui.draftComment.length}</span>/500 caracteres. No incluyas datos privados de otras personas.</p><p class="err" id="c-text-err"></p>
        <button class="btn primary" data-action="comment" data-id="${esc(id)}">Publicar comentario</button>
      </section></div></div>`;
  };

  V.editar = id => {
    const i = AC.byId(id);
    if (!i || !i.mine) return `${head('Acceso rechazado')}<div class="notice danger" role="alert">Solo quien publicó este reporte puede corregirlo. El reporte se conserva sin cambios.</div><a class="btn" href="#/incidente/${esc(id)}">Volver al detalle</a>`;
    return `${head('Corregir mi reporte', `${esc(i.id)} · El estado operativo no se puede modificar aquí.`)}
    <div class="card form"><label class="lbl" for="ed-desc">Descripción *</label><textarea id="ed-desc" class="input" rows="4" maxlength="500" aria-describedby="ed-desc-err">${esc(i.desc)}</textarea><p class="err" id="ed-desc-err"></p>
    <label class="lbl" for="ed-ref">Referencia</label><input id="ed-ref" class="input" value="${esc(i.ref)}">
    <div class="row wrap"><button class="btn primary" data-action="save-edit" data-id="${esc(id)}">Guardar corrección</button><a class="btn" href="#/incidente/${esc(id)}">Cancelar</a></div></div>`;
  };

  V.wizard = () => {
    const W = AC.ui.W, names = ['Qué pasó', 'Dónde', 'Revisión'], s = W.step;
    const top = `<div class="page-head"><a class="btn icon" href="#/inicio" aria-label="Salir del reporte">${ic('back')}</a><div class="grow"><h1 tabindex="-1">Nueva incidencia</h1><p class="muted">Paso ${s} de 3 · ${names[s - 1]}</p></div><button class="btn icon" data-action="guide" aria-label="Abrir guía de reporte">${ic('help')}</button></div>
    <div class="bar" role="progressbar" aria-label="Progreso del reporte" aria-valuemin="1" aria-valuemax="3" aria-valuenow="${s}"><span style="width:${Math.round(s / 3 * 100)}%"></span></div>`;
    let body = '';
    if (s === 1) body = `<fieldset class="card"><legend>¿Qué tipo de incidencia es?</legend><div class="cats" id="w-cat" role="radiogroup" aria-describedby="w-cat-err">${Object.entries(AC.CATS).map(([k, x]) => `<button class="cat ${x.c} ${W.cat === k ? 'on' : ''}" role="radio" aria-checked="${W.cat === k}" data-action="w-cat" data-v="${k}">${ic(x.i, 'lg')}${x.n}</button>`).join('')}</div><p class="err" id="w-cat-err"></p></fieldset>
      <div class="card form"><h2>Cuenta lo que viste</h2>
      <label class="lbl" for="w-desc">Descripción *</label><textarea id="w-desc" class="input" rows="4" data-w="desc" aria-required="true" aria-describedby="w-desc-ex w-desc-help w-desc-err" placeholder="Ej.: Sale agua de la vereda desde las 7 a. m. y ya llega a la pista">${esc(W.desc)}</textarea>
      <p class="ex" id="w-desc-ex">Ejemplo: «Sale agua de la vereda desde las 7 a. m. y ya llega a la pista».</p>
      <p class="muted small" id="w-desc-help"><span id="w-n">${W.desc.length}</span>/500 · Mínimo 10 caracteres. No incluyas nombres ni datos privados de otras personas.</p><p class="err" id="w-desc-err"></p>
      <label class="lbl" for="w-event">¿Cuándo ocurrió? *</label><input id="w-event" class="input" type="datetime-local" data-w="eventAt" value="${esc(W.eventAt)}" aria-describedby="w-event-help w-event-err"><p class="muted small" id="w-event-help">Ya tiene la hora actual; cámbiala solo si pasó antes. La hora de registro se guarda aparte.</p><p class="err" id="w-event-err"></p>
      <h2>Fotografía (opcional)</h2><div class="notice warn">No te expongas para tomar una foto. Tu aviso vale igual sin ella: si no tienes foto, solo pulsa Continuar.</div>
      ${W.photo ? `<img class="evid" src="${esc(W.photo)}" alt="Vista previa de la foto adjunta"><button class="btn" data-action="w-photo-rm">Retirar foto</button>` : `<label class="lbl" for="w-photo">Adjuntar JPG o PNG (máximo 5 MB)</label><input id="w-photo" class="input" type="file" accept="image/jpeg,image/png" aria-describedby="w-photo-err">`}<p class="err" id="w-photo-err"></p></div>`;
    if (s === 2) {
      const p = W.point;
      body = `<div class="card form"><h2>¿Dónde ocurrió?</h2><p class="muted">Toca el mapa y la dirección se completa sola, o escríbela. No solicitamos GPS.</p>
      <div class="seg mb" role="group" aria-label="Forma de indicar el lugar"><button data-action="w-mode" data-v="mapa" aria-pressed="${W.mode === 'mapa'}">Mapa manual</button><button data-action="w-mode" data-v="texto" aria-pressed="${W.mode === 'texto'}">Por escrito</button></div>
      ${W.mode === 'mapa' ? (AC.s.mapFail ? '<div class="notice warn" role="alert">El mapa no cargó. Elige “Por escrito” para continuar con una ubicación aproximada.</div>' : `<div class="map pick"><svg id="w-map" viewBox="0 0 100 60" tabindex="0" role="application" aria-label="Mapa manual. Haz clic o usa las flechas para mover el punto.">${mapBase(p ? marker(p.x, p.y, W.pointOk ? '#166534' : '#1F2937') : '')}</svg><span class="map-note">Mapa ilustrativo · sin GPS</span></div>
      <p class="muted small" id="w-point">${p ? `Punto seleccionado (${Math.round(p.x)}, ${Math.round(p.y)}). ${W.pointOk ? 'Confirmado.' : 'Puedes moverlo; se confirma al continuar.'}` : 'Aún no hay punto. Haz clic en el mapa o pulsa una flecha con el mapa enfocado.'}</p>
      <button class="btn" data-action="w-confirm" ${p ? '' : 'disabled'}>${ic('check')}${W.pointOk ? 'Ubicación confirmada' : 'Confirmar ubicación'}</button>`) : '<div class="notice">La ubicación se marcará como aproximada.</div>'}
      <p class="err" id="w-map-err"></p>
      <div class="two-f"><div><label class="lbl" for="w-district">Distrito *</label><select id="w-district" class="input" data-w="district">${opts(districts(), W.district)}</select></div>
      <div><label class="lbl" for="w-sector">Sector *</label><select id="w-sector" class="input" data-w="sector">${opts(AC.sectorsOf(W.district), W.sector)}</select></div></div>
      <label class="lbl" for="w-address">Dirección o lugar${W.mode === 'mapa' ? '' : ' *'}</label><input id="w-address" class="input" data-w="address" value="${esc(W.address)}" placeholder="Ej.: Av. Los Pinos con Jr. Las Flores" aria-describedby="w-address-help w-address-err">
      ${W.autoAddr && W.address ? '<p class="auto-note" id="w-address-help">Se completó con el punto del mapa. Puedes corregirla.</p>' : `<p class="ex" id="w-address-help">${W.mode === 'mapa' ? 'Se completa al tocar el mapa. ' : ''}Ejemplo: «Av. Los Pinos con Jr. Las Flores».</p>`}<p class="err" id="w-address-err"></p>
      <label class="lbl" for="w-ref">Referencia (opcional)</label><input id="w-ref" class="input" data-w="ref" value="${esc(W.ref)}" placeholder="Ej.: frente al parque, junto a la escalera" aria-describedby="w-ref-help">
      <p class="ex" id="w-ref-help">Ejemplo: «frente al parque». Indica un lugar de referencia, no tu domicilio.</p></div>`;
    }
    if (s === 3) {
      const dups = AC.findDups(W);
      body = `<div class="card form"><h2>Revisa tu reporte</h2><dl class="dl">
        <dt>Qué pasó</dt><dd>${AC.CATS[W.cat].n}: ${esc(W.desc)} <button class="link" data-action="w-go" data-v="1">Editar</button></dd>
        <dt>Hora del hecho</dt><dd>${f(W.eventAt)}</dd><dt>Evidencia</dt><dd>${W.photo ? 'Foto adjunta' : 'Sin foto'}</dd>
        <dt>Ubicación</dt><dd>${esc(W.address || W.ref)}${W.ref && W.address ? ' (' + esc(W.ref) + ')' : ''}, ${esc(W.sector)}, ${esc(W.district)}${W.mode === 'mapa' ? ' · punto en mapa' : ' · aproximada'} <button class="link" data-action="w-go" data-v="2">Editar</button></dd></dl>
      ${dups.length && !W.dupOk ? `<div class="notice warn" id="dups"><h3>¿Es alguno de estos avisos?</h3><ul class="plain">${dups.map(d => `<li><a href="#/incidente/${esc(d.id)}">${esc(d.title)}</a> <span class="muted small">${esc(d.address)} · ${rel(d.createdAt)}</span></li>`).join('')}</ul><p class="small">Si es el mismo, ábrelo y apóyalo para no duplicarlo.</p><button class="btn" data-action="w-dup-ok">Es otro incidente</button></div>` : ''}
      <p class="err" id="w-send-err"></p><p class="muted small">Se mostrará “Recibido” solo cuando la plataforma confirme el envío.</p></div>`;
    }
    const next = s < 3 ? `<button class="btn primary" data-action="w-next">Continuar</button>` : `<button class="btn primary" data-action="w-send">${AC.online() ? 'Enviar reporte' : 'Guardar como pendiente'}</button>`;
    return `<div class="wizard">${top}${body}<div class="row actions">${s > 1 ? '<button class="btn" data-action="w-back">Atrás</button>' : ''}${next}</div><button class="link center" data-action="w-draft">Guardar borrador</button></div>`;
  };

  V.pendientes = () => `${head('Pendientes y borradores', 'Se guardan solo en este dispositivo. Los vecinos aún no pueden verlos.')}
    ${AC.s.queue.length ? `<div class="grid-cards">${AC.s.queue.map(q => `<article class="card" data-local="${esc(q.localId)}"><div class="row between wrap">${stBadge(q.state)}<code>${esc(q.localId)}</code></div><h3>${esc((q.data.desc || 'Reporte sin descripción').slice(0, 60))}</h3><p class="meta">Guardado ${f(q.savedAt)}${q.data.eventAt ? ' · Hecho ' + f(q.data.eventAt) : ''}</p>
      <div class="row wrap"><button class="btn" data-action="q-open" data-id="${esc(q.localId)}">Abrir</button>${q.state === 'Pendiente de envío' ? `<button class="btn primary" data-action="q-retry" data-id="${esc(q.localId)}">Reintentar</button>` : ''}<button class="btn" data-action="q-share" data-id="${esc(q.localId)}">Compartir</button><button class="btn" data-action="q-del" data-id="${esc(q.localId)}">Eliminar</button></div></article>`).join('')}</div>` : empty('No tienes reportes guardados en este dispositivo.', '<a class="btn primary" href="#/reportar">Nuevo reporte</a>')}`;

  V.mis = () => {
    const u = AC.ui.mis, base = u.tab === 'mios' ? AC.s.incidents.filter(i => i.mine) : AC.s.incidents.filter(i => AC.s.follows.includes(i.id));
    const list = base.filter(i => (!u.estado || i.status === u.estado) && (!u.fecha || Date.now() - new Date(i.createdAt) <= u.fecha * 864e5));
    return `${head('Mis Reportes', '', `<a class="btn" href="#/pendientes">${ic('queue')}Pendientes (${AC.s.queue.length})</a>`)}
    <div class="seg mb" role="group" aria-label="Historial"><button data-action="mis-tab" data-v="mios" aria-pressed="${u.tab === 'mios'}">Mis reportes</button><button data-action="mis-tab" data-v="seg" aria-pressed="${u.tab === 'seg'}">Seguidos</button></div>
    <div class="filters two-col"><div><label class="lbl" for="m-fecha">Fecha</label><select id="m-fecha" class="input" data-mis="fecha">${opts([['', 'Cualquiera'], ['7', 'Últimos 7 días'], ['30', 'Últimos 30 días']], u.fecha)}</select></div><div><label class="lbl" for="m-estado">Estado</label><select id="m-estado" class="input" data-mis="estado">${opts([['', 'Todos'], ...AC.STATES], u.estado)}</select></div></div>
    ${list.length ? `<div class="grid-cards">${list.map(i => card(i).replace('</h3>', `</h3><p class="small muted">${esc(i.id)}</p>`)).join('')}</div>` : empty(u.tab === 'mios' ? 'Aún no tienes reportes publicados.' : 'Todavía no sigues ningún incidente.', u.tab === 'mios' ? '<a class="btn primary" href="#/reportar">Reportar incidencia</a>' : '<a class="btn" href="#/inicio">Explorar incidentes</a>')}`;
  };

  V.alertas = () => {
    const p = AC.s.prefs;
    return `${head('Notificaciones', 'Las actualizaciones se guardan aquí. No usamos notificaciones push sin tu permiso.')}
    <div class="two"><section class="card col-main"><h2>Centro de alertas</h2><ul class="plain alerts">${AC.s.alerts.map(a => `<li class="${a.read ? '' : 'unread'}"><a href="#/incidente/${esc(a.incId)}" data-action="alert-open" data-id="${esc(a.id)}">${esc(a.text)}</a><span class="muted small">${esc(a.who)} · ${f(a.at)}</span></li>`).join('') || '<li class="muted">No tienes alertas.</li>'}</ul></section>
    <section class="card form"><h2>Mis alertas por zona</h2>
      <label class="lbl" for="p-mode">Alcance</label><select id="p-mode" class="input" data-pref="mode">${opts([['zona', 'Mi sector'], ['radio', 'Radio alrededor del sector']], p.mode)}</select>
      ${p.mode === 'radio' ? `<label class="lbl" for="p-radius">Radio</label><select id="p-radius" class="input" data-pref="radius">${opts([[1, '1 km'], [2, '2 km'], [5, '5 km']], p.radius)}</select>` : ''}
      <fieldset class="checks"><legend>Categorías</legend>${Object.entries(AC.CATS).map(([k, x]) => `<label><input type="checkbox" data-pref-cat="${k}" ${p.cats[k] ? 'checked' : ''}> ${x.n}</label>`).join('')}</fieldset>
      <label class="switch"><input type="checkbox" data-pref="paused" ${p.paused ? 'checked' : ''}> Pausar avisos personalizados</label>
      <p class="muted small">Recibir novedades requiere conexión. Tus preferencias se guardan al cambiarlas.</p></section></div>`;
  };

  V.comunidad = () => {
    const c = AC.s.community, q = AC.ui.cq.trim().toLowerCase(), found = AC.COMMUNITIES.filter(x => !q || `${x.s} ${x.d}`.toLowerCase().includes(q));
    const ds = AC.ui.period, inS = AC.s.incidents.filter(i => i.district === c.d && i.sector === c.s && Date.now() - new Date(i.createdAt) <= ds * 864e5 && (!AC.ui.bcat || i.cat === AC.ui.bcat));
    const act = inS.filter(i => i.status !== 'Cerrado'), max = Math.max(1, ...Object.keys(AC.CATS).map(k => inS.filter(i => i.cat === k).length));
    const canBoard = AC.s.role !== 'vecino';
    const days = [...Array(7)].map((_, n) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - n)); return { l: d.toLocaleDateString('es-PE', { weekday: 'short' }), n: inS.filter(i => { const x = new Date(i.createdAt); return x >= d && x < new Date(+d + 864e5); }).length }; });
    const dmax = Math.max(1, ...days.map(d => d.n));
    return `${head('Comunidad', `Seleccionada: ${esc(c.s)}, ${esc(c.d)}`)}
    <div class="two"><section class="card form"><h2>Selecciona tu comunidad</h2><p class="muted small">No necesitas publicar tu domicilio. Elegir un sector no te da autorización institucional.</p>
      <label class="lbl" for="cq">Buscar distrito o sector</label><input id="cq" class="input" type="search" data-cq value="${esc(AC.ui.cq)}">
      <div id="c-results">${AC.commResults(found)}</div></section>
    <section class="card"><h2>Tablero del sector</h2>
    ${canBoard ? `<div class="filters two-col"><div><label class="lbl" for="b-p">Periodo</label><select id="b-p" class="input" data-board="period">${opts([[7, 'Últimos 7 días'], [30, 'Últimos 30 días'], [1, 'Últimas 24 horas']], ds)}</select></div><div><label class="lbl" for="b-c">Categoría</label><select id="b-c" class="input" data-board="bcat">${opts([['', 'Todas'], ...Object.entries(AC.CATS).map(([k, x]) => [k, x.n])], AC.ui.bcat)}</select></div></div>
      ${inS.length ? `<div class="kpis"><div><b id="kpi-active">${act.length}</b><span>Reportes activos</span></div><div><b>${inS.length}</b><span>Reportes del periodo</span></div></div>
      <h3>Por categoría</h3><ul class="bars plain">${Object.entries(AC.CATS).map(([k, x]) => { const n = inS.filter(i => i.cat === k).length; return `<li><span>${x.n}</span><i><b style="width:${n / max * 100}%"></b></i><em>${n}</em></li>`; }).join('')}</ul>
      <h3>Evolución de 7 días</h3><div class="spark" role="img" aria-label="Reportes por día: ${days.map(d => d.l + ' ' + d.n).join(', ')}">${days.map(d => `<div><b style="height:${d.n / dmax * 100}%"></b><span>${esc(d.l)}</span></div>`).join('')}</div>
      <p class="muted small">Son reportes registrados, no la incidencia real del sector. No se muestran identidades.</p>` : `<div class="empty" id="board-empty"><p>Cero reportes registrados en este periodo. Esto no permite concluir que no hubo incidentes.</p></div>`}` : `<div class="notice" id="board-lock">El tablero está disponible para el rol de coordinación. Cambia a “Coordinación” en el panel de demostración.</div>`}
    </section></div>`;
  };

  AC.commResults = found => found.length ? `<ul class="plain comm">${found.map(x => `<li><button class="btn ${x.d === AC.s.community.d && x.s === AC.s.community.s ? 'on' : ''}" data-action="pick-comm" data-d="${esc(x.d)}" data-s="${esc(x.s)}">${esc(x.s)}, ${esc(x.d)}</button></li>`).join('')}</ul>` :
    `<div class="notice">No encontramos ese sector. Puedes consultar por distrito o solicitar su inclusión.</div><label class="lbl" for="c-dist">Consultar por distrito</label><select id="c-dist" class="input">${opts(districts())}</select><div class="row wrap"><button class="btn" data-action="comm-district">Consultar distrito</button><button class="btn" data-action="comm-request">Solicitar inclusión</button></div>`;

  V.respuesta = () => {
    if (AC.s.role !== 'respuesta') return `${head('Bandeja de respuesta')}<div class="notice danger" role="alert" id="denied">Acceso restringido a personal autorizado. No se muestran reportes de esta bandeja.</div><a class="btn" href="#/inicio">Volver a Inicio</a>`;
    const c = AC.s.community, list = AC.s.incidents.filter(i => i.district === c.d).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return `${head('Bandeja de respuesta', `Jurisdicción de demostración: ${esc(c.d)}. Recibido no significa que haya atención asignada.`)}
    <div class="table-wrap" tabindex="0" role="region" aria-label="Reportes de la jurisdicción"><table><caption class="sr">Reportes recibidos</caption><thead><tr><th scope="col">Aviso</th><th scope="col">Categoría</th><th scope="col">Lugar</th><th scope="col">Hora</th><th scope="col">Situación</th><th scope="col">Acción</th></tr></thead><tbody>
    ${list.map(i => `<tr><td data-l="Aviso"><a href="#/incidente/${esc(i.id)}">${esc(i.id)}</a></td><td data-l="Categoría">${AC.CATS[i.cat].n}</td><td data-l="Lugar">${esc(i.address)}, ${esc(i.sector)}</td><td data-l="Hora">${f(i.createdAt)}</td><td data-l="Situación">${stBadge(i.status)}</td><td data-l="Acción"><button class="btn" data-action="status" data-id="${esc(i.id)}">Actualizar</button></td></tr>`).join('') || `<tr><td colspan="6">No hay reportes en esta jurisdicción.</td></tr>`}</tbody></table></div>`;
  };

  V.perfil = () => `${head('Perfil', 'Tu alias es público. Tu correo no se muestra a otros vecinos.')}
    <div class="two"><section class="card form"><h2>Datos de demostración</h2><label class="lbl" for="alias">Alias público</label><input id="alias" class="input" maxlength="24" value="${esc(AC.s.alias)}" aria-describedby="alias-err"><p class="err" id="alias-err"></p><button class="btn primary" data-action="save-alias">Guardar alias</button></section>
    <section class="card"><h2>Más opciones</h2><ul class="plain links"><li><a href="#/alertas">${ic('bell')}Notificaciones y zonas</a></li><li><a href="#/ranking">${ic('trophy')}Prioridades de la comunidad</a></li><li><a href="#/comunidad">${ic('users')}Comunidad y tablero</a></li><li><a href="#/respuesta">${ic('shield')}Bandeja de respuesta</a></li><li><a href="#/pendientes">${ic('queue')}Pendientes y borradores</a></li><li><button class="link" data-action="guide">${ic('help')}Cómo funciona</button></li></ul></section></div>
    <section class="card"><h2>Reiniciar la demostración</h2><p class="muted">Borra los datos guardados en este navegador y vuelve a los avisos de ejemplo.</p><button class="btn" data-action="reset">Reiniciar datos</button></section>`;

  V.guide = () => {
    const saved = AC.s.guideAt, offline = !AC.online();
    return `<div class="dlg-head"><h2 id="dlg-title">Cómo funciona AlertCom</h2><button class="btn icon" data-action="dlg-close" aria-label="Cerrar guía">×</button></div>
    ${offline && saved ? `<p class="notice" id="guide-copy">Estás sin conexión. Copia guardada el ${f(saved)}.</p>` : ''}
    <ol class="steps compact"><li><b>Qué pasó.</b> Elige el tipo de incidente y cuenta qué viste y cuándo. <strong>La foto es opcional.</strong></li><li><b>Dónde.</b> Toca el mapa y la dirección se completa sola, o escríbela. No pedimos GPS.</li><li><b>Revisión.</b> Corrige lo necesario y envía.</li></ol>
    <div class="notice danger"><strong>Si el peligro continúa:</strong> prioriza tu integridad, aléjate y usa el canal oficial: 105 Policía, 116 Bomberos, 106 SAMU.</div>
    <p class="muted small">AlertCom es un canal comunitario complementario: no reemplaza a las centrales de emergencia, no despacha unidades y sus apoyos no certifican la veracidad de un aviso. Sin internet solo conserva tu reporte en este dispositivo.</p>
    <button class="btn primary" data-action="dlg-close">Entendido</button>`;
  };
})();
