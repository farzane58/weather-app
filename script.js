const citySelect = document.getElementById("city-select");
const button = document.getElementById("get-weather-btn");

const locationEl = document.getElementById("location");
const iconEl = document.getElementById("weather-icon");
const mainEl = document.getElementById("weather-main");
const tempEl = document.getElementById("main-temperature");
const feelsEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const gustEl = document.getElementById("wind-gust");

button.addEventListener("click", getWeather);

async function getWeather() {
  const city = citySelect.value;

  if (!city) {
    alert("Please select a city");
    return;
  }

  try {
    const response = await fetch(
      "https://weather-proxy.freecodecamp.rocks/api/city/" + city
    );

    const data = await response.json();

    showWeather(data);

  } catch (error) {
    console.log(error);
    alert("Something went wrong. Please try again.");
  }
}

function showWeather(data) {

  locationEl.textContent = data.name + ", " + data.sys.country;

  iconEl.src = data.weather[0].icon;
  iconEl.alt = data.weather[0].description;

  mainEl.textContent = data.weather[0].main;

  tempEl.textContent = data.main.temp + " °C";
  feelsEl.textContent = data.main.feels_like + " °C";
  humidityEl.textContent = data.main.humidity + " %";

  windEl.textContent = data.wind.speed + " m/s";

  if (data.wind.gust) {
    gustEl.textContent = data.wind.gust;
  } else {
    gustEl.textContent = "N/A";
  }
}
