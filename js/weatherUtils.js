/**
 * js/weatherUtils.js
 * Utilidades para mapear códigos de clima WMO de Open-Meteo
 * a descripciones en español y sus respectivos iconos de Material Symbols.
 */

// WMO Weather interpretation codes (WW)
const wmoCodes = {
    0: { desc: "Despejado", iconDay: "wb_sunny", iconNight: "nights_stay" },
    1: { desc: "Mayormente despejado", iconDay: "partly_cloudy_day", iconNight: "partly_cloudy_night" },
    2: { desc: "Parcialmente nublado", iconDay: "partly_cloudy_day", iconNight: "partly_cloudy_night" },
    3: { desc: "Nublado", iconDay: "cloud", iconNight: "cloud" },
    45: { desc: "Niebla", iconDay: "foggy", iconNight: "foggy" },
    48: { desc: "Niebla escarchada", iconDay: "foggy", iconNight: "foggy" },
    51: { desc: "Llovizna ligera", iconDay: "rainy_light", iconNight: "rainy_light" },
    53: { desc: "Llovizna moderada", iconDay: "rainy", iconNight: "rainy" },
    55: { desc: "Llovizna densa", iconDay: "rainy", iconNight: "rainy" },
    56: { desc: "Llovizna helada ligera", iconDay: "weather_mix", iconNight: "weather_mix" },
    57: { desc: "Llovizna helada densa", iconDay: "weather_mix", iconNight: "weather_mix" },
    61: { desc: "Lluvia ligera", iconDay: "rainy", iconNight: "rainy" },
    63: { desc: "Lluvia moderada", iconDay: "rainy", iconNight: "rainy" },
    65: { desc: "Lluvia fuerte", iconDay: "thunderstorm", iconNight: "thunderstorm" },
    66: { desc: "Lluvia helada ligera", iconDay: "weather_mix", iconNight: "weather_mix" },
    67: { desc: "Lluvia helada fuerte", iconDay: "weather_mix", iconNight: "weather_mix" },
    71: { desc: "Nevada ligera", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    73: { desc: "Nevada moderada", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    75: { desc: "Nevada fuerte", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    77: { desc: "Granos de nieve", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    80: { desc: "Chubascos ligeros", iconDay: "rainy", iconNight: "rainy" },
    81: { desc: "Chubascos moderados", iconDay: "rainy", iconNight: "rainy" },
    82: { desc: "Chubascos violentos", iconDay: "thunderstorm", iconNight: "thunderstorm" },
    85: { desc: "Chubascos de nieve ligeros", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    86: { desc: "Chubascos de nieve fuertes", iconDay: "weather_snowy", iconNight: "weather_snowy" },
    95: { desc: "Tormenta eléctrica", iconDay: "thunderstorm", iconNight: "thunderstorm" },
    96: { desc: "Tormenta con granizo ligero", iconDay: "thunderstorm", iconNight: "thunderstorm" },
    99: { desc: "Tormenta con granizo fuerte", iconDay: "thunderstorm", iconNight: "thunderstorm" }
};

/**
 * Obtiene la información del clima a partir del código WMO y un indicador de día/noche.
 * @param {number} code - WMO code.
 * @param {boolean} isDay - true si es de día, false si es de noche. (1 ó 0)
 * @returns {Object} Objeto con desc (descripción) e icon (icono).
 */
function getWeatherInfo(code, isDay = 1) {
    const defaultInfo = { desc: "Desconocido", iconDay: "cloud", iconNight: "cloud" };
    const exactMatch = wmoCodes[code] || defaultInfo;
    
    // Convertir a boolean si llega 1 o 0
    const day = Boolean(Math.round(isDay)); 
    
    return {
        desc: exactMatch.desc,
        icon: day ? exactMatch.iconDay : exactMatch.iconNight
    };
}
