/**
 * js/storage.js
 * Gestión de localidades guardadas en LocalStorage.
 */

const STORAGE_KEY = 'weather_saved_locations';

/**
 * Obtiene las localidades guardadas.
 * @returns {Array} Array de objetos localidad { id, name, lat, lon, country }.
 */
function getSavedLocations() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

/**
 * Guarda una localidad en el LocalStorage.
 * Evita duplicados identificando si las coordenadas o id coinciden (aprox).
 * @param {Object} location - Objeto con los datos de la ciudad.
 */
function saveLocation(location) {
    const locations = getSavedLocations();
    
    // Evitar duplicados por ID (proveído por geocoding) o por lat/lon aproximada
    const exists = locations.find(loc => 
        loc.id === location.id || 
        (Math.abs(loc.lat - location.lat) < 0.05 && Math.abs(loc.lon - location.lon) < 0.05)
    );

    if (!exists) {
        locations.push(location);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
        return true; // Se guardó
    }
    
    return false; // Ya existía
}

/**
 * Elimina una localidad del LocalStorage por su ID.
 * @param {number} id - ID de la localidad.
 */
function removeLocation(id) {
    const locations = getSavedLocations();
    const filtered = locations.filter(loc => loc.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

/**
 * Comprueba si una ciudad está guardada.
 * @param {number} id - ID de la localidad
 * @returns {boolean}
 */
function isLocationSaved(id) {
    const locations = getSavedLocations();
    return locations.some(loc => loc.id === id);
}

// === BÚSQUEDAS RECIENTES ===
const RECENT_SEARCHES_KEY = 'weather_recent_searches';

/**
 * Obtiene las búsquedas recientes.
 * @returns {Array} Listado de ciudades.
 */
function getRecentSearches() {
    const data = localStorage.getItem(RECENT_SEARCHES_KEY);
    return data ? JSON.parse(data) : [];
}

/**
 * Agrega una ciudad al listado de búsquedas recientes (máx 5).
 * @param {Object} city - Objeto de ciudad.
 */
function addRecentSearch(city) {
    let recents = getRecentSearches();
    // Remover si ya existe por ID
    recents = recents.filter(c => c.id !== city.id);
    // Agregar al principio
    recents.unshift(city);
    // Limitar a los 5 más recientes
    if (recents.length > 5) {
        recents.pop();
    }
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recents));
}
