
let rowBody = document.getElementById("rowBody");
let cityinput = document.getElementById("cityInput");
let cityText = document.getElementById("cityText");

async function getWeatherData(city = "London") {

var weatherData = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=c32d75ced7574f2a979142324241312&q=${city}&days=7&aqi=no&alerts=no`);
var weekData = await weatherData.json();
var data = weekData.forecast.forecastday;
console.log(data);
cityText.innerHTML = `City: ${cityinput.value}`;
displayWeatherData(data);
}

getWeatherData();

let date = new Date();

let dayNames = [  "Sunday", "Monday","Tuesday", "Wednesday", "Thursday", "Friday","Saturday"];

function displayWeatherData(data) 
{
  let box = "";
  
  for (let i = 0; i < 3; i++) {
    
    
    box += `
      <div class="col-md-3 col-sm-6">
        <div class="card weather-card text-center p-3 shadow">
          <h3>${dayNames[(date.getDay()+i)%7]}</h3>
          
          <h5>Max Temp: ${data[i].day.maxtemp_c}°C</h5>
          <h5>Min Temp: ${data[i].day.mintemp_c}°C</h5>
          <p>${data[i].day.condition.text}</p>
          <img src="${data[i].day.condition.icon}" alt="Weather Icon">
        </div>
      </div>
    `;
  }
  rowBody.innerHTML = box;
  
}

             
cityinput.addEventListener("input", function() {
  
  getWeatherData(cityinput.value);
  
});


