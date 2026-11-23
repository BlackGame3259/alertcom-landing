(() => {
  const ic = AC.ic;
  const STREETS = 'M-20 120 1240 20M-20 300 1240 200M-20 480 1240 380M-20 660 1240 560M120 -20l70 760M380 -20l70 760M640 -20l70 760M900 -20l70 760M1120 -20l70 760';
  const pins = [
    ['agua', 'Fuga de agua', 'Hace 2 h', 'En revisión', 58, 24],
    ['seguridad', 'Robos al paso', 'Hace 9 h', 'Sin foto', 80, 45],
    ['electricidad', 'Poste apagado', 'Hace 5 h', 'En atención', 62, 68]
  ];

  AC.ticket = () => {
    const off = AC.ui.landOff;
    const stages = ['Borrador', 'Pendiente', 'Recibido', 'En revisión'], at = off ? 1 : 2;
    return `<div class="l-ticket ${off ? 'is-off' : ''}">
      <div class="l-ticket-top"><span>Aviso</span><b>LOC-7F2A</b></div>
      <p class="l-ticket-title">Fuga de agua frente al parque</p>
      <p class="l-ticket-place">${ic('pin')}Av. Los Pinos · sin foto · sin GPS</p>
      <ol class="l-track" aria-label="Estado del aviso">${stages.map((s, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}" ${i === at ? 'aria-current="step"' : ''}>${s}</li>`).join('')}</ol>
      <p class="l-ticket-msg" role="status">${off ? '<b>Pendiente de envío.</b> Guardado en este teléfono; todavía nadie lo ha recibido.' : '<b>Recibido.</b> La plataforma confirmó el envío. Un solo aviso, sin duplicados.'}</p>
      <button class="l-signal" data-action="land-signal" aria-pressed="${off}">${ic('wifi')}${off ? 'Recuperar la señal' : 'Cortar la señal'}</button>
    </div>`;
  };

  AC.V.landing = () => `<div class="l">
    <section class="l-hero">
      <svg class="l-city" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <path class="l-river" d="M1010-20c-70 190 40 340-40 500-30 80-20 170 10 260h260V-20Z"/>
        <path class="l-park" d="m470 330 130-22 18 124-132 22Z"/><path class="l-park" d="m760 60 110-18 12 84-112 18Z"/>
        <path class="l-streets" d="${STREETS}"/><path class="l-route" d="M196 640 452 410l258 28 214-250"/>
      </svg>
      <div class="l-pins" aria-hidden="true">${pins.map(([c, t, h, s, x, y], i) => `<div class="l-pin ${AC.CATS[c].c}" style="left:${x}%;top:${y}%;animation-delay:${.5 + i * .22}s"><i></i><span>${ic(AC.CATS[c].i)}<b>${t}</b><em>${h} · ${s}</em></span></div>`).join('')}</div>
      <div class="l-hero-copy">
        <p class="l-kicker">Reporte y alerta comunitaria</p>
        <h1 tabindex="-1">Lo que pasa en tu cuadra no debería <mark>perderse en un chat.</mark></h1>
        <p class="l-lead">Registra el hecho con lugar y hora, sin foto y sin GPS si no es seguro. AlertCom te dice con claridad si tu aviso sigue en tu teléfono o ya fue recibido.</p>
        <div class="l-cta"><a class="btn primary big" href="#/reportar">${ic('plus')}Reportar incidencia</a><a class="btn big l-ghost" href="#/inicio">Ver mi zona</a><button class="link" data-action="guide">${ic('help')}Cómo funciona</button></div>
      </div>
    </section>

    <section class="l-signal-sec" aria-labelledby="l-valor">
      <div><p class="l-num">01</p><h2 id="l-valor">La señal se cae.<br>Tu aviso no.</h2>
      <p>En una emergencia la cobertura suele fallar justo cuando más la necesitas. Pruébalo: corta la señal y mira qué le pasa al aviso.</p>
      <ul class="l-facts"><li><b>Información en un solo lugar.</b> Lista o mapa de tu sector, en vez de buscar entre mensajes.</li><li><b>Participas sin exponerte.</b> Foto opcional, alias público y correo privado.</li><li><b>Estados que dicen la verdad.</b> Guardado, recibido y en revisión nunca se confunden.</li></ul></div>
      <div id="l-ticket-slot">${AC.ticket()}</div>
    </section>

    <section class="l-route-sec" aria-labelledby="l-pasos"><p class="l-num">02</p><h2 id="l-pasos">Cuatro paradas, de lo que viste al aviso</h2>
      <ol class="l-stops"><li><b>Categoría</b><span>Agua, Electricidad, Saneamiento o Seguridad.</span></li><li><b>Descripción</b><span>Qué viste y cuándo. La foto puede esperar.</span></li><li><b>Ubicación</b><span>Marca el mapa o escribe “frente al parque”.</span></li><li><b>Revisión</b><span>Comprueba si alguien ya lo avisó y envía.</span></li></ol>
    </section>

    <section class="l-people" aria-labelledby="l-perfiles"><p class="l-num">03</p><h2 id="l-perfiles">Una misma calle, tres formas de estar en ella</h2>
      <a href="#/inicio"><b>Vecinos</b><span>Reportan, consultan avisos cercanos y siguen lo que ocurre después.</span><em>Consultar mi zona →</em></a>
      <a href="#/comunidad"><b>Dirigentes y brigadistas</b><span>Ven el resumen de su sector para organizar a la comunidad, sin exponer identidades.</span><em>Ver tablero →</em></a>
      <a href="#/respuesta"><b>Personal de respuesta</b><span>Con rol autorizado, revisan avisos y registran cada cambio de estado.</span><em>Ver bandeja →</em></a>
    </section>

    <section class="l-limits" aria-labelledby="l-lim"><div><p class="l-num">04</p><h2 id="l-lim">Lo que AlertCom no hace</h2>
      <p>Es un canal comunitario complementario. No reemplaza a las centrales de emergencia, no despacha unidades y un apoyo de vecinos no certifica que un aviso sea verdadero.</p></div>
      <dl class="l-phones"><div><dt>Policía</dt><dd>105</dd></div><div><dt>Bomberos</dt><dd>116</dd></div><div><dt>SAMU</dt><dd>106</dd></div></dl>
    </section>

    <section class="l-faq" aria-labelledby="l-faq-t"><h2 id="l-faq-t">Preguntas frecuentes</h2>
      <details><summary>¿Tengo que tomar una foto?</summary><p>No. Si fotografiar te pone en riesgo, continúa sin foto. Tu reporte vale igual.</p></details>
      <details><summary>¿Qué pasa si me quedo sin internet?</summary><p>El reporte se guarda en tu dispositivo como pendiente. Otros vecinos no lo verán hasta que lo reenvíes con conexión.</p></details>
      <details><summary>¿Los demás ven mis datos?</summary><p>Solo ven tu alias. Tu correo, tu domicilio y tus borradores no se publican.</p></details>
      <details><summary>¿Muchos apoyos significan que es cierto?</summary><p>No. Los apoyos muestran interés de la comunidad; la revisión la registra un rol autorizado.</p></details>
    </section>

    <footer class="l-foot"><a class="btn primary big" href="#/inicio">Entrar a AlertCom</a><p>AlertCom · Proyecto académico de HCI for UX Design, UPC 2026-20. Los avisos mostrados son ficticios.</p></footer>
  </div>`;
})();
