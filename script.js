const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const error = document.getElementById("error");

const API_KEY = "81517def67331494584f683a107089c6";

searchBtn.addEventListener("click", () => {
    const city = document.getElementById("cityInput").value;
    getWeather(city);
});

async function getWeather(city) {

    if (city === "") {
        error.innerText = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    try {
        error.innerText = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerText =
            `${data.main.temp}°C`;

        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `${data.wind.speed} km/h`;

        document.getElementById("condition").innerText =
            data.weather[0].main;

        const condition = data.weather[0].main;

        let icon = "☀";

        if (condition.includes("Cloud")) icon = "☁";
        else if (condition.includes("Rain")) icon = "🌧";
        else if (condition.includes("Thunder")) icon = "⛈";
        else if (condition.includes("Snow")) icon = "❄";
        else if (condition.includes("Mist")) icon = "🌫";

        document.getElementById("icon").innerText = icon;

        weatherCard.style.display = "block";
    }
    catch (err) {
        error.innerText = err.message;
        weatherCard.style.display = "none";
    }
}