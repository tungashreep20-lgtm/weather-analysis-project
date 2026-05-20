let chart;

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const result = document.getElementById("result");

    const API_KEY = "YOUR_API_KEY";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
        result.innerHTML = "City not found";
        return;
    }

    result.innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡 Temp: ${data.main.temp} °C</p>
        <p>🌥 ${data.weather[0].description}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
    `;

    drawChart(data.main.temp);
}

// 📊 Simple chart
function drawChart(temp) {
    const ctx = document.getElementById('chart').getContext('2d');

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ["Now", "+1", "+2", "+3", "+4"],
            datasets: [{
                label: 'Temperature Trend',
                data: [temp, temp+1, temp+2, temp+1, temp-1],
                borderColor: 'blue',
                fill: false
            }]
        }
    });
}

// 🌙 Dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}