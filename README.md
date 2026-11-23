# AlertCom – Landing Page funcional

Proyecto del curso **HCI for UX Design (1ASI0784)**, UPC, ciclo 2026-20, NRC 15352.

Landing page responsive y prototipo funcional de AlertCom, una aplicación de reporte y alerta comunitaria. Implementa 30 historias de usuario core con HTML, CSS y JavaScript, sin base de datos: los datos son ficticios y se guardan en `localStorage`.

> Prototipo académico. No envía avisos a ninguna institución. En una emergencia real llama a 105 (Policía), 116 (Bomberos) o 106 (SAMU).

## Estructura

```text
index.html        Estructura base y accesibilidad
css/styles.css    Tokens, componentes y responsive de la aplicación
css/landing.css   Diseño de la landing
js/data.js        Categorías, comunidades y avisos de ejemplo
js/store.js       Persistencia local y plataforma simulada
js/views.js       Pantallas de la aplicación
js/landing.js     Contenido e interacción de la landing
js/app.js         Rutas, validaciones y acciones
sw.js             Copia sin conexión de la interfaz
assets/           Recursos gráficos
```

## Ejecutar

Abre `index.html` con cualquier servidor estático o publica la carpeta en GitHub Pages (rama `main`, carpeta raíz).

## Probar roles y conectividad

El botón **Demo** de la aplicación permite cambiar entre Vecino, Coordinación y Personal autorizado, simular falta de conexión o fallo del mapa, y generar el aviso de otro vecino.
