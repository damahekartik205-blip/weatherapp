const apiKey = `cc35e08380d52fdf1e729eed50ee44d8`;

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        document.getElementById("result").innerHTML = "<h3>⏳ Loading...</h3>";
        document.getElementById("city").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
        
    }
    });

        if (response.ok) {
            document.getElementById("result").innerHTML = `
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                <h3>${data.main.temp}°C</h3>
                <p>${data.weather[0].description}</p>
                <p>💧 Humidity: ${data.main.humidity}%</p>
                <p>🌬 Wind: ${data.wind.speed} m/s</p>
            `;
        } else {
            document.getElementById("result").innerHTML =
                `<p>${data.message}</p>`;
        }

    } catch (error) {
        document.getElementById("result").innerHTML =
            `<p>Network Error</p>`;
    }
    function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

async function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("result").innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        <h3>${data.main.temp}°C</h3>
        <p>${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;
}
async function getForecast(city) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    let forecastHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {

        const day = data.list[i];

        forecastHTML += `
        <div class="forecast-card">
            <h4>${new Date(day.dt_txt).toLocaleDateString("en-US",{weekday:"short"})}</h4>

            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">

            <p>${Math.round(day.main.temp)}°C</p>
        </div>
        `;
    }

    document.getElementById("forecast").innerHTML = forecastHTML;
}
}