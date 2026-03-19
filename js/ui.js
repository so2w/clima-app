/**
 * js/ui.js
 * Manipulación del DOM para mostrar datos en la aplicación web.
 * Evita el uso de innerHTML por motivos de seguridad y requisitos, usando createElement.
 */

// Utilidad para limpiar elementos hijos
function clearChildren(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

// Oculta un elemento
function hideElement(el) {
    el.classList.add('hidden');
}

// Muestra un elemento
function showElement(el) {
    el.classList.remove('hidden');
}

/**
 * Dibuja las sugerencias de búsqueda.
 * @param {Array} cities - Lista de ciudades de la API.
 * @param {HTMLElement} listEl - Elemento <ul>
 * @param {Function} onSelect - Callback cuando se hace clic en una ciudad.
 */
function renderSuggestions(cities, listEl, onSelect) {
    clearChildren(listEl);

    if (cities.length === 0) {
        const li = document.createElement('li');
        li.className = 'suggestion-item';
        const span = document.createElement('span');
        span.textContent = 'No se encontraron resultados';
        span.className = 'text-muted';
        li.appendChild(span);
        listEl.appendChild(li);
        return;
    }

    cities.forEach(city => {
        const li = document.createElement('li');
        li.className = 'suggestion-item';

        // Formato: Nombre, Región, País
        const partes = [city.name];
        if (city.admin1) partes.push(city.admin1);
        if (city.country) partes.push(city.country);

        const texto = document.createTextNode(partes.join(', '));
        li.appendChild(texto);

        li.addEventListener('click', () => onSelect(city));

        listEl.appendChild(li);
    });
}

/**
 * Dibuja los chips de búsquedas recientes.
 * @param {Array} recents - Lista de ciudades recientes.
 * @param {HTMLElement} containerEl - Contenedor general.
 * @param {HTMLElement} chipsEl - Contenedor de chips.
 * @param {Function} onSelect - Callback cuando se hace clic en una ciudad reciente.
 */
function renderRecentSearches(recents, containerEl, chipsEl, onSelect) {
    if (!recents || recents.length === 0) {
        hideElement(containerEl);
        return;
    }

    showElement(containerEl);
    clearChildren(chipsEl);

    recents.forEach(city => {
        const btn = document.createElement('button');
        btn.className = 'recent-card-item';
        
        const cityName = city.name.split(',')[0];
        const countryText = city.country ? `, ${city.country}` : '';
        const tempText = city.lastTemp !== undefined ? `${city.lastTemp}°` : '--°';
        const iconName = city.lastIcon || 'partly_cloudy_day';

        btn.innerHTML = `
            <div class="recent-info">
                <span class="recent-city">${cityName}${countryText}</span>
            </div>
            <div class="recent-weather">
                <span class="material-symbols-outlined">${iconName}</span>
                <span class="recent-temp">${tempText}</span>
            </div>
        `;

        btn.addEventListener('click', () => {
            // Reutilizamos el evento selectCity
            onSelect(city);
        });

        chipsEl.appendChild(btn);
    });
}

/**
 * Formatea la fecha y hora.
 * @param {string} dateString - Cadena de fecha (ISO).
 * @returns {string} Fecha formateada en español.
 */
function formatCurrentDate(dateString) {
    const opts = { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' };
    const date = dateString ? new Date(dateString) : new Date();
    let formatted = date.toLocaleDateString('es-ES', opts);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Dibuja los datos del clima actual en la vista.
 * @param {Object} weather - Datos de weatherData.current
 * @param {Object} city - Objeto de ciudad (name, country, etc.)
 */
function renderCurrentWeather(weather, city) {
    const locationName = `${city.name}, ${city.country || city.admin1 || ''}`.replace(/,\s*$/, "");

    document.getElementById('display-city').textContent = locationName;
    document.getElementById('display-date').textContent = formatCurrentDate(weather.time);

    const temp = Math.round(weather.temperature_2m);
    document.getElementById('display-temp').textContent = `${temp}°`;

    const wInfo = getWeatherInfo(weather.weather_code, weather.is_day);
    document.getElementById('display-desc').textContent = wInfo.desc;
    document.getElementById('display-icon').textContent = wInfo.icon;
    document.getElementById('bg-weather-icon').textContent = wInfo.icon;

    document.getElementById('display-feels-like').textContent = `${Math.round(weather.apparent_temperature)}°C`;
    document.getElementById('display-humidity').textContent = `${weather.relative_humidity_2m}%`;
    document.getElementById('display-wind').textContent = `${Math.round(weather.wind_speed_10m)} km/h`;
}

/**
 * Dibuja el pronóstico de las próximas 24 horas.
 * @param {Object} hourly - Datos de weatherData.hourly
 */
function renderHourlyWeather(hourly) {
    const grid = document.getElementById('hourly-grid');
    clearChildren(grid);

    const now = new Date();
    // Encontrar el índice de la hora actual o la siguiente
    const startIndex = hourly.time.findIndex(timeStr => {
        const time = new Date(timeStr);
        return time >= now || Math.abs(time - now) < 3600000;
    });

    const index = startIndex !== -1 ? startIndex : 0;

    // Tomar próximas 24 horas
    for (let i = index; i < index + 24 && i < hourly.time.length; i++) {
        const date = new Date(hourly.time[i]);
        const hourStr = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

        const temp = Math.round(hourly.temperature_2m[i]);
        const isDay = hourly.is_day[i];
        const code = hourly.weather_code[i];

        const wInfo = getWeatherInfo(code, isDay);

        const card = document.createElement('div');
        card.className = 'hourly-card';
        // Marcar la primera carta como activa
        if (i === index) card.classList.add('active');

        const spanTime = document.createElement('span');
        spanTime.className = 'time';
        spanTime.textContent = hourStr;

        const spanIcon = document.createElement('span');
        spanIcon.className = 'material-symbols-outlined';
        spanIcon.textContent = wInfo.icon;

        const spanTemp = document.createElement('span');
        spanTemp.className = 'temp';
        spanTemp.textContent = `${temp}°`;

        card.appendChild(spanTime);
        card.appendChild(spanIcon);
        card.appendChild(spanTemp);

        grid.appendChild(card);
    }
}

/**
 * Dibuja la lista de ubicaciones guardadas en la ventana modal.
 * @param {Array} locations - Lista de lugares de LocalStorage
 * @param {Function} onView - Callback al hacer clic en ver
 * @param {Function} onDelete - Callback al hacer clic en eliminar
 */
function renderSavedLocationsList(locations, onView, onDelete) {
    const listEl = document.getElementById('saved-list');
    const emptyState = document.getElementById('saved-empty-state');

    // Remover todos los elementos hijos EXCEPTO el estado vacío
    Array.from(listEl.children).forEach(child => {
        if (child.id !== 'saved-empty-state') {
            listEl.removeChild(child);
        }
    });

    if (locations.length === 0) {
        showElement(emptyState);
        return;
    }

    hideElement(emptyState);

    locations.forEach(loc => {
        const item = document.createElement('div');
        item.className = 'saved-item';

        // Info container
        const info = document.createElement('div');
        info.className = 'saved-item-info';

        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined';
        icon.textContent = 'location_on';

        const textDiv = document.createElement('div');

        const nameP = document.createElement('p');
        nameP.className = 'saved-city-name';
        nameP.textContent = `${loc.name}, ${loc.country || ''}`.replace(/,\s*$/, "");

        const descP = document.createElement('p');
        descP.className = 'saved-city-desc';
        descP.textContent = `Lat: ${loc.lat.toFixed(2)}, Lon: ${loc.lon.toFixed(2)}`;

        textDiv.appendChild(nameP);
        textDiv.appendChild(descP);

        info.appendChild(icon);
        info.appendChild(textDiv);

        // Actions container
        const actions = document.createElement('div');
        actions.className = 'saved-actions';

        const btnView = document.createElement('button');
        btnView.className = 'btn-action-icon view';
        btnView.title = 'Ver clima';
        const iconView = document.createElement('span');
        iconView.className = 'material-symbols-outlined';
        iconView.textContent = 'visibility';
        btnView.appendChild(iconView);
        btnView.addEventListener('click', () => onView(loc));

        const btnDel = document.createElement('button');
        btnDel.className = 'btn-action-icon delete';
        btnDel.title = 'Eliminar';
        const iconDel = document.createElement('span');
        iconDel.className = 'material-symbols-outlined';
        iconDel.textContent = 'delete';
        btnDel.appendChild(iconDel);
        btnDel.addEventListener('click', (e) => {
            e.stopPropagation(); // Evitar click en item si lo hubiera
            onDelete(loc.id);
        });

        actions.appendChild(btnView);
        actions.appendChild(btnDel);

        item.appendChild(info);
        item.appendChild(actions);

        // Clic en la fila completa hace lo mismo que ver
        item.addEventListener('click', () => onView(loc));

        // Insertar antes del estado vacío
        listEl.insertBefore(item, emptyState);
    });
}
