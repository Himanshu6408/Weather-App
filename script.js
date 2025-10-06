const apikey = "262acc795d35b6443f3ea0295d0a2193";
const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search .btn");
const weathericon = document.querySelector(".weather-icon");

const weatherdata = async (city) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apikey}`
  );

  //   error message
  if (res.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
    return;
  } else {
    const data = await res.json();
    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").textContent = data.main.humidity + "%";
    document.querySelector(".wind").textContent = data.wind.speed + " km/h";
    // Set icon based on actual API values
    const weatherMain = data.weather[0].main;

    if (weatherMain === "Clouds") {
      weathericon.src = "assest/cloudy-icon.png";
    } else if (weatherMain === "Clear") {
      weathericon.src = "assest/clear-icon.png";
    } else if (weatherMain === "Rain") {
      weathericon.src = "assest/rain-icon.png";
    } else if (weatherMain === "Mist") {
      weathericon.src = "assest/mist-icon.png";
    } else if (weatherMain === "Drizzle") {
      weathericon.src = "assest/drizzle-icon.png";
    } else if (weatherMain === "Snow") {
      weathericon.src = "assest/snowfall-icon.png";
    } else if (weatherMain === "Thunderstorm") {
      weathericon.src = "assest/thunderstorm-icon.png";
    } else {
      weathericon.src = "assest/default-icon.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
};

searchbtn.addEventListener("click", () => {
  weatherdata(searchbox.value);
});
