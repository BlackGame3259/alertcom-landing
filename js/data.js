window.AC = {};

AC.CATS = {
  agua: { n: 'Agua', i: 'drop', c: 'c-agua' },
  electricidad: { n: 'Electricidad', i: 'bolt', c: 'c-elec' },
  saneamiento: { n: 'Saneamiento', i: 'tap', c: 'c-san' },
  seguridad: { n: 'Seguridad', i: 'siren', c: 'c-seg' }
};

AC.STATES = ['Recibido', 'En revisión', 'En atención', 'Cerrado'];

AC.COMMUNITIES = [
  { d: 'Ate', s: 'Santa Clara' }, { d: 'Ate', s: 'Vitarte' }, { d: 'Ate', s: 'Salamanca' },
  { d: 'San Miguel', s: 'Maranga' }, { d: 'San Miguel', s: 'Pando' },
  { d: 'Cañete', s: 'San Vicente' }, { d: 'Cañete', s: 'Imperial' },
  { d: 'Magdalena del Mar', s: 'Centro' }, { d: 'Magdalena del Mar', s: 'Costanera' }
];

AC.FLAG_REASONS = ['Información incorrecta', 'Ya no está vigente', 'Ubicación equivocada', 'Contenido inapropiado', 'Expone datos privados'];

AC.seed = () => {
  const now = Date.now();
  const ago = h => new Date(now - h * 36e5).toISOString();
  const base = (id, cat, title, desc, h, district, sector, address, ref, x, y, status, votes, origin, extra = {}) => {
    const history = [{ at: ago(h - .05), who: 'Plataforma', status: 'Recibido', note: 'Aviso recibido por la plataforma.' }];
    if (status !== 'Recibido') history.push({ at: ago(Math.max(h - 1, .2)), who: 'Personal autorizado (demo)', status, note: 'Actualización de demostración.' });
    return { id, localId: 'seed-' + id, cat, title, desc, eventAt: ago(h + .1), createdAt: ago(h), updatedAt: history.at(-1).at, district, sector, address, ref, approx: false, point: { x, y }, photo: null, restricted: false, origin, alias: origin === 'Vecino' ? 'Vecino' + id.slice(-2) : 'Emisor autorizado (demo)', mine: false, status, votes, history, comments: [], versions: [], ...extra };
  };
  return [
    base('AC-1001', 'agua', 'Fuga de agua en la esquina', 'Sale agua de la vereda desde la mañana y ya llega a la pista.', 2, 'Ate', 'Santa Clara', 'Av. Los Pinos 234', 'Frente al parque del sector', 30, 22, 'En revisión', 24, 'Vecino'),
    base('AC-1002', 'saneamiento', 'Desagüe colapsado', 'El buzón se desborda y hay mal olor en toda la cuadra.', 26, 'Ate', 'Santa Clara', 'Calle Principal 456', 'A media cuadra del mercado', 62, 18, 'Recibido', 32, 'Vecino'),
    base('AC-1003', 'electricidad', 'Poste sin iluminación', 'El poste de la esquina lleva varias noches apagado.', 5, 'Ate', 'Santa Clara', 'Jr. Las Flores 890', 'Esquina con Av. Los Pinos', 48, 42, 'En atención', 15, 'Vecino'),
    base('AC-1004', 'seguridad', 'Robos al paso en el paradero', 'Vecinos comentan robos al paso por la noche. Evita el tramo si estás solo.', 9, 'Ate', 'Santa Clara', 'Paradero Santa Clara', 'Salida hacia la avenida', 74, 38, 'En revisión', 41, 'Vecino', { restricted: true }),
    base('AC-1005', 'agua', 'Corte programado de agua', 'Comunicado de demostración: corte de agua de 8:00 a 14:00 en el sector.', 30, 'Ate', 'Vitarte', 'Sector Vitarte', 'Todo el sector', 18, 44, 'Recibido', 9, 'Emisor autorizado'),
    base('AC-1006', 'electricidad', 'Cable caído en la vereda', 'Cable colgando a baja altura. No te acerques.', 60, 'San Miguel', 'Maranga', 'Av. La Paz 120', 'Junto a la bodega', 40, 28, 'Cerrado', 18, 'Vecino'),
    base('AC-1007', 'seguridad', 'Alarma de incendio en edificio', 'Se activó la alarma. La brigada de piso está verificando.', 3, 'San Miguel', 'Pando', 'Edificio residencial, piso 3', 'Junto a la escalera principal', 56, 30, 'En atención', 12, 'Emisor autorizado'),
    base('AC-1008', 'saneamiento', 'Basura acumulada en la acequia', 'La acequia está bloqueada y puede desbordarse si llueve.', 200, 'Cañete', 'San Vicente', 'Canal lateral', 'A la altura del puente', 24, 16, 'Recibido', 6, 'Vecino')
  ];
};
