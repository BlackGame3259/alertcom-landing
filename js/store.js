(() => {
  const KEY = 'alertcom.v1';
  const fresh = () => ({
    v: 1, incidents: AC.seed(), queue: [], votes: {}, follows: ['AC-1002'], alerts: [
      { id: 'a1', incId: 'AC-1002', text: 'Desagüe colapsado: Recibido', who: 'Plataforma', at: new Date(Date.now() - 25 * 36e5).toISOString(), read: false, kind: 'estado' }
    ], flags: [], requests: [],
    prefs: { mode: 'zona', radius: 2, cats: { agua: true, electricidad: true, saneamiento: true, seguridad: true }, paused: false },
    community: { d: 'Ate', s: 'Santa Clara' }, role: 'vecino', alias: 'VecinoSC', demoOffline: false, mapFail: false, guideAt: null, seq: 2000
  });

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { saved = null; }
  AC.s = saved && saved.v === 1 ? saved : fresh();

  AC.save = () => { try { localStorage.setItem(KEY, JSON.stringify(AC.s)); return true; } catch { return false; } };
  AC.reset = () => { AC.s = fresh(); AC.save(); };
  AC.online = () => navigator.onLine && !AC.s.demoOffline;
  AC.byId = id => AC.s.incidents.find(i => i.id === id);

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const addAlert = (incId, text, who, kind) => AC.s.alerts.unshift({ id: 'a' + Date.now() + Math.random().toString(36).slice(2, 6), incId, text, who, at: new Date().toISOString(), read: false, kind });
  const inPrefs = inc => {
    const p = AC.s.prefs;
    if (p.paused || !p.cats[inc.cat] || inc.district !== AC.s.community.d) return false;
    if (p.mode === 'zona') return inc.sector === AC.s.community.s;
    return Math.hypot(inc.point ? inc.point.x - 50 : 0, inc.point ? inc.point.y - 30 : 0) <= p.radius * 20;
  };

  AC.api = {
    async submit(item) {
      await wait(180);
      if (!AC.online()) throw new Error('sin-conexion');
      const dup = AC.s.incidents.find(i => i.localId === item.localId);
      if (dup) return dup;
      const d = item.data, now = new Date().toISOString();
      const inc = {
        id: 'AC-' + (++AC.s.seq), localId: item.localId, cat: d.cat, title: d.desc.trim().slice(0, 48) + (d.desc.trim().length > 48 ? '…' : ''),
        desc: d.desc.trim(), eventAt: new Date(d.eventAt).toISOString(), createdAt: now, updatedAt: now, district: d.district, sector: d.sector,
        address: d.address.trim(), ref: d.ref.trim(), approx: d.mode !== 'mapa', point: d.mode === 'mapa' ? d.point : null, photo: d.photo || null, restricted: false,
        origin: 'Vecino', alias: AC.s.alias, mine: true, status: 'Recibido', votes: 0,
        history: [{ at: now, who: 'Plataforma', status: 'Recibido', note: 'Acuse de recepción de la plataforma.' }], comments: [], versions: []
      };
      AC.s.incidents.unshift(inc);
      if (!AC.save()) { AC.s.incidents.shift(); throw new Error('almacenamiento'); }
      return inc;
    },
    async updateStatus(id, status, who, note) {
      if (AC.s.role !== 'respuesta') throw new Error('sin-permiso');
      if (!AC.STATES.includes(status) || !note || !note.trim() || !who || !who.trim()) throw new Error('datos');
      const inc = AC.byId(id);
      if (!inc) throw new Error('no-existe');
      const at = new Date().toISOString();
      inc.status = status; inc.updatedAt = at;
      inc.history.push({ at, who: who.trim(), status, note: note.trim() });
      if (AC.s.follows.includes(id) || inc.mine) addAlert(id, `${inc.title}: ${status}`, who.trim(), 'estado');
      AC.save();
      return inc;
    },
    simulateNeighborReport(cat) {
      const c = AC.s.community, at = new Date().toISOString(), id = 'AC-' + (++AC.s.seq);
      const inc = {
        id, localId: 'sim-' + id, cat, title: `Nuevo aviso de ${AC.CATS[cat].n.toLowerCase()} (simulado)`, desc: 'Aviso de demostración publicado por otro vecino.', eventAt: at, createdAt: at, updatedAt: at,
        district: c.d, sector: c.s, address: 'Referencia de ejemplo', ref: 'Sector ' + c.s, approx: false, point: { x: 50, y: 30 }, photo: null, restricted: false, origin: 'Vecino', alias: 'VecinoDemo', mine: false,
        status: 'Recibido', votes: 0, history: [{ at, who: 'Plataforma', status: 'Recibido', note: 'Acuse de recepción de la plataforma.' }], comments: [], versions: []
      };
      AC.s.incidents.unshift(inc);
      const alerted = inPrefs(inc);
      if (alerted) addAlert(id, `Nuevo aviso en tu zona: ${AC.CATS[cat].n}`, 'Plataforma', 'zona');
      AC.save();
      return { inc, alerted };
    }
  };
})();
