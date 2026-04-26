const apiKey = "eb1ace0f7cc8f7c2f136f97bccdc122e"; 
const currentUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";
const searchField = document.querySelector(".search input"); 
const searchBtn = document.querySelector(".search button"); 
const weatherIcon = document.querySelector(".img");
const defaultCity = "Bangalore";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weatherIcons = {
    Clear: "clear.png",
    Clouds: "cloudy.png",
    Drizzle: "drizzy.png",
    Mist: "mist.png",
    Rain: "rain.png",
    Snow: "snow.png",
    Wind: "wind.png"
};

async function fetchWeatherData(url) {
    const response = await fetch(url);
    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return null;
    }
    return await response.json();
}

function capitalizeFirstLetter(string) {
    return string.replace(/\b\w/g, match => match.toUpperCase());
}


function updateCurrentWeather(data) {
    document.querySelector(".city").innerHTML = data.name;
    
    const currentDate = new Date(data.dt * 1000);
    const currentTime = new Date();
    const month = currentDate.toLocaleString('default', { month: 'long' });
    const date = currentDate.getDate();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes().toString().padStart(2, "0");

    document.querySelector(".date").innerHTML = ` ${"Today"} ${month} ${date}`;
    document.querySelector(".time").innerHTML = `${hours}:${minutes}`;
    document.querySelector(".description").innerHTML = capitalizeFirstLetter(data.weather[0].description);
    document.querySelector(".humidity").innerHTML = `HUMIDITY ${data.main.humidity}%`;
    document.querySelector(".windSpeed").innerHTML = `WINDSPEED ${data.wind.speed} Km/h`;
    document.querySelector(".pressure").innerHTML = `PRESSURE ${data.main.pressure} hPA`;
    document.querySelector(".temperature").innerHTML = `${Math.round(data.main.temp)} °C`;
    weatherIcon.src = `./Images/${weatherIcons[data.weather[0].main] || "default.png"}`;
}



function updateForecastWeather(forecastData) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const indices = [0, 8, 16, 24, 32, 39];
    const elements = [1, 2, 3, 4, 5, 6];
   
    elements.forEach((el, i) => {
        const date = new Date(forecastData.list[indices[i]].dt * 1000);
        const dayName = days[date.getDay()];
        document.querySelector(`.fDay${el}`).innerHTML = dayName;
        document.querySelector(`.fTemp${el}`).innerHTML = `${Math.round(forecastData.list[indices[i]].main.temp)}°C`;
        document.querySelector(`.fImg${el}`).src = `./Images/${weatherIcons[forecastData.list[indices[i]].weather[0].main] || "default.png"}`;
        document.querySelector(`.fDescription${el}`).innerHTML = `${capitalizeFirstLetter(forecastData.list[indices[i]].weather[0].description)}`;
    });
}


async function checkWeather(city) {
    const currentWeatherData = await fetchWeatherData(`${currentUrl}${city}&appid=${apiKey}`);
    if (!currentWeatherData) {
        document.getElementById("error-message").style.display = "block";
        return;
    }

    document.getElementById("error-message").style.display = "none"; 
    updateCurrentWeather(currentWeatherData);

    const forecastWeatherData = await fetchWeatherData(`${forecastUrl}${city}&appid=${apiKey}`);
    if (!forecastWeatherData) return;
    updateForecastWeather(forecastWeatherData);

    console.log(currentWeatherData);
    console.log(forecastWeatherData)
}
checkWeather( defaultCity);

searchField.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchBtn.click(); 
    }
});

searchBtn.addEventListener("click", () => {
    checkWeather(searchField.value);
});






// reference for forecast
// function updateForecastWeather(forecastData) {
//     const fetchingDay2 = forecastData.list[8].dt;
//     const fetchingDay3 = forecastData.list[16].dt;
//     const fetchingDay4 = forecastData.list[24].dt;
//     const fetchingDay5 = forecastData.list[32].dt;
//     const fetchingDay6 = forecastData.list[39].dt;

//     const day2=  new Date(fetchingDay2*1000);
//     const fetchDay2 = day2.getDay();
//     const day3=  new Date(fetchingDay3*1000);
//     const fetchDay3 = day3.getDay();
//     const day4=  new Date(fetchingDay4*1000);
//     const fetchDay4 = day4.getDay();
//     const day5=  new Date(fetchingDay5*1000);
//     const fetchDay5 = day5.getDay();
//     const day6= new Date(fetchingDay3*1000);
//     const fetchDay6 = day6.getDay();

//     const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
//     const fDay2 = days[fetchDay2];
//     const fDay3 = days[fetchDay3];
//     const fDay4 = days[fetchDay4];
//     const fDay5 = days[fetchDay5];
//     const fDay6 = days[fetchDay6];

//     document.querySelector(".fDay2").innerHTML = fDay2;
//     document.querySelector(".fDay3").innerHTML = fDay3;
//     document.querySelector(".fDay4").innerHTML = fDay4;
//     document.querySelector(".fDay5").innerHTML = fDay5;
//     document.querySelector(".fDay6").innerHTML = fDay6;

//     document.querySelector(".fTemp2").innerHTML = ${Math.round(forecastData.list[8].main.temp)}°C;
//     document.querySelector(".fTemp3").innerHTML = ${Math.round(forecastData.list[16].main.temp)}°C;
//     document.querySelector(".fTemp4").innerHTML = ${Math.round(forecastData.list[24].main.temp)}°C;
//     document.querySelector(".fTemp5").innerHTML = ${Math.round(forecastData.list[32].main.temp)}°C;
//     document.querySelector(".fTemp6").innerHTML = ${Math.round(forecastData.list[39].main.temp)}°C;

//     document.querySelector(".fImg2").src = ./Images/${weatherIcons[forecastData.list[8].weather[0].main] || "default.png"};
//     document.querySelector(".fImg3").src = ./Images/${weatherIcons[forecastData.list[16].weather[0].main] || "default.png"};
//     document.querySelector(".fImg4").src = ./Images/${weatherIcons[forecastData.list[24].weather[0].main] || "default.png"};
//     document.querySelector(".fImg5").src = ./Images/${weatherIcons[forecastData.list[32].weather[0].main] || "default.png"};
//     document.querySelector(".fImg6").src = ./Images/${weatherIcons[forecastData.list[39].weather[0].main] || "default.png"};
// }