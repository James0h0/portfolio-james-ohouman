const state = {
  language: "en",
  unit: "c",
  weather: null,
  location: null,
  recentSearches: JSON.parse(localStorage.getItem("recentSearches")) || [],
  isLoading: false
};

const translations = {
  en: {
    eyebrow: "WEATHER DASHBOARD",
    title: "Weather at a glance.",
    subtitle: "Get real-time weather conditions and a 5-day forecast for any city in the world.",
    searchLabel: "Search for a city",
    searchPlaceholder: "Search a city...",
    searchButton: "Search",
    feelsLike: "Feels like",
    humidity: "Humidity",
    wind: "Wind",
    rain: "Rain",
    forecastTitle: "5-day forecast",
    poweredBy: "Weather data by Open-Meteo",
    loading: "Loading weather...",
    cityNotFound: "We couldn't find that city.",
    networkError: "Something went wrong. Please check your connection and try again.",
    noCity: "Please enter a city name.",
    today: "Today"
  },
  fr: {
    eyebrow: "TABLEAU MÉTÉO",
    title: "La météo, à tout moment.",
    subtitle: "Découvrez les conditions météorologiques en temps réel et les prévisions 5 jours pour n'importe quelle ville.",
    searchLabel: "Rechercher une ville",
    searchPlaceholder: "Rechercher une ville...",
    searchButton: "Rechercher",
    feelsLike: "Ressenti",
    humidity: "Humidité",
    wind: "Vent",
    rain: "Pluie",
    forecastTitle: "Prévisions sur 5 jours",
    poweredBy: "Données météo par Open-Meteo",
    loading: "Chargement de la météo...",
    cityNotFound: "Nous n'avons pas trouvé cette ville. Vérifiez l'orthographe.",
    networkError: "Erreur de connexion. Vérifiez votre Internet et réessayez.",
    noCity: "Veuillez saisir le nom d'une ville.",
    today: "Aujourd'hui",
    recent: "Recherches récentes"
  }
};

const weatherDescriptions = {
  0: ["Clear sky", "Ciel dégagé", "☀"],
  1: ["Mainly clear", "Plutôt dégagé", "🌤"],
  2: ["Partly cloudy", "Partiellement nuageux", "⛅"],
  3: ["Overcast", "Couvert", "☁"],
  45: ["Fog", "Brouillard", "🌫"],
  48: ["Rime fog", "Brouillard givrant", "🌫"],
  51: ["Light drizzle", "Bruine légère", "🌦"],
  53: ["Drizzle", "Bruine", "🌦"],
  55: ["Heavy drizzle", "Forte bruine", "🌧"],
  56: ["Freezing drizzle", "Bruine verglaçante", "🌧"],
  57: ["Heavy freezing drizzle", "Forte bruine verglaçante", "🌧"],
  61: ["Light rain", "Pluie légère", "🌦"],
  63: ["Rain", "Pluie", "🌧"],
  65: ["Heavy rain", "Forte pluie", "🌧"],
  66: ["Freezing rain", "Pluie verglaçante", "🌧"],
  67: ["Heavy freezing rain", "Forte pluie verglaçante", "🌧"],
  71: ["Light snow", "Neige légère", "🌨"],
  73: ["Snow", "Neige", "🌨"],
  75: ["Heavy snow", "Forte neige", "❄"],
  77: ["Snow grains", "Grains de neige", "❄"],
  80: ["Light showers", "Averses légères", "🌦"],
  81: ["Showers", "Averses", "🌧"],
  82: ["Heavy showers", "Fortes averses", "⛈"],
  85: ["Snow showers", "Averses de neige", "🌨"],
  86: ["Heavy snow showers", "Fortes averses de neige", "❄"],
  95: ["Thunderstorm", "Orage", "⛈"],
  96: ["Thunderstorm with hail", "Orage avec grêle", "⛈"],
  99: ["Thunderstorm with heavy hail", "Orage avec forte grêle", "⛈"]
};

const searchForm = document.querySelector("#searchForm");
const cityInput = document.querySelector("#cityInput");
const status = document.querySelector("#status");
const unitToggle = document.querySelector("#unitToggle");
const languageToggle = document.querySelector("#languageToggle");

function addRecentSearch(city) {
  state.recentSearches = [
    city,
    ...state.recentSearches.filter(c => c.toLowerCase() !== city.toLowerCase())
  ].slice(0, 5);
  localStorage.setItem("recentSearches", JSON.stringify(state.recentSearches));
}

function formatWindSpeed(kmh) {
  return state.unit === "c" ? Math.round(kmh) : Math.round(kmh * 0.621371);
}

function getWindUnit() {
  return state.unit === "c" ? "km/h" : "mph";
}

function t(key) {
  return translations[state.language][key];
}

function getWeatherDescription(code) {
  const item = weatherDescriptions[code] || ["Unknown", "Inconnu", "•"];
  return {
    text: state.language === "fr" ? item[1] : item[0],
    icon: item[2]
  };
}

function getWeatherAnimationType(code) {
  // Sunny: 0, 1
  if ([0, 1].includes(code)) return "sunny";
  
  // Cloudy: 2, 3
  if ([2, 3].includes(code)) return "cloud";
  
  // Fog: 45, 48
  if ([45, 48].includes(code)) return "cloud";
  
  // Rain/Drizzle: 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain";
  
  // Snow: 71, 73, 75, 77, 85, 86
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "cloud";
  
  // Thunderstorm: 95, 96, 99
  if ([95, 96, 99].includes(code)) return "stormy";
  
  return "cloud";
}

function updateWeatherAnimation(weatherCode) {
  const animationElement = document.querySelector("#weatherAnimation");
  const animationType = getWeatherAnimationType(weatherCode);
  
  // Remove all animation classes
  animationElement.classList.remove("rain", "cloud", "sunny", "stormy");
  
  // Clear any existing rain drops
  animationElement.innerHTML = "";
  
  // Add the appropriate animation class
  animationElement.classList.add(animationType);
  
  // For rain animation, add rain drop elements
  if (animationType === "rain") {
    for (let i = 0; i < 3; i++) {
      const drop = document.createElement("div");
      drop.className = "rain-drop";
      animationElement.appendChild(drop);
    }
  }
}

function convertTemperature(celsius) {
  return state.unit === "c" ? celsius : (celsius * 9 / 5) + 32;
}

function formatTemperature(value) {
  return `${Math.round(convertTemperature(value))}°`;
}

function formatDate(dateString, options = {}) {
  return new Intl.DateTimeFormat(
    state.language === "fr" ? "fr-FR" : "en-GB",
    { timeZone: state.location?.timezone || "UTC", ...options }
  ).format(new Date(dateString));
}

function setLanguage() {
  document.documentElement.lang = state.language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.classList.toggle("active", element.dataset.lang === state.language);
  });

  if (state.weather) renderWeather();
}

function setUnit() {
  document.querySelectorAll("[data-unit]").forEach((element) => {
    element.classList.toggle("active", element.dataset.unit === state.unit);
  });

  if (state.weather) renderWeather();
}

async function getLocation(city) {
  const language = state.language === "fr" ? "fr" : "en";
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", city);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", language);
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) throw new Error("geocoding");

  const data = await response.json();
  if (!data.results?.length) throw new Error("not-found");

  return data.results[0];
}

async function getWeather(location) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");

  url.searchParams.set("latitude", location.latitude);
  url.searchParams.set("longitude", location.longitude);
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m"
  );
  url.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max"
  );
  url.searchParams.set("forecast_days", "5");
  url.searchParams.set("timezone", "auto");

  const response = await fetch(url);
  if (!response.ok) throw new Error("weather");

  return response.json();
}

function renderWeather() {
  const weather = state.weather;
  const current = weather.current;

  document.querySelector("#locationName").textContent =
    `${state.location.name}, ${state.location.country}`;

  document.querySelector("#currentDate").textContent = formatDate(
    current.time,
    { weekday: "long", day: "numeric", month: "long" }
  );

  const currentDescription = getWeatherDescription(current.weather_code);

  updateWeatherAnimation(current.weather_code);
  document.querySelector("#currentIcon").textContent = currentDescription.icon;
  document.querySelector("#currentTemperature").textContent =
    formatTemperature(current.temperature_2m);
  document.querySelector("#currentCondition").textContent =
    currentDescription.text;
  document.querySelector("#feelsLike").textContent =
    `${formatTemperature(current.apparent_temperature)}`;
  document.querySelector("#humidity").textContent =
    `${Math.round(current.relative_humidity_2m)}%`;
  document.querySelector("#wind").textContent =
    `${formatWindSpeed(current.wind_speed_10m)} ${getWindUnit()}`;
  document.querySelector("#rain").textContent =
    `${Number(current.precipitation).toFixed(1)} mm`;

  document.querySelector("#localTime").textContent =
    new Intl.DateTimeFormat(
      state.language === "fr" ? "fr-FR" : "en-GB",
      { timeZone: state.location.timezone, hour: "2-digit", minute: "2-digit" }
    ).format(new Date());

  const grid = document.querySelector("#forecastGrid");
  grid.innerHTML = "";

  weather.daily.time.forEach((date, index) => {
    const description = getWeatherDescription(weather.daily.weather_code[index]);
    const day = index === 0
      ? t("today")
      : formatDate(`${date}T12:00`, { weekday: "short" });

    const card = document.createElement("article");
    card.className = "forecast-card";
    card.innerHTML = `
      <p class="forecast-day">${day}</p>
      <div class="forecast-icon">${description.icon}</div>
      <div class="forecast-temps">
        <p class="forecast-temp">${formatTemperature(weather.daily.temperature_2m_max[index])}</p>
        <p class="forecast-low">${formatTemperature(weather.daily.temperature_2m_min[index])}</p>
      </div>
    `;

    grid.appendChild(card);
  });
}

async function loadWeather(city) {
  state.isLoading = true;
  status.textContent = t("loading");
  status.style.color = "#64748b";
  cityInput.disabled = true;

  try {
    const location = await getLocation(city);
    const weather = await getWeather(location);

    state.location = location;
    state.weather = weather;
    status.textContent = "";
    addRecentSearch(city);
    renderWeather();
  } catch (error) {
    status.textContent =
      error.message === "not-found" ? t("cityNotFound") : t("networkError");
    status.style.color = "#dc2626";
    cityInput.value = "";
  } finally {
    state.isLoading = false;
    cityInput.disabled = false;
    cityInput.focus();
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    status.textContent = t("noCity");
    status.style.color = "#dc2626";
    cityInput.focus();
    return;
  }

  loadWeather(city);
});

cityInput.addEventListener("focus", () => {
  if (status.textContent === t("cityNotFound") || status.textContent === t("networkError") || status.textContent === t("noCity")) {
    status.textContent = "";
  }
});

languageToggle.addEventListener("click", () => {
  state.language = state.language === "en" ? "fr" : "en";
  setLanguage();
});

unitToggle.addEventListener("click", () => {
  state.unit = state.unit === "c" ? "f" : "c";
  setUnit();
});

setLanguage();
setUnit();
loadWeather("Paris");
