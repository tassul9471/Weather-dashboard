const API_KEY = "5ad6d04252604c139f1ce22f91d8cc01";

/* =================== PAGE SWITCH =================== */
document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("welcome-screen").classList.remove("active");
    document.getElementById("weather-app").classList.add("active");
});

/* =================== WEATHER SEARCH =================== */
document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        alert("Enter a valid city name.");
        return;
    }
    getWeather(city);
});

/* =================== FETCH WEATHER =================== */
async function getWeather(city) {
    try {
        // CURRENT WEATHER API
        const currentURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const currentRes = await fetch(currentURL);
        if (!currentRes.ok) throw new Error("City not found");
        const currentData = await currentRes.json();

        renderCurrentWeather(currentData);

        // FORECAST API
        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

        const forecastRes = await fetch(forecastURL);
        const forecastData = await forecastRes.json();

        renderForecast(forecastData.list);

    } catch (err) {
        alert(err.message);
    }
}

/* =================== RENDER CURRENT WEATHER =================== */
function renderCurrentWeather(data) {
    document.getElementById("current-weather").innerHTML = `
        <h2>${data.name}</h2>
        <h1>${Math.round(data.main.temp)}°C</h1>
        <p>${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} km/h</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
    `;
}

/* =================== RENDER FORECAST =================== */
function renderForecast(list) {
    const forecastContainer = document.getElementById("forecast");
    forecastContainer.innerHTML = "";

    // Pick ONE reading per day → same time → clean output
    const daily = list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 5);

    daily.forEach(day => {
        const date = new Date(day.dt_txt);
        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

        forecastContainer.innerHTML += `
            <div class="forecast-item">
                <h3>${dayName}</h3>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png"/>
                <p>${Math.round(day.main.temp)}°C</p>
            </div>
        `;
    });
}