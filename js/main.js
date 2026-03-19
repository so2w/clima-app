/**
 * js/main.js
 * Lógica principal de la aplicación.
 * Conecta UI, API y Storage.
 */

// === Estado de la Aplicación ===
let currentCity = null;
let currentWeatherData = null;
let searchTimeout = null;

// === Referencias DOM ===
const DOM = {
    searchInput: document.getElementById('city-search'),
    searchBtn: document.getElementById('search-btn'),
    suggestionsBox: document.getElementById('suggestions'),
    suggestionsList: document.getElementById('suggestions-list'),

    recentSearchesContainer: document.getElementById('recent-searches-container'),
    recentChips: document.getElementById('recent-chips'),

    emptyState: document.getElementById('empty-state'),
    dashboard: document.getElementById('weather-dashboard'),
    btnSaveLocation: document.getElementById('btn-save-location'),

    // Modal
    btnOpenSaved: document.getElementById('btn-open-saved'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCloseModalFooter: document.getElementById('btn-close-modal-footer'),
    savedModal: document.getElementById('saved-modal'),

    // Scroll buttons
    btnScrollLeft: document.getElementById('btn-scroll-left'),
    btnScrollRight: document.getElementById('btn-scroll-right'),
    hourlyGrid: document.getElementById('hourly-grid')
};

// === Inicialización ===
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    updateSavedBtnState();
    updateRecentSearchesUI();
    
    const lastViewed = localStorage.getItem('LAST_VIEWED_CITY');
    if (lastViewed) {
        try {
            selectCity(JSON.parse(lastViewed));
        } catch (e) {
            requestUserLocation();
        }
    } else {
        requestUserLocation();
    }
});

// === Geolocalización ===
function requestUserLocation() {
    const previousPlaceholder = DOM.searchInput.placeholder;
    DOM.searchInput.placeholder = "Buscando tu ubicación...";
    
    // Función de fallback usando IP
    const fetchIPLocation = () => {
        fetch('https://get.geojs.io/v1/ip/geo.json')
            .then(res => res.json())
            .then(data => {
                DOM.searchInput.placeholder = previousPlaceholder;
                const cityMock = {
                    id: 'local-ip-' + Date.now(),
                    name: data.city || "Ubicación Actual",
                    latitude: parseFloat(data.latitude),
                    longitude: parseFloat(data.longitude),
                    country: data.country || "",
                    admin1: data.region || ""
                };
                selectCity(cityMock);
            })
            .catch(err => {
                DOM.searchInput.placeholder = previousPlaceholder;
                console.warn("Fallo el fallback de IP:", err);
            });
    };

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                DOM.searchInput.placeholder = previousPlaceholder;
                const cityMock = {
                    id: 'local-' + Date.now(),
                    name: "Ubicación Actual",
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    country: "",
                    admin1: ""
                };
                selectCity(cityMock);
            },
            (error) => {
                console.warn("Geolocalización bloqueada/denegada, usando IP fallback...");
                fetchIPLocation();
            },
            { timeout: 7000, enableHighAccuracy: false, maximumAge: 300000 }
        );
    } else {
        fetchIPLocation();
    }
}

// === Event Listeners ===
function initEventListeners() {
    // Buscador con Debounce
    DOM.searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();

        if (query.length < 2) {
            hideElement(DOM.suggestionsBox);
            return;
        }

        searchTimeout = setTimeout(() => {
            handleSearch(query);
        }, 500); // 500ms debounce
    });

    // Cerrar sugerencias al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!DOM.searchBtn.contains(e.target) &&
            !DOM.searchInput.contains(e.target) &&
            !DOM.suggestionsBox.contains(e.target)) {
            hideElement(DOM.suggestionsBox);
        }
    });

    // Botón buscar manual
    DOM.searchBtn.addEventListener('click', () => {
        const query = DOM.searchInput.value.trim();
        if (query.length >= 2) {
            handleSearch(query);
        }
    });

    // Botón guardar ubicación
    DOM.btnSaveLocation.addEventListener('click', () => {
        if (currentCity) {
            const saved = saveLocation({
                id: currentCity.id,
                name: currentCity.name,
                lat: currentCity.latitude,
                lon: currentCity.longitude,
                country: currentCity.country,
                admin1: currentCity.admin1
            });

            if (saved) {
                updateSavedBtnState();
            }
        }
    });

    // Modal
    DOM.btnOpenSaved.addEventListener('click', openSavedModal);
    DOM.btnCloseModal.addEventListener('click', closeSavedModal);
    DOM.btnCloseModalFooter.addEventListener('click', closeSavedModal);

    // Scroll Horizontal pronóstico por horas
    if (DOM.btnScrollLeft && DOM.btnScrollRight && DOM.hourlyGrid) {
        DOM.btnScrollLeft.addEventListener('click', () => {
            // Scroll a la izquierda
            DOM.hourlyGrid.scrollBy({ left: -250, behavior: 'smooth' });
        });

        DOM.btnScrollRight.addEventListener('click', () => {
            // Scroll a la derecha
            DOM.hourlyGrid.scrollBy({ left: 250, behavior: 'smooth' });
        });
    }
}

// === Lógica de Búsqueda ===
async function handleSearch(query) {
    try {
        const cities = await searchCities(query);
        renderSuggestions(cities, DOM.suggestionsList, selectCity);
        showElement(DOM.suggestionsBox);
    } catch (error) {
        console.error("Error al buscar:", error);
    }
}

// === Selección de Ciudad ===
async function selectCity(city) {
    hideElement(DOM.suggestionsBox);
    DOM.searchInput.value = ''; // Limpiar input

    currentCity = city;

    try {
        const weatherData = await getWeather(city.latitude, city.longitude);
        currentWeatherData = weatherData;

        // Renderizar vistas
        renderCurrentWeather(weatherData.current, city);
        renderHourlyWeather(weatherData.hourly);

        // Actualizar el mapa
        const mapIframe = document.getElementById('city-map');
        if (mapIframe) {
            mapIframe.src = `https://maps.google.com/maps?q=${city.latitude},${city.longitude}&hl=es&z=12&output=embed`;
        }

        // Mostrar dashboard, ocultar empty state
        hideElement(DOM.emptyState);
        showElement(DOM.dashboard);

        // Mostrar/Actualizar botón de guardar
        showElement(DOM.btnSaveLocation);
        updateSavedBtnState();

        // Recordar última ubicación cargada
        localStorage.setItem('LAST_VIEWED_CITY', JSON.stringify(city));

        // Agregar a búsquedas recientes y actualizar UI (si no es la ubicación actual autodetectada)
        if (!city.id || !String(city.id).startsWith('local-')) {
            const wInfo = getWeatherInfo(weatherData.current.weather_code, weatherData.current.is_day);
            city.lastTemp = Math.round(weatherData.current.temperature_2m);
            city.lastIcon = wInfo.icon;
            addRecentSearch(city);
            updateRecentSearchesUI();
        }

    } catch (error) {
        console.error("Error al cargar el clima:", error);
        alert("Ocurrió un error al cargar los datos del clima.");
    }
}

// === Actualizar Búsquedas Recientes ===
function updateRecentSearchesUI() {
    if (DOM.recentSearchesContainer && DOM.recentChips && typeof getRecentSearches === 'function') {
        renderRecentSearches(getRecentSearches(), DOM.recentSearchesContainer, DOM.recentChips, selectCity);
    }
}

// === Lógica del Modal de Guardados ===
function openSavedModal() {
    const locations = getSavedLocations();
    renderSavedLocationsList(locations,
        (loc) => {
            // Reconstruir objeto city compatible con la vista
            const cityMock = {
                id: loc.id,
                name: loc.name,
                latitude: loc.lat,
                longitude: loc.lon,
                country: loc.country,
                admin1: loc.admin1
            };
            closeSavedModal();
            selectCity(cityMock);
        },
        (id) => {
            removeLocation(id);
            // Re-render
            openSavedModal();
            updateSavedBtnState();
        }
    );
    showElement(DOM.savedModal);
}

function closeSavedModal() {
    hideElement(DOM.savedModal);
}

// === Lógica de Estado UI ===
function updateSavedBtnState() {
    if (!currentCity) return;

    const isSaved = isLocationSaved(currentCity.id);
    if (isSaved) {
        DOM.btnSaveLocation.disabled = true;
        DOM.btnSaveLocation.style.opacity = '0.5';
        DOM.btnSaveLocation.style.cursor = 'not-allowed';
        DOM.btnSaveLocation.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Guardado';
    } else {
        DOM.btnSaveLocation.disabled = false;
        DOM.btnSaveLocation.style.opacity = '1';
        DOM.btnSaveLocation.style.cursor = 'pointer';
        DOM.btnSaveLocation.innerHTML = '<span class="material-symbols-outlined">bookmark_add</span> Guardar Ubicación';
    }
}
