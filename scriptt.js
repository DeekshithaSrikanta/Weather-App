const apiKey = "9d68c75f790941e5b3954845250512";

// ---------------- BACKGROUND CHANGE -----------------
function changeBackground(condition) {
    const body = document.body;

    if (condition.includes("rain"))
        body.style.background = "linear-gradient(135deg,#3a7bd5,#00d2ff)";
    else if (condition.includes("cloud"))
        body.style.background = "linear-gradient(135deg,#757f9a,#d7dde8)";
    else if (condition.includes("sun") || condition.includes("clear"))
        body.style.background = "linear-gradient(135deg,#f6d365,#fda085)";
    else if (condition.includes("snow"))
        body.style.background = "linear-gradient(135deg,#e0eafc,#cfdef3)";
    else if (condition.includes("mist") || condition.includes("fog"))
        body.style.background = "linear-gradient(135deg,#606c88,#3f4c6b)";
    else if (condition.includes("thunder"))
        body.style.background = "linear-gradient(135deg,#141e30,#243b55)";
    else
        body.style.background = "linear-gradient(135deg,#4facfe,#00f2fe)";
}

// ---------------- OFFLINE EMOJI ANIMATIONS -----------------
function showAnimation(condition) {
    const anim = document.getElementById("animation");

    if (condition.includes("rain")) anim.textContent = "🌧️";
    else if (condition.includes("cloud")) anim.textContent = "☁️";
    else if (condition.includes("sun") || condition.includes("clear")) anim.textContent = "☀️";
    else if (condition.includes("snow")) anim.textContent = "❄️";
    else if (condition.includes("thunder")) anim.textContent = "⛈️";
    else if (condition.includes("mist") || condition.includes("fog")) anim.textContent = "🌫️";
    else anim.textContent = "🌈";
}

// ---------------- LOADING -----------------
function showLoading(show) {
    document.getElementById("loading").style.display = show ? "block" : "none";
}

// ---------------- SAVE LAST CITY -----------------
function saveLastCity(city) {
    localStorage.setItem("lastCity", city);
}

function loadLastCity() {
    const saved = localStorage.getItem("lastCity");
    if (saved) {
        document.getElementById("city").value = saved;
        getWeather();
    }
}
loadLastCity();

// ---------------- GET WEATHER + FORECAST -----------------
async function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (!city) return alert("Enter city name");

    saveLastCity(city);
    showLoading(true);

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=yes`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error();

        const data = await res.json();
        const condition = data.current.condition.text.toLowerCase();

        changeBackground(condition);
        showAnimation(condition);

        document.getElementById("result").innerHTML = `
            <h3>${data.location.name}, ${data.location.country}</h3>
            <p><strong>${data.current.temp_c}°C</strong></p>
            <p>${data.current.condition.text}</p>
        `;

        // ----------- 7-DAY FORECAST CARDS -----------
        let forecastHTML = "";
        data.forecast.forecastday.forEach(day => {
            forecastHTML += `
                <div class="forecast-card">
                    <p>${day.date}</p>
                    <img src="https:${day.day.condition.icon}" width="40">
                    <p>${day.day.avgtemp_c}°C</p>
                </div>
            `;
        });

        document.getElementById("forecast").innerHTML = forecastHTML;

    } catch (err) {
        document.getElementById("result").innerHTML = "<p>Error fetching data</p>";
    }

    showLoading(false);
}

// ---------------- VOICE INPUT -----------------
function startVoice() {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = function (event) {
        const text = event.results[0][0].transcript;
        document.getElementById("city").value = text;
        getWeather();
    };

    recognition.start();
}

// ---------------- BACK TO TOP -----------------
const btn = document.getElementById("backToTop");
window.onscroll = () => btn.style.display = window.scrollY > 300 ? "block" : "none";
btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });