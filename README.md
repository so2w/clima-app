<div align="center">
  <img src="https://raw.githubusercontent.com/so2w/clima-app/main/assets/weather-icon.png" alt="ClimaApp Icon" width="100"/>
  <h1>ClimaApp 🌤️</h1>
  <p><strong>Un Dashboard Meteorológico Moderno, Rápido y Responsive</strong></p>

  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript Vanilla](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![Open-Meteo API](https://img.shields.io/badge/Open--Meteo-Data-blue?style=for-the-badge)](https://open-meteo.com/)
</div>

<br/>

## 🌟 Sobre el Proyecto

**ClimaApp** es una aplicación web del tiempo elegante, intuitiva y sumamente rápida, desarrollada sin dependencias ni frameworks externos (Vanilla JavaScript, HTML5 y CSS3 nativo). Su objetivo central es brindar una manera fácil, unificada y hermosa de conocer las condiciones climáticas actuales y futuras de cualquier lugar del mundo mediante una interfaz premium y altamente optimizada.

---

## ✨ Características Principales

*   🌍 **Buscador de Ciudades Global:** Autocompletado rápido integrando la API de Geocoding.
*   📍 **Geolocalización Automática:** Detecta la ubicación inicial del usuario (incluyendo un potente *fallback por IP* en caso de fallos del sistema o bloqueos de navegador).
*   🌡️ **Clima Actual Completo:** Temperatura, descripciones dinámicas dependientes del estado (soleado, lluvia, etc.), grandes iconos ilustrativos, sensación térmica, viento y humedad.
*   ⏱️ **Pronóstico Avanzado de 24 Horas:** Un carrusel deslizable (*scroll-horizontal nativo*) impecable para planificar tu día.
*   🗺️ **Google Maps Integrado:** Visualización interactiva incrustada en tiempo real (con iframe adaptativo) directamente en la interfaz.
*   🕒 **Historial Inteligente:** Tus últimas búsquedas quedan guardadas bajo el mapa, documentando y congelando la temperatura y el icono visual del clima de cuando las consultaste.
*   ⭐ **Ubicaciones Guardadas Seguras:** Dale al botón inferior derecho de "Guardar Ubicación" y mantén todas tus ciudades favoritas siempre a un solo clic sincronizadas en el equipo a través de `localStorage` nativo.
*   📱 **100% Pantalla Única (Responsive):** La interfaz Desktop ha sido calculada en UI/UX milimétricamente para desplegar todos sus módulos en una única altura de monitor (sin molesto scroll vertical), acoplándose limpiamente también a todos tus dispositivos de teléfono móvil.

## 🚀 Pila de Tecnologías (Tech Stack)

*   **Frontend y Estructura:** HTML5 semántico, CSS3 Vanilla asíncrono (Variables CSS globales, Flexbox, y Grids anidados).
*   **Lógica Core:** JavaScript Nativo Moderno (ES6+ sin empaquetadores pesados), manipulación ultra-segura asíncrona mediante `fetch`, componentes e inyecciones seguras nativas del DOM.
*   **Arquitectura:** Modularizada y dividida por dominios visuales (`api.js`, `main.js`, `storage.js`, `ui.js`, `weatherUtils.js`).
*   **Almacenamiento Local:** Window `localStorage` Browser API.
*   **Servicios Externos (Datos):**  [Open-Meteo API](https://open-meteo.com/) (Open-source Weather y Geocoding API) completamente gratuitas, GeoJS API (Geolocalización fallback por IP).

## 🛠️ Instalación Rápida y Uso Local

Dado que el entorno entero de renderizado de la UI/UX está cimentado íntegramente en lenguajes Nativos base para Web, **no necesitas descargar ni instalar pesadas dependencias de node u otro software de compilación**.

1. **Clona este repositorio** en tu equipo local a través de la terminal:
   ```bash
   git clone https://github.com/so2w/clima-app.git
   ```
2. Entra al directorio nativo del proyecto web:
   ```bash
   cd clima-app
   ```
3. Ejecuta directamente el archivo `index.html` en tu navegador predeterminado (o conéctalo velozmente mediante *Live Server* de tu editor web). ¡Listo para usarse!

---

<div align="center">
  <i>Diseñado, planificado y programado a la medida exacta de la simplicidad técnica y el altísimo rendimiento gráfico.</i>
</div>
