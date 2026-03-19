/**
 * js/api.js
 * Funciones para interactuar con la API Rest de Open-Meteo.
 */

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Busca ciudades por nombre.
 * @param {string} query - Nombre de la ciudad.
 * @returns {Promise<Array>} Lista de resultados.
 */
async function searchCities(query) {
    if (!query || query.trim().length < 2) return [];

    try {
        const url = `${GEO_API_URL}?name=${encodeURIComponent(query)}&count=5&language=es&format=json`;
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Error al buscar ciudades');
        
        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error("Error en searchCities:", error);
        throw error;
    }
}

/**
 * Obtiene el clima actual y pronóstico por horas para una ubicación.
 * @param {number} lat - Latitud
 * @param {number} lon - Longitud
 * @returns {Promise<Object>} Datos del clima
 */
async function getWeather(lat, lon) {
    try {
        // Parámetros basados en requerimientos
        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',
            hourly: 'temperature_2m,weather_code,is_day',
            timezone: 'auto',
            forecast_days: 2 // Para asegurar tener 24 horas hacia adelante
        });

        const url = `${WEATHER_API_URL}?${params.toString()}`;
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Error al obtener el clima');
        
        return await response.json();
    } catch (error) {
        console.error("Error en getWeather:", error);
        throw error;
    }
}
